// 产品服务管理页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Plus, Trash2, Edit2, Search, Filter, ChevronDown, 
  Save, X, Image, FileText, CheckCircle2, CirclePlus
} from 'lucide-react';

// 服务类型接口
interface ServiceType {
  id: number;
  title: string;
  description: string;
  subServices: string[];
  imageUrl: string;
}

// 初始模拟数据
const initialServicesData: ServiceType[] = [
  {
    id: 1,
    title: '定制化开发设计',
    description: '深度需求分析，量身定制专属解决方案',
    subServices: [
      'UI/UE专业设计',
      '网站产品策划开发',
      'IOS/Android原生开发',
      'H5响应式web前端开发'
    ],
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=custom%20software%20development%20team%20collaborating%20on%20UI%2FUX%20design%20with%20digital%20devices&sign=2395289e89113ca26713e82581cefb99'
  },
  {
    id: 2,
    title: '多平台小程序开发',
    description: '主流平台覆盖，高效快速上线',
    subServices: [
      '微信微信小程序',
      '360小程序',
      '抖音小程序',
      '支付宝小程序'
    ],
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=mobile%20app%20development%20team%20working%20on%20cross-platform%20applications%20with%20modern%20interface&sign=e40e0a18eee206a3ee1501629f905d70'
  },
  {
    id: 3,
    title: '行业互联网平台',
    description: '行业深度融合，赋能业务增长',
    subServices: [
      '金融保险互联网平台',
      '新零售电商平台',
      '教育互联网平台',
      '农业互联网平台'
    ],
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=industry%20internet%20platform%20dashboard%20with%20data%20analytics%20and%20business%20intelligence&sign=272bfe73d77b2e0ca136e59a2a2f53de'
  },
  {
    id: 4,
    title: 'AI+行业智能化',
    description: '人工智能赋能各行各业，开启智能新时代',
    subServices: [
      '智能数据分析平台',
      'AI客户服务系统',
      '计算机视觉应用',
      '行业专属大模型定制'
    ],
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=AI%20technology%20industry%20intelligence%20smart%20data%20analysis%20with%20artificial%20intelligence%20concept&sign=3cb923cf1db25aca775260c74481a4d2'
  }
];

