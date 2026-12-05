// SPDX-License-Identifier: MPL-2.0
"use strict";

(() => {
  const { Stage, t } = mnemoSimulation;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const shot = (scene, state, title, copy, focus, duration = 2800) => ({ scene, state, title, copy, focus, duration });
  const openSource = shot("capture", "open", t("打開素材預覽", "打开素材预览", "Open an asset preview"), t("先看完整構圖，右上方的玻璃浮球準備接近。", "先看完整构图，右上方的玻璃浮球准备接近。", "Start with the full composition as the capture orb approaches."), null);
  const aim = shot("capture", "aim", t("把浮球移到素材上", "把浮球移到素材上", "Move the orb over the asset"), t("示範使用自製的海岸觀測站圖片。浮球移到圖上後，準備鎖定原圖。", "演示使用自制的海岸观测站图片。浮球移到图上后，准备锁定原图。", "Use the original observatory image as a sample. Move the capture orb over it."), [664, 470, 1.2]);
  const lock = shot("capture", "lock", t("確認收下原圖", "确认收下原图", "Confirm the original"), t("命中後顯示素材名稱和收藏按鈕，按下才入庫。", "命中后显示素材名称和收藏按钮，按下才入库。", "Mnemo identifies the asset and waits for you to confirm the capture."), [764, 554, 1.45]);
  const confirm = shot("capture", "confirm", t("按下「收下原圖」", "按下「收下原图」", "Click Save original"), t("確認時，收取按鈕回彈，鏡頭跟著素材收進畫廊。", "确认时，收取按钮回弹，镜头跟着素材收进画廊。", "The confirmation presses in before the camera follows the asset into the gallery."), [820, 617, 1.53]);
  const transfer = shot("gallery", "transfer", t("原圖飛入畫廊", "原图飞入画廊", "Follow the image into the gallery"), t("素材從浮球移到第一張卡位，抵達後才顯示入庫結果。", "素材从浮球移到第一张卡位，抵达后才显示入库结果。", "The captured image lands in the first card slot before the gallery shows its receipt."), [505, 377, 1.17]);
  const intake = shot("gallery", "imported", t("回到畫廊看新素材", "回到画廊看新素材", "Find the new asset in the gallery"), t("剛收藏的圖成為一張素材卡，和影片、音訊及文字放在同一座庫。", "刚收藏的图成为一张素材卡，和视频、音频及文字放在同一个库。", "The captured image becomes a card beside video, audio, and text in the same vault."), [425, 315, 1.32]);
  const source = shot("detail", "source", t("核對來源與原檔", "核对来源与原文件", "Check the original and source"), t("來源、檔案規格與本機原檔集中在右邊的資料欄。", "来源、文件规格与本地原文件集中在右侧资料栏。", "The details sidebar keeps the source, file format, and original path together."), [1030, 330, 1.56]);
  const palette = shot("detail", "tags", t("查看主色與設計筆記", "查看主色与设计笔记", "Inspect palette and notes"), t("記下冷色結構和暖色光帶，之後可以靠這些線索找回。", "记下冷色结构和暖色光带，之后可以靠这些线索找回。", "Use details such as cool surfaces and warm light to find the reference again."), [1035, 475, 1.53]);
  const audio = shot("detail", "audio", t("查看內錄聲音", "查看内录声音", "Inspect a recording"), t("示意波形、回放位置與轉寫入口。", "演示波形、回放位置与转写入口。", "The simulated recording shows the waveform, playhead, and transcription control."), [440, 300, 1.25]);
  const inspect = shot("detail", "inspect", t("開啟素材詳情", "打开素材详情", "Open the asset details"), t("原圖在左側，資料欄在右側，從這裡發起 Agent 整理。", "原图在左侧，资料栏在右侧，从这里发起 Agent 整理。", "The asset and its metadata stay visible when you ask the agent to organize it."), [970, 368, 1.28]);
  const queue = shot("detail", "queue", t("送出整理任務", "送出整理任务", "Queue the organization task"), t("按下整理後，先看到任務受理，再開始分析畫面。", "点下整理后，先看到任务受理，再开始分析画面。", "Mnemo acknowledges the task before the analysis starts."), [1090, 434, 1.48]);
  const scan = shot("detail", "scan", t("讀取畫面與色票", "读取画面与色板", "Read the image and palette"), t("掃描掠過原圖，準備寫回可用於搜尋的描述。", "扫过原图后，生成可以用于搜索的描述。", "The scan reads the image and prepares metadata you can search for later."), [555, 405, 1.18]);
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
  const handoff = shot("studio", "handoff", t("外部 Agent 讀取同一版本", "外部 Agent 读取同一版本", "Hand off the same revision"), t("交接回執列出作品版本與三件參考，下一位可以沿用這份上下文。", "交接回执列出作品版本与三件参考，下一位可以沿用这份上下文。", "The handoff receipt records the work revision and all three references, ready to continue."), [1110, 504, 1.45]);
  const playback = shot("video", "play", t("打開影片詳情", "打开视频详情", "Open video details"), t("畫面、控制列、關鍵幀和檔案規格都在同一處。", "画面、控制栏、关键帧和文件规格都在同一处。", "The viewer keeps playback, keyframes, and file details together."), [545, 450, 1.18]);
  const range = shot("video", "range", t("圈出想分析的時段", "圈出想分析的时段", "Select a time range"), t("時間軸上的淡藍區段保留本輪要看的原片範圍。", "时间轴上的淡蓝区段保留本轮要看的原片范围。", "The blue interval marks the part of the timeline to analyze."), [495, 584, 1.4]);
  const frame = shot("video", "frame", t("點關鍵幀跳到原片時間", "点关键帧跳到原片时间", "Jump to a keyframe’s timestamp"), t("點擊 F03 後，播放頭跳到 00:08.600，畫面切到琥珀門廊。", "点击 F03 后，播放头跳到 00:08.600，画面切到琥珀门廊。", "Selecting F03 moves the playhead to 00:08.600, where the Amber Passage appears."), [430, 638, 1.44]);
  const compare = shot("video", "compare", t("從另一個關鍵幀比較", "用另一个关键帧比较", "Compare another keyframe"), t("再點選 F05，跳到海崖信標，比較冷暖光的變化。", "再点选 F05，跳到海崖信标，比较冷暖光的变化。", "Select F05 to jump to the cliff beacon and compare the shift in lighting."), [525, 606, 1.35]);
  const work = shot("work", "edit", t("打開作品與引用", "打开作品与引用", "Open the work and its references"), t("文稿、三個鏡頭和三件素材保存在同一份作品。", "文稿、三个镜头和三件素材保存在同一份作品。", "The writing, three shots, and three references are kept in one work."), [500, 385, 1.2]);
  const saved = shot("work", "saved", t("成果保存為新版本", "成果保存为新版本", "Save the work as a revision"), t("分鏡、素材和修改記錄一起存為《潮汐之光》v2。", "分镜、素材和修改记录一起存为《潮汐之光》v2。", "Save the storyboard, references, and changes together as Tidal Light v2."), null);
  const exportPreview = shot("work", "preview", t("播放模擬分鏡預演", "播放模拟分镜预演", "Play the simulated storyboard"), t("從觀測站切到門廊，再沿光帶進入霧面長廊。", "从观测站切到门廊，再沿光带进入雾面长廊。", "Cut from the observatory to the doorway, then follow the light into the fog corridor."), null, 4850);

  const clipboard = shot("capture", "clipboard", t("從剪貼簿暫存一段筆記", "从剪贴板暂存一段笔记", "Preview a clipboard note"), t("貼進一段展場筆記，先預覽文字，再放入靈感購物車。", "贴入一段展场笔记，先预览文字，再放入灵感购物车。", "Preview an exhibition note before adding it to the inspiration cart."), [970, 436, 1.72], 3200);
  const cart = shot("capture", "cart", t("把原圖與筆記一起入庫", "把原图与笔记一起入库", "Import the image and note together"), t("購物車保留原圖與文字兩件素材。加上「暖色光帶」，再確認整批入庫。", "购物车保留原图与文字两项素材。加上「暖色光带」，再确认整批入库。", "The cart holds the original image and the note. Tag the batch Warm light strip, then import both."), [980, 470, 1.78], 4700);
  const added = shot("gallery", "cart-imported", t("在畫廊確認整批入庫", "在画廊确认整批入库", "Check the imported batch"), t("畫廊出現觀測站和展場筆記，回執確認已收進一張圖和一段文字。", "画廊出现观测站和展场笔记，回执确认已收进一张图和一段文字。", "The observatory image and exhibition note appear in the gallery. The receipt confirms that both were imported."), [710, 515, 1.23], 3700);
  const transcript = shot("detail", "transcript", t("從錄音轉成有時間碼的文字", "从录音转成有时间码的文字", "Transcribe the recording"), t("轉寫結果把每句話對應到 00:00–00:03 和 00:03–00:08，方便回到原音訊。", "转写结果把每句话对应到 00:00–00:03 和 00:03–00:08，方便回到原音频。", "The transcript maps both lines to the original recording at 00:00–00:03 and 00:03–00:08."), [454, 373, 1.62], 5000);
  const vaultSettings = shot("vault", "settings", t("查看目前素材庫的位置", "查看当前素材库的位置", "Find the active vault"), t("在「倉庫與儲存」能看到使用中的資料夾，以及切換和搬移入口。", "在「素材库与存储」能看到使用中的文件夹，以及切换和迁移入口。", "Vault and storage shows the active folder and the controls to switch or move it."), [832, 278, 1.5], 3100);
  const vaultSwitched = shot("vault", "switched", t("切換到另一座既有素材庫", "切换到另一座已有素材库", "Switch to an existing vault"), t("開啟 Archive 後，使用中的路徑跟著更新。桌面和 CLI 都能讀到目前選擇。", "打开 Archive 后，使用中的路径随之更新。桌面和 CLI 都能读到当前选择。", "After opening Archive, the active path updates for both the desktop app and the CLI."), [795, 290, 1.64], 4300);
  const compareImages = shot("gallery", "compare", t("並排比較兩張原圖", "并排比较两张原图", "Compare two originals side by side"), t("同時看觀測站的窄光帶與門廊的門框陰影，底部的色票可以對照冷暖。", "同时看观测站的窄光带与门廊的门框阴影，底部的色板可以对照冷暖。", "Compare the observatory’s light slit with the doorway shadow. The palettes below show the shift from cool to warm."), null, 4600);
  const region = shot("studio", "box", t("框選右圖的門框陰影", "框选右图的门框阴影", "Box the doorway shadow"), t("第一張圖用插針 ①，第二張用框選 ②。兩個標記各自連到原圖上的位置。", "第一张图用插针 ①，第二张用框选 ②。两个标记各自连到原图上的位置。", "Pin ① points to the first image, and box ② marks a region in the second. Both refer back to the originals."), [746, 248, 1.55], 3600);
  const dense = shot("video", "dense", t("加密取樣看清轉場", "加密采样看清转场", "Sample the transition more closely"), t("在 00:08.600–00:09.420 之間取五個畫面，逐格看亮部如何從門框移到長廊。", "在 00:08.600–00:09.420 之间取五个画面，逐格看亮部如何从门框移到长廊。", "Review five samples between 00:08.600 and 00:09.420 to see the highlight move from the doorway into the corridor."), [460, 612, 1.43], 5200);
  const exportWork = shot("work", "export", t("核對作品匯出的檔案", "核对作品导出的文件", "Check the exported files"), t("交付資料夾內有分鏡 MP4、字幕、離線展頁和三件引用原檔。", "交付文件夹里有分镜 MP4、字幕、离线展页和三项引用原文件。", "The export folder contains the storyboard MP4, subtitles, an offline showcase, and all three referenced originals."), [622, 324, 1.55], 5000);
  const external = shot("studio", "external", t("另一個 Agent 接著編輯 v2", "另一个 Agent 接着编辑 v2", "Continue with another agent"), t("外部工作台讀到同一版作品、三件原參考和兩個標記，接著只改第二個鏡頭。", "外部工作台读到同一版作品、三项原参考和两个标记，接着只改第二个镜头。", "The external workspace loads the same revision, three references, and two annotations, then adjusts only shot two."), [640, 315, 1.5], 5000);
  const sync = shot("studio", "sync", t("外部回覆回到桌面對話", "外部回复回到桌面对话", "See the external reply on the desktop"), t("回到同一個討論串，能看到外部 Agent 對標記 ② 留下的修改建議。", "回到同一个讨论串，能看到外部 Agent 对标记 ② 留下的修改建议。", "Back in the same thread, a new reply gives a suggested change for marker ②."), [1080, 554, 1.68], 5200);

  // Keep the action and the reading hold distinct: the camera settles in under a second.
  const paced = sequence => sequence.map(([cue, duration]) => ({ ...cue, duration }));
  const captureReel = paced([[openSource, 900], [aim, 1300], [lock, 4100], [confirm, 820], [transfer, 1050], [intake, 3900], [source, 4400]]);
  const classifyReel = paced([[inspect, 1400], [queue, 1350], [scan, 1400], [palette, 4500], [classify, 4500], [filter, 3000], [results, 4000]]);
  const boardReel = paced([[select, 1750], [send, 950], [board, 2550], [mark, 3600], [region, 4200], [draft, 1950], [wait, 1500], [reply, 5700]]);
  const collaborateReel = [...boardReel, ...paced([[range, 2700], [dense, 5100], [work, 3000], [saved, 5300], [exportWork, 4500], [handoff, 4500]])];
  const reels = {
    capture: captureReel, "capture-guide": [...captureReel, clipboard, cart, added, audio, transcript],
    vault: [source, palette, vaultSettings, vaultSwitched],
    gallery: [intake, filter, results, select, compareImages], classify: classifyReel, collaborate: collaborateReel, "board-guide": boardReel,
    video: [...paced([[playback, 2400], [range, 3600], [frame, 4800], [compare, 4100]]), dense],
    work: [work, { ...saved, duration: 5300 }, exportPreview, exportWork],
    handoff: [board, { ...handoff, duration: 4500 }, external, sync],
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
