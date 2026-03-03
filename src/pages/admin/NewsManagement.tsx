// 新闻资讯管理页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Plus, Trash2, Edit2, Search, Filter, ChevronDown, 
  Save, X, Image, FileText, Calendar, CheckCircle2
} from 'lucide-react';

// 新闻类型接口
interface NewsType {
  id: number;
  title: string;
  content: string;
  date: string;
  imageUrl: string;
  category: 'company' | 'industry' | 'about';
}

// 初始模拟数据
const initialNewsData: NewsType[] = [
  {
    id: 1,
    title: '在线教育智能化，告别黄金时代',
    content: '随着科技的发展，大数据已经深入到我们生活的方方面面。在交通出行领域，大数据正在改变着人们的出行方式...',
    date: '2025-12-10',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=smart%20education%20technology%20future%20classroom%20digital%20learning&sign=c3c389d2bfb85291e8f04a1c50806f0f',
    category: 'company'
  },
  {
    id: 2,
    title: '人工智能如何改变未来工作方式',
    content: '人工智能技术的快速发展正在重塑我们的工作环境和方式。自动化、机器学习和自然语言处理等技术的应用...',
    date: '2025-12-05',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=artificial%20intelligence%20changing%20workplace%20future%20tech&sign=362be83f8e865ce0419639e811cb7031',
    category: 'industry'
  },
  {
    id: 3,
    title: '公司年度战略规划会议圆满结束',
    content: '近日，我公司召开了年度战略规划会议，公司高层领导及各部门负责人参加了会议，共同探讨了公司未来发展方向...',
    date: '2025-11-28',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=business%20meeting%20strategy%20planning%20team%20discussion&sign=7a914e098ef9ea011560190388b6298d',
    category: 'company'
  }
];

