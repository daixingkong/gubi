/* ==========================================================================
   ARCHITECTURE & LANDSCAPE PORTFOLIO — INTERACTIVE CONTROLLER
   ========================================================================== */

const CAD_DRAWINGS = [
  {
    id: 'shui_plan',
    tab: '01 · 滨水景观总平',
    title: '山湖叠韵 · 滨水景观方案总平面 CAD',
    filename: '滨水景观设计-方案总平面图.dxf / .dwg',
    scale: '1:500',
    project: 'Project 01 · 重庆高校山地滨水景观',
    entities: 7774,
    layers: 85,
    dim: '155.7 m × 113.1 m',
    blueprintImg: 'assets/cad/cad_shui_plan.png',
    colorImg: 'assets/images/shui/map_01_masterplan.jpg',
    desc: '基于重庆实测地形 DWG（159 个 CQGC 高程点）精准套绘，完成 10,773.85 ㎡ 用地红线内环湖慢行道、6 级嵌草剧场、架空栈道、东北三级叠水湿地与 92 株乡土乔木定位的分层施工图级表达。',
    topLayers: [
      { name: '地形 (Survey Contours)', count: 1279 },
      { name: '坐标 / CQGC 高程点', count: 390 },
      { name: '规划 / 周边教学楼底图', count: 297 },
      { name: 'DESIGN_绿化乔木 (92株定位)', count: 184 },
      { name: 'DESIGN_照明设施 (3000K/4000K)', count: 40 },
      { name: 'DESIGN_叠水与海绵湿地', count: 18 },
      { name: 'DESIGN_节点标注与说明', count: 16 },
      { name: 'DESIGN_道路与铺装', count: 9 }
    ],
    interactive: null
  },
  {
    id: 'chashi_plan',
    tab: '02 · 曲水茶院平面',
    title: '曲水茶院 · 建筑一层/二层及总图 CAD 底图',
    filename: '曲水茶院_平面及总图底图.dxf',
    scale: '1:100',
    project: 'Project 02 · 新中式临湖茶室建筑',
    entities: 1159,
    layers: 17,
    dim: '21.6 m × 15.6 m (建筑) / 90×90 m (总图)',
    blueprintImg: 'assets/cad/cad_chashi_plan.png',
    colorImg: 'assets/images/chashi/render_01_lakeside.jpg',
    desc: '严格按国标建筑制图规范分设 17 个标准图层（轴网、柱网、墙体、门窗、楼梯、家具、尺寸链、流线与场地等高线），总建面 487.50 ㎡、室内 74 座精准落位。',
    topLayers: [
      { name: '05-DOOR-WIN (门窗洞口)', count: 275 },
      { name: '09-DIM (三道标准尺寸链)', count: 204 },
      { name: '03-COLUMN (结构柱网)', count: 168 },
      { name: '04-WALL (内外墙体)', count: 106 },
      { name: '07-FURNITURE (茶座与吧台)', count: 98 },
      { name: '02-AXIS-NO (轴号圈标注)', count: 88 },
      { name: '06-STAIR (双跑 22 级观景楼梯)', count: 54 },
      { name: '01-AXIS (1-6 / A-E 轴网)', count: 22 }
    ],
    interactive: {
      label: '打开「曲水茶院」交互式 SVG 各层平面图（点击房间查指标）',
      url: 'assets/interactive/chashi_plan.html'
    }
  },
  {
    id: 'chashi_elev',
    tab: '02 · 曲水茶院立剖面',
    title: '曲水茶院 · 南/东立面及 1-1/2-2 剖面 CAD',
    filename: '曲水茶院_立面及剖面底图.dxf',
    scale: '1:100',
    project: 'Project 02 · 新中式临湖茶室建筑',
    entities: 1647,
    layers: 11,
    dim: '主檐口 +6.900 / 屋脊 +8.400 / 坡度 1:3.5',
    blueprintImg: 'assets/cad/cad_chashi_elev.png',
    colorImg: 'assets/images/chashi/render_02_interior.jpg',
    desc: '平立剖严格投影对位，精确表达四级亲水标高过渡（-0.800 湖面 → -0.450 木平台 → ±0.000 檐廊 → +0.150 表演台）、两层通高 7.2 m 表演厅木构梁架与天光水庭院剖切关系。',
    topLayers: [
      { name: '04-SECTION-CUT (剖切结构与填充)', count: 642 },
      { name: '05-DOOR-WIN (立面木格栅与幕墙)', count: 409 },
      { name: '08-LEVEL-DIM (标高符号与竖向尺寸)', count: 291 },
      { name: '07-LANDSCAPE (亲水驳岸与修竹配景)', count: 112 },
      { name: '03-ELEV-OUTLINE (建筑外轮廓线)', count: 47 },
      { name: '06-ROOF-TILE (1:3.5 坡屋面瓦楞)', count: 40 },
      { name: '01-AXIS / 02-AXIS-NO (立面轴网)', count: 66 }
    ],
    interactive: {
      label: '打开「曲水茶院」交互式平立剖深化图纸（南/东立面 & 纵横剖面）',
      url: 'assets/interactive/chashi_elev.html'
    }
  },
  {
    id: 'villa_cn_plan',
    tab: '03 · 富源半山雅墅 (新中式)',
    title: '富源半山雅墅 · 新中式园林景观总平面 CAD',
    filename: '03_富源晏总半山别墅_园林景观总平面图.dxf',
    scale: '1:150',
    project: 'Project 03 · 云南富源高海拔半山雅墅',
    entities: 1231,
    layers: 11,
    dim: '33.85 m × 22.42 m (738.57 ㎡)',
    blueprintImg: 'assets/cad/cad_villa_cn_plan.png',
    colorImg: 'assets/images/villa_cn/board_01_masterplan.jpg',
    desc: '1:1 毫米级套绘原始测绘 DWG（建筑墙体、车棚与东北既有圆井零误差对位），清晰分层表达 78.4 ㎡ 引泉生态水系、西北隅隐翠茶亭、三合一无障碍环路及防风/落叶林带。',
    topLayers: [
      { name: '01_BASE_BLDG (既有别墅测绘底图)', count: 990 },
      { name: '07_BAMBOO_SHRUBS (障景竹韵与乡土灌木)', count: 87 },
      { name: '05_TREES_EVERGREEN (北/东常绿防风林)', count: 48 },
      { name: '08_ANNOTATIONS (16节点索引与标尺)', count: 44 },
      { name: '06_TREES_DECIDUOUS (西侧落叶控西晒林)', count: 21 },
      { name: '03_WATER_ROCKS (喀斯特叠瀑与生态池)', count: 19 },
      { name: '02_PATHS_PAVING (三合一无障碍环路)', count: 13 },
      { name: '04_PAVILION_WALLS (隐翠茶亭与照壁)', count: 8 }
    ],
    interactive: null
  },
  {
    id: 'villa_fr_plan',
    tab: '04 · 富源半山雅墅 (法式古典)',
    title: '富源半山雅墅 · 法式古典对称庄园总平面 CAD',
    filename: '03_法式古典庄园_园林景观总平面图.dxf',
    scale: '1:150',
    project: 'Project 04 · 同场地法式古典风格深化',
    entities: 1185,
    layers: 12,
    dim: '33.85 m × 22.42 m (738.57 ㎡)',
    blueprintImg: 'assets/cad/cad_villa_fr_plan.png',
    colorImg: 'assets/images/villa_fr/board_01_masterplan.jpg',
    desc: '同一测绘底图下重构严谨的法式几何秩序：东西主轴（y=8.6 m）精准对齐客厅西窗、直径 6.3 m 三层圆形喷泉、南北对称刺绣模纹花坛、西北八角穹顶茶亭与 2.1 m 修剪绿墙。',
    topLayers: [
      { name: '01_BASE_BLDG (既有欧式别墅测绘底图)', count: 990 },
      { name: '07_CYPRESS_EVERGREEN (法式列植塔柏树阵)', count: 93 },
      { name: '09_ANNOTATIONS (法式庄园16节点索引)', count: 33 },
      { name: '05_PARTERRE_HEDGE (刺绣模纹与修剪绿墙)', count: 18 },
      { name: '08_DECIDUOUS_ALLEE (西侧落叶树阵大道)', count: 18 },
      { name: '03_VERSAILLES_PATHS (正交凡尔赛石材环路)', count: 16 },
      { name: '04_FOUNTAIN_WATER (圆形喷泉与直线水渠)', count: 9 },
      { name: '06_GAZEBO_PERGOLA (八角穹顶亭与罗马柱廊)', count: 5 },
      { name: '02_FRENCH_AXIS (十字主副礼序轴线)', count: 2 }
    ],
    interactive: null
  }
];

