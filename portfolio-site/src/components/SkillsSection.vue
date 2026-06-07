<template>
  <section id="skills" class="py-28 sm:py-32 bg-white relative overflow-hidden">
    <div class="absolute inset-0 bg-grid pointer-events-none" />

    <div class="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <div class="reveal max-w-2xl mb-16">
        <p class="text-xs font-semibold text-brand-600 tracking-[0.2em] uppercase mb-4">Skills</p>
        <h2 class="font-display text-4xl sm:text-5xl text-neutral-900 tracking-tight leading-tight">
          技术能力
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(group, idx) in skillGroups"
          :key="group.category"
          class="reveal group bg-white border border-neutral-100 rounded-xl p-7 card-glow"
          :style="{ animationDelay: `${idx * 100}ms` }"
        >
          <!-- 图标区 -->
          <div class="w-11 h-11 bg-brand-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-brand-100 transition-colors">
            <span class="text-brand-600 text-lg">{{ group.icon }}</span>
          </div>

          <!-- 分类名 -->
          <h3 class="font-semibold text-neutral-800 mb-3.5 text-base">
            {{ group.category }}
          </h3>

          <!-- 标签 -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in group.skills"
              :key="skill"
              class="inline-block px-2.5 py-1 bg-neutral-50 text-neutral-500 text-xs font-medium rounded-md border border-neutral-100 group-hover:border-brand-100 transition-colors"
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
        icon: '◈',
        skills: ['Java', 'Spring Boot', 'MyBatis', 'JWT', 'RESTful API', '微服务'],
      },
      {
        category: '前端',
        icon: '◇',
        skills: ['Vue 3', 'Vite', 'Tailwind CSS', 'JavaScript', '响应式设计'],
      },
      {
        category: '数据 / 中间件',
        icon: '▣',
        skills: ['MySQL', 'Redis', 'SQLite', 'MyBatis-Plus', '连接池优化'],
      },
      {
        category: '工具 / 部署',
        icon: '◎',
        skills: ['Git', 'Vercel', 'Railway', 'Claude Code', 'Linux', 'Docker'],
      },
    ],
  },
})
</script>
