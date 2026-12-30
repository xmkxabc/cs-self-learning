<div align="center">
  <img src="./docs/images/title.png" alt="CS 自学指南" width="600">
</div>

# CS 自学指南（2026 焕新版）

> _Everyone should enjoy CS if you have a good teacher to teach you a good course._

[![Website](https://img.shields.io/badge/website-xmkxabc.github.io%2Fcs--self--learning-blue)](https://xmkxabc.github.io/cs-self-learning/)
[![English](https://img.shields.io/badge/docs-English-brightgreen)](https://xmkxabc.github.io/cs-self-learning/en/)
[![License](https://img.shields.io/github/license/xmkxabc/cs-self-learning)](https://github.com/xmkxabc/cs-self-learning/blob/main/LICENSE)
[![Issues](https://img.shields.io/github/issues/xmkxabc/cs-self-learning)](https://github.com/xmkxabc/cs-self-learning/issues)
[![Stars](https://img.shields.io/github/stars/xmkxabc/cs-self-learning)](https://github.com/xmkxabc/cs-self-learning)

本项目基于开源社区经典的 [PKUFlyingPig/cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning) 独立演进维护，致力于打造一份**持续更新、覆盖经典 CS 底座与 2025–2026 前沿 AI / 系统范式、100% 中英双语齐平**的计算机科学开源自学指南。

- 📖 **在线阅读（简体中文）**：<https://xmkxabc.github.io/cs-self-learning/>
- 🌐 **Online Reading (English)**：<https://xmkxabc.github.io/cs-self-learning/en/>
- 📊 **交互式课程总表与进度追踪**：<https://xmkxabc.github.io/cs-self-learning/课程总表与进度/>
- 🤖 **AI / Agent 友好课程索引**：[`llms.txt`](https://xmkxabc.github.io/cs-self-learning/llms.txt)（目录摘要版） · [`llms-full.txt`](https://xmkxabc.github.io/cs-self-learning/llms-full.txt)（全文语料版）

---

## ✨ 2026 焕新亮点

相较于早期版本，本仓库完成了系统性的体检与现代化升级（全站现包含 **199 个导航条目 / 174 门独立课程**，实现 **199 / 199 全站中英双语覆盖**）：

- **大语言模型、后训练与 AI Agents 全景体系**
  - 新增 **Stanford CS336**（从零构建大模型）、**UC Berkeley CS194/294 Agentic AI MOOC**、**Stanford CS329A**（自进化智能体）、**Stanford CS329H**（人类偏好对齐）、**Hugging Face 开源实战课程矩阵**（Agents / MCP / Reasoning / Smol）与 **ARENA**（AI 安全与机械可解释性）。
  - 独立收录 **MIT 6.S978**（何恺明）、**Stanford CS236** 深度生成模型与 **CMU 11-777** 多模态机器学习。
- **新建「机器人与具身智能」板块**
  - 新增 **Hugging Face Robotics Course & LeRobot**（2025–2026 开源具身实战）、**MIT 6.4210 & 6.8210**、**CMU 16-745**（最优控制与强化学习）、**CMU 16-825**（Learning for 3D Vision / NeRF / 3DGS）与 **Stanford CS224R**（LLM RL 后训练与机器人 VLA）。
- **新建「理论与形式化验证」「量子计算」及 AI for Science 纵深**
  - 新增 **MIT 18.404**（Michael Sipser 计算理论）、**UPenn Software Foundations (Rocq/Coq)**、**Lean 4 & Mathematics in Lean**、**MIT 18.337J**（Scientific ML / AI for Science）以及 **MIT 8.370 & IBM Quantum Learning**（量子计算与 Qiskit）。
- **AI 基础设施、MLSys 与高性能计算**
  - 新增 **Harvard CS249r (MLSysBook)**、**Harvard CS2680 (Agents & Serving 全栈)**、**Stanford CS229S**、**GPU MODE**（CUDA / Triton 算子优化）、**CMU 15-779**（LLM Edition）以及 **MIT 6.1060**（原 6.172 性能工程）。
- **AI 时代软件工程、工具链与自学方法论**
  - 新增 **Stanford CS146S**（The Modern Software Developer）、**CMU 17-445/645**（AI Engineering）、[AI 时代开发与学习工具链](./docs/必学工具/AI_Tools.md) 以及合规实用的 [开源与学术资源访问加速指南](./docs/必学工具/Mirror_Acceleration.md)（同时保留原 `翻墙.md` 页面）。
  - 补齐 **Go 语言（Learn Go with Tests）**、**现代 Java（University of Helsinki MOOC）**、**Google Comprehensive Rust**、**Harvard CS50W** 与 **Stanford CS193p (SwiftUI)**。
  - 在 [使用指南](./docs/使用指南.md) 中新增《AI 时代如何自学 CS》章节，并全面重写 **MIT Missing Semester (IAP 2026)** 与 **李宏毅 2025–2026 生成式 AI 课程**。
- **硬核系统、数学/数据科学、高阶编译与图形学补齐**
  - 新增 **清华大学 rCore / ArceOS**、**“一生一芯 (YSYX)” & NJU PA**、**MIT 6.205 & UCB EECS 151 (FPGA/IC)**、**Stanford CS107 & CS111**、**Cornell CS 6120 (高级编译器)**、**MIT 6.851 (高级数据结构)**、**CMU 15-721**、**Cambridge Distributed Systems**、**UCSC CSE138**、**CMU 15-319 (云计算)**、**Stanford CS244**、**MIT 18.065**、**Stanford CS109**、**UCB Data 101 & Data 102**、**Brady Neal 因果推断**、**GAMES104 & GAMES105**、**CMU 15-458 (离散微分几何)**、**MIT 6.S191**、**fast.ai**、**Stanford CS253** 与 **MIT 6.5610**。
  - 全面刷新 **Harvard CS50x / CS50P / CS50 AI**、**UCB CS61B & CS126**、**MIT 6.1020 / 6.1810 / 6.5840 / 6.1600 / 6.5660**、**ETH Zürich DDCA & CA**、**Stanford CS231n & CS224n**、**CMU 15-445**、**UCB CS285**、**NJU OS**、**MIT 6.5940**、**Full Stack open**、**Data 100** 及全部机器学习进阶页面至 2025–2026 最新学期。
- **产品化交互体验、可视化能力雷达、AI 全文语料与离线 PWA**
  - 新增 **[交互式课程总表与学习进度追踪](./docs/课程总表与进度.md)** 与**全站 172 个课程详情页内联进度条**：支持在总表或任意课程页一键标记进度（浏览器 `localStorage` 中英互通）、实时绘制**六维 CS 能力雷达图**并支持一键生成 **PNG 进度分享卡片**；内置 **16 赛道个性化学习计划生成器**（与首页三标签 16 条快速开始路线 1:1 对齐，支持每周学时估算、一键加入「想学」与 Markdown 导出）。
  - 新增符合 `llmstxt.org` 规范的 **[docs/llms.txt](./docs/llms.txt)** 与全文版 **[docs/llms-full.txt](./docs/llms-full.txt)**，配合 [robots.txt](./docs/robots.txt)、Open Graph 社交分享卡片与轻量 **PWA 离线缓存**（[manifest.webmanifest](./docs/manifest.webmanifest) + [sw.js](./docs/sw.js)），手机端支持添加到主屏幕离线查阅。
  - 启用 Material for MkDocs **Mermaid 可视化路线图**、**代码块一键复制**、`toc.follow`、每页右上角「在 GitHub 编辑 / 查看源码」按钮、Admonition 提示框与底部上下页导航。
  - 新增自动化校验脚本 [scripts/check_docs.py](./scripts/check_docs.py)、总表与 `llms.txt` 防漂移 CI 门禁（`generate_catalog.py --check`）、GitHub Actions Node 24 PR 严格构建门禁（[.github/workflows/ci.yml](./.github/workflows/ci.yml)）、月度定时外部死链巡检工作流（[.github/workflows/link-check.yml](./.github/workflows/link-check.yml)）以及结构化 Issue / PR 贡献模板。
  - 补齐 [综合项目实战与系统设计](./docs/软件工程/Projects_SystemDesign.md)、**Stanford CS147 & MIT 6.831 (HCI)**、**CMU 11-751 (Speech AI)** 与 **Stanford CS251 (Blockchain & Cryptography)**，并全面更新实用工具箱与现代书单。

---

## 🛠️ 本地预览与校验

```bash
# 1. 安装文档构建依赖
pip install -r requirements.txt

# 2. 若增改了课程，重新生成交互式总表与 llms.txt
python scripts/generate_catalog.py

# 3. 运行文档完整性与双语校验（要求 0 error）
python scripts/check_docs.py

# 4. 本地启动实时预览
mkdocs serve
```

---

## 🤝 如何贡献

欢迎通过 [Issues](https://github.com/xmkxabc/cs-self-learning/issues) 或 [Pull Requests](https://github.com/xmkxabc/cs-self-learning/pulls) 补充 2025–2026 优质公开课、更新过时课程链接或分享你的自学体验：

1. **新增课程**：参考 [template.md](./template.md)（中文）与 [template.en.md](./template.en.md)（英文）成对编写，并填写 `最新核验年份`、`课程状态` 与 `资源开放度`。
2. **接入导航与规划**：在 [mkdocs.yml](./mkdocs.yml) 的 `nav` 中注册页面，并按需在 [CS 学习规划](./docs/CS学习规划.md)（及 `.en.md`）中添加导读。
3. **排版规范**：中英文混排请遵循 [中文文案排版指北](https://github.com/sparanoid/chinese-copywriting-guidelines/blob/master/README.zh-Hans.md)。
4. **提交前自检**：务必运行 `python scripts/check_docs.py` 确保校验通过。

---

## ✨ 致谢与许可

- 衷心感谢原项目作者 [@PKUFlyingPig](https://github.com/PKUFlyingPig) 及所有上游开源贡献者奠定的坚实基础，感谢 [@AlfredThiel](https://github.com/AlfredThiel) 设计的项目 Logo，以及所有无私开源课程资源的全球高校教授与社区维护者。
- 本项目文档部分遵循 [MIT LICENSE](./LICENSE)；书中引用的课程资料、开源教材与视频内容的版权归原作者所有。
