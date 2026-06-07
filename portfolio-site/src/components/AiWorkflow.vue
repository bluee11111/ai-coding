<template>
  <section id="ai-workflow" class="py-28 sm:py-32 bg-white relative overflow-hidden">
    <div class="absolute inset-0 bg-grid pointer-events-none" />

    <div class="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <div class="reveal max-w-2xl mb-16">
        <p class="text-xs font-semibold text-brand-600 tracking-[0.2em] uppercase mb-4">AI Workflow</p>
        <h2 class="font-display text-4xl sm:text-5xl text-neutral-900 tracking-tight leading-tight mb-4">
          我如何借助 AI 实现全栈开发
        </h2>
        <p class="text-neutral-500 text-lg leading-relaxed">
          以后端能力为根基，AI 工具补齐前端和 DevOps 短板。以下是我在本次作品集网站开发中的真实协作流程。
        </p>
      </div>

      <!-- 时间线 -->
      <div class="relative">
        <!-- 垂直连接线 -->
        <div class="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-200 via-brand-100 to-transparent hidden sm:block" />

        <div class="space-y-6">
          <div
            v-for="(step, i) in workflowSteps"
            :key="i"
            class="reveal relative flex flex-col sm:flex-row gap-5 sm:gap-8"
            :style="{ animationDelay: `${i * 120}ms` }"
          >
            <!-- 时间线节点 -->
            <div class="hidden sm:flex flex-shrink-0 relative z-10">
              <div class="w-12 h-12 bg-white border-2 border-brand-200 rounded-xl flex items-center justify-center font-display text-brand-600 text-lg shadow-sm">
                {{ i + 1 }}
              </div>
            </div>

            <!-- 移动端数字 -->
            <div class="sm:hidden flex-shrink-0">
              <div class="w-10 h-10 bg-brand-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                {{ i + 1 }}
              </div>
            </div>

            <!-- 内容卡片 -->
            <div class="flex-1 bg-neutral-50 border border-neutral-100 rounded-xl p-6 card-glow">
              <h3 class="text-base font-semibold text-neutral-800 mb-1.5">
                {{ step.title }}
              </h3>
              <span class="inline-block text-xs font-medium text-brand-500 bg-brand-50 px-2 py-0.5 rounded-md mb-3">
                {{ step.aiNote }}
              </span>
              <p class="text-neutral-600 text-sm leading-relaxed">{{ step.description }}</p>
            </div>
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
