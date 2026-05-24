<script setup lang="ts">
import { useThemeStore } from '@/stores/theme';

const theme = useThemeStore();
</script>

<template>
  <router-link to="/" class="text-2xl font-bold text-white hover:text-opacity-80 transition">
    ScholarWorld
  </router-link>
</template>

<style scoped>
a {
  color: white;
  transition: all 0.2s ease;
}

a:hover {
  opacity: 0.8;
}
</style>
