<template>
  <section id="about" class="py-28 sm:py-32 bg-neutral-50 relative overflow-hidden">
    <!-- 背景图案 -->
    <div class="absolute inset-0 bg-grid pointer-events-none opacity-60" />

    <div class="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <!-- 标题 -->
      <div class="reveal max-w-2xl mb-16">
        <p class="text-xs font-semibold text-brand-600 tracking-[0.2em] uppercase mb-4">About</p>
        <h2 class="font-display text-4xl sm:text-5xl text-neutral-900 tracking-tight leading-tight">
          {{ title }}
        </h2>
      </div>

      <div class="grid lg:grid-cols-5 gap-16">
        <!-- 文字 -->
        <div class="lg:col-span-3 space-y-6 reveal" style="animation-delay: 100ms">
          <div class="space-y-5">
            <p
              v-for="(p, i) in paragraphs"
              :key="i"
              class="text-base sm:text-lg text-neutral-600 leading-relaxed"
            >
              {{ p }}
            </p>
          </div>
          <div class="divider-gradient mt-8" />
        </div>

        <!-- 数据指标 -->
        <div class="lg:col-span-2 grid grid-cols-2 gap-4 reveal" style="animation-delay: 200ms">
          <div
            v-for="(stat, idx) in stats"
            :key="stat.label"
            class="group bg-white border border-neutral-100 rounded-xl p-6 text-center card-glow"
            :style="{ animationDelay: `${250 + idx * 75}ms` }"
          >
            <div class="font-display text-3xl sm:text-4xl text-brand-700 mb-2 tracking-tight">
              {{ stat.value }}
            </div>
            <div class="text-xs sm:text-sm text-neutral-400 font-medium tracking-wide">
              {{ stat.label }}
            </div>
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
