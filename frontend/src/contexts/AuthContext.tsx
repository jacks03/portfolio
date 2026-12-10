
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import api from "../services/api";

import {
  loginUser,
  getCurrentUser,
  type AuthUser,
  type LoginInput,
} from "../services/auth.service";

import { AuthContext } from "./auth-context";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem("admin_token");
    delete api.defaults.headers.common.Authorization;
    setUser(null);
  };

  const login = async (credentials: LoginInput) => {
    const response = await loginUser(credentials);
    const { user, token } = response.data;

    localStorage.setItem("admin_token", token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    setUser(user);
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        setLoading(false);
        return;
      }

      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        localStorage.removeItem("admin_token");
        delete api.defaults.headers.common.Authorization;
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
