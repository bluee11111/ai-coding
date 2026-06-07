<template>
  <div class="min-h-screen">
    <NavBar :name="siteData.name" :activeSection="activeSection" />

    <main>
      <HeroSection
        :name="siteData.name"
        subtitle="后端开发工程师"
        :description="siteData.description"
      />

      <AboutSection />

      <SkillsSection />

      <div id="projects">
        <!-- 项目一：企业外卖系统 -->
        <ProjectDetail
          id="project-1"
          tag="项目一"
          title="企业级外卖系统"
          stack="Spring Boot + Vue + 微信小程序 + Redis + WebSocket"
          overview="基于 Spring Boot 和 Vue 从零构建的完整 O2O 外卖平台，覆盖用户小程序点餐、商家管理后台、订单实时流转和数据统计的完整业务闭环。"
          :architecture="project1Architecture"
          :highlights="project1Highlights"
          :results="project1Results"
          :links="[{ label: 'GitCode 仓库', url: 'https://gitcode.com/your-repo' }]"
          :bgGray="true"
        />

        <!-- 项目二：作品集网站 -->
        <ProjectDetail
          id="project-2"
          tag="项目二"
          title="全栈作品集网站"
          stack="Vue 3 + Node.js + Express + SQLite + Tailwind CSS"
          overview="展示个人工程能力和 AI 协作方法论的作品集网站。前端使用 Vue 3 + Tailwind CSS 构建响应式界面，后端提供联系表单 API 并持久化到 SQLite，部署在 Vercel + Railway。"
          :highlights="project2Highlights"
          :results="project2Results"
          :links="[{ label: '本站即项目本身', url: '#' }]"
          :aiBuilt="true"
        />
      </div>

      <AiWorkflow />

      <ContactSection :email="siteData.email" :github="siteData.github" />
    </main>

    <FooterSection :name="siteData.name" />
  </div>
</template>

<script setup>
import { useScrollSpy } from './composables/useScrollSpy.js'
import { useRevealOnScroll } from './composables/useRevealOnScroll.js'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectDetail from './components/ProjectDetail.vue'
import AiWorkflow from './components/AiWorkflow.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'

const sectionIds = ['hero', 'about', 'skills', 'project-1', 'project-2', 'ai-workflow', 'contact']
const { activeSection } = useScrollSpy(sectionIds)
useRevealOnScroll()

const siteData = {
  name: '李民',
  description: '专注于高性能 API 设计与系统架构。借助 AI 工具实现全栈交付，独立完成从需求到上线的完整产品闭环。',
  email: 'limin@example.com',
  github: '',
}

const project1Architecture =
`┌──────────────────────────────────────┐
│          微信小程序（用户端）            │
└────────────┬─────────────────────────┘
             │ HTTPS
┌────────────▼─────────────────────────┐
│           Nginx 网关                  │
└────────────┬─────────────────────────┘
             │
┌────────────▼─────────────────────────┐
│         Spring Boot 服务层            │
│  ┌──────────┐ ┌──────────┐          │
│  │ 订单服务  │ │ 菜品服务  │ ...       │
│  └──────────┘ └──────────┘          │
│  ┌──────────┐ ┌──────────┐          │
│  │ 支付服务  │ │ 数据统计  │          │
│  └──────────┘ └──────────┘          │
└────────────┬─────────────────────────┘
             │
     ┌───────┴───────┐
     ▼               ▼
┌─────────┐   ┌──────────┐
│  MySQL  │   │  Redis   │
└─────────┘   └──────────┘`

const project1Highlights = [
  '使用 MyBatis 动态 SQL 适配复杂查询场景，简化 JDBC 操作并提高 SQL 可维护性',
  '利用 AOP 面向切面编程 + 自定义注解实现公共字段自动填充（菜品、套餐、分类、用户等 Mapper 层），消除重复代码',
  '封装 ThreadLocal 工具类 BaseContext 管理当前登录员工 ID，保障线程安全',
  '将高频查询数据（菜品列表、商家营业状态）存入 Redis 缓存，首次查库后续走缓存，显著提升查询性能',
  '基于 WebSocket 实现商家订单实时提醒和用户催单功能，突破 HTTP 请求-响应模式限制，单 TCP 连接双向通信',
  '使用 JWT 令牌 + Interceptor 完成用户无状态登录验证，Token 过期自动刷新',
]

const project1Results = [
  '完整覆盖 "点餐 → 支付 → 商家接单 → 配送 → 统计" 业务闭环',
  'WebSocket 实时推送延迟 &lt; 100ms',
  'Redis 缓存命中率 &gt; 90%，查询性能提升 5-10 倍',
  '前后端分离架构，支持独立扩展部署',
]

const project2Highlights = [
  'Vue 3 Composition API 组件化架构，8 个独立组件各司其职',
  'Tailwind CSS 原子化样式，零自定义 CSS 实现完整响应式设计',
  'Intersection Observer API 驱动滚动淡入动效，无第三方动效库依赖',
  'Node.js + Express + SQLite 后端，60 行代码实现完整的联系表单 API',
  'Vite 开发服务器代理解决 CORS，开发环境零配置',
  '全程使用 Claude Code 辅助开发，AI 生成代码占比 &gt; 90%，本人负责架构决策和 Code Review',
]

const project2Results = [
  '从零到部署上线，总耗时 &lt; 3 小时',
  '首屏加载 &lt; 1 秒（纯静态 + Vercel CDN）',
  '本网站即是对"AI 辅助全栈开发"的最佳证明',
]
</script>
