import type { Request, Response } from "express";
import ApiError from "../../common/utils/ApiError.js";
import ApiResponse from "../../common/utils/ApiResponse.js";
import * as fileService  from "./file.service.js";
import { uploadFile } from "./file.service.js";
import { getFilePath } from "../../common/storage/local.storage.js";

const upload = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  if (!req.file) {
    throw ApiError.badRequest("File is required");
  }

  const { folderId } = req.body;

  const file = await fileService.uploadFile(
    req.file,
    req.user.id,
    folderId
  );

  return ApiResponse.created(
    res,
    "File uploaded successfully",
    file
  );
};

const getFiles = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const files = await fileService.getUserFiles(req.user.id);

  return ApiResponse.ok(
    res,
    "Files fetched successfully",
    files
  );
};


const getFileById = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid file id");
  }

  const file = await fileService.getFileById(
    id,
    req.user.id
  );

  if (!file) {
    throw ApiError.notFound("File not found");
  }

  return ApiResponse.ok(
    res,
    "File fetched successfully",
    file
  );
};

const downloadFile = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid file id");
  }

  const file = await fileService.getFileById(
    id,
    req.user.id
  );

  if (!file) {
    throw ApiError.notFound("File not found");
  }

  const filePath = getFilePath(file.storageKey);

  return res.download(filePath, file.name);
};

const deleteFile = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid file id");
  }

  const file = await fileService.removeFile(
    id,
    req.user.id
  );

  if (!file) {
    throw ApiError.notFound("File not found");
  }

  return ApiResponse.ok(
    res,
    "File deleted successfully",
    null
  );
};


const updateFile = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid file id");
  }

  const { name } = req.body;

  const file = await fileService.renameFile(
    id,
    req.user.id,
    name
  );

  if (!file) {
    throw ApiError.notFound("File not found");
  }

  return ApiResponse.ok(
    res,
    "File renamed successfully",
    file
  );
};

const shareFile = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid file id");
  }

  const { email, permission } = req.body;

  const result = await fileService.shareFile(
    id,
    req.user.id,
    email,
    permission
  );

  return ApiResponse.created(
    res,
    "File shared successfully",
    result
  );
};

export {
  upload,
  getFiles,
    getFileById,
    downloadFile,
    deleteFile,
    updateFile,
    shareFile
};