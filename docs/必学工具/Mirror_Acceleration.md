# 开源与学术资源访问加速指南

在日常 CS 自学与工程实践中，最常拖慢效率的往往不是代码本身，而是软件包下载缓慢、依赖解析超时、模型权重拉取中断或学术文献检索受阻。本指南整理了一套**完全合规、稳定高效、开箱即用**的国内高校与社区公共镜像加速配置方案。

> 提示：如需查看原版保留说明，请参见 [翻墙](./翻墙.md)。本文聚焦于合法合规的**开源软件源镜像、AI 模型镜像与学术公开资源加速**。

---

## 1. Python / `uv` / Conda 加速

### `uv`（2025–2026 首推）
在环境变量或 `pyproject.toml` 中配置清华 TUNA 或阿里云 PyPI 镜像：

```bash
# 临时或写入 ~/.bashrc / ~/.zshrc
export UV_DEFAULT_INDEX="https://pypi.tuna.tsinghua.edu.cn/simple"
```

### `pip` 全局配置
```bash
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```

### 常用高校开源镜像站
- **清华大学 TUNA**：<https://mirrors.tuna.tsinghua.edu.cn/>
- **中国科学技术大学 USTC**：<https://mirrors.ustc.edu.cn/>
- **上海交通大学 SJTUG**：<https://mirror.sjtu.edu.cn/>
- **南京大学 NJU**：<https://mirrors.nju.edu.cn/>

---

## 2. AI 模型与数据集镜像（Hugging Face）

在学习大模型、多模态或具身智能课程（如 Stanford CS336、Hugging Face Courses、LeRobot）时，经常需要下载模型权重与数据集。可通过国内公益镜像环境变量一键加速：

```bash
export HF_ENDPOINT="https://hf-mirror.com"
```

配合官方 CLI 断点续传：
```bash
pip install -U huggingface_hub
huggingface-cli download --resume-download <repo_id> --local-dir ./model
```

---

## 3. Rust / Go / Node.js / Linux 发行版源

### Rust (`rustup` & `cargo`)
```bash
export RUSTUP_DIST_SERVER="https://rsproxy.cn"
export RUSTUP_UPDATE_ROOT="https://rsproxy.cn/rustup"
```
在 `~/.cargo/config.toml` 中配置 `crates.io` 镜像（参考 [RsProxy](https://rsproxy.cn/) 或清华 TUNA 帮助文档）。

### Go (`GOPROXY`)
```bash
go env -w GO111MODULE=on
go env -w GOPROXY=https://goproxy.cn,direct
```

### Node.js (`npm` / `pnpm`)
```bash
npm config set registry https://registry.npmmirror.com
```

### Linux APT / Ubuntu / Debian / Arch
直接参考 [清华 TUNA 镜像帮助](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu/) 或 [中科大镜像帮助](https://mirrors.ustc.edu.cn/help/) 一键替换系统源，在配置 WSL2、Ubuntu 虚拟机或 Docker 容器时可将构建速度提升数倍。

---

## 4. 容器与开发工具镜像（Docker）

在 `/etc/docker/daemon.json`（或 Docker Desktop 的 Docker Engine 设置）中按需配置合规的企业云或高校加速器，并在编写课程 `Dockerfile` 时将 `apt-get` / `pip` 源替换为国内高校镜像，可显著减少系统课程（如 xv6、BusTub、CS144）配环境耗时。

---

## 5. 开放学术资源与公开课镜像

- **arXiv 论文阅读**：支持 HTML 版直读（`https://arxiv.org/html/<id>`）与国内高校/社区镜像（如 `https://cn.arxiv.org`）；
- **B 站搬运与中文字幕**：几乎所有顶级 CS 公开课（MIT 6.1810/6.5840、CSAPP、Stanford CS224n/CS231n/CS336、CMU 15-445、李宏毅、JYY OS、GAMES 系列）在 B 站均有高清晰度同步或中文字幕搬运，可直接按课号检索；
- **GitHub 开源项目文档**：学习开源教材（如 OSTEP、Composing Programs、rCore-Tutorial-Book、MLSysBook）时，建议善用 `git clone --depth=1` 浅克隆减少带宽占用。
