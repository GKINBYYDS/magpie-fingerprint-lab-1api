// 1API 沙箱版的宿主部分。
//
// 原插件的页面会跳到 window.magpie.service（本地服务的代理地址）。1API 托管的插件页是
// iframe sandbox="allow-scripts"（没有 same-origin、没有弹窗、不能顶层导航）而且 CSP connect-src 'none'，
// 页面既连不上本地服务，也带不上门户 cookie，所以那一跳只会得到“需要先登录”或一片空白。
//
// 这里只换通信层，功能照抄原插件（lib/ vendor/ ui/ 原样保留）：
//   · 页面把一次 HTTP 请求写进插件选项：magpie.options.set({ ...options, request: { id, method, path, body, query, at } })；
//   · Magpie 用新选项重启插件，本模块收到 options.request，在宿主进程里（能连 127.0.0.1）替页面执行；
//   · 结果按 id 写进 page/data.js（globalThis.FPLAB_DATA），页面定时重新读它、按 id 取回响应；
//   · 启动时和定期把 bootstrap 快照写进 data.js，页面首屏不用等一次往返；
//   · 订阅本地服务的 /api/events，把事件也写进 data.js，页面据此替代原来的 SSE。
//
// 服务仍然是 lib/server.mjs 的 startService（只有它有供应商密钥和检测引擎）。

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { KEY_HEADER, SERVICE, defaultConfigDir, startService } from "./lib/server.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const PAGE_FILE = join(here, "page", "data.js");

const VERSION = (() => {
  try {
    return String(JSON.parse(readFileSync(join(here, "package.json"), "utf8")).version || "0.0.0");
  } catch {
    return "0.0.0";
  }
})();

/** 插件选项 port 的默认值：和原插件的 3497 错开，两个插件同装也不抢端口。 */
const DEFAULT_PORT = 3498;
/** 插件选项 dataDir 的默认值：和原插件的数据目录错开，两个插件同装也不抢 service.lock。 */
const DEFAULT_DATA_DIR = "fingerprint-lab-1api";
const STATE_FILE = "1api-bridge.json";

const METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
// 只放行 /api/ 下面的相对路径：不能有协议、不能以 / 开头、不能有 ..、不能带 ? # 和空白。
const PATH_OK = /^[A-Za-z0-9._~%!$&'()*+,;=@/-]{1,400}$/;
const ID_OK = /^[A-Za-z0-9_-]{1,64}$/;

const MAX_REQUEST_AGE = 10 * 60 * 1000; // 页面写了很久、宿主才收到的请求不再执行（和页面一侧一致）
const REQUEST_TIMEOUT = 180 * 1000; // 一次接口调用最多等这么久（下载参考库、通知测试会慢）
const RESPONSE_KEEP = 20 * 60 * 1000;
const RESPONSE_MAX = 40;
const CLAIM_KEEP = 20 * 60 * 1000;
const EVENT_MAX = 200;
const EVENT_FLUSH_MS = 300;
const SNAPSHOT_EVERY_MS = 30 * 1000;
const SNAPSHOT_DIRTY_MS = 5 * 1000;
const RETRY_MS = 2 * 1000;

const messageOf = (error) => String(error?.message || error || "unknown error");
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/* ───────── page/data.js ───────── */

const HEADER = "/* magpie-fingerprint-lab-1api · 由插件宿主（index.mjs）写入，页面只读；请勿手改 */\n";

function encode(data) {
  // JSON 里不会出现裸的 < ，转成 \u003c 之后内容里就算有 </script> 也不会被谁误判成标签。
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return `${HEADER}globalThis.FPLAB_DATA = ${json};\n`;
}

function decode(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(text.slice(start, end + 1));
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function blank() {
  return {
    version: VERSION,
    seq: 0, // 每次写文件 +1，页面用它判断“有没有新东西”
    eventSeq: 0, // 事件序号；页面按它去重
    epoch: Date.now(), // 宿主进程启动时刻；变了说明 data.js 被重写过，页面要重新对齐事件
    generated: null,
    service: null, // { port, ok, error, at }
    stream: null, // { ok, error, at }：宿主有没有连上服务的 /api/events
    bootstrap: null, // { at, data }：首屏快照
    responses: {}, // id → { id, status, data, error, at }
    claims: {}, // id → at：已接手、还没写回结果的请求（防止重启后重复执行）
    events: [], // [{ seq, name, data, at }]
  };
}

function normalize(data) {
  const out = { ...blank(), ...(data && typeof data === "object" ? data : {}) };
  if (!out.responses || typeof out.responses !== "object" || Array.isArray(out.responses)) out.responses = {};
  if (!out.claims || typeof out.claims !== "object" || Array.isArray(out.claims)) out.claims = {};
  if (!Array.isArray(out.events)) out.events = [];
  return out;
}

function readData() {
  try {
    return normalize(decode(readFileSync(PAGE_FILE, "utf8")));
  } catch {
    return blank();
  }
}

/** 原子写：先写临时文件再 rename，页面任何时刻读到的都是完整的一份。 */
function writeData(data) {
  const tmp = `${PAGE_FILE}.${process.pid}.${Date.now().toString(36)}.tmp`;
  writeFileSync(tmp, encode(data));
  renameSync(tmp, PAGE_FILE);
}

function prune(data, now) {
  for (const [id, hit] of Object.entries(data.responses)) {
    if (!hit || now - Number(hit.at || 0) > RESPONSE_KEEP) delete data.responses[id];
  }
  for (const [id, at] of Object.entries(data.claims)) {
    if (now - Number(at || 0) > CLAIM_KEEP) delete data.claims[id];
  }
  const kept = Object.entries(data.responses).sort((one, two) => Number(two[1]?.at || 0) - Number(one[1]?.at || 0));
  if (kept.length > RESPONSE_MAX) for (const [id] of kept.slice(RESPONSE_MAX)) delete data.responses[id];
  if (data.events.length > EVENT_MAX) data.events.splice(0, data.events.length - EVENT_MAX);
}

// 读—改—写串成一条链：本进程里并发的写入不会互相盖掉；别的进程写进来的内容也会被合并。
let chain = Promise.resolve();
function update(mutate) {
  const run = chain.then(() => {
    const data = readData();
    const result = mutate(data);
    const now = Date.now();
    prune(data, now);
    data.version = VERSION;
    data.seq = (Number(data.seq) || 0) + 1;
    data.generated = new Date(now).toISOString();
    writeData(data);
    return result;
  });
  chain = run.then(() => {}, () => {});
  return run;
}

/* ───────── 本地服务：找它，或者起它 ───────── */

let own = null; // 本进程 startService 的返回值
let starting = null;
let target = null; // { port, key }：能通过口令校验的那个实例

function readState(dataDir) {
  try {
    const value = JSON.parse(readFileSync(join(dataDir, STATE_FILE), "utf8"));
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
}

function writeState(dataDir, value) {
  try {
    mkdirSync(dataDir, { recursive: true });
    const file = join(dataDir, STATE_FILE);
    const tmp = `${file}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(value));
    renameSync(tmp, file);
    return true;
  } catch {
    return false;
  }
}

async function ping(port) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/ping`, { signal: AbortSignal.timeout(1500) });
    if (!response.ok) return null;
    const reply = await response.json();
    return reply && reply.service === SERVICE ? reply : null;
  } catch {
    return null;
  }
}

async function authorized(port, key) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/settings`, {
      headers: { [KEY_HEADER]: key, accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * 找到能用的服务：
 *   1. 已经在跑（插件被新 options 重启、但旧宿主还没退）：读 dataDir 里的 1api-bridge.json，
 *      拿里面的端口和口令直接复用——startService 每次启动都换口令，不知道口令就没法调接口。
 *   2. 没有可用的：自己 startService。它抢不到端口时会先在临时端口待命（role=secondary），
 *      等旧实例退出再接管；这段时间返回 null，由后台重试。
 */
async function resolveTarget(ctx) {
  const saved = readState(ctx.dataDir);
  const ports = [...new Set([Number(saved?.port) || 0, ctx.port].filter((value) => value > 0))];
  for (const candidate of ports) {
    const reply = await ping(candidate);
    if (!reply) continue;
    let port = candidate;
    if (reply.role !== "primary" && Number(reply.primary?.port) > 0) {
      const primary = await ping(Number(reply.primary.port));
      if (!primary) continue;
      port = Number(reply.primary.port);
    }
    if (!saved?.key || !(await authorized(port, String(saved.key)))) continue;
    return { port, key: String(saved.key), reused: true };
  }

  if (!starting) {
    starting = startService({
      port: ctx.port,
      configDir: ctx.configDir,
      dataDir: ctx.dataDir,
      log: ctx.log,
    }).then((value) => {
      own = value;
      return value;
    }, (error) => {
      starting = null;
      throw error;
    });
  }
  const service = await starting;
  if (service.role === "primary") {
    writeState(ctx.dataDir, { port: service.port, key: service.key, pid: process.pid, at: Date.now() });
    return { port: service.port, key: service.key, reused: false };
  }
  // 待命实例：主实例（多半是上一个宿主进程起的）拿着数据目录。等它退，或者等自己接管。
  const reply = await ping(service.port);
  const primaryPort = Number(reply?.primary?.port) || 0;
  if (primaryPort && saved?.key && (await authorized(primaryPort, String(saved.key)))) {
    return { port: primaryPort, key: String(saved.key), reused: true };
  }
  return null;
}

async function ensureTarget(ctx, refresh = false) {
  if (target && !refresh) return target;
  const found = await resolveTarget(ctx);
  target = found;
  return found;
}

/* ───────── 调本地服务 ───────── */

function buildUrl(port, path, query) {
  const search = new URLSearchParams();
  for (const [name, value] of Object.entries(query && typeof query === "object" ? query : {})) {
    if (value === undefined || value === null || value === "") continue;
    search.set(name, String(value));
  }
  const suffix = search.toString() ? `?${search.toString()}` : "";
  return `http://127.0.0.1:${port}/api/${path}${suffix}`;
}

async function callApi(tgt, method, path, query, body) {
  const headers = { [KEY_HEADER]: tgt.key, accept: "application/json" };
  const init = { method, headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT) };
  if (body !== undefined) {
    headers["content-type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  const response = await fetch(buildUrl(tgt.port, path, query), init);
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }
  return { status: response.status, ok: response.ok, data };
}

function validPath(path) {
  if (typeof path !== "string" || !PATH_OK.test(path) || path.startsWith("/")) return false;
  // 服务端会把每一段 decodeURIComponent 再用：这里先按同样的规则看一遍，
  // 不让编码过的 / 或 .. 把路径带出 /api/。
  for (const segment of path.split("/")) {
    if (!segment) return false;
    let decoded;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      return false;
    }
    if (decoded === "." || decoded === ".." || decoded.includes("/") || decoded.includes("\\") || decoded.includes("\0")) return false;
  }
  return true;
}

