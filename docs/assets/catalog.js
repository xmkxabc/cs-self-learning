(function () {
  const STORAGE_KEY = "csdiy_progress_v1";

  const I18N = {
    zh: {
      total: "全站课程总数",
      done: "已通关",
      doing: "在学中",
      plan: "想学计划",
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
    },
    en: {
      total: "Total Courses",
      done: "Completed",
      doing: "In Progress",
      plan: "Planned",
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

  function initCatalog() {
    const root = document.getElementById("csdiy-catalog-app");
    const dataEl = document.getElementById("csdiy-catalog-data");
    if (!root || !dataEl || root.dataset.initialized === "1") return;
    root.dataset.initialized = "1";

    const lang = root.dataset.lang === "en" ? "en" : "zh";
    const t = I18N[lang];
    let courses = [];
    try {
      courses = JSON.parse(dataEl.textContent || "[]");
    } catch (_) {
      return;
    }

    let progress = loadProgress();
    const state = { q: "", cat: "", langTag: "", diff: "", status: "" };

    const cats = Array.from(new Set(courses.map((c) => c.cat)));
    const langTags = Array.from(new Set(courses.flatMap((c) => c.langTags || []))).sort();

    root.innerHTML = `
      <div class="csdiy-stats" id="csdiy-stats"></div>
      <div class="csdiy-progress-wrap"><div class="csdiy-progress-bar" id="csdiy-pbar"></div></div>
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

    function renderStats() {
      let done = 0;
      let doing = 0;
      let plan = 0;
      for (const c of courses) {
        const s = progress[c.id] || "none";
        if (s === "done") done++;
        else if (s === "doing") doing++;
        else if (s === "plan") plan++;
      }
      const pct = courses.length ? Math.round((done / courses.length) * 1000) / 10 : 0;
      statsEl.innerHTML = `
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.total)}</div><div class="csdiy-stat-value">${courses.length}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.done)}</div><div class="csdiy-stat-value">${done}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.doing)}</div><div class="csdiy-stat-value">${doing}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.plan)}</div><div class="csdiy-stat-value">${plan}</div></div>
        <div class="csdiy-stat-card"><div class="csdiy-stat-label">${esc(t.rate)}</div><div class="csdiy-stat-value">${pct}%</div></div>
      `;
      pbarEl.style.width = `${pct}%`;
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
      if (state.status) renderRows();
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
      renderRows();
    });

    renderStats();
    renderRows();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCatalog);
  } else {
    initCatalog();
  }
})();
