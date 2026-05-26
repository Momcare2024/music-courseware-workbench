const steps = [
  { id: "project", title: "项目信息", sub: "资料与目标" },
  { id: "lesson", title: "教案确认", sub: "老师人工修改" },
  { id: "storyboard", title: "分镜确认", sub: "逐页审核" },
  { id: "assets", title: "素材生成", sub: "3D卡通动态风" },
  { id: "preview", title: "PPT预览", sub: "可编辑工程稿" },
  { id: "export", title: "导出", sub: "产品包" }
];

const FULL_PPT_COUNT = 17;

const defaultPrompts = {
  lesson: `你是一名专业小学音乐教研员和公开课课件策划老师。请根据用户上传的教材版本、年级、歌曲、乐谱、歌词、参考课件和课型，生成一份可供音乐老师二次修改的专业教案初稿。

必须遵守：
1. 不要套用固定流程，要根据歌曲、课型、年级和乐谱实际情况设计教学环节。
2. 教案语言要符合一、二年级学生特点，教师提问要通俗、具体、能直接上课使用。
3. 唱歌课要体现完整聆听、节奏体验、乐谱识读、发声练习、完整识读歌谱、歌词理解、带词演唱、表现拓展和文化理解。
4. 歌词含义应放在学习歌词阶段，不要过早变成看图说话。
5. 如有节奏难点，应先用身体/游戏体验，再回到乐谱观察。
6. 发声练习后，应先完整识读歌谱，再分句或带词处理。
7. 课堂总结必须体现文化理解和音乐学科价值。
8. 输出结构包含：教材分析、学情分析、教学目标、重难点、教学准备、教学过程、教师语言、学生活动、设计意图、课堂总结。

当前示例《绿色的祖国》最终确认逻辑：
情境导入 -> 初听歌曲 -> 附点节奏体验 -> 乐谱观察 -> 发声练习 -> 完整识读歌谱 -> 学习歌词与理解含义 -> 带词演唱与难点处理 -> 完整演唱 -> 综合表现与总结。`,
  storyboard: `你是一名音乐课件导演和PPT分镜设计师。请根据“老师确认后的最终教案”生成完整PPT分镜，不要固定页数，要根据教案内容自动规划。一般售卖型音乐课件应是完整结构，不能只给3-5页样张。

每一页必须输出：
1. 页码和页面标题。
2. 对应教学环节和教学目的。
3. 学生屏幕可见文字。
4. 教师语言/备注。
5. 学生活动。
6. 乐谱、歌词、节奏、知识点等教学内容。
7. 图片需求。
8. 动态/动画需求。
9. 音频/视频需求。
10. PPT可编辑元素说明。

设计原则：
- 文字、乐谱、按钮必须保留为PPT可编辑对象。
- AI图片只做无字主视觉或素材，不把整页做成死图。
- 视频只用于导入、律动、歌词情境、舞蹈/动作示范和总结，不是每页都强行生成。
- 画面风格根据歌曲内容变化，避免每页构图雷同。
- 分镜必须服务教学目标，不能只有好看画面。`
};

const lessonSections = [
  {
    id: "basic",
    title: "基础信息与目标",
    text: `课题：《绿色的祖国》
教材：人教版（2024）一年级下册音乐 第三单元《绿色家园》
课型：唱歌综合课
课时：1课时，40分钟

教学目标：
1. 通过完整聆听感受歌曲优美、活泼、亲切的情绪。
2. 在节奏体验和完整识读歌谱的基础上，用自然的声音演唱歌曲。
3. 能表现附点节奏、高音 i、小鸟拟声 mp 与结尾 f 的力度对比。
4. 理解歌曲表达的绿色家园和热爱祖国的情感。`
  },
  {
    id: "intro",
    title: "环节一：情境导入",
    text: `对应PPT：第1-2页
教师语言：
同学们，今天我们要坐上音乐小火车，去一个美丽的地方。请你仔细看一看，画面里有什么？你仿佛听到了什么声音？

学生预设：
高山、河水、树林、小鸟、花朵、阳光、风声、音乐声。

设计意图：
用画面、声音和问题激活学生经验，使“绿色的祖国”从抽象题目变成可观察、可想象的音乐情境。`
  },
  {
    id: "listen",
    title: "环节二：完整聆听",
    text: `对应PPT：第3页
聆听任务：
1. 歌曲的速度是怎样的？
2. 歌曲的心情是怎样的？

教师语言：
第一次听，我们先不跟唱，只让小耳朵认真听。听完想一想：这首歌是快快的，还是慢慢的？它听起来是开心、活泼的，还是安静的？

学生预设：
歌曲不快也不慢，是中速。歌曲听起来优美、活泼、开心。`
  },
  {
    id: "rhythm",
    title: "环节三：附点节奏",
    text: `对应PPT：第4页
节奏内容：
X   X      走 走
X.  X      走-跑

教师语言：
普通节奏像两步一样长：走、走。附点节奏像一个大脚加一个小脚，第一个音长一点，第二个音快一点，所以读成“走-跑”。我们先用身体学会它，等会再到乐谱里找它。

练习：
用脚步走，用手拍，用嘴读。`
  },
  {
    id: "score",
    title: "环节四至六：乐谱与发声",
    text: `乐谱观察：
找一找乐谱里藏着哪些音乐小秘密：2/4拍、附点节奏、高音 i、mp 与 f、#4。

发声练习：
唱名小阶梯 1 2 3 4 5 6 7 i。唱到高音 i 的时候，像闻花香一样吸气，再把声音轻轻送上去。

完整识读歌谱：
发声练习后先完整识读歌谱，建立整首歌曲的旋律走向，再学习歌词和处理难点。`
  },
  {
    id: "summary",
    title: "总结与文化理解",
    text: `教师总结语：
今天我们用歌声走进了绿色的祖国。歌里的树木、河水、果实和小鸟，让我们听见了美丽的家园。绿色的祖国不是只在歌里，它也在我们的生活里。爱护花草、节约用水、不乱丢垃圾、多种一棵树，都是在让我们的祖国变得更美。希望同学们把这首歌唱在嘴边，也把绿色行动带到身边。`
  }
];