async function execute(ctx, request) {
  const method = String(request.method || "GET").toUpperCase();
  if (!METHODS.has(method)) return { status: 400, data: null, error: `unsupported method: ${method}` };
  if (!validPath(request.path)) return { status: 400, data: null, error: "bad path" };
  const age = Date.now() - Number(request.at || 0);
  if (!Number.isFinite(age) || age > MAX_REQUEST_AGE) {
    return { status: 0, data: null, error: "the request expired before the host picked it up" };
  }
  const body = request.body === undefined || request.body === null ? undefined : request.body;
  if (body !== undefined && typeof body !== "object") return { status: 400, data: null, error: "bad body" };

  let tgt = await ensureTarget(ctx);
  for (let attempt = 0; attempt < 3; attempt++) {
    if (!tgt) return { status: 0, data: null, error: "the local fingerprint service is not ready yet" };
    let out;
    try {
      out = await callApi(tgt, method, request.path, request.query, body);
    } catch (error) {
      // 连接被拒 / 超时：服务可能刚被换掉，重新找一次再试。
      if (attempt < 2) {
        tgt = await ensureTarget(ctx, true);
        continue;
      }
      return { status: 0, data: null, error: `network: ${messageOf(error)}` };
    }
    // 409 = 那个端口上的是待命实例；401 = 口令换了。两种都重新找一次目标。
    if ((out.status === 409 && out.data?.primaryPort) || out.status === 401) {
      tgt = await ensureTarget(ctx, true);
      if (tgt && attempt < 2) continue;
    }
    return {
      status: out.status,
      data: out.data,
      error: out.ok ? null : (out.data && out.data.error) || `HTTP ${out.status}`,
    };
  }
  return { status: 0, data: null, error: "the local fingerprint service moved; try again" };
}

/* ───────── 请求、快照、事件 ───────── */

const handled = new Set(); // 本进程里已经接手过的 id
let lastId = ""; // 最近一次执行的 id（重启后靠 data.js 里的 responses / claims 继续防重）

async function handleRequest(ctx, request) {
  const id = String(request.id || "");
  if (!ID_OK.test(id)) return;
  if (id === lastId || handled.has(id)) return;

  // 先在 data.js 里“认领”：别的宿主进程（重启前后）看到这个 id 就不会再执行一遍。
  const claimed = await update((data) => {
    if (data.responses[id] || data.claims[id]) return false;
    data.claims[id] = Date.now();
    return true;
  });
  if (!claimed) return;
  handled.add(id);
  lastId = id;

  let hit;
  try {
    const result = await execute(ctx, request);
    hit = { id, status: result.status, data: result.data === undefined ? null : result.data, error: result.error || null, at: Date.now() };
  } catch (error) {
    hit = { id, status: 0, data: null, error: `network: ${messageOf(error)}`, at: Date.now() };
  }
  await update((data) => {
    data.responses[id] = hit;
    delete data.claims[id];
  });
  markSnapshotDirty(ctx);
}

let snapshotTimer = 0;
let snapshotBusy = false;
let snapshotAgain = false;

async function writeSnapshot(ctx) {
  if (snapshotBusy) {
    snapshotAgain = true;
    return;
  }
  snapshotBusy = true;
  try {
    let tgt = null;
    try {
      tgt = await ensureTarget(ctx);
    } catch (error) {
      await update((data) => { data.service = { port: ctx.port, ok: false, error: messageOf(error), at: Date.now() }; });
      return;
    }
    if (!tgt) {
      await update((data) => { data.service = { port: ctx.port, ok: false, error: "the local fingerprint service is not ready yet", at: Date.now() }; });
      return;
    }
    let out;
    try {
      out = await callApi(tgt, "GET", "bootstrap");
    } catch (error) {
      await update((data) => { data.service = { port: tgt.port, ok: false, error: messageOf(error), at: Date.now() }; });
      return;
    }
    if (!out.ok || !out.data) {
      await update((data) => { data.service = { port: tgt.port, ok: false, error: (out.data && out.data.error) || `HTTP ${out.status}`, at: Date.now() }; });
      return;
    }
    await update((data) => {
      data.bootstrap = { at: Date.now(), data: out.data };
      data.service = { port: tgt.port, ok: true, error: null, at: Date.now() };
    });
  } finally {
    snapshotBusy = false;
    if (snapshotAgain) {
      snapshotAgain = false;
      markSnapshotDirty(ctx);
    }
  }
}

function markSnapshotDirty(ctx) {
  if (snapshotTimer) return;
  snapshotTimer = setTimeout(() => {
    snapshotTimer = 0;
    writeSnapshot(ctx).catch((error) => ctx.log("error", `snapshot failed: ${messageOf(error)}`));
  }, SNAPSHOT_DIRTY_MS);
  snapshotTimer.unref?.();
}

let eventBuffer = [];
let flushTimer = 0;

function queueEvent(name, data) {
  if (name === "ping") return;
  eventBuffer.push({ name, data });
  if (eventBuffer.length > EVENT_MAX) eventBuffer.splice(0, eventBuffer.length - EVENT_MAX);
  if (!flushTimer) {
    flushTimer = setTimeout(() => {
      flushTimer = 0;
      const batch = eventBuffer;
      eventBuffer = [];
      update((data) => {
        for (const item of batch) {
          data.eventSeq = (Number(data.eventSeq) || 0) + 1;
          data.events.push({ seq: data.eventSeq, name: item.name, data: item.data, at: Date.now() });
        }
      }).catch(() => {});
    }, EVENT_FLUSH_MS);
    flushTimer.unref?.();
  }
}

let streamAbort = null;
let streamTimer = 0;

