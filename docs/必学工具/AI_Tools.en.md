# AI-Era Developer & Learning Toolchain

Since 2025, the everyday developer and self-learning stack has undergone a generational shift. Alongside timeless essentials like Shell, Git, Vim, and Docker, modern CS learners benefit enormously from mastering the following tools:

## 1. AI Coding & Agentic Workflows

- **AI-Native IDEs**: Tools such as Cursor, Windsurf, VS Code with Copilot, or Antigravity that provide repository-wide indexing, multi-file edits, and inline diff review;
- **Terminal Coding Agents**: CLI-first agents (e.g., Claude Code, Codex CLI, Gemini CLI) that operate directly in your shell to inspect codebases, run test suites, and iterate alongside Git;
- **Model Context Protocol (MCP)**: The open standard connecting LLMs and coding agents safely to external documentation, databases, browsers, and dev tools. See [Stanford CS146S](../软件工程/CS146S.md) and [Hugging Face MCP Course](../深度生成模型/大语言模型/HF-Courses.md) to learn systematically.

> **A Note for Self-Learners**: When tackling foundational CS labs (CSAPP, MIT 6.1810, CMU 15-445, Stanford CS336), **use AI as a Socratic teaching assistant rather than an auto-solver**. Ask it to explain cryptic compiler errors, map out unfamiliar starter code, or generate edge-case tests—but write and debug the core algorithms yourself so you build genuine engineering instincts.

## 2. Modern Python & Systems Environments

- **[uv](https://docs.astral.sh/uv/)**: A blazing-fast Rust-based Python package, virtual environment, and Python version manager replacing `pip`, `venv`, `pyenv`, and `poetry` in one tool;
- **[Ruff](https://docs.astral.sh/ruff/)**: Unified ultra-fast Python linter and formatter;
- **WSL2 & DevContainers**: For Windows learners working on Unix systems labs (xv6, BusTub, CS144, rCore), **WSL2 (Ubuntu) + VS Code Remote** or Docker DevContainers provide a clean, reproducible Linux workflow with minimal setup friction.

## 3. Modernizing Your Study Workflow

- Check out the revamped **IAP 2026 edition** of [MIT Missing Semester](../编程入门/MIT-Missing-Semester.md), which integrates Agentic Coding directly into classic Unix/developer craftsmanship.
- Use LLMs to accelerate top-down comprehension of papers and large open-source repositories (e.g., mapping module architectures first), then verify every claim by reading the primary source code yourself.
