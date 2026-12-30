<figure markdown>
  ![CS 自学指南](./images/title.png){ width="600" }
</figure>

# CS 自学指南（2026 独立焕新版）

**🎉🎉 [Release v2.7.0](https://github.com/xmkxabc/cs-self-learning/releases/tag/v2.7.0)：新增 Harvard CS2680 (Fall 2026 Agents & Serving 全栈) 与 Stanford CS107，并将 15 门经典招牌课全面刷新至 2025–2026 最新学期（全站 199 个双语条目 / 174 门课）🎉🎉**

欢迎来到 **CS 自学指南（2026 独立焕新版）**。本站基于开源社区经典项目 [PKUFlyingPig/cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning) 独立延续维护与重构，旨在帮助每一位计算机自学者，以世界顶级高校与开源社区的免费优质课程为阶梯，构建**扎实底层系统功底 + 当代 AI 前沿视野**的完整知识大厦。

- 📊 **想一站式检索 174 门课程并记录通关进度？** 直接进入 **[课程总表与进度追踪](./课程总表与进度.md)**（支持按板块 / 语言 / 难度筛选与 JSON 备份）
- 🤖 **想把全站课程体系喂给你的 AI 助手制定个性化计划？** 轻量索引请用 **[llms.txt](https://xmkxabc.github.io/cs-self-learning/llms.txt)**，导入 NotebookLM / Claude / Gemini 深度问答请用 **[llms-full.txt](https://xmkxabc.github.io/cs-self-learning/llms-full.txt)**

---

## 🧭 快速开始：根据你的目标选择入口

全站涵盖 **CS 经典底座**、**2025–2026 AI 与系统前沿**及**工程细分方向**共 **16 条精选路线**，切换下方标签快速定位（亦可在 **[课程总表与计划生成器](./课程总表与进度.md)** 中按每周学时自动排期）：

=== "🏛️ 经典 CS 核心底座"

    | 你的阶段 / 目标 | 推荐经典起步路径 |
    | --- | --- |
    | **零基础 / 编程启蒙** | [如何使用这本书](./使用指南.md) → [MIT Missing Semester (2026)](./编程入门/MIT-Missing-Semester.md) → [Harvard CS50x](./编程入门/C/CS50.md) / [UCB CS61A](./编程入门/Python/CS61A.md) → [CS 学习规划](./CS学习规划.md) |
    | **数学基础与数据科学** | [MIT 18.06 (线代)](./数学基础/MITLA.md) → [MIT 18.065 (矩阵与 ML)](./数学进阶/MIT18.065.md) → [Stanford CS109 (概率)](./数学进阶/CS109.md) → [UCB Data 100](./数据科学/Data100.md) / [Data 101](./数据科学/Data101.md) / [Data 102](./数据科学/Data102.md) → [因果推断](./数据科学/CausalInference.md) |
    | **算法、数据结构与系统设计** | [UCB CS61B](./数据结构与算法/CS61B.md) → [MIT 6.006](./数据结构与算法/6.006.md) → [MIT 6.1220 (6.046)](./数据结构与算法/6.046.md) / [UCB CS170](./数据结构与算法/CS170.md) → [综合项目实战与系统设计](./软件工程/Projects_SystemDesign.md) |
    | **核心系统底座（OS / DB / Net / 分布式）** | [CMU CSAPP](./计算机系统基础/CSAPP.md) / [Stanford CS107](./计算机系统基础/CS107.md) → [MIT 6.1810 (xv6)](./操作系统/MIT6.S081.md) / [NJU OS](./操作系统/NJUOS.md) / [清华 rCore](./操作系统/rCore.md) → [CMU 15-445](./数据库系统/15445.md) → [Stanford CS144](./计算机网络/CS144.md) → [MIT 6.5840](./并行与分布式系统/MIT6.824.md) → [CMU 15-319 (云原生)](./并行与分布式系统/CMU15-319.md) |
    | **体系结构、FPGA 与芯片设计** | [Nand2Tetris](./体系结构/N2T.md) → [UCB CS61C](./体系结构/CS61C.md) → [一生一芯 (YSYX) & NJU PA](./体系结构/YSYX.md) → [MIT 6.205 & UCB EECS 151](./电子基础/MIT6.205.md) → [ETH Zürich DDCA](./体系结构/DDCA.md) & [CA](./体系结构/CA.md) |
    | **现代编程语言精进（Rust / Go / C++ / FP）** | [Google Comprehensive Rust](./编程入门/Rust/Comprehensive-Rust.md) / [Stanford CS110L](./编程入门/Rust/CS110L.md) · [Learn Go with Tests](./编程入门/Go/LearnGo.md) · [Stanford CS106L (现代 C++)](./编程入门/cpp/CS106L.md) · [Cornell CS3110 (OCaml)](./编程入门/Functional/CS3110.md) |

=== "🚀 2025–2026 AI 与前沿"

    | 前沿赛道 | 经典衔接 + 最新标杆课程 |
    | --- | --- |
    | **经典 ML / 深度学习 / 视觉与多模态** | [Neural Networks: Zero to Hero](./人工智能/Neural%20Networks%EF%BC%9AZero%20to%20Hero.md) / [MIT 6.S191](./深度学习/MIT6.S191.md) → [Stanford CS229](./机器学习/CS229.md) → [李宏毅 2025–2026 生成式 AI](./深度学习/LHY.md) → [Stanford CS231n](./深度学习/CS231.md) / [CS224n](./深度学习/CS224n.md) → [CMU 11-777 (多模态)](./深度学习/CMU11-777.md) / [CMU 11-751 (语音 AI)](./深度学习/CMU11-751.md) |
    | **大语言模型、后训练与 AI Agents** | [LLM 与生成模型路线](./深度生成模型/roadmap.md) → [Stanford CS336 (从零训大模型)](./深度生成模型/大语言模型/CS336.md) → [Stanford CS329H (偏好对齐)](./深度生成模型/大语言模型/CS329H.md) → [UCB Agentic AI MOOC](./深度生成模型/大语言模型/UCB-Agentic-AI.md) → [Stanford CS329A](./深度生成模型/大语言模型/CS329A.md) → [HF Agents / MCP / Reasoning](./深度生成模型/大语言模型/HF-Courses.md) → [ARENA AI 安全](./深度生成模型/大语言模型/ARENA.md) |
    | **深度生成模型（Diffusion / Flow Matching）** | [MIT 6.S184 (Flow Matching & SDE)](./深度生成模型/MIT6.S184.md) → [MIT 6.S978 (何恺明)](./深度生成模型/MIT6.S978.md) → [Stanford CS236](./深度生成模型/CS236.md) |
    | **AI Infra / GPU 算子与 MLSys** | [CMU 15-418 / CS149 (并行计算)](./并行与分布式系统/CS149.md) → [Harvard CS249r (MLSysBook)](./机器学习系统/CS249r.md) → [CMU 10-414](./机器学习系统/CMU10-414.md) → [GPU MODE (CUDA/Triton)](./机器学习系统/GPU-MODE.md) → [Harvard CS2680 (Agent & Serving 全栈)](./机器学习系统/CS2680.md) → [Stanford CS229S](./机器学习系统/CS229S.md) → [CMU 15-779 (LLM Infra)](./深度生成模型/大语言模型/CMU15-779.md) → [MIT 6.5940 (高效推理)](./机器学习系统/EML.md) |
    | **机器人、3D 视觉与具身智能** | [UCB CS285 (深度强化学习)](./深度学习/CS285.md) → [Stanford CS224R (RL/VLA)](./深度学习/CS224R.md) → [HF Robotics & LeRobot](./机器人与具身智能/HF-Robotics.md) → [CMU 16-825 (NeRF/3DGS)](./机器人与具身智能/CMU16-825.md) → [MIT 6.4210 & 6.8210](./机器人与具身智能/MIT-Robotics.md) / [CMU 16-745](./机器人与具身智能/CMU16-745.md) |

=== "🛠️ 工程细分与硬核交叉"

    | 细分方向 | 推荐精选路径 |
    | --- | --- |
    | **全栈 Web、移动端与人机交互 (HCI)** | [Harvard CS50W](./Web开发/CS50W.md) → [Helsinki Full Stack open](./Web开发/fullstackopen.md) → [CS571 (React / RN)](./Web开发/CS571.md) / [Stanford CS193p (SwiftUI)](./Web开发/CS193p.md) → [Stanford CS147 & MIT 6.831 (HCI)](./Web开发/HCI.md) |
    | **网络安全、密码学与区块链** | [UCB CS161](./系统安全/CS161.md) → [Stanford CS253 (Web 安全)](./系统安全/CS253.md) → [MIT 6.5610 (应用密码学)](./系统安全/MIT6.5610.md) → [MIT 6.5660 (系统安全)](./系统安全/MIT6.858.md) → [ASU pwn.college](./系统安全/CSE466.md) / [Stanford CS251 (区块链密码学)](./系统安全/CS251.md) |
    | **编译原理、编程语言与静态分析** | [PKU 编译原理实践](./编译原理/PKU-Compilers.md) / [Stanford CS143](./编译原理/CS143.md) → [Cornell CS 6120 (高级编译器)](./编译原理/CS6120.md) → [NJU 软件分析](./编程语言设计与分析/NJU-SoftwareAnalysis.md) / [PKU 软件分析](./编程语言设计与分析/PKU-SoftwareAnalysis.md) |
    | **计算机图形学与现代游戏引擎** | [GAMES101](./计算机图形学/GAMES101.md) → [GAMES202 (实时渲染)](./计算机图形学/GAMES202.md) → [GAMES103 (物理模拟)](./计算机图形学/GAMES103.md) → [GAMES104 (游戏引擎)](./计算机图形学/GAMES104.md) / [GAMES105 (角色动画)](./计算机图形学/GAMES105.md) → [CMU 15-458 (微分几何)](./计算机图形学/CMU15-458.md) |
    | **AI 时代工程、形式化验证与 AI4Science** | [AI 时代工具链](./必学工具/AI_Tools.md) + [资源加速指南](./必学工具/Mirror_Acceleration.md) → [Stanford CS146S](./软件工程/CS146S.md) + [CMU 17-445](./软件工程/CMU17-445.md) · [MIT 18.404](./理论与形式化验证/MIT18.404.md) → [Software Foundations (Rocq)](./理论与形式化验证/SoftwareFoundations.md) / [Lean 4](./理论与形式化验证/Lean4.md) · [MIT 18.337 (SciML)](./深度学习/MIT18.337.md) / [量子计算](./量子计算/Quantum.md) |

---

## ✨ 2026 焕新版核心模块一览

- **[如何使用这本书](./使用指南.md)**：针对在校生、转行/进阶者与定向深耕者的差异化方案，并新增**《AI 时代如何自学 CS》**核心原则；
- **[CS 学习规划](./CS学习规划.md)**：从数学基础、编程语言、底层系统到 AI 与具身智能的全景路线图；
- **[必学工具](./必学工具/AI_Tools.md)**：覆盖 Git、Vim、Docker、Shell 与 2025–2026 **Agentic Coding / MCP / `uv` / `Ruff` / WSL2** 现代工具栈；
- **[好书推荐](./好书推荐.md)**：各领域经典与近年高口碑开源教材（含 *Understanding Deep Learning*、*MLSysBook*、*OSTEP*、*DDIA* 等）；
- **全站 174 门顶级开源 CS 课程（199 个双语条目）**：涵盖 MIT、Stanford、UC Berkeley、CMU、Harvard、Cornell、UPenn、ETH Zürich、Cambridge 及清华/北大/南大/中科大/台大等国内外标杆课程，100% 中英双语齐平。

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
