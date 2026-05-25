import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: () => import("../layouts/Root.vue"),
      children: [
        {
          path: "",
          name: "home",
          component: () => import("../pages/Home.vue"),
        },
      ],
    },
    {
      path: "/auth",
      component: () => import("../layouts/Auth.vue"),
      redirect: "/auth/login",
      children: [
        {
          path: "login",
          name: "login",
          component: () => import("../pages/auth/Login.vue"),
        },
        {
          path: "register",
          name: "register",
          component: () => import("../pages/auth/Register.vue"),
        },
      ],
    },
  ],
});

export default router;