function parseFrames(buffer, onFrame) {
  let cut = buffer.indexOf("\n\n");
  while (cut >= 0) {
    const frame = buffer.slice(0, cut);
    buffer = buffer.slice(cut + 2);
    let name = "message";
    const lines = [];
    for (const line of frame.split("\n")) {
      if (!line || line.startsWith(":")) continue;
      const at = line.indexOf(":");
      const field = at < 0 ? line : line.slice(0, at);
      let value = at < 0 ? "" : line.slice(at + 1);
      if (value.startsWith(" ")) value = value.slice(1);
      if (field === "event") name = value;
      else if (field === "data") lines.push(value);
    }
    if (lines.length) {
      const raw = lines.join("\n");
      let data = null;
      try {
        data = JSON.parse(raw);
      } catch {
        data = raw;
      }
      onFrame(name, data);
    }
    cut = buffer.indexOf("\n\n");
  }
  return buffer;
}

/** 订阅服务的 /api/events，把事件写进 data.js：页面据此替代原来的 SSE。 */
async function runStream(ctx) {
  const tgt = await ensureTarget(ctx);
  if (!tgt) throw new Error("no service to subscribe to");
  streamAbort = new AbortController();
  const response = await fetch(`http://127.0.0.1:${tgt.port}/api/events`, {
    headers: { [KEY_HEADER]: tgt.key, accept: "text/event-stream" },
    signal: streamAbort.signal,
  });
  if (!response.ok || !response.body) throw new Error(`events: HTTP ${response.status}`);
  await update((data) => { data.stream = { ok: true, error: null, at: Date.now() }; });
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n?/g, "\n");
    buffer = parseFrames(buffer, (name, data) => {
      queueEvent(name, data);
      markSnapshotDirty(ctx);
    });
  }
  throw new Error("the event stream ended");
}

function startStream(ctx) {
  if (streamAbort || streamTimer) return;
  const loop = () => {
    streamTimer = 0;
    runStream(ctx)
      .catch((error) => update((data) => { data.stream = { ok: false, error: messageOf(error), at: Date.now() }; }).catch(() => {}))
      .finally(() => {
        streamAbort = null;
        streamTimer = setTimeout(loop, RETRY_MS);
        streamTimer.unref?.();
      });
  };
  loop();
}

/* ───────── 插件入口 ───────── */

let context = null;
let background = false;

function makeContext(input, options) {
  const value = Number(options?.port);
  const port = Number.isInteger(value) && value > 0 && value < 65536 ? value : DEFAULT_PORT;
  const directory = input?.directory;
  const configDir = typeof directory === "string" && isAbsolute(directory) ? directory : defaultConfigDir();
  const dataOption = typeof options?.dataDir === "string" ? options.dataDir.trim() : "";
  const dataDir = dataOption ? resolve(dataOption) : join(configDir, DEFAULT_DATA_DIR);
  const log = (level, message) => {
    try {
      input?.client?.app?.log?.({ body: { service: "fingerprint-lab-1api", level, message: String(message) } });
    } catch {
      // 日志写不进去不影响服务。
    }
  };
  return { port, configDir, dataDir, log };
}

function startBackground(ctx) {
  if (background) return;
  background = true;
  // 服务还没就绪（待命、或者刚起）时定期再找一次。
  const retry = setInterval(() => {
    if (target) return;
    ensureTarget(ctx, true).then((found) => {
      if (found) writeSnapshot(ctx).catch(() => {});
    }).catch((error) => ctx.log("error", `looking for the service failed: ${messageOf(error)}`));
  }, RETRY_MS * 2);
  retry.unref?.();
  const snapshot = setInterval(() => {
    writeSnapshot(ctx).catch((error) => ctx.log("error", `snapshot failed: ${messageOf(error)}`));
  }, SNAPSHOT_EVERY_MS);
  snapshot.unref?.();
  startStream(ctx);
}

async function handler(input, options) {
  const ctx = makeContext(input, options);
  if (!context) context = ctx;
  startBackground(ctx);

  const list = Array.isArray(options?.requests) && options.requests.length ? options.requests : options?.request ? [options.request] : [];
  for (const request of list) {
    const id = request && typeof request === "object" && typeof request.id === "string" ? request.id : "";
    if (id && ID_OK.test(id) && id !== lastId && !handled.has(id)) {
      handleRequest(ctx, request).catch((error) => ctx.log("error", `request ${id} failed: ${messageOf(error)}`));
    }
  }

  // 启动时把首屏快照准备好（最多等 8 秒，别把 Magpie 的插件调用拖住），页面一打开就有数据可读。
  try {
    await Promise.race([
      writeSnapshot(ctx),
      sleep(8_000),
    ]);
  } catch (error) {
    ctx.log("error", `snapshot failed: ${messageOf(error)}`);
  }
  return {};
}

// 两种入口形状都导出：原插件用 default 对象里的 server，workbuddy 那类插件直接导出函数。
// 两个都被调用也没关系：同一个进程里服务只起一次，同一个 request id 只执行一次。
const plugin = async (input, options) => handler(input, options);

export default {
  id: "magpie-fingerprint-lab-1api",
  server: plugin,
};

