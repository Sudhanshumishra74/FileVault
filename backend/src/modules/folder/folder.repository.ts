import { and ,eq } from "drizzle-orm";
import {db} from "../../common/db/index.js";
import {folders} from "../../common/db/schema/folder.schema.js";
import ApiError from "../../common/utils/ApiError.js";
import { filePermissions } from "../../common/db/schema/file-permission.schema.js";

const createFolder = async (data:{
  name: string;
  ownerId: string;
  parentId?: string | null;
}) => {
    const result = await db
    .insert(folders)
    .values(data)
    .returning();

     if (!result[0]) {
    throw ApiError.internal("Failed to create folder");
  }

  return result[0];
}


const findFoldersByOwner = async (ownerId: string) => {
  return await db
    .select()
    .from(folders)
    .where(eq(folders.ownerId, ownerId));
};

const findFolderById = async (
  id: string,
  ownerId: string
) => {
  const result = await db
    .select()
    .from(folders)
    .where(
      and(
        eq(folders.id, id),
        eq(folders.ownerId, ownerId)
      )
    )
    .limit(1);

  return result[0];
};

const updateFolderName = async (
  id: string,
  ownerId: string,
  name: string
) => {
  const result = await db
    .update(folders)
    .set({
      name,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(folders.id, id),
        eq(folders.ownerId, ownerId)
      )
    )
    .returning();

  return result[0];
};

const deleteFolder = async (
  id: string,
  ownerId: string
) => {
  const result = await db
    .delete(folders)
    .where(
      and(
        eq(folders.id, id),
        eq(folders.ownerId, ownerId)
      )
    )
    .returning();

  return result[0];

};


export {
  createFolder ,
   findFoldersByOwner,
    findFolderById , 
    updateFolderName ,
     deleteFolder,
}