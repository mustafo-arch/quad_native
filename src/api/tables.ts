// src/api/tables.ts
import { apiClient } from './client';
import { Table } from '../types';

export const getTables = async (): Promise<Table[]> => {
  // Backend da /tables endpointi bor deb faraz qilamiz
  const { data } = await apiClient.get<Table[]>('/tables');
  return data;
};

// Agar kerak bo'lsa, bitta stolni olish
export const getTableById = async (id: string): Promise<Table> => {
  const { data } = await apiClient.get<Table>(`/tables/${id}`);
  return data;
};