export const FingerprintLab1ApiPlugin = plugin;
// 只给本地验证用（verify 脚本）：看数据、收事件、关服务。
export const __bridge = {
  readData,
  writeData,
  resolveTarget,
  ensureTarget,
  handleRequest,
  writeSnapshot,
  queueEvent,
  stop: async () => {
    target = null;
    starting = null;
    streamAbort?.abort();
    streamAbort = null;
    await own?.close?.();
    own = null;
  },
};
// 1API 沙箱版的宿主部分。
//
// 原插件的页面会跳到 window.magpie.service（本地服务的代理地址）。1API 托管的插件页是
// iframe sandbox="allow-scripts"（没有 same-origin、没有弹窗、不能顶层导航）而且 CSP connect-src 'none'，
// 页面既连不上本地服务，也带不上门户 cookie，所以那一跳只会得到“需要先登录”或一片空白。
//
// 这里只换通信层，功能照抄原插件（lib/ vendor/ ui/ 原样保留）：
//   · 页面把一次 HTTP 请求写进插件选项：magpie.options.set({ ...options, request: { id, method, path, body, query, at } })；
//   · Magpie 用新选项重启插件，本模块收到 options.request，在宿主进程里（能连 127.0.0.1）替页面执行；
//   · 结果按 id 写进 page/data.js（globalThis.FPLAB_DATA），页面定时重新读它、按 id 取回响应；
//   · 启动时和定期把 bootstrap 快照写进 data.js，页面首屏不用等一次往返；
//   · 订阅本地服务的 /api/events，把事件也写进 data.js，页面据此替代原来的 SSE。
//
// 服务仍然是 lib/server.mjs 的 startService（只有它有供应商密钥和检测引擎）。

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { KEY_HEADER, SERVICE, defaultConfigDir, startService } from "./lib/server.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const PAGE_FILE = join(here, "page", "data.js");

const VERSION = (() => {
  try {
    return String(JSON.parse(readFileSync(join(here, "package.json"), "utf8")).version || "0.0.0");
  } catch {
    return "0.0.0";
  }
})();

/** 插件选项 port 的默认值：和原插件的 3497 错开，两个插件同装也不抢端口。 */
const DEFAULT_PORT = 3498;
/** 插件选项 dataDir 的默认值：和原插件的数据目录错开，两个插件同装也不抢 service.lock。 */
const DEFAULT_DATA_DIR = "fingerprint-lab-1api";
const STATE_FILE = "1api-bridge.json";

const METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
// 只放行 /api/ 下面的相对路径：不能有协议、不能以 / 开头、不能有 ..、不能带 ? # 和空白。
const PATH_OK = /^[A-Za-z0-9._~%!$&'()*+,;=@/-]{1,400}$/;
const ID_OK = /^[A-Za-z0-9_-]{1,64}$/;

const MAX_REQUEST_AGE = 10 * 60 * 1000; // 页面写了很久、宿主才收到的请求不再执行（和页面一侧一致）
const REQUEST_TIMEOUT = 180 * 1000; // 一次接口调用最多等这么久（下载参考库、通知测试会慢）
const RESPONSE_KEEP = 20 * 60 * 1000;
const RESPONSE_MAX = 40;
const CLAIM_KEEP = 20 * 60 * 1000;
const EVENT_MAX = 200;
const EVENT_FLUSH_MS = 300;
const SNAPSHOT_EVERY_MS = 30 * 1000;
const SNAPSHOT_DIRTY_MS = 5 * 1000;
const RETRY_MS = 2 * 1000;

const messageOf = (error) => String(error?.message || error || "unknown error");
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/* ───────── page/data.js ───────── */

const HEADER = "/* magpie-fingerprint-lab-1api · 由插件宿主（index.mjs）写入，页面只读；请勿手改 */\n";

function encode(data) {
  // JSON 里不会出现裸的 < ，转成 \u003c 之后内容里就算有 </script> 也不会被谁误判成标签。
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return `${HEADER}globalThis.FPLAB_DATA = ${json};\n`;
}

function decode(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(text.slice(start, end + 1));
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function blank() {
  return {
    version: VERSION,
    seq: 0, // 每次写文件 +1，页面用它判断“有没有新东西”
    eventSeq: 0, // 事件序号；页面按它去重
    epoch: Date.now(), // 宿主进程启动时刻；变了说明 data.js 被重写过，页面要重新对齐事件
    generated: null,
    service: null, // { port, ok, error, at }
    stream: null, // { ok, error, at }：宿主有没有连上服务的 /api/events
    bootstrap: null, // { at, data }：首屏快照
    responses: {}, // id → { id, status, data, error, at }
    claims: {}, // id → at：已接手、还没写回结果的请求（防止重启后重复执行）
    events: [], // [{ seq, name, data, at }]
  };
}

function normalize(data) {
  const out = { ...blank(), ...(data && typeof data === "object" ? data : {}) };
  if (!out.responses || typeof out.responses !== "object" || Array.isArray(out.responses)) out.responses = {};
  if (!out.claims || typeof out.claims !== "object" || Array.isArray(out.claims)) out.claims = {};
  if (!Array.isArray(out.events)) out.events = [];
  return out;
}

function readData() {
  try {
    return normalize(decode(readFileSync(PAGE_FILE, "utf8")));
  } catch {
    return blank();
  }
}

/** 原子写：先写临时文件再 rename，页面任何时刻读到的都是完整的一份。 */
function writeData(data) {
  const tmp = `${PAGE_FILE}.${process.pid}.${Date.now().toString(36)}.tmp`;
  writeFileSync(tmp, encode(data));
  renameSync(tmp, PAGE_FILE);
}

function prune(data, now) {
  for (const [id, hit] of Object.entries(data.responses)) {
    if (!hit || now - Number(hit.at || 0) > RESPONSE_KEEP) delete data.responses[id];
  }
  for (const [id, at] of Object.entries(data.claims)) {
    if (now - Number(at || 0) > CLAIM_KEEP) delete data.claims[id];
  }
  const kept = Object.entries(data.responses).sort((one, two) => Number(two[1]?.at || 0) - Number(one[1]?.at || 0));
  if (kept.length > RESPONSE_MAX) for (const [id] of kept.slice(RESPONSE_MAX)) delete data.responses[id];
  if (data.events.length > EVENT_MAX) data.events.splice(0, data.events.length - EVENT_MAX);
}

// 读—改—写串成一条链：本进程里并发的写入不会互相盖掉；别的进程写进来的内容也会被合并。
let chain = Promise.resolve();
function update(mutate) {
  const run = chain.then(() => {
    const data = readData();
    const result = mutate(data);
    const now = Date.now();
    prune(data, now);
    data.version = VERSION;
    data.seq = (Number(data.seq) || 0) + 1;
    data.generated = new Date(now).toISOString();
    writeData(data);
    return result;
  });
  chain = run.then(() => {}, () => {});
  return run;
}

/* ───────── 本地服务：找它，或者起它 ───────── */

let own = null; // 本进程 startService 的返回值
let starting = null;
let target = null; // { port, key }：能通过口令校验的那个实例

function readState(dataDir) {
  try {
    const value = JSON.parse(readFileSync(join(dataDir, STATE_FILE), "utf8"));
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
}

function writeState(dataDir, value) {
  try {
    mkdirSync(dataDir, { recursive: true });
    const file = join(dataDir, STATE_FILE);
    const tmp = `${file}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(value));
    renameSync(tmp, file);
    return true;
  } catch {
    return false;
  }
}

async function ping(port) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/ping`, { signal: AbortSignal.timeout(1500) });
    if (!response.ok) return null;
    const reply = await response.json();
    return reply && reply.service === SERVICE ? reply : null;
  } catch {
    return null;
  }
}

async function authorized(port, key) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/settings`, {
      headers: { [KEY_HEADER]: key, accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * 找到能用的服务：
 *   1. 已经在跑（插件被新 options 重启、但旧宿主还没退）：读 dataDir 里的 1api-bridge.json，
 *      拿里面的端口和口令直接复用——startService 每次启动都换口令，不知道口令就没法调接口。
 *   2. 没有可用的：自己 startService。它抢不到端口时会先在临时端口待命（role=secondary），
 *      等旧实例退出再接管；这段时间返回 null，由后台重试。
 */
async function resolveTarget(ctx) {
  const saved = readState(ctx.dataDir);
  const ports = [...new Set([Number(saved?.port) || 0, ctx.port].filter((value) => value > 0))];
  for (const candidate of ports) {
    const reply = await ping(candidate);
    if (!reply) continue;
    let port = candidate;
    if (reply.role !== "primary" && Number(reply.primary?.port) > 0) {
      const primary = await ping(Number(reply.primary.port));
      if (!primary) continue;
      port = Number(reply.primary.port);
    }
    if (!saved?.key || !(await authorized(port, String(saved.key)))) continue;
    return { port, key: String(saved.key), reused: true };
  }

  if (!starting) {
    starting = startService({
      port: ctx.port,
      configDir: ctx.configDir,
      dataDir: ctx.dataDir,
      log: ctx.log,
    }).then((value) => {
      own = value;
      return value;
    }, (error) => {
      starting = null;
      throw error;
    });
  }
  const service = await starting;
  if (service.role === "primary") {
    writeState(ctx.dataDir, { port: service.port, key: service.key, pid: process.pid, at: Date.now() });
    return { port: service.port, key: service.key, reused: false };
  }
  // 待命实例：主实例（多半是上一个宿主进程起的）拿着数据目录。等它退，或者等自己接管。
  const reply = await ping(service.port);
  const primaryPort = Number(reply?.primary?.port) || 0;
  if (primaryPort && saved?.key && (await authorized(primaryPort, String(saved.key)))) {
    return { port: primaryPort, key: String(saved.key), reused: true };
  }
  return null;
}

async function ensureTarget(ctx, refresh = false) {
  if (target && !refresh) return target;
  const found = await resolveTarget(ctx);
  target = found;
  return found;
}

/* ───────── 调本地服务 ───────── */

function buildUrl(port, path, query) {
  const search = new URLSearchParams();
  for (const [name, value] of Object.entries(query && typeof query === "object" ? query : {})) {
    if (value === undefined || value === null || value === "") continue;
    search.set(name, String(value));
  }
  const suffix = search.toString() ? `?${search.toString()}` : "";
  return `http://127.0.0.1:${port}/api/${path}${suffix}`;
}

async function callApi(tgt, method, path, query, body) {
  const headers = { [KEY_HEADER]: tgt.key, accept: "application/json" };
  const init = { method, headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT) };
  if (body !== undefined) {
    headers["content-type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  const response = await fetch(buildUrl(tgt.port, path, query), init);
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }
  return { status: response.status, ok: response.ok, data };
}

function validPath(path) {
  if (typeof path !== "string" || !PATH_OK.test(path) || path.startsWith("/")) return false;
  // 服务端会把每一段 decodeURIComponent 再用：这里先按同样的规则看一遍，
  // 不让编码过的 / 或 .. 把路径带出 /api/。
  for (const segment of path.split("/")) {
    if (!segment) return false;
    let decoded;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      return false;
    }
    if (decoded === "." || decoded === ".." || decoded.includes("/") || decoded.includes("\\") || decoded.includes("\0")) return false;
  }
  return true;
}

