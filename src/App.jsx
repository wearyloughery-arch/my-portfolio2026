import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard, Mousewheel, Parallax } from 'swiper/modules';
import 'swiper/css';

const showcaseSlides = [
  {
    id: '01',
    eyebrow: 'WELCOME | 欢迎查看',
    title: '我的作品集',
    image: '/showcase/slide-01.png',
    alt: '岩石上的 RGB 机械键盘三维渲染',
    position: 'center center',
    mobilePosition: '58% center',
    lines: [
      '深耕交互视觉设计，兼顾 C 端体验与 B 端系统搭建',
      '匠心塑造兼具质感与创意的视觉表达',
      '以逻辑筑界面，以体验为核心',
    ],
  },
  {
    id: '02',
    eyebrow: 'WELCOME | 欢迎查看',
    title: 'RENDER',
    image: '/showcase/slide-02.png',
    alt: '黑色空间中的银色折叠电动自行车',
    position: 'center center',
    mobilePosition: '58% center',
    lines: [
      '专注界面交互设计，在消费产品与工业软件中持续实践',
      '梳理操作链路、搭建组件规范，让设计高效落地',
      '以逻辑构界面，以克制做体验',
    ],
  },
  {
    id: '03',
    eyebrow: 'A STATE OF LIGHTNESS',
    title: '轻盈之境',
    image: '/showcase/slide-03.jpg',
    alt: '粉色极简客厅、黄色沙发与窗外的雪山',
    position: 'center center',
    mobilePosition: '53% center',
    lines: [
      '聚焦交互与界面设计，横跨 C 端与工业 B 端场景',
      '重视业务逻辑与用户行为，交付具备一致性的设计体系',
      '以理性构形，以体验造境',
    ],
  },
  {
    id: '04',
    eyebrow: 'NATURAL REMODELING',
    title: '自然重塑',
    image: '/showcase/slide-04.jpg',
    alt: '绿色草坪上的金属户外音箱产品渲染',
    position: 'center center',
    mobilePosition: '60% center',
    lines: [
      '黑色岩石与荒漠：粗粝的矿石与枯草，呼应产品的硬朗与坚韧；',
      '春意绿植与丛林：盎然的枝叶与草坪，赋予产品探索户外的生命力；',
      '粉色超现实意象：漂浮的触手与岩石，带来超现实的柔和与摩登感；',
      '夜幕极地与海洋：幽蓝的冰川与水流，传达出沉静、冷冽的科技美学。',
    ],
  },
  {
    id: '05',
    eyebrow: 'MODERN OFFICE SPACE',
    title: 'DEADLINE',
    image: '/showcase/slide-05.png',
    alt: '暖黄、薄荷绿与橙色构成的现代办公室',
    position: 'center center',
    mobilePosition: '58% center',
    lines: [
      '一次对职场高压文化（Deadline）的趣味解构。',
      '短片通过莫兰迪色系的明亮撞色（暖黄、薄荷绿、活力橙）',
      '打破了传统办公室冰冷僵硬的固有印象，',
      '营造出一种带有超现实荒诞感的格子间生态。',
    ],
  },
];

const careerItems = [
  {
    period: '2026.09 - 2026.12',
    company: '中望软件',
    displayCompany: '中望软件',
    englishCompany: 'ZWSOFT',
    projectNos: ['01'],
    role: 'UX设计师',
    text: '参与 Vela 3D BIM 产品从 0 到 1 的界面框架搭建，定义工具栏、视口、项目浏览器与属性面板的四区布局；梳理菜单及弹窗操作链路，制定组件六态、微交互与分层提示规范，提升工业软件操作的一致性与效率。',
  },
  {
    period: '2026.05 - 2026.08',
    company: '中科院',
    displayCompany: '中科院',
    englishCompany: 'CAS',
    projectNos: ['02'],
    role: '产品设计师',
    text: '面向通信科研与运维场景梳理故障研判、智能检索等专业业务，独立设计检索统计看板与故障诊断操作台；搭建 B 端通用组件库和统一规范，跟进前端还原并结合用户反馈迭代体验。',
  },
  {
    period: '2026.02 - 2026.04',
    company: '美的集团',
    displayCompany: '美的集团',
    englishCompany: 'MIDEA',
    projectNos: ['03'],
    role: 'UX设计师',
    text: '负责工业数字孪生大屏的视觉设计与图标体系搭建，参与 GMCC 智慧实验室的视觉框架设计，梳理多维数据的信息层级，输出多业务模块的可视化界面并配合开发落地。',
  },
  {
    period: '2025.07 - 2025.11',
    company: '金山办公有限公司',
    displayCompany: '金山办公',
    englishCompany: 'KINGSOFT',
    projectNos: ['04', '05'],
    role: 'UX设计师',
    text: '负责 WPS365 B 端企业管理后台改版与 C 端企业成长计划的 UI 设计，覆盖管理员与员工双端用户；重构后台信息架构，搭建成长体系视觉，参与双端规范与组件库建设并完成开发走查验收。',
  },
  {
    period: '2025.04 - 2025.06',
    company: '美柚股份有限公司',
    displayCompany: '美柚',
    englishCompany: 'MEETYOU',
    projectNos: ['06'],
    role: '品牌设计师',
    text: '负责美柚 12 周年 OPENDAY 品牌视觉全案，围绕「NICE TO MEET YOU」主题搭建膨胀气球与 3D 飞车的视觉体系，完成主视觉、文化衫及多品牌联名物料延展，统一活动视觉输出。',
  },
];

const designTools = [
  { title: 'Figma', icon: 'figma', text: '完成高保真界面、交互原型与设计协作，运用 Auto Layout、组件变体和变量搭建可复用的设计系统。' },
  { title: 'Adobe Photoshop', icon: 'photoshop', text: '进行图片精修、创意合成与色彩调整，为产品界面、运营活动和品牌视觉制作适配场景的图像素材。' },
  { title: 'Adobe Illustrator', icon: 'illustrator', text: '绘制矢量图标、插画与视觉元素，建立统一的图形语言，兼顾不同尺寸下的识别度和呈现效果。' },
  { title: 'Axure RP', icon: 'axure', text: '梳理业务流程与页面逻辑，通过交互原型呈现复杂操作、页面状态和异常场景，辅助方案沟通与验证。' },
  { title: 'AIGC / ComfyUI', icon: 'ai', text: '将 AI 融入灵感探索、素材生成与视觉迭代，结合工作流批量输出内容，提升设计效率与风格一致性。' },
  { title: 'Vibe Coding', icon: 'code', text: '借助 AI 辅助编码将界面方案转化为可交互的网页，验证响应式布局、动效和操作体验，推进设计落地。' },
];

