'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Address } from '@/types';
import { api } from '@/services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  loginWithPassword: (credential: string, pass: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, phone: string, email?: string, password?: string) => Promise<{ success: boolean; message: string }>;
  requestOtp: (phone: string, channel?: 'SMS' | 'WHATSAPP') => Promise<{ success: boolean; message: string; demoOtp?: string }>;
  verifyOtpLogin: (phone: string, otp: string, channel?: 'SMS' | 'WHATSAPP', name?: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  addAddress: (addr: Omit<Address, '_id'>) => Promise<boolean>;
  deleteAddress: (id: string) => Promise<boolean>;
  isAdmin: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize from localStorage
  useEffect(() => {
    const initAuth = async () => {
      const storedToken =
        localStorage.getItem('tiranga_admin_token') || localStorage.getItem('tiranga_token');
      const storedUser =
        localStorage.getItem('tiranga_admin_user') || localStorage.getItem('tiranga_user');

      if (storedToken) {
        setToken(storedToken);
        if (storedUser) {
          try {
            setUser(JSON.parse(storedUser));
          } catch (e) {
            console.error('Failed to parse cached user', e);
          }
        }

        // Fetch fresh profile from backend
        try {
          const res = await api.getProfile(storedToken);
          if (res.success && res.data) {
            setUser(res.data);
            localStorage.setItem('tiranga_user', JSON.stringify(res.data));
          }
        } catch (e) {
          console.warn('Profile refresh failed, using stored session or logging out');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const saveAuthSession = (authToken: string, userData: User) => {
    setToken(authToken);
    setUser(userData);
    localStorage.setItem('tiranga_token', authToken);
    localStorage.setItem('tiranga_user', JSON.stringify(userData));
  };

  const loginWithPassword = async (credential: string, pass: string) => {
    try {
      const res = await api.login(credential, pass);
      if (res.success && res.data) {
        saveAuthSession(res.data.token, res.data);
        return { success: true, message: 'Welcome back!' };
      }
      return { success: false, message: 'Login failed' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Login failed' };
    }
  };

  const register = async (name: string, phone: string, email?: string, password?: string) => {
    try {
      const res = await api.register({ name, phone, email, password });
      if (res.success && res.data) {
        saveAuthSession(res.data.token, res.data);
        return { success: true, message: 'Account registered successfully!' };
      }
      return { success: false, message: 'Registration failed' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Registration failed' };
    }
  };

  const requestOtp = async (phone: string, channel: 'SMS' | 'WHATSAPP' = 'SMS') => {
    try {
      const res = await api.requestOtp(phone, channel);
      return {
        success: true,
        message: res.message || `${channel} OTP sent`,
        demoOtp: res.data?.demoOtp,
      };
    } catch (err: any) {
      return { success: false, message: err.message || 'Failed to send OTP' };
    }
  };

  const verifyOtpLogin = async (
    phone: string,
    otp: string,
    channel: 'SMS' | 'WHATSAPP' = 'SMS',
    name?: string
  ) => {
    try {
      const res = await api.verifyOtp(phone, otp, channel, name);
      if (res.success && res.data) {
        saveAuthSession(res.data.token, res.data);
        return { success: true, message: 'Phone verified successfully!' };
      }
      return { success: false, message: 'Verification failed' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Invalid OTP code' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('tiranga_token');
    localStorage.removeItem('tiranga_user');
    localStorage.removeItem('tiranga_admin_token');
    localStorage.removeItem('tiranga_admin_user');
  };

  const refreshProfile = async () => {
    if (!token) return;
    try {
      const res = await api.getProfile(token);
      if (res.success && res.data) {
        setUser(res.data);
        localStorage.setItem('tiranga_user', JSON.stringify(res.data));
      }
    } catch (e) {
      console.error('Failed to refresh profile', e);
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      const res = await api.updateProfile(data);
      if (res.success && res.data) {
        setUser((prev) => (prev ? { ...prev, ...res.data } : res.data));
        localStorage.setItem('tiranga_user', JSON.stringify(res.data));
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const addAddress = async (addr: Omit<Address, '_id'>) => {
    try {
      const res = await api.addAddress(addr);
      if (res.success) {
        await refreshProfile();
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const deleteAddress = async (id: string) => {
    try {
      const res = await api.deleteAddress(id);
      if (res.success) {
        await refreshProfile();
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        loginWithPassword,
        register,
        requestOtp,
        verifyOtpLogin,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
        isAdmin,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
