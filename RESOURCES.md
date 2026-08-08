# DDD 学习资源

## Knowledge

- [Book: _Domain-Driven Design: Tackling Complexity in the Heart of Software_ — Eric Evans (2003)](https://www.dddcommunity.org/book/evans_2003/)
  一切 DDD 术语的源头。原典,难度高但值得精读。Use for: 术语的权威定义,任何概念争议的最终裁决。
- [Article: "Domain-Driven Design" — Martin Fowler](https://martinfowler.com/bliki/DomainDrivenDesign.html)
  最清晰的 DDD 总览之一。Fowler 点出 DDD 的四个核心贡献:通用语言、Evans 分类(实体/值对象/服务)、聚合、战略设计(限界上下文网络)。**注意他的关键提醒:模型应在软件生命周期中持续演化,而非一次性设计**。Use for: 快速建立全景、纠正"DDD = 画图先行"的误解。
- [Documentation: "Use Tactical DDD to Design Microservices" — Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-domain-driven-design)
  战术模式的现代、务实讲解,含完整示例(无人机配送)。Use for: 实体、值对象、聚合、领域服务、领域事件每个模式的精确定义与规则(如"聚合要小""跨聚合按 ID 引用")。
- [Book: _Implementing Domain-Driven Design_ — Vaughn Vernon (2013)](https://www.vaughnvernon.com/)
  Evans 之后公认的最佳进阶读物,Fowler 也点名推荐。Use for: 战术模式的 Java 实现细节、聚合设计实战。
- [Book: _Learning Domain-Driven Design_ — Vlad Khononov (2021)](https://learning.oreilly.com/library/view/learning-domain-driven-design/9781098100124/)
  面向"既要又要"(DDD + 微服务)的现代入门。Use for: 战略设计与战术设计的现代视角、术语对齐。
- [Docs: "Domain-Driven Design and Relational Databases" — Spring Data 官方](https://docs.spring.io/spring-data/relational/reference/jdbc/domain-driven-design.html)
  Spring Data 官方对 DDD 的解读,明确 **"one Repository per aggregate root"**;并说明 Spring Data JDBC 天然强制聚合边界(无懒加载)。Use for: 第 5 课仓储落地 Java/Spring 的权威依据、JDBC vs JPA 的取舍。
- [Article: "Domain Event" — Martin Fowler](https://martinfowler.com/eaaDev/DomainEvent.html)
  领域事件概念最短的权威阐述("captures the memory of something interesting which affects the domain")。Use for: 第 4 课领域事件的定义与判别标准。

## Wisdom (Communities)

- [DDD Community](https://www.dddcommunity.org/)
  官方社区,聚合了 Eric Evans 本人的活动与资源。Use for: 原典权威信息、Meetup 索引。
- [ddd-twitter/DDD-CQRS-ES 列表 — GitHub](https://github.com/ddd-twitter/DDD-CQRS-ES)
  社区维护的 DDD 资源大列表。Use for: 找到值得读的博客、仓库、案例研究。
- 中文社区资源(如「领域驱动设计中国社区」的翻译文章与线下活动)可后续按需补充。当前未加入任何付费社群。

## Gaps

- **中文高质量的 DDD 原典翻译解读**——尚未找到可与英文原典匹敌的高信度中文资源,课程将以英文权威来源为准并配中文讲解。
- **Java/Spring 的具体实现脚手架**——已部分弥合:Spring Data 官方 DDD 文档已收录(见上)。仓储落地所需的事务/事件发布细节,在实际编码课时按需补充。
