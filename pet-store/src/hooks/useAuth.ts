'use client';

import { useAuthStore } from '@/store/auth.store';
import type { User } from '@/types';

export function useAuth() {
  const {
    user,
    isAuthenticated,
    isLoading,
    setUser,
    logout,
  } = useAuthStore();

  const login = async (email: string, password: string) => {
    // Mock login - in real app, call API
    // For now, just set a mock user
    const mockUser: User = {
      id: 'user-1',
      email,
      name: email.split('@')[0],
    };
    setUser(mockUser);
    return true;
  };

  const handleLogout = () => {
    logout();
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout: handleLogout,
    updateProfile,
  };
}
