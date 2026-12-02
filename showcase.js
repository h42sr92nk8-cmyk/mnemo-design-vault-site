"use strict";

const $ = id => document.getElementById(id);
const duration = 19.6;
const world = $("world");
const theater = $("theater");
const tour = $("film");
const tourPin = $("tour-pin");
const film = $("source-film");
const media = matchMedia("(prefers-reduced-motion: reduce)");
const projectTag = mnemoText("展覽提案");

const assets = {
  image: {
    title: "SIGNAL 海報", file: "signal.webp", symbol: "", tint: "#f45137",
    windowTitle: "設計參考頁", location: "studio.example / signal", origin: "平面設計",
    sourceDetail: "設計研究・原始圖檔", provenance: "網頁原圖・960 × 1040",
    popover: "已鎖定來源原圖", confirm: "確認收下", evidence: "讀取圖像縮圖與主色票",
    category: "平面設計／海報排版", tags: ["粗體字型", "高反差", "幾何版式"],
    note: "粗黑字、朱紅色底與連續波形。可用來找展覽主視覺的排版參考。",
    start: "在已配對的 X 或 Pixiv 作品頁，找到想收藏的圖。", gesture: "按住浮球，拖到要收藏的海報上。",
    ready: "玻璃球鎖定原圖後，按「確認收下」。", done: "原圖和可取得的來源資訊一起入庫。"
  },
  video: {
    title: "Phase Loop 動態短片", file: "phase-poster.webp", symbol: "", tint: "#527fea",
    windowTitle: "影片作品頁", location: "studio.example / phase-loop", origin: "動態設計",
    sourceDetail: "影片連結・00:06", provenance: "影片・00:06",
    popover: "貼連結收影片", confirm: "下載並入庫", evidence: "讀取影片關鍵幀與主色票",
    category: "動態參考／轉場與節奏", tags: ["循環動態", "同心圓", "冷色"],
    note: "同心圓在藍色背景上循環變形，可按動態或構圖找回。",
    start: "複製影片的作品頁網址。", gesture: "點玻璃球，選「貼連結收影片」。",
    ready: "貼上作品網址，用已設定的下載器收影片。", done: "下載完成後，影片原檔會進入素材庫。"
  },
  audio: {
    title: "系統內錄", file: "", symbol: "♫", tint: "#ef817a",
    windowTitle: "桌面正在播放", location: "Windows / 系統音訊", origin: "聲音靈感",
    sourceDetail: "桌面正在播放的聲音", provenance: "音訊・系統內錄",
    popover: "聽歌直錄", confirm: "停止並入庫", evidence: "讀取音訊中繼資料與已有文字線索",
    category: "聲音靈感／氛圍配樂", tags: ["氛圍", "節奏", "聲音參考"],
    note: "示範按中繼資料與文字線索歸入氛圍參考。",
    start: "在 Windows 播放一段你想保存的聲音。", gesture: "點玻璃球，在快捷選單開啟「聽歌直錄」。",
    ready: "球內波形顯示正在錄音。按「停止並入庫」。", done: "錄音變成同一座庫裡的一張音訊卡。"
  },
  text: {
    title: "展覽版式筆記", file: "", symbol: "Aa", tint: "#a398ab",
    windowTitle: "剪貼板", location: "Windows / 剪貼板", origin: "設計文案",
    sourceDetail: "已複製的文字片段", provenance: "文字・剪貼板",
    popover: "剪貼板收集", confirm: "收下文字", evidence: "讀取筆記內容",
    category: "平面設計／海報排版", tags: ["版式筆記", "高反差", "字型"],
    note: "以高反差字型和縱向分欄建立主視覺。",
    start: "在任何視窗複製一段想保留的文字。", gesture: "點玻璃球開啟快捷選單。",
    ready: "選「剪貼板收集」，也可使用已設定的全域快捷鍵。", done: "文字存成素材卡，可搜尋、加標籤。"
  },
  file: {
    title: "銀鉻三葉結", file: "knot.webp", symbol: "", tint: "#678cd1",
    windowTitle: "檔案總管", location: "本機資料夾 / chrome-knot.webp", origin: "本機檔案",
    sourceDetail: "WebP・960 × 1040", provenance: "本機檔案・960 × 1040",
    popover: "拖放檔案", confirm: "鬆手入庫", evidence: "讀取圖像縮圖與主色票",
    category: "材質光影／金屬與粒子", tags: ["銀鉻", "高光", "立體造型"],
    note: "棚燈在拋光表面形成強高光。可從金屬材質分類找回。",
    start: "打開有素材的資料夾。", gesture: "拖住原始檔，移到懸浮玻璃球。",
    ready: "放開檔案就會開始入庫。", done: "原始檔保存在 Mnemo 的本機素材庫。"
  }
};

