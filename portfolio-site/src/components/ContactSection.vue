<template>
  <section id="contact" class="py-28 sm:py-32 bg-neutral-50 relative overflow-hidden">
    <div class="absolute inset-0 bg-grid pointer-events-none opacity-60" />

    <div class="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <div class="reveal max-w-2xl mb-16">
        <p class="text-xs font-semibold text-brand-600 tracking-[0.2em] uppercase mb-4">Contact</p>
        <h2 class="font-display text-4xl sm:text-5xl text-neutral-900 tracking-tight leading-tight">
          与我取得联系
        </h2>
      </div>

      <div class="grid md:grid-cols-2 gap-12 lg:gap-20">
        <!-- 联系信息 -->
        <div class="reveal space-y-8" style="animation-delay: 100ms">
          <p class="text-neutral-600 leading-relaxed text-lg">
            如果你对我的项目感兴趣，或者有合适的工作机会，欢迎通过以下方式联系我。
          </p>
          <div class="space-y-5">
            <a
              :href="'mailto:' + email"
              class="flex items-center gap-4 text-neutral-700 hover:text-brand-600 transition-colors group"
            >
              <span class="w-10 h-10 bg-white border border-neutral-200 rounded-xl flex items-center justify-center group-hover:border-brand-200 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <span class="text-sm font-medium">{{ email }}</span>
            </a>
            <a
              v-if="github"
              :href="'https://github.com/' + github"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-4 text-neutral-700 hover:text-brand-600 transition-colors group"
            >
              <span class="w-10 h-10 bg-white border border-neutral-200 rounded-xl flex items-center justify-center group-hover:border-brand-200 transition-colors">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </span>
              <span class="text-sm font-medium">{{ github }}</span>
            </a>
          </div>

          <div class="divider-gradient mt-6" />
        </div>

        <!-- 表单 -->
        <div class="reveal bg-white border border-neutral-100 rounded-xl p-7 card-glow" style="animation-delay: 200ms">
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div>
              <label class="block text-sm font-medium text-neutral-700 mb-1.5">姓名</label>
              <input
                v-model="form.name"
                type="text"
                required
                minlength="2"
                maxlength="50"
                class="input-glow w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 outline-none transition-all duration-200 focus:bg-white focus:border-brand-400"
                placeholder="你的名字"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-neutral-700 mb-1.5">邮箱</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="input-glow w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 outline-none transition-all duration-200 focus:bg-white focus:border-brand-400"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-neutral-700 mb-1.5">消息</label>
              <textarea
                v-model="form.message"
                required
                minlength="10"
                maxlength="1000"
                rows="4"
                class="input-glow w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 outline-none transition-all duration-200 focus:bg-white focus:border-brand-400 resize-none"
                placeholder="至少 10 个字..."
              ></textarea>
            </div>
            <button
              type="submit"
              :disabled="submitting"
              class="w-full py-3.5 bg-brand-700 text-white text-sm font-semibold rounded-lg hover:bg-brand-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md active:scale-[0.99]"
            >
              {{ submitting ? '发送中...' : '发送消息' }}
            </button>
            <Transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 -translate-y-1"
              enter-to-class="opacity-100 translate-y-0"
            >
              <p
                v-if="resultMessage"
                class="text-sm text-center font-medium"
                :class="resultError ? 'text-red-500' : 'text-emerald-600'"
              >
                {{ resultMessage }}
              </p>
            </Transition>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

defineProps({
  email: { type: String, default: 'limin@example.com' },
  github: { type: String, default: '' },
})

const form = reactive({ name: '', email: '', message: '' })
const submitting = ref(false)
const resultMessage = ref('')
const resultError = ref(false)

async function handleSubmit() {
  submitting.value = true
  resultMessage.value = ''
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    if (!res.ok) {
      resultError.value = true
      resultMessage.value = data.error || '发送失败'
    } else {
      resultError.value = false
      resultMessage.value = '消息已发送，感谢联系！'
      form.name = ''
      form.email = ''
      form.message = ''
    }
  } catch {
    resultError.value = true
    resultMessage.value = '网络错误，请稍后重试'
  } finally {
    submitting.value = false
  }
}
</script>
