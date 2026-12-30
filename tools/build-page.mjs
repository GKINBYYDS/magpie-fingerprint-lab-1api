// 把 page/ui/app.js 打成普通脚本（IIFE）page/app.bundle.js。
//
// 1API 的插件页是 iframe sandbox="allow-scripts"（opaque origin）：ES 模块脚本按 CORS 取，
// 服务端不回 Access-Control-Allow-Origin 就加载不了；普通 <script src> 不需要 CORS。
// 所以页面默认加载打包文件，ES 模块源码（page/ui/**）留作后备（page/boot.js 会退回 import()）。
//
// 用法：npm run build        （需要 esbuild：npm i -D esbuild）
//       ESBUILD_BIN=/path/to/esbuild node tools/build-page.mjs
import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const entry = join(root, "page", "ui", "app.js");
const outfile = join(root, "page", "app.bundle.js");

async function viaApi() {
  const esbuild = await import("esbuild");
  await esbuild.build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    format: "iife",
    target: ["es2020"],
    charset: "utf8",
    legalComments: "inline",
    logLevel: "warning",
  });
}

function viaBinary() {
  const bin = process.env.ESBUILD_BIN;
  if (!bin || !existsSync(bin)) return false;
  const result = spawnSync(bin, [
    entry,
    "--bundle",
    "--format=iife",
    "--target=es2020",
    "--charset=utf8",
    "--legal-comments=inline",
    `--outfile=${outfile}`,
  ], { stdio: "inherit" });
  return result.status === 0;
}

try {
  await viaApi();
} catch (error) {
  if (!viaBinary()) {
    console.error("需要 esbuild：npm i -D esbuild，或设置 ESBUILD_BIN=<esbuild 可执行文件>");
    console.error(String(error?.message || error));
    process.exit(1);
  }
}

console.log(`wrote ${outfile} (${statSync(outfile).size} bytes)`);
