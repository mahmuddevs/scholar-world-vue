<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { PhX } from '@phosphor-icons/vue';
import { menuItems } from '@/utils/menu-items';
import Logo from '@/components/Logo.vue';
import { useAuthStore } from '@/stores/auth';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  close: [void];
}>();

const authStore = useAuthStore();
const { user } = storeToRefs(authStore);

const handleClose = () => {
  emit('close');
};
</script>

<template>
  <!-- Mobile Menu Backdrop -->
  <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0"
    enter-to-class="opacity-100" leave-active-class="transition ease-in duration-150" leave-from-class="opacity-100"
    leave-to-class="opacity-0">
    <div v-if="isOpen" @click="handleClose" class="fixed inset-0 bg-black/40 bg-opacity-50 z-40 md:hidden"> </div>
  </transition>

  <!-- Mobile Drawer Menu -->
  <transition enter-active-class="transition ease-out duration-300" enter-from-class="-translate-x-full"
    enter-to-class="translate-x-0" leave-active-class="transition ease-in duration-300" leave-from-class="translate-x-0"
    leave-to-class="-translate-x-full">
    <div v-if="isOpen" class="fixed left-0 top-0 h-full w-64 shadow-2xl z-50 md:hidden flex flex-col bg-gray-600">
      <!-- Close button -->
      <div class="flex items-center p-4 border-b border-border shrink-0">
        <Logo />
        <button @click="handleClose"
          class="ml-auto inline-flex items-center justify-center p-2 rounded-md text-foreground border border-border hover:bg-foreground/5 hover:opacity-70 transition">
          <PhX :size="24" weight="bold" />
        </button>
      </div>

      <!-- Menu items -->
      <div class="flex-1 overflow-y-auto p-2">
        <nav class="space-y-1">
          <router-link
            v-for="item in menuItems.filter(item => item.path !== '/auth/login' && item.path !== '/auth/register')"
            :key="item.path" :to="item.path"
            class="flex items-center px-3 py-3 rounded-md text-foreground hover:bg-foreground/10 transition font-medium"
            @click="handleClose">
            <component :is="item.icon" :size="20" class="mr-3" />
            {{ item.label }}
          </router-link>
        </nav>
      </div>

      <!-- Auth buttons at the bottom in one row -->
      <div v-if="!user" class="p-4 border-t border-border flex gap-2 shrink-0">
        <router-link
          to="/auth/login"
          class="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-lg border border-border text-white hover:bg-white/10 transition font-medium text-sm text-center"
          @click="handleClose">
          Login
        </router-link>
        <router-link
          to="/auth/register"
          class="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-white hover:opacity-90 transition font-medium text-sm text-center"
          style="background-color: var(--primary);"
          @click="handleClose">
          Register
        </router-link>
      </div>
    </div>
  </transition>
</template>