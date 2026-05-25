<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { PhEye, PhEyeSlash } from '@phosphor-icons/vue';
import registerImg from "@/assets/register.png"
import { registerSchema } from '@/schemas/authSchema';
import { treeifyError } from 'zod';
import { useAuthStore } from '@/stores/auth';
import Swal from 'sweetalert2';
import { uploadImageToImgBB } from '@/utils/image-upload';

const router = useRouter();
const showPassword = ref(false);
const isUploading = ref(false);
const photoPreview = ref<string | null>(null);

const formData = ref({
  name: "",
  email: "",
  photo: null as File | null,
  password: "",
});

const formErrors = ref({
  name: "",
  email: "",
  photo: "",
  password: "",
});

const { registerUser, updateUserProfile, userLoading, signinWithGoogle } = useAuthStore();

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0] || null;
  formData.value.photo = file;
  formErrors.value.photo = "";

  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      photoPreview.value = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  } else {
    photoPreview.value = null;
  }
};

const handleRegister = async () => {
  const validationResult = registerSchema.safeParse(formData.value);

  formErrors.value = {
    name: "",
    email: "",
    photo: "",
    password: ""
  };

  if (!validationResult.success) {
    const fieldErrors = treeifyError(validationResult.error).properties;
    formErrors.value.name = fieldErrors?.name?.errors?.[0] || "";
    formErrors.value.email = fieldErrors?.email?.errors?.[0] || "";
    formErrors.value.photo = fieldErrors?.photo?.errors?.[0] || "";
    formErrors.value.password = fieldErrors?.password?.errors?.[0] || "";
    return;
  }

  isUploading.value = true;
  try {
    // 1. Upload the profile photo to ImgBB
    const photoUrl = await uploadImageToImgBB(formData.value.photo as File);

    // 2. Register user with Firebase
    const res = await registerUser(formData.value.email, formData.value.password);

    if (res.user) {
      // 3. Update Firebase profile with Name and ImgBB photo URL
      await updateUserProfile(formData.value.name, photoUrl);

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Account Created Successfully",
        showConfirmButton: false,
        timer: 1500
      });
      router.push("/");
    }
  } catch (err: any) {
    Swal.fire({
      position: "top-end",
      icon: "error",
      title: `${err.message}`,
      showConfirmButton: false,
      timer: 2500
    });
  } finally {
    isUploading.value = false;
  }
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
    });
};
</script>

