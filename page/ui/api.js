// 1API 版传输层：沙箱无网络，请求写进 options 信箱，结果从 data.js 轮询读回。
// 速度优化：同批请求合并一次 options.set（旧版串行+每次节流1.3s，切换界面要等数秒）；
// GET 短缓存+在途去重，切换界面命中缓存即时返回；轮询 700ms→自适应 60ms 起。
let seq = 0;
let lastSet = 0;
const pending = []; // {id,method,path,query,body,resolve,reject}
let flushTimer = null;
const cache = new Map(); // key -> {at,data}
const inflight = new Map(); // key -> Promise
const TTL = { bootstrap: 8000, board: 20000, caps: 20000, schedules: 20000, presets: 30000, overrides: 30000, bank: 30000, notify: 30000, autooff: 30000, runs: 10000, trends: 30000 };
const ttlOf = (path) => TTL[path.split("/")[0]] || 0;

function loadData() {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `data.js?t=${Date.now()}`;
    script.onload = () => { script.remove(); resolve(globalThis.FPLAB || null); };
    script.onerror = () => { script.remove(); resolve(null); };
    document.head.append(script);
  });
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function flush() {
  flushTimer = null;
  const batch = pending.splice(0, pending.length);
  if (!batch.length) return;
  const current = await window.magpie.options.get().catch(() => ({}));
  const requests = batch.map(({ id, method, path, query, body }) => ({ id, method, path, query, body, at: Date.now() }));
  for (let attempt = 0; ; attempt += 1) {
    const wait = lastSet + 1300 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    try {
      lastSet = Date.now();
      // request 保留首条兼容旧宿主；requests 为批量（新宿主并行处理）。
      await window.magpie.options.set({ ...current, request: requests[0], requests });
      break;
    } catch (error) {
      if (attempt >= 5) { for (const b of batch) b.reject(error); return; }
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  const remaining = new Map(batch.map((b) => [b.id, b]));
  const deadline = Date.now() + 180000;
  let delay = 60;
  while (remaining.size && Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, delay));
    delay = Math.min(delay * 1.6, 500);
    const state = await loadData();
    for (const [id, b] of [...remaining]) {
      const reply = state?.responses?.[id];
      if (!reply) continue;
      remaining.delete(id);
      if (reply.status >= 200 && reply.status < 300) b.resolve(reply.data);
      else b.reject(new ApiError((reply.data && reply.data.error) || `HTTP ${reply.status}`, reply.status));
    }
  }
  for (const b of remaining.values()) b.reject(new ApiError("信箱超时：宿主未回包", 0));
}

export function request(method, path, opts = {}) {
  const isGet = method === "GET";
  const key = isGet ? `${path}?${JSON.stringify(opts.query || {})}` : null;
  if (isGet && ttlOf(path)) {
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < ttlOf(path)) return Promise.resolve(hit.data);
    if (inflight.has(key)) return inflight.get(key);
  }
  if (!isGet) cache.clear(); // 任何写操作后旧缓存作废，避免切回看到旧数据
  const promise = new Promise((resolve, reject) => {
    const id = `r${Date.now().toString(36)}${(seq += 1)}${Math.random().toString(36).slice(2, 8)}`;
    pending.push({ id, method, path, query: opts.query, body: opts.body, resolve, reject });
    if (!flushTimer) flushTimer = setTimeout(flush, 25); // 25ms 窗口合并同批
  });
  if (isGet && ttlOf(path)) {
    inflight.set(key, promise);
    promise.then((data) => cache.set(key, { at: Date.now(), data }), () => {}).finally(() => inflight.delete(key));
  }
  return promise;
}

// 预取：空闲/悬停导航时提前把各界面数据拉进缓存，点进去即时显示。
export function prefetch(view) {
  const jobs = {
    detect: () => request("GET", "bootstrap"),
    caps: () => request("GET", "caps"),
    board: () => request("GET", "board"),
    history: () => request("GET", "runs", { query: { providerId: "", model: "", groupId: "", verdict: "", origin: "", limit: 100 } }),
    schedules: () => request("GET", "schedules"),
    settings: () => request("GET", "bootstrap"),
  };
  try { jobs[view]?.().catch(() => {}); } catch {}
}
export function prefetchAll() { for (const v of ["board", "caps", "history", "schedules"]) prefetch(v); }

