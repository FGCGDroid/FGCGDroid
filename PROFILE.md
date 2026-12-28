# FGCGDroid

**独立开发者 · 开源项目实践者**

Independent Developer · Open Source Enthusiast

> 从一个实际问题出发，在不断尝试中把想法变成工具。
>
> Starting with a real problem, and turning ideas into tools through experimentation.

---

## 关于我 / About Me

我是一名喜欢研究技术、拆解问题和动手实践的独立开发者。我的兴趣并不局限于某一个领域，平时会关注人工智能、软件分析、逆向工程、网络安全和自动化工具，也喜欢接触一些与软件开发无关、但同样需要耐心和动手能力的事情。

相比只停留在了解概念，我更喜欢亲自试一试：遇到一个问题，先弄清楚它为什么发生，再研究有没有成熟的解决方案。如果现有工具不太适合，就尝试调整方案，或者动手做一个符合实际需求的工具。

我的开发方式比较朴素：先确定想解决的问题，再整理需求、研究现有实现、拆分任务，之后才进入开发和测试。过程中会使用 AI 辅助编程、资料整理、方案讨论和问题排查，但我仍然需要自己判断方向、检查实现，并确认最终结果是否符合预期。

我并不认为每个想法都必须变成一个大型项目。有时，一个小工具能把一件麻烦事处理得更顺手，就已经值得花时间去做了。

I am an independent developer who enjoys exploring technology, breaking down problems, and learning through hands-on work. My interests are not limited to a single field. I spend time exploring artificial intelligence, software analysis, reverse engineering, cybersecurity, and automation tools. I also enjoy activities outside software development that involve patience, experimentation, and practical skills.

I prefer putting ideas into practice rather than stopping at concepts. When I encounter a problem, I try to understand why it happens and look for existing solutions. If the available tools do not quite fit, I may adapt an approach or build something that better matches the actual need.

My development process is straightforward: identify the problem, clarify the requirements, research existing implementations, break the work into manageable tasks, and then move on to development and testing. I use AI to assist with coding, research, design discussions, and debugging, while still taking responsibility for choosing the direction, reviewing the implementation, and checking the results.

I do not think every idea needs to become a large project. Sometimes, a small tool that makes one task easier is already worth building.

---

## 开发经历 / My Development Journey

我接触项目开发，并不是因为一开始就有一套完整的技术规划。更多时候，是先对某件事产生兴趣，或者在实际使用工具时遇到不方便的地方，然后开始研究有没有更合适的办法。

最初，我对软件和工具的兴趣主要来自“它为什么能这样工作”这类问题。一个程序的功能是怎么实现的？不同模块之间如何协作？某个操作背后又发生了什么？这些问题让我逐渐开始接触软件分析和逆向研究，也促成了后来一些工具项目的出现。

后来，AI 辅助开发逐渐成为我日常工作的一部分。它让我能够尝试以前不容易独立完成的想法，也让我意识到，开发过程并不会因为有了 AI 就自动变得简单。代码可以更快地产生，但需求是否清楚、架构是否合理、修改有没有影响其他功能、测试是否覆盖关键场景，仍然需要投入大量精力。

我也遇到过一些典型的开发问题：描述不够准确，导致实现偏离目标；多个项目或工作目录的边界没有说清楚，导致工具修改了不该修改的内容；功能看起来完成了，放到真实宿主环境里却暴露出兼容性问题。这些经历并不总是愉快，但让我逐渐认识到，清晰的需求、明确的文件边界、分阶段验证和可靠的测试，比单纯追求开发速度更重要。

现在，我会更重视开发前的准备，也更愿意先研究已有项目和成熟方案。能复用的设计就不必重复造轮子；需要自己实现的部分，则尽量把目标和边界说清楚。对我来说，开发既是实现功能，也是不断学习如何把一件事情做得更稳妥。

I did not begin developing projects with a complete technical roadmap. More often, I became interested in something or ran into an inconvenience while using a tool, then started looking for a better way to handle it.

My early interest in software came from questions such as: how does this program work? How do its components interact? What happens behind a particular operation? Those questions gradually led me toward software analysis and reverse engineering, and eventually inspired several tool projects.

AI-assisted development later became part of my everyday workflow. It allows me to explore ideas that would have been difficult to implement on my own before, but it also taught me that AI does not make development automatically easy. Code can be generated faster, yet requirements still need to be clear, architecture still needs to make sense, changes must be checked for side effects, and important scenarios still need testing.

