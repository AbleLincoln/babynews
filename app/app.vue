<template>
  <NuxtPage />
</template>

<script setup>
useHead({
  link: [{ rel: 'manifest', href: '/manifest.json' }],
  meta: [{ name: 'theme-color', content: '#ffffff' }],
})

onMounted(() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => console.log('SW registered:', reg))
      .catch((err) => console.log('SW registration failed:', err))
  }
})
</script>
