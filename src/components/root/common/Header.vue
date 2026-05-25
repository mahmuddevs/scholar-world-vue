<script setup lang="ts">
import { ref, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { PhList, PhMoon, PhSun } from '@phosphor-icons/vue';
import Logo from '@/components/Logo.vue';
import MobileMenu from './MobileMenu.vue';
import UserDropdown from './UserDropdown.vue';
import { menuItems } from '@/utils/menu-items';
import { useThemeStore } from '@/stores/theme';
import { useAuthStore } from '@/stores/auth';

const mobileMenuOpen = ref(false);

const themeStore = useThemeStore();
const authStore = useAuthStore();

const isDark = computed(() => themeStore.activeTheme === 'dark');
const { user } = storeToRefs(authStore);

const toggleTheme = () => {
  themeStore.toggle();
};
</script>

<template>
  <header class="sticky top-0 z-50 shadow-lg bg-gray-600 border-b border-border">
    <nav class="cont">
      <div class="flex justify-between items-center h-16">
        <!-- Logo (Left) -->
        <div class="shrink-0">
          <Logo />
        </div>

        <!-- Desktop Navigation + Theme Toggle (Right) -->
        <div class="hidden md:flex items-center gap-6">
          <ul class="flex items-center gap-6">
            <li v-for="item in menuItems.filter(item => !item.isButton && !(user && item.path === '/auth/login'))"
              :key="item.path">
              <router-link :to="item.path" class="text-foreground hover:opacity-70 transition font-medium">
                {{ item.label }}
              </router-link>
            </li>
            <li v-if="!user">
              <router-link :to="menuItems.find(item => item.isButton)?.path || '/register'"
                class="text-white! font-medium px-4 py-2 rounded-lg transition hover:opacity-90"
                style="background-color: var(--primary);">
                {{menuItems.find(item => item.isButton)?.label}}
              </router-link>
            </li>
          </ul>

          <!-- Desktop User Avatar (Only if Logged In) -->
          <UserDropdown />

          <!-- Desktop Theme Toggle -->
          <button @click="toggleTheme"
            class="relative z-50 inline-flex items-center justify-center p-2 rounded-md text-foreground border border-border hover:bg-foreground/5 hover:opacity-70 focus:outline-none transition"
            aria-label="Toggle theme">
            <PhMoon v-if="!isDark" :size="20" weight="bold" />
            <PhSun v-else :size="20" weight="bold" />
          </button>
        </div>

        <!-- Mobile Actions -->
        <div class="md:hidden flex items-center space-x-2">
          <!-- Mobile Theme Toggle -->
          <button @click="toggleTheme"
            class="relative z-50 inline-flex items-center justify-center p-2 rounded-md text-foreground border border-border hover:bg-foreground/5 hover:opacity-70 focus:outline-none transition"
            aria-label="Toggle theme">
            <PhMoon v-if="!isDark" :size="20" weight="bold" />
            <PhSun v-else :size="20" weight="bold" />
          </button>

          <!-- Mobile User Avatar (Only if Logged In) -->
          <UserDropdown />

          <!-- Mobile Menu Button -->
          <button @click="mobileMenuOpen = !mobileMenuOpen"
            class="relative z-50 inline-flex items-center justify-center p-2 rounded-md text-foreground hover:opacity-70 focus:outline-none transition"
            aria-expanded="false">
            <span class="sr-only">Open main menu</span>
            <PhList :size="24" weight="bold" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu Component -->
    <MobileMenu :isOpen="mobileMenuOpen" @close="mobileMenuOpen = false" />
  </header>
</template>
