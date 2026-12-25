(function () {
  const STORAGE_KEY = "csdiy_progress_v1";

  // Capture base URL from this script's own <script src=".../assets/catalog.js">
  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || "";
  const SITE_ROOT = SCRIPT_SRC
    ? SCRIPT_SRC.replace(/\/assets\/catalog\.js(?:\?.*)?$/, "/")
    : "/";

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
    const planStatsEl = root.querySelector("#csdiy-plan-stats");
    const planListEl = root.querySelector("#csdiy-plan-list");
    const planWeeklyVal = root.querySelector("#csdiy-plan-weekly-val");

    function renderStats() {
      let done = 0;
      let doing = 0;
      let plan = 0;
      let doneHours = 0;
      let planHours = 0;
      for (const c of courses) {
        const s = progress[c.id] || "none";
        const h = Number(c.hoursNum) || 0;
        if (s === "done") {
          done++;
          doneHours += h;
        } else if (s === "doing") {
          doing++;
          planHours += h;
        } else if (s === "plan") {
          plan++;
          planHours += h;
        }
      }
      const pct = courses.length ? Math.round((done / courses.length) * 1000) / 10 : 0;
      statsEl.innerHTML = `
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.total)}</div><div class="csdiy-stat-value">${courses.length}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.done)}</div><div class="csdiy-stat-value">${done}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.doing)}</div><div class="csdiy-stat-value">${doing}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.plan)}</div><div class="csdiy-stat-value">${plan}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.doneHrs)}</div><div class="csdiy-stat-value">~${doneHours}h</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.planHrs)}</div><div class="csdiy-stat-value">~${planHours}h</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.rate)}</div><div class="csdiy-stat-value">${pct}%</div></div>
      `;
      pbarEl.style.width = `${pct}%`;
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
      renderStats();
      renderPlanner();
      if (state.status) renderRows();
    });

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
      renderStats();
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
            renderStats();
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
      renderStats();
      renderPlanner();
      renderRows();
    });

    renderStats();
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
