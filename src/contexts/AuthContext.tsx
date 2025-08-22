'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/services/auth';
import { getGlobalSettings } from '@/services/global';

// Interfaces
interface User {
  id: number;
  username: string;
  email: string;
  confirmed: boolean;
  blocked: boolean;
}

interface GlobalData {
  id: number;
  hotelName: string;
  hotelAddress: string;
  hotelCity: string;
  hotelCountry: string;
  hotelPostalCode: string;
  hotelEmail: string;
  hotelPhone: string;
  hotelDescription: string;
  hotelLogo?: string;
  hotelImages?: string[];
  locale: string;
  localizations?: string[];
}

interface AuthContextType {
  user: User | null;
  jwt: string | null;
  globalData: GlobalData | null;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

// Contexte
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [jwt, setJwt] = useState<string | null>(null);
  const [globalData, setGlobalData] = useState<GlobalData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Charger les données depuis localStorage au démarrage (côté client uniquement)
  useEffect(() => {
    const storedJwt = localStorage.getItem('jwt');
    const storedUser = localStorage.getItem('user');

    if (storedJwt && storedUser) {
      setJwt(storedJwt);
      setUser(JSON.parse(storedUser));
      fetchGlobalSettings(storedJwt);
    }

    setIsLoading(false);
  }, []);

  // Récupérer les données globales de l'hôtel
  const fetchGlobalSettings = async (token: string) => {
    try {
      const data = await getGlobalSettings(token);
      setGlobalData(data);
    } catch (error) {
      console.error('Erreur lors de la récupération des données globales:', error);
    }
  };

  // Connexion
  const handleLogin = async (identifier: string, password: string) => {
    try {
      const data = await login(identifier, password);
      setJwt(data.jwt);
      setUser(data.user);
      localStorage.setItem('jwt', data.jwt);
      localStorage.setItem('user', JSON.stringify(data.user));
      fetchGlobalSettings(data.jwt);
      router.push('/dashboard');
    } catch (error) {
      throw error;
    }
  };

  // Déconnexion
  const handleLogout = () => {
    setUser(null);
    setJwt(null);
    setGlobalData(null);
    localStorage.removeItem('jwt');
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{ user, jwt, globalData, login: handleLogin, logout: handleLogout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};