const chapters = {
  capture: {
    name: "無界抓",
    // Approach quickly, hold at the lock, then speed up the transfer into the gallery.
    pace: [[0,1.42], [1.22,1.48], [2.10,1.14], [2.69,.69], [3.41,.69],
      [3.86,1.55], [4.30,1.62], [4.76,.81], [5.39,.92], [5.86,1.10]]
  },
  classify: {
    name: "Agent 分類",
    // Give the setting and the written metadata more time than the scan.
    pace: [[5.87,1.46], [6.45,1.37], [6.96,.84], [7.29,.89], [7.93,1.55],
      [8.37,1.63], [8.70,.73], [9.68,.75], [10.59,1.01]]
  },
  collaborate: {
    name: "Agent 協作",
    // Slow down for the write receipt and the final result between the two window moves.
    pace: [[10.60,1.48], [11.39,.89], [12.08,1.41], [12.68,1.07], [13.42,1.04],
      [14.43,1.25], [15.12,.73], [15.75,.80], [16.54,1.65], [17.38,.77],
      [18.44,.78], [duration,1.09]]
  }
};
const chapterIds = Object.keys(chapters);
const chapterClips = chapterIds.map(id => buildClip(chapters[id].pace));
const fullClip = buildClip(chapterIds.flatMap(id => chapters[id].pace));
const lastChapter = chapterClips.length - 1;
const chapterMarkers = chapterIds.map($);
const chapterLinks = [...document.querySelectorAll(".site-bar [data-jump]")];
const captions = [
  [0, "capture", "start"],
  [1.35, "capture", "gesture"],
  [2.58, "capture", "ready"],
  [3.55, "capture", "done"],
  [4.80, "capture", "回到 Mnemo，打開剛入庫的素材。"],
  [5.87, "classify", "配置模型後，在「設定與模型」選「入庫馬上整理」。"],
  [7.2, "classify", "evidence"],
  [8.68, "classify", "分類路徑、標籤與設計筆記寫回這件素材。"],
  [10.6, "collaborate", "在內建協作窗複製接入提示詞，交給外部 Agent。"],
  [11.8, "collaborate", "請外部 Agent 把這件素材加入「展覽提案」。"],
  [12.76, "collaborate", "Codex 依分類和標籤查到素材。"],
  [13.72, "collaborate", "沿用同一個素材 ID，取得本機原檔路徑。"],
  [14.75, "collaborate", "Claude 用同一個素材 ID 寫回「展覽提案」標籤。"],
  [16.65, "collaborate", "回到桌面畫廊，按「展覽提案」找回它。"]
];
const restFrames = [0, 1.9, 2.9, 4.65, 5.3, 6.72, 7.9, 9.4, 11.12, 12.5, 13.4, 14.3, 15.6, 17.8];