const get = (path, query, signal) => request("GET", path, { query, signal });
const post = (path, body = {}) => request("POST", path, { body });
const patch = (path, body) => request("PATCH", path, { body });
const del = (path) => request("DELETE", path);
const enc = encodeURIComponent;

export const api = {
  bootstrap: () => get("bootstrap"),
  patchSettings: (part) => patch("settings", part),
  getNotify: () => get("notify"),
  saveNotify: (body) => request("PUT", "notify", { body }),
  testNotify: (channel) => post("notify/test", { channel }),
  testProxy: (body) => post("proxy-test", body),
  getAutoOff: () => get("autooff"),
  saveAutoOff: (body) => request("PUT", "autooff", { body }),
  testAutoOff: (adminKey) => post("autooff/test", adminKey ? { adminKey } : {}),
  autoOffEntry: (id, action) => post(`autooff/entries/${enc(id)}/${action}`),
  caps: () => get("caps"),
  capRun: (id) => get(`caps/${enc(id)}`),
  startCaps: (body) => post("caps", body),
  cancelCaps: (id) => post(`caps/${enc(id)}/cancel`),
  deleteCaps: (ids) => post("caps/delete", { ids }),
  capsGallery: (filter) => post("caps/gallery", filter),
  deleteCapsArt: (ids) => post("caps/art-delete", { ids }),
  saveCapsBank: (bank) => request("PUT", "caps/bank", { body: bank }),
  qqOpenid: (body, signal) => request("POST", "notify/qq-openid", { body, signal }),

  syncProviders: () => post("providers/sync"),
  createProvider: (body) => post("providers", body),
  updateProvider: (id, body) => patch(`providers/${enc(id)}`, body),
  deleteProvider: (id) => del(`providers/${enc(id)}`),
  pullModels: (id) => post(`providers/${enc(id)}/models`),
  // order: 供应商 id 的完整顺序；null = 恢复跟随 magpie。
  setProviderOrder: (order) => request("PUT", "providers/order", { body: { order } }),

  challenges: (body) => post("challenges", body),

  startRuns: (body) => post("runs", body),
  listRuns: (query, signal) => get("runs", query, signal),
  getRun: (id) => get(`runs/${enc(id)}`),
  cancelRun: (id) => post(`runs/${enc(id)}/cancel`),
  resumeRun: (id) => post(`runs/${enc(id)}/resume`),
  resample: (id, body) => post(`runs/${enc(id)}/resample`, body),
  verify: (id) => post(`runs/${enc(id)}/verify`),
  deleteRuns: (ids) => post("runs/delete", { ids }),
  // 由本地服务写到导出目录，返回 { path, dir }。
  saveExport: (ids) => post("export/save", { ids }),

  board: () => get("board"),
  checkup: (body) => post("checkup", body),
  trends: (query) => get("trends", query),

  listPresets: () => get("presets"),
  createPreset: (body) => post("presets", body),
  updatePreset: (id, body) => patch(`presets/${enc(id)}`, body),
  deletePreset: (id) => del(`presets/${enc(id)}`),
  restorePresets: () => post("presets/restore"),

  listOverrides: () => get("overrides"),
  createOverride: (body) => post("overrides", body),
  updateOverride: (id, body) => patch(`overrides/${enc(id)}`, body),
  deleteOverride: (id) => del(`overrides/${enc(id)}`),
  setOverrideOrder: (order) => request("PUT", "overrides/order", { body: { order } }),

  listSchedules: () => get("schedules"),
  createSchedule: (body) => post("schedules", body),
  updateSchedule: (id, body) => patch(`schedules/${enc(id)}`, body),
  deleteSchedule: (id) => del(`schedules/${enc(id)}`),
  runSchedule: (id) => post(`schedules/${enc(id)}/run`),

  bank: () => get("bank"),
  updateBank: (force) => post("bank/update", { force: Boolean(force) }),

  syncClients: () => post("clients/sync"),
  updateClient: (id, body) => patch(`clients/${enc(id)}`, body),
  resetClients: () => post("clients/reset"),

  exportRuns: (ids) => get("export", { ids: ids.join(",") }),
};

