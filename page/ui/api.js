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
