# Open-Source & Academic Resource Acceleration Guide

Slow package downloads, interrupted model weight transfers, and dependency timeouts are among the most common friction points when self-learning CS—especially from mainland China or restricted campus networks. This guide summarizes reliable, compliant public mirror configurations for everyday toolchains and open academic resources.

> Note: The legacy campus reference page is preserved at [GFW](./翻墙.md). This page focuses strictly on official open-source mirrors, package registries, and academic access acceleration.

---

## 1. Python / `uv` / University Mirrors

### `uv` (Recommended)
```bash
export UV_DEFAULT_INDEX="https://pypi.tuna.tsinghua.edu.cn/simple"
```

### `pip`
```bash
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```

### Major University Open-Source Mirrors
- **Tsinghua TUNA**: <https://mirrors.tuna.tsinghua.edu.cn/>
- **USTC Mirrors**: <https://mirrors.ustc.edu.cn/>
- **SJTUG Mirrors**: <https://mirror.sjtu.edu.cn/>
- **NJU Mirrors**: <https://mirrors.nju.edu.cn/>

---

## 2. AI Models & Datasets (Hugging Face)

When running LLM, VLM, or robotics labs (e.g., Stanford CS336, Hugging Face Courses, LeRobot), use a mirror endpoint with resumable downloads:

```bash
export HF_ENDPOINT="https://hf-mirror.com"
pip install -U huggingface_hub
huggingface-cli download --resume-download <repo_id> --local-dir ./model
```

---

## 3. Rust, Go, Node.js, and Linux Packages

- **Rust (`rustup` & `cargo`)**: Set `RUSTUP_DIST_SERVER="https://rsproxy.cn"` and `RUSTUP_UPDATE_ROOT="https://rsproxy.cn/rustup"`, and configure `crates.io` mirrors in `~/.cargo/config.toml` (see <https://rsproxy.cn/>).
- **Go (`GOPROXY`)**:
  ```bash
  go env -w GO111MODULE=on
  go env -w GOPROXY=https://goproxy.cn,direct
  ```
- **Node.js (`npm`)**:
  ```bash
  npm config set registry https://registry.npmmirror.com
  ```
- **Linux (`apt` / `pacman`)**: Follow [Tsinghua TUNA Help](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu/) or [USTC Mirror Help](https://mirrors.ustc.edu.cn/help/) when setting up WSL2, VMs, or Dockerfiles for systems courses (xv6, BusTub, CS144).

---

## 4. Open Academic & Course Materials

- **arXiv HTML Papers**: Use `https://arxiv.org/html/<paper_id>` for clean browser reading and translation;
- **Shallow Git Clones**: When cloning large course starter repos or open textbooks, use `git clone --depth=1 <url>` to save bandwidth and time.