// 接口没有约定列表类响应的包装名：数组、{ <name>: [...] }、单个对象都认。
export function listOf(data, name) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data[name])) return data[name];
  return null;
}

// 事件改为轮询 bootstrap 刷新（信箱版无 SSE）。
export function connectEvents(onEvent, onStatus) {
  let stopped = false;
  onStatus?.("open", { first: true });
  const timer = setInterval(async () => {
    if (stopped || document.hidden) return;
    try {
      const data = await request("GET", "bootstrap");
      if (!stopped && Array.isArray(data?.providers)) onEvent("providers", { providers: data.providers, providerOrder: data.providerOrder, groups: data.groups, hiddenProviders: data.hiddenProviders });
      if (!stopped && Array.isArray(data?.activeRuns)) for (const run of data.activeRuns) onEvent("run", run);
    } catch {}
  }, 30000);
  return () => { stopped = true; clearInterval(timer); onStatus?.("closed"); };
}
// 1API 沙箱版的 HTTP 层。
//
// 原版每个请求都 fetch 本地服务、用 SSE 收事件。1API 托管的插件页是
// iframe sandbox="allow-scripts"（没有 same-origin）+ CSP connect-src 'none'：页面没有网络，
// fetch / EventSource 一律被 CSP 拦掉。所以这里把传输层换成 Magpie 给的两条通道：
//
//   请求：把 { id, method, path, body, query, at } 写进插件选项
//         （magpie.options.set）→ Magpie 用新选项重启插件 → 宿主 index.mjs 在本地服务上执行。
//   结果：宿主把 { id, status, data, error, at } 写进 page/data.js；页面定时重新加载 data.js，
//         按 id 取回响应。事件（SSE）由宿主订阅后写进同一个文件，这里降级成轮询。
//
// 约束：
//   · 一次只发一个请求 —— 选项里只有一个 request 槽位，后发的会覆盖先发的；
//   · 同一个 id 绝不重发（页面重载后从 history.state / 选项里恢复“还在等的那一个”）；
//   · api 对象的形状、ApiError、listOf、connectEvents 的签名都和原版一样，其他 ui 文件不用改。

const SNAPSHOT_FRESH_MS = 30_000; // data.js 里的 bootstrap 快照比这新就直接用，首屏不用等往返
const SEND_TIMEOUT_MS = 10_000; // 读 / 写插件选项最多等这么久
const RESPONSE_TIMEOUT_MS = 120_000; // 宿主执行一次接口最多等这么久
const UNDELIVERED_GRACE_MS = 8_000; // 选项没写成功时，还给宿主这么多时间把结果送过来
const RECOVER_WAIT_MS = 30_000; // 页面重载后，恢复出来的在途请求最多再等这么久
const MAX_REQUEST_AGE_MS = 10 * 60_000; // 宿主也按这个上限拒收过期请求
const POLL_ACTIVE_MS = 1_500; // 有在途请求 / 事件流活着时的轮询间隔
const POLL_IDLE_MS = 4_000;
const POLL_HIDDEN_MS = 8_000;
const DATA_TIMEOUT_MS = 10_000;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const bridgeOf = () => {
  try {
    return globalThis.window?.magpie || globalThis.magpie || null;
  } catch {
    return null;
  }
};

