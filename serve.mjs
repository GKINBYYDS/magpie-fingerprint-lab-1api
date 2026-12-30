// 独立运行（开发用）：node serve.mjs [--port 3498] [--config <magpie 配置目录>] [--data <数据目录>]
// 不经过 magpie 也能在浏览器里打开原版界面（走 ui/，用 fetch 直连本地服务）。
// 1API 沙箱页用的是 page/（magpie.options + data.js 通道），见 index.mjs。
import { join } from "node:path";

import { defaultConfigDir, startService } from "./lib/server.mjs";

const args = process.argv.slice(2);
const take = (name) => {
  const at = args.indexOf(name);
  return at >= 0 ? args[at + 1] : undefined;
};

const port = take("--port");
const configDir = take("--config");
const dataDir = take("--data") || join(configDir || defaultConfigDir(), "fingerprint-lab-1api");
const service = await startService({
  port: port === undefined ? 3498 : Number(port),
  configDir,
  dataDir,
  standalone: true,
  log: (level, message) => console.log(`[fingerprint-lab-1api] ${level}: ${message}`),
});

console.log(`[fingerprint-lab-1api] open ${service.url}`);
