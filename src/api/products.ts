// src/api/products.ts
import { apiClient } from './client';
import { Product, Category } from '../types';

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await apiClient.get<Category[]>('/categories');
  return data;
};

export const getProductsByCategory = async (categoryId: string): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>(`/products?categoryId=${categoryId}`);
  return data;
};

export const getAllProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>('/products');
  return data;
};