const dataOf = () => {
  try {
    const value = globalThis.FPLAB_DATA;
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
};

const docOf = () => (typeof document === "undefined" ? null : document);

const abortError = () => {
  try {
    return new DOMException("The operation was aborted.", "AbortError");
  } catch {
    return Object.assign(new Error("The operation was aborted."), { name: "AbortError" });
  }
};

async function within(operation, ms) {
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(() => operation),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

const newId = () => {
  const random = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  return `p${random}`;
};

const queryKey = (query) => {
  if (!query || typeof query !== "object") return "";
  return Object.entries(query)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([name, value]) => `${name}=${String(value)}`)
    .sort()
    .join("&");
};

const wireOf = (entry) => ({
  id: entry.id,
  method: entry.method,
  path: entry.path,
  ...(entry.body === undefined ? {} : { body: entry.body }),
  ...(entry.query === undefined ? {} : { query: entry.query }),
  at: entry.at,
});

/* ───────── data.js：重新读一遍 ───────── */

let loading = null;
let loads = 0;

function loadData(timeoutMs = DATA_TIMEOUT_MS) {
  if (loading) return loading;
  const doc = docOf();
  if (!doc) return Promise.resolve(false);
  loading = new Promise((resolve) => {
    const script = doc.createElement("script");
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        script.remove();
      } catch {
        // 老运行时没有 remove。
      }
      loading = null;
      resolve(ok);
    };
    const timer = setTimeout(() => finish(false), timeoutMs);
    script.async = true;
    script.src = `data.js?t=${Date.now()}-${++loads}`;
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    (doc.head || doc.documentElement || doc.body).appendChild(script);
  });
  return loading;
}

/* ───────── 在途请求 ───────── */

const pending = new Map(); // id → entry
const queue = [];
let active = null; // 正在占用选项里那个 request 槽位的请求
let pumping = false;
let restoreGate = Promise.resolve();

function makeEntry({ id, method, path, body, query, at }) {
  let resolve;
  let reject;
  const promise = new Promise((one, two) => {
    resolve = one;
    reject = two;
  });
  let answer;
  const answered = new Promise((done) => {
    answer = done;
  });
  return { id, method, path, body, query, at, promise, resolve, reject, answered, answer, done: false, recovered: false };
}

function remember(entry) {
  try {
    if (typeof history === "undefined") return;
    history.replaceState({ ...(history.state || {}), fplabPending: wireOf(entry) }, "");
  } catch {
    // 沙箱框架（opaque origin）里 replaceState 会抛 SecurityError：那就只靠插件选项恢复。
  }
}

function forget() {
  try {
    if (typeof history === "undefined" || !history.state?.fplabPending) return;
    history.replaceState({ ...history.state, fplabPending: null }, "");
  } catch {
    // 同上。
  }
}

function respond(entry, hit) {
  const status = Number(hit.status) || 0;
  const data = hit.data === undefined ? null : hit.data;
  if (status >= 200 && status < 300) {
    entry.resolve(data);
    return;
  }
  const message = status === 0
    ? (hit.error || "network")
    : ((data && data.error) || hit.error || `HTTP ${status}`);
  entry.reject(new ApiError(message, status));
}

function deliverResponses(data) {
  const responses = data.responses && typeof data.responses === "object" ? data.responses : null;
  if (!responses) return;
  for (const entry of [...pending.values()]) {
    const hit = responses[entry.id];
    if (hit && hit.id === entry.id) entry.answer(hit);
  }
}

async function deliver(entry) {
  let delivered = false;
  let failure = null;
  if (entry.recovered) {
    // 页面重载前就发出去的请求：不重发，只等它的结果。
  } else {
    try {
      const options = bridgeOf()?.options;
      if (!options || typeof options.set !== "function") {
        failure = new ApiError("this page is not running inside magpie (magpie.options is missing)", 0);
      } else {
        let saved = {};
        try {
          const got = await within(options.get ? options.get() : {}, SEND_TIMEOUT_MS);
          if (got && typeof got === "object") saved = got;
        } catch {
          // 读不到就按空选项写：port 之类由插件自己声明的默认值兜底。
        }
        try {
          await within(options.set({ ...saved, request: wireOf(entry) }), SEND_TIMEOUT_MS);
          delivered = true;
        } catch (error) {
          failure = error;
        }
      }
    } catch (error) {
      failure = error;
    }
    remember(entry);
  }

  const budget = entry.recovered ? RECOVER_WAIT_MS : (delivered ? RESPONSE_TIMEOUT_MS : UNDELIVERED_GRACE_MS);
  let timer;
  const hit = await Promise.race([
    entry.answered,
    new Promise((done) => {
      timer = setTimeout(() => done(null), budget);
    }),
  ]);
  clearTimeout(timer);
  pending.delete(entry.id);
  forget();

  if (entry.done) return; // 调用方已经放弃（AbortSignal）。
  if (hit) {
    respond(entry, hit);
    return;
  }
  if (entry.recovered) return; // 恢复出来的请求没有调用方：超时就算了，绝不重发。
  if (!delivered) {
    entry.reject(failure instanceof ApiError
      ? failure
      : new ApiError(failure?.message || "the request could not be handed to magpie", 0));
    return;
  }
  entry.reject(new ApiError("the host did not answer in time", 0));
}

