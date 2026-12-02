// SPDX-License-Identifier: MPL-2.0
"use strict";

const mnemoText = (() => {
  // Each entry uses the site's Traditional Chinese text and its Simplified Chinese and English equivalents.
  const translations = {
    "Mnemo Design Vault 是用 Rust 原生編譯的 Windows 本機設計素材庫，支援無界抓、AI 素材分類，以及 Codex、Claude Code 和 Antigravity 的 Agent CLI。": ["Mnemo Design Vault 是用 Rust 原生编译的 Windows 本地设计素材库，支持无界抓、AI 素材分类，以及 Codex、Claude Code 和 Antigravity 的 Agent CLI。", "Mnemo Design Vault is a native Rust asset manager for Windows, with browser capture, AI classification, and an Agent CLI for Codex, Claude Code, and Antigravity."],
    "Mnemo Design Vault｜Windows 本機設計素材庫": ["Mnemo Design Vault｜Windows 本地设计素材库", "Mnemo Design Vault | Windows Design Asset Manager"],
    "看無界抓與 Agent 協作的操作展示，複製指令接上本機素材庫。": ["观看无界抓与 Agent 协作演示，复制指令接入本地素材库。", "See how capture and Agent collaboration work, then copy the setup for your local vault."],
    "Mnemo Design Vault｜操作展示與 Agent 接入": ["Mnemo Design Vault｜操作演示与 Agent 接入", "Mnemo Design Vault | Demo and Agent Setup"],
    "Agent 文件索引": ["Agent 文档索引", "Agent docs"],
    "Mnemo Agent 文件索引": ["Mnemo Agent 文档索引", "Mnemo Agent docs"],
    "跳到操作展示": ["跳到操作演示", "Skip to the demo"],
    "核心功能": ["核心功能", "Core features"],
    "無界抓": ["无界抓", "Capture"],
    "Agent 分類": ["Agent 分类", "Classify"],
    "Agent 協作": ["Agent 协作", "Collaborate"],
    "暗房": ["暗房", "Darkroom"],
    "紙白": ["纸白", "Light"],
    "切換暗房": ["切换暗房", "Switch to dark mode"],
    "切換紙白": ["切换纸白", "Switch to light mode"],
    "Windows 本機設計素材庫": ["Windows 本地设计素材库", "Design asset manager for Windows"],
    "看到就抓。": ["看到就抓。", "See it. Capture it."],
    "讓 Agent 接手。": ["让 Agent 接手。", "Hand it to your agent."],
    "從正在看的畫面收下靈感，讓 Agent 分類，再從你的工作台找回同一份原檔。": ["从正在看的画面收下灵感，让 Agent 分类，再从你的工作台找回同一份原文件。", "Capture inspiration where you find it, let an agent organize it, then find the original in your workspace."],
    "下載 Windows x64": ["下载 Windows x64", "Download Windows x64"],
    "向下看操作": ["向下看演示", "Watch the demo"],
    "Agent 接入": ["Agent 接入", "Agent setup"],
    "Mnemo 操作展示": ["Mnemo 操作演示", "Mnemo demo"],
    "玻璃球從網頁收下原圖，素材進到 Mnemo，由 Agent 分類，再交給外部 Agent 使用。": ["玻璃球从网页收下原图，素材进入 Mnemo，由 Agent 分类，再交给外部 Agent 使用。", "The glass orb captures an original image from the browser. Mnemo classifies it and makes it available to external agents."],
    "搜尋標題、作者或標籤⋯": ["搜索标题、作者或标签⋯", "Search titles, creators, or tags…"],
    "色彩・分類": ["色彩・分类", "Color · Category"],
    "全部": ["全部", "All"],
    "圖片": ["图片", "Images"],
    "影片": ["视频", "Video"],
    "音訊": ["音频", "Audio"],
    "文字": ["文字", "Text"],
    "SIGNAL 海報": ["SIGNAL 海报", "SIGNAL Poster"],
    "網頁原圖": ["网页原图", "Web original"],
    "拱廊研究": ["拱廊研究", "Arcade Study"],
    "光影・建築": ["光影・建筑", "Light · Architecture"],
    "折射曲面": ["折射曲面", "Refractive Forms"],
    "玻璃": ["玻璃", "Glass"],
    "銀鉻三葉結": ["银铬三叶结", "Chrome Trefoil"],
    "用有節奏的留白區分展覽文案與作品圖。": ["用有节奏的留白区分展览文案与作品图。", "Use rhythmic spacing to separate exhibition copy from artwork."],
    "展覽版式筆記": ["展览版式笔记", "Exhibition Layout Notes"],
    "系統內錄": ["系统内录", "Desktop Audio"],
    "沙丘稜線": ["沙丘棱线", "Dune Ridge"],
    "地景・光影": ["地景・光影", "Landscape · Light"],
    "葉片細節": ["叶片细节", "Leaf Detail"],
    "植物・紋理": ["植物・纹理", "Plant · Texture"],
    "專案標籤": ["项目标签", "Project tag"],
    "展覽提案": ["展览提案", "Exhibition Proposal"],
    "設計參考頁": ["设计参考页", "Design Reference"],
    "主視覺以高反差字型、縱向分欄排版，再加入重複的幾何線條。": ["主视觉以高反差字体、纵向分栏排版，再加入重复的几何线条。", "Build the key visual with high-contrast type, vertical columns, and repeated geometric lines."],
    "平面設計": ["平面设计", "Graphic design"],
    "設計研究 · 原始圖檔": ["设计研究 · 原图文件", "Design study · Original"],
    "搜尋素材⋯": ["搜索素材⋯", "Search assets…"],
    "來源原圖": ["来源原图", "Original image"],
    "來源": ["来源", "Source"],
    "標題、標籤與設計筆記": ["标题、标签与设计笔记", "Title, tags, and notes"],
    "分類": ["分类", "Category"],
    "標籤": ["标签", "Tags"],
    "設計筆記": ["设计笔记", "Design notes"],
    "尚未分類": ["尚未分类", "Uncategorized"],
    "等待整理": ["等待整理", "Waiting to organize"],
    "內建 Agent 協作窗": ["内置 Agent 协作窗口", "Agent Handoff"],
    "一鍵複製給外部 AI 的接入提示詞": ["一键复制给外部 AI 的接入提示词", "Copy setup for an external agent"],
    "設定與模型": ["设置与模型", "Settings & Models"],
    "Agent 自動分類與打標節奏": ["Agent 自动分类与打标签的时机", "When the agent classifies new assets"],
    "僅手動觸發整理": ["仅手动触发整理", "Organize manually"],
    "入庫馬上整理": ["入库立即整理", "Organize on import"],
    "外部 Agent": ["外部 Agent", "External Agent"],
    "把剛收的素材加上「展覽提案」標籤。": ["把刚收的素材加上「展览提案」标签。", "Tag the asset we just saved as “Exhibition Proposal.”"],
    "以分類與標籤查找素材": ["按分类与标签查找素材", "Search by category and tag"],
    "已找到": ["已找到", "Found"],
    "取得素材原檔路徑": ["获取素材原文件路径", "Get the original file path"],
    "已讀取": ["已读取", "Read"],
    "tag --add 展覽提案": ["tag --add 展览提案", "tag --add \"Exhibition Proposal\""],
    "以同一個素材 ID 寫回標籤": ["用同一个素材 ID 写回标签", "Write the tag to the same asset ID"],
    "已寫回": ["已写回", "Saved"],
    "原圖已鎖定": ["原图已锁定", "Original located"],
    "確認收下": ["确认收下", "Save original"],
    "已收進 Mnemo": ["已收进 Mnemo", "Saved to Mnemo"],
    "減少動態": ["减少动态效果", "Reduce motion"],
    "恢復動態": ["恢复动态效果", "Restore motion"],
    "在作品頁找到想收藏的圖，讓玻璃球跟著游標。": ["在作品页找到想收藏的图，让玻璃球跟着光标。", "Find an image you want to keep and move the glass orb toward it."],
    "換個來源試試。": ["换个来源试试。", "Try another source."],
    "選一種來源重看採集。接著往下滑，分類和協作會沿用你選的素材。": ["选择一种来源重看采集。接着往下滑，分类与协作会沿用你选的素材。", "Choose a source to replay capture. Keep scrolling to see how agents work with that same asset."],
    "切換示範來源": ["切换演示来源", "Choose a demo source"],
    "影片連結": ["视频链接", "Video link"],
    "系統聲音": ["系统声音", "Desktop audio"],
    "剪貼板": ["剪贴板", "Clipboard"],
    "本機檔案": ["本地文件", "Local file"],
    "查看 Agent 協作指令": ["查看 Agent 协作指令", "View Agent commands"],
    "桌面程式特性": ["桌面程序特性", "Desktop features"],
    "Rust 原生編譯": ["Rust 原生编译", "Native Rust"],
    "桌面畫廊和 CLI 都編譯成 Windows 原生執行檔。": ["桌面画廊和 CLI 都编译为 Windows 原生可执行文件。", "The gallery and CLI both run as native Windows executables."],
    "輕量執行": ["轻量运行", "Lightweight"],
    "CLI 可獨立開庫。腳本可直接搜尋素材、取得原檔。": ["CLI 可独立打开素材库。脚本可直接搜索素材、获取原文件。", "The standalone CLI lets scripts find and retrieve originals directly."],
    "快速瀏覽與搜尋": ["快速浏览与搜索", "Fast browsing and search"],
    "畫廊用 GPU 渲染縮圖，搜尋走本機索引。": ["画廊使用 GPU 渲染缩略图，搜索使用本地索引。", "GPU-rendered thumbnails and an on-device search index."],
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
    "感謝你使用我們的工具，這是我們的榮幸。": ["感谢你使用我们的工具，这是我们的荣幸。", "Thank you for using our tool. It’s an honor."],

    "設計研究・原始圖檔": ["设计研究・原图文件", "Design study · Original"],
    "網頁原圖・960 × 1040": ["网页原图・960 × 1040", "Web original · 960 × 1040"],
    "已鎖定來源原圖": ["已锁定来源原图", "Original located"],
    "讀取圖像縮圖與主色票": ["读取图像缩略图与主色板", "Read the image thumbnail and dominant colors."],
    "平面設計／海報排版": ["平面设计／海报排版", "Graphic Design / Poster Layout"],
    "粗體字型": ["粗体字体", "Bold type"],
    "高反差": ["高反差", "High contrast"],
    "幾何版式": ["几何版式", "Geometric layout"],
    "粗黑字、朱紅色底與連續波形。可用來找展覽主視覺的排版參考。": ["粗黑字、朱红色底与连续波形。可用于查找展览主视觉的排版参考。", "Bold black type, a vermilion background, and repeating waves. A layout reference for an exhibition's key visual."],
    "在已配對的 X 或 Pixiv 作品頁，找到想收藏的圖。": ["在已配对的 X 或 Pixiv 作品页，找到想收藏的图。", "Find an image to save on X or Pixiv after pairing the browser."],
    "按住浮球，拖到要收藏的海報上。": ["按住浮球，拖到要收藏的海报上。", "Hold the orb and drag it onto the poster."],
    "玻璃球鎖定原圖後，按「確認收下」。": ["玻璃球锁定原图后，点击「确认收下」。", "Once the orb finds the original, click Save original."],
    "原圖和可取得的來源資訊一起入庫。": ["原图和可获取的来源信息一起入库。", "Mnemo saves the original with available source details."],
    "Phase Loop 動態短片": ["Phase Loop 动态短片", "Phase Loop Clip"],
    "影片作品頁": ["视频作品页", "Video Project"],
    "動態設計": ["动态设计", "Motion design"],
    "影片連結・00:06": ["视频链接・00:06", "Video link · 00:06"],
    "影片・00:06": ["视频・00:06", "Video · 00:06"],
    "貼連結收影片": ["粘贴链接收视频", "Capture video link"],
    "下載並入庫": ["下载并入库", "Download & save"],
    "讀取影片關鍵幀與主色票": ["读取视频关键帧与主色板", "Read keyframes and dominant colors."],
    "動態參考／轉場與節奏": ["动态参考／转场与节奏", "Motion References / Transitions"],
    "循環動態": ["循环动画", "Seamless loop"],
    "同心圓": ["同心圆", "Concentric rings"],
    "冷色": ["冷色", "Cool palette"],
    "同心圓在藍色背景上循環變形，可按動態或構圖找回。": ["同心圆在蓝色背景上循环变形，可按动态或构图找回。", "Concentric rings morph over blue. Find this reference by motion or composition."],
    "複製影片的作品頁網址。": ["复制视频作品页的链接。", "Copy the link to the video page."],
    "點玻璃球，選「貼連結收影片」。": ["点击玻璃球，选择「粘贴链接收视频」。", "Click the orb and choose Capture video link."],
    "貼上作品網址，用已設定的下載器收影片。": ["粘贴作品链接，用已设置的下载器收视频。", "Paste the URL to capture the video with your configured downloader."],
    "下載完成後，影片原檔會進入素材庫。": ["下载完成后，视频原文件会进入素材库。", "The finished download appears in your vault."],
    "桌面正在播放": ["桌面正在播放", "Now Playing"],
    "Windows / 系統音訊": ["Windows / 系统音频", "Windows / Desktop audio"],
    "聲音靈感": ["声音灵感", "Sound inspiration"],
    "桌面正在播放的聲音": ["桌面正在播放的声音", "Audio playing on the desktop"],
    "音訊・系統內錄": ["音频・系统内录", "Audio · Desktop recording"],
    "聽歌直錄": ["系统音频录制", "Record desktop audio"],
    "停止並入庫": ["停止并入库", "Stop & save"],
    "讀取音訊中繼資料與已有文字線索": ["读取音频元数据与已有文字线索", "Read audio metadata and available text."],
    "聲音靈感／氛圍配樂": ["声音灵感／氛围配乐", "Sound Inspiration / Atmosphere"],
    "氛圍": ["氛围", "Atmosphere"],
    "節奏": ["节奏", "Rhythm"],
    "聲音參考": ["声音参考", "Audio reference"],
    "示範按中繼資料與文字線索歸入氛圍參考。": ["演示按元数据与文字线索归入氛围参考。", "The demo uses metadata and text to classify this as an atmosphere reference."],
    "在 Windows 播放一段你想保存的聲音。": ["在 Windows 播放一段你想保存的声音。", "Play the audio you want to keep."],
    "點玻璃球，在快捷選單開啟「聽歌直錄」。": ["点击玻璃球，在快捷菜单开启「系统音频录制」。", "Click the orb and choose Record desktop audio."],
    "球內波形顯示正在錄音。按「停止並入庫」。": ["球内波形显示正在录音。点击「停止并入库」。", "The orb's waveform shows the recording. Click Stop & save."],
    "錄音變成同一座庫裡的一張音訊卡。": ["录音变成同一个素材库里的一张音频卡片。", "The recording appears as an audio card in the vault."],
    "Windows / 剪貼板": ["Windows / 剪贴板", "Windows / Clipboard"],
    "設計文案": ["设计文案", "Design copy"],
    "已複製的文字片段": ["已复制的文字片段", "Copied text"],
    "文字・剪貼板": ["文字・剪贴板", "Text · Clipboard"],
    "剪貼板收集": ["剪贴板收集", "Capture clipboard"],
    "收下文字": ["收下文字", "Save text"],
    "讀取筆記內容": ["读取笔记内容", "Read the note."],
    "版式筆記": ["版式笔记", "Layout notes"],
    "字型": ["字体", "Typography"],
    "以高反差字型和縱向分欄建立主視覺。": ["以高反差字体和纵向分栏建立主视觉。", "Build the key visual with high-contrast type and vertical columns."],
    "在任何視窗複製一段想保留的文字。": ["在任意窗口复制一段想保留的文字。", "Copy a piece of text you want to keep."],
    "點玻璃球開啟快捷選單。": ["点击玻璃球打开快捷菜单。", "Click the orb to open its menu."],
    "選「剪貼板收集」，也可使用已設定的全域快捷鍵。": ["选择「剪贴板收集」，也可使用已设置的全局快捷键。", "Choose Capture clipboard or use your configured global shortcut."],
    "文字存成素材卡，可搜尋、加標籤。": ["文字保存为素材卡片，可搜索、加标签。", "The note becomes a searchable asset you can tag."],
    "檔案總管": ["文件资源管理器", "File Explorer"],
    "本機資料夾 / chrome-knot.webp": ["本地文件夹 / chrome-knot.webp", "Local folder / chrome-knot.webp"],
    "本機檔案・960 × 1040": ["本地文件・960 × 1040", "Local file · 960 × 1040"],
    "拖放檔案": ["拖放文件", "Drop file"],
    "鬆手入庫": ["松手入库", "Release to save"],
    "材質光影／金屬與粒子": ["材质光影／金属与粒子", "Materials & Light / Metal"],
    "銀鉻": ["银铬", "Chrome"],
    "高光": ["高光", "Highlights"],
    "立體造型": ["立体造型", "3D form"],
    "棚燈在拋光表面形成強高光。可從金屬材質分類找回。": ["棚灯在抛光表面形成强高光。可从金属材质分类找回。", "Studio lights create bright highlights on the polished surface. Find it under Metal."],
    "打開有素材的資料夾。": ["打开装有素材的文件夹。", "Open a folder containing an asset."],
    "拖住原始檔，移到懸浮玻璃球。": ["拖住原文件，移到悬浮玻璃球。", "Drag the original file onto the floating orb."],
    "放開檔案就會開始入庫。": ["松开文件就会开始入库。", "Drop the file to start importing it."],
    "原始檔保存在 Mnemo 的本機素材庫。": ["原文件保存在 Mnemo 的本地素材库。", "The original is saved in your local Mnemo vault."],
    "回到 Mnemo，打開剛入庫的素材。": ["回到 Mnemo，打开刚入库的素材。", "Return to Mnemo and open the asset you just saved."],
    "配置模型後，在「設定與模型」選「入庫馬上整理」。": ["配置模型后，在「设置与模型」选择「入库立即整理」。", "After configuring a model, choose Organize on import in Settings & Models."],
    "分類路徑、標籤與設計筆記寫回這件素材。": ["分类路径、标签与设计笔记写回该素材。", "The agent saves the category, tags, and design notes to this asset."],
    "在內建協作窗複製接入提示詞，交給外部 Agent。": ["在内置协作窗口复制接入提示词，交给外部 Agent。", "Copy the setup from Agent Handoff and give it to an external agent."],
    "請外部 Agent 把這件素材加入「展覽提案」。": ["请外部 Agent 把这件素材加入「展览提案」。", "Ask the external agent to file this asset under Exhibition Proposal."],
    "Codex 依分類和標籤查到素材。": ["Codex 按分类和标签找到素材。", "Codex finds the asset by category and tag."],
    "沿用同一個素材 ID，取得本機原檔路徑。": ["使用同一个素材 ID，获取本地原文件路径。", "Use the same asset ID to retrieve the local original."],
    "Claude 用同一個素材 ID 寫回「展覽提案」標籤。": ["Claude 用同一个素材 ID 写回「展览提案」标签。", "Claude uses that asset ID to add the Exhibition Proposal tag."],
    "回到桌面畫廊，按「展覽提案」找回它。": ["回到桌面画廊，按「展览提案」找回它。", "Back in the gallery, use the Exhibition Proposal tag to find it."],
    "取得「{title}」的本機原檔": ["获取「{title}」的本地原文件", "Get the original of “{title}”"],
    "正在分類…": ["正在分类…", "Classifying…"],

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
    "已選取{label}，請用系統的複製指令。": ["已选中{label}，请使用系统的复制命令。", "{label} selected. Use your system’s Copy command."]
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
