import React, { useState, useEffect, useCallback } from 'react';
import { Phone, MapPin, Mail, ArrowUp } from 'lucide-react';
import { throttle } from '@/lib/utils';

const Footer: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // 节流处理滚动事件，提高性能
  const handleScroll = useCallback(
    throttle(() => {
      const position = window.pageYOffset;
      setShowScrollTop(position > 500);
      
      // 检测页脚是否进入视口
      const footer = document.querySelector('footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setIsVisible(rect.top < window.innerHeight && rect.bottom >= 0);
      }
    }, 100),
    []
  );

  // 检测页面滚动位置以显示/隐藏返回顶部按钮
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    
    // 初始检查一次
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // 平滑滚动到顶部
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className={`bg-gray-900 text-white py-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* 公司信息 */}
          <div className="transform transition-transform duration-500 hover:scale-[1.02]">
            <div className="mb-6">
              <img
                src="https://space-static.coze.site/coze_space/7586530343399784767/upload/%E6%82%9F%E5%8C%A0%E7%A7%91%E6%8A%80%E6%96%B0logo_%E9%80%8F%E6%98%8E%E5%9B%BE_1_1773x665.png?sign=1768986300-68c1157e7b-0-c5b44db01cb272a00502d23b69ae4d77b92075dd0c673561f38462ddbac67ce7"
                alt="悟匠科技"
                className="h-12 object-contain mb-4" />
            </div>
            <p className="text-gray-400 mb-6">
              悟匠科技致力于为企业提供全方位的数字化转型解决方案，让科技赋能业务，创造更大价值。
            </p>
            
            {/* 联系方式 */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Phone size={16} className="mr-2 text-blue-400" />
                <span>010-51030589</span>
              </div>
              <div className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Mail size={16} className="mr-2 text-blue-400" />
                <span>info@savvytech.com</span>
              </div>
              <div className="flex items-start text-gray-400 hover:text-white transition-colors">
                <MapPin size={16} className="mr-2 mt-1 text-blue-400" />
                <span>北京市北京经济技术开发区科创十三街29号院一区2号楼13层1302-A30</span>
              </div>
            </div>
            
            {/* 社交媒体图标 */}
            <div className="mt-6 flex space-x-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <a 
                  key={social} 
                  href={`#${social}`} 
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                  aria-label={`访问我们的${social === 'facebook' ? 'Facebook' : social === 'twitter' ? 'Twitter' : social === 'instagram' ? 'Instagram' : 'LinkedIn'}页面`}
                >
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          {/* 关于悟匠 */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white relative inline-block">
              <span className="absolute -left-4 -top-1 text-blue-500 text-xl opacity-0 group-hover:opacity-100 transition-opacity">|</span>
              <span className="group inline-block">关于悟匠
                <span className="absolute bottom-[-6px] left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </span>
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                公司简介
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                团队介绍
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                合作伙伴
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                加入我们
              </a></li>
            </ul>
          </div>
          
          {/* 产品服务 */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white relative inline-block">
              <span className="absolute -left-4 -top-1 text-blue-500 text-xl opacity-0 group-hover:opacity-100 transition-opacity">|</span>
              <span className="group inline-block">产品服务
                <span className="absolute bottom-[-6px] left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </span>
            </h3>
            <ul className="space-y-3">
              <li><a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                定制化设计开发
              </a></li>
              <li><a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                多平台小程序开发
              </a></li>
              <li><a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                行业互联网平台
              </a></li>
              <li><a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-1 h-1 bg-blue-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                AI+行业智能化
              </a></li>
            </ul>
          </div>
          
          {/* 联系与订阅 */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white relative inline-block">
              <span className="absolute -left-4 -top-1 text-blue-500 text-xl opacity-0 group-hover:opacity-100 transition-opacity">|</span>
              <span className="group inline-block">联系咨询
                <span className="absolute bottom-[-6px] left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </span>
            </h3>
            <p className="text-gray-400 mb-4">
              订阅我们的新闻资讯，获取最新技术趋势和行业洞察
            </p>
            <div className="flex mb-6">
              <input 
                type="email" 
                placeholder="您的邮箱地址" 
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-md transition-colors">
                订阅
              </button>
            </div>
            
           <a 
               href="mailto:info@savvytech.com" 
               className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 hover:shadow-lg"
             >
               <Mail size={16} />
               <span>联系我们</span>
             </a>
          </div>
        </div>
        
        {/* 版权信息 */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              Copyright © 2012-2025 北京悟匠科技有限公司 京ICP备19055542-2
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">隐私政策</a>
              <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">服务条款</a>
              <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">法律声明</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* 返回顶部按钮 */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg transform transition-all duration-300 hover:bg-blue-700 hover:scale-110 focus:outline-none ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="返回顶部"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;