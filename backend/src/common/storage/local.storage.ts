import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const uploadDirectory = path.join(process.cwd(), "uploads");

const saveFile = async (
  fileBuffer: Buffer,
  originalName: string
) => {
  await fs.mkdir(uploadDirectory, { recursive: true });

  const extension = path.extname(originalName);

  const storageKey = `${crypto.randomUUID()}${extension}`;

  const filePath = path.join(
    uploadDirectory,
    storageKey
  );

  await fs.writeFile(filePath, fileBuffer);

  return storageKey;
};

const deleteFile = async (storageKey: string) => {
  const filePath = path.join(
    uploadDirectory,
    storageKey
  );

  await fs.unlink(filePath);
};

const getFilePath = (storageKey: string) => {
  return path.join(uploadDirectory, storageKey);
};

const fileExists = async (storageKey: string) => {
  try {
    await fs.access(getFilePath(storageKey));
    return true;
  } catch {
    return false;
  }
};

export {
  saveFile,
  deleteFile,
  getFilePath,
  fileExists,
};