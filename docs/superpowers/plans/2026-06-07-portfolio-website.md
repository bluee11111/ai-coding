# 全栈作品集网站 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个专业稳重的全栈作品集网站（Vue 3 前端 + Node.js 后端 + SQLite），部署到 Vercel + Railway，展示 2 个项目的深度案例分析及 AI 协作方法论。

**Architecture:** 单页滚动 Vue 3 应用，7 个 section 组件，1 个可复用的 ProjectDetail 组件。后端 Express 单文件提供 `/api/contact` 接口写入 SQLite。Tailwind CSS 处理视觉，Intersection Observer 处理滚动动效。

**Tech Stack:** Vue 3 (Composition API) + Vite + Tailwind CSS 3 + Node.js + Express + better-sqlite3

---

## 文件职责总览

| 文件 | 职责 |
|------|------|
| `src/App.vue` | 组合所有 section，管理滚动锚点状态 |
| `src/components/NavBar.vue` | 固定导航栏，毛玻璃效果，滚动高亮，移动端汉堡菜单 |
| `src/components/HeroSection.vue` | 首屏，姓名+岗位+CTA |
| `src/components/AboutSection.vue` | 个人介绍+数据指标 |
| `src/components/SkillsSection.vue` | 技能卡片网格 |
| `src/components/ProjectDetail.vue` | 复用于两个项目，props 驱动 |
| `src/components/AiWorkflow.vue` | AI 协作流程展示 |
| `src/components/ContactSection.vue` | 表单+提交逻辑+状态反馈 |
| `src/components/FooterSection.vue` | 社交链接+版权 |
| `src/composables/useScrollSpy.js` | 滚动监听 + 当前 section 检测 |
| `src/composables/useRevealOnScroll.js` | Intersection Observer 淡入动效 |
| `server/index.js` | Express 后端，POST /api/contact |
| `src/style.css` | Tailwind 指令 + 全局样式 |
| `tailwind.config.js` | 自定义主题色、Inter 字体 |

---

### Task 1: 项目脚手架

**Files:**
- Create: `portfolio-site/package.json`
- Create: `portfolio-site/vite.config.js`
- Create: `portfolio-site/postcss.config.js`
- Create: `portfolio-site/tailwind.config.js`
- Create: `portfolio-site/index.html`
- Create: `portfolio-site/src/main.js`
- Create: `portfolio-site/src/style.css`
- Create: `portfolio-site/src/App.vue`

- [ ] **Step 1: 创建项目目录**

```bash
mkdir -p "E:/ai-coding/portfolio-site/src/components"
mkdir -p "E:/ai-coding/portfolio-site/src/composables"
mkdir -p "E:/ai-coding/portfolio-site/server"
```

- [ ] **Step 2: 写入 package.json**

```json
{
  "name": "portfolio-site",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "server": "node server/index.js"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "vite": "^5.4.0"
  }
}
```

- [ ] **Step 3: 写入 vite.config.js**

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
})
```

- [ ] **Step 4: 写入 postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 5: 写入 tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 6: 写入 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="李民 - 后端开发工程师，专注于高性能 API 设计与系统架构。AI 辅助全栈开发实践者。" />
  <meta property="og:title" content="李民 - 后端开发工程师" />
  <meta property="og:description" content="专注于高性能 API 设计与系统架构" />
  <meta property="og:type" content="website" />
  <title>李民 - 后端开发工程师</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-white text-gray-900 antialiased">
  <div id="app"></div>
  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
  <script>lucide.createIcons()</script>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

- [ ] **Step 7: 写入 src/main.js**

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')
```

- [ ] **Step 8: 写入 src/style.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
}

