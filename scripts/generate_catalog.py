#!/usr/bin/env python3
"""Generate interactive course catalog pages (zh/en), course index JSON, llms.txt, and llms-full.txt.

Outputs:
  - docs/课程总表与进度.md
  - docs/课程总表与进度.en.md
  - docs/assets/courses-index.json
  - docs/llms.txt
  - docs/llms-full.txt

Usage:
  python scripts/generate_catalog.py          # Generate/update files
  python scripts/generate_catalog.py --check  # Verify files are up to date (CI gate)
"""

from __future__ import annotations

import json
import os
import re
import sys
from urllib.parse import quote
import yaml


SITE_BASE = "https://xmkxabc.github.io/cs-self-learning/"
SKIP_SECTIONS = {
    "首页",
    "如何使用这本书",
    "一个仅供参考的CS学习规划",
    "课程总表与进度",
    "必学工具",
    "好书推荐",
    "致敬原著",
}

RADAR_GROUP_MAP = {
    "数学基础": "math",
    "数学进阶": "math",
    "数据科学": "math",
    "电子基础": "systems",
    "计算机系统基础": "systems",
    "体系结构": "systems",
    "操作系统": "systems",
    "并行与分布式系统": "systems",
    "计算机系统安全": "systems",
    "计算机网络": "systems",
    "数据库系统": "systems",
    "编程入门": "algo",
    "数据结构与算法": "algo",
    "编译原理": "algo",
    "编程语言设计与分析": "algo",
    "理论与形式化验证": "algo",
    "软件工程": "swe",
    "Web开发": "swe",
    "计算机图形学": "swe",
    "人工智能": "ai",
    "机器学习": "ai",
    "深度学习": "ai",
    "深度生成模型": "ai",
    "机器学习进阶": "ai",
    "机器学习系统": "frontier",
    "机器人与具身智能": "frontier",
    "量子计算": "frontier",
}


class SafeTagLoader(yaml.SafeLoader):
    pass


SafeTagLoader.add_multi_constructor(
    "tag:yaml.org,2002:python/", lambda loader, suffix, node: None
)


def parse_hours_num(hours_str: str) -> int:
    """Parse an estimated study-hour integer from free-form ZH/EN text (0 if unspecified)."""
    if not hours_str or hours_str == "—":
        return 0
    s = hours_str.replace("～", "-").replace("–", "-").replace("—", "-").replace("至", "-")
    wk_m = re.search(r"(\d+)\s*(?:周|weeks?)", s, re.IGNORECASE)
    if wk_m and ("每周" in s or "/week" in s.lower()):
        weeks = int(wk_m.group(1))
        nums = [int(x) for x in re.findall(r"\d+", s) if int(x) != weeks]
        if nums:
            avg_per_wk = sum(nums[:2]) / min(len(nums), 2) if len(nums) >= 2 else nums[0]
            return int(round(avg_per_wk * weeks))
    rng = re.search(r"(\d+)\s*-\s*(\d+)", s)
    if rng:
        a, b = int(rng.group(1)), int(rng.group(2))
        if 1 <= a <= 500 and 1 <= b <= 500:
            return int(round((a + b) / 2))
    m = re.search(r"(\d+)", s)
    if m:
        val = int(m.group(1))
        if 1 <= val <= 500:
            return val
    return 0


