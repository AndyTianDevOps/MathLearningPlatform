# 数学小宇宙 / MathLearningPlatform

面向小学一至六年级学生的数学探索前端。当前版本提供课程导航、数学实验室和可交互的分数可视化；不包含后端、数据库或登录功能。

## 开发

需要 Node.js 20.19+ 或 22.12+（推荐当前 LTS）和 npm。依赖版本以 `frontend/package-lock.json` 为准。

```bash
cd frontend
npm install
npm run dev
```

打开命令输出中的本地地址。可在 Visual Studio 中打开根目录的 `MathLearningPlatform.Frontend.sln`；它是用于组织前端文件的解决方案，不是 .NET 后端项目。

```bash
npm run build         # TypeScript 严格检查和生产构建
npm run lint          # ESLint
npm run test:run      # Vitest 单元、组件和集成测试
npm run format:check  # Prettier 检查
npm run preview       # 本地预览生产构建
```

## 使用

从首页选择年级和学习领域，进入“认识分数”，或者直接进入“数学实验室”。使用加减按钮调整分子、分母；在图形上点击或拖动也可以改变选中的份数。播放、暂停和单步按钮控制演示；重置恢复初始设置。

## 结构与范围

- `frontend/src/app`：路由、主题和提供者；`components`：共享界面。
- `frontend/src/features`：仪表盘、课程和分数功能；课程内容由数据配置驱动。
- `frontend/src/engines`：可视化、动画、交互和独立数学逻辑；`services`：模拟数据和未来 API 接口。
- `frontend/tests`：数学、引擎、组件和导航测试；`docs`：产品与架构说明。

当前只有一节代表性分数课程；其他年级及领域显示课程准备中。Canvas 是用于未来扩展的绘制基础，不提供其他数学引擎。进度不持久化，API 尚未连接服务端。