const waveform = [28,46,32,59,43,75,52,85,64,47,77,55,61,33,46,23];
for (const wave of document.querySelectorAll("[data-wave]")) {
  waveform.forEach((height, index) => {
    const bar = document.createElement("i");
    bar.style.setProperty("--level", height + "%");
    bar.style.setProperty("--delay", -67 * (index % 7) + "ms");
    wave.append(bar);
  });
}
const fields = new Map();
for (const field of document.querySelectorAll("[data-field]")) {
  const group = fields.get(field.dataset.field) || [];
  group.push(field);
  fields.set(field.dataset.field, group);
}
const styleElements = new Map(
  ["capture-orb","capture-popover","capture-receipt","cursor","flight","vault-window","source-window",
    "inspector","agent-window","gallery-new","project-card","trace-search","trace-path","trace-edit",
    "agent-message","copy-handoff","strategy-panel","orb-wave"].map(id => [id, $(id).style])
);
const rim = document.querySelector(".orb-lock").style;
const tint = document.querySelector(".orb-tint").style;
const clickHalo = document.querySelector(".cursor span").style;
const scan = document.querySelector(".scan-line").style;

let source = "image";
let selected = assets.image;
let anchors = {};
let viewport = { width: 1120, height: 530, compact: false };
let time = 0;
let activeClip = null;
let playbackFrame = 0;
let scrollFrame = 0;
let requestedChapter = -1;
let presentedChapter = -1;
let sourcePlayback = false;
let reduced = media.matches;
let motionChosen = false;
let currentCue = -1;
let shownMetadata = "";
let shownProject = false;
let inView = true;

const clamp = value => Math.min(1, Math.max(0, value));
const blend = (a,b,t) => a + (b-a)*t;
const interval = (at,start,end) => clamp((at-start)/(end-start));
function ramp(at,start,end) {
  const t = interval(at,start,end);
  return t*t*(3-2*t);
}

// Each point pairs a storyboard time with the playback speed at that moment.
function buildClip(points) {
  let elapsed = 0;
  const segments = points.slice(1).map(([end,endRate],index) => {
    const [start,startRate] = points[index];
    const beginsAt = elapsed;
    // A smoothstep between two rates has the same average as a linear ramp.
    elapsed += 2 * (end - start) / (startRate + endRate);
    return { start, startRate, endRate, beginsAt, endsAt: elapsed };
  });
  return { start: points[0][0], end: points.at(-1)[0], segments };
}

function storyboardTime(clip,elapsed) {
  const segment = clip.segments.find(({ endsAt }) => elapsed < endsAt);
  if (!segment) return clip.end;
  const { start, startRate, endRate, beginsAt, endsAt } = segment;
  const fraction = interval(elapsed,beginsAt,endsAt);
  // Integrating smoothstep keeps speed continuous as it passes each knot.
  const area = fraction ** 3 * (1 - fraction / 2);
  return start + (endsAt - beginsAt) * (startRate * fraction + (endRate - startRate) * area);
}

function opacity(id,value) {
  const style = styleElements.get(id);
  const v = String(Math.round(value*1000)/1000);
  if (style.opacity !== v) style.opacity = v;
}
function move(id,x,y,scale=1,rotate=0) {
  styleElements.get(id).transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0) scale(" + scale.toFixed(3) + ") rotate(" + rotate.toFixed(2) + "deg)";
}
function atTime(keyframes,at) {
  if (at <= keyframes[0][0]) return keyframes[0].slice(1);
  for (let index=1; index<keyframes.length; index+=1) {
    const next = keyframes[index];
    if (at <= next[0]) {
      const previous = keyframes[index-1];
      const t = ramp(at,previous[0],next[0]);
      return next.slice(1).map((value,slot) => blend(previous[slot+1],value,t));
    }
  }
  return keyframes[keyframes.length-1].slice(1);
}

