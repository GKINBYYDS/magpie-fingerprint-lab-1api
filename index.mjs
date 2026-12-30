// 1API 版宿主：页面沙箱无 cookie、无网络，请求经 options 信箱进来，
// 这里转发到原插件本地服务 127.0.0.1:<port>，结果写 page/data.js 供页面轮询读取。
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { startService } from "./server.mjs";

let started = null;

const pageFile = join(dirname(fileURLToPath(import.meta.url)), "page", "data.js");

function readState() {
  try {
    const text = readFileSync(pageFile, "utf8");
    const json = text.slice(text.indexOf("=") + 1).replace(/;\s*$/, "");
    const state = JSON.parse(json);
    if (state && typeof state === "object") return state;
  } catch {}
  return { responses: {} };
}

function writeState(state) {
  const ids = Object.keys(state.responses || {});
  if (ids.length > 30) {
    ids.sort((a, b) => (state.responses[a].at || 0) - (state.responses[b].at || 0));
    for (const id of ids.slice(0, ids.length - 30)) delete state.responses[id];
  }
  state.generated = Date.now();
  writeFileSync(pageFile, `globalThis.FPLAB=${JSON.stringify(state)};\n`);
}

async function serviceKey(port) {
  const res = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(5000) });
  const html = await res.text();
  const match = html.match(/name="fplab-key" content="([^"]+)"/);
  if (!match) throw new Error("原插件服务未返回口令，确认 magpie-fingerprint-lab 已启用");
  return match[1];
}

async function forward(port, request) {
  const key = await serviceKey(port);
  const url = new URL(`http://127.0.0.1:${port}/api/${request.path}`);
  for (const [k, v] of Object.entries(request.query || {})) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  }
  const init = {
    method: request.method || "GET",
    headers: { "x-fplab-key": key, accept: "application/json" },
    signal: AbortSignal.timeout(120000),
  };
  if (request.body !== undefined) {
    init.headers["content-type"] = "application/json";
    init.body = JSON.stringify(request.body);
  }
  const res = await fetch(url, init);
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { status: res.status, data };
}

export async function FingerprintLab1apiPlugin(input, options = {}) {
  const port = Number(options?.port) > 0 ? Number(options.port) : 3498;
  if (!started) {
    started = startService({ port, configDir: input?.directory, log: () => {} }).catch((e) => { started = null; throw e; });
  }
  await Promise.race([started, new Promise((r) => setTimeout(r, 8000))]).catch(() => {});
  const request = options?.request;
  if (request?.id && request?.path) {
    const state = readState();
    if (!state.responses[request.id]) {
      try {
        let lastError;
        for (let i = 0; i < 15; i += 1) {
          try { state.responses[request.id] = { ...(await forward(port, request)), at: Date.now() }; lastError = null; break; }
          catch (e) { lastError = e; await new Promise((r) => setTimeout(r, 2000)); }
        }
        if (lastError) throw lastError;
      } catch (error) {
        state.responses[request.id] = {
          status: 0,
          data: { error: String(error?.message || error) },
          at: Date.now(),
        };
      }
      writeState(state);
    }
  }
  return { tool: {} };
}

export default FingerprintLab1apiPlugin;
