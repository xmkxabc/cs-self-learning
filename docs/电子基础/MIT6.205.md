# MIT 6.205 & UCB EECS 151: 数字系统设计、FPGA 与集成电路（SystemVerilog）

## 课程简介

- 所属大学：MIT (6.205 / 原 6.111) & UC Berkeley (EECS 151 / 251A)
- 先修要求：数字逻辑与计算机组成基础（如 [Nand2Tetris](../体系结构/N2T.md) 或 [UCB CS61C](../体系结构/CS61C.md)）
- 编程语言：SystemVerilog / Verilog（硬件描述语言）
- 课程难度：🌟🌟🌟🌟
- 预计学时：80–120 小时
- 最新核验年份：2026
- 课程状态：持续更新（连接软件视角体系结构与真实芯片/FPGA 硬件设计的关键桥梁）
- 资源开放度：公开课程网站、讲义 Slides、硬件设计文档与实验说明

很多 CS 学生在学完 [CS61C](../体系结构/CS61C.md) 后，依然停留在“用图形化软件连逻辑门”的层面，对工业界真实用 **SystemVerilog** 做 FPGA 硬件加速或 ASIC 芯片设计感到陌生。本页面收录全球最具代表性的两门开源数字系统与芯片设计名课：

1. **MIT 6.205 (原 6.111): Digital Systems Laboratory（FPGA 实战）**：从组合/时序逻辑、有限状态机（FSM）、时序分析与跨时钟域（CDC），一路带你用 **SystemVerilog** 在 FPGA 上实现数字音频/视频处理、SPI/UART 外设与自定义硬件加速器；
2. **UCB EECS 151/251A: Introduction to Digital Design and Integrated Circuits**：伯克利硬件与芯片设计王牌课，同时涵盖 **FPGA 与 ASIC 两条工程流水线**，深入讲解 CMOS 电路、静态时序分析（STA）、综合与布局布线，最终大作业要求用 Verilog 实现一个完整流水线 RISC-V 处理器核。

**搭配建议**：中文自学者可将这两门课的现代 SystemVerilog / 时序分析理论与 [“一生一芯 (YSYX)” & NJU PA](../体系结构/YSYX.md) 的免费开源仿真工具链（Verilator / GTKWave）结合，即使手头没有实体 FPGA 开发板也能完成绝大部分硬核硬件设计与仿真验证。

## 课程资源

- MIT 6.205 课程主页：<https://fpga.mit.edu/6205/>
- UCB EECS 151 官方课程网站与历年归档：<https://inst.eecs.berkeley.edu/~eecs151/>
