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
