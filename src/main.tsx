import React from 'react';
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from 'sonner';
import App from "./App.tsx";
import "./index.css";

// 性能优化：预加载关键CSS和字体
document.addEventListener('DOMContentLoaded', () => {
  // 预加载关键图片
  const preloadImages = [
    "https://space-static.coze.site/coze_space/7586530343399784767/upload/%E6%82%9F%E5%8C%A0%E7%A7%91%E6%8A%80%E6%96%B0logo_%E9%80%8F%E6%98%8E%E5%9B%BE_1_1773x665.png?sign=1768986300-68c1157e7b-0-c5b44db01cb272a00502d23b69ae4d77b92075dd0c673561f38462ddbac67ce7"
  ];
  
  preloadImages.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });
  
  // 优化字体加载
  document.documentElement.classList.add('font-loading');
  
  // 监听字体加载完成事件
  document.fonts.ready.then(() => {
    document.documentElement.classList.remove('font-loading');
    document.documentElement.classList.add('font-loaded');
  });
});

// 性能监控
if (process.env.NODE_ENV === 'production') {
  // 在生产环境中添加性能监控
  window.addEventListener('load', () => {
    const performanceData = {
      loadTime: window.performance.timing.loadEventEnd - window.performance.timing.navigationStart,
      domContentLoaded: window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart,
      firstPaint: window.performance.getEntriesByType('paint')[0]?.startTime || 0
    };
    
    // 可以将性能数据发送到服务器进行分析
    // console.log('Performance Data:', performanceData);
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster position="top-right" toastOptions={{
        duration: 3000,
        animation: "slide-in",
        dismissable: true
      }} />
    </BrowserRouter>
  </StrictMode>
);
