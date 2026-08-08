# 第 4 课:领域事件已备妥——单课聚焦,仓储顺延

2026-08-08 备好第 4 课(领域事件),延续"战术设计"主线。范围决策:第 3 课结尾原预告"领域事件 + 仓储"合并一课,但两主题都够厚,硬塞会超载工作记忆——故第 4 课只做**领域事件**,仓储 (Repository) 顺延为第 5 课。

**Evidence:** 备课过程(权威引用逐字核实:Fowler "Domain Event"、Azure "Domain events" 章节、Spring Data 官方 "one Repository per aggregate root")。

**Implications:**
- 第 4 课埋了两处"钩子"留给后续:① Spring 事件发布的具体机制(@TransactionalEventListener 时机、同步 vs 异步)只给了轮廓,等第 5 课讲仓储/事务时再细化;② 集成事件(跨服务、消息代理)只讲了与领域事件的边界,未展开——契合 MISSION 的 Out of scope(微服务基础设施)。
- 教学节奏确立为"一课一模式 + 一份可打印速查卡"。第 4 课起配套 reference/ 速查卡(domain-events.html),后续课程沿用此惯例。
- 战术设计剩余:仓储(第 5 课)、领域服务 vs 应用服务、工厂。之后进入战略设计(限界上下文、上下文映射)。
