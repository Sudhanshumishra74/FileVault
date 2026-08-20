import type { Request, Response } from "express";
import ApiError from "../../common/utils/ApiError.js";
import ApiResponse from "../../common/utils/ApiResponse.js";
import * as folderService from "./folder.service.js";
import { deleteFolder } from "./folder.repository.js";

const createFolder =  async (req: Request, res: Response) => {
    const { name, parentId } = req.body;

     if(!req.user){
        throw ApiError.unauthorized("User not authenticated");
     }

     const folder =   await folderService.createNewFolder(
        name,
        req.user.id,
        parentId
     )

    return ApiResponse.created(res,  "Folder created successfully", folder);
    

}  

const getFoldersByOwner = async (req: Request, res: Response) => {
    if(!req.user){
        throw ApiError.unauthorized("User not authenticated");
     }
     const folders = await folderService.getFoldersByOwner(req.user.id);
     return ApiResponse.ok(res, "Folders retrieved successfully", folders);
};
const getFolderById = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid folder id");
  }

  const folder = await folderService.getFolderById(
    id,
    req.user.id
  );

  if (!folder) {
    throw ApiError.notFound("Folder not found");
  }

  return ApiResponse.ok(
    res,
    "Folder retrieved successfully",
    folder
  );
};

const updateFolder = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid folder id");
  }

  const { name } = req.body;

  const folder = await folderService.renameFolder(
    id,
    req.user.id,
    name
  );

  if (!folder) {
    throw ApiError.notFound("Folder not found");
  }

  return ApiResponse.ok(
    res,
    "Folder updated successfully",
    folder
  );
};

const removeFolder = async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized("User not authenticated");
  }

  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid folder id");
  }

  const folder = await deleteFolder(
    id,
    req.user.id
  );

  if (!folder) {
    throw ApiError.notFound("Folder not found");
  }

  return ApiResponse.ok(
    res,
    "Folder deleted successfully",
    folder
  );
};


export {
    createFolder,
    getFoldersByOwner,
    getFolderById,
    updateFolder,
    removeFolder
}
