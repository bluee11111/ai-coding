<template>
  <footer class="py-12 bg-neutral-900 text-neutral-400">
    <div class="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm">
          © {{ year }} <span class="font-display italic text-neutral-300">{{ name }}</span>
        </p>
        <p class="text-xs tracking-wide">
          Built with <span class="text-neutral-300">Vue 3</span> + <span class="text-neutral-300">Tailwind CSS</span> + <span class="text-neutral-300">Claude Code</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  name: { type: String, default: '李民' },
})
const year = new Date().getFullYear()
</script>
