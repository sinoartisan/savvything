import React from 'react';
import { createContext } from "react";

// 定义AuthContext的类型
interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  logout: () => void;
  authToken?: string;
  setAuthToken?: (token: string, expiry: number) => void;
}

// 创建并导出AuthContext
export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  logout: () => {},
  authToken: undefined,
  setAuthToken: () => {},
});