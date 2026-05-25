<script lang="ts" setup>
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { PhEye, PhEyeSlash } from '@phosphor-icons/vue';
import loginImg from "@/assets/login.png"
import { loginSchema } from '@/schemas/authSchema';
import { treeifyError } from 'zod';
import { useAuthStore } from '@/stores/auth';
import Swal from 'sweetalert2';

const router = useRouter();
const showPassword = ref(false);
const formData = ref({
  email: "",
  password: "",
});

const formErrors = ref({
  email: "",
  password: "",
});

const { loginUser, userLoading, signinWithGoogle } = useAuthStore()


const fillCredentials = (role: 'moderator' | 'admin') => {
  if (role === 'moderator') {
    formData.value.email = 'moderator@sw.com';
    formData.value.password = 'Call@911';
  } else if (role === 'admin') {
    formData.value.email = 'admin@sw.com';
    formData.value.password = 'Call@911';
  }
};

const handleLogin = () => {
  const validationResult = loginSchema.safeParse(formData.value);

  formErrors.value = {
    email: "",
    password: ""
  };

  if (!validationResult.success) {
    const fieldErrors = treeifyError(validationResult.error).properties;
    formErrors.value.email = fieldErrors?.email?.errors?.[0] || "";
    formErrors.value.password = fieldErrors?.password?.errors?.[0] || "";
    return;
  }

  loginUser(formData.value.email, formData.value.password)
    .then(res => {
      if (res.user) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Welcome Back",
          showConfirmButton: false,
          timer: 1500
        });
        router.push("/");
      }
    }).catch((err) => {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: `${err.message}`,
        showConfirmButton: false,
        timer: 1500
      });
    })

};

const handleSigninWithGoogle = () => {
  signinWithGoogle()
    .then(res => {
      if (res.user) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Welcome Back",
          showConfirmButton: false,
          timer: 1500
        });
        router.push("/");
      }
    }).catch((err) => {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: `${err.message}`,
        showConfirmButton: false,
        timer: 1500
      });
    })
}

</script>

<template>
  <div
    class="min-h-screen w-full flex items-center justify-center bg-background p-4 sm:p-6 transition-colors duration-300">
    <!-- Main Card Container -->
    <div
      class="flex flex-col md:flex-row w-full max-w-4xl bg-card text-card-foreground rounded-2xl shadow-xl overflow-hidden border border-border transition-colors duration-300 animate-slide-in">

      <!-- Left Panel: Illustration -->
      <div
        class="max-md:hidden w-full md:w-1/2 bg-foreground/5 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border/50 transition-colors duration-300">
        <div class="max-w-xs sm:max-w-sm flex items-center justify-center">
          <img :src="loginImg" alt="Login Illustration"
            class="w-full h-auto object-contain select-none animate-fade-in" />
        </div>
      </div>

      <!-- Right Panel: Form -->
      <div class="w-full md:w-1/2 py-8 px-4 sm:p-10 flex flex-col justify-center space-y-4">
        <!-- Title -->
        <h5 class="text-3xl!">
          Login
        </h5>

        <!-- Login Form -->
        <form @submit.prevent="handleLogin" class="space-y-5" novalidate>
          <!-- Email Field -->
          <div>
            <label for="email" class="block text-sm font-medium mb-1.5 text-foreground/80">
              Email
            </label>
            <input id="email" v-model="formData.email" type="email" placeholder="Email"
              class="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-colors"
              :class="formErrors.email ? 'border-danger focus:ring-danger' : 'border-border focus:ring-primary'"
              @input="formErrors.email = ''" required />
            <p v-if="formErrors.email" class="text-danger text-xs mt-1.5 font-medium">
              {{ formErrors.email }}
            </p>
          </div>

          <!-- Password Field -->
          <div>
            <label for="password" class="block text-sm font-medium mb-1.5 text-foreground/80">
              Password
            </label>
            <div class="relative flex items-center">
              <input id="password" v-model="formData.password" :type="showPassword ? 'text' : 'password'"
                placeholder="Password"
                class="w-full px-3 py-2.5 pr-10 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-colors"
                :class="formErrors.password ? 'border-danger focus:ring-danger' : 'border-border focus:ring-primary'"
                @input="formErrors.password = ''" required />
              <button type="button" @click="showPassword = !showPassword"
                class="absolute right-3 text-foreground/40 hover:text-foreground/75 focus:outline-none transition-colors">
                <PhEyeSlash v-if="!showPassword" :size="20" />
                <PhEye v-else :size="20" />
              </button>
            </div>
            <p v-if="formErrors.password" class="text-danger text-xs mt-1.5 font-medium">
              {{ formErrors.password }}
            </p>
          </div>

          <!-- Forgot Password & Register Row -->
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-sm pt-1">
            <a href="#"
              class="text-primary font-medium hover:opacity-80 transition-opacity focus:outline-none focus:underline">
              Forgot Password?
            </a>
            <div class="text-foreground/70">
              Don't Have an Account?
              <router-link to="/auth/register"
                class="text-primary font-semibold ml-1 hover:opacity-80 transition-opacity focus:outline-none focus:underline">
                Register
              </router-link>
            </div>
          </div>

          <!-- Login Button -->
          <button type="submit"
            class="w-full py-3 px-4 font-bold text-white rounded-lg bg-primary hover:opacity-95 active:scale-[0.98] shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer mt-2">
            Login
          </button>
        </form>

        <!-- Or Sign In With Divider -->
        <div class="relative flex items-center">
          <div class="grow border-t border-border/70"></div>
          <span class="shrink mx-4 text-xs font-semibold uppercase tracking-wider text-foreground/45">
            Or Sign In With
          </span>
          <div class="grow border-t border-border/70"></div>
        </div>

        <!-- Google Sign In Button -->
        <button type="button" @click="handleSigninWithGoogle"
          class="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-border bg-background text-foreground hover:bg-foreground/3 active:scale-[0.98] rounded-lg font-medium shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer">
          <!-- Google SVG Icon -->
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4" />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853" />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              fill="#FBBC05" />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              fill="#EA4335" />
          </svg>
          Google
        </button>

        <!-- Credential Autofill Pills -->
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button type="button" @click="fillCredentials('moderator')"
            class="px-4 py-2 text-xs font-semibold rounded-full text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-sm hover:shadow-md transition-all cursor-pointer">
            Moderator Credentials
          </button>
          <button type="button" @click="fillCredentials('admin')"
            class="px-4 py-2 text-xs font-semibold rounded-full text-white bg-teal-500 hover:bg-teal-600 active:scale-95 shadow-sm hover:shadow-md transition-all cursor-pointer">
            Admin Credentials
          </button>
        </div>
      </div>
    </div>
  </div>
</template>