const wideCamera = [
  [0,560,265,1], [1.15,528,272,1.05], [2.68,377,274,1.23],
  [3.48,377,274,1.23], [4.95,676,276,1.20], [5.70,607,259,1.12], [5.87,607,259,1.12],
  [6.55,623,251,1.11], [7.36,680,246,1.25], [8.5,686,269,1.27],
  [9.77,684,271,1.26], [10.6,684,271,1.26], [11.24,730,324,1.29], [12.55,781,273,1.17],
  [13.48,798,280,1.22], [15.54,798,280,1.22], [16.35,778,281,1.17],
  [17.75,705,275,1.17], [19.6,695,268,1.13]
];
const compactCamera = [
  [0,304,258,1.01], [1.2,365,278,1.04], [2.64,309,263,1.17],
  [3.48,309,263,1.17], [4.86,490,276,1.14], [5.55,501,259,1.13], [5.87,501,259,1.13],
  [6.58,647,255,1.00], [7.34,798,212,1.22], [8.7,833,264,1.17],
  [10.22,837,282,1.11], [10.6,837,282,1.11], [11.34,822,341,1.16], [12.6,810,270,1.03],
  [14.89,810,285,1.01], [16.25,811,273,1.02], [17.55,476,265,1.04], [19.6,470,263,1.04]
];

function center(id,x=.5,y=.5) {
  let element = $(id);
  let lx = element.offsetWidth*x;
  let ly = element.offsetHeight*y;
  while (element && element !== world) {
    lx += element.offsetLeft + element.clientLeft;
    ly += element.offsetTop + element.clientTop;
    element = element.offsetParent;
  }
  return [lx,ly];
}
function setupAnchors() {
  anchors = {
    artwork: center("source-art", .9, .43),
    newAsset: center("gallery-new", .53, .37),
    classify: center("classify-control", .53, .51),
    confirm: center("confirm-label"),
    handoff: center("handoff-control"),
    message: center("agent-message", .52, .49),
    read: center("trace-search", .34, .43),
    write: center("trace-edit", .41, .45)
  };
}
function asyncClip() {
  const live = activeClip !== null && inView && !document.hidden && !reduced;
  const liveState = String(live);
  if (world.dataset.live !== liveState) world.dataset.live = liveState;
  const shouldPlay = source === "video" && live && time < 4.35;
  if (shouldPlay && film.paused) film.play().catch(() => {});
  if (!shouldPlay && !film.paused) film.pause();
}
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    asyncClip();
  }, { threshold: .05 }).observe(theater);
}
document.addEventListener("visibilitychange", asyncClip);

function displaySource(kind) {
  source = kind;
  selected = Object.fromEntries(Object.entries(assets[kind]).map(([key, value]) => [
    key, Array.isArray(value) ? value.map(label => mnemoText(label)) : mnemoText(value)
  ]));
  world.dataset.kind = kind;
  world.style.setProperty("--asset-tint",selected.tint);
  fields.forEach((nodes,key)=>nodes.forEach(node=>{node.textContent=selected[key];}));
  const imageOnly = kind === "image" || kind === "file";
  $("source-image").hidden = !imageOnly;
  if (imageOnly) $("source-image").src = "./assets/" + selected.file;
  film.hidden = kind !== "video";
  if (kind === "video") film.currentTime = 0;
  $("source-wave").hidden = kind !== "audio";
  $("source-note").hidden = kind !== "text";
  for (const stem of ["new","inspect","project","flight"]) {
    const img = $(stem+"-image");
    img.hidden = !selected.file;
    if (selected.file) img.src = "./assets/" + selected.file;
    $(stem+"-symbol").textContent = selected.symbol;
  }
  $("gallery-meta").textContent = selected.provenance;
  $("inspect-kind").textContent = selected.provenance;
  $("confirm-label").textContent = selected.confirm;
  $("agent-path").textContent = mnemoText("取得「{title}」的本機原檔", { title: selected.title });
  $("command").textContent = [
    '$asset = (mnemo search "'+selected.title+'" --tag "'+selected.tags[0]+'" --json | ConvertFrom-Json).data.items[0]',
    'mnemo export-path $asset.id --json',
    'mnemo tag $asset.id --add "'+projectTag+'" --revision $asset.revision --request-id "tag-exhibition-01" --json'
  ].join("\n");
  for (const button of document.querySelectorAll("[data-source]")) {
    button.setAttribute("aria-pressed",String(button.dataset.source === source));
  }
  shownMetadata = "";
  currentCue = -1;
  setupAnchors();
  asyncClip();
}

