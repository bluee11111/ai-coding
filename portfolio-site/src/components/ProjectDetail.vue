<template>
  <section :id="id" class="py-24" :class="bgGray ? 'bg-gray-50' : 'bg-white'">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 标记区 -->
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

        <!-- 右侧：成果 + 链接 -->
        <div class="space-y-6 reveal">
          <div class="bg-white border border-gray-100 rounded-lg p-6" v-if="results && results.length">
            <h3 class="font-semibold text-gray-900 mb-4">📊 成果</h3>
            <ul class="space-y-2">
              <li v-for="r in results" :key="r" class="text-sm text-gray-600 flex items-center gap-2">
                <span class="w-1.5 h-1.5 bg-primary-400 rounded-full flex-shrink-0"></span>
                {{ r }}
              </li>
            </ul>
          </div>

          <div class="bg-white border border-gray-100 rounded-lg p-6" v-if="links && links.length">
            <h3 class="font-semibold text-gray-900 mb-4">🔗 链接</h3>
            <div class="space-y-3">
              <a
                v-for="link in links"
                :key="link.url"
                :href="link.url"
                target="_blank"
                rel="noopener"
                class="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {{ link.label }}
              </a>
            </div>
          </div>

          <!-- AI 标记 -->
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
