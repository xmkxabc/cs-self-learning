# UPenn: Software Foundations (Rocq / Coq 形式化验证)

## 课程简介

- 所属大学：University of Pennsylvania（Benjamin C. Pierce 等联合全球学者维护）
- 先修要求：函数式编程思维（如 [CS3110](../编程入门/Functional/CS3110.md) 或 [Haskell MOOC](../编程入门/Functional/Haskell-MOOC.md)）与基本离散数学
- 编程语言：Rocq Prover（原名 Coq）
- 课程难度：🌟🌟🌟🌟
- 预计学时：Vol.1 + Vol.2 约 80–120 小时
- 最新核验年份：2026
- 课程状态：持续更新（原证明助手 Coq 现已正式更名为 **Rocq**，全书持续适配）
- 资源开放度：全开源（多卷交互式电子书 + 全机器验证习题源码，免费下载）

**Software Foundations（软件基础）** 是全球编程语言理论（PL）与形式化验证领域最负盛名的交互式开源教材体系，也是北大、UPenn、MIT 等名校形式化方法课程的核心用书。

它最大的魅力在于**“每一页教材本身就是一个可编译、可机器验证的证明脚本”**——你的每一个推导步骤都会被定理证明器（Rocq / Coq）实时严格检验，彻底告别“感觉自己好像证对了”的模糊感，像通关解谜游戏一样掌握形式化验证：

- **Volume 1 — Logical Foundations**：从零学习函数式编程、归纳法、逻辑命题、Curry-Howard 同构与证明策略（Tactics）；
- **Volume 2 — Programming Language Foundations**：操作语义、霍尔逻辑（Hoare Logic）、程序等价性与简单类型 λ 演算（STLC）的类型安全证明；
- **Volume 3 — Verified Functional Algorithms**：在机器验证下实现并证明排序、搜索树、红黑树等经典数据结构的绝对正确性；
- **Volume 4–6**：涵盖基于属性的随机测试（QuickChick）、C 程序验证（Verifiable C）与分离逻辑（Separation Logic）。

## 课程资源

- 官方网站与全套开源电子书：<https://softwarefoundations.cis.upenn.edu/>
- Rocq Prover（原 Coq）官方网站：<https://rocq-prover.org/>
- 北京大学配套参考课程：<https://xiongyingfei.github.io/SF/2021/>
