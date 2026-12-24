# Brady Neal: Introduction to Causal Inference (因果推断导论)

## 课程简介

- 所属机构：Mila / Université de Montréal（Brady Neal 开源课程与教材）
- 先修要求：概率论与统计基础、基础机器学习概念
- 编程语言：理论推导为主（可搭配 Python `DoWhy` / `EconML` 实践）
- 课程难度：🌟🌟🌟
- 预计学时：30–45 小时
- 最新核验年份：2026
- 课程状态：经典常青（全网口碑最好的面向 CS/ML 背景的因果推断开源课）
- 资源开放度：全开源免费（YouTube 清晰剪辑高清录像 + 免费在线 PDF 开源教材 + 习题）

传统机器学习擅长捕捉**相关性（Correlation）**，但在推荐系统、广告投放、医疗评估、经济政策以及提升 AI 模型泛化鲁棒性时，仅靠相关性极易得出错误结论。**Brady Neal 的《Introduction to Causal Inference》** 专门站在**机器学习研究者与数据科学家视角**，将 Judea Pearl 的图模型流派与 Rubin 的潜在结果流派融会贯通。

核心内容层层递进，讲解极其清晰：

- **因果阶梯与基础框架**：相关性 vs. 因果性、潜在结果框架（Potential Outcomes）、混淆因子（Confounders）与选择偏差；
- **结构因果模型（SCMs & DAGs）**：d-分离（d-separation）、后门准则（Backdoor Criterion）、前门准则与 `do`-演算；
- **因果效应估计与现代 ML 结合**：逆概率加权（IPW）、双重稳健估计（Doubly Robust Estimation）、条件平均处理效应（CATE / Meta-learners）、工具变量（IV）与双重差分（Difference-in-Differences）；
- **因果发现（Causal Discovery）**：从观测数据中反推因果图结构的原理与局限。

## 课程资源

- 官方课程主页与免费教材 PDF：<https://www.bradyneal.com/causal-inference-course>
- 课程视频：YouTube 官方完整分节播放列表（见课程主页内嵌链接）