function metadata(phase,project) {
  const key = phase + "/" + source;
  if (shownMetadata !== key) {
    shownMetadata = key;
    $("category-path").textContent = phase === "classified" ? selected.category : mnemoText("尚未分類");
    $("asset-note").textContent = phase === "classified" ? selected.note : mnemoText("等待整理");
    $("class-job").textContent = mnemoText(phase === "classified" ? "已寫回" : phase === "analyzing" ? "正在分類…" : "");
    $("tags").replaceChildren();
    if (phase === "classified") {
      for (const label of selected.tags) {
        const tag = document.createElement("span");
        tag.textContent = "#" + label;
        $("tags").append(tag);
      }
    }
  }
  if (shownProject !== project) {
    shownProject = project;
    $("gallery-search").textContent = project ? "#" + projectTag : mnemoText("搜尋標題、作者或標籤⋯");
  }
}

function paintCamera(at) {
  const compact = viewport.compact;
  let [x,y,zoom] = atTime(compact ? compactCamera : wideCamera,at);
  const helper = !["image","file"].includes(source);
  if (at < 4.9 && (helper || source === "file")) {
    const drift = ramp(at,1.03,2.62)*(1-ramp(at,3.37,4.9));
    x += drift * (compact ? 126 : 114);
    zoom -= drift*.11;
  }
  const base = compact
    ? Math.min(viewport.width/525,viewport.height/469)
    : Math.min(viewport.width/1120,viewport.height/530);
  const scale = (base*zoom).toFixed(4);
  world.style.transform = "scale("+scale+") translate3d(" + (-x).toFixed(2)+"px,"+(-y).toFixed(2)+"px,0)";
}

function paintWindows(at) {
  const browserExit = ramp(at,3.98,4.88);
  const galleryExit = ramp(at,5.92,6.62);
  const agentEntry = ramp(at,11.60,12.27);
  const end = ramp(at,16.41,17.05);
  opacity("source-window", 1-browserExit);
  opacity("vault-window", clamp(1-galleryExit+end));
  opacity("inspector", galleryExit*(1-end));
  opacity("agent-window", agentEntry*(1-end));
  if (!reduced) {
    move("source-window", -62*browserExit, -11*browserExit, 1-.036*browserExit);
    move("inspector", -18*agentEntry, 13*(1-galleryExit), 1);
    move("agent-window", 42*(1-agentEntry), 17*(1-agentEntry), .97+.03*agentEntry);
    move("vault-window", -133*end, -14*end, 1);
  } else {
    for (const id of ["source-window","vault-window","inspector","agent-window"]) {
      styleElements.get(id).transform = id === "vault-window" && end === 1 ? "translate(-133px,-14px)" : "";
    }
  }
  opacity("gallery-new", ramp(at,4.22,4.68)*(1-ramp(at,16.30,17.05)));
  opacity("project-card", ramp(at,16.82,17.42));
  opacity("agent-message", ramp(at,11.96,12.25));
  for (const [id,start] of [["trace-search",12.77],["trace-path",13.76],["trace-edit",14.78]]) {
    const reveal = ramp(at,start,start+.32);
    opacity(id,reveal);
    if (!reduced) move(id,14*(1-reveal),0);
  }
  opacity("copy-handoff",ramp(at,10.60,10.92));
  const strategy = ramp(at,6.13,6.47)*(1-ramp(at,7.29,7.69));
  opacity("strategy-panel",strategy);
  move("strategy-panel",0,6*(1-strategy));
  const scanning = interval(at,7.21,8.58);
  scan.opacity = at > 7.21 && at < 8.58 ? String(.83-.31*scanning) : "0";
  scan.transform = "translateY("+(271*scanning).toFixed(1)+"px)";
}

