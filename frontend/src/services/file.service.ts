import { api, unwrap } from './api';
import type { FileItem } from '../types';
export const fileService = {
  async list() { return unwrap<FileItem[]>(await api.get('/files')); },
  async get(id: string) { return unwrap<FileItem>(await api.get(`/files/${id}`)); },
  async upload(file: File, folderId?: string, onUploadProgress?: (percent: number) => void) { const form = new FormData(); form.append('file', file); if (folderId) form.append('folderId', folderId); return unwrap<FileItem>(await api.post('/files/upload', form, { onUploadProgress: e => onUploadProgress?.(e.total ? Math.round((e.loaded * 100) / e.total) : 0) })); },
  async rename(id: string, name: string) { return unwrap<FileItem>(await api.patch(`/files/update/${id}`, { name })); },
  async remove(id: string) { return api.delete(`/files/delete/${id}`); },
  async share(id: string, email: string, permission: 'view' | 'edit') { return api.post(`/files/${id}/share`, { email, permission }); },
  async preview(id: string) { const file = unwrap<FileItem>(await api.get(`/files/${id}`)); const response = await api.get(`/files/download/${id}`, { responseType: 'blob' }); return { file, url: URL.createObjectURL(response.data) }; },
  async download(id: string, name: string) { const response = await api.get(`/files/download/${id}`, { responseType: 'blob' }); const url = URL.createObjectURL(response.data); const anchor = document.createElement('a'); anchor.href = url; anchor.download = name; anchor.click(); URL.revokeObjectURL(url); },
};