I have also run into familiar development problems: vague instructions leading to results that missed the goal; unclear boundaries between projects or working directories causing changes in the wrong place; and features that appeared complete but revealed compatibility issues in a real host environment. These experiences taught me the value of precise requirements, explicit file boundaries, staged validation, and reliable tests over speed alone.

Today, I put more effort into preparation and am more willing to study existing projects and mature solutions before building something new. There is little reason to reinvent a useful design when it can be reused appropriately. For the parts that need a custom implementation, I try to define the goals and boundaries as clearly as possible. To me, development is not only about implementing features; it is also about learning how to do the work more carefully.

---

## 项目 / Projects

这里记录了一些我投入过时间、正在维护或持续探索的项目。它们来自不同的需求，也代表了我在不同方向上的实践。

These are projects I have spent time building, maintaining, or exploring. They grew out of different needs and reflect experiments in several areas.

### BLUE

**AI 辅助的安全防御系统**

BLUE 最初来自一个很实际的念头：我想为自己使用的站点做一套 AI 辅助防御工具，但当时没有找到一款足够符合需求、又适合个人或小型环境使用的方案。

于是，我开始尝试自己构建。项目从一个面向个人使用的想法逐步发展，后来也把目标延伸到资源有限的小型站点和业务环境，希望探索一种成本相对可控、能够自行部署的安全防御选择。

开发过程中，我逐渐把威胁识别、风险分析、防御决策和安全事件处理等能力组织到同一套系统中，也开始关注模块之间的协作、知识检索、资源消耗和实际部署条件。

BLUE 的开发让我接触到的不只是安全功能本身，还包括插件架构、数据管理、控制台界面、更新机制、兼容性和长期维护。很多工作并不显眼，却直接影响项目能否稳定使用。

它也是我投入精力较多的项目之一。对我而言，BLUE 不只是一个代码仓库，更是一段从个人需求出发、不断试错和完善的开发经历。

**AI-Assisted Defensive Security System**

BLUE began with a practical idea: I wanted an AI-assisted defensive tool for a website I used, but I could not find an existing solution that fit my needs and was suitable for an individual or small-scale environment.

So I started building one. What began as a personal-use idea gradually grew into a project that also considers small websites and businesses with limited resources. The aim is to explore a self-deployable security option with more manageable costs.

During development, I brought together capabilities related to threat identification, risk analysis, defensive decision-making, and security event handling. I also began paying closer attention to module interaction, knowledge retrieval, resource consumption, and real deployment conditions.

Working on BLUE has involved much more than security features. It has also meant dealing with plugin architecture, data management, console interfaces, update mechanisms, compatibility, and ongoing maintenance. Much of this work is not immediately visible, but it has a direct impact on whether the project can be used reliably.

BLUE is one of the projects I have devoted considerable time to. To me, it is more than a code repository; it is an ongoing development experience that started with a personal need and grew through experimentation and refinement.

### REA WORKBENCH

**软件分析与逆向工程工作台**

REA 来自我对软件内部结构和工作方式的兴趣。在研究不同程序和工具时，我经常需要整理信息、分析行为、查看实现细节，也会遇到一些重复性的研究操作。

我希望能把这些过程逐渐整理成一个更有条理的工作环境，让分析过程更容易组织，也方便以后加入新的辅助能力。因此，REA 从最初的想法逐步发展成一个面向软件分析与逆向研究的工作台。

它的开发过程也让我更加重视工具边界和操作流程。一个分析工具不仅要能完成某项操作，还应该尽量让用户清楚自己正在分析什么、工具会做什么，以及结果应该如何理解。

我也会关注许可证和来源信息，尽量在研究和借鉴其他项目时尊重原作者的工作与许可要求。

**Software Analysis & Reverse Engineering Workbench**

REA grew out of my interest in how software is structured and how it works internally. When studying different applications and tools, I often need to organize information, inspect behavior, examine implementation details, and repeat certain research tasks.

I wanted to bring these activities into a more organized workspace, making analysis easier to manage while leaving room for additional capabilities. That idea gradually developed into a workbench for software analysis and reverse engineering research.

Working on REA has also made me pay more attention to tool boundaries and operational workflows. An analysis tool should not only perform an operation; it should also help users understand what is being analyzed, what the tool is going to do, and how its results should be interpreted.

I also pay attention to licenses and source information, aiming to respect the work of original authors and the terms under which their projects are shared.

### CRAFT ANYTHING MODE

**AI 创作与工作流实验**

这个项目源于我对 AI 创作工具和插件工作流的兴趣。我希望探索的不只是让 AI 生成某个结果，还包括如何让它理解任务、调用合适的能力，并按照相对清晰的步骤完成工作。