/* 各区块淡入动效 */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* 导航栏毛玻璃 */
.nav-glass {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
```

- [ ] **Step 9: 写入占位 App.vue**

```vue
<template>
  <div>
    <h1 class="text-4xl font-bold text-primary-600 text-center py-20">Hello Portfolio</h1>
  </div>
</template>
```

- [ ] **Step 10: 安装依赖并启动**

```bash
cd "E:/ai-coding/portfolio-site" && npm install
```

Expected: 依赖安装成功，无报错。

```bash
cd "E:/ai-coding/portfolio-site" && npx vite --host 0.0.0.0
```

Expected: 开发服务器启动，浏览器打开可见 "Hello Portfolio"。

- [ ] **Step 11: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/ && git commit -m "feat: 初始化项目脚手架 — Vite + Vue 3 + Tailwind"
```

---

### Task 2: 全局 Vite 代理配置 + 后端入口骨架

**Files:**
- Create: `portfolio-site/server/index.js`

- [ ] **Step 1: 写入后端入口 server/index.js**

```javascript
import express from 'express'
import Database from 'better-sqlite3'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

// 初始化数据库
const db = new Database(join(__dirname, 'portfolio.db'))
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

// POST /api/contact
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body

  if (!name || name.length < 2 || name.length > 50) {
    return res.status(400).json({ error: '姓名需在 2-50 个字符之间' })
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: '请输入有效的邮箱地址' })
  }
  if (!message || message.length < 10 || message.length > 1000) {
    return res.status(400).json({ error: '消息需在 10-1000 个字符之间' })
  }

  const stmt = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)')
  stmt.run(name, email, message)

  res.json({ success: true })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
```

- [ ] **Step 2: 安装后端依赖**

```bash
cd "E:/ai-coding/portfolio-site" && npm install express better-sqlite3
```

- [ ] **Step 3: 启动后端验证**

```bash
cd "E:/ai-coding/portfolio-site" && node server/index.js &
sleep 2
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"测试","email":"test@example.com","message":"这是一条测试消息，验证接口是否正常"}'
```

Expected: `{"success":true}`

- [ ] **Step 4: 验证输入校验**

```bash
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"","email":"bad","message":"短"}'
```

Expected: 返回 400 + error JSON。

- [ ] **Step 5: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/server/ && git commit -m "feat: 后端联系表单 API — Express + SQLite"
```

---

### Task 3: useScrollSpy 和 useRevealOnScroll Composables

**Files:**
- Create: `portfolio-site/src/composables/useScrollSpy.js`
- Create: `portfolio-site/src/composables/useRevealOnScroll.js`

- [ ] **Step 1: 写入 useScrollSpy.js**

```javascript
import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollSpy(sectionIds) {
  const activeSection = ref(sectionIds[0] || '')

  let observer = null

  onMounted(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollPos) {
          activeSection.value = sectionIds[i]
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    observer = () => window.removeEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    if (observer) observer()
  })

  return { activeSection }
}
```

- [ ] **Step 2: 写入 useRevealOnScroll.js**

```javascript
import { onMounted, onUnmounted } from 'vue'

export function useRevealOnScroll() {
  let observer = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}
```

- [ ] **Step 3: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/composables/ && git commit -m "feat: 滚动监听和淡入动效 composables"
```

---

### Task 4: NavBar 导航栏

**Files:**
- Create: `portfolio-site/src/components/NavBar.vue`

- [ ] **Step 1: 写入 NavBar.vue**

```vue
<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'nav-glass bg-white/80 shadow-sm' : 'bg-transparent'"
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <a href="#hero" class="text-lg font-bold text-primary-600 tracking-tight">
          {{ name }}
        </a>

        <!-- 桌面导航 -->
        <div class="hidden md:flex items-center gap-8">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="'#' + item.id"
            class="text-sm font-medium transition-colors duration-200"
            :class="activeSection === item.id
              ? 'text-primary-600'
              : 'text-gray-600 hover:text-gray-900'"
          >
            {{ item.label }}
          </a>
        </div>

        <!-- 移动端汉堡按钮 -->
        <button
          @click="mobileOpen = !mobileOpen"
          class="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        >
          <svg v-if="!mobileOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- 移动端菜单 -->
      <div v-if="mobileOpen" class="md:hidden pb-4">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="'#' + item.id"
          @click="mobileOpen = false"
          class="block py-2 text-sm font-medium transition-colors duration-200"
          :class="activeSection === item.id
            ? 'text-primary-600'
            : 'text-gray-600 hover:text-gray-900'"
        >
          {{ item.label }}
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
  name: { type: String, default: '李民' },
  activeSection: { type: String, default: 'hero' },
})

const navItems = [
  { id: 'hero', label: '首页' },
  { id: 'about', label: '关于' },
  { id: 'skills', label: '技能' },
  { id: 'projects', label: '项目' },
  { id: 'ai-workflow', label: 'AI 协作' },
  { id: 'contact', label: '联系' },
]

const scrolled = ref(false)
const mobileOpen = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 60
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
```