/* Helper: map original asset path to lightweight WebP preview path */
function toThumb(path) {
  if (!path || path.startsWith('assets/thumbs/')) return path;
  return path.replace(/^assets\//, 'assets/thumbs/').replace(/\.(jpg|jpeg|png)$/i, '.webp');
}

const SU_MODELS = [
  {
    id: 'villa_cn',
    title: '富源半山雅墅 · 新中式 1:1 实景漫游',
    badge: 'SU + WebGL2 实时阴影',
    desc: '支持冬至 41.0° / 夏至 87.9° / 夏季午后西晒 32° 实时阴影校核、6 个预设机位、冬季落叶态与 16 节点标注开关。',
    preview: 'assets/thumbs/images/villa_cn/board_03_3d_views.webp',
    url: 'assets/interactive/villa_cn_3d.html'
  },
  {
    id: 'chashi',
    title: '曲水茶院 · 建筑 1:1 三维模型',
    badge: '43 构件 · 24,618 三角面',
    desc: '完整建筑柱网、双坡屋面、滨水木栈道与天光水庭院三维模型，支持材质实体 / SU 白模推敲 / 结构线框与逐构件隐藏检视。',
    preview: 'assets/thumbs/images/chashi/render_01_lakeside.webp',
    url: 'assets/interactive/chashi_3d.html'
  },
  {
    id: 'villa_fr',
    title: '富源半山雅墅 · 法式古典庄园 SU 模型',
    badge: '24 构件 · Ruby 参数化生成',
    desc: '三层圆形喷泉、八角古典穹顶茶亭、罗马柱紫藤拱廊、修剪绿篱墙与塔柏树阵 1:1 模型，支持材质 / 白模 / 线框实时切换。',
    preview: 'assets/thumbs/images/villa_fr/board_03_3d_views.webp',
    url: 'assets/interactive/villa_fr_3d.html'
  }
];

const SHUI_MAPS = [
  {
    key: '01', label: '01 彩色总平', title: '方案彩色总平面图 (原图比例 1:500)',
    meta: '总用地 10,773.85 ㎡ · 中心湖域 4,507.87 ㎡ · 陆地绿化率 65.1%',
    img: 'assets/images/shui/map_01_masterplan.jpg',
    desc: '基于“一湖、一环、双心、四区、八景”空间骨架，完整表达 283.15 m 四类柔性生态驳岸、317.2 m 环湖无障碍慢行环道与八大校园滨水核心节点落位。'
  },
  {
    key: '02', label: '02 景观分区', title: '四大功能分区结构分析图',
    meta: '迎水礼序区 · 书香亲水区 · 叠谷海绵区 · 活力剧场区',
    img: 'assets/images/shui/map_02_zoning.jpg',
    desc: '紧扣北岸二教学楼、东侧高台教学楼与西南实验楼的校园学术脉络，实现动静分离：北/西静谧阅读亲水，南/东南承载逾 1,065 ㎡ 阳光音乐节与社团展演主场。'
  },
  {
    key: '03', label: '03 八大节点', title: '八大核心景观节点定位分析图',
    meta: '洄澜水门 · 临波书阁 · 落英跌谷 · 东篱云阶 · 枕山剧场 · 晴川草坪 · 望湖茗亭 · 柳岸花径',
    img: 'assets/images/shui/map_03_nodes.jpg',
    desc: '依重庆山地 9.94 m 真实高差串联八大记忆点，从 +292.5 m 东北叠水低谷到 +300.5 m 东南制高望湖茗亭，步移景异。'
  },
  {
    key: '04', label: '04 慢行流线', title: '校园道路与全龄无障碍慢行流线分析图',
    meta: '一级环湖环道 317.2 m (宽 2.5~3.0 m) · 二级山地步道与折返坡道 231.0 m',
    img: 'assets/images/shui/map_04_circulation.jpg',
    desc: '无缝衔接周边 6 处教学组团出入口，东岸以 1:12 无障碍折返坡道消化 6.2 m 陡坡高差，东北架设跨谷栈桥形成完整校园慢行闭环。'
  },
  {
    key: '05', label: '05 海绵生态', title: '绿化水体与海绵校园生态分析图',
    meta: '综合蓝绿率 81.7% · 雨水花园 193.70 ㎡ · 透水铺装率 ≥ 75%',
    img: 'assets/images/shui/map_05_sponge.jpg',
    desc: '落实“渗、滞、蓄、净、用、排”六字方针，将东北角低于常水位 2.7 m 的天然负高差低谷化弊为利，打造三级青石溢流跌水与梯级净水湿地。'
  },
  {
    key: '06', label: '06 地形视线', title: '159 个实测高程点地形与景观视线分析图',
    meta: '实测高程 291.26 m ~ 301.20 m · 常水位 294.00 m · 主导风向 NNW (338°)',
    img: 'assets/images/shui/map_06_topo.jpg',
    desc: '解析 DWG 实测高程构建真实数字地形模型，明确东南制高俯瞰视廊与南北轴线对景通廊，严控视线走廊内乔木遮挡并引导夏季湖风穿堂。'
  },
  {
    key: '07', label: '07 材质铺装', title: '地域性铺装材质与构筑物配置图',
    meta: 'M1 重庆荔枝面花岗岩 · M2 透水混凝土 · M3 碳化重竹防腐木 · M4 嵌草青石阶 · M5 古铜耐候钢',
    img: 'assets/images/shui/map_07_paving.jpg',
    desc: '精选防滑耐磨、契合巴渝山地气质且适应重庆湿热多雨气候的五大材质体系，硬质铺装透水率达 75% 以上。'
  },
  {
    key: '08', label: '08 夜景照明', title: '校园防眩光夜景照明配置图',
    meta: '3000K 暖白主基调 · 4000K 水景冰蓝点缀 · 环湖 16 m 间距低眩光庭院灯',
    img: 'assets/images/shui/map_08_lighting.jpg',
    desc: '严控教学楼方向防眩光标准，通过亲水栈道与剧场 6 级踏步暗藏 IP67 洗脚灯带，结合雕塑、亭廊与跌水窄光束投光，营造“水映星灯”的温馨夜间校园客厅。'
  },
  {
    key: '09', label: '09 植物配置', title: '重庆山地乡土植物四季配置图',
    meta: '92 株骨干乔木 · 黄葛树/蓝花楹/乌桕/水杉 · 复层乔灌草水生群落',
    img: 'assets/images/shui/map_09_planting.jpg',
    desc: '以重庆市树黄葛树、香樟为常绿骨架，春季西岸蓝花楹与早樱花廊、秋季东坡乌桕银杏彩叶、东北水杉湿地挺水净水植物，达成四季有景。'
  },
  {
    key: '10', label: '10 立面剖面', title: '地形竖向剖面图与南岸滨水天际线展开立面图',
    meta: 'A-A\' 南北核心剖面 · B-B\' 东西全园剖面 · C-C\' 叠水湿地大样 · D-D\' 滨水天际线',
    img: 'assets/images/shui/map_10_sections.jpg',
    desc: '依据实测绝对高程精准绘制 4 组竖向剖立面图纸，清晰核验 6 级扇形剧场坡比、亲水挑台标高及东北 2.7 m 跌水堰溢流高程关系。'
  }
];

const PLAZA_SHEETS = [
  {
    key: '01', label: '2-1 总平面图', title: '城市广场总平面图与八大节点索引（1:500）',
    meta: '一核 · 一轴 · 两带 · 3主5次8大节点 · 2主3次出入口',
    img: 'assets/images/plaza/sheet_2_1_plan.jpg',
    desc: '场地位于城市主干道交叉口与西北钢结构建筑群交汇处，采用“东南林荫缓冲降噪、西北开放共享对话”策略，以中央椭圆镜面水景雕塑广场为核心，衔接环翠木韵休憩廊与东侧文化长廊。'
  },
  {
    key: '02', label: '2-2 功能与交通', title: '六大功能分区与三级无障碍交通流线分析',
    meta: '动态活力核 → 静态林荫休憩环 → 生态缓冲外带 · 人车分流',
    img: 'assets/images/plaza/sheet_2_2_analysis.jpg',
    desc: '由内向外形成三级圈层功能递进；外围市政车行与内部纯步行系统严格人车分流，构建一级主轴（4–6m）、二级外环漫步道（2.5–3.5m）与三级生态穿行小径（1.5m）无障碍慢行网。'
  },
  {
    key: '03', label: '2-3 节点与构思', title: '主次景观节点视线分析与四步构思推演',
    meta: '主景观轴线（东南门户—核心雕塑—西北展演界面）· 海绵微地形',
    img: 'assets/images/plaza/sheet_2_3_concept.jpg',
    desc: '四步图文推演清晰展示场地文脉回应、向心骨架生成、人车分流组织与微地形雨水花园滞蓄策略，串联合抱式弧形木廊与 3 主 5 次共 8 处主题节点。'
  },
  {
    key: '04', label: '3-1 植物专项', title: '复层乔灌草植物种植专项设计与名录表',
    meta: '49 株骨干乔木（榉树/银杏/香樟/染井吉野樱）· 四季季相交替',
    img: 'assets/images/plaza/sheet_3_1_planting.jpg',
    desc: '外围香樟密植隔噪滞尘，弧廊周边配榉树、银杏形成林荫微气候，东侧长廊列植染井吉野樱，下层结合无尽夏绣球、玉簪、细叶芒与西南黄菖蒲雨水花园，达成四季有景。'
  },
  {
    key: '05', label: '3-2 铺装与 1:10 详图', title: '广场铺装专项布置与三幅 1:10 建筑构造剖面详图',
    meta: 'P1–P5 模数石材/菠萝格木/高透水砖 · DN100 穿孔渗排盲管',
    img: 'assets/images/plaza/sheet_3_2_paving.jpg',
    desc: '清晰划分浅灰荔枝面花岗岩、深灰火烧面嵌边、菠萝格防腐木、生态透水砖及人字纹防滑石材 5 类铺装，配套 3 幅 1:10 施工级构造剖面详图，涵盖基层压实、透水蓄水与坐凳收边做法。'
  },
  {
    key: '06', label: '3-3 小品平立剖 1:20', title: '弧形木质休憩廊与韵律文化灯柱平立剖详图',
    meta: '控制半径 R=18500mm · 105° 人体工学靠背 · 6.0m 模数灯柱 12 组',
    img: 'assets/images/plaza/sheet_3_3_furniture.jpg',
    desc: '深化两大核心定制小品：弧形菠萝格木坐凳配 105° 靠背与挑口暗藏 IP67 暖白 LED 洗脚灯带；东侧 2.4m 镂空氟碳铝板文化灯柱（380×380mm）内置磨砂亚克力匀光罩，附 1:50/1:20 平立剖构造图。'
  },
  {
    key: '07', label: '3-4 核心水景 1:50', title: '中央椭圆镜面叠水雕塑池专项设计与全断面剖面',
    meta: '长轴 14600mm × 短轴 9800mm · 180mm 安全浅水 · 旱/湿双模式',
    img: 'assets/images/plaza/sheet_3_4_water.jpg',
    desc: '中央 +5.800 拉丝不锈钢/仿铜双翼地标雕塑坐落于微地形苔石草岛，四周环绕 180mm 镜面浅水池（C30 P6 抗渗混凝土 + 4mm SBS 防水），配地埋闭式循环净化井，支持夏季降温与冬季枯山水双模式切换。'
  },
  {
    key: '08', label: 'A3 定稿汇总展板', title: '《环韵 · 城角绿核》A3 横屏定稿汇总展板',
    meta: '420 × 297 mm · 植物种植 + 铺装 1:10 详图 + 鸟瞰与节点效果',
    img: 'assets/images/plaza/sheet_final_summary.jpg',
    desc: '单张 A3 横屏高密度整合植物名录、铺装构造详图、整体鸟瞰及近人尺度透视，展示清晰的模块化网格排版与工程深化表达能力。'
  }
];

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initCadLab();
  initSuWorkshop();
  initShuiAnalysisDeck();
  initPlazaSheetsDeck();
  initDualStyleCompare();
  initBoardFilters();
  initLightbox();
  initStudioModal();
});

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  // GPU-composited scroll progress throttled via requestAnimationFrame (zero reflow)
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      const ratio = Math.min(1, Math.max(0, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    });
  }, { passive: true });

  // Use IntersectionObserver instead of querying offsetTop on every scroll tick
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const id = '#' + en.target.id;
          navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-22% 0px -65% 0px', threshold: 0 });
    sections.forEach(sec => io.observe(sec));
  }
}

