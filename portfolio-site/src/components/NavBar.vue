<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="scrolled
      ? 'nav-glass bg-white/85 border-b border-neutral-100'
      : 'bg-transparent'"
  >
    <div class="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <div class="flex items-center justify-between h-[72px]">
        <!-- Logo -->
        <a
          href="#hero"
          class="font-display text-xl text-brand-700 tracking-tight italic hover:text-brand-800 transition-colors"
        >
          {{ name }}
        </a>

        <!-- 桌面导航 -->
        <div class="hidden md:flex items-center gap-1">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="'#' + item.id"
            class="relative px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200"
            :class="activeSection === item.id
              ? 'text-brand-700'
              : 'text-neutral-500 hover:text-neutral-800'"
          >
            {{ item.label }}
            <span
              v-if="activeSection === item.id"
              class="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-brand-500 rounded-full"
            />
          </a>
        </div>

        <!-- 移动端汉堡 -->
        <button
          @click="mobileOpen = !mobileOpen"
          class="md:hidden p-2.5 rounded-lg text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
        >
          <svg v-if="!mobileOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- 移动端菜单 -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileOpen" class="md:hidden pb-6 border-t border-neutral-100 mt-2 pt-4">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="'#' + item.id"
            @click="mobileOpen = false"
            class="block py-3 px-4 text-sm font-medium rounded-lg transition-colors duration-200"
            :class="activeSection === item.id
              ? 'text-brand-700 bg-brand-50'
              : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'"
          >
            {{ item.label }}
          </a>
        </div>
      </Transition>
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
