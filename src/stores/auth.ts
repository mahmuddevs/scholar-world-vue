import useFetch from "@/composables/useFetch";
import auth from "@/config/firebase.config";
import { GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, createUserWithEmailAndPassword, type User, updateProfile } from "firebase/auth";
import { defineStore } from "pinia";
import { ref } from "vue";


export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const userLoading = ref<boolean>(false);

  const loginUser = async (email: string, password: string) => {
    userLoading.value = true;
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      userLoading.value = false;
      throw error;
    }
  };

  const signinWithGoogle = async () => {
    userLoading.value = true;
    try {
      const googleProvider = new GoogleAuthProvider();
      return await signInWithPopup(auth, googleProvider);
    } catch (error) {
      userLoading.value = false;
      throw error;
    }
  }

  const registerUser = async (email: string, password: string) => {
    userLoading.value = true;
    try {
      return await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      userLoading.value = false;
      throw error;
    }
  }

  const updateUserProfile = async (name: string, imgUrl: string) => {
    try {
      if (!auth.currentUser) {
        throw new Error("User is not logged in");
      }
      return await updateProfile(auth.currentUser, {
        displayName: name, photoURL: imgUrl
      })
    } catch (error) {
      throw error;
    }
  }

  const logoutUser = async () => {
    userLoading.value = true;
    try {
      await signOut(auth);
      localStorage.removeItem("token");
      user.value = null;
    } catch (error) {
      console.error("Logout error:", error);
      userLoading.value = false;
    }
  };


  const observeAuthState = () => {
    return onAuthStateChanged(auth, async (currentUser) => {
      user.value = currentUser;

      try {
        if (!user) {
          localStorage.removeItem("token");
          return;
        }

        const { getFetch } = useFetch();
        const res = await getFetch<{ token: string }>('/auth/jwt', {
          method: 'POST',
          body: { email: currentUser?.email }
        });
        if (res?.token) {
          localStorage.setItem('token', res.token);
        }
      } catch (error: any) {
        console.error('Auth error:', error)
        localStorage.removeItem('token')
      } finally {
        userLoading.value = false;
      }
    });
  };



  return {
    user,
    userLoading,
    loginUser,
    signinWithGoogle,
    registerUser,
    updateUserProfile,
    logoutUser,
    observeAuthState,
  };
});
