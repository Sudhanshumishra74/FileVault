import { createFile, deleteFile, findFileById, findFilesByOwner, updateFileName, createFilePermission } from "./file.repository.js";
import { saveFile,  deleteFile as deleteFileFromStorage, fileExists } from "../../common/storage/local.storage.js";
import { findByEmail } from "../auth/auth.repository.js";
import ApiError from "../../common/utils/ApiError.js";



const uploadFile = async (
  file: Express.Multer.File,
  ownerId: string,
  folderId?: string | null
) => {
  const storageKey = await saveFile(
    file.buffer,
    file.originalname
  );

  const fileRecord = await createFile({
    name: file.originalname,
    size: file.size,
    mimeType: file.mimetype,
    storageKey,
    ownerId,
    ...(folderId !== undefined && { folderId }),
  });

  return fileRecord;
};

const getUserFiles = async (ownerId: string) => {
  const files = await findFilesByOwner(ownerId);
  return (await Promise.all(files.map(async file => ({ file, exists: await fileExists(file.storageKey) })))).filter(item => item.exists).map(item => item.file);
};


const getFileById = async (
  id: string,
  ownerId: string
) => {
  return await findFileById(id, ownerId);
};


const removeFile = async (
  id: string,
  ownerId: string
) => {
  const file = await findFileById(id, ownerId);

  if (!file) {
    return null;
  }

  await deleteFileFromStorage(file.storageKey);

  return await deleteFile(id, ownerId);
};

const renameFile = async (
  id: string,
  ownerId: string,
  name: string
) => {
  return await updateFileName(id, ownerId, name);
};


const shareFile = async (
  fileId: string,
  ownerId: string,
  email: string,
  permission: string
) => {
  const file = await findFileById(fileId, ownerId);

  if (!file) {
    throw ApiError.notFound("File not found");
  }

  const user = await findByEmail(email);

  if (!user) {
    throw ApiError.notFound("User not found");
  }

  if (user.id === ownerId) {
    throw ApiError.badRequest(
      "You cannot share a file with yourself"
    );
  }

  return await createFilePermission({
    fileId,
    userId: user.id,
    permission,
  });
};


export {
  uploadFile, getUserFiles, getFileById, removeFile, renameFile, shareFile
};