import { createFolder,findFolderById,findFoldersByOwner, updateFolderName,   } from "./folder.repository.js";

const createNewFolder =  async(
    name:string,
    ownerId:string,
    parentId?: string | null
) => {
    return await createFolder({ 
        name,
         ownerId,
         ...(parentId !== undefined && { parentId }),
        });
};

const getFoldersByOwner = async (ownerId: string) => { 
    return await findFoldersByOwner(ownerId);
}

const getFolderById = async (
  id: string,
  ownerId: string
) => {
  return await findFolderById(id, ownerId);
};

const renameFolder = async (
  id: string,
  ownerId: string,
  name: string
) => {
  return await updateFolderName(
    id,
    ownerId,
    name
  );
};



export {
    createNewFolder,
    getFoldersByOwner,
    getFolderById,
    renameFolder
}
