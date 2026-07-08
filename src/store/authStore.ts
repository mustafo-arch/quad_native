// src/store/authStore.ts
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  // Ilova yuklanganda tokenni tekshirish
  initialize: async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      const token = await AsyncStorage.getItem('accessToken');
      
      if (userStr && token) {
        set({ 
          user: JSON.parse(userStr), 
          isAuthenticated: true 
        });
      }
    } catch (e) {
      console.error('Auth init error', e);
    } finally {
      set({ isLoading: false });
    }
  },

  // Login qilish
  login: async (user, accessToken, refreshToken) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(user));
      await AsyncStorage.setItem('accessToken', accessToken);
      await AsyncStorage.setItem('refreshToken', refreshToken);
    } catch (error) {
      console.error('Login saqlash xatosi:', error);
    }
    set({ user, isAuthenticated: true });
  },

  // Chiqish
  logout: async () => {
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('accessToken');
      await AsyncStorage.removeItem('refreshToken');
    } catch (error) {
      console.error('Logout xatosi:', error);
    }
    set({ user: null, isAuthenticated: false });
  },
}));