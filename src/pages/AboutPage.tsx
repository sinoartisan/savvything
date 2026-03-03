import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail,
  Calendar,
  ArrowRight,
  Building,
  ArrowDown,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// 公司理念数据
const companyValues = [
  {
    id: 1,
    title: "细致专注",
    description: "打造完善产品体验",
    icon: "🔍"
  },
  {
    id: 2,
    title: "打造全链条",
    description: "构建互联网生态",
    icon: "⛓️"
  },
  {
    id: 3,
    title: "必达的使命",
    description: "成为行业优秀服务商",
    icon: "🎯"
  },
  {
    id: 4,
    title: "探索实践",
    description: "前沿技术精心研究",
    icon: "🔬"
  }
];

// 统计数据
const statsData = [
  {
    year: "2017年",
    value: "24",
    label: "核心成员",
    icon: "👥"
  },
  {
    year: "",
    value: "10",
    label: "行业覆盖",
    icon: "📊"
  },
  {
    year: "",
    value: "8+",
    label: "技术专利",
    icon: "🔧"
  },
  {
    year: "",
    value: "100+",
    label: "合作客户",
    icon: "🤝"
  }
];

export default function AboutPage() {
  // 状态管理
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    about: false,
    values: false,
    contact: false
  });
  const [imagesLoaded, setImagesLoaded] = useState<Record<string, boolean>>({});
  
  // 用于监听元素是否进入视口
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({
    about: null,
    values: null,
    contact: null
  });

  // 处理滚动事件
  const handleScroll = () => {
    setScrollPosition(window.scrollY);
    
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

  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加表单提交逻辑
    toast.success('感谢您的留言，我们将尽快与您联系！');
    e.currentTarget.reset();
  };

  // 平滑滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* 导航栏 */}
      <Navbar currentPage="about" />

      <main>
        {/* Banner 区域 - 蓝色网格+世界地图样式 */}
        <section
          className="relative pt-24 h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* 使用设计图中提供的背景样式 */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/90 z-10"></div>
            <div className="absolute inset-0 bg-[url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=technology%20company%20about%20us%20banner%20with%20world%20map%20digital%20network&sign=7c903879ab205e719a9d7ab7f9553c7e')] bg-cover bg-center opacity-40 z-0"></div>
            
            {/* 添加数字网格背景效果 */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMxLjIgMCAyLjEuOSAyLjEgMi4xIDAgMS4yLS45IDIuMS0yLjEgMi4xLTEuMiAwLTIuMS0uOS0yLjEtMi4xIDAtMS4yLjktMi4xIDIuMS0yLjF6TTQ4IDE4YzEuMiAwIDIuMS45IDIuMSAyLjEgMCAxLjItLjkgMi4xLTIuMSAyLjEtMS4yIDAtMi4xLS45LTIuMS0yLjEgMC0xLjIuOS0yLjEgMi4xLTIuMXptLTEyIDEyaDEySDR8bTAgMTJoMTJIMzZ6TTQ4IDQ4aC0xMnpNMTIgMzRoMThWMTRINDE2ek0yNCAzNGg2VjE0aC02em0xMiAwdjE0aC02VjM0aDZ6IiBmaWxsPSIjZmZmZmZmMjAiLz48cGF0aCBkPSJNMCAwaDYwdjYwSDB6IiBmaWxsPSJub25lIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMSIvPjwvZz48L3N2Zz4=')] opacity-10 z-0"></div>
          </div>
          
          <div className="container mx-auto px-4 z-20 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">关于我们</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              悟匠科技—定制化开发营销运营服务商
            </p>
            <button 
              className="mt-8 bg-white/20 hover:bg-white/30 text-white border border-white/40 px-6 py-3 rounded-md backdrop-blur-sm transition-all duration-300 flex items-center gap-2 mx-auto animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>了解更多</span>
              <ArrowDown size={16} className="animate-bounce" />
            </button>
          </div>
        </section>

        {/* 公司简介部分 */}
        <section 
          id="about" 
          className="py-16 bg-white"
          ref={el => sectionsRef.current.about = el}
        >
          <div className="container mx-auto px-4">
            {/* 内容区域 */}
            <div className="w-full">
              <h2 className="text-3xl font-bold text-blue-800 mb-6 flex items-center">
                <span className="text-xl mr-3 text-blue-600">|</span>
                公司简介
              </h2>
              
              <div className="flex flex-col md:flex-row gap-8 mb-12">
                <div 
                  className="w-full md:w-1/2"
                  style={{
                    opacity: visibleSections.about ? 1 : 0,
                    transform: visibleSections.about ? 'translateX(0)' : '-translateX(20px)',
                    transition: 'opacity 0.6s ease, transform 0.6s ease'
                  }}
                >
                  <div className="relative rounded-lg overflow-hidden shadow-lg transform transition-all duration-500 hover:shadow-xl hover:scale-[1.02]">
                    {!imagesLoaded['about-banner'] && (
                      <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                    )}
                    <img src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=modern%20technology%20company%20office%20team%20collaboration&sign=1c999ab1f6a07cc5c694364903692bbd" 
                      alt="公司简介" 
                      className={`w-full h-auto object-cover transition-opacity duration-500 ${imagesLoaded['about-banner'] ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => handleImageLoad('about-banner')}
                      loading="lazy"
                    />
                  </div>
                </div>
                
                <div 
                  className="w-full md:w-1/2"
                  style={{
                    opacity: visibleSections.about ? 1 : 0,
                    transform: visibleSections.about ? 'translateX(0)' : 'translateX(20px)',
                    transition: 'opacity 0.6s ease, transform 0.6s ease',
                    transitionDelay: '100ms'
                  }}
                >
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    悟匠科技—定制化开发营销运营服务商
                  </p>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    我们旨在为企业定义变革、创造创新的方式，助力决策者、企业家和创业者提升运营效率。通过定制化设计开发服务，帮助企业建立品牌网站、移动应用、微信小程序等数字化资产，满足企业在线化、数据化、智能化的发展需求。
                  </p>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    成立至今，我们已与众多知名企业建立深度合作，参与多个行业标杆项目，为行业发展提供专业的技术支持和服务保障。
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {statsData.map((stat, index) => (
                      <div 
                        key={index} 
                        className={`text-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all duration-500 ${visibleSections.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        style={{ transitionDelay: `${index * 100 + 200}ms` }}
                      >
                        {stat.year && <p className="text-blue-600 mb-2">{stat.year}</p>}
                        <div className="text-4xl font-bold text-blue-800 mb-1">{stat.value}</div>
                        <p className="text-gray-600">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* 公司理念部分 */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-blue-800 mb-6">公司理念</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {companyValues.map((value, index) => (
                    <div 
                      key={value.id} 
                      className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 ${visibleSections.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                      style={{ transitionDelay: `${index * 100 + 300}ms` }}
                    >
                      <div className="text-4xl mb-4">{value.icon}</div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h4>
                      <p className="text-gray-600">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 联系我们 */}
        <section 
          id="contact" 
          className="py-16 bg-gray-50"
          ref={el => sectionsRef.current.contact = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.contact ? 1 : 0,
                transform: visibleSections.contact ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <MessageCircle size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">联系我们</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                为了更好地为您服务，请留下您的信息！
              </p>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
              <div 
                className="w-full lg:w-1/2"
                style={{
                  opacity: visibleSections.contact ? 1 : 0,
                  transform: visibleSections.contact ? 'translateX(0)' : '-translateX(20px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease',
                  transitionDelay: '100ms'
                }}
              >
                <div className="rounded-lg overflow-hidden shadow-md h-80 bg-gray-100 flex items-center justify-center">
                  {!imagesLoaded['map'] && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                  )}
                  <img
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=modern%20office%20building%20exterior%20architecture%20business%20district&sign=23748dbfc5fe7e3b569ceba4c6db1619"
                    alt="公司地址"
                    className={`w-full h-full object-cover transition-opacity duration-500 ${imagesLoaded['map'] ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => handleImageLoad('map')}
                    loading="lazy"
                  />
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">联系方式</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <Phone size={20} className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">联系电话</p>
                        <p className="text-gray-600">010-51030589</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Mail size={20} className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">电子邮箱</p>
                        <p className="text-gray-600">info@savvytech.com</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <MapPin size={20} className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">公司地址</p>
                        <p className="text-gray-600">北京市北京经济技术开发区科创十三街29号院一区2号楼13层1302-A30</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div 
                className="w-full lg:w-1/2"
                style={{
                  opacity: visibleSections.contact ? 1 : 0,
                  transform: visibleSections.contact ? 'translateX(0)' : 'translateX(20px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease',
                  transitionDelay: '200ms'
                }}
              >
                <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">留言咨询</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                        <input
                          type="text"
                          id="name"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          placeholder="请输入您的姓名"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">电话</label>
                        <input
                          type="tel"
                          id="phone"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          placeholder="请输入您的联系电话"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="请输入您的电子邮箱"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">公司名称</label>
                      <input
                        type="text"
                        id="company"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="请输入您的公司名称"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">留言内容</label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="请输入您的留言内容"
                        required
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 transform hover:-translate-y-0.5 hover:shadow-md duration-300"
                    >
                      <span>提交</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
}