const designSkills = [
  { title: '界面设计 | UI Design', icon: 'interface', text: '覆盖 C 端产品与 B 端系统的界面设计，统筹布局、色彩、字体与信息层级，让复杂信息清晰易读，保持视觉与体验的一致。' },
  { title: '交互设计 | UX Design', icon: 'flow', text: '从需求与业务场景出发，梳理信息架构、任务流程和操作路径，关注关键状态与反馈，让用户更顺畅地完成目标。' },
  { title: '设计系统 | Design System', icon: 'system', text: '搭建组件库、设计变量与使用规范，覆盖组件状态、响应式适配和交付标准，让多端协作与后续迭代更高效。' },
  { title: '用户体验 | User Experience', icon: 'research', text: '结合用户行为、竞品分析和使用反馈发现体验问题，通过原型验证与方案迭代，平衡用户需求和业务目标。' },
  { title: '数据可视化 | Data Visualization', icon: 'dashboard', text: '梳理数据关系与展示优先级，设计仪表盘、业务图表和数字孪生大屏，在复杂场景中提升信息识别与决策效率。' },
  { title: 'AI 视觉创作 | AI Creative', icon: 'sparkle', text: '结合 AIGC 生成、视觉合成与人工精修，探索运营活动和品牌素材的多种表达，兼顾创意、完成度与交付效率。' },
];

const projectItems = [
  {
    no: '01',
    period: '中望软件',
    date: '2026.09 - 2026.12',
    category: 'B端 / 工业软件',
    title: 'Vela 3D BIM 设计平台',
    role: 'UX设计师',
    result: '从 0 到 1 搭建 BIM 产品界面框架，以四区布局、组件状态和分层提示串联专业建模操作。',
    text: '面向建筑设计与 BIM 协作场景，定义工具栏、视口、项目浏览器和属性面板的四区布局，梳理高频直操作与低频设置的双通道入口。通过组件六态、弹窗尺寸、微交互和分层提示规范，兼顾专业效率与操作一致性。',
    tags: ['B端', '工业软件', 'BIM', '交互设计'],
    image: '/projects/2027-vela.jpg',
    imageHeight: 843,
    pdf: '/project-pdfs/2027-vela.pdf',
    pageCount: 11,
  },
  {
    no: '02',
    period: '中科院',
    date: '2026.05 - 2026.08',
    category: 'B端 / 专家系统',
    title: '信息通信故障专家系统',
    role: '产品设计师',
    result: '围绕知识沉淀、智能检索与故障诊断，重构科研运维系统的信息层级和核心操作体验。',
    text: '对接通信领域科研业务，梳理故障研判与智能检索的业务链路，设计检索统计看板、故障诊断操作台和权限管理等模块。搭建通用组件库与统一规范，结合前端还原和用户反馈持续迭代。',
    tags: ['B端', '专家系统', '数据可视化', '设计系统'],
    image: '/projects/2027-cas-expert.jpg',
    imageHeight: 1579,
    pdf: '/project-pdfs/2027-cas-expert.pdf',
    pageCount: 9,
  },
  {
    no: '03',
    period: '美的集团',
    date: '2026.02 - 2026.04',
    category: 'B端 / 数字孪生',
    title: 'GMCC 智慧实验室数字孪生',
    role: 'UX设计师',
    result: '为实验室多基地协同与实时管控建立可视化界面，梳理数据层级并统一大屏图表与图标。',
    text: '面向 GMCC 智慧实验室的数字化管控需求，参与视觉框架、信息布局、图表组件与图标体系设计，覆盖总览、安防和实验室等模块，将多维运行数据转化为清晰的业务视图，并配合开发完成视觉落地。',
    tags: ['B端', '数字孪生', '大屏设计', '数据可视化'],
    image: '/projects/2027-midea-gmcc.jpg',
    pdf: '/project-pdfs/2027-midea-gmcc.pdf',
    pageCount: 9,
  },
  {
    no: '04',
    period: '金山办公',
    date: '2025.07 - 2025.11',
    category: 'B端 / 企业管理',
    title: 'WPS365 企业管理后台',
    role: 'UX设计师',
    result: '重构企业后台布局与信息架构，统一交互规范，优化管理、检索和下载等核心操作链路。',
    text: '面向企业管理员设计 WPS365 管理后台改版，通过可视化分区与卡片布局明确数据优先级，整合场景入口与多端下载路径。参与建立色彩、字体及组件规范，并跟进开发落地和设计验收。',
    tags: ['B端', '企业管理', '信息架构', 'UI/UX'],
    image: '/projects/2027-wps-admin.jpg',
    pdf: '/project-pdfs/2027-wps-admin.pdf',
    pageCount: 10,
  },
  {
    no: '05',
    period: '金山办公',
    date: '2025.07 - 2025.11',
    category: 'C端 / 用户成长',
    title: 'WPS 企业成长计划',
    role: 'UX设计师',
    result: '搭建等级、任务与梯度权益的成长体验，串联等级感知、任务执行和升级转化的完整链路。',
    text: '围绕企业管理员与成员的成长诉求，设计等级体系、任务中心、权益展示及反馈弹窗，以梯度色彩和组件规范强化成长心智。结合清晰的操作引导与权益对比，构建持续正向的办公激励体验。',
    tags: ['C端', '用户成长', '交互设计', 'UI/UX'],
    image: '/projects/2027-wps-growth.jpg',
    pdf: '/project-pdfs/2027-wps-growth.pdf',
    pageCount: 6,
  },
  {
    no: '06',
    period: '美柚',
    date: '2025.04 - 2025.06',
    category: '品牌 / 视觉设计',
    title: '美柚 12 周年 OPENDAY',
    role: '品牌设计师',
    result: '以「NICE TO MEET YOU」搭建周年庆视觉体系，完成膨胀气球、3D 飞车及品牌物料延展。',
    text: '从周年庆故事与品牌温度出发，提炼数字 12 和向上飞驰的汽车作为视觉符号，探索气球材质、字体与 3D 表达。将主视觉应用于海报、文化衫及品牌联名物料，形成统一的活动识别体系。',
    tags: ['视觉设计', '品牌设计', '3D', '活动视觉'],
    image: '/projects/2027-meetyou-openday.jpg',
    pdf: '/project-pdfs/2027-meetyou-openday.pdf',
    pageCount: 7,
  },
  {
    no: '07',
    period: '开迈斯',
    date: '2025',
    category: 'C端 / 移动产品',
    title: '开迈斯汽车充电 APP',
    role: 'UI/UX设计',
    result: '围绕找站、充电与会员场景梳理操作流程，统一移动界面、品牌表达和运营激励体验。',
    text: '以年轻化充电体验为方向，梳理充电前、充电中与充电后的核心流程，优化信息流、会员升级和积分机制，并通过色彩、字体与 IP 设计统一品牌识别和页面规范。',
    tags: ['C端', 'APP设计', '充电服务', '交互设计'],
    image: '/projects/2027-cams-app.jpg',
    imageHeight: 2112,
    pdf: '/project-pdfs/2027-cams-app.pdf',
    pageCount: 15,
  },
  {
    no: '08',
    period: '居然装饰',
    date: '2025',
    category: 'C端 / 家装社区',
    title: '居然装饰 APP V3.1 改版',
    role: '体验 / 视觉设计',
    result: '以专业质感、品牌 IP 和运营互动重塑家装社区，优化首页、发现页及 H5 游戏体验。',
    text: '从产品现状、用户画像与设计定位出发，搭建色彩、字体、组件和品牌 IP 的视觉体系，调整首页信息层级与发现页浏览动线。结合签到激励、运营活动及 H5 游戏，完善社区内容与用户互动体验。',
    tags: ['C端', 'APP改版', '运营设计', '游戏化体验'],
    image: '/projects/2027-juran-app.jpg',
    pdf: '/project-pdfs/2027-juran-app.pdf',
    pageCount: 14,
  },
];

