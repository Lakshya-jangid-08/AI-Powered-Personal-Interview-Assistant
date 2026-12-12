import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import toast from 'react-hot-toast';
import type { AuthCredentials, AuthResponse, ProfileUpdatePayload, RegisterPayload, User } from '@/types';
import { authApi } from '@/api/auth.api';
import { getErrorMessage } from '@/utils/getErrorMessage';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  updateProfile: (payload: ProfileUpdatePayload) => Promise<void>;
  refreshProfile: () => Promise<void>;
  setSession: (response: AuthResponse) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const session = await authApi.getMe();
    setUser(session.user);
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        await refreshProfile();
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    void loadProfile();
  }, [refreshProfile]);

  const setSession = useCallback((response: AuthResponse) => {
    setUser(response.user);
  }, []);

  const login = useCallback(async (credentials: AuthCredentials) => {
    const response = await authApi.login(credentials);
    setSession(response);
    toast.success('Welcome back.');
  }, [setSession]);

  const register = useCallback(async (payload: RegisterPayload) => {
    const response = await authApi.register(payload);
    setSession(response);
    toast.success('Account created successfully.');
  }, [setSession]);

  const logout = useCallback(() => {
    void authApi.logout().catch((error: unknown) => toast.error(getErrorMessage(error)));
    setUser(null);
    toast.success('Logged out.');
  }, []);

  const updateProfile = useCallback(async (payload: ProfileUpdatePayload) => {
    const updatedUser = await authApi.updateProfile(payload);
    setUser(updatedUser);
    toast.success('Profile updated.');
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      refreshProfile,
      setSession,
    }),
    [isLoading, login, logout, refreshProfile, register, setSession, updateProfile, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}