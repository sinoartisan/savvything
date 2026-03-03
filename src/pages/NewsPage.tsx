import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Phone, 
  ChevronRight,
  Calendar,
  Newspaper,
  TrendingUp,
  ArrowDown,
  Eye
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'sonner';

// 新闻数据接口
interface NewsItem {
  id: number;
  title: string;
  date: string;
  views: number;
  imageUrl: string;
  category: string;
}

// 模拟新闻数据
const newsData: NewsItem[] = [
  {
    id: 1,
    title: "双剑平台的版权防护创新成果孵化，赋能中小企业创新发展",
    date: "2024-04-12",
    views: 2154,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=technology%20copyright%20protection%20platform%20innovation%20development&sign=7344816a61b2499f7eb5222015dbd077",
    category: "公司动态"
  },
  {
    id: 2,
    title: "数字经济时代下的企业转型策略研究",
    date: "2024-04-10",
    views: 1876,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=digital%20economy%20business%20transformation%20strategy%20research&sign=a7ca0e297bc1ec30adcfaa3fd5178833",
    category: "行业动态"
  },
  {
    id: 3,
    title: "智慧物流解决方案助力供应链效率提升",
    date: "2024-04-08",
    views: 1563,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=smart%20logistics%20solution%20supply%20chain%20efficiency&sign=007a5690391b3431e62f96ec3381c4f6",
    category: "产品服务"
  },
  {
    id: 4,
    title: "人工智能技术在客户服务领域的创新应用",
    date: "2024-04-05",
    views: 1425,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=artificial%20intelligence%20customer%20service%20innovation&sign=4766d868381a21bd7f25abb965998f99",
    category: "技术前沿"
  },
  {
    id: 5,
    title: "大数据分析如何驱动企业决策优化",
    date: "2024-04-01",
    views: 1298,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=big%20data%20analytics%20business%20decision%20optimization&sign=bfa04b30f4b32e5161fc8daf6c537b55",
    category: "行业动态"
  },
  {
    id: 6,
    title: "物联网技术在智慧城市建设中的实践案例",
    date: "2024-03-28",
    views: 1156,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=iot%20technology%20smart%20city%20construction%20case&sign=1f99e676f0a3154a44131ca2fb0c818d",
    category: "解决方案"
  }
];