<template>
  <div
    class="min-h-screen w-full flex items-center justify-center bg-background p-4 sm:p-6 transition-colors duration-300">
    <!-- Main Card Container -->
    <div
      class="flex flex-col md:flex-row w-full max-w-4xl bg-card text-card-foreground rounded-2xl shadow-xl overflow-hidden border border-border transition-colors duration-300 animate-slide-in">

      <!-- Left Panel: Form -->
      <div class="w-full md:w-1/2 py-8 px-4 sm:p-10 flex flex-col justify-center space-y-4">
        <!-- Title -->
        <h5 class="text-3xl!">
          Register
        </h5>

        <!-- Register Form -->
        <form @submit.prevent="handleRegister" class="space-y-4" novalidate>
          <!-- Name Field -->
          <div>
            <label for="name" class="block text-sm font-medium mb-1.5 text-foreground/80">
              Full Name
            </label>
            <input id="name" v-model="formData.name" type="text" placeholder="Your Name"
              class="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-colors"
              :class="formErrors.name ? 'border-danger focus:ring-danger' : 'border-border focus:ring-primary'"
              @input="formErrors.name = ''" required />
            <p v-if="formErrors.name" class="text-danger text-xs mt-1.5 font-medium">
              {{ formErrors.name }}
            </p>
          </div>

          <!-- Email Field -->
          <div>
            <label for="email" class="block text-sm font-medium mb-1.5 text-foreground/80">
              Email
            </label>
            <input id="email" v-model="formData.email" type="email" placeholder="Email Address"
              class="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-colors"
              :class="formErrors.email ? 'border-danger focus:ring-danger' : 'border-border focus:ring-primary'"
              @input="formErrors.email = ''" required />
            <p v-if="formErrors.email" class="text-danger text-xs mt-1.5 font-medium">
              {{ formErrors.email }}
            </p>
          </div>

          <!-- Photo Upload Field -->
          <div class="@container">
            <label class="block text-sm font-medium mb-1.5 text-foreground/80">
              Profile Photo
            </label>
            <div class="flex flex-col @xs:flex-row items-center gap-4">
              <!-- Preview Circle -->
              <div class="shrink-0 flex justify-center @xs:justify-start w-full @xs:w-auto">
                <div
                  class="w-20 h-20 @xs:w-16 @xs:h-16 rounded-full border border-border overflow-hidden bg-foreground/5 flex items-center justify-center shadow-inner">
                  <img v-if="photoPreview" :src="photoPreview" alt="Preview"
                    class="w-full h-full object-cover animate-fade-in" />
                  <svg v-else class="w-10 h-10 @xs:w-8 @xs:h-8 text-foreground/30" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              <!-- File Input Area -->
              <label
                class="w-full @xs:grow flex flex-col items-center justify-center px-4 py-4 bg-background border border-dashed rounded-xl cursor-pointer hover:bg-foreground/3 transition-all border-border/80"
                :class="formErrors.photo ? 'border-danger focus-within:ring-danger' : 'border-border focus-within:ring-primary'">
                <div class="flex flex-col items-center justify-center text-center">
                  <svg class="w-6 h-6 text-foreground/45 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <p class="text-xs font-semibold text-foreground/75 max-w-50 @xs:max-w-none truncate px-2">
                    {{ formData.photo ? (formData.photo as File).name : 'Choose profile photo' }}
                  </p>
                  <p class="text-[10px] text-foreground/45 mt-0.5">PNG, JPG, JPEG up to 5MB</p>
                </div>
                <input type="file" class="hidden" accept="image/*" @change="handleFileChange" />
              </label>
            </div>
            <p v-if="formErrors.photo" class="text-danger text-xs mt-1.5 font-medium">
              {{ formErrors.photo }}
            </p>
          </div>

          <!-- Password Field -->
          <div>
            <label for="password" class="block text-sm font-medium mb-1.5 text-foreground/80">
              Password
            </label>
            <div class="relative flex items-center">
              <input id="password" v-model="formData.password" :type="showPassword ? 'text' : 'password'"
                placeholder="Choose Password"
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

          <!-- Already have an account row -->
          <div class="flex items-center justify-center text-sm pt-1">
            <div class="text-foreground/70">
              Already Have an Account?
              <router-link to="/auth/login"
                class="text-primary font-semibold ml-1 hover:opacity-80 transition-opacity focus:outline-none focus:underline">
                Login
              </router-link>
            </div>
          </div>

          <!-- Register Button -->
          <button type="submit" :disabled="userLoading || isUploading"
            class="w-full py-3 px-4 font-bold text-white rounded-lg bg-primary hover:opacity-95 active:scale-[0.98] shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
            {{ isUploading ? 'Uploading image...' : userLoading ? 'Registering...' : 'Register' }}
          </button>
        </form>

        <!-- Or Sign In With Divider -->
        <div class="relative flex items-center">
          <div class="grow border-t border-border/70"></div>
          <span class="shrink mx-4 text-xs font-semibold uppercase tracking-wider text-foreground/45">
            Or Sign Up With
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
      </div>

      <!-- Right Panel: Illustration -->
      <div
        class="max-md:hidden w-full md:w-1/2 bg-foreground/5 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-l border-border/50 transition-colors duration-300">
        <div class="max-w-xs sm:max-w-sm flex items-center justify-center">
          <img :src="registerImg" alt="Register Illustration"
            class="w-full h-auto object-contain select-none animate-fade-in" />
        </div>
      </div>

    </div>
  </div>
</template>
