import {
  PhHouse,
  PhMagnifyingGlass,
  PhSignIn,
  PhUserPlus,
} from "@phosphor-icons/vue";

export interface MenuItem {
  label: string;
  path: string;
  icon: any;
  isButton?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    label: "Home",
    path: "/",
    icon: PhHouse,
  },
  {
    label: "All Scholarships",
    path: "/scholarships",
    icon: PhMagnifyingGlass,
  },
  {
    label: "Login",
    path: "/auth/login",
    icon: PhSignIn,
  },
  {
    label: "Register",
    path: "/auth/register",
    icon: PhUserPlus,
    isButton: true,
  },
];
