# 前端架构

应用采用 React、Vite 和严格 TypeScript。`app` 负责路由与提供者；共享布局在 `components`；学习功能和课程配置在 `features`。Zustand 保存年级和导航状态，TanStack Query 管理异步课程数据。模拟服务提供当前课程，API 客户端仅作为未来集成入口，不要求后端。

路由包括 `/`、`/grades`、`/grades/:grade/subjects`、`/lessons/:lessonId` 和 `/math-lab`。课程使用可序列化配置，渲染器由受控映射解析，不执行配置中的代码。