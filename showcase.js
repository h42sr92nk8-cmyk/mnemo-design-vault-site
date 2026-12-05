// SPDX-License-Identifier: MPL-2.0
"use strict";

(() => {
  const { Stage, t } = mnemoSimulation;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const shot = (scene, state, title, copy, focus, duration = 2800) => ({ scene, state, title, copy, focus, duration });
  const openSource = shot("capture", "open", t("打開素材預覽", "打开素材预览", "Open an asset preview"), t("先看完整構圖，右上方的玻璃浮球準備接近。", "先看完整构图，右上方的玻璃浮球准备接近。", "Start with the full composition as the capture orb approaches."), null);
  const aim = shot("capture", "aim", t("把浮球移到素材上", "把浮球移到素材上", "Move the orb over the asset"), t("示範使用自製的海岸觀測站圖片。浮球移到圖上後，準備鎖定原圖。", "演示使用自制的海岸观测站图片。浮球移到图上后，准备锁定原图。", "Use the original observatory image as a sample. Move the capture orb over it."), [664, 470, 1.2]);
  const lock = shot("capture", "lock", t("確認收下原圖", "确认收下原图", "Confirm the original"), t("命中後顯示素材名稱和收藏按鈕，按下才入庫。", "命中后显示素材名称和收藏按钮，按下才入库。", "Mnemo identifies the asset and waits for you to confirm the capture."), [764, 554, 1.45]);
  const confirm = shot("capture", "confirm", t("確認採集", "确认采集", "Confirm the capture"), t("確認目前鎖定的網頁素材，交由 Mnemo 收取。", "确认当前锁定的网页素材，由 Mnemo 收取。", "Confirm the selected web asset so Mnemo can capture it."), [820, 617, 1.53]);
  const intake = shot("gallery", "imported", t("回到畫廊看新素材", "回到画廊看新素材", "Find the new asset in the gallery"), t("剛收藏的圖成為一張素材卡，和影片、音訊及文字放在同一座庫。", "刚收藏的图成为一张素材卡，和视频、音频及文字放在同一个库。", "The captured image becomes a card beside video, audio, and text in the same vault."), [425, 315, 1.32]);
  const source = shot("detail", "source", t("核對來源與原檔", "核对来源与原文件", "Check the original and source"), t("來源、檔案規格與本機原檔集中在右邊的資料欄。", "来源、文件规格与本地原文件集中在右侧资料栏。", "The details sidebar keeps the source, file format, and original path together."), [1030, 330, 1.56]);
  const palette = shot("detail", "tags", t("查看主色與設計筆記", "查看主色与设计笔记", "Inspect palette and notes"), t("記下冷色結構和暖色光帶，之後可以靠這些線索找回。", "记下冷色结构和暖色光带，之后可以靠这些线索找回。", "Use details such as cool surfaces and warm light to find the reference again."), [1035, 475, 1.53]);
  const audio = shot("detail", "audio", t("查看內錄聲音", "查看内录声音", "Inspect a recording"), t("示意波形、回放位置與轉寫入口。", "演示波形、回放位置与转写入口。", "The simulated recording shows the waveform, playhead, and transcription control."), [440, 300, 1.25]);
  const inspect = shot("detail", "inspect", t("開啟素材詳情", "打开素材详情", "Open the asset details"), t("原圖在左側，資料欄在右側，從這裡發起 Agent 整理。", "原图在左侧，资料栏在右侧，从这里发起 Agent 整理。", "The asset and its metadata stay visible when you ask the agent to organize it."), [970, 368, 1.28]);
  const queue = shot("detail", "queue", t("送出整理任務", "送出整理任务", "Queue the organization task"), t("按下整理後，先看到任務受理，再開始分析畫面。", "点下整理后，先看到任务受理，再开始分析画面。", "Mnemo acknowledges the task before the analysis starts."), [1090, 434, 1.48]);
  const reviewImage = shot("detail", "reading", t("等候整理完成", "等待整理完成", "Wait for organization"), t("整理使用目前設定的模型，完成後可在素材詳情查看結果。", "整理使用当前设置的模型，完成后可在素材详情查看结果。", "Organization uses the configured model. When it finishes, inspect the asset details for results."), [985, 395, 1.3]);
  const classify = shot("gallery", "batch", t("Agent 將標籤寫回素材卡", "Agent 将标签写回素材卡", "Agent writes tags to the card"), t("整理回執顯示完成，觀測站卡片出現「沿岸建築」和「暖色光帶」等標籤。", "整理回执显示完成，观测站卡片出现「沿岸建筑」和「暖色光带」等标签。", "The receipt confirms the update and the observatory card shows its new tags."), [360, 325, 1.4], 3200);
  const filter = shot("gallery", "find", t("按色彩或標籤找回", "按色彩或标签找回", "Find by color or tag"), t("打開搜尋面板，把主色、標籤及分類組合成篩選條件。", "打开搜索面板，把主色、标签和分类组合成筛选条件。", "Combine dominant colors, tags, and categories in the search panel."), [660, 215, 1.32]);
  const results = shot("gallery", "results", t("回到符合條件的素材", "回到符合条件的素材", "Return to the filtered references"), t("用暖色光帶把觀測站、門廊與霧面長廊重新聚在一起。", "用暖色光带把观测站、门廊和雾面长廊重新聚在一起。", "The warm-light tag brings the observatory, passage, and corridor back together."), [595, 360, 1.08]);
  const select = shot("gallery", "select", t("選中三張設計參考", "选中三张设计参考", "Select three references"), t("觀測站、琥珀門廊和霧面長廊共用一條暖色光線。", "观测站、琥珀门廊和雾面长廊共用一条暖色光线。", "Select the observatory, amber passage, and fog corridor for their shared light treatment."), [445, 515, 1.18]);
  const send = shot("gallery", "send", t("把選取交給 Agent", "把选中的素材交给 Agent", "Send the selection to the agent"), t("從底部選取列開啟協作視圖。", "从底部选取栏打开协作视图。", "Open the collaboration view from the selection bar."), [650, 682, 1.32]);
  const board = shot("studio", "board", t("在同一個視窗並排看圖", "在同一个窗口并排看图", "Compare in the same window"), t("三張參考一起進入拼接板，對話留在右側。", "三张参考一起进入拼接板，对话留在右侧。", "All three references stay visible beside their shared conversation."), null, 3100);
  const mark = shot("studio", "mark", t("在觀測站的光帶插針", "在观测站的光带插针", "Pin the observatory light"), t("用編號 ① 標出要看的位置，再詢問怎樣與右圖門廊銜接。", "用编号 ① 标出要看的位置，再询问怎样与右图门廊衔接。", "Use pin ① to point to a specific light slit and ask how it should lead into the doorway."), [420, 354, 1.28]);
  const draft = shot("studio", "draft", t("給標記寫一條問題", "给标记写一条问题", "Write the question beside the pin"), t("把光帶的銜接問題寫進輸入框。", "把光带的衔接问题写进输入框。", "Type the transition question in the composer."), [1088, 692, 1.42]);
  const wait = shot("studio", "waiting", t("Agent 讀取當輪參考", "Agent 读取当轮参考", "Agent reads the current references"), t("送出後標記留在畫面上，側欄顯示正在讀取參考。", "发送后标记留在画面上，侧栏显示正在读取参考。", "The pin stays on the board while the agent reads the selected references."), [1075, 400, 1.32]);
  const reply = shot("studio", "reply", t("沿著同一標記討論", "沿着同一标记讨论", "Discuss the same marked detail"), t("模擬 Agent 引用標記 ①，提出用陰影來連接兩個場景。", "模拟 Agent 引用标记 ①，提出用阴影来连接两个场景。", "The simulated agent refers to pin ① and suggests connecting the shots through their shadows."), [1085, 391, 1.42], 3300);
  const playback = shot("video", "play", t("打開影片詳情", "打开视频详情", "Open video details"), t("畫面、控制列、關鍵幀和檔案規格都在同一處。", "画面、控制栏、关键帧和文件规格都在同一处。", "The viewer keeps playback, keyframes, and file details together."), [545, 450, 1.18]);
  const range = shot("video", "range", t("圈出想分析的時段", "圈出想分析的时段", "Select a time range"), t("時間軸上的淡藍區段保留本輪要看的原片範圍。", "时间轴上的淡蓝区段保留本轮要看的原片范围。", "The blue interval marks the part of the timeline to analyze."), [495, 584, 1.4]);
  const frame = shot("video", "frame", t("點關鍵幀跳到原片時間", "点关键帧跳到原片时间", "Jump to a keyframe’s timestamp"), t("點擊 F03 後，播放頭跳到 00:08.600，畫面切到琥珀門廊。", "点击 F03 后，播放头跳到 00:08.600，画面切到琥珀门廊。", "Selecting F03 moves the playhead to 00:08.600, where the Amber Passage appears."), [430, 638, 1.44]);
  const compare = shot("video", "compare", t("從另一個關鍵幀比較", "用另一个关键帧比较", "Compare another keyframe"), t("再點選 F05，跳到海崖信標，比較冷暖光的變化。", "再点选 F05，跳到海崖信标，比较冷暖光的变化。", "Select F05 to jump to the cliff beacon and compare the shift in lighting."), [525, 606, 1.35]);
  const work = shot("work", "edit", t("打開已有的作品", "打开已有的作品", "Open an existing work"), t("在協作台的作品編輯區修改《潮汐之光》的正文。", "在协作台的作品编辑区修改《潮汐之光》的正文。", "Edit the text of Tidal Light in the collaboration workspace."), [500, 385, 1.2]);
  const saved = shot("work", "saved", t("儲存作品新版", "保存作品新版", "Save a new revision"), t("儲存為 v2，原有素材與引用來源隨作品保留。", "保存为 v2，原有素材与引用来源随作品保留。", "Save as v2 while keeping the work’s existing assets and sources."), null, 5300);

  const clipboard = shot("gallery", "clipboard", t("從剪貼簿直接收下文字", "从剪贴板直接收下文字", "Capture text from the clipboard"), t("使用「從剪貼板收集圖／文」，直接保存已複製的展場筆記。", "使用「从剪贴板收集图／文」，直接保存已复制的展场笔记。", "Use the clipboard capture command to save a copied exhibition note directly."), [1085, 420, 1.36], 4200);
  const cart = shot("capture", "cart", t("在靈感購物車處理暫存圖片", "在灵感购物车处理暂存图片", "Review images in the inspiration cart"), t("預覽暫存的觀測站和門廊圖片，再用「一鍵清空入庫」提交。", "预览暂存的观测站和门廊图片，再用「一键清空入库」提交。", "Review the two staged images, then use the cart’s import command."), [980, 470, 1.78], 4700);
  const transcript = shot("detail", "transcript", t("閱讀錄音的轉寫文字", "阅读录音的转写文字", "Read the audio transcript"), t("設定轉寫模型後，可在錄音詳情讀取或複製轉寫文字。", "设置转写模型后，可在录音详情读取或复制转写文字。", "After configuring transcription, read or copy the transcript in the recording details."), [454, 373, 1.62], 5000);
  const vaultSettings = shot("vault", "settings", t("查看目前素材庫的位置", "查看当前素材库的位置", "Find the active vault"), t("在「倉庫與儲存」能看到使用中的資料夾，以及切換和搬移入口。", "在「素材库与存储」能看到使用中的文件夹，以及切换和迁移入口。", "Vault and storage shows the active folder and the controls to switch or move it."), [832, 278, 1.5], 3100);
  const vaultSwitched = shot("vault", "switched", t("切換到另一座既有素材庫", "切换到另一座已有素材库", "Switch to an existing vault"), t("開啟 Archive 後，使用中的路徑跟著更新。桌面和 CLI 都能讀到目前選擇。", "打开 Archive 后，使用中的路径随之更新。桌面和 CLI 都能读到当前选择。", "After opening Archive, the active path updates for both the desktop app and the CLI."), [795, 290, 1.64], 4300);
  const compareImages = shot("gallery", "compare", t("並排比較兩張圖片", "并排比较两张图片", "Compare two images side by side"), t("在多選工具列點「並排」，比較兩張圖的光線與構圖。", "在多选工具栏点「并排」，比较两张图的光线与构图。", "Choose Side by side from the multi-select controls to compare lighting and composition."), null, 4600);
  const region = shot("studio", "box", t("框選右圖的門框陰影", "框选右图的门框阴影", "Box the doorway shadow"), t("第一張圖用插針 ①，第二張用框選 ②。兩個標記各自連到原圖上的位置。", "第一张图用插针 ①，第二张用框选 ②。两个标记各自连到原图上的位置。", "Pin ① points to the first image, and box ② marks a region in the second. Both refer back to the originals."), [746, 248, 1.55], 3600);
  const dense = shot("video", "dense", t("從動效分析跳到取樣時間", "从动效分析跳到采样时间", "Jump to a motion sample"), t("協作台用 M01、M02 等標示區間內的取樣時間。點選 M05，播放頭跳至取樣位置。", "协作台用 M01、M02 等标记区间内的采样时间。点击 M05，播放头跳到采样位置。", "The workspace labels sampling times M01, M02, and so on. Select M05 to seek to that position."), [460, 612, 1.43], 5200);
  const harness = shot("studio", "harness", t("打開 Harness 交接分頁", "打开 Harness 交接分页", "Open the Harness handoff tab"), t("從協作台切到 Harness，可以重讀目前討論串的交接快照。", "从协作台切到 Harness，可以重读当前讨论串的交接快照。", "Switch to Harness in the collaboration workspace to reload the current thread’s handoff snapshot."), [680, 265, 1.32], 3600);
  const copyHandoff = shot("studio", "copy-handoff", t("複製交接 JSON 或接入提示", "复制交接 JSON 或接入提示", "Copy handoff JSON or setup instructions"), t("使用「複製結構化 JSON」或「複製 MCP / CLI 提示詞」，交給已接入的外部工具。", "使用「复制结构化 JSON」或「复制 MCP / CLI 提示词」，交给已接入的外部工具。", "Copy the structured JSON or the MCP / CLI prompt for use in a connected external tool."), [730, 320, 1.4], 5000);

  // Keep the action and the reading hold distinct: the camera settles in under a second.
  const paced = sequence => sequence.map(([cue, duration]) => ({ ...cue, duration }));
  const captureReel = paced([[openSource, 900], [aim, 1300], [lock, 4100], [confirm, 820], [intake, 3900], [source, 4400]]);
  const classifyReel = paced([[inspect, 1400], [queue, 1350], [reviewImage, 1400], [palette, 4500], [classify, 4500], [filter, 3000], [results, 4000]]);
  const boardReel = paced([[select, 1750], [send, 950], [board, 2550], [mark, 3600], [region, 4200], [draft, 1950], [wait, 1500], [reply, 5700]]);
  const collaborateReel = [...boardReel, work, saved];
  const reels = {
    capture: captureReel, "capture-guide": [...captureReel, cart, clipboard, audio, transcript],
    vault: [source, palette, vaultSettings, vaultSwitched],
    gallery: [intake, filter, results, select, compareImages], classify: classifyReel, collaborate: collaborateReel, "board-guide": boardReel,
    video: [...paced([[playback, 2400], [frame, 4800], [compare, 4100], [range, 3600]]), dense],
    work: [work, saved],
    handoff: [board, harness, copyHandoff],
  };
  const pad = number => String(number).padStart(2, "0");
  const dialog = document.querySelector(".simulation-dialog");
  const dialogStage = new Stage(dialog.querySelector("[data-dialog-screen]"));
  new Stage(document.querySelector("[data-hero-scene]")).render("studio", "reply", t("Mnemo 協作台模擬演示", "Mnemo 协作台模拟演示", "Simulation of the Mnemo collaboration studio"), null);

  class SimulationPlayer {
    constructor(element) {
      this.screen = element.querySelector("[data-screen]");
      this.stage = new Stage(this.screen);
      this.button = element.querySelector("[data-play]");
      this.number = element.querySelector("[data-number]");
      this.title = element.querySelector("[data-title]");
      this.copy = element.querySelector("[data-copy]");
      this.steps = element.querySelector("[data-steps]");
      this.progress = element.querySelector("[data-progress]");
      if (this.progress) this.progress.parentElement.hidden = false;
      this.playing = false;
      this.timer = 0;
      this.started = false;
      this.button.addEventListener("click", () => this.playing ? this.pause() : this.play());
      element.querySelector("[data-expand]").addEventListener("click", () => {
        this.pause();
        const current = this.shots[this.index];
        dialog.showModal();
        dialog.querySelector("[data-dialog-caption]").textContent = current.copy;
        dialogStage.render(current.scene, current.state, current.title, current.focus);
      });
      element.querySelector("[data-controls]").hidden = false;
      this.select(element.dataset.initial);
    }

    select(name, { start = false, restart = false } = {}) {
      if (this.name === name && !restart) return;
      this.pause();
      this.name = name;
      this.shots = reels[name];
      this.started = start;
      this.playing = start;
      this.totalDuration = this.shots.reduce((sum, cue) => sum + cue.duration, 0);
      this.steps.replaceChildren(...this.shots.map((frame, index) => {
        const item = document.createElement("li");
        const step = document.createElement("button");
        step.type = "button";
        step.textContent = frame.title;
        step.addEventListener("click", () => {
          this.pause();
          this.started = true;
          this.show(index, true);
        });
        item.append(step);
        return item;
      }));
      this.show(0, start);
    }

    show(index, animate = false) {
      const frame = this.shots[index];
      this.index = index;
      this.finished = false;
      this.remaining = frame.duration;
      this.number.textContent = `${pad(index + 1)} / ${pad(this.shots.length)}`;
      this.title.textContent = frame.title;
      this.copy.textContent = frame.copy;
      [...this.steps.querySelectorAll("button")].forEach((step, i) => {
        if (i !== index) {
          step.removeAttribute("aria-current");
          return;
        }
        step.setAttribute("aria-current", "step");
        const top = step.offsetTop;
        const bottom = top + step.offsetHeight;
        if (top < this.steps.scrollTop) this.steps.scrollTop = top;
        else if (bottom > this.steps.scrollTop + this.steps.clientHeight) this.steps.scrollTop = bottom - this.steps.clientHeight;
      });
      this.stage.render(frame.scene, frame.state, frame.title, frame.focus, animate && !reduced.matches, frame.duration);
      this.updateButton();
      if (this.playing) this.schedule();
      else this.updateProgress();
    }

    updateProgress(animate = false) {
      if (!this.progress || !this.shots) return;
      this.progressMotion?.cancel();
      const before = this.shots.slice(0, this.index).reduce((sum, cue) => sum + cue.duration, 0);
      const end = before + this.shots[this.index].duration;
      const middle = end - this.remaining;
      const scale = milliseconds => `scaleX(${milliseconds / this.totalDuration})`;
      this.progress.style.transform = scale(animate ? end : middle);
      if (animate) {
        this.progressMotion = this.progress.animate([{ transform: scale(middle) }, { transform: scale(end) }], { duration: this.remaining });
      }
    }

    schedule() {
      clearTimeout(this.timer);
      this.deadline = performance.now() + this.remaining;
      this.updateProgress(true);
      this.timer = setTimeout(() => {
        this.timer = 0;
        if (this.index + 1 < this.shots.length) this.show(this.index + 1, true);
        else {
          this.playing = false;
          this.finished = true;
          this.remaining = 0;
          this.updateProgress();
          this.updateButton();
          this.onFinish?.();
        }
      }, this.remaining);
    }

    play() {
      if (reduced.matches || this.playing) return;
      this.playing = true;
      if (!this.started || this.finished) {
        this.started = true;
        this.show(0, true);
      } else {
        this.screen.getAnimations({ subtree: true }).forEach(animation => animation.play());
        this.schedule();
        this.updateButton();
      }
    }

    pause() {
      if (this.timer) this.remaining = Math.max(0, this.deadline - performance.now());
      clearTimeout(this.timer);
      this.timer = 0;
      this.playing = false;
      this.screen.getAnimations({ subtree: true }).forEach(animation => animation.pause());
      this.updateProgress();
      this.updateButton();
    }

    updateButton() {
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = this.playing ? "Ⅱ" : this.finished ? "↻" : "▶";
      this.button.replaceChildren(icon, document.createTextNode(mnemoText(this.playing ? "暫停動畫" : this.finished ? "重播動畫" : "播放動畫")));
      this.button.hidden = reduced.matches;
    }
  }

  const main = new SimulationPlayer(document.querySelector('[data-player="main"]'));
  const guide = new SimulationPlayer(document.querySelector('[data-player="guide"]'));
  const players = [main, guide];
  const mainLinks = [...document.querySelectorAll("[data-reel]")];
  const guideLinks = [...document.querySelectorAll("[data-feature]")];
  const flow = document.querySelector("[data-flow]");
  const seconds = Math.round(mainLinks.flatMap(link => reels[link.dataset.reel]).reduce((sum, cue) => sum + cue.duration, 0) / 1000);
  document.querySelector("[data-flow-time]").textContent = `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`;
  let playEntireFlow = false;

  function inView(screen) {
    const rect = screen.getBoundingClientRect();
    return Math.min(rect.bottom, innerHeight) - Math.max(0, rect.top) >= rect.height * .48;
  }

  function choose(links, link, player, isGuide = false) {
    for (const option of links) {
      if (option === link) option.setAttribute("aria-current", "location");
      else option.removeAttribute("aria-current");
      if (isGuide) document.getElementById(option.hash.slice(1)).hidden = option !== link;
    }
    player.select(link.dataset[isGuide ? "feature" : "reel"]);
    if (inView(player.screen) && !player.started) player.play();
  }

  function bind(links, player, isGuide) {
    links.forEach(link => link.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      if (!isGuide) playEntireFlow = false;
      choose(links, link, player, isGuide);
    }));
  }

  function followHash() {
    const mainLink = mainLinks.find(link => link.hash === location.hash);
    const guideLink = guideLinks.find(link => link.hash === location.hash);
    if (mainLink) choose(mainLinks, mainLink, main);
    if (guideLink) choose(guideLinks, guideLink, guide, true);
  }

  bind(mainLinks, main, false);
  bind(guideLinks, guide, true);
  choose(guideLinks, guideLinks.find(link => link.hash === location.hash) || guideLinks[0], guide, true);
  followHash();
  window.addEventListener("hashchange", followHash);

  function startFlowChapter(link) {
    for (const option of mainLinks) {
      if (option === link) option.setAttribute("aria-current", "location");
      else option.removeAttribute("aria-current");
    }
    main.select(link.dataset.reel, { start: true, restart: true });
  }

  flow.hidden = reduced.matches;
  flow.addEventListener("click", () => {
    playEntireFlow = true;
    startFlowChapter(mainLinks[0]);
    if (!inView(main.screen)) main.screen.scrollIntoView({ block: "center" });
  });
  main.onFinish = () => {
    if (!playEntireFlow) return;
    const next = mainLinks[mainLinks.findIndex(link => link.dataset.reel === main.name) + 1];
    if (next) startFlowChapter(next);
    else playEntireFlow = false;
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const player = players.find(item => item.screen === entry.target);
        if (!entry.isIntersecting) player.pause();
        else if (entry.intersectionRatio >= .48 && !player.started) player.play();
      }
    }, { threshold: [0, .48] });
    players.forEach(player => observer.observe(player.screen));
  }
  reduced.addEventListener("change", () => {
    playEntireFlow = false;
    flow.hidden = reduced.matches;
    players.forEach(player => { player.pause(); player.show(player.index); });
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) players.forEach(player => player.pause()); });

  const theme = document.getElementById("theme");
  theme.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    theme.setAttribute("aria-pressed", String(dark));
    theme.lastElementChild.textContent = mnemoText(dark ? "紙白" : "暗房");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#1b1815" : "#f7f5ef";
  });
})();
