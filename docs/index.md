<figure markdown>
  ![CS 自学指南](./images/title.png){ width="600" }
</figure>

# CS 自学指南（2026 独立焕新版）

**🎉🎉 [Release v2.5.0](https://github.com/xmkxabc/cs-self-learning/releases/tag/v2.5.0)：六维 CS 能力雷达图、PNG 进度分享卡片、`llms-full.txt` 全文 AI 语料与轻量 PWA 离线支持正式上线 🎉🎉**

欢迎来到 **CS 自学指南（2026 独立焕新版）**。本站基于开源社区经典项目 [PKUFlyingPig/cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning) 独立延续维护与重构，旨在帮助每一位计算机自学者，以世界顶级高校与开源社区的免费优质课程为阶梯，构建**扎实底层系统功底 + 当代 AI 前沿视野**的完整知识大厦。

- 📊 **想一站式检索 172 门课程并记录通关进度？** 直接进入 **[课程总表与进度追踪](./课程总表与进度.md)**（支持按板块 / 语言 / 难度筛选与 JSON 备份）
- 🤖 **想把全站课程体系喂给你的 AI 助手制定个性化计划？** 轻量索引请用 **[llms.txt](https://xmkxabc.github.io/cs-self-learning/llms.txt)**，导入 NotebookLM / Claude / Gemini 深度问答请用 **[llms-full.txt](https://xmkxabc.github.io/cs-self-learning/llms-full.txt)**

---

## 🧭 快速开始：根据你的目标选择入口

| 你的阶段 / 目标 | 推荐起步路径 |
| --- | --- |
| **零基础 / 大一大二入门** | 先读 [如何使用这本书](./使用指南.md) → [MIT Missing Semester (2026)](./编程入门/MIT-Missing-Semester.md) → [UCB CS61A](./编程入门/Python/CS61A.md) → [CS 学习规划](./CS学习规划.md) |
| **转码 / 查漏补缺核心系统底座** | 精刷 [CMU CSAPP](./计算机系统基础/CSAPP.md) → [MIT 6.1810 (xv6)](./操作系统/MIT6.S081.md) / [清华 rCore](./操作系统/rCore.md) → [CMU 15-445](./数据库系统/15445.md) → [Stanford CS144](./计算机网络/CS144.md) → [MIT 6.5840](./并行与分布式系统/MIT6.824.md) |
| **冲刺 2025–2026 大模型与 AI Agents** | 直达 [深度生成模型与大语言模型路线](./深度生成模型/roadmap.md) → [Stanford CS336](./深度生成模型/大语言模型/CS336.md) → [UCB Agentic AI MOOC](./深度生成模型/大语言模型/UCB-Agentic-AI.md) → [Hugging Face 实战矩阵](./深度生成模型/大语言模型/HF-Courses.md) → [ARENA AI 安全](./深度生成模型/大语言模型/ARENA.md) |
| **切入 AI Infra / GPU / MLSys** | [Harvard CS249r (MLSysBook)](./机器学习系统/CS249r.md) → [CMU 10-414](./机器学习系统/CMU10-414.md) → [GPU MODE (CUDA/Triton)](./机器学习系统/GPU-MODE.md) → [CMU 15-779](./深度生成模型/大语言模型/CMU15-779.md) → [MIT 6.5940](./机器学习系统/EML.md) |
| **探索机器人与具身智能** | [Hugging Face LeRobot 实战](./机器人与具身智能/HF-Robotics.md) → [CMU 16-825 (3D 视觉 / 3DGS)](./机器人与具身智能/CMU16-825.md) → [MIT 6.4210 & 6.8210](./机器人与具身智能/MIT-Robotics.md) / [CMU 16-745](./机器人与具身智能/CMU16-745.md) → [Stanford CS224R](./深度学习/CS224R.md) |
| **理论计算机、形式化验证与 AI4Science** | [MIT 18.404 (计算理论)](./理论与形式化验证/MIT18.404.md) → [Software Foundations (Rocq)](./理论与形式化验证/SoftwareFoundations.md) → [Lean 4](./理论与形式化验证/Lean4.md) / [MIT 18.337 (SciML)](./深度学习/MIT18.337.md) / [量子计算](./量子计算/Quantum.md) |
| **升级 AI 时代开发工作流** | [AI 时代工具链](./必学工具/AI_Tools.md) + [开源资源加速指南](./必学工具/Mirror_Acceleration.md) → [Stanford CS146S](./软件工程/CS146S.md) → [CMU 17-445](./软件工程/CMU17-445.md) |

---

## ✨ 2026 焕新版核心模块一览

- **[如何使用这本书](./使用指南.md)**：针对在校生、转行/进阶者与定向深耕者的差异化方案，并新增**《AI 时代如何自学 CS》**核心原则；
- **[CS 学习规划](./CS学习规划.md)**：从数学基础、编程语言、底层系统到 AI 与具身智能的全景路线图；
- **[必学工具](./必学工具/AI_Tools.md)**：覆盖 Git、Vim、Docker、Shell 与 2025–2026 **Agentic Coding / MCP / `uv` / `Ruff` / WSL2** 现代工具栈；
- **[好书推荐](./好书推荐.md)**：各领域经典与近年高口碑开源教材（含 *Understanding Deep Learning*、*MLSysBook*、*OSTEP*、*DDIA* 等）；
- **全站 170+ 门顶级开源 CS 课程**：涵盖 MIT、Stanford、UC Berkeley、CMU、Harvard、Cornell、UPenn、ETH Zürich、Cambridge 及清华/北大/南大/中科大/台大等国内外标杆课程，100% 中英双语齐平。

---

## 🤝 反馈与参与贡献

开源指南的生命力源于持续迭代。如果你发现了失效链接、希望推荐 2025–2026 优质新课，或愿意分享课程自学心得：

- 欢迎直接在本仓库提交 **[GitHub Issues](https://github.com/xmkxabc/cs-self-learning/issues)** 或 **[Pull Requests](https://github.com/xmkxabc/cs-self-learning/pulls)**；
- 新增课程请参考仓库根目录的 `template.md` / `template.en.md`（中英成对编写），提交前可运行 `python scripts/check_docs.py` 做自动化完整性校验。

---

## 🙏 致敬原著与开源许可

- 本项目起源于 `@PKUFlyingPig` 发起的经典开源指南 [PKUFlyingPig/cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning)。你可以在左侧目录最底部的「致敬原著」中完整阅读原作者极具感染力的 **[原著前言（2021）](./原著前言.md)** 与 **[原著后记（2021）](./后记.md)**；
- 衷心感谢 `@PKUFlyingPig`、所有上游开源贡献者，以及无私开放课程资源的全球高校教授与社区维护者；
- 本站文档内容遵循 [MIT License](https://github.com/xmkxabc/cs-self-learning/blob/main/LICENSE)，所引用的课程视频、讲义与开源书籍版权归原作者所有。
