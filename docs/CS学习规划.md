# 一个仅供参考的 CS 学习规划

计算机领域方向庞杂，知识浩如烟海，每个细分领域如果深究下去都可以说学无止境。因此，一个清晰明确的学习规划是非常重要的。我在多年自学的尝试中也走过不少弯路，最终提炼出了下面的内容，供大家参考。

不过，在开始学习之前，先向小白们强烈推荐一个科普向系列视频 [Crash Course: Computer Science](https://www.bilibili.com/video/BV1EW411u7th)，在短短 8 个小时里非常生动且全面地科普了关于计算机科学的方方面面：计算机的历史、计算机是如何运作的、组成计算机的各个重要模块、计算机科学中的重要思想等等等等。正如它的口号所说的 *Computers are not magic!*，希望看完这个视频之后，大家能对计算机科学有个全貌性地感知，从而怀着兴趣去面对下面浩如烟海的更为细致且深入的学习内容。

## 必学工具

> 俗话说：磨刀不误砍柴工。如果你是一个刚刚接触计算机的24k纯小白，学会一些工具将会让你事半功倍。

学会提问：也许你会惊讶，提问也算计算机必备技能吗，还放在第一条？我觉得在开源社区中，学会提问是一项非常重要的能力，它包含两方面的事情。其一是会变相地培养你自主解决问题的能力，因为从形成问题、描述问题并发布、他人回答、最后再到理解回答这个周期是非常长的，如果遇到什么鸡毛蒜皮的事情都希望别人最好远程桌面手把手帮你完成，那计算机的世界基本与你无缘了。其二，如果真的经过尝试还无法解决，可以借助开源社区的帮助，但这时候如何通过简洁的文字让别人瞬间理解你的处境以及目的，就显得尤为重要。推荐阅读[提问的智慧](https://github.com/ryanhanwu/How-To-Ask-Questions-The-Smart-Way/blob/main/README-zh_CN.md)这篇文章，这不仅能提高你解决问题的概率和效率，也能让开源社区里无偿提供解答的人们拥有一个好心情。

[MIT-Missing-Semester](编程入门/MIT-Missing-Semester.md) 这门课覆盖了这些工具中绝大部分，而且有相当详细的使用指导，强烈建议小白学习。不过需要注意的一点是，在课程中会不时提到一些与开发流程相关的术语。因此推荐至少在学完计算机导论级别的课程之后进行学习。

[翻墙](必学工具/翻墙.md)：由于一些众所周知的原因，谷歌、GitHub 等网站在大陆无法访问。然而很多时候，谷歌和 StackOverflow 可以解决你在开发过程中遇到的 99% 的问题。因此，学会翻墙几乎是一个内地 CSer 的必备技能。（考虑到法律问题，这个文档提供的翻墙方式仅对拥有北大邮箱的用户适用）。

[开源与学术资源访问加速指南](必学工具/Mirror_Acceleration.md)：整理了国内合规高效的高校开源软件镜像（PyPI/`uv`/Rust/Go/npm/Linux）、Hugging Face 模型镜像与 arXiv 论文访问加速配置，解决日常配环境卡顿。

命令行：熟练使用命令行是一种常常被忽视，或被认为难以掌握的技能，但实际上，它会极大地提高你作为工程师的灵活性以及生产力。[命令行的艺术](https://github.com/jlevy/the-art-of-command-line/blob/master/README-zh.md)是一份非常经典的教程，它源于 Quora 的一个提问，但在各路大神的贡献努力下已经成为了一个 GitHub 十万 stars 的顶流项目，被翻译成了十几种语言。教程不长，非常建议大家反复通读，在实践中内化吸收。同时，掌握 Shell 脚本编程也是一项不容忽视的技术，可以参考这个[教程](https://www.shellscript.sh/)。

IDE (Integrated Development Environment)：集成开发环境，说白了就是你写代码的地方。作为一个码农，IDE 的重要性不言而喻，但由于很多 IDE 是为大型工程项目设计的，体量较大，功能也过于丰富。其实如今一些轻便的文本编辑器配合丰富的插件生态基本可以满足日常的轻量编程需求。个人常用的编辑器是 VS Code 和 Sublime（前者的插件配置非常简单，后者略显复杂但颜值很高）。当然对于大型项目我还是会采用略重型的 IDE，例如 Pycharm (Python)，IDEA (Java) 等等（免责申明：所有的 IDE 都是世界上最好的 IDE）。

[Vim](必学工具/Vim.md)：一款命令行编辑工具。这是一个学习曲线有些陡峭的编辑器，不过学会它我觉得是非常有必要的，因为它将极大地提高你的开发效率。现在绝大多数 IDE 也都支持 Vim 插件，让你在享受现代开发环境的同时保留极客的炫酷（yue）。

[Emacs](必学工具/Emacs.md)：与 Vim 齐名的经典编辑器，同样具有极高的开发效率，同时具有更为强大的扩展性，它既可以配置为一个轻量编辑器，也可以扩展成一个个人定制的 IDE，甚至可以有更多奇技淫巧。

[Git](必学工具/Git.md)：一款代码版本控制工具。Git的学习曲线可能更为陡峭，但出自 Linux 之父 Linus 之手的 Git 绝对是每个学 CS 的童鞋必须掌握的神器之一。

[GitHub](必学工具/GitHub.md)：基于 Git 的代码托管平台。全世界最大的代码开源社区，大佬集聚地。

[GNU Make](必学工具/GNU_Make.md)：一款工程构建工具。善用 GNU Make 会让你养成代码模块化的习惯，同时也能让你熟悉一些大型工程的编译链接流程。

[CMake](必学工具/CMake.md)：一款功能比 GNU Make 更为强大的构建工具，建议掌握 GNU Make 之后再加以学习。

[LaTeX](必学工具/LaTeX.md)：<del>逼格提升</del> 论文排版工具。

[Docker](必学工具/Docker.md)：一款相较于虚拟机更轻量级的软件打包与环境部署工具。

[AI 时代开发与学习工具链](必学工具/AI_Tools.md)：覆盖 2025–2026 年现代开发者必备的 AI 编程与智能体工作流（Agentic Coding、MCP）、新一代极速 Python 工具链（`uv` / `Ruff`）以及 WSL2 / DevContainers 环境。

[实用工具箱](必学工具/tools.md)：除了上面提到的这些在开发中使用频率极高的工具之外，我还收集了很多实用有趣的免费工具，例如一些下载工具、设计工具、学习网站等等。

[Thesis](必学工具/thesis.md)：毕业论文 Word 写作教程。

## 好书推荐

> 私以为一本好的教材应当是以人为本的，而不是炫技式的理论堆砌。告诉读者“是什么”固然重要，但更好的应当是教材作者将其在这个领域深耕几十年的经验融汇进书中，向读者娓娓道来“为什么”以及未来应该“怎么做”。

[链接戳这里](./好书推荐.md)

## 环境配置

> 你以为的开发 —— 在 IDE 里疯狂码代码数小时。
>
> 实际上的开发 —— 配环境配几天还没开始写代码。

### PC 端环境配置

如果你是 Mac 用户，那么你很幸运，这份[指南](https://sourabhbajaj.com/mac-setup/) 将会手把手地带你搭建起整套开发环境。如果你是 Windows 用户，在开源社区的努力下，你同样可以获得与其他平台类似的体验：[Scoop](必学工具/Scoop.md)。

另外大家可以参考一份灵感来自 [6.NULL MIT-Missing-Semester](编程入门/MIT-Missing-Semester.md) 的 [环境配置指南][guide]，重点在于终端的美化配置。此外还包括常用软件源（如 GitHub, Anaconda, PyPI 等）的加速与替换以及一些 IDE 的配置与激活教程。

[guide]: https://taylover2016.github.io/%E6%96%B0%E6%9C%BA%E5%99%A8%E4%B8%8A%E6%89%8B%E6%8C%87%E5%8D%97%EF%BC%88%E6%96%B0%E6%89%8B%E5%90%91%EF%BC%89/index.html

### 服务器端环境配置

服务器端的运维需要掌握 Linux（或者其他类 Unix 系统）的基本使用以及进程、设备、网络等系统相关的基本概念，小白可以参考中国科学技术大学 Linux 用户协会编写的[《Linux 101》在线讲义](https://101.lug.ustc.edu.cn/)。如果想深入学习系统运维相关的知识，可以参考 [Aspects of System Administration](https://stevens.netmeister.org/615/) 这门课程。

另外，如果需要学习某个具体的概念或工具，推荐一个非常不错的 GitHub 项目 [DevOps-Guide](https://github.com/Tikam02/DevOps-Guide)，其中涵盖了非常多的运维方面的基础知识和教程，例如 Docker, Kubernetes, Linux, CI-CD, GitHub Actions 等等。

## 课程地图

> 正如这章开头提到的，这份课程地图仅仅是一个**仅供参考**的课程规划，你可以在文末[定制属于你的课程地图](#yourmap)。

```mermaid
flowchart TD
    L0["起步层：开发工具与编程入门<br/>Missing Semester (2026) · AI工具链 · CS61A / CS50 · Rust/Go/Java"]
    L1["数理与算法底座<br/>MIT 18.01/18.06/18.065 · CS109/CS70 · CS61B · MIT 6.006/6.1220"]
    L2A["计算机核心系统<br/>CSAPP · CS61C/YSYX · MIT 6.1810/rCore · CS144 · CMU 15-445 · MIT 6.5840"]
    L2B["编译、PL 与理论验证<br/>PKU/CS143 · Cornell 6120 · CS242/软件分析 · MIT 18.404 · Rocq / Lean 4"]
    L2C["软件工程、安全与全栈<br/>MIT 6.1020 · CS146S · Full Stack open · CS161/CS253/6.5610 · 项目实战"]
    L3A["现代 AI、LLM 与 Agents<br/>CS229/189 · 6.S191/11-785 · CS336 · UCB Agentic AI · ARENA"]
    L3B["AI Infra 与高性能计算<br/>Harvard CS249r · CMU 10-414/15-779 · GPU MODE · MIT 6.1060/6.5940"]
    L3C["具身智能、3D、SciML 与量子<br/>HF LeRobot · MIT 6.4210/6.8210 · CMU 16-825/16-745 · MIT 18.337 · 量子计算"]

    L0 --> L1
    L1 --> L2A
    L1 --> L2B
    L0 --> L2C
    L1 --> L3A
    L2A --> L3B
    L3A --> L3B
    L3A --> L3C
```

以下课程类别中除了含有 *基础* 和 *入门* 字眼的以外，并无明确的先后次序，大家只要满足某个课程的先修要求，完全可以根据自己的需要和喜好选择想要学习的课程。

### 数学基础

#### 微积分与线性代数

作为大一新生，学好微积分线代是和写代码至少同等重要的事情，相信已经有无数的前人经验提到过这一点，但我还是要不厌其烦地再强调一遍：学好微积分线代真的很重要！你也许会吐槽这些东西岂不是考完就忘，那我觉得你是并没有把握住它们本质，对它们的理解还没有达到刻骨铭心的程度。如果觉得老师课上讲的内容晦涩难懂，不妨参考 MIT 的 [Calculus Course](./数学基础/MITmaths.md) 和 [18.06: Linear Algebra](./数学基础/MITLA.md) 的课程 notes，至少于我而言，它帮助我深刻理解了微积分和线性代数的许多本质。顺道再安利一个油管数学网红 [**3Blue1Brown**](https://www.youtube.com/c/3blue1brown)，他的频道有很多用生动形象的动画阐释数学本质内核的视频，兼具深度和广度，质量非常高。

#### 信息论入门

作为计算机系的学生，及早了解一些信息论的基础知识，我觉得是大有裨益的。但大多信息论课程都面向高年级本科生甚至研究生，对新手极不友好。而 MIT 的 [6.050J: Information theory and Entropy](./数学基础/information.md) 这门课正是为大一新生量身定制的，几乎没有先修要求，涵盖了编码、压缩、通信、信息熵等等内容，非常有趣。

### 数学进阶

#### 离散数学与概率论

集合论、图论、概率论等等是算法推导与证明的重要工具，也是后续高阶数学课程的基础。但我觉得这类课程的讲授很容易落入理论化与形式化的窠臼，让课堂成为定理结论的堆砌，而无法使学生深刻把握理论的本质，进而造成学了就背，考了就忘的怪圈。如果能在理论教学中穿插算法运用实例，学生在拓展算法知识的同时也能窥见理论的力量和魅力。

[UCB CS70 : discrete Math and probability theory](./数学进阶/CS70.md) 和 [UCB CS126 : Probability theory](./数学进阶/CS126.md) 是 UC Berkeley 的概率论课程，前者覆盖了离散数学和概率论基础，后者则涉及随机过程以及深入的理论内容（离散数学也可参考 Tom Leighton 教授的 [MIT 6.1200J (原 6.042J)](./数学进阶/6.042J.md)）。如果觉得 CS70/CS126 起步偏硬核，强烈推荐先学互动友好、紧密结合 CS 案例的 [Stanford CS109: Probability for Computer Scientists](./数学进阶/CS109.md)；想进一步把线性代数打通到 SVD、优化与深度学习，则推荐 Gilbert Strang 亲授的 18.06 续作 [MIT 18.065](./数学进阶/MIT18.065.md)。

#### 数值分析

作为计算机系的学生，培养计算思维是很重要的，实际问题的建模、离散化，计算机的模拟、分析，是一项很重要的能力。而这两年开始风靡的，由 MIT 打造的 [Julia](https://julialang.org/) 编程语言以其 C 一样的速度和 Python 一样友好的语法在数值计算领域有一统天下之势，MIT 的许多数学课程也开始用 Julia 作为教学工具，把艰深的数学理论用直观清晰的代码展示出来。

[ComputationalThinking](https://computationalthinking.mit.edu/Spring21/) 是 MIT 开设的一门计算思维入门课，所有课程内容全部开源，可以在课程网站直接访问。这门课利用 Julia 编程语言，在图像处理、社会科学与数据科学、气候学建模三个 topic 下带领学生理解算法、数学建模、数据分析、交互设计、图例展示，让学生体验计算与科学的美妙结合。内容虽然不难，但给我最深刻的感受就是，科学的魅力并不是故弄玄虚的艰深理论，不是诘屈聱牙的术语行话，而是用直观生动的案例，用简练深刻的语言，让每个普通人都能理解。

上完上面的体验课之后，如果意犹未尽的话，不妨试试 MIT 的 [18.330 : Introduction to numerical analysis](./数学进阶/numerical.md)，这门课的编程作业同样会用 Julia 编程语言，不过难度和深度上都上了一个台阶。内容涉及了浮点编码、Root finding、线性系统、微分方程等等方面，整门课的主旨就是让你利用离散化的计算机表示去估计和逼近一个数学上连续的概念。这门课的教授还专门撰写了一本配套的开源教材 [Fundamentals of Numerical Computation](https://fncbook.com/)，里面附有丰富的 Julia 代码实例和严谨的公式推导。

如果你还意犹未尽的话，还有 MIT 的数值分析研究生课程 [18.335: Introduction to numerical method][18.335] 供你参考。

[18.335]: https://ocw.mit.edu/courses/mathematics/18-335j-introduction-to-numerical-methods-spring-2019/index.htm

#### 微分方程

如果世间万物的运动发展都能用方程来刻画和描述，这是一件多么酷的事情呀！虽然几乎任何一所学校的 CS 培养方案中都没有微分方程相关的必修课程，但我还是觉得掌握它会赋予你一个新的视角来审视这个世界。

由于微分方程中往往会用到很多复变函数的知识，所以大家可以参考 [MIT18.04: Complex variables functions][MIT18.04] 的课程 notes 来补齐先修知识。

[MIT18.04]: https://ocw.mit.edu/courses/mathematics/18-04-complex-variables-with-applications-spring-2018/

[MIT18.03: differential equations][MIT18.03] 主要覆盖了常微分方程的求解，在此基础之上 [MIT18.152: Partial differential equations][MIT18.152] 则会深入偏微分方程的建模与求解。掌握了微分方程这一有力工具，相信对于你的实际问题的建模能力以及从众多噪声变量中把握本质的直觉都会有很大帮助。

[MIT18.03]: https://ocw.mit.edu/courses/mathematics/18-03sc-differential-equations-fall-2011/unit-i-first-order-differential-equations/
[MIT18.152]: https://ocw.mit.edu/courses/mathematics/18-152-introduction-to-partial-differential-equations-fall-2011/index.htm

### 数学高阶

作为计算机系的学生，我经常听到数学无用论的论断，对此我不敢苟同但也无权反对，但若凡事都硬要争出个有用和无用的区别来，倒也着实无趣，因此下面这些面向高年级甚至研究生的数学课程，大家按兴趣自取所需。

#### 凸优化

[Stanford EE364A: Convex Optimization](./数学进阶/convex.md)

#### 信息论

[MIT6.441: Information Theory](https://ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-441-information-theory-spring-2016/syllabus/)

#### 应用统计学

[MIT18.650: Statistics for Applications](https://ocw.mit.edu/courses/mathematics/18-443-statistics-for-applications-spring-2015/index.htm)

#### 初等数论

[MIT18.781: Theory of Numbers](https://ocw.mit.edu/courses/mathematics/18-781-theory-of-numbers-spring-2012/index.htm)

#### 密码学

[Stanford CS255: Cryptography](http://crypto.stanford.edu/~dabo/cs255/)

### 编程入门

> Languages are tools, you choose the right tool to do the right thing. Since there's no universally perfect tool, there's no universally perfect language.

#### General

- [MIT-Missing-Semester](编程入门/MIT-Missing-Semester.md)
- [Harvard CS50: This is CS50x](编程入门/C/CS50.md)

#### Java

- [University of Helsinki: Java Programming MOOC](编程入门/Java/Helsinki-Java.md)（现代 Java 首选，含本地自动评测）
- [MIT 6.092: Introduction To Programming In Java](编程入门/Java/MIT%206.092.md)

#### Python

- [CS50P: CS50's Introduction to Programming with Python](编程入门/Python/CS50P.md)
- [UCB CS61A: Structure and Interpretation of Computer Programs](编程入门/Python/CS61A.md)
- [MIT6.100L: Introduction to CS and Programming using Python](编程入门/Python/MIT6.100L.md)

#### C++

- [Stanford CS106B/X: Programming Abstractions](编程入门/cpp/CS106B_CS106X.md)
- [Stanford CS106L: Standard C++ Programming](编程入门/cpp/CS106L.md)

#### Rust

- [Google: Comprehensive Rust](编程入门/Rust/Comprehensive-Rust.md)
- [Stanford CS110L: Safety in Systems Programming](编程入门/Rust/CS110L.md)
- [KAIST CS220: Programming Principles](编程入门/Rust/cs220.md) / [CS431: Concurrent Programming](编程入门/Rust/cs431.md)

#### Go

- [Go 语言实战入门 (A Tour of Go + Learn Go with Tests)](编程入门/Go/LearnGo.md)

#### 函数式编程 (OCaml / Haskell)

- [Cornell CS3110: OCaml Programming Correct + Efficient + Beautiful](编程入门/Functional/CS3110.md)
- [University of Helsinki: Haskell MOOC](编程入门/Functional/Haskell-MOOC.md)

### 电子基础

#### 电路基础

作为计算机系的学生，了解一些基础的电路知识，感受从传感器收集数据到数据分析再到算法预测整条流水线，对于后续知识的学习以及计算思维的培养还是很有帮助的。[EE16A&B: Designing Information Devices and Systems I&II](./电子基础/EE16.md) 是伯克利 EE 学生的大一入门课。若希望进一步深入 SystemVerilog、FPGA 硬件加速与芯片数字设计实战，推荐 [MIT 6.205 & UCB EECS 151](./电子基础/MIT6.205.md)。

#### 信号与系统

信号与系统是一门我觉得非常值得一上的课，最初学它只是为了满足我对傅里叶变换的好奇，但学完之后我才不禁感叹，傅立叶变换给我提供了一个全新的视角去看待这个世界，就如同微分方程一样，让你沉浸在用数学去精确描绘和刻画这个世界的优雅与神奇之中。

[MIT 6.003: signal and systems][MIT6.003] 提供了全部的课程录影、书面作业以及答案。也可以去看这门课的[远古版本](电子基础/Signals_and_Systems_AVO.md)

[MIT6.003]: https://ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-003-signals-and-systems-fall-2011/lecture-videos/lecture-1-signals-and-systems/

而 [UCB EE120: Signal and Systems](电子基础/signal.md) 关于傅立叶变换的 notes 写得非常好，并且提供了6 个非常有趣的 Python 编程作业，让你实践中运用信号与系统的理论与算法。

### 数据结构与算法

算法是计算机科学的核心，也是几乎一切专业课程的基础。如何将实际问题通过数学抽象转化为算法问题，并选用合适的数据结构在时间和内存大小的限制下将其解决是算法课的永恒主题。如果你受够了老师的照本宣科，那么我强烈推荐伯克利的 [UCB CS61B: Data Structures and Algorithms](数据结构与算法/CS61B.md) 和普林斯顿的 [Coursera: Algorithms I & II](数据结构与算法/Algo.md)，这两门课的都讲得深入浅出并且会有丰富且有趣的编程实验将理论与知识结合起来。

以上两门课程都是基于 Java 语言，如果你想学习 C/C++ 描述的版本，可以参考斯坦福的数据结构与基础算法课程 [Stanford CS106B/X: Programming Abstractions](编程入门/cpp/CS106B_CS106X.md)。偏好 Python 的同学可以学习 MIT 的算法入门课 [MIT 6.006: Introduction to Algorithms](数据结构与算法/6.006.md)

对一些更高级的算法以及 NP 问题感兴趣的同学可以学习伯克利的算法设计与分析课程 [UCB CS170: Efficient Algorithms and Intractable Problems](数据结构与算法/CS170.md) 或者 MIT 的高阶算法 [MIT 6.046: Design and Analysis of Algorithms](数据结构与算法/6.046.md)；想挑战研究生级数据结构前沿，还可攻读 Erik Demaine 教授的 [MIT 6.851: Advanced Data Structures](数据结构与算法/MIT6.851.md)。

### 软件工程

#### 入门课

一份“能跑”的代码，和一份高质量的工业级代码是有本质区别的。因此我非常推荐低年级的同学学习一下 [MIT 6.031: Software Construction](软件工程/6031.md) 这门课，它会以 Java 语言为基础，以丰富细致的阅读材料和精心设计的编程练习传授如何编写**不易出 bug、简明易懂、易于维护修改**的高质量代码。大到宏观数据结构设计，小到如何写注释，遵循这些前人总结的细节和经验，对于你此后的编程生涯大有裨益。

#### 专业课与 AI 原生软件工程

当然，如果你想系统性地上一门软件工程的课程，那我推荐的是伯克利的 [UCB CS169: software engineering](软件工程/CS169.md)。但需要提醒的是，和大多学校（包括贵校）的软件工程课程不同，这门课不会涉及传统的 **design and document** 模式，即强调各种类图、流程图及文档设计，而是采用近些年流行起来的小团队快速迭代 **Agile Development** 开发模式以及利用云平台的 **Software as a service** 服务模式。

进入大模型与编码智能体时代后，强烈建议补充学习 [Stanford CS146S: The Modern Software Developer](软件工程/CS146S.md)（掌握 Agentic Engineering、Context Engineering 与 MCP 集成）以及 [CMU 17-445/645: ML in Production / AI Engineering](软件工程/CMU17-445.md)（掌握 AI/LLM 系统的测试评估、监控与生产治理）。学完核心课准备做简历级综合项目或备战系统设计面试时，推荐查阅 [综合项目实战与系统设计](软件工程/Projects_SystemDesign.md)。

### 体系结构

#### 入门课

从小我就一直听说，计算机的世界是由 01 构成的，我不理解但大受震撼。如果你的内心也怀有这份好奇，不妨花一到两个月的时间学习 [Coursera: Nand2Tetris](体系结构/N2T.md) 这门无门槛的计算机课程。这门麻雀虽小五脏俱全的课程会从 01 开始让你亲手造出一台计算机，并在上面运行俄罗斯方块小游戏。一门课里涵盖了编译、虚拟机、汇编、体系结构、数字电路、逻辑门等等从上至下、从软至硬的各类知识，非常全面。难度上也是通过精心的设计，略去了众多现代计算机复杂的细节，提取出了最核心本质的东西，力图让每个人都能理解。在低年级，如果就能从宏观上建立对整个计算机体系的鸟瞰图，是大有裨益的。

#### 专业课

当然，如果想深入现代计算机体系结构的复杂细节，还得上一门大学本科难度的课程 [UCB CS61C: Great Ideas in Computer Architecture](体系结构/CS61C.md)。UC Berkeley 作为 RISC-V 架构的发源地，在体系结构领域算得上首屈一指。其课程非常注重实践，你会在 Project 中手写汇编构造神经网络，从零开始搭建一个 CPU，这些实践都会让你对计算机体系结构有更为深入的理解，而不是仅停留于“取指译码执行访存写回”的单调背诵里。

如果你想进一步挑战国内最硬核的软硬件全栈实战（从 C 语言写 RISC-V 模拟器跑《仙剑》，到用 Verilog/Chisel 设计真实处理器核甚至流片），强烈推荐 [“一生一芯 (YSYX)” & NJU PA](体系结构/YSYX.md)；对更高阶现代微架构感兴趣的同学还可以跟进 ETH Zürich 的 [DDCA](体系结构/DDCA.md) 与 [Computer Architecture](体系结构/CA.md)。

### 系统入门

计算机系统是一个庞杂而深刻的主题，在深入学习某个细分领域之前，对各个领域有一个宏观概念性的理解，对一些通用性的设计原则有所知晓，会让你在之后的深入学习中不断强化一些最为核心乃至哲学的概念，而不会桎梏于复杂的内部细节和各种 trick。因为在我看来，学习系统最关键的还是想让你领悟到这些最核心的东西，从而能够设计和实现出属于自己的系统。

[MIT6.033: System Engineering](http://web.mit.edu/6.033/www/) 是 MIT 的系统入门课，主题涉及了操作系统、网络、分布式和系统安全，除了知识点的传授外，这门课还会讲授一些写作和表达上的技巧，让你学会如何设计并向别人介绍和分析自己的系统。这本书配套的教材 *Principles of Computer System Design: An Introduction* 也写得非常好，推荐大家阅读。

[CMU 15-213: Introduction to Computer System](计算机系统基础/CSAPP.md) 是 CMU 的系统入门课，内容覆盖了体系结构、操作系统、链接、并行、网络等等，兼具广度和深度，配套的教材 *Computer Systems: A Programmer's Perspective* 也是质量极高，强烈建议阅读；如果想先用更聚焦的 C 指针、x86-64 汇编、GDB/Valgrind 与手写堆分配器热身过渡，强烈推荐 [Stanford CS107: Computer Organization & Systems](计算机系统基础/CS107.md)。完成系统入门后，也可以通过斯坦福全新重构的核心系统课 [Stanford CS111: Operating Systems Principles](计算机系统基础/CS111.md)（已正式替代旧课 CS110）巩固文件系统、并发与虚拟内存工程。

### 操作系统

> 没有什么能比自己写个内核更能加深对操作系统的理解了。

操作系统作为各类纷繁复杂的底层硬件虚拟化出一套规范优雅的抽象，给所有应用软件提供丰富的功能支持。了解操作系统的设计原则和内部原理对于一个不满足于当调包侠的程序员来说是大有裨益的。出于对操作系统的热爱，我上过国内外很多操作系统课程，它们各有侧重和优劣，大家可以根据兴趣各取所需。

[MIT 6.1810 (原 6.S081): Operating System Engineering](操作系统/MIT6.S081.md)，MIT 著名 PDOS 实验室出品，11 个 Project 让你在一个实现非常优雅的类Unix操作系统xv6上增加各类功能模块。这门课也让我深刻认识到，做系统不是靠 PPT 念出来的，是得几万行代码一点点累起来的。

[UCB CS162: Operating System](操作系统/CS162.md)，伯克利的操作系统课，采用和 Stanford 同样的 Project —— 一个教学用操作系统 Pintos。我作为北京大学2022年和2023年春季学期操作系统实验班的助教，引入并改善了这个 Project，课程资源也会全部开源，具体参见[课程网站](https://pku-os.github.io)。

[NJU: Operating System Design and Implementation](操作系统/NJUOS.md)，南京大学的蒋炎岩老师开设的操作系统课程。蒋老师以其独到的系统视角结合丰富的代码示例将众多操作系统的概念讲得深入浅出，此外这门课的全部课程内容都是中文的，非常方便大家学习。

[HIT OS: Operating System](操作系统/HITOS.md)，哈尔滨工业大学的李治军老师开设的中文操作系统课程。李老师的课程基于 Linux 0.11 源码，十分注重代码实践，并站在学生视角将操作系统的来龙去脉娓娓道来。

[清华大学 rCore / ArceOS](操作系统/rCore.md)，面向现代内存安全系统编程趋势，基于 **Rust + RISC-V** 手把手带你从零构建类 Unix 操作系统内核及组件化操作系统，与 C 语言路线的 MIT 6.1810 形成极佳互补。

### 并行与分布式系统

想必这两年各类 CS 讲座里最常听到的话就是“摩尔定律正在走向终结”，此话不假，当单核能力达到上限时，多核乃至众核架构如日中天。硬件的变化带来的是上层编程逻辑的适应与改变，要想充分利用硬件性能，编写并行程序几乎成了程序员的必备技能。与此同时，深度学习的兴起对计算机算力与存储的要求都达到了前所未有的高度，大规模集群的部署和优化也成为热门技术话题。

#### 并行计算与性能工程

[CMU 15-418/Stanford CS149: Parallel Computing](并行与分布式系统/CS149.md) 会带你深入理解现代并行计算架构的设计原则与必要权衡，并学会如何充分利用硬件资源以及软件编程框架（例如 CUDA，MPI，OpenMP 等）编写高性能的并行程序。如果想进一步修炼软件底层极致性能优化（Cache 友好算法、SIMD/AVX、多线程调度与 `perf` 剖析），强烈推荐 [MIT 6.1060 (原 6.172): Performance Engineering](并行与分布式系统/MIT6.1060.md)。

#### 分布式系统

在直接动手写高难度分布式实验前，非常推荐先学习 DDIA 作者 Martin Kleppmann 在剑桥大学亲授的 [Cambridge: Distributed Systems](并行与分布式系统/Kleppmann-DS.md) 或 Lindsey Kuper 教授的 [UCSC CSE138](并行与分布式系统/CSE138.md)，建立关于异步网络、时钟、复制、一致性与共识的清晰理论直觉。

随后可以挑战 [MIT 6.5840 (原 6.824): Distributed System](并行与分布式系统/MIT6.824.md)，并可结合 [CMU 15-319/619: Cloud Computing](并行与分布式系统/CMU15-319.md) 补齐云原生、Kubernetes 与大规模弹性云架构工程视野。

### 系统安全

不知道你当年选择计算机是不是因为怀着一个中二的黑客梦想，但现实却是成为黑客道阻且长。

#### 理论课程

[UCB CS161: Computer Security](系统安全/CS161.md) 是伯克利的系统安全课程，会涵盖栈攻击、密码学、网站安全、网络安全等等内容。若希望在细分方向深入，系统安全基石与前沿研究可进阶 [MIT 6.1600](系统安全/MIT6.1600.md) 与 [MIT 6.5660 (原 6.858)](系统安全/MIT6.858.md)，Web 攻防推荐 [Stanford CS253](系统安全/CS253.md)，现代应用密码学与区块链系统推荐 [MIT 6.5610](系统安全/MIT6.5610.md) 与 Dan Boneh 的 [Stanford CS251](系统安全/CS251.md)，实战靶场体系还可跟进 ASU pwn.college（[CSE365](系统安全/CSE365.md) / [CSE466](系统安全/CSE466.md)）。

[SU SEED Labs](系统安全/SEEDLabs.md) 是雪城大学的网安课程，由 NSF 提供130万美元的资金支持，为网安教育开发了动手实践性的实验练习（称为 SEED Lab）。课程理论教学和动手实践并重，包含详细的开源讲义、视频教程、教科书（被印刷为多种语言）、开箱即用的基于虚拟机和 docker 的攻防环境等。目前全球有1050家研究机构在使用该项目。涵盖计算机和信息安全领域的广泛主题，包括软件安全、网络安全、Web 安全、操作系统安全和移动应用安全。

#### CTF 实践

掌握这些理论知识之后，还需要在实践中培养和锻炼这些“黑客素养”。[CTF 夺旗赛](https://ctf-wiki.org/)是一项比较热门的系统安全比赛，赛题中会融会贯通地考察你对计算机各个领域知识的理解和运用。北大每年会举办[相关赛事](https://geekgame.pku.edu.cn/)，鼓励大家踊跃参与，在实践中提高自己。下面列举一些我平时学习（摸鱼）用到的资源：

- [CTF-wiki](https://ctf-wiki.org/)
- [pwn.college](https://pwn.college/)
- [Hacker-101](https://ctf.hacker101.com/)

### 计算机网络

> 没有什么能比自己写个 TCP/IP 协议栈更能加深对计算机网络的理解了。

大名鼎鼎的 [Stanford CS144: Computer Network](计算机网络/CS144.md)，8 个 Project 带你实现整个 TCP/IP 协议栈。

如果你只是想在理论上对计算机网络有所了解，那么推荐阅读 [UCB CS168](计算机网络/CS168.md) 这门课程配套的[教材](https://textbook.cs168.io/)；对数据中心网络、拥塞控制（BBR）与 SDN 前沿论文复现感兴趣的同学，推荐进阶 [Stanford CS244: Advanced Topics in Networking](计算机网络/CS244.md)。

### 数据库系统

> 没有什么能比自己写个关系型数据库更能加深对数据库系统的理解了。

CMU 的著名数据库神课 [CMU 15-445: Introduction to Database System](数据库系统/15445.md) 会通过 4 个 Project 带你为一个用于教学的关系型数据库 [bustub](https://github.com/cmu-db/bustub) 添加各种功能。实验的评测框架也免费开源了，非常适合大家自学。此外课程实验会用到 C++11 的众多新特性，也是一个锻炼 C++ 代码能力的好机会。

Berkeley 作为著名开源数据库 postgres 的发源地也不遑多让，[UCB CS186: Introduction to Database System](数据库系统/CS186.md) 会让你用 Java 语言实现一个支持 SQL 并发查询、B+ 树索引和故障恢复的关系型数据库。

完成基础数据库内核学习后，如果想深入现代 OLAP 分析型数据库、向量化执行引擎与云原生数据架构（如 DuckDB、Snowflake、Photon），可以进一步攻读进阶课程 [CMU 15-721: Advanced Database Systems](数据库系统/15721.md) 与专题课 [CMU 15-799](数据库系统/15799.md)；偏好从零手写紧凑内核的同学亦可参考 [Caltech CS122](数据库系统/CS122.md) 与 [Stanford CS346](数据库系统/CS346.md)。

### 编译原理

> 没有什么能比自己写个编译器更能加深对编译器的理解了。

理论学习推荐阅读大名鼎鼎的《龙书》。当然动手实践才是掌握编译原理最好的方式，入门首推 [北京大学编译原理实践](./编译原理/PKU-Compilers.md) 与经典名课 [Stanford CS143: Compilers](./编译原理/CS143.md)（国内优质开源实现亦包括 [NJU 编译原理](./编译原理/NJU-Compilers.md)、[USTC 编译原理](./编译原理/USTC-Compilers.md)、[SJTU 编译原理](./编译原理/SJTU-Compilers.md) 及 Rust 路线的 [KAIST CS420](./编译原理/CS420.md)）。想进一步深入现代中后端编译器优化（SSA、数据流分析、LLVM 与加速器 DSL），强推自学神课 [Cornell CS 6120: Advanced Compilers](./编译原理/CS6120.md)。

### 编程语言设计与软件分析

想从更深层的语义、类型系统与静态分析视角理解编程语言与代码质量，推荐：

- [Stanford CS242: Programming Languages](编程语言设计与分析/CS242.md) 与 [Cambridge: Semantics of Programming Languages](编程语言设计与分析/Cambridge-Semantics.md)
- 国内顶级开源静态分析课程：[南京大学软件分析](编程语言设计与分析/NJU-SoftwareAnalysis.md)（李樾、谭添）与 [北京大学软件分析](编程语言设计与分析/PKU-SoftwareAnalysis.md)

### 理论计算机与形式化验证

如果你想探究计算的理论边界、机器验证程序正确性，或切入 2025–2026 爆火的 AI 形式化数学推理，推荐以下三门标杆资源：

- [MIT 18.404J / 6.5400: Theory of Computation](./理论与形式化验证/MIT18.404.md)（Michael Sipser 亲授《计算理论导引》）
- [UPenn: Software Foundations (Rocq / Coq)](./理论与形式化验证/SoftwareFoundations.md)（形式化验证经典多卷交互教材）
- [Lean 4 & Mathematics in Lean](./理论与形式化验证/Lean4.md)（现代定理证明与 AI 数学推理基础设施）

### Web、移动开发与人机交互

前后端与客户端开发能让你快速把想法变成可交互产品。如果你只是想两周速成，推荐 [MIT web development course](Web开发/mitweb.md)；系统学习现代全栈开发首推 [Full Stack open](Web开发/fullstackopen.md)（React/Node/TS/Docker）或 Python 路线的 [Harvard CS50W](Web开发/CS50W.md)（Django/JS/SQL），React / React Native 进阶可看 [CS571](Web开发/CS571.md)；移动端开发强推 [Stanford CS193p (SwiftUI)](Web开发/CS193p.md)；想提升界面审美与用户体验思维，推荐人机交互名课 [Stanford CS147 & MIT 6.831](Web开发/HCI.md)。

### 计算机图形学

我本人对计算机图形学了解不多，这里收录了一些社区推荐的优质课程供大家选择：

- [Stanford CS148](计算机图形学/CS148.md)
- [Games101](计算机图形学/GAMES101.md)
- [Games103](计算机图形学/GAMES103.md)
- [Games104（现代游戏引擎）](计算机图形学/GAMES104.md)
- [Games105（角色动画与物理/RL控制）](计算机图形学/GAMES105.md)
- [CMU 15-458（Keenan Crane 离散微分几何）](计算机图形学/CMU15-458.md)
- [CMU 15-462: Computer Graphics](计算机图形学/15462.md) & [USTC Computer Graphics](计算机图形学/USTC%20ComputerGraphics.md)
- [Games202](计算机图形学/GAMES202.md)

### 数据科学

其实数据科学和机器学习与深度学习有着很紧密的联系，但可能更侧重于实践。Berkeley 的 [UCB Data100: Principles and Techniques of Data Science](数据科学/Data100.md) 通过丰富的编程练习让你在实践中掌握各类数据分析工具和算法，并带领你体验从海量的数据集中提取出想要的结果，并对未来的数据或用户的行为做出相应的预测。进阶阶段强烈推荐其姊妹课 [UCB Data 101: Data Engineering](数据科学/Data101.md)（数据工程）与 [UCB Data 102: Data, Inference, and Decisions](数据科学/Data102.md)（贝叶斯决策、因果与 Bandits），并可配合 [Brady Neal: Introduction to Causal Inference](数据科学/CausalInference.md) 系统攻克因果推断；工业级大数据挖掘还可参考 Stanford [CS246](https://web.stanford.edu/class/cs246/)。

### 人工智能

近十年人工智能应该算是计算机界最火爆的领域。如果你想先通过极简手写代码直观感受神经网络与 GPT 的底层原理，强烈推荐 Andrej Karpathy 的 [Neural Networks: Zero to Hero](人工智能/Neural%20Networks：Zero%20to%20Hero.md)；如果你希望系统梳理传统人工智能核心分支，推荐 [Harvard CS50: Introduction to AI with Python](人工智能/CS50.md) 与 [UCB CS188: Introduction to Artificial Intelligence](人工智能/CS188.md)。

### 机器学习

机器学习领域近些年最重要的进展就是发展出了基于神经网络的深度学习分支，但其实很多基于统计学习的算法依然在数据分析领域有着广泛的应用。如果你之前从未接触过机器学习的相关知识，而且不想一开始就陷入艰深晦涩的数学证明，那么不妨先从 Andrew Ng （吴恩达）的 [Coursera: Machine Learning](机器学习/ML.md) 学起。这门课在机器学习领域基本无人不晓，吴恩达以其深厚的理论功底和出色的表达能力把很多艰深的算法讲得深入浅出，并且非常实用。其配套的作业也是质量相当上乘，可以帮助你快速入门。

但上过这门课只能让你从宏观上对机器学习这一领域有一定了解，如果想真正理解那些“神奇”算法背后的数学原理甚至从事相关领域的科研工作，那么还需要一门更“数学”的课程，例如 [Stanford CS229: Machine Learning](机器学习/CS229.md) 或者 [UCB CS189: Introduction to Machine Learning](机器学习/CS189.md)。

当然，如果你之后致力于从事机器学习理论相关的科学研究，那么可以参考 [Yao Fu](https://franxyao.github.io/) 分享的[进阶学习路线](./机器学习进阶/roadmap.md)学习一些更深入的研究生难度的课程。

### 深度学习

前几年 AlphaGo 的大热让深度学习进入了大众的视野，不少大学专门成立了相关专业。很多计算机的其他领域也会借助深度学习的技术来做研究，因此基本不管你干啥多少都会接触到一些神经网络、深度学习相关的技术需求。如果想快速入门，同样推荐 Andrew Ng （吴恩达）的 [Coursera: Deep Learning](深度学习/CS230.md)，质量无需多言，Coursera 上罕见的满分课程。此外如果你觉得英文课程学习起来有难度，推荐李宏毅老师的 [国立台湾大学：机器学习](深度学习/LHY.md) 课程。这门课打着机器学习的名号，却囊括了深度学习领域的几乎所有方向，非常全面，很适合你从宏观上对这个领域有一个大致的了解。而且老师本人也非常幽默，课堂金句频出。

当然因为深度学习领域发展非常迅速，已经拥有了众多研究分支，如果想要进一步深入，可以按需学习下面罗列的代表课程:

如果你想系统打牢基础，可以优先看 CMU 11-785：这门课风格非常扎实，内容一点不水，作业也能很好地锻炼训练与调参能力；MIT 6.7960 的覆盖面更广，除了主流 LLM 路线之外也兼顾 CV 等方向，作业和项目对自学者也比较友好；NYU DLSP21 的亮点则是 Yann LeCun 亲自授课，对很多人来说这是非常难得的公开系统课程资源。

#### 综合与基础

[MIT 6.S191: Introduction to Deep Learning](深度学习/MIT6.S191.md)（2025–2026 一周高密度全景速通）

[fast.ai: Practical Deep Learning for Coders](深度学习/FastAI.md)（代码先行、自顶向下实战）

[CMU 11-785: Introduction to Deep Learning](深度学习/CMU11-785.md)

[MIT 6.7960: Deep Learning](深度学习/MIT6-7960.md)

[NYU DLSP21: NYU Deep Learning Spring 2021](深度学习/NYU-DLSP21.md)

#### 计算机视觉

[UMich EECS 498-007 / 598-005: Deep Learning for Computer Vision](深度学习/EECS498-007.md)

[Stanford CS231n: CNN for Visual Recognition](深度学习/CS231.md)

#### 自然语言处理

[Stanford CS224n: Natural Language Processing](深度学习/CS224n.md)

#### 图神经网络、多模态、语音与 AI for Science

[Stanford CS224w: Machine Learning with Graphs](深度学习/CS224w.md)

[CMU 11-777: Multimodal Machine Learning](深度学习/CMU11-777.md)

[CMU 11-751: Speech Recognition & Understanding](深度学习/CMU11-751.md)

[MIT 18.337J: Scientific Machine Learning (AI for Science)](深度学习/MIT18.337.md)

#### 强化学习

[UCB CS285: Deep Reinforcement Learning](深度学习/CS285.md)

[Stanford CS224R: Deep Reinforcement Learning](深度学习/CS224R.md)（2025–2026 新版深度覆盖 LLM RL 后训练与机器人 VLA，强推）


### 机器学习与深度学习系统

随着大模型与深度学习系统的算力需求不断攀升，针对训练和推理的底层系统优化越发关键。如果想系统建立全栈机器学习系统认知，推荐从哈佛开源教材体系 [Harvard CS249r: Machine Learning Systems (MLSysBook)](./机器学习系统/CS249r.md) 或 [CMU 15-442/642](./机器学习系统/CMU15-442.md) 起步；想动手从零造框架，强烈推荐 [CMU 10-414/714: Deep Learning Systems](./机器学习系统/CMU10-414.md)（手搓支持 GPU 加速与自动微分的 Needle 库）。有一定基础后，还可以继续深入 [Song Han](https://hanlab.mit.edu/songhan) 老师的 [MIT 6.5940: TinyML and Efficient Deep Learning Computing](./机器学习系统/EML.md)、[Stanford CS229S](./机器学习系统/CS229S.md)、哈佛 2026 秋季垂直全栈新课 [Harvard CS2680 (Agents & Serving)](./机器学习系统/CS2680.md)、陈天奇主讲的 [Machine Learning Compilation (MLC)](./机器学习系统/MLC.md)、国科大 [智能计算系统 (AICS)](./机器学习系统/AICS.md)、[UCSD CSE234](./机器学习系统/CSE234.md)、硬核 CUDA/Triton 社区课 [GPU MODE](./机器学习系统/GPU-MODE.md)，以及面向大语言模型 Kernel 与推理加速的 [CMU 15-779](./深度生成模型/大语言模型/CMU15-779.md) 和 [CMU 11-868](./深度生成模型/大语言模型/CMU11-868.md)。

### 深度生成模型与大语言模型

随着大语言模型、推理模型（Reasoning Models）与 AI Agents 成为计算机时代的核心主线，强烈建议参考本书全面更新的[深度生成模型与大语言模型学习路线](./深度生成模型/roadmap.md)，系统攻克从零手写大模型（[Stanford CS336](./深度生成模型/大语言模型/CS336.md)）、人类偏好对齐（[Stanford CS329H](./深度生成模型/大语言模型/CS329H.md)）、[UCB Agentic AI MOOC](./深度生成模型/大语言模型/UCB-Agentic-AI.md) 与自进化智能体（[Stanford CS329A](./深度生成模型/大语言模型/CS329A.md)）、[Hugging Face 实战课程矩阵](./深度生成模型/大语言模型/HF-Courses.md)、[CMU 11-667](./深度生成模型/大语言模型/CMU11-667.md) / [CMU 11-711](./深度生成模型/大语言模型/CMU11-711.md)、AI 安全与机械可解释性（[ARENA](./深度生成模型/大语言模型/ARENA.md)）以及扩散/流模型（[MIT 6.S184](./深度生成模型/MIT6.S184.md)、[MIT 6.S978](./深度生成模型/MIT6.S978.md)、[Stanford CS236](./深度生成模型/CS236.md)）。

### 机器人与具身智能

具身智能（Embodied AI）正在成为连接人工智能与物理世界的下一个主战场。如果你希望切入机器人感知、控制与决策方向，建议按以下路线组合学习：

- **低门槛动手实战与 VLA**：[Hugging Face Robotics Course & LeRobot](机器人与具身智能/HF-Robotics.md)（模仿学习、Diffusion Policy、SmolVLA / π0）
- **三维感知与空间智能**：[CMU 16-825: Learning for 3D Vision](机器人与具身智能/CMU16-825.md)（掌握 NeRF、3D Gaussian Splatting 与可微渲染）
- **机器人操作、最优控制与动力学**：[MIT 6.4210 & 6.8210](机器人与具身智能/MIT-Robotics.md) 与 [CMU 16-745: Optimal Control & RL](机器人与具身智能/CMU16-745.md)
- **决策与策略学习**：[Stanford CS224R: Deep Reinforcement Learning](深度学习/CS224R.md)（覆盖模仿学习、Offline RL 与机器人 VLA 策略）

### 量子计算

面向未来十年的交叉前沿，只要具备线性代数基础即可直接从计算视角入门：[MIT 8.370 & IBM Quantum Learning](量子计算/Quantum.md)（融合 MIT 理论体系与 Qiskit 真机实战）。



## <a id="yourmap">定制属于你的课程地图</a>

> 授人以鱼不如授人以渔。

以上的课程规划难免带有强烈的个人偏好，不一定适合所有人，更多是起到抛砖引玉的作用。你可以直接使用本站内置的 **[交互式课程总表与 16 赛道学习计划生成器](./课程总表与进度.md)** 自由筛选课程并自动排期，也可参考以下顶级高校官方课程目录：

- [MIT OpenCourseWare](https://ocw.mit.edu/): 麻省理工学院的课程资源开放共享项目，收录了数以千计的各科课程资源，其中计算机类的课号是 6.xxx。
- [MIT CS Course List](http://student.mit.edu/catalog/m6a.html): 麻省理工学院的 CS 课程列表。
- [UC Berkeley EECS Course Map](https://hkn.eecs.berkeley.edu/courseguides): UC Berkeley 的 EECS 培养方案，以课程地图的方式将各门课程的类别和先修关系一目了然地呈现，其中绝大多数课程本书中均有收录。
- [UC Berkeley CS Course List](https://www2.eecs.berkeley.edu/Courses/CS/): UC Berkeley 的 CS 课程列表。
- [Stanford CS Course List](https://explorecourses.stanford.edu/): 斯坦福大学官方课程目录（检索 CS 编号即可）。
