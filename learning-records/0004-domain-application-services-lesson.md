# 第 6 课:领域服务 vs 应用服务已备妥——战术设计的最后一张判据表

2026-08-12 备好第 6 课(领域服务 vs 应用服务),延续"一课一模式 + 一份速查卡"节奏。主题承接第 5 课结尾预告"领域服务 vs 应用服务——当一段逻辑不属于任何一个聚合时该放哪"。

**范围决策:** 本课只做一件事——给学员一张"逻辑放哪"的判据表(实体/值对象 | 领域服务 | 应用服务)。例子**沿用 Microsoft Azure 文档原文的 `Scheduler`**(无人机调度:跨 Drone + Delivery 的业务规则),而非自创(原计划拟用"定价 Pricing")——理由:① 原文逐字可引,权威无争议;② 与前 5 课的 Drone Delivery 场景(Delivery / Drone / Account / Package 聚合)完全连贯,学员零迁移成本。

**Evidence:** 权威引用逐字核实——Azure "Use Tactical DDD":服务总定义("a stateless object that implements logic that doesn't naturally belong to an entity or value object")、领域服务定义("encapsulate business rules that span multiple entities or aggregates")+ `Scheduler` 例子、应用服务定义("orchestrate use cases… They contain no business logic themselves")、战术模式图层次说明("An arrow points from application service to domain service")。Fowler PoEAA "Service Layer" 作为应用服务"用例边界"概念源头引用,并**点出张力**:Fowler 的 Service Layer 默认"encapsulates the application's business logic",比 DDD 应用服务的窄定义(不含业务逻辑)要宽——以 Azure / Vernon 的窄定义为准(在推荐阅读里注明,正文不展开,避免把学员搞晕)。

**关键坑点(给学员预警):** Spring 的 `@Service` 注解 ≠ DDD 的"服务"——它只是 Spring 的通用 bean stereotype,不分领域/应用。两层都可能标 `@Service`(领域服务甚至可以不标,在应用层手动 new 或配置)。区分两层靠**包结构(`...domain.service` vs `...application`)与职责**,不靠注解。这是 Java/Spring 开发者最易踩的点,单列一节 + quiz 一题 + "三个坑"之一反复强调。

**Implications:**
- 战术设计仅剩**工厂 (Factory)**——第 6 课结尾已预告为下一课。工厂在现代 Spring 实践中较轻(构造函数 / 静态工厂方法常常已够用),若备课时发现撑不起完整一课,可与"战略设计导论"合并或作短课,届时再定。
- 战术后进入**战略设计**:限界上下文、子域、上下文映射——直接对应 MISSION 的 Success looks like "能画出限界上下文划分,说出为什么这么切"。
- 课程惯例延续:新课配 `reference/` 速查卡(`domain-application-services.html`);词汇表同步更新——新增"应用服务"独立条目、微调"领域服务"条目、速查卡列表与学习路径表(第 6 课行由"后续课程"改为链接)。
- `RESOURCES.md` 未新增条目——本课引用的 Azure / Vernon / Evans 均已在列;Fowler "Service Layer" 出现在推荐阅读,可酌情在下次更新 RESOURCES 时补入(PoEAA 目录条目)。另:学习记录 0003 提到的 Spring "Transaction-bound Events" 文档待补仍未处理,与本课及战略设计无直接关联,留待下次涉及事务时补。
