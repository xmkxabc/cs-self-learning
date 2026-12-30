# Deep Generative Models & Large Language Models Roadmap

Large Language Models (LLMs), reasoning models, AI Agents, and multimodal generative models have become the defining frontier of modern CS and AI. This roadmap organizes the best open-access university and community curricula into a structured learning sequence.

```mermaid
flowchart LR
    Base["DL & Transformer Foundations<br/>(CS224n / 6.S191 / LHY)"] --> Core["Build LLMs from Scratch<br/>(Stanford CS336 / Karpathy)"]
    Base --> Gen["Generative Modeling Math<br/>(MIT 6.S184 / 6.S978 / CS236)"]
    Core --> Sys["LLM Systems & Kernels<br/>(CMU 15-779 / 11-868 / GPU MODE)"]
    Core --> Post["Post-Training, Reasoning & Agents<br/>(UCB Agentic AI / CS224R / CS329A&H / HF)"]
    Core --> Safe["AI Safety & Interpretability<br/>(ARENA)"]
    Gen --> Multi["Multimodal, Speech & 3D<br/>(CMU 11-777 / 11-751 / 16-825)"]
```

## 1. Deep Generative Models (Diffusion / Flow / VAE / GAN)

- **[MIT 6.S184: Generative AI with Stochastic Differential Equations](./MIT6.S184.md)**: Rigorous ODE/SDE mathematical foundations of Flow Matching and Diffusion Models with hands-on labs and an open arXiv tutorial.
- **[MIT 6.S978: Deep Generative Models](./MIT6.S978.md)**: Taught by Prof. Kaiming He, covering core generative paradigms and visual/video/3D research frontiers with clean scaffolded assignments.
- **[Stanford CS236: Deep Generative Models](./CS236.md)**: Taught by Prof. Stefano Ermon, deriving Autoregressive models, VAEs, Normalizing Flows, GANs, EBMs, Score Matching, and Diffusion Models from a unified probabilistic modeling framework.
- **[UCB CS294-158-SP24: Deep Unsupervised Learning](https://sites.google.com/view/berkeley-cs294-158-sp24/home)**: Taught by Pieter Abbeel; demanding, test-driven assignments that build real-world training instincts.
- **[CMU 10-423: Generative AI](https://www.cs.cmu.edu/~mgormley/courses/10423/schedule.html)**: Broad generative AI curriculum with engaging assignments bridging LLMs and visual generation.

## 2. Large Language Models (From Scratch, Systems, Agents & Safety)

### 2.1 Building LLMs from Scratch & Core Algorithms
- **[Stanford CS336: Language Modeling from Scratch](./大语言模型/CS336.md)** (⭐ Highly Recommended): The "CSAPP + xv6" of the LLM era—implement tokenizers, Transformers, Triton kernels, distributed training, scaling laws, pre-training data pipelines, and post-training from scratch.
- **Andrej Karpathy LLM Series**: Beyond [Neural Networks: Zero to Hero](../人工智能/Neural%20Networks：Zero%20to%20Hero.md), watch his 2025 3.5-hour *Deep Dive into LLMs like ChatGPT* and inspect his open-source **`nanochat`** codebase (~8,000 lines covering Rust tokenization, pre-training, SFT, GRPO, and a web UI).
- **[CMU 11-667: LLMs: Methods and Applications](./大语言模型/CMU11-667.md)** & **[CMU 11-711: Advanced NLP](./大语言模型/CMU11-711.md)**: Research-oriented surveys with rich curated reading lists across modern NLP/LLM subfields.

### 2.2 LLM Systems & Inference Acceleration
- **[Harvard CS2680: Modern AI Systems (Agents & Serving)](../机器学习系统/CS2680.md)** (⭐ Fall 2026): Vertical full-stack Harvard MaDSys course bridging agent loops and token optimization directly down to open-weight LLM serving (batching, KV-cache/prefix reuse, speculative decoding, quantization) via 5 progressive Mads labs.
- **[CMU 15-779: Advanced Topics in Machine Learning Systems (LLM Edition)](./大语言模型/CMU15-779.md)**: Bridges high-level PyTorch models to CUDA/Triton kernels, FlashAttention, compiler optimizations, auto-parallelism, PagedAttention/RadixAttention, and MoE systems.
- **[CMU 11-868: Large Language Model Systems](./大语言模型/CMU11-868.md)**: Covers GPU acceleration, distributed training/serving, and system-level LLM optimizations built atop a mini-PyTorch framework.
- Pair with **[Harvard CS249r (MLSysBook)](../机器学习系统/CS249r.md)**, **[Stanford CS229S](../机器学习系统/CS229S.md)**, **[GPU MODE (CUDA/Triton)](../机器学习系统/GPU-MODE.md)**, and **[MIT 6.5940 (EfficientML)](../机器学习系统/EML.md)** for full-stack AI infrastructure mastery.

### 2.3 RL Post-Training, AI Agents & Practical Tracks
- **[UC Berkeley CS194/294: LLM Agents & Agentic AI MOOC](./大语言模型/UCB-Agentic-AI.md)** (⭐ Highly Recommended): Dawn Song's global MOOC series spanning inference-time compute, search/planning, tool use, scalable agentic infrastructure, and agent security.
- **[Stanford CS329A: Self-Improving AI Agents](./大语言模型/CS329A.md)** & **[Stanford CS329H: ML from Human Preferences](./大语言模型/CS329H.md)**: Deep dives into agent self-improvement/verifiers/test-time scaling and the mathematical foundations of RLHF/DPO alignment.
- **[Stanford CS224R: Deep Reinforcement Learning](../深度学习/CS224R.md)**: 2025–2026 editions feature hands-on RL post-training for LLMs (implementing SFT, DPO, and online policy gradients from scratch).
- **[Hugging Face Open Practical Courses (Agents / MCP / Reasoning / Smol)](./大语言模型/HF-Courses.md)**: Accessible, low-compute hands-on tracks covering `smolagents`/LangGraph, MCP, GRPO reasoning fine-tuning, and SLM alignment.
- For multimodal fusion and cross-modal reasoning, continue with **[CMU 11-777: Multimodal Machine Learning](../深度学习/CMU11-777.md)**.

### 2.4 AI Safety & Mechanistic Interpretability
- **[ARENA: Alignment Research Engineer Accelerator](./大语言模型/ARENA.md)**: Premier open-source hands-on curriculum for mechanistic interpretability (`TransformerLens`, SAEs), RLHF, and LLM safety evaluations.

## 3. Additional Curated Resources

- [Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM): Curated list of LLM resources
- [LLMSys-PaperList](https://github.com/AmberLJC/LLMSys-PaperList): Collection of LLM systems papers
- [MLsys-Guide](https://github.com/PKU-DAIR/Starter-Guide/blob/main/docs/systems/Readme.md): Starter guide to deep learning systems