async function pump() {
  if (pumping) return;
  pumping = true;
  try {
    // 页面重载后的恢复要先落位：恢复出来的在途请求得先占住那个槽位，后面排队的不能抢在它前面发。
    await restoreGate;
    while (queue.length) {
      const entry = queue.shift();
      if (!pending.has(entry.id)) continue;
      active = entry;
      try {
        await deliver(entry);
      } finally {
        active = null;
      }
    }
  } finally {
    pumping = false;
  }
}

export async function request(method, path, { body, query, signal } = {}) {
  const upper = String(method || "GET").toUpperCase();
  if (signal?.aborted) throw abortError();

  // 同一个读请求已经在排队 / 在途：共用同一个 Promise（写请求不合并）。
  if (upper === "GET") {
    const key = `${upper} ${path}?${queryKey(query)}`;
    for (const entry of pending.values()) {
      if (!entry.recovered && entry.key === key && !entry.done) return entry.promise;
    }
  }

  const entry = makeEntry({ id: newId(), method: upper, path, body, query, at: Date.now() });
  entry.key = `${upper} ${path}?${queryKey(query)}`;
  pending.set(entry.id, entry);
  if (signal) {
    signal.addEventListener?.("abort", () => {
      if (entry.done) return;
      entry.done = true;
      const at = queue.indexOf(entry);
      if (at >= 0) {
        // 还没发出去：直接撤掉。
        queue.splice(at, 1);
        pending.delete(entry.id);
      }
      // 已经发出去的撤不掉：宿主照旧执行，结果回来后丢掉。
      entry.reject(abortError());
    }, { once: true });
  }
  queue.push(entry);
  pump();
  return entry.promise;
}

/* ───────── 页面重载后：把还在等的那个请求找回来（不重发） ───────── */

async function restore() {
  let marker = null;
  try {
    marker = typeof history === "undefined" ? null : history.state?.fplabPending || null;
  } catch {
    marker = null;
  }
  let saved = null;
  try {
    const options = bridgeOf()?.options;
    const got = options?.get ? await within(options.get(), SEND_TIMEOUT_MS) : null;
    saved = got && typeof got === "object" ? got : null;
  } catch {
    saved = null;
  }
  const wire = marker?.id ? marker : (saved?.request?.id ? saved.request : null);
  if (!wire || typeof wire.id !== "string") return;
  if (dataOf()?.responses?.[wire.id]) {
    forget();
    return;
  }
  const at = Number(wire.at);
  const age = Date.now() - at;
  if (!Number.isFinite(age) || age > MAX_REQUEST_AGE_MS) {
    forget();
    return;
  }
  const entry = makeEntry({
    id: wire.id,
    method: String(wire.method || "GET").toUpperCase(),
    path: String(wire.path || ""),
    body: wire.body,
    query: wire.query,
    at,
  });
  entry.recovered = true;
  entry.key = "";
  entry.promise.catch(() => {}); // 没有调用方：结果回来后别变成未处理的拒绝
  pending.set(entry.id, entry);
  queue.unshift(entry);
  pump();
}

/* ───────── 事件（原来的 SSE）：读 data.js 里宿主写下的事件 ───────── */

const subscribers = new Set();
let seenSeq = 0;
let seenEpoch = null;
let snapshotAt = 0;
let lastSeq = -1;
let fastUntil = 0;

function dispatchEvents(data) {
  const epoch = data.epoch ?? null;
  if (epoch !== seenEpoch) {
    seenEpoch = epoch;
    seenSeq = 0;
  }
  const events = Array.isArray(data.events) ? data.events : [];
  for (const event of events) {
    const seq = Number(event?.seq) || 0;
    if (seq <= seenSeq) continue;
    seenSeq = seq;
    for (const sub of [...subscribers]) {
      try {
        sub.onEvent?.(event.name, event.data);
      } catch (error) {
        console.error("[fplab] event handler", error);
      }
    }
  }
}