async function execute(ctx, request) {
  const method = String(request.method || "GET").toUpperCase();
  if (!METHODS.has(method)) return { status: 400, data: null, error: `unsupported method: ${method}` };
  if (!validPath(request.path)) return { status: 400, data: null, error: "bad path" };
  const age = Date.now() - Number(request.at || 0);
  if (!Number.isFinite(age) || age > MAX_REQUEST_AGE) {
    return { status: 0, data: null, error: "the request expired before the host picked it up" };
  }
  const body = request.body === undefined || request.body === null ? undefined : request.body;
  if (body !== undefined && typeof body !== "object") return { status: 400, data: null, error: "bad body" };

  let tgt = await ensureTarget(ctx);
  for (let attempt = 0; attempt < 3; attempt++) {
    if (!tgt) return { status: 0, data: null, error: "the local fingerprint service is not ready yet" };
    let out;
    try {
      out = await callApi(tgt, method, request.path, request.query, body);
    } catch (error) {
      // 连接被拒 / 超时：服务可能刚被换掉，重新找一次再试。
      if (attempt < 2) {
        tgt = await ensureTarget(ctx, true);
        continue;
      }
      return { status: 0, data: null, error: `network: ${messageOf(error)}` };
    }
    // 409 = 那个端口上的是待命实例；401 = 口令换了。两种都重新找一次目标。
    if ((out.status === 409 && out.data?.primaryPort) || out.status === 401) {
      tgt = await ensureTarget(ctx, true);
      if (tgt && attempt < 2) continue;
    }
    return {
      status: out.status,
      data: out.data,
      error: out.ok ? null : (out.data && out.data.error) || `HTTP ${out.status}`,
    };
  }
  return { status: 0, data: null, error: "the local fingerprint service moved; try again" };
}

/* ───────── 请求、快照、事件 ───────── */

const handled = new Set(); // 本进程里已经接手过的 id
let lastId = ""; // 最近一次执行的 id（重启后靠 data.js 里的 responses / claims 继续防重）

async function handleRequest(ctx, request) {
  const id = String(request.id || "");
  if (!ID_OK.test(id)) return;
  if (id === lastId || handled.has(id)) return;

  // 先在 data.js 里“认领”：别的宿主进程（重启前后）看到这个 id 就不会再执行一遍。
  const claimed = await update((data) => {
    if (data.responses[id] || data.claims[id]) return false;
    data.claims[id] = Date.now();
    return true;
  });
  if (!claimed) return;
  handled.add(id);
  lastId = id;

  let hit;
  try {
    const result = await execute(ctx, request);
    hit = { id, status: result.status, data: result.data === undefined ? null : result.data, error: result.error || null, at: Date.now() };
  } catch (error) {
    hit = { id, status: 0, data: null, error: `network: ${messageOf(error)}`, at: Date.now() };
  }
  await update((data) => {
    data.responses[id] = hit;
    delete data.claims[id];
  });
  markSnapshotDirty(ctx);
}

let snapshotTimer = 0;
let snapshotBusy = false;
let snapshotAgain = false;

async function writeSnapshot(ctx) {
  if (snapshotBusy) {
    snapshotAgain = true;
    return;
  }
  snapshotBusy = true;
  try {
    let tgt = null;
    try {
      tgt = await ensureTarget(ctx);
    } catch (error) {
      await update((data) => { data.service = { port: ctx.port, ok: false, error: messageOf(error), at: Date.now() }; });
      return;
    }
    if (!tgt) {
      await update((data) => { data.service = { port: ctx.port, ok: false, error: "the local fingerprint service is not ready yet", at: Date.now() }; });
      return;
    }
    let out;
    try {
      out = await callApi(tgt, "GET", "bootstrap");
    } catch (error) {
      await update((data) => { data.service = { port: tgt.port, ok: false, error: messageOf(error), at: Date.now() }; });
      return;
    }
    if (!out.ok || !out.data) {
      await update((data) => { data.service = { port: tgt.port, ok: false, error: (out.data && out.data.error) || `HTTP ${out.status}`, at: Date.now() }; });
      return;
    }
    await update((data) => {
      data.bootstrap = { at: Date.now(), data: out.data };
      data.service = { port: tgt.port, ok: true, error: null, at: Date.now() };
    });
  } finally {
    snapshotBusy = false;
    if (snapshotAgain) {
      snapshotAgain = false;
      markSnapshotDirty(ctx);
    }
  }
}

function markSnapshotDirty(ctx) {
  if (snapshotTimer) return;
  snapshotTimer = setTimeout(() => {
    snapshotTimer = 0;
    writeSnapshot(ctx).catch((error) => ctx.log("error", `snapshot failed: ${messageOf(error)}`));
  }, SNAPSHOT_DIRTY_MS);
  snapshotTimer.unref?.();
}

let eventBuffer = [];
let flushTimer = 0;

function queueEvent(name, data) {
  if (name === "ping") return;
  eventBuffer.push({ name, data });
  if (eventBuffer.length > EVENT_MAX) eventBuffer.splice(0, eventBuffer.length - EVENT_MAX);
  if (!flushTimer) {
    flushTimer = setTimeout(() => {
      flushTimer = 0;
      const batch = eventBuffer;
      eventBuffer = [];
      update((data) => {
        for (const item of batch) {
          data.eventSeq = (Number(data.eventSeq) || 0) + 1;
          data.events.push({ seq: data.eventSeq, name: item.name, data: item.data, at: Date.now() });
        }
      }).catch(() => {});
    }, EVENT_FLUSH_MS);
    flushTimer.unref?.();
  }
}

let streamAbort = null;
let streamTimer = 0;

