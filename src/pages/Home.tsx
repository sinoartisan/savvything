import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// 产品服务数据
const servicesData = [{
    id: 1,
    title: "定制化开发设计",
    description: "深度需求分析，量身定制专属解决方案",
    subServices: ["UI/UE专业设计", "网站产品策划开发", "IOS/Android原生开发", "H5响应式web前端开发"],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=custom%20software%20development%20team%20collaborating%20on%20UI%2FUX%20design%20with%20digital%20devices&sign=2395289e89113ca26713e82581cefb99"
}, {
    id: 2,
    title: "多平台小程序开发",
    description: "主流平台覆盖，高效快速上线",
    subServices: ["微信微信小程序", "360小程序", "抖音小程序", "支付宝小程序"],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=mobile%20app%20development%20team%20working%20on%20cross-platform%20applications%20with%20modern%20interface&sign=e40e0a18eee206a3ee1501629f905d70"
}, {
    id: 3,
    title: "行业互联网平台",
    description: "行业深度融合，赋能业务增长",
    subServices: ["金融保险互联网平台", "新零售电商平台", "教育互联网平台", "农业互联网平台"],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=industry%20internet%20platform%20dashboard%20with%20data%20analytics%20and%20business%20intelligence&sign=272bfe73d77b2e0ca136e59a2a2f53de"
}, {
    id: 4,
    title: "AI+行业智能化",
    description: "人工智能赋能各行各业，开启智能新时代",
    subServices: ["智能数据分析平台", "AI客户服务系统", "计算机视觉应用", "行业专属大模型定制"],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=AI%20technology%20industry%20intelligence%20smart%20data%20analysis%20with%20artificial%20intelligence%20concept&sign=3cb923cf1db25aca775260c74481a4d2"
}];

// 解决方案数据
const solutionsData = [{
    id: 1,
    title: "智慧营销平台解决方案",
    description: "智能营销分析，精准用户画像，提升转化率",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=smart%20marketing%20platform%20with%20user%20analytics%20and%20targeting%20dashboard&sign=e98aa523aaa742bba17b4625c581c4ea"
}, {
    id: 2,
    title: "智慧物联网解决方案",
    description: "全面感知，互联互通，智能化管理",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=iot%20internet%20of%20things%20network%20with%20connected%20smart%20devices%20and%20data%20analytics&sign=a11aa9c54c138aed1bbd7b62ca50c737"
}, {
    id: 3,
    title: "企业管理中台解决方案",
    description: "统一业务流程，数据整合，提升管理效率",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=enterprise%20management%20platform%20with%20centralized%20dashboard%20and%20data%20integration&sign=9ea2222ae75a893f56b4c52a85e304d7"
}, {
    id: 4,
    title: "行业管理平台解决方案",
    description: "行业深度定制，满足特定业务需求",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=industry%20specific%20management%20platform%20with%20custom%20features%20and%20analytics&sign=5ea96a9d3fab74044c2f26be64dde2bc"
}];

// 合作伙伴数据
const partnersData = [{
    id: 1,
    name: "百度智能云",logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20computing%20services%20blue%20color&sign=9d98e3f7bee0a951517ae0d1b0b92daa"
  }, {
    id: 2,
    name: "国家电网",
    logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=energy%20company%20logo%20power%20grid%20services%20green%20color&sign=4aa88ef62d46212e409104a1664f0375"
  }];

// 新闻数据
const newsData = [{
    id: 1,
    title: "在线教育智能化，告别黄金时代",
    date: "2025-12-10",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=smart%20education%20technology%20future%20classroom%20digital%20learning&sign=c3c389d2bfb85291e8f04a1c50806f0f"
  }, {
    id: 2,
    title: "人工智能技术在企业数字化转型中的应用",
    date: "2025-12-05",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20technology%20business%20digital%20transformation%20data%20analysis&sign=eb593b6d0a2a26729a3599a709f01421"
  }, {
    id: 3,
    title: "物联网如何改变传统制造业模式",
    date: "2025-11-28",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=IoT%20industrial%20manufacturing%20smart%20factory%20digital%20transformation&sign=fe0bef1d143b779e0f7cc68a5e1fbb6d"
  }, {
    id: 4,
    title: "区块链技术在供应链管理中的应用探索",
    date: "2025-11-20",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=blockchain%20technology%20supply%20chain%20management%20digital%20security&sign=f416f8e5de4af64c2334f28e6be5c76e"
  }, {
    id: 5,
    title: "云计算时代的数据安全挑战与对策",
    date: "2025-11-15",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=cloud%20computing%20data%20security%20cybersecurity%20technology&sign=7e229831cef9cb132ca8c8ad31b55367"
  }];

