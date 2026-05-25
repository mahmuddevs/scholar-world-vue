<script lang="ts" setup>
import { ref } from 'vue'
import Swal from 'sweetalert2'

const email = ref('')
const isSubmitting = ref(false)

// Configure SweetAlert2 Toast
const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer)
    toast.addEventListener('mouseleave', Swal.resumeTimer)
  }
})

const handleSubscribe = async () => {
  if (!email.value) return

  isSubmitting.value = true

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    // Trigger Success Toast
    Toast.fire({
      icon: 'success',
      title: 'Subscribed successfully!',
      background: 'var(--card)',
      color: 'var(--foreground)'
    })
    
    email.value = ''
  } catch (error) {
    // Trigger Error Toast
    Toast.fire({
      icon: 'error',
      title: 'Subscription failed. Please try again.',
      background: 'var(--card)',
      color: 'var(--foreground)'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section
    class="bg-primary/8 dark:bg-card/45 sec-padding flex flex-col items-center justify-center text-center transition-colors duration-300">
    <div class="w-11/12 max-w-2xl mx-auto flex flex-col items-center @container gap-6">
      <!-- Title -->
      <h3>
        Stay Updated!
      </h3>

      <!-- Subtitle -->
      <p class="max-w-lg">
        Subscribe to our newsletter and never miss out on the latest updates and exclusive offers.
      </p>

      <!-- Subscription Form -->
      <form @submit.prevent="handleSubscribe"
        class="w-full max-w-md flex flex-col @xs:flex-row gap-3 items-center justify-center">
        <div class="relative w-full @xs:flex-1">
          <input v-model="email" type="email" placeholder="Enter your email" required
            class="w-full h-11 px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-foreground/45 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-all duration-300 shadow-sm" />
        </div>
        <button type="submit" :disabled="isSubmitting"
          class="w-full @xs:w-auto h-11 px-6 bg-primary hover:bg-accent text-white font-semibold rounded-lg transition-all duration-300 active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center min-w-30 text-sm border-none">
          <span v-if="isSubmitting"
            class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          <span v-else>Subscribe</span>
        </button>
      </form>
    </div>
  </section>
</template>
