# AI 时代开发与学习工具链

2025 年以来，计算机开发与自学的效率基础设施已经发生了代际跃迁。除了经典的 Shell、Git、Vim、Docker 等长青工具外，以下现代工具与协议已成为当代 CSer 的标配生产力组件：

## 1. AI 编程与智能体工作流（Agentic Coding）

传统的“逐行手写 + 报错复制去搜 StackOverflow”模式已被深度重塑。主流 AI 编程工具大致分为三类：

- **AI 原生编辑器 / IDE**：如 Cursor、Windsurf、VS Code + GitHub Copilot / Antigravity 等，支持全仓库索引、多文件协同编辑与内联 diff 审查；
- **终端编码智能体（CLI Coding Agents）**：如 Claude Code、Codex CLI、Gemini CLI 等，直接运行在终端中，可自主读代码、跑测试、修编译错误并与 Git 深度联动；
- **模型上下文协议（MCP, Model Context Protocol）**：连接 AI 助手与本地数据库、文档库、浏览器、Issue 系统的开放标准协议。系统学习可参考 [Stanford CS146S](../软件工程/CS146S.md) 与 [Hugging Face MCP 课程](../深度生成模型/大语言模型/HF-Courses.md)。

> **给自学者的忠告**：在做核心专业课 Lab（如 CSAPP、MIT 6.1810、CMU 15-445、Stanford CS336）时，**请把 AI 当作“苏格拉底式助教”而非“代写枪手”**——让它帮你解释报错堆栈、梳理陌生框架代码、编写边界测试用例或追问设计权衡，而把核心算法与关键数据结构留给自己亲手实现与调试。

## 2. 现代 Python 与工程工具链

在 AI 与数据科学占据主导的今天，过去臃肿缓慢的 `conda + pip + flake8 + black` 组合已被新一代基于 Rust 的极速工具链大幅简化：

- **[uv](https://docs.astral.sh/uv/)**：Astral 推出的极速 Python 包与虚拟环境管理器（一套工具替代 `pip`、`venv`、`poetry`、`pyenv`），创建环境与解析依赖比传统工具快 10–100 倍；
- **[Ruff](https://docs.astral.sh/ruff/)**：集 Linter 与 Formatter 于一体的极速 Python 代码检查与格式化工具；
- **DevContainers / WSL2**：Windows 用户强烈建议优先使用 **WSL2（Ubuntu）+ VS Code Remote** 作为日常系统课程（xv6、BusTub、CS144、rCore）的标准 Linux 开发环境，避免在原生 Windows 路径和编译器兼容问题上耗费无谓精力。

## 3. 文献阅读与知识管理升级

- **MIT Missing Semester (IAP 2026)**：经典工具课的 2026 改版已直接把 Agentic Coding 与现代开发环境纳入主干，详见 [MIT-Missing-Semester](../编程入门/MIT-Missing-Semester.md)；
- **论文与源码速读**：善用大模型辅助构建“问题驱动”的论文精读与源码阅读工作流（如让模型先绘制大型开源项目如 PyTorch/vLLM/xv6 的调用图与模块职责，再亲自下钻读核心源码验证）。
