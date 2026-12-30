// 1API 沙箱版的带路页：准备界面参数 → 加载界面。不跳转 window.magpie.service（沙箱页连不上本地服务）。
//
// 沙箱框架是 opaque origin：history.replaceState 会抛 SecurityError，参数写不进地址栏，
// 所以这里把 theme / lang / embedded / provider 放进 globalThis.FPLAB_PARAMS，page/ui/app.js 优先读它。
(async () => {
  const params = new URLSearchParams();
  params.set("embedded", "1");
  let theme = "";
  let lang = "";
  let provider = "";

  try {
    const ready = window.magpie?.ready;
    if (ready) {
      const current = await Promise.race([
        Promise.resolve(ready),
        new Promise((done) => setTimeout(() => done(null), 3000)),
      ]);
      if (current) {
        theme = current.dark ? "dark" : "light";
        const value = String(current.lang || "").toLowerCase();
        lang = value.startsWith("zh") ? "zh" : value ? "en" : "";
      }
    }
  } catch {
    // 没有桥接时页面照样能用。
  }

  // 从供应商菜单点进来时，带上点的是哪个供应商。
  try {
    provider = window.magpie?.context?.provider?.id || "";
  } catch {
    // 没有上下文就不带。
  }

  const apply = () => {
    if (theme) params.set("theme", theme);
    if (lang) params.set("lang", lang);
    if (provider) params.set("provider", provider);
    globalThis.FPLAB_PARAMS = params.toString();
    try {
      history.replaceState(history.state, "", `${location.pathname}?${params.toString()}${location.hash}`);
    } catch {
      // 沙箱框架里改不了地址栏：只靠 globalThis.FPLAB_PARAMS。
    }
  };
  apply();

  // 菜单项可能在页面注册处理函数之后才送到：收到后带着供应商重新加载。
  try {
    window.magpie?.onAction?.((action) => {
      const id = action?.provider?.id;
      if (!id || id === provider) return;
      provider = id;
      apply();
      location.reload();
    });
  } catch {
    // 旧版 magpie 没有菜单项。
  }

  const load = (src) => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`could not load ${src}`));
    (document.head || document.documentElement).appendChild(script);
  });

  const fail = (error) => {
    const app = document.getElementById("app") || document.body;
    const box = document.createElement("div");
    box.style.cssText = "padding:24px;font:13px/1.6 system-ui,sans-serif;white-space:pre-wrap";
    box.textContent = `Fingerprint Lab could not start / 模型指纹检测没能启动：\n${String(error?.message || error)}`;
    app.appendChild(box);
  };

  try {
    // 优先 ES 模块源码（0.1.6-1api.3 速度优化在 ui/api.js + ui/app.js）；
    // 沙箱拦模块时退回打包文件。
    await import(`./ui/app.js?t=${Date.now()}`);
  } catch (error) {
    try {
      await load(`app.bundle.js?t=${Date.now()}`);
    } catch (fallback) {
      console.error("[fplab] boot", error, fallback);
      fail(fallback || error);
    }
  }
})().catch((error) => console.error("[fplab] boot", error));
// 1API 沙箱版的带路页：准备界面参数 → 加载界面。不跳转 window.magpie.service（沙箱页连不上本地服务）。
//
// 沙箱框架是 opaque origin：history.replaceState 会抛 SecurityError，参数写不进地址栏，
// 所以这里把 theme / lang / embedded / provider 放进 globalThis.FPLAB_PARAMS，page/ui/app.js 优先读它。
(async () => {
  const params = new URLSearchParams();
  params.set("embedded", "1");
  let theme = "";
  let lang = "";
  let provider = "";

  try {
    const ready = window.magpie?.ready;
    if (ready) {
      const current = await Promise.race([
        Promise.resolve(ready),
        new Promise((done) => setTimeout(() => done(null), 3000)),
      ]);
      if (current) {
        theme = current.dark ? "dark" : "light";
        const value = String(current.lang || "").toLowerCase();
        lang = value.startsWith("zh") ? "zh" : value ? "en" : "";
      }
    }
  } catch {
    // 没有桥接时页面照样能用。
  }

  // 从供应商菜单点进来时，带上点的是哪个供应商。
  try {
    provider = window.magpie?.context?.provider?.id || "";
  } catch {
    // 没有上下文就不带。
  }

  const apply = () => {
    if (theme) params.set("theme", theme);
    if (lang) params.set("lang", lang);
    if (provider) params.set("provider", provider);
    globalThis.FPLAB_PARAMS = params.toString();
    try {
      history.replaceState(history.state, "", `${location.pathname}?${params.toString()}${location.hash}`);
    } catch {
      // 沙箱框架里改不了地址栏：只靠 globalThis.FPLAB_PARAMS。
    }
  };
  apply();

  // 菜单项可能在页面注册处理函数之后才送到：收到后带着供应商重新加载。
  try {
    window.magpie?.onAction?.((action) => {
      const id = action?.provider?.id;
      if (!id || id === provider) return;
      provider = id;
      apply();
      location.reload();
    });
  } catch {
    // 旧版 magpie 没有菜单项。
  }

  const load = (src) => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`could not load ${src}`));
    (document.head || document.documentElement).appendChild(script);
  });

  const fail = (error) => {
    const app = document.getElementById("app") || document.body;
    const box = document.createElement("div");
    box.style.cssText = "padding:24px;font:13px/1.6 system-ui,sans-serif;white-space:pre-wrap";
    box.textContent = `Fingerprint Lab could not start / 模型指纹检测没能启动：\n${String(error?.message || error)}`;
    app.appendChild(box);
  };

  try {
    // 打包成普通脚本（IIFE）加载：沙箱框架里 ES 模块要走 CORS，opaque origin 很可能被拦。
    await load(`app.bundle.js?t=${Date.now()}`);
  } catch (error) {
    try {
      // 打包文件不在（本地开发）时退回 ES 模块源码。
      await import("./ui/app.js");
    } catch (fallback) {
      console.error("[fplab] boot", error, fallback);
      fail(fallback || error);
    }
  }
})().catch((error) => console.error("[fplab] boot", error));