function parseFrames(buffer, onFrame) {
  let cut = buffer.indexOf("\n\n");
  while (cut >= 0) {
    const frame = buffer.slice(0, cut);
    buffer = buffer.slice(cut + 2);
    let name = "message";
    const lines = [];
    for (const line of frame.split("\n")) {
      if (!line || line.startsWith(":")) continue;
      const at = line.indexOf(":");
      const field = at < 0 ? line : line.slice(0, at);
      let value = at < 0 ? "" : line.slice(at + 1);
      if (value.startsWith(" ")) value = value.slice(1);
      if (field === "event") name = value;
      else if (field === "data") lines.push(value);
    }
    if (lines.length) {
      const raw = lines.join("\n");
      let data = null;
      try {
        data = JSON.parse(raw);
      } catch {
        data = raw;
      }
      onFrame(name, data);
    }
    cut = buffer.indexOf("\n\n");
  }
  return buffer;
}

/** 订阅服务的 /api/events，把事件写进 data.js：页面据此替代原来的 SSE。 */
async function runStream(ctx) {
  const tgt = await ensureTarget(ctx);
  if (!tgt) throw new Error("no service to subscribe to");
  streamAbort = new AbortController();
  const response = await fetch(`http://127.0.0.1:${tgt.port}/api/events`, {
    headers: { [KEY_HEADER]: tgt.key, accept: "text/event-stream" },
    signal: streamAbort.signal,
  });
  if (!response.ok || !response.body) throw new Error(`events: HTTP ${response.status}`);
  await update((data) => { data.stream = { ok: true, error: null, at: Date.now() }; });
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n?/g, "\n");
    buffer = parseFrames(buffer, (name, data) => {
      queueEvent(name, data);
      markSnapshotDirty(ctx);
    });
  }
  throw new Error("the event stream ended");
}

function startStream(ctx) {
  if (streamAbort || streamTimer) return;
  const loop = () => {
    streamTimer = 0;
    runStream(ctx)
      .catch((error) => update((data) => { data.stream = { ok: false, error: messageOf(error), at: Date.now() }; }).catch(() => {}))
      .finally(() => {
        streamAbort = null;
        streamTimer = setTimeout(loop, RETRY_MS);
        streamTimer.unref?.();
      });
  };
  loop();
}

/* ───────── 插件入口 ───────── */

let context = null;
let background = false;

function makeContext(input, options) {
  const value = Number(options?.port);
  const port = Number.isInteger(value) && value > 0 && value < 65536 ? value : DEFAULT_PORT;
  const directory = input?.directory;
  const configDir = typeof directory === "string" && isAbsolute(directory) ? directory : defaultConfigDir();
  const dataOption = typeof options?.dataDir === "string" ? options.dataDir.trim() : "";
  const dataDir = dataOption ? resolve(dataOption) : join(configDir, DEFAULT_DATA_DIR);
  const log = (level, message) => {
    try {
      input?.client?.app?.log?.({ body: { service: "fingerprint-lab-1api", level, message: String(message) } });
    } catch {
      // 日志写不进去不影响服务。
    }
  };
  return { port, configDir, dataDir, log };
}

function startBackground(ctx) {
  if (background) return;
  background = true;
  // 服务还没就绪（待命、或者刚起）时定期再找一次。
  const retry = setInterval(() => {
    if (target) return;
    ensureTarget(ctx, true).then((found) => {
      if (found) writeSnapshot(ctx).catch(() => {});
    }).catch((error) => ctx.log("error", `looking for the service failed: ${messageOf(error)}`));
  }, RETRY_MS * 2);
  retry.unref?.();
  const snapshot = setInterval(() => {
    writeSnapshot(ctx).catch((error) => ctx.log("error", `snapshot failed: ${messageOf(error)}`));
  }, SNAPSHOT_EVERY_MS);
  snapshot.unref?.();
  startStream(ctx);
}

async function handler(input, options) {
  const ctx = makeContext(input, options);
  if (!context) context = ctx;
  startBackground(ctx);

  const request = options?.request;
  const id = request && typeof request === "object" && typeof request.id === "string" ? request.id : "";
  if (id && ID_OK.test(id) && id !== lastId && !handled.has(id)) {
    // 不等它做完：插件调用马上返回，结果稍后写进 page/data.js，页面自己来取。
    handleRequest(ctx, request).catch((error) => ctx.log("error", `request ${id} failed: ${messageOf(error)}`));
  }

  // 启动时把首屏快照准备好（最多等 8 秒，别把 Magpie 的插件调用拖住），页面一打开就有数据可读。
  try {
    await Promise.race([
      writeSnapshot(ctx),
      sleep(8_000),
    ]);
  } catch (error) {
    ctx.log("error", `snapshot failed: ${messageOf(error)}`);
  }
  return {};
}

// 两种入口形状都导出：原插件用 default 对象里的 server，workbuddy 那类插件直接导出函数。
// 两个都被调用也没关系：同一个进程里服务只起一次，同一个 request id 只执行一次。
const plugin = async (input, options) => handler(input, options);

export default {
  id: "magpie-fingerprint-lab-1api",
  server: plugin,
};

export const FingerprintLab1ApiPlugin = plugin;
// 只给本地验证用（verify 脚本）：看数据、收事件、关服务。
export const __bridge = {
  readData,
  writeData,
  resolveTarget,
  ensureTarget,
  handleRequest,
  writeSnapshot,
  queueEvent,
  stop: async () => {
    target = null;
    starting = null;
    streamAbort?.abort();
    streamAbort = null;
    await own?.close?.();
    own = null;
  },
};
