// src/types/index.ts

export type Role = 'ADMIN' | 'MANAGER' | 'WAITER';
export type TableStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'DISABLED';

export interface User {
  id: string;
  fullName: string;
  username: string;
  role: Role;
  status: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
  status: TableStatus;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  categoryId: string;
  isAvailable: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
}

export interface OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}