在尝试把相关思路带入 DSH 插件环境的过程中，我开始研究插件能力、工作区组织和任务流程之间的关系。它更像一次围绕 AI 工作方式展开的实践，也让我进一步认识到，工具集成不仅要考虑功能本身，还要考虑环境约束、目录边界和使用体验。

**AI Creation & Workflow Experiment**

This project grew out of my interest in AI creative tools and plugin-based workflows. I wanted to explore more than simply asking AI to generate an output. I was also interested in how it could understand a task, use suitable capabilities, and work through a reasonably clear process.

While exploring how these ideas could fit into the DSH plugin environment, I began looking at the relationship between plugin capabilities, workspace organization, and task workflows. It is an experiment in how AI can work, and it has also reminded me that tool integration involves more than features: environment constraints, directory boundaries, and usability matter as well.

---

## 兴趣与业余爱好 / Interests & Hobbies

除了软件和技术，我也喜欢一些需要亲自动手、慢慢摸索的事情。它们和写代码看起来不太一样，但对我来说有一个共同点：比起直接得到结果，我更享受研究过程、尝试不同方法，以及一点点把东西调整到合适的状态。

**钓鱼 / Fishing**

钓鱼是我很喜欢的休闲活动之一。相比单纯等待鱼上钩，我也享受观察水情、判断环境、调整钓法和耐心等待的过程。有时候出去钓一会儿鱼，比一直坐在电脑前更能让人放松，也能暂时从项目和开发问题里抽离出来。

Fishing is one of my favorite ways to spend time outdoors. Beyond waiting for a bite, I enjoy observing the water, reading the conditions, adjusting the approach, and being patient. Spending some time fishing can be a good way to step away from a screen and take a break from ongoing projects.

**Cosplay、假发制作与化妆 / Cosplay, Wig Styling & Makeup**

我也对 Cosplay 感兴趣，尤其喜欢研究角色造型、假发制作和妆面调整。相比直接购买一套现成效果，我更愿意了解造型背后的结构和制作方法，再根据自己的想法慢慢调整。

假发的轮廓、发束走向、比例，以及妆面与脸型之间的协调，都有不少值得研究的细节。这个过程需要耐心，也需要反复试验。我很享受从不太理想的初始效果开始，一点点修改，直到整体看起来更协调的过程。

I am also interested in cosplay, especially character styling, wig making, and makeup. Rather than relying entirely on ready-made results, I enjoy learning how the styling is constructed and gradually adjusting it to match my own ideas.

There are many details to explore, including the silhouette of a wig, the direction and arrangement of hair sections, proportions, and how makeup works with a particular face shape. It takes patience and repeated experimentation, and I enjoy refining an imperfect first attempt until the overall result feels more balanced.

**电子制作与 DIY / Electronics & DIY**

我喜欢动手研究一些电子制作和 DIY 项目，例如了解电路结构、尝试简单的焊接和制作，或者研究某个小装置的工作原理。

这类实践让我能够从另一个角度理解技术：不仅是软件逻辑，也包括真实的元件、连接方式和物理结构。遇到问题时，需要先观察和分析，再谨慎地尝试调整。

I enjoy exploring electronics and DIY projects, such as learning about circuit structures, trying basic soldering and assembly, or investigating how a small device works.

These activities let me approach technology from another perspective—not only through software logic, but also through physical components, connections, and structures. When something goes wrong, careful observation and analysis are just as important as making adjustments.

**汽车与机械 / Automotive & Mechanics**

我也对汽车和机械相关的知识保持兴趣。了解车辆结构、零部件和实际维修操作，让我能够接触到软件之外的工程问题，也让我更关注技术在现实设备和工作场景中的应用。

I also have an interest in automotive technology and mechanics. Learning about vehicle systems, components, and practical maintenance gives me a way to explore engineering beyond software and to think about how technology is applied in real equipment and working environments.

---

## 感兴趣的方向 / Areas of Interest

**人工智能 / Artificial Intelligence**

- AI Agent 与多智能体协作 / AI agents and multi-agent collaboration
- 自动化工作流 / Automated workflows
- AI 工具与系统集成 / AI tools and system integration
- AI 辅助软件开发 / AI-assisted software development

**软件与安全 / Software & Security**

- 软件结构分析 / Software structural analysis
- 逆向工程 / Reverse engineering
- 网络安全与防御技术 / Cybersecurity and defensive technologies
- 软件兼容性与工程维护 / Software compatibility and maintenance

**动手实践 / Hands-on Interests**

