import * as z from "zod"; 

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, {
      error: "Name must be at least 3 characters long",
    }),

  email: z
    .string()
    .trim()
    .email({
      error: "Invalid email address",
    }),

  password: z
    .string()
    .min(8, {
      error: "Password must be at least 8 characters long",
    }),
});

export const loginSchema = z.object({
  
  email: z
    .string()
    .trim()
    .email({
      error: "Invalid email address",
    }),

  password: z
    .string()
    .min(8, {
      error: "Password must be at least 8 characters long",
    }),
});

