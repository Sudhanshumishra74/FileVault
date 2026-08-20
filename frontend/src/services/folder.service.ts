import { api, unwrap } from './api';
import type { Folder } from '../types';
export const folderService = { list: async () => unwrap<Folder[]>(await api.get('/folders')), get: async (id: string) => unwrap<Folder>(await api.get(`/folders/${id}`)), create: async (name: string, parentId?: string) => unwrap<Folder>(await api.post('/folders', { name, parentId })), rename: async (id: string, name: string) => unwrap<Folder>(await api.patch(`/folders/${id}`, { name })), remove: async (id: string) => api.delete(`/folders/${id}`) };