- 电子制作与 DIY / Electronics and DIY
- 汽车与机械 / Automotive technology and mechanics
- Cosplay、假发制作与化妆 / Cosplay, wig styling, and makeup
- 户外休闲与钓鱼 / Outdoor activities and fishing

---

## 我的开发习惯 / How I Work

我喜欢从实际问题出发，而不是为了使用某项技术而刻意寻找应用场景。

我会先研究现有工具和方案，尽量避免重复造轮子。如果已有项目能够解决问题，我更愿意研究、借鉴或在许可允许的范围内复用其中有价值的设计。

对于新项目，我通常会先明确目标和功能边界，再逐步拆分任务。开发过程中，我比较重视：

- **需求明确：** 尽量减少模糊需求带来的反复修改。
- **结构清晰：** 让不同模块拥有相对明确的职责。
- **兼容性：** 考虑不同环境和版本之间的差异。
- **可维护性：** 不希望项目只能依赖最初的开发环境运行。
- **实际验证：** 功能实现之后，通过测试确认结果。
- **合理复用：** 能够利用成熟方案时，不必总是从零开始。

I prefer starting with real problems rather than looking for excuses to use a particular technology.

I usually research existing tools and solutions first, avoiding unnecessary reinvention. When an existing project already addresses a problem, I would rather study it, learn from its design, or reuse useful components where the license permits.

For new projects, I generally define the objectives and boundaries before breaking the work into smaller tasks. During development, I value:

- **Clear requirements:** Reduce unnecessary revisions caused by ambiguity.
- **Clean structure:** Keep responsibilities reasonably separated between modules.
- **Compatibility:** Consider differences across environments and versions.
- **Maintainability:** Avoid making projects dependent on a single development setup.
- **Validation:** Verify implementations through testing.
- **Reuse:** Build on mature solutions instead of starting from scratch whenever possible.

---

## 关于开源 / Open Source

我喜欢开源项目带来的交流和复用价值。

对我来说，开源不只是把代码公开，也意味着让其他人有机会了解实现方式、提出问题、发现不足，甚至在原有基础上继续改进。

我也希望自己的项目能够为有类似需求的人提供一些参考。并不是每个项目都需要成为大型产品，有时候，一个解决了具体问题的小工具，也有它存在的意义。

在使用或参考其他开源项目时，我也会关注许可证和原作者的要求。尊重已有成果、清楚说明来源，是开源协作中很重要的一部分。

I appreciate the collaboration and reuse that open source makes possible.

To me, open source is more than publishing code. It gives others the opportunity to understand implementations, raise issues, identify limitations, and build upon existing work.

I hope my projects can also serve as useful references for people facing similar problems. Not every project needs to become a large product; sometimes, a small tool that solves a specific problem is meaningful in its own right.

When using or learning from other open-source projects, I also pay attention to licenses and the expectations of original authors. Respecting existing work and clearly acknowledging its sources are important parts of open-source collaboration.

---

## 当前状态 / Current Focus

目前，我仍在持续探索 AI 工程化、自动化工作流、软件分析与安全防御等方向。

一些项目处于持续维护阶段，一些想法还在研究和验证过程中。除了开发，我也希望给自己留出时间去接触其他兴趣，做一些不完全围绕电脑展开的事情。

我不急于给每个想法设定宏大的目标。比起不断开启新项目，我更希望把已有的东西维护好，在有实际需求和足够时间的情况下，再逐步尝试新的方向。

Currently, I am continuing to explore AI engineering, automated workflows, software analysis, and defensive security.

Some projects are under ongoing maintenance, while other ideas are still being researched and tested. Outside development, I also want to make time for other interests and activities that do not revolve entirely around a computer.

I do not feel the need to assign ambitious goals to every idea. Rather than constantly starting new projects, I would prefer to maintain existing work properly and explore new directions when there is a meaningful need and enough time.

---

## 联系与交流 / Contact & Discussion

如果你对我的项目感兴趣，欢迎查看仓库、提交 Issue 或参与讨论。

如果你有不同的实现思路、发现了问题，或者只是想交流一些技术上的想法，也欢迎提出。技术交流不一定需要从一个成熟的方案开始，有时候一个简单的问题就足以开启一段有意思的探索。

If you are interested in my projects, feel free to explore the repositories, open issues, or join discussions.

Different implementation ideas, bug reports, and technical conversations are always welcome. A technical discussion does not have to begin with a complete solution. Sometimes, a simple question is enough to start an interesting exploration.

---

**保持好奇，保持实践，也别忘了偶尔离开屏幕，去做点别的事情。**

**Stay curious, keep experimenting, and remember to step away from the screen and enjoy other things, too.**
