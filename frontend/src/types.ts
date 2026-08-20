export type User = { id: string; name: string; email: string; avatar?: string };
export type Folder = { id: string; name: string; ownerId?: string; parentId?: string | null; createdAt?: string; updatedAt?: string; _count?: { files?: number } };
export type FileItem = { id: string; name: string; size: number; mimeType: string; storageKey?: string; folderId?: string | null; createdAt?: string; updatedAt?: string; permissions?: unknown[] };
export type ApiResponse<T> = { success?: boolean; message?: string; data?: T };