def extract_metadata(md_text: str, is_en: bool) -> dict[str, object]:
    """Extract university, languages, difficulty, hours, and summary from a course page."""
    lines = md_text.splitlines()

    def find_field(patterns: list[str]) -> str:
        for line in lines[:40]:
            cleaned = line.strip().lstrip("-* ").replace("**", "")
            for pat in patterns:
                m = re.match(rf"^(?:{pat})\s*[:：]\s*(.+)$", cleaned, re.IGNORECASE)
                if m:
                    val = m.group(1).strip()
                    val = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", val)
                    return val
        return ""

    org = find_field(["所属大学", "所属机构", "所属社区", "Offered by", "University", "Instructor", "讲师"])
    if not org:
        org = "—"
    if len(org) > 42:
        org = org[:40].rstrip(" ,;，；") + "…"

    lang_full = find_field(["编程语言", "Programming Languages?", "Programming Language"])
    lang_raw = lang_full if lang_full else "—"
    if len(lang_raw) > 36:
        lang_raw = lang_raw[:34].rstrip(" ,;，；") + "…"

    diff_raw = find_field(["课程难度", "难度范围", "难度", "Difficulty Level", "Course Difficulty", "Difficulty"])
    star_groups = re.findall(r"[🌟⭐]+", diff_raw)
    stars = max((len(g) for g in star_groups), default=0)
    if stars == 0:
        m = re.search(r"(\d)\s*/\s*5", diff_raw)
        if m:
            stars = int(m.group(1))
    stars = min(max(stars, 0), 5)

    hours_full = find_field([
        "预计学时",
        "课程时长",
        "Class Hours?",
        "Estimated Hours",
        "Estimated Study Time",
        "Estimated Workload",
        "Learning Hours",
        "Estimated Time Commitment",
    ])
    hours = hours_full if hours_full else "—"
    if len(hours) > 28:
        hours = hours[:26].rstrip(" ,;，；") + "…"
    hours_num = parse_hours_num(hours_full)

    lang_low = lang_full.lower()
    lang_tags: list[str] = []
    if "python" in lang_low or "pytorch" in lang_low:
        lang_tags.append("Python")
    if re.search(r"(?<![a-z])c(?:\+\+)?(?![a-z#])|cuda|triton", lang_low):
        lang_tags.append("C/C++")
    if "rust" in lang_low:
        lang_tags.append("Rust")
    if re.search(r"\bgo\b|golang", lang_low):
        lang_tags.append("Go")
    if re.search(r"\bjava\b(?!script)", lang_low):
        lang_tags.append("Java")
    if any(k in lang_low for k in ("javascript", "typescript", "html", "swift", "web", "mobile", "figma", "react")):
        lang_tags.append("Web/Mobile")
    if re.search(r"\bsql\b|nosql", lang_low):
        lang_tags.append("SQL")
    if any(k in lang_low for k in ("verilog", "chisel", "risc-v", "汇编", "assembly")):
        lang_tags.append("HDL/ASM")
    if "julia" in lang_low:
        lang_tags.append("Julia")
    if any(k in lang_low for k in ("ocaml", "haskell", "lean", "rocq", "coq")):
        lang_tags.append("FP/Proof")
    if not lang_tags:
        lang_tags.append("Theory/Other")

    summary = ""
    in_code = False
    for line in lines:
        s = line.strip()
        if s.startswith("```"):
            in_code = not in_code
            continue
        if in_code or not s or s.startswith(("#", "-", "*", ">", "|", "<", "!", "!!!")):
            continue
        plain = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
        plain = re.sub(r"\[([^\]]+)\]\[[^\]]*\]", r"\1", plain)
        plain = re.sub(r"[*_`]", "", plain).strip()
        if len(plain) >= 20:
            summary = plain[:150] + ("…" if len(plain) > 150 else "")
            break

    return {
        "org": org,
        "lang": lang_raw,
        "langTags": lang_tags,
        "stars": stars,
        "hours": hours,
        "hoursNum": hours_num,
        "summary": summary,
    }


def make_relative_url(rel_md_path: str) -> str:
    if rel_md_path == "index.md":
        return "../"
    no_ext = rel_md_path[:-3]
    return "../" + quote(no_ext, safe="/") + "/"


def make_abs_url(rel_md_path: str, lang: str = "zh") -> str:
    prefix = SITE_BASE if lang == "zh" else SITE_BASE + "en/"
    if rel_md_path == "index.md":
        return prefix
    no_ext = rel_md_path[:-3]
    return prefix + quote(no_ext, safe="/") + "/"


