// 后台管理系统布局组件
import React, { useState, useEffect, useContext } from 'react';
import { 
  Route, Routes, Link, useLocation, useNavigate,
  Outlet, Navigate
} from 'react-router-dom';
import { 
  Menu as MenuIcon, X, Home, Package, Briefcase, 
  Newspaper, Users, Settings, LogOut, Bell, Search,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { AuthContext } from '@/contexts/authContext';
import Dashboard from './Dashboard';
import ServicesManagement from './ServicesManagement';
import SolutionsManagement from './SolutionsManagement';
import NewsManagement from './NewsManagement';
import PartnersManagement from './PartnersManagement';

// 侧边栏菜单项类型
interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  subMenu?: MenuItem[];
}

export default function AdminLayout() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // 检查是否登录
  useEffect(() => {
    // 从localStorage获取登录状态和token
    const savedAuth = localStorage.getItem('adminLoggedIn');
    const authToken = localStorage.getItem('authToken');
    const tokenExpiry = localStorage.getItem('tokenExpiry');
    
    // 验证token是否有效
    const isTokenValid = authToken && tokenExpiry && parseInt(tokenExpiry) > Date.now();
    
    // 如果未登录或token过期，重定向到登录页面
    if ((!savedAuth || !isTokenValid) && location.pathname !== '/login') {
      // 清除无效的认证信息
      localStorage.removeItem('adminLoggedIn');
      localStorage.removeItem('authToken');
      localStorage.removeItem('tokenExpiry');
      localStorage.removeItem('csrfToken');
      
      navigate('/login');
    }
    
  }, [isAuthenticated, location.pathname, navigate]);

  // 侧边栏菜单项
  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: '控制面板',
      icon: <Home className="h-5 w-5" />,
      path: '/admin/dashboard'
    },
    {
      id: 'services',
      label: '产品服务',
      icon: <Package className="h-5 w-5" />,
      path: '/admin/services'
    },
    {
      id: 'solutions',
      label: '解决方案',
      icon: <Briefcase className="h-5 w-5" />,
      path: '/admin/solutions'
    },
    {
      id: 'news',
      label: '新闻资讯',
      icon: <Newspaper className="h-5 w-5" />,
      path: '/admin/news'
    },
    {
      id: 'partners',
      label: '合作伙伴',
      icon: <Users className="h-5 w-5" />,
      path: '/admin/partners'
    },
    {
      id: 'settings',
      label: '系统设置',
      icon: <Settings className="h-5 w-5" />,
      path: '/admin/settings',
      subMenu: [
        {
          id: 'general',
          label: '基本设置',
          icon: <Settings className="h-4 w-4" />,
          path: '/admin/settings/general'
        },
        {
          id: 'users',
          label: '用户管理',
          icon: <Users className="h-4 w-4" />,
          path: '/admin/settings/users'
        },
        {
          id: 'security',
          label: '安全设置',
          icon: <Settings className="h-4 w-4" />,
          path: '/admin/settings/security'
        }
      ]
    }
  ];

  // 切换子菜单展开/折叠状态
  const toggleSubMenu = (menuId: string) => {
    setExpandedMenu(expandedMenu === menuId ? null : menuId);
  };

  // 处理登出
  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      logout();
      localStorage.removeItem('adminLoggedIn');
      navigate('/login');
    }
  };

  // 渲染菜单项
  const renderMenuItem = (item: MenuItem) => {
    const isActive = location.pathname === item.path;
    const hasSubMenu = item.subMenu && item.subMenu.length > 0;
    
    if (hasSubMenu) {
      return (
        <div key={item.id}>
          <button
            onClick={() => toggleSubMenu(item.id)}
            className={`flex items-center justify-between w-full px-4 py-3 text-left rounded-lg transition-colors ${
              expandedMenu === item.id 
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center">
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </div>
            {expandedMenu === item.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {expandedMenu === item.id && (
            <div className="pl-8 mt-1 mb-2">
              {item.subMenu?.map(subItem => (
                <Link
                  key={subItem.id}
                  to={subItem.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center w-full px-4 py-2 text-sm rounded-lg transition-colors ${
                    location.pathname === subItem.path
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {subItem.icon}
                  <span className="ml-2">{subItem.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }
    
    return (
      <Link
        key={item.id}
        to={item.path}
        onClick={() => setMobileMenuOpen(false)}
        className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
          isActive
            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        {item.icon}
        <span className="ml-3">{item.label}</span>
      </Link>
    );
  };

  // 如果未登录且不在登录页面，返回null以避免渲染布局
  if (!isAuthenticated && location.pathname !== '/login') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 移动端菜单遮罩 */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      {/* 侧边栏 */}
      <aside 
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* 侧边栏头部 */}
           <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <img 
                src="https://space-static.coze.site/coze_space/7586530343399784767/upload/%E6%82%9F%E5%8C%A0%E7%A7%91%E6%8A%80%E6%96%B0logo_%E9%80%8F%E6%98%8E%E5%9B%BE_1_1773x665.png?sign=1768986300-68c1157e7b-0-c5b44db01cb272a00502d23b69ae4d77b92075dd0c673561f38462ddbac67ce7" 
                alt="悟匠科技" 
                className="h-8 object-contain" 
              />
              <h1 className="text-xl font-bold ml-2 hidden md:block">后台管理系统</h1>
            </div>
          </div>
          
          {/* 侧边栏导航 */}
          <nav className="flex-1 px-4 py-6 overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map(item => renderMenuItem(item))}
            </div>
          </nav>
          
          {/* 侧边栏底部 */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button 
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span>退出登录</span>
            </button>
          </div>
        </div>
      </aside>
      
      {/* 主内容区域 */}
      <div className={`transition-all duration-300 md:ml-64 min-h-screen`}>
        {/* 顶部导航 */}
        <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-30">
          <div className="px-4 py-3 flex items-center justify-between">
            {/* 移动端菜单按钮 */}
            <button 
              className="md:hidden p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
            
            {/* 移动端标题 */}
            <h1 className="md:hidden font-bold">后台管理系统</h1>
            
            {/* 空元素用于对齐 */}
            <div className="md:hidden"></div>
            
            {/* 搜索和通知 */}
            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索..."
                  className="pl-10 pr-4 py-2 w-64 bg-gray-100 dark:bg-gray-700 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
              
              <button className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </header>
        
        {/* 主内容 */}
        <main className="p-0 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}