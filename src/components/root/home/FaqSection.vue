<script lang="ts" setup>
import { ref } from 'vue'
import FaqItem from '../common/FaqItem.vue'
import { faqItems } from '../../../utils/faqItems'

const activeIndex = ref<number | null>(null)

const handleToggle = (index: number) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<template>
  <section class="w-full sec-margin">
    <div class="w-11/12 max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
      <!-- Section Title using base h3 tag style -->
      <h3 class="text-center text-foreground">
        Frequently Asked Questions
      </h3>

      <!-- Responsive Grid for 2-column FAQ layout -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <FaqItem v-for="(faq, index) in faqItems" :key="index" :question="faq.question" :answer="faq.answer"
          :is-open="activeIndex === index" @toggle="handleToggle(index)" />
      </div>
    </div>
  </section>
</template>
