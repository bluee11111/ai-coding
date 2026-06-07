<template>
  <section id="ai-workflow" class="py-24 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="reveal mb-12">
        <p class="text-sm font-medium text-primary-600 tracking-wide mb-2">AI 协作</p>
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">我如何借助 AI 实现全栈开发</h2>
        <p class="text-gray-500 max-w-2xl">
          以后端能力为根基，AI 工具补齐前端和 DevOps 短板。以下是我在本次作品集网站开发中的真实协作流程。
        </p>
      </div>

      <div class="space-y-8">
        <div
          v-for="(step, i) in workflowSteps"
          :key="i"
          class="reveal flex flex-col sm:flex-row gap-6 bg-gray-50 border border-gray-100 rounded-lg p-6 hover:shadow-sm transition-shadow"
        >
          <div class="flex-shrink-0">
            <div class="w-12 h-12 bg-primary-600 text-white rounded-lg flex items-center justify-center text-lg font-bold">
              {{ i + 1 }}
            </div>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              {{ step.title }}
              <span class="text-sm font-normal text-primary-600 ml-2">{{ step.aiNote }}</span>
            </h3>
            <p class="text-gray-600 leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  workflowSteps: {
    type: Array,
    default: () => [
      {
        title: '需求分析与架构设计',
        aiNote: 'AI 主导 + 我决策',
        description: '我向 Claude Code 描述网站目标、技术偏好和约束条件。AI 提出 3 种视觉风格和架构方案，我从中选择「专业稳重」方向并确认单页滚动架构。',
      },
      {
        title: '项目脚手架搭建',
        aiNote: 'AI 执行 + 我验证',
        description: 'AI 完成 Vite + Vue 3 + Tailwind CSS 的完整项目初始化，包括所有配置文件的写入和依赖安装。我确认项目能正常启动。',
      },
      {
        title: '组件逐段实现',
        aiNote: 'AI 编码 + 我 Review',
        description: '按照"一次一个组件"的节奏推进：导航栏 → Hero → 关于 → 技能 → 项目展示 → AI 协作 → 联系表单。AI 生成代码，我审查风格一致性和内容准确性。',
      },
      {
        title: '后端 API 开发',
        aiNote: 'AI 编码 + 我验证',
        description: '对于我熟悉的 Java 后端领域，我验收了 AI 用 Node.js + Express 写出的联系表单 API，包括输入校验、SQLite 存储和错误处理。不到 60 行代码实现完整功能。',
      },
      {
        title: '部署上线',
        aiNote: 'AI 指导 + 我操作',
        description: 'AI 指导我将前端部署到 Vercel、后端部署到 Railway，配置 CORS 和代理转发。全过程从零到可访问，在 2-3 小时内完成。',
      },
    ],
  },
})
</script>
