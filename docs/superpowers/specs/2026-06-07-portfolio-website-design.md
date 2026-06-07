# 全栈作品集网站 — 设计文档

> 日期: 2026-06-07 | 状态: 已确认

## 背景与目标

用户正在求职，简历中写了"熟练使用 AI 做项目"。需要构建一个可在线访问的全栈作品集网站作为证据。网站本身即是对能力的直接证明 — 面试官看到它就是证伪成本最低的验证方式。

**核心目的：**
- 展示后端工程能力（深度项目分析）
- 展示 AI 辅助全栈开发的工作方式
- 提供完整可部署的全栈项目闭环

## 用户画像

- 前端熟悉 Vue 3，后端熟悉 Java/Spring Boot
- 有 1 个完整项目（企业外卖系统，在 GitCode）+ 本网站为第 2 个项目
- 期望表达的核心叙事：**"以后端能力为根基，借助 AI 补齐全栈能力"**

## 技术选型

| 层 | 技术 | 理由 |
|----|------|------|
| 前端框架 | Vue 3 + Vite | 用户最熟悉，开发最快 |
| 样式 | Tailwind CSS 3 (PostCSS) | 响应式开箱即用，暗色模式支持 |
| 图标 | Lucide Icons | CDN 引入，轻量 |
| 后端 | Node.js + Express | 免费部署兼容性好，快速交付 |
| 数据库 | SQLite (better-sqlite3) | 单文件零配置，适合低流量场景 |
| 前端部署 | Vercel | 免费，自动 HTTPS，全球 CDN |
| 后端部署 | Railway 或 Render | 免费层足以支撑 |

## 页面结构（单页滚动）

```
导航栏 (固定顶部，毛玻璃，滚动高亮)
  ↓
Hero Section — 姓名 + 岗位 + 一句话介绍 + CTA
  ↓
About Section — 个人介绍 + 数据指标条
  ↓
Skills Section — 技能卡片网格
  ↓
Project 1: 企业外卖系统 — 深度展示（架构/亮点/成果）
  ↓
Project 2: 作品集网站 — AI 协作流程 + 技术选型
  ↓
AI 协作方法 — 工具链 + 工作流
  ↓
Contact Section — 联系表单（真正可提交，落库）
  ↓
Footer
```

## 视觉设计

| 属性 | 取值 |
|------|------|
| 主色 | `#2563eb` (经典蓝) |
| 背景 | 白 `#ffffff`，分区浅灰 `#f8fafc` |
| 字体 | Inter (标题) + 系统默认中文 |
| 卡片 | 白底 + 细灰边框 + 微弱阴影，hover 上浮 |
| 圆角 | 卡片 8px，按钮/标签 6px |
| 间距 | section 上下 py-24~32 |
| 导航 | 透明 → 滚动后白色毛玻璃 backdrop-blur |
| 响应式 | 移动/平板/桌面三档 |

## 后端接口

### POST /api/contact

```
请求: { name: string, email: string, message: string }
验证:
  - name: 必填, 2-50 字符
  - email: 必填, 合法邮箱格式
  - message: 必填, 10-1000 字符
处理: 写入 SQLite messages 表 (id, name, email, message, created_at)
响应: { success: true } | { error: "原因" }
```

## 文件结构

```
portfolio-site/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── server/
│   ├── index.js          # Express 后端入口 (~60 行)
│   └── portfolio.db      # SQLite 数据库 (自动生成)
├── src/
│   ├── main.js
│   ├── App.vue
│   ├── style.css
│   └── components/
│       ├── NavBar.vue
│       ├── HeroSection.vue
│       ├── AboutSection.vue
│       ├── SkillsSection.vue
│       ├── ProjectDetail.vue    # 复用于两个项目
│       ├── AiWorkflow.vue
│       ├── ContactSection.vue
│       └── FooterSection.vue
```

## 非功能需求

- 首屏加载 < 2s（纯静态 + CDN）
- 所有动效使用 CSS transition/Intersection Observer，无动效库依赖
- 语义化 HTML 标签 + 基础 SEO meta 标签
- 响应式覆盖 320px ~ 1920px