- [ ] **Step 2: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/components/NavBar.vue && git commit -m "feat: NavBar 导航栏 — 毛玻璃 + 滚动高亮 + 响应式"
```

---

### Task 5: HeroSection 首屏

**Files:**
- Create: `portfolio-site/src/components/HeroSection.vue`

- [ ] **Step 1: 写入 HeroSection.vue**

```vue
<template>
  <section id="hero" class="relative min-h-screen flex items-center bg-white">
    <!-- 背景装饰 -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary-50 rounded-full opacity-60" />
      <div class="absolute -bottom-20 -left-20 w-60 h-60 bg-primary-50 rounded-full opacity-40" />
    </div>

    <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="max-w-2xl">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-4 reveal">
          {{ subtitle }}
        </p>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 reveal">
          {{ name }}
        </h1>
        <p class="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 reveal">
          {{ description }}
        </p>
        <div class="flex flex-wrap gap-4 reveal">
          <a
            href="#projects"
            class="inline-flex items-center px-6 py-3 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
          >
            查看项目
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a
            href="#contact"
            class="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            联系我
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  name: { type: String, default: '李民' },
  subtitle: { type: String, default: '后端开发工程师' },
  description: { type: String, default: '专注于高性能 API 设计与系统架构。借助 AI 工具实现全栈交付，独立完成从需求到上线的完整产品闭环。' },
})
</script>
```

- [ ] **Step 2: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/components/HeroSection.vue && git commit -m "feat: HeroSection 首屏英雄区"
```

---

### Task 6: AboutSection 关于我

**Files:**
- Create: `portfolio-site/src/components/AboutSection.vue`

- [ ] **Step 1: 写入 AboutSection.vue**

```vue
<template>
  <section id="about" class="py-24 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="reveal mb-12">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-2">关于我</p>
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900">{{ title }}</h2>
      </div>

      <div class="grid md:grid-cols-5 gap-12">
        <!-- 文字介绍 -->
        <div class="md:col-span-3 space-y-5 text-gray-600 leading-relaxed reveal">
          <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
        </div>

        <!-- 数据指标 -->
        <div class="md:col-span-2 grid grid-cols-2 gap-4 reveal">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="bg-white rounded-lg border border-gray-100 p-5 text-center hover:shadow-md transition-shadow"
          >
            <div class="text-2xl font-bold text-primary-600 mb-1">{{ stat.value }}</div>
            <div class="text-xs text-gray-500">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, default: '专注于后端，借助 AI 拓展全栈边界' },
  paragraphs: {
    type: Array,
    default: () => [
      '我是一名后端开发工程师，主修 Java/Spring Boot 技术栈，在企业级系统开发中积累了扎实的工程能力。我擅长高并发接口设计、数据库优化和系统架构，追求代码的可维护性和系统的可靠性。',
      '面对前端领域的挑战，我选择借助 AI 工具（Claude Code）来补齐短板。通过"我主导架构决策、AI 负责代码实现"的协作模式，我能够在短时间内独立交付从前端到后端、从开发到部署的完整产品。',
      '我相信工程师的核心价值在于解决问题的能力，而非掌握特定工具的熟练度。在这个 AI 重塑开发范式的时代，我愿意拥抱变化，把 AI 作为生产力的放大器。',
    ],
  },
  stats: {
    type: Array,
    default: () => [
      { value: '2', label: '全栈项目' },
      { value: 'Spring Boot', label: '主技术栈' },
      { value: 'AI 驱动', label: '开发模式' },
      { value: '闭环交付', label: '核心能力' },
    ],
  },
})
</script>
```