// 热点资讯数据
const trendingNewsData: NewsItem[] = [
  {
    id: 7,
    title: "双剑平台的版权防护创新成果孵化，赋能中小企业创新发展",
    date: "2024-04-12",
    views: 2154,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=digital%20platform%20business%20innovation%20development&sign=751b731eec1e8105305dacb63373dcef",
    category: "公司动态"
  },
  {
    id: 8,
    title: "人工智能技术在客户服务领域的创新应用",
    date: "2024-04-05",
    views: 1425,
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=ai%20technology%20customer%20experience%20innovation&sign=9dab922acdb57144d9d689ed114da236",
    category: "技术前沿"
  }
];

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    news: false,
    trending: false
  });
  const [activeSlide, setActiveSlide] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState<Record<string, boolean>>({});
  
  // 用于监听元素是否进入视口
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({
    news: null,
    trending: null
  });
  
  // 处理滚动事件
  const handleScroll = () => {
    // 检测元素是否可见，用于滚动动画
    Object.entries(sectionsRef.current).forEach(([key, element]) => {
      if (element) {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
        setVisibleSections(prev => ({ ...prev, [key]: isVisible }));
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    // 初始检查
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // 图片加载完成处理
  const handleImageLoad = (id: string) => {
    setImagesLoaded(prev => ({ ...prev, [id]: true }));
  };
  
  // 切换热点资讯轮播
  const scrollTrending = (direction: "left" | "right") => {
    const container = document.querySelector(".trending-scroll-container");
    
    if (container) {
      const cardWidth = 300 + 24; // 卡片宽度 + 间距
      if (direction === "left") {
        setActiveSlide(prev => Math.max(0, prev - 1));
        // 添加平滑滚动效果
        container.scrollTo({
          left: container.scrollLeft - cardWidth,
          behavior: 'smooth'
        });
      } else {
        setActiveSlide(prev => Math.min(trendingNewsData.length - 2, prev + 1));
        // 添加平滑滚动效果
        container.scrollTo({
          left: container.scrollLeft + cardWidth,
          behavior: 'smooth'
        });
      }
    }
  };
  
  // 过滤新闻
  const filteredNews = activeTab === 'all' 
    ? newsData 
    : newsData.filter(news => news.category === activeTab);
  
  // 获取所有分类
  const categories = ['all', ...Array.from(new Set(newsData.map(news => news.category)))];
  
  // 分页数据
  const totalPages = 5;
  const currentPage = 1;
  
  // 平滑滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // 查看新闻详情
  const handleViewNewsDetail = (newsId: number) => {
    toast.info(`查看新闻ID: ${newsId} 的详情`);
    // 这里可以添加跳转到新闻详情页的逻辑
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* 导航栏 */}
      <Navbar currentPage="news" />

      <main>
        {/* Banner 区域 */}
        <section
          className="relative pt-24 h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/90 z-10"></div>
            {/* 新闻资讯主题背景图 */}
            <img
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=news%20media%20technology%20platform%20digital%20newsroom%20with%20data%20visualization&sign=fdfb279523174b44a44da9fe727ccf68"
              alt="News background"
              className="w-full h-full object-cover" />
          </div>
          
          <div className="container mx-auto px-4 z-20 text-center">
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">新闻资讯</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              及时了解公司动态、行业资讯和技术前沿
            </p>
            <button 
              className="mt-8 bg-white/20 hover:bg-white/30 text-white border border-white/40 px-6 py-3 rounded-md backdrop-blur-sm transition-all duration-300 flex items-center gap-2 mx-auto animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
              onClick={() => document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>了解更多</span>
              <ArrowDown size={16} className="animate-bounce" />
            </button>
          </div>
        </section>

        {/* 新闻资讯内容区域 */}
        <section 
          id="news" 
          className="py-16 bg-white"ref={el => sectionsRef.current.news = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.news ? 1 : 0,
                transform: visibleSections.news ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Newspaper size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">最新资讯</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                了解行业动态、技术前沿和公司最新发展
              </p>
            </div>
            
            {/* 新闻分类标签 */}
            <div className="flex overflow-x-auto scrollbar-hide space-x-2 mb-10">
              {categories.map(category => (
                <button 
                  key={category}
                  className={`px-4 py-2 rounded-md text-sm whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
                    activeTab === category 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                  onClick={() => setActiveTab(category)}
                >
                  {category === 'all' ? '全部' : category}
                </button>
              ))}
            </div>
            
            {/* 新闻列表 */}
            <div className="space-y-8">
              {filteredNews.map((news, index) => (
                <div 
                  key={news.id}
                  className={`flex flex-col md:flex-row gap-6 items-start md:items-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-500 ${
                    visibleSections.news ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  } cursor-pointer`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  onClick={() => handleViewNewsDetail(news.id)}
                >
                  <div className="w-full md:w-1/4">
                    <div className="relative rounded-lg overflow-hidden shadow-sm h-40 md:h-48 group">
                      {/* 图片加载前显示骨架屏 */}
                      {!imagesLoaded[`news-${news.id}`] && (
                        <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                      )}
                      <img 
                        src={news.imageUrl} 
                        alt={news.title}
                        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imagesLoaded[`news-${news.id}`] ? 'opacity-100' : 'opacity-0'}`}
                        onLoad={() => handleImageLoad(`news-${news.id}`)}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  
                  <div className="w-full md:w-3/4">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        news.category === "公司动态" ? "bg-blue-100 text-blue-800" :
                        news.category === "行业动态" ? "bg-green-100 text-green-800" :
                        news.category === "技术前沿" ? "bg-purple-100 text-purple-800" :
                        news.category === "产品服务" ? "bg-amber-100 text-amber-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>
                        {news.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar size={14} className="mr-1" />
                        <span>{news.date}</span>
                      </div>
                      <div className="text-gray-500 text-sm">
                        <Eye size={14} className="mr-1" />
                        {news.views}
                      </div>
                    </div>
                    
                    <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors group-hover:underline">
                      {news.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      由国家高新技术企业评审标准，是我国高新技术企业认定管理工作的重要组成部分，为我国经济高质量发展提供动力。
                    </p>
                    
                    <button className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group">
                      <span>查看详情</span>
                      <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 分页 */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                <button 
                  className="w-10 h-10 flex items-center justify-center rounded-md text-gray-600 hover:bg-blue-50 transition-colors transform hover:-translate-y-0.5 duration-200"
                  disabled={currentPage === 1}
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button 
                    key={index + 1}
                    className={`w-10 h-10 flex items-center justify-center rounded-md transition-all transform hover:scale-105 duration-200 ${
                      index + 1 === currentPage 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-gray-600 hover:bg-blue-50'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
                
                <button 
                  className="w-10 h-10 flex items-center justify-center rounded-md text-gray-600 hover:bg-blue-50 transition-colors transform hover:-translate-y-0.5 duration-200"
                  disabled={currentPage === totalPages}
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
            
            {/* 上一篇/下一篇 */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center mb-4 md:mb-0">
                <span className="text-gray-500 mr-2">上一篇：</span>
                <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors line-clamp-1 max-w-xs md:max-w-md">
                  双剑平台的版权防护创新成果孵化，赋能中小企业创新发展
                </a>
              </div>
              
              <div className="flex items-center">
                <span className="text-gray-500 mr-2">下一篇：</span>
                <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors line-clamp-1 max-w-xs md:max-w-md">
                  双剑平台的版权防护创新成果孵化，赋能中小企业创新发展
                </a>
              </div>
            </div>
          </div>
        </section>
        
        {/* 热点资讯轮播 */}
        <section 
          id="trending" 
          className="py-16 bg-gray-50"
          ref={el => sectionsRef.current.trending = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.trending ? 1 : 0,
                transform: visibleSections.trending ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <TrendingUp size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-xl mr-3 text-blue-600">|</span>
                热点资讯
              </h2>
            </div>
            
            <div className="relative">
              {/* 左侧滚动按钮 */}
              <button
                className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center shadow-md z-20 hidden md:flex transition-transform hover:-translate-x-1"
                onClick={() => scrollTrending("left")}
                disabled={activeSlide === 0}
                style={{
                  left: "-20px",
                  opacity: activeSlide === 0 ? 0.5 : 1,
                  cursor: activeSlide === 0 ? 'not-allowed' : 'pointer'
                }}
                aria-label="向左滚动"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              
              {/* 轮播内容 */}
              <div
                className="trending-scroll-container overflow-x-auto pb-8 scrollbar-hide">
                <div className="flex space-x-6 justify-center min-w-max">
                  {trendingNewsData.map((news, index) => (
                    <div
                      key={news.id}
                      className={`bg-white rounded-lg shadow-md overflow-hidden w-full max-w-[300px] transition-all duration-300 hover:shadow-xl flex-shrink-0 flex flex-col ${
                        visibleSections.trending ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                      } cursor-pointer transform hover:-translate-y-1`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                      onClick={() => handleViewNewsDetail(news.id)}
                    >
                      <div
                        className="overflow-hidden rounded-t-md shadow-md"
                        style={{
                          height: "180px"
                        }}>
                        <img
                          src={news.imageUrl}
                          alt={news.title}
                          className={`w-full h-full object-cover transition-all duration-700 hover:scale-105 ${imagesLoaded[`trending-${news.id}`] ? 'opacity-100' : 'opacity-0'}`}
                          onLoad={() => handleImageLoad(`trending-${news.id}`)}
                          loading="lazy"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center space-x-2 mb-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            news.category === "公司动态" ? "bg-blue-100 text-blue-800" :
                            news.category === "行业动态" ? "bg-green-100 text-green-800" :
                            news.category === "技术前沿" ? "bg-purple-100 text-purple-800" :
                            "bg-gray-100 text-gray-800"
                          }`}>
                            {news.category}
                          </span>
                          <div className="text-gray-500 text-xs">
                            {news.date}
                          </div>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors line-clamp-2">
                          {news.title}
                        </h3>
                        <p className="text-gray-600 mb-4 flex-grow line-clamp-2 text-sm">
                          由国家高新技术企业评审标准，是我国高新技术企业认定管理工作的重要组成部分...
                        </p>
                        <button className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group text-sm">
                          <span>查看详情</span>
                          <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* 右侧滚动按钮 */}
              <button
                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center shadow-md z-20 hidden md:flex transition-transform hover:translate-x-1"
                onClick={() => scrollTrending("right")}
                disabled={activeSlide >= trendingNewsData.length - 2}
                style={{
                  right: "-20px",
                  opacity: activeSlide >= trendingNewsData.length - 2 ? 0.5 : 1,
                  cursor: activeSlide >= trendingNewsData.length - 2 ? 'not-allowed' : 'pointer'
                }}
                aria-label="向右滚动"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
}