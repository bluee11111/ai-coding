import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollSpy(sectionIds) {
  const activeSection = ref(sectionIds[0] || '')

  let cleanup = null

  onMounted(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollPos) {
          activeSection.value = sectionIds[i]
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    cleanup = () => window.removeEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    if (cleanup) cleanup()
  })

  return { activeSection }
}
