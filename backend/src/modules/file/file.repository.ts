import {and, eq } from "drizzle-orm";
import { db } from "../../common/db/index.js";
import { files } from "../../common/db/schema/file.schema.js";
import { filePermissions } from "../../common/db/schema/file-permission.schema.js";

const createFile = async (data: {
  name: string;
  size: number;
  mimeType: string;
  storageKey: string;
  ownerId: string;
  folderId?: string | null;
}) => {
  const result = await db
    .insert(files)
    .values({
      name: data.name,
      size: data.size,
      mimeType: data.mimeType,
      storageKey: data.storageKey,
      ownerId: data.ownerId,
      ...(data.folderId !== undefined && {
        folderId: data.folderId,
      }),
    })
    .returning();

  if (!result[0]) {
    throw new Error("Failed to create file");
  }

  return result[0];
};

const findFilesByOwner = async (ownerId: string) => {
  return await db
    .select()
    .from(files)
    .where(eq(files.ownerId, ownerId));
};


const findFileById = async (
  id: string,
  ownerId: string
) => {
  const result = await db
    .select()
    .from(files)
    .where(
      and(
        eq(files.id, id),
        eq(files.ownerId, ownerId)
      )
    )
    .limit(1);

  return result[0];
};

const deleteFile = async (
  id: string,
  ownerId: string
) => {
  const result = await db
    .delete(files)
    .where(
      and(
        eq(files.id, id),
        eq(files.ownerId, ownerId)
      )
    )
    .returning();

  return result[0];
};

const updateFileName = async (
  id: string,
  ownerId: string,
  name: string
) => {
  const result = await db
    .update(files)
    .set({
      name,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(files.id, id),
        eq(files.ownerId, ownerId)
      )
    )
    .returning();

  return result[0];
};


const createFilePermission = async (data: {
  fileId: string;
  userId: string;
  permission: string;
}) => {
  const result = await db
    .insert(filePermissions)
    .values(data)
    .returning();

  if (!result[0]) {
    throw new Error("Failed to create file permission");
  }

  return result[0];
};

export {
  createFile, findFilesByOwner, findFileById, deleteFile, updateFileName, createFilePermission
};