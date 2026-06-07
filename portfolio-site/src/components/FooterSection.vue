<template>
  <footer class="py-8 bg-white border-t border-gray-100">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p class="text-sm text-gray-400">
        © {{ year }} {{ name }}. Built with Vue 3 + Tailwind CSS + Claude Code.
      </p>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  name: { type: String, default: '李民' },
})
const year = new Date().getFullYear()
</script>