function getOrb(at) {
  const beginX = viewport.compact ? 471 : 610;
  const beginY = 343;
  const pulled = ramp(at,1.35,2.54);
  const x = source === "image" ? blend(beginX,anchors.artwork[0],pulled) : beginX;
  const y = source === "image" ? blend(beginY,anchors.artwork[1],pulled) : beginY;
  return [x,y,beginX,beginY];
}

function paintCapture(at) {
  const [x,y] = getOrb(at);
  const exit = ramp(at,4.02,4.73);
  const confirm = ramp(at,3.56,3.95);
  const settle = ramp(at,3.92,4.5);
  const scale = reduced ? 1 : 1 - .12*confirm*(1-settle) + .12*settle*(1-exit);
  opacity("capture-orb",1-exit);
  move("capture-orb",x-37.5,y-37.5,scale);
  const open = ramp(at,source === "image" ? 2.50 : 1.48,source === "image" ? 2.77 : 1.82);
  const showPopover = open*(1-ramp(at,3.55,3.86));
  opacity("capture-popover",showPopover);
  move("capture-popover",x-32,y+43+8*(1-showPopover));
  const strength = ramp(at,3.54,3.8)*(1-ramp(at,4.02,4.66));
  tint.opacity = String(.64*strength);
  rim.opacity = String(source === "text" ? 0 : .75*showPopover);
  opacity("orb-wave",source === "audio" ? ramp(at,1.94,2.28)*(1-ramp(at,3.45,3.65)) : 0);
  const travel = ramp(at,3.66,4.54);
  const receipt = ramp(at,4.4,4.65)*(1-ramp(at,5.36,5.72));
  const dest = anchors.newAsset;
  opacity("capture-receipt",receipt);
  move("capture-receipt",dest[0]-66,363-9*receipt);
  const pickingFile = source === "file" && at >= 1.46 && at < 3.53;
  const from = source === "image" ? [x,y] : [x-25,y-27];
  if (pickingFile) {
    const drag = ramp(at,1.46,3.1);
    move("flight",blend(anchors.artwork[0]-80,x-60,drag),blend(anchors.artwork[1]-55,y-67,drag),.40,7-12*drag);
    opacity("flight",ramp(at,1.46,1.69)*.85);
  } else {
    const arc = reduced ? 0 : Math.sin(travel*Math.PI)*43;
    move("flight",blend(from[0]-60,dest[0]-60,travel),blend(from[1]-68,dest[1]-68,travel)-arc,.45+.36*travel, -14*(1-travel));
    opacity("flight",ramp(at,3.64,3.82)*(1-ramp(at,4.42,4.55)));
  }
}