const storyboard = [
  {
    id: "s1",
    title: "《绿色的祖国》",
    img: "assets/slide-01.png",
    purpose: "建立绿色家园情境，呈现歌曲题目与词曲信息。",
    screen: "绿色的祖国｜人教版（2024）一年级下册音乐｜第三单元《绿色家园》｜管桦词 郑律成曲",
    teacher: "同学们，今天我们要走进一首好听的歌曲《绿色的祖国》。听到这个题目，你觉得这会是一首唱什么的歌？",
    visual: "清晨阳光照进绿色山谷，远处有河流、树林和小鸟，整体明亮清爽。",
    motion: "课前轻鸟鸣和微风，标题淡入，小鸟飞过，音符轻轻上浮。",
    tags: ["封面", "情境", "课前循环"]
  },
  {
    id: "s2",
    title: "绿色家园来了",
    img: "assets/slide-02.png",
    purpose: "情境观察，唤起学生对绿色家园的想象。",
    screen: "出发！去绿色家园｜你看到了什么？你听到了什么？｜树林｜河水｜阳光｜小鸟",
    teacher: "请你仔细看画面。你看到了什么？如果这幅画有声音，你会听到什么？",
    visual: "3D卡通小朋友坐上绿色音乐小火车进入森林入口，背景有树林、河流和阳光。",
    motion: "森林鸟鸣氛围，点击后四个关键词依次出现，对应画面局部发光。",
    tags: ["导入", "观察", "动态图"]
  },
  {
    id: "s3",
    title: "第一次聆听",
    img: "assets/slide-03.png",
    purpose: "完整听赏，感受歌曲速度、情绪和音乐形象。",
    screen: "第一次完整聆听｜1. 歌曲的速度是怎样的？｜2. 歌曲的心情是怎样的？｜范唱",
    teacher: "第一次听，我们先不跟唱，只让小耳朵认真听。听完想一想：这首歌是快快的，还是慢慢的？它听起来是开心、活泼的，还是安静的？",
    visual: "森林小剧场，中间是大号播放按钮，周围有安静听音乐的小朋友、黄莺和布谷鸟。",
    motion: "范唱按钮光圈缓慢转动，听后点击出现中速、优美活泼亲切。",
    tags: ["初听", "范唱", "问题"]
  },
  {
    id: "s4",
    title: "附点节奏走一走",
    img: "assets/slide-04.png",
    purpose: "先用身体体验附点节奏，再回到乐谱观察。",
    screen: "2/4拍：强｜弱｜普通节奏：X X 走 走｜附点节奏：X. X 走-跑｜大脚走得长，小脚接得快",
    teacher: "普通节奏像两步一样长：走、走。附点节奏像一个大脚加一个小脚，第一个音长一点，第二个音快一点。",
    visual: "森林小路上出现普通脚印和大脚小脚的对比，底部有脚步、拍手、读节奏按钮。",
    motion: "脚印按节奏亮起，节奏卡依次出现，配合走跑示范音频。",
    tags: ["节奏", "附点", "律动"]
  },
  {
    id: "s5",
    title: "乐谱里找秘密",
    img: "assets/slide-05.png",
    purpose: "观察乐谱，建立后续识谱和演唱任务。",
    screen: "找一找：乐谱里藏着哪些音乐小秘密？｜2/4拍｜附点节奏｜高音 i｜mp 与 f｜#4",
    teacher: "刚才我们已经会走“走-跑”了，现在请你把这个节奏放回乐谱里找一找。",
    visual: "完整教材乐谱为主体，四周放五个放大镜标签。",
    motion: "点击五个放大镜，逐个圈画乐谱位置，附点节奏优先圈出。",
    tags: ["乐谱", "观察", "知识点"]
  },
  {
    id: "s6",
    title: "发声小练习",
    img: "assets/slide-06.png",
    purpose: "唱名与高音准备，帮助学生自然发声。",
    screen: "唱名小阶梯｜1 2 3 4 5 6 7 i｜do re mi fa sol la xi do'｜高音 i：闻花香，轻轻唱，不喊叫",
    teacher: "唱到高音 i 的时候，声音不是喊上去的，而是像闻花香一样吸气，再把声音轻轻送上去。",
    visual: "大树枝叶形成音乐阶梯，高音 i 变成树冠上的发光小气球。",
    motion: "唱名阶梯随钢琴音逐级点亮，高音气球轻轻上升。",
    tags: ["发声", "高音", "唱名"]
  },
  {
    id: "s7",
    title: "完整识读歌谱（一）",
    img: "assets/slide-07.png",
    purpose: "看谱拍节奏，读准节拍与节奏位置。",
    screen: "完整识读歌谱（一）｜先拍节奏，再读唱名｜找一找“走-跑”在哪里",
    teacher: "现在我们把刚才学会的节奏放回整首歌里，先不急着唱歌词，先把节奏走稳、拍准。",
    visual: "乐谱分行呈现，附点节奏处有清晰高亮。",
    motion: "节拍光标按小节移动，附点节奏处用脚印提示。",
    tags: ["识谱", "节奏", "完整"]
  },
  {
    id: "s8",
    title: "完整识读歌谱（二）",
    img: "assets/slide-08.png",
    purpose: "用唱名或 lu 完整模唱旋律，建立整首歌旋律走向。",
    screen: "完整识读歌谱（二）｜用 lu 轻声唱旋律｜声音连贯，不喊唱",
    teacher: "这一次我们用轻轻的声音唱旋律，像一条小河慢慢往前流，不要急，也不要喊。",
    visual: "完整歌谱和旋律线，重点音和高音 i 做柔和提示。",
    motion: "旋律线随音乐缓慢前进，高音 i 处轻轻发光。",
    tags: ["识谱", "旋律", "完整"]
  },
  {
    id: "s9",
    title: "学习歌词：为什么叫绿色的祖国",
    img: "assets/slide-09.png",
    purpose: "把歌词含义放在学习歌词阶段，理解歌曲主题。",
    screen: "为什么叫“绿色的祖国”？｜荒山野岭种植松杉果树｜河边路旁栽下垂柳白杨",
    teacher: "现在我们已经听过、拍过、唱过旋律了，再来读歌词。歌词里到底有哪些绿色的画面？",
    visual: "树苗成长、河边柳树、山野果树等歌词画面。",
    motion: "歌词关键词依次出现，树苗从小到大生长。",
    tags: ["歌词", "理解", "主题"]
  },
  {
    id: "s10",
    title: "歌词里的四幅画",
    img: "assets/slide-10.png",
    purpose: "按节奏读歌词，把歌词和画面匹配。",
    screen: "种树｜河边柳树｜红果绿叶｜小鸟歌唱",
    teacher: "这首歌唱出了哪些绿色画面？你最喜欢哪一幅？我们把歌词和画面连起来。",
    visual: "四幅歌词小画面：荒山种树、河边柳树、红果绿叶、小鸟歌唱。",
    motion: "四幅画面依次翻开，歌词关键词点亮。",
    tags: ["歌词", "画面", "朗读"]
  },
  {
    id: "s11",
    title: "带词轻声完整唱",
    img: "assets/slide-11.png",
    purpose: "把歌谱和歌词合成，尝试带词完整演唱。",
    screen: "带词轻声完整唱｜眼睛看谱｜耳朵听琴｜声音自然",
    teacher: "现在请你把歌词放进旋律里，先轻声完整唱一遍。遇到不会的地方不要停，跟着音乐往前走。",
    visual: "乐谱与歌词对应，重点词语做柔和标注。",
    motion: "歌词随旋律逐句点亮，播放慢速带词钢琴。",
    tags: ["带词", "完整", "慢速"]
  },
  {
    id: "s12",
    title: "演唱处理：附点、高音、#4",
    img: "assets/slide-12.png",
    purpose: "回收音乐难点，处理附点节奏、高音和#4。",
    screen: "唱准三个小难点｜附点节奏｜高音 i｜#4",
    teacher: "这三个地方最容易唱得不清楚，我们单独拿出来听一听、唱一唱。",
    visual: "三个难点卡片并列，配合乐谱局部放大。",
    motion: "难点卡依次翻开，对应乐谱局部高亮。",
    tags: ["难点", "高音", "#4"]
  },
  {
    id: "s13",
    title: "演唱处理：小鸟与自由歌唱",
    img: "assets/slide-13.png",
    purpose: "处理小鸟拟声、mp 与 f 力度对比。",
    screen: "小鸟轻轻唱：mp｜结尾坚定唱：f｜自由歌唱",
    teacher: "小鸟的声音要轻巧，不要用很重的声音。结尾唱到自由歌唱时，声音要更坚定、更自豪。",
    visual: "黄莺、布谷鸟和绿色天空，旁边放力度记号卡。",
    motion: "小鸟拟声处轻轻闪动，结尾 f 处光线增强。",
    tags: ["力度", "小鸟", "表现"]
  },
  {
    id: "s14",
    title: "跟范唱完整演唱",
    img: "assets/slide-14.png",
    purpose: "完整跟唱，巩固歌曲。",
    screen: "跟范唱完整演唱｜听清节奏｜唱出绿色画面",
    teacher: "这一次跟着范唱完整唱，注意附点节奏、高音和小鸟轻巧的声音。",
    visual: "绿色小舞台，学生合唱，画面保留播放按钮。",
    motion: "范唱播放时舞台灯光轻微流动，歌词提示逐句出现。",
    tags: ["完整", "范唱", "巩固"]
  },
  {
    id: "s15",
    title: "跟伴奏完整演唱",
    img: "assets/slide-15.png",
    purpose: "独立演唱，自查表现。",
    screen: "跟伴奏完整演唱｜我能独立唱完整首歌",
    teacher: "现在没有范唱帮助了，请你跟着伴奏唱完整。唱完以后想一想：我哪里唱得最好？哪里还可以更好？",
    visual: "伴奏按钮、学生自评星星、绿色音乐舞台。",
    motion: "伴奏按钮启动后星星轻亮，结束后出现自评提示。",
    tags: ["伴奏", "自评", "完整"]
  },
  {
    id: "s16",
    title: "绿色音乐会",
    img: "assets/slide-16.png",
    purpose: "分组合作表现歌曲，完成综合实践。",
    screen: "绿色音乐会｜歌唱组｜动作组｜伴奏组｜小鸟组",
    teacher: "现在我们开一场绿色音乐会。每一组都有自己的任务，大家合作把歌曲表现得更美。",
    visual: "3D卡通课堂音乐会，学生分组表演，树苗和音符作为舞台元素。",
    motion: "四个小组任务牌依次出现，最后汇合成完整演唱画面。",
    tags: ["合作", "表演", "音乐会"]
  },
  {
    id: "s17",
    title: "郑律成与绿色行动",
    img: "assets/slide-17.png",
    purpose: "作曲家介绍、课堂总结与文化理解升华。",
    screen: "郑律成｜绿色行动｜把歌声唱在嘴边，把绿色带到身边",
    teacher: "绿色的祖国不是只在歌里，它也在我们的生活里。爱护花草、节约用水、不乱丢垃圾、多种一棵树，都是在让我们的祖国变得更美。",
    visual: "作曲家信息卡、绿色行动小图标、孩子们共同守护绿色家园。",
    motion: "绿色行动图标依次点亮，最后全班合影式收束。",
    tags: ["总结", "文化理解", "行动"]
  }
];