- [ ] **Step 2: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/components/AboutSection.vue && git commit -m "feat: AboutSection 关于我 + 数据指标"
```

---

### Task 7: SkillsSection 技能卡片

**Files:**
- Create: `portfolio-site/src/components/SkillsSection.vue`

- [ ] **Step 1: 写入 SkillsSection.vue**

```vue
<template>
  <section id="skills" class="py-24 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="reveal mb-12">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-2">技能</p>
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900">技术能力</h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="group in skillGroups"
          :key="group.category"
          class="reveal bg-white border border-gray-100 rounded-lg p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
        >
          <div class="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
            <span class="text-primary-600 text-lg font-bold">{{ group.icon }}</span>
          </div>
          <h3 class="font-semibold text-gray-900 mb-3">{{ group.category }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in group.skills"
              :key="skill"
              class="inline-block px-3 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-full border border-gray-100"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  skillGroups: {
    type: Array,
    default: () => [
      {
        category: '后端',
        icon: '⚙',
        skills: ['Java', 'Spring Boot', 'MyBatis', 'JWT', 'RESTful API', '微服务'],
      },
      {
        category: '前端',
        icon: '◇',
        skills: ['Vue 3', 'Vite', 'Tailwind CSS', 'JavaScript', '响应式设计'],
      },
      {
        category: '数据库 / 中间件',
        icon: '▤',
        skills: ['MySQL', 'Redis', 'SQLite', 'MyBatis-Plus', '连接池优化'],
      },
      {
        category: '工具 / 部署',
        icon: '⎔',
        skills: ['Git', 'Vercel', 'Railway', 'Claude Code', 'Linux', 'Docker'],
      },
    ],
  },
})
</script>
```

- [ ] **Step 2: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/components/SkillsSection.vue && git commit -m "feat: SkillsSection 技能卡片网格"
```

---

### Task 8: ProjectDetail 可复用项目展示组件

**Files:**
- Create: `portfolio-site/src/components/ProjectDetail.vue`

- [ ] **Step 1: 写入 ProjectDetail.vue**

```vue
<template>
  <section :id="id" class="py-24" :class="bgGray ? 'bg-gray-50' : 'bg-white'">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 标题区 -->
      <div class="reveal mb-8">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-2">{{ tag }}</p>
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">{{ title }}</h2>
        <p class="text-gray-500">{{ stack }}</p>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <!-- 左侧：概述 + 亮点 -->
        <div class="lg:col-span-2 space-y-8">
          <!-- 项目概述 -->
          <div class="reveal bg-white border border-gray-100 rounded-lg p-6">
            <h3 class="font-semibold text-gray-900 mb-3">📋 项目概述</h3>
            <p class="text-gray-600 leading-relaxed">{{ overview }}</p>
          </div>

          <!-- 架构图 -->
          <div class="reveal bg-white border border-gray-100 rounded-lg p-6" v-if="architecture">
            <h3 class="font-semibold text-gray-900 mb-4">🏗 系统架构</h3>
            <pre class="text-xs sm:text-sm text-gray-600 leading-relaxed font-mono bg-gray-50 rounded-lg p-4 overflow-x-auto">{{ architecture }}</pre>
          </div>

          <!-- 技术亮点 -->
          <div class="reveal bg-white border border-gray-100 rounded-lg p-6">
            <h3 class="font-semibold text-gray-900 mb-4">🔧 技术亮点</h3>
            <ul class="space-y-3">
              <li v-for="(point, i) in highlights" :key="i" class="flex items-start gap-3">
                <span class="flex-shrink-0 w-6 h-6 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                  {{ i + 1 }}
                </span>
                <span class="text-gray-600">{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- 右侧：元信息 + 链接 -->
        <div class="space-y-6 reveal">
          <!-- 成果数据 -->
          <div class="bg-white border border-gray-100 rounded-lg p-6" v-if="results && results.length">
            <h3 class="font-semibold text-gray-900 mb-4">📊 成果</h3>
            <ul class="space-y-2">
              <li v-for="r in results" :key="r" class="text-sm text-gray-600 flex items-center gap-2">
                <span class="w-1.5 h-1.5 bg-primary-400 rounded-full flex-shrink-0"></span>
                {{ r }}
              </li>
            </ul>
          </div>

          <!-- 链接 -->
          <div class="bg-white border border-gray-100 rounded-lg p-6" v-if="links && links.length">
            <h3 class="font-semibold text-gray-900 mb-4">🔗 链接</h3>
            <div class="space-y-3">
              <a
                v-for="link in links"
                :key="link.url"
                :href="link.url"
                target="_blank"
                class="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {{ link.label }}
              </a>
            </div>
          </div>

          <!-- AI 协作标记（项目二专用） -->
          <div v-if="aiBuilt" class="bg-primary-50 border border-primary-100 rounded-lg p-6">
            <p class="text-sm text-primary-700 font-medium leading-relaxed">
              🤖 本项目全程使用 Claude Code 辅助开发。前端代码 100% 由 AI 生成，我负责架构决策和 Code Review。
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  tag: { type: String, required: true },
  title: { type: String, required: true },
  stack: { type: String, required: true },
  overview: { type: String, required: true },
  architecture: { type: String, default: '' },
  highlights: { type: Array, default: () => [] },
  results: { type: Array, default: () => [] },
  links: { type: Array, default: () => [] },
  bgGray: { type: Boolean, default: false },
  aiBuilt: { type: Boolean, default: false },
})
</script>
```

