<template>
  <section id="hero" class="relative min-h-screen flex items-center bg-white overflow-hidden">
    <!-- 装饰几何网格 -->
    <div class="absolute inset-0 bg-grid pointer-events-none" />

    <!-- 右侧点缀：半透明品牌色块 -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-brand-100/50 via-brand-50/30 to-transparent rounded-bl-[120px] pointer-events-none" />
    <div class="absolute bottom-12 left-1/3 w-72 h-72 bg-gradient-to-tr from-brand-50/60 to-transparent rounded-full blur-3xl pointer-events-none" />

    <!-- 左侧垂直装饰线 -->
    <div class="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-brand-200 to-transparent hidden lg:block pointer-events-none" />

    <div class="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 w-full">
      <div class="max-w-3xl">
        <!-- 标签 -->
        <div class="reveal inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 border border-brand-100 rounded-full mb-8">
          <span class="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
          <span class="text-xs font-medium text-brand-700 tracking-wide uppercase">{{ subtitle }}</span>
        </div>

        <!-- 主标题 -->
        <h1 class="reveal font-display text-5xl sm:text-6xl lg:text-7xl text-neutral-900 leading-[1.08] mb-6 tracking-tight" style="animation-delay: 100ms">
          {{ name }}
        </h1>

        <!-- 描述 -->
        <p class="reveal text-lg sm:text-xl text-neutral-500 leading-relaxed max-w-xl mb-10" style="animation-delay: 200ms">
          {{ description }}
        </p>

        <!-- CTA -->
        <div class="reveal flex flex-wrap gap-4" style="animation-delay: 300ms">
          <a
            href="#projects"
            class="group inline-flex items-center gap-2 px-6 py-3.5 bg-brand-700 text-white text-sm font-semibold rounded-lg hover:bg-brand-800 transition-all shadow-sm hover:shadow-md"
          >
            查看项目
            <svg class="w-4 h-4 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a
            href="#contact"
            class="inline-flex items-center px-6 py-3.5 border-2 border-neutral-200 text-neutral-700 text-sm font-semibold rounded-lg hover:border-brand-300 hover:text-brand-700 transition-all"
          >
            联系我
          </a>
        </div>
      </div>

      <!-- 底部滚动指示器 -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-fade-in" style="animation-delay: 800ms">
        <span class="text-xs text-neutral-400 tracking-widest uppercase">Scroll</span>
        <svg class="w-4 h-4 text-neutral-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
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