def collect_nav_items(cfg: dict) -> tuple[list[dict], list[tuple[str, list[tuple[str, str]]]]]:
    translations: dict[str, str] = {}
    for plugin in cfg.get("plugins", []):
        if isinstance(plugin, dict) and "i18n" in plugin:
            for lang_cfg in plugin["i18n"].get("languages", []):
                if lang_cfg.get("locale") == "en":
                    translations = lang_cfg.get("nav_translations", {})

    courses: list[dict] = []
    all_sections: list[tuple[str, list[tuple[str, str]]]] = []

    def flatten(node, top_zh: str) -> list[tuple[str, str]]:
        items: list[tuple[str, str]] = []
        if isinstance(node, list):
            for entry in node:
                if isinstance(entry, dict):
                    for k, v in entry.items():
                        if isinstance(v, str):
                            items.append((k, v))
                        else:
                            items.extend(flatten(v, top_zh))
        elif isinstance(node, str):
            items.append((top_zh, node))
        return items

    for top_entry in cfg.get("nav", []):
        if not isinstance(top_entry, dict):
            continue
        for section_zh, val in top_entry.items():
            section_en = translations.get(section_zh, section_zh)
            flat = flatten(val, section_zh)
            all_sections.append((section_zh, flat))
            if section_zh in SKIP_SECTIONS:
                continue
            radar_group = RADAR_GROUP_MAP.get(section_zh, "systems")
            for title_zh, path in flat:
                if path.endswith("roadmap.md"):
                    continue
                title_en = translations.get(title_zh, title_zh)
                courses.append(
                    {
                        "id": path,
                        "slug": path[:-3],
                        "catZh": section_zh,
                        "catEn": section_en,
                        "radar": radar_group,
                        "titleZh": title_zh,
                        "titleEn": title_en,
                        "url": make_relative_url(path),
                    }
                )
    return courses, all_sections


def render_catalog_page(courses_data: list[dict], is_en: bool) -> str:
    payload = json.dumps(courses_data, ensure_ascii=False).replace("</", "<\\/")
    if not is_en:
        return f"""# 全站课程索引总表与学习进度追踪

本页面由 [scripts/generate_catalog.py](https://github.com/xmkxabc/cs-self-learning/blob/main/scripts/generate_catalog.py) 自动从全站课程文档解析生成，收录全部 **{len(courses_data)} 门** 开源课程。

!!! tip "全站联动打卡 · 能力雷达图 · 个性化计划生成"
    1. **本地进度同步**：无论在本页表格还是在**任意单门课程详情页顶部**标记 **未开始 / 想学 / 在学 / 已通关**，进度都会实时同步至浏览器 `localStorage`（中英文站点共享），并自动汇总已学/待学学时；
    2. **六维 CS 能力雷达图与分享卡片**：实时可视化你在数学、系统、算法理论、软件工程、AI/大模型与前沿设施六大维度的通关覆盖率，支持一键导出 **PNG 进度分享卡片**；
    3. **个性化学习计划生成器**：选择目标赛道与每周可投入时长，自动计算剩余周数、一键加入「想学」或导出为 Markdown / Notion 清单。

<div id="csdiy-catalog-app" class="csdiy-catalog" data-lang="zh">
  <noscript>请启用 JavaScript 以使用交互式筛选、能力雷达图、学习计划生成与进度追踪功能。</noscript>
</div>

<script id="csdiy-catalog-data" type="application/json">
{payload}
</script>
"""
    return f"""# Interactive Course Catalog & Progress Tracker

Auto-generated from the repository's course catalog via [scripts/generate_catalog.py](https://github.com/xmkxabc/cs-self-learning/blob/main/scripts/generate_catalog.py), indexing all **{len(courses_data)}** curated open CS courses.

!!! tip "Site-Wide Progress Sync · Skill Radar · Study Planner"
    1. **Local-First Progress Tracking**: Mark any course as **Not Started / Planned / In Progress / Completed** either here or directly from the **inline progress bar at the top of any course page** (`localStorage`, shared across ZH/EN);
    2. **6-Axis CS Skill Radar & Share Card**: Visualize your completion across Math, Systems, Algorithms/Theory, Software/Graphics, AI/LLMs, and Frontier Infra—and download a **PNG Progress Share Card** in one click;
    3. **Study Plan Generator**: Pick your track and weekly pace to estimate weeks remaining, add courses to *Planned*, or export a Markdown checklist.

<div id="csdiy-catalog-app" class="csdiy-catalog" data-lang="en">
  <noscript>Please enable JavaScript to use the interactive filter, skill radar, study planner, and progress tracker.</noscript>
</div>

<script id="csdiy-catalog-data" type="application/json">
{payload}
</script>
"""


