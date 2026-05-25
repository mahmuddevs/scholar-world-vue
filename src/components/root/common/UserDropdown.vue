<script setup lang="ts">
import { ref, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2';
import { PhSquaresFour, PhSignOut } from '@phosphor-icons/vue';

const dropdownOpen = ref(false);
const authStore = useAuthStore();
const router = useRouter();

const { user } = storeToRefs(authStore);

const avatarUrl = computed(() => {
  if (user.value?.photoURL) {
    return user.value.photoURL;
  }
  const name = user.value?.displayName || "User";
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff`;
});

const handleLogout = async () => {
  dropdownOpen.value = false;
  try {
    await authStore.logoutUser();
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Logged Out Successfully",
      showConfirmButton: false,
      timer: 1500
    });
    router.push('/');
  } catch (error: any) {
    Swal.fire({
      position: "top-end",
      icon: "error",
      title: error.message || "Logout failed",
      showConfirmButton: false,
      timer: 1500
    });
  }
};
</script>

<template>
  <div v-if="user" class="relative">
    <!-- Avatar Button -->
    <button @click="dropdownOpen = !dropdownOpen"
      class="relative z-50 flex items-center focus:outline-none focus:ring-2 focus:ring-primary rounded-full p-0.5 transition hover:opacity-90 cursor-pointer"
      aria-label="User menu">
      <img :src="avatarUrl" alt="User Avatar"
        class="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover border-2 border-primary/20" />
    </button>

    <!-- Full screen invisible click backdrop for closing dropdown -->
    <div v-if="dropdownOpen" @click="dropdownOpen = false" class="fixed inset-0 z-40 bg-transparent cursor-default" />

    <!-- Dropdown Menu -->
    <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
      <div v-if="dropdownOpen"
        class="absolute right-0 mt-2 w-48 bg-gray-600 text-white rounded-lg shadow-xl border border-white/10 py-1 z-50 animate-fade-in">
        <!-- User email header -->
        <div class="px-4 py-2 border-b border-white/10 text-xs text-white/60 truncate font-medium">
          {{ user?.email }}
        </div>
        <!-- Links -->
        <router-link to="/dashboard" @click="dropdownOpen = false"
          class="flex items-center gap-2 px-4 py-2 text-sm text-white/80 hover:text-primary hover:bg-white/5 transition-colors font-medium">
          <PhSquaresFour :size="18" weight="bold" />
          Dashboard
        </router-link>
        <button @click="handleLogout"
          class="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-danger hover:bg-danger/10 transition-colors font-medium cursor-pointer">
          <PhSignOut :size="18" weight="bold" />
          Logout
        </button>
      </div>
    </transition>
  </div>
</template>
