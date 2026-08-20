import { z } from "zod";

export const shareFileSchema = z.object({
  email: z
    .string()
    .trim()
    .email({
      error: "Invalid email address",
    }),

  permission: z
    .enum(["view", "edit"], {
      error: "Permission must be view or edit",
    }),
});