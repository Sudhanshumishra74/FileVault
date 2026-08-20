import * as z from "zod";

export const createFolderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, {
      error: "Folder name is required",
    })
    .max(255, {
      error: "Folder name is too long",
    }),

  parentId: z
    .string()
    .uuid({
      error: "Invalid parent folder id",
    })
    .nullable()
    .optional(),
});