export default function ServicesManagement() {
  // 状态管理
  const [services, setServices] = useState<ServiceType[]>(initialServicesData);
  const [filteredServices, setFilteredServices] = useState<ServiceType[]>(initialServicesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState<ServiceType>({
    id: 0,
    title: '',
    description: '',
    subServices: [''],
    imageUrl: ''
  });
  const [newSubService, setNewSubService] = useState('');

  // 从localStorage加载数据
  useEffect(() => {
    const savedServices = localStorage.getItem('servicesData');
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    }
  }, []);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('servicesData', JSON.stringify(services));
  }, [services]);

  // 过滤服务
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredServices(services);
    } else {
      const term = searchTerm.toLowerCase();
      setFilteredServices(
        services.filter(
          service => 
            service.title.toLowerCase().includes(term) || 
            service.description.toLowerCase().includes(term)
        )
      );
    }
  }, [searchTerm, services]);

  // 打开创建新服务的模态框
  const handleAddService = () => {
    setIsEditing(false);
    setCurrentService({
      id: Date.now(),
      title: '',
      description: '',
      subServices: [''],
      imageUrl: ''
    });
    setIsModalOpen(true);
  };

  // 打开编辑服务的模态框
  const handleEditService = (service: ServiceType) => {
    setIsEditing(true);
    setCurrentService({ ...service });
    setIsModalOpen(true);
  };

  // 删除服务
  const handleDeleteService = (id: number) => {
    if (window.confirm('确定要删除这个服务吗？')) {
      setServices(services.filter(service => service.id !== id));
      toast.success('服务已成功删除');
    }
  };

  // 保存服务（创建或编辑）
  const handleSaveService = () => {
    if (!currentService.title.trim() || !currentService.description.trim()) {
      toast.error('请填写标题和描述');
      return;
    }

    if (isEditing) {
      setServices(services.map(service => 
        service.id === currentService.id ? currentService : service
      ));
      toast.success('服务已成功更新');
    } else {
      setServices([...services, currentService]);
      toast.success('新服务已成功添加');
    }
    
    setIsModalOpen(false);
  };

  // 添加子服务
  const handleAddSubService = () => {
    if (newSubService.trim()) {
      setCurrentService({
        ...currentService,
        subServices: [...currentService.subServices, newSubService.trim()]
      });
      setNewSubService('');
    }
  };

  // 删除子服务
  const handleRemoveSubService = (index: number) => {
    if (currentService.subServices.length <= 1) {
      toast.error('至少保留一个子服务');
      return;
    }
    
    const updatedSubServices = [...currentService.subServices];
    updatedSubServices.splice(index, 1);
    setCurrentService({
      ...currentService,
      subServices: updatedSubServices
    });
  };

  // 更新子服务
  const handleUpdateSubService = (index: number, value: string) => {
    const updatedSubServices = [...currentService.subServices];
    updatedSubServices[index] = value;
    setCurrentService({
      ...currentService,
      subServices: updatedSubServices
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">产品服务管理</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理网站上展示的所有产品服务</p>
      </div>
      
      {/* 工具栏 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="搜索服务..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
          >
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">筛选</span>
            <ChevronDown className="h-4 w-4" />
          </button>
          
          <button 
            onClick={handleAddService}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full sm:w-auto justify-center sm:justify-start"
          >
            <Plus className="h-4 w-4" />
            <span>添加服务</span>
          </button>
        </div>
      </div>
      
      {/* 服务列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredServices.length > 0 ? (
          filteredServices.map((service) => (
            <div 
              key={service.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-48">
                <img 
                  src={service.imageUrl} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button 
                    onClick={() => handleEditService(service)}
                    className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    aria-label="编辑"
                  >
                    <Edit2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </button>
                  <button 
                    onClick={() => handleDeleteService(service.id)}
                    className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    aria-label="删除"
                  >
                    <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">{service.description}</p>
                
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">子服务：</h4>
                  <ul className="space-y-1">
                    {service.subServices.map((subService, index) => (
                      <li key={index} className="text-sm flex items-center">
                        <CheckCircle2 className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                        <span className="line-clamp-1">{subService}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
            <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
            <h3 className="text-lg font-medium mb-1">没有找到服务</h3>
            <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
              尝试更改搜索条件或添加新的服务
            </p>
            <button 
              onClick={handleAddService}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              添加服务
            </button>
          </div>
        )}
      </div>
      
      {/* 服务编辑/创建模态框 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">{isEditing ? '编辑服务' : '添加新服务'}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* 服务标题 */}
              <div>
                <label htmlFor="serviceTitle" className="block text-sm font-medium mb-1">服务标题 *</label>
                <input
                  id="serviceTitle"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入服务标题"
                  value={currentService.title}
                  onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
                />
              </div>
              
              {/* 服务描述 */}
              <div>
                <label htmlFor="serviceDescription" className="block text-sm font-medium mb-1">服务描述 *</label>
                <textarea
                  id="serviceDescription"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入服务描述"
                  value={currentService.description}
                  onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                />
              </div>
              
              {/* 服务图片 */}
              <div>
                <label htmlFor="serviceImage" className="block text-sm font-medium mb-1">服务图片</label>
                <div className="flex items-center gap-3">
                  <input
                    id="serviceImage"
                    type="text"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                    placeholder="输入图片URL"
                    value={currentService.imageUrl}
                    onChange={(e) => setCurrentService({ ...currentService, imageUrl: e.target.value })}
                  />
                  <button 
                    type="button"
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Image className="h-4 w-4" />
                    <span>上传</span>
                  </button>
                </div>
              </div>
              
              {/* 子服务 */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium">子服务列表</label>
                  <button 
                    type="button"
                    onClick={handleAddSubService}
                    className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                  >
                    <CirclePlus className="h-4 w-4" />
                    <span>添加子服务</span>
                  </button>
                </div>
                
                <div className="space-y-3">
                  {currentService.subServices.map((subService, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                        placeholder="子服务名称"
                        value={subService}
                        onChange={(e) => handleUpdateSubService(index, e.target.value)}
                      />
                      {currentService.subServices.length > 1 && (
                        <button 
                          type="button"
                          onClick={() => handleRemoveSubService(index)}
                          className="p-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          aria-label="删除子服务"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleSaveService}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-1"
              >
                <Save className="h-4 w-4" />
                <span>保存</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}