def render_llms_txt(
    all_sections: list[tuple[str, list[tuple[str, str]]]],
    course_meta: dict[str, dict],
) -> str:
    out: list[str] = [
        "# CS 自学指南 (CS Self-Learning Guide — 2026 Independent Edition)",
        "",
        "> A comprehensive, 100% bilingual (Chinese/English) open-source Computer Science & AI self-learning curriculum covering foundational systems, mathematics, compilers, formal verification, modern LLMs, AI Agents, ML Systems, Robotics/Embodied AI, AI for Science, and Quantum Computing.",
        f"> Live site (ZH): {SITE_BASE}",
        f"> Live site (EN): {SITE_BASE}en/",
        f"> Full-text edition: {SITE_BASE}llms-full.txt",
        "> Repository: https://github.com/xmkxabc/cs-self-learning",
        "",
    ]
    for section_zh, items in all_sections:
        out.append(f"## {section_zh}")
        out.append("")
        for title, path in items:
            url_zh = make_abs_url(path, "zh")
            url_en = make_abs_url(path, "en")
            meta = course_meta.get(path)
            if meta:
                stars_str = f"{meta['stars']}/5" if meta["stars"] else "N/A"
                desc_parts = [
                    f"Org: {meta['org']}",
                    f"Lang: {meta['lang']}",
                    f"Difficulty: {stars_str}",
                    f"Hours: {meta['hours']}",
                ]
                extra = " | ".join(desc_parts)
                if meta["summary"]:
                    extra += f" — {meta['summary']}"
                out.append(f"- [{title}]({url_zh}) ([EN]({url_en})): {extra}")
            else:
                out.append(f"- [{title}]({url_zh}) ([EN]({url_en}))")
        out.append("")
    return "\n".join(out).rstrip() + "\n"


def render_llms_full_txt(
    all_sections: list[tuple[str, list[tuple[str, str]]]],
    docs_dir: str,
) -> str:
    """Compile full-text Markdown corpus of all site pages per llmstxt.org full-context spec."""
    out: list[str] = [
        "# CS 自学指南 — Full-Text Corpus (llms-full.txt)",
        "",
        f"> Source: {SITE_BASE}",
        f"> Compact index: {SITE_BASE}llms.txt",
        "> Repository: https://github.com/xmkxabc/cs-self-learning",
        "> License: MIT",
        "",
    ]
    for section_zh, items in all_sections:
        out.append(f"---\n\n# Section: {section_zh}\n")
        for title, path in items:
            if path == "课程总表与进度.md":
                continue
            full_path = os.path.join(docs_dir, path)
            if not os.path.isfile(full_path):
                continue
            body = open(full_path, encoding="utf-8").read().replace("\r\n", "\n").strip()
            # Strip HTML comments to keep token budget lean
            body = re.sub(r"<!--.*?-->", "", body, flags=re.S).strip()
            url_zh = make_abs_url(path, "zh")
            url_en = make_abs_url(path, "en")
            out.append(f"## {title}")
            out.append(f"URL (ZH): {url_zh} | URL (EN): {url_en}")
            out.append("")
            out.append(body)
            out.append("")
    return "\n".join(out).rstrip() + "\n"


