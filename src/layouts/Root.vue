<script setup lang="ts">
import Header from '@/components/root/common/Header.vue';
import Footer from '@/components/root/common/Footer.vue';
</script>

<template>
  <div class="flex flex-col min-h-screen bg-background">
    <Header />
    <main class="grow">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<style scoped></style>
