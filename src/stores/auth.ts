import { defineStore } from "pinia";

type User = {
  id: string;
  email: string;
  name?: string;
  photoURL?: string;
};

type AuthResponse = {
  token: string;
  user: User;
};

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    loading: true,
    error: null,
  }),
  getters: {},
  actions: {},
});
