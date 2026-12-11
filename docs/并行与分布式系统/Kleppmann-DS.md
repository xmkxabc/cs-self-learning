# University of Cambridge: Distributed Systems (Martin Kleppmann)

## 课程简介

- 所属大学：University of Cambridge
- 主讲教师：Martin Kleppmann（经典神书《数据密集型应用系统设计 / DDIA》作者）
- 先修要求：计算机网络与操作系统基础
- 编程语言：无强制语言限制（偏核心原理与算法推导）
- 课程难度：🌟🌟🌟
- 预计学时：25–40 小时
- 最新核验年份：2026
- 课程状态：经典常青（剑桥大学持续开设，公开录像与讲义体系极为完善）
- 资源开放度：全开源（高清精讲视频 + 开源 LaTeX 讲义 PDF + 习题）

分布式系统是很多自学者的“劝退重灾区”——直接上手 [MIT 6.5840 (原 6.824)](./MIT6.824.md) 往往会因为对异步网络故障模型、物理/逻辑时钟与一致性定义缺乏清晰直觉，而在 Raft 调试中陷入迷茫。

由《Designing Data-Intensive Applications (DDIA)》作者 **Martin Kleppmann** 在剑桥大学亲授的这门《Distributed Systems》正是**全网理论讲解最清晰、逻辑最严密的分布式系统入门与进阶桥梁**：

- **网络与故障模型**：精确界定同步/异步/部分同步模型、两将军问题与拜占庭故障；
- **时间、时钟与因果序**：物理时钟漂移、NTP、Lamport 时钟、向量时钟（Vector Clocks）与因果广播；
- **复制与一致性模型**：主从复制、Quorum、线性一致性（Linearizability）、最终一致性与 CRDT；
- **共识与分布式事务**：深入剖析两阶段提交（2PC）、Raft 共识算法与全序广播（Total Order Broadcast）的等价关系。

**最佳学习路线**：强烈建议**先花 2–3 周学完本课程建立坚实的理论直觉**，再配合阅读 DDIA，随后进军 [MIT 6.5840](./MIT6.824.md) 完成硬核 Raft / 分片 KV 实验，学习曲线会平顺得多。

## 课程资源

- 课程网站（剑桥大学最新课程页）：<https://www.cl.cam.ac.uk/teaching/current/ConcDisSys/>
- Martin Kleppmann 公开讲义与视频归档：<https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/materials.html>
- 课程视频：YouTube 搜索 `Martin Kleppmann Distributed Systems` 即可观看全套高清剪辑版精讲视频
- 配套推荐教材：《Designing Data-Intensive Applications (DDIA)》