def main() -> int:
    check_mode = "--check" in sys.argv[1:]
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    mkdocs_path = os.path.join(repo_root, "mkdocs.yml")
    docs_dir = os.path.join(repo_root, "docs")

    with open(mkdocs_path, encoding="utf-8") as f:
        cfg = yaml.load(f, Loader=SafeTagLoader)

    courses, all_sections = collect_nav_items(cfg)

    zh_records: list[dict] = []
    en_records: list[dict] = []
    index_by_slug: dict[str, dict] = {}
    meta_by_path: dict[str, dict] = {}

    for c in courses:
        zh_path = os.path.join(docs_dir, c["id"])
        en_path = os.path.join(docs_dir, c["id"][:-3] + ".en.md")

        zh_txt = open(zh_path, encoding="utf-8").read() if os.path.isfile(zh_path) else ""
        en_txt = open(en_path, encoding="utf-8").read() if os.path.isfile(en_path) else zh_txt

        m_zh = extract_metadata(zh_txt, is_en=False)
        m_en = extract_metadata(en_txt, is_en=True)
        meta_by_path[c["id"]] = m_zh

        hours_num = m_zh["hoursNum"] or m_en["hoursNum"] or 0
        stars = m_zh["stars"] or m_en["stars"]

        zh_records.append(
            {
                "id": c["id"],
                "cat": c["catZh"],
                "radar": c["radar"],
                "title": c["titleZh"],
                "url": c["url"],
                "org": m_zh["org"],
                "lang": m_zh["lang"],
                "langTags": m_zh["langTags"],
                "stars": stars,
                "hours": m_zh["hours"],
                "hoursNum": hours_num,
            }
        )
        en_records.append(
            {
                "id": c["id"],
                "cat": c["catEn"],
                "radar": c["radar"],
                "title": c["titleEn"],
                "url": c["url"],
                "org": m_en["org"] if m_en["org"] != "—" else m_zh["org"],
                "lang": m_en["lang"] if m_en["lang"] != "—" else m_zh["lang"],
                "langTags": m_en["langTags"] if m_en["lang"] != "—" else m_zh["langTags"],
                "stars": stars,
                "hours": m_en["hours"] if m_en["hours"] != "—" else m_zh["hours"],
                "hoursNum": hours_num,
            }
        )
        index_by_slug[c["slug"]] = {
            "id": c["id"],
            "hoursNum": hours_num,
        }

    expected_files = {
        os.path.join(docs_dir, "课程总表与进度.md"): render_catalog_page(zh_records, is_en=False),
        os.path.join(docs_dir, "课程总表与进度.en.md"): render_catalog_page(en_records, is_en=True),
        os.path.join(docs_dir, "assets", "courses-index.json"): json.dumps(
            index_by_slug, ensure_ascii=False, separators=(",", ":")
        ) + "\n",
        os.path.join(docs_dir, "llms.txt"): render_llms_txt(all_sections, meta_by_path),
        os.path.join(docs_dir, "llms-full.txt"): render_llms_full_txt(all_sections, docs_dir),
    }

    if check_mode:
        drifted: list[str] = []
        for path, expected in expected_files.items():
            if not os.path.isfile(path):
                drifted.append(os.path.relpath(path, repo_root))
                continue
            actual = open(path, encoding="utf-8").read().replace("\r\n", "\n")
            if actual != expected:
                drifted.append(os.path.relpath(path, repo_root))
        if drifted:
            print("ERROR: Generated catalog / llms.txt files are out of sync:")
            for p in drifted:
                print(f"  - {p}")
            print("Run `python scripts/generate_catalog.py` and commit the updated files.")
            return 1
        print(f"Catalog, llms.txt & llms-full.txt sync check passed ({len(courses)} courses).")
        return 0

    for path, content in expected_files.items():
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(content)

    print(f"Generated catalog ({len(courses)} courses), courses-index.json, llms.txt, and llms-full.txt successfully.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