function paintCursor(at) {
  const [x,y,beginX,beginY] = getOrb(at);
  const image = source === "image";
  const file = source === "file";
  const c = anchors.classify;
  const h = anchors.handoff;
  const keys = [
    [0,beginX+97,beginY+41], [.55,beginX+89,beginY+43],
    [1.39,file ? anchors.artwork[0]-18 : beginX-9,file ? anchors.artwork[1] : beginY+2],
    [2.57,image ? anchors.artwork[0]-9 : beginX+1,image ? anchors.artwork[1]+2 : beginY+3],
    [2.86,x-8,y+4], [3.51,x-32+anchors.confirm[0],y+43+anchors.confirm[1]],
    [4.16,anchors.newAsset[0]+39,anchors.newAsset[1]+58],
    [5.43,anchors.newAsset[0],anchors.newAsset[1]+20], [5.87,anchors.newAsset[0],anchors.newAsset[1]+20],
    [6.34,c[0]-70,c[1]+37],[7.19,c[0],c[1]],
    [8.26,c[0]+31,c[1]+12],[9.58,c[0]+27,c[1]+100],[10.6,c[0]+27,c[1]+100],
    [11.08,h[0],h[1]],[11.79,h[0],h[1]],
    [12.34,anchors.message[0],anchors.message[1]],[13.28,anchors.read[0],anchors.read[1]+4],
    [15.04,anchors.write[0]+11,anchors.write[1]], [16.37,anchors.write[0]+8,anchors.write[1]+17],
    [17.25,677,124], [18.60,649,166]
  ];
  const [cx,cy] = atTime(keys,at);
  const times = [1.39,3.55,5.45,7.20,11.1,12.33,15.03,17.30];
  let halo = 0;
  for (const step of times) {
    if (at >= step && at <= step+.36) halo = 1-interval(at,step,step+.36);
  }
  if (reduced) halo = 0;
  clickHalo.opacity = String(.93*halo);
  clickHalo.transform = "scale("+(1.55-.87*halo).toFixed(3)+")";
  move("cursor",cx,cy);
  opacity("cursor", (1-ramp(at,18.6,19.2))*(.81+.19*ramp(at,.18,.6)));
}

function readCue(at) {
  let index = 0;
  while (index+1 < captions.length && captions[index+1][0] <= at) index += 1;
  return index;
}
function renderCue(index) {
  if (currentCue === index) return;
  currentCue = index;
  const [,chapter,body] = captions[index];
  const title = mnemoText(chapters[chapter].name);
  const description = selected[body] || mnemoText(body);
  $("caption-title").textContent = title;
  $("caption-copy").textContent = description;
  theater.setAttribute("aria-label", title + " · " + description);
  for (const link of chapterLinks) {
    if (link.dataset.jump === chapter) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  }
}

function setTime(next) {
  const previous = time;
  time = Math.min(duration, Math.max(0,next));
  const cue = readCue(time);
  const at = reduced ? restFrames[cue] : time;
  const scene = at < 4.30 ? "source" : at < 6.25 ? "gallery" : at < 11.93 ? "inspect" : at < 16.87 ? "external" : "project";
  const beat = source === "audio" && at >= 1.96 && at < 3.57 ? "recording"
    : at >= 2.51 && at < 3.59 ? "lock"
    : at >= 7.18 && at < 8.63 ? "analyzing" : "";
  if (world.dataset.scene !== scene) world.dataset.scene = scene;
  if (world.dataset.beat !== beat) world.dataset.beat = beat;
  const policy = at >= 7.16 ? "chosen" : "pending";
  if (world.dataset.policy !== policy) world.dataset.policy = policy;
  paintCamera(at);
  paintWindows(at);
  paintCapture(at);
  paintCursor(at);
  metadata(at >= 8.62 ? "classified" : at >= 7.20 ? "analyzing" : "unclassified",at >= 16.86);
  renderCue(cue);
  if (source === "video" && (previous < 4.35) !== (time < 4.35)) asyncClip();
}

function geometry() {
  viewport = { width:theater.clientWidth, height:theater.clientHeight, compact:theater.clientWidth < 650 };
  theater.dataset.compact = String(viewport.compact);
  setupAnchors();
  setTime(time);
}
const observer = new ResizeObserver(geometry);
observer.observe(theater);

function showResult(index) {
  presentedChapter = index;
  setTime(index < 0 ? 0 : chapterClips[index].end);
  asyncClip();
}

function stopClip() {
  if (!activeClip) return;
  activeClip = null;
  cancelAnimationFrame(playbackFrame);
  playbackFrame = 0;
  asyncClip();
}

function playFrame(now) {
  const clip = activeClip;
  if (!clip) return;
  const next = storyboardTime(clip,(now - clip.startedAt) / 1000);
  setTime(next);
  if (next === clip.end) {
    stopClip();
    followScroll();
  } else {
    playbackFrame = requestAnimationFrame(playFrame);
  }
}

