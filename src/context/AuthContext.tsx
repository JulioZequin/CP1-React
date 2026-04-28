import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthUser, User, TreatmentPreference } from '../types/user';

const AUTH_KEY = '@taskflow:auth';

const USERS: User[] = [
  { id: 1, username: 'admin', password: '123', role: 'admin', name: 'Administrador' },
  { id: 2, username: 'user', password: '123', role: 'user', name: 'Usuário Comum' },
];

interface AuthContextData {
  user: AuthUser | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  updateTreatment: (pref: TreatmentPreference) => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(AUTH_KEY).then((data) => {
      if (data) setUser(JSON.parse(data) as AuthUser);
      setIsLoading(false);
    });
  }, []);

  const login = async (username: string, password: string): Promise<AuthUser> => {
    const found = USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) throw new Error('Credenciais inválidas');
    const authUser: AuthUser = {
      id: found.id,
      username: found.username,
      role: found.role,
      name: found.name,
    };
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
    setUser(authUser);
    return authUser;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const updateTreatment = async (pref: TreatmentPreference) => {
    if (!user) return;
    const updated: AuthUser = { ...user, treatmentPreference: pref };
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, updateTreatment }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
