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
          overview="展示个人工程能力和 AI 协作方法论的作品集网站。前端使用 Vue 3 + Tailwind CSS 构建响应式界面，后端提供联系表单 API 并持久化到 SQLite，通过 GitHub Actions 自动部署到 GitHub Pages。"
          :highlights="project2Highlights"
          :results="project2Results"
          :links="[{ label: '本站即项目本身', url: '#' }]"
          :aiBuilt="true"
        />

        <!-- 项目三：番茄钟 -->
        <ProjectDetail
          id="project-3"
          tag="项目三"
          title="番茄钟计时器"
          stack="HTML + CSS + Vanilla JS + GitHub Actions CI/CD"
          overview="纯前端番茄钟计时器，零框架依赖，重点实践 GitHub Actions 自动化 CI/CD 部署流水线。push 到 main 分支后自动触发 lint 检查 → 构建压缩 → 部署到 GitHub Pages，全流程无需人工干预。"
          :highlights="project3Highlights"
          :results="project3Results"
          :links="[
            { label: 'GitHub 仓库', url: 'https://github.com/bluee11111/github-action-test' },
            { label: '在线演示', url: 'https://bluee11111.github.io/github-action-test/' }
          ]"
          :bgGray="true"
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

const sectionIds = ['hero', 'about', 'skills', 'project-1', 'project-2', 'project-3', 'ai-workflow', 'contact']
const { activeSection } = useScrollSpy(sectionIds)
useRevealOnScroll()

const siteData = {
  name: '严凯',
  description: '专注于高性能 API 设计与系统架构。借助 AI 工具实现全栈交付，独立完成从需求到上线的完整产品闭环。',
  email: '1436410010@qq.com',
  github: '',
}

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
  '首屏加载 &lt; 1 秒（纯静态 + GitHub Pages CDN）',
  '本网站即是对"AI 辅助全栈开发"的最佳证明',
]

const project3Highlights = [
  'GitHub Actions 双阶段 CI/CD 流水线：lint 检查 → npm ci → 构建压缩 → 部署 GitHub Pages，push 即自动触发',
  '自定义 lint.js 质量关卡：检查 HTML 结构完整性（DOCTYPE、lang、charset、viewport），CSS/JS 引用完整性，不通过则阻塞部署',
  '三步构建压缩：clean-css 压缩 CSS + terser 混淆 JS + html-minifier-terser 压缩 HTML，自动替换引用路径并生成 build-info.json 元数据',
  '纯前端零框架：仅 HTML + CSS + Vanilla JS，使用 Web Audio API OscillatorNode 合成三段递增频率提示音，无任何外部音频文件',
  'localStorage 持久化每日统计（番茄次数 + 累计专注分钟数），自动检测跨天重置，键值对序列化/反序列化',
  '圆形 SVG 进度环 + CSS 自定义属性主题切换（专注红 / 休息绿），分段按钮模式选择，空格键快捷暂停',
]

const project3Results = [
  'push 到 main 后 30 秒内自动上线，真正实现"提交即部署"',
  '构建产物仅 ~9KB（源文件 ~14KB），压缩率 &gt; 40%',
  '零外部资源依赖，Web Audio API 合成提示音，完全离线可用',
]
</script>
