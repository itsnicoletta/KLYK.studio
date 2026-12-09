<script setup>
import { supportLink } from '../data/camelotFloor.js'
</script>

<template>
  <footer class="border-t border-[#DCD6C9] px-5 py-6 text-center text-sm text-[#5F5A50] [--color-text-secondary:#5F5A50]">
    Camelot Floor · by NPF · Beta ·
    <a v-if="supportLink" :href="supportLink" class="underline">Support</a>
    <span v-else>Support</span>
    · <a href="/camelot-floor/privacy" class="underline">Privacy</a>
  </footer>
</template>
