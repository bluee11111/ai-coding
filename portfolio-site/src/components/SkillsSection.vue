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
