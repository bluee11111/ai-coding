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
