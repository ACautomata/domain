# 第 5 课:仓储已备妥——落地 Spring Data,顺手修正第 4 课事件时机

2026-08-10 备好第 5 课(仓储),延续"一课一模式 + 一份速查卡"节奏。主题承接第 4 课结尾预告"仓储——每个聚合根一个"。

**范围决策:** 本课两件正事——① 仓储铁律(每聚合根一个,Spring Data 落地,JDBC vs JPA 给立场);② 把第 4 课没讲透的"事务与事件发布时机"讲精确。后者是借本课顺势修正第 4 课的不严谨表述。

**Evidence:** 权威引用逐字核实——Spring Data 官方 "DDD and Relational Databases"(仓储定义、one Repository per aggregate root、JDBC 焊死边界三处原话);Spring Framework 官方 "Transaction-bound Events"(@TransactionalEventListener 默认 AFTER_COMMIT、无事务默认不触发);Fowler PoEAA "Repository"(模式源头)。

**修正记录(重要):** 第 4 课第 6 节代码注释写过"提交后由 Spring 异步/同步分发"——这并不严谨。真相:**发布端**在事务内调用 `publishEvent(...)` 是同步立即发生的;"等到提交后才执行"的是**监听端** `@TransactionalEventListener`(默认 AFTER_COMMIT)。第 5 课第 5 节把这条讲透,并标注是对第 4 课的修正。**第 4 课的 HTML 未回改**(保持已学内容稳定),新课里明确标出"修正"二字,学员读到第 5 课时自然获得正确认知。

**关键坑点(给学员预警):** `@TransactionalEventListener` 在**无事务运行时默认不触发**(除非 `fallbackExecution = true`)。非事务方法里发事件却石沉大海,八成是这条。

**Implications:**
- 战术设计剩余:领域服务 vs 应用服务(第 5 课结尾已预告)、工厂。之后进入战略设计(限界上下文、上下文映射)。
- 课程惯例继续沿用:新课配 reference/ 速查卡(repositories.html),词汇表同步更新速查卡列表与学习路径表。
- RESOURCES.md 已收录 Spring Data 官方文档(标注"第 5 课仓储落地依据"),本次新课直接引用,未新增条目——Spring Framework "Transaction-bound Events" 文档是本次新增的关键依据,值得在下次更新 RESOURCES 时补入。