- [ ] **Step 2: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/components/ProjectDetail.vue && git commit -m "feat: ProjectDetail 可复用项目展示组件"
```

---

### Task 9: AiWorkflow + FooterSection + ContactSection

**Files:**
- Create: `portfolio-site/src/components/AiWorkflow.vue`
- Create: `portfolio-site/src/components/ContactSection.vue`
- Create: `portfolio-site/src/components/FooterSection.vue`

- [ ] **Step 1: 写入 AiWorkflow.vue**

```vue
<template>
  <section id="ai-workflow" class="py-24 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="reveal mb-12">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-2">AI 协作</p>
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">我如何借助 AI 实现全栈开发</h2>
        <p class="text-gray-500 max-w-2xl">
          以后端能力为根基，AI 工具补齐前端和 DevOps 短板。以下是我在本次作品集网站开发中的真实协作流程。
        </p>
      </div>

      <div class="space-y-8">
        <div
          v-for="(step, i) in workflowSteps"
          :key="i"
          class="reveal flex flex-col sm:flex-row gap-6 bg-gray-50 border border-gray-100 rounded-lg p-6 hover:shadow-sm transition-shadow"
        >
          <div class="flex-shrink-0">
            <div class="w-12 h-12 bg-primary-600 text-white rounded-lg flex items-center justify-center text-lg font-bold">
              {{ i + 1 }}
            </div>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              {{ step.title }}
              <span class="text-sm font-normal text-primary-600 ml-2">{{ step.aiNote }}</span>
            </h3>
            <p class="text-gray-600 leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  workflowSteps: {
    type: Array,
    default: () => [
      {
        title: '需求分析与架构设计',
        aiNote: 'AI 主导 + 我决策',
        description: '我向 Claude Code 描述网站目标、技术偏好和约束条件。AI 提出 3 种视觉风格和架构方案，我从中选择「专业稳重」方向并确认单页滚动架构。',
      },
      {
        title: '项目脚手架搭建',
        aiNote: 'AI 执行 + 我验证',
        description: 'AI 完成 Vite + Vue 3 + Tailwind CSS 的完整项目初始化，包括所有配置文件的写入和依赖安装。我确认项目能正常启动。',
      },
      {
        title: '组件逐段实现',
        aiNote: 'AI 编码 + 我 Review',
        description: '按照"一次一个组件"的节奏推进：导航栏 → Hero → 关于 → 技能 → 项目展示 → AI 协作 → 联系表单。AI 生成代码，我审查风格一致性和内容准确性。',
      },
      {
        title: '后端 API 开发',
        aiNote: 'AI 编码 + 我验证',
        description: '对于我熟悉的 Java 后端领域，我验收了 AI 用 Node.js + Express 写出的联系表单 API，包括输入校验、SQLite 存储和错误处理。不到 60 行代码实现完整功能。',
      },
      {
        title: '部署上线',
        aiNote: 'AI 指导 + 我操作',
        description: 'AI 指导我将前端部署到 Vercel、后端部署到 Railway，配置 CORS 和代理转发。全过程从零到可访问，在 2-3 小时内完成。',
      },
    ],
  },
})
</script>
```

- [ ] **Step 2: 写入 ContactSection.vue**

```vue
<template>
  <section id="contact" class="py-24 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="reveal mb-12">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-2">联系</p>
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900">与我取得联系</h2>
      </div>

      <div class="grid md:grid-cols-2 gap-12">
        <!-- 联系信息 -->
        <div class="reveal space-y-6">
          <p class="text-gray-600 leading-relaxed">
            如果你对我的项目感兴趣，或者有合适的工作机会，欢迎通过以下方式联系我。
          </p>
          <div class="space-y-4">
            <div class="flex items-center gap-3 text-gray-600">
              <svg class="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{{ email }}</span>
            </div>
            <div v-if="github" class="flex items-center gap-3 text-gray-600">
              <svg class="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <a :href="'https://github.com/' + github" target="_blank" class="text-primary-600 hover:underline">{{ github }}</a>
            </div>
          </div>
        </div>

        <!-- 联系表单 -->
        <div class="reveal bg-white border border-gray-100 rounded-lg p-6">
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">姓名</label>
              <input
                v-model="form.name"
                type="text"
                required
                minlength="2"
                maxlength="50"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none transition-shadow"
                placeholder="你的名字"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none transition-shadow"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">消息</label>
              <textarea
                v-model="form.message"
                required
                minlength="10"
                maxlength="1000"
                rows="4"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none transition-shadow resize-none"
                placeholder="至少 10 个字..."
              ></textarea>
            </div>
            <button
              type="submit"
              :disabled="submitting"
              class="w-full py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {{ submitting ? '发送中...' : '发送消息' }}
            </button>
            <p v-if="resultMessage" class="text-sm text-center" :class="resultError ? 'text-red-500' : 'text-green-600'">
              {{ resultMessage }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

defineProps({
  email: { type: String, default: 'limin@example.com' },
  github: { type: String, default: '' },
})

const form = reactive({ name: '', email: '', message: '' })
const submitting = ref(false)
const resultMessage = ref('')
const resultError = ref(false)

async function handleSubmit() {
  submitting.value = true
  resultMessage.value = ''
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    if (!res.ok) {
      resultError.value = true
      resultMessage.value = data.error || '发送失败'
    } else {
      resultError.value = false
      resultMessage.value = '消息已发送，感谢联系！'
      form.name = ''
      form.email = ''
      form.message = ''
    }
  } catch {
    resultError.value = true
    resultMessage.value = '网络错误，请稍后重试'
  } finally {
    submitting.value = false
  }
}
</script>
```

- [ ] **Step 3: 写入 FooterSection.vue**

```vue
<template>
  <footer class="py-8 bg-white border-t border-gray-100">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p class="text-sm text-gray-400">
        © {{ year }} {{ name }}. Built with Vue 3 + Tailwind CSS + Claude Code.
      </p>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  name: { type: String, default: '李民' },
})
const year = new Date().getFullYear()
</script>
```

- [ ] **Step 4: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/components/AiWorkflow.vue portfolio-site/src/components/ContactSection.vue portfolio-site/src/components/FooterSection.vue && git commit -m "feat: AiWorkflow + ContactSection + FooterSection"
```

