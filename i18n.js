// SPDX-License-Identifier: MPL-2.0
"use strict";

const mnemoText = (() => {
  // Each entry uses the site's Traditional Chinese text and its Simplified Chinese and English equivalents.
  const translations = {
    "播放完整流程": ["播放完整流程", "Play the full walkthrough"],
    "收下素材，": ["收下素材，", "Collect references."],
    "一起做作品。": ["一起做作品。", "Make work together."],
    "把圖像、影片與聲音收進本機素材庫，在協作台指著參考與 Agent 討論，也能開啟作品、編輯並儲存新版。": ["把图像、视频和声音收进本地素材库，在协作台指着参考与 Agent 讨论，也能打开作品、编辑并保存新版。", "Collect images, video, and sound in a local vault. Discuss marked references with an agent, or open an existing work, edit it, and save a new revision."],
    "從收進來，到做下去。": ["从收进来，到做下去。", "From capture to collaboration"],
    "鎖定網頁原圖": ["锁定网页原图", "Lock onto the web image"],
    "浮球命中目標後，桌面顯示可收藏的素材與確認按鈕。": ["浮球命中目标后，桌面显示可收藏的素材与确认按钮。", "After the orb finds the target, Mnemo shows the asset and asks you to confirm."],
    "以 Windows v0.1.2 為準。瀏覽器採集需要配對擴充；內建 Agent 與轉寫需先完成相應設定。": ["以 Windows v0.1.2 为准。浏览器采集需要配对扩展。内置 Agent 和转写需先完成相应设置。", "Based on Windows v0.1.2. Pair the browser extension for web capture and configure the built-in agent or transcription before use."],
    "配對 Chromium 擴充後，可從支援的網頁收集媒體。也能拖放本機檔案、從剪貼簿直接收下文字，或內錄 Windows 播放的聲音。": ["配对 Chromium 扩展后，可从受支持的网页采集媒体。也能拖放本地文件、从剪贴板直接收下文字，或内录 Windows 播放的声音。", "Pair the Chromium extension to capture media from supported pages. You can also drag in local files, save clipboard text directly, or record audio playing on Windows."],
    "素材存在你選的本機資料夾。詳情可查看檔案規格及已保存的來源，設定中可以切換既有倉庫或搬移倉庫。": ["素材保存在你选的本地文件夹。详情可查看文件规格及已保存的来源，设置中可以切换现有素材库或迁移素材库。", "Assets live in a local folder you choose. View file details and saved sources, or switch to another vault or move it in settings."],
    "在同一畫廊瀏覽多種媒體，按主色、標籤、分類或關鍵字找回。選中多件素材後，可以並排或交給 Agent。": ["在同一画廊浏览多种媒体，按主色、标签、分类或关键字找回。选中多件素材后，可以并排或交给 Agent。", "Browse different media in one gallery. Search by palette, tag, category, or keyword, then compare selected assets or hand them to an agent."],
    "設定整理模型後，可對原圖手動發起整理，並查看寫回的分類、標籤與筆記。設定頁也提供批次整理的觸發條件。": ["设置整理模型后，可对原图手动发起整理，并查看写回的分类、标签与笔记。设置页也提供批量整理的触发条件。", "Configure an organization model to organize an image and see the resulting category, tags, and notes. Settings also offers batch triggers."],
    "把選中的素材帶入協作視窗，可在圖片上插針或框選，再用文字指出要討論的位置。選中影片時可指定時間區間。": ["把选中的素材带入协作窗口，可在图片上插针或框选，再用文字指出要讨论的位置。选中视频时可指定时间区间。", "Bring selected assets into the collaboration workspace. Pin or box part of an image and describe what you want to discuss. For videos, select a time range."],
    "從影片詳情的代表幀跳回原片時間。協作台的「動效分析」會列出編號取樣時間點，可以逐項跳轉。": ["从视频详情里的代表帧跳回原片时间。协作台的「动效分析」会列出编号采样时间点，可以逐项跳转。", "Use representative frames in video details to jump to their original timestamps. The workspace’s Motion analysis mode lists numbered sample times you can seek to."],
    "在協作台開啟已有作品，修改標題或正文，再儲存為新版。作品保留既有素材與引用來源。": ["在协作台打开已有作品，修改标题或正文，再保存为新版。作品保留已有素材与引用来源。", "Open an existing work in the collaboration workspace, edit its title or text, and save a new revision. Its assets and sources are retained."],
    "打開協作台的 Harness 分頁，可複製交接資料或 CLI 提示。已接入的外部工具可透過 CLI 或 MCP 查詢同一座素材庫。": ["打开协作台的 Harness 页签，可复制交接数据或 CLI 提示。已接入的外部工具可通过 CLI 或 MCP 查询同一座素材库。", "Copy handoff data or CLI instructions from the Harness tab. Connected external tools can query the same local vault through the CLI or MCP."],
    "跳到主要內容": ["跳到主要内容", "Skip to main content"],
    "網站導覽": ["网站导航", "Site navigation"],
    "本站仍在打磨，終版以實際發布為準。": ["本站仍在打磨，终版以实际发布为准。", "Site in progress. See the final release."],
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
    "展示站改用原創示例，提供採集、Agent 分類與協作的分段動畫，也能單獨查看各項功能。": ["展示站改用原创示例，提供采集、Agent 分类与协作的分段动画，也能单独查看各项功能。", "The showcase uses original examples in separate walkthroughs for capture, classification, and collaboration, with individual feature guides."],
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
    "作品編輯": ["作品编辑", "Work editing"],
    "Harness 交接": ["Harness 交接", "Harness handoff"],
    "看到就收下": ["看到就收下", "Capture it where you find it"],
    "原檔留在你選的地方": ["原文件留在你选的地方", "Keep originals where you choose"],
    "增強版本": ["增强版本", "Enhanced version"],
    "從畫面找回素材": ["从画面找回素材", "Find a reference by how it looks"],
    "畫廊": ["画廊", "Gallery"],
    "讓 Agent 整理你收的東西": ["让 Agent 整理你收的东西", "Let your agent organize references"],
    "和 Agent 一起看這張板": ["和 Agent 一起看这张板", "Look at the same board together"],
    "找到影片裡值得看的瞬間": ["找到视频里值得看的瞬间", "Find the frames that matter"],
    "影片詳情": ["视频详情", "Video details"],
    "編輯作品並儲存新版": ["编辑作品并保存新版", "Edit a work and save a new revision"],
    "保存作品修訂": ["保存作品修订", "Save a revision"],
    "作品": ["作品", "Work"],
    "在 Harness 複製交接資料": ["在 Harness 复制交接数据", "Copy handoff data in Harness"],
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
    "透過原創示例了解 Mnemo Windows 版的網頁採集、素材庫、Agent 整理與協作。": ["通过原创示例了解 Mnemo Windows 版的网页采集、素材库、Agent 整理与协作。", "See how Mnemo for Windows handles web capture, local vaults, agent organization, and collaboration, using original examples."],
    "看操作演示": ["看操作演示", "Watch the demo"],
    "視覺協作 · 模擬演示": ["视觉协作 · 模拟演示", "Visual collaboration · Simulation"],
    "自製素材《海岸觀測站》": ["自制素材《海岸观测站》", "Original sample artwork: Coastal Observatory"],
    "依照 Windows v0.1.2 的操作流程，以原創素材和簡化介面示意。": ["按 Windows v0.1.2 的操作流程，用原创素材和简化界面演示。", "Windows v0.1.2 workflows illustrated with original examples and a simplified interface."],
    "放大演示": ["放大演示", "Enlarge demo"],
    "關閉預覽": ["关闭预览", "Close preview"],
    "《潮汐之光》的圖像、素材資料和對話均為原創演示內容。介面為 Windows v0.1.2 操作示意。": ["《潮汐之光》的图像、素材资料和对话均为原创演示内容。界面为 Windows v0.1.2 操作示意。", "Tidal Light uses original sample images, metadata, and dialogue. The interface illustrates Windows v0.1.2 workflows."],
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
