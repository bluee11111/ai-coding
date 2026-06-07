<template>
  <section :id="id" class="py-28 sm:py-32 relative overflow-hidden" :class="bgGray ? 'bg-neutral-50' : 'bg-white'">
    <div class="absolute inset-0 bg-grid pointer-events-none" :class="bgGray ? 'opacity-60' : ''" />

    <div class="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <!-- 标题 -->
      <div class="reveal max-w-2xl mb-14">
        <p class="text-xs font-semibold text-brand-600 tracking-[0.2em] uppercase mb-4">{{ tag }}</p>
        <h2 class="font-display text-4xl sm:text-5xl text-neutral-900 tracking-tight leading-tight mb-4">
          {{ title }}
        </h2>
        <p class="text-sm text-neutral-400 font-mono tracking-tight">{{ stack }}</p>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <!-- 左栏 -->
        <div class="lg:col-span-2 space-y-8">
          <!-- 概述 -->
          <div class="reveal bg-white border border-neutral-100 rounded-xl p-7 card-glow" style="animation-delay: 100ms">
            <h3 class="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-4">项目概述</h3>
            <p class="text-neutral-600 leading-relaxed">{{ overview }}</p>
          </div>

          <!-- 架构图 -->
          <div v-if="architecture" class="reveal bg-white border border-neutral-100 rounded-xl p-7 card-glow overflow-hidden" style="animation-delay: 150ms">
            <h3 class="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-4">系统架构</h3>
            <pre class="text-xs sm:text-sm text-neutral-600 leading-relaxed font-mono bg-neutral-50 rounded-lg p-5 overflow-x-auto border border-neutral-100">{{ architecture }}</pre>
          </div>

          <!-- 技术亮点 -->
          <div class="reveal bg-white border border-neutral-100 rounded-xl p-7 card-glow" style="animation-delay: 200ms">
            <h3 class="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-5">技术亮点</h3>
            <div class="space-y-4">
              <div v-for="(point, i) in highlights" :key="i" class="flex items-start gap-4 group">
                <span class="flex-shrink-0 w-7 h-7 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center text-xs font-bold group-hover:bg-brand-100 transition-colors">
                  {{ i + 1 }}
                </span>
                <span class="text-neutral-600 pt-0.5 leading-relaxed">{{ point }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右栏 -->
        <div class="space-y-6 reveal" style="animation-delay: 250ms">
          <!-- 成果 -->
          <div v-if="results && results.length" class="bg-white border border-neutral-100 rounded-xl p-7 card-glow">
            <h3 class="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-4">关键成果</h3>
            <div class="space-y-3">
              <div v-for="r in results" :key="r" class="flex items-start gap-3 text-sm text-neutral-600">
                <span class="w-1.5 h-1.5 bg-brand-400 rounded-full flex-shrink-0 mt-2" />
                <span>{{ r }}</span>
              </div>
            </div>
          </div>

          <!-- 链接 -->
          <div v-if="links && links.length" class="bg-white border border-neutral-100 rounded-xl p-7 card-glow">
            <h3 class="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-4">项目链接</h3>
            <div class="space-y-3">
              <a
                v-for="link in links"
                :key="link.url"
                :href="link.url"
                target="_blank"
                rel="noopener"
                class="flex items-center gap-3 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors group"
              >
                <span class="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </span>
                {{ link.label }}
              </a>
            </div>
          </div>

          <!-- AI 构建标记 -->
          <div v-if="aiBuilt" class="bg-brand-50/50 border border-brand-100 rounded-xl p-7">
            <p class="text-sm text-brand-700 font-medium leading-relaxed">
              🤖 本项目全程使用 Claude Code 辅助开发。前端代码 100% 由 AI 生成，我负责架构决策与 Code Review。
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
