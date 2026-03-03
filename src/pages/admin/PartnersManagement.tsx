// 合作伙伴管理页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Plus, Trash2, Edit2, Search, Filter, ChevronDown, 
  Save, X, Image, FileText, Grid
} from 'lucide-react';

// 合作伙伴类型接口
interface PartnerType {
  id: number;
  name: string;
  logoUrl: string;
}

// 初始模拟数据
const initialPartnersData: PartnerType[] = [
  { id: 1, name: '百度智能云', logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20computing%20services%20blue%20color&sign=9d98e3f7bee0a951517ae0d1b0b92daa' },
  { id: 2, name: '国家电网', logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=energy%20company%20logo%20power%20grid%20services%20green%20color&sign=4aa88ef62d46212e409104a1664f0375' },
  { id: 3, name: '腾讯云', logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20services%20cyan%20color&sign=752853295522f19c0eceb4c684bf6f0d' },
  { id: 4, name: '阿里云', logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20cloud%20computing%20orange%20color&sign=a6a08cdc4aaaf7637aae12504aa6f951' },
  { id: 5, name: '字节跳动', logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20social%20media%20red%20color&sign=9a56efce4084a3e052b2ca03c400f9c3' },
  { id: 6, name: '京东科技', logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20company%20logo%20ecommerce%20supply%20chain%20white%20color&sign=e1a2cec981a9deb6dcb74468b83362d3' }
];

export default function PartnersManagement() {
  // 状态管理
  const [partners, setPartners] = useState<PartnerType[]>(initialPartnersData);
  const [filteredPartners, setFilteredPartners] = useState<PartnerType[]>(initialPartnersData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPartner, setCurrentPartner] = useState<PartnerType>({
    id: 0,
    name: '',
    logoUrl: ''
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 从localStorage加载数据
  useEffect(() => {
    const savedPartners = localStorage.getItem('partnersData');
    if (savedPartners) {
      setPartners(JSON.parse(savedPartners));
    }
  }, []);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('partnersData', JSON.stringify(partners));
  }, [partners]);

  // 过滤合作伙伴
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPartners(partners);
    } else {
      const term = searchTerm.toLowerCase();
      setFilteredPartners(
        partners.filter(partner => partner.name.toLowerCase().includes(term))
      );
    }
  }, [searchTerm, partners]);

  // 打开创建新合作伙伴的模态框
  const handleAddPartner = () => {
    setIsEditing(false);
    setCurrentPartner({
      id: Date.now(),
      name: '',
      logoUrl: ''
    });
    setIsModalOpen(true);
  };

  // 打开编辑合作伙伴的模态框
  const handleEditPartner = (partner: PartnerType) => {
    setIsEditing(true);
    setCurrentPartner({ ...partner });
    setIsModalOpen(true);
  };

  // 删除合作伙伴
  const handleDeletePartner = (id: number) => {
    if (window.confirm('确定要删除这个合作伙伴吗？')) {
      setPartners(partners.filter(partner => partner.id !== id));
      toast.success('合作伙伴已成功删除');
    }
  };

  // 保存合作伙伴（创建或编辑）
  const handleSavePartner = () => {
    if (!currentPartner.name.trim()) {
      toast.error('请填写合作伙伴名称');
      return;
    }

    if (isEditing) {
      setPartners(partners.map(partner => 
        partner.id === currentPartner.id ? currentPartner : partner
      ));
      toast.success('合作伙伴已成功更新');
    } else {
      setPartners([...partners, currentPartner]);
      toast.success('新合作伙伴已成功添加');
    }
    
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">合作伙伴管理</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理网站上展示的所有合作伙伴</p>
      </div>
      
      {/* 工具栏 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="搜索合作伙伴..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            <Grid className="h-4 w-4" />
            <span>{viewMode === 'grid' ? '列表视图' : '网格视图'}</span>
          </button>
          
          <button 
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
          >
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">筛选</span>
            <ChevronDown className="h-4 w-4" />
          </button>
          
          <button 
            onClick={handleAddPartner}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full sm:w-auto justify-center sm:justify-start"
          >
            <Plus className="h-4 w-4" />
            <span>添加合作伙伴</span>
          </button>
        </div>
      </div>
      
      {/* 合作伙伴列表 - 网格视图 */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredPartners.length > 0 ? (
            filteredPartners.map((partner) => (
              <div 
                key={partner.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group relative"
              >
                <div className="p-6 flex flex-col items-center justify-center h-40 bg-gray-50 dark:bg-gray-900">
                  <img 
                    src={partner.logoUrl} 
                    alt={partner.name} 
                    className="max-h-20 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                
                <div className="p-4 text-center">
                  <h3 className="font-medium">{partner.name}</h3>
                </div>
                
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button 
                    onClick={() => handleEditPartner(partner)}
                    className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="编辑"
                  >
                    <Edit2 className="h-4 w-4 text-blue-600" />
                  </button>
                  <button 
                    onClick={() => handleDeletePartner(partner.id)}
                    className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="删除"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
              <h3 className="text-lg font-medium mb-1">没有找到合作伙伴</h3>
              <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
                尝试更改搜索条件或添加新的合作伙伴
              </p>
              <button 
                onClick={handleAddPartner}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                添加合作伙伴
              </button>
            </div>
          )}
        </div>
      )}
      
      {/* 合作伙伴列表 - 列表视图 */}
      {viewMode === 'list' && (
        <div className="overflow-x-auto">
          <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Logo</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">名称</th>
                <th className="py-3 px-4 text-right text-sm font-medium text-gray-500 dark:text-gray-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredPartners.length > 0 ? (
                filteredPartners.map((partner) => (
                  <tr 
                    key={partner.id}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="h-12 w-12 bg-gray-50 dark:bg-gray-900 rounded-md flex items-center justify-center">
                        <img 
                          src={partner.logoUrl} 
                          alt={partner.name} 
                          className="max-h-8 max-w-full object-contain"
                        />
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <h3 className="font-medium">{partner.name}</h3>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={() => handleEditPartner(partner)}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeletePartner(partner.id)}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-12 text-center">
                    <div className="flex flex-col items-center">
                      <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
                      <h3 className="text-lg font-medium mb-1">没有找到合作伙伴</h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-md">
                        尝试更改搜索条件或添加新的合作伙伴
                      </p>
                      <button 
                        onClick={handleAddPartner}
                        className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                      >
                        添加合作伙伴
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      
      {/* 合作伙伴编辑/创建模态框 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">{isEditing ? '编辑合作伙伴' : '添加新合作伙伴'}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* 合作伙伴名称 */}
              <div>
                <label htmlFor="partnerName" className="block text-sm font-medium mb-1">合作伙伴名称 *</label>
                <input
                  id="partnerName"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入合作伙伴名称"
                  value={currentPartner.name}
                  onChange={(e) => setCurrentPartner({ ...currentPartner, name: e.target.value })}
                />
              </div>
              
              {/* 合作伙伴Logo */}
              <div>
                <label htmlFor="partnerLogo" className="block text-sm font-medium mb-1">合作伙伴Logo</label>
                <div className="flex items-center gap-3">
                  <input
                    id="partnerLogo"
                    type="text"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                    placeholder="输入Logo图片URL"
                    value={currentPartner.logoUrl}
                    onChange={(e) => setCurrentPartner({ ...currentPartner, logoUrl: e.target.value })}
                  />
                  <button 
                    type="button"
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Image className="h-4 w-4" />
                    <span>上传</span>
                  </button>
                </div>
                
                {/* 预览区域 */}
                {currentPartner.logoUrl && (
                  <div className="mt-4 flex items-center justify-center">
                    <div className="h-24 w-24 bg-gray-50 dark:bg-gray-900 rounded-md flex items-center justify-center">
                      <img 
                        src={currentPartner.logoUrl} 
                        alt={currentPartner.name} 
                        className="max-h-16 max-w-full object-contain"
                      />
                    </div>
                  </div>
                )}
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
                onClick={handleSavePartner}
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