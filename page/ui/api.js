// 1API 版传输层：沙箱无网络，请求写进 options 信箱，结果从 data.js 轮询读回。
// 双开页面各写各的 slot_<pageId>，互不覆盖；未回包每 4 秒原样重发（宿主按 id 去重），
// 写操作被另一页冲掉也能自愈。发送串行化，节流 1300ms→400ms，失败退避重试。
let seq = 0;
let lastSet = 0;
const pending = [];
let flushTimer = null;
let sendChain = Promise.resolve();
const pageId = Math.random().toString(36).slice(2, 10);
const slotKey = `slot_${pageId}`;
const cache = new Map();
const inflight = new Map();
const TTL = { bootstrap: 15000, board: 30000, caps: 30000, schedules: 30000, presets: 30000, overrides: 30000, bank: 30000, notify: 30000, autooff: 30000, runs: 15000, trends: 30000 };
const ttlOf = (path) => TTL[path.split("/")[0]] || 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadData() {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `data.js?t=${Date.now()}`;
    script.onload = () => { script.remove(); resolve(globalThis.FPLAB_DATA || globalThis.FPLAB || null); };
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

async function sendBatch(requests) {
  for (let attempt = 0; ; attempt += 1) {
    const wait = lastSet + 400 - Date.now();
    if (wait > 0) await sleep(wait);
    try {
      const current = await window.magpie.options.get().catch(() => ({}));
      // 清掉过期页面留下的 slot，避免 options 无限膨胀、每次 set 都带着一堆旧信箱。
      for (const [k, v] of Object.entries(current || {})) {
        if (k.startsWith("slot_") && k !== slotKey && Array.isArray(v) && v.every((r) => !r?.at || Date.now() - r.at > 10 * 60 * 1000)) delete current[k];
      }
      lastSet = Date.now();
      const stamped = requests.map((r) => ({ ...r, at: Date.now() }));
      await window.magpie.options.set({ ...current, [slotKey]: stamped, request: stamped[0], requests: stamped });
      return;
    } catch (error) {
      if (attempt >= 5) throw error;
      await sleep(1200);
    }
  }
}

async function flush() {
  flushTimer = null;
  const batch = pending.splice(0, pending.length);
  if (!batch.length) return;
  const requests = batch.map(({ id, method, path, query, body }) => ({ id, method, path, query, body }));
  const remaining = new Map(batch.map((b) => [b.id, b]));
  const deadline = Math.max(...batch.map((b) => b.deadline));
  let sent = false;
  let lastSend = 0;
  const trySend = () => {
    lastSend = Date.now();
    sendChain = sendChain.then(() => sendBatch(requests.filter((r) => remaining.has(r.id)))).then(() => { sent = true; }, (error) => {
      for (const b of remaining.values()) b.reject(error);
      remaining.clear();
    });
  };
  trySend();
  let delay = 50;
  while (remaining.size && Date.now() < deadline) {
    await sleep(delay);
    delay = Math.min(delay * 1.5, 400);
    const state = await loadData();
    for (const [id, b] of [...remaining]) {
      const reply = state?.responses?.[id];
      if (!reply) continue;
      remaining.delete(id);
      if (reply.status >= 200 && reply.status < 300) b.resolve(reply.data);
      else b.reject(new ApiError((reply.data && reply.data.error) || `HTTP ${reply.status}`, reply.status));
    }
    // 个别请求先到各自截止：单独报错，不拖整批。
    for (const [id, b] of [...remaining]) {
      if (Date.now() > b.deadline) { remaining.delete(id); b.reject(new ApiError("请求超时：宿主未回包（可重试）", 0)); }
    }
    if (remaining.size && sent && Date.now() - lastSend > 7000) trySend(); // 被双开页面冲掉时自愈
  }
  for (const b of remaining.values()) b.reject(new ApiError("请求超时：宿主未回包（可重试）", 0));
}

export function request(method, path, opts = {}) {
  const isGet = method === "GET";
  const key = isGet ? `${path}?${JSON.stringify(opts.query || {})}` : null;
  if (isGet && ttlOf(path)) {
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < ttlOf(path)) return Promise.resolve(hit.data);
    if (inflight.has(key)) return inflight.get(key);
  }
  if (!isGet) cache.clear();
  const timeout = opts.timeout || (isGet ? 60000 : 90000);
  const promise = new Promise((resolve, reject) => {
    const id = `r${Date.now().toString(36)}${(seq += 1)}${Math.random().toString(36).slice(2, 8)}`;
    pending.push({ id, method, path, query: opts.query, body: opts.body, resolve, reject, deadline: Date.now() + timeout });
    if (!flushTimer) flushTimer = setTimeout(flush, 25);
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
  testNotify: (channel) => request("POST", "notify/test", { body: { channel }, timeout: 20000 }),
  testProxy: (body) => request("POST", "proxy-test", { body, timeout: 20000 }),
  getAutoOff: () => get("autooff"),
  saveAutoOff: (body) => request("PUT", "autooff", { body }),
  testAutoOff: (adminKey) => request("POST", "autooff/test", { body: adminKey ? { adminKey } : {}, timeout: 20000 }),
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

// 首屏快照：宿主定期把 bootstrap 写进 data.js，页面打开先用它渲染，
// 不等信箱往返（宿主被回收时信箱可能长时间没人接，快照至少能让界面打开）。
export function snapshotBootstrap() {
  const snap = globalThis.FPLAB_DATA?.bootstrap;
  return snap?.data && Array.isArray(snap.data.providers) ? snap.data : null;
}

// 事件：轮询 data.js 的快照/事件（不抢信箱），另每分钟走一次信箱 bootstrap 刷新兼唤醒宿主。
export function connectEvents(onEvent, onStatus) {
  let stopped = false;
  let lastSeq = Number(globalThis.FPLAB_DATA?.seq) || 0;
  let lastEventSeq = Number(globalThis.FPLAB_DATA?.eventSeq) || 0;
  let lastBootstrapAt = Number(globalThis.FPLAB_DATA?.bootstrap?.at) || 0;
  const fresh = () => {
    const gen = Date.parse(globalThis.FPLAB_DATA?.generated || "") || 0;
    return gen && Date.now() - gen < 90000;
  };
  onStatus?.(fresh() ? "open" : "retry", { first: true });
  const poll = setInterval(async () => {
    if (stopped || document.hidden) return;
    const state = await loadData();
    if (!state || stopped) return;
    if (Number(state.seq) !== lastSeq) {
      lastSeq = Number(state.seq) || lastSeq;
      for (const ev of state.events || []) {
        if (Number(ev.seq) > lastEventSeq) { lastEventSeq = Number(ev.seq); onEvent(ev.name, ev.data); }
      }
      const at = Number(state.bootstrap?.at) || 0;
      if (at > lastBootstrapAt && state.bootstrap?.data) {
        lastBootstrapAt = at;
        const data = state.bootstrap.data;
        if (Array.isArray(data.providers)) onEvent("providers", { providers: data.providers, providerOrder: data.providerOrder, groups: data.groups, hiddenProviders: data.hiddenProviders });
        if (Array.isArray(data.activeRuns)) for (const run of data.activeRuns) onEvent("run", run);
      }
    }
    onStatus?.(fresh() ? "open" : "retry", {});
  }, 5000);
  const timer = setInterval(async () => {
    if (stopped || document.hidden || pending.length) return;
    try {
      const data = await request("GET", "bootstrap");
      if (!stopped && Array.isArray(data?.providers)) onEvent("providers", { providers: data.providers, providerOrder: data.providerOrder, groups: data.groups, hiddenProviders: data.hiddenProviders });
      if (!stopped && Array.isArray(data?.activeRuns)) for (const run of data.activeRuns) onEvent("run", run);
    } catch {}
  }, 60000);
  return () => { stopped = true; clearInterval(poll); clearInterval(timer); onStatus?.("closed"); };
}
