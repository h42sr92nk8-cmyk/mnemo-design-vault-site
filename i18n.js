// SPDX-License-Identifier: MPL-2.0
"use strict";

const mnemoText = (() => {
  // Each entry uses the site's Traditional Chinese text and its Simplified Chinese and English equivalents.
  const translations = {
    "播放完整流程": ["播放完整流程", "Play the full walkthrough"],
    "收下素材，": ["收下素材，", "Collect references."],
    "一起做作品。": ["一起做作品。", "Make work together."],
    "眼前的圖像、影片和聲音，收進一座本機庫。把參考排在同一張板上，和 Agent 指著畫面討論，再保存成可以接著改的作品。": ["眼前的图像、视频和声音，收进一个本地库。把参考排在同一张板上，和 Agent 指着画面讨论，再保存成可以接着改的作品。", "Collect images, video, and sound in a local vault. Arrange your references on one board, point out details with your agent, and save work you can edit later."],
    "從收進來，到做下去。": ["从收进来，到做下去。", "From capture to collaboration"],
    "鎖定網頁原圖": ["锁定网页原图", "Lock onto the web image"],
    "浮球命中目標後，桌面顯示可收藏的素材與確認按鈕。": ["浮球命中目标后，桌面显示可收藏的素材与确认按钮。", "After the orb finds the target, Mnemo shows the asset and asks you to confirm."],
    "先讀它能做什麼，再看實際操作發生在哪裡。": ["先读它能做什么，再看实际操作发生在哪里。", "Read what each feature does, then see it in the actual app."],
    "用玻璃浮球取網頁原圖、GIF 或影片。檔案可拖入，文字可從剪貼板收取，Windows 正在播放的聲音則可直接內錄。": ["用玻璃浮球取网页原图、GIF 或视频。文件可拖入，文字可从剪贴板收取，Windows 正在播放的声音则可直接内录。", "Use the glass orb to collect available web images, GIFs, and videos. Drag in files, capture clipboard text, or record audio playing on Windows."],
    "素材留在自選的本機資料夾。詳情可回查原檔、出處和主色，增強版本可以另存，倉庫也可以搬移。": ["素材留在自选的本地文件夹。详情可回查原文件、出处和主色，增强版本可以另存，素材库也可以迁移。", "Keep your assets in a local folder you choose. Check the original, source, and palette in details, save enhancements separately, and move the vault when needed."],
    "在同一畫廊瀏覽多種媒體，按主色、標籤、分類或關鍵字找回。選中多件素材後，可以並排或交給 Agent。": ["在同一画廊浏览多种媒体，按主色、标签、分类或关键字找回。选中多件素材后，可以并排或交给 Agent。", "Browse different media in one gallery. Search by palette, tag, category, or keyword, then compare selected assets or hand them to an agent."],
    "Agent 可以補上分類、標籤與設計筆記。新素材可手動處理，也能按自訂數量或時間集中整理，再沿標籤回到對應畫面。": ["Agent 可以补上分类、标签与设计笔记。新素材可手动处理，也能按自定义数量或时间集中整理，再沿标签回到对应画面。", "Agents can add categories, tags, and design notes. Organize manually or batch new assets by count or time, then use the tags to find them."],
    "把參考排在同一張板上，對畫面插針、框選，或在影片圈一個時間區間。每個標記可以附上自己的問題。": ["把参考排在同一张板上，对画面插针、框选，或在视频圈一个时间区间。每个标记可以附上自己的问题。", "Arrange references on one board. Pin a point, draw a box, or select a video range and attach a question to each mark."],
    "影片詳情會顯示清楚的代表幀，點一下回到原片時間。要細看轉場、回彈或停頓，可以圈選區間，用更密集的取樣檢查。": ["视频详情会显示清楚的代表帧，点一下回到原片时间。要细看转场、回弹或停顿，可以圈选区间，用更密集的取样检查。", "Video details show representative frames that jump to the original timeline. Select a range and sample it more closely to review transitions, rebounds, or pauses."],
    "保存正文、素材順序、來源與修訂版本。把靜圖與字幕渲染成分鏡預演，也能把作品和引用素材一起匯出。": ["保存正文、素材顺序、来源与修订版本。把静态图与字幕渲染成分镜预演，也能把作品和引用素材一起导出。", "Save the text, asset order, sources, and revision. Render stills and subtitles as a storyboard or export the work with its reference assets."],
    "外部 Agent 透過 CLI 或 MCP 讀取同一座庫，找原圖、讀回討論串和目前修訂。外部回覆也能出現在桌面對話裡。": ["外部 Agent 通过 CLI 或 MCP 读取同一个库，找原图、读回讨论串和当前修订。外部回复也能出现在桌面对话里。", "External agents can use CLI or MCP to find originals and reopen the thread or current revision. Their replies can appear in the desktop conversation."],
    "跳到主要內容": ["跳到主要内容", "Skip to main content"],
    "網站導覽": ["网站导航", "Site navigation"],
    "操作展示": ["操作演示", "Demo"],
    "功能介紹": ["功能介绍", "Features"],
    "更新紀錄": ["更新记录", "Changelog"],
    "更新計畫": ["更新计划", "Planned updates"],
    "Harness 雙向輸出": ["Harness 双向输出", "Two-way Harness output"],
    "完善 Mnemo 與 Harness 的雙向輸出，支援 AI 在 Harness 中輸出圖片。": ["完善 Mnemo 与 Harness 的双向输出，支持 AI 在 Harness 中输出图片。", "Expand two-way output between Mnemo and Harness, with support for AI-generated images in Harness."],
    "載入效能": ["加载性能", "Loading performance"],
    "修正載入時的卡頓，讓畫面更順暢地回應操作。": ["修复加载时的卡顿，让界面更顺畅地响应操作。", "Fix stutter during loading so the interface stays responsive."],
    "倍速控制": ["倍速控件", "Playback speed control"],
    "調整倍速選單的介面，處理 1× 選項的隱性邊框。": ["优化倍速控件的界面，处理 1× 选项的隐性边框。", "Refine the playback speed control and address the unintended outline around the 1× option."],
    "瀑布流載入": ["瀑布流加载", "Gallery loading on scroll"],
    "向下捲動時按需載入更多素材，讓瀑布流更順暢地接續。": ["向下滚动时按需加载更多素材，让瀑布流更顺畅地接续。", "Load more assets as you scroll down so the masonry gallery continues smoothly."],
    "Agent 快速處理": ["Agent 快速处理", "Quick agent processing"],
    "每處理一件素材，就用短句氣泡回報結果。切換 Agent 時保留已處理素材的結果。": ["每处理一件素材，就用短句气泡播报结果。切换 Agent 时保留已处理素材的结果。", "Show a brief bubble for each completed asset and keep those results when switching agents."],
    "控件動畫": ["控件动画", "Control animations"],
    "提高所有控件動畫的幀率，讓介面過渡更流暢。": ["提高所有控件动画的帧率，让界面过渡更流畅。", "Increase the frame rate of control animations for smoother transitions."],
    "有建議或遇到問題，": ["有建议或遇到问题，", "To share feedback or report a bug, "],
    "歡迎提出 Issue。": ["欢迎提出 Issue。", "open an issue on GitHub."],
    "查看 GitHub 發布紀錄": ["查看 GitHub 发布记录", "View releases on GitHub"],
    "發布時間採用 UTC+8": ["发布时间采用 UTC+8", "Release times are UTC+8"],
    "啟動修復與影片採集": ["启动修复与视频采集", "Startup recovery and video capture"],
    "升級後能沿用有效的原素材庫，並留下舊設定的備份。Chromium 擴充升到 0.8.2，修正含引用影片時找錯主片的問題。這版也更新了素材預覽、關鍵幀與協作視圖。": ["升级后能沿用有效的原素材库，并留下旧设置的备份。Chromium 扩展升到 0.8.2，修复含引用视频时选错主视频的问题。本版还更新了素材预览、关键帧与协作视图。", "Upgrades keep using the original vault when it is accessible and back up the old settings. Chromium extension 0.8.2 fixes selection of the main video in posts with quoted clips. This release also updates previews, keyframes, and collaboration views."],
    "展示站": ["展示站", "Showcase"],
    "新版操作演示與功能介紹": ["新版操作演示与功能介绍", "New walkthrough and feature guides"],
    "用 Mnemo 的桌面布局和原創示例圖演示採集、Agent 分類和協作。完整流程有 21 步，另有 8 項功能介紹可以單獨查看。": ["用 Mnemo 的桌面布局和原创示例图演示采集、Agent 分类和协作。完整流程有 21 步，另有 8 项功能介绍可以单独查看。", "See capture, agent classification, and collaboration in Mnemo’s desktop layout with original demo artwork. Follow the 21-step walkthrough or open any of the eight feature guides."],
    "快捷 AI 與三語介面": ["快捷 AI 与三语界面", "AI shortcuts and three interface languages"],
    "長按 Mnemo 標誌就能下達整理或挑選素材的指令。設定改為雙欄，更新捲軸和托盤選單，並支援繁中、簡中與英文切換。": ["长按 Mnemo 标志就能下达整理或挑选素材的指令。设置改为双栏，更新滚动条和托盘菜单，并支持繁中、简中与英文切换。", "Hold the Mnemo logo to organize or select assets with AI. Settings use two columns, with updated scrollbars and a tray menu. The interface can switch between Traditional Chinese, Simplified Chinese, and English."],
    "首個 Windows 版本": ["首个 Windows 版本", "First Windows release"],
    "提供桌面畫廊、Agent CLI 和瀏覽器採集腳本。桌面和 CLI 共用同一座本機素材庫，也能從設定切換或搬移素材庫。": ["提供桌面画廊、Agent CLI 和浏览器采集脚本。桌面和 CLI 共用同一座本地素材库，也能从设置切换或迁移素材库。", "The first release includes the desktop gallery, agent CLI, and browser capture script. The desktop app and CLI share a local vault, which you can switch or move in settings."],
    "動畫章節": ["动画章节", "Demo chapters"],
    "播放動畫": ["播放动画", "Play animation"],
    "暫停動畫": ["暂停动画", "Pause animation"],
    "重播動畫": ["重播动画", "Replay animation"],
    "功能目錄": ["功能目录", "Feature index"],
    "採集": ["采集", "Capture"],
    "本機倉庫": ["本地素材库", "Local vault"],
    "畫廊與搜尋": ["画廊与搜索", "Gallery & search"],
    "Agent 整理": ["Agent 整理", "Agent organization"],
    "拼接板": ["拼接板", "Collage board"],
    "影片分析": ["视频分析", "Video analysis"],
    "作品與匯出": ["作品与导出", "Works & export"],
    "外部接手": ["外部接手", "Agent handoff"],
    "看到就收下": ["看到就收下", "Capture it where you find it"],
    "原檔留在你選的地方": ["原文件留在你选的地方", "Keep originals where you choose"],
    "增強版本": ["增强版本", "Enhanced version"],
    "從畫面找回素材": ["从画面找回素材", "Find a reference by how it looks"],
    "畫廊": ["画廊", "Gallery"],
    "讓 Agent 整理你收的東西": ["让 Agent 整理你收的东西", "Let your agent organize references"],
    "和 Agent 一起看這張板": ["和 Agent 一起看这张板", "Look at the same board together"],
    "找到影片裡值得看的瞬間": ["找到视频里值得看的瞬间", "Find the frames that matter"],
    "影片詳情": ["视频详情", "Video details"],
    "把討論留成能續編的作品": ["把讨论存成能继续编辑的作品", "Save the discussion as editable work"],
    "保存作品修訂": ["保存作品修订", "Save a revision"],
    "作品": ["作品", "Work"],
    "換個 Agent，接著做同一件事": ["换个 Agent，接着做同一件事", "Switch agents and pick up the work"],
    "前往 Agent 接入": ["前往 Agent 接入", "Go to Agent setup"],
    "Mnemo Design Vault｜Windows 本機設計素材庫": ["Mnemo Design Vault｜Windows 本地设计素材库", "Mnemo Design Vault | Windows Design Asset Manager"],
    "Agent 文件索引": ["Agent 文档索引", "Agent docs"],
    "Mnemo Agent 文件索引": ["Mnemo Agent 文档索引", "Mnemo Agent docs"],
    "無界抓": ["无界抓", "Capture"],
    "Agent 分類": ["Agent 分类", "Classify"],
    "Agent 協作": ["Agent 协作", "Collaborate"],
    "暗房": ["暗房", "Darkroom"],
    "紙白": ["纸白", "Light"],
    "Windows 本機設計素材庫": ["Windows 本地设计素材库", "Design asset manager for Windows"],
    "下載 Windows x64": ["下载 Windows x64", "Download Windows x64"],
    "Agent 接入": ["Agent 接入", "Agent setup"],
    "圖片": ["图片", "Images"],
    "影片": ["视频", "Video"],
    "音訊": ["音频", "Audio"],
    "文字": ["文字", "Text"],
    "網頁原圖": ["网页原图", "Web original"],
    "玻璃": ["玻璃", "Glass"],
    "來源": ["来源", "Source"],
    "分類": ["分类", "Category"],
    "標籤": ["标签", "Tags"],
    "設計筆記": ["设计笔记", "Design notes"],
    "外部 Agent": ["外部 Agent", "External Agent"],
    "確認收下": ["确认收下", "Save original"],
    "剪貼板": ["剪贴板", "Clipboard"],
    "接上你的 Agent。": ["接上你的 Agent。", "Connect your agent."],
    "在裝有 Mnemo 的 Windows 電腦上，把配置貼進 Codex、Claude Code 或 Antigravity。想先檢查連線，可以直接貼到 PowerShell。": ["在装有 Mnemo 的 Windows 电脑上，把配置粘贴到 Codex、Claude Code 或 Antigravity。想先检查连接，可以直接粘贴到 PowerShell。", "On the Windows PC running Mnemo, paste the setup into Codex, Claude Code, or Antigravity. Run the PowerShell check to test the connection first."],
    "Agent 接入指南": ["Agent 接入指南", "Agent quickstart"],
    "複製 Agent 配置": ["复制 Agent 配置", "Copy Agent setup"],
    "複製 PowerShell 檢查": ["复制 PowerShell 检查", "Copy PowerShell check"],
    "指定本機路徑": ["指定本地路径", "Set local paths"],
    "mnemo.exe 路徑": ["mnemo.exe 路径", "mnemo.exe path"],
    "素材庫路徑": ["素材库路径", "Vault path"],
    "留空會從 PATH 或安裝目錄尋找 CLI，並使用目前設定的素材庫。": ["留空会从 PATH 或安装目录查找 CLI，并使用当前设置的素材库。", "Leave blank to find the CLI on PATH or in the install folder and use the configured vault."],
    "預覽要複製的內容": ["预览要复制的内容", "Preview what you'll copy"],
    "Agent 配置": ["Agent 配置", "Agent setup"],
    "PowerShell 檢查": ["PowerShell 检查", "PowerShell check"],
    "冷色": ["冷色", "Cool palette"],
    "請協助我接入這台 Windows 上已安裝的 Mnemo Design Vault。我會指定要操作的素材。": ["请协助我接入这台 Windows 上已安装的 Mnemo Design Vault。我会指定要操作的素材。", "Connect to Mnemo Design Vault installed on this Windows PC. I will tell you which assets to work with."],
    "使用我指定的 mnemo.exe。": ["使用我指定的 mnemo.exe。", "Use the mnemo.exe executable I specified."],
    "先從 PATH 或 Mnemo 安裝目錄尋找 mnemo.exe。若命令不在 PATH，以下命令請代入本機執行檔的完整路徑。": ["先从 PATH 或 Mnemo 安装目录查找 mnemo.exe。若命令不在 PATH，以下命令请使用本地可执行文件的完整路径。", "Find mnemo.exe on PATH or in the Mnemo installation folder. If it is not on PATH, use its full path in the commands below."],
    "指定素材庫是 {vault}。": ["指定素材库是 {vault}。", "The requested vault is {vault}."],
    "未指定時，依序查 MNEMO_VAULT_DIR、桌面選定的素材庫和預設庫。找不到既有庫時，請向我確認路徑。": ["未指定时，依次检查 MNEMO_VAULT_DIR、桌面选定的素材库和默认库。找不到已有素材库时，请向我确认路径。", "If I omit the path, check MNEMO_VAULT_DIR, the vault selected in the desktop app, and the default vault, in that order. Ask me for the path if you cannot find an existing vault."],
    "先在本機執行這兩個檢查，確認素材庫可用並回報簡要結果：": ["先在本地执行以下两项检查，确认素材库可用并汇报简要结果：", "Run these two checks locally and report whether the vault is available:"],
    "後續依目前 CLI 的 schema 使用 list、search、get 或 export-path。解析程序退出碼和 JSON status。": ["后续依当前 CLI 的 schema 使用 list、search、get 或 export-path。解析程序退出码和 JSON status。", "For later requests, use list, search, get, or export-path as defined in the current CLI schema. Check the exit code and JSON status."],
    "以我的操作指示決定是否寫入。編輯前讀取最新 revision；同一筆寫入重試時沿用相同 request ID 與參數。": ["按我的操作指示决定是否写入。编辑前读取最新 revision；同一笔写入重试时沿用相同的 request ID 与参数。", "Follow my instructions for writes. Read the latest revision before editing. Retry the same write with the same request ID and arguments."],
    "接入指南": ["接入指南", "Setup guide"],
    "檢查已安裝的 Mnemo CLI 與既有素材庫": ["检查已安装的 Mnemo CLI 与已有素材库", "Check the installed Mnemo CLI and existing vault"],
    "找不到 mnemo.exe。請在展示頁指定 CLI 路徑，或從 Mnemo 安裝目錄執行。": ["找不到 mnemo.exe。请在展示页指定 CLI 路径，或从 Mnemo 安装目录运行。", "mnemo.exe could not be found. Set its path on the showcase or run the check from the Mnemo install folder."],
    "找不到既有素材庫。請在展示頁指定含 vault.json 的資料夾。": ["找不到已有素材库。请在展示页指定含 vault.json 的文件夹。", "No existing vault was found. Set a folder containing vault.json on the showcase."],
    "讀不到桌面選定的素材庫。請在展示頁指定素材庫路徑。": ["无法读取桌面选定的素材库。请在展示页指定素材库路径。", "Could not read the vault selected in the desktop app. Set the vault path on the showcase."],
    "讀取 CLI schema 失敗。": ["读取 CLI schema 失败。", "Could not read the CLI schema."],
    "無法檢查素材庫。": ["无法检查素材库。", "Could not check the vault."],
    "已複製{label}。": ["已复制{label}。", "Copied {label}."],
    "已選取{label}，請用系統的複製指令。": ["已选中{label}，请使用系统的复制命令。", "{label} selected. Use your system’s Copy command."],
    "透過原創素材與模擬動畫，了解 Mnemo 如何收集設計素材、讓 Agent 整理，並在同一張板上協作。": ["通过原创素材与模拟动画，了解 Mnemo 如何收集设计素材、让 Agent 整理，并在同一张板上协作。", "See how Mnemo captures, organizes, and shares references through original sample assets and simulated interactions."],
    "看操作演示": ["看操作演示", "Watch the demo"],
    "視覺協作 · 模擬演示": ["视觉协作 · 模拟演示", "Visual collaboration · Simulation"],
    "自製素材《海岸觀測站》": ["自制素材《海岸观测站》", "Original sample artwork: Coastal Observatory"],
    "沿用 Mnemo 桌面布局，以原創素材模擬三段操作。": ["沿用 Mnemo 桌面布局，以原创素材模拟三段操作。", "Three simulated workflows using the Mnemo desktop layout and original sample assets."],
    "放大演示": ["放大演示", "Enlarge demo"],
    "關閉預覽": ["关闭预览", "Close preview"],
    "《潮汐之光》的圖像、素材資料和對話均為原創演示內容。操作以 Mnemo 的桌面布局模擬。": ["《潮汐之光》的图像、素材资料和对话均为原创演示内容。操作按 Mnemo 的桌面布局模拟。", "Tidal Light uses original sample images, metadata, and conversations. Interactions are simulated using the Mnemo desktop layout."],
  };

  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  let locale = "en";
  for (const preference of preferences) {
    if (!preference) continue;
    try {
      const language = new Intl.Locale(preference);
      if (language.language === "en") break;
      if (language.language === "zh") {
        locale = language.maximize().script === "Hant" ? "zh-Hant" : "zh-Hans";
        break;
      }
    } catch {
      // Ignore invalid entries in the browser's preference list.
    }
  }

  function text(source, values) {
    const entry = Object.hasOwn(translations, source) ? translations[source] : undefined;
    const translated = entry && locale !== "zh-Hant" ? entry[locale === "zh-Hans" ? 0 : 1] : source;
    return values ? translated.replace(/\{(\w+)\}/g, (placeholder, name) => values[name] ?? placeholder) : translated;
  }

  document.documentElement.lang = locale;
  if (locale !== "zh-Hant") {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.parentElement?.closest("script, style, noscript, textarea")) continue;
      const source = node.textContent.trim();
      const translated = text(source);
      if (translated !== source) node.textContent = node.textContent.replace(source, () => translated);
    }
    for (const attribute of ["aria-label", "title", "placeholder", "alt", "content"]) {
      for (const element of document.querySelectorAll("[" + attribute + "]")) {
        const source = element.getAttribute(attribute);
        const translated = text(source);
        if (translated !== source) element.setAttribute(attribute, translated);
      }
    }
  }
  return text;
})();
