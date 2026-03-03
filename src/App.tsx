import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import ServicesPage from "@/pages/ServicesPage";
import SolutionsPage from "@/pages/SolutionsPage";
import NewsPage from "@/pages/NewsPage";
import AboutPage from "@/pages/AboutPage";
import AdminLayout from "@/pages/admin/AdminLayout";
import Dashboard from "@/pages/admin/Dashboard";
import ServicesManagement from "@/pages/admin/ServicesManagement";
import SolutionsManagement from "@/pages/admin/SolutionsManagement";
import NewsManagement from "@/pages/admin/NewsManagement";
import PartnersManagement from "@/pages/admin/PartnersManagement";
import GeneralSettings from "@/pages/admin/Settings/GeneralSettings";
import UserSettings from "@/pages/admin/Settings/UserSettings";
import SecuritySettings from "@/pages/admin/Settings/SecuritySettings";
import { useState, useEffect } from "react";
import { AuthContext } from '@/contexts/authContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';

export default function App() {
  // 从localStorage获取登录状态
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('adminLoggedIn') === 'true';
  });

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminLoggedIn');
    // 清除会话token
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenExpiry');
  };

  // 监听localStorage变化
  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(localStorage.getItem('adminLoggedIn') === 'true');
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 检查token是否过期
  useEffect(() => {
    const checkTokenExpiry = () => {
      const tokenExpiry = localStorage.getItem('tokenExpiry');
      if (tokenExpiry) {
        const now = Date.now();
        if (now > parseInt(tokenExpiry)) {
          logout();
        }
      }
    };

    // 初始检查
    checkTokenExpiry();
    
    // 每5分钟检查一次
    const interval = setInterval(checkTokenExpiry, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [logout]);

  return (
    <ErrorBoundary>
      <AuthContext.Provider
        value={{ isAuthenticated, setIsAuthenticated, logout }}
      >
        <Routes>
          {/* 前台页面 */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/about" element={<AboutPage />} />
          
          {/* 登录页面 */}
          <Route 
            path="/login" 
            element={isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <Login />} 
          />
          
          {/* 后台管理系统 */}
          <Route 
            path="/admin/*" 
            element={isAuthenticated ? <AdminLayout /> : <Navigate to="/login" replace />} 
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="services" element={<ServicesManagement />} />
            <Route path="solutions" element={<SolutionsManagement />} />
            <Route path="news" element={<NewsManagement />} />
            <Route path="partners" element={<PartnersManagement />} />
            {/* 设置页面 */}
            <Route path="settings">
              <Route index element={<Navigate to="/admin/settings/general" replace />} />
              <Route path="general" element={<GeneralSettings />} />
              <Route path="users" element={<UserSettings />} />
              <Route path="security" element={<SecuritySettings />} />
            </Route>
          </Route>
          
          {/* 404页面 */}
          <Route path="*" element={<div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center p-8 bg-white rounded-lg shadow-md">
              <h1 className="text-9xl font-bold text-gray-200 mb-4">404</h1>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">页面不存在</h2>
              <p className="text-gray-600 mb-6">您访问的页面不存在或已被移除</p>
              <a href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors">
                返回首页
              </a>
            </div>
          </div>} />
        </Routes>
      </AuthContext.Provider>
    </ErrorBoundary>
  );
}
