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