// 宿主的事件流没连上时，用它定期写的 bootstrap 快照顶一下（列表、供应商、参考库、进行中的检测）。
function dispatchSnapshot(data) {
  const snapshot = data.bootstrap;
  const at = Number(snapshot?.at) || 0;
  if (!at || at === snapshotAt) return;
  snapshotAt = at;
  if (data.stream?.ok === true) return; // 事件流活着就不必合成
  const payload = snapshot.data;
  if (!payload || typeof payload !== "object") return;
  const emit = (name, value) => {
    for (const sub of [...subscribers]) {
      try {
        sub.onEvent?.(name, value);
      } catch (error) {
        console.error("[fplab] event handler", error);
      }
    }
  };
  for (const run of payload.activeRuns || []) if (run?.id) emit("run", run);
  if (Array.isArray(payload.providers)) {
    emit("providers", {
      providers: payload.providers,
      providerOrder: payload.providerOrder,
      groups: payload.groups,
      hiddenProviders: payload.hiddenProviders,
      magpie: payload.magpie,
    });
  }
  if (payload.bank) emit("bank", { bank: payload.bank, sdk: payload.sdk });
  if (Array.isArray(payload.schedules)) emit("schedule", { schedules: payload.schedules });
  if (payload.notify) emit("notifySettings", { settings: payload.notify });
  if (payload.autoOff) emit("autoOff", { autoOff: payload.autoOff });
}

function afterData() {
  const data = dataOf();
  if (!data) return;
  deliverResponses(data);
  dispatchEvents(data);
  dispatchSnapshot(data);
  const seq = Number(data.seq) || 0;
  if (seq !== lastSeq) {
    lastSeq = seq;
    fastUntil = Date.now() + 30_000; // 刚有变化：接下来半分钟轮询得勤一些
  }
  if (data.stream?.ok === true) fastUntil = Math.max(fastUntil, Date.now() + 10_000);
}

let pollTimer = 0;

function nextDelay() {
  if (docOf()?.hidden) return POLL_HIDDEN_MS;
  if (pending.size || Date.now() < fastUntil) return POLL_ACTIVE_MS;
  return POLL_IDLE_MS;
}

function schedulePoll(delay) {
  clearTimeout(pollTimer);
  pollTimer = setTimeout(async () => {
    try {
      await loadData();
      afterData();
    } catch {
      // 下一次再读。
    }
    schedulePoll(nextDelay());
  }, delay);
}

export async function refresh() {
  await loadData();
  afterData();
}

/**
 * 事件订阅：签名和原版一样（onEvent(name, data)、onStatus('open' | 'retry' | 'closed')，返回 stop()）。
 * 这里没有长连接：打开就算连上，之后靠 data.js 的轮询把事件送过来。
 */
export function connectEvents(onEvent, onStatus) {
  const sub = { onEvent, onStatus };
  subscribers.add(sub);
  schedulePoll(0);
  try {
    onStatus?.("open", { first: true });
  } catch (error) {
    console.error("[fplab] status handler", error);
  }
  return () => {
    subscribers.delete(sub);
    try {
      onStatus?.("closed");
    } catch {
      // 关不上也没关系。
    }
  };
}

/* ───────── api 对象（和原版一一对应） ───────── */

const get = (path, query, signal) => request("GET", path, { query, signal });
const post = (path, body = {}) => request("POST", path, { body });
const patch = (path, body) => request("PATCH", path, { body });
const del = (path) => request("DELETE", path);
const enc = encodeURIComponent;

// 首屏：data.js 里的快照够新就直接用；否则发一次真正的请求（宿主会顺手把快照刷新）。
async function bootstrap() {
  const snapshot = dataOf()?.bootstrap;
  const at = Number(snapshot?.at) || 0;
  if (snapshot?.data && at && Date.now() - at >= 0 && Date.now() - at <= SNAPSHOT_FRESH_MS) return snapshot.data;
  return request("GET", "bootstrap");
}