export default function Home() {
    const [activeService, setActiveService] = useState<number | null>(null);
    const [activeNewsTab, setActiveNewsTab] = useState("company");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrollPosition, setScrollPosition] = useState(0);
    
    // 用于监听元素是否进入视口
    const sectionsRef = useRef<Record<string, HTMLElement | null>>({
        services: null,
        solutions: null,
        partners: null,
        news: null
    });
    
    const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
        services: false,
        solutions: false,
        partners: false,
        news: false
    });

    // 处理滚动事件
    const handleScroll = () => {
        setScrollPosition(window.scrollY);
        
        // 检测元素是否进入视口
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

    // 图片加载状态
    const [imagesLoaded, setImagesLoaded] = useState<{
        [key: string]: boolean;
    }>({});

    const handleImageLoad = (id: string) => {
        setImagesLoaded(prev => ({
            ...prev,
            [id]: true
        }));
    };

    // 滚动解决方案区域
    const scrollSolutions = (direction: "left" | "right") => {
        const container = document.querySelector(".solutions-scroll-container");

        if (container) {
            const cardWidth = 280 + 24;
            const scrollAmount = Math.min(cardWidth * 2, container.clientWidth * 0.75);

            // 添加平滑滚动效果
            container.scrollTo({
                left: direction === "left" ? container.scrollLeft - scrollAmount : container.scrollLeft + scrollAmount,
                behavior: 'smooth'
            });
        }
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
            <header>
                <Navbar currentPage="home" />
            </header>
            
            <main>
                {/* 英雄区域 */}
                <section
                    className="relative h-screen flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=modern%20technology%20company%20banner%20with%20mountains%20and%20digital%20elements%20blue%20theme&sign=8d1340ec9d8c70b581de415e54dd95d3"
                            alt="Hero background"
                            className="w-full h-full object-cover" />
                        <div
                            className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-500/70"></div>
                    </div>
                    
                    <div className="container mx-auto px-4 z-10 text-center">
                        <h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up">科技赋能商业<br />智领未来发展
                        </h1>
                        <div className="flex flex-wrap justify-center gap-4 mb-8">
                            <span
                                className="px-4 py-2 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors">定制化设计开发服务</span>
                            <span
                                className="px-4 py-2 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors">多平台小程序开发</span>
                            <span
                                className="px-4 py-2 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors">行业互联网平台</span>
                            <span
                                className="px-4 py-2 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors">AI+行业智能化</span>
                        </div>
                        <button
                            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-md font-medium transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300"
                            onClick={() => scrollToSection('services')}
                        >
                            了解更多
                        </button>
                    </div>
                    
                    <div
                        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round">
                            <path d="M12 5v14"></path>
                            <path d="m19 12-7 7-7-7"></path>
                        </svg>
                    </div>
                </section>
                
                {/* 产品服务区域 */}
                <section 
                    id="services" 
                    className="py-20 bg-white"
                    ref={el => sectionsRef.current.services = el}
                >
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 inline-block relative group">产品服务
                                <span
                                    className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-24 h-1 bg-blue-600 transition-all duration-300 group-hover:bg-blue-700 group-hover:w-32"></span>
                            </h2>
                            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">提供全方位的技术解决方案，满足企业多样化需求</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {servicesData.map((service, index) => (
                                <a 
                                    key={service.id} 
                                    href="/services" 
                                    className="group relative block"
                                    style={{
                                        opacity: visibleSections.services ? 1 : 0,
                                        transform: visibleSections.services ? 'translateY(0)' : 'translateY(20px)',
                                        transition: `opacity 0.6s ease, transform 0.6s ease`,
                                        transitionDelay: `${index * 100}ms`
                                    }}
                                >
                                    <div
                                        className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col transition-all duration-300 hover:shadow-xl">
                                        <div
                                            className="mb-4 overflow-hidden rounded-md shadow-md hover:shadow-lg transition-shadow duration-300"
                                            style={{
                                                height: "150px"
                                            }}>
                                            <img
                                                src={service.imageUrl}
                                                alt={service.title}
                                                className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${imagesLoaded[`service-${service.id}`] ? "opacity-100" : "opacity-0"}`}
                                                onLoad={() => handleImageLoad(`service-${service.id}`)} 
                                                loading="lazy"
                                            />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                                        <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                                        
                                        {/* 子服务下拉菜单 */}
                                        <div
                                            className={`absolute left-0 right-0 bg-white shadow-lg rounded-b-lg mt-1 overflow-hidden transition-all duration-300 ease-in-out z-10 transform ${activeService === service.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[-10px] pointer-events-none"}`}
                                            onMouseEnter={() => setActiveService(service.id)}
                                            onMouseLeave={() => setActiveService(null)}>
                                            <ul className="py-2">
                                                {service.subServices.map(
                                                    (subService, index) => <li key={index} className="px-6 py-2 hover:bg-blue-50 transition-colors">
                                                        {subService}
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* 解决方案区域 */}
                <section 
                    id="solutions" 
                    className="py-20 bg-gray-50"
                    ref={el => sectionsRef.current.solutions = el}
                >
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 inline-block relative group">解决方案
                                <span
                                    className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-24 h-1 bg-blue-600 transition-all duration-300 group-hover:bg-blue-700 group-hover:w-32"></span>
                            </h2>
                            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">个性化行业解决方案，助力业务数字化转型</p>
                        </div>
                        <div className="relative">
                            {/* 左侧滚动按钮 */}
                            <button
                                className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center shadow-md z-20 hidden md:flex transition-transform hover:-translate-x-1"
                                onClick={() => scrollSolutions("left")}
                                style={{
                                    left: "-20px"
                                }}
                                aria-label="向左滚动"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            
                            {/* 解决方案滚动容器 */}
                            <div
                                className="solutions-scroll-container overflow-x-auto pb-8 scrollbar-hide">
                                <div className="flex space-x-6 justify-center">
                                    {solutionsData.map((solution, index) => (
                                        <div
                                            key={solution.id}
                                            className="bg-white rounded-lg shadow-md overflow-hidden w-full max-w-[280px] transition-all duration-300 hover:shadow-xl flex-shrink-0 flex flex-col"
                                            style={{
                                                opacity: visibleSections.solutions ? 1 : 0,
                                                transform: visibleSections.solutions ? 'translateY(0)' : 'translateY(20px)',
                                                transition: `opacity 0.6s ease, transform 0.6s ease`,
                                                transitionDelay: `${index * 100}ms`
                                            }}
                                        >
                                            <div
                                                className="overflow-hidden rounded-t-md shadow-md"
                                                style={{
                                                    height: "180px"
                                                }}>
                                                <img
                                                    src={solution.imageUrl}
                                                    alt={solution.title}
                                                    className={`w-full h-full object-cover transition-all duration-700 hover:scale-105 ${imagesLoaded[`solution-${solution.id}`] ? "opacity-100" : "opacity-0"}`}
                                                    onLoad={() => handleImageLoad(`solution-${solution.id}`)} 
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="p-6 flex flex-col flex-grow">
                                                <h3 className="text-xl font-bold text-gray-900 mb-2">{solution.title}</h3>
                                                <p className="text-gray-600 mb-4 flex-grow">{solution.description}</p>
                                                <a
                                                    href="/solutions"
                                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors flex items-center mt-auto group">
                                                    查看详情 
                                                    <ChevronRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            {/* 右侧滚动按钮 */}
                            <button
                                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center shadow-md z-20 hidden md:flex transition-transform hover:translate-x-1"
                                onClick={() => scrollSolutions("right")}
                                style={{
                                    right: "-20px"
                                }}
                                aria-label="向右滚动"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                        <div className="text-center mt-10">
                            <p className="text-gray-500 mb-6">每个解决方案可定制多种应用场景</p>
                            <button
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors shadow-sm hover:shadow-md transform hover:-translate-y-0.5 duration-300">
                                获取定制解决方案
                            </button>
                        </div>
                    </div>
                </section>
                
                {/* 合作伙伴区域 */}
                <section 
                    className="py-20 bg-blue-600 text-white"
                    ref={el => sectionsRef.current.partners = el}
                >
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold inline-block relative group">合作伙伴
                                <span
                                    className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white transition-all duration-300 group-hover:bg-blue-100 group-hover:w-32"></span>
                            </h2>
                        </div>
                        
                        {/* 统计数据 */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
                            <div 
                                className="transform transition-transform hover:scale-105 duration-300"
                                style={{
                                    opacity: visibleSections.partners ? 1 : 0,
                                    transform: visibleSections.partners ? 'translateY(0)' : 'translateY(20px)',
                                    transition: `opacity 0.6s ease, transform 0.6s ease, transform 0.6s ease hover:transform 0.3s ease`
                                }}
                            >
                                <div className="text-4xl font-bold mb-2">16+</div>
                                <div className="text-blue-100">资深专家设计团队</div>
                            </div>
                            <div 
                                className="transform transition-transform hover:scale-105 duration-300"
                                style={{
                                    opacity: visibleSections.partners ? 1 : 0,
                                    transform: visibleSections.partners ? 'translateY(0)' : 'translateY(20px)',
                                    transition: `opacity 0.6s ease, transform 0.6s ease, transform 0.6s ease hover:transform 0.3s ease`,
                                    transitionDelay: '100ms'
                                }}
                            >
                                <div className="text-4xl font-bold mb-2">20+</div>
                                <div className="text-blue-100">客户的广泛之选</div>
                            </div>
                            <div 
                                className="transform transition-transform hover:scale-105 duration-300"
                                style={{
                                    opacity: visibleSections.partners ? 1 : 0,
                                    transform: visibleSections.partners ? 'translateY(0)' : 'translateY(20px)',transition: `opacity 0.6s ease, transform 0.6s ease, transform 0.6s ease hover:transform 0.3s ease`,
                                    transitionDelay: '200ms'
                                }}
                            >
                                <div className="text-4xl font-bold mb-2">100%</div>
                                <div className="text-blue-100">服务满意率</div>
                            </div>
                            <div 
                                className="transform transition-transform hover:scale-105 duration-300"
                                style={{
                                    opacity: visibleSections.partners ? 1 : 0,
                                    transform: visibleSections.partners ? 'translateY(0)' : 'translateY(20px)',
                                    transition: `opacity 0.6s ease, transform 0.6s ease, transform 0.6s ease hover:transform 0.3s ease`,
                                    transitionDelay: '300ms'
                                }}
                            >
                                <div className="text-4xl font-bold mb-2">7+</div>
                                <div className="text-blue-100">大型客户服务经验</div>
                            </div>
                        </div>
                        
                         {/* 合作伙伴标志 */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                                {[...Array(12)].map((_, index) => {
                                    const partner = {
                                        id: index + 1,
                                        name: ["百度智能云", "国家电网", "腾讯云", "阿里云", "字节跳动", "京东科技", "华为云", "平安科技", "网易云", "滴滴出行", "顺丰科技", "小米科技"][index],
                                        logoUrl: [
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20computing%20services%20blue%20color&sign=9d98e3f7bee0a951517ae0d1b0b92daa",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=energy%20company%20logo%20power%20grid%20services%20green%20color&sign=4aa88ef62d46212e409104a1664f0375",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20services%20cyan%20color&sign=752853295522f19c0eceb4c684bf6f0d",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20computing%20orange%20color&sign=a6a08cdc4aaaf7637aae12504aa6f951",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20social%20media%20red%20color&sign=9a56efce4084a3e052b2ca03c400f9c3",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20ecommerce%20supply%20chain%20white%20color&sign=e1a2cec981a9deb6dcb74468b83362d3",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20telecommunications%20red%20color&sign=21a27c4bfc730e614860165b7c80a980",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20finance%20insurance%20blue%20color&sign=39adc7f6565d3e05eb4c5ea1b37c4f11",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20music%20cloud%20services%20red%20color&sign=4f2bf655420f7ddf87b295493449109e",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20ride%20hailing%20orange%20color&sign=b7772daadb4a057f7b44831dc6681154",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20logistics%20delivery%20red%20color&sign=76f07c890f4c69f272281bac6353215b",
                                            "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20smart%20devices%20orange%20color&sign=8d1b73c4f219ea640ea32128e9f87f04"
                                        ][index]
                                    };
                                    return (
                                        <div
                                            key={partner.id}
                                            className="group relative overflow-hidden rounded-xl bg-white p-4 shadow-md hover:shadow-xl transition-all duration-500"
                                            style={{
                                                opacity: visibleSections.partners ? 1 : 0,
                                                transform: visibleSections.partners ? 'translateY(0)' : 'translateY(20px)',
                                                transition: `opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease`,
                                                transitionDelay: `${index * 50}ms`
                                            }}
                                        >
                                            {/* 悬停效果背景 */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                            
                                            {/* 闪光效果 */}
                                            <div className="absolute -left-1/2 top-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] transform opacity-0 group-hover:opacity-100 transition-all duration-1000"></div>
                                            
                                            <div className="flex items-center justify-center h-24 relative z-10">
                                                <img
                                                    src={partner.logoUrl}
                                                    alt={partner.name}
                                                    className={`max-h-20 max-w-full object-contain transition-all duration-700 ${imagesLoaded[`partner-${partner.id}`] ? "opacity-100" : "opacity-0"} group-hover:scale-110`}
                                                    onLoad={() => handleImageLoad(`partner-${partner.id}`)} 
                                                    loading="lazy"
                                                />
                                            </div>
                                            
                                            {/* 合作伙伴名称 */}
                                            <div className="mt-1 text-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                                <p className="text-sm font-medium text-gray-700">{partner.name}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* 新闻资讯区域 */}
                <section 
                    id="news" 
                    className="py-20 bg-white"
                    ref={el => sectionsRef.current.news = el}
                >
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 inline-block relative group">新闻资讯
                                <span
                                    className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-24 h-1 bg-blue-600 transition-all duration-300 group-hover:bg-blue-700 group-hover:w-32"></span>
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* 主要新闻 */}
                            <div 
                                style={{
                                    opacity: visibleSections.news ? 1 : 0,
                                    transform: visibleSections.news ? 'translateY(0)' : 'translateY(20px)',
                                    transition: `opacity 0.6s ease, transform 0.6s ease`
                                }}
                            >
                                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                                    <div
                                        className="overflow-hidden rounded-t-md shadow-lg"
                                        style={{
                                            height: "300px"
                                        }}>
                                        <img
                                            src={newsData[0].imageUrl}
                                            alt={newsData[0].title}
                                            className={`w-full h-full object-cover transition-opacity duration-700 ${imagesLoaded["main-news"] ? "opacity-100" : "opacity-0"} hover:scale-105 transition-transform duration-700`}
                                            onLoad={() => handleImageLoad("main-news")} 
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{newsData[0].title}</h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3">随着科技的发展，大数据已经深入到我们生活的方方面面。在交通出行领域，大数据正在改变着人们的出行方式...
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-sm">{newsData[0].date}</span>
                                            <a
                                                href="/news"
                                                className="text-blue-600 hover:text-blue-800 transition-colors flex items-center group">了解更多 
                                                <ChevronRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* 新闻列表 */}
                            <div 
                                style={{
                                    opacity: visibleSections.news ? 1 : 0,
                                    transform: visibleSections.news ? 'translateY(0)' : 'translateY(20px)',
                                    transition: `opacity 0.6s ease, transform 0.6s ease`,
                                    transitionDelay: '200ms'
                                }}
                            >
                                {/* 新闻标签页 */}
                                <div className="flex border-b border-gray-200 mb-6">
                                    <button
                                        className={`py-3 px-4 text-sm font-medium transition-colors ${activeNewsTab === "company" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-blue-600"}`}
                                        onClick={() => setActiveNewsTab("company")}>公司动态
                                    </button>
                                    <button
                                        className={`py-3 px-4 text-sm font-medium transition-colors ${activeNewsTab === "industry" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-blue-600"}`}
                                        onClick={() => setActiveNewsTab("industry")}>行业动态
                                    </button>
                                    <button
                                        className={`py-3 px-4 text-sm font-medium transition-colors ${activeNewsTab === "about" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-blue-600"}`}
                                        onClick={() => setActiveNewsTab("about")}>关于我们
                                    </button>
                                </div>
                                
                                {/* 新闻列表内容 */}
                                <div className="space-y-4">
                                    {newsData.map((news, index) => (
                                        <div
                                            key={news.id}
                                            className="flex border-b border-dashed border-gray-200 pb-4 hover:bg-gray-50 p-2 -mx-2 rounded-lg transition-colors">
                                            <div
                                                className="bg-blue-50 rounded-md w-16 h-16 flex items-center justify-center mr-4 flex-shrink-0">
                                                <span className="text-blue-600 text-xl font-bold">10</span>
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-gray-900 mb-1 line-clamp-2">{news.title}</h4>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-500 text-sm">{news.date}</span>
                                                    <a
                                                        href="/news"
                                                        className="text-blue-600 hover:text-blue-800 transition-colors text-sm">查看
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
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