import axios from 'axios';

export const api = axios.create({ baseURL: 'http://localhost:3000/api/v1', withCredentials: true });
export const unwrap = <T,>(response: { data: { data?: T } }): T => response.data.data as T;
export const errorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) return error.response?.data?.message || error.message;
  return error instanceof Error ? error.message : 'Something went wrong';
};
