# 清华大学 rCore / ArceOS: Rust 操作系统

## 课程简介

- 所属大学：清华大学开源操作系统社区（rcore-os）
- 先修要求：Rust 语言基础、计算机组成与体系结构基础（RISC-V）、Linux 命令行
- 编程语言：Rust / RISC-V 汇编
- 课程难度：🌟🌟🌟🌟🌟
- 预计学时：120–160 小时
- 最新核验年份：2026
- 课程状态：持续更新（已演进至 rCore-Tutorial-v3 与组件化操作系统 ArceOS）
- 资源开放度：全开源（高质量中文在线教材 + 完整实验代码框架 + 自动评测 + 社区训练营）

随着 Rust 在 Linux 内核、Windows 内核与现代基础设施中的全面普及，用内存安全语言构建系统软件已成为不可逆的趋势。由清华大学陈渝、向勇等老师与开源操作系统社区持续打造的 **rCore** 与 **ArceOS**，正是中文开源计算机教育中极具代表性的硬核操作系统项目。

课程与项目体系由浅入深分为两大核心阶段：

1. **rCore-Tutorial-v3（从零写类 Unix 操作系统）**：基于 **Rust + RISC-V** 架构，分章带你从移除标准库（`no_std`）的裸机最小内核起步，循序渐进实现批处理系统、分时多任务、SV39 虚拟地址空间与页表、进程管理与 `fork/exec`、持久化文件系统、进程间通信（管道/信号）以及并发同步原语，最终构建出一个功能完备的操作系统内核。
2. **ArceOS（组件化现代操作系统）**：面向下一代操作系统架构探索，将操作系统解耦为高度模块化的 Rust Crates 组件，支持 Unikernel、宏内核、Hypervisor 等多种形态及 x86_64 / RISC-V / AArch64 / LoongArch64 多架构。

**与 MIT 6.1810 的互补性**：[MIT 6.1810](./MIT6.S081.md) 是在已有 C 语言 xv6 内核上做增量改造，而 rCore 则是手把手带你用 Rust 从第一行启动代码构建完整内核。两门课搭配学习，对操作系统底层原理与现代系统编程的掌控力会达到极高水准。

## 课程资源

- rCore-Tutorial-Book-v3 开源教材与代码：<https://github.com/rcore-os/rCore-Tutorial-Book-v3>
- ArceOS 组件化操作系统开源仓库：<https://github.com/arceos-org/arceos>
- 课程与训练营动态：关注 `rcore-os` GitHub 组织与开源操作系统训练营年度公开录像
