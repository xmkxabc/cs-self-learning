<figure markdown>
  ![CS Self-Learning Guide](./images/title.png){ width="600" }
</figure>

# CS Self-Learning Guide (2026 Independent Edition)

**🎉🎉 [Release v2.6.0](https://github.com/xmkxabc/cs-self-learning/releases/tag/v2.6.0): Unified 16-Track Quick Start, 16-Track Study Planner & Modernized Guides — Tabbed Classic + 2026 Frontier tracks, refreshed User Guide & Guideline coverage, 6-Axis Skill Radar, PNG Share Cards & `llms-full.txt` 🎉🎉**

Welcome to the **2026 Independent Edition of the CS Self-Learning Guide**. Independently maintained and modernized from the classic open-source project [PKUFlyingPig/cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning), this site curates the world's finest open-access university and community CS curricula—bridging timeless computer systems foundations with 2025–2026 frontiers in LLMs, AI Agents, ML Systems, and Embodied AI.

- 📊 **Browse all 173 courses & track your progress:** Open the **[Interactive Course Catalog & Progress Tracker](./课程总表与进度.md)** (filter by category, language, difficulty & export/import JSON)
- 🤖 **Feed the entire curriculum to your AI assistant:** Use **[llms.txt](https://xmkxabc.github.io/cs-self-learning/llms.txt)** for compact navigation or **[llms-full.txt](https://xmkxabc.github.io/cs-self-learning/llms-full.txt)** for full-text NotebookLM / Gemini / Claude ingestion

---

## 🧭 Quick Start: Pick Your Track

Explore **16 curated tracks** spanning timeless CS foundations, 2025–2026 AI & systems frontiers, and specialized engineering domains (or build a weekly schedule in the **[Interactive Catalog & Study Planner](./课程总表与进度.md)**):

=== "🏛️ Classic CS Foundations"

    | Your Goal / Stage | Recommended Entry Path |
    | --- | --- |
    | **Zero-to-One CS & Programming** | [How To Use The Book](./使用指南.md) → [MIT Missing Semester (2026)](./编程入门/MIT-Missing-Semester.md) → [Harvard CS50x](./编程入门/C/CS50.md) / [UCB CS61A](./编程入门/Python/CS61A.md) → [CS Learning Guideline](./CS学习规划.md) |
    | **Math Foundations & Data Science** | [MIT 18.06 (Linear Algebra)](./数学基础/MITLA.md) → [MIT 18.065 (Matrix Methods)](./数学进阶/MIT18.065.md) → [Stanford CS109 (Probability)](./数学进阶/CS109.md) → [UCB Data 100](./数据科学/Data100.md) / [Data 101](./数据科学/Data101.md) / [Data 102](./数据科学/Data102.md) → [Causal Inference](./数据科学/CausalInference.md) |
    | **Algorithms, DSA & System Design** | [UCB CS61B](./数据结构与算法/CS61B.md) → [MIT 6.006](./数据结构与算法/6.006.md) → [MIT 6.1220 (6.046)](./数据结构与算法/6.046.md) / [UCB CS170](./数据结构与算法/CS170.md) → [Projects & System Design](./软件工程/Projects_SystemDesign.md) |
    | **Core Systems (OS / DB / Net / Distributed)** | [CMU CSAPP](./计算机系统基础/CSAPP.md) → [MIT 6.1810 (xv6)](./操作系统/MIT6.S081.md) / [NJU OS](./操作系统/NJUOS.md) / [Tsinghua rCore](./操作系统/rCore.md) → [CMU 15-445](./数据库系统/15445.md) → [Stanford CS144](./计算机网络/CS144.md) → [MIT 6.5840](./并行与分布式系统/MIT6.824.md) → [CMU 15-319 (Cloud)](./并行与分布式系统/CMU15-319.md) |
    | **Architecture, FPGA & Chip Design** | [Nand2Tetris](./体系结构/N2T.md) → [UCB CS61C](./体系结构/CS61C.md) → [YSYX & NJU PA](./体系结构/YSYX.md) → [MIT 6.205 & UCB EECS 151](./电子基础/MIT6.205.md) → [ETH Zürich DDCA](./体系结构/DDCA.md) & [CA](./体系结构/CA.md) |
    | **Modern Languages (Rust / Go / C++ / FP)** | [Google Comprehensive Rust](./编程入门/Rust/Comprehensive-Rust.md) / [Stanford CS110L](./编程入门/Rust/CS110L.md) · [Learn Go with Tests](./编程入门/Go/LearnGo.md) · [Stanford CS106L (Modern C++)](./编程入门/cpp/CS106L.md) · [Cornell CS3110 (OCaml)](./编程入门/Functional/CS3110.md) |

=== "🚀 2025–2026 AI & Frontiers"

    | Frontier Track | Classic Bridge + 2025–2026 Flagships |
    | --- | --- |
    | **Classic ML, Deep Learning, CV & Multimodal** | [Neural Networks: Zero to Hero](./人工智能/Neural%20Networks%EF%BC%9AZero%20to%20Hero.md) / [MIT 6.S191](./深度学习/MIT6.S191.md) → [Stanford CS229](./机器学习/CS229.md) → [NTU Hung-yi Lee GenAI](./深度学习/LHY.md) → [Stanford CS231n](./深度学习/CS231.md) / [CS224n](./深度学习/CS224n.md) → [CMU 11-777 (Multimodal)](./深度学习/CMU11-777.md) / [CMU 11-751 (Speech AI)](./深度学习/CMU11-751.md) |
    | **LLMs, Post-Training & AI Agents** | [LLM & GenAI Roadmap](./深度生成模型/roadmap.md) → [Stanford CS336 (LLMs from Scratch)](./深度生成模型/大语言模型/CS336.md) → [Stanford CS329H (Alignment)](./深度生成模型/大语言模型/CS329H.md) → [UCB Agentic AI MOOC](./深度生成模型/大语言模型/UCB-Agentic-AI.md) → [Stanford CS329A](./深度生成模型/大语言模型/CS329A.md) → [HF Agents / MCP / Reasoning](./深度生成模型/大语言模型/HF-Courses.md) → [ARENA AI Safety](./深度生成模型/大语言模型/ARENA.md) |
    | **Deep Generative Models (Diffusion / Flow)** | [MIT 6.S184 (Flow Matching & SDE)](./深度生成模型/MIT6.S184.md) → [MIT 6.S978 (Kaiming He)](./深度生成模型/MIT6.S978.md) → [Stanford CS236](./深度生成模型/CS236.md) |
    | **AI Infrastructure, GPU Kernels & MLSys** | [CMU 15-418 / CS149 (Parallel)](./并行与分布式系统/CS149.md) → [Harvard CS249r (MLSysBook)](./机器学习系统/CS249r.md) → [CMU 10-414](./机器学习系统/CMU10-414.md) → [GPU MODE (CUDA/Triton)](./机器学习系统/GPU-MODE.md) → [Harvard CS2680 (Agents & Serving)](./机器学习系统/CS2680.md) → [Stanford CS229S](./机器学习系统/CS229S.md) → [CMU 15-779 (LLM Infra)](./深度生成模型/大语言模型/CMU15-779.md) → [MIT 6.5940 (Efficient DL)](./机器学习系统/EML.md) |
    | **Robotics, 3D Vision & Embodied AI** | [UCB CS285 (Deep RL)](./深度学习/CS285.md) → [Stanford CS224R (RL/VLA)](./深度学习/CS224R.md) → [HF Robotics & LeRobot](./机器人与具身智能/HF-Robotics.md) → [CMU 16-825 (NeRF/3DGS)](./机器人与具身智能/CMU16-825.md) → [MIT 6.4210 & 6.8210](./机器人与具身智能/MIT-Robotics.md) / [CMU 16-745](./机器人与具身智能/CMU16-745.md) |

=== "🛠️ Specialized Engineering & Theory"

    | Specialization | Recommended Path |
    | --- | --- |
    | **Full-Stack Web, Mobile & HCI** | [Harvard CS50W](./Web开发/CS50W.md) → [Helsinki Full Stack open](./Web开发/fullstackopen.md) → [CS571 (React / RN)](./Web开发/CS571.md) / [Stanford CS193p (SwiftUI)](./Web开发/CS193p.md) → [Stanford CS147 & MIT 6.831 (HCI)](./Web开发/HCI.md) |
    | **Security, Cryptography & Blockchain** | [UCB CS161](./系统安全/CS161.md) → [Stanford CS253 (Web Sec)](./系统安全/CS253.md) → [MIT 6.5610 (Applied Crypto)](./系统安全/MIT6.5610.md) → [MIT 6.5660 (Systems Sec)](./系统安全/MIT6.858.md) → [ASU pwn.college](./系统安全/CSE466.md) / [Stanford CS251 (Blockchain)](./系统安全/CS251.md) |
    | **Compilers, PL & Program Analysis** | [PKU Compilers](./编译原理/PKU-Compilers.md) / [Stanford CS143](./编译原理/CS143.md) → [Cornell CS 6120 (Advanced Compilers)](./编译原理/CS6120.md) → [NJU Software Analysis](./编程语言设计与分析/NJU-SoftwareAnalysis.md) / [PKU Software Analysis](./编程语言设计与分析/PKU-SoftwareAnalysis.md) |
    | **Computer Graphics & Game Engines** | [GAMES101](./计算机图形学/GAMES101.md) → [GAMES202 (Real-Time Rendering)](./计算机图形学/GAMES202.md) → [GAMES103 (Physics)](./计算机图形学/GAMES103.md) → [GAMES104 (Game Engine)](./计算机图形学/GAMES104.md) / [GAMES105 (Animation)](./计算机图形学/GAMES105.md) → [CMU 15-458 (DDG)](./计算机图形学/CMU15-458.md) |
    | **AI-Era SWE, Formal Verification & AI4Science** | [AI-Era Toolchain](./必学工具/AI_Tools.md) + [Resource Acceleration](./必学工具/Mirror_Acceleration.md) → [Stanford CS146S](./软件工程/CS146S.md) + [CMU 17-445](./软件工程/CMU17-445.md) · [MIT 18.404](./理论与形式化验证/MIT18.404.md) → [Software Foundations (Rocq)](./理论与形式化验证/SoftwareFoundations.md) / [Lean 4](./理论与形式化验证/Lean4.md) · [MIT 18.337 (SciML)](./深度学习/MIT18.337.md) / [Quantum Computing](./量子计算/Quantum.md) |

---

## ✨ What's Inside

- **[How To Use The Book](./使用指南.md)**: Tailored self-study strategies plus our new **How to Self-Learn CS in the AI Era** guide;
- **[CS Learning Guideline](./CS学习规划.md)**: End-to-end roadmap across mathematics, systems, software engineering, data, AI, and robotics;
- **[Productivity Toolkit](./必学工具/AI_Tools.md)**: From Git, Vim, Docker, and Shell to modern **Agentic Coding, MCP, `uv`, `Ruff`, and WSL2** workflows;
- **[Book Recommendations](./好书推荐.md)**: Classic and modern open-access textbooks (*Understanding Deep Learning*, *MLSysBook*, *OSTEP*, *DDIA*, and more);
- **173 Curated Open Courses (198 Bilingual Pages)**: Spanning MIT, Stanford, UC Berkeley, CMU, Harvard, Cornell, UPenn, ETH Zürich, Cambridge, NTU, Tsinghua, PKU, and NJU—100% bilingual.

---

## 🤝 Contributing & Feedback

Spotted a broken link or want to recommend a standout open course?

- Open an **[Issue](https://github.com/xmkxabc/cs-self-learning/issues)** or **[Pull Request](https://github.com/xmkxabc/cs-self-learning/pulls)** on this repository;
- Follow `template.md` / `template.en.md` for bilingual course pages and run `python scripts/check_docs.py` before submitting.

---

## 🙏 Tribute & License

- Built upon the inspiring foundation created by `@PKUFlyingPig` in [PKUFlyingPig/cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning). Read the preserved **[Original Foreword (2021)](./原著前言.md)** and **[Original Postscript (2021)](./后记.md)** under *Tribute to the Original* in the sidebar.
- Documentation is licensed under the [MIT License](https://github.com/xmkxabc/cs-self-learning/blob/main/LICENSE); external course materials remain under their respective authors' licenses.
