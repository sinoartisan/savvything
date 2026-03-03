// 解决方案管理页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Plus, Trash2, Edit2, Search, Filter, ChevronDown, 
  Save, X, Image, FileText, CheckCircle2
} from 'lucide-react';

// 解决方案类型接口
interface SolutionType {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

// 初始模拟数据
const initialSolutionsData: SolutionType[] = [
  {
    id: 1,
    title: '智慧营销平台解决方案',
    description: '智能营销分析，精准用户画像，提升转化率',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=smart%20marketing%20platform%20with%20user%20analytics%20and%20targeting%20dashboard&sign=e98aa523aaa742bba17b4625c581c4ea'
  },
  {
    id: 2,
    title: '智慧物联网解决方案',
    description: '全面感知，互联互通，智能化管理',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=iot%20internet%20of%20things%20network%20with%20connected%20smart%20devices%20and%20data%20analytics&sign=a11aa9c54c138aed1bbd7b62ca50c737'
  },
  {
    id: 3,
    title: '企业管理中台解决方案',
    description: '统一业务流程，数据整合，提升管理效率',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=enterprise%20management%20platform%20with%20centralized%20dashboard%20and%20data%20integration&sign=9ea2222ae75a893f56b4c52a85e304d7'
  },
  {
    id: 4,
    title: '行业管理平台解决方案',
    description: '行业深度定制，满足特定业务需求',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=industry%20specific%20management%20platform%20with%20custom%20features%20and%20analytics&sign=5ea96a9d3fab74044c2f26be64dde2bc'
  }
];

export default function SolutionsManagement() {
  // 状态管理
  const [solutions, setSolutions] = useState<SolutionType[]>(initialSolutionsData);
  const [filteredSolutions, setFilteredSolutions] = useState<SolutionType[]>(initialSolutionsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSolution, setCurrentSolution] = useState<SolutionType>({
    id: 0,
    title: '',
    description: '',
    imageUrl: ''
  });

  // 从localStorage加载数据
  useEffect(() => {
    const savedSolutions = localStorage.getItem('solutionsData');
    if (savedSolutions) {
      setSolutions(JSON.parse(savedSolutions));
    }
  }, []);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('solutionsData', JSON.stringify(solutions));
  }, [solutions]);

  // 过滤解决方案
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredSolutions(solutions);
    } else {
      const term = searchTerm.toLowerCase();
      setFilteredSolutions(
        solutions.filter(
          solution => 
            solution.title.toLowerCase().includes(term) || 
            solution.description.toLowerCase().includes(term)
        )
      );
    }
  }, [searchTerm, solutions]);

  // 打开创建新解决方案的模态框
  const handleAddSolution = () => {
    setIsEditing(false);
    setCurrentSolution({
      id: Date.now(),
      title: '',
      description: '',
      imageUrl: ''
    });
    setIsModalOpen(true);
  };

  // 打开编辑解决方案的模态框
  const handleEditSolution = (solution: SolutionType) => {
    setIsEditing(true);
    setCurrentSolution({ ...solution });
    setIsModalOpen(true);
  };

  // 删除解决方案
  const handleDeleteSolution = (id: number) => {
    if (window.confirm('确定要删除这个解决方案吗？')) {
      setSolutions(solutions.filter(solution => solution.id !== id));
      toast.success('解决方案已成功删除');
    }
  };

  // 保存解决方案（创建或编辑）
  const handleSaveSolution = () => {
    if (!currentSolution.title.trim() || !currentSolution.description.trim()) {
      toast.error('请填写标题和描述');
      return;
    }

    if (isEditing) {
      setSolutions(solutions.map(solution => 
        solution.id === currentSolution.id ? currentSolution : solution
      ));
      toast.success('解决方案已成功更新');
    } else {
      setSolutions([...solutions, currentSolution]);
      toast.success('新解决方案已成功添加');
    }
    
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">解决方案管理</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理网站上展示的所有解决方案</p>
      </div>
      
      {/* 工具栏 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="搜索解决方案..."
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
            onClick={handleAddSolution}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full sm:w-auto justify-center sm:justify-start"
          >
            <Plus className="h-4 w-4" />
            <span>添加解决方案</span>
          </button>
        </div>
      </div>
      
      {/* 解决方案列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSolutions.length > 0 ? (
          filteredSolutions.map((solution) => (
            <div 
              key={solution.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-56">
                <img 
                  src={solution.imageUrl} 
                  alt={solution.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button 
                    onClick={() => handleEditSolution(solution)}
                    className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    aria-label="编辑"
                  >
                    <Edit2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </button>
                  <button 
                    onClick={() => handleDeleteSolution(solution.id)}
                    className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    aria-label="删除"
                  >
                    <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2">{solution.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{solution.description}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
            <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
            <h3 className="text-lg font-medium mb-1">没有找到解决方案</h3>
            <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
              尝试更改搜索条件或添加新的解决方案
            </p>
            <button 
              onClick={handleAddSolution}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              添加解决方案
            </button>
          </div>
        )}
      </div>
      
      {/* 解决方案编辑/创建模态框 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">{isEditing ? '编辑解决方案' : '添加新解决方案'}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* 解决方案标题 */}
              <div>
                <label htmlFor="solutionTitle" className="block text-sm font-medium mb-1">解决方案标题 *</label>
                <input
                  id="solutionTitle"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入解决方案标题"
                  value={currentSolution.title}
                  onChange={(e) => setCurrentSolution({ ...currentSolution, title: e.target.value })}
                />
              </div>
              
              {/* 解决方案描述 */}
              <div>
                <label htmlFor="solutionDescription" className="block text-sm font-medium mb-1">解决方案描述 *</label>
                <textarea
                  id="solutionDescription"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入解决方案描述"
                  value={currentSolution.description}
                  onChange={(e) => setCurrentSolution({ ...currentSolution, description: e.target.value })}
                />
              </div>
              
              {/* 解决方案图片 */}
              <div>
                <label htmlFor="solutionImage" className="block text-sm font-medium mb-1">解决方案图片</label>
                <div className="flex items-center gap-3">
                  <input
                    id="solutionImage"
                    type="text"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                    placeholder="输入图片URL"
                    value={currentSolution.imageUrl}
                    onChange={(e) => setCurrentSolution({ ...currentSolution, imageUrl: e.target.value })}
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
            </div>
            
            <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleSaveSolution}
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