# GPU MODE Lectures (CUDA / Triton / 底层算子优化)

## 课程简介

- 所属机构：GPU MODE 开源社区（原 CUDA MODE）
- 先修要求：C/C++ 或 Python / PyTorch 基础、基本并行计算与体系结构概念
- 编程语言：CUDA C++ / Triton / Python / PyTorch
- 课程难度：🌟🌟🌟🌟🌟
- 预计学时：弹性（每讲 1–2 小时，累计 60+ 讲可按专题精学）
- 最新核验年份：2026
- 课程状态：持续更新（2024–2026 全球最活跃 GPU 编程社区公开课）
- 资源开放度：全开源（YouTube 完整视频 + GitHub 讲义与可复现 Kernel 代码 + Discord 社区）

如果你想跨过 PyTorch 调包层、真正写得出接近硬件理论峰值的 **CUDA / Triton 算子**，**GPU MODE（前身为 CUDA MODE）** 是 2025–2026 年全球最具影响力的硬核 GPU 编程公开课与研读社区。讲者阵容汇集了 PyTorch 核心维护者、NVIDIA / AMD 底层性能工程师与顶级开源推理引擎作者。

核心内容涵盖：

- **GPU 硬件与内存层级实战**：Warp 调度、Shared Memory Bank Conflict、寄存器压力、Tensor Core 与 H100/B200 新一代加速器特性；
- **CUDA 与 Triton 算子开发**：从 Profiling（Nsight Compute / PyTorch Profiler）定位瓶颈，到亲手编写与调优 GEMM、Softmax、LayerNorm 与 **FlashAttention**；
- **现代 AI 加速核心技术**：算子融合（Kernel Fusion）、低比特量化（FP8 / INT4）、Torch.compile / Inductor 编译器后端与分布式通信算子优化。

**自学建议**：建议搭配经典教材 *Programming Massively Parallel Processors (PMPP)* 以及 [Stanford CS149](../并行与分布式系统/CS149.md) 系统学习，同时直接克隆官方 `lectures` 仓库在真实 GPU 上逐行跑通和压测每一个 Kernel。

## 课程资源

- 官方 GitHub 课程与代码仓库：<https://github.com/gpu-mode/lectures>
- 课程视频：YouTube 搜索 **GPU MODE** 官方频道观看全部高清录像
- 社区交流：通过 GitHub 仓库主页链接加入 GPU MODE Discord 社区与 Kernel 竞赛
