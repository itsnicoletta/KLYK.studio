<script setup>
import { ACCOUNT_URL, supportLink } from '../data/camelotFloor.js'
</script>

<template>
  <footer class="border-t border-[#DCD6C9] px-5 py-6 text-center text-sm text-[#5F5A50] [--color-text-secondary:#5F5A50]">
    Camelot Floor · © 2026 Nicoletta Pelosi (NPF)
    · <a href="/camelot-floor/terms" class="underline">Terms</a>
    · <a href="/camelot-floor/privacy" class="underline">Privacy</a>
    · <a :href="ACCOUNT_URL" class="underline">Manage subscription</a>
    · <a :href="supportLink" class="underline">Support</a>
  </footer>
</template>
