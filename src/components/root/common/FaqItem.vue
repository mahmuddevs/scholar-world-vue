<script lang="ts" setup>
import { PhCaretDown } from '@phosphor-icons/vue'

defineProps<{
  question: string
  answer: string
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle'): void
}>()
</script>

<template>
  <div class="w-full border-b border-border/50 pb-5 pt-3 transition-colors duration-300 bg-transparent">
    <!-- Header Trigger Button -->
    <button @click="emit('toggle')" type="button"
      class="w-full flex items-center justify-between text-left py-2 font-semibold text-foreground hover:text-primary transition-colors focus:outline-none cursor-pointer"
      :aria-expanded="isOpen">
      <span class="text-base md:text-lg leading-snug pr-4 transition-colors duration-300"
        :class="{ 'text-primary': isOpen }">
        {{ question }}
      </span>

      <!-- Chevron Icon -->
      <PhCaretDown :size="24" class="shrink-0 text-foreground/50 transition-all duration-300"
        :class="{ 'rotate-180 text-primary': isOpen }" />
    </button>

    <!-- Smooth Height Transition Body -->
    <div class="grid transition-all duration-300 ease-in-out"
      :class="isOpen ? 'grid-rows-[1fr] opacity-100 pt-2' : 'grid-rows-[0fr] opacity-0 pt-0'">
      <div class="overflow-hidden">
        <p class="text-foreground/70 text-sm md:text-base leading-relaxed">
          {{ answer }}
        </p>
      </div>
    </div>
  </div>
</template>
