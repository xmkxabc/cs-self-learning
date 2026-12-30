(function () {
  const STORAGE_KEY = "csdiy_progress_v1";

  // Capture base URL from this script's own <script src=".../assets/catalog.js">
  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || "";
  const SITE_ROOT = SCRIPT_SRC
    ? SCRIPT_SRC.replace(/\/assets\/catalog\.js(?:\?.*)?$/, "/")
    : "/";

  const RADAR_DIMS = [
    { key: "math", zh: "数学与数据", en: "Math & Data" },
    { key: "systems", zh: "底层系统与安全", en: "Systems & Sec" },
    { key: "algo", zh: "算法与理论", en: "Algo & Theory" },
    { key: "swe", zh: "工程与图形", en: "SWE & Graphics" },
    { key: "ai", zh: "AI 与大模型", en: "AI & LLMs" },
    { key: "frontier", zh: "Infra 与前沿", en: "MLSys & Frontier" },
  ];

  const TRACKS = {
    zero: {
      zh: "零基础 / 大一大二 CS 入门",
      en: "Zero-to-One CS Foundations",
      ids: [
        "编程入门/MIT-Missing-Semester.md",
        "编程入门/Python/CS61A.md",
        "数学基础/MITLA.md",
        "数学进阶/CS109.md",
        "数据结构与算法/CS61B.md",
        "计算机系统基础/CSAPP.md",
        "软件工程/Projects_SystemDesign.md",
      ],
    },
    systems: {
      zh: "核心计算机系统底座（OS / DB / Net / 分布式）",
      en: "Core Computer Systems Mastery",
      ids: [
        "计算机系统基础/CSAPP.md",
        "计算机系统基础/CS107.md",
        "体系结构/CS61C.md",
        "操作系统/MIT6.S081.md",
        "计算机网络/CS144.md",
        "数据库系统/15445.md",
        "并行与分布式系统/Kleppmann-DS.md",
        "并行与分布式系统/MIT6.824.md",
        "并行与分布式系统/CMU15-319.md",
      ],
    },
    llm: {
      zh: "2026 大语言模型、后训练与 AI Agents",
      en: "LLMs, Post-Training & AI Agents (2026)",
      ids: [
        "人工智能/Neural Networks：Zero to Hero.md",
        "深度学习/CS224n.md",
        "深度生成模型/大语言模型/CS336.md",
        "深度生成模型/大语言模型/CS329H.md",
        "深度生成模型/大语言模型/UCB-Agentic-AI.md",
        "深度生成模型/大语言模型/CS329A.md",
        "深度生成模型/大语言模型/HF-Courses.md",
        "深度生成模型/大语言模型/ARENA.md",
      ],
    },
    mlsys: {
      zh: "AI Infra / GPU 算子与机器学习系统",
      en: "AI Infrastructure, GPU Kernels & MLSys",
      ids: [
        "并行与分布式系统/CS149.md",
        "机器学习系统/CS249r.md",
        "机器学习系统/CMU10-414.md",
        "机器学习系统/GPU-MODE.md",
        "机器学习系统/CS2680.md",
        "机器学习系统/CS229S.md",
        "机器学习系统/EML.md",
        "深度生成模型/大语言模型/CMU15-779.md",
      ],
    },
    robotics: {
      zh: "机器人、3D 视觉与具身智能",
      en: "Robotics, 3D Vision & Embodied AI",
      ids: [
        "深度学习/CS285.md",
        "深度学习/CS224R.md",
        "机器人与具身智能/HF-Robotics.md",
        "机器人与具身智能/CMU16-825.md",
        "机器人与具身智能/MIT-Robotics.md",
        "机器人与具身智能/CMU16-745.md",
      ],
    },
    theory: {
      zh: "理论计算机、形式化验证与 AI for Science",
      en: "Theory, Formal Verification & AI for Science",
      ids: [
        "数学进阶/6.042J.md",
        "数据结构与算法/6.046.md",
        "理论与形式化验证/MIT18.404.md",
        "理论与形式化验证/SoftwareFoundations.md",
        "理论与形式化验证/Lean4.md",
        "深度学习/MIT18.337.md",
        "量子计算/Quantum.md",
      ],
    },
    mldl: {
      zh: "经典机器学习、深度学习与多模态 / 语音",
      en: "Classic ML, Deep Learning, CV & Multimodal",
      ids: [
        "数学基础/MITLA.md",
        "数学进阶/CS109.md",
        "机器学习/CS229.md",
        "深度学习/MIT6.S191.md",
        "深度学习/LHY.md",
        "深度学习/CS231.md",
        "深度学习/CS224n.md",
        "深度学习/CMU11-777.md",
        "深度学习/CMU11-751.md",
      ],
    },
    web: {
      zh: "全栈 Web、移动端与人机交互 (HCI)",
      en: "Full-Stack Web, Mobile & HCI",
      ids: [
        "Web开发/CS50W.md",
        "Web开发/fullstackopen.md",
        "Web开发/CS571.md",
        "Web开发/CS193p.md",
        "Web开发/HCI.md",
        "软件工程/CS146S.md",
        "软件工程/Projects_SystemDesign.md",
      ],
    },
    security: {
      zh: "网络安全、应用密码学与区块链",
      en: "Computer Security, Cryptography & Blockchain",
      ids: [
        "计算机系统基础/CSAPP.md",
        "系统安全/CS161.md",
        "系统安全/CS253.md",
        "系统安全/MIT6.5610.md",
        "系统安全/MIT6.858.md",
        "系统安全/CSE466.md",
        "系统安全/CS251.md",
      ],
    },
    compilers: {
      zh: "编译原理、编程语言与静态软件分析",
      en: "Compilers, PL & Static Program Analysis",
      ids: [
        "编程入门/Functional/CS3110.md",
        "编译原理/PKU-Compilers.md",
        "编译原理/CS143.md",
        "编译原理/CS6120.md",
        "编程语言设计与分析/NJU-SoftwareAnalysis.md",
        "编程语言设计与分析/PKU-SoftwareAnalysis.md",
      ],
    },
    graphics: {
      zh: "计算机图形学、物理模拟与游戏引擎",
      en: "Computer Graphics, Physics & Game Engines",
      ids: [
        "数学基础/MITLA.md",
        "计算机图形学/GAMES101.md",
        "计算机图形学/GAMES202.md",
        "计算机图形学/GAMES103.md",
        "计算机图形学/GAMES104.md",
        "计算机图形学/GAMES105.md",
        "计算机图形学/CMU15-458.md",
      ],
    },
    hardware: {
      zh: "体系结构、FPGA 与芯片设计（一生一芯）",
      en: "Computer Architecture, FPGA & Chip Design",
      ids: [
        "体系结构/N2T.md",
        "体系结构/CS61C.md",
        "体系结构/YSYX.md",
        "电子基础/MIT6.205.md",
        "体系结构/DDCA.md",
        "体系结构/CA.md",
      ],
    },
    mathdata: {
      zh: "数学基础、概率统计与数据科学",
      en: "Math Foundations, Probability & Data Science",
      ids: [
        "数学基础/MITLA.md",
        "数学进阶/MIT18.065.md",
        "数学进阶/CS109.md",
        "数据科学/Data100.md",
        "数据科学/Data101.md",
        "数据科学/Data102.md",
        "数据科学/CausalInference.md",
      ],
    },
    algo: {
      zh: "数据结构、算法与系统设计面试",
      en: "Algorithms, DSA & System Design Interviews",
      ids: [
        "数据结构与算法/CS61B.md",
        "数据结构与算法/6.006.md",
        "数据结构与算法/6.046.md",
        "数据结构与算法/CS170.md",
        "数据结构与算法/MIT6.851.md",
        "软件工程/Projects_SystemDesign.md",
      ],
    },
    diffusion: {
      zh: "深度生成模型（Diffusion / Flow Matching）",
      en: "Deep Generative Models (Diffusion & Flow Matching)",
      ids: [
        "深度生成模型/MIT6.S184.md",
        "深度生成模型/MIT6.S978.md",
        "深度生成模型/CS236.md",
        "机器学习进阶/STAT8201.md",
      ],
    },
    languages: {
      zh: "现代编程语言精进（Rust / Go / C++ / FP）",
      en: "Modern Systems & Functional Languages (Rust/Go/C++/FP)",
      ids: [
        "编程入门/Rust/Comprehensive-Rust.md",
        "编程入门/Rust/CS110L.md",
        "编程入门/Go/LearnGo.md",
        "编程入门/cpp/CS106L.md",
        "编程入门/Functional/CS3110.md",
        "操作系统/rCore.md",
      ],
    },
  };

  const I18N = {
    zh: {
      total: "全站课程",
      done: "已通关",
      doing: "在学中",
      plan: "想学计划",
      doneHrs: "已学估算学时",
      planHrs: "待学估算学时",
      rate: "总完成度",
      searchPlaceholder: "搜索课程名、大学、编程语言或板块…",
      allCats: "全部板块",
      allLangs: "全部语言",
      allDiffs: "全部难度",
      diffEasy: "入门 (1–2★)",
      diffMid: "进阶 (3★)",
      diffHard: "硬核 (4–5★)",
      allStatus: "全部进度",
      sNone: "未开始",
      sPlan: "想学",
      sDoing: "在学",
      sDone: "已通关",
      exportBtn: "导出进度 JSON",
      importBtn: "导入进度 JSON",
      resetBtn: "清空进度",
      resetConfirm: "确定要清空本地保存的所有学习进度吗？建议先导出备份。",
      importError: "导入失败：JSON 格式无效。",
      showing: (n, t) => `当前显示 ${n} / ${t} 门课程`,
      cols: ["板块", "课程名称", "所属机构", "语言", "难度", "学时", "我的进度"],
      empty: "没有符合筛选条件的课程，请尝试放宽关键词或筛选条件。",
      radarTitle: "📊 六维 CS 能力雷达图 & 进度分享卡片",
      radarToggle: "点击展开 / 收起",
      shareCardBtn: "🖼️ 生成进度分享卡片 (PNG)",
      radarHint: "按六大方向统计已通关课程覆盖率（随打卡实时点亮）",
      cardHeader: "CS 自学指南 · 2026 学习进度卡片",
      cardSub: "xmkxabc.github.io/cs-self-learning",
      plannerTitle: "🧭 个性化学习计划生成器（按方向 & 每周学时估算周期）",
      plannerToggle: "点击展开 / 收起",
      trackLabel: "目标赛道：",
      weeklyLabel: "每周投入：",
      weeklyUnit: "小时 / 周",
      addPlanBtn: "一键将未学课程加入「想学」",
      addPlanDone: (n) => `已将 ${n} 门课程加入「想学」清单！`,
      exportMdBtn: "导出 Markdown 学习计划",
      planStats: (cnt, totalH, remH, weeks) =>
        `共 ${cnt} 门课 · 总计约 ${totalH}h · 剩余约 ${remH}h · 按当前节奏预计 ${weeks} 周（约 ${(weeks / 4.3).toFixed(1)} 个月）`,
      inlineLabel: "学习进度：",
      inlineCatalog: "📊 课程总表与进度 →",
    },
    en: {
      total: "Courses",
      done: "Completed",
      doing: "In Progress",
      plan: "Planned",
      doneHrs: "Completed Hrs",
      planHrs: "Planned/Active Hrs",
      rate: "Completion",
      searchPlaceholder: "Search course, university, language, or topic…",
      allCats: "All Categories",
      allLangs: "All Languages",
      allDiffs: "All Difficulties",
      diffEasy: "Intro (1–2★)",
      diffMid: "Intermediate (3★)",
      diffHard: "Advanced (4–5★)",
      allStatus: "All Progress",
      sNone: "Not Started",
      sPlan: "Planned",
      sDoing: "In Progress",
      sDone: "Completed",
      exportBtn: "Export JSON",
      importBtn: "Import JSON",
      resetBtn: "Reset Progress",
      resetConfirm: "Clear all locally saved study progress? Consider exporting a backup first.",
      importError: "Import failed: invalid JSON format.",
      showing: (n, t) => `Showing ${n} of ${t} courses`,
      cols: ["Category", "Course", "Institution", "Language", "Difficulty", "Hours", "Progress"],
      empty: "No courses match your current filters.",
      radarTitle: "📊 6-Axis CS Skill Radar & PNG Share Card",
      radarToggle: "Expand / Collapse",
      shareCardBtn: "🖼️ Download Progress Share Card (PNG)",
      radarHint: "Completion coverage across 6 core CS domains (updates live as you track)",
      cardHeader: "CS Self-Learning Guide · 2026 Progress Card",
      cardSub: "xmkxabc.github.io/cs-self-learning",
      plannerTitle: "🧭 Personalized Study Plan Generator (Track & Weekly Hours)",
      plannerToggle: "Expand / Collapse",
      trackLabel: "Track:",
      weeklyLabel: "Weekly Pace:",
      weeklyUnit: "hrs / week",
      addPlanBtn: "Add Remaining to Planned",
      addPlanDone: (n) => `Added ${n} course(s) to your Planned list!`,
      exportMdBtn: "Export Markdown Plan",
      planStats: (cnt, totalH, remH, weeks) =>
        `${cnt} courses · ~${totalH}h total · ~${remH}h remaining · Est. ${weeks} weeks (~${(weeks / 4.3).toFixed(1)} months)`,
      inlineLabel: "My Progress:",
      inlineCatalog: "📊 Catalog & Tracker →",
    },
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isEnglishPage() {
    const htmlLang = (document.documentElement.lang || "").toLowerCase();
    if (htmlLang.startsWith("en")) return true;
    return /\/en(\/|$)/.test(window.location.pathname);
  }

  function registerPwaServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const isSecure =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (!isSecure) return;
    navigator.serviceWorker
      .register(SITE_ROOT + "sw.js", { scope: SITE_ROOT })
      .catch(() => {});
  }

  function initCatalog() {
    const root = document.getElementById("csdiy-catalog-app");
    const dataEl = document.getElementById("csdiy-catalog-data");
    if (!root || !dataEl || root.dataset.initialized === "1") return false;
    root.dataset.initialized = "1";

    const lang = root.dataset.lang === "en" ? "en" : "zh";
    const t = I18N[lang];
    let courses = [];
    try {
      courses = JSON.parse(dataEl.textContent || "[]");
    } catch (_) {
      return true;
    }

    const byId = new Map(courses.map((c) => [c.id, c]));
    let progress = loadProgress();
    const state = { q: "", cat: "", langTag: "", diff: "", status: "" };
    const planState = { track: "llm", weekly: 12 };

    const cats = Array.from(new Set(courses.map((c) => c.cat)));
    const langTags = Array.from(new Set(courses.flatMap((c) => c.langTags || []))).sort();

    root.innerHTML = `
      <div class="csdiy-stats" id="csdiy-stats"></div>
      <div class="csdiy-progress-wrap"><div class="csdiy-progress-bar" id="csdiy-pbar"></div></div>

      <details class="csdiy-radar-card" id="csdiy-radar-card" open>
        <summary>
          <span>${esc(t.radarTitle)}</span>
          <span style="font-size:0.74rem;font-weight:500;opacity:0.75">${esc(t.radarToggle)}</span>
        </summary>
        <div class="csdiy-radar-body">
          <div class="csdiy-radar-svg-wrap" id="csdiy-radar-svg-wrap"></div>
          <div>
            <div class="csdiy-radar-bars" id="csdiy-radar-bars"></div>
            <div class="csdiy-radar-footer">
              <button type="button" class="csdiy-btn csdiy-btn-primary" id="csdiy-share-png">${esc(t.shareCardBtn)}</button>
              <span style="font-size:0.72rem;color:var(--md-default-fg-color--light)">${esc(t.radarHint)}</span>
            </div>
          </div>
        </div>
      </details>

      <details class="csdiy-planner" id="csdiy-planner">
        <summary>
          <span>${esc(t.plannerTitle)}</span>
          <span style="font-size:0.74rem;font-weight:500;opacity:0.75">${esc(t.plannerToggle)}</span>
        </summary>
        <div class="csdiy-planner-body">
          <div class="csdiy-planner-controls">
            <label>
              ${esc(t.trackLabel)}
              <select id="csdiy-plan-track">
                ${Object.entries(TRACKS)
                  .map(([k, v]) => `<option value="${k}"${k === planState.track ? " selected" : ""}>${esc(v[lang])}</option>`)
                  .join("")}
              </select>
            </label>
            <label>
              ${esc(t.weeklyLabel)}
              <input type="range" id="csdiy-plan-weekly" min="5" max="40" step="1" value="${planState.weekly}" />
              <strong id="csdiy-plan-weekly-val">${planState.weekly} ${esc(t.weeklyUnit)}</strong>
            </label>
          </div>
          <div class="csdiy-planner-summary">
            <span id="csdiy-plan-stats"></span>
            <span style="display:flex;gap:0.45rem;flex-wrap:wrap">
              <button type="button" class="csdiy-btn csdiy-btn-primary" id="csdiy-plan-apply">${esc(t.addPlanBtn)}</button>
              <button type="button" class="csdiy-btn" id="csdiy-plan-export-md">${esc(t.exportMdBtn)}</button>
            </span>
          </div>
          <ol class="csdiy-planner-list" id="csdiy-plan-list"></ol>
        </div>
      </details>

      <div class="csdiy-controls">
        <input type="search" id="csdiy-q" placeholder="${esc(t.searchPlaceholder)}" />
        <select id="csdiy-cat">
          <option value="">${esc(t.allCats)}</option>
          ${cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
        </select>
        <select id="csdiy-lang">
          <option value="">${esc(t.allLangs)}</option>
          ${langTags.map((l) => `<option value="${esc(l)}">${esc(l)}</option>`).join("")}
        </select>
        <select id="csdiy-diff">
          <option value="">${esc(t.allDiffs)}</option>
          <option value="easy">${esc(t.diffEasy)}</option>
          <option value="mid">${esc(t.diffMid)}</option>
          <option value="hard">${esc(t.diffHard)}</option>
        </select>
        <select id="csdiy-status">
          <option value="">${esc(t.allStatus)}</option>
          <option value="none">${esc(t.sNone)}</option>
          <option value="plan">${esc(t.sPlan)}</option>
          <option value="doing">${esc(t.sDoing)}</option>
          <option value="done">${esc(t.sDone)}</option>
        </select>
      </div>
      <div class="csdiy-actions">
        <button type="button" class="csdiy-btn" id="csdiy-export">${esc(t.exportBtn)}</button>
        <button type="button" class="csdiy-btn" id="csdiy-import">${esc(t.importBtn)}</button>
        <input type="file" id="csdiy-import-file" accept="application/json" style="display:none" />
        <button type="button" class="csdiy-btn csdiy-btn-danger" id="csdiy-reset">${esc(t.resetBtn)}</button>
        <span class="csdiy-count-hint" id="csdiy-count"></span>
      </div>
      <div class="csdiy-table-wrap">
        <table class="csdiy-table">
          <thead>
            <tr>${t.cols.map((col) => `<th>${esc(col)}</th>`).join("")}</tr>
          </thead>
          <tbody id="csdiy-tbody"></tbody>
        </table>
      </div>
    `;

    const statsEl = root.querySelector("#csdiy-stats");
    const pbarEl = root.querySelector("#csdiy-pbar");
    const countEl = root.querySelector("#csdiy-count");
    const tbodyEl = root.querySelector("#csdiy-tbody");
    const radarSvgWrap = root.querySelector("#csdiy-radar-svg-wrap");
    const radarBarsEl = root.querySelector("#csdiy-radar-bars");
    const planStatsEl = root.querySelector("#csdiy-plan-stats");
    const planListEl = root.querySelector("#csdiy-plan-list");
    const planWeeklyVal = root.querySelector("#csdiy-plan-weekly-val");

    function computeMetrics() {
      let done = 0;
      let doing = 0;
      let plan = 0;
      let doneHours = 0;
      let planHours = 0;
      const dims = RADAR_DIMS.map((d) => ({
        key: d.key,
        label: d[lang],
        total: 0,
        done: 0,
        doing: 0,
        pct: 0,
      }));
      const dimMap = new Map(dims.map((d) => [d.key, d]));

      for (const c of courses) {
        const s = progress[c.id] || "none";
        const h = Number(c.hoursNum) || 0;
        const dim = dimMap.get(c.radar || "systems");
        if (dim) dim.total++;
        if (s === "done") {
          done++;
          doneHours += h;
          if (dim) dim.done++;
        } else if (s === "doing") {
          doing++;
          planHours += h;
          if (dim) dim.doing++;
        } else if (s === "plan") {
          plan++;
          planHours += h;
        }
      }
      for (const d of dims) {
        d.pct = d.total ? Math.round((d.done / d.total) * 1000) / 10 : 0;
      }
      const pct = courses.length ? Math.round((done / courses.length) * 1000) / 10 : 0;
      return { done, doing, plan, doneHours, planHours, pct, dims };
    }

    function renderStatsAndRadar() {
      const m = computeMetrics();
      statsEl.innerHTML = `
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.total)}</div><div class="csdiy-stat-value">${courses.length}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.done)}</div><div class="csdiy-stat-value">${m.done}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.doing)}</div><div class="csdiy-stat-value">${m.doing}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.plan)}</div><div class="csdiy-stat-value">${m.plan}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.doneHrs)}</div><div class="csdiy-stat-value">~${m.doneHours}h</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.planHrs)}</div><div class="csdiy-stat-value">~${m.planHours}h</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.rate)}</div><div class="csdiy-stat-value">${m.pct}%</div></div>
      `;
      pbarEl.style.width = `${m.pct}%`;

      // Build pure SVG 6-axis hexagonal radar chart
      const cx = 140;
      const cy = 128;
      const maxR = 84;
      const n = m.dims.length;
      const angleOf = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const pt = (r, i) => [cx + r * Math.cos(angleOf(i)), cy + r * Math.sin(angleOf(i))];

      const rings = [0.25, 0.5, 0.75, 1].map((frac) => {
        const pts = m.dims.map((_, i) => pt(maxR * frac, i).map((v) => v.toFixed(1)).join(",")).join(" ");
        return `<polygon class="csdiy-radar-grid" points="${pts}" />`;
      });

      const axes = m.dims.map((d, i) => {
        const [x2, y2] = pt(maxR, i);
        const [lx, ly] = pt(maxR + 22, i);
        const anchor = Math.abs(lx - cx) < 8 ? "middle" : lx > cx ? "start" : "end";
        const dy = Math.abs(ly - cy) < 8 ? "0.35em" : ly < cy ? "0em" : "0.75em";
        return `
          <line class="csdiy-radar-axis" x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />
          <text class="csdiy-radar-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" dy="${dy}">${esc(d.label)}</text>
        `;
      });

      const valPts = m.dims.map((d, i) => {
        const ratio = Math.max(0.06, Math.min(1, d.pct / 100));
        return pt(maxR * ratio, i);
      });
      const polyStr = valPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
      const dots = valPts
        .map((p) => `<circle class="csdiy-radar-dot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" />`)
        .join("");

      radarSvgWrap.innerHTML = `
        <svg class="csdiy-radar-svg" viewBox="0 0 280 256" role="img" aria-label="CS Skill Radar">
          ${rings.join("")}
          ${axes.join("")}
          <polygon class="csdiy-radar-poly" points="${polyStr}" />
          ${dots}
        </svg>
      `;

      radarBarsEl.innerHTML = m.dims
        .map((d) => {
          const doingTag = d.doing ? ` (+${d.doing} ${t.sDoing})` : "";
          return `
            <div>
              <div class="csdiy-radar-row-head">
                <strong>${esc(d.label)}</strong>
                <span>${d.done}/${d.total} (${d.pct}%)${esc(doingTag)}</span>
              </div>
              <div class="csdiy-radar-bar-track">
                <div class="csdiy-radar-bar-fill" style="width:${Math.min(100, d.pct)}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    function downloadShareCardPng() {
      const m = computeMetrics();
      const W = 1200;
      const H = 630;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0f172a");
      bg.addColorStop(1, "#1e293b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle glow accent
      const glow = ctx.createRadialGradient(260, 350, 20, 260, 350, 280);
      glow.addColorStop(0, "rgba(56, 189, 248, 0.22)");
      glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Header
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 36px system-ui, -apple-system, 'Segoe UI', sans-serif";
      ctx.fillText(t.cardHeader, 56, 74);

      const today = new Date().toISOString().slice(0, 10);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "18px system-ui, -apple-system, 'Segoe UI', sans-serif";
      ctx.fillText(`${t.cardSub}  ·  ${today}`, 56, 108);

      // KPI row
      const kpis = [
        [t.done, `${m.done} / ${courses.length}`],
        [t.doing, `${m.doing}`],
        [t.doneHrs, `~${m.doneHours}h`],
        [t.rate, `${m.pct}%`],
      ];
      kpis.forEach(([lbl, val], idx) => {
        const x = 56 + idx * 278;
        const y = 132;
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.strokeStyle = "rgba(148,163,184,0.22)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x, y, 258, 76, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#94a3b8";
        ctx.font = "15px system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.fillText(lbl, x + 18, y + 28);

        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 28px system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.fillText(val, x + 18, y + 60);
      });

      // Left: Radar chart on canvas
      const cx = 290;
      const cy = 415;
      const maxR = 132;
      const n = m.dims.length;
      const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;

      [0.25, 0.5, 0.75, 1].forEach((f) => {
        ctx.beginPath();
        m.dims.forEach((_, i) => {
          const x = cx + maxR * f * Math.cos(ang(i));
          const y = cy + maxR * f * Math.sin(ang(i));
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.strokeStyle = "rgba(148,163,184,0.25)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      m.dims.forEach((d, i) => {
        const x = cx + maxR * Math.cos(ang(i));
        const y = cy + maxR * Math.sin(ang(i));
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = "rgba(148,163,184,0.22)";
        ctx.stroke();

        const lx = cx + (maxR + 30) * Math.cos(ang(i));
        const ly = cy + (maxR + 26) * Math.sin(ang(i));
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "600 16px system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.textAlign = Math.abs(lx - cx) < 12 ? "center" : lx > cx ? "left" : "right";
        ctx.fillText(d.label, lx, ly + 5);
      });
      ctx.textAlign = "left";

      // Radar polygon
      ctx.beginPath();
      m.dims.forEach((d, i) => {
        const r = maxR * Math.max(0.08, Math.min(1, d.pct / 100));
        const x = cx + r * Math.cos(ang(i));
        const y = cy + r * Math.sin(ang(i));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = "rgba(56, 189, 248, 0.30)";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.fill();
      ctx.stroke();

      // Right: 6 Dimension progress bars
      const bx = 590;
      const bw = 550;
      m.dims.forEach((d, idx) => {
        const y = 264 + idx * 54;
        ctx.fillStyle = "#f1f5f9";
        ctx.font = "600 18px system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.fillText(d.label, bx, y);

        ctx.fillStyle = "#94a3b8";
        ctx.textAlign = "right";
        ctx.fillText(`${d.done}/${d.total} (${d.pct}%)`, bx + bw, y);
        ctx.textAlign = "left";

        ctx.fillStyle = "rgba(148,163,184,0.22)";
        ctx.beginPath();
        ctx.roundRect(bx, y + 10, bw, 12, 6);
        ctx.fill();

        const fillW = Math.max(d.pct > 0 ? 12 : 0, (bw * Math.min(100, d.pct)) / 100);
        if (fillW > 0) {
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.roundRect(bx, y + 10, fillW, 12, 6);
          ctx.fill();
        }
      });

      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `cs-self-learning-card-${today}.png`;
        a.click();
        URL.revokeObjectURL(a.href);
      }, "image/png");
    }

    function getPlanCourses() {
      const spec = TRACKS[planState.track] || TRACKS.llm;
      return spec.ids.map((id) => byId.get(id)).filter(Boolean);
    }

    function renderPlanner() {
      const list = getPlanCourses();
      let totalH = 0;
      let remH = 0;
      for (const c of list) {
        const h = Number(c.hoursNum) || 60;
        totalH += h;
        if ((progress[c.id] || "none") !== "done") remH += h;
      }
      const weeks = Math.max(1, Math.ceil(remH / Math.max(1, planState.weekly)));
      planStatsEl.textContent = t.planStats(list.length, totalH, remH, remH === 0 ? 0 : weeks);
      planListEl.innerHTML = list
        .map((c) => {
          const st = progress[c.id] || "none";
          const stLabel =
            st === "done"
              ? `✅ ${t.sDone}`
              : st === "doing"
              ? `🔥 ${t.sDoing}`
              : st === "plan"
              ? `📌 ${t.sPlan}`
              : t.sNone;
          const hText = c.hoursNum ? `~${c.hoursNum}h` : c.hours;
          return `<li><a href="${esc(c.url)}">${esc(c.title)}</a><span class="csdiy-planner-tag">${esc(hText)}</span><span class="csdiy-planner-tag">${esc(stLabel)}</span></li>`;
        })
        .join("");
    }

    function renderRows() {
      const q = state.q.trim().toLowerCase();
      const filtered = courses.filter((c) => {
        if (state.cat && c.cat !== state.cat) return false;
        if (state.langTag && !(c.langTags || []).includes(state.langTag)) return false;
        if (state.diff === "easy" && !(c.stars >= 1 && c.stars <= 2)) return false;
        if (state.diff === "mid" && c.stars !== 3) return false;
        if (state.diff === "hard" && c.stars < 4) return false;
        const st = progress[c.id] || "none";
        if (state.status && st !== state.status) return false;
        if (q) {
          const hay = `${c.title} ${c.cat} ${c.org} ${c.lang}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      countEl.textContent = t.showing(filtered.length, courses.length);

      if (!filtered.length) {
        tbodyEl.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:1.5rem">${esc(t.empty)}</td></tr>`;
        return;
      }

      tbodyEl.innerHTML = filtered
        .map((c) => {
          const st = progress[c.id] || "none";
          const starStr = c.stars ? "★".repeat(c.stars) : "—";
          const stCls = st !== "none" ? ` csdiy-status-${st}` : "";
          return `
            <tr>
              <td><span class="csdiy-cat-badge">${esc(c.cat)}</span></td>
              <td><a href="${esc(c.url)}">${esc(c.title)}</a></td>
              <td>${esc(c.org)}</td>
              <td>${esc(c.lang)}</td>
              <td style="white-space:nowrap">${starStr}</td>
              <td style="white-space:nowrap">${esc(c.hours)}</td>
              <td>
                <select class="csdiy-status-select${stCls}" data-id="${esc(c.id)}">
                  <option value="none"${st === "none" ? " selected" : ""}>${esc(t.sNone)}</option>
                  <option value="plan"${st === "plan" ? " selected" : ""}>${esc(t.sPlan)}</option>
                  <option value="doing"${st === "doing" ? " selected" : ""}>${esc(t.sDoing)}</option>
                  <option value="done"${st === "done" ? " selected" : ""}>${esc(t.sDone)}</option>
                </select>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    tbodyEl.addEventListener("change", (e) => {
      const sel = e.target.closest("select.csdiy-status-select");
      if (!sel) return;
      const id = sel.dataset.id;
      const val = sel.value;
      if (val === "none") delete progress[id];
      else progress[id] = val;
      saveProgress(progress);
      sel.className = "csdiy-status-select" + (val !== "none" ? ` csdiy-status-${val}` : "");
      renderStatsAndRadar();
      renderPlanner();
      if (state.status) renderRows();
    });

    root.querySelector("#csdiy-share-png").addEventListener("click", downloadShareCardPng);

    root.querySelector("#csdiy-plan-track").addEventListener("change", (e) => {
      planState.track = e.target.value;
      renderPlanner();
    });
    root.querySelector("#csdiy-plan-weekly").addEventListener("input", (e) => {
      planState.weekly = Number(e.target.value) || 12;
      planWeeklyVal.textContent = `${planState.weekly} ${t.weeklyUnit}`;
      renderPlanner();
    });
    root.querySelector("#csdiy-plan-apply").addEventListener("click", () => {
      const list = getPlanCourses();
      let added = 0;
      for (const c of list) {
        if (!progress[c.id]) {
          progress[c.id] = "plan";
          added++;
        }
      }
      saveProgress(progress);
      renderStatsAndRadar();
      renderPlanner();
      renderRows();
      alert(t.addPlanDone(added));
    });
    root.querySelector("#csdiy-plan-export-md").addEventListener("click", () => {
      const spec = TRACKS[planState.track] || TRACKS.llm;
      const list = getPlanCourses();
      const totalH = list.reduce((acc, c) => acc + (Number(c.hoursNum) || 60), 0);
      const weeks = Math.max(1, Math.ceil(totalH / Math.max(1, planState.weekly)));
      const lines = [
        `# ${spec[lang]}`,
        "",
        `- Pace: ${planState.weekly} hrs/week | Total: ~${totalH} hrs | Est.: ~${weeks} weeks`,
        `- Source: ${window.location.href}`,
        "",
      ];
      list.forEach((c, idx) => {
        const done = (progress[c.id] || "none") === "done";
        const absUrl = new URL(c.url, window.location.href).href;
        lines.push(`${idx + 1}. [${done ? "x" : " "}] [${c.title}](${absUrl}) — ${c.org} (${c.hours})`);
      });
      const blob = new Blob([lines.join("\n") + "\n"], { type: "text/markdown;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `cs-study-plan-${planState.track}.md`;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    root.querySelector("#csdiy-q").addEventListener("input", (e) => {
      state.q = e.target.value;
      renderRows();
    });
    root.querySelector("#csdiy-cat").addEventListener("change", (e) => {
      state.cat = e.target.value;
      renderRows();
    });
    root.querySelector("#csdiy-lang").addEventListener("change", (e) => {
      state.langTag = e.target.value;
      renderRows();
    });
    root.querySelector("#csdiy-diff").addEventListener("change", (e) => {
      state.diff = e.target.value;
      renderRows();
    });
    root.querySelector("#csdiy-status").addEventListener("change", (e) => {
      state.status = e.target.value;
      renderRows();
    });

    root.querySelector("#csdiy-export").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "cs-self-learning-progress.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    const fileInput = root.querySelector("#csdiy-import-file");
    root.querySelector("#csdiy-import").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            progress = parsed;
            saveProgress(progress);
            renderStatsAndRadar();
            renderPlanner();
            renderRows();
          } else {
            alert(t.importError);
          }
        } catch (_) {
          alert(t.importError);
        }
      };
      reader.readAsText(file);
      fileInput.value = "";
    });

    root.querySelector("#csdiy-reset").addEventListener("click", () => {
      if (!confirm(t.resetConfirm)) return;
      progress = {};
      saveProgress(progress);
      renderStatsAndRadar();
      renderPlanner();
      renderRows();
    });

    renderStatsAndRadar();
    renderPlanner();
    renderRows();
    return true;
  }

  let indexPromise = null;
  function loadCourseIndex() {
    if (!indexPromise) {
      indexPromise = fetch(SITE_ROOT + "assets/courses-index.json")
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}));
    }
    return indexPromise;
  }

  function extractSlugFromLocation() {
    const basePath = new URL(SITE_ROOT, window.location.origin).pathname;
    let rel = window.location.pathname;
    if (rel.startsWith(basePath)) rel = rel.slice(basePath.length);
    rel = rel.replace(/^\/+/, "");
    if (rel.startsWith("en/")) rel = rel.slice(3);
    rel = rel.replace(/index\.html$/, "").replace(/\/+$/, "");
    try {
      return decodeURIComponent(rel);
    } catch (_) {
      return rel;
    }
  }

  function initCourseInlineBar() {
    if (document.getElementById("csdiy-catalog-app")) return;
    if (document.querySelector(".csdiy-inline-bar")) return;
    const h1 = document.querySelector(".md-content__inner h1");
    if (!h1) return;

    const slug = extractSlugFromLocation();
    if (!slug) return;

    loadCourseIndex().then((index) => {
      const entry = index && index[slug];
      if (!entry || document.querySelector(".csdiy-inline-bar")) return;

      const lang = isEnglishPage() ? "en" : "zh";
      const t = I18N[lang];
      const catalogUrl =
        SITE_ROOT + (lang === "en" ? "en/" : "") + encodeURI("课程总表与进度") + "/";

      const bar = document.createElement("div");
      bar.className = "csdiy-inline-bar";
      const statuses = [
        ["none", t.sNone],
        ["plan", t.sPlan],
        ["doing", t.sDoing],
        ["done", t.sDone],
      ];

      function renderBar() {
        const map = loadProgress();
        const cur = map[entry.id] || "none";
        bar.innerHTML = `
          <span class="csdiy-inline-label">${esc(t.inlineLabel)}</span>
          <div class="csdiy-inline-pills">
            ${statuses
              .map(
                ([code, label]) =>
                  `<button type="button" class="csdiy-pill${cur === code ? " active" : ""}" data-status="${code}">${esc(label)}</button>`
              )
              .join("")}
          </div>
          <a class="csdiy-inline-link" href="${esc(catalogUrl)}">${esc(t.inlineCatalog)}</a>
        `;
      }

      bar.addEventListener("click", (e) => {
        const btn = e.target.closest("button.csdiy-pill");
        if (!btn) return;
        const val = btn.dataset.status;
        const map = loadProgress();
        if (val === "none") delete map[entry.id];
        else map[entry.id] = val;
        saveProgress(map);
        renderBar();
      });

      renderBar();
      h1.insertAdjacentElement("afterend", bar);
    });
  }

  function bootstrap() {
    registerPwaServiceWorker();
    if (!initCatalog()) {
      initCourseInlineBar();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