/* ==========================================================================
   CAD BLUEPRINT LAB
   ========================================================================== */
let currentCadIdx = 0;
let cadShowColor = false;

function initCadLab() {
  const tabsEl = document.getElementById('cad-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = CAD_DRAWINGS.map((d, idx) => `
    <button class="cad-tab ${idx === 0 ? 'active' : ''}" data-cad="${idx}">
      <span>${d.tab}</span>
      <span class="scale-tag">${d.scale}</span>
    </button>
  `).join('');

  tabsEl.querySelectorAll('.cad-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCadIdx = +btn.dataset.cad;
      cadShowColor = false;
      renderCadState();
    });
  });

  document.getElementById('btn-cad-mode-bp').addEventListener('click', () => {
    cadShowColor = false;
    renderCadState();
  });
  document.getElementById('btn-cad-mode-col').addEventListener('click', () => {
    cadShowColor = true;
    renderCadState();
  });
  document.getElementById('cad-img-stage').addEventListener('click', () => {
    const d = CAD_DRAWINGS[currentCadIdx];
    const src = cadShowColor ? d.colorImg : d.blueprintImg;
    const cap = cadShowColor ? `${d.title} — 对应彩色方案/效果对比` : `${d.title} (${d.filename} · ${d.scale})`;
    openLightboxSingle(src, cap, `${d.entities.toLocaleString()} 矢量图元 · ${d.layers} 标准图层`);
  });

  renderCadState();
}

function renderCadState() {
  const d = CAD_DRAWINGS[currentCadIdx];
  document.querySelectorAll('.cad-tab').forEach((b, i) => b.classList.toggle('active', i === currentCadIdx));

  document.getElementById('btn-cad-mode-bp').classList.toggle('active', !cadShowColor);
  document.getElementById('btn-cad-mode-col').classList.toggle('active', cadShowColor);

  const imgEl = document.getElementById('cad-main-img');
  imgEl.src = toThumb(cadShowColor ? d.colorImg : d.blueprintImg);
  imgEl.alt = d.title;

  document.getElementById('cad-vp-meta').textContent = `${d.project}  |  ${d.dim}  |  SCALE ${d.scale}`;
  document.getElementById('cad-title').textContent = d.title;
  document.getElementById('cad-fname').textContent = d.filename;
  document.getElementById('cad-desc').textContent = d.desc;
  document.getElementById('cad-stat-ent').textContent = d.entities.toLocaleString();
  document.getElementById('cad-stat-lay').textContent = d.layers;
  document.getElementById('cad-stat-scl').textContent = d.scale;

  const maxCnt = Math.max(...d.topLayers.map(l => l.count), 1);
  document.getElementById('cad-layer-list').innerHTML = d.topLayers.map(l => {
    const pct = Math.max(4, Math.round((l.count / maxCnt) * 100));
    return `
      <div class="layer-row">
        <span class="layer-name" title="${l.name}">${l.name}</span>
        <span class="layer-cnt">${l.count}</span>
        <div class="layer-bar"><i style="width:${pct}%"></i></div>
      </div>
    `;
  }).join('');

  const launchBox = document.getElementById('cad-interactive-box');
  if (d.interactive) {
    launchBox.style.display = 'flex';
    const btn = document.getElementById('btn-cad-launch');
    btn.textContent = d.interactive.label;
    btn.onclick = () => openStudioModal(d.title, d.interactive.url);
  } else {
    launchBox.style.display = 'none';
  }
}

/* ==========================================================================
   SKETCHUP 3D WORKSHOP (CLICK-TO-LAUNCH FOR ZERO IDLE GPU LOAD)
   ========================================================================== */
let currentSuIdx = 0;
let suActive = false;

function initSuWorkshop() {
  const tabs = document.querySelectorAll('.su-tab');
  const frame = document.getElementById('su-iframe');
  const lbl = document.getElementById('su-stage-label');
  const fsBtn = document.getElementById('btn-su-fullscreen');
  const stopBtn = document.getElementById('btn-su-stop');
  const cover = document.getElementById('su-cover');
  const coverBg = document.getElementById('su-cover-bg');
  const coverTitle = document.getElementById('su-cover-title');
  const coverDesc = document.getElementById('su-cover-desc');
  const launchBtn = document.getElementById('btn-su-launch');

  function updateCover(m) {
    coverBg.src = m.preview;
    coverTitle.textContent = m.title;
    coverDesc.textContent = m.desc;
  }

  function launchCurrent() {
    const m = SU_MODELS[currentSuIdx];
    suActive = true;
    cover.classList.add('hidden');
    frame.src = m.url;
    if (stopBtn) stopBtn.style.display = 'inline-block';
    lbl.textContent = `运行中：${m.title} — ${m.desc}`;
  }

  function stopSu() {
    suActive = false;
    frame.src = 'about:blank';
    cover.classList.remove('hidden');
    if (stopBtn) stopBtn.style.display = 'none';
    const m = SU_MODELS[currentSuIdx];
    lbl.textContent = `待机省电模式（点击下方启动 3D）：${m.title}`;
  }

  function selectSu(idx, autoLaunch) {
    currentSuIdx = idx;
    const m = SU_MODELS[idx];
    tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
    updateCover(m);
    if (autoLaunch || suActive) {
      launchCurrent();
    } else {
      lbl.textContent = `待机省电模式（点击下方启动 3D）：${m.title}`;
    }
  }

  tabs.forEach((tab, idx) => tab.addEventListener('click', () => selectSu(idx, true)));
  if (launchBtn) launchBtn.addEventListener('click', launchCurrent);
  if (stopBtn) stopBtn.addEventListener('click', stopSu);
  fsBtn.addEventListener('click', () => {
    const m = SU_MODELS[currentSuIdx];
    openStudioModal(m.title, m.url);
  });

  // Initial lightweight standby state (no WebGL context until user clicks)
  selectSu(0, false);
}

/* ==========================================================================
   PROJECT 01 — 10-MAP ANALYSIS DECK
   ========================================================================== */
function initShuiAnalysisDeck() {
  const pillsEl = document.getElementById('shui-map-pills');
  if (!pillsEl) return;

  let cur = 0;
  pillsEl.innerHTML = SHUI_MAPS.map((m, i) => `
    <button class="map-pill ${i === 0 ? 'active' : ''}" data-idx="${i}">${m.label}</button>
  `).join('');

  const imgEl = document.getElementById('shui-deck-img');
  const metaEl = document.getElementById('shui-deck-meta');
  const titleEl = document.getElementById('shui-deck-title');
  const descEl = document.getElementById('shui-deck-desc');

  function renderMap(idx) {
    cur = idx;
    const m = SHUI_MAPS[idx];
    pillsEl.querySelectorAll('.map-pill').forEach((b, i) => b.classList.toggle('active', i === idx));
    imgEl.src = toThumb(m.img);
    imgEl.alt = m.title;
    metaEl.textContent = `ANALYSIS SHEET ${m.key} / 10  ·  ${m.meta}`;
    titleEl.textContent = m.title;
    descEl.textContent = m.desc;
  }

  pillsEl.querySelectorAll('.map-pill').forEach(btn => {
    btn.addEventListener('click', () => renderMap(+btn.dataset.idx));
  });

  document.getElementById('shui-deck-zoom').addEventListener('click', () => {
    const items = SHUI_MAPS.map(m => ({ src: m.img, title: m.title, sub: m.meta }));
    openLightboxGallery(items, cur);
  });

  renderMap(0);
}

/* ==========================================================================
   PROJECT 05 — 8-BOARD URBAN PLAZA SPECIALIST DECK
   ========================================================================== */
function initPlazaSheetsDeck() {
  const pillsEl = document.getElementById('plaza-sheet-pills');
  if (!pillsEl) return;

  let cur = 0;
  pillsEl.innerHTML = PLAZA_SHEETS.map((s, i) => `
    <button class="map-pill ${i === 0 ? 'active' : ''}" data-idx="${i}">${s.label}</button>
  `).join('');

  const imgEl = document.getElementById('plaza-deck-img');
  const metaEl = document.getElementById('plaza-deck-meta');
  const titleEl = document.getElementById('plaza-deck-title');
  const descEl = document.getElementById('plaza-deck-desc');

  function renderSheet(idx) {
    cur = idx;
    const s = PLAZA_SHEETS[idx];
    pillsEl.querySelectorAll('.map-pill').forEach((b, i) => b.classList.toggle('active', i === idx));
    imgEl.src = toThumb(s.img);
    imgEl.alt = s.title;
    metaEl.textContent = `SPECIALIST SHEET ${s.key} / 08  ·  ${s.meta}`;
    titleEl.textContent = s.title;
    descEl.textContent = s.desc;
  }

  pillsEl.querySelectorAll('.map-pill').forEach(btn => {
    btn.addEventListener('click', () => renderSheet(+btn.dataset.idx));
  });

  document.getElementById('plaza-deck-zoom').addEventListener('click', () => {
    const items = PLAZA_SHEETS.map(s => ({ src: s.img, title: s.title, sub: s.meta }));
    openLightboxGallery(items, cur);
  });

  renderSheet(0);
}

/* ==========================================================================
   PROJECT 04 — PIXEL-ALIGNED DUAL-STYLE COMPARISON SLIDER
   ========================================================================== */
function initDualStyleCompare() {
  const vp = document.getElementById('compare-viewport');
  const overlay = document.getElementById('compare-overlay');
  const divider = document.getElementById('compare-divider');
  const imgLeft = document.getElementById('cmp-img-left');
  const imgRight = document.getElementById('cmp-img-right');
  const lblLeft = document.getElementById('cmp-lbl-left');
  const lblRight = document.getElementById('cmp-lbl-right');
  if (!vp) return;

  let pct = 50;
  function setPos(p) {
    pct = Math.max(0, Math.min(100, p));
    overlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = pct + '%';
  }

  let dragging = false;
  function updateFromClientX(clientX) {
    const r = vp.getBoundingClientRect();
    setPos(((clientX - r.left) / r.width) * 100);
  }
  vp.addEventListener('pointerdown', e => {
    dragging = true;
    vp.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  vp.addEventListener('pointermove', e => { if (dragging) updateFromClientX(e.clientX); });
  vp.addEventListener('pointerup', () => { dragging = false; });

  document.querySelectorAll('[data-cmp-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cmp-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.cmpMode === 'plan') {
        imgLeft.src = toThumb('assets/images/villa_cn/board_01_masterplan.jpg');
        imgRight.src = toThumb('assets/images/villa_fr/board_01_masterplan.jpg');
        lblLeft.textContent = '方案 A · 新中式自然山居总平 (LD-01)';
        lblRight.textContent = '方案 B · 法式古典对称庄园总平 (FL-01)';
      } else {
        imgLeft.src = toThumb('assets/images/villa_cn/board_03_3d_views.jpg');
        imgRight.src = toThumb('assets/images/villa_fr/board_03_3d_views.jpg');
        lblLeft.textContent = '方案 A · 新中式 3D 日照实测 (LD-03)';
        lblRight.textContent = '方案 B · 法式庄园 3D 实景 (FL-03)';
      }
      setPos(50);
    });
  });

  document.querySelectorAll('[data-cmp-pos]').forEach(btn => {
    btn.addEventListener('click', () => setPos(+btn.dataset.cmpPos));
  });

  setPos(50);
}

/* ==========================================================================
   05 / BOARD GALLERY FILTER
   ========================================================================== */
function initBoardFilters() {
  const btns = document.querySelectorAll('.board-filter-btn');
  const cards = document.querySelectorAll('.board-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(c => {
        const show = cat === 'all' || c.dataset.cat === cat;
        c.classList.toggle('hidden', !show);
      });
    });
  });
}

/* ==========================================================================
   HIGH-RES PAN & ZOOM LIGHTBOX LOUPE
   ========================================================================== */
let lbItems = [];
let lbIdx = 0;
let lbScale = 1, lbX = 0, lbY = 0;

function initLightbox() {
  // Wire all [data-lightbox] clickable elements
  const zoomables = Array.from(document.querySelectorAll('[data-lightbox]'));
  zoomables.forEach(el => {
    el.addEventListener('click', () => {
      const group = el.dataset.group;
      if (group) {
        const siblings = zoomables.filter(x => x.dataset.group === group);
        const items = siblings.map(x => ({
          src: x.dataset.lightbox,
          title: x.dataset.title || '',
          sub: x.dataset.sub || ''
        }));
        openLightboxGallery(items, siblings.indexOf(el));
      } else {
        openLightboxSingle(el.dataset.lightbox, el.dataset.title || '', el.dataset.sub || '');
      }
    });
  });

  const stage = document.getElementById('lb-stage');
  const img = document.getElementById('lb-img');

  function applyTransform() {
    img.style.transform = `translate(${lbX}px, ${lbY}px) scale(${lbScale})`;
    document.getElementById('lb-zoom-val').textContent = Math.round(lbScale * 100) + '%';
  }

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-zoom-in').addEventListener('click', () => { lbScale = Math.min(4.5, lbScale + 0.4); applyTransform(); });
  document.getElementById('lb-zoom-out').addEventListener('click', () => { lbScale = Math.max(0.6, lbScale - 0.4); if (lbScale <= 1) { lbX = 0; lbY = 0; } applyTransform(); });
  document.getElementById('lb-reset').addEventListener('click', () => { lbScale = 1; lbX = 0; lbY = 0; applyTransform(); });
  document.getElementById('lb-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lb-next').addEventListener('click', () => stepLightbox(1));

  stage.addEventListener('wheel', e => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    lbScale = Math.max(0.6, Math.min(4.5, lbScale + delta));
    if (lbScale <= 1) { lbX = 0; lbY = 0; }
    applyTransform();
  }, { passive: false });

  let pan = false, px = 0, py = 0;
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.lb-nav')) return;
    pan = true; px = e.clientX - lbX; py = e.clientY - lbY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e => {
    if (!pan) return;
    lbX = e.clientX - px;
    lbY = e.clientY - py;
    applyTransform();
  });
  stage.addEventListener('pointerup', () => pan = false);

  stage.addEventListener('dblclick', () => {
    if (lbScale > 1.1) { lbScale = 1; lbX = 0; lbY = 0; }
    else { lbScale = 2.2; }
    applyTransform();
  });

  window.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    const modal = document.getElementById('studio-modal');
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeStudioModal();
      else if (lb.classList.contains('open')) closeLightbox();
    } else if (lb.classList.contains('open')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === '+' || e.key === '=') { lbScale = Math.min(4.5, lbScale + 0.35); applyTransform(); }
      if (e.key === '-') { lbScale = Math.max(0.6, lbScale - 0.35); applyTransform(); }
    }
  });
}

function openLightboxSingle(src, title, sub) {
  openLightboxGallery([{ src, title, sub }], 0);
}

function openLightboxGallery(items, idx) {
  lbItems = items;
  lbIdx = Math.max(0, idx);
  renderLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function stepLightbox(dir) {
  if (lbItems.length <= 1) return;
  lbIdx = (lbIdx + dir + lbItems.length) % lbItems.length;
  renderLightbox();
}

function renderLightbox() {
  const item = lbItems[lbIdx];
  lbScale = 1; lbX = 0; lbY = 0;
  const img = document.getElementById('lb-img');
  img.src = item.src;
  img.style.transform = 'translate(0px, 0px) scale(1)';
  document.getElementById('lb-title').textContent = item.title;
  document.getElementById('lb-sub').textContent = item.sub || `${lbIdx + 1} / ${lbItems.length}`;
  document.getElementById('lb-zoom-val').textContent = '100%';
  document.getElementById('lb-prev').style.display = lbItems.length > 1 ? 'grid' : 'none';
  document.getElementById('lb-next').style.display = lbItems.length > 1 ? 'grid' : 'none';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ==========================================================================
   FULL-VIEWPORT INTERACTIVE STUDIO MODAL (3D SU / CAD SVG)
   ========================================================================== */
function initStudioModal() {
  document.getElementById('studio-modal-close').addEventListener('click', closeStudioModal);
  document.querySelectorAll('[data-studio-url]').forEach(btn => {
    btn.addEventListener('click', () => {
      openStudioModal(btn.dataset.studioTitle || '交互式成果检视', btn.dataset.studioUrl);
    });
  });
}

function openStudioModal(title, url) {
  document.getElementById('studio-modal-title').textContent = title;
  document.getElementById('studio-modal-open-tab').href = url;
  document.getElementById('studio-modal-iframe').src = url;
  document.getElementById('studio-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeStudioModal() {
  document.getElementById('studio-modal').classList.remove('open');
  document.getElementById('studio-modal-iframe').src = 'about:blank';
  document.body.style.overflow = '';
}