const projectGroups = [
  { id: 'business', title: 'B端 · 专业系统设计', english: 'BUSINESS & PROFESSIONAL SYSTEMS', items: projectItems.filter((item) => item.category.startsWith('B端')) },
  { id: 'consumer', title: 'C端 · 产品与视觉设计', english: 'CONSUMER PRODUCTS & VISUAL DESIGN', items: projectItems.filter((item) => !item.category.startsWith('B端')) },
];

function App() {
  const [route, setRoute] = useState(() => window.location.hash);
  const [theme, setTheme] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeProjectNo = route.match(/^#\/project\/(\d+)$/)?.[1] ?? null;
  const activeProject = projectItems.find((item) => item.no === activeProjectNo);
  const isProjects = route === '#projects';
  const isAbout = ['#about', '#strengths', '#contact'].includes(route);
  const isHome = !activeProject && !isProjects && !isAbout;
  const isLight = theme === 'light' || (theme === null && (isAbout || isProjects));
  const pageKey = activeProject ? `project-${activeProject.no}` : isProjects ? 'projects' : isAbout ? 'about' : 'home';
  const isPageLoading = usePageLoading(pageKey);

  usePointerTilt();

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(window.location.hash);
      setIsSearchOpen(false);
      setIsMenuOpen(false);
    };
    window.addEventListener('hashchange', handleRouteChange);
    return () => window.removeEventListener('hashchange', handleRouteChange);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const section = ['#strengths', '#contact'].includes(route) ? document.getElementById(route.slice(1)) : null;
      if (section) section.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);

  useEffect(() => {
    if (!activeProject) document.title = '柯克峰 · 设计作品集';
  }, [activeProject, route]);

  const openProject = (projectNo) => {
    window.location.hash = `/project/${projectNo}`;
  };

  return (
    <>
      {activeProject ? (
        <ProjectDetail item={activeProject} onBack={() => { window.location.hash = 'projects'; }} onOpenProject={openProject} />
      ) : (
        <main className={`portfolio-shell studio-site${isLight ? ' is-light' : ''}${isHome ? ' is-home' : ' is-content-page'}${isAbout ? ' is-about-page' : ''}${isProjects ? ' is-portfolio-page' : ''}`}>
          <NavBar
            activePage={isHome ? 'home' : isProjects ? 'projects' : 'about'}
            isLight={isLight}
            isMenuOpen={isMenuOpen}
            onMenuChange={setIsMenuOpen}
            onToggleTheme={() => setTheme(isLight ? 'dark' : 'light')}
            onSearch={() => { setIsMenuOpen(false); setIsSearchOpen(true); }}
          />
          {isHome ? (
            <Hero keyboardEnabled={!isSearchOpen && !isMenuOpen && !isPageLoading} />
          ) : (
            <div className="studio-content">
              {isProjects ? <><Projects /><Contact /></> : <><About /><AboutContact /></>}
            </div>
          )}
          {isSearchOpen && <ProjectSearch onClose={() => setIsSearchOpen(false)} onOpenProject={openProject} />}
        </main>
      )}
    </>
  );
}

function usePageLoading(pageKey) {
  const [isLoading, setIsLoading] = useState(true);

  useLayoutEffect(() => {
    const loader = document.getElementById('page-loader');
    const root = document.getElementById('root');
    let cancelled = false;
    let finishTimer;
    let timeout;
    let cancelMinimum;
    const imageCleanups = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimumDuration = reducedMotion ? 0 : 650;

    setIsLoading(true);
    loader?.classList.remove('is-leaving', 'is-hidden');
    loader?.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('page-is-loading');
    root?.setAttribute('aria-busy', 'true');
    if (root) root.inert = true;

    const waitForImage = (image) => {
      const waitForDecode = () => image.decode?.().catch(() => {});
      if (image.complete) return Promise.resolve(waitForDecode());
      return new Promise((resolve) => {
        const cleanup = () => {
          image.removeEventListener('load', settle);
          image.removeEventListener('error', settle);
        };
        const settle = () => {
          cleanup();
          resolve(waitForDecode());
        };
        image.addEventListener('load', settle, { once: true });
        image.addEventListener('error', settle, { once: true });
        imageCleanups.push(() => { cleanup(); resolve(); });
      });
    };

    const images = Array.from(root?.querySelectorAll('img') ?? []).filter((image) => {
      const bounds = image.getBoundingClientRect();
      const slide = image.closest('.swiper-slide');
      return getComputedStyle(image).visibility === 'visible' && bounds.width > 0 && bounds.height > 0 && bounds.bottom > 0 && bounds.top < window.innerHeight &&
        bounds.right > 0 && bounds.left < window.innerWidth && (!slide || slide.classList.contains('swiper-slide-active'));
    });
    const assetsReady = Promise.allSettled([
      ...images.map(waitForImage),
      document.fonts?.ready ?? Promise.resolve(),
    ]);
    const maximumWait = new Promise((resolve) => { timeout = window.setTimeout(resolve, 6500); });
    const minimumWait = new Promise((resolve) => { cancelMinimum = window.setTimeout(resolve, minimumDuration); });

    Promise.all([minimumWait, Promise.race([assetsReady, maximumWait])]).then(() => {
      if (cancelled) return;
      window.clearTimeout(timeout);
      imageCleanups.forEach((cleanup) => cleanup());
      loader?.classList.add('is-leaving');
      finishTimer = window.setTimeout(() => {
        if (cancelled) return;
        loader?.classList.add('is-hidden');
        loader?.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('page-is-loading');
        root?.setAttribute('aria-busy', 'false');
        if (root) root.inert = false;
        setIsLoading(false);
      }, reducedMotion ? 0 : 500);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      window.clearTimeout(cancelMinimum);
      window.clearTimeout(finishTimer);
      imageCleanups.forEach((cleanup) => cleanup());
      document.documentElement.classList.remove('page-is-loading');
      if (root) root.inert = false;
    };
  }, [pageKey]);

  return isLoading;
}

function usePointerTilt() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let activeCard = null;
    let activeRect = null;
    let latestEvent = null;
    let frameId;

    const updateTilt = () => {
      frameId = undefined;
      const event = latestEvent;
      if (!event) return;
      const card = event.target.closest('[data-tilt]');
      if (!card) return;
      if (card !== activeCard) {
        activeCard = card;
        activeRect = card.getBoundingClientRect();
      }
      const px = event.clientX - activeRect.left;
      const py = event.clientY - activeRect.top;
      card.style.setProperty('--px', `${px.toFixed(1)}px`);
      card.style.setProperty('--py', `${py.toFixed(1)}px`);
      card.style.setProperty('--rx', `${(((py / activeRect.height) - 0.5) * -7).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(((px / activeRect.width) - 0.5) * 7).toFixed(2)}deg`);
    };

    const handleMove = (event) => {
      latestEvent = event;
      if (!frameId) frameId = requestAnimationFrame(updateTilt);
    };

    const handleOut = (event) => {
      const card = event.target.closest('[data-tilt]');
      if (!card || (event.relatedTarget instanceof Node && card.contains(event.relatedTarget))) return;
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      activeCard = null;
      activeRect = null;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerout', handleOut, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerout', handleOut);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);
}

