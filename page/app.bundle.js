(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // page/ui/dom.js
  var PROPS = /* @__PURE__ */ new Set([
    "value",
    "checked",
    "disabled",
    "hidden",
    "tabIndex",
    "type",
    "href",
    "id",
    "title",
    "placeholder",
    "name",
    "min",
    "max",
    "step",
    "rows",
    "readOnly",
    "selected",
    "htmlFor",
    "open",
    "indeterminate",
    "colSpan",
    "autocomplete",
    "spellcheck",
    "required",
    "multiple",
    "inputMode",
    "maxLength"
  ]);
  function append(el, kid) {
    if (kid === null || kid === void 0 || kid === false || kid === true) return;
    if (Array.isArray(kid)) {
      for (const item of kid) append(el, item);
      return;
    }
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) {
      for (const [key, value] of Object.entries(props)) {
        if (value === null || value === void 0 || value === false) continue;
        if (key === "class") el.className = value;
        else if (key === "text") el.textContent = String(value);
        else if (key === "style") {
          if (typeof value === "string") el.style.cssText = value;
          else for (const [name, v] of Object.entries(value)) {
            if (name.startsWith("--")) el.style.setProperty(name, v);
            else el.style[name] = v;
          }
        } else if (key === "dataset") Object.assign(el.dataset, value);
        else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value);
        else if (PROPS.has(key)) el[key] = value;
        else el.setAttribute(key, value === true ? "" : String(value));
      }
    }
    append(el, kids);
    return el;
  }
  function add(el, ...kids) {
    append(el, kids);
    return el;
  }
  function mount(el, ...kids) {
    el.replaceChildren();
    append(el, kids);
    return el;
  }
  var SVG_NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, ...kids) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) if (value !== null && value !== void 0) el.setAttribute(key, String(value));
    }
    for (const kid of kids.flat()) if (kid) el.append(kid);
    return el;
  }
  var ICONS = {
    sun: "M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
    moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
    monitor: "M4 5h16v11H4zM9 20h6M12 16v4",
    check: "M5 12.5l4.5 4.5L19 7.5",
    calendar: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4",
    clock: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 8v4.5l3 2",
    x: "M6 6l12 12M18 6L6 18",
    copy: "M9 9h10v11H9zM5 15V4h10",
    refresh: "M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",
    plus: "M12 5v14M5 12h14",
    trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v6M14 11v6",
    search: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM20 20l-4-4",
    play: "M8 5.5l10.5 6.5L8 18.5z",
    stop: "M7 7h10v10H7z",
    warn: "M12 4l9 16H3zM12 10v5M12 17.6v.01",
    down: "M6 9l6 6l6-6",
    up: "M6 15l6-6l6 6",
    right: "M9 6l6 6l-6 6",
    left: "M15 6l-6 6l6 6",
    eye: "M2 12s3.6-7 10-7s10 7 10 7s-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    eyeoff: "M2 12s3.6-7 10-7s10 7 10 7s-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM4 4l16 16",
    download: "M12 4v11M7 11l5 5l5-5M5 20h14",
    arrow: "M5 12h14M13 6l6 6l-6 6",
    edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
    detect: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 9.5v5M12 7.5v9M15 10.5v3",
    board: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    caps: "M4 18a8 8 0 1 1 16 0M12 18l3.5-5M7 14.5l-1.5-.8M17 14.5l1.5-.8M12 10V8.5",
    history: "M4 6h16M4 12h16M4 18h10",
    schedules: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 8v4l3 2",
    settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    trend: "M5 19v-8M9.5 19V5M14 19v-6M18.5 19V9",
    compare: "M5 8h10M12 5l3 3l-3 3M19 16H9M12 13l-3 3l3 3",
    bank: "M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M3 10l9-6l9 6z",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    // 判定字形
    "v-match": "M5 12.5l4.5 4.5L19 7.5",
    "v-weak": "M4.5 9.5c2.4-2.6 5-2.6 7.5 0s5.1 2.6 7.5 0M4.5 15.5c2.4-2.6 5-2.6 7.5 0s5.1 2.6 7.5 0",
    "v-family": "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 4v16",
    "v-mismatch": "M6 6l12 12M18 6L6 18",
    "v-unlisted": "M9 9.2a3 3 0 1 1 4.6 2.5c-1 .7-1.6 1.3-1.6 2.6M12 17.8v.01",
    "v-failed": "M12 5v9M12 17.8v.01",
    "v-none": "M6 12h12"
  };
  var DOTS = {
    more: "M12 5.5v.01M12 12v.01M12 18.5v.01",
    grip: "M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01"
  };
  function icon(name, size = 16) {
    const dots2 = DOTS[name];
    const el = svg("svg", {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": dots2 ? 2.6 : 1.7,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      class: "icon"
    });
    el.append(svg("path", { d: dots2 || ICONS[name] || ICONS["v-none"] }));
    return el;
  }
  function brandMark(size = 22) {
    const el = svg("svg", { viewBox: "0 0 22 22", width: size, height: size, "aria-hidden": "true", class: "mark" });
    const cols = [
      [2, 9, 13, 1, 0.45],
      [5, 6, 16, 2, 0.7],
      [8.5, 4, 18, 3, 0.9],
      [12.5, 3, 19, 4, 1],
      [16, 5, 17, 2, 0.7],
      [18.6, 8, 14, 1, 0.45],
      [20.6, 10.5, 11.5, 1, 0.3]
    ];
    for (const [x, y1, y2, w, o] of cols) {
      el.append(svg("rect", { x: x - w / 2, y: y1, width: w, height: y2 - y1, fill: "currentColor", opacity: o }));
    }
    return el;
  }

  // page/ui/i18n.js
  var lang = "zh";
  var getLang = () => lang;
  function setLang(next) {
    lang = next === "en" ? "en" : "zh";
  }
  var S = {
    "app.title": ["模型指纹检测", "Fingerprint Lab"],
    "app.subtitle": ["模型指纹检测", "Model fingerprinting"],
    "nav.label": ["主导航", "Main navigation"],
    "nav.detect": ["检测", "Detect"],
    "nav.caps": ["实测", "Capabilities"],
    "nav.board": ["看板", "Board"],
    "nav.history": ["记录", "History"],
    "nav.schedules": ["定时", "Schedules"],
    "nav.settings": ["设置", "Settings"],
    "nav.activeRuns": ["{n} 个检测进行中", "{n} detection(s) running"],
    "top.lang": ["切换语言", "Switch language"],
    "top.theme": ["主题", "Theme"],
    "top.theme.current": ["主题：{mode}", "Theme: {mode}"],
    "conn.connecting": ["连接中", "Connecting"],
    "conn.open": ["实时更新", "Live"],
    "conn.retry": ["重连中", "Reconnecting"],
    "common.cancel": ["取消", "Cancel"],
    "common.confirm": ["确定", "Confirm"],
    "common.save": ["保存", "Save"],
    "common.saved": ["已保存", "Saved"],
    "common.delete": ["删除", "Delete"],
    "common.edit": ["编辑", "Edit"],
    "common.remove": ["移除", "Remove"],
    "common.close": ["关闭", "Close"],
    "common.copy": ["复制", "Copy"],
    "common.copied": ["已复制", "Copied"],
    "common.download": ["下载", "Download"],
    "common.retry": ["重试", "Retry"],
    "common.refresh": ["刷新", "Refresh"],
    "common.loading": ["加载中", "Loading"],
    "common.expand": ["展开", "Expand"],
    "common.collapse": ["收起", "Collapse"],
    "common.show": ["显示", "Show"],
    "common.hide": ["隐藏", "Hide"],
    "common.all": ["全选", "All"],
    "common.none": ["全不选", "None"],
    "common.off": ["已停用", "Off"],
    "common.on": ["开", "On"],
    "common.offState": ["关", "Off"],
    "common.actions": ["操作", "Actions"],
    "err.network": ["连不上本地服务，请确认 magpie 还开着", "Cannot reach the local service. Check that magpie is still running."],
    "err.unknown": ["未知错误", "Unknown error"],
    "err.bootstrap": ["界面数据加载失败", "Could not load the app data"],
    "err.view": ["这个页面出错了", "This view failed to render"],
    "copy.blocked": ["当前环境不允许写剪贴板，请手动全选复制。", "The clipboard is blocked here. Select the text and copy it manually."],
    "export.title": ["导出 JSON", "Export JSON"],
    "export.note": ["已去掉密钥和接口地址。", "Keys and endpoint addresses are removed."],
    "export.savedTo": ["已保存到", "Saved to"],
    "export.copyPath": ["复制路径", "Copy path"],
    "export.pathCopied": ["已复制路径", "Path copied"],
    "export.saveFailed": ["保存失败", "Could not save"],
    "list.sep": ["、", ", "],
    "combo.empty": ["没有匹配项", "No matches"],
    "combo.useTyped": ["回车使用“{v}”", "Press Enter to use “{v}”"],
    "kv.add": ["添加一行", "Add row"],
    "kv.name": ["名称", "Name"],
    "kv.value": ["值", "Value"],
    "time.justNow": ["刚刚", "just now"],
    "time.soon": ["马上", "in a moment"],
    "time.ago.min": ["{n} 分钟前", "{n} min ago"],
    "time.ago.hour": ["{n} 小时前", "{n} h ago"],
    "time.ago.day": ["{n} 天前", "{n} d ago"],
    "time.in.min": ["{n} 分钟后", "in {n} min"],
    "time.in.hour": ["{n} 小时后", "in {n} h"],
    "time.in.day": ["{n} 天后", "in {n} d"],
    "unit.minutes": ["{n} 分钟", "{n} min"],
    "unit.hours": ["{n} 小时", "{n} h"],
    "unit.minute": ["分钟", "min"],
    "unit.hour": ["小时", "hours"],
    "provider.gone": ["已在 magpie 中停用或移除", "Off or removed in magpie"],
    "provider.hidden": ["已在 magpie 中停用", "Switched off in magpie"],
    /* 路由组 */
    "group.term": ["路由组", "Routing group"],
    "group.all": ["全部路由组", "All routing groups"],
    "group.allMembers": ["全部成员", "All members"],
    "group.members": ["成员", "Members"],
    "group.membersN": ["{n} 个成员", "{n} member(s)"],
    "group.off": ["已停用", "off"],
    "group.memberOff": ["组内已关闭", "Off in group"],
    "group.keyAuto": ["自动", "auto"],
    "group.pick": ["选择路由组", "Pick a routing group"],
    "group.explain": ["路由组按成员逐个检测：每个成员用它在组里指定的密钥直连，各出一个结论。", "A routing group is checked member by member: each member is called directly with the key the group assigns it, and gets its own verdict."],
    "group.estimate": ["将发送 {n}×{rounds}×3 = {total} 个请求", "Will send {n}×{rounds}×3 = {total} requests"],
    "group.needMember": ["至少勾选一个成员", "Tick at least one member"],
    "group.heading": ["路由组 {name}", "Routing group {name}"],
    "group.skipped": ["有 {n} 个成员没有检测：", "{n} member(s) were not checked:"],
    "group.skip.off-in-group": ["组内已关闭", "off in the group"],
    "group.skip.provider-off": ["供应商已在 magpie 中停用", "provider is switched off in magpie"],
    "group.skip.group-unknown": ["路由组已不存在", "the routing group no longer exists"],
    "group.gatewayKey": ["经网关转发，无法固定密钥", "Routed through the gateway; the key cannot be pinned"],
    "group.skip.provider-unknown": ["供应商不在列表里", "provider is not in the list"],
    "group.skip.key-unknown": ["指定的密钥已不存在", "the assigned key no longer exists"],
    "group.skip.no-model": ["供应商没有这个模型", "the provider does not list this model"],
    "group.skip.model-delisted": ["模型已下线", "model delisted"],
    "group.summary": ["已测 {checked}/{members}", "{checked}/{members} checked"],
    "group.detail": ["路由组：{name} · 成员 {provider} · 密钥 {key}", "Routing group: {name} · member {provider} · key {key}"],
    "group.checkup.title": ["体检路由组：{name}", "Checkup: routing group {name}"],
    "group.sched.target": ["路由组 {name}（全部启用的成员）", "Routing group {name} (all enabled members)"],
    "group.sched.note": ["路由组的成员在每次运行时重新读取，这里按当前启用的成员数估算。", "Group membership is re-read at every run; the estimate uses the members enabled right now."],
    "group.sched.summary": ["路由组 {name}（{n} 个成员）", "Routing group {name} ({n} members)"],
    "routing.rotate": ["轮转", "Rotate"],
    "routing.order": ["顺序", "In order"],
    "routing.smart": ["智能", "Smart"],
    "routing.usage": ["按用量", "By usage"],
    "routing.pace": ["匀速", "Paced"],
    "routing.weight": ["按权重", "Weighted"],
    "routing.free": ["免费优先", "Free first"],
    "routing.fast": ["最快", "Fastest"],
    "routing.cheap": ["最便宜", "Cheapest"],
    "routing.drain": ["用尽", "Drain"],
    "routing.expiring": ["临期优先", "Expiring first"],
    "kind.key": ["直连", "Direct"],
    "kind.gateway": ["网关", "Gateway"],
    "api.auto": ["自动", "Auto"],
    "client.standard": ["标准 API", "Standard API"],
    "client.match": ["按协议匹配", "Match protocol"],
    "lang.random": ["随机", "Random"],
    "lang.other": ["其他", "Other"],
    "lang.zh": ["中文", "Chinese"],
    "lang.en": ["英文", "English"],
    "lang.ja": ["日文", "Japanese"],
    "lang.ko": ["韩文", "Korean"],
    "lang.fr": ["法文", "French"],
    "origin.manual": ["手动", "Manual"],
    "origin.schedule": ["定时", "Schedule"],
    "origin.checkup": ["体检", "Checkup"],
    "origin.recheck": ["复测", "Re-check"],
    "verdict.match": ["一致", "Match"],
    "verdict.weak": ["置信度不足", "Low confidence"],
    "verdict.family": ["同家族不同型号", "Same model line, different revision"],
    "verdict.mismatch": ["不符", "Mismatch"],
    "verdict.unlisted": ["不在参考库", "Not in bank"],
    "verdict.failed": ["检测失败", "Failed"],
    "verdict.none": ["未判定", "No verdict"],
    "verdict.reason.match": ["实测第一名就是声称的模型，置信度达标。", "The top candidate is the claimed model, with enough confidence."],
    "verdict.reason.weak": ["第一名与声称的模型一致，但置信度不足，或有效样本不够三条。", "The top candidate matches the claim, but confidence is low or fewer than three samples were valid."],
    "verdict.reason.family": ["实测更像同一具体型号线的另一个快照或修订。", "The replies look more like another revision of the same model line."],
    "verdict.reason.mismatch": ["实测第一名与声称的模型不是同一具体型号线。", "The top candidate is not in the claimed model line."],
    "verdict.reason.unlisted": ["声称的模型不在参考库里，只能给出最接近的候选。", "The claimed model is not in the bank; only the closest candidates can be listed."],
    "verdict.reason.failed": ["样本不可评分，或请求没有成功。", "The samples could not be scored, or the requests failed."],
    "verdict.reason.none": ["还没有判定。", "No verdict yet."],
    "run.status.queued": ["排队中", "Queued"],
    "run.status.running": ["检测中", "Running"],
    "run.status.done": ["已完成", "Done"],
    "run.status.cancelled": ["已停止", "Stopped"],
    "run.status.interrupted": ["已中断", "Interrupted"],
    /* 检测 */
    "detect.target": ["检测目标", "Targets"],
    "detect.config": ["检测配置", "Configuration"],
    "detect.targetType": ["目标类型", "Target type"],
    "detect.provider": ["供应商", "Provider"],
    "detect.key": ["密钥", "Key"],
    "detect.account": ["账号", "Account"],
    "detect.acctAuto": ["自动（由 magpie 选账号）", "Auto (magpie picks the account)"],
    "detect.acctEach": ["每个账号各测一次（{n} 个）", "Each account once ({n})"],
    "checkup.accts": ["账号", "Accounts"],
    "checkup.accts.auto": ["不勾选：由 magpie 自动选账号。", "None ticked: magpie picks the account."],
    "checkup.accts.one": ["只用勾选的这个账号。", "Only the ticked account is used."],
    "checkup.accts.each": ["勾选的 {n} 个账号各自把所选模型测一遍，方便对比哪个账号有问题。", "Each of the {n} ticked accounts runs every chosen model, so you can tell which account is off."],
    "history.detail.account": ["账号：", "Account: "],
    "filter.allAccounts": ["全部账号", "All accounts"],
    "prov.acctsN": ["{n} 个账号", "{n} account(s)"],
    "detect.model": ["模型", "Model"],
    "detect.pickProvider": ["搜索供应商", "Search providers"],
    "detect.pickModel": ["选择或输入模型 ID", "Pick or type a model id"],
    "detect.noMatch": ["没有匹配的供应商", "No matching provider"],
    "detect.noModels": ["这个供应商没有模型列表，可直接输入模型 ID", "No model list for this provider. Type a model id."],
    "detect.modelCount": ["{n} 个模型", "{n} models"],
    "detect.keyAuto": ["自动（第一把可用的）", "Auto (first usable key)"],
    "detect.keyOff": ["{label}（已停用）", "{label} (off)"],
    "detect.keySpread": ["轮流使用启用的 {n} 把密钥", "Rotate across the {n} enabled keys"],
    "detect.keyCap": ["并发上限 {n}", "max {n} at once"],
    "checkup.keys": ["密钥", "Keys"],
    "checkup.keys.auto": ["不勾选：自动用第一把可用的密钥。", "None ticked: the first usable key is used."],
    "checkup.keys.one": ["只用勾选的这把密钥。", "Only the ticked key is used."],
    "checkup.keys.spread": ["模型按顺序轮流分给勾选的 {n} 把密钥；每把同时在途的请求不超过它在 magpie 里设的并发上限。要真正提速，请同时调高设置里的并发数。", "Models are handed to the {n} ticked keys in turn; each key never has more requests out than its concurrency limit in magpie. Raise the concurrency in Settings to actually go faster."],
    "checkup.keys.off": ["已停用", "Off"],
    "checkup.spreadNote": ["模型按顺序轮流分给各把密钥；每把密钥同时在途的请求不超过它在 magpie 里设的并发上限。要真正提速，请同时调高设置里的并发数。", "Models are handed to the keys in turn; each key never has more requests out than its concurrency limit in magpie. Raise the concurrency in Settings to actually go faster."],
    "detect.keyUnnamed": ["未命名", "Unnamed"],
    "detect.gatewayHint": ["经 magpie 网关转发，无需密钥", "Routed through the magpie gateway; no key needed"],
    "detect.addTarget": ["添加目标", "Add target"],
    "detect.removeTarget": ["移除这个目标", "Remove this target"],
    "detect.sync": ["同步供应商", "Sync providers"],
    "detect.synced": ["已同步：新增 {a}，更新 {u}，移除 {r}", "Synced: {a} added, {u} updated, {r} removed"],
    "detect.lastSync": ["上次同步 {when}", "Synced {when}"],
    "detect.noProviders": ["还没有供应商。先从 magpie 同步，或手动添加一个。", "No providers yet. Sync from magpie or add one manually."],
    "detect.addProvider": ["添加供应商", "Add provider"],
    "detect.overrideNote": ["所选目标命中 {n} 条覆盖规则，没手动改过的字段以规则为准。", "{n} override rule(s) apply to these targets; fields you have not changed follow the rules."],
    "detect.overrideLink": ["查看规则", "View rules"],
    "detect.preset": ["预设", "Preset"],
    "detect.customConfig": ["自定义配置", "Custom configuration"],
    "detect.modified": ["已修改", "Modified"],
    "detect.saveAs": ["另存为新预设", "Save as new preset"],
    "detect.managePresets": ["管理预设", "Manage presets"],
    "detect.start": ["开始检测", "Start"],
    "detect.shuffle": ["换一组提示词", "New prompts"],
    "detect.stop": ["停止", "Stop"],
    "detect.resume": ["继续", "Resume"],
    "detect.sharePrompts": ["所有目标共用一组提示词", "Share one prompt set across targets"],
    "detect.sharePrompts.hint": ["关闭后每个目标各用一组；样本卡显示当前选中目标的那组。", "When off, each target gets its own set; the sample cards show the selected target's set."],
    "detect.needTarget": ["先选好供应商和模型", "Pick a provider and a model first"],
    "detect.engineDown": ["检测引擎没有载入，暂时不能检测。看板和记录照常可用。", "The detection engine did not load, so detection is unavailable. Board and History still work."],
    "detect.startFailed": ["没能开始检测", "The detection could not be started"],
    "detect.challengeFailed": ["提示词生成失败", "Could not generate prompts"],
    "detect.batch": ["批量进度", "Batch progress"],
    "detect.progress.batch": ["已完成 {done}/{n} 个目标", "{done}/{n} targets finished"],
    "detect.progress.run": ["第 {r}/{n} 轮 · 有效样本 {valid}/{total}", "Round {r}/{n} · valid samples {valid}/{total}"],
    "cfg.api": ["接口协议", "API protocol"],
    "cfg.api.hint.auto": ["按供应商的默认协议发送", "Uses the provider's default protocol"],
    "cfg.api.hint.chat_completions": ["POST …/chat/completions", "POST …/chat/completions"],
    "cfg.api.hint.responses": ["POST …/responses", "POST …/responses"],
    "cfg.api.hint.messages": ["POST …/messages", "POST …/messages"],
    "cfg.api.hint.gemini": ["POST …/v1beta", "POST …/v1beta"],
    "cfg.client": ["客户端方式", "Client"],
    "cfg.clientMode": ["模拟程度", "Emulation level"],
    "cfg.clientMode.lite": ["只带请求头", "Headers only"],
    "cfg.clientMode.full": ["请求头和请求体都按客户端的样子发", "Headers and body shaped like the client"],
    "cfg.client.note": ["客户端预设只对直连供应商生效。", "Client presets only apply to direct providers."],
    "cfg.effort": ["推理强度", "Reasoning effort"],
    "cfg.effort.hint": ["作为 reasoning_effort 发送给上游；上游不支持该档位时请求会报错。", "Sent upstream as reasoning_effort; a level the upstream does not support will fail the request."],
    "cfg.effort.carbonAll": ["Gemini 4 Carbon 只支持 Low / Medium / High，会按 High 发送。", "Gemini 4 Carbon only supports Low / Medium / High, so High will be sent."],
    "cfg.effort.carbonSome": ["目标里的 Gemini 4 Carbon 只支持 Low / Medium / High，它会按 High 发送，其他模型不受影响。", "Gemini 4 Carbon in these targets only supports Low / Medium / High, so it gets High; other models are unaffected."],
    "cfg.tier": ["服务等级", "Service tier"],
    "cfg.tier.default": ["默认", "Default"],
    "cfg.tier.hint.default": ["不发送服务等级参数", "No service tier parameter is sent"],
    "cfg.tier.hint.set": ["发送 service_tier = {v}", "Sends service_tier = {v}"],
    "cfg.rounds": ["检测轮数", "Rounds"],
    "cfg.rounds.hint": ["每个目标共发送 {n} 个请求", "{n} requests per target"],
    "cfg.lang": ["提示词语言", "Prompt language"],
    "cfg.timeout": ["超时（秒）", "Timeout (s)"],
    "sample.retried": ["重试 {n} 次", "Retried {n}×"],
    "sample.retrying": ["上游出错，第 {n} 次重试…", "Upstream error, retry {n}…"],
    "cfg.timeout.hint.caps": ["每个请求单独计时，含建连，等到首个字节为止；开始回复后不再受它限制（单个请求最长 10 分钟，最大输出按长度放宽）。", "Per request, including connecting, until the first byte. Once the reply starts it no longer applies (10 minutes per request at most; Max output allows more)."],
    "cfg.timeout.hint": ["含建连时间；流式等首个字节，非流式等完整回复", "Includes connecting; waits for the first stream byte or the full non-streaming reply"],
    "cfg.stream": ["流式输出", "Streaming"],
    "cfg.stream.hint": ["边生成边显示", "Show the reply as it is generated"],
    "cfg.parallel": ["并行请求", "Parallel requests"],
    "cfg.parallel.hint": ["三个样本同时发送", "Send the three samples at once"],
    "cfg.lenient": ["宽松模式", "Lenient mode"],
    "cfg.lenient.hint": ["达到目标数字数时自动结束流式取样；非流式完整回复超出目标时裁剪多余数字。关闭后要求回复自然完整结束。", "Ends a streamed sample once the target count is reached; trims extra numbers from a complete non-streamed reply. When off, the reply must end naturally."],
    "cfg.autoVerify": ["取样完成后自动验证", "Verify automatically"],
    "cfg.autoVerify.hint": ["三条样本取完就评分", "Score as soon as the samples are in"],
    "cfg.sum.stream": ["流式", "streamed"],
    "cfg.sum.nostream": ["非流式", "not streamed"],
    "cfg.sum.parallel": ["并行", "parallel"],
    "cfg.sum.serial": ["串行", "serial"],
    "cfg.sum.lenient": ["宽松", "lenient"],
    "cfg.sum.strict": ["严格", "strict"],
    "cfg.sum.rounds": ["{n} 轮", "{n} round(s)"],
    "sample.title": ["样本 {n}", "Sample {n}"],
    "sample.menu": ["样本操作", "Sample actions"],
    "sample.prompt": ["提示词", "Prompt"],
    "sample.reply": ["回复", "Reply"],
    "sample.expected": ["目标 {n} 个", "target {n}"],
    "sample.noPrompt": ["提示词还没生成", "No prompt yet"],
    "sample.copyPrompt": ["复制提示词", "Copy prompt"],
    "sample.copyReply": ["复制回复", "Copy reply"],
    "sample.swapPrompt": ["换这条提示词", "Replace this prompt"],
    "sample.submit": ["提交这条样本", "Submit this sample"],
    "sample.resample": ["重取这条样本", "Resample"],
    "sample.waiting": ["等待取样", "Waiting to sample"],
    "sample.requesting": ["请求已发出", "Request sent"],
    "sample.firstToken": ["等待首字", "Waiting for first token"],
    "sample.noStats": ["—", "—"],
    "sample.shortNote": ["只取到 {n} 个数字，不够评分。", "Only {n} numbers came back; not enough to score."],
    "sample.anomalous": ["分布异常，建议更换提示词重测", "Unusual distribution. Try another prompt."],
    "sample.responseModel": ["响应里的模型名", "Model named in the response"],
    "sample.status.idle": ["待取样", "Idle"],
    "sample.status.requesting": ["请求中", "Requesting"],
    "sample.status.streaming": ["取样中", "Sampling"],
    "sample.status.done": ["已完成", "Done"],
    "sample.status.capped": ["已截断", "Capped"],
    "sample.status.short": ["数字不足", "Too few numbers"],
    "sample.status.error": ["出错", "Error"],
    "sample.status.stopped": ["已停止", "Stopped"],
    "result.title": ["检测结果", "Result"],
    "result.empty": ["取样完成后在这里给出判定和候选排名。", "The verdict and ranking appear here once sampling finishes."],
    "result.running": ["正在取样，有效样本 {valid}/{total}。取完后给出判定。", "Sampling: {valid}/{total} valid. The verdict follows."],
    "result.unverified": ["样本已取完，还没评分。", "Samples are in but not scored yet."],
    "result.noSamples": ["没有可评分的样本。", "No sample could be scored."],
    "result.verify": ["验证", "Verify"],
    "result.export": ["导出 JSON", "Export JSON"],
    "result.openHistory": ["在记录中查看", "Open in History"],
    "result.rounds": ["轮次", "Rounds"],
    "result.round.all": ["汇总", "Overall"],
    "result.round.n": ["第 {n} 轮", "Round {n}"],
    "result.agreement": ["{n} 轮中 {k} 轮第一名一致（{pct}%）", "{k} of {n} rounds agree on the top candidate ({pct}%)"],
    "result.claimed": ["声称的模型", "Claimed"],
    "result.claimed.unlisted": ["不在参考库", "Not in bank"],
    "result.claimedTag": ["声称", "claimed"],
    "result.detected": ["实测第一名", "Top candidate"],
    "result.apiFallback": ["原选中的 {from} 协议不受支持，已自动改用 {to} 协议。", "The upstream does not support {from}, so this run switched to {to} automatically."],
    "result.confidence": ["置信度", "Confidence"],
    "result.rankOnly": ["仅排名", "Rank only"],
    "result.lowConfidence": ["置信度不足", "Low confidence"],
    "result.lowConfidence.note": ["置信度低于 75%，这次的第一名只能当线索，建议换一组提示词复测。", "Confidence is under 75%. Treat the top candidate as a lead and retest with new prompts."],
    "result.validSamples": ["有效样本", "Valid samples"],
    "result.route": ["协议 · 客户端", "Protocol · client"],
    "result.bank": ["参考库", "Bank"],
    "result.pooled": ["本次数字分布", "Number distribution"],
    "result.noTop": ["没有候选", "No candidate"],
    "result.protocolBadge": ["协议不支持", "Unsupported protocol"],
    "result.protocolTitle": ["{provider} 不支持所选的 {api} 协议", "{provider} does not support the selected {api} protocol"],
    "result.protocolNotSent": ["当前供应商配置没有这个协议的端点。未发送取样请求，也没有进行模型判定。", "No endpoint is configured for this protocol. No sampling request was sent and the model was not evaluated."],
    "result.protocolRejected": ["取样请求已发出，但上游明确拒绝了这个协议，无法判定模型。请检查端点或改用其他协议。", "Sampling requests were sent, but the upstream rejected this protocol. The model was not evaluated. Check the endpoint or select another protocol."],
    "result.protocolAvailable": ["可改用已配置的协议：{apis}。", "Configured alternatives: {apis}."],
    "result.protocolChange": ["请更换协议或检查供应商的端点配置。", "Select another protocol or check the provider's endpoint configuration."],
    "result.noRanking": ["没有可用的排名。", "No ranking available."],
    "result.showAll": ["展开全部 {n} 个候选", "Show all {n} candidates"],
    "result.showTop": ["只看前 {n} 个", "Show top {n}"],
    "result.disclaimer": ["排名是参考库内的封闭集合排序，不是身份证明。", "The ranking is a closed-set ordering within the reference bank, not proof of identity."],
    /* 看板 */
    "board.sum.checked": ["已检测模型", "Checked"],
    "board.sum.match": ["一致", "Match"],
    "board.sum.doubt": ["存疑", "Doubtful"],
    "board.sum.mismatch": ["不符", "Mismatch"],
    "board.sum.other": ["无法判定", "Undecided"],
    "board.sum.never": ["未检测", "Never checked"],
    "board.statFilter": ["按结论筛选", "Filter by verdict"],
    "board.statOnly": ["只看「{what}」", "Show only “{what}”"],
    "board.statClear": ["取消筛选「{what}」", "Clear the “{what}” filter"],
    "board.onlyAbnormal": ["仅看异常", "Abnormal only"],
    "board.search": ["搜索模型", "Search models"],
    "board.updatedAt": ["更新于 {when}", "Updated {when}"],
    "board.empty": ["还没有可检测的模型。先同步或添加供应商。", "No models to check yet. Sync or add a provider first."],
    "board.noAbnormal": ["没有异常的模型。", "Nothing abnormal."],
    "board.noMatch": ["没有符合筛选条件的模型。", "No model matches these filters."],
    "board.loadFailed": ["看板加载失败", "Could not load the board"],
    "board.groupCount": ["{n} 个模型", "{n} models"],
    "board.groupBad": ["{n} 个异常", "{n} abnormal"],
    "board.providers": ["供应商", "Providers"],
    "board.collapseAll": ["全部收起", "Collapse all"],
    "board.expandAll": ["全部展开", "Expand all"],
    "board.checkup": ["体检", "Checkup"],
    "board.detect": ["检测", "Detect"],
    "board.trend": ["趋势", "Trend"],
    "board.lastRun": ["上次记录", "Last run"],
    "board.never": ["未检测", "Never checked"],
    "board.delisted": ["已下线", "Delisted"],
    "board.offMagpieHint": ["这个供应商在 magpie 中已停用，只能查看记录；在 magpie 里重新启用后才能检测。", "This provider is switched off in magpie. Records stay viewable; switch it back on in magpie to detect again."],
    "board.autoOff": ["已自动禁用", "Auto-disabled"],
    "board.delistedNoDetect": ["这个模型已经不在供应商的模型列表里，不能再检测；趋势和上次记录仍可查看。", "This model is no longer in the provider's model list, so it can't be detected. Its trend and last run are still available."],
    "board.delistedHint": ["这个模型已不在供应商的模型表里，只保留历史记录；不计入汇总，体检和定时任务也不再检测它。", "This model is no longer in the provider's model list. Its history is kept, but it is left out of the totals, checkups and schedules."],
    "board.modelGone": ["疑似下线", "Possibly retired"],
    "board.routeMismatch": ["路由不一致", "Route mismatch"],
    "result.routeCheck.ok": ["路由已核对", "route verified"],
    "result.routeCheck.partial": ["账号未核对", "account not verified"],
    "result.routeCheck.unknown": ["路由未核对", "route not verified"],
    "result.routeCheck.mismatch": ["路由不一致", "route mismatch"],
    "result.routeCheck.original": ["样本不是全部由被测渠道应答，结论不计入。按指纹本来最接近 {top}（{pct}）。", "Not every sample was answered by the channel under test, so there's no verdict. By fingerprint alone the closest was {top} ({pct})."],
    "board.modelGoneHint": ["上次检测时上游回复模型不存在，可能已下线；不算作异常。", "On the last check the upstream said the model does not exist, so it may be retired. Not counted as abnormal."],
    "board.cellCounts": ["{n} 次", "{n} runs"],
    "board.cellCounts.bad": ["{n} 次 · {k} 次不符", "{n} runs · {k} bad"],
    "checkup.title": ["体检：{name}", "Checkup: {name}"],
    "checkup.models": ["模型（共 {n} 个）", "Models ({n})"],
    "checkup.defaultPreset": ["默认配置", "Default configuration"],
    "checkup.estimateAccts": ["将发送 {n}×3 个请求（{models} 个模型 × {accts} 个账号 × {rounds} 轮，共 {total} 个）", "Will send {n}×3 requests ({models} models × {accts} accounts × {rounds} round(s), {total} in total)"],
    "board.groupCountAccts": ["{n} 个模型 · {k} 个账号", "{n} models · {k} accounts"],
    "checkup.estimate": ["将发送 {n}×3 个请求（{models} 个模型 × {rounds} 轮，共 {total} 个）", "Will send {n}×3 requests ({models} models × {rounds} round(s), {total} in total)"],
    "checkup.note": ["每个模型各测一次，按设置里的并发数排队执行。", "Each model is checked once, queued at the concurrency set in Settings."],
    "checkup.start": ["开始体检", "Start checkup"],
    "checkup.active": ["正在体检看板中选中的 {n} 个模型", "Checking up {n} model(s) picked on the board"],
    "checkup.exit": ["退出体检", "Exit checkup"],
    "checkup.started": ["体检已开始，共 {n} 个模型", "Checkup started for {n} model(s)"],
    /* 记录 */
    "col.time": ["时间", "Time"],
    "col.provider": ["供应商", "Provider"],
    "col.model": ["模型", "Model"],
    "col.apiClient": ["协议 · 客户端", "API · client"],
    "col.verdict": ["判定", "Verdict"],
    "col.top": ["第一名", "Top"],
    "col.confidence": ["置信度", "Confidence"],
    "col.validSamples": ["有效样本", "Valid"],
    "col.duration": ["耗时", "Duration"],
    "col.origin": ["来源", "Origin"],
    "col.status": ["状态", "Status"],
    "col.target": ["目标", "Target"],
    "filter.allProviders": ["全部供应商", "All providers"],
    "filter.allModels": ["全部模型", "All models"],
    "filter.allVerdicts": ["全部判定", "All verdicts"],
    "filter.allOrigins": ["全部来源", "All origins"],
    "filter.model": ["模型 ID", "Model id"],
    "range.label": ["时间范围", "Time range"],
    "range.today": ["今天", "Today"],
    "range.24h": ["24 小时", "24 h"],
    "range.7d": ["7 天", "7 days"],
    "range.30d": ["30 天", "30 days"],
    "range.all": ["全部", "All"],
    "range.custom": ["自定义", "Custom"],
    "range.hintFirst": ["先选第一天，再选最后一天", "Pick the first day, then the last"],
    "range.hintLast": ["再选最后一天", "Now pick the last day"],
    "range.hoursUnit": ["小时内", "hours"],
    "range.hoursAria": ["最近多少小时", "Last how many hours"],
    "range.lastHours": ["最近 {n} 小时", "Last {n} h"],
    "range.lastDays": ["最近 {n} 天", "Last {n} days"],
    "range.chip.yesterday": ["昨天", "Yesterday"],
    "range.chip.thisMonth": ["本月", "This month"],
    "range.chip.lastMonth": ["上个月", "Last month"],
    "range.chip.90d": ["90 天", "90 days"],
    "range.prevMonth": ["上个月", "Previous month"],
    "range.nextMonth": ["下个月", "Next month"],
    "range.weekdays": ["一,二,三,四,五,六,日", "Mo,Tu,We,Th,Fr,Sa,Su"],
    "range.timeFrom": ["开始时刻", "Start time"],
    "range.timeTo": ["结束时刻", "End time"],
    "filter.clear": ["清除筛选", "Clear filters"],
    "history.empty": ["还没有检测记录。", "No detections yet."],
    "history.goDetect": ["去检测", "Run a detection"],
    "history.noMatch": ["没有符合筛选条件的记录。", "No run matches these filters."],
    "history.loadFailed": ["记录加载失败", "Could not load runs"],
    "history.count": ["已显示 {n} / 共 {total} 条", "{n} of {total} shown"],
    "history.more": ["加载更多", "Load more"],
    "history.selectAll": ["全选本页", "Select all shown"],
    "history.selectRow": ["选择 {model}", "Select {model}"],
    "history.compare": ["对比", "Compare"],
    "history.compare.need": ["勾选两条记录后可以对比", "Select exactly two runs to compare"],
    "history.compare.loadFailed": ["对比数据加载失败", "Could not load the runs to compare"],
    "history.trend": ["趋势", "Trend"],
    "history.compare.noResult": ["已停止或失败的记录没有结果，不能对比", "Stopped or failed runs have no result to compare"],
    "history.trend.hint": ["看趋势：先筛选到一个供应商和一个模型", "For a trend, filter to one provider and one model"],
    "history.trend.need": ["先筛选到一个供应商和一个模型", "Filter to one provider and one model first"],
    "history.delete.title": ["删除记录", "Delete runs"],
    "history.delete.message": ["将删除 {n} 条检测记录，删除后无法恢复。", "{n} run(s) will be deleted. This cannot be undone."],
    "history.deleted": ["已删除 {n} 条", "{n} deleted"],
    "history.back": ["返回记录", "Back to History"],
    "history.notFound": ["这条记录不存在，可能已被删除。", "This run does not exist. It may have been deleted."],
    "history.detail.loadFailed": ["记录详情加载失败", "Could not load this run"],
    "history.detail.key": ["密钥：", "Key: "],
    "history.detail.preset": ["预设：{name}", "Preset: {name}"],
    "history.detail.again": ["再测一次", "Detect again"],
    "history.request": ["请求信息", "Request"],
    "history.request.route": ["线路", "Route"],
    "history.request.headers": ["请求头名称", "Header names"],
    "history.request.sample": ["样本", "Sample"],
    "history.request.usage": ["tokens 入 / 出 / 推理", "tokens in / out / reasoning"],
    "compare.title": ["两次检测的分布对比", "Distribution compare"],
    "compare.aria": ["两次检测的数字分布叠图：A 朝上，B 朝下", "Overlay of two number distributions: A above, B below"],
    "compare.axis": ["A ↑　B ↓", "A ↑   B ↓"],
    "compare.hoverHint": ["把指针移到线上看这一段的占比", "Hover a column to read its share"],
    "compare.overlap": ["直方图重合度", "Histogram overlap"],
    "compare.overlap.note": ["71 箱各自归一后逐箱取较小值求和，只是直观参考，不是评分。", "Sum of per-bin minima over 71 normalised bins. A visual aid, not a score."],
    "trend.title": ["趋势", "Trend"],
    "trend.range": ["时间范围", "Range"],
    "trend.days": ["最近 {n} 天", "Last {n} days"],
    "trend.empty": ["这个模型在所选范围内还没有完成的检测。", "No finished detection for this model in the range."],
    "trend.loadFailed": ["趋势加载失败", "Could not load the trend"],
    "trend.summary": ["最近 {n} 次中有 {k} 次不符（{pct}%）", "{k} of the last {n} runs were bad ({pct}%)"],
    "trend.lastBad": ["最近一次不符：{when}", "last bad: {when}"],
    "trend.timeline": ["置信度时间线", "Confidence timeline"],
    "trend.timeline.aria": ["{n} 次检测的置信度时间线", "Confidence timeline of {n} runs"],
    "trend.hoverHint": ["每根线是一次检测：高度 = 置信度，颜色 = 判定。点一下打开记录。", "One line per run: height = confidence, ink = verdict. Click to open."],
    "trend.hours": ["按小时分布", "By hour of day"],
    "trend.hours.hint": ["线越粗，这个小时里不符的比例越高。", "Heavier lines mean a larger share of bad runs in that hour."],
    "trend.hours.readout": ["{h}:00 · {total} 次 · {bad} 次不符", "{h}:00 · {total} runs · {bad} bad"],
    "trend.legend": ["线宽 = 严重程度", "weight = severity"],
    /* 定时 */
    "sched.onlyWhileOpen": ["定时检测只在 magpie 开着的时候执行，关掉期间错过的不会补跑。", "Schedules only run while magpie is open. Missed runs are not made up."],
    "sched.create": ["新建定时", "New schedule"],
    "sched.edit": ["编辑定时", "Edit schedule"],
    "sched.empty": ["还没有定时检测。建一个，让它定期替你盯着。", "No schedules yet. Create one to keep watch for you."],
    "sched.loadFailed": ["定时列表加载失败", "Could not load schedules"],
    "sched.name": ["名称", "Name"],
    "sched.name.placeholder": ["例如：每天抽查主力模型", "e.g. Daily spot check"],
    "sched.unnamed": ["未命名", "Unnamed"],
    "sched.targetType": ["目标类型", "Target type"],
    "sched.targets": ["检测目标", "Targets"],
    "sched.noTargets": ["没有目标", "No targets"],
    "sched.allModels": ["全部模型", "all models"],
    "sched.allModelsN": ["全部模型（{n} 个）", "All models ({n})"],
    "sched.moreTargets": ["等 {n} 个", "+{n} more"],
    "sched.presetGone": ["预设已删除", "Preset deleted"],
    "sched.interval": ["间隔", "Interval"],
    "sched.custom": ["自定义", "Custom"],
    "sched.customMinutes": ["自定义间隔（分钟）", "Custom interval in minutes"],
    "sched.every": ["每 {v}", "every {v}"],
    "sched.jitter": ["随机抖动", "Jitter"],
    "sched.jitter.hint": ["每次在间隔上随机提前或推后这个比例，避免总在固定时刻发请求。", "Each run is moved earlier or later by up to this share, so requests do not land on a fixed clock."],
    "sched.jitterN": ["抖动 {n}%", "jitter {n}%"],
    "sched.limitHours": ["限定时段", "Limit hours"],
    "sched.limitHours.hint": ["只在这段本地时间内执行；开始晚于结束表示跨夜。", "Run only inside this local-time window. A start later than the end spans midnight."],
    "sched.hours.from": ["开始时间", "From"],
    "sched.hours.to": ["结束时间", "To"],
    "sched.dailyMax": ["每日上限", "Daily cap"],
    "sched.dailyMax.hint": ["一天最多跑几批（每批把所有目标各测一遍），0 表示不限。", "Most batches per local day (a batch checks every target once). 0 means no limit."],
    "sched.dailyN": ["每日至多 {n} 批", "at most {n} batches/day"],
    "sched.dailyUnlimited": ["不限次数", "no daily cap"],
    "sched.cost": ["每次约发送 {targets}×{rounds}×3 = {total} 个请求；按当前间隔，每天至多约 {perDay} 个。", "About {targets}×{rounds}×3 = {total} requests per run; at this interval, up to about {perDay} a day."],
    "sched.needTarget": ["至少要有一个目标", "Add at least one target"],
    "sched.last": ["上次", "Last"],
    "sched.next": ["下次", "next"],
    "sched.never": ["还没跑过", "never"],
    "sched.paused": ["已暂停", "paused"],
    "sched.runNow": ["立即运行", "Run now"],
    "sched.started": ["已开始，共 {n} 个目标", "Started for {n} target(s)"],
    "sched.delete.title": ["删除定时", "Delete schedule"],
    "sched.delete.message": ["将删除“{name}”。已有的检测记录不受影响。", "“{name}” will be deleted. Existing runs are kept."],
    "sched.skipped": ["跳过 {n} 个：", "{n} skipped: "],
    "sched.status.ok": ["正常", "OK"],
    "sched.status.bad": ["发现不符", "Bad result"],
    "sched.status.failed": ["检测失败", "Failed"],
    "sched.status.gone": ["模型疑似下线", "Model possibly retired"],
    "sched.gone": ["{n} 个模型疑似下线", "{n} model(s) possibly retired"],
    "sched.delistedNote": ["{list} 已下线（不在供应商的模型表里），到点时会跳过。", "{list} is delisted (no longer in the provider's model list) and will be skipped."],
    "sched.delistedHint": ["这个模型已不在供应商的模型表里，到点时会跳过。", "This model is no longer in the provider's model list and will be skipped."],
    "sched.status.running": ["运行中", "Running"],
    "sched.status.cancelled": ["已取消", "Cancelled"],
    /* 设置 */
    "settings.tab.providers": ["供应商", "Providers"],
    "settings.tab.presets": ["预设与覆盖", "Presets & overrides"],
    "settings.tab.clients": ["客户端", "Clients"],
    "settings.tab.bank": ["参考库", "Reference bank"],
    "settings.tab.notify": ["通知", "Notifications"],
    "notify.title": ["通知", "Notifications"],
    "notify.enabled": ["启用通知", "Enable notifications"],
    "notify.enabled.hint": ["默认关闭。关闭时不发任何通知，渠道设置保留。", "Off by default. While off, nothing is sent; channel settings are kept."],
    "notify.sources": ["通知哪些检测", "Which detections notify"],
    "notify.sources.hint": ["一批检测全部结束后发一条；全部被停止的不发。", "One message after a whole batch finishes; batches that were all stopped send nothing."],
    "notify.source.schedule": ["定时任务", "Schedules"],
    "notify.source.manual": ["手动检测", "Manual detection"],
    "notify.source.checkup": ["体检", "Checkups"],
    "notify.dedupe": ["同一异常不重复提醒", "Don't repeat the same issue"],
    "notify.dedupe.hint": ["同一个模型（同一把密钥）出现同一种异常，在这段时间内只提醒一次；0 = 每次都提醒。勾了「检测结果」的渠道每批都会发。", "The same issue on the same model (and key) is sent once within this window; 0 = every time. Channels with “Results” on still get every batch."],
    "notify.hours": ["小时", "hours"],
    "notify.channels": ["通知渠道", "Channels"],
    "notify.add": ["添加渠道", "Add channel"],
    "notify.add.title": ["添加{type}", "Add {type}"],
    "notify.edit": ["编辑「{name}」", "Edit “{name}”"],
    "notify.empty": ["还没有通知渠道。", "No channels yet."],
    "notify.channelOn": ["启用「{name}」", "Enable “{name}”"],
    "notify.lastOk": ["上次发送成功：{when}", "Last sent: {when}"],
    "notify.lastFail": ["上次发送失败（{when}）：{reason}", "Last send failed ({when}): {reason}"],
    "notify.delete.title": ["删除通知渠道", "Delete channel"],
    "notify.delete.msg": ["删除「{name}」？它保存的密钥也会一起删掉。", "Delete “{name}”? Its saved secrets are deleted too."],
    "notify.test": ["发送测试", "Send test"],
    "notify.test.ok": ["测试通知已发出。", "Test notification sent."],
    "notify.test.failed": ["发送失败：{reason}", "Send failed: {reason}"],
    "notify.optional": ["可选", "Optional"],
    "notify.secret.saved": ["已保存，留空不修改", "Saved — leave empty to keep"],
    "notify.secret.savedArea": ["已保存，留空不修改；填了就整体替换", "Saved — leave empty to keep; anything typed replaces it"],
    "notify.type.desktop": ["桌面通知（系统通知）", "Desktop (system notification)"],
    "notify.type.browser": ["浏览器通知", "Browser notification"],
    "notify.type.webhook": ["通用 Webhook", "Generic webhook"],
    "notify.type.qq": ["QQ 机器人", "QQ bot"],
    "notify.type.wecom": ["企业微信机器人", "WeCom bot"],
    "notify.type.dingtalk": ["钉钉机器人", "DingTalk bot"],
    "notify.type.feishu": ["飞书机器人", "Feishu / Lark bot"],
    "notify.type.telegram": ["Telegram Bot", "Telegram bot"],
    "notify.f.name": ["名称", "Name"],
    "notify.f.method": ["方法", "Method"],
    "notify.f.url": ["地址", "URL"],
    "notify.f.webhook": ["Webhook 地址", "Webhook URL"],
    "notify.f.headers": ["请求头", "Headers"],
    "notify.f.headers.hint": ["每行一个，如 Authorization: Bearer xxx。和地址一样按密钥保存。", "One per line, e.g. Authorization: Bearer xxx. Stored as a secret, like the URL."],
    "notify.f.template": ["JSON 模板", "JSON template"],
    "notify.f.template.hint": ["留空发默认 JSON（标题、正文、汇总、每个模型的结论）。可用占位符：{{title}} {{text}} {{markdown}}（按字符串转义，放在引号里）、{{payload}}（整份默认 JSON）。", "Leave empty to send the default JSON (title, text, counts, each model's verdict). Placeholders: {{title}} {{text}} {{markdown}} (escaped, put them inside quotes) and {{payload}} (the whole default JSON)."],
    "notify.events": ["接收哪些通知", "What to send"],
    "notify.events.none": ["什么都不发（没勾选通知类型）", "Nothing (no type checked)"],
    "notify.event.result": ["检测结果", "Results"],
    "notify.event.result.short": ["检测结果", "Results"],
    "notify.event.result.hint": ["每批检测结束都发一条汇总，不管有没有异常。", "A summary after every batch, abnormal or not."],
    "notify.event.abnormal": ["异常", "Abnormal"],
    "notify.event.abnormal.short": ["异常", "Abnormal"],
    "notify.event.abnormal.hint": ["出现「不符」或「存疑」时发。", "When a model is “Mismatch” or “Doubtful”."],
    "notify.event.failed": ["无法判定", "Undecided"],
    "notify.event.failed.short": ["无法判定", "Undecided"],
    "notify.event.failed.hint": ["检测失败、或声称的模型不在参考库时发。", "When a detection fails or the claimed model is not in the bank."],
    "notify.event.gone": ["疑似下线", "Possibly delisted"],
    "notify.event.gone.short": ["疑似下线", "Delisted"],
    "notify.event.gone.hint": ["上游说模型不存在时发。", "When the upstream says the model does not exist."],
    "notify.event.recovered": ["恢复一致", "Back to match"],
    "notify.event.recovered.short": ["恢复一致", "Recovered"],
    "notify.event.recovered.hint": ["上一次是不符或存疑、这次一致时发。", "When a model that was “Mismatch” or “Doubtful” last time matches again."],
    "notify.desktop.note": ["由插件所在电脑的系统弹出：macOS 用系统通知，Windows 用 Toast，Linux 需要 notify-send。页面关着也会弹，只要 magpie 在运行。", "Shown by the computer the plugin runs on: macOS notifications, Windows toasts, or notify-send on Linux. Works with the page closed, as long as magpie is running."],
    "notify.browser.note": ["只在浏览器里直接打开本机地址（如 http://127.0.0.1:3497）时弹出；在 magpie 里打开插件不会弹。页面要开着，点通知回到看板。", "Only shown when the plugin is opened directly in a browser at a local address (such as http://127.0.0.1:3497), not inside magpie. The page must stay open; clicking the notification opens the board."],
    "notify.browser.allow": ["允许浏览器通知", "Allow notifications"],
    "notify.browser.embedded": ["当前是在 magpie 里打开的，不会弹浏览器通知；请在浏览器里直接打开本机地址。", "This page is open inside magpie, so browser notifications are off; open the local address directly in a browser."],
    "notify.browser.perm.granted": ["浏览器已允许通知。", "Notifications are allowed."],
    "notify.browser.perm.default": ["还没有允许浏览器通知。", "Notifications are not allowed yet."],
    "notify.browser.perm.denied": ["浏览器拒绝了通知，请在地址栏的站点设置里允许。", "Notifications are blocked; allow them in the site settings next to the address bar."],
    "notify.browser.perm.unsupported": ["这个浏览器不支持通知。", "This browser does not support notifications."],
    "notify.qq.mode": ["接入方式", "Connection"],
    "notify.qq.official": ["QQ 官方机器人", "Official QQ bot"],
    "notify.qq.official.note": ["官方机器人发主动消息有限制：私聊需要对方在机器人资料卡打开「主动消息」；群聊需要群主打开「机器人主动在群聊内发言」。目标填 openid。", "Official bots have limits on proactive messages: for a private chat the user must turn on proactive messages on the bot's profile; for a group the owner must allow the bot to post. The target is an openid."],
    "notify.qq.baseUrl": ["OneBot HTTP 地址", "OneBot HTTP URL"],
    "notify.qq.baseUrl.hint": ["NapCat、LLOneBot、Lagrange 等实现的 HTTP 服务地址。", "The HTTP API address of NapCat, LLOneBot, Lagrange or similar."],
    "notify.qq.token": ["Access Token", "Access token"],
    "notify.qq.sandbox": ["沙箱环境", "Sandbox"],
    "notify.qq.target": ["发到", "Send to"],
    "notify.qq.private": ["私聊", "Private chat"],
    "notify.qq.group": ["群聊", "Group"],
    "notify.qq.targetId.private": ["QQ 号", "QQ number"],
    "notify.qq.targetId.group": ["群号", "Group number"],
    "notify.qq.targetId.oprivate": ["用户 openid", "User openid"],
    "notify.qq.targetId.ogroup": ["群 openid", "Group openid"],
    "notify.qq.fetch": ["获取 openid", "Get openid"],
    "notify.qq.fetch.need": ["先填 AppID 和 AppSecret。", "Fill in the AppID and AppSecret first."],
    "notify.qq.fetch.waiting": ["已连上机器人，等待消息：用手机 QQ 私聊机器人发一句话，或在群里 @ 它（最多等 3 分钟）。", "Connected to the bot. Send it a private message, or @ it in a group (waits up to 3 minutes)."],
    "notify.qq.fetch.gotPrivate": ["已拿到你的用户 openid（收到「{text}」），已切到私聊。", 'Got your user openid (received "{text}") and switched to private chat.'],
    "notify.qq.fetch.gotGroup": ["已拿到群 openid（收到「{text}」），已切到群聊。", 'Got the group openid (received "{text}") and switched to group.'],
    "notify.qq.fetch.failed": ["获取失败：{reason}", "Couldn't get it: {reason}"],
    "notify.dingtalk.secret": ["加签密钥", "Signing secret"],
    "notify.dingtalk.secret.hint": ["安全设置选「加签」时填。选「自定义关键词」的话，把关键词设成「指纹检测」（英文界面为 Fingerprint Lab）。", "Fill in when the security setting is “sign”. With “custom keywords”, use 指纹检测 (or Fingerprint Lab for English messages)."],
    "notify.feishu.secret": ["签名校验密钥", "Signing secret"],
    "notify.feishu.secret.hint": ["机器人安全设置里开了「签名校验」时填。", "Fill in when signature verification is on in the bot's security settings."],
    "notify.telegram.chat.hint": ["私聊填自己的用户 ID，群组以 -100 开头。", "Your user id for a private chat; group ids start with -100."],
    "notify.telegram.api": ["API 地址", "API base"],
    "notify.telegram.api.hint": ["可选。连不上 api.telegram.org 时填自建的反代地址。", "Optional. A reverse proxy when api.telegram.org is unreachable."],
    "settings.tab.runtime": ["运行与存储", "Runtime & storage"],
    "settings.tab.autooff": ["自动禁用", "Auto-disable"],
    "autooff.title": ["自动禁用", "Auto-disable"],
    "autooff.enabled": ["启用自动禁用", "Enable auto-disable"],
    "autooff.enabled.hint": ["检测发现声称模型的置信度不足时，通过 magpie 停用对应的模型（或整把密钥、订阅账号）；复测恢复后再启用。默认关闭。", "When a detection finds low confidence for the claimed model, that model (or the whole key or signed-in account) is turned off in magpie, and turned back on once re-checks recover. Off by default."],
    "autooff.needKey": ["还没保存管理密钥，保存前不会停用任何渠道。", "No management key saved yet; nothing will be disabled until one is."],
    "autooff.key": ["magpie 管理密钥", "magpie management key"],
    "autooff.key.label": ["网关密钥", "Gateway key"],
    "autooff.key.placeholder": ["粘贴一把能管理 magpie 的网关密钥", "Paste a gateway key that may manage magpie"],
    "autooff.key.saved": ["已保存（{hint}），留空不修改", "Saved ({hint}); leave empty to keep it"],
    "autooff.key.hint": ["在 magpie 的「网关 → 网关密钥」里新建一把密钥，在它菜单的「Advanced」里把管理 magpie 设为「仅本机」（或运行 magpie gateway-key admin <id> local）。密钥只存在本机的插件数据里，页面拿不到。", "Create a key under Gateway → Gateway keys in magpie, then set Manage magpie to From this computer in its menu's Advanced (or run magpie gateway-key admin <id> local). The key stays in the plugin's local data; pages never see it."],
    "autooff.key.empty": ["先填写密钥", "Enter a key first"],
    "autooff.key.clear": ["清除密钥", "Remove key"],
    "autooff.key.clear.msg": ["清除后自动禁用会关闭；已经停用的渠道仍会在到期时由 magpie 自动启用。", "Auto-disable turns off. Channels already disabled are still turned back on by magpie when their time is up."],
    "autooff.test": ["测试连接", "Test connection"],
    "autooff.testing": ["正在连接 magpie 管理接口…", "Connecting to magpie's management API…"],
    "autooff.test.ok": ["连接成功，这把密钥可以管理 magpie。", "Connected: this key may manage magpie."],
    "autooff.test.no-key": ["还没有填写或保存密钥。", "No key entered or saved."],
    "autooff.test.unauthorized": ["magpie 没认出这把密钥（401）。", "magpie did not accept this key (401)."],
    "autooff.test.forbidden": ["这把密钥没有管理 magpie 的权限（403）：在它菜单的 Advanced 里打开「管理 magpie」。{error}", "This key may not manage magpie (403): turn on Manage magpie in its menu's Advanced. {error}"],
    "autooff.test.unsupported": ["这个版本的 magpie 没有管理接口，请先升级 magpie。", "This magpie has no management API; update magpie first."],
    "autooff.test.error": ["连接失败：{error}", "Connection failed: {error}"],
    "autooff.rules": ["规则", "Rules"],
    "autooff.sources": ["哪些检测会触发", "Which detections can trigger it"],
    "autooff.sources.hint": ["复测本身不算在内。没测成、不在参考库里的结果不计入。", "Re-checks don't count. Failed results and models not in the bank are ignored."],
    "autooff.source.schedule": ["定时检测", "Scheduled"],
    "autooff.source.checkup": ["体检", "Checkup"],
    "autooff.source.manual": ["手动检测", "Manual"],
    "autooff.trigger": ["什么时候停用", "When to disable"],
    "autooff.trigger.below": ["声称模型的置信度低于", "Claimed model's confidence below"],
    "autooff.trigger.times": ["%，连续", "%, for"],
    "autooff.trigger.unit": ["次", "results in a row"],
    "autooff.trigger.hint": ["第一次不足时会马上对同一渠道补测一轮确认，不用等下一次定时。", "After the first low result the same channel is re-checked right away to confirm, without waiting for the next schedule."],
    "autooff.mode": ["停用方式", "How long"],
    "autooff.mode.recover": ["直到恢复", "Until it recovers"],
    "autooff.mode.timed": ["固定时长", "Fixed time"],
    "autooff.mode.hint": ["停用整把密钥或账号时，两种方式都会给 magpie 设到期时间，插件没在运行时 magpie 也会按时启用；只停用模型时由插件到点放回去。", "When a whole key or account is turned off, both set an end time in magpie, so magpie turns it back on even if the plugin isn't running; a single model is put back by the plugin when time is up."],
    "autooff.recover.every": ["每隔", "Re-check every"],
    "autooff.recover.minutes": ["分钟复测一次", "minutes"],
    "autooff.recover.reach": ["置信度达到", "Turn back on after confidence reaches"],
    "autooff.recover.times": ["%，连续", "%,"],
    "autooff.recover.restore": ["次后启用", "times in a row"],
    "autooff.recover.max": ["最长停用", "Disable for at most"],
    "autooff.recover.maxUnit": ["小时（到点自动恢复）", "hours (then it's turned back on)"],
    "autooff.timed.for": ["停用", "Disable for"],
    "autooff.timed.unit": ["小时", "hours"],
    "autooff.timed.note": ["到期前 10 分钟复测一次：置信度达到 {restore}% 就提前启用，否则再顺延一个时长。", "Re-checked 10 minutes before the end: back on if confidence reaches {restore}%, otherwise extended by another period."],
    "autooff.protectLast": ["不停用供应商里最后一个在用的密钥或账号", "Never disable a provider's last key or account in use"],
    "autooff.protectLast.hint": ["避免整个供应商断流。magpie 本身也不允许停用最后一把在用的密钥。", "Keeps the provider serving. magpie itself also refuses to turn off the last key in use."],
    "autooff.wholeProvider": ["没指定账号时，允许停用整个供应商", "Allow disabling a whole provider when no account was chosen"],
    "autooff.wholeProvider.hint": ["只对经 magpie 网关、没指定订阅账号的检测生效。整个供应商停用时 magpie 会把用它的客户端换到别的模型，停用期间也没法复测，只能等到期。", "Only for detections through magpie's gateway with no account chosen. magpie moves the agents using it to other models, and it can't be re-checked while off; it comes back when time is up."],
    "autooff.notify": ["停用和恢复时发通知", "Notify when disabling and restoring"],
    "autooff.notify.hint": ["发给通知设置里打开了「异常」（停用）或「恢复」（恢复）的渠道。", "Sent to the notification channels with Abnormal (disable) or Recovered (restore) turned on."],
    "autooff.list": ["当前停用", "Disabled now"],
    "autooff.empty": ["没有被自动禁用的渠道", "No channel is auto-disabled"],
    "autooff.level.key": ["密钥", "Key"],
    "autooff.level.model": ["仅此模型", "This model only"],
    "autooff.scope": ["停用范围", "What to turn off"],
    "autooff.scope.model": ["只停用这个模型", "Only this model"],
    "autooff.scope.channel": ["整把密钥或账号", "The whole key or account"],
    "autooff.scope.hint": ["只停用这个模型：从这把密钥或这个账号的可用模型里去掉它，其他模型照常可用；这一步 magpie 不会到点自动恢复，由插件负责（插件没运行时等下次启动）。去掉后一个模型都不剩时，改为停用整把密钥或账号。", "Only this model: it's taken off the models this key or account serves, and the rest keep working. magpie doesn't put it back by itself, so the plugin does (on its next start if it isn't running). If no model would be left, the whole key or account is turned off instead."],
    "autooff.level.account": ["账号", "Account"],
    "autooff.level.provider": ["整个供应商", "Whole provider"],
    "autooff.row.conf": ["置信度 {pct}", "Confidence {pct}"],
    "autooff.row.top": ["实测最接近 {name}", "closest to {name}"],
    "autooff.row.since": ["{when}停用", "disabled {when}"],
    "autooff.row.until": ["最晚 {at} 启用", "back on by {at}"],
    "autooff.row.checked": ["上次复测 {when}，置信度 {pct}（{passes}/{need}）", "last re-check {when}, confidence {pct} ({passes}/{need})"],
    "autooff.row.next": ["下次复测 {at}", "next re-check {at}"],
    "autooff.row.noCheck": ["等到期自动启用", "waits for its end time"],
    "autooff.recheck": ["立即复测", "Re-check now"],
    "autooff.restore": ["立即启用", "Turn on now"],
    "autooff.restore.msg": ["在 magpie 里重新启用 {name}，并移除这条记录。", "Turn {name} back on in magpie and remove this entry."],
    "autooff.forget": ["移除记录", "Remove entry"],
    "autooff.forget.msg": ["只移除插件里的记录，不改 magpie；{name} 会保持停用，到期后由 magpie 自动启用。", "Removes the plugin's entry only; {name} stays off in magpie until its end time."],
    "autooff.done.recheck": ["已开始复测", "Re-check started"],
    "autooff.done.restore": ["已启用", "Turned on"],
    "autooff.done.forget": ["已移除", "Removed"],
    "prov.syncNow": ["立即同步", "Sync now"],
    "prov.add": ["添加供应商", "Add provider"],
    "prov.edit": ["编辑供应商", "Edit provider"],
    "prov.autoSync": ["自动同步", "Auto sync"],
    "prov.autoSync.hint": ["启动时和之后每 10 分钟从 magpie 读一次供应商；不会动手动添加的。", "Reads providers from magpie at start and every 10 minutes. Manual providers are left alone."],
    "prov.gateway.ok": ["magpie 网关 {addr} · 可达", "magpie gateway {addr} · reachable"],
    "prov.gateway.down": ["magpie 网关 {addr} · 连不上", "magpie gateway {addr} · unreachable"],
    "prov.order.label": ["排序：", "Order:"],
    "prov.order.follow": ["跟随 magpie", "Following magpie"],
    "prov.order.custom": ["自定义", "Custom"],
    "prov.order.restore": ["恢复跟随 magpie", "Follow magpie again"],
    "prov.order.hint": ["跟随时，在 magpie 里调整供应商顺序，这里会自动同步；拖动任意一行即改为自定义顺序。", "While following, reorder providers in magpie and this list syncs by itself. Dragging any row switches to a custom order."],
    "prov.order.handle": ["调整 {name} 的顺序，当前第 {n} 位，共 {total} 个", "Reorder {name}, position {n} of {total}"],
    "prov.order.handle.tip": ["拖动排序；也可以用 ↑ ↓ Home End", "Drag to reorder, or use ↑ ↓ Home End"],
    "prov.order.menu": ["{name} 的排序操作", "Ordering actions for {name}"],
    "prov.order.up": ["上移", "Move up"],
    "prov.order.down": ["下移", "Move down"],
    "prov.order.top": ["置顶", "Move to top"],
    "prov.order.bottom": ["置底", "Move to bottom"],
    "prov.order.moved": ["已移到第 {n} 位", "Moved to position {n}"],
    "prov.order.cancelled": ["已取消移动", "Move cancelled"],
    "prov.order.following": ["已恢复跟随 magpie 的顺序", "Now following magpie's order"],
    "prov.order.failed": ["顺序没保存上，已还原", "The order was not saved and has been restored"],
    "prov.order.unsupported": ["当前服务还不支持自定义顺序", "This service version does not support a custom order"],
    "prov.empty": ["还没有供应商。从 magpie 同步，或手动添加一个。", "No providers yet. Sync from magpie or add one manually."],
    "prov.source.manual": ["手动", "Manual"],
    "prov.modelsN": ["{n} 个模型", "{n} models"],
    "prov.noKeyNeeded": ["无需密钥", "no key needed"],
    "prov.keysN": ["{n} 把密钥", "{n} key(s)"],
    "prov.manualAdded": ["手动添加", "added manually"],
    "prov.keys": ["密钥", "Keys"],
    "prov.syncedAt": ["{when}同步", "synced {when}"],
    "prov.pullModels": ["从上游拉取模型", "Pull models"],
    "prov.pulled": ["模型列表已更新，共 {n} 个", "Model list updated: {n}"],
    "prov.delete.title": ["删除供应商", "Delete provider"],
    "prov.delete.message": ["将删除“{name}”和它保存的密钥。已有的检测记录不受影响。", "“{name}” and its stored keys will be deleted. Existing runs are kept."],
    "prov.name": ["名称", "Name"],
    "prov.name.placeholder": ["添加供应商名称", "Provider name"],
    "prov.defaultApi": ["默认协议", "Default protocol"],
    "prov.defaultApi.hint": ["配置里选“自动”时用它", "Used when the configuration says Auto"],
    "prov.endpoint.hint": ["至少填一个。填完整地址，或填到 /v1 为止（Gemini 填到 /v1beta）。", "Fill at least one. Give the full URL, or stop at /v1 (/v1beta for Gemini)."],
    "prov.keys.hint": ["密钥只保存在本机，界面上只显示尾号。", "Keys stay on this machine. Only the tail is ever shown."],
    "prov.key.add": ["添加密钥", "Add key"],
    "prov.key.name": ["密钥名称", "Key name"],
    "prov.key.value": ["密钥", "Key"],
    "prov.key.remove": ["移除这个密钥", "Remove this key"],
    "prov.key.defaultName": ["默认", "default"],
    "prov.models": ["模型 ID", "Model ids"],
    "prov.models.hint": ["每行一个。保存后也可以从上游拉取。", "One per line. You can also pull them from upstream after saving."],
    "prov.headers": ["额外请求头", "Extra headers"],
    "prov.err.name": ["请填写名称", "Enter a name"],
    "prov.err.url": ["接口地址要以 http:// 或 https:// 开头", "Endpoint URLs must start with http:// or https://"],
    "prov.err.endpoint": ["至少填一个接口地址", "Fill at least one endpoint"],
    "preset.title": ["预设", "Presets"],
    "preset.create": ["新建预设", "New preset"],
    "preset.edit": ["编辑预设", "Edit preset"],
    "preset.name": ["预设名称", "Preset name"],
    "preset.name.placeholder": ["例如：夜间严格复核", "e.g. Strict nightly"],
    "preset.saved": ["预设已保存", "Preset saved"],
    "preset.builtin": ["内置", "Built-in"],
    "preset.builtin.quick": ["标准快测", "Quick"],
    "preset.builtin.strict": ["严格复核", "Strict"],
    "preset.builtin.coding": ["编程客户端", "Coding clients"],
    "preset.default": ["默认", "Default"],
    "preset.setDefault": ["设为默认", "Make default"],
    "preset.duplicate": ["复制一份", "Duplicate"],
    "preset.copyOf": ["{name} 副本", "{name} copy"],
    "preset.restore": ["恢复内置预设", "Restore built-ins"],
    "preset.restored": ["内置预设已恢复", "Built-in presets restored"],
    "preset.empty": ["一个预设都没有了。", "No presets left."],
    "preset.delete.title": ["删除预设", "Delete preset"],
    "preset.delete.message": ["将删除预设“{name}”。", "Preset “{name}” will be deleted."],
    "preset.delete.builtin": ["“{name}”是内置预设，删除后不会自动回来，需要时可用“恢复内置预设”。", "“{name}” is built in. It will not come back by itself; use “Restore built-ins” if you need it."],
    "override.title": ["覆盖规则", "Override rules"],
    "override.intro": ["给某个供应商或某些模型固定几项配置，优先于预设。", "Pin a few settings for a provider or some of its models. Rules win over presets."],
    "override.add": ["添加规则", "Add rule"],
    "override.edit": ["编辑规则", "Edit rule"],
    "override.empty": ["还没有覆盖规则。", "No override rules yet."],
    "override.scope": ["范围", "Scope"],
    "override.scope.all": ["整个供应商", "Whole provider"],
    "override.scope.model": ["指定模型", "Matching models"],
    "override.glob": ["模型通配", "Model pattern"],
    "override.glob.hint": ["* 匹配任意字符，区分大小写，例如 gpt-5*", "* matches anything; case-sensitive, e.g. gpt-5*"],
    "override.patch": ["覆盖的字段", "Overridden fields"],
    "override.patch.hint": ["只选要固定的字段，其余保持“不覆盖”。", "Set only the fields to pin. Leave the rest on “Keep”."],
    "override.keep": ["不覆盖", "Keep"],
    "override.noPatch": ["没有覆盖任何字段", "Nothing overridden"],
    "override.needPatch": ["至少覆盖一个字段", "Override at least one field"],
    "override.effort.empty": ["不发送", "not sent"],
    "override.langs": ["提示词语种", "Prompt languages"],
    "override.langs.hint": ["勾选后只用这些语种的提示词检测；都不勾则不覆盖，五种语种随机。", "Only prompts in the checked languages are used. Leave all unchecked to keep all five at random."],
    "override.langs.picked": ["只用勾选的 {n} 种语种的提示词检测。", "Only prompts in the {n} checked languages are used."],
    "override.langs.few": ["只用勾选的 {n} 种语种；不足三种，同一组提示词里会有语种重复。", "Only the {n} checked languages are used; with fewer than three, a set repeats languages."],
    "override.note": ["备注", "Note"],
    "override.order": ["顺序", "Order"],
    "override.order.hint": ["从上到下依次叠加，下面的规则会盖过上面的同名字段；拖动左侧手柄调整顺序。", "Rules stack top to bottom; a lower rule wins over the same field in a rule above it. Drag the handle on the left to reorder."],
    "override.order.handle": ["调整这条规则的顺序，当前第 {n} 条，共 {total} 条", "Reorder this rule, {n} of {total}"],
    "override.note.placeholder": ["为什么要这条规则", "Why this rule exists"],
    "override.delete.title": ["删除规则", "Delete rule"],
    "override.delete.message": ["将删除这条覆盖规则。", "This override rule will be deleted."],
    "clients.sync": ["从 magpie 同步请求头", "Sync headers from magpie"],
    "clients.synced": ["请求头已同步", "Headers synced"],
    "clients.reset": ["恢复默认", "Reset to defaults"],
    "clients.reset.title": ["恢复默认客户端预设", "Reset client presets"],
    "clients.reset.message": ["手动改过和同步来的请求头都会丢掉。", "Manually edited and synced headers will be discarded."],
    "clients.resetDone": ["已恢复默认", "Reset to defaults"],
    "clients.note": ["客户端预设让取样请求带上对应客户端的请求头（full 模式下连请求体也按它的样子发）。只对直连供应商生效。", "A client preset sends the sampling request with that client's headers (and, in full mode, its body shape). Direct providers only."],
    "clients.empty": ["没有客户端预设。", "No client presets."],
    "clients.edit": ["编辑请求头", "Edit headers"],
    "clients.editTitle": ["编辑请求头：{name}", "Edit headers: {name}"],
    "clients.edit.hint": ["这些请求头会加在取样请求上。不要在这里放密钥。", "These headers are added to sampling requests. Do not put keys here."],
    "clients.noHeaders": ["不附加请求头。", "No extra headers."],
    "clients.removes": ["去掉的请求头：", "Removed headers:"],
    "clients.query": ["查询参数：", "Query:"],
    "clients.body": ["请求体补丁的字段：", "Body patch fields:"],
    "clients.headersN": ["{n} 个请求头", "{n} header(s)"],
    "clients.syncedAt": ["{when}同步", "synced {when}"],
    "bank.title": ["参考库", "Bank"],
    "bank.notLoaded": ["尚未下载", "Not downloaded"],
    "bank.notLoaded.long": ["参考库尚未下载。点“立即检查更新”下载一份。", "The reference bank has not been downloaded. Use “Check for updates” to fetch it."],
    "bank.waiting": ["点右侧下载", "Use Check to download"],
    "bank.rail.channel": ["来自 {name}", "from {name}"],
    "bank.rail.built": ["构建于 {date}", "built {date}"],
    "bank.from": ["当前参考库来自：{name} · 构建于 {date}", "Installed bank: {name} · built {date}"],
    "bank.fromUnknown": ["当前参考库构建于 {date}", "Installed bank built {date}"],
    "bank.channels": ["更新渠道", "Update channels"],
    "bank.channels.note": ["每次检查会比较两个渠道，只安装较新的一份。", "Each check compares both channels and installs only the newer one."],
    "bank.channel.site": ["lm.ikale.io 样本库", "lm.ikale.io sample bank"],
    "bank.channel.github": ["GitHub 源仓库", "GitHub source repository"],
    "bank.ch.name": ["渠道", "Channel"],
    "bank.ch.built": ["该渠道的构建时间", "Channel build time"],
    "bank.ch.checked": ["上次检查", "Last checked"],
    "bank.ch.status": ["状态", "Status"],
    "bank.ch.failed": ["连接失败", "Connection failed"],
    "bank.ch.newest": ["最新", "Newest"],
    "bank.ch.older": ["较旧", "Older"],
    "bank.ch.never": ["还没检查过", "Never checked"],
    "bank.ch.installed": ["已安装", "Installed"],
    "bank.error": ["更新出错", "Update failed"],
    "bank.modelsN": ["{n} 个模型", "{n} models"],
    "bank.checkedRel": ["{when}检查过", "checked {when}"],
    "bank.check": ["检查更新", "Check"],
    "bank.style": ["线场样式", "Line field"],
    "bank.style.index": ["索引", "Index"],
    "bank.style.moire": ["光栅", "Moiré"],
    "bank.style.fall": ["落线", "Rain"],
    "bank.style.hint.index": ["索引：模型一根根排开，按家族成行，每族起首的那根略高。阅读窗在其间缓缓往返，指针落在哪根线上，就认出哪个模型。", "Index: the models stand in a row, one line each, grouped by family, the first of each family a little taller. Reading windows drift slowly among them; wherever the pointer lands, it names that model."],
    "bank.style.hint.moire": ["光栅：两层疏密微差的竖线交叠，只在相合处留下笔迹，于是有斜带缓缓漂移。指针如一枚透镜，掠过时条带轻轻弯折。", "Moiré: two layers of lines, spaced a hair apart, overlap and leave ink only where they meet, so slanted bands drift slowly by. The pointer is a lens; bands bend gently as it passes."],
    "bank.style.hint.fall": ["落线：稀疏的列里，短线各自慢慢下坠，像很安静的雨。指针经过，附近的线被轻轻拨开，等它走远，又一一弹回。", "Rain: in sparse columns, short strokes sink slowly, each at its own pace, like a very quiet rain. The pointer passes and nearby strokes part gently; once it moves on, they spring back one by one."],
    "bank.checkNow": ["立即检查更新", "Check for updates"],
    "bank.updated": ["参考库已更新", "Bank updated"],
    "bank.upToDate": ["参考库已是最新", "Bank is up to date"],
    "bank.sdkUpdated": ["SDK 已更新到 {v}", "SDK updated to {v}"],
    "bank.sdkCurrent": ["SDK {v}", "SDK {v}"],
    "bank.restart": ["重启 magpie 后生效", "takes effect after magpie restarts"],
    "bank.builtAt": ["构建时间", "Built"],
    "bank.modelCount": ["模型数", "Models"],
    "bank.source": ["来源", "Source"],
    "bank.sdkSource.vendor": ["内置", "bundled"],
    "bank.sdkSource.downloaded": ["已下载", "downloaded"],
    "bank.checkedAt": ["上次检查", "Last checked"],
    "bank.updatedAt": ["上次更新", "Last updated"],
    "bank.auto": ["自动更新参考库", "Update the bank automatically"],
    "bank.auto.hint": ["按下面的间隔检查，有新版就换上；新数据载入失败会回滚。", "Checks at the interval below and swaps in new data; rolls back if it fails to load."],
    "bank.sdkAuto": ["自动更新检测 SDK", "Update the detector SDK automatically"],
    "bank.sdkAuto.hint": ["从 npm 取新版并校验完整性，校验不过不替换。", "Fetches new versions from npm and verifies integrity; never replaces on a failed check."],
    "bank.interval": ["检查间隔", "Check interval"],
    "bank.models": ["参考库里的模型", "Models in the bank"],
    "bank.search": ["搜索模型或家族", "Search models or families"],
    "bank.empty": ["参考库尚未下载。", "The reference bank has not been downloaded."],
    "bank.noMatch": ["没有匹配的模型。", "No matching model."],
    "bank.shown": ["{n} / {total}", "{n} / {total}"],
    "theme.auto": ["跟随系统", "System"],
    "theme.light": ["浅色", "Light"],
    "theme.dark": ["深色", "Dark"],
    "runtime.run": ["运行", "Runtime"],
    "runtime.concurrency": ["并发检测数", "Concurrent detections"],
    "runtime.retries": ["自动重试", "Auto retry"],
    "runtime.retries.off": ["关", "Off"],
    "runtime.offProviders": ["magpie 中停用的供应商", "Providers switched off in magpie"],
    "runtime.offProviders.hide": ["隐藏", "Hide"],
    "runtime.offProviders.gray": ["置灰显示", "Show dimmed"],
    "runtime.offProviders.hint": ["置灰时在看板和检测列表里照样列出，但只能看记录，不能选中检测；体检、定时任务和路由组都会跳过。", "Dimmed providers still appear on the board and in detection lists, but only their records can be viewed; they can't be picked, and checkups, schedules and routing groups skip them."],
    "runtime.retries.hint": ["上游断流、过载、5xx 或 429 时重新取样；鉴权、额度、超时不重试。", "Resample on dropped streams, overload, 5xx or 429; never on auth, quota or timeouts."],
    "runtime.concurrency.hint": ["同时进行的检测数量；批量和体检按它排队。实测另按同样的数量排队。", "How many detections run at once. Batches and checkups queue behind it. Capability tests get their own queue of the same size."],
    "runtime.proxy": ["检测代理", "Detection proxy"],
    "runtime.proxy.mode": ["代理", "Proxy"],
    "runtime.proxy.mode.env": ["跟随系统", "Follow system"],
    "runtime.proxy.mode.custom": ["指定地址", "Custom"],
    "runtime.proxy.mode.off": ["不使用", "Off"],
    "runtime.proxy.mode.hint": ["对整个插件生效，影响所有直连（填了密钥）的供应商。跟随系统：读 HTTPS_PROXY / HTTP_PROXY，Windows 上没设时用系统代理。订阅等经 magpie 转发的请求由 magpie 自己决定。", "Applies to the whole plugin, for every provider with its own key. Follow system reads HTTPS_PROXY / HTTP_PROXY, or the Windows system proxy when unset. Requests routed through magpie follow magpie's own network."],
    "runtime.proxy.url": ["代理地址", "Proxy address"],
    "runtime.proxy.url.hint": ["HTTP 或 HTTPS 代理，可带账号密码；不支持 SOCKS。", "An HTTP or HTTPS proxy, credentials allowed. SOCKS isn't supported."],
    "runtime.proxy.invalid": ["代理地址无效：请填 http:// 或 https:// 开头的地址。", "Invalid proxy address. Use one starting with http:// or https://."],
    "runtime.proxy.test": ["测试连通", "Test connection"],
    "runtime.proxy.testing": ["正在测试…", "Testing…"],
    "runtime.proxy.ok": ["连通：{target} 返回 HTTP {status}，用时 {ms} ms（{via}）", "Reachable: {target} answered HTTP {status} in {ms} ms ({via})"],
    "runtime.proxy.bad": ["连不上（{via}）：{error}", "Unreachable ({via}): {error}"],
    "runtime.proxy.via.proxy": ["经代理", "via proxy"],
    "runtime.proxy.via.direct": ["直连", "direct"],
    "caps.tab.run": ["运行", "Run"],
    "caps.tab.records": ["记录", "Records"],
    "caps.tab.gallery": ["画廊", "Gallery"],
    "caps.batch": ["本次实测 · {n} 个目标", "This batch · {n} targets"],
    "caps.records.all": ["全部实测记录", "All test records"],
    "caps.records.empty": ["还没有实测记录。", "No capability tests yet."],
    "caps.records.delete": ["将删除 {n} 条实测记录和其中的画作，删除后无法恢复。", "{n} test record(s) and their drawings will be deleted. This cannot be undone."],
    "caps.records.result": ["结果", "Result"],
    "caps.records.allResults": ["全部结果", "All results"],
    "caps.records.allTests": ["全部测试项", "All tests"],
    "caps.records.r.pass": ["全部通过", "All passed"],
    "caps.records.r.warn": ["有疑点", "Suspicious"],
    "caps.records.r.fail": ["有未通过", "Has failures"],
    "caps.records.r.running": ["进行中", "Running"],
    "caps.records.r.stopped": ["没跑完", "Unfinished"],
    "caps.records.back": ["返回记录", "Back to records"],
    "caps.tab.bank": ["题库", "Library"],
    "caps.tests": ["测试项", "Tests"],
    "caps.options": ["选项", "Options"],
    "caps.start": ["开始实测", "Run tests"],
    "caps.stop": ["停止", "Stop"],
    "caps.needTarget": ["先选供应商和模型。", "Pick a provider and a model first."],
    "caps.skipped": ["有 {n} 个路由组成员跑不了，已跳过。", "{n} routing-group members can't run and were skipped."],
    "caps.progress": ["{done}/{n} · 正在测：{current}", "{done}/{n} · running: {current}"],
    "caps.result": ["实测结果", "Results"],
    "caps.recent": ["最近实测", "Recent runs"],
    "caps.origin.schedule": ["定时", "Scheduled"],
    "caps.cantDeleteLive": ["还在运行，先停止再删除。", "Still running. Stop it before deleting."],
    "caps.heavy.title": ["这次会用掉很多 token", "This will use a lot of tokens"],
    "caps.heavy.body": ["上下文容量和大海捞针要发送很长的输入，单次可能消耗几十万到上百万 token，按量计费的供应商会产生相应开销。确定开始吗？", "Context capacity and needle-in-a-haystack send very long inputs and can use hundreds of thousands to millions of tokens; pay-as-you-go providers will bill for them. Start anyway?"],
    "caps.builtin": ["内置", "Built-in"],
    "caps.test.tool": ["工具调用", "Tool calling"],
    "caps.test.tool.hint": ["调用工具、参数是否合规、拿到工具结果后能否用上，以及能否一次并行调用。", "Calls a tool, checks the arguments, feeds the result back, and tries a parallel call."],
    "caps.test.stream": ["流式质量", "Streaming"],
    "caps.test.stream.hint": ["首字延迟、生成速度、用量是否随流返回、流是否完整结束，能看出伪流式。", "Time to first token, speed, usage in the stream, a clean end; spots fake streaming."],
    "caps.test.vision": ["图片理解", "Image input"],
    "caps.test.vision.hint": ["发一张随机四位数字的图片，看模型能否读出来；能看出图片被丢弃或多模态被关掉。", "Sends an image of a random 4-digit number; spots dropped images or disabled vision."],
    "caps.test.maxout": ["最大输出", "Max output"],
    "caps.test.maxout.hint": ["让模型数到一个超过上限的数，看实际输出能否达到设定的上限、结束原因是否如实。", "Has the model count past the limit: does output reach it, is the stop reason honest."],
    "caps.test.qa": ["问答", "Questions"],
    "caps.test.qa.hint": ["用题库里的题目考一考，自动和参考答案比对。", "Asks questions from the library and checks them against the reference answers."],
    "caps.test.draw": ["绘图", "Drawing"],
    "caps.test.draw.hint": ["让模型画 SVG / HTML，在画廊里直接看画面。", "Has the model draw in SVG or HTML and shows the picture in the gallery."],
    "caps.test.context": ["上下文容量", "Context capacity"],
    "caps.test.context.hint": ["逐步加长输入，找出实际能接受的最大长度，并检查是否被中转截断。只能手动运行。", "Grows the input to find the largest size accepted, and checks for truncation. Manual only."],
    "caps.test.needle": ["大海捞针", "Needle in a haystack"],
    "caps.test.needle.hint": ["在长文本开头、中间、末尾各藏一句话，看模型能否找到。只能手动运行。", "Hides a sentence near the start, middle and end of a long text. Manual only."],
    "caps.status.pass": ["通过", "Passed"],
    "caps.status.warn": ["有疑点", "Suspicious"],
    "caps.status.fail": ["未通过", "Failed"],
    "caps.status.error": ["没测成", "Error"],
    "caps.status.manual": ["待人工判定", "Needs review"],
    "caps.status.running": ["进行中", "Running"],
    "caps.status.queued": ["排队中", "Queued"],
    "caps.status.skipped": ["已跳过", "Skipped"],
    "caps.status.stopped": ["已停止", "Stopped"],
    "caps.status.interrupted": ["已中断", "Interrupted"],
    "caps.status.done": ["已完成", "Done"],
    "caps.status.failed": ["没能开始", "Failed to start"],
    "caps.state.queued": ["等待中…", "Waiting…"],
    "caps.state.running": ["正在测试…", "Testing…"],
    "caps.state.skipped": ["没有运行。", "Not run."],
    "caps.state.stopped": ["已停止。", "Stopped."],
    "caps.yes": ["是", "Yes"],
    "caps.no": ["否", "No"],
    "caps.na": ["—", "—"],
    "caps.answer": ["模型回答", "Answer"],
    "caps.estimated": ["估算", "estimated"],
    "caps.tool.called": ["调用了工具", "Called the tool"],
    "caps.tool.args": ["参数正确", "Valid arguments"],
    "caps.tool.roundtrip": ["用上了工具结果", "Used the result"],
    "caps.tool.parallel": ["并行调用", "Parallel calls"],
    "caps.tool.argsLabel": ["调用参数", "Arguments"],
    "caps.tool.fake": ["模型把工具调用写成了普通文本，上游可能没有把工具定义传给模型。", "The model wrote the tool call as plain text; the tools may not have reached the model."],
    "caps.tool.noCall": ["模型没有调用工具。", "The model did not call the tool."],
    "caps.tool.lost": ["工具返回的温度是 {temp}，模型的回答里没有用上。", "The tool returned {temp}, but the answer did not use it."],
    "caps.stream.ttft": ["首字延迟", "Time to first token"],
    "caps.stream.tps": ["生成速度", "Speed"],
    "caps.stream.output": ["输出 tokens", "Output tokens"],
    "caps.stream.total": ["总用时", "Total time"],
    "caps.stream.events": ["流事件数", "Stream events"],
    "caps.stream.finish": ["结束原因", "Finish reason"],
    "caps.stream.flag.not-streamed": ["上游没有按流式返回（整段 JSON）。", "The upstream answered with one JSON body instead of a stream."],
    "caps.stream.flag.buffered": ["几百字只分成一两段到达，疑似伪流式（攒满再发）。", "Hundreds of characters arrived in one or two chunks: likely buffered, fake streaming."],
    "caps.stream.flag.no-usage": ["流里没有返回用量。", "The stream carried no usage."],
    "caps.stream.flag.no-terminal": ["流没有正常结束（缺少结束事件）。", "The stream never sent its closing event."],
    "caps.stream.flag.empty": ["没有收到任何文字。", "No text arrived."],
    "caps.vision.expected": ["图中数字", "Number in the image"],
    "caps.vision.answer": ["模型读出", "Model read"],
    "caps.vision.rejected": ["上游拒绝了图片输入：这个模型或中转不支持图片。", "The upstream rejected the image: no image input on this model or relay."],
    "caps.maxout.requested": ["请求的上限", "Requested limit"],
    "caps.maxout.output": ["实际输出", "Actual output"],
    "caps.maxout.finish": ["结束原因", "Finish reason"],
    "caps.maxout.last": ["数到", "Counted to"],
    "caps.maxout.capped": ["只输出了约 {n} tokens 就被截断，输出上限可能被中转压低了。", "Cut off at about {n} tokens: the relay may cap the output lower."],
    "caps.maxout.early": ["模型自己停下了（重试两次也一样），没有触及上限：多半是模型不愿一次输出这么长，这一项不能说明上限被压低。可以换个更小的上限再测。", "The model stopped on its own (also on two retries) before the limit: it likely won't write that much in one reply, so this doesn't show a lower cap. Try a smaller limit."],
    "caps.maxout.rejected": ["上游拒绝了这个上限，可以换一个更小的值再试。", "The upstream refused this limit. Try a smaller one."],
    "caps.qa.expected": ["参考答案", "Reference"],
    "caps.qa.reply": ["完整回答", "Full reply"],
    "caps.draw.open": ["放大查看", "View larger"],
    "caps.draw.saved": ["文件：{file}", "File: {file}"],
    "caps.context.accepted": ["实测可接受", "Accepted"],
    "caps.context.rejected": ["开始被拒", "Rejected from"],
    "caps.context.none": ["没有被拒", "Never"],
    "caps.context.limit": ["测试上限", "Test limit"],
    "caps.context.used": ["本次用掉", "Tokens used"],
    "caps.context.testLimit": ["到测试上限都没有被拒，实际容量至少是这么多。", "Never rejected up to the test limit; the real capacity is at least this."],
    "caps.context.budget": ["预算用完，提前停下了。", "Stopped early: the budget ran out."],
    "caps.context.inconclusive": ["中途出错（不是长度超限），结果不完整。", "An error that isn't a length limit stopped the search."],
    "caps.context.truncated": ["发送约 {sent} tokens，上游只计了 {got}：输入可能被中转截断了。", "Sent about {sent} tokens but the upstream counted {got}: the input may be truncated."],
    "caps.needle.depth": ["{n}% 处", "At {n}%"],
    "caps.needle.hit": ["找到", "Found"],
    "caps.needle.miss": ["没找到", "Missed"],
    "caps.needle.error": ["出错", "Error"],
    "caps.needle.context-limit": ["超出长度", "Too long"],
    "caps.needle.about": ["长度约 {n} tokens，三处各测一次。", "About {n} tokens, one try at each depth."],
    "caps.opt.maxTokens": ["最大输出上限", "Output limit"],
    "caps.opt.maxTokens.hint": ["设成模型标称的最大输出。", "Set it to the model's advertised maximum."],
    "caps.opt.contextLimit": ["上下文测试上限", "Context test limit"],
    "caps.opt.contextLimit.hint": ["从 4K 开始翻倍，到这里为止。", "Doubles from 4K up to this size."],
    "caps.opt.contextBudget": ["上下文预算", "Context budget"],
    "caps.opt.contextBudget.hint": ["这一项累计最多用掉多少输入 token。", "The most input tokens this test may use in total."],
    "caps.opt.needleLength": ["捞针文本长度", "Haystack length"],
    "caps.opt.needleCustom": ["自定义", "Custom"],
    "caps.opt.needleLength.hint": ["三次请求，每次这么长。自定义按 K tokens 填，1 到 2048。", "Three requests of this length. Custom is in K tokens, 1 to 2048."],
    "caps.opt.questions": ["题目", "Questions"],
    "caps.opt.questions.hint": ["在“题库”里可以加自己的题。", "Add your own in the Library tab."],
    "caps.opt.prompts": ["绘图提示词", "Drawing prompts"],
    "caps.opt.prompts.hint": ["在“题库”里可以加自己的提示词。", "Add your own in the Library tab."],
    "caps.gallery.intro": ["同一个提示词下，不同模型、不同时间的画作放在一起比较。点开可以放大。", "Drawings from different models and times, side by side. Click one to enlarge."],
    "caps.gallery.filter": ["按提示词筛选", "Filter by prompt"],
    "caps.gallery.all": ["全部提示词", "All prompts"],
    "caps.gallery.missing": ["文件不见了（可能在插件外被移动或删除）", "File missing (moved or deleted outside the plugin)"],
    "caps.gallery.noMatch": ["没有符合筛选的画作。", "No drawings match these filters."],
    "caps.gallery.delete.title": ["删除画作？", "Delete drawings?"],
    "caps.gallery.delete.message": ["删除选中的 {n} 幅画作，绘图输出目录里的文件也会删掉。实测记录会保留，只是看不到这幅画了。", "Delete the {n} selected drawings, including their files in the drawing folder. The test records stay without the picture."],
    "caps.gallery.deleted": ["已删除 {n} 幅画作", "Deleted {n} drawings"],
    "caps.gallery.selectAll": ["全选", "Select all"],
    "caps.gallery.selectNone": ["取消全选", "Clear selection"],
    "caps.gallery.select": ["选中这幅画", "Select this drawing"],
    "caps.draw.deleted": ["这幅画已从画廊删除。", "This drawing was deleted from the gallery."],
    "caps.gallery.empty": ["还没有画作。在“运行”里勾上“绘图”试试。", "No drawings yet. Tick Drawing in Run."],
    "caps.bank.prompts": ["绘图提示词", "Drawing prompts"],
    "caps.bank.questions": ["问答题目", "Questions"],
    "caps.bank.addPrompt": ["添加提示词", "Add prompt"],
    "caps.bank.editPrompt": ["编辑提示词", "Edit prompt"],
    "caps.bank.promptName": ["名称", "Name"],
    "caps.bank.promptName.placeholder": ["比如：猫咪弹钢琴", "e.g. A cat playing piano"],
    "caps.bank.promptText": ["提示词", "Prompt"],
    "caps.bank.promptText.placeholder": ["Generate an SVG of …", "Generate an SVG of …"],
    "caps.bank.promptText.hint": ["让模型输出 SVG 或完整的 HTML；回答里的代码会被取出来单独保存。", "Ask for SVG or a full HTML page; the code is pulled out of the reply and saved."],
    "caps.bank.addQuestion": ["添加题目", "Add question"],
    "caps.bank.editQuestion": ["编辑题目", "Edit question"],
    "caps.bank.qTitle": ["标题", "Title"],
    "caps.bank.qTitle.placeholder": ["比如：过河问题", "e.g. River crossing"],
    "caps.bank.qPrompt": ["题目内容", "Question"],
    "caps.bank.qPrompt.placeholder": ["完整的题目，可以用 Markdown 表格。", "The full question. Markdown tables are fine."],
    "caps.bank.qPrompt.hint": ["发送时会在末尾要求模型单独一行写出“答案：…”。", "A line asking for a final “Answer: …” line is added when sending."],
    "caps.bank.qAnswer": ["参考答案", "Reference answer"],
    "caps.bank.qMatch": ["判定方式", "Grading"],
    "caps.bank.qMatch.hint": ["数字：比较数值；正则：按正则匹配；人工：只记录回答。", "Number compares values; regex matches a pattern; manual just records the answer."],
    "caps.bank.required": ["请把标题、内容和参考答案填完整。", "Fill in the title, the text and the reference answer."],
    "caps.bank.delete.title": ["删除这一项？", "Delete this item?"],
    "caps.bank.delete.message": ["“{name}”会从题库里删掉，已有的实测记录不受影响。", "“{name}” will be removed from the bank. Past test records stay."],
    "caps.bank.delete.builtin": ["“{name}”是内置的，删掉后不会自动恢复，需要的话只能自己再加回来。已有的实测记录不受影响。", "“{name}” is built in and won't come back by itself; you'd have to add it again. Past test records stay."],
    "caps.bank.empty": ["这里还是空的。", "Nothing here yet."],
    "caps.bank.orderHint": ["拖动左侧手柄调整顺序，运行页和定时里的勾选列表按这个顺序排。", "Drag the handle on the left to reorder. Run and schedules list them in this order."],
    "caps.bank.answerIs": ["参考答案 {answer}（{match}）", "Answer {answer} ({match})"],
    "caps.match.number": ["数字", "Number"],
    "caps.match.exact": ["完全一致", "Exact"],
    "caps.match.contains": ["包含", "Contains"],
    "caps.match.regex": ["正则", "Regex"],
    "caps.match.manual": ["人工判定", "Manual"],
    "runtime.artDir": ["绘图输出目录", "Drawing folder"],
    "runtime.artDir.hint": ["实测的画作只存在这里（按日期分文件夹），画廊也从这里读。留空则用电脑的“下载”文件夹。改了目录，已有的画会一起搬过去。", "Drawings are kept only here, one folder per day, and the gallery reads them from here. Leave empty to use your Downloads folder. Changing it moves existing drawings along."],
    "runtime.artDir.invalid": ["这个目录不能用：请填绝对路径，并确认有写入权限。", "This folder can't be used. Enter an absolute path you can write to."],
    "sched.kind": ["种类", "Type"],
    "sched.kind.detect": ["指纹检测", "Fingerprint"],
    "sched.kind.caps": ["能力实测", "Capability tests"],
    "sched.caps.hint": ["上下文容量和大海捞针太耗 token，只能在“实测”页手动运行。", "Context capacity and needle-in-a-haystack use too many tokens; run them by hand on the Capabilities page."],
    "sched.caps.cost": ["每次 {targets} 个目标 × {tests} 项；每天最多约 {perDay} 次实测。", "{targets} target(s) × {tests} test(s) per run; up to about {perDay} runs a day."],
    "sched.caps.started": ["已排队 {n} 个实测，在“实测”页查看。", "Queued {n} capability run(s). See the Capabilities page."],
    "caps.needTest": ["至少勾选一项。", "Pick at least one test."],
    "notify.source.caps": ["实测未通过", "Capability test failed"],
    "caps.builtin.candy": ["糖果题", "Candy puzzle"],
    "caps.builtin.cards": ["9 张牌题", "Nine-card puzzle"],
    "caps.builtin.pelican": ["鹈鹕骑自行车", "Pelican on a bicycle"],
    "runtime.store": ["存储", "Storage"],
    "runtime.keepRuns": ["保留记录数", "Runs to keep"],
    "runtime.keepRuns.hint": ["超出后自动删掉最早的记录。", "The oldest runs are deleted beyond this number."],
    "runtime.exportDir": ["记录导出目录", "Export folder"],
    "runtime.exportDir.hint": ["“导出 JSON”里点下载时保存到这里。留空则保存到电脑的“下载”文件夹。", "Where Download in Export JSON saves files. Leave empty to use your Downloads folder."],
    "runtime.exportDir.invalid": ["这个目录不能用：请填绝对路径，并确认有写入权限。", "This folder can't be used. Enter an absolute path you can write to."],
    "runtime.stored": ["现在存有 {n} 条记录", "{n} run(s) stored now"]
  };
  function t(key, vars) {
    const entry = S[key];
    if (!entry) return key;
    let text = entry[lang === "en" ? 1 : 0];
    if (vars) text = text.replace(/\{(\w+)\}/g, (all, name) => name in vars ? String(vars[name]) : all);
    return text;
  }
  var hasKey = (key) => key in S;
  var BUILTIN_PRESET_KEYS = { "标准快测": "preset.builtin.quick", "严格复核": "preset.builtin.strict", "编程客户端": "preset.builtin.coding" };
  function presetName(name) {
    const key = BUILTIN_PRESET_KEYS[name];
    return key ? t(key) : name;
  }

  // page/ui/api.js
  var SNAPSHOT_FRESH_MS = 3e4;
  var SEND_TIMEOUT_MS = 1e4;
  var RESPONSE_TIMEOUT_MS = 12e4;
  var UNDELIVERED_GRACE_MS = 8e3;
  var RECOVER_WAIT_MS = 3e4;
  var MAX_REQUEST_AGE_MS = 10 * 6e4;
  var POLL_ACTIVE_MS = 1500;
  var POLL_IDLE_MS = 4e3;
  var POLL_HIDDEN_MS = 8e3;
  var DATA_TIMEOUT_MS = 1e4;
  var ApiError = class extends Error {
    constructor(message, status) {
      super(message);
      this.name = "ApiError";
      this.status = status;
    }
  };
  var bridgeOf = () => {
    try {
      return globalThis.window?.magpie || globalThis.magpie || null;
    } catch {
      return null;
    }
  };
  var dataOf = () => {
    try {
      const value = globalThis.FPLAB_DATA;
      return value && typeof value === "object" ? value : null;
    } catch {
      return null;
    }
  };
  var docOf = () => typeof document === "undefined" ? null : document;
  var abortError = () => {
    try {
      return new DOMException("The operation was aborted.", "AbortError");
    } catch {
      return Object.assign(new Error("The operation was aborted."), { name: "AbortError" });
    }
  };
  async function within(operation, ms2) {
    let timer;
    try {
      return await Promise.race([
        Promise.resolve().then(() => operation),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error("timeout")), ms2);
        })
      ]);
    } finally {
      clearTimeout(timer);
    }
  }
  var newId = () => {
    const random = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    return `p${random}`;
  };
  var queryKey = (query) => {
    if (!query || typeof query !== "object") return "";
    return Object.entries(query).filter(([, value]) => value !== void 0 && value !== null && value !== "").map(([name, value]) => `${name}=${String(value)}`).sort().join("&");
  };
  var wireOf = (entry) => ({
    id: entry.id,
    method: entry.method,
    path: entry.path,
    ...entry.body === void 0 ? {} : { body: entry.body },
    ...entry.query === void 0 ? {} : { query: entry.query },
    at: entry.at
  });
  var loading = null;
  var loads = 0;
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
  var pending = /* @__PURE__ */ new Map();
  var queue = [];
  var active = null;
  var pumping = false;
  var restoreGate = Promise.resolve();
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
      history.replaceState({ ...history.state || {}, fplabPending: wireOf(entry) }, "");
    } catch {
    }
  }
  function forget() {
    try {
      if (typeof history === "undefined" || !history.state?.fplabPending) return;
      history.replaceState({ ...history.state, fplabPending: null }, "");
    } catch {
    }
  }
  function respond(entry, hit) {
    const status = Number(hit.status) || 0;
    const data2 = hit.data === void 0 ? null : hit.data;
    if (status >= 200 && status < 300) {
      entry.resolve(data2);
      return;
    }
    const message = status === 0 ? hit.error || "network" : data2 && data2.error || hit.error || `HTTP ${status}`;
    entry.reject(new ApiError(message, status));
  }
  function deliverResponses(data2) {
    const responses = data2.responses && typeof data2.responses === "object" ? data2.responses : null;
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
    const budget = entry.recovered ? RECOVER_WAIT_MS : delivered ? RESPONSE_TIMEOUT_MS : UNDELIVERED_GRACE_MS;
    let timer;
    const hit = await Promise.race([
      entry.answered,
      new Promise((done) => {
        timer = setTimeout(() => done(null), budget);
      })
    ]);
    clearTimeout(timer);
    pending.delete(entry.id);
    forget();
    if (entry.done) return;
    if (hit) {
      respond(entry, hit);
      return;
    }
    if (entry.recovered) return;
    if (!delivered) {
      entry.reject(failure instanceof ApiError ? failure : new ApiError(failure?.message || "the request could not be handed to magpie", 0));
      return;
    }
    entry.reject(new ApiError("the host did not answer in time", 0));
  }
  async function pump() {
    if (pumping) return;
    pumping = true;
    try {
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
  async function request(method, path, { body, query, signal } = {}) {
    const upper = String(method || "GET").toUpperCase();
    if (signal?.aborted) throw abortError();
    if (upper === "GET") {
      const key = `${upper} ${path}?${queryKey(query)}`;
      for (const entry2 of pending.values()) {
        if (!entry2.recovered && entry2.key === key && !entry2.done) return entry2.promise;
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
          queue.splice(at, 1);
          pending.delete(entry.id);
        }
        entry.reject(abortError());
      }, { once: true });
    }
    queue.push(entry);
    pump();
    return entry.promise;
  }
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
    const wire = marker?.id ? marker : saved?.request?.id ? saved.request : null;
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
      at
    });
    entry.recovered = true;
    entry.key = "";
    entry.promise.catch(() => {
    });
    pending.set(entry.id, entry);
    queue.unshift(entry);
    pump();
  }
  var subscribers = /* @__PURE__ */ new Set();
  var seenSeq = 0;
  var seenEpoch = null;
  var snapshotAt = 0;
  var lastSeq = -1;
  var fastUntil = 0;
  function dispatchEvents(data2) {
    const epoch = data2.epoch ?? null;
    if (epoch !== seenEpoch) {
      seenEpoch = epoch;
      seenSeq = 0;
    }
    const events = Array.isArray(data2.events) ? data2.events : [];
    for (const event of events) {
      const seq2 = Number(event?.seq) || 0;
      if (seq2 <= seenSeq) continue;
      seenSeq = seq2;
      for (const sub of [...subscribers]) {
        try {
          sub.onEvent?.(event.name, event.data);
        } catch (error) {
          console.error("[fplab] event handler", error);
        }
      }
    }
  }
  function dispatchSnapshot(data2) {
    const snapshot = data2.bootstrap;
    const at = Number(snapshot?.at) || 0;
    if (!at || at === snapshotAt) return;
    snapshotAt = at;
    if (data2.stream?.ok === true) return;
    const payload = snapshot.data;
    if (!payload || typeof payload !== "object") return;
    const emit2 = (name, value) => {
      for (const sub of [...subscribers]) {
        try {
          sub.onEvent?.(name, value);
        } catch (error) {
          console.error("[fplab] event handler", error);
        }
      }
    };
    for (const run of payload.activeRuns || []) if (run?.id) emit2("run", run);
    if (Array.isArray(payload.providers)) {
      emit2("providers", {
        providers: payload.providers,
        providerOrder: payload.providerOrder,
        groups: payload.groups,
        hiddenProviders: payload.hiddenProviders,
        magpie: payload.magpie
      });
    }
    if (payload.bank) emit2("bank", { bank: payload.bank, sdk: payload.sdk });
    if (Array.isArray(payload.schedules)) emit2("schedule", { schedules: payload.schedules });
    if (payload.notify) emit2("notifySettings", { settings: payload.notify });
    if (payload.autoOff) emit2("autoOff", { autoOff: payload.autoOff });
  }
  function afterData() {
    const data2 = dataOf();
    if (!data2) return;
    deliverResponses(data2);
    dispatchEvents(data2);
    dispatchSnapshot(data2);
    const seq2 = Number(data2.seq) || 0;
    if (seq2 !== lastSeq) {
      lastSeq = seq2;
      fastUntil = Date.now() + 3e4;
    }
    if (data2.stream?.ok === true) fastUntil = Math.max(fastUntil, Date.now() + 1e4);
  }
  var pollTimer = 0;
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
      }
      schedulePoll(nextDelay());
    }, delay);
  }
  function connectEvents(onEvent, onStatus) {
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
      }
    };
  }
  var get = (path, query, signal) => request("GET", path, { query, signal });
  var post = (path, body = {}) => request("POST", path, { body });
  var patch = (path, body) => request("PATCH", path, { body });
  var del = (path) => request("DELETE", path);
  var enc = encodeURIComponent;
  async function bootstrap() {
    const snapshot = dataOf()?.bootstrap;
    const at = Number(snapshot?.at) || 0;
    if (snapshot?.data && at && Date.now() - at >= 0 && Date.now() - at <= SNAPSHOT_FRESH_MS) return snapshot.data;
    return request("GET", "bootstrap");
  }
  var api = {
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
    exportRuns: (ids) => get("export", { ids: ids.join(",") })
  };
  function listOf(data2, name) {
    if (Array.isArray(data2)) return data2;
    if (data2 && Array.isArray(data2[name])) return data2[name];
    return null;
  }
  if (docOf()) {
    restoreGate = restore().catch(() => {
    });
    schedulePoll(POLL_ACTIVE_MS);
  }

  // page/ui/store.js
  var state = {
    ready: false,
    version: "",
    settings: {
      theme: "auto",
      lang: "auto",
      autoSyncProviders: true,
      bankAutoUpdate: true,
      sdkAutoUpdate: true,
      bankCheckHours: 6,
      keepRuns: 2e3,
      defaultPresetId: "",
      concurrency: 2
    },
    providers: [],
    // 服务端已经排好序：界面任何地方都按这个顺序画，不再自己排
    providerOrder: void 0,
    // undefined = 服务不支持自定义顺序；null = 跟随 magpie；数组 = 自定义顺序
    hiddenProviders: [],
    // 在 magpie 里停用、已经不再列出的供应商：[{ id, name }]，只用来给旧引用配个名字
    groups: [],
    // magpie 的路由组（成员 = 供应商/模型#密钥）；空 = 不出任何路由组界面
    presets: [],
    overrides: [],
    schedules: [],
    clients: [],
    bank: null,
    langs: [],
    magpie: { gateway: "", reachable: false },
    sdk: { current: "", source: null },
    standalone: false,
    exportDefaultDir: "",
    // 服务端给的默认导出目录（电脑的“下载”文件夹）
    engineError: "",
    bankBusy: false,
    // 正在检查 / 更新参考库（流动小条换成扫光）
    runs: /* @__PURE__ */ new Map(),
    // id → Run（进行中的、和这次会话里打开过的）
    conn: "connecting",
    // connecting | open | retry
    params: { theme: "", lang: "", embedded: false, provider: "" }
  };
  var listeners = /* @__PURE__ */ new Map();
  function on(topic, fn) {
    let set = listeners.get(topic);
    if (!set) listeners.set(topic, set = /* @__PURE__ */ new Set());
    set.add(fn);
    return () => set.delete(fn);
  }
  function emit(topic, payload) {
    const set = listeners.get(topic);
    if (!set) return;
    for (const fn of [...set]) {
      try {
        fn(payload);
      } catch (error) {
        console.error(`[fplab] listener ${topic}`, error);
      }
    }
  }
  var runSeenAt = /* @__PURE__ */ new Map();
  function setRun(run) {
    if (!run || !run.id) return;
    state.runs.set(run.id, run);
    runSeenAt.set(run.id, Date.now());
    if (state.runs.size > 120) {
      for (const [id, item] of state.runs) {
        if (state.runs.size <= 80) break;
        if (item.status !== "running" && item.status !== "queued") {
          state.runs.delete(id);
          runSeenAt.delete(id);
        }
      }
    }
    emit("run", run);
  }
  var isActive = (run) => Boolean(run && (run.status === "running" || run.status === "queued"));
  function upsert(list, item) {
    const at = list.findIndex((entry) => entry.id === item.id);
    if (at >= 0) list[at] = item;
    else list.push(item);
    return list;
  }
  var providerById = (id) => state.providers.find((provider) => provider.id === id) || null;
  var presetById = (id) => state.presets.find((preset) => preset.id === id) || null;
  var memory = /* @__PURE__ */ new Map();
  var local = {
    get(key) {
      try {
        const value = window.localStorage.getItem(`fplab:${key}`);
        if (value !== null) return value;
      } catch {
      }
      return memory.has(key) ? memory.get(key) : null;
    },
    set(key, value) {
      memory.set(key, String(value));
      try {
        window.localStorage.setItem(`fplab:${key}`, String(value));
      } catch {
      }
    }
  };

  // page/ui/linefield.js
  var WEIGHTS = [1, 2, 3, 4];
  var ALPHAS = [0.3, 0.58, 0.86, 1];
  var TIMELINE_WEIGHTS = [2, 2.5, 3, 4];
  var TIMELINE_ALPHAS = [0.62, 0.72, 0.86, 1];
  var VALUE_MAX = 355;
  var MONO = '10px ui-monospace, "JetBrains Mono", "Cascadia Code", Consolas, monospace';
  var fields = /* @__PURE__ */ new Set();
  var reducedQuery = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduced = () => Boolean(reducedQuery?.matches);
  var LATTICE = 128;
  var lattice = (() => {
    const out = new Float32Array(LATTICE * LATTICE);
    let s = 7319;
    for (let i = 0; i < out.length; i++) {
      s ^= s << 13;
      s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5;
      s >>>= 0;
      out[i] = s / 4294967295 * 2 - 1;
    }
    return out;
  })();
  var smooth = (v) => v * v * (3 - 2 * v);
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = smooth(x - xi), fy = smooth(y - yi);
    const at = (a, b) => lattice[(b % LATTICE + LATTICE) % LATTICE * LATTICE + (a % LATTICE + LATTICE) % LATTICE];
    const top = at(xi, yi) * (1 - fx) + at(xi + 1, yi) * fx;
    const bottom = at(xi, yi + 1) * (1 - fx) + at(xi + 1, yi + 1) * fx;
    return top * (1 - fy) + bottom * fy;
  }
  var ro = typeof ResizeObserver === "function" ? new ResizeObserver((entries) => {
    for (const entry of entries) entry.target.__lf?.resize();
  }) : null;
  var io = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const field2 = entry.target.__lf;
      if (!field2) continue;
      field2.visible = entry.isIntersecting;
      if (field2.visible) field2.draw();
    }
    kick();
  }) : null;
  var raf = 0;
  function frame(ts) {
    raf = 0;
    if (document.hidden || reduced()) return;
    let any = false;
    for (const field2 of fields) {
      if (!field2.animated || !field2.visible) continue;
      if (!field2.canvas.isConnected) continue;
      any = true;
      if (ts - field2.lastTs >= field2.interval) {
        field2.lastTs = ts;
        field2.draw(ts);
      }
    }
    if (any) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf && !document.hidden && !reduced()) raf = requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", kick);
  reducedQuery?.addEventListener?.("change", () => {
    for (const field2 of fields) field2.draw();
    kick();
  });
  function refreshLineFields() {
    for (const field2 of [...fields]) {
      if (!field2.canvas.isConnected) {
        field2.destroy();
        continue;
      }
      field2.inks = null;
      field2.draw();
    }
  }
  function sweepLineFields() {
    for (const field2 of [...fields]) if (!field2.canvas.isConnected) field2.destroy();
  }
  function levelOf(ratio) {
    if (ratio <= 0) return -1;
    if (ratio < 0.25) return 0;
    if (ratio < 0.5) return 1;
    if (ratio < 0.8) return 2;
    return 3;
  }
  function binCounts(numbers, bins) {
    const out = new Array(bins).fill(0);
    const size = VALUE_MAX / bins;
    for (const n of numbers || []) {
      if (!(n >= 1 && n <= VALUE_MAX)) continue;
      out[Math.min(bins - 1, Math.floor((n - 1) / size))] += 1;
    }
    return out;
  }
  var LineField = class {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.o = { mode: "dist", ...options };
      this.visible = true;
      this.inks = null;
      this.w = 0;
      this.h = 0;
      this.dpr = 0;
      this.hoverCol = -1;
      this.lastTs = 0;
      canvas.__lf = this;
      canvas.classList.add("lf");
      if (!canvas.hasAttribute("role")) canvas.setAttribute("aria-hidden", "true");
      fields.add(this);
      ro?.observe(canvas);
      io?.observe(canvas);
      if (this.o.onHover || this.o.onPick) this.bindPointer();
      this.resize();
      if (this.animated) kick();
    }
    get animated() {
      return this.o.mode === "idle";
    }
    // 等待态漂移很慢，12fps 足够，也省电。
    get interval() {
      return 80;
    }
    set(patch2) {
      const before = this.animated;
      Object.assign(this.o, patch2);
      this.draw();
      if (this.animated && !before) kick();
    }
    bindPointer() {
      const at = (event) => {
        const rect = this.canvas.getBoundingClientRect();
        const geo = this.geo;
        if (!geo || !rect.width) return -1;
        const x = event.clientX - rect.left;
        const col = Math.round((x - geo.x0) / geo.pitch);
        return col >= 0 && col < geo.n ? col : -1;
      };
      this.canvas.addEventListener("pointermove", (event) => {
        const col = at(event);
        if (col === this.hoverCol) return;
        this.hoverCol = col;
        this.o.onHover?.(col);
        this.draw();
      });
      this.canvas.addEventListener("pointerleave", () => {
        this.hoverCol = -1;
        this.o.onHover?.(-1);
        this.draw();
      });
      if (this.o.onPick) {
        this.canvas.style.cursor = "pointer";
        this.canvas.addEventListener("click", (event) => {
          const col = at(event);
          if (col >= 0) this.o.onPick(col);
        });
      }
    }
    resize() {
      const canvas = this.canvas;
      const w = canvas.clientWidth;
      const h2 = canvas.clientHeight;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      if (!w || !h2) return;
      if (w === this.w && h2 === this.h && dpr === this.dpr) return;
      this.w = w;
      this.h = h2;
      this.dpr = dpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h2 * dpr);
      this.draw();
    }
    ink(name) {
      if (!this.inks) this.inks = /* @__PURE__ */ new Map();
      let value = this.inks.get(name);
      if (!value) {
        value = getComputedStyle(this.canvas).getPropertyValue(name).trim() || "#888";
        this.inks.set(name, value);
      }
      return value;
    }
    // 一根竖线：x 为列中心，从 y1 到 y0（y0 在下），按档位取线宽和不透明度，分节画。
    column(ctx2, x, y0, y1, level, color, scale = 1, seg = 5, gap = 1, weights = WEIGHTS, alphas = ALPHAS) {
      const width = Math.max(1 / this.dpr, weights[level] * scale);
      const left = Math.round((x - width / 2) * this.dpr) / this.dpr;
      ctx2.globalAlpha = alphas[level];
      ctx2.fillStyle = color;
      if (!seg) {
        ctx2.fillRect(left, y1, width, y0 - y1);
        return;
      }
      for (let y = y0; y - 0.5 > y1; y -= seg + gap) {
        const top = Math.max(y1, y - seg);
        ctx2.fillRect(left, top, width, y - top);
      }
    }
    draw(ts) {
      if (!this.canvas.isConnected) return;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      if (dpr !== this.dpr || this.canvas.clientWidth !== this.w || this.canvas.clientHeight !== this.h) {
        this.w = 0;
        this.resize();
        if (!this.w) return;
      }
      if (!this.w || !this.h) return;
      const ctx2 = this.canvas.getContext("2d");
      if (!ctx2) return;
      ctx2.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx2.clearRect(0, 0, this.w, this.h);
      ctx2.globalAlpha = 1;
      const mode = this.o.mode;
      if (mode === "idle") this.drawIdle(ctx2, ts);
      else if (mode === "compare") this.drawCompare(ctx2);
      else if (mode === "strip") this.drawStrip(ctx2);
      else if (mode === "timeline") this.drawTimeline(ctx2);
      else if (mode === "hours") this.drawHours(ctx2);
      else this.drawDist(ctx2);
      ctx2.globalAlpha = 1;
    }
    layout(n, pad4 = 8) {
      const inner = this.w - pad4 * 2;
      const pitch = inner / n;
      const geo = { n, pitch, x0: pad4 + pitch / 2, scale: Math.min(1, Math.max(0.5, pitch / 5.5)) };
      this.geo = geo;
      return geo;
    }
    drawDist(ctx2) {
      const { w, h: h2 } = this;
      const numbers = this.o.numbers || [];
      const bins = this.o.bins || (w >= 300 ? 71 : w >= 150 ? 36 : 24);
      const counts = binCounts(numbers, bins);
      const geo = this.layout(bins, this.o.pad ?? 8);
      const inkName = this.o.ink || "--line-ink";
      const ink = this.ink(inkName);
      const grid = this.ink("--grid");
      const top = this.o.live || this.hoverCol >= 0 ? 16 : 6;
      const base = h2 - 4;
      const seg = h2 < 48 ? 4 : 5;
      const span = base - top;
      const max = Math.max(4, ...counts);
      ctx2.globalAlpha = 1;
      ctx2.fillStyle = grid;
      for (let i = 0; i < bins; i++) {
        const x = Math.round((geo.x0 + i * geo.pitch - 0.5) * this.dpr) / this.dpr;
        ctx2.fillRect(x, base - 2, 1, 2);
      }
      for (let i = 0; i < bins; i++) {
        if (!counts[i]) continue;
        const ratio = counts[i] / max;
        const height = Math.max(seg, Math.round(ratio * span / (seg + 1)) * (seg + 1));
        this.column(ctx2, geo.x0 + i * geo.pitch, base - 3, Math.max(top, base - 3 - height), levelOf(ratio), ink, geo.scale, seg, 1);
      }
      let mark = -1;
      let text = "";
      if (this.hoverCol >= 0) {
        mark = this.hoverCol;
      } else if (this.o.live && numbers.length) {
        const last = numbers[numbers.length - 1];
        mark = Math.min(bins - 1, Math.floor((last - 1) / (VALUE_MAX / bins)));
        text = String(last);
      }
      if (mark >= 0) this.bracket(ctx2, geo.x0 + mark * geo.pitch, top - 3, base + 1, Math.max(7, geo.pitch + 3), text);
    }
    // 检测蓝角标 + 等宽坐标：唯一的叠加装饰。
    bracket(ctx2, x, y1, y2, width, text) {
      const blue = this.ink("--detect");
      const half = width / 2;
      const left = Math.round(x - half) + 0.5;
      const right = Math.round(x + half) + 0.5;
      const tick = 3;
      ctx2.globalAlpha = 1;
      ctx2.strokeStyle = blue;
      ctx2.lineWidth = 1;
      ctx2.beginPath();
      for (const [cx, dx] of [[left, tick], [right, -tick]]) {
        ctx2.moveTo(cx + dx, y1 + 0.5);
        ctx2.lineTo(cx, y1 + 0.5);
        ctx2.lineTo(cx, y1 + 0.5 + tick);
        ctx2.moveTo(cx + dx, y2 - 0.5);
        ctx2.lineTo(cx, y2 - 0.5);
        ctx2.lineTo(cx, y2 - 0.5 - tick);
      }
      ctx2.stroke();
      if (text) {
        ctx2.font = MONO;
        ctx2.fillStyle = blue;
        ctx2.textBaseline = "alphabetic";
        const tw = ctx2.measureText(text).width;
        const tx = Math.min(this.w - tw - 4, Math.max(4, x - tw / 2));
        ctx2.fillText(text, tx, y1 - 3);
      }
    }
    drawIdle(ctx2, ts) {
      const { w, h: h2 } = this;
      const pitch = 7;
      const cols = Math.max(4, Math.floor((w - 8) / pitch));
      const x0 = (w - (cols - 1) * pitch) / 2;
      const seg = 9;
      const rows = Math.ceil(h2 / (seg + 2));
      const time = reduced() || !ts ? 0 : ts / 1e3;
      const seed = this.o.seed || 3;
      const ink = this.ink(this.o.ink || "--line-ink");
      const dim = this.o.dim ?? 0.5;
      const buckets = [[], [], [], []];
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const v = noise(c * 0.15 + seed * 7.3, r * 0.16 - time * 0.17) * 0.5 + 0.5;
          const level = v < 0.44 ? 0 : v < 0.58 ? 1 : v < 0.72 ? 2 : 3;
          buckets[level].push(c, r);
        }
      }
      ctx2.fillStyle = ink;
      for (let level = 0; level < 4; level++) {
        const list = buckets[level];
        const width = WEIGHTS[level];
        ctx2.globalAlpha = ALPHAS[level] * dim;
        for (let i = 0; i < list.length; i += 2) {
          const x = Math.round(x0 + list[i] * pitch - width / 2);
          ctx2.fillRect(x, list[i + 1] * (seg + 2) + 1, width, seg);
        }
      }
    }
    drawCompare(ctx2) {
      const { w, h: h2 } = this;
      const bins = w >= 320 ? 71 : 36;
      const a = binCounts(this.o.a || [], bins);
      const b = binCounts(this.o.b || [], bins);
      const sumA = a.reduce((x, y) => x + y, 0) || 1;
      const sumB = b.reduce((x, y) => x + y, 0) || 1;
      const fa = a.map((v) => v / sumA);
      const fb = b.map((v) => v / sumB);
      const max = Math.max(1e-4, ...fa, ...fb);
      const geo = this.layout(bins, 10);
      const mid = Math.round(h2 / 2);
      const span = mid - 16;
      const seg = 5;
      const inkA = this.ink("--line-ink");
      const inkB = this.ink("--line-ink-2");
      const grid = this.ink("--grid");
      ctx2.fillStyle = grid;
      for (let i = 0; i < bins; i++) {
        const x = Math.round((geo.x0 + i * geo.pitch - 0.5) * this.dpr) / this.dpr;
        ctx2.fillRect(x, mid - 1, 1, 2);
      }
      for (let i = 0; i < bins; i++) {
        const x = geo.x0 + i * geo.pitch;
        if (fa[i] > 0) {
          const ratio = fa[i] / max;
          const height = Math.max(seg, Math.round(ratio * span / (seg + 1)) * (seg + 1));
          this.column(ctx2, x, mid - 3, mid - 3 - height, levelOf(ratio), inkA, geo.scale, seg, 1);
        }
        if (fb[i] > 0) {
          const ratio = fb[i] / max;
          const height = Math.max(seg, Math.round(ratio * span / (seg + 1)) * (seg + 1));
          const width = Math.max(1 / this.dpr, WEIGHTS[levelOf(ratio)] * geo.scale);
          const left = Math.round((x - width / 2) * this.dpr) / this.dpr;
          ctx2.globalAlpha = ALPHAS[levelOf(ratio)];
          ctx2.fillStyle = inkB;
          for (let y = mid + 3; y + 0.5 < mid + 3 + height; y += seg + 1) ctx2.fillRect(left, y, width, Math.min(seg, mid + 3 + height - y));
        }
      }
      if (this.hoverCol >= 0) this.bracket(ctx2, geo.x0 + this.hoverCol * geo.pitch, 6, h2 - 6, Math.max(7, geo.pitch + 3), "");
    }
    // columns: [{ level: 0–4 (0 = 空位), tall?: 0–1, ink?: '--css-var' }]
    drawStrip(ctx2) {
      const { w, h: h2 } = this;
      const columns = this.o.columns || [];
      const n = Math.max(1, this.o.slots || columns.length);
      const geo = this.layout(n, this.o.pad ?? 4);
      const defaultInk = this.o.ink || "--line-ink";
      const grid = this.ink("--grid");
      const base = h2 - 2;
      const top = 2;
      const offset = n - columns.length;
      for (let i = 0; i < n; i++) {
        const col = columns[i - offset];
        const x = geo.x0 + i * geo.pitch;
        if (!col || !col.level) {
          ctx2.globalAlpha = 1;
          ctx2.fillStyle = grid;
          ctx2.fillRect(Math.round(x - 0.5), base - Math.max(3, (base - top) * 0.22), 1, Math.max(3, (base - top) * 0.22));
          continue;
        }
        const tall = col.tall ?? 1;
        this.column(ctx2, x, base, base - Math.max(4, (base - top) * tall), col.level - 1, this.ink(col.ink || defaultInk), Math.min(1, geo.pitch / 6), this.o.seg ?? 6, 1);
      }
    }
    // points: [{ p: 0–1 | null, ink: '--css-var', level: 1–4 }]，最新的在最右。
    drawTimeline(ctx2) {
      const { w, h: h2 } = this;
      const points = this.o.points || [];
      const pad4 = 10;
      const maxCols = Math.floor((w - pad4 * 2) / 5);
      const shown = points.slice(-maxCols);
      this.shownOffset = points.length - shown.length;
      const n = Math.max(shown.length, Math.min(maxCols, 24));
      const pitch = Math.min(12, (w - pad4 * 2) / n);
      const x0 = w - pad4 - pitch / 2 - (n - 1) * pitch;
      this.geo = { n, pitch, x0, shift: n - shown.length };
      const base = h2 - 6;
      const top = 14;
      const span = base - top;
      const grid = this.ink("--grid");
      ctx2.fillStyle = grid;
      for (let i = 0; i < n; i++) ctx2.fillRect(Math.round(x0 + i * pitch - 0.5), base, 1, 2);
      const ty = Math.round(base - span * 0.75) + 0.5;
      ctx2.fillRect(0, ty, 6, 1);
      ctx2.fillRect(w - 6, ty, 6, 1);
      const scale = Math.min(1, pitch / 6);
      shown.forEach((point, index) => {
        const x = x0 + (index + n - shown.length) * pitch;
        const p = typeof point.p === "number" ? Math.max(0, Math.min(1, point.p)) : null;
        const height = p === null ? 6 : Math.max(6, Math.round(p * span / 6) * 6);
        const level = Math.min(3, Math.max(0, (point.level || 1) - 1));
        this.column(ctx2, x, base - 2, base - 2 - height, level, this.ink(point.ink || "--line-ink"), scale, 5, 1, TIMELINE_WEIGHTS, TIMELINE_ALPHAS);
      });
      if (this.hoverCol >= 0) this.bracket(ctx2, x0 + this.hoverCol * pitch, top - 6, base + 3, Math.max(7, pitch + 1), "");
    }
    // hours: 24 个 { total, bad }
    drawHours(ctx2) {
      const { h: h2 } = this;
      const hours = this.o.hours || [];
      const geo = this.layout(24, 8);
      const base = h2 - 6;
      const top = 14;
      const span = base - top;
      const max = Math.max(1, ...hours.map((x) => x?.total || 0));
      const grid = this.ink("--grid");
      const ink = this.ink("--line-ink");
      const bad = this.ink("--verdict-mismatch");
      for (let i = 0; i < 24; i++) {
        const x = geo.x0 + i * geo.pitch;
        const item = hours[i] || { total: 0, bad: 0 };
        ctx2.globalAlpha = 1;
        ctx2.fillStyle = grid;
        ctx2.fillRect(Math.round(x - 0.5), base, 1, 2);
        if (!item.total) continue;
        const share = item.bad / item.total;
        const level = share <= 0 ? 0 : share <= 0.25 ? 1 : share <= 0.5 ? 2 : 3;
        const height = Math.max(6, Math.round(item.total / max * span / 6) * 6);
        this.column(ctx2, x, base - 2, base - 2 - height, level, share > 0 ? bad : ink, Math.min(1, geo.pitch / 6), 5, 1);
      }
      if (this.hoverCol >= 0) this.bracket(ctx2, geo.x0 + this.hoverCol * geo.pitch, top - 6, base + 3, Math.max(7, geo.pitch - 2), "");
    }
    destroy() {
      fields.delete(this);
      ro?.unobserve(this.canvas);
      io?.unobserve(this.canvas);
      delete this.canvas.__lf;
    }
  };
  function lineField(options = {}, attrs = {}) {
    const canvas = document.createElement("canvas");
    for (const [key, value] of Object.entries(attrs)) canvas.setAttribute(key, value);
    const field2 = new LineField(canvas, options);
    canvas.field = field2;
    return canvas;
  }
  function ticks(probability, { count = 24, height = 12, pitch = 5 } = {}) {
    const p = typeof probability === "number" && Number.isFinite(probability) ? Math.max(0, Math.min(1, probability)) : 0;
    const filled = Math.round(p * count);
    const width = count * pitch;
    const el = svg("svg", { class: "ticks", width, height, viewBox: `0 0 ${width} ${height}`, "aria-hidden": "true" });
    for (let i = 0; i < count; i++) {
      const on2 = i < filled;
      const level = on2 ? Math.min(3, Math.floor(i / count * 4)) : 0;
      const w = WEIGHTS[level];
      const rect = svg("rect", { x: i * pitch + (pitch - w) / 2, y: on2 ? 0 : height - 4, width: w, height: on2 ? height : 4, fill: "currentColor" });
      if (!on2) rect.setAttribute("class", "off");
      else rect.setAttribute("opacity", ALPHAS[Math.max(1, level)]);
      el.append(rect);
    }
    return el;
  }

  // page/ui/actions.js
  var prefersDark = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
  async function requestPrompts(shown, index = null) {
    const count = index === null ? 3 : 1;
    const others = shown.filter((item, slot) => item && slot !== index);
    const current2 = index === null ? null : shown[index]?.lang;
    const data2 = await api.challenges(index === null ? { count } : {
      count,
      excludeCounts: others.map((item) => item.expected_count),
      ...current2 ? { excludeLangs: [current2] } : {}
    });
    if (data2?.challenges?.length !== count || !data2.challenges.every((item) => item?.prompt)) throw new Error(t("detect.challengeFailed"));
    return data2.challenges;
  }
  function resolveTheme() {
    const saved = state.settings.theme;
    if (saved === "light" || saved === "dark") return saved;
    if (prefersDark) return prefersDark.matches ? "dark" : "light";
    if (state.params.theme === "light" || state.params.theme === "dark") return state.params.theme;
    return "light";
  }
  function applyTheme() {
    const theme = resolveTheme();
    const root = document.documentElement;
    if (root.dataset.theme === theme) return theme;
    root.classList.add("theme-switching");
    root.dataset.theme = theme;
    requestAnimationFrame(() => {
      refreshLineFields();
      requestAnimationFrame(() => root.classList.remove("theme-switching"));
    });
    emit("theme", theme);
    return theme;
  }
  prefersDark?.addEventListener?.("change", () => applyTheme());
  function resolveLang() {
    const saved = state.settings.lang;
    if (saved === "zh" || saved === "en") return saved;
    if (state.params.lang === "zh" || state.params.lang === "en") return state.params.lang;
    return "zh";
  }
  function applyLang() {
    const lang2 = resolveLang();
    setLang(lang2);
    document.documentElement.lang = lang2 === "zh" ? "zh-CN" : "en";
    return lang2;
  }
  async function saveSettings(patch2) {
    Object.assign(state.settings, patch2);
    if ("theme" in patch2) {
      local.set("theme", patch2.theme);
      applyTheme();
    }
    if ("lang" in patch2) local.set("lang", patch2.lang);
    emit("settings", patch2);
    const saved = await api.patchSettings(patch2);
    const settings = saved?.settings || saved;
    if (settings && typeof settings === "object" && "theme" in settings) {
      state.settings = { ...state.settings, ...settings };
      emit("settings", patch2);
    }
    return state.settings;
  }
  function setBank(value) {
    const bank = value?.bank && typeof value.bank === "object" ? value.bank : value;
    if (value?.sdk?.current) state.sdk = { ...state.sdk || {}, current: value.sdk.current };
    if (!bank || typeof bank !== "object") return;
    state.bank = { ...state.bank || {}, ...bank };
    emit("bank", state.bank);
  }
  async function checkBank(force = true) {
    state.bankBusy = true;
    emit("bankBusy", true);
    try {
      const result = await api.updateBank(force);
      state.bankChanged = Boolean(result?.changed);
      if (result?.bank) setBank(result);
      return result || {};
    } finally {
      state.bankBusy = false;
      emit("bankBusy", false);
    }
  }
  var orderOf = (data2, fallback) => Array.isArray(data2.providerOrder) ? data2.providerOrder : data2.providerOrder === null ? null : fallback;
  function applyProviders(data2) {
    if (!data2 || typeof data2 !== "object") return false;
    if (data2.magpie) state.magpie = data2.magpie;
    if ("providerOrder" in data2) state.providerOrder = orderOf(data2, state.providerOrder);
    if (Array.isArray(data2.groups)) state.groups = data2.groups;
    if (Array.isArray(data2.hiddenProviders)) state.hiddenProviders = data2.hiddenProviders;
    return setList("providers", data2);
  }
  function setList(name, data2) {
    const list = listOf(data2, name);
    if (!list) return false;
    state[name] = list;
    emit(name);
    return true;
  }
  function applyItem(name, data2, singular) {
    if (setList(name, data2)) return;
    const item = singular && data2?.[singular] || data2;
    if (item && typeof item === "object" && item.id) {
      upsert(state[name], item);
      emit(name);
    }
  }
  function removeItem(name, id) {
    state[name] = state[name].filter((item) => item.id !== id);
    emit(name);
  }
  async function reloadBootstrap() {
    const data2 = await api.bootstrap();
    applyBootstrap(data2);
    return data2;
  }
  function applyBootstrap(data2) {
    if (!data2) return;
    state.version = data2.version || state.version;
    if (data2.settings) state.settings = { ...state.settings, ...data2.settings };
    for (const name of ["providers", "presets", "overrides", "schedules", "clients", "langs"]) {
      if (Array.isArray(data2[name])) state[name] = data2[name];
    }
    state.providerOrder = "providerOrder" in data2 ? orderOf(data2, void 0) : void 0;
    state.groups = Array.isArray(data2.groups) ? data2.groups : [];
    state.hiddenProviders = Array.isArray(data2.hiddenProviders) ? data2.hiddenProviders : [];
    if (data2.bank) state.bank = data2.bank;
    if (data2.magpie) state.magpie = data2.magpie;
    if (data2.notify) state.notify = data2.notify;
    if (data2.autoOff) state.autoOff = data2.autoOff;
    if (data2.sdk) state.sdk = data2.sdk;
    state.standalone = Boolean(data2.standalone);
    state.exportDefaultDir = typeof data2.exportDefaultDir === "string" ? data2.exportDefaultDir : "";
    state.engineError = data2.sdk && data2.sdk.current === null ? String(data2.bank?.error || "the detection engine is unavailable") : "";
    for (const run of data2.activeRuns || []) if (run?.id) state.runs.set(run.id, run);
    state.ready = true;
    for (const name of ["providers", "presets", "overrides", "schedules", "clients", "bank", "notify", "autoOff"]) emit(name);
  }

  // page/ui/bankfield.js
  var BANK_FIELD_STYLES = ["index", "moire", "fall"];
  var WIDTH = [0.75, 1.1, 1.7, 2.5];
  var ALPHA = [0.4, 0.62, 0.86, 1];
  var motionQuery = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduced2 = () => Boolean(motionQuery?.matches);
  var clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  var levelOf2 = (v, cuts) => v < cuts[0] ? 0 : v < cuts[1] ? 1 : v < cuts[2] ? 2 : 3;
  var bump = (z) => Math.abs(z) >= 1 ? 0 : Math.cos(Math.PI * z / 2) ** 2;
  var easeInOut = (k) => k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  function lattice2(seed, size = 256) {
    let state2 = seed >>> 0 || 1;
    const values = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      state2 ^= state2 << 13;
      state2 >>>= 0;
      state2 ^= state2 >>> 17;
      state2 ^= state2 << 5;
      state2 >>>= 0;
      values[i] = state2 / 4294967295;
    }
    return (x) => {
      const base = Math.floor(x), t2 = x - base, s = t2 * t2 * (3 - 2 * t2);
      const a = values[(base % size + size) % size], b = values[((base + 1) % size + size) % size];
      return a + (b - a) * s;
    };
  }
  function seedOf(bank) {
    const text = String(bank?.sha256 || bank?.builtAt || "fingerprint-lab");
    let hash2 = 2166136261;
    for (let i = 0; i < text.length; i++) hash2 = Math.imul(hash2 ^ text.charCodeAt(i), 16777619);
    return hash2 >>> 0;
  }
  function groupedModels(bank) {
    const list = Array.isArray(bank?.models) ? bank.models : [];
    const order = /* @__PURE__ */ new Map();
    for (const model of list) {
      const family = model.family_name || model.family || "";
      if (!order.has(family)) order.set(family, []);
      order.get(family).push({ name: model.display_name || model.model || "", family });
    }
    const out = [];
    for (const group of order.values()) group.forEach((item, i) => out.push({ ...item, first: i === 0 }));
    return out;
  }
  function indexField(w, h2, bank) {
    const models = groupedModels(bank);
    const empty2 = models.length === 0;
    const count = empty2 ? 28 : models.length;
    const big = w > 420;
    const padX = big ? 20 : 10;
    const families = empty2 ? 0 : models.filter((m) => m.first).length - 1;
    const gap = empty2 ? 0 : Math.min(big ? 9 : 3.2, (w - padX * 2) / (count * 2));
    const pitch = (w - padX * 2 - families * gap) / Math.max(1, count - 1);
    const sub = pitch > 7 ? Math.round(pitch / 4) : 1;
    const tx = [], owner = [];
    let x = padX;
    for (let i = 0; i < count; i++) {
      if (i && !empty2 && models[i].first) x += gap;
      tx.push(x);
      owner.push(i);
      const nextStartsFamily = i + 1 >= count || !empty2 && models[i + 1].first;
      if (!nextStartsFamily) for (let k = 1; k < sub; k++) {
        tx.push(x + k * pitch / sub);
        owner.push(-1);
      }
      x += pitch;
    }
    const ticks2 = tx.length;
    const heights = [0.22, 0.4, 0.62, 0.84];
    const subHeights = [0.12, 0.24, 0.42, 0.6];
    const reach = big ? clamp(w * 0.05, 46, 72) : 26;
    const widthScale = Math.min(1, pitch / sub * 0.6 / (WIDTH[3] * (big ? 1.3 : 1)));
    const trail = new Float32Array(ticks2);
    const windows = big ? [
      { speed: 0.2, phase: 0.4, gain: 0.58, span: 1 },
      { speed: 0.131, phase: 2.6, gain: 0.46, span: 0.8 },
      { speed: 0.273, phase: 4.5, gain: 0.5, span: 0.9 },
      { speed: 0.167, phase: 5.6, gain: 0.54, span: 0.72 },
      { speed: 0.229, phase: 1.5, gain: 0.44, span: 0.84 }
    ] : [{ speed: 0.2, phase: 0, gain: 0.55, span: 1 }];
    const at = new Float32Array(windows.length);
    let focus = w / 2, focusV = 0, strength = 0, sweep = -reach, picked = -1, ring = -1, ringAccent = false;
    return {
      widthScale,
      settle(changed) {
        ring = 0;
        ringAccent = Boolean(changed);
      },
      draw(env) {
        const { t: t2, dt, pointer, busyK, still } = env;
        for (let k = 0; k < windows.length; k++) at[k] = w / 2 + Math.sin(t2 * windows[k].speed + windows[k].phase) * (w / 2 - reach * 0.85);
        if (pointer.inside) {
          if (strength < 0.05 || still) {
            focus = pointer.x;
            focusV = 0;
          } else {
            focusV += (120 * (pointer.x - focus) - 20 * focusV) * dt;
            focus += focusV * dt;
          }
        }
        strength = still ? pointer.inside ? 1 : 0 : strength + ((pointer.inside ? 1 : 0) - strength) * Math.min(1, dt * 6);
        const quiet = 1 - strength * 0.4;
        if (busyK > 0.01 && !still) {
          sweep += dt * (w + reach * 2) / 1.7;
          if (sweep > w + reach) sweep = -reach;
        } else sweep = -reach;
        if (ring >= 0) {
          ring += dt / 0.95;
          if (ring >= 1) ring = -1;
        }
        const ringR = ring >= 0 ? easeInOut(ring) * (w / 2 + reach) : 0;
        const ringGain = ring >= 0 ? Math.sqrt(1 - ring) : 0;
        const lines = [];
        for (let i = 0; i < ticks2; i++) {
          const px = tx[i], model = owner[i];
          let idle = bump((px - focus) / reach) * strength;
          for (let k = 0; k < windows.length; k++) idle = Math.max(idle, bump((px - at[k]) / (reach * windows[k].span)) * windows[k].gain * quiet);
          idle *= 1 - busyK;
          const read = busyK > 0.01 ? bump((px - sweep) / reach) * busyK : 0;
          trail[i] = Math.max(trail[i] * Math.exp(-dt * 1.7), read);
          const wave = ringGain ? bump((Math.abs(px - w / 2) - ringR) / (reach * 0.9)) * ringGain : 0;
          const lift = Math.max(idle, read, trail[i] * 0.42, wave * 0.9);
          const base = model < 0 ? 0 : empty2 ? 0.1 : models[model].first ? 0.34 : 0.12;
          const level = levelOf2(base + lift * (model < 0 ? 0.8 : 1), [0.3, 0.58, 0.9]);
          const half = h2 * (model < 0 ? subHeights : heights)[level] / 2;
          const accent = read > 0.3 && busyK > 0.5 || still && busyK > 0.5 && level > 0 || ringAccent && wave > 0.3;
          lines.push([level, px, h2 / 2 - half, px, h2 / 2 + half, accent]);
        }
        picked = -1;
        if (pointer.inside && !empty2 && busyK < 0.5) {
          let best = 1e9;
          for (let i = 0; i < ticks2; i++) {
            if (owner[i] < 0) continue;
            const d = Math.abs(tx[i] - pointer.x);
            if (d < best) {
              best = d;
              picked = owner[i];
            }
          }
        }
        return lines;
      },
      label() {
        return picked < 0 ? null : models[picked].name;
      },
      lively() {
        return ring >= 0 || Math.abs(focusV) > 0.5 || strength > 0.01 && strength < 0.99;
      }
    };
  }
  function moireField(w, h2) {
    const big = w > 420;
    const pitch = big ? 6 : 5, rows = big ? 7 : 5, padX = big ? 20 : 12, padY = big ? 14 : 7;
    const cols = Math.floor((w - padX * 2) / pitch) + 1;
    const x0 = (w - (cols - 1) * pitch) / 2;
    const cell = (h2 - padY * 2) / rows;
    const p2 = pitch * 1.085, slope = pitch * 0.124, reach = big ? 84 : 52;
    const IDLE = 0.42;
    let lens = 0, drift = 0, speed = IDLE;
    return {
      widthScale: big ? 1 : 1.4,
      settle() {
      },
      draw(env) {
        const { dt, pointer, busyK, still } = env;
        const wantLens = pointer.inside && busyK < 0.5 ? 1 : 0;
        lens = still ? wantLens : lens + (wantLens - lens) * Math.min(1, dt * 7);
        speed += ((busyK > 0.5 ? 3.4 : IDLE) - speed) * Math.min(1, dt * 2.5);
        if (!still) drift += speed * dt;
        const lines = [];
        for (let r = 0; r < rows; r++) {
          const y = padY + r * cell;
          for (let c = 0; c < cols; c++) {
            const px = x0 + c * pitch;
            const infl = lens > 0.01 ? Math.max(0, 1 - Math.hypot(px - pointer.x, (y + cell / 2 - pointer.y) * 1.6) / reach) : 0;
            const phase = (c * pitch + r * slope + drift + lens * infl * infl * p2 * 0.5) / p2;
            const near = 1 - Math.abs(phase - Math.floor(phase) - 0.5) * 2;
            if (near < 0.5) continue;
            const level = levelOf2(near, [0.62, 0.78, 0.92]);
            lines.push([level, px, y + 0.8, px, y + cell - 0.8, busyK > 0.5 && level >= 2]);
          }
        }
        return lines;
      },
      lively() {
        return Math.abs(speed - IDLE) > 0.02 || lens > 0.01 && lens < 0.99;
      }
    };
  }
  function fallField(w, h2, bank) {
    const big = w > 420;
    const pitch = big ? 8 : 6, pad4 = big ? 20 : 12, edge = big ? 8 : 4;
    const cols = Math.floor((w - pad4 * 2) / pitch) + 1;
    const x0 = (w - (cols - 1) * pitch) / 2;
    const noise2 = lattice2(seedOf(bank));
    const scale = h2 / 56;
    const col = [];
    for (let c = 0; c < cols; c++) {
      if (noise2(c * 2.7 + 90) < 0.24) {
        col.push(null);
        continue;
      }
      const level = levelOf2(noise2(c * 0.33 + 5) * 0.7 + noise2(c * 1.9 + 40) * 0.3, [0.5, 0.66, 0.8]);
      col.push({
        level,
        speed: (2.4 + 4.2 * noise2(c * 3.3 + 11)) * (1 - level * 0.16) * scale,
        phase: noise2(c * 5.1 + 70) * 80 * scale,
        dash: (14 + level * 3 + noise2(c * 4.3) * 10) * scale,
        period: (58 + noise2(c * 1.3 + 8) * 34) * scale
      });
    }
    const dx = new Float32Array(cols), dv = new Float32Array(cols);
    let fallen = 0, rate = 1, moving = false;
    return {
      settle() {
      },
      draw(env) {
        const { dt, pointer, busyK, still } = env;
        rate += ((busyK > 0.5 ? 7 : 1) - rate) * Math.min(1, dt * 2.4);
        if (!still) fallen += dt * rate;
        const stretch = 1 + (rate - 1) * 0.14;
        const lines = [];
        moving = false;
        for (let c = 0; c < cols; c++) {
          const px = x0 + c * pitch;
          const d = px - pointer.x;
          const infl = pointer.inside ? Math.max(0, 1 - Math.abs(d) / (big ? 70 : 44)) : 0;
          const target = Math.sign(d) * infl * infl * pointer.pulse * (big ? 12 : 8);
          if (still) dx[c] = 0;
          else {
            dv[c] += (145 * (target - dx[c]) - 19 * dv[c]) * dt;
            dx[c] += dv[c] * dt;
            if (Math.abs(dv[c]) > 0.5 || Math.abs(dx[c]) > 0.05) moving = true;
          }
          const item = col[c];
          if (!item) continue;
          const dash = item.dash * stretch;
          const offset = (item.phase + fallen * item.speed) % item.period;
          for (let y = offset - item.period; y < h2; y += item.period) {
            const from = Math.max(edge, y), to = Math.min(h2 - edge, y + dash);
            if (to - from < 2) continue;
            lines.push([item.level, px + dx[c], from, px + dx[c], to, busyK > 0.5 && item.level >= 2]);
          }
        }
        return lines;
      },
      lively() {
        return moving || Math.abs(rate - 1) > 0.05;
      }
    };
  }
  var MAKERS = { index: indexField, moire: moireField, fall: fallField };
  function mountBankField(canvas, { getBank = () => null, getTheme = () => "", getStyle = () => "index", onHover = null } = {}) {
    canvas.setAttribute("aria-hidden", "true");
    const ctx2 = canvas.getContext("2d");
    let w = 0, h2 = 0, dpr = 0;
    let field2 = null, fieldKey = "";
    let inks = null, theme = getTheme();
    let busy = false, busyK = 0;
    let visible = true, raf2 = 0, prevTs = 0, lastDraw = 0, time = 3, dead = false, hover = null;
    const pointer = { x: -999, y: -999, cx: 0, cy: 0, inside: false, pending: false, pulse: 0, lastX: -999 };
    const ink = (name) => {
      if (!inks) inks = /* @__PURE__ */ new Map();
      let value = inks.get(name);
      if (!value) {
        value = getComputedStyle(canvas).getPropertyValue(name).trim() || "#888";
        inks.set(name, value);
      }
      return value;
    };
    function measure() {
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      if (!cw || !ch) return false;
      if (cw !== w || ch !== h2 || ratio !== dpr) {
        w = cw;
        h2 = ch;
        dpr = ratio;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h2 * dpr);
      }
      return true;
    }
    function ensureField() {
      const style = BANK_FIELD_STYLES.includes(getStyle()) ? getStyle() : "index";
      const bank = getBank();
      const key = `${style}:${w}x${h2}:${seedOf(bank)}:${bank?.models?.length ?? 0}`;
      if (key !== fieldKey) {
        fieldKey = key;
        field2 = MAKERS[style](w, h2, bank);
      }
    }
    function say(text) {
      if (text === hover) return;
      hover = text;
      try {
        onHover?.(text);
      } catch {
      }
    }
    function draw(ts) {
      if (dead || !measure()) return;
      const now = getTheme();
      if (now !== theme) {
        theme = now;
        inks = null;
      }
      ensureField();
      const still = reduced2();
      const dt = ts && prevTs ? Math.min((ts - prevTs) / 1e3, 1 / 30) : 0;
      prevTs = ts || 0;
      if (!still) time += dt;
      if (pointer.pending) {
        const box = canvas.getBoundingClientRect();
        pointer.x = pointer.cx - box.left;
        pointer.y = pointer.cy - box.top;
        pointer.pending = false;
        if (Math.abs(pointer.x - pointer.lastX) > 1.5) {
          pointer.pulse = 1;
          pointer.lastX = pointer.x;
        }
      }
      pointer.pulse *= Math.exp(-dt * 5.5);
      busyK = still ? busy ? 1 : 0 : busyK + ((busy ? 1 : 0) - busyK) * Math.min(1, dt * 5);
      if (busyK < 2e-3) busyK = 0;
      const lines = field2.draw({ w, h: h2, t: time, dt, pointer, busyK, still });
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2.clearRect(0, 0, w, h2);
      ctx2.lineCap = "butt";
      const scale = (w > 420 ? 1.3 : 1) * (field2.widthScale ?? 1);
      for (const accent of [false, true]) {
        ctx2.strokeStyle = ink(accent ? "--line-ink-2" : "--line-ink");
        for (let level = 0; level < 4; level++) {
          let any = false;
          ctx2.beginPath();
          for (const line of lines) {
            if (line[0] !== level || Boolean(line[5]) !== accent) continue;
            ctx2.moveTo(line[1], line[2]);
            ctx2.lineTo(line[3], line[4]);
            any = true;
          }
          if (!any) continue;
          ctx2.lineWidth = Math.max(0.6, WIDTH[level] * scale);
          ctx2.globalAlpha = accent ? Math.max(ALPHA[level], 0.8) : ALPHA[level];
          ctx2.stroke();
        }
      }
      ctx2.globalAlpha = 1;
      say(field2.label ? field2.label() : null);
    }
    function frame3(ts) {
      raf2 = 0;
      if (dead || document.hidden || !visible || reduced2() || !canvas.isConnected) {
        prevTs = 0;
        return;
      }
      const lively = pointer.inside || pointer.pulse > 0.01 || busy || busyK > 0 || field2?.lively?.();
      if (lively || ts - lastDraw >= 33) {
        lastDraw = ts;
        draw(ts);
      }
      raf2 = requestAnimationFrame(frame3);
    }
    function kick2() {
      if (!raf2 && !dead && !document.hidden && visible && !reduced2()) raf2 = requestAnimationFrame(frame3);
    }
    const note = (event) => {
      pointer.cx = event.clientX;
      pointer.cy = event.clientY;
      pointer.inside = true;
      pointer.pending = true;
      if (reduced2()) draw();
      else kick2();
    };
    const onLeave = () => {
      pointer.inside = false;
      pointer.pending = false;
      if (reduced2()) draw();
    };
    canvas.addEventListener("pointerenter", note);
    canvas.addEventListener("pointerdown", note);
    canvas.addEventListener("pointermove", note);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    const ro2 = typeof ResizeObserver === "function" ? new ResizeObserver(() => draw()) : null;
    ro2?.observe(canvas);
    const io2 = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        draw();
        kick2();
      }
    }) : null;
    io2?.observe(canvas);
    const onVisibility = () => {
      prevTs = 0;
      kick2();
    };
    document.addEventListener("visibilitychange", onVisibility);
    const onMotion = () => {
      draw();
      kick2();
    };
    motionQuery?.addEventListener?.("change", onMotion);
    const themeWatch = typeof MutationObserver === "function" ? new MutationObserver(() => requestAnimationFrame(() => draw())) : null;
    themeWatch?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    draw();
    kick2();
    return {
      setBusy(value, { changed = false } = {}) {
        const next = Boolean(value);
        if (busy && !next) field2?.settle?.(changed);
        busy = next;
        if (reduced2()) draw();
        else kick2();
      },
      // 参考库或样式变了：下一帧按新的重建（ensureField 自己比对）。
      setBank() {
        if (reduced2()) draw();
        else kick2();
      },
      refresh() {
        draw();
        kick2();
      },
      destroy() {
        dead = true;
        if (raf2) cancelAnimationFrame(raf2);
        raf2 = 0;
        ro2?.disconnect();
        io2?.disconnect();
        themeWatch?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery?.removeEventListener?.("change", onMotion);
        canvas.removeEventListener("pointerenter", note);
        canvas.removeEventListener("pointerdown", note);
        canvas.removeEventListener("pointermove", note);
        canvas.removeEventListener("pointerleave", onLeave);
        canvas.removeEventListener("pointercancel", onLeave);
      }
    };
  }

  // page/ui/format.js
  var VERDICTS = ["match", "weak", "family", "mismatch", "unlisted", "failed"];
  var SEVERITY = { match: 1, weak: 2, family: 3, mismatch: 4, unlisted: 1, failed: 2 };
  var ABNORMAL = /* @__PURE__ */ new Set(["weak", "family", "mismatch", "failed"]);
  var isAbnormal = (item) => Boolean(item?.last) && ABNORMAL.has(item.last.verdict) && !item.delisted && item.known !== false && item.last.cause !== "model-gone";
  var toMs = (value) => {
    if (typeof value === "number") return value;
    if (typeof value === "string" && value) {
      const parsed = /^\d+$/.test(value) ? Number(value) : Date.parse(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  };
  var pad = (n) => String(n).padStart(2, "0");
  function fmtDate(value) {
    const ms2 = toMs(value);
    if (ms2 === null) return "—";
    const d = new Date(ms2);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  function fmtTime(value, { seconds = false } = {}) {
    const ms2 = toMs(value);
    if (ms2 === null) return "—";
    const d = new Date(ms2);
    const clock = `${pad(d.getHours())}:${pad(d.getMinutes())}${seconds ? `:${pad(d.getSeconds())}` : ""}`;
    const sameYear = d.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear();
    return `${sameYear ? "" : `${d.getFullYear()}-`}${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${clock}`;
  }
  function fmtFull(value) {
    const ms2 = toMs(value);
    if (ms2 === null) return "—";
    const d = new Date(ms2);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function channelName(channel) {
    if (!channel) return "";
    const item = typeof channel === "string" ? { id: channel } : channel;
    const name = item.name && typeof item.name === "object" ? item.name[getLang()] || item.name.zh || item.name.en : "";
    if (name) return name;
    return hasKey(`bank.channel.${item.id}`) ? t(`bank.channel.${item.id}`) : String(item.id || "");
  }
  function relTime(value, now = Date.now()) {
    const ms2 = toMs(value);
    if (ms2 === null) return "—";
    const diff3 = now - ms2;
    const abs = Math.abs(diff3);
    const key = diff3 >= 0 ? "ago" : "in";
    if (abs < 45e3) return t(diff3 >= 0 ? "time.justNow" : "time.soon");
    if (abs < 36e5) return t(`time.${key}.min`, { n: Math.max(1, Math.round(abs / 6e4)) });
    if (abs < 864e5) return t(`time.${key}.hour`, { n: Math.round(abs / 36e5) });
    if (abs < 864e5 * 30) return t(`time.${key}.day`, { n: Math.round(abs / 864e5) });
    return fmtDate(ms2);
  }
  function fmtDuration(ms2) {
    if (ms2 === null || ms2 === void 0 || !Number.isFinite(ms2)) return "—";
    if (ms2 < 6e4) return `${(ms2 / 1e3).toFixed(1)}s`;
    const total = Math.round(ms2 / 1e3);
    return `${Math.floor(total / 60)}m ${pad(total % 60)}s`;
  }
  var fmtPct = (p, digits = 1) => p === null || p === void 0 || !Number.isFinite(p) ? "—" : `${(p * 100).toFixed(digits)}%`;
  function fmtInterval(minutes) {
    const n = Number(minutes) || 0;
    if (n >= 60 && n % 60 === 0) return t("unit.hours", { n: n / 60 });
    return t("unit.minutes", { n });
  }
  function verdictReason(verdict) {
    if (!verdict) return "";
    const i18n = verdict.reasonI18n;
    if (i18n && typeof i18n === "object") return i18n[getLang()] || i18n.zh || i18n.en || "";
    return typeof verdict.reason === "string" ? verdict.reason : "";
  }
  var minValid = (expected) => Math.max(80, Math.ceil((Number(expected) || 0) * 0.55));
  var STATE_ALIASES = {
    queued: "idle",
    pending: "idle",
    idle: "idle",
    requesting: "requesting",
    waiting: "requesting",
    sending: "requesting",
    connecting: "requesting",
    streaming: "streaming",
    sampling: "streaming",
    running: "streaming",
    done: "done",
    complete: "done",
    completed: "done",
    capped: "capped",
    truncated: "capped",
    stopped: "stopped",
    cancelled: "stopped",
    canceled: "stopped",
    aborted: "stopped"
  };
  function sampleStatus(sample) {
    if (!sample) return "idle";
    const alias = STATE_ALIASES[sample.state];
    if (alias) return alias;
    const expected = sample.expectedCount ?? sample.expected_count;
    const count = sample.count ?? 0;
    const floor = typeof sample.minimumCount === "number" ? sample.minimumCount : minValid(expected);
    const httpBad = typeof sample.httpStatus === "number" && sample.httpStatus >= 400;
    const text = String(sample.error || "");
    if (!httpBad && (/insufficient|数字不足|too few/i.test(text) || count > 0 && expected && count < floor && !text)) return "short";
    if (!httpBad && count > 0 && expected && count < floor && /number|数字|count/i.test(text)) return "short";
    return "error";
  }
  var isLiveStatus = (status) => status === "requesting" || status === "streaming";
  var isFailedSample = (sample) => ["error", "short"].includes(sampleStatus(sample));
  var isAccepted = (sample) => Boolean(sample && (sample.state === "done" || sample.state === "capped"));
  function parseNumbers(text, live = false) {
    const source = String(text || "");
    const out = [];
    const pattern = /\d+/g;
    let match;
    while (match = pattern.exec(source)) {
      if (live && match.index + match[0].length === source.length) break;
      const value = Number(match[0]);
      if (value >= 1 && value <= 355) out.push(value);
    }
    return out;
  }
  function numbersOf(sample) {
    if (!sample) return [];
    if (Array.isArray(sample.numbers) && sample.numbers.length) return sample.numbers;
    return parseNumbers(sample.text ?? sample.rawText ?? "", isLiveStatus(sampleStatus(sample)));
  }
  function poolNumbers(run) {
    const out = [];
    for (const round of run?.rounds || []) {
      for (const sample of round.samples || []) {
        if (!sample) continue;
        for (const n of numbersOf(sample)) out.push(n);
      }
    }
    return out;
  }
  function validSamples(run) {
    let valid = 0;
    let total = 0;
    for (const round of run?.rounds || []) {
      for (const sample of round.samples || []) {
        total += 1;
        if (isAccepted(sample)) valid += 1;
      }
    }
    return { valid, total: total || (run?.config?.rounds || 1) * 3 };
  }
  function statsLine(sample, { now = Date.now() } = {}) {
    if (!sample) return "";
    const zh = getLang() === "zh";
    const status = sampleStatus(sample);
    const live = isLiveStatus(status);
    const parts = [];
    const count = typeof sample.count === "number" ? sample.count : numbersOf(sample).length;
    if (Number.isFinite(count) && (count > 0 || !live)) parts.push(zh ? `${count} 个数字` : `${count} numbers`);
    let elapsed = typeof sample.elapsedMs === "number" ? sample.elapsedMs : null;
    if (live) {
      const started = toMs(sample.startedAt);
      if (started !== null) elapsed = Math.max(0, now - started);
    }
    if (elapsed !== null) parts.push(zh ? `耗时 ${(elapsed / 1e3).toFixed(2)}s` : `${(elapsed / 1e3).toFixed(2)}s`);
    if (typeof sample.ttftMs === "number") parts.push(zh ? `首字 ${(sample.ttftMs / 1e3).toFixed(2)}s` : `first token ${(sample.ttftMs / 1e3).toFixed(2)}s`);
    if (typeof sample.tps === "number" && Number.isFinite(sample.tps)) parts.push(`${sample.tpsEstimated ? "≈" : ""}${sample.tps.toFixed(1)} tok/s`);
    return parts.join(" · ");
  }
  var apiLabel = (api2) => ({ auto: t("api.auto"), chat_completions: "Chat Completions", responses: "Responses", messages: "Messages", gemini: "Gemini" })[api2] || api2 || "—";
  var apiShort = (api2) => ({ auto: t("api.auto"), chat_completions: "Chat", responses: "Responses", messages: "Messages", gemini: "Gemini" })[api2] || api2 || "—";
  function protocolIssueOf(item) {
    if (item?.protocolIssue) return item.protocolIssue;
    const legacy = /^provider .+ has no (messages|responses|chat_completions|gemini) endpoint$/i.exec(item?.error || "");
    return legacy ? { stage: "configuration", api: legacy[1].toLowerCase() } : null;
  }
  var clientLabel = (client) => ({ standard: t("client.standard"), "claude-code": "Claude Code", codex: "Codex", antigravity: "Antigravity", match: t("client.match") })[client] || client || "—";
  function langName(code) {
    if (code === "random") return t("lang.random");
    const found = (state.langs || []).find((item) => item && item.code === code);
    const name = found?.name?.[getLang()];
    if (typeof name === "string" && name && name !== code) return name;
    return hasKey(`lang.${code}`) ? t(`lang.${code}`) : t("lang.other");
  }
  function globMatch(pattern, value) {
    const text = String(pattern ?? "");
    if (!text.includes("*")) return text === String(value ?? "");
    const source = text.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*");
    return new RegExp(`^${source}$`).test(String(value ?? ""));
  }
  function overridesFor(overrides, providerId, model) {
    return (overrides || []).filter((rule) => rule && rule.providerId === providerId && (!rule.model || globMatch(rule.model, model)));
  }
  function runKeyLabel(run) {
    const hint = run?.target?.keyHint;
    if (!hint) return "";
    const provider = state.providers.find((item) => item.id === run.target.providerId);
    const key = (provider?.keys || []).find((item) => item.id === run.target.keyId);
    if (String(run.target.keyId || "").startsWith("acct:")) return String(hint);
    return key?.name ? `${key.name} · ${hint}` : String(hint);
  }
  var groupById = (id) => (state.groups || []).find((group) => group.id === id) || null;
  var routingLabel = (routing) => !routing ? "" : hasKey(`routing.${routing}`) ? t(`routing.${routing}`) : String(routing);
  var memberUsable = (member) => Boolean(member) && member.known !== false && !member.providerOff;
  var memberWhyNot = (member) => t(member?.providerOff ? "group.skip.provider-off" : member?.providerName ? "group.skip.no-model" : "group.skip.provider-unknown");
  var hiddenProvider = (id) => (state.hiddenProviders || []).find((item) => item.id === id) || null;
  var grayOffProviders = () => state.settings?.offProviders === "gray" ? state.hiddenProviders || [] : [];
  function providerRef(id) {
    const provider = state.providers.find((item) => item.id === id);
    if (provider) return { status: "ok", name: provider.name || id };
    const hidden = hiddenProvider(id);
    if (hidden) return { status: "hidden", name: hidden.name || id };
    return { status: "gone", name: String(id || "") };
  }
  function providerRefText(id) {
    const ref = providerRef(id);
    return ref.status === "ok" ? ref.name : `${ref.name}（${t(ref.status === "hidden" ? "provider.hidden" : "provider.gone")}）`;
  }
  var skipReason = (reason) => hasKey(`group.skip.${reason}`) ? t(`group.skip.${reason}`) : String(reason || "");
  function memberLabel(member, { model = true } = {}) {
    if (!member) return "";
    const parts = [member.providerName || member.providerId || "?"];
    if (model) parts.push(member.model);
    parts.push(member.keyHint || t("group.keyAuto"));
    return parts.join(" · ");
  }
  var groupLabel = (group) => [group.name || group.id, routingLabel(group.routing), t("group.membersN", { n: (group.members || []).length })].filter(Boolean).join(" · ");
  var enabledMembers = (group) => (group?.members || []).filter((member) => memberUsable(member) && !member.off);
  var clone = (value) => value === void 0 ? void 0 : JSON.parse(JSON.stringify(value));
  var EFFORTS = ["low", "medium", "high", "xhigh", "max"];
  var BUILTIN_EFFORTS = {
    standard: [["low", "Low"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Xhigh"], ["max", "Max"]],
    "claude-code": [["low", "Low"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Extra"], ["max", "Max"]],
    codex: [["low", "Light"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Extra High"], ["max", "Max"]],
    antigravity: [["low", "Low"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Extra High"]]
  };
  var capital = (value) => value.charAt(0).toUpperCase() + value.slice(1);
  var MATCH_BY_API = { messages: "claude-code", responses: "codex", chat_completions: "standard", gemini: "antigravity" };
  var CARBON = /gemini[-_ ]?4(?:\.\d+)?[-_ ]carbon/i;
  var allCarbon = (models) => Array.isArray(models) && models.length > 0 && models.every((model) => CARBON.test(String(model || "")));
  function effortOptions(client, api2, models) {
    const id = client === "match" ? MATCH_BY_API[api2] || "standard" : client || "standard";
    const profile = (state.clients || []).find((item) => item?.id === id);
    let list = Array.isArray(profile?.efforts) && profile.efforts.length ? profile.efforts.filter((item) => EFFORTS.includes(item?.value)).map((item) => ({ value: item.value, label: String(item.label || capital(item.value)) })) : (BUILTIN_EFFORTS[id] || BUILTIN_EFFORTS.standard).map(([value, label]) => ({ value, label }));
    if (api2 === "gemini") list = list.filter((item) => item.value !== "max");
    if (allCarbon(models)) list = list.filter((item) => ["low", "medium", "high"].includes(item.value));
    return list.length ? list : BUILTIN_EFFORTS.standard.map(([value, label]) => ({ value, label }));
  }
  var effortLabel = (config) => effortOptions(config.client, config.api).find((item) => item.value === config.effort)?.label || config.effort;
  var DEFAULT_CONFIG = {
    api: "auto",
    client: "standard",
    clientMode: "lite",
    effort: "medium",
    serviceTier: "default",
    stream: true,
    parallel: true,
    lenient: true,
    autoVerify: true,
    rounds: 1,
    timeoutSec: 120
  };
  function normalizeConfig(config) {
    const out = { ...DEFAULT_CONFIG, ...clone(config || {}) };
    delete out.lang;
    if (!EFFORTS.includes(out.effort)) out.effort = "medium";
    return out;
  }
  function configSummary(config, { caps = false } = {}) {
    const c = normalizeConfig(config);
    const parts = [apiShort(c.api), clientLabel(c.client) + (c.client === "standard" ? "" : ` ${c.clientMode}`)];
    if (!caps) {
      parts.push(c.stream ? t("cfg.sum.stream") : t("cfg.sum.nostream"));
      parts.push(c.parallel ? t("cfg.sum.parallel") : t("cfg.sum.serial"));
      parts.push(c.lenient ? t("cfg.sum.lenient") : t("cfg.sum.strict"));
      parts.push(t("cfg.sum.rounds", { n: c.rounds }));
    }
    parts.push(`effort ${effortLabel(c)}`);
    if (c.serviceTier && c.serviceTier !== "default") parts.push(c.serviceTier);
    return parts.join(" · ");
  }

  // page/ui/emptyart.js
  var SEEDS = { overrides: 37, board: 51, generic: 5 };
  var WIDTH2 = [0.75, 1.1, 1.7, 2.5];
  var ALPHA2 = [0.4, 0.62, 0.86, 1];
  var motionQuery2 = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduced3 = () => Boolean(motionQuery2?.matches);
  var clamp2 = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  var easeOut = (k) => 1 - (1 - clamp2(k, 0, 1)) ** 3;
  var bump2 = (z) => Math.abs(z) >= 1 ? 0 : Math.cos(Math.PI * z / 2) ** 2;
  var hash = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  var centred = (h2, share) => [h2 / 2 - h2 * share / 2, h2 / 2 + h2 * share / 2];
  var V = (level, x, y0, y1, accent = false, alpha = 1) => [level, x, y0, y1, accent, alpha];
  function tape(w, h2) {
    const pitch = 6, pen = Math.min(w - 16, w * 0.78), speed = 9;
    return (t2) => {
      const lines = [];
      const scroll = t2 * speed;
      for (let k = Math.floor(scroll / pitch); k >= 0; k--) {
        const x = pen - (scroll - k * pitch);
        if (x < 8) break;
        const born = clamp2((scroll - k * pitch) / pitch, 0, 1);
        const mark = k % 11 === 0;
        const [y0, y1] = centred(h2, (mark ? 0.5 : 0.28) * easeOut(born));
        lines.push(V(mark ? 1 : 0, x, y0, y1, false, clamp2((x - 8) / 54, 0, 1)));
      }
      const [p0, p1] = centred(h2, 0.74);
      lines.push(V(2, pen + 0.5, p0, p1, true));
      return lines;
    };
  }
  function interval(w, h2) {
    const gap = 46, speed = 15, now = w * 0.68, jitter = 10;
    return (t2) => {
      const scroll = t2 * speed;
      const lines = [];
      const first = Math.floor((scroll - now) / gap) - 1;
      for (let k = first; k < first + Math.ceil(w / gap) + 3; k++) {
        const ideal = k * gap - scroll + now;
        if (ideal > 6 && ideal < w - 6) {
          const [a, b] = centred(h2, 0.26);
          lines.push(V(0, ideal, a, b));
        }
        const x = ideal + (hash(k + 40) - 0.5) * 2 * jitter;
        if (x < 6 || x > w - 6) continue;
        const flash = bump2((x - now) / 9);
        const future = x > now;
        const [y0, y1] = centred(h2, future ? 0.5 : 0.7 + flash * 0.14);
        lines.push(V(future ? 1 : flash > 0.2 ? 3 : 2, x, y0, y1, flash > 0.2, future ? 0.7 : clamp2((x - 6) / 40, 0, 1)));
      }
      lines.push(V(0, now, 5, h2 - 5, true, 0.75));
      return lines;
    };
  }
  function notifyPulse(w, h2) {
    const cx = w / 2, period = 2.6, speed = 46, reach = w / 2 - 10;
    return (t2) => {
      const lines = [];
      for (let x = 10; x < w - 8; x += 11) {
        if (Math.abs(x - cx) < 12) continue;
        const [a, b] = centred(h2, 0.16);
        lines.push(V(0, x, a, b, false, 0.55));
      }
      for (let k = 0; k < 3; k++) {
        const age = (t2 + k * period / 3) % period * speed;
        if (age > reach) continue;
        const fade = 1 - age / reach;
        const [y0, y1] = centred(h2, 0.66 * (0.55 + 0.45 * fade));
        for (const dir of [-1, 1]) lines.push(V(age < 30 ? 2 : 1, cx + dir * (8 + age), y0, y1, age < 24, fade));
      }
      const beat = bump2((t2 % period + period) % period / 0.35);
      const [c0, c1] = centred(h2, 0.7 + beat * 0.12);
      lines.push(V(3, cx, c0, c1, true));
      return lines;
    };
  }
  var SCENES = { history: tape, schedules: interval, notify: notifyPulse };
  function play(canvas, make, getTheme) {
    canvas.setAttribute("aria-hidden", "true");
    const ctx2 = canvas.getContext("2d");
    let w = 0, h2 = 0, dpr = 0, scene = null, inks = null, theme = getTheme();
    let raf2 = 0, last = 0, clock = 40, visible = true, dead = false;
    const ink = (name) => {
      if (!inks) inks = {};
      if (!inks[name]) inks[name] = getComputedStyle(canvas).getPropertyValue(name).trim() || "#888";
      return inks[name];
    };
    function draw() {
      if (dead) return;
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (!cw || !ch) return;
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      if (cw !== w || ch !== h2 || ratio !== dpr) {
        w = cw;
        h2 = ch;
        dpr = ratio;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h2 * dpr);
        scene = make(w, h2);
      }
      const now = getTheme();
      if (now !== theme) {
        theme = now;
        inks = null;
      }
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2.clearRect(0, 0, w, h2);
      ctx2.lineCap = "butt";
      for (const line of scene(clock)) {
        ctx2.strokeStyle = ink(line[4] ? "--line-ink-2" : "--line-ink");
        ctx2.lineWidth = WIDTH2[line[0]];
        ctx2.globalAlpha = (line[4] ? Math.max(ALPHA2[line[0]], 0.82) : ALPHA2[line[0]]) * line[5];
        ctx2.beginPath();
        ctx2.moveTo(line[1], line[2]);
        ctx2.lineTo(line[1], line[3]);
        ctx2.stroke();
      }
      ctx2.globalAlpha = 1;
    }
    function frame3(ts) {
      raf2 = 0;
      if (dead || document.hidden || !visible || reduced3() || !canvas.isConnected) {
        last = 0;
        return;
      }
      clock += last ? Math.min((ts - last) / 1e3, 1 / 30) : 0;
      last = ts;
      draw();
      raf2 = requestAnimationFrame(frame3);
    }
    const kick2 = () => {
      if (!raf2 && !dead && !document.hidden && visible && !reduced3()) raf2 = requestAnimationFrame(frame3);
    };
    const ro2 = typeof ResizeObserver === "function" ? new ResizeObserver(() => draw()) : null;
    ro2?.observe(canvas);
    const io2 = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        draw();
        kick2();
      }
    }) : null;
    io2?.observe(canvas);
    const onVisibility = () => {
      last = 0;
      kick2();
    };
    document.addEventListener("visibilitychange", onVisibility);
    const onMotion = () => {
      draw();
      kick2();
    };
    motionQuery2?.addEventListener?.("change", onMotion);
    const themeWatch = typeof MutationObserver === "function" ? new MutationObserver(() => requestAnimationFrame(draw)) : null;
    themeWatch?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    draw();
    kick2();
    return {
      destroy() {
        dead = true;
        if (raf2) cancelAnimationFrame(raf2);
        raf2 = 0;
        ro2?.disconnect();
        io2?.disconnect();
        themeWatch?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery2?.removeEventListener?.("change", onMotion);
      }
    };
  }
  function mountEmptyArt(canvas, kind = "generic", { getTheme = () => document.documentElement.dataset.theme } = {}) {
    if (SCENES[kind]) {
      canvas.style.width = "220px";
      canvas.style.maxWidth = "100%";
      canvas.style.height = "56px";
      return play(canvas, SCENES[kind], getTheme);
    }
    const field2 = new LineField(canvas, { mode: "idle", seed: SEEDS[kind] ?? SEEDS.generic, dim: 0.55 });
    return {
      destroy() {
        field2.destroy();
      }
    };
  }

  // page/ui/components/ui.js
  var seq = 0;
  var uid = (prefix = "u") => `${prefix}${++seq}`;
  var toastHost = null;
  function toast(message, kind = "info", { timeout } = {}) {
    if (!toastHost || !toastHost.isConnected) {
      toastHost = h("div", { class: "toasts", role: "status", "aria-live": "polite", "aria-atomic": "false" });
      add(document.body, toastHost);
    }
    const top = [...document.querySelectorAll("dialog[open]")].pop();
    const host = top || document.body;
    if (toastHost.parentNode !== host) add(host, toastHost);
    const el = h("div", { class: "toast", dataset: { k: kind } }, h("span", { class: "grow", text: message }));
    const close = () => el.remove();
    add(el, h("button", { class: "btn btn-ghost btn-sm btn-icon", type: "button", "aria-label": t("common.close"), onclick: close }, icon("x", 14)));
    add(toastHost, el);
    while (toastHost.children.length > 4) toastHost.firstChild.remove();
    setTimeout(close, timeout ?? (kind === "error" ? 8e3 : 3600));
  }
  function errorText(error) {
    if (!error) return t("err.unknown");
    if (error.name === "ApiError" && error.status === 0) return t("err.network");
    return String(error.message || error);
  }
  var toastError = (error, prefix) => {
    if (error?.name === "AbortError") return;
    toast((prefix ? `${prefix}：` : "") + errorText(error), "error");
  };
  function setBusy(btn, busy) {
    btn.classList.toggle("is-busy", busy);
    if (busy) btn.setAttribute("aria-busy", "true");
    else btn.removeAttribute("aria-busy");
  }
  async function runBusy(btn, fn) {
    if (btn.classList.contains("is-busy")) return;
    try {
      const result = fn();
      if (result && typeof result.then === "function") {
        setBusy(btn, true);
        await result;
      }
    } catch (error) {
      toastError(error);
    } finally {
      setBusy(btn, false);
    }
  }
  function button(label, opts = {}) {
    const classes = ["btn"];
    if (opts.variant) classes.push(`btn-${opts.variant}`);
    if (opts.sm) classes.push("btn-sm");
    if (!label) classes.push("btn-icon");
    if (opts.cls) classes.push(opts.cls);
    const el = h("button", {
      type: opts.type || "button",
      class: classes.join(" "),
      title: opts.title,
      "aria-label": opts.aria || (label ? null : opts.title),
      disabled: opts.disabled
    });
    if (opts.icon) add(el, icon(opts.icon, opts.sm ? 14 : 16));
    if (label) add(el, h("span", { text: label }));
    if (opts.onClick) el.addEventListener("click", (event) => runBusy(el, () => opts.onClick(event, el)));
    return el;
  }
  function segmented({ options, value, onChange, label, labelledby, disabled }) {
    const el = h("div", { class: "seg", role: "radiogroup", "aria-label": label, "aria-labelledby": labelledby });
    let current2 = value;
    const buttons = options.map((option) => option.icon ? h("button", {
      type: "button",
      class: "seg-opt seg-icon",
      role: "radio",
      title: option.title || option.label,
      "aria-label": option.label,
      dataset: { value: String(option.value) },
      disabled: disabled || option.disabled
    }, icon(option.icon, 14)) : h("button", {
      type: "button",
      class: "seg-opt",
      role: "radio",
      text: option.label,
      title: option.title,
      dataset: { value: String(option.value) },
      disabled: disabled || option.disabled
    }));
    const paint = () => {
      buttons.forEach((btn, index) => {
        const selected = options[index].value === current2;
        btn.setAttribute("aria-checked", selected ? "true" : "false");
        btn.tabIndex = selected || !options.some((o) => o.value === current2) && index === 0 ? 0 : -1;
      });
    };
    const pick = (index, focus) => {
      const option = options[index];
      if (!option || option.disabled) return;
      if (focus) buttons[index].focus();
      if (option.value === current2) return;
      current2 = option.value;
      paint();
      onChange?.(current2);
    };
    buttons.forEach((btn, index) => {
      btn.addEventListener("click", () => pick(index, false));
      btn.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        let next = index;
        for (let i = 0; i < options.length; i++) {
          next = (next + step + options.length) % options.length;
          if (!options[next].disabled) break;
        }
        pick(next, true);
      });
    });
    add(el, ...buttons);
    paint();
    el.set = (next) => {
      current2 = next;
      paint();
    };
    el.get = () => current2;
    return el;
  }
  function toggle({ label, hint, checked, onChange, disabled }) {
    const input = h("input", { type: "checkbox", role: "switch", checked: Boolean(checked), disabled });
    input.addEventListener("change", () => onChange?.(input.checked));
    const el = h(
      "label",
      { class: "switch" },
      input,
      h("span", { class: "track", "aria-hidden": "true" }),
      h("span", { class: "switch-text" }, h("b", { text: label }), hint ? h("span", { text: hint }) : null)
    );
    el.input = input;
    el.set = (value) => {
      input.checked = Boolean(value);
    };
    return el;
  }
  function select({ options, value, onChange, cls, aria, disabled, id }) {
    const el = h("select", { class: `select ${cls || ""}`, "aria-label": aria, disabled, id });
    for (const option of options) {
      add(el, h("option", { value: String(option.value), text: option.label, disabled: option.disabled }));
    }
    el.value = String(value ?? "");
    if (onChange) el.addEventListener("change", () => onChange(el.value));
    return el;
  }
  function openPop(anchor, pop, { onClose, matchWidth = true, align = "left", fit = true, inside = null } = {}) {
    const host = inside || anchor.closest("dialog") || document.body;
    add(host, pop);
    const placeInside = () => {
      pop.classList.add("pop-inside");
      pop.style.top = `${anchor.offsetTop + anchor.offsetHeight + 4}px`;
      pop.style[align === "right" ? "right" : "left"] = "0px";
      pop.style[align === "right" ? "left" : "right"] = "auto";
      const box = pop.getBoundingClientRect();
      const scale = box.width / pop.offsetWidth || 1;
      if (align === "right" && box.left < 8) pop.style.right = `${-(8 - box.left) / scale}px`;
      if (align !== "right" && box.right > window.innerWidth - 8) pop.style.left = `${-(box.right - window.innerWidth + 8) / scale}px`;
    };
    const place = () => {
      if (inside) return placeInside();
      const rect = anchor.getBoundingClientRect();
      if (matchWidth) pop.style.minWidth = `${Math.max(180, rect.width)}px`;
      const height = pop.offsetHeight;
      const width = pop.offsetWidth;
      const below = window.innerHeight - rect.bottom - 8;
      const top = below >= Math.min(height, 200) || below >= rect.top ? rect.bottom + 4 : Math.max(8, rect.top - 4 - height);
      if (fit) pop.style.maxHeight = `${Math.max(120, Math.min(320, top > rect.top ? window.innerHeight - top - 8 : rect.top - 12))}px`;
      let left = align === "right" ? rect.right - width : rect.left;
      left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    };
    let closed = false;
    const close = (reason) => {
      if (closed) return;
      closed = true;
      document.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", scrolled, true);
      pop.remove();
      onClose?.(reason);
    };
    const outside = (event) => {
      if (pop.contains(event.target) || anchor.contains(event.target)) return;
      close("outside");
    };
    const scrolled = (event) => {
      if (pop.contains(event.target)) return;
      place();
    };
    document.addEventListener("pointerdown", outside, true);
    window.addEventListener("resize", place);
    document.addEventListener("scroll", scrolled, true);
    place();
    return { close, place };
  }
  function combobox({ value = "", options, onChange, placeholder, free = false, aria, labelledby, emptyText, mono }) {
    const listId = uid("lb");
    const input = h("input", {
      class: `input${mono ? " mono" : ""}`,
      type: "text",
      role: "combobox",
      autocomplete: "off",
      spellcheck: false,
      placeholder,
      "aria-autocomplete": "list",
      "aria-expanded": "false",
      "aria-controls": listId,
      "aria-label": aria,
      "aria-labelledby": labelledby
    });
    const el = h("div", { class: "combo" }, input);
    let current2 = value;
    let pop = null;
    let handle = null;
    let active2 = -1;
    let shown = [];
    let typed = false;
    const all = () => (typeof options === "function" ? options() : options) || [];
    const labelOf = (v) => {
      const found = all().find((option) => option.value === v);
      return found ? found.label : free ? String(v ?? "") : "";
    };
    const sync = () => {
      input.value = labelOf(current2);
    };
    const renderList = () => {
      const query = typed ? input.value.trim().toLowerCase() : "";
      shown = all().filter((option) => !query || `${option.label} ${option.value} ${option.sub || ""}`.toLowerCase().includes(query));
      const nodes = shown.map((option, index) => {
        const node = h(
          "div",
          {
            class: "pop-opt",
            role: "option",
            id: `${listId}-${index}`,
            "aria-selected": option.value === current2 ? "true" : "false",
            "aria-disabled": option.disabled ? "true" : null
          },
          h("span", { class: "opt-main" }, h("span", { class: `ellipsis${mono ? " mono small" : ""}`, text: option.label }), option.sub ? h("small", { class: "ellipsis", text: option.sub }) : null),
          (option.chips || []).map((chip) => h("span", { class: `chip ${chip.cls || ""}`, text: chip.text })),
          option.value === current2 ? icon("check", 14) : null
        );
        node.addEventListener("pointerdown", (event) => event.preventDefault());
        node.addEventListener("click", () => {
          if (!option.disabled) commit(option.value);
        });
        return node;
      });
      if (!nodes.length) {
        nodes.push(h("div", { class: "pop-empty", text: free && input.value.trim() ? t("combo.useTyped", { v: input.value.trim() }) : emptyText || t("combo.empty") }));
      }
      mount(pop, nodes);
      active2 = shown.findIndex((option) => option.value === current2 && !option.disabled);
      if (query) active2 = shown.findIndex((option) => !option.disabled);
      paintActive2();
      handle?.place();
    };
    const paintActive2 = () => {
      [...pop.children].forEach((node, index) => node.classList.toggle("is-active", index === active2));
      if (active2 >= 0 && shown[active2]) {
        input.setAttribute("aria-activedescendant", `${listId}-${active2}`);
        pop.children[active2]?.scrollIntoView({ block: "nearest" });
      } else input.removeAttribute("aria-activedescendant");
    };
    const open = () => {
      if (pop) return;
      pop = h("div", { class: "pop", role: "listbox", id: listId });
      handle = openPop(el, pop, {
        onClose: () => {
          pop = null;
          handle = null;
          input.setAttribute("aria-expanded", "false");
          input.removeAttribute("aria-activedescendant");
        }
      });
      input.setAttribute("aria-expanded", "true");
      renderList();
    };
    const close = () => handle?.close();
    const commit = (next) => {
      const changed = next !== current2;
      current2 = next;
      typed = false;
      sync();
      close();
      if (changed) onChange?.(current2);
    };
    const settle = () => {
      if (free && typed) commit(input.value.trim());
      else {
        typed = false;
        sync();
        close();
      }
    };
    input.addEventListener("focus", () => input.select());
    input.addEventListener("click", open);
    input.addEventListener("input", () => {
      typed = true;
      open();
      renderList();
    });
    input.addEventListener("blur", () => setTimeout(() => {
      if (document.activeElement !== input) settle();
    }, 0));
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!pop) {
          open();
          return;
        }
        const step = event.key === "ArrowDown" ? 1 : -1;
        let next = active2;
        for (let i = 0; i < shown.length; i++) {
          next = (next + step + shown.length) % shown.length;
          if (!shown[next].disabled) break;
        }
        active2 = shown.length ? next : -1;
        paintActive2();
      } else if (event.key === "Enter") {
        if (pop && active2 >= 0 && shown[active2] && !shown[active2].disabled) {
          event.preventDefault();
          commit(shown[active2].value);
        } else if (free && typed) {
          event.preventDefault();
          commit(input.value.trim());
        }
      } else if (event.key === "Escape") {
        if (pop) {
          event.preventDefault();
          event.stopPropagation();
          typed = false;
          sync();
          close();
        }
      }
    });
    sync();
    el.input = input;
    el.set = (next) => {
      current2 = next;
      typed = false;
      sync();
    };
    el.get = () => current2;
    return el;
  }
  function menuButton({ label, title, icon: iconName = "more", items, sm = true, variant = "ghost" }) {
    const btn = button(label || "", { icon: iconName, title, sm, variant });
    btn.setAttribute("aria-haspopup", "menu");
    btn.setAttribute("aria-expanded", "false");
    let handle = null;
    const open = () => {
      if (handle) {
        handle.close();
        return;
      }
      const pop = h("div", { class: "pop", role: "menu", "aria-label": title || label });
      const entries = [];
      for (const item of items()) {
        if (!item) continue;
        if (item === "sep") {
          add(pop, h("div", { class: "pop-sep", role: "separator" }));
          continue;
        }
        const radio = typeof item.checked === "boolean";
        const node = h(
          "button",
          {
            type: "button",
            class: `menu-item${item.danger ? " danger" : ""}`,
            role: radio ? "menuitemradio" : "menuitem",
            "aria-checked": radio ? String(item.checked) : null,
            disabled: item.disabled,
            tabIndex: -1
          },
          item.icon ? icon(item.icon, 14) : null,
          h("span", { class: radio ? "grow" : "", text: item.label }),
          radio ? h("span", { class: "menu-check" }, item.checked ? icon("check", 14) : null) : null
        );
        node.addEventListener("click", () => {
          handle?.close("select");
          Promise.resolve().then(() => item.onSelect?.()).catch(toastError);
        });
        entries.push(node);
        add(pop, node);
      }
      pop.addEventListener("keydown", (event) => {
        const enabled = entries.filter((node) => !node.disabled);
        const at = enabled.indexOf(document.activeElement);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const next = enabled[(at + (event.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length];
          next?.focus();
        } else if (event.key === "Home") {
          event.preventDefault();
          enabled[0]?.focus();
        } else if (event.key === "End") {
          event.preventDefault();
          enabled[enabled.length - 1]?.focus();
        } else if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          handle?.close("esc");
        } else if (event.key === "Tab") {
          handle?.close("tab");
        }
      });
      handle = openPop(btn, pop, {
        matchWidth: false,
        align: "right",
        onClose: (reason) => {
          handle = null;
          delete btn.refreshDisabled;
          btn.setAttribute("aria-expanded", "false");
          if (reason !== "outside" && reason !== "tab") btn.focus();
        }
      });
      btn.refreshDisabled = () => {
        const current2 = items().filter((item) => item && item !== "sep");
        if (current2.length !== entries.length) return handle?.close();
        entries.forEach((node, index) => {
          node.disabled = Boolean(current2[index].disabled);
          node.querySelector("span").textContent = current2[index].label;
        });
      };
      btn.setAttribute("aria-expanded", "true");
      (entries.find((node) => !node.disabled && node.getAttribute("aria-checked") === "true") || entries.find((node) => !node.disabled) || pop).focus?.();
    };
    btn.setIcon = (name) => btn.querySelector("svg.icon")?.replaceWith(icon(name, sm ? 14 : 16));
    btn.addEventListener("click", open);
    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && !handle) {
        event.preventDefault();
        open();
      }
    });
    return btn;
  }
  function dialog({ title, body, footer, cls = "", onClose }) {
    const titleId = uid("dt");
    const el = h("dialog", { class: `dlg ${cls}`, "aria-labelledby": titleId });
    let result;
    const close = (value) => {
      result = value;
      if (el.open) el.close();
      else finish();
    };
    let done;
    const closed = new Promise((resolve) => {
      done = resolve;
    });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (toastHost && el.contains(toastHost)) document.body.append(toastHost);
      el.remove();
      onClose?.(result);
      done(result);
    };
    const bodyEl = h("div", { class: "dlg-body" }, body);
    const footEl = footer ? h("div", { class: "dlg-foot" }, footer) : null;
    add(
      el,
      h(
        "div",
        { class: "dlg-head" },
        h("h2", { id: titleId, text: title }),
        h("button", { type: "button", class: "btn btn-ghost btn-icon btn-sm", "aria-label": t("common.close"), onclick: () => close(void 0) }, icon("x", 16))
      ),
      bodyEl,
      footEl
    );
    el.addEventListener("close", finish);
    add(document.body, el);
    try {
      el.showModal();
    } catch {
      el.setAttribute("open", "");
    }
    return { el, body: bodyEl, foot: footEl, close, closed };
  }
  function confirmDialog({ title, message, confirm, danger = false, cancel }) {
    return new Promise((resolve) => {
      const ok = button(confirm || t("common.confirm"), { variant: danger ? "danger" : "primary", onClick: () => dlg.close(true) });
      const no = button(cancel || t("common.cancel"), { onClick: () => dlg.close(false) });
      const dlg = dialog({
        title,
        cls: "narrow",
        body: h("p", { class: "muted", text: message }),
        footer: [no, ok],
        onClose: (value) => resolve(value === true)
      });
      no.focus();
    });
  }
  function promptDialog({ title, label, value = "", placeholder, confirm, hint }) {
    return new Promise((resolve) => {
      const id = uid("in");
      const input = h("input", { class: "input", id, type: "text", value, placeholder, maxLength: 80 });
      const submit = () => {
        const text = input.value.trim();
        if (!text) {
          input.setAttribute("aria-invalid", "true");
          input.focus();
          return;
        }
        dlg.close(text);
      };
      const form = h("form", { class: "stack", onsubmit: (event) => {
        event.preventDefault();
        submit();
      } }, h("div", { class: "field" }, h("label", { class: "field-label", htmlFor: id, text: label }), input, hint ? h("div", { class: "field-hint", text: hint }) : null));
      const dlg = dialog({
        title,
        cls: "narrow",
        body: form,
        footer: [button(t("common.cancel"), { onClick: () => dlg.close(null) }), button(confirm || t("common.save"), { variant: "primary", onClick: submit })],
        onClose: (result) => resolve(typeof result === "string" ? result : null)
      });
      input.focus();
      input.select();
    });
  }
  async function tryClipboard(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
    }
    try {
      const area = h("textarea", { style: "position:fixed;left:-999px;top:0;opacity:0", value: text, readOnly: true, "aria-hidden": "true", tabIndex: -1 });
      (document.querySelector("dialog[open]") || document.body).append(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
  async function copyText(text, { title } = {}) {
    if (!text) return;
    if (await tryClipboard(text)) {
      toast(t("common.copied"), "ok");
      return;
    }
    textDialog({ title: title || t("common.copy"), text, note: t("copy.blocked") });
  }
  function textDialog({ title, text, note, save: save2 }) {
    const area = h("textarea", { class: "textarea mono", readOnly: true, rows: 16, value: text, "aria-label": title, spellcheck: false, style: "min-height:300px" });
    const footer = [];
    const savedLine = h("div", { class: "saved-path", role: "status", hidden: true });
    if (save2) {
      const download = button(t("common.download"), { icon: "download", onClick: async () => {
        download.disabled = true;
        try {
          const { path } = await save2();
          mount(
            savedLine,
            icon("check", 14),
            h("span", { class: "saved-label", text: t("export.savedTo") }),
            h("span", { class: "mono ellipsis grow", text: path, title: path }),
            button(t("export.copyPath"), { sm: true, icon: "copy", onClick: async () => {
              if (await tryClipboard(path)) {
                toast(t("export.pathCopied"), "ok");
                dlg.close();
              } else toast(t("copy.blocked"), "info");
            } })
          );
          savedLine.hidden = false;
        } catch (error) {
          toast(`${t("export.saveFailed")}：${error.message || error}`, "error");
        } finally {
          download.disabled = false;
        }
      } });
      footer.push(download);
    }
    footer.push(button(t("common.copy"), { icon: "copy", variant: "primary", onClick: async () => {
      if (await tryClipboard(text)) toast(t("common.copied"), "ok");
      else {
        area.focus();
        area.select();
        toast(t("copy.blocked"), "info");
      }
    } }));
    const dlg = dialog({ title, cls: "wide", body: [note ? h("p", { class: "note", text: note }) : null, area, savedLine], footer });
    area.focus();
    area.select();
    return dlg;
  }
  function tabs({ items, value, onChange, label }) {
    const el = h("div", { class: "tabs", role: "tablist", "aria-label": label });
    let current2 = value;
    const buttons = items.map((item) => h(
      "button",
      { type: "button", class: "tab", role: "tab", dataset: { id: String(item.id) } },
      h("span", { text: item.label }),
      item.badge !== void 0 && item.badge !== null ? h("span", { class: "mono", text: String(item.badge) }) : null
    ));
    const paint = () => buttons.forEach((btn, index) => {
      const selected = items[index].id === current2;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.tabIndex = selected ? 0 : -1;
    });
    const pick = (index, focus) => {
      if (focus) buttons[index].focus();
      if (items[index].id === current2) return;
      current2 = items[index].id;
      paint();
      onChange?.(current2);
    };
    buttons.forEach((btn, index) => {
      btn.addEventListener("click", () => pick(index, false));
      btn.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (step) {
          event.preventDefault();
          pick((index + step + items.length) % items.length, true);
        } else if (event.key === "Home") {
          event.preventDefault();
          pick(0, true);
        } else if (event.key === "End") {
          event.preventDefault();
          pick(items.length - 1, true);
        }
      });
    });
    add(el, ...buttons);
    paint();
    el.set = (next) => {
      current2 = next;
      paint();
    };
    return el;
  }
  function field(label, control, hint, { full = false, error } = {}) {
    const id = control.id || uid("f");
    const target = control.matches?.("input,select,textarea") ? control : control.querySelector?.("input,select,textarea");
    const labelId = uid("fl");
    let labelEl;
    if (target && !control.matches?.(".seg")) {
      if (!target.id) target.id = id;
      labelEl = h("label", { class: "field-label", htmlFor: target.id, id: labelId, text: label });
    } else {
      labelEl = h("span", { class: "field-label", id: labelId, text: label });
      control.setAttribute?.("aria-labelledby", labelId);
    }
    const hintEl = h("div", { class: "field-hint", text: hint || "", hidden: !hint });
    const el = h("div", { class: `field${full ? " full" : ""}` }, labelEl, control, hintEl, error ? h("div", { class: "field-error", text: error }) : null);
    el.setHint = (text) => {
      hintEl.textContent = text || "";
      hintEl.hidden = !text;
    };
    return el;
  }
  function passwordInput({ value = "", placeholder, aria, id }) {
    const input = h("input", { class: "input mono", type: "password", value, placeholder, autocomplete: "off", spellcheck: false, "aria-label": aria, id });
    const btn = h("button", { type: "button", class: "btn btn-ghost btn-icon", "aria-label": t("common.show"), "aria-pressed": "false" }, icon("eye", 14));
    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-pressed", show ? "true" : "false");
      btn.setAttribute("aria-label", show ? t("common.hide") : t("common.show"));
      mount(btn, icon(show ? "eyeoff" : "eye", 14));
    });
    const el = h("div", { class: "input-wrap" }, input, btn);
    el.input = input;
    return el;
  }
  function kvEditor(initial = {}, { keyPlaceholder, valuePlaceholder, addLabel } = {}) {
    const rows = h("div", { class: "kvrows" });
    const addRow = (key = "", value = "") => {
      const row = h(
        "div",
        { class: "kvrow" },
        h("input", { class: "input input-sm mono", type: "text", value: key, placeholder: keyPlaceholder || "header-name", "aria-label": t("kv.name"), spellcheck: false, autocomplete: "off" }),
        h("input", { class: "input input-sm mono", type: "text", value, placeholder: valuePlaceholder || "value", "aria-label": t("kv.value"), spellcheck: false, autocomplete: "off" }),
        button("", { icon: "x", title: t("common.remove"), sm: true, variant: "ghost", onClick: () => row.remove() })
      );
      add(rows, row);
      return row;
    };
    for (const [key, value] of Object.entries(initial || {})) addRow(key, String(value));
    const el = h(
      "div",
      { class: "stack" },
      rows,
      h("div", {}, button(addLabel || t("kv.add"), { icon: "plus", sm: true, variant: "ghost", onClick: () => addRow().querySelector("input").focus() }))
    );
    el.get = () => {
      const out = {};
      for (const row of rows.children) {
        const [key, value] = row.querySelectorAll("input");
        const name = key.value.trim();
        if (name) out[name] = value.value;
      }
      return out;
    };
    return el;
  }
  function skeleton(rows = 6, widths = [18, 30, 14, 22]) {
    return h(
      "div",
      { class: "list", "aria-busy": "true", "aria-label": t("common.loading") },
      Array.from({ length: rows }, (_, r) => h(
        "div",
        { class: "skel-row" },
        widths.map((width, i) => h("span", { class: "skel", style: { width: `${Math.max(8, width - (r * 7 + i * 3) % 9)}%`, animationDelay: `${r * 60 % 400}ms` } }))
      ))
    );
  }
  var emptyArts = /* @__PURE__ */ new Set();
  var sweepTimer = 0;
  function sweepEmptyArt() {
    for (const item of [...emptyArts]) {
      if (item.canvas.isConnected) continue;
      item.handle.destroy();
      emptyArts.delete(item);
    }
  }
  function empty(text, action, kind = "generic") {
    const canvas = h("canvas", { class: "empty-art", "aria-hidden": "true" });
    const handle = mountEmptyArt(canvas, kind, { getTheme: () => document.documentElement.dataset.theme, getVariant: () => null });
    emptyArts.add({ canvas, handle });
    clearTimeout(sweepTimer);
    sweepTimer = setTimeout(sweepEmptyArt, 0);
    return h("div", { class: "empty" }, canvas, h("p", { text }), action || null);
  }
  var goneTag = (status) => h("span", { class: "chip off", text: t(status === "hidden" ? "provider.hidden" : "provider.gone") });
  var keyLabel = (key) => key?.account ? `${key.name}${key.plan ? ` · ${key.plan}` : ""}` : `${key?.name || t("detect.keyUnnamed")} · ${key?.hint || "…"}`;
  var KEY_SPREAD = "*spread";
  var KEY_EACH = "*each";
  function keyControl({ provider, value, onChange, cls, spread = false, each = false }) {
    const accounts = provider?.kind === "gateway";
    const keys = provider ? accounts ? (provider.keys || []).filter((key) => key.account) : provider.keys || [] : [];
    if (accounts && keys.length >= 2) {
      const canEach = each;
      return { mode: "select", el: select({
        aria: t("detect.account"),
        cls,
        value: canEach && value === KEY_EACH || keys.some((key) => key.id === value) ? value : "",
        options: [
          { value: "", label: t("detect.acctAuto") },
          ...canEach ? [{ value: KEY_EACH, label: t("detect.acctEach", { n: keys.length }) }] : [],
          ...keys.map((key) => ({ value: key.id, label: keyLabel(key) }))
        ],
        onChange
      }) };
    }
    if (keys.length >= 2) {
      const usable = keys.filter((key) => !key.off).length;
      const withCap = (key) => key.concurrency ? `${keyLabel(key)} · ${t("detect.keyCap", { n: key.concurrency })}` : keyLabel(key);
      const canSpread = spread && usable >= 2;
      return { mode: "select", el: select({
        aria: t("detect.key"),
        cls,
        value: canSpread && value === KEY_SPREAD || keys.some((key) => key.id === value && !key.off) ? value : "",
        options: [
          { value: "", label: t("detect.keyAuto") },
          ...canSpread ? [{ value: KEY_SPREAD, label: t("detect.keySpread", { n: usable }) }] : [],
          ...keys.map((key) => ({ value: key.id, label: key.off ? t("detect.keyOff", { label: keyLabel(key) }) : withCap(key), disabled: Boolean(key.off) }))
        ],
        onChange
      }) };
    }
    if (keys.length === 1) return { mode: "single", el: h("div", { class: `static-value mono ${cls || ""}`, text: keyLabel(keys[0]), title: keyLabel(keys[0]) }) };
    return { mode: "none", el: null };
  }
  function errorState(what, error, retry) {
    return h(
      "div",
      { class: "empty error", role: "alert" },
      h("p", { text: what }),
      h("p", { class: "why", text: errorText(error) }),
      retry ? button(t("common.retry"), { icon: "refresh", onClick: retry }) : null
    );
  }
  function verdictBadge(verdict, label) {
    const v = verdict || "none";
    const text = label && typeof label === "object" ? label[getLang()] || label.zh || label.en : typeof label === "string" ? label : "";
    return h("span", { class: "verdict", dataset: { v } }, icon(`v-${v}`, 14), h("span", { text: text || t(`verdict.${v}`) }));
  }
  function statusBadge(status, label) {
    return h("span", { class: "status", dataset: { s: status }, text: label });
  }

  // page/ui/views/detect.js
  var detect_exports = {};
  __export(detect_exports, {
    adoptBatch: () => adoptBatch,
    mount: () => mount2,
    prefillGroup: () => prefillGroup,
    prefillTarget: () => prefillTarget
  });

  // page/ui/components/config.js
  function configForm({ value, onChange, models, caps = false }) {
    const modelList = () => (typeof models === "function" ? models() : []) || [];
    let config = normalizeConfig(value);
    const change = (patch2) => {
      config = { ...config, ...patch2 };
      if (!effortOptions(config.client, config.api).some((item) => item.value === config.effort)) config.effort = "medium";
      paint();
      onChange?.(config);
    };
    const api2 = segmented({
      value: config.api,
      onChange: (v) => change({ api: v }),
      options: [
        { value: "auto", label: t("api.auto") },
        { value: "chat_completions", label: "Chat Completions" },
        { value: "responses", label: "Responses" },
        { value: "messages", label: "Messages" },
        { value: "gemini", label: "Gemini" }
      ]
    });
    const apiField = field(t("cfg.api"), api2, "");
    const builtinClients = ["standard", "claude-code", "codex", "antigravity"];
    const extraClients = (state.clients || []).filter((client2) => !builtinClients.includes(client2.id));
    const client = segmented({
      value: config.client,
      onChange: (v) => change({ client: v }),
      options: [
        { value: "standard", label: t("client.standard") },
        { value: "claude-code", label: "Claude Code" },
        { value: "codex", label: "Codex" },
        { value: "antigravity", label: "Antigravity" },
        ...extraClients.map((item) => ({ value: item.id, label: item.name || item.id })),
        { value: "match", label: t("client.match") }
      ]
    });
    const mode = segmented({
      value: config.clientMode,
      onChange: (v) => change({ clientMode: v }),
      label: t("cfg.clientMode"),
      options: [{ value: "lite", label: "lite", title: t("cfg.clientMode.lite") }, { value: "full", label: "full", title: t("cfg.clientMode.full") }]
    });
    const clientField = field(t("cfg.client"), h("div", { class: "row wrap" }, client, mode), t("cfg.client.note"));
    client.setAttribute("aria-label", t("cfg.client"));
    const effortSlot = h("div", {});
    let effort = null;
    let effortKey = "";
    const paintEffort = () => {
      const list = modelList();
      const options = effortOptions(config.client, config.api, list);
      const capped = ["xhigh", "max"].includes(config.effort) && list.some((model) => CARBON.test(String(model || "")));
      effortField?.setHint(capped ? t(allCarbon(list) ? "cfg.effort.carbonAll" : "cfg.effort.carbonSome") : t("cfg.effort.hint"));
      const key = options.map((item) => `${item.value}:${item.label}`).join("|");
      if (key !== effortKey) {
        effortKey = key;
        effort = segmented({ value: config.effort, onChange: (v) => change({ effort: v }), options });
        effort.setAttribute("aria-label", t("cfg.effort"));
        effortSlot.replaceChildren(effort);
      }
      effort.set(capped && allCarbon(list) ? "high" : config.effort);
    };
    var effortField = field(t("cfg.effort"), effortSlot, t("cfg.effort.hint"));
    const tier = segmented({
      value: config.serviceTier,
      onChange: (v) => change({ serviceTier: v }),
      options: [{ value: "flex", label: "Flex" }, { value: "default", label: t("cfg.tier.default") }, { value: "fast", label: "Fast" }, { value: "ultrafast", label: "Ultrafast" }]
    });
    const tierField = field(t("cfg.tier"), tier, "");
    const rounds = segmented({
      value: config.rounds,
      onChange: (v) => change({ rounds: v }),
      options: [1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))
    });
    const roundsField = field(t("cfg.rounds"), rounds, "");
    const timeout = h("input", { class: "input input-num mono", type: "number", min: 5, max: 3600, step: 5, value: String(config.timeoutSec ?? 120) });
    timeout.addEventListener("change", () => {
      const seconds = Math.round(Number(timeout.value));
      if (Number.isFinite(seconds) && seconds >= 5 && seconds <= 3600) change({ timeoutSec: seconds });
      else timeout.value = String(config.timeoutSec);
    });
    const timeoutField = field(t("cfg.timeout"), timeout, t(caps ? "cfg.timeout.hint.caps" : "cfg.timeout.hint"));
    const stream = toggle({ label: t("cfg.stream"), hint: t("cfg.stream.hint"), checked: config.stream, onChange: (v) => change({ stream: v }) });
    const parallel = toggle({ label: t("cfg.parallel"), hint: t("cfg.parallel.hint"), checked: config.parallel, onChange: (v) => change({ parallel: v }) });
    const lenient = toggle({ label: t("cfg.lenient"), hint: t("cfg.lenient.hint"), checked: config.lenient, onChange: (v) => change({ lenient: v }) });
    const autoVerify = toggle({ label: t("cfg.autoVerify"), hint: t("cfg.autoVerify.hint"), checked: config.autoVerify, onChange: (v) => change({ autoVerify: v }) });
    function paint() {
      api2.set(config.api);
      client.set(config.client);
      mode.set(config.clientMode);
      mode.hidden = config.client === "standard";
      paintEffort();
      tier.set(config.serviceTier);
      rounds.set(config.rounds);
      if (document.activeElement !== timeout) timeout.value = String(config.timeoutSec ?? DEFAULT_CONFIG.timeoutSec);
      stream.set(config.stream);
      parallel.set(config.parallel);
      lenient.set(config.lenient);
      autoVerify.set(config.autoVerify);
      apiField.setHint(t(`cfg.api.hint.${config.api}`));
      tierField.setHint(config.serviceTier === "default" ? t("cfg.tier.hint.default") : t("cfg.tier.hint.set", { v: config.serviceTier }));
      roundsField.setHint(t("cfg.rounds.hint", { n: config.rounds * 3 }));
    }
    const el = h(
      "div",
      { class: "stack gap-16" },
      // 两栏：左 = 接口协议 / 客户端方式 / 推理强度；右 = 服务等级 / 检测轮数 / 超时。窄了就按这个顺序叠成一栏。
      h(
        "div",
        { class: "cfg-cols" },
        h("div", { class: "cfg-col" }, apiField, clientField, effortField),
        h("div", { class: "cfg-col" }, tierField, caps ? null : roundsField, timeoutField)
      ),
      caps ? null : h("hr", { class: "divider" }),
      caps ? null : h("div", { class: "cfg-toggles four" }, stream, parallel, lenient, autoVerify)
    );
    el.set = (next) => {
      config = normalizeConfig(next);
      paint();
    };
    el.get = () => ({ ...config });
    el.refresh = () => paintEffort();
    paint();
    return el;
  }

  // page/ui/components/sample.js
  function sampleCard({ index, readOnly = false, actions = {} }) {
    let challenge = null;
    let sample = null;
    let timer = 0;
    let open = false;
    const badgeSlot = h("span", {});
    const retryChip = h("span", { class: "chip small", hidden: true });
    const errorMessage = () => sample?.error || (sampleStatus(sample) === "short" ? t("sample.shortNote", { n: sample.count ?? 0 }) : "");
    const copyableReply = () => sample?.rawText || sample?.text || (isFailedSample(sample) ? errorMessage() : "");
    const menu = menuButton({
      title: t("sample.menu"),
      items: () => [
        readOnly ? null : { label: t("sample.swapPrompt"), icon: "refresh", disabled: !actions.canSwap?.(index), onSelect: () => actions.swapPrompt?.(index) },
        readOnly ? null : { label: t(!sample || isFailedSample(sample) ? "sample.submit" : "sample.resample"), icon: "play", disabled: !actions.canResample?.(index), onSelect: () => actions.resample?.(index) },
        { label: t("sample.copyReply"), icon: "copy", disabled: !copyableReply(), onSelect: () => copyText(copyableReply(), { title: t("sample.copyReply") }) }
      ]
    });
    const langChip = h("span", { class: "chip lang" });
    const expected = h("span", { class: "mono small faint" });
    const promptEl = h("p", { class: "scard-prompt" });
    const expandBtn = button(t("common.expand"), { sm: true, variant: "ghost", onClick: () => {
      open = !open;
      promptEl.classList.toggle("open", open);
      expandBtn.setAttribute("aria-expanded", open ? "true" : "false");
      expandBtn.querySelector("span").textContent = open ? t("common.collapse") : t("common.expand");
    } });
    expandBtn.setAttribute("aria-expanded", "false");
    const copyBtn = button("", { icon: "copy", sm: true, variant: "ghost", title: t("sample.copyPrompt"), onClick: () => copyText(challenge?.prompt || "", { title: t("sample.copyPrompt") }) });
    const canvas = document.createElement("canvas");
    const readout = h("span", {});
    const field2 = new LineField(canvas, {
      mode: "idle",
      seed: 3 + index * 13,
      onHover: (col) => {
        if (col < 0 || field2.o.mode !== "dist") {
          readout.textContent = "";
          return;
        }
        const bins = field2.geo?.n || 71;
        const size = 355 / bins;
        const from = Math.floor(col * size) + 1;
        const to = Math.min(355, Math.floor((col + 1) * size));
        const n = (field2.o.numbers || []).filter((v) => v >= from && v <= to).length;
        readout.textContent = `x ${from}–${to} · n ${n}`;
      }
    });
    const idleTag = h("div", { class: "idle-tag" }, h("span", {}));
    const axis = h("div", { class: "axis" }, h("span", { text: "1" }), readout, h("span", { text: "355" }));
    const box = h("div", { class: "field-box" }, canvas, axis, idleTag);
    const nums = h("div", { class: "scard-nums", tabIndex: 0, role: "group", "aria-label": t("sample.reply") });
    const err = h("div", { class: "scard-err", role: "alert", hidden: true });
    const warn = h("div", { class: "note warn", hidden: true }, icon("warn", 14), h("span", { text: t("sample.anomalous") }));
    const stats = h("span", { class: "grow" });
    const retry = button(t("common.retry"), { sm: true, variant: "ghost", icon: "refresh", title: t("sample.submit"), onClick: () => actions.resample?.(index) });
    const meta = h("span", { class: "mono small faint ellipsis" });
    const el = h(
      "article",
      { class: "scard", "aria-label": t("sample.title", { n: index + 1 }) },
      h("header", { class: "scard-head" }, h("h3", { text: t("sample.title", { n: index + 1 }) }), badgeSlot, retryChip, h("span", { class: "grow" }), menu),
      h(
        "div",
        { class: "scard-body" },
        h(
          "section",
          { class: "scard-sec" },
          h("div", { class: "scard-sec-head" }, h("span", { class: "label", text: t("sample.prompt") }), langChip, expected, h("span", { class: "grow" }), copyBtn, expandBtn),
          promptEl
        ),
        h(
          "section",
          { class: "scard-sec" },
          h("div", { class: "scard-sec-head" }, h("span", { class: "label", text: t("sample.reply") }), h("span", { class: "grow" }), meta),
          box,
          nums,
          err,
          warn
        )
      ),
      h("footer", { class: "scard-foot" }, stats, retry)
    );
    function paintStats() {
      stats.textContent = sample && statsLine(sample) || t("sample.noStats");
    }
    function paint() {
      const status = sampleStatus(sample);
      const live = isLiveStatus(status);
      badgeSlot.replaceChildren(statusBadge(status, t(`sample.status.${status}`)));
      const retried = Number(sample?.retries) || 0;
      retryChip.hidden = !retried;
      retryChip.textContent = retried ? t("sample.retried", { n: retried }) : "";
      const reasons = Array.isArray(sample?.retryErrors) ? sample.retryErrors : sample?.retryError ? [sample.retryError] : [];
      retryChip.title = reasons.map((reason, i) => `${i + 1}. ${reason}`).join("\n");
      langChip.textContent = challenge ? langName(challenge.lang) : "";
      langChip.hidden = !challenge;
      const want = challenge?.expected_count ?? sample?.expectedCount ?? null;
      expected.textContent = want ? t("sample.expected", { n: want }) : "";
      promptEl.textContent = challenge?.prompt || t("sample.noPrompt");
      copyBtn.disabled = !challenge?.prompt;
      expandBtn.disabled = !challenge?.prompt;
      const numbers = numbersOf(sample);
      if (!numbers.length && (status === "idle" || live)) {
        field2.set({ mode: "idle", numbers: [], live: false });
        idleTag.hidden = false;
        idleTag.firstChild.textContent = live && retried ? t("sample.retrying", { n: retried }) : status === "idle" ? t("sample.waiting") : status === "requesting" ? t("sample.requesting") : t("sample.firstToken");
        axis.hidden = true;
      } else {
        field2.set({ mode: "dist", numbers, live: status === "streaming" });
        idleTag.hidden = true;
        axis.hidden = false;
      }
      const text = sample ? sample.text ?? sample.rawText ?? "" : "";
      if (nums.textContent !== text) {
        const stick = nums.scrollTop + nums.clientHeight >= nums.scrollHeight - 24;
        nums.textContent = text;
        if (live && stick) nums.scrollTop = nums.scrollHeight;
      }
      const failed = status === "error" || status === "short";
      const message = errorMessage();
      err.hidden = !(failed && message);
      err.textContent = failed ? message : "";
      const odd = Boolean(sample?.anomalous);
      warn.hidden = !odd;
      if (odd) el.dataset.warn = "";
      else delete el.dataset.warn;
      const bits = [];
      if (sample?.responseModel) bits.push(sample.responseModel);
      if (typeof sample?.httpStatus === "number" && sample.httpStatus >= 400) bits.push(`HTTP ${sample.httpStatus}`);
      meta.textContent = bits.join(" · ");
      meta.title = sample?.responseModel ? t("sample.responseModel") : "";
      paintStats();
      clearInterval(timer);
      timer = 0;
      if (live) {
        timer = setInterval(() => {
          if (!el.isConnected) {
            clearInterval(timer);
            timer = 0;
            return;
          }
          paintStats();
        }, 200);
      }
    }
    el.update = (next = {}) => {
      if ("readOnly" in next) readOnly = next.readOnly;
      if ("challenge" in next) challenge = next.challenge || null;
      if ("sample" in next) sample = next.sample || null;
      paint();
      el.refreshActions();
    };
    el.refreshActions = () => {
      retry.hidden = readOnly || !isFailedSample(sample);
      retry.disabled = retry.hidden || !actions.canResample?.(index);
      menu.refreshDisabled?.();
    };
    paint();
    el.refreshActions();
    return el;
  }

  // page/ui/components/result.js
  var TOP_N = 8;
  var glide = 0;
  function scrollParent(node) {
    for (let el = node.parentElement; el; el = el.parentElement) {
      const style = getComputedStyle(el);
      if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) return el;
    }
    return document.scrollingElement || document.documentElement;
  }
  function glideTo(target, duration = 520) {
    const box = scrollParent(target);
    const root = box === document.scrollingElement || box === document.documentElement;
    const top = root ? 0 : box.getBoundingClientRect().top;
    const from = box.scrollTop;
    const max = box.scrollHeight - box.clientHeight;
    const to = Math.max(0, Math.min(max, from + target.getBoundingClientRect().top - top - 12));
    if (Math.abs(to - from) < 2) return;
    cancelAnimationFrame(glide);
    const stop = () => {
      cancelAnimationFrame(glide);
      glide = 0;
      for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) box.removeEventListener(type, stop);
    };
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) box.addEventListener(type, stop, { passive: true });
    const start = performance.now();
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const step = (now) => {
      const k = Math.min(1, (now - start) / duration);
      box.scrollTop = from + (to - from) * ease(k);
      if (k < 1) glide = requestAnimationFrame(step);
      else stop();
    };
    glide = requestAnimationFrame(step);
  }
  var asVerdict = (value) => value && typeof value === "object" ? value : value ? { verdict: value } : null;
  function resultStage(run) {
    if (!run || isActive(run)) return null;
    if (run.verdict || run.analysis || run.error || run.protocolIssue) return "result";
    return run.status === "done" ? "unverified" : null;
  }
  function protocolNotice(run) {
    const issue = protocolIssueOf(run);
    if (!issue) return null;
    const provider = run.target?.providerName || run.target?.providerId || t("detect.provider");
    const preflight = issue.stage === "configuration";
    const alternatives = (issue.available || []).filter((api2) => api2 !== issue.api).map(apiLabel);
    return h(
      "div",
      { class: "protocol-notice", role: "alert" },
      icon("warn", 22),
      h(
        "div",
        { class: "stack gap-4" },
        h("h3", { text: t("result.protocolTitle", { provider, api: apiLabel(issue.api) }) }),
        h("p", { text: t(preflight ? "result.protocolNotSent" : "result.protocolRejected") }),
        preflight ? h("p", { text: alternatives.length ? t("result.protocolAvailable", { apis: alternatives.join(" / ") }) : t("result.protocolChange") }) : null
      )
    );
  }
  async function exportRuns(ids) {
    const data2 = await api.exportRuns(ids);
    const text = JSON.stringify(data2, null, 2);
    textDialog({ title: t("export.title"), text, note: t("export.note"), save: () => api.saveExport(ids) });
  }
  function rankingList(analysis, { verdict, expanded = false, onToggle } = {}) {
    const results = analysis?.results || [];
    if (!results.length) return h("p", { class: "note", text: t("result.noRanking") });
    const shown = expanded ? results : results.slice(0, TOP_N);
    const claimedRank = verdict && "claimedRank" in verdict ? verdict.claimedRank : results.findIndex((item) => item.model === verdict?.matched?.model) + 1;
    const scored = results.some((item) => typeof item.probability === "number");
    const list = h("div", { class: "rank", role: "list" });
    shown.forEach((item, index) => {
      const p = typeof item.probability === "number" ? item.probability : null;
      const row = h(
        "div",
        { class: "rank-row", role: "listitem" },
        h("span", { class: "idx", text: String(index + 1).padStart(2, "0") }),
        h("span", { class: "name ellipsis", text: item.display_name || item.model, title: item.model }),
        h("span", { class: "fam faint small ellipsis", text: item.family_name || item.family || "" }),
        scored && p !== null ? ticks(p, { count: 24 }) : h("span", {}),
        h("span", { class: "pct", text: p === null ? "—" : fmtPct(p) })
      );
      if (index === 0) {
        row.dataset.top = "";
        if (verdict?.verdict) row.dataset.v = verdict.verdict;
      }
      if (index + 1 === claimedRank) row.dataset.claimed = t("result.claimedTag");
      add(list, row);
    });
    if (results.length > TOP_N) {
      add(list, button(
        expanded ? t("result.showTop", { n: TOP_N }) : t("result.showAll", { n: results.length }),
        { variant: "ghost", sm: true, cls: "rank-more", onClick: () => onToggle?.(!expanded) }
      ));
    }
    return list;
  }
  function resultPanel({ readOnly = false, onVerify, onReveal } = {}) {
    let run = null;
    let tab = "all";
    let expanded = false;
    let lastKey = "";
    const body = h("div", { class: "panel-body" });
    const headActions = h("div", { class: "row gap-4" });
    const tabSlot = h("div", {});
    const el = h(
      "section",
      { class: "panel result", "aria-label": t("result.title") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("result.title") }), h("span", { class: "grow" }), headActions),
      tabSlot,
      body
    );
    const keyOf = () => {
      if (!run) return "none";
      const samples = (run.rounds || []).map((round) => (round.samples || []).map((s) => s ? s.state : "-").join("")).join("|");
      return [run.id, run.status, tab, expanded, getLang(), run.verdict?.verdict, run.verdict?.probability, run.analysis ? 1 : 0, run.error || "", samples, run.finishedAt || "", (run.notes || []).length].join("~");
    };
    function paint() {
      const key = keyOf();
      if (key === lastKey) return;
      lastKey = key;
      headActions.replaceChildren();
      tabSlot.replaceChildren();
      body.replaceChildren();
      if (!run) {
        add(body, h("p", { class: "note", text: t("result.empty") }));
        return;
      }
      add(
        headActions,
        button(t("result.export"), { sm: true, variant: "ghost", icon: "download", onClick: () => exportRuns([run.id]) }),
        readOnly ? null : h("a", { class: "btn btn-ghost btn-sm", href: `#/history/${encodeURIComponent(run.id)}` }, icon("arrow", 14), h("span", { text: t("result.openHistory") }))
      );
      const active2 = isActive(run);
      const { valid, total } = validSamples(run);
      const fallback = run.apiFallback?.from && run.apiFallback?.to ? t("result.apiFallback", { from: apiLabel(run.apiFallback.from), to: apiLabel(run.apiFallback.to) }) : "";
      const issue = protocolNotice(run);
      if (issue) {
        if (fallback) add(body, h("div", { class: "banner-line" }, icon("warn", 14), h("span", { text: fallback })));
        add(body, issue);
        return;
      }
      if (active2) {
        add(body, h("p", { class: "note", text: t("result.running", { valid, total }) }));
        return;
      }
      if (run.error && !run.verdict) {
        add(body, h("div", { class: "banner-line error", role: "alert" }, icon("warn", 14), h("span", { text: run.error })));
      }
      for (const note of Array.isArray(run.notes) ? run.notes : []) {
        add(body, h("div", { class: "banner-line" }, icon("warn", 14), h("span", { text: String(note) })));
      }
      const rounds = run.rounds || [];
      const multi = rounds.length > 1;
      if (multi) {
        const topModel = run.verdict?.top?.model ?? run.analysis?.prediction ?? null;
        const agree = Number.isFinite(run.analysis?.agreement) ? Math.round(run.analysis.agreement * rounds.length) : run.analysis?.aggregated?.agree ?? rounds.filter((round2) => round2.analysis && round2.analysis.prediction === topModel).length;
        add(tabSlot, h(
          "div",
          { class: "row", style: "padding:0 14px" },
          tabs({
            label: t("result.rounds"),
            value: tab,
            items: [{ id: "all", label: t("result.round.all") }, ...rounds.map((round2, i) => ({ id: i, label: t("result.round.n", { n: i + 1 }) }))],
            onChange: (next) => {
              tab = next;
              expanded = false;
              paint();
            }
          }),
          h("span", { class: "right small muted nowrap", text: topModel ? t("result.agreement", { k: agree, n: rounds.length, pct: Math.round(agree / rounds.length * 100) }) : "" })
        ));
      } else tab = "all";
      const round = tab === "all" ? null : rounds[tab];
      const analysis = round ? round.analysis : run.analysis;
      const verdict = asVerdict(round ? round.verdict : run.verdict);
      if (!verdict && !analysis) {
        const done = valid > 0;
        add(body, h(
          "div",
          { class: "row wrap" },
          h("p", { class: "note grow", text: done ? t("result.unverified") : t("result.noSamples") }),
          done && !readOnly && onVerify ? button(t("result.verify"), { variant: "primary", onClick: () => onVerify(run) }) : null
        ));
        return;
      }
      const v = verdict?.verdict || "none";
      const top = verdict?.top || (analysis?.results?.[0] ? { model: analysis.results[0].model, display_name: analysis.results[0].display_name, family: analysis.results[0].family } : null);
      const probability = verdict?.probability ?? analysis?.probability ?? null;
      const numbers = round ? (round.samples || []).flatMap((s) => numbersOf(s)) : poolNumbers(run);
      const topName = top?.display_name || top?.model || t("result.noTop");
      add(body, h(
        "div",
        { class: "verdict-banner", dataset: { v } },
        h(
          "div",
          { class: "lead" },
          verdictBadge(v, verdict?.label),
          h("div", { class: "verdict-name", text: topName })
        ),
        h(
          "p",
          { class: "verdict-reason" },
          h("span", { text: verdictReason(verdict) || t(`verdict.reason.${v}`) }),
          fallback ? h("span", { class: "verdict-fallback", text: fallback }) : null
        ),
        h(
          "div",
          { class: "verdict-field" },
          h("div", { class: "scan" }, lineField({ mode: "dist", numbers, ink: `--verdict-${v === "none" ? "unlisted" : v}`, bins: 48, pad: 4 })),
          h("div", { class: "cap" }, h("span", { text: t("result.pooled") }), h("span", { text: `n ${numbers.length}` }))
        )
      ));
      const matched = verdict?.matched;
      const facts2 = h(
        "div",
        { class: "facts" },
        fact2(t("result.claimed"), run.target?.model || "—", true, matched ? matched.display_name : v === "unlisted" ? t("result.claimed.unlisted") : ""),
        fact2(t("result.detected"), top?.display_name || top?.model || "—", false, top?.model && top?.display_name ? top.model : ""),
        fact2(
          t("result.confidence"),
          probability === null ? t("result.rankOnly") : fmtPct(probability),
          true,
          probability !== null && probability < 0.75 ? t("result.lowConfidence") : ""
        ),
        fact2(t("result.validSamples"), round ? `${(round.samples || []).filter((s) => s && (s.state === "done" || s.state === "capped")).length}/${(round.samples || []).length || 3}` : `${valid}/${total}`, true),
        fact2(
          t("result.route"),
          `${apiLabel(run.api || run.config?.api)} · ${clientLabel(run.client || run.config?.client)}`,
          false,
          run.target?.route === "gateway" ? [t("kind.gateway"), run.routeCheck ? t(`result.routeCheck.${run.routeCheck.status}`) : ""].filter(Boolean).join(" · ") : run.target?.route === "direct" ? t("kind.key") : ""
        ),
        fact2(t("result.bank"), run.bank?.builtAt ? fmtDate(run.bank.builtAt) : "—", true, run.bank?.sdkVersion ? `SDK ${run.bank.sdkVersion}` : "")
      );
      add(body, facts2);
      if (probability !== null && probability < 0.75 && verdict?.cause !== "route-mismatch") {
        add(body, h("div", { class: "note warn" }, icon("warn", 14), h("span", { text: t("result.lowConfidence.note") })));
      }
      const original = run.routeCheck?.status === "mismatch" ? run.routeCheck.original : null;
      if (original) {
        add(body, h("div", { class: "note warn" }, icon("warn", 14), h("span", { text: t("result.routeCheck.original", {
          top: original.top || "—",
          pct: original.probability === null || original.probability === void 0 ? "—" : fmtPct(original.probability)
        }) })));
      }
      add(body, rankingList(analysis, { verdict, expanded, onToggle: (next) => {
        expanded = next;
        paint();
      } }));
      add(body, h("p", { class: "disclaimer", text: t("result.disclaimer") }));
    }
    function fact2(label, value, mono, sub) {
      return h("div", { class: "fact" }, h("span", { class: "label", text: label }), h("b", { class: mono ? "mono" : "", text: value }), sub ? h("span", { class: "small faint", text: sub }) : null);
    }
    el.update = (next, { revealNew = false } = {}) => {
      const changedRun = next?.id !== run?.id;
      const stage = resultStage(next);
      const reveal = stage && (changedRun ? revealNew : stage !== resultStage(run));
      if (changedRun) {
        tab = "all";
        expanded = false;
      }
      run = next || null;
      paint();
      if (reveal) requestAnimationFrame(() => {
        if (!el.isConnected || run?.id !== next.id || resultStage(run) !== stage) return;
        glideTo(el);
        onReveal?.(run);
      });
    };
    el.refresh = () => {
      lastKey = "";
      paint();
    };
    paint();
    return el;
  }

  // page/ui/views/detect.js
  var draft = {
    inited: false,
    targets: [],
    presetId: "",
    config: { ...DEFAULT_CONFIG },
    challenges: [],
    promptEdits: /* @__PURE__ */ new Map(),
    loadingPrompts: false,
    dispatching: false,
    pendingSlots: /* @__PURE__ */ new Set(),
    batch: null,
    // { batchId, runIds, revealSelected, revealed: Set<runId> 已经滚到过结果的检测 }
    // 从看板发起的体检：[{ batchId, name, n, runIds }]，按发起先后。体检还在跑时再发起一个，接在同一张目标表的后面；
    // 每个体检在目标表上方各有一条提示。此时“开始检测”重测这些体检目标，全部退出后才回到上面的检测目标。
    checkups: [],
    sharePrompts: true,
    // 多个目标时是否共用同一组提示词
    dismissed: /* @__PURE__ */ new Set(),
    // 退出体检时丢下的批次：它们停下来之前还算“在跑”，不要再接回来
    scrollToActions: false,
    // 从看板 / 定时交过来时：进入检测页后滚到操作栏
    skipped: [],
    // 上一次开始时被跳过的路由组成员：[{ groupId, ref, reason }]
    selected: null,
    round: null,
    // null = 跟随最新一轮
    folded: false
    // 配置面板是否收起
  };
  var findProvider = (id) => state.providers.find((p) => p.id === id || id && p.magpieId === id) || null;
  function defaultTarget(providerId, model) {
    const provider = findProvider(providerId) || state.providers.find((p) => !p.off) || state.providers[0] || null;
    return { providerId: provider?.id || "", keyId: "", model: model ?? provider?.models?.[0]?.id ?? "" };
  }
  var isGroupTarget = (target) => target?.kind === "group";
  function defaultGroupTarget(groupId, onlyRef) {
    const group = groupById(groupId) || state.groups.find((item) => !item.off) || state.groups[0] || null;
    const refs = (group?.members || []).filter((member) => memberUsable(member) && (onlyRef ? member.ref === onlyRef : !member.off)).map((member) => member.ref);
    return { kind: "group", groupId: group?.id || "", refs };
  }
  function initDraft() {
    if (draft.inited) return;
    draft.inited = true;
    const preset = presetById(state.settings.defaultPresetId) || state.presets[0] || null;
    draft.presetId = preset?.id || "";
    draft.config = normalizeConfig(preset?.config);
    draft.targets = [defaultTarget(state.params.provider)];
    adoptActive();
  }
  function adoptActive() {
    if (draft.batch) return;
    const active2 = [...state.runs.values()].filter((run) => isActive(run) && !draft.dismissed.has(run.batchId || run.id));
    if (!active2.length) return;
    const batchOf = (run) => run.batchId || run.id;
    const newest = active2.reduce((a, b) => (b.createdAt || 0) > (a.createdAt || 0) ? b : a);
    const members = (id) => active2.filter((run) => batchOf(run) === id);
    const first = members(batchOf(newest));
    const checkup = checkupOf(first, batchOf(newest));
    if (!checkup) {
      draft.batch = { batchId: batchOf(newest), runIds: first.map((run) => run.id), revealed: /* @__PURE__ */ new Set() };
      draft.checkups = [];
    } else {
      const ids = [...new Set(active2.map(batchOf))];
      const checkups = ids.map((id) => checkupOf(members(id), id)).filter(Boolean).sort((a, b) => a.createdAt - b.createdAt);
      draft.checkups = checkups;
      draft.batch = { batchId: checkups[0].batchId, runIds: checkups.flatMap((item) => item.runIds), revealed: /* @__PURE__ */ new Set() };
    }
    draft.selected = draft.batch.runIds[0];
    draft.round = null;
  }
  function checkupOf(runs, batchId) {
    if (!runs.length || !runs.every((run) => run.origin === "checkup")) return null;
    const first = runs[0];
    const name = first.group?.name || groupById(first.group?.id)?.name || first.target?.providerName || providerById(first.target?.providerId)?.name || "";
    return {
      batchId: batchId || first.batchId || first.id,
      name,
      n: runs.length,
      runIds: runs.map((run) => run.id),
      createdAt: Math.min(...runs.map((run) => Number(run.createdAt) || 0))
    };
  }
  function adoptBatch(runs, batchId, { openDetect = false, append: append2 } = {}) {
    const list = (runs || []).filter((run) => run && run.id);
    if (!list.length) return;
    for (const run of list) if (!state.runs.has(run.id)) setRun(run);
    const id = batchId || list[0].batchId || list[0].id;
    const checkup = checkupOf(list, id);
    const stillRunning = () => draft.checkups.some((item) => item.runIds.some((runId) => isActive(state.runs.get(runId))));
    const join = Boolean(checkup) && Boolean(draft.batch) && draft.checkups.length > 0 && (append2 ?? stillRunning());
    if (join) {
      draft.checkups = [...draft.checkups.filter((item) => item.batchId !== id), checkup];
      draft.batch.runIds = [...draft.batch.runIds.filter((runId) => !checkup.runIds.includes(runId)), ...checkup.runIds];
    } else {
      draft.batch = { batchId: id, runIds: list.map((run) => run.id), revealSelected: true, revealed: /* @__PURE__ */ new Set() };
      draft.checkups = checkup ? [checkup] : [];
      draft.promptEdits = /* @__PURE__ */ new Map();
      draft.selected = list[0].id;
      draft.round = null;
    }
    if (openDetect) {
      draft.scrollToActions = true;
      location.hash = "#/detect";
    }
  }
  function prefillTarget(providerId, model, keyId) {
    initDraft();
    draft.targets = [defaultTarget(providerId, model || void 0)];
    if (keyId) draft.targets[0].keyId = keyId;
    draft.selected = null;
    draft.batch = null;
    draft.checkups = [];
  }
  function prefillGroup(groupId, memberRef) {
    initDraft();
    if (!groupById(groupId)) return;
    draft.targets = [defaultGroupTarget(groupId, memberRef || void 0)];
    draft.selected = null;
    draft.batch = null;
    draft.checkups = [];
  }
  function diff(config, base) {
    const out = {};
    for (const key of Object.keys(config)) if (config[key] !== base[key]) out[key] = config[key];
    return out;
  }
  function configPatch() {
    const preset = presetById(draft.presetId);
    if (!preset) return { ...draft.config };
    return diff(draft.config, { ...DEFAULT_CONFIG, effort: "", ...preset.config });
  }
  var isDirty = () => {
    const preset = presetById(draft.presetId);
    return Boolean(preset) && Object.keys(diff(draft.config, normalizeConfig(preset.config))).length > 0;
  };
  function currentRound(run) {
    const rounds = run?.rounds || [];
    let at = 0;
    rounds.forEach((round, index) => {
      if ((round.samples || []).some(Boolean)) at = index;
    });
    return at;
  }
  function mount2(root, route2) {
    initDraft();
    const wantProvider = route2.query.get("provider");
    const wantGroup = route2.query.get("group");
    if (wantGroup) {
      prefillGroup(wantGroup, route2.query.get("member") || void 0);
      history.replaceState(null, "", "#/detect");
    } else if (wantProvider) {
      prefillTarget(wantProvider, route2.query.get("model") || void 0, route2.query.get("key") || void 0);
      history.replaceState(null, "", "#/detect");
    }
    adoptActive();
    const offs = [];
    const run = () => draft.selected ? state.runs.get(draft.selected) || null : null;
    const batchRuns = () => draft.batch ? draft.batch.runIds.map((id) => state.runs.get(id)).filter(Boolean) : [];
    const running = () => batchRuns().some(isActive);
    const roundOf = (current2) => draft.round ?? currentRound(current2);
    const promptKey = (current2, round) => `${current2.id}:${round}`;
    const slotKey = (current2, round, index) => `${current2?.id || "draft"}:${round}:${index}`;
    const processing = (current2, round, index) => Boolean(isActive(current2) && (!current2.rounds?.[round] || isLiveStatus(sampleStatus(current2.rounds[round].samples?.[index]))));
    const slots = [0, 1, 2];
    function canEdit(index = null, current2 = run(), round = roundOf(current2)) {
      return !draft.dispatching && !draft.loadingPrompts && !state.engineError && (index === null ? slots : [index]).every((slot) => !processing(current2, round, slot) && !draft.pendingSlots.has(slotKey(current2, round, slot)));
    }
    function shownPrompts(current2, round) {
      const originals = current2?.rounds?.[round]?.challenges || draft.challenges;
      const edits = current2 && draft.promptEdits.get(promptKey(current2, round));
      return [0, 1, 2].map((index) => edits?.[index] ?? originals[index] ?? null);
    }
    const targetRows = h("div", { class: "stack" });
    const targetNote = h("div", {});
    const syncInfo = h("span", { class: "small faint" });
    const syncBtn = button(t("detect.sync"), { icon: "refresh", sm: true, onClick: async () => {
      const result2 = await api.syncProviders();
      if (!applyProviders(result2)) emit("providers");
      toast(t("detect.synced", { a: result2?.added ?? 0, u: result2?.updated ?? 0, r: result2?.removed ?? 0 }), "ok");
    } });
    const addBtn = button(t("detect.addTarget"), { icon: "plus", sm: true, variant: "ghost", onClick: () => {
      const last = draft.targets[draft.targets.length - 1];
      draft.targets.push(defaultTarget(last?.providerId));
      renderTargets();
    } });
    const shareToggle = toggle({ label: t("detect.sharePrompts"), hint: t("detect.sharePrompts.hint"), checked: draft.sharePrompts, onChange: (value) => {
      draft.sharePrompts = value;
    } });
    shareToggle.classList.add("share-toggle");
    const targetCount2 = () => draft.targets.reduce((n, target) => n + (isGroupTarget(target) ? target.refs.length : target.keyId === KEY_EACH ? (providerById(target.providerId)?.keys || []).filter((key) => key.account).length : 1), 0);
    const paintShare = () => {
      shareToggle.hidden = targetCount2() < 2;
    };
    const targetPanel2 = h(
      "section",
      { class: "panel", "aria-label": t("detect.target") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("detect.target") }), h("span", { class: "grow" }), syncInfo, syncBtn),
      h("div", { class: "panel-body" }, targetRows, h("div", { class: "row wrap" }, addBtn), shareToggle, targetNote)
    );
    let groupEstimates = [];
    const targetModels = () => draft.targets.flatMap((target) => {
      if (!isGroupTarget(target)) return target.model ? [target.model] : [];
      return (groupById(target.groupId)?.members || []).filter((member) => target.refs.includes(member.ref)).map((member) => member.model).filter(Boolean);
    });
    let formReady = false;
    const refreshEffort = () => {
      if (formReady) form.refresh();
    };
    function renderTargets() {
      const stamps = state.providers.map((p) => p.syncedAt).filter(Boolean);
      syncInfo.textContent = stamps.length ? t("detect.lastSync", { when: relTime(Math.max(...stamps.map(Number).filter(Number.isFinite), 0) || stamps[0]) }) : "";
      groupEstimates = [];
      if (!state.providers.length && !state.groups.length) {
        mount(targetRows, empty(t("detect.noProviders"), h(
          "div",
          { class: "row" },
          h("a", { class: "btn", href: "#/settings/providers" }, h("span", { text: t("detect.addProvider") }))
        )));
        addBtn.hidden = true;
        targetNote.replaceChildren();
        paintActions();
        return;
      }
      addBtn.hidden = false;
      draft.targets = draft.targets.map((target) => {
        if (isGroupTarget(target)) {
          const group = groupById(target.groupId);
          if (!group) return state.groups.length ? defaultGroupTarget() : defaultTarget();
          const usable = new Set(group.members.filter(memberUsable).map((member) => member.ref));
          target.refs = target.refs.filter((ref) => usable.has(ref));
          return target;
        }
        return providerById(target.providerId) ? target : state.providers.length ? defaultTarget() : defaultGroupTarget();
      });
      mount(targetRows, draft.targets.map((target, index) => targetBlock(target, index)));
      refreshEffort();
      const hits = draft.targets.reduce((n, target) => n + (isGroupTarget(target) ? 0 : overridesFor(state.overrides, target.providerId, target.model).length), 0);
      mount(targetNote, hits ? h("p", { class: "note" }, t("detect.overrideNote", { n: hits }), " ", h("a", { href: "#/settings/presets", text: t("detect.overrideLink") })) : null);
      paintShare();
      paintActions();
    }
    function targetBlock(target, index) {
      const group = isGroupTarget(target);
      const typeField = state.groups.length && state.providers.length ? field(t("detect.targetType"), segmented({
        value: group ? "group" : "provider",
        options: [{ value: "provider", label: t("detect.provider") }, { value: "group", label: t("group.term") }],
        onChange: (value) => {
          draft.targets[index] = value === "group" ? defaultGroupTarget() : defaultTarget();
          renderTargets();
        }
      })) : null;
      typeField?.classList.add("type");
      const removeBtn = draft.targets.length > 1 ? button("", { icon: "x", sm: true, variant: "ghost", title: t("detect.removeTarget"), onClick: () => {
        draft.targets.splice(index, 1);
        renderTargets();
      } }) : null;
      return group ? groupBlock(target, index, typeField, removeBtn) : providerBlock(target, typeField, removeBtn);
    }
    function providerBlock(target, typeField, removeBtn) {
      const provider = providerById(target.providerId);
      const gateway = provider?.kind === "gateway";
      const keyBox = keyControl({ provider, value: target.keyId, each: true, onChange: (id) => {
        target.keyId = id;
        paintShare();
      } });
      const providerBox = combobox({
        value: target.providerId,
        placeholder: t("detect.pickProvider"),
        emptyText: t("detect.noMatch"),
        options: () => [...state.providers.map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          // “已停用”只可能是手动添加的供应商自己的开关：magpie 里停用的供应商服务端已经不列出来了。
          chips: [{ text: t(p.kind === "gateway" ? "kind.gateway" : "kind.key"), cls: p.kind === "gateway" ? "" : "accent" }, p.off && p.source === "manual" ? { text: t("common.off"), cls: "off" } : null].filter(Boolean)
        })), ...grayOffProviders().map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          disabled: true,
          chips: [{ text: t("provider.hidden"), cls: "off" }]
        }))],
        onChange: (id) => {
          const next = providerById(id);
          target.providerId = id;
          target.keyId = "";
          target.model = next?.models?.[0]?.id || "";
          renderTargets();
        }
      });
      const modelBox = combobox({
        value: target.model,
        free: true,
        mono: true,
        placeholder: t("detect.pickModel"),
        emptyText: t("detect.noModels"),
        options: () => (providerById(target.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id, sub: m.name && m.name !== m.id ? m.name : "" })),
        onChange: (id) => {
          target.model = id;
          renderTargets();
        }
      });
      const modelField = field(t("detect.model"), modelBox, gateway ? t("detect.gatewayHint") : "");
      modelField.classList.add("wide");
      return h("div", { class: "target" }, h(
        "div",
        { class: "target-row" },
        typeField,
        field(t("detect.provider"), providerBox),
        keyBox.el ? field(t(gateway ? "detect.account" : "detect.key"), keyBox.el) : null,
        modelField,
        removeBtn
      ));
    }
    function groupBlock(target, index, typeField, removeBtn) {
      const group = groupById(target.groupId);
      const picker = select({
        aria: t("group.pick"),
        value: target.groupId,
        options: state.groups.map((item) => ({ value: item.id, label: item.off ? `${groupLabel(item)}（${t("group.off")}）` : groupLabel(item) })),
        onChange: (id) => {
          draft.targets[index] = defaultGroupTarget(id);
          renderTargets();
        }
      });
      const pickerField = field(t("group.term"), picker);
      pickerField.classList.add("wide");
      const estimate = h("p", { class: "note mono" });
      const paintEstimate = () => {
        const rounds = draft.config.rounds || 1;
        estimate.textContent = target.refs.length ? t("group.estimate", { n: target.refs.length, rounds, total: target.refs.length * rounds * 3 }) : t("group.needMember");
      };
      groupEstimates.push(paintEstimate);
      const members = h("div", { class: "member-list", role: "group", "aria-label": t("group.members") }, (group?.members || []).map((member) => {
        const usable = memberUsable(member);
        const box = h("input", { type: "checkbox", class: "check", checked: usable && target.refs.includes(member.ref), disabled: !usable });
        box.addEventListener("change", () => {
          target.refs = box.checked ? [.../* @__PURE__ */ new Set([...target.refs, member.ref])] : target.refs.filter((ref) => ref !== member.ref);
          paintEstimate();
          paintShare();
          paintActions();
          refreshEffort();
        });
        return h(
          "label",
          { class: `member-row${member.off ? " off" : ""}${usable ? "" : " disabled"}` },
          box,
          h("span", { class: "name ellipsis", text: member.providerName || member.providerId || "?" }),
          h("span", { class: "mono ellipsis grow", text: member.model }),
          h("span", { class: "mono faint nowrap", text: member.keyHint || t("group.keyAuto") }),
          member.off ? h("span", { class: "chip off", text: t("group.memberOff") }) : null,
          usable ? null : h("span", { class: "chip off", text: memberWhyNot(member) })
        );
      }));
      paintEstimate();
      return h(
        "div",
        { class: "target" },
        h("div", { class: "target-row" }, typeField, pickerField, removeBtn),
        h("div", { class: "target-extra" }, members, h("p", { class: "note", text: t("group.explain") }), estimate)
      );
    }
    const dirtyChip = h("span", { class: "chip", text: t("detect.modified"), hidden: true });
    const presetSlot = h("div", { class: "grow" });
    const form = configForm({
      value: draft.config,
      models: targetModels,
      onChange: (next) => {
        draft.config = next;
        dirtyChip.hidden = !isDirty();
        paintFold();
        for (const repaint of groupEstimates) repaint();
      }
    });
    formReady = true;
    function renderPresetPicker() {
      const options = state.presets.map((p) => ({ value: p.id, label: presetName(p.name) }));
      if (!presetById(draft.presetId)) options.unshift({ value: "", label: t("detect.customConfig") });
      mount(presetSlot, select({
        aria: t("detect.preset"),
        value: presetById(draft.presetId) ? draft.presetId : "",
        options,
        onChange: (id) => {
          const preset = presetById(id);
          if (!preset) return;
          draft.presetId = id;
          draft.config = normalizeConfig(preset.config);
          form.set(draft.config);
          dirtyChip.hidden = true;
          renderPresetPicker();
          paintFold();
        }
      }));
      dirtyChip.hidden = !isDirty();
    }
    const saveAsBtn = button(t("detect.saveAs"), { sm: true, variant: "ghost", onClick: async () => {
      const name = await promptDialog({ title: t("detect.saveAs"), label: t("preset.name"), placeholder: t("preset.name.placeholder") });
      if (!name) return;
      const created = await api.createPreset({ name, config: draft.config });
      const preset = created?.preset || created;
      if (preset?.id) {
        upsert(state.presets, preset);
        draft.presetId = preset.id;
        emit("presets");
        toast(t("preset.saved"), "ok");
      }
    } });
    const configBody2 = h("div", { class: "panel-body" }, form);
    const configSummaryEl = h("div", { class: "cfg-summary" });
    const foldBtn = button(t("common.collapse"), { sm: true, variant: "ghost", icon: "down", cls: "fold", onClick: () => {
      draft.folded = !draft.folded;
      paintFold();
    } });
    function paintFold() {
      configBody2.hidden = draft.folded;
      configSummaryEl.hidden = !draft.folded;
      configSummaryEl.textContent = configSummary(draft.config);
      foldBtn.setAttribute("aria-expanded", draft.folded ? "false" : "true");
      foldBtn.querySelector("span").textContent = draft.folded ? t("common.expand") : t("common.collapse");
    }
    presetSlot.className = "";
    const configPanel2 = h(
      "section",
      { class: "panel", "aria-label": t("detect.config") },
      h(
        "div",
        { class: "panel-head wrap" },
        h("h2", { class: "panel-title", text: t("detect.config") }),
        presetSlot,
        dirtyChip,
        h("span", { class: "grow" }),
        saveAsBtn,
        h("a", { class: "btn btn-ghost btn-sm", href: "#/settings/presets", text: t("detect.managePresets") }),
        foldBtn
      ),
      configSummaryEl,
      configBody2
    );
    const progress = h("span", { class: "progress", role: "status" });
    const startBtn = button(t("detect.start"), { variant: "primary", icon: "play", onClick: () => start() });
    const shuffleBtn = button(t("detect.shuffle"), { icon: "refresh", onClick: () => replacePrompts() });
    const stoppedRuns = () => running() ? [] : batchRuns().filter((item) => item.status === "cancelled");
    let stopMode = "";
    const stopBtn = button(t("detect.stop"), { icon: "stop", onClick: async () => {
      const resume = stopMode === "resume";
      const list = resume ? stoppedRuns() : batchRuns().filter(isActive);
      if (resume && draft.batch) draft.batch.revealSelected = !draft.batch.revealed?.has(draft.selected);
      const results = await Promise.allSettled(list.map((item) => resume ? api.resumeRun(item.id) : api.cancelRun(item.id)));
      for (const [index, result2] of results.entries()) {
        if (result2.status === "fulfilled" && result2.value?.id && state.runs.get(result2.value.id) === list[index]) setRun(result2.value);
        else if (result2.status === "rejected") toastError(result2.reason);
      }
      paintActions();
    } });
    function paintStop() {
      const mode = !running() && stoppedRuns().length ? "resume" : "stop";
      stopBtn.disabled = mode === "stop" && !running();
      if (mode === stopMode) return;
      stopMode = mode;
      stopBtn.replaceChildren(icon(mode === "resume" ? "play" : "stop", 16), h("span", { text: t(mode === "resume" ? "detect.resume" : "detect.stop") }));
    }
    const actionbar = h("div", { class: "actionbar" }, startBtn, shuffleBtn, stopBtn, progress);
    async function exitCheckup(batchId) {
      const checkup = draft.checkups.find((item) => item.batchId === batchId);
      if (!checkup) return;
      const active2 = checkup.runIds.map((id) => state.runs.get(id)).filter((item) => item && isActive(item));
      const results = await Promise.allSettled(active2.map((item) => api.cancelRun(item.id)));
      for (const result2 of results) if (result2.status === "rejected") toastError(result2.reason);
      draft.dismissed.add(batchId);
      draft.checkups = draft.checkups.filter((item) => item.batchId !== batchId);
      if (draft.checkups.length && draft.batch) {
        draft.batch.runIds = draft.batch.runIds.filter((id) => !checkup.runIds.includes(id));
        if (!draft.batch.runIds.includes(draft.selected)) {
          draft.selected = draft.batch.runIds[0] || null;
          draft.round = null;
        }
        paintAll();
        return;
      }
      draft.batch = null;
      draft.selected = null;
      draft.round = null;
      draft.promptEdits = /* @__PURE__ */ new Map();
      paintCheckup();
      paintAll();
      if (!state.engineError) replacePrompts();
    }
    const checkupStrips = h("div", { class: "checkup-strips", hidden: true });
    const stripEls = /* @__PURE__ */ new Map();
    function paintCheckup() {
      const list = draft.checkups;
      checkupStrips.hidden = !list.length;
      for (const id of [...stripEls.keys()]) if (!list.some((item) => item.batchId === id)) stripEls.delete(id);
      const els = list.map((item) => {
        let strip = stripEls.get(item.batchId);
        if (!strip) {
          const text = h("span", { class: "grow" });
          const el = h(
            "div",
            { class: "banner-line checkup-strip", role: "status" },
            icon("board", 14),
            text,
            button(t("checkup.exit"), { sm: true, variant: "ghost", cls: "text-btn", onClick: () => exitCheckup(item.batchId) })
          );
          strip = { el, text, key: "" };
          stripEls.set(item.batchId, strip);
        }
        const key = `${item.n}~${item.name}`;
        if (strip.key !== key) {
          strip.key = key;
          strip.text.replaceChildren(
            h("span", { text: t("checkup.active", { n: item.n }) }),
            item.name ? h("span", { class: "faint", text: ` · ${item.name}` }) : null
          );
        }
        return strip.el;
      });
      const current2 = [...checkupStrips.children];
      if (current2.length !== els.length || current2.some((el, index) => el !== els[index])) checkupStrips.replaceChildren(...els);
    }
    const engineBanner = state.engineError ? h("div", { class: "banner-line error", role: "alert" }, icon("warn", 14), h("span", { class: "grow" }, t("detect.engineDown"), " ", h("span", { class: "mono small", text: state.engineError }))) : null;
    function paintActions() {
      const busy = running();
      const ready = draft.targets.length > 0 && draft.targets.every((target) => isGroupTarget(target) ? target.groupId && target.refs.length > 0 : target.providerId && target.model);
      startBtn.disabled = !ready || !canEdit() || batchRuns().some((item) => isActive(item) && item.id !== draft.selected);
      shuffleBtn.disabled = !canEdit();
      paintStop();
      paintCheckup();
      for (const card of cards) card.refreshActions();
      const list = batchRuns();
      const current2 = run();
      if (!current2) {
        progress.textContent = "";
      } else if (list.length > 1) {
        const done = list.filter((item) => !isActive(item) && item.status !== "cancelled").length;
        const text = t("detect.progress.batch", { done, n: list.length });
        progress.textContent = stoppedRuns().length ? `${t("run.status.cancelled")} · ${text}` : text;
      } else if (isActive(current2)) {
        const { valid, total } = validSamples(current2);
        const rounds = current2.config?.rounds || current2.rounds?.length || 1;
        progress.textContent = t("detect.progress.run", { r: currentRound(current2) + 1, n: rounds, valid, total: Math.max(total, rounds * 3) });
      } else {
        progress.textContent = t(`run.status.${current2.status}`);
      }
    }
    async function restartCheckup() {
      const plans = draft.checkups.map((checkup) => {
        const list = checkup.runIds.map((id) => state.runs.get(id)).filter(Boolean);
        return {
          name: checkup.name,
          targets: list.map((item) => ({ providerId: item.target.providerId, model: item.target.model, ...item.target.keyId ? { keyId: item.target.keyId } : {} })),
          presetId: list.find((item) => item.presetId)?.presetId
        };
      }).filter((plan) => plan.targets.length);
      draft.dispatching = true;
      paintActions();
      try {
        let started = 0;
        for (const plan of plans) {
          const result2 = await api.startRuns({ targets: plan.targets, origin: "checkup", ...plan.presetId ? { presetId: plan.presetId } : {} });
          const runs = result2?.runs || [];
          if (!runs.length) continue;
          adoptBatch(runs, result2.batchId, { append: started > 0 });
          const added = draft.checkups[draft.checkups.length - 1];
          if (added && plan.name) added.name = plan.name;
          started++;
        }
        if (!started) throw new Error(t("detect.startFailed"));
      } finally {
        draft.dispatching = false;
        emit("prompts");
      }
      paintAll();
    }
    async function start(sampleIndex = null) {
      if (!canEdit(sampleIndex)) return;
      if (draft.checkups.length && sampleIndex === null && batchRuns().length) return restartCheckup();
      const targets = [];
      for (const target of draft.targets) {
        if (isGroupTarget(target)) {
          if (!target.groupId || !target.refs.length) continue;
          const includeOff = (groupById(target.groupId)?.members || []).some((member) => member.off && target.refs.includes(member.ref));
          targets.push({ groupId: target.groupId, members: [...target.refs], ...includeOff ? { includeOff: true } : {} });
        } else if (target.providerId && target.model) {
          if (target.keyId === KEY_EACH) {
            for (const key of (providerById(target.providerId)?.keys || []).filter((item) => item.account)) targets.push({ providerId: target.providerId, model: target.model, keyId: key.id });
          } else targets.push({ providerId: target.providerId, model: target.model, ...target.keyId ? { keyId: target.keyId } : {} });
        }
      }
      if (!targets.length) {
        toast(t("detect.needTarget"), "error");
        return;
      }
      const body = { targets, config: configPatch(), origin: "manual" };
      if (!draft.sharePrompts && targetCount2() > 1) body.sharePrompts = false;
      if (sampleIndex !== null) body.sampleIndex = sampleIndex;
      if (presetById(draft.presetId)) body.presetId = draft.presetId;
      else body.config = { ...draft.config };
      const prompts = shownPrompts(run(), roundOf(run()));
      if (prompts.every(Boolean)) body.challenges = prompts;
      draft.dispatching = true;
      paintActions();
      try {
        const result2 = await api.startRuns(body);
        const runs = result2?.runs || [];
        draft.skipped = Array.isArray(result2?.skipped) ? result2.skipped : [];
        paintSkipped();
        if (!runs.length) throw new Error(t("detect.startFailed"));
        draft.challenges = body.challenges || [];
        adoptBatch(runs, result2.batchId);
      } finally {
        draft.dispatching = false;
        emit("prompts");
      }
      draft.folded = true;
      paintFold();
      paintAll();
      if (isActive(run())) cardsEl.scrollIntoView({ block: "nearest", behavior: "auto" });
    }
    const batchBody = h("tbody", {});
    const batchPanel = h(
      "section",
      { class: "table-wrap batch", hidden: true, "aria-label": t("detect.batch") },
      h(
        "table",
        { class: "tbl" },
        h("thead", {}, h("tr", {}, h("th", { text: t("col.target") }), h("th", { text: t("col.status") }), h("th", { class: "num", text: t("col.validSamples") }), h("th", { text: t("col.verdict") }), h("th", { text: t("col.top") }))),
        batchBody
      )
    );
    const skipNotice = h("div", {});
    function paintSkipped() {
      if (!draft.skipped.length) {
        skipNotice.replaceChildren();
        return;
      }
      const lines = draft.skipped.map((item) => {
        const group = groupById(item.groupId);
        const member = group?.members.find((entry) => entry.ref === item.ref);
        return `${group?.name || item.groupId} · ${member ? memberLabel(member) : item.ref}（${skipReason(item.reason)}）`;
      });
      mount(skipNotice, h(
        "div",
        { class: "banner-line", role: "status", style: "align-items:flex-start" },
        icon("warn", 14),
        h(
          "div",
          { class: "grow stack gap-4" },
          h("span", { text: t("group.skipped", { n: draft.skipped.length }) }),
          lines.map((line) => h("span", { class: "mono small muted", text: line }))
        ),
        button("", { icon: "x", sm: true, variant: "ghost", title: t("common.close"), onClick: () => {
          draft.skipped = [];
          paintSkipped();
        } })
      ));
    }
    const batchRows = /* @__PURE__ */ new Map();
    let batchLayout = "";
    function paintBatch() {
      const arrange = (runs) => [...runs.filter((item) => !item.group?.id), ...runs.filter((item) => item.group?.id)];
      const all = batchRuns();
      const list = draft.checkups.length > 1 ? draft.checkups.flatMap((checkup) => arrange(checkup.runIds.map((id) => state.runs.get(id)).filter(Boolean))) : arrange(all);
      batchPanel.hidden = list.length < 2;
      if (list.length < 2) {
        batchRows.clear();
        batchLayout = "";
        batchBody.replaceChildren();
        return;
      }
      const layout = list.map((item) => `${item.group?.id || ""}/${item.id}`).join("|");
      for (const item of list) {
        let row = batchRows.get(item.id);
        if (!row) batchRows.set(item.id, row = batchRow(item.id));
        row.update(item);
      }
      if (layout === batchLayout) return;
      batchLayout = layout;
      const keep = new Set(list.map((item) => item.id));
      for (const id of [...batchRows.keys()]) if (!keep.has(id)) batchRows.delete(id);
      let lastGroup = null;
      mount(batchBody, list.flatMap((item) => {
        const out = [];
        const groupId = item.group?.id || null;
        if (groupId && groupId !== lastGroup) {
          const group = groupById(groupId);
          out.push(h("tr", { class: "batch-group" }, h("td", { colSpan: 5, text: [t("group.heading", { name: item.group.name || group?.name || groupId }), routingLabel(group?.routing)].filter(Boolean).join(" · ") })));
        }
        lastGroup = groupId;
        out.push(batchRows.get(item.id).el);
        return out;
      }));
    }
    function batchRow(id) {
      const cells = [0, 1, 2, 3, 4].map((index) => h("td", index === 2 ? { class: "num" } : {}));
      const el = h("tr", { class: "clickable", tabIndex: 0, "aria-selected": "false" }, cells);
      const last = ["", "", "", "", ""];
      const set = (index, key, build) => {
        if (last[index] === key) return;
        last[index] = key;
        const next = build();
        if (typeof next === "string") cells[index].textContent = next;
        else cells[index].replaceChildren(next);
      };
      const update = (item) => {
        el.setAttribute("aria-selected", item.id === draft.selected ? "true" : "false");
        const { valid, total } = validSamples(item);
        const liveCount = (item.rounds || []).flatMap((r) => r.samples || []).filter((s) => s && isLiveStatus(sampleStatus(s))).reduce((n, s) => n + (s.count || 0), 0);
        const keyLabel2 = runKeyLabel(item) || (item.group ? t("group.keyAuto") : "");
        set(0, [item.target?.providerName, item.target?.model, keyLabel2].join("~"), () => h(
          "span",
          {},
          h("span", { text: item.target?.providerName || "" }),
          h("span", { class: "faint", text: " · " }),
          h("span", { class: "mono", text: item.target?.model || "" }),
          keyLabel2 ? h("span", { class: "mono small faint", text: `  ${keyLabel2}` }) : null
        ));
        set(1, item.status, () => statusBadge(item.status, t(`run.status.${item.status}`)));
        set(2, `${valid}/${total}${liveCount ? ` · ${liveCount}` : ""}`, () => `${valid}/${total}${liveCount ? ` · ${liveCount}` : ""}`);
        const issue = Boolean(protocolIssueOf(item));
        set(3, [item.verdict?.verdict, item.verdict?.label, issue].join("~"), () => item.verdict?.verdict ? verdictBadge(item.verdict.verdict, issue ? t("result.protocolBadge") : item.verdict.label) : h("span", { class: "faint", text: "—" }));
        const top = item.verdict?.top;
        const pct2 = item.verdict?.probability !== null && item.verdict?.probability !== void 0 ? `  ${fmtPct(item.verdict.probability)}` : "";
        set(4, top ? `${top.display_name || top.model}~${pct2}` : "-", () => top ? h("span", {}, top.display_name || top.model, h("span", { class: "mono faint", text: pct2 })) : h("span", { class: "faint", text: "—" }));
      };
      const pick = () => {
        if (draft.selected === id) return;
        draft.selected = id;
        draft.batch.revealSelected = !draft.batch.revealed?.has(id);
        draft.round = null;
        paintAll();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          pick();
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          const rows = [...batchBody.querySelectorAll("tr.clickable")];
          const next = rows[rows.indexOf(el) + (event.key === "ArrowDown" ? 1 : -1)];
          if (!next) return;
          event.preventDefault();
          next.focus({ preventScroll: false });
          next.click();
        }
      });
      return { el, update };
    }
    const roundSlot = h("div", {});
    let roundCount = 0;
    const actions = {
      canSwap: (index) => canEdit(index) && shownPrompts(run(), roundOf(run())).every(Boolean),
      canResample: (index) => canEdit(index) && (Boolean(run()?.rounds?.[roundOf(run())]) || !startBtn.disabled && shownPrompts(run(), roundOf(run())).every(Boolean)),
      swapPrompt: (index) => replacePrompts(index),
      resample: async (index) => {
        const current2 = run();
        if (!actions.canResample(index)) return;
        const round = roundOf(current2);
        if (!current2?.rounds?.[round]) return start(index);
        const edits = draft.promptEdits.get(promptKey(current2, round));
        const challenge = edits?.[index];
        const key = slotKey(current2, round, index);
        draft.pendingSlots.add(key);
        paintActions();
        try {
          const updated = await api.resample(current2.id, { round, index, ...challenge ? { challenge } : {} });
          if (updated?.id && state.runs.get(current2.id) === current2) setRun(updated);
        } finally {
          draft.pendingSlots.delete(key);
          emit("prompts");
        }
      }
    };
    const wrap = (fn) => (index) => fn(index).catch(toastError);
    actions.swapPrompt = wrap(actions.swapPrompt);
    actions.resample = wrap(actions.resample);
    const cards = [0, 1, 2].map((index) => sampleCard({ index, actions }));
    const cardsEl = h("div", { class: "cards" }, cards);
    const challengeError = h("div", {});
    const result = resultPanel({
      onReveal: (item) => draft.batch?.revealed?.add(item.id),
      onVerify: async (item) => {
        const updated = await api.verify(item.id);
        if (updated?.id) setRun(updated);
      }
    });
    function paintRun() {
      const current2 = run();
      const rounds = current2?.rounds || [];
      const count = current2 ? Math.max(rounds.length, 1) : 0;
      const at = current2 ? Math.min(draft.round ?? currentRound(current2), Math.max(0, rounds.length - 1)) : 0;
      if (count > 1) {
        if (count !== roundCount) {
          mount(roundSlot, tabs({
            label: t("result.rounds"),
            value: at,
            items: rounds.map((_, i) => ({ id: i, label: t("result.round.n", { n: i + 1 }) })),
            onChange: (next) => {
              draft.round = next;
              paintRun();
              paintActions();
            }
          }));
        } else roundSlot.firstChild?.set?.(at);
      } else roundSlot.replaceChildren();
      roundCount = count;
      const round = rounds[at];
      const shown = shownPrompts(current2, at);
      const edits = current2 && draft.promptEdits.get(promptKey(current2, at));
      const unsent = (index) => Boolean(edits?.[index]);
      cards.forEach((card, index) => {
        if (edits?.[index] && edits[index].id === round?.challenges?.[index]?.id) delete edits[index];
        card.update({ challenge: shown[index], sample: unsent(index) ? null : round?.samples?.[index] || null });
      });
      const visible = slots.some(unsent) ? null : current2;
      result.update(visible, { revealNew: draft.batch?.revealSelected });
      if (visible && draft.batch) draft.batch.revealSelected = false;
    }
    async function replacePrompts(index = null, current2 = run()) {
      if (!canEdit(index, current2) || index !== null && !actions.canSwap(index)) return;
      const round = current2 ? roundOf(current2) : 0;
      const edits = draft.promptEdits;
      const shown = shownPrompts(current2, round);
      const key = slotKey(current2, round, index);
      if (index === null) draft.loadingPrompts = true;
      else draft.pendingSlots.add(key);
      paintActions();
      try {
        const list = await requestPrompts(shown, index);
        const latest = current2 ? state.runs.get(current2.id) : run();
        if ((index === null ? slots : [index]).some((slot) => processing(latest, round, slot))) return;
        if (current2) {
          const key2 = promptKey(current2, round);
          const changes = edits.get(key2) || [];
          if (index !== null) changes[index] = list[0];
          edits.set(key2, index === null ? list : changes);
        } else if (index === null) draft.challenges = list;
        else draft.challenges[index] = list[0];
        challengeError.replaceChildren();
      } catch (error) {
        mount(challengeError, h(
          "div",
          { class: "banner-line error", role: "alert" },
          icon("warn", 14),
          h("span", { class: "grow", text: `${t("detect.challengeFailed")}：${error.message || error}` }),
          button(t("common.retry"), { sm: true, onClick: () => replacePrompts(index) })
        ));
      } finally {
        if (index === null) draft.loadingPrompts = false;
        else draft.pendingSlots.delete(key);
        emit("prompts");
      }
    }
    function paintAll() {
      paintBatch();
      paintRun();
      paintActions();
    }
    offs.push(on("run", (item) => {
      if (!draft.batch) {
        adoptActive();
        if (draft.batch) paintAll();
        return;
      }
      if (!draft.batch.runIds.includes(item.id)) {
        paintActions();
        return;
      }
      paintBatch();
      if (item.id === draft.selected) paintRun();
      paintActions();
    }));
    offs.push(on("providers", renderTargets));
    offs.push(on("prompts", paintAll));
    offs.push(on("presets", renderPresetPicker));
    offs.push(on("overrides", renderTargets));
    if (engineBanner) add(root, engineBanner);
    add(
      root,
      h("div", { class: "detect-top" }, targetPanel2, configPanel2),
      actionbar,
      checkupStrips,
      challengeError,
      skipNotice,
      batchPanel,
      roundSlot,
      cardsEl,
      result
    );
    renderTargets();
    renderPresetPicker();
    paintFold();
    paintSkipped();
    paintAll();
    if (!state.engineError && !run() && !shownPrompts(null, 0).every(Boolean)) replacePrompts();
    if (draft.scrollToActions) {
      draft.scrollToActions = false;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (actionbar.isConnected) glideTo(actionbar);
      }));
    }
    return () => {
      for (const off of offs) off();
    };
  }

  // page/ui/views/caps.js
  var caps_exports = {};
  __export(caps_exports, {
    bankName: () => bankName,
    mount: () => mount3
  });

  // page/ui/components/sortlist.js
  function sortable({ ids, move, live }) {
    let drag = null;
    const announce = (text) => {
      if (live) live.textContent = text;
    };
    function moveTo(id, to) {
      const list = ids();
      const from = list.indexOf(id);
      const target = Math.max(0, Math.min(list.length - 1, to));
      if (from < 0 || from === target) return;
      list.splice(target, 0, list.splice(from, 1)[0]);
      move(list, t("prov.order.moved", { n: target + 1 }));
    }
    function place() {
      const d = drag;
      if (!d) return;
      const rect = d.listEl.getBoundingClientRect();
      const last = d.rows.length - 1;
      const min = -d.tops[d.index];
      const max = d.tops[last] + d.heights[last] - (d.tops[d.index] + d.heights[d.index]);
      const offset = Math.max(min, Math.min(max, d.clientY - rect.top - d.grab - d.tops[d.index]));
      d.row.style.transform = `translateY(${offset}px)`;
      const top = d.tops[d.index] + offset;
      const bottom = top + d.heights[d.index];
      let target = d.index;
      for (let i = 0; i < d.rows.length; i++) {
        if (i === d.index) continue;
        const mid = d.tops[i] + d.heights[i] / 2;
        if (i < d.index && top < mid) target = Math.min(target, i);
        if (i > d.index && bottom > mid) target = Math.max(target, i);
      }
      d.target = target;
      d.marker.hidden = target === d.index;
      if (target !== d.index) d.marker.style.top = `${(target < d.index ? d.tops[target] : d.tops[target] + d.heights[target]) - 0.5}px`;
    }
    function tick() {
      const d = drag;
      if (!d) return;
      if (d.scroller) {
        const box = d.scroller.getBoundingClientRect();
        const edge = 56;
        const before = d.scroller.scrollTop;
        if (d.clientY < box.top + edge) d.scroller.scrollTop -= Math.ceil((box.top + edge - d.clientY) / 5);
        else if (d.clientY > box.bottom - edge) d.scroller.scrollTop += Math.ceil((d.clientY - (box.bottom - edge)) / 5);
        if (d.scroller.scrollTop !== before) place();
      }
      d.raf = requestAnimationFrame(tick);
    }
    function endDrag(apply) {
      const d = drag;
      if (!d) return;
      drag = null;
      cancelAnimationFrame(d.raf);
      document.removeEventListener("keydown", d.onKey, true);
      d.row.classList.remove("dragging");
      d.row.style.transform = "";
      d.marker.remove();
      try {
        d.handle.releasePointerCapture(d.pointerId);
      } catch {
      }
      if (apply && d.target !== d.index) {
        const order = [...d.ids];
        order.splice(d.target, 0, order.splice(d.index, 1)[0]);
        const have = new Set(ids());
        const final = order.filter((id) => have.has(id));
        for (const id of have) if (!final.includes(id)) final.push(id);
        move(final, t("prov.order.moved", { n: final.indexOf(d.id) + 1 }));
      } else if (!apply) announce(t("prov.order.cancelled"));
    }
    function startDrag(event, row, handle2, id) {
      if (drag || event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const listEl = row.parentElement;
      const rows = [...listEl.children].filter((el) => el.classList.contains("list-row"));
      const index = rows.indexOf(row);
      const tops = rows.map((el) => el.offsetTop);
      const marker = h("div", { class: "drop-line", hidden: true });
      listEl.append(marker);
      const onKey = (keyEvent) => {
        if (keyEvent.key !== "Escape") return;
        keyEvent.preventDefault();
        keyEvent.stopPropagation();
        endDrag(false);
      };
      drag = {
        id,
        row,
        handle: handle2,
        index,
        target: index,
        rows,
        tops,
        ids: rows.map((el) => el.dataset.id),
        heights: rows.map((el) => el.offsetHeight),
        marker,
        listEl,
        grab: event.clientY - listEl.getBoundingClientRect().top - tops[index],
        clientY: event.clientY,
        scroller: listEl.closest(".view"),
        pointerId: event.pointerId,
        onKey,
        raf: 0
      };
      row.classList.add("dragging");
      try {
        handle2.setPointerCapture(event.pointerId);
      } catch {
      }
      document.addEventListener("keydown", onKey, true);
      handle2.focus();
      drag.raf = requestAnimationFrame(tick);
    }
    function handle(id, row, label) {
      const list = ids();
      const button2 = h("button", {
        type: "button",
        class: "btn btn-ghost btn-icon btn-sm drag-handle",
        dataset: { role: "handle" },
        title: t("prov.order.handle.tip"),
        "aria-label": t("prov.order.handle", { name: label, n: list.indexOf(id) + 1, total: list.length })
      }, icon("grip", 14));
      button2.addEventListener("pointerdown", (event) => startDrag(event, row, button2, id));
      button2.addEventListener("pointermove", (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        drag.clientY = event.clientY;
        place();
      });
      button2.addEventListener("pointerup", (event) => {
        if (drag && event.pointerId === drag.pointerId) endDrag(true);
      });
      button2.addEventListener("pointercancel", () => endDrag(false));
      button2.addEventListener("keydown", (event) => {
        if (drag) return;
        const now = ids();
        const at = now.indexOf(id);
        const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : event.key === "Home" ? 0 : event.key === "End" ? now.length - 1 : null;
        if (to === null) return;
        event.preventDefault();
        moveTo(id, to);
      });
      return button2;
    }
    function menu(id, label) {
      const el = menuButton({
        title: t("prov.order.menu", { name: label }),
        items: () => {
          const now = ids();
          const index = now.indexOf(id);
          const last = now.length - 1;
          return [
            { label: t("prov.order.up"), icon: "up", disabled: index === 0, onSelect: () => moveTo(id, index - 1) },
            { label: t("prov.order.down"), icon: "down", disabled: index === last, onSelect: () => moveTo(id, index + 1) },
            "sep",
            { label: t("prov.order.top"), disabled: index === 0, onSelect: () => moveTo(id, 0) },
            { label: t("prov.order.bottom"), disabled: index === last, onSelect: () => moveTo(id, last) }
          ];
        }
      });
      el.dataset.role = "menu";
      return el;
    }
    return { handle, menu, busy: () => Boolean(drag) };
  }

  // page/ui/components/daterange.js
  var PRESETS = ["today", "24h", "7d", "30d", "all"];
  var HOUR = 36e5;
  var DAY = 24 * HOUR;
  var pad2 = (n) => String(n).padStart(2, "0");
  var isoOf = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  var dateOf = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  var startOfDay = (ms2) => {
    const date = new Date(ms2);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  };
  var minutesOf = (hhmm) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || "").trim());
    if (!m) return null;
    const total = Number(m[1]) * 60 + Number(m[2]);
    return Number(m[2]) < 60 && total <= 24 * 60 ? total : null;
  };
  var atTime = (iso, hhmm) => {
    const date = dateOf(iso);
    date.setMinutes(minutesOf(hhmm) ?? 0);
    return date.getTime();
  };
  function rangeBounds(value, now = Date.now()) {
    const kind = value?.kind || "all";
    if (kind === "today") return { from: startOfDay(now) };
    if (kind === "24h") return { from: now - DAY };
    if (kind === "7d") return { from: now - 7 * DAY };
    if (kind === "30d") return { from: now - 30 * DAY };
    if (kind !== "custom" || !value.spec) return {};
    const spec = value.spec;
    if (spec.mode === "hours") return { from: now - spec.n * HOUR };
    if (spec.mode === "lastDays") return { from: now - spec.n * DAY };
    if (spec.mode === "days") return { from: atTime(spec.a, spec.t1 || "00:00"), to: atTime(spec.b, spec.t2 || "24:00") };
    return {};
  }
  var rangeIsAll = (value) => !value || value.kind === "all";
  function chipSpec(name, now = Date.now()) {
    const today = new Date(startOfDay(now));
    if (name === "yesterday") {
      const day = isoOf(new Date(today.getTime() - DAY / 2));
      return { mode: "days", a: day, b: day, t1: "00:00", t2: "24:00" };
    }
    if (name === "thisMonth") return { mode: "days", a: isoOf(new Date(today.getFullYear(), today.getMonth(), 1)), b: isoOf(today), t1: "00:00", t2: "24:00" };
    if (name === "lastMonth") {
      const first = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const last = new Date(today.getFullYear(), today.getMonth(), 0);
      return { mode: "days", a: isoOf(first), b: isoOf(last), t1: "00:00", t2: "24:00" };
    }
    return { mode: "lastDays", n: 90 };
  }
  var sameSpec = (x, y) => Boolean(x && y) && JSON.stringify(x) === JSON.stringify(y);
  function dayLabel(iso, withYear) {
    const date = dateOf(iso);
    if (getLang() === "en") {
      const text = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return withYear ? `${text}, ${date.getFullYear()}` : text;
    }
    return `${withYear ? `${date.getFullYear()}年` : ""}${date.getMonth() + 1}月${date.getDate()}日`;
  }
  function customLabel(spec) {
    if (!spec) return t("range.custom");
    if (spec.mode === "hours") return t("range.lastHours", { n: spec.n });
    if (spec.mode === "lastDays") return t("range.lastDays", { n: spec.n });
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const withYear = dateOf(spec.a).getFullYear() !== year || dateOf(spec.b).getFullYear() !== year;
    const t1 = spec.t1 && spec.t1 !== "00:00" ? ` ${spec.t1}` : "";
    const t2 = spec.t2 && spec.t2 !== "24:00" ? ` ${spec.t2}` : "";
    if (spec.a === spec.b && !t1 && !t2) return dayLabel(spec.a, withYear);
    return `${dayLabel(spec.a, withYear)}${t1} – ${dayLabel(spec.b, withYear)}${t2}`;
  }
  function monthTitle(year, month) {
    if (getLang() === "en") return new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    return `${year}年${month + 1}月`;
  }
  function dateRange({ value = { kind: "all" }, onChange }) {
    let current2 = value;
    let lastCustom = value.kind === "custom" ? value.spec : null;
    let handle = null;
    const el = h("div", { class: "seg range", role: "radiogroup", "aria-label": t("range.label") });
    const presetBtns = PRESETS.map((kind) => h("button", { type: "button", class: "seg-opt", role: "radio", text: t(`range.${kind}`), dataset: { value: kind } }));
    const customText = h("span", {});
    const customBtn = h("button", { type: "button", class: "seg-opt range-custom", role: "radio", "aria-haspopup": "dialog", "aria-expanded": "false" }, icon("calendar", 13), customText);
    const customWrap = h("span", { class: "range-custom-wrap" }, customBtn);
    const paint = () => {
      presetBtns.forEach((btn) => {
        const on2 = btn.dataset.value === current2.kind;
        btn.setAttribute("aria-checked", on2 ? "true" : "false");
        btn.tabIndex = on2 ? 0 : -1;
      });
      const custom = current2.kind === "custom";
      customBtn.setAttribute("aria-checked", custom ? "true" : "false");
      customBtn.tabIndex = custom ? 0 : -1;
      customText.textContent = custom ? customLabel(current2.spec) : t("range.custom");
    };
    const set = (next) => {
      current2 = next;
      if (next.kind === "custom") lastCustom = next.spec;
      paint();
      onChange?.(next);
    };
    presetBtns.forEach((btn) => btn.addEventListener("click", () => {
      handle?.close();
      if (current2.kind !== btn.dataset.value) set({ kind: btn.dataset.value });
    }));
    customBtn.addEventListener("click", () => handle ? handle.close() : open());
    const all = [...presetBtns, customBtn];
    all.forEach((btn, index) => btn.addEventListener("keydown", (event) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      all[(index + step + all.length) % all.length].focus();
    }));
    function open() {
      const now = Date.now();
      const todayIso = isoOf(new Date(now));
      let spec = lastCustom;
      let anchor = null;
      let hover = null;
      const focusDay = spec?.mode === "days" ? dateOf(spec.b) : new Date(now);
      let year = focusDay.getFullYear();
      let month = focusDay.getMonth();
      const hint = h("div", { class: "rp-hint" });
      const hours = h("input", { class: "input rp-hours mono", type: "text", inputMode: "numeric", value: spec?.mode === "hours" ? String(spec.n) : "24", "aria-label": t("range.hoursAria") });
      const hoursRow = h("div", { class: "rp-row" }, h("span", { class: "rp-ico" }, icon("clock", 14)), hours, h("span", { class: "rp-unit", text: t("range.hoursUnit") }));
      const chips = ["yesterday", "thisMonth", "lastMonth", "90d"].map((name) => h("button", { type: "button", class: "rp-chip", text: t(`range.chip.${name}`), dataset: { name } }));
      const prev = h("button", { type: "button", class: "rp-nav", "aria-label": t("range.prevMonth") }, icon("left", 15));
      const next = h("button", { type: "button", class: "rp-nav", "aria-label": t("range.nextMonth") }, icon("right", 15));
      const title = h("div", { class: "rp-title" });
      const grid = h("div", { class: "rp-grid", role: "grid" });
      const t1 = h("input", { class: "input rp-time mono", type: "text", inputMode: "numeric", value: spec?.mode === "days" ? spec.t1 : "00:00", "aria-label": t("range.timeFrom") });
      const t2 = h("input", { class: "input rp-time mono", type: "text", inputMode: "numeric", value: spec?.mode === "days" ? spec.t2 : "24:00", "aria-label": t("range.timeTo") });
      const pop = h(
        "div",
        { class: "pop range-pop", role: "dialog", "aria-label": t("range.custom") },
        hint,
        hoursRow,
        h("div", { class: "rp-chips" }, chips),
        h("div", { class: "rp-cal" }, h("div", { class: "rp-head" }, prev, title, next), grid),
        h("div", { class: "rp-row rp-times" }, h("span", { class: "rp-ico" }, icon("clock", 14)), t1, h("span", { class: "rp-dash", text: "–" }), t2)
      );
      const apply = (nextSpec) => {
        spec = nextSpec;
        anchor = null;
        set({ kind: "custom", spec: nextSpec });
        render();
      };
      const range = () => {
        if (anchor) {
          const other = hover || anchor;
          return anchor <= other ? [anchor, other] : [other, anchor];
        }
        return spec?.mode === "days" ? [spec.a, spec.b] : null;
      };
      function render() {
        hint.textContent = anchor ? t("range.hintLast") : t("range.hintFirst");
        chips.forEach((chip) => chip.setAttribute("aria-pressed", sameSpec(spec, chipSpec(chip.dataset.name, now)) ? "true" : "false"));
        title.textContent = monthTitle(year, month);
        next.disabled = year > new Date(now).getFullYear() || year === new Date(now).getFullYear() && month >= new Date(now).getMonth();
        const weekdays = t("range.weekdays").split(",");
        const first = new Date(year, month, 1);
        const lead = (first.getDay() + 6) % 7;
        const days = new Date(year, month + 1, 0).getDate();
        const span = range();
        const cells = weekdays.map((name) => h("div", { class: "rp-wd", role: "columnheader", text: name }));
        for (let i = 0; i < lead; i++) cells.push(h("div", { class: "rp-day is-blank" }));
        for (let d = 1; d <= days; d++) {
          const iso = `${year}-${pad2(month + 1)}-${pad2(d)}`;
          const future = iso > todayIso;
          const inSpan = span && iso >= span[0] && iso <= span[1];
          const cls = ["rp-day"];
          if (iso === todayIso) cls.push("is-today");
          if (inSpan) cls.push("in-range");
          if (span && iso === span[0]) cls.push("is-start");
          if (span && iso === span[1]) cls.push("is-end");
          const cell = h("button", { type: "button", class: cls.join(" "), text: String(d), disabled: future, "aria-label": dayLabel(iso, true), "aria-selected": inSpan ? "true" : "false", dataset: { iso } });
          cells.push(cell);
        }
        mount(grid, cells);
      }
      grid.addEventListener("click", (event) => {
        const cell = event.target.closest(".rp-day[data-iso]");
        if (!cell || cell.disabled) return;
        const iso = cell.dataset.iso;
        if (!anchor) {
          anchor = iso;
          hover = iso;
          render();
          return;
        }
        const [a, b] = anchor <= iso ? [anchor, iso] : [iso, anchor];
        apply({ mode: "days", a, b, t1: minutesOf(t1.value) !== null ? t1.value.trim() : "00:00", t2: minutesOf(t2.value) !== null ? t2.value.trim() : "24:00" });
      });
      grid.addEventListener("pointerover", (event) => {
        const cell = event.target.closest(".rp-day[data-iso]");
        if (!anchor || !cell || cell.disabled || cell.dataset.iso === hover) return;
        hover = cell.dataset.iso;
        render();
      });
      prev.addEventListener("click", () => {
        month -= 1;
        if (month < 0) {
          month = 11;
          year -= 1;
        }
        render();
      });
      next.addEventListener("click", () => {
        month += 1;
        if (month > 11) {
          month = 0;
          year += 1;
        }
        render();
      });
      chips.forEach((chip) => chip.addEventListener("click", () => {
        const nextSpec = chipSpec(chip.dataset.name, now);
        if (nextSpec.mode === "days") {
          const end = dateOf(nextSpec.b);
          year = end.getFullYear();
          month = end.getMonth();
          t1.value = "00:00";
          t2.value = "24:00";
        }
        apply(nextSpec);
      }));
      const commitHours = () => {
        const n = Number(hours.value.trim());
        if (!Number.isInteger(n) || n < 1 || n > 24 * 365) {
          hours.setAttribute("aria-invalid", "true");
          return;
        }
        hours.removeAttribute("aria-invalid");
        apply({ mode: "hours", n });
      };
      hours.addEventListener("keydown", (event) => {
        if (event.key === "Enter") commitHours();
      });
      hours.addEventListener("change", commitHours);
      const commitTime = (input) => {
        if (minutesOf(input.value) === null) {
          input.setAttribute("aria-invalid", "true");
          return;
        }
        input.removeAttribute("aria-invalid");
        const [hh, mm] = input.value.trim().split(":");
        input.value = `${pad2(Number(hh))}:${mm}`;
        if (spec?.mode !== "days") return;
        const nextSpec = { ...spec, t1: minutesOf(t1.value) !== null ? t1.value : spec.t1, t2: minutesOf(t2.value) !== null ? t2.value : spec.t2 };
        if (atTime(nextSpec.a, nextSpec.t1) >= atTime(nextSpec.b, nextSpec.t2)) {
          input.setAttribute("aria-invalid", "true");
          return;
        }
        apply(nextSpec);
      };
      for (const input of [t1, t2]) {
        input.addEventListener("change", () => commitTime(input));
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") commitTime(input);
        });
      }
      pop.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        handle?.close();
        customBtn.focus();
      });
      handle = openPop(customBtn, pop, { matchWidth: false, align: "left", fit: false, inside: customWrap, onClose: () => {
        handle = null;
        customBtn.setAttribute("aria-expanded", "false");
      } });
      customBtn.setAttribute("aria-expanded", "true");
      render();
      handle.place();
    }
    add2(el);
    paint();
    el.set = (next) => {
      current2 = next;
      paint();
    };
    return el;
    function add2(root) {
      root.append(...presetBtns, customWrap);
    }
  }

  // page/ui/components/targets.js
  var findProvider2 = (id) => state.providers.find((p) => p.id === id || id && p.magpieId === id) || null;
  var isGroupTarget2 = (target) => target?.kind === "group";
  function defaultTarget2(providerId, model) {
    const provider = findProvider2(providerId) || state.providers.find((p) => !p.off) || state.providers[0] || null;
    return { providerId: provider?.id || "", keyId: "", model: model ?? provider?.models?.[0]?.id ?? "" };
  }
  function defaultGroupTarget2(groupId, onlyRef) {
    const group = groupById(groupId) || state.groups.find((item) => !item.off) || state.groups[0] || null;
    const refs = (group?.members || []).filter((member) => memberUsable(member) && (onlyRef ? member.ref === onlyRef : !member.off)).map((member) => member.ref);
    return { kind: "group", groupId: group?.id || "", refs };
  }
  function initTargetDraft(draft3) {
    if (draft3.targetsInited) return;
    draft3.targetsInited = true;
    const preset = presetById(state.settings.defaultPresetId) || state.presets[0] || null;
    draft3.presetId = preset?.id || "";
    draft3.config = normalizeConfig(preset?.config);
    draft3.targets = [defaultTarget2(state.params.provider)];
    draft3.folded = false;
  }
  function targetsBody(draft3) {
    const out = [];
    for (const target of draft3.targets) {
      if (isGroupTarget2(target)) {
        if (!target.groupId || !target.refs.length) continue;
        const includeOff = (groupById(target.groupId)?.members || []).some((member) => member.off && target.refs.includes(member.ref));
        out.push({ groupId: target.groupId, members: [...target.refs], ...includeOff ? { includeOff: true } : {} });
      } else if (target.providerId && target.model) {
        if (target.keyId === KEY_EACH) {
          for (const key of (providerById(target.providerId)?.keys || []).filter((item) => item.account)) out.push({ providerId: target.providerId, model: target.model, keyId: key.id });
        } else out.push({ providerId: target.providerId, model: target.model.trim(), ...target.keyId ? { keyId: target.keyId } : {} });
      }
    }
    return out;
  }
  var targetsReady = (draft3) => draft3.targets.length > 0 && draft3.targets.every((target) => isGroupTarget2(target) ? target.groupId && target.refs.length > 0 : target.providerId && target.model?.trim());
  var diff2 = (config, base) => {
    const out = {};
    for (const key of Object.keys(config)) if (config[key] !== base[key]) out[key] = config[key];
    return out;
  };
  function configBody(draft3) {
    const preset = presetById(draft3.presetId);
    if (!preset) return { config: { ...draft3.config } };
    return { presetId: preset.id, config: diff2(draft3.config, { ...DEFAULT_CONFIG, effort: "", ...preset.config }) };
  }
  function targetPanel(draft3, { onChange = () => {
  } } = {}) {
    const rows = h("div", { class: "stack" });
    const note = h("div", {});
    const syncInfo = h("span", { class: "small faint" });
    const syncBtn = button(t("detect.sync"), { icon: "refresh", sm: true, onClick: async () => {
      const result = await api.syncProviders();
      if (!applyProviders(result)) emit("providers");
      toast(t("detect.synced", { a: result?.added ?? 0, u: result?.updated ?? 0, r: result?.removed ?? 0 }), "ok");
    } });
    const addBtn = button(t("detect.addTarget"), { icon: "plus", sm: true, variant: "ghost", onClick: () => {
      const last = draft3.targets[draft3.targets.length - 1];
      draft3.targets.push(defaultTarget2(last?.providerId));
      render();
    } });
    const el = h(
      "section",
      { class: "panel", "aria-label": t("detect.target") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("detect.target") }), h("span", { class: "grow" }), syncInfo, syncBtn),
      h("div", { class: "panel-body" }, rows, h("div", { class: "row wrap" }, addBtn), note)
    );
    function render() {
      const stamps = state.providers.map((p) => p.syncedAt).filter(Boolean);
      syncInfo.textContent = stamps.length ? t("detect.lastSync", { when: relTime(Math.max(...stamps.map(Number).filter(Number.isFinite), 0) || stamps[0]) }) : "";
      if (!state.providers.length && !state.groups.length) {
        mount(rows, empty(t("detect.noProviders"), h(
          "div",
          { class: "row" },
          h("a", { class: "btn", href: "#/settings/providers" }, h("span", { text: t("detect.addProvider") }))
        )));
        addBtn.hidden = true;
        note.replaceChildren();
        onChange();
        return;
      }
      addBtn.hidden = false;
      draft3.targets = draft3.targets.map((target) => {
        if (isGroupTarget2(target)) {
          const group = groupById(target.groupId);
          if (!group) return state.groups.length ? defaultGroupTarget2() : defaultTarget2();
          const usable = new Set(group.members.filter(memberUsable).map((member) => member.ref));
          target.refs = target.refs.filter((ref) => usable.has(ref));
          return target;
        }
        return providerById(target.providerId) ? target : state.providers.length ? defaultTarget2() : defaultGroupTarget2();
      });
      mount(rows, draft3.targets.map((target, index) => block(target, index)));
      const hits = draft3.targets.reduce((n, target) => n + (isGroupTarget2(target) ? 0 : overridesFor(state.overrides, target.providerId, target.model).length), 0);
      mount(note, hits ? h("p", { class: "note" }, t("detect.overrideNote", { n: hits }), " ", h("a", { href: "#/settings/presets", text: t("detect.overrideLink") })) : null);
      onChange();
    }
    function block(target, index) {
      const group = isGroupTarget2(target);
      const typeField = state.groups.length && state.providers.length ? field(t("detect.targetType"), segmented({
        value: group ? "group" : "provider",
        options: [{ value: "provider", label: t("detect.provider") }, { value: "group", label: t("group.term") }],
        onChange: (value) => {
          draft3.targets[index] = value === "group" ? defaultGroupTarget2() : defaultTarget2();
          render();
        }
      })) : null;
      typeField?.classList.add("type");
      const removeBtn = draft3.targets.length > 1 ? button("", { icon: "x", sm: true, variant: "ghost", title: t("detect.removeTarget"), onClick: () => {
        draft3.targets.splice(index, 1);
        render();
      } }) : null;
      return group ? groupBlock(target, index, typeField, removeBtn) : providerBlock(target, typeField, removeBtn);
    }
    function providerBlock(target, typeField, removeBtn) {
      const provider = providerById(target.providerId);
      const gateway = provider?.kind === "gateway";
      const keyBox = keyControl({ provider, value: target.keyId, each: true, onChange: (id) => {
        target.keyId = id;
        onChange();
      } });
      const providerBox = combobox({
        value: target.providerId,
        placeholder: t("detect.pickProvider"),
        emptyText: t("detect.noMatch"),
        options: () => [...state.providers.map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          chips: [{ text: t(p.kind === "gateway" ? "kind.gateway" : "kind.key"), cls: p.kind === "gateway" ? "" : "accent" }, p.off && p.source === "manual" ? { text: t("common.off"), cls: "off" } : null].filter(Boolean)
        })), ...grayOffProviders().map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          disabled: true,
          chips: [{ text: t("provider.hidden"), cls: "off" }]
        }))],
        onChange: (id) => {
          const next = providerById(id);
          target.providerId = id;
          target.keyId = "";
          target.model = next?.models?.[0]?.id || "";
          render();
        }
      });
      const modelBox = combobox({
        value: target.model,
        free: true,
        mono: true,
        placeholder: t("detect.pickModel"),
        emptyText: t("detect.noModels"),
        options: () => (providerById(target.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id, sub: m.name && m.name !== m.id ? m.name : "" })),
        onChange: (id) => {
          target.model = id;
          render();
        }
      });
      const modelField = field(t("detect.model"), modelBox, gateway ? t("detect.gatewayHint") : "");
      modelField.classList.add("wide");
      return h("div", { class: "target" }, h(
        "div",
        { class: "target-row" },
        typeField,
        field(t("detect.provider"), providerBox),
        keyBox.el ? field(t(gateway ? "detect.account" : "detect.key"), keyBox.el) : null,
        modelField,
        removeBtn
      ));
    }
    function groupBlock(target, index, typeField, removeBtn) {
      const group = groupById(target.groupId);
      const picker = select({
        aria: t("group.pick"),
        value: target.groupId,
        options: state.groups.map((item) => ({ value: item.id, label: item.off ? `${groupLabel(item)}（${t("group.off")}）` : groupLabel(item) })),
        onChange: (id) => {
          draft3.targets[index] = defaultGroupTarget2(id);
          render();
        }
      });
      const pickerField = field(t("group.term"), picker);
      pickerField.classList.add("wide");
      const members = h("div", { class: "member-list", role: "group", "aria-label": t("group.members") }, (group?.members || []).map((member) => {
        const usable = memberUsable(member);
        const box = h("input", { type: "checkbox", class: "check", checked: usable && target.refs.includes(member.ref), disabled: !usable });
        box.addEventListener("change", () => {
          target.refs = box.checked ? [.../* @__PURE__ */ new Set([...target.refs, member.ref])] : target.refs.filter((ref) => ref !== member.ref);
          onChange();
        });
        return h(
          "label",
          { class: `member-row${member.off ? " off" : ""}${usable ? "" : " disabled"}` },
          box,
          h("span", { class: "name ellipsis", text: member.providerName || member.providerId || "?" }),
          h("span", { class: "mono ellipsis grow", text: member.model }),
          h("span", { class: "mono faint nowrap", text: member.keyHint || t("group.keyAuto") }),
          member.off ? h("span", { class: "chip off", text: t("group.memberOff") }) : null,
          usable ? null : h("span", { class: "chip off", text: memberWhyNot(member) })
        );
      }));
      return h(
        "div",
        { class: "target" },
        h("div", { class: "target-row" }, typeField, pickerField, removeBtn),
        h("div", { class: "target-extra" }, members, h("p", { class: "note", text: t("group.explain") }))
      );
    }
    const models = () => draft3.targets.flatMap((target) => {
      if (!isGroupTarget2(target)) return target.model ? [target.model] : [];
      return (groupById(target.groupId)?.members || []).filter((member) => target.refs.includes(member.ref)).map((member) => member.model).filter(Boolean);
    });
    render();
    return { el, render, models };
  }
  function configPanel(draft3, { models, onChange = () => {
  } } = {}) {
    const isDirty2 = () => {
      const preset = presetById(draft3.presetId);
      return Boolean(preset) && Object.keys(diff2(draft3.config, normalizeConfig(preset.config))).length > 0;
    };
    const dirtyChip = h("span", { class: "chip", text: t("detect.modified"), hidden: true });
    const presetSlot = h("div", {});
    const form = configForm({
      value: draft3.config,
      models,
      caps: true,
      onChange: (next) => {
        draft3.config = next;
        dirtyChip.hidden = !isDirty2();
        paintFold();
        onChange();
      }
    });
    function renderPresetPicker() {
      const options = state.presets.map((p) => ({ value: p.id, label: presetName(p.name) }));
      if (!presetById(draft3.presetId)) options.unshift({ value: "", label: t("detect.customConfig") });
      mount(presetSlot, select({
        aria: t("detect.preset"),
        value: presetById(draft3.presetId) ? draft3.presetId : "",
        options,
        onChange: (id) => {
          const preset = presetById(id);
          if (!preset) return;
          draft3.presetId = id;
          draft3.config = normalizeConfig(preset.config);
          form.set(draft3.config);
          dirtyChip.hidden = true;
          renderPresetPicker();
          paintFold();
          onChange();
        }
      }));
      dirtyChip.hidden = !isDirty2();
    }
    const saveAsBtn = button(t("detect.saveAs"), { sm: true, variant: "ghost", onClick: async () => {
      const name = await promptDialog({ title: t("detect.saveAs"), label: t("preset.name"), placeholder: t("preset.name.placeholder") });
      if (!name) return;
      const created = await api.createPreset({ name, config: draft3.config });
      const preset = created?.preset || created;
      if (preset?.id) {
        upsert(state.presets, preset);
        draft3.presetId = preset.id;
        emit("presets");
        toast(t("preset.saved"), "ok");
      }
    } });
    const body = h("div", { class: "panel-body" }, form);
    const summary = h("div", { class: "cfg-summary" });
    const foldBtn = button(t("common.collapse"), { sm: true, variant: "ghost", icon: "down", cls: "fold", onClick: () => {
      draft3.folded = !draft3.folded;
      paintFold();
    } });
    function paintFold() {
      body.hidden = draft3.folded;
      summary.hidden = !draft3.folded;
      summary.textContent = configSummary(draft3.config, { caps: true });
      foldBtn.setAttribute("aria-expanded", draft3.folded ? "false" : "true");
      foldBtn.querySelector("span").textContent = draft3.folded ? t("common.expand") : t("common.collapse");
    }
    const el = h(
      "section",
      { class: "panel", "aria-label": t("detect.config") },
      h(
        "div",
        { class: "panel-head wrap" },
        h("h2", { class: "panel-title", text: t("detect.config") }),
        presetSlot,
        dirtyChip,
        h("span", { class: "grow" }),
        saveAsBtn,
        h("a", { class: "btn btn-ghost btn-sm", href: "#/settings/presets", text: t("detect.managePresets") }),
        foldBtn
      ),
      summary,
      body
    );
    renderPresetPicker();
    paintFold();
    return {
      el,
      refresh: () => form.refresh(),
      // 预设列表变了（别处新建 / 删除）：选中的预设没了就显示“自定义”。
      presets: () => renderPresetPicker(),
      fold: (value) => {
        draft3.folded = value;
        paintFold();
      }
    };
  }

  // page/ui/views/caps.js
  var TESTS = ["tool", "stream", "vision", "maxout", "qa", "draw", "context", "needle"];
  var COST = { tool: "low", stream: "low", vision: "low", maxout: "mid", qa: "mid", draw: "mid", context: "high", needle: "high" };
  var MAX_TOKENS = [4096, 8192, 16384, 32768, 65536, 128e3];
  var CONTEXT_LIMITS = [65536, 131072, 262144, 524288, 1048576];
  var CONTEXT_BUDGETS = [1e6, 2e6, 5e6, 1e7];
  var NEEDLE_LENGTHS = [32768, 65536, 131072, 262144, 524288, 1e6];
  var NEEDLE_MIN_K = 1;
  var NEEDLE_MAX_K = 2048;
  var MATCHES = ["number", "exact", "contains", "regex", "manual"];
  var draft2 = {
    inited: false,
    // 目标和配置：targets / presetId / config / folded（由 components/targets.js 初始化，和检测页的互不影响）
    tests: /* @__PURE__ */ new Set(["tool", "stream", "vision", "qa"]),
    options: { maxTokens: 8192, contextLimit: 262144, contextBudget: 2e6, needleLength: 32768, questions: ["candy"], prompts: ["pelican"] },
    tab: "run",
    selected: null,
    // 正在看的实测 id
    batch: [],
    // 最近一次“开始实测”建的那几条
    records: { range: { kind: "all" }, providerId: "", model: "", groupId: "", origin: "", test: "", result: "", open: null },
    // 记录页的筛选和正在看的那条
    gallery: { range: { kind: "all" }, providerId: "", model: "", groupId: "", origin: "", promptId: "" }
    // 画廊的筛选
  };
  var data = { loaded: false, loading: null, runs: [], bank: { prompts: [], questions: [] }, full: /* @__PURE__ */ new Map() };
  var bankName = (item) => item?.builtin && hasKey(`caps.builtin.${item.id}`) ? t(`caps.builtin.${item.id}`) : item?.name || item?.title || "";
  var nameOf = (id, fallback) => hasKey(`caps.builtin.${id}`) ? t(`caps.builtin.${id}`) : fallback;
  var ktok = (n) => n >= 1e6 && n % 1e6 === 0 ? `${n / 1e6}M` : n >= 1048576 && n % 1048576 === 0 ? `${n / 1048576}M` : n >= 1e3 ? `${Math.round(n / 1024)}K` : String(n);
  var num = (n) => typeof n === "number" && Number.isFinite(n) ? n.toLocaleString() : "—";
  var ms = (n) => typeof n === "number" ? n >= 1e4 ? `${(n / 1e3).toFixed(1)} s` : `${n} ms` : "—";
  var artUrl = (artId) => new URL(`art/${artId}.html`, document.baseURI).href;
  var isLive = (status) => status === "queued" || status === "running";
  var STATUS_TONE = { pass: "done", warn: "short", fail: "error", error: "error", manual: "capped", running: "running", queued: "queued", skipped: "stopped", stopped: "stopped", interrupted: "interrupted", done: "done", failed: "error" };
  var badge = (status) => statusBadge(STATUS_TONE[status] || "stopped", t(`caps.status.${status}`));
  var dots = (run) => h("div", { class: "cap-dots" }, run.tests.map((test) => h("span", { class: "cap-dot", dataset: { s: STATUS_TONE[test.status] || "stopped" }, title: `${t(`caps.test.${test.id}`)}：${t(`caps.status.${test.status}`)}` })));
  function overallOf(run) {
    if (isLive(run.status)) return run.status;
    if (run.status !== "done") return run.status;
    const list = run.tests.map((test) => test.status);
    if (list.some((s) => s === "fail" || s === "error")) return "fail";
    if (list.some((s) => s === "warn" || s === "manual")) return "warn";
    return "pass";
  }
  async function load(force = false) {
    if (data.loaded && !force) return;
    if (!data.loading) {
      data.loading = api.caps().then((reply) => {
        data.runs = reply?.runs || [];
        data.bank = reply?.bank || { prompts: [], questions: [] };
        data.loaded = true;
      }).finally(() => {
        data.loading = null;
      });
    }
    await data.loading;
  }
  async function fullRun(id, force = false) {
    if (!force && data.full.has(id)) return data.full.get(id);
    const run = await api.capRun(id);
    data.full.set(id, run);
    return run;
  }
  function initDraft2() {
    if (draft2.inited) return;
    draft2.inited = true;
    initTargetDraft(draft2);
  }
  function facts(...cells) {
    const list = cells.flat().filter(Boolean);
    const n = list.length;
    const cols = n <= 6 ? n : Math.ceil(n / 2);
    return h("div", { class: "facts cap-facts", style: { "--cols": String(Math.max(1, cols)) } }, list);
  }
  var fact = (label, value, cls = "") => h("div", { class: "fact" }, h("span", { class: "label", text: label }), h("b", { class: cls, text: value }));
  var yes = (value) => value === null || value === void 0 ? t("caps.na") : value ? t("caps.yes") : t("caps.no");
  var noteLine = (text, kind = "warn") => h("p", { class: `note ${kind === "warn" ? "warn" : kind === "ok" ? "note-ok" : ""}` }, kind === "warn" ? icon("warn", 14) : null, h("span", { text }));
  var errorLine = (text) => h("div", { class: "scard-err", text });
  var ART_W = 1200;
  var artFrames = /* @__PURE__ */ new Set();
  var artListening = false;
  function listenArt() {
    if (artListening) return;
    artListening = true;
    window.addEventListener("message", (event) => {
      const msg = event.data;
      if (!msg || msg.fplArt !== 1) return;
      for (const st of [...artFrames]) {
        if (!st.iframe.isConnected) {
          st.ro?.disconnect();
          artFrames.delete(st);
          continue;
        }
        if (st.iframe.contentWindow !== event.source) continue;
        const w = Math.max(320, Math.min(4e3, Number(msg.w) || ART_W));
        const hgt = Math.max(120, Math.min(ART_W * 3, Number(msg.h) || st.h));
        if ((Math.abs(hgt - st.h) > 4 || Math.abs(w - st.w) > 4) && st.tries < 4) {
          st.tries += 1;
          st.w = w;
          st.h = hgt;
          st.iframe.style.width = `${w}px`;
          st.iframe.style.height = `${hgt}px`;
        }
        st.ready = true;
        st.layout();
      }
    });
  }
  function frame2(artId, title, mode = "tile") {
    listenArt();
    const st = { w: ART_W, h: Math.round(ART_W * 0.75), tries: 0, ready: false };
    const iframe = h("iframe", {
      class: "cap-art-frame",
      src: artUrl(artId),
      title,
      sandbox: "allow-scripts",
      loading: mode === "tile" ? "lazy" : "eager",
      referrerpolicy: "no-referrer",
      style: { width: `${st.w}px`, height: `${st.h}px` }
    });
    const box = h("div", { class: `cap-art cap-art-${mode}` }, iframe);
    st.iframe = iframe;
    st.layout = () => {
      let bw = mode === "tile" ? box.clientWidth : box.parentElement?.clientWidth || box.clientWidth;
      if (!bw) return;
      let s;
      let bh;
      if (mode === "tile") {
        bh = box.clientHeight;
        s = Math.min(bw / st.w, bh / st.h);
      } else {
        const cap = mode === "big" ? Math.min(window.innerHeight * 0.78, 1200) : Math.min(window.innerHeight * 0.7, 900);
        s = Math.min(bw / st.w, cap / st.h);
        bh = Math.round(st.h * s);
        box.style.height = `${bh}px`;
        const narrow = st.w * s < bw - 1;
        box.style.width = narrow ? `${Math.round(st.w * s)}px` : "";
        if (narrow) bw = Math.round(st.w * s);
      }
      const x = Math.max(0, (bw - st.w * s) / 2);
      const y = Math.max(0, (bh - st.h * s) / 2);
      iframe.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      box.classList.toggle("ready", st.ready);
    };
    if (typeof ResizeObserver === "function") {
      st.ro = new ResizeObserver(() => st.layout());
      st.ro.observe(box);
    }
    artFrames.add(st);
    requestAnimationFrame(() => st.layout());
    setTimeout(() => {
      if (st.ready) return;
      st.ready = true;
      st.layout();
    }, 3e3);
    return box;
  }
  function openArt(raw, run) {
    const item = { ...raw, name: nameOf(raw.promptId, raw.name) };
    dialog({
      title: `${item.name} · ${run.target.providerName} / ${run.target.model}`,
      cls: "wide art",
      body: h(
        "div",
        { class: "stack gap-8" },
        frame2(item.artId, item.name, "big"),
        item.file ? h("p", { class: "note mono", text: t("caps.draw.saved", { file: item.file }) }) : null
      )
    });
  }
  var RENDER = {
    tool(result) {
      const c = result.checks || {};
      return [
        facts(
          fact(t("caps.tool.called"), yes(c.called)),
          fact(t("caps.tool.args"), yes(c.argsOk)),
          fact(t("caps.tool.roundtrip"), yes(c.roundtrip)),
          fact(t("caps.tool.parallel"), yes(c.parallel))
        ),
        result.note === "fake-call" ? noteLine(t("caps.tool.fake")) : null,
        result.note === "no-call" ? noteLine(t("caps.tool.noCall")) : null,
        result.args ? h("div", { class: "stack gap-2" }, h("span", { class: "label", text: t("caps.tool.argsLabel") }), h("code", { class: "cap-code", text: result.args })) : null,
        result.expectTemp && !c.roundtrip ? noteLine(t("caps.tool.lost", { temp: result.expectTemp })) : null,
        result.answer ? h("div", { class: "stack gap-2" }, h("span", { class: "label", text: t("caps.answer") }), h("p", { class: "cap-text", text: result.answer })) : null,
        result.roundtripError ? errorLine(result.roundtripError) : null
      ];
    },
    stream(result) {
      const m = result.metrics || {};
      const flags = result.flags || [];
      return [
        facts(
          fact(t("caps.stream.ttft"), ms(m.ttftMs), "mono"),
          fact(t("caps.stream.tps"), m.tps ? `${m.tps} tok/s` : "—", "mono"),
          fact(t("caps.stream.output"), num(m.outputTokens), "mono"),
          fact(t("caps.stream.total"), ms(m.totalMs), "mono"),
          fact(t("caps.stream.events"), num(m.events), "mono"),
          fact(t("caps.stream.finish"), m.finish || "—", "mono")
        ),
        ...flags.map((flag) => noteLine(t(`caps.stream.flag.${flag}`)))
      ];
    },
    vision(result) {
      return [
        facts(fact(t("caps.vision.expected"), result.expected || "—", "mono"), fact(t("caps.vision.answer"), result.answer || "—", "mono")),
        result.note === "image-rejected" ? noteLine(t("caps.vision.rejected")) : null
      ];
    },
    maxout(result) {
      const flags = result.flags || [];
      return [
        facts(
          fact(t("caps.maxout.requested"), num(result.requested), "mono"),
          fact(t("caps.maxout.output"), `${num(result.outputTokens)}${result.estimated ? ` (${t("caps.estimated")})` : ""}`, "mono"),
          fact(t("caps.maxout.finish"), result.finish || "—", "mono"),
          fact(t("caps.maxout.last"), result.target ? `${num(result.lastNumber)} / ${num(result.target)}` : num(result.lastNumber), "mono")
        ),
        flags.includes("capped") ? noteLine(t("caps.maxout.capped", { n: num(result.outputTokens) })) : null,
        flags.includes("early-stop") ? noteLine(t("caps.maxout.early"), "") : null,
        result.note === "rejected" ? noteLine(t("caps.maxout.rejected")) : null
      ];
    },
    qa(result) {
      return [h("div", { class: "stack gap-8" }, (result.items || []).map((item) => {
        const tone = { correct: "pass", wrong: "fail", manual: "manual", error: "error" }[item.outcome] || "error";
        const reply = h("p", { class: "cap-text cap-reply", text: item.reply || "", hidden: true });
        const toggleBtn = item.reply ? button(t("caps.qa.reply"), { sm: true, variant: "ghost", onClick: () => {
          reply.hidden = !reply.hidden;
        } }) : null;
        return h(
          "div",
          { class: "cap-qa" },
          h("div", { class: "row gap-8" }, h("b", { class: "grow ellipsis", text: nameOf(item.id, item.title) }), badge(tone), toggleBtn),
          facts(fact(t("caps.qa.expected"), item.expected || "—", "mono"), fact(t("caps.answer"), item.answer || "—", "mono")),
          item.error ? errorLine(item.error) : null,
          reply
        );
      }))];
    },
    draw(result, run) {
      return [h("div", { class: "cap-gallery cap-draws" }, (result.items || []).map((raw) => ({ ...raw, name: nameOf(raw.promptId, raw.name) })).map((item) => item.artId ? h(
        "button",
        { type: "button", class: "cap-tile", title: t("caps.draw.open"), onclick: () => openArt(item, run) },
        frame2(item.artId, item.name, "natural"),
        h("span", { class: "cap-tile-cap" }, h("b", { text: item.name }), h("span", { class: "mono faint", text: `${item.kind?.toUpperCase() || ""} · ${ms(item.ms)}` }))
      ) : h("div", { class: "cap-tile empty-tile" }, h("b", { text: item.name }), item.artDeleted ? h("span", { class: "muted small", text: t("caps.draw.deleted") }) : errorLine(item.error || ""))))];
    },
    context(result) {
      const best = result.maxAccepted;
      return [
        facts(
          fact(t("caps.context.accepted"), best ? `${num(best.reported ?? best.tokens)}${best.reported ? "" : ` (${t("caps.estimated")})`}` : "—", "mono"),
          fact(t("caps.context.rejected"), result.firstRejected ? `≈ ${num(result.firstRejected.tokens)}` : t("caps.context.none"), "mono"),
          fact(t("caps.context.limit"), ktok(result.limit || 0), "mono"),
          fact(t("caps.context.used"), num(result.used), "mono")
        ),
        result.outcome === "test-limit" ? noteLine(t("caps.context.testLimit"), "") : null,
        result.outcome === "budget" ? noteLine(t("caps.context.budget"), "") : null,
        result.outcome === "inconclusive" ? noteLine(t("caps.context.inconclusive")) : null,
        result.truncated ? noteLine(t("caps.context.truncated", { sent: num(result.truncated.sent), got: num(result.truncated.reported) })) : null,
        result.firstRejected?.error ? h("p", { class: "note mono", text: result.firstRejected.error }) : null
      ];
    },
    needle(result) {
      return [
        facts((result.items || []).map((item) => fact(t("caps.needle.depth", { n: item.depth }), t(`caps.needle.${item.outcome}`), item.outcome === "hit" ? "" : "mono"))),
        h("p", { class: "note", text: t("caps.needle.about", { n: ktok(result.length || 0) }) }),
        ...(result.items || []).filter((item) => item.error).slice(0, 1).map((item) => errorLine(item.error))
      ];
    }
  };
  function testCard(test, run) {
    const result = test.result || {};
    const body = isLive(test.status) || test.status === "skipped" || test.status === "stopped" ? [h("p", { class: "note", text: t(`caps.state.${test.status}`) })] : [...RENDER[test.id]?.(result, run) || [], result.error ? errorLine(result.error) : null];
    return h(
      "section",
      { class: "scard", "aria-label": t(`caps.test.${test.id}`), dataset: test.status === "warn" ? { warn: "", test: test.id } : { test: test.id } },
      h("div", { class: "scard-head" }, h("h3", { class: "grow", text: t(`caps.test.${test.id}`) }), badge(test.status)),
      h("div", { class: "scard-sec" }, body)
    );
  }
  function runResult(run, title = t("caps.result")) {
    const meta = [
      `${run.target.providerName} / ${run.target.model}`,
      run.target.keyHint || null,
      apiLabel(run.api),
      run.client && run.client !== "standard" ? run.client : null,
      run.presetName ? presetName(run.presetName) : null,
      fmtFull(run.createdAt)
    ].filter(Boolean).join(" · ");
    return h(
      "div",
      { class: "stack gap-12" },
      h("div", { class: "row gap-8 wrap" }, h("h2", { class: "sub-title grow", text: title }), badge(run.status), h("span", { class: "small muted mono", text: meta })),
      run.error ? errorLine(run.error) : null,
      (run.notes || []).map((text) => noteLine(text, "")),
      // 先一行总览（每项的结论，点一下跳到那一项），下面每项一张通栏卡片。
      run.tests.length > 1 ? h("div", { class: "cap-overview" }, run.tests.map((test) => {
        const cell = h(
          "button",
          { type: "button", class: "cap-ov", dataset: { s: STATUS_TONE[test.status] || "stopped" } },
          h("span", { class: "cap-ov-name", text: t(`caps.test.${test.id}`) }),
          badge(test.status)
        );
        cell.addEventListener("click", () => cell.closest(".stack")?.querySelector(`[data-test="${test.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
        return cell;
      })) : null,
      h("div", { class: "cap-cards" }, run.tests.map((test) => testCard(test, run)))
    );
  }
  function runTab(root, offs) {
    const testsBox = h("div", { class: "check-list cap-tests" });
    const optionsBox = h("div", { class: "form-grid" });
    const resultBox = h("div", { class: "stack gap-12" });
    const recentBox = h("div", {});
    let config = null;
    let ready = false;
    const targets = targetPanel(draft2, { onChange: () => {
      if (!ready) return;
      config?.refresh();
      paintActions();
    } });
    config = configPanel(draft2, { models: targets.models });
    function paintTests() {
      mount(testsBox, TESTS.map((id) => {
        const box = h("input", { type: "checkbox", class: "check", checked: draft2.tests.has(id) });
        box.addEventListener("change", () => {
          if (box.checked) draft2.tests.add(id);
          else draft2.tests.delete(id);
          paintOptions();
          paintActions();
        });
        return h(
          "label",
          { class: "check-row" },
          box,
          h("span", { class: "stack gap-2 grow" }, h("b", { text: t(`caps.test.${id}`) }), h("span", { class: "small muted", text: t(`caps.test.${id}.hint`) }))
        );
      }));
    }
    function multiCheck(list, current2, label, onChange) {
      return h("div", { class: "check-list inline", role: "group", "aria-label": label }, list.map((item) => {
        const box = h("input", { type: "checkbox", class: "check", checked: current2().includes(item.id) });
        box.addEventListener("change", () => {
          const now = current2();
          const next = box.checked ? [.../* @__PURE__ */ new Set([...now, item.id])] : now.filter((id) => id !== item.id);
          onChange(next);
        });
        return h("label", { class: "check-row" }, box, h("span", { text: bankName(item) }), item.builtin ? h("span", { class: "chip", text: t("caps.builtin") }) : null);
      }));
    }
    function paintOptions() {
      const o = draft2.options;
      const pickNumber = (key, values, format) => select({
        value: String(o[key]),
        options: values.map((value) => ({ value: String(value), label: format(value) })),
        onChange: (value) => {
          o[key] = Number(value);
        }
      });
      const parts = [];
      if (draft2.tests.has("maxout")) parts.push(field(t("caps.opt.maxTokens"), pickNumber("maxTokens", MAX_TOKENS, (n) => num(n)), t("caps.opt.maxTokens.hint")));
      if (draft2.tests.has("context")) {
        parts.push(field(t("caps.opt.contextLimit"), pickNumber("contextLimit", CONTEXT_LIMITS, ktok), t("caps.opt.contextLimit.hint")));
        parts.push(field(t("caps.opt.contextBudget"), pickNumber("contextBudget", CONTEXT_BUDGETS, (n) => `${n / 1e6}M tokens`), t("caps.opt.contextBudget.hint")));
      }
      if (draft2.tests.has("needle")) {
        const custom = !NEEDLE_LENGTHS.includes(o.needleLength);
        const kInput = h("input", {
          class: "input input-num mono",
          type: "number",
          min: NEEDLE_MIN_K,
          max: NEEDLE_MAX_K,
          step: 1,
          value: String(Math.round(o.needleLength / 1024)),
          "aria-label": t("caps.opt.needleCustom")
        });
        kInput.addEventListener("change", () => {
          const k = Math.min(NEEDLE_MAX_K, Math.max(NEEDLE_MIN_K, Math.round(Number(kInput.value) || 32)));
          kInput.value = String(k);
          o.needleLength = k * 1024;
        });
        const kBox = h("div", { class: "row gap-8", hidden: !custom }, kInput, h("span", { class: "muted small", text: "K tokens" }));
        const pick = select({
          value: custom ? "custom" : String(o.needleLength),
          options: [...NEEDLE_LENGTHS.map((value) => ({ value: String(value), label: ktok(value) })), { value: "custom", label: t("caps.opt.needleCustom") }],
          onChange: (value) => {
            if (value === "custom") {
              kBox.hidden = false;
              kInput.focus();
              return;
            }
            kBox.hidden = true;
            o.needleLength = Number(value);
            kInput.value = String(Math.round(o.needleLength / 1024));
          }
        });
        parts.push(field(t("caps.opt.needleLength"), h("div", { class: "row gap-8 wrap" }, pick, kBox), t("caps.opt.needleLength.hint")));
      }
      if (draft2.tests.has("qa")) {
        const valid = data.bank.questions.map((q) => q.id);
        o.questions = o.questions.filter((id) => valid.includes(id));
        if (!o.questions.length && valid.length) o.questions = [valid[0]];
        const el = field(t("caps.opt.questions"), multiCheck(data.bank.questions, () => o.questions, t("caps.opt.questions"), (next) => {
          o.questions = next;
          paintActions();
        }), t("caps.opt.questions.hint"));
        el.classList.add("full");
        parts.push(el);
      }
      if (draft2.tests.has("draw")) {
        const valid = data.bank.prompts.map((p) => p.id);
        o.prompts = o.prompts.filter((id) => valid.includes(id));
        if (!o.prompts.length && valid.length) o.prompts = [valid[0]];
        const el = field(t("caps.opt.prompts"), multiCheck(data.bank.prompts, () => o.prompts, t("caps.opt.prompts"), (next) => {
          o.prompts = next;
          paintActions();
        }), t("caps.opt.prompts.hint"));
        el.classList.add("full");
        parts.push(el);
      }
      mount(optionsBox, parts);
      optionsPanel.hidden = !parts.length;
    }
    const startBtn = button(t("caps.start"), { variant: "primary", icon: "play", onClick: async () => {
      const list = targetsBody(draft2);
      if (!list.length) {
        toast(t("caps.needTarget"), "error");
        return;
      }
      const heavy = [...draft2.tests].filter((id) => COST[id] === "high");
      if (heavy.length && !await confirmDialog({ title: t("caps.heavy.title"), message: t("caps.heavy.body"), confirm: t("caps.start") })) return;
      const reply = await api.startCaps({ targets: list, ...configBody(draft2), tests: [...draft2.tests], options: draft2.options });
      const runs = reply?.runs || [];
      for (const run of [...runs].reverse()) upsertRun(run);
      if (reply?.skipped?.length) toast(t("caps.skipped", { n: reply.skipped.length }), "error");
      if (!runs.length) return;
      draft2.selected = runs[0].id;
      draft2.batch = runs.map((run) => run.id);
      config.fold(true);
      await showSelected(true);
      paintRecent();
    } });
    const stopBtn = button(t("caps.stop"), { icon: "stop", onClick: async () => {
      if (draft2.selected) upsertRun(await api.cancelCaps(draft2.selected));
    } });
    const progress = h("span", { class: "progress" });
    function paintActions() {
      const qaEmpty = draft2.tests.has("qa") && !draft2.options.questions.length;
      const drawEmpty = draft2.tests.has("draw") && !draft2.options.prompts.length;
      startBtn.disabled = !draft2.tests.size || qaEmpty || drawEmpty || !targetsReady(draft2);
      const run = data.runs.find((item) => item.id === draft2.selected);
      stopBtn.hidden = !run || !isLive(run.status);
      progress.textContent = run && isLive(run.status) ? t("caps.progress", { done: run.tests.filter((test) => !isLive(test.status)).length, n: run.tests.length, current: run.current ? t(`caps.test.${run.current}`) : "…" }) : "";
    }
    async function showSelected(force = false) {
      const summary = data.runs.find((item) => item.id === draft2.selected);
      if (!summary) {
        mount(resultBox);
        return;
      }
      let run;
      try {
        run = await fullRun(summary.id, force || isLive(summary.status));
      } catch (error) {
        mount(resultBox, errorState(t("err.view"), error, () => showSelected(true)));
        return;
      }
      mount(resultBox, runResult(run));
    }
    function paintRecent() {
      const batch = draft2.batch.map((id) => data.runs.find((run) => run.id === id)).filter(Boolean);
      const allLink = button(t("caps.records.all"), { sm: true, variant: "ghost", onClick: () => switchTab("records") });
      if (batch.length < 2) {
        mount(recentBox, data.runs.length ? h("div", { class: "row" }, h("span", { class: "grow" }), allLink) : null);
        return;
      }
      mount(recentBox, h(
        "div",
        { class: "stack gap-8" },
        h("div", { class: "row" }, h("h2", { class: "sub-title grow", text: t("caps.batch", { n: batch.length }) }), allLink),
        h("div", { class: "list" }, batch.map((run) => {
          const row = h(
            "div",
            { class: `list-row clickable${run.id === draft2.selected ? " selected" : ""}`, tabIndex: 0, role: "button" },
            h(
              "div",
              { class: "main" },
              h("b", {}, `${run.target.providerName} / ${run.target.model}`, run.group ? h("span", { class: "chip", text: run.group.name || run.group.id }) : null),
              h("span", { class: "mono", text: apiLabel(run.api) })
            ),
            dots(run),
            badge(run.status)
          );
          const open = () => {
            draft2.selected = run.id;
            paintRecent();
            showSelected();
            paintActions();
          };
          row.addEventListener("click", open);
          row.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              open();
            }
          });
          return row;
        }))
      ));
    }
    const optionsPanel = h(
      "section",
      { class: "panel", "aria-label": t("caps.options") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("caps.options") })),
      h("div", { class: "panel-body" }, optionsBox)
    );
    add(
      root,
      targets.el,
      config.el,
      h(
        "section",
        { class: "panel", "aria-label": t("caps.tests") },
        h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("caps.tests") })),
        h("div", { class: "panel-body" }, testsBox)
      ),
      optionsPanel,
      h("div", { class: "actionbar" }, startBtn, stopBtn, progress),
      resultBox,
      recentBox
    );
    ready = true;
    paintTests();
    paintOptions();
    paintActions();
    paintRecent();
    showSelected();
    let refetch = 0;
    offs.push(on("caps", (event) => {
      if (event?.deleted) return;
      const run = event?.run;
      if (!run?.id) return;
      upsertRun(run);
      paintRecent();
      paintActions();
      if (run.id === draft2.selected) {
        clearTimeout(refetch);
        refetch = setTimeout(() => showSelected(true), event.done ? 0 : 400);
      }
    }));
    offs.push(on("providers", () => targets.render()));
    offs.push(on("presets", () => config.presets()));
    offs.push(on("overrides", () => targets.render()));
    offs.push(() => clearTimeout(refetch));
  }
  function upsertRun(run) {
    const index = data.runs.findIndex((item) => item.id === run.id);
    if (index >= 0) data.runs[index] = { ...data.runs[index], ...run };
    else data.runs.unshift(run);
    data.full.delete(run.id);
  }
  var RESULTS = ["pass", "warn", "fail", "running", "stopped"];
  function recordsTab(root, offs) {
    const r = draft2.records;
    const rangeSlot = h("div", { class: "range-row" });
    const filters = h("div", { class: "filters" });
    const tableSlot = h("div", {});
    const pager = h("div", { class: "pager" });
    const selected = /* @__PURE__ */ new Set();
    const deleteBtn = button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", onClick: async () => {
      const ids = [...selected].filter((id) => !isLive(data.runs.find((run) => run.id === id)?.status));
      if (!ids.length) {
        toast(t("caps.cantDeleteLive"), "error");
        return;
      }
      const ok = await confirmDialog({ title: t("history.delete.title"), message: t("caps.records.delete", { n: ids.length }), confirm: t("common.delete"), danger: true });
      if (!ok) return;
      await api.deleteCaps(ids);
      const gone = new Set(ids);
      data.runs = data.runs.filter((run) => !gone.has(run.id));
      for (const id of ids) data.full.delete(id);
      draft2.batch = draft2.batch.filter((id) => !gone.has(id));
      if (gone.has(draft2.selected)) draft2.selected = null;
      selected.clear();
      toast(t("history.deleted", { n: ids.length }), "ok");
      paintTable();
    } });
    const matches = (run) => {
      const { from, to } = rangeBounds(r.range);
      if (from && run.createdAt < from) return false;
      if (to && run.createdAt >= to) return false;
      if (r.providerId && run.target.providerId !== r.providerId) return false;
      if (r.model && run.target.model !== r.model) return false;
      if (r.groupId && run.group?.id !== r.groupId) return false;
      if (r.origin && run.origin !== r.origin) return false;
      if (r.test && !run.tests.some((test) => test.id === r.test)) return false;
      if (r.result) {
        const overall = overallOf(run);
        const bucket = isLive(overall) ? "running" : ["stopped", "interrupted", "failed"].includes(overall) ? "stopped" : overall;
        if (bucket !== r.result) return false;
      }
      return true;
    };
    const filtered = () => r.providerId || r.model || r.groupId || r.origin || r.test || r.result || !rangeIsAll(r.range);
    function paintFilters() {
      mount(rangeSlot, dateRange({ value: r.range, onChange: (next) => {
        r.range = next;
        changed();
      } }));
      const modelBox = combobox({
        value: r.model,
        free: true,
        placeholder: t("filter.model"),
        aria: t("filter.model"),
        options: () => [{ value: "", label: t("filter.allModels") }, ...(providerById(r.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id }))],
        onChange: (v) => {
          r.model = v;
          changed();
        }
      });
      const pick = (key, aria, all, options) => select({ aria, value: r[key], options: [{ value: "", label: all }, ...options], onChange: (v) => {
        r[key] = v;
        changed();
      } });
      mount(
        filters,
        pick("providerId", t("col.provider"), t("filter.allProviders"), state.providers.map((p) => ({ value: p.id, label: p.name }))),
        modelBox,
        state.groups.length ? pick("groupId", t("group.term"), t("group.all"), state.groups.map((group) => ({ value: group.id, label: group.name || group.id }))) : null,
        pick("result", t("caps.records.result"), t("caps.records.allResults"), RESULTS.map((v) => ({ value: v, label: t(`caps.records.r.${v}`) }))),
        pick("test", t("caps.tests"), t("caps.records.allTests"), TESTS.map((id) => ({ value: id, label: t(`caps.test.${id}`) }))),
        pick("origin", t("col.origin"), t("filter.allOrigins"), ["manual", "schedule"].map((v) => ({ value: v, label: t(`origin.${v}`) }))),
        h("span", { class: "grow" }),
        h("span", { class: "toolbar-actions" }, deleteBtn)
      );
    }
    function changed() {
      selected.clear();
      paintTable();
    }
    function paintSelection() {
      const n = selected.size;
      deleteBtn.disabled = n === 0;
      deleteBtn.querySelector("span").textContent = n ? `${t("common.delete")} (${n})` : t("common.delete");
    }
    function paintTable() {
      if (r.open) return paintDetail();
      rangeSlot.hidden = filters.hidden = false;
      const rows = data.runs.filter(matches);
      for (const id of [...selected]) if (!rows.some((run) => run.id === id)) selected.delete(id);
      paintSelection();
      mount(pager, rows.length ? h("span", { class: "mono", text: t("history.count", { n: rows.length, total: data.runs.length }) }) : null);
      if (!rows.length) {
        mount(tableSlot, empty(
          filtered() ? t("history.noMatch") : t("caps.records.empty"),
          filtered() ? button(t("filter.clear"), { onClick: () => {
            Object.assign(r, { range: { kind: "all" }, providerId: "", model: "", groupId: "", origin: "", test: "", result: "" });
            paintFilters();
            changed();
          } }) : null
        ));
        return;
      }
      const allBox = h("input", { type: "checkbox", class: "check", "aria-label": t("history.selectAll") });
      allBox.checked = rows.every((run) => selected.has(run.id));
      allBox.indeterminate = !allBox.checked && rows.some((run) => selected.has(run.id));
      allBox.addEventListener("change", () => {
        if (allBox.checked) for (const run of rows) selected.add(run.id);
        else selected.clear();
        paintTable();
      });
      mount(tableSlot, h("div", { class: "table-wrap" }, h(
        "table",
        { class: "tbl tbl-runs" },
        h("thead", {}, h(
          "tr",
          {},
          h("th", { class: "tight" }, h("span", { class: "check-hit" }, allBox)),
          h("th", { text: t("col.time") }),
          h("th", { text: t("col.provider") }),
          h("th", { text: t("col.model") }),
          h("th", { text: t("col.apiClient") }),
          h("th", { text: t("caps.tests") }),
          h("th", { text: t("caps.records.result") }),
          h("th", { class: "num", text: t("col.duration") }),
          h("th", { text: t("col.origin") })
        )),
        h("tbody", {}, rows.map((run) => rowEl(run, allBox, rows)))
      )));
    }
    function rowEl(run, allBox, rows) {
      const box = h("input", { type: "checkbox", class: "check", checked: selected.has(run.id), "aria-label": t("history.selectRow", { model: run.target.model }) });
      box.addEventListener("change", () => {
        if (box.checked) selected.add(run.id);
        else selected.delete(run.id);
        allBox.checked = rows.every((item) => selected.has(item.id));
        allBox.indeterminate = !allBox.checked && rows.some((item) => selected.has(item.id));
        tr.setAttribute("aria-selected", box.checked ? "true" : "false");
        paintSelection();
      });
      const tr = h(
        "tr",
        { class: "clickable", "aria-selected": selected.has(run.id) ? "true" : "false" },
        h("td", { class: "tight" }, h("label", { class: "check-hit" }, box)),
        h("td", { class: "mono", text: fmtTime(run.createdAt), title: fmtTime(run.createdAt, { seconds: true }) }),
        h(
          "td",
          {},
          run.group ? [h("span", { class: "chip", text: run.group.name || run.group.id }), " "] : null,
          run.target.providerName || run.target.providerId || "—",
          run.target.keyHint ? h("div", { class: "small faint mono ellipsis", style: "max-width:300px", text: run.target.keyHint }) : null
        ),
        h("td", { class: "mono", text: run.target.model, title: run.target.model }),
        h("td", { class: "muted", text: `${apiShort(run.api)} · ${clientLabel(run.client)}` }),
        h("td", {}, dots(run)),
        h("td", {}, badge(overallOf(run))),
        h("td", { class: "num", text: run.finishedAt ? fmtDuration(run.finishedAt - run.createdAt) : "—" }),
        h("td", { class: "muted", text: t(`origin.${run.origin || "manual"}`) })
      );
      tr.addEventListener("click", (event) => {
        if (event.target.closest("input,label,a,button")) return;
        r.open = run.id;
        paintTable();
      });
      return tr;
    }
    async function paintDetail() {
      rangeSlot.hidden = filters.hidden = true;
      mount(pager);
      const back = button(t("caps.records.back"), { sm: true, variant: "ghost", icon: "left", onClick: () => {
        r.open = null;
        paintTable();
      } });
      mount(tableSlot, h("div", { class: "stack gap-12" }, h("div", {}, back), skeleton?.(3) || null));
      let run;
      try {
        run = await fullRun(r.open, isLive(data.runs.find((item) => item.id === r.open)?.status));
      } catch (error) {
        mount(tableSlot, h("div", { class: "stack gap-12" }, h("div", {}, back), errorState(t("err.view"), error, () => paintDetail())));
        return;
      }
      if (!r.open || r.open !== run.id) return;
      mount(tableSlot, h("div", { class: "stack gap-12" }, h("div", {}, back), runResult(run, `${run.target.providerName} / ${run.target.model}`)));
    }
    add(root, rangeSlot, filters, tableSlot, pager);
    paintFilters();
    paintTable();
    let timer = 0;
    offs.push(on("caps", (event) => {
      const run = event?.run;
      if (!run?.id || event?.deleted) return;
      upsertRun(run);
      clearTimeout(timer);
      timer = setTimeout(() => r.open ? r.open === run.id ? paintDetail() : null : paintTable(), r.open ? 400 : 300);
    }));
    offs.push(on("providers", paintFilters));
    offs.push(() => clearTimeout(timer));
  }
  function galleryTab(root) {
    const g = draft2.gallery;
    const rangeSlot = h("div", { class: "range-row" });
    const filters = h("div", { class: "filters" });
    const grid = h("div", {});
    const selected = /* @__PURE__ */ new Set();
    let items = [];
    let token = 0;
    const deleteBtn = button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", onClick: async () => {
      const ids = [...selected];
      const ok = await confirmDialog({ title: t("caps.gallery.delete.title"), message: t("caps.gallery.delete.message", { n: ids.length }), confirm: t("common.delete"), danger: true });
      if (!ok) return;
      const reply = await api.deleteCapsArt(ids);
      for (const id of reply?.runIds || []) data.full.delete(id);
      selected.clear();
      toast(t("caps.gallery.deleted", { n: reply?.deleted?.length ?? ids.length }), "ok");
      paint();
    } });
    const allBtn = button(t("caps.gallery.selectAll"), { sm: true, variant: "ghost", onClick: () => {
      const every = items.length > 0 && items.every((item) => selected.has(item.artId));
      if (every) selected.clear();
      else for (const item of items) selected.add(item.artId);
      for (const tile of grid.querySelectorAll(".cap-tile[data-art]")) {
        const on2 = selected.has(tile.dataset.art);
        tile.classList.toggle("selected", on2);
        tile.querySelector(".cap-pick")?.setAttribute("aria-pressed", String(on2));
      }
      paintSelection();
    } });
    function paintSelection() {
      const n = selected.size;
      grid.querySelector(".cap-gallery")?.classList.toggle("selecting", n > 0);
      deleteBtn.disabled = n === 0;
      deleteBtn.querySelector("span").textContent = n ? `${t("common.delete")} (${n})` : t("common.delete");
      allBtn.hidden = !items.length;
      allBtn.querySelector("span").textContent = items.length && items.every((item) => selected.has(item.artId)) ? t("caps.gallery.selectNone") : t("caps.gallery.selectAll");
    }
    function paintFilters() {
      mount(rangeSlot, dateRange({ value: g.range, onChange: (next) => {
        g.range = next;
        changed();
      } }));
      const modelBox = combobox({
        value: g.model,
        free: true,
        placeholder: t("filter.model"),
        aria: t("filter.model"),
        options: () => [{ value: "", label: t("filter.allModels") }, ...(providerById(g.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id }))],
        onChange: (v) => {
          g.model = v;
          changed();
        }
      });
      mount(
        filters,
        select({ aria: t("col.provider"), value: g.providerId, options: [{ value: "", label: t("filter.allProviders") }, ...state.providers.map((p) => ({ value: p.id, label: p.name }))], onChange: (v) => {
          g.providerId = v;
          changed();
        } }),
        modelBox,
        state.groups.length ? select({ aria: t("group.term"), value: g.groupId, options: [{ value: "", label: t("group.all") }, ...state.groups.map((group) => ({ value: group.id, label: group.name || group.id }))], onChange: (v) => {
          g.groupId = v;
          changed();
        } }) : null,
        select({ aria: t("col.origin"), value: g.origin, options: [{ value: "", label: t("filter.allOrigins") }, ...["manual", "schedule"].map((v) => ({ value: v, label: t(`origin.${v}`) }))], onChange: (v) => {
          g.origin = v;
          changed();
        } }),
        select({ aria: t("caps.gallery.filter"), value: g.promptId, options: [{ value: "", label: t("caps.gallery.all") }, ...data.bank.prompts.map((p) => ({ value: p.id, label: bankName(p) }))], onChange: (v) => {
          g.promptId = v;
          changed();
        } }),
        h("span", { class: "grow" }),
        h("span", { class: "toolbar-actions" }, allBtn, deleteBtn)
      );
    }
    function changed() {
      selected.clear();
      paint();
    }
    function paintTiles() {
      paintSelection();
      if (!items.length) {
        const filtered = g.providerId || g.model || g.groupId || g.origin || g.promptId || !rangeIsAll(g.range);
        mount(grid, empty(t(filtered ? "caps.gallery.noMatch" : "caps.gallery.empty")));
        return;
      }
      mount(grid, h("div", { class: `cap-gallery wide${selected.size ? " selecting" : ""}` }, items.map((item) => {
        const name = nameOf(item.promptId, item.name);
        const toggle2 = () => {
          const on2 = !selected.has(item.artId);
          if (on2) selected.add(item.artId);
          else selected.delete(item.artId);
          tile.classList.toggle("selected", on2);
          pick.setAttribute("aria-pressed", String(on2));
          paintSelection();
        };
        const pick = h("button", { type: "button", class: "cap-pick", "aria-label": t("caps.gallery.select"), "aria-pressed": String(selected.has(item.artId)), title: t("caps.gallery.select") }, icon("check", 14));
        pick.addEventListener("click", (event) => {
          event.stopPropagation();
          toggle2();
        });
        const tile = h(
          "div",
          { class: `cap-tile${selected.has(item.artId) ? " selected" : ""}`, "data-art": item.artId, role: "button", tabIndex: 0, title: t("caps.draw.open") },
          pick,
          item.missing ? h("div", { class: "cap-art cap-art-missing" }, h("span", { text: t("caps.gallery.missing") })) : frame2(item.artId, name),
          h(
            "span",
            { class: "cap-tile-cap" },
            h("b", { class: "ellipsis", text: `${item.target.providerName} / ${item.target.model}` }),
            h("span", { class: "mono faint", text: `${name} · ${relTime(item.createdAt)}` })
          )
        );
        const open = () => selected.size ? toggle2() : openArt(item, item);
        tile.addEventListener("click", open);
        tile.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
          }
        });
        return tile;
      })));
    }
    async function paint() {
      const mine = ++token;
      mount(grid, skeleton?.(3) || null);
      const { from, to } = rangeBounds(g.range);
      let reply;
      try {
        reply = await api.capsGallery({ providerId: g.providerId, model: g.model, groupId: g.groupId, origin: g.origin, promptId: g.promptId, ...from ? { from } : {}, ...to ? { to } : {} });
      } catch (error) {
        if (mine === token) mount(grid, errorState(t("err.view"), error, () => paint()));
        return;
      }
      if (mine !== token) return;
      items = reply?.items || [];
      for (const id of [...selected]) if (!items.some((item) => item.artId === id)) selected.delete(id);
      paintTiles();
    }
    add(root, h("p", { class: "note", text: t("caps.gallery.intro") }), rangeSlot, filters, grid);
    paintFilters();
    paint();
  }
  function bankTab(root, rerender) {
    const strip = (item) => {
      const { builtin, ...rest } = item;
      return builtin ? { ...rest, builtin: true } : rest;
    };
    const current2 = () => ({ prompts: data.bank.prompts.map(strip), questions: data.bank.questions.map(strip) });
    let chain = Promise.resolve();
    const save2 = (next, quiet = false) => {
      data.bank = { prompts: next.prompts, questions: next.questions };
      rerender();
      chain = chain.then(async () => {
        try {
          data.bank = await api.saveCapsBank(next);
          if (!quiet) toast(t("common.saved"), "ok");
        } catch (error) {
          toast(String(error?.message || error), "error");
          await load(true).catch(() => {
          });
        }
        rerender();
      });
      return chain;
    };
    const live = h("div", { class: "sr", role: "status", "aria-live": "polite" });
    function editPrompt(existing) {
      const shownName = existing ? bankName(existing) : "";
      const name = h("input", { class: "input", type: "text", maxLength: 80, value: shownName, placeholder: t("caps.bank.promptName.placeholder") });
      const text = h("textarea", { class: "textarea mono", rows: 6, spellcheck: false, value: existing?.text || "", placeholder: t("caps.bank.promptText.placeholder") });
      const dlg = dialog({
        title: t(existing ? "caps.bank.editPrompt" : "caps.bank.addPrompt"),
        body: h("div", { class: "stack gap-12" }, field(t("caps.bank.promptName"), name), field(t("caps.bank.promptText"), text, t("caps.bank.promptText.hint"))),
        footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
          if (!name.value.trim() || !text.value.trim()) {
            toast(t("caps.bank.required"), "error");
            return;
          }
          const next = current2();
          const untouched = existing?.builtin && name.value.trim() === shownName && text.value === existing.text;
          const item = untouched ? strip(existing) : { id: existing?.id || `cp_${Date.now().toString(36)}`, name: name.value.trim(), text: text.value };
          next.prompts = existing ? next.prompts.map((p) => p.id === existing.id ? item : p) : [...next.prompts, item];
          dlg.close();
          await save2(next);
        } })]
      });
      name.focus();
    }
    function editQuestion(existing) {
      const shownTitle = existing ? bankName(existing) : "";
      const title = h("input", { class: "input", type: "text", maxLength: 80, value: shownTitle, placeholder: t("caps.bank.qTitle.placeholder") });
      const prompt = h("textarea", { class: "textarea", rows: 8, value: existing?.prompt || "", placeholder: t("caps.bank.qPrompt.placeholder") });
      const answer = h("input", { class: "input mono", type: "text", maxLength: 2e3, value: existing?.answer || "" });
      const match = select({ aria: t("caps.bank.qMatch"), value: existing?.match || "contains", options: MATCHES.map((m) => ({ value: m, label: t(`caps.match.${m}`) })) });
      const dlg = dialog({
        title: t(existing ? "caps.bank.editQuestion" : "caps.bank.addQuestion"),
        cls: "wide",
        body: h(
          "div",
          { class: "stack gap-12" },
          field(t("caps.bank.qTitle"), title),
          field(t("caps.bank.qPrompt"), prompt, t("caps.bank.qPrompt.hint")),
          h("div", { class: "form-grid" }, field(t("caps.bank.qAnswer"), answer), field(t("caps.bank.qMatch"), match, t("caps.bank.qMatch.hint")))
        ),
        footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
          if (!title.value.trim() || !prompt.value.trim() || match.value !== "manual" && !answer.value.trim()) {
            toast(t("caps.bank.required"), "error");
            return;
          }
          const next = current2();
          const untouched = existing?.builtin && title.value.trim() === shownTitle && prompt.value === existing.prompt && answer.value.trim() === existing.answer && match.value === existing.match;
          const item = untouched ? strip(existing) : { id: existing?.id || `cq_${Date.now().toString(36)}`, title: title.value.trim(), prompt: prompt.value, answer: answer.value.trim(), match: match.value };
          next.questions = existing ? next.questions.map((q) => q.id === existing.id ? item : q) : [...next.questions, item];
          dlg.close();
          await save2(next);
        } })]
      });
      title.focus();
    }
    function section(key, label, addLabel, onAdd, subOf, onEdit) {
      const items = data.bank[key];
      const sorter = sortable({
        ids: () => data.bank[key].map((item) => item.id),
        live,
        move: (order, announce) => {
          const next = current2();
          const byId = new Map(next[key].map((item) => [item.id, item]));
          next[key] = order.map((id) => byId.get(id)).filter(Boolean);
          live.textContent = announce;
          save2(next, true);
        }
      });
      const many = items.length > 1;
      const rows = items.map((item) => {
        const name = bankName(item);
        const row = h("div", { class: "list-row", dataset: { id: item.id } });
        add(
          row,
          many ? sorter.handle(item.id, row, name) : null,
          h(
            "div",
            { class: "main" },
            h("b", {}, name, item.builtin ? h("span", { class: "chip", text: t("caps.builtin") }) : null),
            h("span", { class: "cap-clamp", text: subOf(item) })
          ),
          h(
            "div",
            { class: "acts" },
            button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => onEdit(item) }),
            button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({
                title: t("caps.bank.delete.title"),
                message: t(item.builtin ? "caps.bank.delete.builtin" : "caps.bank.delete.message", { name }),
                confirm: t("common.delete"),
                danger: true
              });
              if (!ok) return;
              const next = current2();
              next[key] = next[key].filter((other) => other.id !== item.id);
              await save2(next);
            } }),
            many ? sorter.menu(item.id, name) : null
          )
        );
        return row;
      });
      return h(
        "section",
        { class: "stack gap-8", "aria-label": label },
        h("div", { class: "row" }, h("h2", { class: "sub-title grow", text: label }), button(addLabel, { sm: true, icon: "plus", onClick: onAdd })),
        items.length ? h("div", { class: `list${many ? " sortable" : ""}` }, rows) : empty(t("caps.bank.empty")),
        many ? h("p", { class: "note", text: t("caps.bank.orderHint") }) : null
      );
    }
    add(
      root,
      section("prompts", t("caps.bank.prompts"), t("caps.bank.addPrompt"), () => editPrompt(null), (item) => item.text, editPrompt),
      h("hr", { class: "divider" }),
      section(
        "questions",
        t("caps.bank.questions"),
        t("caps.bank.addQuestion"),
        () => editQuestion(null),
        (item) => `${t("caps.bank.answerIs", { answer: item.answer || "—", match: t(`caps.match.${item.match}`) })} · ${item.prompt.replace(/\s+/g, " ").slice(0, 120)}`,
        editQuestion
      ),
      live
    );
  }
  var switchTab = () => {
  };
  function mount3(root) {
    initDraft2();
    const offs = [];
    const tabBar = tabs({
      label: t("nav.caps"),
      value: draft2.tab,
      items: ["run", "records", "gallery", "bank"].map((id) => ({ id, label: t(`caps.tab.${id}`) })),
      onChange: (id) => {
        draft2.tab = id;
        render();
      }
    });
    const body = h("div", { class: "stack gap-12 cap-page" });
    add(root, h("div", { class: "stack gap-16" }, tabBar, body));
    let inner = [];
    function render() {
      for (const off of inner) off?.();
      inner = [];
      mount(body);
      if (!data.loaded) {
        mount(body, skeleton?.(4) || null);
        load().then(render).catch((error) => mount(body, errorState(t("err.view"), error, () => load(true).then(render))));
        return;
      }
      if (draft2.tab === "gallery") galleryTab(body);
      else if (draft2.tab === "records") recordsTab(body, inner);
      else if (draft2.tab === "bank") bankTab(body, render);
      else runTab(body, inner);
    }
    switchTab = (id) => {
      draft2.tab = id;
      tabBar.set?.(id);
      render();
    };
    render();
    offs.push(on("capsBank", (event) => {
      if (event?.bank) data.bank = event.bank;
    }));
    return () => {
      for (const off of [...inner, ...offs]) off?.();
    };
  }

  // page/ui/views/board.js
  var board_exports = {};
  __export(board_exports, {
    mount: () => mount4
  });
  function loadCollapsed() {
    try {
      const list = JSON.parse(local.get("board.collapsed") || "[]");
      return new Set(Array.isArray(list) ? list.filter((item) => typeof item === "string") : []);
    } catch {
      return /* @__PURE__ */ new Set();
    }
  }
  var ui = { abnormal: false, providerId: "", q: "", stat: "", collapsed: loadCollapsed() };
  var STAT_OF = { match: "match", weak: "doubt", family: "doubt", mismatch: "mismatch", unlisted: "other", failed: "other" };
  var statOf = (item) => item?.last?.verdict ? STAT_OF[item.last.verdict] || "other" : "never";
  function statOk(item) {
    if (!ui.stat) return true;
    if (item.delisted) return false;
    const kind = statOf(item);
    return ui.stat === "checked" ? kind !== "never" : kind === ui.stat;
  }
  var saveCollapsed = () => local.set("board.collapsed", JSON.stringify([...ui.collapsed]));
  var heads = [];
  function paintHead(head) {
    const anyOpen = head.keys.some((key) => !ui.collapsed.has(key));
    head.btn.replaceChildren(icon(anyOpen ? "up" : "down", 14), h("span", { text: t(anyOpen ? "board.collapseAll" : "board.expandAll") }));
    head.btn.setAttribute("aria-label", `${head.label} · ${t(anyOpen ? "board.collapseAll" : "board.expandAll")}`);
    head.btn.dataset.open = anyOpen ? "1" : "0";
  }
  var syncHeads = () => heads.forEach(paintHead);
  function stripColumns(cell) {
    let recent = Array.isArray(cell.recent) ? cell.recent.filter(Boolean) : [];
    const last = cell.last?.verdict;
    if (recent.length > 1 && last && recent[0] === last && recent[recent.length - 1] !== last) recent = [...recent].reverse();
    return recent.slice(-12).map((verdict) => ({
      level: SEVERITY[verdict] || 1,
      tall: verdict === "unlisted" || verdict === "failed" ? 0.5 : 1
    }));
  }
  function openCheckup(provider) {
    const models = provider.models || [];
    const chosen = new Set(models.map((m) => m.id));
    let presetId = presetById(state.settings.defaultPresetId)?.id || state.presets[0]?.id || "";
    const estimate = h("p", { class: "note mono" });
    const paint = () => {
      const rounds = presetById(presetId)?.config?.rounds || DEFAULT_CONFIG.rounds;
      const times = accounts && pickedKeys.size > 1 ? pickedKeys.size : 1;
      const n = chosen.size * times * rounds;
      estimate.textContent = times > 1 ? t("checkup.estimateAccts", { n, models: chosen.size, accts: times, rounds, total: n * 3 }) : t("checkup.estimate", { n, models: chosen.size, rounds, total: n * 3 });
      startBtn.disabled = chosen.size === 0;
    };
    const list = h("div", { class: "model-list", style: "max-height:240px" }, models.map((model) => {
      const box = h("input", { type: "checkbox", class: "check", checked: true });
      box.addEventListener("change", () => {
        if (box.checked) chosen.add(model.id);
        else chosen.delete(model.id);
        paint();
      });
      return h("label", { class: "list-row", style: "cursor:pointer" }, box, h("span", { class: "mono small ellipsis", text: model.id }));
    }));
    const setAll = (value) => {
      for (const box of list.querySelectorAll("input")) box.checked = value;
      chosen.clear();
      if (value) for (const model of models) chosen.add(model.id);
      paint();
    };
    const accounts = provider.kind === "gateway";
    const allKeys = accounts ? (provider.keys || []).filter((key) => key.account) : provider.keys || [];
    const pickedKeys = /* @__PURE__ */ new Set();
    const keyHint = h("p", { class: "note" });
    const paintKeys = () => {
      keyHint.textContent = accounts ? pickedKeys.size === 0 ? t("checkup.accts.auto") : pickedKeys.size === 1 ? t("checkup.accts.one") : t("checkup.accts.each", { n: pickedKeys.size }) : pickedKeys.size === 0 ? t("checkup.keys.auto") : pickedKeys.size === 1 ? t("checkup.keys.one") : t("checkup.keys.spread", { n: pickedKeys.size });
      if (ready) paint();
    };
    let ready = false;
    const keyList = allKeys.length >= 2 ? h("div", { class: "member-list", role: "group", "aria-label": t("detect.key") }, allKeys.map((key) => {
      const box = h("input", { type: "checkbox", class: "check", disabled: Boolean(key.off) });
      box.addEventListener("change", () => {
        if (box.checked) pickedKeys.add(key.id);
        else pickedKeys.delete(key.id);
        paintKeys();
      });
      return h(
        "label",
        { class: `member-row${key.off ? " disabled off" : ""}` },
        box,
        h("span", { class: `name ellipsis${accounts ? " mono grow" : ""}`, text: key.name || t("detect.keyUnnamed"), title: accounts ? key.name : void 0 }),
        h("span", { class: `mono faint ellipsis${accounts ? "" : " grow"}`, text: accounts ? key.plan || "" : key.hint || "…" }),
        key.off ? h("span", { class: "chip off", text: t("checkup.keys.off") }) : key.concurrency ? h("span", { class: "small faint", text: t("detect.keyCap", { n: key.concurrency }) }) : null
      );
    })) : null;
    paintKeys();
    const startBtn = button(t("checkup.start"), { variant: "primary", icon: "play", onClick: async () => {
      const body = { providerId: provider.id };
      if (presetId) body.presetId = presetId;
      if (chosen.size !== models.length) body.models = [...chosen];
      const keyIds = allKeys.filter((key) => pickedKeys.has(key.id) && !key.off).map((key) => key.id);
      if (keyIds.length === 1) body.keyId = keyIds[0];
      else if (keyIds.length > 1) body.keyIds = keyIds;
      if (accounts && keyIds.length > 1) body.eachKey = true;
      const result = await api.checkup(body);
      adoptBatch(result?.runs || [], result?.batchId, { openDetect: dlg.el.open });
      toast(t("checkup.started", { n: result?.runs?.length ?? chosen.size }), "ok");
      dlg.close();
    } });
    const dlg = dialog({
      title: t("checkup.title", { name: provider.name }),
      body: [
        field(t("detect.preset"), select({
          value: presetId,
          options: state.presets.length ? state.presets.map((p) => ({ value: p.id, label: presetName(p.name) })) : [{ value: "", label: t("checkup.defaultPreset") }],
          onChange: (id) => {
            presetId = id;
            paint();
          }
        })),
        keyList ? h("div", { class: "stack gap-6" }, h("span", { class: "field-label", text: t(accounts ? "checkup.accts" : "checkup.keys") }), keyList, keyHint) : null,
        h(
          "div",
          { class: "stack" },
          h(
            "div",
            { class: "row" },
            h("span", { class: "field-label grow", text: t("checkup.models", { n: models.length }) }),
            button(t("common.all"), { sm: true, variant: "ghost", onClick: () => setAll(true) }),
            button(t("common.none"), { sm: true, variant: "ghost", onClick: () => setAll(false) })
          ),
          models.length ? list : h("p", { class: "note", text: t("detect.noModels") })
        ),
        estimate,
        h("p", { class: "note", text: t("checkup.note") })
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), startBtn]
    });
    ready = true;
    paint();
  }
  function openGroupCheckup(group) {
    const members = group.members || [];
    const chosen = new Set(members.filter((member) => memberUsable(member) && !member.off).map((member) => member.ref));
    let presetId = presetById(state.settings.defaultPresetId)?.id || state.presets[0]?.id || "";
    const estimate = h("p", { class: "note mono" });
    const paint = () => {
      const rounds = presetById(presetId)?.config?.rounds || DEFAULT_CONFIG.rounds;
      estimate.textContent = chosen.size ? t("group.estimate", { n: chosen.size, rounds, total: chosen.size * rounds * 3 }) : t("group.needMember");
      startBtn.disabled = chosen.size === 0;
    };
    const list = h("div", { class: "member-list", role: "group", "aria-label": t("group.members") }, members.map((member) => {
      const usable = memberUsable(member);
      const box = h("input", { type: "checkbox", class: "check", checked: chosen.has(member.ref), disabled: !usable });
      box.addEventListener("change", () => {
        if (box.checked) chosen.add(member.ref);
        else chosen.delete(member.ref);
        paint();
      });
      return h(
        "label",
        { class: `member-row${member.off ? " off" : ""}${usable ? "" : " disabled"}` },
        box,
        h("span", { class: "name ellipsis", text: member.providerName || member.providerId || "?" }),
        h("span", { class: "mono ellipsis grow", text: member.model }),
        h("span", { class: "mono faint nowrap", text: member.keyHint || t("group.keyAuto") }),
        member.off ? h("span", { class: "chip off", text: t("group.memberOff") }) : null,
        usable ? null : h("span", { class: "chip off", text: memberWhyNot(member) })
      );
    }));
    const startBtn = button(t("checkup.start"), { variant: "primary", icon: "play", onClick: async () => {
      const result = await api.checkup({ groupId: group.id, ...presetId ? { presetId } : {}, members: [...chosen] });
      adoptBatch(result?.runs || [], result?.batchId, { openDetect: dlg.el.open });
      const skipped = Array.isArray(result?.skipped) ? result.skipped.length : 0;
      toast(t("checkup.started", { n: result?.runs?.length ?? chosen.size }) + (skipped ? ` · ${t("group.skipped", { n: skipped }).replace(/[:：]$/, "")}` : ""), "ok");
      dlg.close();
    } });
    const dlg = dialog({
      title: t("group.checkup.title", { name: group.name || group.id }),
      body: [
        field(t("detect.preset"), select({
          value: presetId,
          options: state.presets.length ? state.presets.map((p) => ({ value: p.id, label: presetName(p.name) })) : [{ value: "", label: t("checkup.defaultPreset") }],
          onChange: (id) => {
            presetId = id;
            paint();
          }
        })),
        h("div", { class: "stack" }, h("span", { class: "field-label", text: t("group.membersN", { n: members.length }) }), list),
        estimate,
        h("p", { class: "note", text: t("group.explain") })
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), startBtn]
    });
    paint();
  }
  function mount4(root) {
    let data2 = null;
    let error = null;
    let loading2 = true;
    let reloadTimer = 0;
    const offs = [];
    const summary = h("div", {});
    const toolbar = h("div", { class: "filters" });
    const body = h("div", { class: "stack gap-12" });
    add(root, summary, toolbar, body);
    const abnormalBtn = button(t("board.onlyAbnormal"), { sm: true, onClick: () => {
      ui.abnormal = !ui.abnormal;
      if (ui.abnormal) ui.stat = "";
      abnormalBtn.setAttribute("aria-pressed", ui.abnormal ? "true" : "false");
      abnormalBtn.classList.toggle("btn-primary", ui.abnormal);
      render();
    } });
    abnormalBtn.setAttribute("aria-pressed", ui.abnormal ? "true" : "false");
    abnormalBtn.classList.toggle("btn-primary", ui.abnormal);
    const search = h("input", { class: "input search", type: "search", placeholder: t("board.search"), "aria-label": t("board.search"), value: ui.q });
    search.addEventListener("input", () => {
      ui.q = search.value;
      render();
    });
    const providerSlot = h("span", {});
    const updated = h("span", { class: "small faint mono right" });
    const refreshBtn = button("", { icon: "refresh", sm: true, variant: "ghost", title: t("common.refresh"), onClick: () => load2(false) });
    add(toolbar, abnormalBtn, providerSlot, search, updated, refreshBtn);
    function paintProviderFilter() {
      mount(providerSlot, select({
        aria: t("col.provider"),
        value: ui.providerId,
        options: [
          { value: "", label: t("filter.allProviders") },
          ...state.providers.map((p) => ({ value: p.id, label: presetName(p.name) })),
          ...grayOffProviders().map((p) => ({ value: p.id, label: `${presetName(p.name)}（${t("provider.hidden")}）` }))
        ],
        onChange: (id) => {
          ui.providerId = id;
          render();
        }
      }));
    }
    async function load2(quiet) {
      if (!quiet) {
        loading2 = !data2;
        error = null;
        render();
      }
      try {
        data2 = await api.board();
        error = null;
      } catch (err) {
        if (!quiet || !data2) error = err;
      }
      loading2 = false;
      render();
    }
    function allCells() {
      const cells = [...data2?.cells || []];
      const seen = new Set(cells.map((cell) => `${cell.providerId}\0${cell.model}`));
      for (const provider of state.providers) {
        for (const model of provider.models || []) {
          const key = `${provider.id}\0${model.id}`;
          if (seen.has(key)) continue;
          seen.add(key);
          cells.push({ providerId: provider.id, providerName: provider.name, model: model.id, last: null, counts: {}, recent: [] });
        }
      }
      return cells;
    }
    function render() {
      if (loading2) {
        mount(summary, null);
        mount(body, skeleton(8, [22, 14, 30, 12]));
        return;
      }
      if (error && !data2) {
        mount(summary, null);
        mount(body, errorState(t("board.loadFailed"), error, () => load2(false)));
        return;
      }
      const cells = allCells();
      const counted = cells.filter((cell) => !cell.delisted && !cell.offInMagpie);
      const checked = counted.filter((cell) => cell.last && cell.last.verdict);
      const count = (set) => checked.filter((cell) => set.includes(cell.last.verdict)).length;
      const other = count(["unlisted", "failed"]);
      mount(summary, h(
        "div",
        { class: "summary", role: "group", "aria-label": t("board.statFilter") },
        stat(t("board.sum.checked"), checked.length, "", "checked"),
        stat(t("board.sum.match"), count(["match"]), "match", "match"),
        stat(t("board.sum.doubt"), count(["weak", "family"]), "weak", "doubt"),
        stat(t("board.sum.mismatch"), count(["mismatch"]), "mismatch", "mismatch"),
        other || ui.stat === "other" ? stat(t("board.sum.other"), other, "unlisted", "other") : null,
        stat(t("board.sum.never"), counted.length - checked.length, "none", "never")
      ));
      updated.textContent = data2?.updatedAt ? t("board.updatedAt", { when: fmtTime(data2.updatedAt) }) : "";
      const groupList = Array.isArray(data2?.groups) ? data2.groups : state.groups.map((group) => ({ ...group, members: (group.members || []).map((member) => ({ ...member, last: null, counts: {}, recent: [] })) }));
      if (!cells.length && !groupList.length) {
        mount(body, empty(t("board.empty"), h("a", { class: "btn", href: "#/settings/providers", text: t("detect.addProvider") }), "board"));
        return;
      }
      const q = ui.q.trim().toLowerCase();
      const visible = cells.filter((cell) => {
        if (ui.providerId && cell.providerId !== ui.providerId) return false;
        if (cell.offInMagpie && (ui.abnormal || ui.stat)) return false;
        if (ui.abnormal && !isAbnormal(cell)) return false;
        if (!statOk(cell)) return false;
        if (q && !`${cell.model} ${cell.providerName} ${cell.account || ""} ${cell.last?.topName || ""}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const memberOk = (group, member) => {
        if (ui.providerId && member.providerId !== ui.providerId) return false;
        if (ui.abnormal && !isAbnormal(member)) return false;
        if (!statOk(member)) return false;
        if (q && !`${member.model} ${member.providerName || member.providerId} ${group.name} ${member.last?.topName || ""}`.toLowerCase().includes(q)) return false;
        return true;
      };
      const routeBlocks = groupList.map((group) => [group, (group.members || []).filter((member) => memberOk(group, member))]).filter(([, members]) => members.length);
      if (!visible.length && !routeBlocks.length) {
        mount(body, empty(
          ui.abnormal && !q && !ui.providerId ? t("board.noAbnormal") : t("board.noMatch"),
          button(t("filter.clear"), { onClick: () => {
            ui.abnormal = false;
            ui.stat = "";
            ui.q = "";
            ui.providerId = "";
            search.value = "";
            abnormalBtn.setAttribute("aria-pressed", "false");
            abnormalBtn.classList.remove("btn-primary");
            paintProviderFilter();
            render();
          } }),
          "board"
        ));
        return;
      }
      const groups = /* @__PURE__ */ new Map();
      for (const provider of state.providers) groups.set(provider.id, []);
      for (const cell of visible) {
        if (!groups.has(cell.providerId)) groups.set(cell.providerId, []);
        groups.get(cell.providerId).push(cell);
      }
      const providerBlocks = [...groups.entries()].filter(([, list]) => list.length).map(([providerId, list]) => groupEl(providerId, list));
      heads = [];
      const heading = (label, keys) => {
        const btn = h("button", { type: "button", class: "btn btn-ghost btn-sm board-fold" });
        const head = { btn, keys, label };
        btn.addEventListener("click", () => {
          const collapse = head.keys.some((key) => !ui.collapsed.has(key));
          for (const key of head.keys) {
            if (collapse) ui.collapsed.add(key);
            else ui.collapsed.delete(key);
          }
          saveCollapsed();
          render();
        });
        heads.push(head);
        paintHead(head);
        return h(
          "div",
          { class: "board-heading-row" },
          h("h2", { class: "board-heading" }, h("span", { text: label }), h("span", { class: "faint mono", text: ` · ${keys.length}` })),
          btn
        );
      };
      const providerKeys = [...groups.entries()].filter(([, list]) => list.length).map(([providerId]) => providerId);
      mount(
        body,
        routeBlocks.length ? heading(t("group.term"), routeBlocks.map(([group]) => `group:${group.id}`)) : null,
        routeBlocks.map(([group, members]) => routeGroupEl(group, members)),
        providerBlocks.length ? heading(t("board.providers"), providerKeys) : null,
        providerBlocks
      );
    }
    function memberCell(group, member) {
      const usable = memberUsable(member);
      const viaGateway = Boolean(member.keyId) && providerById(member.providerId)?.kind === "gateway" && !String(member.keyId).startsWith("acct:");
      const query = `group=${encodeURIComponent(group.id)}&member=${encodeURIComponent(member.ref)}`;
      return {
        ...member,
        providerName: member.providerName || member.providerId,
        groupId: group.id,
        memberRef: member.ref,
        title: memberLabel(member, { model: false }),
        sub: member.model,
        tag: member.off ? t("group.memberOff") : usable ? "" : memberWhyNot(member),
        note: viaGateway && !member.last ? t("group.gatewayKey") : "",
        dim: Boolean(member.off) || !usable,
        detectHref: usable ? `#/detect?${query}` : null,
        trendHref: `#/history?${query}&trend=1`
      };
    }
    function routeGroupEl(group, members) {
      const key = `group:${group.id}`;
      const open = !ui.collapsed.has(key);
      const all = group.members || [];
      const checked = group.summary?.checked ?? all.filter((member) => member.last?.verdict).length;
      const bad = all.filter((member) => isAbnormal(member)).length;
      const cells = () => members.map((member) => cellEl(memberCell(group, member)));
      const grid = h("div", { class: "group-grid", hidden: !open }, open ? cells() : null);
      const toggleBtn = h(
        "button",
        { type: "button", class: "group-toggle", "aria-expanded": open ? "true" : "false" },
        icon("right", 14),
        h("span", { class: "ellipsis", text: group.name || group.id }),
        group.routing ? h("span", { class: "chip", text: routingLabel(group.routing) }) : null,
        group.off ? h("span", { class: "chip off", text: t("common.off") }) : null,
        h("span", { class: "small faint mono", text: `${t("group.membersN", { n: group.summary?.members ?? all.length })} · ${t("group.summary", { checked, members: group.summary?.members ?? all.length })}` }),
        bad ? h("span", { class: "verdict", dataset: { v: "mismatch" } }, icon("warn", 12), h("span", { text: t("board.groupBad", { n: bad }) })) : null
      );
      toggleBtn.addEventListener("click", () => {
        const now = toggleBtn.getAttribute("aria-expanded") !== "true";
        toggleBtn.setAttribute("aria-expanded", now ? "true" : "false");
        if (now) {
          ui.collapsed.delete(key);
          if (!grid.childElementCount) mount(grid, cells());
        } else ui.collapsed.add(key);
        saveCollapsed();
        syncHeads();
        grid.hidden = !now;
      });
      return h(
        "section",
        { class: "group", "aria-label": group.name || group.id },
        h(
          "div",
          { class: "group-head" },
          toggleBtn,
          button(t("board.checkup"), { sm: true, icon: "detect", disabled: !all.some(memberUsable), onClick: () => openGroupCheckup(group) })
        ),
        grid
      );
    }
    function stat(label, n, v, key) {
      const on2 = ui.stat === key;
      const el = h(
        "button",
        {
          type: "button",
          class: "cellx",
          dataset: v ? { v } : {},
          "aria-pressed": on2 ? "true" : "false",
          title: t(on2 ? "board.statClear" : "board.statOnly", { what: label })
        },
        h("span", { class: "n", text: String(n) }),
        h("span", { class: "label row gap-4" }, v && v !== "none" ? icon(`v-${v}`, 12) : null, h("span", { text: label }))
      );
      el.addEventListener("click", () => {
        ui.stat = on2 ? "" : key;
        if (ui.stat && ui.abnormal) {
          ui.abnormal = false;
          abnormalBtn.setAttribute("aria-pressed", "false");
          abnormalBtn.classList.remove("btn-primary");
        }
        render();
      });
      return el;
    }
    function groupCountText(cells) {
      const models = new Set(cells.map((cell) => cell.model)).size;
      const accts = new Set(cells.filter((cell) => cell.account).map((cell) => cell.account)).size;
      return accts ? t("board.groupCountAccts", { n: models, k: accts }) : t("board.groupCount", { n: cells.length });
    }
    function groupEl(providerId, cells) {
      const provider = providerById(providerId);
      const offMagpie = !provider && cells.some((cell) => cell.offInMagpie);
      const offInfo = offMagpie ? hiddenProvider(providerId) : null;
      const name = provider?.name || offInfo?.name || cells[0]?.providerName || providerId;
      const kind = provider?.kind || offInfo?.kind || "";
      const open = !ui.collapsed.has(providerId);
      const bad = offMagpie ? 0 : cells.filter((cell) => isAbnormal(cell)).length;
      const grid = h("div", { class: "group-grid", hidden: !open }, open ? cells.map(cellEl) : null);
      const toggleBtn = h(
        "button",
        { type: "button", class: "group-toggle", "aria-expanded": open ? "true" : "false" },
        icon("right", 14),
        h("span", { class: "ellipsis", text: name }),
        kind ? h("span", { class: `chip ${kind === "gateway" ? "" : "accent"}`, text: t(kind === "gateway" ? "kind.gateway" : "kind.key") }) : null,
        provider?.off && provider.source === "manual" ? h("span", { class: "chip off", text: t("common.off") }) : null,
        offMagpie ? h("span", { class: "chip off", text: t("provider.hidden") }) : null,
        h("span", { class: "small faint mono", text: groupCountText(cells) }),
        bad ? h("span", { class: "verdict", dataset: { v: "mismatch" } }, icon("warn", 12), h("span", { text: t("board.groupBad", { n: bad }) })) : null
      );
      toggleBtn.addEventListener("click", () => {
        const now = toggleBtn.getAttribute("aria-expanded") !== "true";
        toggleBtn.setAttribute("aria-expanded", now ? "true" : "false");
        if (now) {
          ui.collapsed.delete(providerId);
          if (!grid.childElementCount) mount(grid, cells.map(cellEl));
        } else ui.collapsed.add(providerId);
        saveCollapsed();
        syncHeads();
        grid.hidden = !now;
      });
      return h(
        "section",
        { class: `group${offMagpie ? " off-magpie" : ""}`, "aria-label": name, title: offMagpie ? t("board.offMagpieHint") : void 0 },
        h(
          "div",
          { class: "group-head" },
          toggleBtn,
          provider ? button(t("board.checkup"), { sm: true, icon: "detect", disabled: !(provider.models || []).length, onClick: () => openCheckup(provider) }) : null
        ),
        grid
      );
    }
    function autoOffFor(cell) {
      const ref = (entry) => entry.level === "account" ? `acct:${entry.ref}` : entry.ref;
      return (state.autoOff?.entries || []).find((entry) => entry.providerId === cell.providerId && entry.model === cell.model && (entry.level === "provider" || !cell.keyId || ref(entry) === cell.keyId));
    }
    function cellEl(cell) {
      const last = cell.last;
      const v = last?.verdict || "none";
      const isMember = Boolean(cell.memberRef);
      const active2 = [...state.runs.values()].some((run) => isActive(run) && (isMember ? run.group?.id === cell.groupId && run.group?.ref === cell.memberRef : !run.group && run.target?.providerId === cell.providerId && run.target?.model === cell.model && (!cell.keyId || run.target?.keyId === cell.keyId)));
      const keyQuery = cell.keyId ? `&key=${encodeURIComponent(cell.keyId)}` : "";
      if (cell.account && !cell.sub) cell = { ...cell, sub: cell.account };
      const detectHref = cell.detectHref === void 0 ? `#/detect?provider=${encodeURIComponent(cell.providerId)}&model=${encodeURIComponent(cell.model)}${keyQuery}` : cell.detectHref;
      const trendHref = cell.trendHref || `#/history?provider=${encodeURIComponent(cell.providerId)}&model=${encodeURIComponent(cell.model)}${keyQuery}&trend=1`;
      const title = cell.title || cell.model;
      const detectAction = () => cell.delisted || cell.offInMagpie ? h("button", { type: "button", class: "btn btn-ghost btn-sm", disabled: true, title: t(cell.offInMagpie ? "board.offMagpieHint" : "board.delistedNoDetect"), text: t("board.detect") }) : detectHref ? h("a", { class: "btn btn-ghost btn-sm", href: detectHref, text: t("board.detect") }) : null;
      if (cell.offInMagpie) cell = { ...cell, dim: true };
      else if (cell.delisted) cell = { ...cell, dim: true, tag: t("board.delisted") };
      else if (last?.cause === "model-gone" && !cell.tag) cell = { ...cell, tag: t("board.modelGone") };
      else if (last?.cause === "route-mismatch" && !cell.tag) cell = { ...cell, tag: t("board.routeMismatch") };
      else if (!cell.tag && autoOffFor(cell)) cell = { ...cell, tag: t("board.autoOff") };
      const el = h("article", { class: `cell${cell.dim ? " dim" : ""}`, dataset: { v }, "aria-label": title, title: cell.delisted ? t("board.delistedHint") : last?.cause === "model-gone" ? t("board.modelGoneHint") : void 0 });
      add(el, h(
        "div",
        { class: "cell-top" },
        h("span", { class: `${isMember ? "" : "cell-model "}ellipsis grow`, text: title, title }),
        active2 ? statusBadge("running", t("run.status.running")) : last ? verdictBadge(v, t(`verdict.${v}`)) : cell.note ? null : h("span", { class: "small faint", text: t("board.never") })
      ));
      if (cell.note) add(el, h("p", { class: "small faint", text: cell.note }));
      if (cell.sub || cell.tag) {
        add(el, h(
          "div",
          { class: "cell-meta faint" },
          h("span", { class: "cell-model ellipsis grow", text: cell.sub || "", title: cell.sub || "" }),
          cell.tag ? h("span", { class: "chip off", text: cell.tag }) : null
        ));
      }
      if (!last) {
        el.dataset.empty = "";
        add(
          el,
          lineField({ mode: "strip", slots: 12, columns: [] }),
          h("div", { class: "cell-actions" }, detectAction())
        );
        return el;
      }
      const total = Object.values(cell.counts || {}).reduce((a, b) => a + (Number(b) || 0), 0);
      const badCount = (cell.counts?.mismatch || 0) + (cell.counts?.family || 0);
      add(
        el,
        lineField({ mode: "strip", slots: 12, columns: stripColumns(cell), ink: `--verdict-${v === "none" ? "unlisted" : v}` }),
        h(
          "div",
          { class: "cell-meta" },
          h("span", { class: "ellipsis grow", text: last.topName || last.top || t("result.noTop"), title: last.top || "" }),
          h("span", { class: "mono", text: last.probability === null || last.probability === void 0 ? "—" : fmtPct(last.probability) })
        ),
        h(
          "div",
          { class: "cell-meta faint" },
          h("span", { class: "grow ellipsis", text: relTime(last.createdAt), title: fmtTime(last.createdAt, { seconds: true }) }),
          total ? h("span", { class: "mono small", text: badCount ? t("board.cellCounts.bad", { n: total, k: badCount }) : t("board.cellCounts", { n: total }) }) : null
        ),
        h(
          "div",
          { class: "cell-actions" },
          detectAction(),
          h("a", { class: "btn btn-ghost btn-sm", href: trendHref, text: t("board.trend") }),
          h("a", { class: "btn btn-ghost btn-sm", href: `#/history/${encodeURIComponent(last.id)}`, text: t("board.lastRun") })
        )
      );
      return el;
    }
    const queueReload = () => {
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(() => load2(true), 1200);
    };
    offs.push(on("row", queueReload));
    offs.push(on("autoOff", () => render()));
    offs.push(on("providers", () => {
      paintProviderFilter();
      render();
    }));
    paintProviderFilter();
    render();
    load2(false);
    return () => {
      clearTimeout(reloadTimer);
      for (const off of offs) off();
    };
  }

  // page/ui/views/history.js
  var history_exports = {};
  __export(history_exports, {
    mount: () => mount5
  });
  var PAGE = 100;
  var ui2 = { providerId: "", keyId: "", model: "", groupId: "", memberRef: "", verdict: "", origin: "", range: { kind: "all" }, trend: false, selected: /* @__PURE__ */ new Set() };
  var navigate = (hash2) => {
    location.hash = hash2;
  };
  function trendPanel({ providerId = "", keyId = "", model = "", groupId = "", memberRef = "" }) {
    const group = groupId ? groupById(groupId) : null;
    const member = group?.members.find((item) => item.ref === memberRef) || null;
    const caption = groupId ? `${t("group.heading", { name: group?.name || groupId })} · ${member ? memberLabel(member) : memberRef}` : `${providerById(providerId)?.name || providerId}${keyId.startsWith("acct:") ? ` · ${keyId.slice(5)}` : ""} · ${model}`;
    const trendQuery = groupId ? { groupId, memberRef } : { providerId, model, ...keyId ? { keyId } : {} };
    const detectHref = groupId ? `#/detect?group=${encodeURIComponent(groupId)}&member=${encodeURIComponent(memberRef)}` : `#/detect?provider=${encodeURIComponent(providerId)}&model=${encodeURIComponent(model)}${keyId ? `&key=${encodeURIComponent(keyId)}` : ""}`;
    const body = h("div", { class: "panel-body" }, skeleton(3, [40, 20, 14]));
    const days = { value: 30 };
    const head = h(
      "div",
      { class: "panel-head" },
      h("h2", { class: "panel-title", text: t("trend.title") }),
      h("span", { class: "mono small faint ellipsis", text: caption }),
      h("span", { class: "grow" }),
      select({ aria: t("trend.range"), value: "30", cls: "input-sm", options: [7, 30, 90].map((n) => ({ value: n, label: t("trend.days", { n }) })), onChange: (v) => {
        days.value = Number(v);
        load2();
      } })
    );
    head.querySelector("select").style.width = "auto";
    const el = h("section", { class: "panel", "aria-label": t("trend.title") }, head, body);
    async function load2() {
      mount(body, skeleton(3, [40, 20, 14]));
      let data2;
      try {
        data2 = await api.trends({ ...trendQuery, days: days.value });
      } catch (error) {
        mount(body, errorState(t("trend.loadFailed"), error, load2));
        return;
      }
      const points = data2?.points || [];
      const hours = data2?.hours || [];
      const summary = data2?.summary || { total: points.length, bad: 0, badRate: 0 };
      if (!points.length) {
        mount(body, empty(t("trend.empty"), h("a", { class: "btn", href: detectHref, text: t("board.detect") })));
        return;
      }
      const readout = h("div", { class: "field-readout", text: t("trend.hoverHint") });
      const timeline = lineField({
        mode: "timeline",
        points: points.map((p) => ({ p: p.probability, ink: `--verdict-${VERDICTS.includes(p.verdict) ? p.verdict : "unlisted"}`, level: SEVERITY[p.verdict] || 1 })),
        onHover: (col) => {
          const field2 = timeline.field;
          const index = col < 0 ? -1 : col - (field2.geo?.shift || 0) + (field2.shownOffset || 0);
          const p = points[index];
          readout.textContent = p ? `${fmtTime(p.t)} · ${t(`verdict.${p.verdict || "none"}`)} · ${p.topName || p.top || "—"} · ${fmtPct(p.probability)}` : t("trend.hoverHint");
        },
        onPick: (col) => {
          const field2 = timeline.field;
          const p = points[col - (field2.geo?.shift || 0) + (field2.shownOffset || 0)];
          if (p?.runId) navigate(`#/history/${encodeURIComponent(p.runId)}`);
        }
      }, { role: "img", "aria-label": t("trend.timeline.aria", { n: points.length }) });
      const hourReadout = h("div", { class: "field-readout", text: t("trend.hours.hint") });
      const heat = lineField({
        mode: "hours",
        hours,
        onHover: (col) => {
          const item = hours[col];
          hourReadout.textContent = col >= 0 && item ? t("trend.hours.readout", { h: String(col).padStart(2, "0"), total: item.total || 0, bad: item.bad || 0 }) : t("trend.hours.hint");
        }
      }, { role: "img", "aria-label": t("trend.hours") });
      const rate = summary.total ? summary.bad / summary.total : 0;
      mount(
        body,
        h(
          "p",
          { class: summary.bad ? "verdict" : "muted", dataset: summary.bad ? { v: "mismatch" } : {}, style: "font-size:13px;white-space:normal" },
          summary.bad ? icon("warn", 14) : null,
          h("span", { text: t("trend.summary", { n: summary.total, k: summary.bad, pct: (rate * 100).toFixed(rate && rate < 0.1 ? 1 : 0) }) + (summary.lastBadAt ? ` · ${t("trend.lastBad", { when: relTime(summary.lastBadAt) })}` : "") })
        ),
        h(
          "div",
          { class: "trend-grid" },
          h(
            "div",
            { class: "stack" },
            h("span", { class: "label", text: t("trend.timeline") }),
            h("div", { class: "field-box" }, timeline, h("div", { class: "axis" }, h("span", { text: fmtDate(points[0].t) }), h("span", { text: "0.75 ▸" }), h("span", { text: fmtDate(points[points.length - 1].t) }))),
            readout
          ),
          h(
            "div",
            { class: "stack" },
            h("span", { class: "label", text: t("trend.hours") }),
            h("div", { class: "field-box" }, heat, h("div", { class: "axis" }, h("span", { text: "00" }), h("span", { text: "06" }), h("span", { text: "12" }), h("span", { text: "18" }), h("span", { text: "23" }))),
            hourReadout
          )
        ),
        h(
          "div",
          { class: "legend" },
          VERDICTS.map((v) => h("span", { class: "verdict", dataset: { v } }, icon(`v-${v}`, 12), h("span", { text: t(`verdict.${v}`) }))),
          h("span", { class: "faint", text: t("trend.legend") })
        )
      );
    }
    load2();
    return el;
  }
  function listView(root, route2) {
    if (route2.query.get("group")) {
      Object.assign(ui2, { groupId: route2.query.get("group"), memberRef: route2.query.get("member") || "", providerId: "", keyId: "", model: "", trend: route2.query.get("trend") === "1" });
      history.replaceState(null, "", "#/history");
    } else if (route2.query.get("provider")) {
      Object.assign(ui2, { providerId: route2.query.get("provider"), keyId: route2.query.get("key") || "", model: route2.query.get("model") || "", groupId: "", memberRef: "", trend: route2.query.get("trend") === "1" });
      history.replaceState(null, "", "#/history");
    }
    let rows = [];
    let total = 0;
    let loading2 = true;
    let more = false;
    let error = null;
    let aborter = null;
    let timer = 0;
    const offs = [];
    const rangeSlot = h("div", { class: "range-row" });
    const filters = h("div", { class: "filters" });
    const trendSlot = h("div", {});
    const tableSlot = h("div", {});
    const pager = h("div", { class: "pager" });
    add(root, rangeSlot, filters, trendSlot, tableSlot, pager);
    const compareBtn = button(t("history.compare"), { sm: true, icon: "compare", onClick: () => {
      const ids = [...ui2.selected];
      navigate(`#/history?compare=${ids.map(encodeURIComponent).join(",")}`);
    } });
    const deleteBtn = button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", onClick: async () => {
      const ids = [...ui2.selected];
      const ok = await confirmDialog({ title: t("history.delete.title"), message: t("history.delete.message", { n: ids.length }), confirm: t("common.delete"), danger: true });
      if (!ok) return;
      const result = await api.deleteRuns(ids);
      ui2.selected.clear();
      toast(t("history.deleted", { n: result?.deleted ?? ids.length }), "ok");
      load2(true);
    } });
    const exportBtn = button(t("result.export"), { sm: true, icon: "download", onClick: () => exportRuns([...ui2.selected]) });
    const tipWrap = (btn, align) => h("span", { class: "tip-wrap", dataset: { side: align === "center" ? "center" : "right" }, onMouseenter: align === "center" ? (event) => {
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      const half = (el.dataset.tip || "").length * 6.5 + 12;
      const mid = rect.left + rect.width / 2;
      el.dataset.side = mid - half < 8 ? "right" : mid + half > window.innerWidth - 8 ? "left" : "center";
    } : null }, btn);
    const trendBtn = button(t("history.trend"), { sm: true, icon: "trend", onClick: () => {
      ui2.trend = !ui2.trend;
      paintTrend();
    } });
    const trendTip = tipWrap(trendBtn, "start");
    const compareTip = tipWrap(compareBtn, "center");
    function paintFilters() {
      const modelBox = combobox({
        value: ui2.model,
        free: true,
        placeholder: t("filter.model"),
        aria: t("filter.model"),
        options: () => [{ value: "", label: t("filter.allModels") }, ...(providerById(ui2.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id }))],
        onChange: (v) => {
          ui2.model = v;
          changed();
        }
      });
      mount(rangeSlot, dateRange({ value: ui2.range, onChange: (next) => {
        ui2.range = next;
        changed();
      } }));
      mount(
        filters,
        // 在 magpie 里停用的供应商还有旧记录：也列在筛选里，名字后面注明。
        select({ aria: t("col.provider"), value: ui2.providerId, options: [
          { value: "", label: t("filter.allProviders") },
          ...state.providers.map((p) => ({ value: p.id, label: p.name })),
          ...(state.hiddenProviders || []).map((p) => ({ value: p.id, label: providerRefText(p.id) })),
          ...ui2.providerId && providerRef(ui2.providerId).status === "gone" ? [{ value: ui2.providerId, label: providerRefText(ui2.providerId) }] : []
        ], onChange: (v) => {
          ui2.providerId = v;
          ui2.keyId = "";
          paintFilters();
          changed();
        } }),
        // 订阅供应商：可以再筛到某个账号（趋势也按这个账号看）。
        accountsOf(ui2.providerId).length ? select({ aria: t("detect.account"), value: ui2.keyId, options: [{ value: "", label: t("filter.allAccounts") }, ...accountsOf(ui2.providerId).map((key) => ({ value: key.id, label: key.name }))], onChange: (v) => {
          ui2.keyId = v;
          changed();
        } }) : null,
        modelBox,
        // 路由组筛选：有路由组时才出现；选了组以后可以再筛到某个成员（趋势按成员看）。
        state.groups.length ? select({ aria: t("group.term"), value: ui2.groupId, options: [{ value: "", label: t("group.all") }, ...state.groups.map((group) => ({ value: group.id, label: group.name || group.id }))], onChange: (v) => {
          ui2.groupId = v;
          ui2.memberRef = "";
          paintFilters();
          changed();
        } }) : null,
        ui2.groupId && groupById(ui2.groupId) ? select({ aria: t("group.members"), value: ui2.memberRef, options: [{ value: "", label: t("group.allMembers") }, ...groupById(ui2.groupId).members.map((member) => ({ value: member.ref, label: memberLabel(member) }))], onChange: (v) => {
          ui2.memberRef = v;
          paintTrend();
          paintTable();
          paintPager();
        } }) : null,
        select({ aria: t("col.verdict"), value: ui2.verdict, options: [{ value: "", label: t("filter.allVerdicts") }, ...VERDICTS.map((v) => ({ value: v, label: t(`verdict.${v}`) }))], onChange: (v) => {
          ui2.verdict = v;
          changed();
        } }),
        select({ aria: t("col.origin"), value: ui2.origin, options: [{ value: "", label: t("filter.allOrigins") }, ...["manual", "schedule", "checkup", "recheck"].map((v) => ({ value: v, label: t(`origin.${v}`) }))], onChange: (v) => {
          ui2.origin = v;
          changed();
        } }),
        h("span", { class: "grow" }),
        h("span", { class: "toolbar-actions" }, trendTip, compareTip, exportBtn, deleteBtn)
      );
    }
    function accountsOf(providerId) {
      const provider = providerById(providerId);
      const keys = provider?.kind === "gateway" ? (provider.keys || []).filter((key) => key.account) : [];
      if (ui2.keyId && providerId === ui2.providerId && !keys.some((key) => key.id === ui2.keyId) && ui2.keyId.startsWith("acct:")) keys.push({ id: ui2.keyId, name: ui2.keyId.slice(5), account: true });
      return keys;
    }
    function changed() {
      ui2.selected.clear();
      paintTrend();
      load2(true);
    }
    function paintTrend() {
      const byMember = Boolean(ui2.groupId && ui2.memberRef);
      const can = byMember || Boolean(ui2.providerId && ui2.model);
      trendBtn.disabled = !can;
      trendTip.dataset.tip = can ? "" : t("history.trend.hint");
      trendBtn.setAttribute("aria-pressed", ui2.trend && can ? "true" : "false");
      mount(trendSlot, ui2.trend && can ? trendPanel(byMember ? { groupId: ui2.groupId, memberRef: ui2.memberRef } : { providerId: ui2.providerId, model: ui2.model, ...ui2.keyId ? { keyId: ui2.keyId } : {} }) : null);
    }
    function paintSelection() {
      const n = ui2.selected.size;
      const empty2 = [...ui2.selected].some((id) => {
        const row = rows.find((item) => item.id === id);
        return row && !row.top;
      });
      compareBtn.disabled = n !== 2 || empty2;
      compareTip.dataset.tip = empty2 ? t("history.compare.noResult") : n === 2 ? "" : t("history.compare.need");
      deleteBtn.disabled = n === 0;
      exportBtn.disabled = n === 0;
      deleteBtn.querySelector("span").textContent = n ? `${t("common.delete")} (${n})` : t("common.delete");
    }
    const query = (before) => {
      const out = { providerId: ui2.providerId, ...ui2.keyId ? { keyId: ui2.keyId } : {}, model: ui2.model, groupId: ui2.groupId, verdict: ui2.verdict, origin: ui2.origin, limit: PAGE };
      if (before !== void 0 && before !== null) out.before = before;
      const { from, to } = rangeBounds(ui2.range);
      if (from) out.from = from;
      if (to) out.to = to;
      return out;
    };
    async function load2(reset) {
      aborter?.abort();
      aborter = new AbortController();
      const signal = aborter.signal;
      if (reset) {
        loading2 = true;
        error = null;
        paintTable();
      } else more = true;
      paintPager();
      try {
        const before = reset ? void 0 : rows[rows.length - 1]?.createdAt;
        const data2 = await api.listRuns(query(before), signal);
        const list = data2?.rows || [];
        rows = reset ? list : [...rows, ...list.filter((row) => !rows.some((r) => r.id === row.id))];
        total = typeof data2?.total === "number" ? data2.total : rows.length;
        error = null;
      } catch (err) {
        if (err?.name === "AbortError") return;
        if (reset) error = err;
        else toast(`${t("history.loadFailed")}：${err.message || err}`, "error");
      }
      loading2 = false;
      more = false;
      paintTable();
      paintPager();
    }
    function paintPager() {
      if (loading2 || error || !rows.length) {
        pager.replaceChildren();
        return;
      }
      const moreBtn = rows.length < total ? button(t("history.more"), { sm: true, onClick: () => load2(false) }) : null;
      if (moreBtn && more) moreBtn.classList.add("is-busy");
      mount(pager, h("span", { class: "mono", text: t("history.count", { n: rows.length, total }) }), moreBtn);
    }
    function paintTable() {
      paintSelection();
      if (loading2) {
        mount(tableSlot, skeleton(10, [12, 14, 22, 10, 12, 16]));
        return;
      }
      if (error) {
        mount(tableSlot, errorState(t("history.loadFailed"), error, () => load2(true)));
        return;
      }
      if (!rows.length) {
        const filtered = ui2.providerId || ui2.keyId || ui2.model || ui2.groupId || ui2.verdict || ui2.origin || !rangeIsAll(ui2.range);
        mount(tableSlot, empty(
          filtered ? t("history.noMatch") : t("history.empty"),
          filtered ? button(t("filter.clear"), { onClick: () => {
            Object.assign(ui2, { providerId: "", model: "", groupId: "", memberRef: "", verdict: "", origin: "", range: { kind: "all" } });
            paintFilters();
            changed();
          } }) : h("a", { class: "btn btn-primary", href: "#/detect", text: t("history.goDetect") }),
          "history"
        ));
        return;
      }
      const allBox = h("input", { type: "checkbox", class: "check", "aria-label": t("history.selectAll") });
      allBox.checked = rows.every((row) => ui2.selected.has(row.id));
      allBox.indeterminate = !allBox.checked && rows.some((row) => ui2.selected.has(row.id));
      allBox.addEventListener("change", () => {
        if (allBox.checked) for (const row of rows) ui2.selected.add(row.id);
        else ui2.selected.clear();
        paintTable();
      });
      const shown = ui2.memberRef ? rows.filter((row) => row.memberRef === ui2.memberRef) : rows;
      const body = h("tbody", {}, shown.map((row) => rowEl(row, allBox)));
      mount(tableSlot, h("div", { class: "table-wrap" }, h(
        "table",
        { class: "tbl tbl-runs" },
        h("thead", {}, h(
          "tr",
          {},
          h("th", { class: "tight" }, h("span", { class: "check-hit" }, allBox)),
          h("th", { text: t("col.time") }),
          h("th", { text: t("col.provider") }),
          h("th", { text: t("col.model") }),
          h("th", { text: t("col.apiClient") }),
          h("th", { text: t("col.verdict") }),
          h("th", { text: t("col.top") }),
          h("th", { text: t("col.confidence") }),
          h("th", { class: "num", text: t("col.validSamples") }),
          h("th", { class: "num", text: t("col.duration") }),
          h("th", { text: t("col.origin") })
        )),
        body
      )));
    }
    function rowEl(row, allBox) {
      const box = h("input", { type: "checkbox", class: "check", checked: ui2.selected.has(row.id), "aria-label": t("history.selectRow", { model: row.model }) });
      box.addEventListener("change", () => {
        if (box.checked) ui2.selected.add(row.id);
        else ui2.selected.delete(row.id);
        allBox.checked = rows.every((r) => ui2.selected.has(r.id));
        allBox.indeterminate = !allBox.checked && rows.some((r) => ui2.selected.has(r.id));
        tr.setAttribute("aria-selected", box.checked ? "true" : "false");
        paintSelection();
      });
      const active2 = row.status === "running" || row.status === "queued";
      const samplesTotal = (row.rounds || 1) * 3;
      const tr = h(
        "tr",
        { class: "clickable", "aria-selected": ui2.selected.has(row.id) ? "true" : "false" },
        h("td", { class: "tight" }, h("label", { class: "check-hit" }, box)),
        h("td", { class: "mono" }, h("a", { href: `#/history/${encodeURIComponent(row.id)}`, text: fmtTime(row.createdAt), title: fmtTime(row.createdAt, { seconds: true }), style: "color:inherit" })),
        h(
          "td",
          {},
          row.groupId ? [h("span", { class: "chip", text: row.groupName || row.groupId, title: t("group.heading", { name: row.groupName || row.groupId }) }), " "] : null,
          row.providerName || row.providerId || "—",
          // 订阅账号：供应商下面再写一行账号。
          typeof row.keyId === "string" && row.keyId.startsWith("acct:") ? h("div", { class: "small faint mono ellipsis", style: "max-width:300px", text: row.keyId.slice(5), title: row.keyId.slice(5) }) : null
        ),
        h("td", { class: "mono", text: row.model, title: row.model }),
        h("td", { class: "muted", text: `${apiShort(row.api)} · ${clientLabel(row.client)}` }),
        h("td", {}, active2 ? statusBadge(row.status, t(`run.status.${row.status}`)) : row.verdict ? verdictBadge(row.verdict, protocolIssueOf(row) ? t("result.protocolBadge") : null) : statusBadge(row.status, t(`run.status.${row.status}`))),
        h("td", { text: row.topName || row.top || "—", title: row.top || "" }),
        h("td", {}, row.probability === null || row.probability === void 0 ? h("span", { class: "faint", text: "—" }) : [ticks(row.probability, { count: 12, height: 10, pitch: 4 }), h("span", { class: "mono", text: fmtPct(row.probability) })]),
        h("td", { class: "num", text: `${row.validSamples ?? 0}/${samplesTotal}` }),
        h("td", { class: "num", text: fmtDuration(row.elapsedMs) }),
        h("td", { class: "muted", text: t(`origin.${row.origin || "manual"}`) })
      );
      tr.addEventListener("click", (event) => {
        if (event.target.closest("input,label,a,button")) return;
        navigate(`#/history/${encodeURIComponent(row.id)}`);
      });
      return tr;
    }
    offs.push(on("row", (row) => {
      if (!row || !row.id) return;
      const at = rows.findIndex((r) => r.id === row.id);
      if (row.deleted) {
        if (at < 0) return;
        rows.splice(at, 1);
        ui2.selected.delete(row.id);
        total = Math.max(0, total - 1);
      } else if (at >= 0) rows[at] = row;
      else {
        if (ui2.providerId && row.providerId !== ui2.providerId) return;
        if (ui2.model && row.model !== ui2.model) return;
        if (ui2.groupId && row.groupId !== ui2.groupId) return;
        if (ui2.verdict && row.verdict !== ui2.verdict) return;
        if (ui2.origin && row.origin !== ui2.origin) return;
        const { from, to } = rangeBounds(ui2.range);
        if (from && toMs(row.createdAt) < from || to && toMs(row.createdAt) >= to) return;
        rows.unshift(row);
        total += 1;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!loading2 && !error) {
          paintTable();
          paintPager();
        }
      }, 300);
    }));
    offs.push(on("providers", paintFilters));
    paintFilters();
    paintTrend();
    paintTable();
    load2(true);
    return () => {
      aborter?.abort();
      clearTimeout(timer);
      for (const off of offs) off();
    };
  }
  function detailView(root, id) {
    let run = null;
    let roundAt = 0;
    const offs = [];
    const head = h("div", {});
    const body = h("div", { class: "stack gap-16" }, skeleton(6));
    add(root, h("div", {}, h("a", { class: "btn btn-ghost btn-sm", href: "#/history" }, icon("left", 14), h("span", { text: t("history.back") }))), head, body);
    const result = resultPanel({ readOnly: true });
    const edits = /* @__PURE__ */ new Map();
    const pending2 = /* @__PURE__ */ new Set();
    const slotKey = (at, index) => `${at}:${index}`;
    function failedAttempt(at, index) {
      const round = run?.rounds?.[at];
      const sample = round?.samples?.[index];
      const challenge = round?.challenges?.[index];
      return challenge?.prompt && isFailedSample(sample) ? `${challenge.id}:${sample.startedAt}` : null;
    }
    function replacement(at, index) {
      const edit = edits.get(slotKey(at, index));
      return edit && edit.attempt === failedAttempt(at, index) ? edit.challenge : null;
    }
    const canEdit = (index) => !state.engineError && !pending2.has(slotKey(roundAt, index)) && Boolean(failedAttempt(roundAt, index));
    const actions = {
      canSwap: canEdit,
      canResample: (index) => canEdit(index) && Boolean(providerById(run.target?.providerId)),
      swapPrompt: (index) => editSample(index, true),
      resample: (index) => editSample(index, false)
    };
    const cards = [0, 1, 2].map((index) => sampleCard({ index, readOnly: true, actions }));
    const roundSlot = h("div", {});
    const requestSlot = h("div", {});
    let built = false;
    let roundCount = -1;
    async function editSample(index, swap) {
      if (!(swap ? actions.canSwap(index) : actions.canResample(index))) return;
      const at = roundAt;
      const round = run.rounds[at];
      const key = slotKey(at, index);
      const attempt = failedAttempt(at, index);
      pending2.add(key);
      cards[index].refreshActions();
      try {
        if (swap) {
          const shown = round.challenges.map((challenge2, slot) => replacement(at, slot) || challenge2);
          const [challenge] = await requestPrompts(shown, index);
          if (failedAttempt(at, index) === attempt) edits.set(key, { attempt, challenge });
        } else {
          const challenge = replacement(at, index);
          const previous = state.runs.get(id);
          const updated = await api.resample(id, { round: round.index ?? at, index, ...challenge ? { challenge } : {} });
          if (updated?.id && state.runs.get(id) === previous) setRun(updated);
        }
      } finally {
        pending2.delete(key);
        paintCards();
      }
    }
    function paintCards() {
      const round = run?.rounds?.[roundAt];
      cards.forEach((card, index) => {
        const edit = replacement(roundAt, index);
        const sample = round?.samples?.[index];
        card.update({
          challenge: edit || round?.challenges?.[index],
          sample: edit ? null : sample,
          readOnly: !isFailedSample(sample) && !isLiveStatus(sampleStatus(sample))
        });
      });
    }
    function paint() {
      if (!run) return;
      const active2 = isActive(run);
      mount(head, h(
        "div",
        { class: "detail-head" },
        h(
          "div",
          { class: "stack gap-4 grow" },
          h("h2", {}, h("span", { text: run.target?.providerName || "—" }), h("span", { class: "faint", text: " · " }), h("span", { text: run.target?.model || "—" })),
          h(
            "div",
            { class: "row wrap small muted" },
            statusBadge(run.status, t(`run.status.${run.status}`)),
            h("span", { class: "mono", text: fmtTime(run.createdAt, { seconds: true }) }),
            h("span", { text: t(`origin.${run.origin || "manual"}`) }),
            run.presetName ? h("span", { text: t("history.detail.preset", { name: presetName(run.presetName) }) }) : null,
            run.group ? h("span", { text: t("group.detail", { name: run.group.name || run.group.id, provider: run.target?.providerName || "—", key: runKeyLabel(run) || t("group.keyAuto") }) }) : runKeyLabel(run) ? h("span", {}, t(String(run.target?.keyId || "").startsWith("acct:") ? "history.detail.account" : "history.detail.key"), h("span", { class: "mono", text: runKeyLabel(run) })) : null,
            run.finishedAt && run.createdAt ? h("span", { class: "mono", text: fmtDuration(toMs(run.finishedAt) - toMs(run.startedAt ?? run.createdAt)) }) : null
          )
        ),
        h(
          "div",
          { class: "row wrap" },
          h("a", { class: "btn btn-sm", href: `#/detect?provider=${encodeURIComponent(run.target?.providerId || "")}&model=${encodeURIComponent(run.target?.model || "")}` }, icon("play", 14), h("span", { text: t("history.detail.again") })),
          h("a", { class: "btn btn-sm", href: `#/history?provider=${encodeURIComponent(run.target?.providerId || "")}&model=${encodeURIComponent(run.target?.model || "")}&trend=1` }, icon("trend", 14), h("span", { text: t("history.trend") })),
          active2 ? button(t("detect.stop"), { sm: true, icon: "stop", onClick: async () => {
            const updated = await api.cancelRun(run.id);
            if (updated?.id) setRun(updated);
          } }) : null,
          button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", disabled: active2, onClick: async () => {
            const ok = await confirmDialog({ title: t("history.delete.title"), message: t("history.delete.message", { n: 1 }), confirm: t("common.delete"), danger: true });
            if (!ok) return;
            await api.deleteRuns([run.id]);
            state.runs.delete(run.id);
            toast(t("history.deleted", { n: 1 }), "ok");
            navigate("#/history");
          } })
        )
      ));
      if (!built) {
        built = true;
        mount(body, result, roundSlot, h("div", { class: "cards" }, cards), requestSlot);
      }
      result.update(run);
      const rounds = run.rounds || [];
      roundAt = Math.min(roundAt, Math.max(0, rounds.length - 1));
      if (rounds.length !== roundCount) {
        roundCount = rounds.length;
        mount(roundSlot, rounds.length > 1 ? tabs({
          label: t("result.rounds"),
          value: roundAt,
          items: rounds.map((_, i) => ({ id: i, label: t("result.round.n", { n: i + 1 }) })),
          onChange: (next) => {
            roundAt = next;
            paint();
          }
        }) : null);
      }
      const round = rounds[roundAt];
      paintCards();
      paintRequest(round);
    }
    function paintRequest(round) {
      const samples = (round?.samples || []).filter(Boolean);
      const request2 = samples.find((s) => s.request)?.request || null;
      const names = [...new Set(samples.flatMap((s) => s.request?.headerNames || []))];
      const usageOf = (s) => s.usage ? [s.usage.input, s.usage.output, s.usage.reasoning].map((n) => typeof n === "number" ? n : "—").join(" / ") : "—";
      mount(requestSlot, h(
        "section",
        { class: "panel", "aria-label": t("history.request") },
        h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("history.request") })),
        h(
          "div",
          { class: "panel-body" },
          h(
            "dl",
            { class: "kv" },
            h("dt", { text: t("cfg.api") }),
            h("dd", { text: apiLabel(request2?.api || run.api) }),
            h("dt", { text: t("cfg.client") }),
            h("dd", { text: `${clientLabel(request2?.client || run.client)}${(request2?.client || run.client) !== "standard" ? ` · ${request2?.clientMode || run.config?.clientMode || ""}` : ""}${request2?.clientNote ? `（${request2.clientNote}）` : ""}` }),
            h("dt", { text: t("history.request.route") }),
            h("dd", { text: run.target?.route === "gateway" ? t("kind.gateway") : t("kind.key") }),
            request2?.url ? [h("dt", { text: "URL" }), h("dd", { class: "mono", text: request2.url })] : null,
            h("dt", { text: t("history.request.headers") }),
            h("dd", { class: "mono", text: names.length ? names.join(", ") : "—" }),
            h("dt", { text: t("detect.config") }),
            h("dd", { text: configSummary(run.config) })
          ),
          samples.length ? h("div", { class: "table-wrap", style: "background:none" }, h(
            "table",
            { class: "tbl" },
            h("thead", {}, h("tr", {}, h("th", { text: t("history.request.sample") }), h("th", { text: t("col.status") }), h("th", { class: "num", text: "HTTP" }), h("th", { text: "finish" }), h("th", { text: t("sample.responseModel") }), h("th", { class: "num", text: t("history.request.usage") }), h("th", { text: "response id" }))),
            h("tbody", {}, (round?.samples || []).map((s, i) => s ? h(
              "tr",
              {},
              h("td", { class: "mono", text: `#${i + 1}` }),
              h("td", {}, statusBadge(sampleStatus(s), t(`sample.status.${sampleStatus(s)}`))),
              h("td", { class: "num", text: s.httpStatus ?? "—" }),
              h("td", { class: "mono", text: s.finishReason || "—" }),
              h("td", { class: "mono", text: s.responseModel || "—" }),
              h("td", { class: "num", text: usageOf(s) }),
              h("td", { class: "mono", text: s.responseId || "—", title: s.responseId || "" })
            ) : null))
          )) : null
        )
      ));
    }
    async function load2() {
      mount(body, skeleton(6));
      built = false;
      roundCount = -1;
      try {
        const data2 = await api.getRun(id);
        run = data2;
        if (isActive(run)) setRun(run);
        paint();
      } catch (error) {
        mount(head, null);
        mount(body, error.status === 404 ? empty(t("history.notFound"), h("a", { class: "btn", href: "#/history", text: t("history.back") })) : errorState(t("history.detail.loadFailed"), error, load2));
      }
    }
    offs.push(on("run", (item) => {
      if (item.id !== id) return;
      run = item;
      paint();
    }));
    load2();
    return () => {
      for (const off of offs) off();
    };
  }
  function compareView(root, ids) {
    const body = h("div", { class: "stack gap-16" }, skeleton(6));
    add(root, h("div", {}, h("a", { class: "btn btn-ghost btn-sm", href: "#/history" }, icon("left", 14), h("span", { text: t("history.back") }))), body);
    async function load2() {
      mount(body, skeleton(6));
      let runs;
      try {
        runs = await Promise.all(ids.slice(0, 2).map((id) => api.getRun(id)));
      } catch (error) {
        mount(body, errorState(t("history.compare.loadFailed"), error, load2));
        return;
      }
      const [a, b] = runs;
      const na = poolNumbers(a);
      const nb = poolNumbers(b);
      const bins = 71;
      const ca = binCounts(na, bins);
      const cb = binCounts(nb, bins);
      const sa = na.length || 1;
      const sb = nb.length || 1;
      const overlap = ca.reduce((sum, v, i) => sum + Math.min(v / sa, cb[i] / sb), 0);
      const readout = h("div", { class: "field-readout", text: t("compare.hoverHint") });
      const canvas = lineField({
        mode: "compare",
        a: na,
        b: nb,
        onHover: (col) => {
          if (col < 0) {
            readout.textContent = t("compare.hoverHint");
            return;
          }
          const n = canvas.field.geo?.n || bins;
          const size = 355 / n;
          const from = Math.floor(col * size) + 1;
          const to = Math.min(355, Math.floor((col + 1) * size));
          const inA = na.filter((v) => v >= from && v <= to).length;
          const inB = nb.filter((v) => v >= from && v <= to).length;
          readout.textContent = `x ${from}–${to} · A ${(inA / sa * 100).toFixed(1)}% (n ${inA}) · B ${(inB / sb * 100).toFixed(1)}% (n ${inB})`;
        }
      }, { role: "img", "aria-label": t("compare.aria") });
      const label = (run, tag, cls) => h(
        "span",
        {},
        h("i", { class: cls }),
        h("b", { text: `${tag} ` }),
        h("a", { href: `#/history/${encodeURIComponent(run.id)}`, text: `${run.target?.providerName || ""} · ${run.target?.model || ""}` }),
        h("span", { class: "mono faint", text: `  ${fmtTime(run.createdAt)} · n ${run === a ? na.length : nb.length}` })
      );
      const side = (run, tag) => h(
        "section",
        { class: "panel" },
        h(
          "div",
          { class: "panel-head" },
          h("h3", { class: "panel-title", text: `${tag} · ${run.target?.model || ""}` }),
          h("span", { class: "grow" }),
          run.verdict?.verdict ? verdictBadge(run.verdict.verdict, run.verdict.label) : null
        ),
        h("div", { class: "panel-body" }, protocolNotice(run) || [
          h("div", { class: "serif", style: "font-size:24px;line-height:1.1", text: run.verdict?.top?.display_name || run.analysis?.prediction_name || t("result.noTop") }),
          rankingList(run.analysis, { verdict: run.verdict })
        ])
      );
      mount(
        body,
        h("h2", { class: "section-title", text: t("compare.title") }),
        h(
          "section",
          { class: "panel" },
          h(
            "div",
            { class: "panel-body" },
            h("div", { class: "legend" }, label(a, "A", ""), label(b, "B", "b")),
            h("div", { class: "field-box compare-field" }, canvas, h("div", { class: "axis" }, h("span", { text: "1" }), h("span", { text: t("compare.axis") }), h("span", { text: "355" }))),
            readout,
            h("p", { class: "note" }, t("compare.overlap"), " ", h("b", { class: "mono", text: fmtPct(overlap) }), " · ", t("compare.overlap.note"))
          )
        ),
        h("div", { class: "compare-grid" }, side(a, "A"), side(b, "B")),
        h("p", { class: "disclaimer", text: t("result.disclaimer") })
      );
    }
    if (ids.length < 2) mount(body, empty(t("history.compare.need"), h("a", { class: "btn", href: "#/history", text: t("history.back") })));
    else load2();
    return () => {
    };
  }
  function mount5(root, route2) {
    if (route2.path[1]) return detailView(root, route2.path[1]);
    const compare = route2.query.get("compare");
    if (compare) return compareView(root, compare.split(",").filter(Boolean));
    return listView(root, route2);
  }

  // page/ui/views/schedules.js
  var schedules_exports = {};
  __export(schedules_exports, {
    mount: () => mount6
  });
  var CAP_TESTS = ["tool", "stream", "vision", "maxout", "qa", "draw"];
  var CAP_MAX_TOKENS = [4096, 8192, 16384, 32768, 65536, 128e3];
  var capsBank = null;
  var loadCapsBank = () => capsBank ? Promise.resolve(capsBank) : api.caps().then((reply) => capsBank = reply?.bank || { prompts: [], questions: [] });
  var INTERVALS = [30, 60, 180, 360, 720, 1440];
  var pad3 = (n) => String(n).padStart(2, "0");
  function targetCount(targets) {
    return (targets || []).reduce((n, target) => {
      if (target.groupId) return n + enabledMembers(groupById(target.groupId)).length;
      return n + (target.model === "*" ? Math.max(1, providerById(target.providerId)?.models?.length || 0) : 1);
    }, 0);
  }
  function isDelisted(target) {
    if (!target || target.groupId || target.model === "*") return false;
    const models = providerById(target.providerId)?.models || [];
    return models.length > 0 && !models.some((model) => model.id === target.model);
  }
  function targetsSummary(targets) {
    const list = targets || [];
    if (!list.length) return [t("sched.noTargets")];
    const out = [];
    list.slice(0, 3).forEach((target, index) => {
      if (index) out.push("，");
      if (target.groupId) {
        const group = groupById(target.groupId);
        out.push(group ? t("group.sched.summary", { name: group.name || group.id, n: enabledMembers(group).length }) : t("group.heading", { name: target.groupId }));
        if (!group) out.push(" ", goneTag());
        return;
      }
      const ref = providerRef(target.providerId);
      out.push(`${ref.name} · ${target.model === "*" ? t("sched.allModels") : target.model}`);
      if (ref.status !== "ok") out.push(" ", goneTag(ref.status));
      else if (isDelisted(target)) out.push(" ", h("span", { class: "chip off", title: t("sched.delistedHint"), text: t("board.delisted") }));
    });
    if (list.length > 3) out.push("，", t("sched.moreTargets", { n: list.length - 3 }));
    return out;
  }
  function openEditor(existing) {
    const draft3 = existing ? clone(existing) : {
      name: "",
      enabled: true,
      targets: [],
      presetId: presetById(state.settings.defaultPresetId)?.id || state.presets[0]?.id || "",
      everyMinutes: 360,
      jitterPct: 10,
      dailyMax: 8
    };
    draft3.kind = draft3.kind === "caps" ? "caps" : "detect";
    draft3.capTests = Array.isArray(draft3.capTests) && draft3.capTests.length ? [...draft3.capTests] : ["tool", "stream", "vision", "qa"];
    draft3.capOptions = { maxTokens: 8192, questions: [], prompts: [], ...draft3.capOptions || {} };
    if (!draft3.targets.length) {
      const first = state.providers.find((p) => !p.off) || state.providers[0];
      if (first) draft3.targets.push({ providerId: first.id, model: "*" });
      else if (state.groups[0]) draft3.targets.push({ groupId: state.groups[0].id });
    }
    let custom = !INTERVALS.includes(draft3.everyMinutes);
    let limitHours = Array.isArray(draft3.activeHours) && draft3.activeHours.length === 2;
    let hours = limitHours ? [...draft3.activeHours] : [9, 18];
    const name = h("input", { class: "input", type: "text", value: draft3.name || "", maxLength: 60, placeholder: t("sched.name.placeholder") });
    const targetRows = h("div", { class: "stack" });
    const cost = h("p", { class: "note mono" });
    const paintCost = () => {
      if (draft3.kind === "caps") {
        const n2 = targetCount(draft3.targets);
        const perDay2 = Math.floor(1440 / Math.max(1, draft3.everyMinutes));
        const runsPerDay2 = Math.max(1, draft3.dailyMax > 0 ? Math.min(perDay2, draft3.dailyMax) : perDay2);
        cost.textContent = t("sched.caps.cost", { targets: n2, tests: draft3.capTests.length, perDay: runsPerDay2 * n2 });
        return;
      }
      const rounds = presetById(draft3.presetId)?.config?.rounds || DEFAULT_CONFIG.rounds;
      const n = targetCount(draft3.targets);
      const perDay = Math.floor(1440 / Math.max(1, draft3.everyMinutes));
      const runsPerDay = draft3.dailyMax > 0 ? Math.min(perDay, draft3.dailyMax) : perDay;
      cost.textContent = t("sched.cost", { targets: n, rounds, total: n * rounds * 3, perDay: Math.max(1, runsPerDay) * n * rounds * 3 }) + (draft3.targets.some((target) => target.groupId) ? ` ${t("group.sched.note")}` : "");
    };
    const paintTargets = () => {
      const typed = state.groups.length > 0 && draft3.kind !== "caps";
      mount(targetRows, draft3.targets.map((target, index) => {
        const isGroup = Boolean(target.groupId);
        const typeSelect = typed ? select({
          aria: t("sched.targetType"),
          value: isGroup ? "group" : "provider",
          cls: "input-sm",
          options: [{ value: "provider", label: t("col.provider"), disabled: !state.providers.length }, { value: "group", label: t("group.term") }],
          onChange: (value) => {
            const first = state.providers.find((p) => !p.off) || state.providers[0];
            draft3.targets[index] = value === "group" ? { groupId: state.groups[0].id } : { providerId: first?.id || "", model: "*" };
            paintTargets();
          }
        }) : null;
        const removeBtn = button("", { icon: "x", sm: true, variant: "ghost", title: t("common.remove"), disabled: draft3.targets.length < 2, onClick: () => {
          draft3.targets.splice(index, 1);
          paintTargets();
        } });
        if (isGroup) {
          const known = groupById(target.groupId);
          const groupSelect = select({
            aria: t("group.term"),
            value: target.groupId,
            cls: "input-sm",
            options: [
              ...state.groups.map((group) => ({ value: group.id, label: t("group.sched.target", { name: group.name || group.id }) })),
              ...known ? [] : [{ value: target.groupId, label: `${target.groupId}（${t("provider.gone")}）` }]
            ],
            onChange: (id) => {
              draft3.targets[index] = { groupId: id };
              paintTargets();
            }
          });
          return h("div", { class: "kvrow", style: `grid-template-columns:${typed ? "auto " : ""}minmax(0,1fr) 28px` }, typeSelect, groupSelect, removeBtn);
        }
        const provider = providerById(target.providerId);
        const keyBox = keyControl({ provider, value: target.keyId, cls: "input-sm", onChange: (id) => {
          if (id) target.keyId = id;
          else delete target.keyId;
        } });
        const withKey = keyBox.mode === "select";
        return h(
          "div",
          { class: "kvrow", style: `grid-template-columns:${typed ? "auto " : ""}minmax(0,1fr) minmax(0,1.2fr)${withKey ? " minmax(0,1fr)" : ""} 28px` },
          typeSelect,
          select({
            aria: t("col.provider"),
            value: target.providerId,
            cls: "input-sm",
            // 存下来的供应商已经不在列表里：保留它这一项，别在打开编辑时悄悄换成别家。
            options: [
              ...state.providers.map((p) => ({ value: p.id, label: p.name })),
              ...target.providerId && !provider ? [{ value: target.providerId, label: providerRefText(target.providerId) }] : []
            ],
            onChange: (id) => {
              target.providerId = id;
              target.model = "*";
              delete target.keyId;
              paintTargets();
            }
          }),
          select({
            aria: t("col.model"),
            value: target.model,
            cls: "input-sm",
            options: [
              { value: "*", label: t("sched.allModelsN", { n: provider?.models?.length || 0 }) },
              ...(provider?.models || []).map((m) => ({ value: m.id, label: m.id })),
              ...target.model !== "*" && !(provider?.models || []).some((m) => m.id === target.model) ? [{ value: target.model, label: isDelisted(target) ? `${target.model}（${t("board.delisted")}）` : target.model }] : []
            ],
            onChange: (id) => {
              target.model = id;
              paintCost();
            }
          }),
          withKey ? keyBox.el : null,
          removeBtn
        );
      }));
      const delisted = draft3.targets.filter(isDelisted);
      if (delisted.length) add(targetRows, h("p", { class: "note", style: "color:var(--verdict-weak)", text: t("sched.delistedNote", { list: delisted.map((target) => `${providerById(target.providerId)?.name || target.providerId} · ${target.model}`).join("，") }) }));
      paintCost();
    };
    const customInput = h("input", { class: "input input-num mono", type: "number", min: 5, max: 10080, step: 5, value: String(draft3.everyMinutes), "aria-label": t("sched.customMinutes") });
    customInput.addEventListener("change", () => {
      const n = Math.round(Number(customInput.value));
      if (Number.isFinite(n) && n >= 5) draft3.everyMinutes = n;
      else customInput.value = String(draft3.everyMinutes);
      paintCost();
    });
    const customWrap = h("span", { class: "row gap-4", hidden: !custom }, customInput, h("span", { class: "small muted", text: t("unit.minute") }));
    const interval2 = segmented({
      value: custom ? "custom" : draft3.everyMinutes,
      options: [...INTERVALS.map((n) => ({ value: n, label: fmtInterval(n) })), { value: "custom", label: t("sched.custom") }],
      onChange: (v) => {
        custom = v === "custom";
        customWrap.hidden = !custom;
        if (!custom) draft3.everyMinutes = v;
        else customInput.focus();
        paintCost();
      }
    });
    const jitterOut = h("span", { class: "mono small", text: `${draft3.jitterPct ?? 0}%` });
    const jitter = h("input", { type: "range", min: 0, max: 50, step: 5, value: String(draft3.jitterPct ?? 0), style: "flex:1;accent-color:var(--accent);min-height:28px" });
    jitter.addEventListener("input", () => {
      draft3.jitterPct = Number(jitter.value);
      jitterOut.textContent = `${draft3.jitterPct}%`;
    });
    const hourSelect = (at) => select({
      aria: t(at === 0 ? "sched.hours.from" : "sched.hours.to"),
      value: hours[at],
      cls: "input-sm",
      options: Array.from({ length: at === 0 ? 24 : 25 }, (_, i) => ({ value: i, label: `${pad3(i)}:00` })).slice(at === 0 ? 0 : 1),
      onChange: (v) => {
        hours[at] = Number(v);
      }
    });
    const hoursWrap = h("div", { class: "row", hidden: !limitHours }, hourSelect(0), h("span", { class: "muted", text: "–" }), hourSelect(1));
    for (const el of hoursWrap.querySelectorAll("select")) el.style.width = "96px";
    const hoursToggle = toggle({ label: t("sched.limitHours"), hint: t("sched.limitHours.hint"), checked: limitHours, onChange: (v) => {
      limitHours = v;
      hoursWrap.hidden = !v;
    } });
    const daily = h("input", { class: "input input-num mono", type: "number", min: 0, max: 500, step: 1, value: String(draft3.dailyMax ?? 0) });
    daily.addEventListener("change", () => {
      const n = Math.round(Number(daily.value));
      draft3.dailyMax = Number.isFinite(n) && n >= 0 ? n : 0;
      daily.value = String(draft3.dailyMax);
      paintCost();
    });
    const capsBox = h("div", { class: "stack gap-12", hidden: draft3.kind !== "caps" });
    const presetField = h("div", {});
    const paintCaps = () => {
      const testBoxes = h("div", { class: "check-list cap-tests" }, CAP_TESTS.map((id) => {
        const box = h("input", { type: "checkbox", class: "check", checked: draft3.capTests.includes(id) });
        box.addEventListener("change", () => {
          draft3.capTests = box.checked ? [.../* @__PURE__ */ new Set([...draft3.capTests, id])] : draft3.capTests.filter((item) => item !== id);
          paintCaps();
          paintCost();
        });
        return h("label", { class: "check-row" }, box, h("span", { class: "stack gap-2" }, h("b", { text: t(`caps.test.${id}`) })));
      }));
      const extra = [];
      if (draft3.capTests.includes("maxout")) {
        extra.push(field(t("caps.opt.maxTokens"), select({
          value: String(draft3.capOptions.maxTokens || 8192),
          options: CAP_MAX_TOKENS.map((n) => ({ value: String(n), label: n.toLocaleString() })),
          onChange: (value) => {
            draft3.capOptions.maxTokens = Number(value);
          }
        })));
      }
      const picks = (key, list, label) => {
        const chosen = draft3.capOptions[key].length ? draft3.capOptions[key] : [list[0]?.id].filter(Boolean);
        draft3.capOptions[key] = chosen;
        return field(label, h("div", { class: "check-list inline" }, list.map((item) => {
          const box = h("input", { type: "checkbox", class: "check", checked: chosen.includes(item.id) });
          box.addEventListener("change", () => {
            const next = box.checked ? [.../* @__PURE__ */ new Set([...draft3.capOptions[key], item.id])] : draft3.capOptions[key].filter((id) => id !== item.id);
            draft3.capOptions[key] = next.length ? next : draft3.capOptions[key];
            if (!next.length) box.checked = true;
          });
          return h("label", { class: "check-row" }, box, h("span", { text: bankName(item) }));
        })));
      };
      if (capsBank && draft3.capTests.includes("qa") && capsBank.questions.length) extra.push(picks("questions", capsBank.questions, t("caps.opt.questions")));
      if (capsBank && draft3.capTests.includes("draw") && capsBank.prompts.length) extra.push(picks("prompts", capsBank.prompts, t("caps.opt.prompts")));
      mount(capsBox, field(t("caps.tests"), testBoxes, t("sched.caps.hint")), extra);
    };
    const kindSeg = segmented({
      value: draft3.kind,
      options: [{ value: "detect", label: t("sched.kind.detect") }, { value: "caps", label: t("sched.kind.caps") }],
      onChange: (value) => {
        draft3.kind = value;
        if (value === "caps") {
          const first = state.providers.find((p) => !p.off) || state.providers[0];
          draft3.targets = draft3.targets.filter((target) => !target.groupId);
          if (!draft3.targets.length && first) draft3.targets.push({ providerId: first.id, model: first.models?.[0]?.id || "*" });
        }
        capsBox.hidden = value !== "caps";
        paintTargets();
        paintCaps();
      }
    });
    kindSeg.setAttribute("aria-label", t("sched.kind"));
    loadCapsBank().then(() => paintCaps()).catch(() => {
    });
    const save2 = async () => {
      draft3.name = name.value.trim();
      if (!draft3.name) {
        name.setAttribute("aria-invalid", "true");
        name.focus();
        return;
      }
      if (!draft3.targets.length) {
        toast(t("sched.needTarget"), "error");
        return;
      }
      if (draft3.kind === "caps" && !draft3.capTests.length) {
        toast(t("caps.needTest"), "error");
        return;
      }
      const body = {
        name: draft3.name,
        enabled: draft3.enabled !== false,
        targets: draft3.targets.map((target) => target.groupId ? { groupId: target.groupId, ...target.includeOff ? { includeOff: true } : {} } : { providerId: target.providerId, model: target.model, ...target.keyId ? { keyId: target.keyId } : {} }),
        presetId: draft3.presetId,
        everyMinutes: draft3.everyMinutes,
        jitterPct: draft3.jitterPct ?? 0,
        dailyMax: draft3.dailyMax ?? 0,
        activeHours: limitHours ? [hours[0], hours[1]] : null,
        kind: draft3.kind,
        ...draft3.kind === "caps" ? { capTests: draft3.capTests, capOptions: draft3.capOptions } : {}
      };
      const saved = existing ? await api.updateSchedule(existing.id, body) : await api.createSchedule(body);
      applyItem("schedules", saved, "schedule");
      toast(t("common.saved"), "ok");
      dlg.close();
    };
    const dlg = dialog({
      title: existing ? t("sched.edit") : t("sched.create"),
      body: [
        field(t("sched.name"), name),
        field(t("sched.kind"), kindSeg),
        h(
          "div",
          { class: "field" },
          h("span", { class: "field-label", text: t("sched.targets") }),
          targetRows,
          h("div", {}, button(t("detect.addTarget"), { icon: "plus", sm: true, variant: "ghost", disabled: !state.providers.length && !state.groups.length, onClick: () => {
            const first = state.providers.find((p) => !p.off) || state.providers[0];
            draft3.targets.push(first ? { providerId: first.id, model: "*" } : { groupId: state.groups[0].id });
            paintTargets();
          } }))
        ),
        capsBox,
        field(t("detect.preset"), select({
          value: draft3.presetId,
          options: state.presets.map((p) => ({ value: p.id, label: presetName(p.name) })),
          onChange: (id) => {
            draft3.presetId = id;
            paintCost();
          }
        })),
        field(t("sched.interval"), h("div", { class: "row wrap" }, interval2, customWrap)),
        field(t("sched.jitter"), h("div", { class: "row" }, jitter, jitterOut), t("sched.jitter.hint")),
        hoursToggle,
        hoursWrap,
        field(t("sched.dailyMax"), daily, t("sched.dailyMax.hint")),
        h("hr", { class: "divider" }),
        cost,
        h("p", { class: "note", text: t("sched.onlyWhileOpen") })
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: save2 })]
    });
    interval2.setAttribute("aria-label", t("sched.interval"));
    paintTargets();
    name.focus();
  }
  function mount6(root) {
    const offs = [];
    let loading2 = !state.ready;
    let error = null;
    const toolbar = h(
      "div",
      { class: "toolbar" },
      h("p", { class: "note grow", text: t("sched.onlyWhileOpen") }),
      button(t("sched.create"), { variant: "primary", icon: "plus", onClick: () => {
        if (!state.providers.length && !state.groups.length) {
          toast(t("detect.noProviders"), "error");
          return;
        }
        openEditor(null);
      } })
    );
    const body = h("div", {});
    add(root, toolbar, body);
    function statusEl(schedule) {
      const s = schedule.lastStatus;
      if (!s) return null;
      const raw = typeof s === "object" ? s.verdict || s.status || "" : String(s);
      const value = raw.split(";")[0].trim();
      if (VERDICTS.includes(value)) return verdictBadge(value);
      if (value === "ok") return verdictBadge("match", t("sched.status.ok"));
      if (value === "bad") return verdictBadge("mismatch", t("sched.status.bad"));
      if (value === "failed") return verdictBadge("failed", t("sched.status.failed"));
      if (value === "gone") return verdictBadge("unlisted", t("sched.status.gone"));
      if (value === "running") return statusBadge("running", t("sched.status.running"));
      if (value === "cancelled") return h("span", { class: "small muted", text: t("sched.status.cancelled") });
      return h("span", { class: "small", style: "color:var(--danger)", text: value });
    }
    function skippedEl(schedule) {
      const gone = Number(schedule.lastGone) > 0 && String(schedule.lastStatus || "").split(";")[0].trim() !== "gone" ? h("span", { class: "small muted", text: `· ${t("sched.gone", { n: schedule.lastGone })}` }) : null;
      return [skippedList(schedule), gone].filter(Boolean);
    }
    function skippedList(schedule) {
      const list = Array.isArray(schedule.lastSkipped) ? schedule.lastSkipped : [];
      if (list.length) {
        const names = list.map((item) => {
          let who;
          if (item.groupId) {
            const group = groupById(item.groupId);
            const member = item.ref ? group?.members.find((entry) => entry.ref === item.ref) : null;
            who = [t("group.heading", { name: group?.name || item.groupId }), member ? memberLabel(member) : item.ref || ""].filter(Boolean).join(" · ");
          } else {
            who = [providerRef(item.providerId).name, item.model && item.model !== "*" ? item.model : ""].filter(Boolean).join(" · ");
          }
          return `${who}（${skipReason(item.reason)}）`;
        });
        return h("span", { class: "small muted", title: names.join("\n"), text: `· ${t("sched.skipped", { n: list.length })}${names.slice(0, 3).join("，")}${names.length > 3 ? " …" : ""}` });
      }
      const raw = typeof schedule.lastStatus === "string" ? schedule.lastStatus : "";
      const rest = raw.includes(";") ? raw.slice(raw.indexOf(";") + 1).trim() : "";
      return rest ? h("span", { class: "small muted", text: `· ${rest}` }) : null;
    }
    function render() {
      if (loading2) {
        mount(body, skeleton(4, [24, 40, 16]));
        return;
      }
      if (error) {
        mount(body, errorState(t("sched.loadFailed"), error, load2));
        return;
      }
      if (!state.schedules.length) {
        mount(body, empty(t("sched.empty"), button(t("sched.create"), { icon: "plus", onClick: () => openEditor(null) }), "schedules"));
        return;
      }
      mount(body, h("div", { class: "list" }, state.schedules.map((schedule) => {
        const preset = presetById(schedule.presetId);
        const bits = [t("sched.every", { v: fmtInterval(schedule.everyMinutes) })];
        if (schedule.jitterPct) bits.push(t("sched.jitterN", { n: schedule.jitterPct }));
        if (Array.isArray(schedule.activeHours) && schedule.activeHours.length === 2) bits.push(`${pad3(schedule.activeHours[0])}:00–${pad3(schedule.activeHours[1])}:00`);
        bits.push(schedule.dailyMax > 0 ? t("sched.dailyN", { n: schedule.dailyMax }) : t("sched.dailyUnlimited"));
        const enable = toggle({ label: schedule.name || t("sched.unnamed"), checked: schedule.enabled, onChange: async (value) => {
          try {
            const saved = await api.updateSchedule(schedule.id, { enabled: value });
            applyItem("schedules", saved, "schedule");
          } catch (err) {
            enable.set(!value);
            toast(String(err.message || err), "error");
          }
        } });
        return h(
          "div",
          { class: "list-row", style: "align-items:flex-start" },
          h(
            "div",
            { class: "main" },
            enable,
            h("span", {}, targetsSummary(schedule.targets)),
            h(
              "span",
              {},
              schedule.kind === "caps" ? [h("span", { class: "chip accent", text: t("sched.kind.caps") }), " "] : null,
              h("span", { class: "chip", text: preset ? presetName(preset.name) : t("sched.presetGone") }),
              " ",
              h("span", { class: "mono", text: bits.join(" · ") })
            ),
            schedule.kind === "caps" ? h("span", { text: (schedule.capTests || []).map((id) => t(`caps.test.${id}`)).join("、") }) : null,
            h(
              "span",
              { class: "row wrap" },
              h("span", { text: `${t("sched.last")} ${schedule.lastRunAt ? relTime(schedule.lastRunAt) : t("sched.never")}`, title: schedule.lastRunAt ? fmtTime(schedule.lastRunAt, { seconds: true }) : "" }),
              statusEl(schedule),
              skippedEl(schedule),
              h("span", { text: `· ${t("sched.next")} ${schedule.enabled ? schedule.nextRunAt ? relTime(schedule.nextRunAt) : "—" : t("sched.paused")}`, title: schedule.nextRunAt ? fmtTime(schedule.nextRunAt, { seconds: true }) : "" })
            )
          ),
          h(
            "div",
            { class: "acts" },
            button(t("sched.runNow"), { sm: true, icon: "play", onClick: async () => {
              const result = await api.runSchedule(schedule.id);
              if (schedule.kind === "caps") {
                toast(t("sched.caps.started", { n: result?.caps?.length || 0 }), "ok");
                return;
              }
              const runs = result?.runs || [];
              if (runs.length) adoptBatch(runs, result.batchId);
              toast(t("sched.started", { n: runs.length || targetCount(schedule.targets) }), "ok");
            } }),
            button("", { sm: true, icon: "edit", variant: "ghost", title: t("common.edit"), onClick: () => openEditor(schedule) }),
            button("", { sm: true, icon: "trash", variant: "ghost", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("sched.delete.title"), message: t("sched.delete.message", { name: schedule.name }), confirm: t("common.delete"), danger: true });
              if (!ok) return;
              await api.deleteSchedule(schedule.id);
              removeItem("schedules", schedule.id);
            } })
          )
        );
      })));
    }
    async function load2() {
      error = null;
      try {
        const data2 = await api.listSchedules();
        setList("schedules", data2);
      } catch (err) {
        if (!state.schedules.length) error = err;
      }
      loading2 = false;
      render();
    }
    offs.push(on("schedules", render));
    offs.push(on("providers", render));
    offs.push(on("presets", render));
    render();
    load2();
    return () => {
      for (const off of offs) off();
    };
  }

  // page/ui/views/settings.js
  var settings_exports = {};
  __export(settings_exports, {
    mount: () => mount7
  });

  // page/ui/views/notify.js
  var CHANNEL_TYPES = ["desktop", "browser", "webhook", "qq", "wecom", "dingtalk", "feishu", "telegram"];
  var EVENTS = ["result", "abnormal", "failed", "gone", "recovered"];
  var SOURCES = ["schedule", "manual", "checkup", "caps"];
  var SECRET_FIELDS = { webhook: ["url", "headers"], qq: ["accessToken", "appSecret"], wecom: ["url"], dingtalk: ["url", "secret"], feishu: ["url", "secret"], telegram: ["botToken"] };
  function browserNotifyAvailable() {
    let topLevel = false;
    try {
      topLevel = window.top === window.self;
    } catch {
      topLevel = false;
    }
    return topLevel && typeof Notification !== "undefined" && ["127.0.0.1", "localhost"].includes(location.hostname);
  }
  function showPopup(data2) {
    if (!browserNotifyAvailable() || Notification.permission !== "granted" || !data2?.title) return;
    try {
      const note = new Notification(data2.title, { body: data2.body || "", tag: data2.test ? "fplab-test" : void 0 });
      note.onclick = () => {
        window.focus();
        if (data2.href) location.hash = data2.href;
        note.close();
      };
    } catch {
    }
  }
  var notifyState = () => state.notify || { enabled: false, sources: { schedule: true, manual: false, checkup: false }, dedupeHours: 6, channels: [] };
  var typeLabel = (type) => t(`notify.type.${type}`);
  var channelTitle = (channel) => channel.name || typeLabel(channel.type);
  async function persist(next, patchSecrets) {
    const body = {
      enabled: next.enabled,
      sources: next.sources,
      dedupeHours: next.dedupeHours,
      lang: getLang(),
      channels: next.channels.map((channel) => ({
        id: channel.id,
        type: channel.type,
        name: channel.name,
        enabled: channel.enabled,
        events: channel.events,
        config: { ...channel.config, ...patchSecrets && patchSecrets.id === channel.id ? patchSecrets.values : {} }
      }))
    };
    const saved = await api.saveNotify(body);
    state.notify = saved;
    emit("notify");
    return saved;
  }
  function eventsSummary(channel) {
    const on2 = EVENTS.filter((name) => channel.events?.[name]);
    return on2.length ? on2.map((name) => t(`notify.event.${name}.short`)).join(" · ") : t("notify.events.none");
  }
  function openChannelEditor(existing, type) {
    const kind = existing?.type || type;
    const config = { ...existing?.config || {} };
    const saved = existing?.saved || {};
    const events = { result: false, abnormal: true, failed: false, gone: false, recovered: false, ...existing?.events || {} };
    const errorEl = h("div", { class: "field-error", role: "alert", hidden: true });
    const name = h("input", { class: "input", type: "text", value: existing?.name || "", maxLength: 60, placeholder: typeLabel(kind) });
    const inputs = {};
    const text = (key, { placeholder = "", mono = true } = {}) => {
      const el = h("input", { class: `input${mono ? " mono" : ""}`, type: "text", value: config[key] || "", placeholder, spellcheck: false, autocomplete: "off" });
      inputs[key] = () => el.value.trim();
      return el;
    };
    const secret = (key, { placeholder = "" } = {}) => {
      const el = passwordInput({ placeholder: saved[key] ? t("notify.secret.saved") : placeholder });
      inputs[key] = () => el.input.value.trim();
      return el;
    };
    const area = (key, { secretField = false, placeholder = "", rows = 4 } = {}) => {
      const el = h("textarea", { class: "textarea mono", rows, spellcheck: false, placeholder: secretField && saved[key] ? t("notify.secret.savedArea") : placeholder, value: secretField ? "" : config[key] || "" });
      inputs[key] = () => el.value.trim();
      return el;
    };
    const parts = [];
    if (kind === "desktop") parts.push(h("p", { class: "note", text: t("notify.desktop.note") }));
    if (kind === "browser") {
      const status = h("span", { class: "small muted" });
      const allow = button(t("notify.browser.allow"), { sm: true, onClick: async () => {
        if (typeof Notification === "undefined") return;
        await Notification.requestPermission();
        paintStatus();
      } });
      const paintStatus = () => {
        const ok = browserNotifyAvailable();
        const perm = typeof Notification === "undefined" ? "unsupported" : Notification.permission;
        status.textContent = !ok ? t("notify.browser.embedded") : t(`notify.browser.perm.${perm}`);
        allow.hidden = !ok || perm !== "default";
      };
      paintStatus();
      parts.push(h("p", { class: "note", text: t("notify.browser.note") }), h("div", { class: "row gap-8" }, status, allow));
    }
    if (kind === "webhook") {
      const method = select({ value: config.method || "POST", options: [{ value: "POST", label: "POST" }, { value: "PUT", label: "PUT" }], aria: t("notify.f.method") });
      inputs.method = () => method.value;
      parts.push(
        h(
          "div",
          { class: "row gap-8 align-end" },
          h("div", { style: "flex:0 0 96px" }, field(t("notify.f.method"), method)),
          h("div", { class: "grow" }, field(t("notify.f.url"), secret("url", { placeholder: "https://example.com/hook" })))
        ),
        field(t("notify.f.headers"), area("headers", { secretField: true, placeholder: "Authorization: Bearer …", rows: 2 }), t("notify.f.headers.hint")),
        field(t("notify.f.template"), area("template", { placeholder: '{\n  "title": "{{title}}",\n  "text": "{{text}}"\n}', rows: 6 }), t("notify.f.template.hint"))
      );
    }
    if (kind === "qq") {
      const modeBox = h("div", { class: "stack gap-12" });
      let mode = config.mode || "onebot";
      let target = config.target || "private";
      const targetSeg = segmented({ value: target, onChange: (v) => {
        target = v;
        paintMode();
      }, options: [{ value: "private", label: t("notify.qq.private") }, { value: "group", label: t("notify.qq.group") }] });
      const modeSeg = segmented({ value: mode, onChange: (v) => {
        mode = v;
        paintMode();
      }, options: [{ value: "onebot", label: "OneBot v11" }, { value: "official", label: t("notify.qq.official") }] });
      inputs.mode = () => mode;
      inputs.target = () => target;
      const baseUrl = text("baseUrl", { placeholder: "http://127.0.0.1:3000" });
      const token = secret("accessToken", { placeholder: t("notify.optional") });
      const appId = text("appId", { placeholder: "102xxxxxx" });
      const appSecret = secret("appSecret");
      const sandbox = toggle({ label: t("notify.qq.sandbox"), checked: config.sandbox === true });
      inputs.sandbox = () => sandbox.input.checked;
      const targetId = text("targetId");
      let waiting = null;
      const fetchStatus = h("p", { class: "note", hidden: true });
      const fetchBtn = button(t("notify.qq.fetch"), { sm: true, icon: "search" });
      const fetchLabel = (key) => {
        fetchBtn.querySelector("span").textContent = t(key);
      };
      fetchBtn.addEventListener("click", async () => {
        if (waiting) {
          waiting.abort();
          return;
        }
        const id = inputs.appId();
        const secretValue = inputs.appSecret();
        if (!id || !secretValue && !saved.appSecret) {
          fetchStatus.hidden = false;
          fetchStatus.className = "note field-error";
          fetchStatus.textContent = t("notify.qq.fetch.need");
          return;
        }
        waiting = new AbortController();
        fetchLabel("common.cancel");
        fetchStatus.hidden = false;
        fetchStatus.className = "note";
        fetchStatus.textContent = t("notify.qq.fetch.waiting");
        try {
          const result = await api.qqOpenid({ id: existing?.id, appId: id, appSecret: secretValue, sandbox: sandbox.input.checked }, waiting.signal);
          if (result?.ok) {
            target = result.target;
            targetSeg.set(target);
            targetId.value = result.openid;
            paintMode();
            fetchStatus.className = "note note-ok";
            fetchStatus.textContent = t(result.target === "group" ? "notify.qq.fetch.gotGroup" : "notify.qq.fetch.gotPrivate", { text: result.content || "…" });
          } else {
            fetchStatus.className = "note field-error";
            fetchStatus.textContent = t("notify.qq.fetch.failed", { reason: result?.error || "?" });
          }
        } catch (error) {
          if (error?.name === "AbortError") fetchStatus.hidden = true;
          else {
            fetchStatus.className = "note field-error";
            fetchStatus.textContent = t("notify.qq.fetch.failed", { reason: error?.message || "?" });
          }
        } finally {
          waiting = null;
          fetchLabel("notify.qq.fetch");
        }
      });
      const targetRow = h("div", { class: "row gap-8 align-end" }, h("div", { class: "grow" }, targetId), fetchBtn);
      const targetField = field(t("notify.qq.targetId.private"), targetRow);
      const targetWrap = h("div", { class: "stack gap-6" }, targetField, fetchStatus);
      const paintMode = () => {
        targetField.querySelector(".field-label").textContent = t(`notify.qq.targetId.${mode === "official" ? "o" : ""}${target}`);
        targetId.placeholder = mode === "official" ? "E3A1…" : target === "group" ? "123456789" : "10001";
        fetchBtn.hidden = mode !== "official";
        if (mode !== "official") {
          waiting?.abort();
          fetchStatus.hidden = true;
        }
        mount(modeBox, mode === "onebot" ? [field(t("notify.qq.baseUrl"), baseUrl, t("notify.qq.baseUrl.hint")), field(t("notify.qq.token"), token)] : [
          h("div", { class: "row gap-8" }, h("div", { class: "grow" }, field("AppID", appId)), h("div", { class: "grow" }, field("AppSecret", appSecret))),
          sandbox,
          h("p", { class: "note", text: t("notify.qq.official.note") })
        ]);
      };
      paintMode();
      parts.push(field(t("notify.qq.mode"), modeSeg), modeBox, field(t("notify.qq.target"), targetSeg), targetWrap);
    }
    if (kind === "wecom") parts.push(field(t("notify.f.webhook"), secret("url", { placeholder: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…" })));
    if (kind === "dingtalk") {
      parts.push(
        field(t("notify.f.webhook"), secret("url", { placeholder: "https://oapi.dingtalk.com/robot/send?access_token=…" })),
        field(t("notify.dingtalk.secret"), secret("secret", { placeholder: "SEC…" }), t("notify.dingtalk.secret.hint"))
      );
    }
    if (kind === "feishu") {
      parts.push(
        field(t("notify.f.webhook"), secret("url", { placeholder: "https://open.feishu.cn/open-apis/bot/v2/hook/…" })),
        field(t("notify.feishu.secret"), secret("secret", { placeholder: t("notify.optional") }), t("notify.feishu.secret.hint"))
      );
    }
    if (kind === "telegram") {
      parts.push(
        field("Bot Token", secret("botToken", { placeholder: "123456:ABC…" })),
        field("Chat ID", text("chatId", { placeholder: "123456789 / -100…" }), t("notify.telegram.chat.hint")),
        field(t("notify.telegram.api"), text("apiBase", { placeholder: "https://api.telegram.org" }), t("notify.telegram.api.hint"))
      );
    }
    const eventBoxes = EVENTS.map((name2) => {
      const box = h("input", { type: "checkbox", class: "check", checked: Boolean(events[name2]) });
      box.addEventListener("change", () => {
        events[name2] = box.checked;
      });
      return h("label", { class: "check-row" }, box, h("span", { class: "stack gap-2" }, h("b", { text: t(`notify.event.${name2}`) }), h("span", { class: "small muted", text: t(`notify.event.${name2}.hint`) })));
    });
    const collect = () => {
      const plain = {};
      const secrets = {};
      for (const [key, read] of Object.entries(inputs)) {
        const value = read();
        if ((SECRET_FIELDS[kind] || []).includes(key)) {
          if (value) secrets[key] = value;
        } else plain[key] = value;
      }
      return { id: existing?.id, type: kind, name: name.value.trim(), enabled: existing ? existing.enabled !== false : true, events: { ...events }, config: plain, secrets };
    };
    const testBtn = button(t("notify.test"), { icon: "play", onClick: async () => {
      const draft3 = collect();
      if (kind === "browser") {
        if (!browserNotifyAvailable()) return toast(t("notify.browser.embedded"), "error");
        if (Notification.permission !== "granted") await Notification.requestPermission();
        if (Notification.permission !== "granted") return toast(t("notify.browser.perm.denied"), "error");
      }
      const result = await api.testNotify({ ...draft3, config: { ...draft3.config, ...draft3.secrets } });
      if (result?.ok) toast(t("notify.test.ok"), "ok");
      else toast(t("notify.test.failed", { reason: result?.error || "?" }), "error", { timeout: 8e3 });
    } });
    const save2 = button(t("common.save"), { variant: "primary", onClick: async () => {
      errorEl.hidden = true;
      const draft3 = collect();
      const current2 = notifyState();
      const channels = existing ? current2.channels.map((channel) => channel.id === existing.id ? { ...channel, name: draft3.name, events: draft3.events, config: draft3.config } : channel) : [...current2.channels, { type: kind, name: draft3.name, enabled: true, events: draft3.events, config: { ...draft3.config, ...draft3.secrets } }];
      try {
        await persist({ ...current2, channels }, existing ? { id: existing.id, values: draft3.secrets } : null);
        dlg.close(true);
        toast(t("common.saved"), "ok");
      } catch (error) {
        errorEl.textContent = String(error?.message || error);
        errorEl.hidden = false;
      }
    } });
    const dlg = dialog({
      title: existing ? t("notify.edit", { name: channelTitle(existing) }) : t("notify.add.title", { type: typeLabel(kind) }),
      body: h(
        "div",
        { class: "stack gap-12" },
        field(t("notify.f.name"), name),
        ...parts,
        h("div", { class: "stack gap-8" }, h("span", { class: "field-label", text: t("notify.events") }), h("div", { class: "check-list" }, eventBoxes)),
        errorEl
      ),
      footer: [testBtn, h("span", { class: "grow" }), button(t("common.cancel"), { onClick: () => dlg.close(false) }), save2]
    });
    return dlg.closed;
  }
  function notifyTab(root) {
    const head = h("div", { class: "stack gap-12", style: "max-width:760px" });
    const list = h("div", { class: "stack gap-12" });
    add(root, h("div", { class: "stack gap-16" }, head, h("hr", { class: "divider" }), list));
    const update = async (patch2) => {
      try {
        await persist({ ...notifyState(), ...patch2 });
      } catch (error) {
        toastError(error);
        paint();
      }
    };
    function paintHead2() {
      const notify = notifyState();
      const master = toggle({ label: t("notify.enabled"), hint: t("notify.enabled.hint"), checked: notify.enabled, onChange: (v) => update({ enabled: v }) });
      const sources = h("div", { class: "check-list inline" }, SOURCES.map((name) => {
        const box = h("input", { type: "checkbox", class: "check", checked: Boolean(notify.sources?.[name]) });
        box.addEventListener("change", () => update({ sources: { ...notifyState().sources, [name]: box.checked } }));
        return h("label", { class: "check-row" }, box, h("span", { text: t(`notify.source.${name}`) }));
      }));
      const dedupe = h("input", { class: "input input-num mono", type: "number", min: 0, max: 168, step: 1, value: String(notify.dedupeHours ?? 6) });
      dedupe.addEventListener("change", () => {
        const n = Number(dedupe.value);
        if (Number.isFinite(n) && n >= 0 && n <= 168) update({ dedupeHours: n });
        else dedupe.value = String(notifyState().dedupeHours);
      });
      mount(
        head,
        h("h2", { class: "sub-title", text: t("notify.title") }),
        master,
        h(
          "div",
          { class: "stack gap-12", style: notify.enabled ? "" : "opacity:.55" },
          field(t("notify.sources"), sources, t("notify.sources.hint")),
          field(t("notify.dedupe"), h("div", { class: "row gap-8" }, dedupe, h("span", { class: "small muted", text: t("notify.hours") })), t("notify.dedupe.hint"))
        )
      );
    }
    function paintList() {
      const notify = notifyState();
      const addBtn = menuButton({
        label: t("notify.add"),
        icon: "plus",
        variant: "",
        sm: true,
        title: t("notify.add"),
        items: () => CHANNEL_TYPES.map((type) => ({ label: typeLabel(type), onSelect: () => openChannelEditor(null, type) }))
      });
      const header = h("div", { class: "row gap-8" }, h("h2", { class: "sub-title grow", text: t("notify.channels") }), addBtn);
      if (!notify.channels.length) {
        mount(list, header, empty(t("notify.empty"), null, "notify"));
        return;
      }
      mount(list, header, h("div", { class: "list" }, notify.channels.map((channel) => {
        const status = channel.lastError ? h("span", { class: "verdict", dataset: { v: "mismatch" }, title: `${fmtFull(channel.lastError.at)} · ${channel.lastError.message}` }, icon("warn", 12), h("span", { class: "ellipsis", text: t("notify.lastFail", { when: relTime(channel.lastError.at), reason: channel.lastError.message }) })) : channel.lastOkAt ? h("span", { class: "small faint", text: t("notify.lastOk", { when: relTime(channel.lastOkAt) }) }) : null;
        const sw = toggle({ label: "", checked: channel.enabled, onChange: (v) => update({ channels: notifyState().channels.map((item) => item.id === channel.id ? { ...item, enabled: v } : item) }) });
        sw.input.setAttribute("aria-label", t("notify.channelOn", { name: channelTitle(channel) }));
        return h(
          "div",
          { class: `list-row${channel.enabled ? "" : " dim"}`, dataset: { id: channel.id } },
          h(
            "div",
            { class: "main" },
            h("b", {}, h("span", { text: channelTitle(channel) }), channel.name ? h("span", { class: "chip", text: typeLabel(channel.type) }) : null),
            h("span", { text: eventsSummary(channel) }),
            status
          ),
          h(
            "div",
            { class: "acts" },
            button(t("notify.test"), { sm: true, variant: "ghost", icon: "play", onClick: async () => {
              if (channel.type === "browser") {
                if (!browserNotifyAvailable()) return toast(t("notify.browser.embedded"), "error");
                if (Notification.permission !== "granted") await Notification.requestPermission();
                if (Notification.permission !== "granted") return toast(t("notify.browser.perm.denied"), "error");
              }
              const result = await api.testNotify(channel);
              if (result?.ok) toast(t("notify.test.ok"), "ok");
              else toast(t("notify.test.failed", { reason: result?.error || "?" }), "error", { timeout: 8e3 });
            } }),
            button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openChannelEditor(channel) }),
            button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("notify.delete.title"), message: t("notify.delete.msg", { name: channelTitle(channel) }), confirm: t("common.delete"), danger: true });
              if (ok) update({ channels: notifyState().channels.filter((item) => item.id !== channel.id) });
            } }),
            sw
          )
        );
      })));
    }
    const paint = () => {
      paintHead2();
      paintList();
    };
    paint();
    api.getNotify().then((data2) => {
      state.notify = data2;
      paint();
    }).catch(() => {
    });
    return [on("notify", paint)];
  }

  // page/ui/views/autooff.js
  var SOURCES2 = ["schedule", "checkup", "manual"];
  var DEFAULTS = {
    enabled: false,
    threshold: 50,
    restoreAt: 75,
    strikes: 2,
    mode: "recover",
    hours: 6,
    maxHours: 24,
    recheckMinutes: 60,
    passes: 2,
    sources: { schedule: true, checkup: true, manual: false },
    protectLast: true,
    wholeProvider: false,
    notify: true,
    scope: "model",
    entries: [],
    keySaved: false,
    keyHint: ""
  };
  var current = () => ({ ...DEFAULTS, ...state.autoOff || {} });
  var pct = (value) => typeof value === "number" && Number.isFinite(value) ? `${Math.round(value * 100)}%` : "—";
  async function save(patch2) {
    const saved = await api.saveAutoOff(patch2);
    state.autoOff = saved;
    emit("autoOff");
    return saved;
  }
  function autoOffTab(root) {
    const head = h("div", { class: "stack gap-12", style: "max-width:760px" });
    const keyBox = h("section", { class: "stack gap-12", style: "max-width:640px", "aria-label": t("autooff.key") });
    const rules = h("section", { class: "stack gap-12", style: "max-width:760px", "aria-label": t("autooff.rules") });
    const list = h("div", { class: "stack gap-12" });
    let ruleBody = null;
    const syncDim = () => {
      if (ruleBody) ruleBody.classList.toggle("is-off", !current().enabled);
    };
    add(root, h("div", { class: "stack gap-16" }, head, h("hr", { class: "divider" }), keyBox, h("hr", { class: "divider" }), rules, h("hr", { class: "divider" }), list));
    const update = (patch2) => save(patch2).then(() => toast(t("common.saved"), "ok")).catch((error) => {
      toastError(error);
      paint();
    });
    function paintHead2() {
      const s = current();
      const master = toggle({ label: t("autooff.enabled"), hint: t("autooff.enabled.hint"), checked: s.enabled, onChange: (v) => {
        if (v && !current().keySaved) toast(t("autooff.needKey"), "error", { timeout: 6e3 });
        update({ enabled: v });
      } });
      mount(head, h("h2", { class: "sub-title", text: t("autooff.title") }), master);
    }
    function paintKey() {
      const s = current();
      const secret = passwordInput({ placeholder: s.keySaved ? t("autooff.key.saved", { hint: s.keyHint }) : t("autooff.key.placeholder"), aria: t("autooff.key") });
      const result = h("p", { class: "note mono", role: "status" });
      const show = (reply) => {
        result.className = reply.ok ? "note mono note-ok" : "note mono warn";
        result.textContent = reply.ok ? t("autooff.test.ok") : t(`autooff.test.${reply.reason || "error"}`, { error: reply.error || "" });
      };
      const saveBtn = button(t("common.save"), { sm: true, onClick: async () => {
        const value = secret.input.value.trim();
        if (!value) return toast(t("autooff.key.empty"), "error");
        const reply = await api.testAutoOff(value).catch((e) => ({ ok: false, reason: "error", error: String(e.message || e) }));
        show(reply);
        if (!reply.ok) return;
        await save({ adminKey: value }).then(() => {
          toast(t("common.saved"), "ok");
          paintKey();
          paintHead2();
        }).catch(toastError);
      } });
      const testBtn = button(t("autooff.test"), { sm: true, variant: "ghost", icon: "link", onClick: async () => {
        result.className = "note mono";
        result.textContent = t("autooff.testing");
        show(await api.testAutoOff(secret.input.value.trim()).catch((e) => ({ ok: false, reason: "error", error: String(e.message || e) })));
      } });
      const clearBtn = s.keySaved ? button(t("autooff.key.clear"), { sm: true, variant: "ghost", icon: "trash", onClick: async () => {
        const ok = await confirmDialog({ title: t("autooff.key.clear"), message: t("autooff.key.clear.msg"), confirm: t("common.delete"), danger: true });
        if (ok) save({ clearKey: true, enabled: false }).then(() => {
          toast(t("common.saved"), "ok");
          paintKey();
          paintRules();
        }).catch(toastError);
      } }) : null;
      mount(
        keyBox,
        h("h2", { class: "sub-title", text: t("autooff.key") }),
        field(t("autooff.key.label"), secret, t("autooff.key.hint")),
        h("div", { class: "row gap-8" }, saveBtn, testBtn, clearBtn),
        result
      );
    }
    function paintRules() {
      const s = current();
      const number = (key, min, max, step = 1) => {
        const input = h("input", { class: "input input-num mono", type: "number", min, max, step, value: String(s[key]) });
        input.addEventListener("change", () => {
          const n = Number(input.value);
          if (Number.isFinite(n) && n >= min && n <= max) update({ [key]: n });
          else input.value = String(current()[key]);
        });
        return input;
      };
      const inline = (...parts) => h("div", { class: "row gap-8 wrap" }, ...parts.map((part) => typeof part === "string" ? h("span", { class: "small", text: part }) : part));
      const check = (key, label, hint) => {
        const box = h("input", { type: "checkbox", class: "check", checked: Boolean(s[key]) });
        box.addEventListener("change", () => update({ [key]: box.checked }));
        return h("label", { class: "check-row" }, box, h("span", { class: "stack gap-2" }, h("span", { text: label }), hint ? h("span", { class: "small muted", text: hint }) : null));
      };
      const sources = h("div", { class: "check-list inline" }, SOURCES2.map((name) => {
        const box = h("input", { type: "checkbox", class: "check", checked: Boolean(s.sources?.[name]) });
        box.addEventListener("change", () => update({ sources: { ...current().sources, [name]: box.checked } }));
        return h("label", { class: "check-row" }, box, h("span", { text: t(`autooff.source.${name}`) }));
      }));
      const recover = h(
        "div",
        { class: "stack gap-8" },
        inline(t("autooff.recover.every"), number("recheckMinutes", 10, 1440), t("autooff.recover.minutes")),
        inline(t("autooff.recover.reach"), number("restoreAt", 1, 100), t("autooff.recover.times"), number("passes", 1, 5), t("autooff.recover.restore")),
        inline(t("autooff.recover.max"), number("maxHours", 1, 720), t("autooff.recover.maxUnit"))
      );
      const timed = h(
        "div",
        { class: "stack gap-8" },
        inline(t("autooff.timed.for"), number("hours", 0.25, 720, 0.25), t("autooff.timed.unit")),
        h("p", { class: "note", text: t("autooff.timed.note", { restore: s.restoreAt }) })
      );
      recover.hidden = s.mode !== "recover";
      timed.hidden = s.mode !== "timed";
      const mode = segmented({
        value: s.mode,
        label: t("autooff.mode"),
        options: ["recover", "timed"].map((value) => ({ value, label: t(`autooff.mode.${value}`) })),
        onChange: (value) => {
          recover.hidden = value !== "recover";
          timed.hidden = value !== "timed";
          update({ mode: value });
        }
      });
      const scope = segmented({
        value: s.scope === "channel" ? "channel" : "model",
        label: t("autooff.scope"),
        options: ["model", "channel"].map((value) => ({ value, label: t(`autooff.scope.${value}`) })),
        onChange: (value) => update({ scope: value })
      });
      mount(
        rules,
        h("h2", { class: "sub-title", text: t("autooff.rules") }),
        ruleBody = h(
          "div",
          { class: `stack gap-12 rules-body${s.enabled ? "" : " is-off"}` },
          field(t("autooff.sources"), sources, t("autooff.sources.hint")),
          field(t("autooff.trigger"), inline(t("autooff.trigger.below"), number("threshold", 1, 99), t("autooff.trigger.times"), number("strikes", 1, 5), t("autooff.trigger.unit")), t("autooff.trigger.hint")),
          field(t("autooff.scope"), scope, t("autooff.scope.hint")),
          field(t("autooff.mode"), mode, t("autooff.mode.hint")),
          recover,
          timed,
          h(
            "div",
            { class: "check-list" },
            check("protectLast", t("autooff.protectLast"), t("autooff.protectLast.hint")),
            check("wholeProvider", t("autooff.wholeProvider"), t("autooff.wholeProvider.hint")),
            check("notify", t("autooff.notify"), t("autooff.notify.hint"))
          )
        )
      );
    }
    function paintList() {
      const s = current();
      const header = h("div", { class: "row gap-8" }, h("h2", { class: "sub-title grow", text: t("autooff.list") }));
      if (!s.entries.length) {
        mount(list, header, empty(t("autooff.empty"), null, "notify"));
        return;
      }
      const act = (entry, action) => api.autoOffEntry(entry.id, action).then((data2) => {
        if (data2?.entries) {
          state.autoOff = data2;
          emit("autoOff");
        }
        toast(t(`autooff.done.${action}`), "ok");
      }).catch(toastError);
      mount(list, header, h("div", { class: "list" }, [...s.entries].sort((a, b) => b.at - a.at).map((entry) => {
        const name = `${entry.providerName}${entry.label ? ` · ${entry.label}` : ""}`;
        const facts2 = [t("autooff.row.conf", { pct: pct(entry.confidence) })];
        if (entry.top) facts2.push(t("autooff.row.top", { name: entry.top }));
        facts2.push(t("autooff.row.since", { when: relTime(entry.at) }));
        const until = entry.until ? t("autooff.row.until", { at: fmtFull(entry.until) }) : "";
        const check = entry.lastCheckAt ? t("autooff.row.checked", { when: relTime(entry.lastCheckAt), pct: pct(entry.lastConfidence), passes: entry.passes || 0, need: s.passes }) : entry.level === "provider" ? t("autooff.row.noCheck") : t("autooff.row.next", { at: fmtFull(entry.nextCheckAt) });
        return h(
          "div",
          { class: "list-row", dataset: { id: entry.id } },
          h(
            "div",
            { class: "main" },
            h(
              "b",
              {},
              h("span", { text: `${name} / ${entry.model}` }),
              h("span", { class: "chip", text: t(`autooff.level.${entry.level}`) }),
              entry.scope === "model" ? h("span", { class: "chip accent", text: t("autooff.level.model") }) : null
            ),
            h("span", { text: facts2.join(" · ") }),
            h("span", { class: "small faint", text: [until, check].filter(Boolean).join(" · ") })
          ),
          h(
            "div",
            { class: "acts" },
            entry.level !== "provider" ? button(t("autooff.recheck"), { sm: true, variant: "ghost", icon: "play", onClick: () => act(entry, "recheck") }) : null,
            button(t("autooff.restore"), { sm: true, onClick: async () => {
              const ok = await confirmDialog({ title: t("autooff.restore"), message: t("autooff.restore.msg", { name }), confirm: t("autooff.restore") });
              if (ok) act(entry, "restore");
            } }),
            button("", { sm: true, variant: "ghost", icon: "x", title: t("autooff.forget"), onClick: async () => {
              const ok = await confirmDialog({ title: t("autooff.forget"), message: t("autooff.forget.msg", { name }), confirm: t("autooff.forget"), danger: true });
              if (ok) act(entry, "forget");
            } })
          )
        );
      })));
    }
    const paint = () => {
      paintHead2();
      paintKey();
      paintRules();
      paintList();
    };
    const timer = setInterval(paintList, 6e4);
    paint();
    api.getAutoOff().then((data2) => {
      state.autoOff = data2;
      paint();
    }).catch(() => {
    });
    return [on("autoOff", () => {
      paintHead2();
      syncDim();
      paintList();
    }), () => clearInterval(timer)];
  }

  // page/ui/views/settings.js
  var TABS = ["providers", "presets", "clients", "notify", "autooff", "runtime", "bank"];
  var openClients = /* @__PURE__ */ new Set();
  var APIS = ["chat_completions", "responses", "messages", "gemini"];
  var validUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };
  function openProviderEditor(existing) {
    const endpoints = { ...existing?.endpoints || {} };
    const name = h("input", { class: "input", type: "text", value: existing?.name || "", maxLength: 60, placeholder: t("prov.name.placeholder") });
    const urlInputs = Object.fromEntries(APIS.map((apiName) => [apiName, h("input", {
      class: "input mono",
      type: "url",
      value: endpoints[apiName] || "",
      spellcheck: false,
      autocomplete: "off",
      placeholder: apiName === "messages" ? "https://api.example.com/v1/messages" : apiName === "responses" ? "https://api.example.com/v1/responses" : apiName === "gemini" ? "https://api.example.com/v1beta" : "https://api.example.com/v1/chat/completions"
    })]));
    const defaultApi = select({ value: existing?.defaultApi || "chat_completions", options: APIS.map((a) => ({ value: a, label: apiLabel(a) })) });
    const kept = (existing?.keys || []).map((key) => ({ ...key }));
    const keptRows = h("div", { class: "stack" });
    const paintKept = () => mount(keptRows, kept.map((key, index) => h(
      "div",
      { class: "row" },
      h("span", { class: "grow ellipsis", text: key.name || t("detect.keyUnnamed") }),
      h("span", { class: "mono small muted", text: key.hint || "…" }),
      button("", { icon: "x", sm: true, variant: "ghost", title: t("prov.key.remove"), onClick: () => {
        kept.splice(index, 1);
        paintKept();
      } })
    )));
    const newRows = h("div", { class: "stack" });
    const addKeyRow = () => {
      const keyName = h("input", { class: "input input-sm", type: "text", placeholder: t("prov.key.name"), "aria-label": t("prov.key.name"), maxLength: 40 });
      const secret = passwordInput({ placeholder: "sk-…", aria: t("prov.key.value") });
      const row = h("div", { class: "kvrow" }, keyName, secret, button("", { icon: "x", sm: true, variant: "ghost", title: t("common.remove"), onClick: () => row.remove() }));
      add(newRows, row);
      return keyName;
    };
    if (!existing) addKeyRow();
    const models = h("textarea", { class: "textarea mono", rows: 5, spellcheck: false, placeholder: "gpt-6-astra\nclaude-opus-5.5", value: (existing?.models || []).map((m) => m.id).join("\n") });
    const headers = kvEditor(existing?.headers || {});
    const errorEl = h("div", { class: "field-error", role: "alert", hidden: true });
    const save2 = async () => {
      const body = { name: name.value.trim(), endpoints: {}, defaultApi: defaultApi.value, headers: headers.get() };
      for (const apiName of APIS) {
        const value = urlInputs[apiName].value.trim();
        urlInputs[apiName].removeAttribute("aria-invalid");
        if (!value) continue;
        if (!validUrl(value)) {
          urlInputs[apiName].setAttribute("aria-invalid", "true");
          urlInputs[apiName].focus();
          errorEl.textContent = t("prov.err.url");
          errorEl.hidden = false;
          return;
        }
        body.endpoints[apiName] = value;
      }
      if (!body.name) {
        name.setAttribute("aria-invalid", "true");
        name.focus();
        errorEl.textContent = t("prov.err.name");
        errorEl.hidden = false;
        return;
      }
      if (!Object.keys(body.endpoints).length) {
        urlInputs.chat_completions.focus();
        errorEl.textContent = t("prov.err.endpoint");
        errorEl.hidden = false;
        return;
      }
      if (!body.endpoints[body.defaultApi]) body.defaultApi = Object.keys(body.endpoints)[0];
      const fresh = [...newRows.children].map((row) => {
        const [keyName, secret] = row.querySelectorAll("input");
        return { name: keyName.value.trim() || t("prov.key.defaultName"), key: secret.value.trim() };
      }).filter((key) => key.key);
      body.keys = existing ? [...kept.map((key) => ({ id: key.id, name: key.name })), ...fresh] : fresh;
      body.models = [...new Set(models.value.split(/[\n,]/).map((line) => line.trim()).filter(Boolean))];
      const saved = existing ? await api.updateProvider(existing.id, body) : await api.createProvider(body);
      const provider = saved?.provider || saved;
      if (provider?.id) {
        upsert(state.providers, provider);
        emit("providers");
      } else await reloadBootstrap();
      toast(t("common.saved"), "ok");
      dlg.close();
    };
    const dlg = dialog({
      title: existing ? t("prov.edit") : t("prov.add"),
      cls: "wide",
      body: [
        h(
          "div",
          { class: "form-grid" },
          field(t("prov.name"), name),
          field(t("prov.defaultApi"), defaultApi, t("prov.defaultApi.hint")),
          field("Chat Completions URL", urlInputs.chat_completions, "", { full: true }),
          field("Responses URL", urlInputs.responses, "", { full: true }),
          field("Messages URL", urlInputs.messages, "", { full: true }),
          field("Gemini API URL", urlInputs.gemini, t("prov.endpoint.hint"), { full: true })
        ),
        h(
          "div",
          { class: "field" },
          h("span", { class: "field-label", text: t("prov.keys") }),
          keptRows,
          newRows,
          h("div", {}, button(t("prov.key.add"), { icon: "plus", sm: true, variant: "ghost", onClick: () => addKeyRow().focus() })),
          h("div", { class: "field-hint", text: t("prov.keys.hint") })
        ),
        field(t("prov.models"), models, t("prov.models.hint")),
        h("div", { class: "field" }, h("span", { class: "field-label", text: t("prov.headers") }), headers),
        errorEl
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: save2 })]
    });
    paintKept();
    name.focus();
  }
  function providersTab(root) {
    const list = h("div", {});
    const orderLine = h("div", {});
    const live = h("div", { class: "sr", role: "status", "aria-live": "polite" });
    const auto = toggle({ label: t("prov.autoSync"), hint: t("prov.autoSync.hint"), checked: state.settings.autoSyncProviders, onChange: (v) => saveSettings({ autoSyncProviders: v }).catch((e) => toast(String(e.message || e), "error")) });
    const gateway = h("span", { class: "small muted" });
    add(
      root,
      h(
        "div",
        { class: "toolbar" },
        button(t("prov.syncNow"), { icon: "refresh", onClick: async () => {
          const result = await api.syncProviders();
          if (!applyProviders(result)) emit("providers");
          toast(t("detect.synced", { a: result?.added ?? 0, u: result?.updated ?? 0, r: result?.removed ?? 0 }), "ok");
        } }),
        button(t("prov.add"), { icon: "plus", onClick: () => openProviderEditor(null) }),
        h("span", { class: "grow" }),
        gateway
      ),
      auto,
      orderLine,
      list,
      live
    );
    const canOrder = () => state.providerOrder !== void 0;
    let drag = null;
    let pending2 = false;
    let token = 0;
    let stable = null;
    let chain = Promise.resolve();
    function commit(order, announce) {
      const mine = ++token;
      if (!stable) stable = { providers: state.providers, order: state.providerOrder };
      if (order) {
        const byId = new Map(state.providers.map((provider) => [provider.id, provider]));
        state.providers = order.map((id) => byId.get(id)).filter(Boolean);
      }
      state.providerOrder = order;
      emit("providers");
      if (announce) live.textContent = announce;
      chain = chain.then(async () => {
        if (mine !== token) return;
        try {
          const result = await api.setProviderOrder(order);
          if (mine !== token) return;
          stable = null;
          if (!applyProviders(result)) emit("providers");
        } catch (error) {
          if (mine !== token) return;
          state.providers = stable.providers;
          state.providerOrder = error?.status === 404 ? void 0 : stable.order;
          stable = null;
          emit("providers");
          toast(error?.status === 404 ? t("prov.order.unsupported") : `${t("prov.order.failed")}：${error?.message || error}`, "error");
        }
      });
      return chain;
    }
    function move(id, to) {
      const ids = state.providers.map((provider) => provider.id);
      const from = ids.indexOf(id);
      const target = Math.max(0, Math.min(ids.length - 1, to));
      if (from < 0 || from === target) return;
      ids.splice(target, 0, ids.splice(from, 1)[0]);
      commit(ids, t("prov.order.moved", { n: target + 1 }));
    }
    function place() {
      const d = drag;
      if (!d) return;
      const rect = d.listEl.getBoundingClientRect();
      const last = d.rows.length - 1;
      const min = -d.tops[d.index];
      const max = d.tops[last] + d.heights[last] - (d.tops[d.index] + d.heights[d.index]);
      const offset = Math.max(min, Math.min(max, d.clientY - rect.top - d.grab - d.tops[d.index]));
      d.row.style.transform = `translateY(${offset}px)`;
      const top = d.tops[d.index] + offset;
      const bottom = top + d.heights[d.index];
      let target = d.index;
      for (let i = 0; i < d.rows.length; i++) {
        if (i === d.index) continue;
        const mid = d.tops[i] + d.heights[i] / 2;
        if (i < d.index && top < mid) target = Math.min(target, i);
        if (i > d.index && bottom > mid) target = Math.max(target, i);
      }
      d.target = target;
      d.marker.hidden = target === d.index;
      if (target !== d.index) d.marker.style.top = `${(target < d.index ? d.tops[target] : d.tops[target] + d.heights[target]) - 0.5}px`;
    }
    function tick() {
      const d = drag;
      if (!d) return;
      if (d.scroller) {
        const box = d.scroller.getBoundingClientRect();
        const edge = 56;
        const before = d.scroller.scrollTop;
        if (d.clientY < box.top + edge) d.scroller.scrollTop -= Math.ceil((box.top + edge - d.clientY) / 5);
        else if (d.clientY > box.bottom - edge) d.scroller.scrollTop += Math.ceil((d.clientY - (box.bottom - edge)) / 5);
        if (d.scroller.scrollTop !== before) place();
      }
      d.raf = requestAnimationFrame(tick);
    }
    function endDrag(apply) {
      const d = drag;
      if (!d) return;
      drag = null;
      cancelAnimationFrame(d.raf);
      document.removeEventListener("keydown", d.onKey, true);
      d.row.classList.remove("dragging");
      d.row.style.transform = "";
      d.marker.remove();
      try {
        d.handle.releasePointerCapture(d.pointerId);
      } catch {
      }
      const moved = apply && d.target !== d.index;
      if (moved) {
        const order = [...d.ids];
        order.splice(d.target, 0, order.splice(d.index, 1)[0]);
        const have = new Set(state.providers.map((provider) => provider.id));
        const final = order.filter((id) => have.has(id));
        for (const provider of state.providers) if (!final.includes(provider.id)) final.push(provider.id);
        commit(final, t("prov.order.moved", { n: final.indexOf(d.id) + 1 }));
      } else if (pending2) render();
      else if (!apply) live.textContent = t("prov.order.cancelled");
      pending2 = false;
    }
    function startDrag(event, row, handle, id) {
      if (drag || event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const listEl = row.parentElement;
      const rows = [...listEl.children].filter((el) => el.classList.contains("list-row"));
      const index = rows.indexOf(row);
      const tops = rows.map((el) => el.offsetTop);
      const marker = h("div", { class: "drop-line", hidden: true });
      listEl.append(marker);
      const onKey = (keyEvent) => {
        if (keyEvent.key !== "Escape") return;
        keyEvent.preventDefault();
        keyEvent.stopPropagation();
        endDrag(false);
      };
      drag = {
        id,
        row,
        handle,
        index,
        target: index,
        rows,
        tops,
        ids: rows.map((el) => el.dataset.id),
        heights: rows.map((el) => el.offsetHeight),
        marker,
        listEl,
        grab: event.clientY - listEl.getBoundingClientRect().top - tops[index],
        clientY: event.clientY,
        scroller: listEl.closest(".view"),
        pointerId: event.pointerId,
        onKey,
        raf: 0
      };
      row.classList.add("dragging");
      try {
        handle.setPointerCapture(event.pointerId);
      } catch {
      }
      document.addEventListener("keydown", onKey, true);
      handle.focus();
      drag.raf = requestAnimationFrame(tick);
    }
    function handleFor(provider, row, index, count) {
      const handle = h("button", {
        type: "button",
        class: "btn btn-ghost btn-icon btn-sm drag-handle",
        dataset: { role: "handle" },
        title: t("prov.order.handle.tip"),
        "aria-label": t("prov.order.handle", { name: provider.name || provider.id, n: index + 1, total: count })
      }, icon("grip", 14));
      handle.addEventListener("pointerdown", (event) => startDrag(event, row, handle, provider.id));
      handle.addEventListener("pointermove", (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        drag.clientY = event.clientY;
        place();
      });
      handle.addEventListener("pointerup", (event) => {
        if (drag && event.pointerId === drag.pointerId) endDrag(true);
      });
      handle.addEventListener("pointercancel", () => endDrag(false));
      handle.addEventListener("keydown", (event) => {
        if (drag) return;
        const at = state.providers.findIndex((item) => item.id === provider.id);
        const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : event.key === "Home" ? 0 : event.key === "End" ? state.providers.length - 1 : null;
        if (to === null) return;
        event.preventDefault();
        move(provider.id, to);
      });
      return handle;
    }
    function paintOrderLine() {
      if (!canOrder()) {
        mount(orderLine, null);
        return;
      }
      const custom = Array.isArray(state.providerOrder);
      mount(orderLine, h(
        "div",
        { class: "order-line" },
        h(
          "div",
          { class: "row wrap" },
          h("span", { class: "muted", text: t("prov.order.label") }),
          h("b", { text: t(custom ? "prov.order.custom" : "prov.order.follow") }),
          custom ? button(t("prov.order.restore"), { sm: true, variant: "ghost", icon: "refresh", onClick: async () => {
            await commit(null, t("prov.order.following"));
          } }) : null
        ),
        h("p", { class: "note", text: t("prov.order.hint") })
      ));
    }
    const render = () => {
      if (drag) {
        pending2 = true;
        return;
      }
      gateway.textContent = state.magpie?.gateway ? t(state.magpie.reachable ? "prov.gateway.ok" : "prov.gateway.down", { addr: state.magpie.gateway }) : "";
      paintOrderLine();
      if (!state.providers.length) {
        mount(list, empty(t("prov.empty"), button(t("prov.add"), { icon: "plus", onClick: () => openProviderEditor(null) })));
        return;
      }
      const focused = document.activeElement;
      const focusRow = focused && list.contains(focused) ? focused.closest(".list-row")?.dataset.id : null;
      const focusRole = focusRow ? focused.dataset.role : null;
      const sortable2 = canOrder();
      const count = state.providers.length;
      mount(list, h("div", { class: `list${sortable2 ? " sortable" : ""}` }, state.providers.map((provider, index) => {
        const manual = provider.source === "manual";
        const row = h("div", { class: "list-row", style: "align-items:flex-start", dataset: { id: provider.id } });
        const menu = sortable2 ? menuButton({
          title: t("prov.order.menu", { name: provider.name || provider.id }),
          items: () => [
            { label: t("prov.order.up"), icon: "up", disabled: index === 0, onSelect: () => move(provider.id, index - 1) },
            { label: t("prov.order.down"), icon: "down", disabled: index === count - 1, onSelect: () => move(provider.id, index + 1) },
            "sep",
            { label: t("prov.order.top"), disabled: index === 0, onSelect: () => move(provider.id, 0) },
            { label: t("prov.order.bottom"), disabled: index === count - 1, onSelect: () => move(provider.id, count - 1) }
          ]
        }) : null;
        if (menu) menu.dataset.role = "menu";
        add(
          row,
          sortable2 ? handleFor(provider, row, index, count) : null,
          h(
            "div",
            { class: "main" },
            h(
              "b",
              {},
              h("span", { text: provider.name || provider.id }),
              h("span", { class: `chip ${manual ? "accent" : ""}`, text: manual ? t("prov.source.manual") : "magpie" }),
              h("span", { class: "chip", text: t(provider.kind === "gateway" ? "kind.gateway" : "kind.key") }),
              provider.off && manual ? h("span", { class: "chip off", text: t("common.off") }) : null
            ),
            // 只留一行：N 个模型 · K 把密钥（网关：无需密钥）· 同步时间（手动添加的写“手动添加”）。接口地址只在编辑对话框里看。
            h("span", { text: [
              t("prov.modelsN", { n: provider.models?.length || 0 }),
              provider.kind === "gateway" ? (provider.keys || []).length ? t("prov.acctsN", { n: provider.keys.length }) : t("prov.noKeyNeeded") : t("prov.keysN", { n: (provider.keys || []).length }),
              manual ? t("prov.manualAdded") : provider.syncedAt ? t("prov.syncedAt", { when: relTime(provider.syncedAt) }) : ""
            ].filter(Boolean).join(" · ") })
          ),
          h(
            "div",
            { class: "acts" },
            button(t("prov.pullModels"), { sm: true, variant: "ghost", icon: "download", onClick: async () => {
              const result = await api.pullModels(provider.id);
              const models = result?.models || [];
              const next = providerById(provider.id);
              if (next && models.length) {
                next.models = models.map((m) => typeof m === "string" ? { id: m, apis: [], efforts: [], tiers: [] } : m);
                emit("providers");
              }
              toast(t("prov.pulled", { n: models.length }), models.length ? "ok" : "info");
            } }),
            manual ? button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openProviderEditor(provider) }) : null,
            manual ? button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("prov.delete.title"), message: t("prov.delete.message", { name: provider.name }), confirm: t("common.delete"), danger: true });
              if (!ok) return;
              await api.deleteProvider(provider.id);
              removeItem("providers", provider.id);
            } }) : null,
            menu
          )
        );
        return row;
      })));
      if (focusRow && focusRole) {
        const again = [...list.querySelectorAll(".list-row")].find((el) => el.dataset.id === focusRow)?.querySelector(`[data-role="${focusRole}"]`);
        again?.focus();
      }
    };
    render();
    return [on("providers", render), () => endDrag(false)];
  }
  function openPresetEditor(existing, seed) {
    let config = normalizeConfig(existing?.config || seed?.config);
    const name = h("input", { class: "input", type: "text", value: (existing ? presetName(existing.name) : seed?.name) || "", maxLength: 60, placeholder: t("preset.name.placeholder") });
    const form = configForm({ value: config, onChange: (next) => {
      config = next;
    } });
    const dlg = dialog({
      title: existing ? t("preset.edit") : t("preset.create"),
      cls: "wide",
      body: [field(t("preset.name"), name), form],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
        const value = name.value.trim();
        if (!value) {
          name.setAttribute("aria-invalid", "true");
          name.focus();
          return;
        }
        const keep = existing && value === presetName(existing.name) ? existing.name : value;
        const saved = existing ? await api.updatePreset(existing.id, { name: keep, config }) : await api.createPreset({ name: value, config });
        applyItem("presets", saved, "preset");
        toast(t("preset.saved"), "ok");
        dlg.close();
      } })]
    });
    name.focus();
  }
  var PATCH_FIELDS = [
    ["api", () => [["auto", t("api.auto")], ["chat_completions", "Chat Completions"], ["responses", "Responses"], ["messages", "Messages"], ["gemini", "Gemini"]]],
    ["client", () => [["standard", t("client.standard")], ["claude-code", "Claude Code"], ["codex", "Codex"], ["antigravity", "Antigravity"], ["match", t("client.match")]]],
    ["clientMode", () => [["lite", "lite"], ["full", "full"]]],
    ["serviceTier", () => [["default", t("cfg.tier.default")], ["flex", "Flex"], ["fast", "Fast"], ["ultrafast", "Ultrafast"]]],
    ["rounds", () => [1, 2, 3, 4, 5].map((n) => [n, String(n)])],
    ["effort", () => effortOptions("standard").map((item) => [item.value, item.label])],
    ["stream", () => [[true, t("common.on")], [false, t("common.offState")]]],
    ["parallel", () => [[true, t("common.on")], [false, t("common.offState")]]],
    ["lenient", () => [[true, t("common.on")], [false, t("common.offState")]]],
    ["autoVerify", () => [[true, t("common.on")], [false, t("common.offState")]]]
  ];
  var PATCH_LABEL = {
    api: "cfg.api",
    client: "cfg.client",
    clientMode: "cfg.clientMode",
    serviceTier: "cfg.tier",
    rounds: "cfg.rounds",
    lang: "cfg.lang",
    stream: "cfg.stream",
    parallel: "cfg.parallel",
    lenient: "cfg.lenient",
    autoVerify: "cfg.autoVerify",
    effort: "cfg.effort",
    timeoutSec: "cfg.timeout",
    langs: "override.langs"
  };
  function patchSummary(patch2) {
    const parts = [];
    for (const [key, value] of Object.entries(patch2 || {})) {
      const label = t(PATCH_LABEL[key] || key);
      let shown = value;
      if (typeof value === "boolean") shown = value ? t("common.on") : t("common.offState");
      else if (key === "api") shown = apiLabel(value);
      else if (key === "client") shown = clientLabel(value);
      else if (key === "lang") shown = langName(value);
      else if (key === "langs") shown = (Array.isArray(value) ? value : []).map(langName).join(" / ");
      else if (key === "effort" && value === "") shown = t("override.effort.empty");
      parts.push(`${label} = ${shown}`);
    }
    return parts.length ? parts.join(" · ") : t("override.noPatch");
  }
  function openOverrideEditor(existing) {
    const draft3 = existing ? clone(existing) : { providerId: state.providers[0]?.id || "", model: "", patch: {}, note: "" };
    const provider = select({ value: draft3.providerId, options: [
      ...state.providers.map((p) => ({ value: p.id, label: p.name })),
      ...draft3.providerId && !providerById(draft3.providerId) ? [{ value: draft3.providerId, label: providerRefText(draft3.providerId) }] : []
    ] });
    let scope = draft3.model ? "model" : "all";
    const glob = h("input", { class: "input mono", type: "text", value: draft3.model || "", placeholder: "gpt-5*", spellcheck: false, autocomplete: "off", "aria-label": t("override.glob") });
    const globWrap = h("div", { hidden: scope !== "model" }, glob, h("div", { class: "field-hint", text: t("override.glob.hint") }));
    const scopeSeg = segmented({ value: scope, label: t("override.scope"), options: [{ value: "all", label: t("override.scope.all") }, { value: "model", label: t("override.scope.model") }], onChange: (v) => {
      scope = v;
      globWrap.hidden = v !== "model";
      if (v === "model") glob.focus();
    } });
    const controls = {};
    const fields2 = {};
    for (const [key, options] of PATCH_FIELDS) {
      const current2 = key in (draft3.patch || {}) ? String(draft3.patch[key]) : "";
      controls[key] = select({ value: current2, options: [{ value: "", label: t("override.keep") }, ...options().map(([value, label]) => ({ value: String(value), label }))] });
      fields2[key] = field(t(PATCH_LABEL[key]), controls[key]);
    }
    const timeout = h("input", { class: "input mono", type: "number", min: 5, max: 3600, value: draft3.patch?.timeoutSec ?? "", placeholder: t("override.keep") });
    const grid = h(
      "div",
      { class: "stack gap-16" },
      h(
        "div",
        { class: "cfg-cols" },
        h("div", { class: "cfg-col" }, fields2.api, fields2.client, fields2.clientMode, fields2.effort),
        h("div", { class: "cfg-col" }, fields2.serviceTier, fields2.rounds, field(t("cfg.timeout"), timeout))
      ),
      h("div", { class: "form-grid" }, fields2.stream, fields2.parallel, fields2.lenient, fields2.autoVerify)
    );
    const langCodes = state.langs.length ? state.langs.map((item) => item.code) : ["zh", "en", "ja", "ko", "fr"];
    const pickedLangs = new Set(Array.isArray(draft3.patch?.langs) ? draft3.patch.langs : []);
    const langHint = h("div", { class: "field-hint" });
    const paintLangHint = () => {
      langHint.textContent = !pickedLangs.size ? t("override.langs.hint") : t(pickedLangs.size < 3 ? "override.langs.few" : "override.langs.picked", { n: pickedLangs.size });
    };
    const langBoxes = h("div", { class: "row wrap gap-12", role: "group", "aria-label": t("override.langs") }, langCodes.map((code) => {
      const box = h("input", { type: "checkbox", class: "check", checked: pickedLangs.has(code) });
      box.addEventListener("change", () => {
        if (box.checked) pickedLangs.add(code);
        else pickedLangs.delete(code);
        paintLangHint();
      });
      return h("label", { class: "row gap-4 nowrap" }, box, h("span", { text: langName(code) }));
    }));
    paintLangHint();
    const langField = field(t("override.langs"), h("div", { class: "stack gap-4" }, langBoxes, langHint));
    const note = h("input", { class: "input", type: "text", value: draft3.note || "", maxLength: 120, placeholder: t("override.note.placeholder") });
    const dlg = dialog({
      title: existing ? t("override.edit") : t("override.add"),
      cls: "wide",
      body: [
        h("div", { class: "form-grid" }, field(t("col.provider"), provider), field(t("override.scope"), h("div", { class: "stack" }, scopeSeg, globWrap))),
        h("hr", { class: "divider" }),
        h("p", { class: "note", text: t("override.patch.hint") }),
        grid,
        langField,
        field(t("override.note"), note)
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
        const patch2 = {};
        for (const [key] of PATCH_FIELDS) {
          const raw = controls[key].value;
          if (raw === "") continue;
          patch2[key] = raw === "true" ? true : raw === "false" ? false : key === "rounds" ? Number(raw) : raw;
        }
        const seconds = Math.round(Number(timeout.value));
        if (timeout.value !== "" && Number.isFinite(seconds) && seconds >= 5) patch2.timeoutSec = seconds;
        if (pickedLangs.size) patch2.langs = langCodes.filter((code) => pickedLangs.has(code));
        if (scope === "model" && !glob.value.trim()) {
          glob.setAttribute("aria-invalid", "true");
          glob.focus();
          return;
        }
        if (!Object.keys(patch2).length) {
          toast(t("override.needPatch"), "error");
          return;
        }
        const body = { providerId: provider.value, model: scope === "model" ? glob.value.trim() : "", patch: patch2, note: note.value.trim() };
        const saved = existing ? await api.updateOverride(existing.id, body) : await api.createOverride(body);
        applyItem("overrides", saved, "override");
        if (!existing) setList("overrides", await api.listOverrides().catch(() => null));
        toast(t("common.saved"), "ok");
        dlg.close();
      } })]
    });
  }
  function presetsTab(root) {
    const presetList = h("div", {});
    const overrideList = h("div", {});
    const overrideLive = h("div", { class: "sr", role: "status", "aria-live": "polite" });
    add(
      root,
      h(
        "div",
        { class: "toolbar" },
        h("h2", { class: "sub-title grow", text: t("preset.title") }),
        button(t("preset.restore"), { sm: true, variant: "ghost", icon: "refresh", onClick: async () => {
          const saved = await api.restorePresets();
          if (!setList("presets", saved)) await reloadBootstrap();
          toast(t("preset.restored"), "ok");
        } }),
        button(t("preset.create"), { sm: true, icon: "plus", onClick: () => openPresetEditor(null) })
      ),
      presetList,
      h(
        "div",
        { class: "toolbar", style: "margin-top:8px" },
        h("div", { class: "stack gap-4 grow" }, h("h2", { class: "sub-title", text: t("override.title") }), h("p", { class: "note", text: t("override.intro") }), h("p", { class: "note", text: t("override.order.hint") })),
        button(t("override.add"), { sm: true, icon: "plus", disabled: !state.providers.length, onClick: () => openOverrideEditor(null) })
      ),
      overrideList
    );
    const renderPresets = () => {
      if (!state.presets.length) {
        mount(presetList, empty(t("preset.empty"), button(t("preset.restore"), { icon: "refresh", onClick: async () => {
          const saved = await api.restorePresets();
          if (!setList("presets", saved)) await reloadBootstrap();
        } })));
        return;
      }
      mount(presetList, h("div", { class: "list" }, state.presets.map((preset) => {
        const isDefault = state.settings.defaultPresetId === preset.id;
        return h(
          "div",
          { class: "list-row" },
          h(
            "div",
            { class: "main" },
            h("b", {}, h("span", { text: presetName(preset.name) }), preset.builtin ? h("span", { class: "chip", text: t("preset.builtin") }) : null, isDefault ? h("span", { class: "chip accent", text: t("preset.default") }) : null),
            h("span", { text: configSummary(preset.config) })
          ),
          h(
            "div",
            { class: "acts" },
            isDefault ? null : button(t("preset.setDefault"), { sm: true, variant: "ghost", onClick: async () => {
              await saveSettings({ defaultPresetId: preset.id });
              renderPresets();
            } }),
            button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openPresetEditor(preset) }),
            button("", { sm: true, variant: "ghost", icon: "copy", title: t("preset.duplicate"), onClick: () => openPresetEditor(null, { name: t("preset.copyOf", { name: presetName(preset.name) }), config: preset.config }) }),
            button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("preset.delete.title"), message: t(preset.builtin ? "preset.delete.builtin" : "preset.delete.message", { name: presetName(preset.name) }), confirm: t("common.delete"), danger: true });
              if (!ok) return;
              const result = await api.deletePreset(preset.id);
              if (result?.settings) Object.assign(state.settings, result.settings);
              removeItem("presets", preset.id);
            } })
          )
        );
      })));
    };
    let ruleDrag = null;
    let ruleChain = Promise.resolve();
    function commitRules(order, announce) {
      const before = state.overrides;
      const byId = new Map(before.map((rule) => [rule.id, rule]));
      state.overrides = order.map((id) => byId.get(id)).filter(Boolean);
      emit("overrides");
      if (announce) overrideLive.textContent = announce;
      ruleChain = ruleChain.then(async () => {
        try {
          const result = await api.setOverrideOrder(order);
          if (Array.isArray(result?.overrides)) setList("overrides", result);
        } catch (error) {
          state.overrides = before;
          emit("overrides");
          toast(`${t("prov.order.failed")}：${error?.message || error}`, "error");
        }
      });
    }
    function moveRule(id, to) {
      const ids = state.overrides.map((rule) => rule.id);
      const from = ids.indexOf(id);
      const target = Math.max(0, Math.min(ids.length - 1, to));
      if (from < 0 || from === target) return;
      ids.splice(target, 0, ids.splice(from, 1)[0]);
      commitRules(ids, t("prov.order.moved", { n: target + 1 }));
    }
    function placeRule() {
      const d = ruleDrag;
      if (!d) return;
      const last = d.rows.length - 1;
      const min = -d.tops[d.index];
      const max = d.tops[last] + d.heights[last] - (d.tops[d.index] + d.heights[d.index]);
      const offset = Math.max(min, Math.min(max, d.clientY - d.startY));
      d.row.style.transform = `translateY(${offset}px)`;
      const top = d.tops[d.index] + offset;
      const bottom = top + d.heights[d.index];
      let target = d.index;
      for (let i = 0; i < d.rows.length; i++) {
        if (i === d.index) continue;
        const mid = d.tops[i] + d.heights[i] / 2;
        if (i < d.index && top < mid) target = Math.min(target, i);
        if (i > d.index && bottom > mid) target = Math.max(target, i);
      }
      d.target = target;
      d.marker.hidden = target === d.index;
      if (target !== d.index) d.marker.style.top = `${(target < d.index ? d.tops[target] : d.tops[target] + d.heights[target]) - 0.5}px`;
    }
    function endRuleDrag(apply) {
      const d = ruleDrag;
      if (!d) return;
      ruleDrag = null;
      document.removeEventListener("keydown", d.onKey, true);
      d.row.classList.remove("dragging");
      d.row.style.transform = "";
      d.marker.remove();
      try {
        d.handle.releasePointerCapture(d.pointerId);
      } catch {
      }
      if (apply && d.target !== d.index) {
        const order = [...d.ids];
        order.splice(d.target, 0, order.splice(d.index, 1)[0]);
        commitRules(order, t("prov.order.moved", { n: d.target + 1 }));
      } else if (!apply) overrideLive.textContent = t("prov.order.cancelled");
    }
    function ruleHandle(rule, row, index, count) {
      const handle = h("button", {
        type: "button",
        class: "btn btn-ghost btn-icon btn-sm drag-handle",
        title: t("prov.order.handle.tip"),
        "aria-label": t("override.order.handle", { n: index + 1, total: count })
      }, icon("grip", 14));
      handle.addEventListener("pointerdown", (event) => {
        if (ruleDrag || event.pointerType === "mouse" && event.button !== 0) return;
        event.preventDefault();
        const body = row.parentElement;
        const wrapEl = body.closest(".table-wrap");
        const rows = [...body.children];
        const base = wrapEl.getBoundingClientRect().top - wrapEl.scrollTop;
        const tops = rows.map((el) => el.getBoundingClientRect().top - base);
        const marker = h("div", { class: "drop-line", hidden: true });
        wrapEl.append(marker);
        const onKey = (keyEvent) => {
          if (keyEvent.key !== "Escape") return;
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          endRuleDrag(false);
        };
        ruleDrag = {
          row,
          handle,
          index: rows.indexOf(row),
          target: rows.indexOf(row),
          rows,
          tops,
          heights: rows.map((el) => el.getBoundingClientRect().height),
          ids: rows.map((el) => el.dataset.id),
          marker,
          startY: event.clientY,
          clientY: event.clientY,
          pointerId: event.pointerId,
          onKey
        };
        row.classList.add("dragging");
        try {
          handle.setPointerCapture(event.pointerId);
        } catch {
        }
        document.addEventListener("keydown", onKey, true);
        handle.focus();
      });
      handle.addEventListener("pointermove", (event) => {
        if (!ruleDrag || event.pointerId !== ruleDrag.pointerId) return;
        ruleDrag.clientY = event.clientY;
        placeRule();
      });
      handle.addEventListener("pointerup", (event) => {
        if (ruleDrag && event.pointerId === ruleDrag.pointerId) endRuleDrag(true);
      });
      handle.addEventListener("pointercancel", () => endRuleDrag(false));
      handle.addEventListener("keydown", (event) => {
        if (ruleDrag) return;
        const at = state.overrides.findIndex((item) => item.id === rule.id);
        const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : event.key === "Home" ? 0 : event.key === "End" ? state.overrides.length - 1 : null;
        if (to === null) return;
        event.preventDefault();
        moveRule(rule.id, to);
        requestAnimationFrame(() => overrideList.querySelector(`tr[data-id="${CSS.escape(rule.id)}"] .drag-handle`)?.focus());
      });
      return handle;
    }
    const renderOverrides = () => {
      if (ruleDrag) return;
      if (!state.overrides.length) {
        mount(overrideList, empty(t("override.empty"), state.providers.length ? button(t("override.add"), { icon: "plus", onClick: () => openOverrideEditor(null) }) : null, "overrides"));
        return;
      }
      const count = state.overrides.length;
      mount(overrideList, h("div", { class: "table-wrap", style: "position:relative" }, h(
        "table",
        { class: "tbl" },
        h("thead", {}, h("tr", {}, h("th", { class: "tight" }, h("span", { class: "sr", text: t("override.order") })), h("th", { text: t("col.provider") }), h("th", { text: t("override.scope") }), h("th", { text: t("override.patch") }), h("th", { text: t("override.note") }), h("th", { class: "tight" }, h("span", { class: "sr", text: t("common.actions") })))),
        h("tbody", {}, state.overrides.map((rule, index) => {
          const row = h("tr", { dataset: { id: rule.id } });
          add(
            row,
            h("td", { class: "tight" }, ruleHandle(rule, row, index, count)),
            h("td", {}, h("span", { text: providerRef(rule.providerId).name }), providerRef(rule.providerId).status === "ok" ? null : [" ", goneTag(providerRef(rule.providerId).status)]),
            h("td", { class: rule.model ? "mono" : "", text: rule.model || t("override.scope.all") }),
            h("td", { class: "wrap", text: patchSummary(rule.patch) }),
            h("td", { class: "muted wrap", text: rule.note || "" }),
            h("td", { class: "tight" }, h(
              "div",
              { class: "row gap-4", style: "padding-right:6px" },
              button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openOverrideEditor(rule) }),
              button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
                const ok = await confirmDialog({ title: t("override.delete.title"), message: t("override.delete.message"), confirm: t("common.delete"), danger: true });
                if (!ok) return;
                await api.deleteOverride(rule.id);
                removeItem("overrides", rule.id);
              } })
            ))
          );
          return row;
        }))
      )), overrideLive);
    };
    renderPresets();
    renderOverrides();
    return [on("presets", renderPresets), on("settings", renderPresets), on("overrides", renderOverrides), on("providers", renderOverrides)];
  }
  function clientsTab(root) {
    const list = h("div", { class: "stack gap-12" });
    const apply = async (data2) => {
      if (!setList("clients", data2)) {
        if (data2 && data2.id) applyItem("clients", data2);
        else await reloadBootstrap();
      }
    };
    add(
      root,
      h(
        "div",
        { class: "toolbar" },
        button(t("clients.sync"), { icon: "refresh", onClick: async () => {
          await apply(await api.syncClients());
          toast(t("clients.synced"), "ok");
        } }),
        button(t("clients.reset"), { variant: "ghost", onClick: async () => {
          const ok = await confirmDialog({ title: t("clients.reset.title"), message: t("clients.reset.message"), confirm: t("clients.reset"), danger: true });
          if (!ok) return;
          await apply(await api.resetClients());
          toast(t("clients.resetDone"), "ok");
        } })
      ),
      h("p", { class: "note", text: t("clients.note") }),
      list
    );
    const editHeaders = (client) => {
      const editor = kvEditor(client.headers || {});
      const dlg = dialog({
        title: t("clients.editTitle", { name: client.name || client.id }),
        cls: "wide",
        body: [h("p", { class: "note", text: t("clients.edit.hint") }), editor],
        footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
          await apply(await api.updateClient(client.id, { headers: editor.get() }));
          toast(t("common.saved"), "ok");
          dlg.close();
        } })]
      });
    };
    const render = () => {
      if (!state.clients.length) {
        mount(list, empty(t("clients.empty"), null));
        return;
      }
      mount(list, state.clients.map((client) => {
        const headers = Object.entries(client.headers || {});
        const bodyKeys = (mode) => Object.keys(client.body?.[mode] || {});
        const name = client.name || client.id;
        const open = openClients.has(client.id);
        const body = h(
          "div",
          { class: "panel-body", hidden: !open },
          headers.length ? h("dl", { class: "headers-view" }, headers.flatMap(([key, value]) => [h("dt", { text: key }), h("dd", { text: String(value) })])) : h("p", { class: "note", text: t("clients.noHeaders") }),
          (client.removeHeaders || []).length ? h("p", { class: "note" }, t("clients.removes"), " ", h("span", { class: "mono", text: client.removeHeaders.join(", ") })) : null,
          Object.keys(client.query || {}).length ? h("p", { class: "note" }, t("clients.query"), " ", h("span", { class: "mono", text: Object.entries(client.query).map(([k, v]) => `${k}=${v}`).join("&") })) : null,
          bodyKeys("lite").length || bodyKeys("full").length ? h(
            "p",
            { class: "note" },
            t("clients.body"),
            " ",
            h("span", { class: "mono", text: `lite: ${bodyKeys("lite").join(", ") || "—"}  ·  full: ${bodyKeys("full").join(", ") || "—"}` })
          ) : null
        );
        const toggleBtn = h(
          "button",
          { type: "button", class: "group-toggle", "aria-expanded": open ? "true" : "false" },
          icon("right", 14),
          h("span", { class: "ellipsis", text: name }),
          client.builtin ? h("span", { class: "chip", text: t("preset.builtin") }) : null,
          (client.applies || []).map((a) => h("span", { class: "chip", text: apiLabel(a) })),
          h("span", { class: "small faint mono", text: t("clients.headersN", { n: headers.length }) }),
          client.syncedAt ? h("span", { class: "small faint", text: t("clients.syncedAt", { when: relTime(client.syncedAt) }) }) : null
        );
        toggleBtn.addEventListener("click", () => {
          const now = toggleBtn.getAttribute("aria-expanded") !== "true";
          toggleBtn.setAttribute("aria-expanded", now ? "true" : "false");
          if (now) openClients.add(client.id);
          else openClients.delete(client.id);
          body.hidden = !now;
        });
        return h(
          "section",
          { class: "group", "aria-label": name },
          h(
            "div",
            { class: "group-head" },
            toggleBtn,
            button(t("clients.edit"), { sm: true, variant: "ghost", icon: "edit", onClick: () => editHeaders(client) })
          ),
          body
        );
      }));
    };
    render();
    return [on("clients", render)];
  }
  function bankTab2(root) {
    const info = h("div", {});
    const models = h("div", {});
    let q = "";
    const search = h("input", { class: "input search", type: "search", placeholder: t("bank.search"), "aria-label": t("bank.search"), style: "max-width:320px" });
    search.addEventListener("input", () => {
      q = search.value.trim().toLowerCase();
      renderModels();
    });
    const hoursInput = h("input", { class: "input input-num mono", type: "number", min: 1, max: 720, step: 1, value: String(state.settings.bankCheckHours ?? 6) });
    hoursInput.addEventListener("change", () => {
      const n = Number(hoursInput.value);
      if (Number.isFinite(n) && n >= 1 && n <= 720) saveSettings({ bankCheckHours: n }).catch((e) => toast(String(e.message || e), "error"));
      else hoursInput.value = String(state.settings.bankCheckHours);
    });
    const fail = (e) => toast(String(e.message || e), "error");
    async function runCheck() {
      const result = await checkBank(true);
      const bits = [result.changed ? t("bank.updated") : t("bank.upToDate")];
      if (result.sdk) bits.push(result.sdk.updated ? t("bank.sdkUpdated", { v: result.sdk.latest || result.sdk.current }) : t("bank.sdkCurrent", { v: result.sdk.current || "—" }));
      if (result.sdk?.restartNeeded) bits.push(t("bank.restart"));
      if (result.bank?.error || result.error) toast(String(result.bank?.error || result.error), "error");
      else toast(bits.join(" · "), "ok");
    }
    function channelError(item) {
      const full = String(item.error || "");
      let hosts;
      let reasons;
      if (Array.isArray(item.tried) && item.tried.length) {
        hosts = item.tried.map((entry) => entry?.host).filter(Boolean);
        reasons = item.tried.map((entry) => entry?.reason).filter(Boolean);
      } else {
        hosts = [...full.matchAll(/https?:\/\/([^/\s)（）,，;；]+)/g)].map((match) => match[1]);
        reasons = [...full.matchAll(/\(([^()]+)\)/g)].map((match) => match[1]);
      }
      hosts = [...new Set(hosts)];
      reasons = [...new Set(reasons.map((reason) => String(reason).trim()))].filter((reason) => reason && !/^fetch failed$/i.test(reason));
      const parts = [t("bank.ch.failed")];
      if (hosts.length) parts.push(hosts.join(t("list.sep")));
      if (reasons.length) parts.push(reasons.join("; "));
      else if (!hosts.length && full) parts.push(full.length > 90 ? `${full.slice(0, 88)}…` : full);
      return h(
        "div",
        { class: "ch-error" },
        h("span", { class: "ch-error-text", title: full, text: parts.join(" · ") }),
        button(t("common.retry"), { sm: true, variant: "ghost", icon: "refresh", onClick: () => runCheck() })
      );
    }
    add(
      root,
      info,
      h("div", { class: "toolbar" }, button(t("bank.checkNow"), { icon: "refresh", variant: "primary", onClick: () => runCheck() })),
      h(
        "div",
        { class: "cfg-toggles" },
        toggle({ label: t("bank.auto"), hint: t("bank.auto.hint"), checked: state.settings.bankAutoUpdate, onChange: (v) => saveSettings({ bankAutoUpdate: v }).catch(fail) }),
        toggle({ label: t("bank.sdkAuto"), hint: t("bank.sdkAuto.hint"), checked: state.settings.sdkAutoUpdate, onChange: (v) => saveSettings({ sdkAutoUpdate: v }).catch(fail) })
      ),
      field(t("bank.interval"), h("div", { class: "row" }, hoursInput, h("span", { class: "small muted", text: t("unit.hour") }))),
      h("hr", { class: "divider" }),
      h("div", { class: "toolbar" }, h("h2", { class: "sub-title grow", text: t("bank.models") }), search),
      models
    );
    const flowCanvas = h("canvas", { class: "lf" });
    const flowBox = h("div", { class: "field-box bank-field large" }, flowCanvas);
    const flowNote = h("span", { class: "mono small muted", style: "min-height:18px;display:block" });
    const flow = mountBankField(flowCanvas, {
      getBank: () => state.bank,
      getTheme: () => document.documentElement.dataset.theme,
      getStyle: () => state.settings.bankField,
      onHover: (text) => {
        flowNote.textContent = text || "";
      }
    });
    flow.setBusy(state.bankBusy);
    const stylePick = field(t("bank.style"), segmented({
      value: ["index", "moire", "fall"].includes(state.settings.bankField) ? state.settings.bankField : "index",
      options: [{ value: "index", label: t("bank.style.index") }, { value: "moire", label: t("bank.style.moire") }, { value: "fall", label: t("bank.style.fall") }],
      // 说明只讲当前选中的这一种，切换时跟着换。
      onChange: (v) => {
        stylePick.setHint(t(`bank.style.hint.${v}`));
        saveSettings({ bankField: v }).then(() => flow.refresh()).catch(fail);
      }
    }), t(`bank.style.hint.${["index", "moire", "fall"].includes(state.settings.bankField) ? state.settings.bankField : "index"}`));
    const renderInfo = () => {
      const bank = state.bank || {};
      const loaded = Boolean(bank.builtAt && (bank.loaded || bank.cached || bank.models?.length));
      const channels = Array.isArray(bank.channels) ? bank.channels : [];
      const current2 = channels.find((item) => item.id === bank.channel) || bank.channel || null;
      flow.setBank(state.bank);
      mount(info, h("section", { class: "panel" }, h(
        "div",
        { class: "panel-body" },
        flowBox,
        flowNote,
        stylePick,
        bank.error ? h("div", { class: "banner-line error", role: "alert" }, icon("warn", 14), h("span", { text: String(bank.error) })) : null,
        h("p", { style: "font-weight:500", text: !loaded ? t("bank.notLoaded.long") : current2 ? t("bank.from", { name: channelName(current2), date: fmtFull(bank.builtAt) }) : t("bank.fromUnknown", { date: fmtFull(bank.builtAt) }) }),
        // 更新渠道：旧引擎不带 channels，就不画这张表。
        channels.length ? h(
          "div",
          { class: "stack" },
          h("span", { class: "label", text: t("bank.channels") }),
          h(
            "div",
            { class: "table-wrap", style: "background:none" },
            h(
              "table",
              { class: "tbl" },
              h("thead", {}, h("tr", {}, h("th", { text: t("bank.ch.name") }), h("th", { text: t("bank.ch.built") }), h("th", { text: t("bank.ch.checked") }), h("th", { text: t("bank.ch.status") }))),
              h("tbody", {}, channels.map((item) => h(
                "tr",
                {},
                h(
                  "td",
                  {},
                  h("span", { text: channelName(item) }),
                  item.id === bank.channel ? h("span", { class: "chip accent", style: "margin-left:8px", text: t("bank.ch.installed") }) : null,
                  item.url ? h("div", { class: "mono small faint ellipsis", text: item.url, title: item.url }) : null
                ),
                h("td", { class: "mono", text: item.builtAt ? fmtFull(item.builtAt) : "—" }),
                h("td", { text: item.checkedAt ? relTime(item.checkedAt) : t("bank.ch.never"), title: item.checkedAt ? fmtFull(item.checkedAt) : "" }),
                h("td", { class: "wrap" }, item.error ? channelError(item) : item.newest ? h("span", { class: "verdict", dataset: { v: "match" } }, icon("check", 14), h("span", { text: t("bank.ch.newest") })) : h("span", { class: "muted", text: item.builtAt ? t("bank.ch.older") : "—" }))
              )))
            )
          ),
          h("p", { class: "note", text: t("bank.channels.note") })
        ) : null,
        h(
          "dl",
          { class: "kv" },
          h("dt", { text: t("bank.builtAt") }),
          h("dd", { class: "mono", text: loaded ? fmtFull(bank.builtAt) : t("bank.notLoaded") }),
          h("dt", { text: t("bank.modelCount") }),
          h("dd", { class: "mono", text: String(bank.models?.length ?? 0) }),
          h("dt", { text: t("bank.source") }),
          h("dd", { class: "mono", text: bank.source || "—" }),
          h("dt", { text: "SHA-256" }),
          h("dd", { class: "mono", text: bank.sha256 ? `${String(bank.sha256).slice(0, 16)}…` : "—", title: bank.sha256 || "" }),
          h("dt", { text: "SDK" }),
          h("dd", { class: "mono", text: `${state.sdk?.current || bank.sdkVersion || "—"}${["vendor", "downloaded"].includes(state.sdk?.source) ? ` (${t(`bank.sdkSource.${state.sdk.source}`)})` : ""}` }),
          h("dt", { text: t("bank.checkedAt") }),
          h("dd", { text: bank.checkedAt ? `${relTime(bank.checkedAt)} · ${fmtTime(bank.checkedAt)}` : "—" }),
          h("dt", { text: t("bank.updatedAt") }),
          h("dd", { text: bank.updatedAt ? `${relTime(bank.updatedAt)} · ${fmtTime(bank.updatedAt)}` : "—" })
        )
      )));
    };
    const renderModels = () => {
      const all = state.bank?.models || [];
      const shown = all.filter((m) => !q || `${m.display_name} ${m.model} ${m.family_name} ${m.family}`.toLowerCase().includes(q));
      if (!all.length) {
        mount(models, empty(t("bank.empty"), null));
        return;
      }
      if (!shown.length) {
        mount(models, h("p", { class: "note", text: t("bank.noMatch") }));
        return;
      }
      mount(
        models,
        h("div", { class: "model-list" }, shown.map((m) => h(
          "div",
          { class: "list-row" },
          h("span", { class: "grow ellipsis", text: m.display_name || m.model }),
          h("span", { class: "mono small muted ellipsis", style: "flex:0 1 240px", text: m.model }),
          h("span", { class: "small faint ellipsis", style: "flex:0 0 120px;text-align:right", text: m.family_name || m.family || "" })
        ))),
        h("p", { class: "note mono", style: "margin-top:8px", text: t("bank.shown", { n: shown.length, total: all.length }) })
      );
    };
    renderInfo();
    renderModels();
    return [on("bank", () => {
      renderInfo();
      renderModels();
    }), on("bankBusy", () => flow.setBusy(state.bankBusy, { changed: state.bankChanged })), () => flow.destroy()];
  }
  function proxySection(fail) {
    const saved = () => toast(t("common.saved"), "ok");
    const mode = state.settings.proxyMode || "env";
    const url = h("input", {
      class: "input mono",
      type: "text",
      spellcheck: false,
      autocomplete: "off",
      value: state.settings.proxyUrl || "",
      placeholder: "http://127.0.0.1:7890"
    });
    const urlField = field(t("runtime.proxy.url"), url, t("runtime.proxy.url.hint"));
    urlField.hidden = mode !== "custom";
    const modes = segmented({
      value: mode,
      label: t("runtime.proxy.mode"),
      options: ["env", "custom", "off"].map((value) => ({ value, label: t(`runtime.proxy.mode.${value}`) })),
      onChange: (value) => {
        urlField.hidden = value !== "custom";
        if (value === "custom" && !validUrl(url.value.trim())) {
          url.focus();
          return;
        }
        saveSettings(value === "custom" ? { proxyMode: value, proxyUrl: url.value.trim() } : { proxyMode: value }).then(saved).catch(fail);
      }
    });
    url.addEventListener("change", () => {
      const value = url.value.trim();
      if (!validUrl(value)) {
        toast(t("runtime.proxy.invalid"), "error");
        return;
      }
      saveSettings({ proxyMode: "custom", proxyUrl: value }).then(saved).catch(fail);
    });
    const result = h("p", { class: "note mono", role: "status" });
    const test = button(t("runtime.proxy.test"), { sm: true, icon: "link", onClick: async () => {
      result.className = "note mono";
      result.textContent = t("runtime.proxy.testing");
      const current2 = state.settings.proxyMode || "env";
      const reply = await api.testProxy({ proxyMode: current2, proxyUrl: current2 === "custom" ? url.value.trim() : state.settings.proxyUrl || "" }).catch((e) => ({ ok: false, error: String(e.message || e) }));
      result.className = reply.ok ? "note mono note-ok" : "note mono warn";
      result.textContent = reply.ok ? t("runtime.proxy.ok", { status: reply.status, ms: reply.ms, via: t(`runtime.proxy.via.${reply.via}`), target: reply.target }) : t("runtime.proxy.bad", { error: reply.error || "", via: reply.via ? t(`runtime.proxy.via.${reply.via}`) : "" });
    } });
    return h(
      "section",
      { class: "stack gap-12", style: "max-width:640px", "aria-label": t("runtime.proxy") },
      h("h2", { class: "sub-title", text: t("runtime.proxy") }),
      field(t("runtime.proxy.mode"), modes, t("runtime.proxy.mode.hint")),
      urlField,
      h("div", { class: "row gap-8" }, test),
      result
    );
  }
  function runtimeTab(root) {
    const fail = (e) => toast(String(e.message || e), "error");
    const number = (key, min, max, step) => {
      const input = h("input", { class: "input input-num mono", type: "number", min, max, step, value: String(state.settings[key] ?? "") });
      input.addEventListener("change", () => {
        const n = Math.round(Number(input.value));
        if (Number.isFinite(n) && n >= min && n <= max) saveSettings({ [key]: n }).then(() => toast(t("common.saved"), "ok")).catch(fail);
        else input.value = String(state.settings[key]);
      });
      return input;
    };
    const exportDir = h("input", {
      class: "input mono",
      type: "text",
      spellcheck: false,
      autocomplete: "off",
      value: state.settings.exportDir || "",
      placeholder: state.exportDefaultDir || ""
    });
    exportDir.addEventListener("change", () => {
      const previous = state.settings.exportDir || "";
      saveSettings({ exportDir: exportDir.value.trim() }).then((settings) => {
        exportDir.value = settings.exportDir || "";
        toast(t("common.saved"), "ok");
      }).catch(() => {
        state.settings.exportDir = previous;
        exportDir.value = previous;
        toast(t("runtime.exportDir.invalid"), "error");
      });
    });
    const artDir = h("input", { class: "input mono", type: "text", spellcheck: false, autocomplete: "off", value: state.settings.artDir || "", placeholder: state.exportDefaultDir || "" });
    artDir.addEventListener("change", () => {
      const previous = state.settings.artDir || "";
      saveSettings({ artDir: artDir.value.trim() }).then((settings) => {
        artDir.value = settings.artDir || "";
        toast(t("common.saved"), "ok");
      }).catch(() => {
        state.settings.artDir = previous;
        artDir.value = previous;
        toast(t("runtime.artDir.invalid"), "error");
      });
    });
    const retries = segmented({
      value: state.settings.retries ?? 0,
      label: t("runtime.retries"),
      options: [0, 1, 2, 3].map((n) => ({ value: n, label: n ? String(n) : t("runtime.retries.off") })),
      onChange: (v) => saveSettings({ retries: v }).then(() => toast(t("common.saved"), "ok")).catch(fail)
    });
    const offProviders = segmented({
      value: state.settings.offProviders === "gray" ? "gray" : "hide",
      label: t("runtime.offProviders"),
      options: ["hide", "gray"].map((v) => ({ value: v, label: t(`runtime.offProviders.${v}`) })),
      onChange: (v) => saveSettings({ offProviders: v }).then(() => {
        emit("providers");
        toast(t("common.saved"), "ok");
      }).catch(fail)
    });
    const proxy = proxySection(fail);
    const stored = h("p", { class: "note mono", role: "status" });
    let timer = 0;
    const count = () => api.listRuns({ limit: 1 }).then((data2) => {
      stored.textContent = typeof data2?.total === "number" ? t("runtime.stored", { n: data2.total }) : "";
    }).catch(() => {
      stored.textContent = "";
    });
    add(root, h(
      "div",
      { class: "stack gap-16" },
      h(
        "section",
        { class: "stack gap-12", style: "max-width:640px", "aria-label": t("runtime.run") },
        h("h2", { class: "sub-title", text: t("runtime.run") }),
        field(t("runtime.concurrency"), number("concurrency", 1, 16, 1), t("runtime.concurrency.hint")),
        field(t("runtime.retries"), retries, t("runtime.retries.hint")),
        field(t("runtime.offProviders"), offProviders, t("runtime.offProviders.hint"))
      ),
      h("hr", { class: "divider" }),
      proxy,
      h("hr", { class: "divider" }),
      h(
        "section",
        { class: "stack gap-12", style: "max-width:560px", "aria-label": t("runtime.store") },
        h("h2", { class: "sub-title", text: t("runtime.store") }),
        field(t("runtime.keepRuns"), number("keepRuns", 10, 1e5, 10), t("runtime.keepRuns.hint")),
        stored,
        field(t("runtime.exportDir"), exportDir, t("runtime.exportDir.hint")),
        field(t("runtime.artDir"), artDir, t("runtime.artDir.hint"))
      )
    ));
    count();
    return [on("row", () => {
      clearTimeout(timer);
      timer = setTimeout(count, 1200);
    }), () => clearTimeout(timer)];
  }
  function mount7(root, route2, ctx2) {
    if (route2.path[1] === "appearance") history.replaceState(null, "", "#/settings/runtime");
    const tab = route2.path[1] === "appearance" ? "runtime" : TABS.includes(route2.path[1]) ? route2.path[1] : "providers";
    const body = h("div", { class: "stack gap-16", role: "tabpanel" });
    add(root, tabs({
      label: t("nav.settings"),
      value: tab,
      items: TABS.map((id) => ({ id, label: t(`settings.tab.${id}`) })),
      onChange: (next) => {
        location.hash = `#/settings/${next}`;
      }
    }), body);
    const builders = { providers: providersTab, presets: presetsTab, clients: clientsTab, bank: bankTab2, notify: notifyTab, autooff: autoOffTab, runtime: runtimeTab };
    const offs = builders[tab](body, ctx2) || [];
    return () => {
      for (const off of offs) off();
    };
  }

  // page/ui/app.js
  var VIEWS = { detect: detect_exports, caps: caps_exports, board: board_exports, history: history_exports, schedules: schedules_exports, settings: settings_exports };
  var NAV = ["detect", "caps", "board", "history", "schedules", "settings"];
  var params = new URLSearchParams(globalThis.FPLAB_PARAMS || location.search);
  state.params = {
    theme: params.get("theme") === "dark" ? "dark" : params.get("theme") === "light" ? "light" : "",
    lang: params.get("lang") === "en" ? "en" : params.get("lang") === "zh" ? "zh" : "",
    embedded: params.get("embedded") === "1",
    provider: params.get("provider") || ""
  };
  var cachedTheme = local.get("theme");
  if (cachedTheme === "light" || cachedTheme === "dark") state.settings.theme = cachedTheme;
  var cachedLang = local.get("lang");
  if (cachedLang === "zh" || cachedLang === "en") state.settings.lang = cachedLang;
  applyLang();
  applyTheme();
  var app = document.getElementById("app");
  if (state.params.embedded) app.dataset.embedded = "";
  var unmount = null;
  var viewEl = null;
  var titleEl = null;
  var navEls = {};
  var connEl = null;
  var themeBtn = null;
  var bankParts = null;
  var activeCount = null;
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [pathPart, queryPart = ""] = raw.split("?");
    const path = pathPart.split("/").filter(Boolean).map((part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return part;
      }
    });
    if (!path.length || !VIEWS[path[0]]) return { path: ["detect"], query: new URLSearchParams(queryPart) };
    return { path, query: new URLSearchParams(queryPart) };
  }
  var ctx = {
    relang() {
      applyLang();
      renderShell();
      route();
    }
  };
  function renderShell() {
    document.title = t("app.title");
    navEls = {};
    const nav = h("nav", { class: "rail-nav", "aria-label": t("nav.label") }, NAV.map((id) => {
      const count = id === "detect" ? activeCount = h("span", { class: "count", hidden: true }) : null;
      const link = h("a", { class: "nav-item", href: `#/${id}`, title: t(`nav.${id}`) }, icon(id, 16), h("span", { text: t(`nav.${id}`) }), count);
      navEls[id] = link;
      return link;
    }));
    const bankStrip = h("canvas", { class: "lf" });
    bankParts?.field.destroy();
    bankParts = {
      date: h("span", { class: "mono small" }),
      info: h("span", { class: "small faint ellipsis" }),
      field: mountBankField(bankStrip, {
        getBank: () => state.bank,
        getTheme: () => document.documentElement.dataset.theme,
        getStyle: () => state.settings.bankField,
        // 索引样式：指到哪根线，下面那行就报出它是哪个模型；移开后恢复原来的文字。
        onHover: (text) => {
          bankHover = text;
          paintBank();
        }
      })
    };
    const bankEl = h(
      "div",
      { class: "bank-status" },
      h("div", { class: "line" }, h("span", { class: "label", text: t("bank.title") }), bankParts.date),
      h("div", { class: "field-box bank-field" }, bankStrip),
      h(
        "div",
        { class: "line" },
        bankParts.info,
        button(t("bank.check"), { sm: true, variant: "ghost", onClick: async () => {
          const result = await checkBank(true);
          if (result.bank?.error || result.error) toast(String(result.bank?.error || result.error), "error");
          else toast((result.changed ? t("bank.updated") : t("bank.upToDate")) + (result.sdk?.restartNeeded ? ` · ${t("bank.restart")}` : ""), "ok");
        } })
      )
    );
    const rail = h(
      "aside",
      { class: "rail" },
      h("div", { class: "rail-mark" }, brandMark(22), h("div", {}, h("b", { text: "Fingerprint Lab" }), h("span", { text: t("app.subtitle") }))),
      nav,
      h("div", { class: "rail-foot" }, bankEl, h("div", { class: "rail-ver", text: state.version ? `v${state.version}` : "" }))
    );
    titleEl = h("h1", { class: "topbar-title" });
    connEl = h("span", { class: "conn", dataset: { s: state.conn }, role: "status" }, h("i", {}), h("span", {}));
    themeBtn = menuButton({
      icon: THEME_ICONS[themeMode()],
      sm: false,
      title: t("top.theme"),
      items: () => ["light", "dark", "auto"].map((mode) => ({
        label: t(`theme.${mode}`),
        icon: THEME_ICONS[mode],
        checked: themeMode() === mode,
        onSelect: () => saveSettings({ theme: mode })
      }))
    });
    const langBtn = h(
      "button",
      { type: "button", class: "btn btn-ghost", style: "min-width:38px;padding:0 8px", title: t("top.lang"), "aria-label": t("top.lang") },
      h("span", { class: "small", text: resolveLang() === "zh" ? "EN" : "中文" })
    );
    langBtn.addEventListener("click", () => {
      const next = resolveLang() === "zh" ? "en" : "zh";
      const saving = saveSettings({ lang: next });
      ctx.relang();
      saving.catch(toastError);
    });
    viewEl = h("main", { class: "view", id: "view", tabIndex: -1 });
    mount(app, rail, h(
      "div",
      { class: "main" },
      h("header", { class: "topbar" }, titleEl, h("div", { class: "topbar-actions" }, connEl, langBtn, themeBtn)),
      viewEl
    ));
    paintConn();
    paintTheme();
    paintBank();
    paintActive();
  }
  function paintConn() {
    if (!connEl) return;
    connEl.dataset.s = state.conn;
    connEl.lastChild.textContent = t(`conn.${state.conn}`);
    connEl.title = t(`conn.${state.conn}`);
  }
  var THEME_ICONS = { auto: "monitor", light: "sun", dark: "moon" };
  var themeMode = () => ["light", "dark"].includes(state.settings.theme) ? state.settings.theme : "auto";
  function paintTheme() {
    if (!themeBtn) return;
    const mode = themeMode();
    const label = t("top.theme.current", { mode: t(`theme.${mode}`) });
    themeBtn.setIcon(THEME_ICONS[mode]);
    themeBtn.title = label;
    themeBtn.setAttribute("aria-label", label);
  }
  var bankHover = null;
  function paintBank() {
    if (!bankParts) return;
    const bank = state.bank;
    bankParts.field.setBank(bank);
    bankParts.field.setBusy(state.bankBusy, { changed: state.bankChanged });
    if (!bank) {
      mount(bankParts.date, h("span", { class: "skel", style: "width:64px" }));
      mount(bankParts.info, h("span", { class: "skel", style: "width:56px" }));
      bankParts.date.title = "";
      bankParts.info.title = "";
      return;
    }
    const loaded = Boolean(bank.builtAt && (bank.loaded || bank.cached || bank.models?.length));
    const from = (bank.channels || []).find((item) => item.id === bank.channel) || bank.channel;
    bankParts.date.textContent = loaded ? fmtDate(bank.builtAt) : t("bank.notLoaded");
    bankParts.date.title = loaded ? [from ? t("bank.rail.channel", { name: channelName(from) }) : "", t("bank.rail.built", { date: fmtFull(bank.builtAt) })].filter(Boolean).join(" · ") : "";
    bankParts.info.textContent = bankHover || (bank.error ? t("bank.error") : loaded ? t("bank.modelsN", { n: bank.models?.length ?? 0 }) : t("bank.waiting"));
    bankParts.info.classList.toggle("mono", Boolean(bankHover));
    bankParts.info.title = bank.error || (bank.checkedAt ? t("bank.checkedRel", { when: relTime(bank.checkedAt) }) : "");
  }
  function paintActive() {
    if (!activeCount) return;
    let n = 0;
    for (const run of state.runs.values()) if (isActive(run)) n += 1;
    activeCount.hidden = n === 0;
    activeCount.textContent = String(n);
    activeCount.title = t("nav.activeRuns", { n });
  }
  function route() {
    if (!viewEl) return;
    const current2 = parseRoute();
    const id = current2.path[0];
    if (unmount) {
      try {
        unmount();
      } catch (error) {
        console.error("[fplab] unmount", error);
      }
      unmount = null;
    }
    for (const [name, link] of Object.entries(navEls)) {
      if (name === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    titleEl.textContent = t(`nav.${id}`);
    const inner = h("div", { class: "view-inner" });
    mount(viewEl, inner);
    viewEl.scrollTop = 0;
    try {
      unmount = VIEWS[id].mount(inner, current2, ctx) || null;
    } catch (error) {
      console.error("[fplab] view", error);
      mount(inner, errorState(t("err.view"), error, route));
    }
    sweepLineFields();
    sweepEmptyArt();
  }
  async function boot() {
    renderShell();
    titleEl.textContent = t("app.title");
    mount(viewEl, h("div", { class: "view-inner" }, skeleton(8)));
    try {
      applyBootstrap(await api.bootstrap());
    } catch (error) {
      mount(viewEl, h("div", { class: "view-inner" }, errorState(t("err.bootstrap"), error, boot)));
      return;
    }
    local.set("theme", state.settings.theme || "auto");
    local.set("lang", state.settings.lang || "auto");
    applyLang();
    applyTheme();
    renderShell();
    route();
    startEvents();
  }
  var stopEvents = null;
  function startEvents() {
    stopEvents?.();
    stopEvents = connectEvents((name, data2) => {
      if (name === "run") {
        if (data2?.id) setRun(data2);
      } else if (name === "row") {
        emit("row", data2);
      } else if (name === "caps") {
        emit("caps", data2);
      } else if (name === "capsBank") {
        emit("capsBank", data2);
      } else if (name === "providers") {
        if (!applyProviders(data2)) reloadBootstrap().catch(() => {
        });
      } else if (name === "bank") {
        setBank(data2);
      } else if (name === "popup") {
        showPopup(data2);
      } else if (name === "notifySettings") {
        if (data2?.settings) state.notify = data2.settings;
        emit("notify");
      } else if (name === "autoOff") {
        if (data2?.autoOff) state.autoOff = data2.autoOff;
        emit("autoOff");
      } else if (name === "notifyStatus") {
        const list = Array.isArray(data2?.channels) ? data2.channels : [];
        if (state.notify) {
          state.notify = { ...state.notify, channels: state.notify.channels.map((channel) => {
            const fresh = list.find((item) => item.id === channel.id);
            if (!fresh) return channel;
            const next = { ...channel, lastOkAt: fresh.lastOkAt };
            if (fresh.lastError) next.lastError = fresh.lastError;
            else delete next.lastError;
            return next;
          }) };
          emit("notify");
        }
      } else if (name === "schedule") {
        if (!setList("schedules", data2)) {
          if (data2?.schedule?.id || data2?.id) applyItem("schedules", data2, "schedule");
          else api.listSchedules().then((list) => setList("schedules", list)).catch(() => {
          });
        }
      }
    }, (status, info) => {
      if (status === "open") {
        state.conn = "open";
        if (info && !info.first) resync();
        else reloadBootstrap().catch(() => {
        });
      } else if (status === "retry") state.conn = "retry";
      paintConn();
    });
  }
  async function resync() {
    const pending2 = [...state.runs.values()].filter(isActive).map((run) => run.id);
    try {
      await reloadBootstrap();
    } catch {
    }
    for (const id of pending2) {
      try {
        const run = await api.getRun(id);
        if (run?.id) setRun(run);
      } catch {
      }
    }
    for (const run of state.runs.values()) if (isActive(run)) emit("run", run);
    emit("row", null);
  }
  setInterval(() => {
    if (document.hidden) return;
    const now = Date.now();
    for (const run of state.runs.values()) {
      if (!isActive(run) || now - (runSeenAt.get(run.id) || 0) < 6e3) continue;
      runSeenAt.set(run.id, now);
      api.getRun(run.id).then((fresh) => {
        if (fresh?.id) setRun(fresh);
      }).catch((error) => {
        if (error?.status === 404) state.runs.delete(run.id);
      });
    }
  }, 3e3);
  on("theme", paintTheme);
  on("settings", paintTheme);
  on("settings", () => bankParts?.field.refresh());
  on("bank", paintBank);
  on("bankBusy", paintBank);
  on("run", paintActive);
  window.addEventListener("hashchange", route);
  boot();
})();
