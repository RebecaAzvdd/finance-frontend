"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api, setAuthToken } from "../services/api";

// Interface do contexto
interface AuthContextData {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

// Criação do contexto
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// Provider do Auth
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);

  // Carrega token do localStorage ao iniciar
  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) {
      setToken(t);
      setAuthToken(t); // Configura Axios
    }
  }, []);

  // Login
  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const t = res.data.access_token;
      if (!t) throw new Error("Token não recebido do backend");
      setToken(t);
      setAuthToken(t);
      localStorage.setItem("token", t);
    } catch (err: any) {
      throw new Error(err.response?.data?.message || err.message);
    }
  };

  // Registro
  const register = async (name: string, email: string, password: string) => {
    try {
      const res = await api.post("/auth/register", { name, email, password });
      const t = res.data.access_token;
      if (!t) throw new Error("Token não recebido do backend");
      setToken(t);
      setAuthToken(t);
      localStorage.setItem("token", t);
    } catch (err: any) {
      throw new Error(err.response?.data?.message || err.message);
    }
  };

  // Logout
  const logout = () => {
    setToken(null);
    setAuthToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar em componentes
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro do AuthProvider");
  return context;
};