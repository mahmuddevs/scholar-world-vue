<script setup lang="ts">
import Newsletter from '../components/root/home/Newsletter.vue'
import FaqSection from '../components/root/home/FaqSection.vue'
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Rest of the Home Page contents would go here -->
    <main class="w-full">
      <!-- FAQ Section -->
      <FaqSection />

      <!-- Newsletter Section -->
      <Newsletter />
    </main>
  </div>
</template>
