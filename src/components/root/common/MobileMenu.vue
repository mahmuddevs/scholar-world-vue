<script setup lang="ts">
import { PhX } from '@phosphor-icons/vue';
import { menuItems } from '@/utils/menu-items';
import Logo from '@/components/Logo.vue';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  close: [void];
}>();


const handleClose = () => {
  emit('close');
};
</script>

<template>
  <!-- Mobile Menu Backdrop -->
  <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0"
    enter-to-class="opacity-100" leave-active-class="transition ease-in duration-150" leave-from-class="opacity-100"
    leave-to-class="opacity-0">
    <div v-if="isOpen" @click="handleClose" class="fixed inset-0 bg-black/40 bg-opacity-50 z-40 md:hidden" />
  </transition>

  <!-- Mobile Drawer Menu -->
  <transition enter-active-class="transition ease-out duration-300" enter-from-class="-translate-x-full"
    enter-to-class="translate-x-0" leave-active-class="transition ease-in duration-300" leave-from-class="translate-x-0"
    leave-to-class="-translate-x-full">
    <div v-if="isOpen" class="fixed left-0 top-0 h-full w-64 shadow-2xl z-50 md:hidden overflow-y-auto bg-gray-600">
      <!-- Close button -->
      <div class="flex items-center p-4 border-b border-border">
        <Logo />
        <button @click="handleClose"
          class="ml-auto inline-flex items-center justify-center p-2 rounded-md text-foreground hover:opacity-70 transition">
          <PhX :size="24" weight="bold" />
        </button>
      </div>

      <!-- Menu items -->
      <nav class="px-2 pt-2 pb-3 space-y-1">
        <router-link v-for="item in menuItems" :key="item.path" :to="item.path" :class="[
          'flex items-center px-3 py-3 rounded-md text-foreground transition font-medium',
          item.isButton
            ? 'text-white'
            : 'hover:bg-foreground/10'
        ]" :style="item.isButton ? { backgroundColor: 'var(--primary)' } : {}" @click="handleClose">
          <component :is="item.icon" :size="20" class="mr-3" />
          {{ item.label }}
        </router-link>
      </nav>
    </div>
  </transition>
</template>

<style scoped>
/* Smooth transitions for menu items */
a {
  transition: background-color 0.2s ease;
}
</style>
