import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Phone, 
  ChevronRight,
  Package,
  Globe,
  Award,
  ArrowDown,
  ArrowRight,
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'sonner';

// 产品服务数据
const servicesData = [
  {
    id: 1,
    title: "定制化设计开发",
    description: "定制化设计开发服务主要针对不同客户的个性化需求，提供从需求分析、产品设计到开发实施的全方位服务。我们的专业团队将根据您的业务特点，打造符合您品牌形象和用户体验的高质量产品。",
    features: [
      "UI/UE专业设计",
      "网站产品策划开发",
      "IOS/Android原生开发",
      "H5响应式web前端开发"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Custom%20software%20development%20team%20collaborating%20on%20UI%2FUX%20design%20with%20digital%20devices%20and%20modern%20technology%20concept&sign=de640a5c6a46a584ad78104eb6eae25f"
  },
  {
    id: 2,
    title: "多平台小程序开发",
    description: "提供微信、支付宝、抖音、360等多平台小程序开发服务，帮助企业快速搭建轻量级应用，触达更多用户。我们的小程序开发团队拥有丰富的经验，能够为您提供从需求分析到上线运营的全流程服务。",
    features: [
      "微信小程序",
      "支付宝小程序",
      "抖音小程序",
      "360小程序"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Mobile%20app%20development%20team%20working%20on%20cross-platform%20applications%20with%20modern%20interface%20design%20and%20smartphone%20devices&sign=a19caad3e3d9048bd3871ac1021a5578"
  },
  {
    id: 3,
    title: "行业互联网平台",
    description: "针对不同行业的特点和需求，提供定制化的互联网平台解决方案，帮助企业实现数字化转型，提升运营效率和市场竞争力。我们拥有多个行业的成功案例，能够为您提供专业的行业洞察和技术支持。",
    features: [
      "金融保险互联网平台",
      "新零售电商平台",
      "教育互联网平台",
      "农业互联网平台"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Industry%20internet%20platform%20dashboard%20with%20data%20analytics%20and%20business%20intelligence%20visualization&sign=55d4903182643f1cdf4dfa7c1de8ce41"
  },
  {
    id: 4,
    title: "AI+行业智能化",
    description: "利用先进的人工智能技术，为各行业提供智能化解决方案，实现业务流程自动化、数据分析智能化、客户服务个性化。通过机器学习、自然语言处理、计算机视觉等技术，帮助企业提升运营效率，降低成本，创造新的业务增长点。",
    features: [
      "智能数据分析平台",
      "AI客户服务系统",
      "计算机视觉应用",
      "行业专属大模型定制"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20technology%20industry%20intelligence%20smart%20data%20analysis%20platform%20with%20artificial%20intelligence%20concept&sign=27c726ee0df1722b4542130ef442456a"
  }
];

// 服务流程数据
const serviceProcessData = [
  {
    id: 1,
    title: "需求交流",
    description: "需求交流沟通、整体规划设计、明确功能模块、确定项目规模",
    icon: "📋"
  },
  {
    id: 2,
    title: "方案输出",
    description: "产品需求整理、方案架构分析、方案原型设计、方案确认",
    icon: "📊"
  },
  {
    id: 3,
    title: "合同签订",
    description: "服务合同签订、项目时间排期、团队成员确认",
    icon: "📝"
  },
  {
    id: 4,title: "设计开发",
    description: "UI设计、需求文档确认、研发阶段实施",
    icon: "💻"
  },
  {
    id: 5,
    title: "体验测试",
    description: "内部测试、用户测试、Bug修复",
    icon: "🧪"
  },
  {
    id: 6,
    title: "上线运营",
    description: "系统部署上线、数据初始化、运营指导培训、日常维护",
    icon: "🚀"
  }
];

// 客户评价数据
const testimonialsData = [
  {
    id: 1,
    content: "悟匠科技的定制化开发服务帮助我们打造了符合企业需求的管理系统，大大提高了我们的运营效率。他们的专业团队和优质服务给我们留下了深刻的印象。",
    author: "某金融科技公司 CEO"
  },
  {
    id: 2,
    content: "我们与悟匠科技合作开发的小程序在上线后取得了很好的反响，用户量和交易额都超出了我们的预期。感谢他们的专业支持和不懈努力。",
    author: "某零售连锁品牌 运营总监"
  }
];

// 行业覆盖数据
const industryTags = [
  { id: 1, name: "农业", icon: "🌾" },
  { id: 2, name: "医疗", icon: "🏥" },
  { id: 3, name: "教育", icon: "🎓" },
  { id: 4, name: "互联网金融", icon: "💹" },
  { id: 5, name: "交通", icon: "🚗" },
  { id: 6, name: "工业", icon: "🏭" }
];

export default function ServicesPage() {
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    services: false,
    industry: false,
    process: false,
    testimonials: false
  });
  const [imageLoaded, setImageLoaded] = useState<Record<string, boolean>>({});
  
  // 用于监听元素是否进入视口
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({
    services: null,
    industry: null,
    process: null,
    testimonials: null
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
    setImageLoaded(prev => ({ ...prev, [id]: true }));
  };
  
  // 平滑滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // 查看服务详情
  const handleViewServiceDetail = (serviceId: number) => {
    toast.info(`查看服务ID: ${serviceId} 的详情`);
    // 这里可以添加跳转到服务详情页的逻辑
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* 导航栏 */}
      <Navbar currentPage="services" />

      <main>
        {/* Banner 区域 */}
        <section
          className="relative pt-24 h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/90 z-10"></div>
            {/* 技术服务主题背景图 */}
            <img
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20technology%20services%20banner%20with%20digital%20network%20connection%20and%20blue%20theme%20background&sign=8b45442b4fddd8e5aeb79e5631a4ea46"
              alt="Services background"
              className="w-full h-full object-cover" />
          </div>
          
          <div className="container mx-auto px-4 z-20 text-center">
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">产品服务</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              提供全方位的技术解决方案，满足企业多样化需求
            </p>
            <button 
              className="mt-8 bg-white/20 hover:bg-white/30 text-white border border-white/40 px-6 py-3 rounded-md backdrop-blur-sm transition-all duration-300 flex items-center gap-2 mx-auto animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>了解更多</span>
              <ArrowDown size={16} className="animate-bounce" />
            </button>
          </div>
        </section>

        {/* 产品服务内容区域 */}
        <section 
          id="services" 
          className="py-16 bg-white"
          ref={el => sectionsRef.current.services = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.services ? 1 : 0,
                transform: visibleSections.services ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Package size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">专业服务</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们提供全方位的技术服务，帮助企业实现数字化转型
              </p>
            </div>
            
            {servicesData.map((service, index) => (
              <div 
                key={service.id} 
                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center mb-24 last:mb-0 transition-all duration-700 ${visibleSections.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-lg overflow-hidden shadow-lg transform transition-all duration-700 hover:shadow-xl hover:scale-[1.02] group">
                    {/* 图片加载前显示骨架屏 */}
                    {!imageLoaded[`service-${service.id}`] && (
                      <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                    )}
                    <img 
                      src={service.imageUrl} 
                      alt={service.title} 
                      className={`w-full h-auto object-cover transition-all duration-700 ${imageLoaded[`service-${service.id}`] ? 'opacity-100' : 'opacity-0'} group-hover:scale-105`}
                      onLoad={() => handleImageLoad(`service-${service.id}`)}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <h2 className="text-3xl font-bold text-blue-800 mb-4 flex items-center">
                    <span className="text-xl mr-3 text-blue-600">|</span>
                    {service.title}
                  </h2>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 bg-blue-50 p-3 rounded-lg hover:bg-blue-100 transition-colors">
                        <span className="text-blue-600">
                          <CheckCircle size={16} />
                        </span>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  {/* 已移除查看详情按钮 */}
                </div>
              </div>
            ))}
            
            {/* 移除分页功能 */}
          </div>
        </section>

        {/* 行业标签区域 */}
        <section 
          id="industry" 
          className="py-16 bg-gray-50"
          ref={el => sectionsRef.current.industry = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.industry ? 1 : 0,
                transform: visibleSections.industry ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Globe size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">行业覆盖</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们为多个行业提供专业的技术解决方案，助力企业数字化转型
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {industryTags.map((tag, index) => (
                <div 
                  key={tag.id} 
                  className={`bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1 hover:bg-blue-50 ${visibleSections.industry ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="text-4xl mb-3">{tag.icon}</div>
                  <h3 className="font-medium text-gray-900">{tag.name}</h3>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center mt-8">
              <button 
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group"
                onClick={() => window.location.href = '/solutions'}
              >
                <span>查看更多行业解决方案</span>
                <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* 服务流程 */}
        <section 
          id="process" 
          className="py-16 bg-white"
          ref={el => sectionsRef.current.process = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.process ? 1 : 0,
                transform: visibleSections.process ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Award size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">服务流程</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们拥有标准化的服务流程，确保每个项目都能高质量、高效率地完成
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {serviceProcessData.map((process, index) => (
                <div 
                  key={process.id} 
                  className={`bg-white border border-gray-200 rounded-lg p-6 relative hover:shadow-lg hover:border-blue-300 transition-all duration-500 hover:-translate-y-1 group ${visibleSections.process ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="absolute -top-3 -left-3 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold group-hover:bg-blue-700 transition-colors">
                    {process.id}
                  </div>
                  <div className="text-3xl mb-4 pt-2">{process.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{process.title}</h3>
                  <p className="text-gray-600 text-sm">{process.description}</p>
                  
                  {/* 连接线 - 仅在大屏幕上显示 */}
                  {process.id < serviceProcessData.length && (
                    <div className="hidden lg:block absolute -right-6 top-1/2 transform -translate-y-1/2 w-6 h-0.5 bg-blue-200 z-0"></div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors font-medium transform hover:scale-105 duration-300"
                onClick={() => scrollToSection('contact')}
              >
                联系我们
              </button>
            </div>
          </div>
        </section>

        {/* 用户评价 */}
        <section 
          id="testimonials" 
          className="py-16 bg-gray-50"
          ref={el => sectionsRef.current.testimonials = el}
        >
          <div className="container mx-auto px-4">
            <div 
              className="text-center mb-12"
              style={{
                opacity: visibleSections.testimonials ? 1 : 0,
                transform: visibleSections.testimonials ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease'
              }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <MessageCircle size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">客户评价</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                用心聆听每一位客户的心声
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {testimonialsData.map((testimonial, index) => (
                <div 
                  key={testimonial.id} 
                  className={`bg-white rounded-lg shadow-md p-8 relative transform transition-all duration-700 hover:shadow-lg hover:-translate-y-1 ${visibleSections.testimonials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="text-4xl text-blue-100 absolute top-6 left-6">"</div>
                  <p className="text-gray-700 mb-6 italic relative z-10">
                    {testimonial.content}
                  </p>
                  <p className="text-blue-600 font-medium">{testimonial.author}</p>
                </div>
              ))}
            </div>
            
            <div 
              className="mt-12 bg-blue-600 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 hover:shadow-xl"
              id="contact"
            >
              <div className="container mx-auto px-4 py-12 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">准备好开始您的项目了吗？</h3>
                <p className="text-blue-100 max-w-2xl mx-auto mb-8">
                  联系我们，了解如何通过我们的产品和服务帮助您的企业实现数字化转型
                </p>
                <button 
                  className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md transition-colors font-medium transform hover:scale-105 duration-300 flex items-center gap-2 mx-auto"
                  onClick={() => window.location.href = '/about#contact'}
                >
                  <span>立即咨询</span>
                  <ArrowRight size={16} />
                </button>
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