const editableElements = [
  ["标题文字", "绿色的祖国"],
  ["提问文字", "歌曲的速度是怎样的？歌曲的心情是怎样的？"],
  ["教师提示", "第一次听，我们先不跟唱，只让小耳朵认真听。"],
  ["乐谱区域", "可替换高清简谱，支持局部高亮"],
  ["音频按钮", "范唱、伴奏按钮先占位，后续替换音频"]
];

const state = {
  step: localStorage.getItem("musicCoursewareStep") || "project",
  activeLesson: localStorage.getItem("activeLesson") || "basic",
  activeStory: localStorage.getItem("activeStory") || "",
  activeAsset: localStorage.getItem("activeAsset") || "s1",
  activeSlide: Number(localStorage.getItem("activeSlide") || 0),
  confirmedLessons: new Set(JSON.parse(localStorage.getItem("confirmedLessons") || "[]")),
  confirmedStory: new Set(JSON.parse(localStorage.getItem("confirmedStory") || "[]")),
  lockedAssets: new Set(JSON.parse(localStorage.getItem("lockedAssets") || "[]")),
  lessonDrafts: JSON.parse(localStorage.getItem("lessonDrafts") || "{}"),
  storyDrafts: JSON.parse(localStorage.getItem("storyDrafts") || "{}"),
  promptDrafts: JSON.parse(localStorage.getItem("promptDrafts") || "{}")
};