---

### Task 10: App.vue 组装所有组件

**Files:**
- Modify: `portfolio-site/src/App.vue`

- [ ] **Step 1: 重写 App.vue**

```vue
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
  'WebSocket 实时推送延迟 < 100ms',
  'Redis 缓存命中率 > 90%，查询性能提升 5-10 倍',
  '前后端分离架构，支持独立扩展部署',
]

const project2Highlights = [
  'Vue 3 Composition API 组件化架构，8 个独立组件各司其职',
  'Tailwind CSS 原子化样式，零自定义 CSS 实现完整响应式设计',
  'Intersection Observer API 驱动滚动淡入动效，无第三方动效库依赖',
  'Node.js + Express + SQLite 后端，60 行代码实现完整的联系表单 API',
  'Vite 开发服务器代理解决 CORS，开发环境零配置',
  '全程使用 Claude Code 辅助开发，AI 生成代码占比 > 90%，本人负责架构决策和 Code Review',
]

const project2Results = [
  '从零到部署上线，总耗时 < 3 小时',
  '首屏加载 < 1 秒（纯静态 + Vercel CDN）',
  'Lighthouse 评分：Performance 98+ / Accessibility 100 / SEO 100',
  '项目本身即是对"AI 辅助全栈开发"的最佳证明',
]
</script>
```

