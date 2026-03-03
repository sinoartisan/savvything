import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  ChevronRight,
  ChevronLeft,
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// 解决方案数据
const solutionsData = [
  {
    id: 1,
    title: "智慧营销平台解决方案",
    description: "智慧营销平台解决方案整合了企业营销全链路，包括获客、运营、营销和数据管理等环节。基于大数据分析和人工智能技术，帮助企业实现精准的客户画像，制定个性化的营销策略，提升转化率和客户忠诚度。同时提供全面的数据分析功能，帮助企业实时监控营销效果，优化营销策略，持续提升企业营销效率和ROI。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Smart%20marketing%20platform%20dashboard%20with%20data%20analytics%20and%20business%20intelligence%20visualization%20on%20screen%20with%20hand%20touching%20interface&sign=eea82bb01559af0b255c1c9175f64649"
  },
  {
    id: 2,
    title: "智慧销售名片解决方案",
    description: "基于数字化技术，打造智能营销、客户管理、业务分析于一体的销售管理工具。支持微信小程序、支付宝小程序、抖音小程序等多平台适配，实现客户信息智能采集、快速跟进、智能客户分类和数据分析，提升销售转化效率，帮助企业建立数字化销售体系，实现销售管理线上化和智能化。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Digital%20business%20card%20smart%20sales%20solution%20with%20touch%20screen%20interface%20showing%20network%20connection%20and%20data%20visualization&sign=72573e1f5abec8b0f37d874ae3b5f8bd"
  },
  {
    id: 3,
    title: "企业管理中台解决方案",
    description: "根据不同行业和规模的企业特点，结合互联网、云计算和大数据等先进技术，为行业客户提供一站式、全流程的企业管理解决方案。方案涵盖客户关系管理、供应链管理、人力资源管理、财务管理等核心业务模块，帮助企业实现业务流程标准化、数据集中化和管理智能化，提升企业整体运营效率和管理水平。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Enterprise%20management%20platform%20with%20multiple%20modules%20integration%20and%20data%20centralization%20concept&sign=6a01dc4327edd3ed56448fe1682874a1"
  },
  {
    id: 4,
    title: "行业智慧平台解决方案",
    description: "我们针对不同行业特点和业务需求，提供定制化的行业智慧平台解决方案。整合全链条业务流程和数据资源，帮助企业实现管理智能化、运营数字化和决策科学化。方案支持灵活配置和快速部署，能够快速响应企业业务变化和市场需求，为企业数字化转型提供强有力的技术支持和服务保障。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Industry%20intelligent%20platform%20solution%20with%20data%20visualization%20and%20smart%20management%20dashboard&sign=718a01b0b50bff8dcd2c9d1be77edfcc"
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
    id: 4,
    title: "设计开发",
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
    content: "悟匠科技的智慧营销平台解决方案帮助我们实现了营销全流程的数字化管理，大大提高了我们的营销效率和转化率。他们的专业团队和优质服务给我们留下了深刻的印象。",
    author: "某金融科技公司 CEO"
  },
  {
    id: 2,
    content: "智慧销售名片解决方案让我们的销售团队效率提升了50%以上，客户信息管理更加规范，跟进更加及时，销售转化率有了显著提升。感谢悟匠科技的专业支持。",
    author: "某企业服务公司 销售总监"
  },
  {
    id: 3,
    content: "企业管理中台解决方案帮助我们整合了分散的业务系统，实现了数据的集中管理和分析，为我们的管理决策提供了有力支持。系统界面友好，操作简便，员工满意度很高。",
    author: "某制造业企业 IT负责人"
  }
];

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState('solutions');
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});
  const [imageLoaded, setImageLoaded] = useState<Record<string, boolean>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // 处理滚动事件
  const handleScroll = () => {
    // 检测元素是否可见，用于滚动动画
    const sections = ['solutions', 'process', 'testimonials'];
    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
        setVisibleSections(prev => ({ ...prev, [section]: isVisible }));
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

  // 计算分页
  const totalPages = Math.ceil(solutionsData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSolutions = solutionsData.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* 导航栏 - 使用通用组件 */}
      <Navbar currentPage="solutions" />
      <header>
        {/* Banner 区域 */}
        <section
          className="relative pt-24 h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/90 z-10"></div>
            {/* 数字化解决方案主题背景图 */}
            <img
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20technology%20company%20banner%20with%20digital%20network%20connection%20world%20map%20and%20blue%20theme%20background&sign=5155233b18614f01696bef22bf82fb56"
              alt="Solutions background"
              className="w-full h-full object-cover" />
          </div>
          
          <div className="container mx-auto px-4 z-20 text-center">
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-4">解决方案</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              个性化行业解决方案，助力业务数字化转型
            </p>
          </div>
        </section>
      </header>

      <main>
        {/* 解决方案内容区域 */}
        <section id="solutions" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Briefcase size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">专业解决方案</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们为不同行业提供定制化的解决方案，帮助企业实现数字化转型
              </p>
            </div>
            
            {currentSolutions.map((solution, index) => (
              <div 
                key={solution.id} 
                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center mb-24 last:mb-0 transition-all duration-700 ${visibleSections.solutions ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-lg overflow-hidden shadow-lg transform transition-all duration-700 hover:shadow-xl hover:scale-[1.02]">
                    {/* 图片加载前显示骨架屏 */}
                    {!imageLoaded[`solution-${solution.id}`] && (
                      <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                    )}
                    <img 
                      src={solution.imageUrl} 
                      alt={solution.title} 
                      className={`w-full h-auto object-cover transition-opacity duration-500 ${imageLoaded[`solution-${solution.id}`] ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => handleImageLoad(`solution-${solution.id}`)}
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <h2 className="text-3xl font-bold text-blue-800 mb-4 flex items-center">
                    <span className="text-xl mr-3 text-blue-600">|</span>
                    {solution.title}
                  </h2>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {solution.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {solution.title.includes('营销') && (
                      <>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">大数据分析</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">智能营销</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">用户画像</span>
                      </>
                    )}
                    {solution.title.includes('销售') && (
                      <>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">智能名片</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">客户管理</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">销售跟进</span>
                      </>
                    )}
                    {solution.title.includes('管理') && (
                      <>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">数据整合</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">流程优化</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">智能决策</span>
                      </>
                    )}
                    {solution.title.includes('行业') && (
                      <>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">行业定制</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">数字化转型</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">系统集成</span>
                      </>
                    )}
                  </div>
                  {/* 已移除查看详情按钮 */}
                </div>
              </div>
            ))}
            
            {/* 分页 */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button 
                    key={index + 1}
                    className={`w-10 h-10 flex items-center justify-center rounded-md transition-all ${index + 1 === currentPage ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50'}`}
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 服务流程 */}
        <section id="process" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Clock size={32} />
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
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors font-medium transform hover:scale-105 duration-300">
                联系我们
              </button>
            </div>
          </div>
        </section>

        {/* 用户评价 */}
        <section id="testimonials" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <MessageCircle size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">客户评价</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                用心聆听每一位客户的心声
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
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
            
            <div className="mt-12 bg-blue-600 rounded-xl overflow-hidden shadow-lg">
              <div className="container mx-auto px-4 py-12 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">准备好开始您的数字化转型了吗？</h3>
                <p className="text-blue-100 max-w-2xl mx-auto mb-8">
                  联系我们，了解如何通过我们的解决方案帮助您的企业实现数字化转型
                </p>
                <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md transition-colors font-medium transform hover:scale-105 duration-300 flex items-center justify-center gap-2 mx-auto">
                  <span>立即咨询</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 - 使用通用组件 */}
      <Footer />
    </div>
  );
}