function startClip(index, clip = chapterClips[index]) {
  if (reduced) {
    showResult(index);
    return;
  }
  presentedChapter = index;
  activeClip = { ...clip, startedAt: performance.now() };
  setTime(activeClip.start);
  asyncClip();
  playbackFrame = requestAnimationFrame(playFrame);
}

function followScroll() {
  if (sourcePlayback || activeClip || requestedChapter === presentedChapter) return;
  if (reduced || requestedChapter < presentedChapter) showResult(requestedChapter);
  else startClip(presentedChapter + 1);
}

function scanChapterMarkers() {
  // Scroll selects a chapter. Its camera and cursor advance only on the playback clock.
  const trigger = Math.min(62, theater.clientHeight * .08);
  const tops = chapterMarkers.map(marker => marker.getBoundingClientRect().top);
  while (requestedChapter + 1 < tops.length && tops[requestedChapter + 1] <= trigger) {
    requestedChapter += 1;
  }
  while (requestedChapter >= 0 && tops[requestedChapter] > trigger + 24) {
    requestedChapter -= 1;
  }
  if (sourcePlayback) {
    if (requestedChapter < 0 || tourPin.getBoundingClientRect().bottom <= 0) {
      sourcePlayback = false;
      stopClip();
      showResult(requestedChapter);
    }
    return;
  }
  followScroll();
}

function scheduleScrollScan() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    scanChapterMarkers();
  });
}
document.addEventListener("scroll",scheduleScrollScan,{passive:true});
window.addEventListener("resize",scheduleScrollScan,{passive:true});

function jumpToChapter(index, focus = true) {
  stopClip();
  sourcePlayback = false;
  requestedChapter = index;
  chapterMarkers[index].scrollIntoView({ block:"start", behavior:"instant" });
  if (focus) tour.focus({preventScroll:true});
  startClip(index);
}

for (const control of document.querySelectorAll("[data-jump]")) {
  control.addEventListener("click",event=>{
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    jumpToChapter(chapterIds.indexOf(control.dataset.jump));
  });
}
for (const control of document.querySelectorAll("[data-source]")) {
  control.addEventListener("click",()=>{
    stopClip();
    sourcePlayback = true;
    const stageTop = tourPin.getBoundingClientRect().top;
    if (stageTop > 1) chapterMarkers[0].scrollIntoView({ block:"start", behavior:"instant" });
    if (stageTop < -1) chapterMarkers[lastChapter].scrollIntoView({ block:"start", behavior:"instant" });
    displaySource(control.dataset.source);
    startClip(lastChapter, fullClip);
  });
}

function applyMotion() {
  document.documentElement.dataset.reduced = String(reduced);
  $("motion").setAttribute("aria-pressed",String(reduced));
  $("motion").textContent = mnemoText(reduced ? "恢復動態" : "減少動態");
  if (reduced) {
    stopClip();
    showResult(sourcePlayback ? lastChapter : requestedChapter);
  }
  geometry();
}
$("motion").addEventListener("click",()=>{
  motionChosen = true;
  reduced = !reduced;
  applyMotion();
});
media.addEventListener("change",()=>{
  if (!motionChosen) { reduced = media.matches; applyMotion(); }
});
$("theme").addEventListener("click",()=>{
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const button = $("theme");
  button.setAttribute("aria-pressed",String(dark));
  button.setAttribute("aria-label", mnemoText(dark ? "切換紙白" : "切換暗房"));
  button.lastElementChild.textContent = mnemoText(dark ? "紙白" : "暗房");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#171411" : "#ffffff";
});
$("theme").setAttribute("aria-label", mnemoText("切換暗房"));
displaySource("image");
applyMotion();
const linkedChapter = chapterIds.indexOf(location.hash.slice(1));
if (linkedChapter >= 0) jumpToChapter(linkedChapter,false);
else scheduleScrollScan();
