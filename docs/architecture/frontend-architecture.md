# 前端架构

应用采用 React、Vite 和严格 TypeScript。`app` 负责路由与提供者；共享布局在 `components`；学习功能和课程配置在 `features`。Zustand 保存年级和导航状态，TanStack Query 管理异步课程数据。模拟服务提供当前课程，API 客户端仅作为未来集成入口，不要求后端。

路由包括 `/`、`/grades`、`/grades/:grade/subjects`、`/lessons/:lessonId` 和 `/math-lab`。课程摘要及受控加载入口集中在 `features/lessons/catalog.ts`；课程内容和专用视图及样式按模块组织，进入课程时按需加载。分数视图也被数学实验室使用，目前仍随应用加载。课程模块通过 `defineLesson` 将参数类型与视图绑定，不根据用户输入拼接模块路径。公共页面框架和播放控制分别位于 `lessons/components` 和 `lessons/shared`。