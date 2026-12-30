# 深度生成模型与大语言模型学习路线

近几年大语言模型（LLM）、推理模型（Reasoning Models）、AI Agents 与多模态生成技术演进迅猛，已成为当代 CS 与 AI 研究的核心主线。这篇路线图旨在梳理该领域的完整知识脉络与顶级开源课程，方便希望吃透底层原理的同学系统规划学习路径。

```mermaid
flowchart LR
    Base["深度学习与 Transformer 基础<br/>(CS224n / 6.S191 / 李宏毅)"] --> Core["从零构建大模型<br/>(Stanford CS336 / Karpathy)"]
    Base --> Gen["深度生成模型数学<br/>(MIT 6.S184 / 6.S978 / CS236)"]
    Core --> Sys["大模型底层系统与算子<br/>(CMU 15-779 / 11-868 / GPU MODE)"]
    Core --> Post["后训练、推理与 AI Agents<br/>(UCB Agentic AI / CS224R / CS329A&H / HF)"]
    Core --> Safe["AI 安全与机械可解释性<br/>(ARENA)"]
    Gen --> Multi["多模态、语音与 3D 具身<br/>(CMU 11-777 / 11-751 / 16-825)"]
```

## 一、深度生成模型（Diffusion / Flow / VAE / GAN）

大语言模型只是深度生成模型的一个分支，而扩散模型（Diffusion）、流匹配（Flow Matching）、VAE、GAN 等在图像、视频、3D 乃至科学计算生成中同样占据核心地位。推荐按以下梯队学习：