export default function NewsManagement() {
  // 状态管理
  const [news, setNews] = useState<NewsType[]>(initialNewsData);
  const [filteredNews, setFilteredNews] = useState<NewsType[]>(initialNewsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentNews, setCurrentNews] = useState<NewsType>({
    id: 0,
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    imageUrl: '',
    category: 'company'
  });

  // 从localStorage加载数据
  useEffect(() => {
    const savedNews = localStorage.getItem('newsData');
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    }
  }, []);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('newsData', JSON.stringify(news));
  }, [news]);

  // 过滤新闻
  useEffect(() => {
    let result = [...news];
    
    // 按类别过滤
    if (selectedCategory !== 'all') {
      result = result.filter(item => item.category === selectedCategory);
    }
    
    // 按搜索词过滤
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        item => item.title.toLowerCase().includes(term) || item.content.toLowerCase().includes(term)
      );
    }
    
    setFilteredNews(result);
  }, [searchTerm, selectedCategory, news]);

  // 打开创建新闻的模态框
  const handleAddNews = () => {
    setIsEditing(false);
    setCurrentNews({
      id: Date.now(),
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      imageUrl: '',
      category: 'company'
    });
    setIsModalOpen(true);
  };

  // 打开编辑新闻的模态框
  const handleEditNews = (newsItem: NewsType) => {
    setIsEditing(true);
    setCurrentNews({ ...newsItem });
    setIsModalOpen(true);
  };

  // 删除新闻
  const handleDeleteNews = (id: number) => {
    if (window.confirm('确定要删除这篇新闻吗？')) {
      setNews(news.filter(item => item.id !== id));
      toast.success('新闻已成功删除');
    }
  };

  // 保存新闻（创建或编辑）
  const handleSaveNews = () => {
    if (!currentNews.title.trim() || !currentNews.content.trim()) {
      toast.error('请填写标题和内容');
      return;
    }

    if (isEditing) {
      setNews(news.map(item => 
        item.id === currentNews.id ? currentNews : item
      ));
      toast.success('新闻已成功更新');
    } else {
      setNews([...news, currentNews]);
      toast.success('新闻已成功发布');
    }
    
    setIsModalOpen(false);
  };

  // 获取分类名称
  const getCategoryName = (category: string) => {
    switch (category) {
      case 'company': return '公司动态';
      case 'industry': return '行业动态';
      case 'about': return '关于我们';
      default: return '全部';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8"><h1 className="text-2xl font-bold">新闻资讯管理</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理网站上展示的所有新闻资讯</p>
      </div>
      
      {/* 工具栏 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="搜索新闻..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors appearance-none pr-10"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">全部分类</option>
            <option value="company">公司动态</option>
            <option value="industry">行业动态</option>
            <option value="about">关于我们</option>
          </select>
          
          <button 
            onClick={handleAddNews}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full sm:w-auto justify-center sm:justify-start"
          >
            <Plus className="h-4 w-4" />
            <span>发布新闻</span>
          </button>
        </div>
      </div>
      
      {/* 新闻列表 */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">标题</th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">分类</th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">发布日期</th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredNews.length > 0 ? (
              filteredNews.map((newsItem) => (
                <tr 
                  key={newsItem.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      {newsItem.imageUrl && (
                        <img 
                          src={newsItem.imageUrl} 
                          alt={newsItem.title} 
                          className="w-16 h-16 object-cover rounded-md"
                        />
                      )}
                      <div>
                        <h3 className="font-medium line-clamp-2">{newsItem.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{newsItem.content}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      newsItem.category === 'company' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' :
                      newsItem.category === 'industry' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
                      'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300'
                    }`}>
                      {getCategoryName(newsItem.category)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{newsItem.date}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleEditNews(newsItem)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteNews(newsItem.id)}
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
                <td colSpan={4} className="py-12 text-center">
                  <div className="flex flex-col items-center">
                    <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
                    <h3 className="text-lg font-medium mb-1">没有找到新闻</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md">
                      尝试更改搜索条件或发布新的新闻
                    </p>
                    <button 
                      onClick={handleAddNews}
                      className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                    >
                      发布新闻
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* 新闻编辑/创建模态框 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">{isEditing ? '编辑新闻' : '发布新闻'}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* 新闻标题 */}
              <div>
                <label htmlFor="newsTitle" className="block text-sm font-medium mb-1">新闻标题 *</label>
                <input
                  id="newsTitle"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入新闻标题"
                  value={currentNews.title}
                  onChange={(e) => setCurrentNews({ ...currentNews, title: e.target.value })}
                />
              </div>
              
              {/* 新闻分类 */}
              <div>
                <label htmlFor="newsCategory" className="block text-sm font-medium mb-1">新闻分类</label>
                <select
                  id="newsCategory"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  value={currentNews.category}
                  onChange={(e) => setCurrentNews({ ...currentNews, category: e.target.value as 'company' | 'industry' | 'about' })}
                >
                  <option value="company">公司动态</option>
                  <option value="industry">行业动态</option>
                  <option value="about">关于我们</option>
                </select>
              </div>
              
              {/* 发布日期 */}
              <div>
                <label htmlFor="newsDate" className="block text-sm font-medium mb-1">发布日期</label>
                <input
                  id="newsDate"
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  value={currentNews.date}
                  onChange={(e) => setCurrentNews({ ...currentNews, date: e.target.value })}
                />
              </div>
              
              {/* 新闻图片 */}
              <div>
                <label htmlFor="newsImage" className="block text-sm font-medium mb-1">新闻图片</label>
                <div className="flex items-center gap-3">
                  <input
                    id="newsImage"
                    type="text"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                    placeholder="输入图片URL"
                    value={currentNews.imageUrl}
                    onChange={(e) => setCurrentNews({ ...currentNews, imageUrl: e.target.value })}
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
              
              {/* 新闻内容 */}
              <div>
                <label htmlFor="newsContent" className="block text-sm font-medium mb-1">新闻内容 *</label>
                <textarea
                  id="newsContent"
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入新闻内容"
                  value={currentNews.content}
                  onChange={(e) => setCurrentNews({ ...currentNews, content: e.target.value })}
                />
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
                onClick={handleSaveNews}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-1"
              >
                <Save className="h-4 w-4" />
                <span>{isEditing ? '更新' : '发布'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}