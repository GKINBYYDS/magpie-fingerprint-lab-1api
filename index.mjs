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

import { spawn } from "node:child_process";
import { mkdirSync, openSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { KEY_HEADER, SERVICE, defaultConfigDir } from "./lib/server.mjs";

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

let starting = null; // 正在拉起独立服务子进程（本进程内去重）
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
  let saved = readState(ctx.dataDir);
  // 插件更新后旧子进程还在跑旧代码：版本对不上就杀掉重起（它上面挂着的检测会标中断，
  // 但那是更新瞬间的事；不杀的话新代码永远不生效）。
  if (saved?.pid && saved.version !== VERSION) {
    try { process.kill(Number(saved.pid), "SIGTERM"); } catch {}
    saved = null;
    await sleep(1000);
  }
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

  // 服务必须跑在独立子进程里，不能跑在插件宿主进程里：
  // 页面每次 options.set 都会让 Magpie 重启插件、回收旧宿主，宿主里的服务跟着被杀，
  // 正在跑的检测就被标成“已中断”（实测 1.7~5 秒就中断）。detached 子进程不受宿主重启影响，
  // 它启动后把端口+口令写进 1api-bridge.json（见 serve.mjs），这里轮询等它就绪。
  if (!starting) {
    starting = (async () => {
      mkdirSync(ctx.dataDir, { recursive: true });
      const lockFile = join(ctx.dataDir, "1api-spawn.lock");
      let spawned = false;
      try {
        writeFileSync(lockFile, String(process.pid), { flag: "wx" });
        spawned = true;
      } catch {
        try { if (Date.now() - statSync(lockFile).mtimeMs > 30000) { rmSync(lockFile, { force: true }); writeFileSync(lockFile, String(process.pid), { flag: "wx" }); spawned = true; } } catch {}
      }
      if (spawned) {
        try {
          const logFd = openSync(join(ctx.dataDir, "1api-service.log"), "a");
          const child = spawn(process.execPath, [join(here, "serve.mjs"), "--port", String(ctx.port), "--config", ctx.configDir, "--data", ctx.dataDir], {
            detached: true, stdio: ["ignore", logFd, logFd], cwd: here,
          });
          child.unref();
          ctx.log("info", `spawned detached fingerprint service pid=${child.pid} port=${ctx.port}`);
        } finally {
          setTimeout(() => { try { rmSync(lockFile, { force: true }); } catch {} }, 15000).unref?.();
        }
      }
      for (let i = 0; i < 40; i++) {
        await sleep(500);
        const nowSaved = readState(ctx.dataDir);
        const reply = await ping(ctx.port);
        if (reply?.role === "primary" && nowSaved?.key && (await authorized(ctx.port, String(nowSaved.key)))) {
          return { port: ctx.port, key: String(nowSaved.key), reused: false };
        }
        if (reply && reply.role !== "primary" && Number(reply.primary?.port) > 0 && nowSaved?.key && (await authorized(Number(reply.primary.port), String(nowSaved.key)))) {
          return { port: Number(reply.primary.port), key: String(nowSaved.key), reused: true };
        }
      }
      return null;
    })().finally(() => { starting = null; });
  }
  return starting;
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
    if (data.responses[id]) return false;
    // claim 超过 20 秒还没结果 = 接手的宿主已被回收，允许重发接管（否则同 id 永远卡死）。
    if (data.claims[id] && Date.now() - Number(data.claims[id]) < 20000) return false;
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
  // 不 unref：信箱宿主需要常驻，进程自然退出后 options.set 唤不醒它，页面会一直“连接中”。
  const snapshot = setInterval(() => {
    writeSnapshot(ctx).catch((error) => ctx.log("error", `snapshot failed: ${messageOf(error)}`));
  }, SNAPSHOT_EVERY_MS);
  startStream(ctx);
}

async function handler(input, options) {
  const ctx = makeContext(input, options);
  if (!context) context = ctx;
  startBackground(ctx);

  // 双开页面各写 slot_<pageId> 分槽，全部合并、按 id 去重；过期信箱不重放写操作。
  const byId = new Map();
  const pushReq = (r) => { if (r && typeof r === "object" && typeof r.id === "string" && !byId.has(r.id) && (!r.at || Date.now() - r.at < 10 * 60 * 1000)) byId.set(r.id, r); };
  for (const [key, value] of Object.entries(options || {})) if (key.startsWith("slot_") && Array.isArray(value)) value.forEach(pushReq);
  if (Array.isArray(options?.requests)) options.requests.forEach(pushReq);
  if (options?.request) pushReq(options.request);
  const list = [...byId.values()];
  const jobs = [];
  for (const request of list) {
    const id = request && typeof request === "object" && typeof request.id === "string" ? request.id : "";
    if (id && ID_OK.test(id) && id !== lastId && !handled.has(id)) {
      jobs.push(handleRequest(ctx, request).catch((error) => ctx.log("error", `request ${id} failed: ${messageOf(error)}`)));
    }
  }
  // 等请求处理完再返回（最多 25 秒）：宿主一返回就可能被 magpie 回收，
  // 不等的话 claim 写了、结果没写，页面只能干等超时。
  if (jobs.length) await Promise.race([Promise.all(jobs), sleep(25000)]);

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

const plugin = async (input, options) => handler(input, options);

// 只导出这一个对象：入口导出的每个函数都会被 magpie 当作插件调用（原插件注释），
// 多导出会让宿主重复调用、加速旧宿主回收。
export default {
  id: "magpie-fingerprint-lab-1api",
  server: plugin,
};