function Icon({ name, ...props }) {
  const paths = {
    arrow: <><path d="M4 12h16" /><path d="m13 5 7 7-7 7" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
    sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    moon: <path d="M20.8 13.2A9 9 0 0 1 10.8 3.1a9 9 0 1 0 10 10.1Z" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

function NavBar({ activePage, isLight, isMenuOpen, onMenuChange, onToggleTheme, onSearch }) {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const closeMenu = () => onMenuChange(false);
  const links = [
    { id: 'home', href: '#top', label: 'Home', translation: '主页' },
    { id: 'projects', href: '#projects', label: 'Portfolio', translation: '作品集' },
    { id: 'about', href: '#about', label: 'About Me', translation: '关于我' },
  ];

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const handleResize = () => { if (!query.matches) onMenuChange(false); };
    query.addEventListener('change', handleResize);
    return () => query.removeEventListener('change', handleResize);
  }, [onMenuChange]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const header = headerRef.current;
    const siblings = [...header.parentElement.children].filter((element) => element !== header);
    const inertStates = siblings.map((element) => element.inert);
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    siblings.forEach((element) => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => {
      siblings.forEach((element, index) => { element.inert = inertStates[index]; });
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [isMenuOpen]);

  const handleMenuKeyDown = (event) => {
    if (!isMenuOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
    }
    if (event.key !== 'Tab') return;
    const elements = [...headerRef.current.querySelectorAll('a[href], button')].filter((element) => element.getClientRects().length);
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <header className={`studio-nav${isMenuOpen ? ' has-open-menu' : ''}`} ref={headerRef} onKeyDown={handleMenuKeyDown}>
      <a className="studio-logo" href="#top" onClick={closeMenu} aria-label="柯克峰作品集首页">
        <svg viewBox="0 0 70 46" fill="none" aria-hidden="true">
          <path d="M7 7h6v13L26 7h8L19 22l16 17h-9L13 25v14H7V7ZM39 7h24v6H45v8h15v6H45v12h-6V7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      </a>
      <nav className="studio-nav-links" aria-label="主导航">
        {links.map((link) => <a key={link.id} href={link.href} aria-current={activePage === link.id ? 'page' : undefined}><span>{link.label}</span><span className="nav-translation"> | {link.translation}</span></a>)}
      </nav>
      <div className="studio-nav-tools">
        <button type="button" className="studio-icon-button" onClick={onToggleTheme} aria-label={isLight ? '切换深色模式' : '切换浅色模式'} aria-pressed={isLight}><Icon name={isLight ? 'moon' : 'sun'} /></button>
        <button type="button" className="studio-icon-button" onClick={onSearch} aria-label="搜索作品"><Icon name="search" /></button>
        <button type="button" className="studio-menu-toggle" onClick={() => onMenuChange(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" aria-label={isMenuOpen ? '关闭导航菜单' : '打开导航菜单'}><span>{isMenuOpen ? '关闭' : '菜单'}</span><Icon name={isMenuOpen ? 'close' : 'menu'} /></button>
      </div>
      <div className="studio-mobile-menu" id="mobile-navigation" ref={menuRef} hidden={!isMenuOpen}>
        <nav aria-label="移动端主导航">
          {links.map((link, index) => <a key={link.id} href={link.href} onClick={closeMenu} aria-current={activePage === link.id ? 'page' : undefined}><small>0{index + 1}</small><span>{link.label}<em>{link.translation}</em></span><Icon name="arrow" /></a>)}
        </nav>
        <a className="studio-mobile-contact" href="mailto:364045362@qq.com" onClick={closeMenu}>364045362@qq.com <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reducedMotion;
}

function Hero({ keyboardEnabled }) {
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (keyboardEnabled) {
      swiper.keyboard.enable();
      swiper.mousewheel.enable();
    } else {
      swiper.keyboard.disable();
      swiper.mousewheel.disable();
    }
  }, [swiper, keyboardEnabled]);

  const moveBackground = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--scene-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * -10}px`);
    event.currentTarget.style.setProperty('--scene-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * -7}px`);
  };

  const resetBackground = (event) => {
    event.currentTarget.style.setProperty('--scene-x', '0px');
    event.currentTarget.style.setProperty('--scene-y', '0px');
  };

  return (
    <section className="showcase" id="top" aria-label="精选视觉作品" aria-roledescription="轮播图" onPointerMove={moveBackground} onPointerLeave={resetBackground}>
      <Swiper
        className="showcase-swiper"
        modules={[A11y, Keyboard, Mousewheel, Parallax]}
        speed={reducedMotion ? 0 : 1100}
        parallax
        keyboard={{ enabled: keyboardEnabled, onlyInViewport: true, pageUpDown: false }}
        mousewheel={{ enabled: keyboardEnabled, thresholdDelta: 35, thresholdTime: 1100, releaseOnEdges: true }}
        a11y={{ slideLabelMessage: '第 {{index}} 张，共 {{slidesLength}} 张' }}
        grabCursor
        resistanceRatio={0.35}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.activeIndex)}
      >
        {showcaseSlides.map((slide, index) => (
          <SwiperSlide key={slide.id} aria-hidden={index !== activeIndex}>
            <div className={`showcase-slide showcase-slide-${slide.id}`}>
              <div className="showcase-image-parallax" data-swiper-parallax="70%">
                <div className="showcase-image-drift">
                  <div className="showcase-image-pointer">
                    <img className="showcase-image" src={slide.image} alt={slide.alt} style={{ '--image-position': slide.position, '--mobile-image-position': slide.mobilePosition }} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" draggable="false" />
                  </div>
                </div>
              </div>
              <div className="showcase-shade" />
              <div className="showcase-content" data-swiper-parallax="-35%">
                <p className="showcase-eyebrow" data-swiper-parallax="-100" data-swiper-parallax-opacity="0"><span>{slide.eyebrow}</span></p>
                <h1 className="showcase-title" data-swiper-parallax="-180" data-swiper-parallax-opacity="0"><span>{slide.title}</span></h1>
                <p className="showcase-description" data-swiper-parallax="-120" data-swiper-parallax-opacity="0">{slide.lines.map((line) => <span key={line}>{line}</span>)}</p>
                <a className="showcase-link" href="#projects" tabIndex={index === activeIndex ? 0 : -1} data-swiper-parallax="-60" data-swiper-parallax-opacity="0"><span className="showcase-link-mark" aria-hidden="true" />查看我的作品<span className="showcase-link-arrow" aria-hidden="true">↗</span></a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="showcase-controls">
        <button type="button" className="showcase-arrow showcase-prev" onClick={() => swiper?.slidePrev()} disabled={activeIndex === 0} aria-label="上一张作品"><Icon name="arrow" /></button>
        <div className="showcase-pagination">
          <span className="showcase-current" aria-live="polite" aria-atomic="true">{String(activeIndex + 1).padStart(2, '0')}</span>
          <div className="showcase-progress" style={{ '--slide-progress': (activeIndex + 1) / showcaseSlides.length }}>
            <div className="showcase-progress-track" aria-hidden="true"><span /></div>
            <div className="showcase-progress-buttons">{showcaseSlides.map((slide, index) => <button type="button" key={slide.id} onClick={() => swiper?.slideTo(index)} aria-label={`切换到第 ${index + 1} 张：${slide.title}`} aria-current={activeIndex === index ? 'step' : undefined} />)}</div>
          </div>
          <span className="showcase-total">{String(showcaseSlides.length).padStart(2, '0')}</span>
        </div>
        <button type="button" className="showcase-arrow showcase-next" onClick={() => swiper?.slideNext()} disabled={activeIndex === showcaseSlides.length - 1} aria-label="下一张作品"><Icon name="arrow" /></button>
      </div>
    </section>
  );
}

function ProjectSearch({ onClose, onOpenProject }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const results = projectItems.filter((item) => `${item.title} ${item.period} ${item.date} ${item.role} ${item.category} ${item.tags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') onClose();
    if (event.key !== 'Tab') return;
    const elements = Array.from(dialogRef.current.querySelectorAll('button, input, a[href]'));
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <div className="studio-search-backdrop" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="studio-search" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="search-title" onKeyDown={handleKeyDown}>
        <div className="studio-search-heading"><div><p>FIND YOUR INSPIRATION</p><h2 id="search-title">搜索作品</h2></div><button type="button" className="studio-icon-button" aria-label="关闭搜索" onClick={onClose}><Icon name="close" /></button></div>
        <label className="studio-search-field"><Icon name="search" /><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="输入项目、公司或设计关键词" aria-label="搜索项目、公司或设计关键词" /></label>
        <div className="studio-search-results">
          {results.length ? results.map((item) => <button type="button" key={item.no} onClick={() => { onClose(); onOpenProject(item.no); }}><img src={item.image} alt="" /><span><small>{item.period} / {item.category}</small><strong>{item.title}</strong></span><span aria-hidden="true">↗</span></button>) : <p className="studio-search-empty">没有找到相关作品，试试“金山”或“UI”。</p>}
        </div>
      </section>
    </div>
  );
}

function AboutIcon({ name }) {
  if (name === 'figma') return (
    <svg className="cv-tool-icon" viewBox="0 0 50 50" aria-hidden="true">
      <rect width="50" height="50" rx="12" fill="#242424" />
      <path d="M25 8h-6a6 6 0 0 0 0 12h6Z" fill="#f24e1e" />
      <path d="M25 8h6a6 6 0 0 1 0 12h-6Z" fill="#ff7262" />
      <path d="M25 20h-6a6 6 0 0 0 0 12h6Z" fill="#a259ff" />
      <circle cx="31" cy="26" r="6" fill="#1abcfe" />
      <path d="M25 32h-6a6 6 0 1 0 6 6Z" fill="#0acf83" />
    </svg>
  );

  const softwareMarks = {
    photoshop: { label: 'Ps', color: '#31a8ff', background: '#001e36' },
    illustrator: { label: 'Ai', color: '#ff9a00', background: '#330000' },
    axure: { label: 'RP', color: '#b183ff', background: '#27193e' },
  };
  if (softwareMarks[name]) {
    const mark = softwareMarks[name];
    return <span className={`cv-tool-icon cv-software-mark cv-software-${name}`} style={{ color: mark.color, background: mark.background }} aria-hidden="true">{mark.label}</span>;
  }

  const paths = {
    ai: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z" /><path d="m21 2 .6 1.4L23 4l-1.4.6L21 6l-.6-1.4L19 4l1.4-.6Z" /></>,
    code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20" /></>,
    interface: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 9h20M9 9v11M5 6.5h.1m2.5 0h.1m4 6h7m-7 4h5" /></>,
    flow: <><rect x="8" y="2" width="8" height="5" rx="1" /><rect x="2" y="17" width="8" height="5" rx="1" /><rect x="14" y="17" width="8" height="5" rx="1" /><path d="M12 7v5M6 17v-5h12v5" /></>,
    system: <><rect x="2" y="2" width="8" height="8" rx="1.5" /><rect x="14" y="2" width="8" height="8" rx="1.5" /><rect x="2" y="14" width="8" height="8" rx="1.5" /><path d="M14 18h8m-4-4v8" /></>,
    research: <><circle cx="10" cy="8" r="4" /><path d="M2 21v-2a8 8 0 0 1 8-8" /><circle cx="17" cy="16" r="4" /><path d="m20 19 3 3m-8-6 1.5 1.5L19 15" /></>,
    dashboard: <><rect x="2" y="3" width="20" height="18" rx="2" /><path d="M6 17v-4m5 4V8m5 9v-6m-10-4h2m11 1h.1" /></>,
    sparkle: <><path d="m9 3 2.3 6.7L18 12l-6.7 2.3L9 21l-2.3-6.7L0 12l6.7-2.3Z" /><path d="m19 2 1.1 2.9L23 6l-2.9 1.1L19 10l-1.1-2.9L15 6l2.9-1.1ZM20 17v6m-3-3h6" /></>,
  };
  return <span className={`cv-tool-icon cv-symbol${['ai', 'code'].includes(name) ? ' cv-symbol-box' : ''}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg></span>;
}

function AboutCards({ items }) {
  return (
    <div className="cv-card-grid">
      {items.map((item) => <article className="cv-card" key={item.title}><AboutIcon name={item.icon} /><h3>{item.title}</h3><p>{item.text}</p></article>)}
    </div>
  );
}

function About() {
  return (
    <section className="cv-page" id="about" aria-labelledby="about-title">
      <div className="cv-layout">
        <aside className="cv-visual">
          <figure className="cv-portrait">
            <img src="/about-scene.png" width="1122" height="1402" alt="创意视觉作品" fetchPriority="high" decoding="async" />
          </figure>
        </aside>
        <div className="cv-content">
          <header className="cv-intro">
            <h1 id="about-title">柯克峰<span>/ Ke Feng</span></h1>
            <p className="cv-byline">UI / UX Designer <span>/</span> AI Creative</p>
            <p className="cv-introduction">我是一名在武汉学习设计七年的 UI/UX 设计师，拥有中望软件、中科院、美的集团、金山办公与美柚的项目实践，覆盖工业软件、科研系统、移动产品与品牌视觉。我喜欢追问界面背后的逻辑，也结合 AI 编程与 Vibe Coding 将想法转化为可交互的体验。</p>
          </header>
          <section className="cv-block" aria-labelledby="tools-title">
            <h2 id="tools-title">使用软件<span> & Use Soft</span></h2>
            <AboutCards items={designTools} />
          </section>
          <section className="cv-block" id="strengths" aria-labelledby="skills-title">
            <h2 id="skills-title">我的技能<span> & My Skills</span></h2>
            <AboutCards items={designSkills} />
          </section>
          <details className="cv-experience">
            <summary>工作经历 <span>Experience <i aria-hidden="true">＋</i></span></summary>
            <div className="cv-career-list">
              {careerItems.map((item) => <article key={item.company}><small>{item.period}</small><h3>{item.company}</h3><strong>{item.role}</strong><p>{item.text}</p></article>)}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function AboutContact() {
  return (
    <footer className="cv-footer" id="contact">
      <div className="cv-footer-inner">
        <p>想要与我合作？</p>
        <div className="cv-contact-heading"><h2>请联系我</h2><a href="tel:13247133364">Call Me <Icon name="arrow" /></a></div>
        <div className="cv-contact-grid">
          <a href="mailto:364045362@qq.com"><small>邮箱 / Email</small><strong>364045362@qq.com</strong><span aria-hidden="true">↗</span></a>
          <a href="tel:13247133364"><small>电话 / Phone</small><strong>13247133364</strong><span aria-hidden="true">↗</span></a>
          <div><small>QQ</small><strong>364045362</strong></div>
        </div>
        <div className="cv-copyright"><span>Copyright © {new Date().getFullYear()} · KF - Design</span><a href="#top">返回首页 <span aria-hidden="true">↗</span></a></div>
      </div>
    </footer>
  );
}

function Projects() {
  const [expandedProject, setExpandedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <div className="portfolio-page" id="projects">
      <section className="portfolio-experience" aria-labelledby="experience-title">
        <header className="portfolio-section-heading">
          <p>MY INTERNSHIP<br />EXPERIENCE</p>
          <h1 id="experience-title">那我去过哪呢？</h1>
        </header>
        <ol className="portfolio-experience-list">
          {careerItems.map((item, index) => (
            <li className="portfolio-experience-row" key={item.company}>
              <div className="portfolio-experience-summary">
                <span className="portfolio-experience-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h2>{item.displayCompany}<span>/{item.englishCompany}</span></h2>
                <ul className="portfolio-company-projects">
                  {item.projectNos.map((no) => {
                    const project = projectItems.find((entry) => entry.no === no);
                    return <li key={no}><a href={`#/project/${no}`} aria-label={`查看${item.displayCompany}的${project.title}项目`}>{project.title}</a></li>;
                  })}
                </ul>
              </div>
              <div className="portfolio-experience-detail" tabIndex={0} aria-label={`${item.displayCompany}工作经历`}>
                <div><strong>{item.role}</strong><p>{item.text}</p></div>
                <span>{item.period}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="portfolio-works" aria-labelledby="portfolio-works-title">
        <header className="portfolio-section-heading portfolio-works-heading">
          <h2 id="portfolio-works-title">那我具体有什么产出呢？</h2>
          <p>ACCUMULATION OF<br />PERSONAL ABILITIES</p>
        </header>
        <div className="portfolio-project-groups">
          {projectGroups.map((group) => (
            <section className="portfolio-project-group" key={group.id} aria-labelledby={`project-group-${group.id}`}>
              <header className="portfolio-group-heading"><h3 id={`project-group-${group.id}`}>{group.title}</h3><p>{group.english}</p></header>
              <div className="portfolio-case-list">
                {group.items.map((item) => {
                  const isExpanded = expandedProject === item.no || hoveredProject === item.no;
                  return (
                    <article className={`portfolio-case${isExpanded ? ' is-expanded' : ''}`} key={item.no} onPointerEnter={(event) => { if (event.pointerType === 'mouse') { setExpandedProject(null); setHoveredProject(item.no); } }} onPointerLeave={() => setHoveredProject(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setExpandedProject((current) => current === item.no ? null : current); }}>
                      <div className="portfolio-case-heading">
                        <span className="portfolio-case-number" aria-hidden="true">{item.no}</span>
                        <h4>
                          <button type="button" className="portfolio-case-toggle" id={`case-toggle-${item.no}`} aria-expanded={isExpanded} aria-controls={`case-content-${item.no}`} onClick={() => { setHoveredProject(null); setExpandedProject(isExpanded ? null : item.no); }}>
                            <span className="portfolio-case-company">{item.period}<span className="portfolio-case-date">{item.date}</span></span><span className="portfolio-case-title">{item.title}</span>
                            <span className="portfolio-case-toggle-mark" aria-hidden="true">＋</span>
                          </button>
                        </h4>
                        <a className="portfolio-case-open" href={`#/project/${item.no}`} aria-label={`查看${item.title}完整项目`}><Icon name="arrow" /></a>
                      </div>
                      <div className="portfolio-case-reveal" id={`case-content-${item.no}`} role="region" aria-labelledby={`case-toggle-${item.no}`} inert={!isExpanded}>
                        <div className="portfolio-case-reveal-inner">
                          <div className="portfolio-case-body">
                            <a className="portfolio-case-image" href={`#/project/${item.no}`} aria-label={`打开${item.title}项目详情`}>
                              <img src={item.image} alt={`${item.title}项目封面`} loading="lazy" decoding="async" style={{ objectPosition: item.imagePosition ?? 'center' }} />
                            </a>
                            <p className="portfolio-case-description">{item.result}</p>
                            <dl className="portfolio-case-facts"><div><dt>担任角色</dt><dd>{item.role}</dd></div><div><dt>项目方向</dt><dd>{item.category}</dd></div></dl>
                            <a className="portfolio-case-detail-link" href={`#/project/${item.no}`}>查看完整项目 <span aria-hidden="true">↗</span></a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectDetail({ item, onBack, onOpenProject }) {
  const pageRef = useRef(null);
  const navRef = useRef(null);
  const readingNavRef = useRef(null);
  const heroRef = useRef(null);
  const overviewRef = useRef(null);
  const readerRef = useRef(null);
  const moreRef = useRef(null);
  const [isPastHero, setIsPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [readingProgress, setReadingProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const projectIndex = projectItems.findIndex((project) => project.no === item.no);
  const previousProject = projectItems[(projectIndex - 1 + projectItems.length) % projectItems.length];
  const nextProject = projectItems[(projectIndex + 1) % projectItems.length];
  const projectCount = String(projectItems.length).padStart(2, '0');

  useEffect(() => {
    document.title = `${item.title} · 柯克峰作品集`;
    return () => { document.title = '柯克峰个人作品集'; };
  }, [item.title]);

  useEffect(() => {
    let frame;
    let navHeight = 80;
    let readingNavHeight = 48;
    let heroEnd = 0;
    let readerStart = 0;
    let moreStart = 0;

    const updatePosition = () => {
      frame = undefined;
      const position = window.scrollY + navHeight + readingNavHeight + 1;
      const progress = Math.min(1, Math.max(0, (position - readerStart) / Math.max(1, moreStart - readerStart)));
      setIsPastHero(position >= heroEnd - 1);
      setActiveSection(position >= moreStart ? 'more' : position >= readerStart ? 'reader' : 'overview');
      setReadingProgress(Math.round(progress * 100));
    };
    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(updatePosition);
    };
    const measureSections = () => {
      navHeight = navRef.current?.offsetHeight ?? 80;
      readingNavHeight = readingNavRef.current?.offsetHeight ?? 48;
      pageRef.current?.style.setProperty('--work-nav-height', `${navHeight}px`);
      pageRef.current?.style.setProperty('--work-reading-height', `${readingNavHeight}px`);
      const topOf = (ref) => (ref.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
      heroEnd = topOf(heroRef) + (heroRef.current?.offsetHeight ?? 0);
      readerStart = topOf(readerRef);
      moreStart = topOf(moreRef);
      scheduleUpdate();
    };
    const observer = new ResizeObserver(measureSections);
    [navRef, readingNavRef, heroRef, overviewRef, readerRef, moreRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });
    measureSections();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', measureSections, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', measureSections);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [item.no]);

  const scrollToSection = (ref) => {
    if (!ref.current) return;
    const isHero = ref === heroRef;
    const offset = isHero ? 0 : (navRef.current?.offsetHeight ?? 80) + (readingNavRef.current?.offsetHeight ?? 48);
    const top = ref.current.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  return (
    <main className="work-page" id="project-top" ref={pageRef}>
      <header className={`studio-nav work-nav${isPastHero ? ' is-past-hero' : ''}`} ref={navRef}>
        <a className="studio-logo" href="#top" aria-label="柯克峰作品集首页">
          <svg viewBox="0 0 70 46" fill="none" aria-hidden="true">
            <path d="M7 7h6v13L26 7h8L19 22l16 17h-9L13 25v14H7V7ZM39 7h24v6H45v8h15v6H45v12h-6V7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
        </a>
        <button type="button" onClick={onBack} className="work-back"><Icon name="arrow" /><span>返回作品集</span></button>
        <a className="work-pdf-link" href={item.pdf} target="_blank" rel="noreferrer">打开 PDF <span aria-hidden="true">↗</span></a>
      </header>
      <nav className={`work-reading-nav${isPastHero ? ' is-visible' : ''}`} ref={readingNavRef} aria-label="项目阅读导航" aria-hidden={!isPastHero} inert={!isPastHero}>
        <span className="work-reading-title">{item.no} / {item.title}</span>
        <div className="work-reading-sections">
          {[{ id: 'overview', label: '项目介绍', ref: overviewRef }, { id: 'reader', label: '设计正文', ref: readerRef }, { id: 'more', label: '更多作品', ref: moreRef }].map((section) => (
            <button type="button" key={section.id} onClick={() => scrollToSection(section.ref)} aria-current={activeSection === section.id ? 'location' : undefined}>{section.label}</button>
          ))}
        </div>
        <div className="work-reading-tools"><span aria-label={`设计正文已浏览 ${readingProgress}%`}>{readingProgress}%</span><button type="button" onClick={() => scrollToSection(heroRef)} aria-label="回到项目封面">↑</button></div>
        <span className="work-reading-progress" aria-hidden="true" style={{ transform: `scaleX(${readingProgress / 100})` }} />
      </nav>

      <section className="work-hero" ref={heroRef} aria-label={`${item.title}项目封面`} style={{ '--cover-ratio': 1440 / (item.imageHeight ?? 810) }}>
        <div className="work-hero-index"><span>SELECTED WORK <span aria-hidden="true">/</span> {item.category}</span><span>{item.no}<span aria-hidden="true"> — </span>{projectCount}</span></div>
        <figure className="work-cover">
          <img key={item.image} src={item.image} width="1440" height={item.imageHeight ?? 810} alt={`${item.title}完整项目封面`} fetchPriority="high" decoding="async" />
        </figure>
        <div className="work-hero-caption">
          <p>{item.period}<span>{item.date}</span></p>
          <button type="button" onClick={() => scrollToSection(overviewRef)}>探索这个项目 <span aria-hidden="true">↓</span></button>
        </div>
      </section>

      <section className="work-overview" ref={overviewRef} aria-labelledby="work-title">
        <div className="work-overview-heading">
          <div><p className="work-kicker">PROJECT {item.no} / {item.category}</p><h1 id="work-title">{item.title}</h1></div>
          <div className="work-introduction"><p>{item.result}</p><button type="button" className="work-read-link" onClick={() => scrollToSection(readerRef)}>浏览完整设计 <span aria-hidden="true">↘</span></button></div>
        </div>
        <dl className="work-facts">
          <div><dt>项目归属 / CLIENT</dt><dd>{item.period}</dd></div>
          <div><dt>项目时间 / PERIOD</dt><dd>{item.date}</dd></div>
          <div><dt>担任角色 / ROLE</dt><dd>{item.role}</dd></div>
          <div><dt>设计方向 / DISCIPLINE</dt><dd>{item.category}</dd></div>
        </dl>
        <div className="work-context">
          <h2>关于这个项目<span>ABOUT THE PROJECT</span></h2>
          <div><p>{item.text}</p><ul className="work-keywords" aria-label="项目关键词">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
        </div>
      </section>

      <section className="work-reader" ref={readerRef} aria-labelledby="work-reader-title">
        <header className="work-reader-heading">
          <div><p className="work-kicker">THE DESIGN / {item.pageCount} PAGES</p><h2 id="work-reader-title">设计过程与呈现</h2></div>
          <a href={item.pdf} target="_blank" rel="noreferrer">查看原版 PDF <span aria-hidden="true">↗</span></a>
        </header>
        <PdfDocument key={item.pdf} src={item.pdf} title={item.title} startPage={2} />
        <div className="work-reader-end"><span>END OF PROJECT</span><span>{item.no} / {projectCount}</span></div>
      </section>

      <section className="work-more" ref={moreRef} aria-labelledby="work-more-title">
        <header><div><p className="work-kicker">CONTINUE EXPLORING</p><h2 id="work-more-title">继续看看</h2></div><button type="button" className="work-read-link" onClick={onBack}>所有作品 <span aria-hidden="true">↗</span></button></header>
        <nav className="work-pagination" aria-label="项目切换">
          {[{ project: previousProject, label: '上一个项目 / PREVIOUS', direction: 'previous' }, { project: nextProject, label: '下一个项目 / NEXT', direction: 'next' }].map(({ project, label, direction }) => (
            <button type="button" className={`work-project-link work-project-${direction}`} key={direction} onClick={() => onOpenProject(project.no)}>
              <span className="work-project-preview"><img src={project.image} width="1440" height={project.imageHeight ?? 810} alt={`${project.title}项目预览`} loading="lazy" decoding="async" /></span>
              <span className="work-project-caption"><span><small>{label}</small><strong>{project.title}</strong><span className="work-project-company">{project.period} / {project.category}</span></span><Icon name="arrow" /></span>
            </button>
          ))}
        </nav>
      </section>
      <footer className="work-footer"><a href="#top">KF — 柯克峰</a><span>DESIGN & EXPERIENCE</span><button type="button" onClick={() => scrollToSection(heroRef)}>回到顶部 ↑</button></footer>
    </main>
  );
}

function PdfDocument({ src, title, startPage = 1 }) {
  const [pdf, setPdf] = useState(null);
  const [pageSizes, setPageSizes] = useState([]);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState(1);
  const viewportRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const resetZoom = () => { if (!query.matches) setZoom(1); };
    query.addEventListener('change', resetZoom);
    return () => query.removeEventListener('change', resetZoom);
  }, []);

  useEffect(() => { viewportRef.current?.scrollTo({ left: 0, behavior: 'instant' }); }, [zoom]);

  useEffect(() => {
    let isCancelled = false;
    let loadingTask;
    setPdf(null);
    setPageSizes([]);
    setProgress(0);
    setError('');

    const loadPdf = async () => {
      const [pdfjsLib, workerModule] = await Promise.all([
        import('pdfjs-dist'),
        import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
      ]);
      if (isCancelled) return;
      pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;
      loadingTask = pdfjsLib.getDocument(src);
      loadingTask.onProgress = ({ loaded, total }) => {
        if (!isCancelled) setProgress(total ? Math.round((loaded / total) * 100) : 0);
      };
      const document = await loadingTask.promise;
      const sizes = await Promise.all(Array.from({ length: document.numPages }, async (_, index) => {
        const page = await document.getPage(index + 1);
        const viewport = page.getViewport({ scale: 1 });
        return viewport.height / viewport.width;
      }));
      if (!isCancelled) {
        setPageSizes(sizes);
        setPdf(document);
      }
    };

    loadPdf().catch(() => {
      if (!isCancelled) setError('项目加载失败');
    });
    return () => {
      isCancelled = true;
      loadingTask?.destroy();
    };
  }, [src]);

  if (error) return (
    <div className="pdf-error" role="status">
      <p>暂时无法显示项目内页，可以打开原版 PDF 继续浏览。</p>
      <a href={src} target="_blank" rel="noreferrer">打开原版 PDF <span aria-hidden="true">↗</span></a>
    </div>
  );
  if (!pdf) return <div className="pdf-loading" role="status"><span aria-hidden="true" style={{ width: `${progress}%` }} /><strong>作品加载中 {progress}%</strong></div>;

  return (
    <>
      <div className="pdf-reading-controls" role="group" aria-label="作品阅读缩放">
        <p>{zoom === 1 ? '放大可看清细节' : '左右滑动查看细节'}</p>
        <div><button type="button" onClick={() => setZoom(1)} aria-pressed={zoom === 1}>适应屏幕</button><button type="button" onClick={() => setZoom(2)} aria-pressed={zoom === 2}>放大 2×</button></div>
      </div>
      <div className="pdf-viewport" ref={viewportRef} tabIndex={zoom > 1 ? 0 : undefined} aria-label={zoom > 1 ? '作品已放大，可左右滑动查看' : undefined}>
        <div className="pdf-document" style={{ '--pdf-zoom': zoom }} aria-label={`${title} 完整项目`}>
          {Array.from({ length: Math.max(0, pdf.numPages - startPage + 1) }, (_, index) => <PdfPage key={`${src}-${index + startPage}`} pdf={pdf} pageNumber={index + startPage} aspectRatio={pageSizes[index + startPage - 1]} />)}
        </div>
      </div>
    </>
  );
}

function PdfPage({ pdf, pageNumber, aspectRatio }) {
  const canvasRef = useRef(null);
  const hostRef = useRef(null);
  const [isVisible, setIsVisible] = useState(pageNumber <= 3);
  const [renderWidth, setRenderWidth] = useState(0);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || isVisible) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '900px 0px' });
    observer.observe(host);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !isVisible) return undefined;
    let timer;
    setRenderWidth(host.clientWidth);
    const observer = new ResizeObserver(([entry]) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setRenderWidth(Math.round(entry.contentRect.width)), 120);
    });
    observer.observe(host);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible || !renderWidth) return undefined;
    let renderTask;
    let cancelled = false;
    const renderPage = async () => {
      const page = await pdf.getPage(pageNumber);
      if (cancelled || !canvasRef.current || !hostRef.current) return;
      const baseViewport = page.getViewport({ scale: 1 });
      const cssWidth = renderWidth;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(12000000 / (cssWidth * cssWidth * aspectRatio)));
      const viewport = page.getViewport({ scale: (cssWidth / baseViewport.width) * pixelRatio });
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d', { alpha: false });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      renderTask = page.render({ canvasContext: context, viewport });
      await renderTask.promise;
    };
    renderPage().catch(() => {});
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [isVisible, pageNumber, pdf, renderWidth, aspectRatio]);

  return (
    <figure className="pdf-page" ref={hostRef} style={{ aspectRatio: `1 / ${aspectRatio}` }}>
      {isVisible ? <canvas ref={canvasRef} aria-label={`第 ${pageNumber} 页`} /> : <span>PAGE {String(pageNumber).padStart(2, '0')}</span>}
    </figure>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact-inner" data-tilt>
        <p>柯克峰 / UI & UX Designer / Industrial Software / Visual Design</p>
        <h2>THANK YOU FOR WATCHING</h2>
        <div className="contact-links"><a href="mailto:364045362@qq.com">364045362@qq.com</a><a href="tel:13247133364">13247133364</a><a href="#top">返回顶部</a></div>
      </div>
    </section>
  );
}

export default App;