export const api = {
  bootstrap,
  patchSettings: (part) => patch("settings", part),
  getNotify: () => get("notify"),
  saveNotify: (body) => request("PUT", "notify", { body }),
  testNotify: (channel) => post("notify/test", { channel }),
  testProxy: (body) => post("proxy-test", body),
  getAutoOff: () => get("autooff"),
  saveAutoOff: (body) => request("PUT", "autooff", { body }),
  testAutoOff: (adminKey) => post("autooff/test", adminKey ? { adminKey } : {}),
  autoOffEntry: (id, action) => post(`autooff/entries/${enc(id)}/${action}`),
  caps: () => get("caps"),
  capRun: (id) => get(`caps/${enc(id)}`),
  startCaps: (body) => post("caps", body),
  cancelCaps: (id) => post(`caps/${enc(id)}/cancel`),
  deleteCaps: (ids) => post("caps/delete", { ids }),
  capsGallery: (filter) => post("caps/gallery", filter),
  deleteCapsArt: (ids) => post("caps/art-delete", { ids }),
  saveCapsBank: (bank) => request("PUT", "caps/bank", { body: bank }),
  qqOpenid: (body, signal) => request("POST", "notify/qq-openid", { body, signal }),

  syncProviders: () => post("providers/sync"),
  createProvider: (body) => post("providers", body),
  updateProvider: (id, body) => patch(`providers/${enc(id)}`, body),
  deleteProvider: (id) => del(`providers/${enc(id)}`),
  pullModels: (id) => post(`providers/${enc(id)}/models`),
  // order: 供应商 id 的完整顺序；null = 恢复跟随 magpie。
  setProviderOrder: (order) => request("PUT", "providers/order", { body: { order } }),

  challenges: (body) => post("challenges", body),

  startRuns: (body) => post("runs", body),
  listRuns: (query, signal) => get("runs", query, signal),
  getRun: (id) => get(`runs/${enc(id)}`),
  cancelRun: (id) => post(`runs/${enc(id)}/cancel`),
  resumeRun: (id) => post(`runs/${enc(id)}/resume`),
  resample: (id, body) => post(`runs/${enc(id)}/resample`, body),
  verify: (id) => post(`runs/${enc(id)}/verify`),
  deleteRuns: (ids) => post("runs/delete", { ids }),
  // 由本地服务写到导出目录，返回 { path, dir }。
  saveExport: (ids) => post("export/save", { ids }),

  board: () => get("board"),
  checkup: (body) => post("checkup", body),
  trends: (query) => get("trends", query),

  listPresets: () => get("presets"),
  createPreset: (body) => post("presets", body),
  updatePreset: (id, body) => patch(`presets/${enc(id)}`, body),
  deletePreset: (id) => del(`presets/${enc(id)}`),
  restorePresets: () => post("presets/restore"),

  listOverrides: () => get("overrides"),
  createOverride: (body) => post("overrides", body),
  updateOverride: (id, body) => patch(`overrides/${enc(id)}`, body),
  deleteOverride: (id) => del(`overrides/${enc(id)}`),
  setOverrideOrder: (order) => request("PUT", "overrides/order", { body: { order } }),

  listSchedules: () => get("schedules"),
  createSchedule: (body) => post("schedules", body),
  updateSchedule: (id, body) => patch(`schedules/${enc(id)}`, body),
  deleteSchedule: (id) => del(`schedules/${enc(id)}`),
  runSchedule: (id) => post(`schedules/${enc(id)}/run`),

  bank: () => get("bank"),
  updateBank: (force) => post("bank/update", { force: Boolean(force) }),

  syncClients: () => post("clients/sync"),
  updateClient: (id, body) => patch(`clients/${enc(id)}`, body),
  resetClients: () => post("clients/reset"),

  exportRuns: (ids) => get("export", { ids: ids.join(",") }),
};

// 接口没有约定列表类响应的包装名：数组、{ <name>: [...] }、单个对象都认。
export function listOf(data, name) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data[name])) return data[name];
  return null;
}

/* ───────── 启动 ───────── */

if (docOf()) {
  // 先把上一次没等到结果的请求找回来（不重发），再开始轮询。
  restoreGate = restore().catch(() => {});
  schedulePoll(POLL_ACTIVE_MS);
}
