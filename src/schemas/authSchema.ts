import z from "zod";

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email address"),
  photo: z.any().refine((file) => file instanceof File, "Photo is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
