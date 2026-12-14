<script setup>
const route = useRoute()

if (import.meta.client) {
  watch(() => route.meta.locale, (locale) => {
    try {
      localStorage.setItem('klyk-locale', locale || 'it')
    } catch {
      // Navigation works even when browser storage is unavailable.
    }
  }, { immediate: true })
}
</script>

<template>
  <NuxtPage :page-key="route => route.path" />
</template>