- **[MIT 6.S184: Generative AI with Stochastic Differential Equations](./MIT6.S184.md)**：MIT IAP 热门硬核入门课，从常微分/随机微分方程（ODE/SDE）视角严谨推导 Flow Matching 与 Diffusion Model 的数学原理，并配有轻量实验与开源 arXiv 讲义。
- **[MIT 6.S978: Deep Generative Models](./MIT6.S978.md)**：MIT 教授何恺明亲授，涵盖主流生成模型基础理论与视觉/视频/3D 前沿论文，作业脚手架优雅清晰，能快速建立高质量全局视野。
- **[Stanford CS236: Deep Generative Models](./CS236.md)**：Stefano Ermon 教授经典名课，从最大似然与概率图视角统一推导 Autoregressive、VAE、Normalizing Flow、GAN、EBM、Score-based 与 Diffusion 模型，数学体系极为严谨。
- **[UCB CS294-158-SP24: Deep Unsupervised Learning](https://sites.google.com/view/berkeley-cs294-158-sp24/home)**：Pieter Abbeel 主讲，作业只提供测试脚本、要求自主编写架构与训练代码，适合磨炼扎实的模型训练细节。
- **[CMU 10-423: Generative AI](https://www.cs.cmu.edu/~mgormley/courses/10423/schedule.html)**：兼具生成模型与大语言模型视角，课程作业设计有趣，适合作为补充练手。

## 二、大语言模型（从零构建、系统优化、Agents 与对齐安全）

随着 Scaling Laws、后训练强化学习（RL for Reasoning）以及 Agentic AI 的全面爆发，建议按照“**从零原理 → 底层系统 → 后训练/Agents → 对齐与安全**”四条主线推进：

### 1. 从零构建与核心原理
- **[Stanford CS336: Language Modeling from Scratch](./大语言模型/CS336.md)**（⭐ 强烈推荐）：大模型时代的“CSAPP + xv6”。带你亲手实现 BPE Tokenizer、Transformer、Triton 算子、分布式训练、Scaling Laws、数据清洗与后训练对齐，单次作业 Handout 达四五十页，含金量拉满。
- **Andrej Karpathy LLM 系列**：在 [Neural Networks: Zero to Hero](../人工智能/Neural%20Networks：Zero%20to%20Hero.md) 基础上，强烈建议补充观看其 2025 年发布的 3.5 小时全景长课 *Deep Dive into LLMs like ChatGPT*，以及 2025 年底开源的极客代码库 **`nanochat`**（约 8000 行代码实现百美元端到端手搓 ChatGPT，覆盖 Rust Tokenizer、Pre-training、SFT、GRPO 与 Web UI）。
- **[CMU 11-667: Large Language Models: Methods and Applications](./大语言模型/CMU11-667.md)** 与 **[CMU 11-711: Advanced NLP](./大语言模型/CMU11-711.md)**：侧重上层算法、评测与研究前沿综述，每讲均配有海量最新论文阅读单。

### 2. 大模型底层系统与推理优化
- **[Harvard CS2680: Modern AI Systems (Agents & Serving)](../机器学习系统/CS2680.md)**（⭐ Fall 2026 新课）：哈佛 MaDSys 实验室垂直打通“上层 Coding Agent / Agent Loop / Token 优化”与“底层开源模型 Serving（Batching / KV-Cache / Prefix Reuse / 投机解码 / 量化）”的五步 Mads 系统实战课。
- **[CMU 15-779: Advanced Topics in Machine Learning Systems (LLM Edition)](./大语言模型/CMU15-779.md)**：深度打通 PyTorch 模型到 CUDA/Triton 底层 Kernel、FlashAttention、图级编译优化、自动并行化、PagedAttention/RadixAttention 与 MoE 系统优化。
- **[CMU 11-868: Large Language Model Systems](./大语言模型/CMU11-868.md)**：涵盖 GPU 加速、分布式训练与推理（含 PD 分离等前沿架构），作业带你从迷你 PyTorch 起步搭建大模型系统级优化。
- 也可配合 [机器学习系统](../机器学习系统/CS249r.md) 板块的 **Harvard CS249r (MLSysBook)**、[Stanford CS229S](../机器学习系统/CS229S.md)、[GPU MODE (CUDA/Triton)](../机器学习系统/GPU-MODE.md) 与 **MIT 6.5940 (EfficientML)** 形成完整 AI Infra 知识网。

### 3. 后训练强化学习、AI Agents 与工业界实战
- **[UC Berkeley CS194/294: LLM Agents & Agentic AI MOOC](./大语言模型/UCB-Agentic-AI.md)**（⭐ 强烈推荐）：Dawn Song 领衔的全球公开课系列，覆盖推理时计算（Inference-time Compute）、Search & Planning、Tool Use、多智能体基础设施与 Agent 安全。
- **[Stanford CS329A: Self-Improving AI Agents](./大语言模型/CS329A.md)** 与 **[Stanford CS329H: ML from Human Preferences](./大语言模型/CS329H.md)**：分别聚焦智能体自进化/验证器/推理时计算以及 RLHF/DPO 人类偏好对齐的数学理论。
- **[Stanford CS224R: Deep Reinforcement Learning](../深度学习/CS224R.md)**：2025–2026 新版专门包含面向大模型的 RL 后训练（手写 SFT、DPO 与在线策略梯度算法），是理解 Reasoning Model 后训练的绝佳课程。
- **[Hugging Face 开源实战课程矩阵（Agents / MCP / Reasoning / Smol）](./大语言模型/HF-Courses.md)**：极低算力门槛，动手覆盖 `smolagents`/LangGraph、MCP 协议、GRPO 推理微调与小模型端到端对齐。
- 对多模态融合与跨模态推理感兴趣的同学，推荐衔接 **[CMU 11-777: Multimodal Machine Learning](../深度学习/CMU11-777.md)**。

### 4. AI 安全与机械可解释性
- **[ARENA: AI Safety & Mechanistic Interpretability](./大语言模型/ARENA.md)**：全球口碑最高的 AI 安全与可解释性开源编程实战课，手把手用 `TransformerLens`、SAE 解剖 Transformer 内部回路并实践 RLHF 与 LLM 评测。

## 三、延伸开源资料

- [Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM)：大语言模型相关资料汇总
- [LLMSys-PaperList](https://github.com/AmberLJC/LLMSys-PaperList)：大语言模型系统相关论文汇总
- [MLsys-Guide](https://github.com/PKU-DAIR/Starter-Guide/blob/main/docs/systems/Readme.md)：深度学习系统入门指南
