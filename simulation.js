// SPDX-License-Identifier: MPL-2.0
"use strict";

const mnemoSimulation = (() => {
  const language = document.documentElement.lang;
  const t = (traditional, simplified, english) => language === "en" ? english : language === "zh-Hans" ? simplified : traditional;
  const project = t("潮汐之光", "潮汐之光", "Tidal Light");
  const assets = {
    tower: { file: "observatory", title: t("海岸觀測站", "海岸观测站", "Coastal Observatory"), type: t("圖片", "图片", "Image"), colors: ["#ded3bb", "#345d62"] },
    door: { file: "threshold", title: t("琥珀門廊", "琥珀门廊", "Amber Passage"), type: t("圖片", "图片", "Image"), colors: ["#a26537", "#282f2f"] },
    glass: { file: "sea-glass", title: t("海綠玻璃折射", "海绿玻璃折射", "Sea Glass Refraction"), type: t("圖片", "图片", "Image"), colors: ["#617f6d", "#132f35"] },
    water: { file: "tidal-ripples", title: t("波光節奏", "波光节奏", "Ripple Rhythm"), type: t("影片 · 00:12", "视频 · 00:12", "Video · 00:12"), colors: ["#b0825b", "#28505b"], original: "ripple-rhythm.mp4" },
    jetty: { file: "jetty", title: t("晨霧防波堤", "晨雾防波堤", "Dawn Jetty"), type: t("圖片", "图片", "Image"), colors: ["#a78e79", "#3c5668"] },
    corridor: { file: "fog-corridor", title: t("霧面長廊", "雾面长廊", "Fog Corridor"), type: t("圖片", "图片", "Image"), colors: ["#8ea9b0", "#bc8d55"] },
    copper: { file: "copper-seam", title: t("銅線接縫", "铜线接缝", "Copper Seam"), type: t("材質參考", "材质参考", "Material reference"), colors: ["#355968", "#96674c"] },
    beacon: { file: "night-beacon", title: t("海崖信標", "海崖信标", "Cliff Beacon"), type: t("圖片", "图片", "Image"), colors: ["#263e4a", "#a9714a"] },
    sound: { title: t("潮聲節拍", "潮声节拍", "Tide pulse"), colors: ["#3f555e"], original: "tide-pulse.wav" },
  };
  const tags = [t("沿岸建築", "沿岸建筑", "Coastal architecture"), t("深青", "深青", "Petrol blue"), t("暖色光帶", "暖色光带", "Warm light strip")];
  const designNote = t("從冷色海面切進暖光門廊。先用窄光帶帶出視線，再讓門框接住。", "从冷色海面切进暖光门廊。先用窄光带带出视线，再让门框接住。", "Cut from the cool sea into the warm passage. Let the light guide the eye, then catch it on the doorway.");
  const mediaTabs = [t("全部", "全部", "All"), t("圖片", "图片", "Images"), t("影片", "视频", "Video"), t("音訊", "音频", "Audio"), t("文字", "文字", "Text"), t("模型", "模型", "Models"), t("網頁", "网页", "Web")];
  const image = (key, className = "") => `<img class="${className}" src="./assets/demo/${assets[key].file}.webp" alt="">`;
  const chips = items => `<div class="sim-chips">${items.map(item => `<span>${item}</span>`).join("")}</div>`;
  const button = (label, active = false) => `<span class="sim-button${active ? " is-ink" : ""}">${label}</span>`;
  const status = text => `<div class="sim-status sim-appear">${text}</div>`;
  const dots = colors => `<div class="sim-dots">${colors.map(color => `<i style="--color:${color}"></i>`).join("")}</div>`;
  const pointer = (x, y, delay = 0) => `<i class="sim-pointer" style="--x:${x}px;--y:${y}px;--delay:${delay}ms"><i></i></i>`;
  const glassOrb = (className = "", brand = false) => `<i class="sim-orb ${className}">${brand ? '<img src="./mnemo-logo.png" width="26" height="26" alt="">' : '<i></i>'}</i>`;
  const heading = (title, subtitle = "") => `<header class="sim-heading"><strong>${title}</strong><small>${subtitle}</small><div>${button("✦", true)}${button("□")}${button("×")}</div></header>`;

  function chrome() {
    return `<div class="sim-chrome">${glassOrb("", true)}<div class="sim-search"><i></i><span>${t("搜尋素材或語意…", "搜索素材或语义…", "Search assets or describe them…")}</span><kbd>Ctrl+K</kbd></div><div class="sim-window-actions"><span>−</span><span>□</span><span>×</span></div></div>`;
  }

  function waveform() {
    const levels = [28, 42, 56, 66, 52, 33, 21, 30, 42, 55, 68, 49, 33, 42, 54, 48, 29, 23, 36, 47, 31, 24];
    return `<div class="sim-wave">${levels.map((height, index) => `<i style="--level:${height}%;--delay:${index * 34}ms"></i>`).join("")}</div>`;
  }

  function card(key, modifiers = "") {
    const asset = assets[key];
    return `<article class="sim-card ${modifiers}"><div class="sim-card-art">${image(key)}${key === "water" ? '<span class="sim-length">00:12</span>' : ""}</div><div class="sim-card-meta"><b>${asset.title}</b><small>${asset.type}</small>${dots(asset.colors)}</div></article>`;
  }

  function gallery(state) {
    if (state === "compare") {
      return `<div class="sim-comparison">${heading(t("素材並排比較", "素材并排比较", "Compare references"), "2")}
        <div class="sim-comparison-grid">${["tower", "door"].map(key => `<article>${image(key)}<div><b>${assets[key].title}</b>${dots(assets[key].colors)}</div></article>`).join("")}</div>
        <div class="sim-view-tools">${button(t("適應視窗", "适应窗口", "Fit to view"), true)}${button("100%")}</div>
      </div>`;
    }
    const tagged = ["tags", "batch", "find", "results"].includes(state);
    const selection = state === "select" || state === "send";
    const arrival = state === "transfer";
    const columns = state === "results"
      ? [["tower"], ["door"], ["corridor"], ["beacon"], ["copper"]]
      : [["tower", "jetty"], ["door", "corridor"], ["glass", "copper"], ["water", "beacon"], []];
    const colorChoices = ["#ad634e", "#a47539", "#779282", "#487383", "#6b647d", "#65605a"];
    const filterLabels = [t("色彩", "色彩", "Color"), t("標籤", "标签", "Tags"), t("分類", "分类", "Category")];
    const mediaCards = columns.map((keys, index) => {
      const cards = keys.map(key => card(key, [
        key === "tower" && arrival ? "sim-import-target" : "",
        key === "tower" && state === "batch" ? "sim-batch-target" : "",
        selection && ["tower", "door", "corridor"].includes(key) ? "sim-selected" : "",
      ].filter(Boolean).join(" "))).join("");
      const annotation = index === 0 && tagged ? `<div class="sim-card-tags sim-appear"><b>${t("標籤", "标签", "Tags")} (3)</b>${chips(tags)}</div>` : "";
      const notes = index === 4 && state !== "results" ? `<article class="sim-card sim-wave-card">${waveform()}<div class="sim-card-meta"><b>${assets.sound.title}</b><small>${t("模擬音訊 · 00:08", "模拟音频 · 00:08", "Sample audio · 00:08")}</small></div></article><article class="sim-card sim-text-card"><b>${t("展場筆記", "展场笔记", "Exhibition notes")}</b><p>${designNote}</p></article>` : "";
      return `<div>${cards}${annotation}${notes}</div>`;
    }).join("");
    return `<div class="sim-gallery">
      <div class="sim-tabs">${mediaTabs.map((name, index) => `<span${index === 0 ? ' class="selected"' : ""}>${name}</span>`).join("")}</div>
      ${state === "batch" ? `<div class="sim-batch sim-appear"><b>✦ ${t("Agent 剛整理了 1 件素材", "Agent 刚整理了 1 件素材", "Agent organized one asset")}</b>${button(t("知道了", "知道了", "Dismiss"))}</div>` : ""}
      ${state === "results" ? `<div class="sim-results">${chips([tags[2], t("5 件結果", "5 项结果", "5 results")])}</div>` : ""}
      <div class="sim-gallery-grid">${mediaCards}</div>
      ${arrival ? image("tower", "sim-transfer") : ""}
      ${state === "find" ? `<div class="sim-filter-panel sim-appear"><b>${t("篩選", "筛选", "Filters")}</b><div><span>${filterLabels[0]}</span>${dots(colorChoices)}</div><div><span>${filterLabels[1]}</span>${chips(tags)}</div><div><span>${filterLabels[2]}</span>${chips([t("平面視覺", "平面视觉", "Visual design"), t("材質光影", "材质光影", "Materials & lighting"), t("動態參考", "动态参考", "Motion references")])}</div></div>` : ""}
      ${selection ? `<div class="sim-selection${state === "select" ? " sim-appear" : ""}"><b>${t("已選 3 件素材", "已选 3 件素材", "3 selected")}</b>${button(t("並排", "并排", "Compare"))}${button(t("交給 Agent", "交给 Agent", "Send to agent"), true)}</div>` : ""}
      ${state === "imported" ? status(t("已收進素材庫 · 海岸觀測站", "已收进素材库 · 海岸观测站", "Saved to vault · Coastal Observatory")) : ""}
      ${state === "cart-imported" ? status(t("入庫完成 · 1 張圖片、1 段文字", "入库完成 · 1 张图片、1 段文字", "Import complete · 1 image and 1 note")) : ""}
      ${state === "find" ? pointer(655, 175) : state === "batch" ? pointer(138, 395) : state === "send" ? pointer(745, 697, 80) : selection ? pointer(391, 408) : ""}
    </div>`;
  }

  function capture(state) {
    if (state === "clipboard" || state === "cart") {
      const cart = state === "cart";
      return `<div class="sim-intake">
        <div class="sim-source-name"><b>${t("剪貼簿採集", "剪贴板采集", "Clipboard capture")}</b><span>${project}</span></div>
        <div class="sim-source-picture">${image("tower")}</div>
        <div class="sim-float-panel sim-appear">
          <header><b>${cart ? t("靈感購物車", "灵感购物车", "Inspiration cart") : t("剪貼簿預覽", "剪贴板预览", "Clipboard preview")}</b><small>${cart ? t("2 件待入庫", "2 项待入库", "2 items to import") : t("文字", "文字", "Text")}</small></header>
          ${cart ? `<div class="sim-file-item">${image("tower")}<span>${assets.tower.title}</span></div>` : ""}
          <p>${designNote}</p>
          ${cart ? chips([tags[2]]) : ""}
          <footer>${button(cart ? t("全部入庫", "全部入库", "Import all") : t("加入靈感購物車", "加入灵感购物车", "Add to cart"), true)}${pointer(371, 17, 410)}</footer>
        </div>
      </div>`;
    }
    const locked = state === "lock" || state === "confirm";
    return `<div class="sim-intake">
      <div class="sim-source-name"><b>${t("素材預覽", "素材预览", "Asset preview")}</b><span>${project} / ${t("自製原圖", "自制原图", "Original sample")}</span></div>
      <div class="sim-source-picture${locked ? " is-locked" : ""}">${image("tower")}<i></i></div>
      ${glassOrb("sim-intake-orb")}
      ${locked ? `<div class="sim-intake-confirm${state === "lock" ? " sim-appear" : " sim-confirm-pressed"}"><span><b>${t("已鎖定原圖", "已锁定原图", "Original locked")}</b><small>${assets.tower.title} · WebP</small></span>${button(t("收下原圖", "收下原图", "Save original"), true)}</div>${state === "confirm" ? pointer(848, 593) : ""}` : state === "aim" ? pointer(772, 444) : ""}
    </div>`;
  }

  function sourcePanel(key, emphasizing) {
    const asset = assets[key];
    const reading = ["inspect", "queue", "scan"].includes(emphasizing);
    const rows = [
      [t("原作者", "原作者", "Creator"), t("原創演示素材", "原创演示素材", "Original demo asset")],
      [t("素材來源", "素材来源", "Source"), project],
      [t("檔案規格", "文件规格", "Format"), key === "water" ? "MP4 · 00:12" : key === "sound" ? "WAV · 00:08" : "WebP · sRGB"],
      [t("倉庫原檔", "素材库原文件", "Vault original"), `assets/demo/${asset.original || `${asset.file}.webp`}`],
    ];
    const description = key === "sound" ? t("現場口述的鏡頭筆記。", "现场口述的镜头笔记。", "Spoken notes on the shot.") : key === "water" ? t("比對暖色門框與長廊的冷光。", "对比暖色门框与长廊的冷光。", "Compare the amber doorway and the cooler corridor.") : t("混凝土結構壓低彩度，細窄光帶作為視線重點。", "混凝土结构压低彩度，细窄光带作为视线重点。", "Low-saturation concrete lets the narrow light strip carry the composition.");
    const notes = reading ? emphasizing === "inspect" ? button(t("請 Agent 整理", "请 Agent 整理", "Ask agent to organize"), true) : `<p class="sim-processing sim-appear">${emphasizing === "queue" ? t("✦ 已加入整理任務", "✦ 已加入整理任务", "✦ Organization queued") : t("✦ 正在讀取畫面與色票", "✦ 正在读取画面与色板", "✦ Reading the image and palette")}</p>` : `${key === "sound" ? "" : chips(tags)}<div class="sim-field">${asset.title}</div><p>${description}</p>`;
    return `<aside class="sim-meta"><section${emphasizing === "source" ? ' class="is-target"' : ""}><b>${t("檔案規格與出處", "文件规格与出处", "File and source")}</b>${rows.map(([label, value]) => `<div class="sim-meta-row"><small>${label}</small><span>${value}</span></div>`).join("")}<small>${t("主色票", "主色板", "Palette")}</small>${dots(asset.colors)}</section><section${emphasizing === "tags" ? ' class="is-target sim-appear"' : ""}><b>${t("標題、標籤與設計筆記", "标题、标签与设计笔记", "Title, tags and design notes")}</b>${notes}</section></aside>`;
  }

  function detail(state) {
    const transcript = state === "transcript";
    const audio = state === "audio" || transcript;
    const audioPane = audio ? `<div class="sim-audio">${waveform()}<div class="sim-timeline"><i></i><b style="--position:${transcript ? 52 : 36}%"></b></div>
      <div class="sim-video-buttons">${button("▶", true)}${button(t("音訊轉文字", "音频转文字", "Transcribe audio"), transcript)}</div>
      ${transcript ? `<div class="sim-transcript sim-appear"><b>${t("轉寫文字", "转写文字", "Transcript")}</b><div><span class="sim-time">00:00–00:03</span><span>${t("先讓觀測站的光帶出現。", "先让观测站的光带出现。", "Let the observatory’s light appear first.")}</span></div><div><span class="sim-time">00:03–00:08</span><span>${t("再用門框接住視線。", "再用门框接住视线。", "Let the doorway catch the eye.")}</span></div></div>` : ""}</div>` : "";
    return `<div class="sim-inspector">${heading(audio ? assets.sound.title : assets.tower.title, audio ? "00:08 · WAV" : "WebP · sRGB")}<div class="sim-inspector-grid"><div class="sim-main-media">${audioPane || `<div class="sim-image-detail">${image("tower")}${state === "scan" ? '<i class="sim-scanline"></i>' : ""}</div><div class="sim-inspect-tools">${button(t("適應", "适应", "Fit"), true)}${button("100%")}${button("200%")}</div>`}</div>${sourcePanel(audio ? "sound" : "tower", state)}${["inspect", "queue", "tags", "source"].includes(state) ? pointer(1055, state === "source" ? 130 : 309) : ""}</div></div>`;
  }

  function video(state) {
    const dense = state === "dense";
    const positions = { play: 15, range: 56, frame: 72, compare: 84, dense: 75 };
    const key = state === "compare" ? "beacon" : state === "frame" ? "door" : dense ? "corridor" : "water";
    const frameKeys = dense ? ["door", "door", "corridor", "corridor", "corridor"] : ["water", "jetty", "door", "corridor", "beacon"];
    const active = state === "compare" ? 4 : state === "frame" || dense ? 2 : 0;
    const stamps = dense ? ["08.600", "08.790", "08.980", "09.170", "09.420"] : ["00.000", "02.100", "08.600", "09.420", "10.100"];
    const interval = dense ? ' style="--range-start:71.66%;--range-width:6.84%"' : "";
    return `<div class="sim-inspector">${heading(assets.water.title, "00:12 · 24 fps")}
      <div class="sim-inspector-grid"><div class="sim-main-media">
        <div class="sim-video-display">${image(key, state === "play" ? "sim-video-pan" : "")}</div>
        <div class="sim-transport"><div class="sim-timeline"><i></i>${state === "range" || dense ? `<em class="sim-appear"${interval}></em>` : ""}<b style="--position:${positions[state]}%"></b></div><div class="sim-video-buttons">${button(state === "play" ? "Ⅱ" : "▶", true)}${button("◂ 1")} ${button("1 ▸")} ${button("−5s")} ${button("+5s")} ${button("1×")} <span>${state === "range" ? "00:06.720" : state === "play" ? "00:01.800" : `00:${stamps[active]}`} / 00:12</span></div></div>
        <div class="sim-frames${dense ? " sim-appear" : ""}"><b>${dense ? t("動效分析 · 區間取樣", "动效分析 · 区间取样", "Motion analysis · ranged samples") : t("關鍵幀", "关键帧", "Keyframes")} (${frameKeys.length})</b><div>${frameKeys.map((name, index) => `<div${index === active ? ' class="current"' : ""}>${image(name)}<small>F0${index + 1} · 00:${stamps[index]}</small></div>`).join("")}</div></div>
      </div>${sourcePanel("water")}${state === "frame" ? pointer(336, 535) : state === "range" ? pointer(615, 400) : dense ? pointer(350, 530, 350) : ""}</div></div>`;
  }

  function studio(state) {
    if (state === "external") {
      return `<div class="sim-work">${heading(t("外部 Agent 工作台", "外部 Agent 工作台", "External agent workspace"), "MCP · " + project)}
        <div class="sim-terminal">
          <b>mnemo_handoff</b>
          <div class="sim-transcript">
            <div><span>working_set</span><strong>${assets.tower.title} · ${assets.door.title} · ${assets.corridor.title}</strong></div>
            <div><span>work_revision</span><strong>${project} · v2</strong></div>
            <div><span>annotations</span><strong>① ${t("光帶", "光带", "Light slit")} · ② ${t("門框陰影", "门框阴影", "Doorway shadow")}</strong></div>
          </div>
          <p class="sim-appear">${t("沿用 v2 與原參考，只調整第二鏡的停頓。", "沿用 v2 与原参考，只调整第二镜的停顿。", "Continue from v2 and its references. Adjust only the pause in shot two.")}</p>
        </div>
      </div>`;
    }
    const mark = state !== "board";
    const box = mark && state !== "mark";
    const answer = ["reply", "handoff", "sync"].includes(state);
    const sent = answer || state === "waiting";
    const handoff = state === "handoff" || state === "sync";
    const question = t("① 左圖那道光帶，怎樣接到右圖門廊？", "① 左图那道光带，怎么接到右图门廊？", "① How should the light slit lead into the doorway?");
    const reply = t("保留左圖暖色光帶作為視線提示，下一鏡接右圖門框。兩張圖之間用陰影作銜接。", "保留左图暖色光带作为视线提示，下一镜接右图门框。两张图之间用阴影衔接。", "Use the warm slit as a visual cue, then cut to the doorway. Match the two shots on their shadows.");
    return `<div class="sim-studio"><div class="sim-board">
      <div class="sim-board-tools">${button("✧ " + t("視覺協作", "视觉协作", "Visual collaboration"), true)}${button("▣")}${button("✦")}<span></span>${button("□")}${button("◫", true)}${button("×")}</div>
      <div class="sim-board-grid"><div class="sim-board-item is-selected">${image("tower")}${mark ? `<span class="sim-pin${state === "mark" ? " sim-appear" : ""}">1</span>` : ""}</div><div class="sim-board-stack"><div class="sim-board-item">${image("door")}${box ? `<div class="sim-box${state === "box" ? " sim-appear" : ""}"><span>2</span></div>` : ""}</div><div class="sim-board-item">${image("corridor")}</div></div></div>
      <div class="sim-board-assets">${button(assets.tower.title, true)}${button(assets.door.title)}${button(assets.corridor.title)}</div>
    </div><aside class="sim-chat"><div class="sim-chat-head"><strong>Agent ${t("協作", "协作", "collaboration")}</strong>${button(t("新對話", "新对话", "New thread"))}<small>● ${handoff ? t("外部 Agent · MCP", "外部 Agent · MCP", "External agent · MCP") : t("演示 Agent", "演示 Agent", "Demo agent")}</small></div>
    <div class="sim-chat-project">${t("作品", "作品", "Work")} · ${project} · v2</div>
    <div class="sim-chat-flow"><div class="sim-message is-user">${t("比較兩個場景的光線，找一種自然的轉場。", "比较两个场景的光线，找一种自然的转场。", "Compare the lighting and find a natural transition.")}</div>
    ${sent ? `<div class="sim-message is-user${state === "waiting" ? " sim-appear" : ""}">${question}</div>` : ""}
    ${state === "waiting" ? `<div class="sim-thinking sim-appear"><i></i><i></i><i></i><span>${t("讀取標記與參考素材", "读取标记与参考素材", "Reading the pinned references")}</span></div>` : ""}
    ${answer ? `<div class="sim-message is-answer${state === "reply" ? " sim-appear" : ""}"><b>① ${t("光帶 → 門廊", "光带 → 门廊", "Light slit → doorway")}</b><p>${reply}</p></div>` : ""}
    ${handoff ? `<div class="sim-receipt${state === "handoff" ? " sim-appear" : ""}">✓ mnemo_handoff<br>${t("已讀取 3 件參考 · 作品 v2", "已读取 3 件参考 · 作品 v2", "3 references loaded · work v2")}</div>` : ""}
    ${state === "sync" ? `<div class="sim-message is-answer sim-appear"><b>${t("外部 Agent 回覆", "外部 Agent 回复", "External agent reply")}</b><p>${t("② 第二鏡在門框陰影處多停半秒。", "② 第二镜在门框阴影处多停半秒。", "② Hold the second shot on the doorway shadow for half a second longer.")}</p></div>` : ""}</div>
    <div class="sim-chat-input"><div>${state === "draft" ? `<span class="sim-draft-text">① → ② ${t("怎樣銜接光帶與門框？", "怎样衔接光带与门框？", "How should the light connect to the doorway?")}</span>` : t("輸入總指令…", "输入总指令…", "Enter a prompt…")}</div>${button(t("送出", "发送", "Send"), true)}</div></aside>
    ${state === "mark" ? pointer(119, 270, 180) : state === "box" ? pointer(747, 233, 160) : state === "draft" ? pointer(1225, 703, 225) : state === "reply" ? pointer(1080, 373, 180) : ""}</div>`;
  }

  function work(state) {
    if (state === "preview") return `<div class="sim-export">${image("tower", "sim-cut-a")}${image("door", "sim-cut-b")}${image("corridor", "sim-cut-c")}<div><small>${t("分鏡預演 · 模擬", "分镜预演 · 模拟", "Storyboard simulation")}</small><b>${project}</b></div></div>`;
    if (state === "export") {
      return `<div class="sim-work">${heading(t("作品匯出", "作品导出", "Work export"), "v2 · DEMO-TIDAL-02")}
        <div class="sim-terminal sim-appear">
          <b>${t("匯出完成", "导出完成", "Export complete")} · ${project} v2</b>
          <div class="sim-transcript">
            <div><span>MP4 / SRT</span><strong>${t("分鏡預演與字幕", "分镜预演与字幕", "Storyboard preview and subtitles")}</strong></div>
            <div><span>HTML / MD</span><strong>${t("離線展頁與作品稿", "离线展页与作品稿", "Offline showcase and manuscript")}</strong></div>
            <div><span>assets/</span><strong>${t("3 件引用原檔", "3 项引用原文件", "3 referenced originals")}</strong></div>
          </div>
          <div class="sim-view-tools">${button(t("開啟交付資料夾", "打开交付文件夹", "Open export folder"), true)}</div>
        </div>
      </div>`;
    }
    return `<div class="sim-work">${heading(t("作品編輯", "作品编辑", "Work editor"), "v2 · DEMO-TIDAL-02")}<div class="sim-work-grid"><div><div class="sim-field">${project}</div><div class="sim-manuscript"><b>01 · 00:00–00:05</b><p>${t("海岸全景。海霧壓低背景，讓觀測站的光帶先出現。", "海岸全景。海雾压低背景，让观测站的光带先出现。", "Open wide on the coastline. Sea mist lets the observatory’s light appear first.")}</p><b>02 · 00:05–00:09</b><p>${t("沿光切到門廊，在門檻上停半秒。", "沿光切到门廊，在门槛上停半秒。", "Match the light into the doorway and hold briefly on the threshold.")}</p><b>03 · 00:09–00:12</b><p>${t("順著走廊的地面光線向前。", "沿着走廊的地面光线向前。", "Follow the thin floor light down the corridor.")}</p></div><div class="sim-work-actions">${button(t("播放分鏡預演", "播放分镜预演", "Play storyboard"))}${button(t("儲存新版本", "保存新版本", "Save revision"), true)}</div></div><aside class="sim-meta"><section><b>${t("引用素材", "引用素材", "References")} · 3</b>${image("tower")}${image("door")}${image("corridor")}<small>${t("演示素材 · 本機原檔", "演示素材 · 本地原文件", "Demo assets · local originals")}</small></section></aside></div>${state === "saved" ? status(t("作品已儲存 · 潮汐之光 v2", "作品已保存 · 潮汐之光 v2", "Work saved · Tidal Light v2")) : ""}</div>`;
  }

  function vault(state) {
    const switched = state === "switched";
    const folder = switched ? "D:/Mnemo-Demo/Archive" : "D:/Mnemo-Demo/Tidal-Light";
    return `<div class="sim-work">${heading(t("設定", "设置", "Settings"), t("倉庫與儲存", "素材库与存储", "Vault and storage"))}
      <div class="sim-settings">
        <nav>${button(t("通用與外觀", "通用与外观", "General and appearance"))}${button(t("倉庫與儲存", "素材库与存储", "Vault and storage"), true)}${button(t("捕獲與快捷鍵", "采集与快捷键", "Capture and shortcuts"))}${button(t("AI 與 Agent", "AI 与 Agent", "AI and agents"))}</nav>
        <article><b>${t("目前素材庫", "当前素材库", "Active vault")}</b><div class="sim-field${switched ? " sim-appear" : ""}">${folder}</div>
          <div class="sim-view-tools">${button(t("切換素材庫", "切换素材库", "Switch vault"), true)}${button(t("搬移素材庫", "迁移素材库", "Move vault"))}</div>
          ${switched ? `<p class="sim-receipt sim-appear">✓ ${t("已開啟既有素材庫 · Archive", "已打开现有素材库 · Archive", "Opened existing vault · Archive")}</p>` : ""}
        </article>
      </div>
    </div>`;
  }

  const layouts = { gallery, capture, detail, video, studio, work, vault };

  class Stage {
    constructor(host) {
      this.host = host;
      this.frame = document.createElement("div");
      this.frame.className = "sim-frame";
      this.frame.setAttribute("aria-hidden", "true");
      host.replaceChildren(this.frame);
      this.camera = null;
      this.observer = new ResizeObserver(() => {
        this.cameraMotion?.cancel();
        this.fit();
      });
      this.observer.observe(host);
    }

    render(scene, state, label, camera, animated = false, duration = 900) {
      const outgoing = this.frame.firstElementChild;
      const acrossViews = animated && outgoing && outgoing.dataset.scene !== scene;
      const previousCamera = outgoing && animated ? getComputedStyle(this.frame).transform : null;
      this.cameraMotion?.cancel();
      this.camera = camera;
      this.host.setAttribute("role", "img");
      this.host.setAttribute("aria-label", label);
      this.frame.classList.toggle("sim-running", animated);
      this.frame.innerHTML = `<div class="sim-desktop" data-scene="${scene}" data-state="${state}">${chrome()}<div class="sim-content">${layouts[scene](state)}</div></div>`;
      this.fit();
      if (acrossViews) {
        outgoing.classList.add("sim-exit");
        this.frame.append(outgoing);
        const exit = outgoing.animate([
          { opacity: 1, transform: "translateX(0)" },
          { opacity: 0, transform: "translateX(-30px)" },
        ], { duration: Math.min(334, duration * .45), easing: "cubic-bezier(.22,.68,.29,1)", fill: "both" });
        exit.finished.then(() => outgoing.remove()).catch(() => {});
      }
      if (previousCamera) {
        const destination = this.frame.style.transform;
        this.cameraMotion = this.frame.animate(
          [{ transform: previousCamera }, { transform: destination }],
          { duration: Math.min(760, duration * .68), easing: "cubic-bezier(.22,.72,.21,1)" },
        );
      }
    }

    fit() {
      const width = this.host.clientWidth;
      const height = this.host.clientHeight;
      if (!width || !height) return;
      const [x, y, requestedZoom] = this.camera || [660, 410, 1];
      const zoom = width < 560 ? requestedZoom : 1 + (requestedZoom - 1) * .46;
      const base = Math.min(width / 1320, height / 820);
      const scale = base * zoom;
      const clamp = (position, available, content) => content <= available ? (available - content) / 2 : Math.max(available - content, Math.min(0, position));
      const left = clamp(width / 2 - x * scale, width, 1320 * scale);
      const top = clamp(height / 2 - y * scale, height, 820 * scale);
      this.frame.style.transform = `translate(${left}px,${top}px) scale(${scale})`;
    }
  }

  return { Stage, t };
})();