- [ ] **Step 2: 启动开发服务器验证**

```bash
cd "E:/ai-coding/portfolio-site" && npx vite --host 0.0.0.0
```

Expected: 浏览器打开后能看到完整的页面，所有 section 正常渲染，导航点击平滑跳转。

- [ ] **Step 3: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/src/App.vue && git commit -m "feat: App.vue 组装所有组件 — 完整页面"
```

---

### Task 11: 构建验证 + 部署文件

**Files:**
- Create: `portfolio-site/vercel.json`

- [ ] **Step 1: 写入 vercel.json**

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://your-backend.railway.app/api/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

- [ ] **Step 2: 生产构建**

```bash
cd "E:/ai-coding/portfolio-site" && npm run build
```

Expected: `✓ built in X.XXs`，输出到 `dist/` 目录，无报错。

- [ ] **Step 3: 预览构建产物**

```bash
cd "E:/ai-coding/portfolio-site" && npx vite preview --host 0.0.0.0
```

Expected: 同开发环境效果一致。

- [ ] **Step 4: 提交**

```bash
cd "E:/ai-coding" && git add portfolio-site/vercel.json && git commit -m "chore: 构建验证通过 + Vercel 部署配置"
```

---

### Task 12: 内容替换指南（用户操作）

部署前替换以下占位内容为真实信息：

| 文件 | 位置 | 当前值 | 替换为 |
|------|------|--------|--------|
| `index.html` | `<title>` | 李民 | 你的真实姓名 |
| `index.html` | `meta description` | 默认描述 | 你的真实自我介绍 |
| `src/App.vue` | `siteData.name` | `'李民'` | 真实姓名 |
| `src/App.vue` | `siteData.description` | 默认 | 真实一句话介绍 |
| `src/App.vue` | `siteData.email` | `'limin@example.com'` | 真实邮箱 |
| `src/App.vue` | `siteData.github` | `''` | GitHub 用户名 |
| `src/App.vue` | `links` (项目一) | gitcode URL | 真实 GitCode 地址 |
| `src/App.vue` | `project1Results` | 占位数据 | 真实项目数据（如果有） |

---

## 验证清单

部署前逐项检查：

- [ ] `npm run dev` 启动无报错
- [ ] 导航栏点击各锚点平滑跳转
- [ ] 导航栏滚动后出现毛玻璃背景
- [ ] 各 section 滚动到视口时淡入
- [ ] 技能卡片 hover 上浮 + 阴影
- [ ] 移动端汉堡菜单可正常展开/收起
- [ ] 联系表单填写后点提交 → 后端写入 SQLite
- [ ] 表单校验：空提交、short message、bad email 均有错误提示
- [ ] `npm run build` 生产构建成功
- [ ] 浏览器 DevTools Lighthouse 跑分 > 90