function saveState() {
  localStorage.setItem("musicCoursewareStep", state.step);
  localStorage.setItem("activeLesson", state.activeLesson);
  localStorage.setItem("activeStory", state.activeStory);
  localStorage.setItem("activeAsset", state.activeAsset);
  localStorage.setItem("activeSlide", String(state.activeSlide));
  localStorage.setItem("confirmedLessons", JSON.stringify([...state.confirmedLessons]));
  localStorage.setItem("confirmedStory", JSON.stringify([...state.confirmedStory]));
  localStorage.setItem("lockedAssets", JSON.stringify([...state.lockedAssets]));
  localStorage.setItem("lessonDrafts", JSON.stringify(state.lessonDrafts));
  localStorage.setItem("storyDrafts", JSON.stringify(state.storyDrafts));
  localStorage.setItem("promptDrafts", JSON.stringify(state.promptDrafts));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function storyValue(item) {
  return { ...item, ...(state.storyDrafts[item.id] || {}) };
}

function percent(done, total) {
  return Math.round((done / total) * 100);
}

function counts() {
  return {
    lesson: state.confirmedLessons.size,
    story: state.confirmedStory.size,
    assets: state.lockedAssets.size
  };
}

function render() {
  saveState();
  renderNav();
  renderStatus();
  renderMain();
  renderInspector();
}

function renderNav() {
  const c = counts();
  const doneMap = {
    project: true,
    lesson: c.lesson === lessonSections.length,
    storyboard: c.story === storyboard.length,
    assets: c.assets === storyboard.length,
    preview: c.assets > 0,
    export: c.assets === storyboard.length
  };
  document.getElementById("flowNav").innerHTML = steps.map((step, index) => `
    <button class="flow-btn ${state.step === step.id ? "active" : ""} ${doneMap[step.id] ? "done" : ""}" data-step="${step.id}">
      <span class="step-dot">${index + 1}</span>
      <span><span class="flow-title">${step.title}</span><span class="flow-sub">${step.sub}</span></span>
      <span class="flow-state"></span>
    </button>
  `).join("");
}

function renderStatus() {
  const c = counts();
  document.getElementById("statusStrip").innerHTML = `
    <div class="metric"><span>教案确认</span><strong>${c.lesson}/${lessonSections.length}</strong></div>
    <div class="metric"><span>分镜确认</span><strong>${c.story}/${storyboard.length}</strong></div>
    <div class="metric"><span>素材锁定</span><strong>${c.assets}/${storyboard.length}</strong></div>
    <div class="metric"><span>完整PPT</span><strong>${FULL_PPT_COUNT}页</strong></div>
  `;
}

function sectionHead(title, sub, actions = "") {
  return `
    <div class="section-head">
      <div>
        <h2>${title}</h2>
        <p>${sub}</p>
      </div>
      <div class="actions">${actions}</div>
    </div>
  `;
}

function renderMain() {
  const panel = document.getElementById("mainPanel");
  if (state.step === "project") panel.innerHTML = renderProject();
  if (state.step === "lesson") panel.innerHTML = renderLesson();
  if (state.step === "storyboard") panel.innerHTML = renderStoryboard();
  if (state.step === "assets") panel.innerHTML = renderAssets();
  if (state.step === "preview") panel.innerHTML = renderPreview();
  if (state.step === "export") panel.innerHTML = renderExport();
}

function renderProject() {
  return `
    ${sectionHead("项目信息", "先确认歌曲、教材、输出目标和已准备资料。教案一旦确认，后续生成完整PPT，不只生成样张。", `<button class="btn" data-jump="lesson">进入教案确认</button>`)}
    <div class="project-grid">
      ${field("歌曲名称", "绿色的祖国")}
      ${field("教材版本", "人教版（2024）一年级下册")}
      ${field("单元名称", "第三单元《绿色家园》")}
      ${field("课型课时", "唱歌综合课｜40分钟")}
      ${field("视觉风格", "3D卡通动态风")}
      ${field("输出目标", "教案确认后生成完整17页可编辑PPT工程稿")}
    </div>
    <h3 class="block-title">资料清单</h3>
    <div class="upload-list">
      ${uploadItem("乐谱图片", "已准备", "green")}
      ${uploadItem("配套教案初稿", "已准备", "green")}
      ${uploadItem("PPT工程稿", "已准备", "green")}
      ${uploadItem("范唱音频", "暂缺，占位按钮", "pending")}
      ${uploadItem("伴奏音频", "暂缺，占位按钮", "pending")}
      ${uploadItem("动态视频素材", "后续接即梦图生视频", "pending")}
    </div>
  `;
}

function field(label, value) {
  return `<div class="field"><label>${label}</label><input value="${value}" /></div>`;
}

function uploadItem(name, status, tone) {
  return `
    <div class="upload-item">
      <strong>${name}</strong>
      <span class="status-pill ${tone === "pending" ? "pending" : ""}">${status}</span>
    </div>
  `;
}

function renderLesson() {
  const active = lessonSections.find(item => item.id === state.activeLesson) || lessonSections[0];
  const text = state.lessonDrafts[active.id] || active.text;
  return `
    ${sectionHead("教案确认", "AI先写专业初稿，音乐老师在这里逐段修改。确认后的教案会作为PPT分镜依据。", `
      <button class="btn secondary" data-action="downloadLesson">导出修改版</button>
      <button class="btn" data-jump="storyboard">进入分镜确认</button>
    `)}
    ${renderPromptPanel()}
    <div class="lesson-layout">
      <div class="section-tabs">
        ${lessonSections.map(item => `
          <button class="tab-btn ${item.id === active.id ? "active" : ""}" data-lesson="${item.id}">
            ${item.title}
            ${state.confirmedLessons.has(item.id) ? `<span class="status-pill">已确认</span>` : ""}
          </button>
        `).join("")}
      </div>
      <div class="lesson-editor">
        <div class="editor-box">
          <div class="edit-note">
            <strong>可直接修改</strong>
            <span>这里就是老师人工修订区，输入后会自动保存在本机浏览器。</span>
          </div>
          <h3>${active.title}</h3>
          <textarea data-editor="${active.id}">${escapeHtml(text)}</textarea>
        </div>
        <div class="actions">
          <button class="btn secondary" data-action="saveLesson" data-id="${active.id}">保存修改</button>
          <button class="btn secondary" data-action="polishLesson" data-id="${active.id}">优化教师语言</button>
          <button class="btn warn" data-action="confirmLesson" data-id="${active.id}">确认本环节</button>
        </div>
      </div>
    </div>
  `;
}

function renderPromptPanel() {
  const lessonPrompt = state.promptDrafts.lesson || defaultPrompts.lesson;
  const storyboardPrompt = state.promptDrafts.storyboard || defaultPrompts.storyboard;
  return `
    <div class="ai-panel">
      <div class="story-edit-head">
        <div>
          <h3>GPT API 生成提示词</h3>
          <p>正式网站会把这些提示词放到后端，调用 GPT 生成教案初稿和完整PPT分镜；老师再人工修改确认。</p>
        </div>
        <span class="status-pill">已植入</span>
      </div>
      <div class="prompt-grid">
        <div class="prompt-box editable-prompt">
          <h4>教案生成提示词</h4>
          <textarea data-prompt="lesson">${escapeHtml(lessonPrompt)}</textarea>
        </div>
        <div class="prompt-box editable-prompt">
          <h4>分镜生成提示词</h4>
          <textarea data-prompt="storyboard">${escapeHtml(storyboardPrompt)}</textarea>
        </div>
      </div>
      <div class="actions" style="margin-top: 12px;">
        <button class="btn secondary" data-action="savePrompts">保存提示词</button>
        <button class="btn sky" data-action="simulateGptLesson">模拟GPT生成教案</button>
        <button class="btn sky" data-action="simulateGptStoryboard">模拟GPT生成分镜</button>
      </div>
    </div>
  `;
}

function renderStoryboard() {
  const editingBase = storyboard.find(item => item.id === state.activeStory);
  const editing = editingBase ? storyValue(editingBase) : null;
  return `
    ${sectionHead("分镜确认", "每一页先确认教学目的、屏幕文字、教师语言、画面和动态需求，再进入素材生成。", `
      <button class="btn" data-jump="assets">进入素材生成</button>
    `)}
    ${editing ? renderStoryEditor(editing) : ""}
    <div class="storyboard-list">
      ${storyboard.map((raw, index) => {
        const item = storyValue(raw);
        return `
        <article class="story-card">
          <div class="story-thumb"><img src="${item.img}" alt="${item.title}" /></div>
          <div>
            <h3>${index + 1}. ${escapeHtml(item.title)}</h3>
            <p><strong>教学目的：</strong>${escapeHtml(item.purpose)}</p>
            <p><strong>屏幕文字：</strong>${escapeHtml(item.screen)}</p>
            <p><strong>教师语言：</strong>${escapeHtml(item.teacher)}</p>
            <p><strong>画面：</strong>${escapeHtml(item.visual)}</p>
            <p><strong>动态：</strong>${escapeHtml(item.motion)}</p>
            <div class="story-meta">${item.tags.map(tag => `<span class="chip">${tag}</span>`).join("")}</div>
          </div>
          <div class="story-actions">
            <button class="btn secondary" data-action="editStory" data-id="${item.id}">编辑本页</button>
            <button class="btn sky" data-action="confirmStory" data-id="${item.id}">${state.confirmedStory.has(item.id) ? "已确认" : "确认本页"}</button>
          </div>
        </article>
      `;
      }).join("")}
    </div>
  `;
}

function renderStoryEditor(item) {
  return `
    <div class="story-edit-panel">
      <div class="story-edit-head">
        <div>
          <h3>正在编辑：${escapeHtml(item.title)}</h3>
          <p>这些字段会直接影响后续生图提示词、视频提示词和PPT页面结构。</p>
        </div>
        <button class="btn secondary" data-action="closeStory">收起编辑</button>
      </div>
      <div class="story-edit-grid">
        ${storyField(item, "title", "页面标题", "input")}
        ${storyField(item, "purpose", "教学目的")}
        ${storyField(item, "screen", "屏幕文字")}
        ${storyField(item, "teacher", "教师语言")}
        ${storyField(item, "visual", "画面需求")}
        ${storyField(item, "motion", "动态需求")}
      </div>
      <div class="actions">
        <button class="btn secondary" data-action="saveStory" data-id="${item.id}">保存分镜修改</button>
        <button class="btn warn" data-action="confirmStory" data-id="${item.id}">确认本页分镜</button>
      </div>
    </div>
  `;
}

function storyField(item, field, label, type = "textarea") {
  const value = escapeHtml(item[field] || "");
  if (type === "input") {
    return `
      <div class="field">
        <label>${label}</label>
        <input data-story-id="${item.id}" data-story-field="${field}" value="${value}" />
      </div>
    `;
  }
  return `
    <div class="field">
      <label>${label}</label>
      <textarea data-story-id="${item.id}" data-story-field="${field}">${value}</textarea>
    </div>
  `;
}

function renderAssets() {
  const activeBase = storyboard.find(item => item.id === state.activeAsset) || storyboard[0];
  const active = storyValue(activeBase);
  return `
    ${sectionHead("素材生成", "当前先模拟即梦生图和图生视频的审核流程。后续接入接口后，老师仍然逐页保留或重生成。", `
      <button class="btn" data-jump="preview">进入PPT预览</button>
    `)}
    <div class="asset-workbench">
      <div class="asset-list">
        ${storyboard.map((raw, index) => {
          const item = storyValue(raw);
          return `
          <button class="asset-row ${item.id === active.id ? "active" : ""}" data-asset="${item.id}">
            <span><strong>${index + 1}. ${escapeHtml(item.title)}</strong><small>${escapeHtml(item.purpose)}</small></span>
            <span class="status-pill ${state.lockedAssets.has(item.id) ? "" : "pending"}">${state.lockedAssets.has(item.id) ? "已锁定" : "待确认"}</span>
          </button>
        `;
        }).join("")}
      </div>
      <div>
        <div class="preview-image"><img src="${active.img}" alt="${active.title}" /></div>
        <div class="prompt-grid">
          <div class="prompt-box">
            <h4>图片提示词</h4>
            <p>${promptFor(active, "image")}</p>
          </div>
          <div class="prompt-box">
            <h4>视频提示词</h4>
            <p>${promptFor(active, "video")}</p>
          </div>
        </div>
        <div class="actions" style="margin-top: 14px;">
          <button class="btn secondary" data-action="generateImage">生成图片</button>
          <button class="btn secondary" data-action="generateVideo">生成视频</button>
          <button class="btn warn" data-action="lockAsset" data-id="${active.id}">${state.lockedAssets.has(active.id) ? "已保留这一版" : "保留这一版"}</button>
        </div>
      </div>
    </div>
  `;
}

function promptFor(item, type) {
  if (type === "image") {
    return `16:9，3D卡通音乐课件画面，${item.visual}，真实精美背景，儿童友好，画面留出版面空间，无文字、无logo、无水印。`;
  }
  return `${item.motion}。人物脸部保持稳定，动作自然，适合课堂展示，不出现文字，不变形。`;
}

function renderPreview() {
  const slide = storyValue(storyboard[state.activeSlide] || storyboard[0]);
  return `
    ${sectionHead("PPT预览", "左侧切换页面，中间查看当前页，右侧确认可编辑文字层。当前链接的是已有PPT工程稿。", `
      <a class="btn" href="./downloads/绿色的祖国-17页PPT工程稿V4.pptx" download>下载PPT工程稿</a>
    `)}
    <div class="ppt-grid">
      <div class="thumb-list">
        ${storyboard.map((raw, index) => {
          const item = storyValue(raw);
          return `
          <button class="thumb-btn ${index === state.activeSlide ? "active" : ""}" data-slide="${index}">
            <img src="${item.img}" alt="${item.title}" />
          </button>
        `;
        }).join("")}
      </div>
      <div class="slide-stage"><img src="${slide.img}" alt="${slide.title}" /></div>
      <div class="element-list">
        ${editableElements.map(([label, value]) => `
          <div class="element-row">
            <label>${label}</label>
            <input class="edit-input" value="${value}" />
          </div>
        `).join("")}
        <button class="btn secondary" data-jump="assets">重新生成本页素材</button>
        <button class="btn sky" data-action="exportEdits">导出修改意见</button>
      </div>
    </div>
  `;
}

function renderExport() {
  return `
    ${sectionHead("导出产品包", "第一版先导出已有工程稿和文档。完整网站上线后，这里会打包PPT、教案、图片、视频和音频。")}
    <div class="export-list">
      ${exportRow("可编辑PPT工程稿", "17页PPTX，可继续人工修改动画、文字、素材。", "./downloads/绿色的祖国-17页PPT工程稿V4.pptx")}
      ${exportRow("配套教案", "V4教案初稿，适合专业音乐老师二次修改。", "./downloads/绿色的祖国-教案V4.md")}
      ${exportRow("分镜脚本", "17页课件脚本，可作为PPT生成和素材生成依据。", "./downloads/绿色的祖国-分镜脚本V4.md")}
      ${exportRow("完整PPT预览图", "17页完整工程稿预览，用于快速沟通审美和流程。", "./assets/contact-sheet.png")}
    </div>
  `;
}

function exportRow(title, sub, href) {
  return `
    <div class="export-row">
      <div><strong>${title}</strong><span>${sub}</span></div>
      <a class="btn secondary" href="${href}" download>下载</a>
    </div>
  `;
}

function renderInspector() {
  const c = counts();
  const current = steps.find(item => item.id === state.step);
  const checks = [
    ["教师人工修改教案", c.lesson === lessonSections.length],
    ["分镜逐页确认", c.story === storyboard.length],
    ["素材逐页锁定", c.assets === storyboard.length],
    ["PPT保持可编辑", true],
    ["音频按钮可替换", true]
  ];
  document.getElementById("inspector").innerHTML = `
    <h3>${current.title}质量检查</h3>
    <div class="mini-block">
      <strong>当前进度</strong>
      <div class="progress-bar"><span style="width:${percent(c.lesson + c.story + c.assets, lessonSections.length + storyboard.length * 2)}%"></span></div>
      <p>${c.lesson + c.story + c.assets} 项已确认，共 ${lessonSections.length + storyboard.length * 2} 项。</p>
    </div>
    <div class="qa-list">
      ${checks.map(([label, ok]) => `
        <div class="qa-item">
          <strong>${label}</strong>
          <span class="status-pill ${ok ? "" : "needs"}">${ok ? "通过" : "需确认"}</span>
        </div>
      `).join("")}
    </div>
    <div class="mini-block" style="margin-top:12px;">
      <strong>工作原则</strong>
      <p>AI负责初稿、分镜和素材提效；音乐老师负责课程准确性；PPT最终保持文字、按钮、乐谱和素材可修改。</p>
    </div>
    <button class="btn secondary" data-action="resetDemo" style="width:100%;">重置演示状态</button>
  `;
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function lessonMarkdown() {
  return lessonSections.map(item => {
    const text = state.lessonDrafts[item.id] || item.text;
    return `## ${item.title}\n\n${text}`;
  }).join("\n\n");
}

document.addEventListener("input", event => {
  const editor = event.target.closest("[data-editor]");
  const storyEditor = event.target.closest("[data-story-field]");
  const promptEditor = event.target.closest("[data-prompt]");
  if (editor) {
    state.lessonDrafts[editor.dataset.editor] = editor.value;
  }
  if (storyEditor) {
    const id = storyEditor.dataset.storyId;
    const field = storyEditor.dataset.storyField;
    state.storyDrafts[id] = {
      ...(state.storyDrafts[id] || {}),
      [field]: storyEditor.value
    };
  }
  if (promptEditor) {
    state.promptDrafts[promptEditor.dataset.prompt] = promptEditor.value;
  }
  saveState();
});

document.addEventListener("click", event => {
  const stepBtn = event.target.closest("[data-step]");
  const jumpBtn = event.target.closest("[data-jump]");
  const lessonBtn = event.target.closest("[data-lesson]");
  const assetBtn = event.target.closest("[data-asset]");
  const slideBtn = event.target.closest("[data-slide]");
  const actionBtn = event.target.closest("[data-action]");

  if (stepBtn) state.step = stepBtn.dataset.step;
  if (jumpBtn) state.step = jumpBtn.dataset.jump;
  if (lessonBtn) {
    state.activeLesson = lessonBtn.dataset.lesson;
    state.activeStory = "";
  }
  if (assetBtn) state.activeAsset = assetBtn.dataset.asset;
  if (slideBtn) state.activeSlide = Number(slideBtn.dataset.slide);

  if (actionBtn) {
    const action = actionBtn.dataset.action;
    const id = actionBtn.dataset.id;
    if (action === "saveLesson") alert("教案修改已保存在本机浏览器。");
    if (action === "savePrompts") alert("GPT提示词已保存。正式接入API时会从后端读取这套提示词。");
    if (action === "simulateGptLesson") alert("模拟：GPT会根据教材、乐谱、歌词、参考课件和这套提示词生成教案初稿，老师再人工修改确认。");
    if (action === "simulateGptStoryboard") alert("模拟：GPT会根据老师确认后的教案生成完整PPT分镜，本项目为17页，不再固定为5页。");
    if (action === "confirmLesson") state.confirmedLessons.add(id);
    if (action === "polishLesson") {
      const section = lessonSections.find(item => item.id === id);
      state.lessonDrafts[id] = `${state.lessonDrafts[id] || section.text}\n\n【老师修改提示】请根据本班学生情况调整提问难度、示范方式和课堂用语。`;
    }
    if (action === "confirmStory") {
      state.confirmedStory.add(id);
      state.activeStory = "";
    }
    if (action === "editStory") {
      state.step = "storyboard";
      state.activeStory = id;
    }
    if (action === "closeStory") state.activeStory = "";
    if (action === "saveStory") alert("分镜修改已保存，后续素材提示词会使用修改后的内容。");
    if (action === "lockAsset") state.lockedAssets.add(id);
    if (action === "generateImage" || action === "generateVideo") {
      const active = storyboard.find(item => item.id === state.activeAsset);
      alert(`${active.title}：已模拟提交${action === "generateImage" ? "生图" : "图生视频"}任务。接入即梦接口后这里会显示真实结果。`);
    }
    if (action === "downloadLesson") downloadText("绿色的祖国-老师修改版教案.md", lessonMarkdown());
    if (action === "exportEdits") {
      const rows = [...document.querySelectorAll(".element-row")].map(row => {
        const label = row.querySelector("label")?.textContent || "";
        const value = row.querySelector("input")?.value || "";
        return `${label}：${value}`;
      });
      downloadText("绿色的祖国-PPT修改意见.txt", "当前页可编辑文字层修改意见：\n\n" + rows.join("\n"));
    }
    if (action === "resetDemo") {
      localStorage.removeItem("musicCoursewareStep");
      localStorage.removeItem("activeLesson");
      localStorage.removeItem("activeStory");
      localStorage.removeItem("activeAsset");
      localStorage.removeItem("activeSlide");
      localStorage.removeItem("confirmedLessons");
      localStorage.removeItem("confirmedStory");
      localStorage.removeItem("lockedAssets");
      localStorage.removeItem("lessonDrafts");
      localStorage.removeItem("storyDrafts");
      localStorage.removeItem("promptDrafts");
      location.reload();
    }
  }

  render();
});

render();
