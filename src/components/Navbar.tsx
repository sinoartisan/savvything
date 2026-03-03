import React, { useState, useEffect, useCallback } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  ArrowDown 
} from 'lucide-react';
import { throttle } from '@/lib/utils';

interface NavbarProps {
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);

  // 节流处理滚动事件，提高性能
  const handleScroll = useCallback(
    throttle(() => {
      setScrollPosition(window.scrollY);
    }, 100),
    []
  );

  // 处理滚动事件，用于导航栏样式变化
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // 平滑滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // 阻止链接默认行为并处理导航
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // 如果是当前页面，不进行操作
    if (window.location.pathname === href && window.scrollY === 0) {
      e.preventDefault();
      return;
    }
    
    // 处理导航
    if (href.startsWith('/')) {
      // 对于内部链接，使用react-router的导航
      // 如果是移动菜单打开状态，关闭它
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollPosition > 50 ? "bg-white shadow-md py-2" : "bg-transparent py-4"}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <a href="/" className="no-drag" onClick={(e) => handleNavigation(e, '/')}>
            <img
              src="https://space-static.coze.site/coze_space/7586530343399784767/upload/%E6%82%9F%E5%8C%A0%E7%A7%91%E6%8A%80%E6%96%B0logo_%E9%80%8F%E6%98%8E%E5%9B%BE_1_1773x665.png?sign=1768986300-68c1157e7b-0-c5b44db01cb272a00502d23b69ae4d77b92075dd0c673561f38462ddbac67ce7"
              alt="悟匠科技"
              className="h-10 object-contain" 
              loading="eager"
            />
          </a>
        </div>
        
        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center space-x-8">
          <a 
            href="/" 
            className={`text-black hover:text-blue-600 transition-colors ${currentPage === 'home' ? 'font-medium border-b-2 border-blue-600' : ''}`}
            onClick={(e) => handleNavigation(e, '/')}
          >
            首页
          </a>
          <a
            href="/services"
            className={`text-black hover:text-blue-600 transition-colors ${currentPage === 'services' ? 'font-medium border-b-2 border-blue-600' : ''}`}
            onClick={(e) => handleNavigation(e, '/services')}
          >
            产品服务
          </a>
          <a
            href="/solutions"
            className={`text-black hover:text-blue-600 transition-colors ${currentPage === 'solutions' ? 'font-medium border-b-2 border-blue-600' : ''}`}
            onClick={(e) => handleNavigation(e, '/solutions')}
          >
            解决方案
          </a>
          <a
            href="/news"
            className={`text-black hover:text-blue-600 transition-colors ${currentPage === 'news' ? 'font-medium border-b-2 border-blue-600' : ''}`}
            onClick={(e) => handleNavigation(e, '/news')}
          >
            新闻资讯
          </a>
          <a
            href="/about"
            className={`text-black hover:text-blue-600 transition-colors ${currentPage === 'about' ? 'font-medium border-b-2 border-blue-600' : ''}`}
            onClick={(e) => handleNavigation(e, '/about')}
          >
            关于我们
          </a>
        </nav>
        
         {/* 桌面联系方式 */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center text-blue-800">
            <Phone size={16} className="mr-1 text-black" />
            <span className="text-black">010-51030589</span>
          </div>
        </div>
        
        {/* 移动端菜单按钮 */}
        <button
          className="md:hidden text-blue-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "关闭菜单" : "打开菜单"}
          type="button"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* 移动端菜单 */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full transform transition-transform duration-300 ease-in-out">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a
              href="/"
              className={`text-black hover:text-blue-600 transition-colors py-2 border-b border-gray-100 ${currentPage === 'home' ? 'font-medium' : ''}`}
              onClick={(e) => handleNavigation(e, '/')}
            >
              首页
            </a>
            <a
              href="/services"
              className={`text-black hover:text-blue-600 transition-colors py-2 border-b border-gray-100 ${currentPage === 'services' ? 'font-medium' : ''}`}
              onClick={(e) => handleNavigation(e, '/services')}
            >
              产品服务
            </a>
            <a
              href="/solutions"
              className={`text-black hover:text-blue-600 transition-colors py-2 border-b border-gray-100 ${currentPage === 'solutions' ? 'font-medium' : ''}`}
              onClick={(e) => handleNavigation(e, '/solutions')}
            >
              解决方案
            </a>
            <a
              href="/news"
              className={`text-black hover:text-blue-600 transition-colors py-2 border-b border-gray-100 ${currentPage === 'news' ? 'font-medium' : ''}`}
              onClick={(e) => handleNavigation(e, '/news')}
            >
              新闻资讯
            </a>
            <a
              href="/about"
              className={`text-black hover:text-blue-600 transition-colors py-2 border-b border-gray-100 ${currentPage === 'about' ? 'font-medium' : ''}`}
              onClick={(e) => handleNavigation(e, '/about')}
            >
              关于我们
            </a>
             <div className="flex flex-col space-y-2 pt-2">
                <div className="flex items-center text-blue-800">
                  <Phone size={16} className="mr-1 text-black" />
                  <span className="text-black">010-51030589</span>
                </div>
              </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;