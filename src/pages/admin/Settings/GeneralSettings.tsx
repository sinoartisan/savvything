// 系统基本设置页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Save, X, Check, MapPin, Phone, Mail, Globe,
  Facebook, Twitter, Instagram, Linkedin, Upload,
  Image, RefreshCw
} from 'lucide-react';

// 基本设置接口
interface GeneralSettingsType {
  siteName: string;
  siteDescription: string;
  siteLogo: string;
  favicon: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  websiteUrl: string;
  socialMedia: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
  };
  copyright: string;
  icpNumber: string;
  // 新增SEO设置
  seoTitle: string;
  seoKeywords: string;
  seoDescription: string;
  // 性能设置
  cacheEnabled: boolean;
  imageCompression: number; // 0-100
  minifyEnabled: boolean;
}

// 初始默认设置
const defaultSettings: GeneralSettingsType = {
  siteName: '悟匠科技',
  siteDescription: '定制化开发营销运营服务商',
  siteLogo: 'https://space-static.coze.site/coze_space/7586530343399784767/upload/%E6%82%9F%E5%8C%A0%E7%A7%91%E6%8A%80%E6%96%B0logo_%E9%80%8F%E6%98%8E%E5%9B%BE_1_1773x665.png?sign=1768986300-68c1157e7b-0-c5b44db01cb272a00502d23b69ae4d77b92075dd0c673561f38462ddbac67ce7',
  favicon: '',
  contactPhone: '010-51030589',
  contactEmail: 'info@savvytech.com',
  contactAddress: '北京市北京经济技术开发区科创十三街29号院一区2号楼13层1302-A30',
  websiteUrl: 'https://www.savvytech.com',
  socialMedia: {
    facebook: '#facebook',
    twitter: '#twitter',
    instagram: '#instagram',
    linkedin: '#linkedin'
  },
  copyright: 'Copyright © 2012-2025 北京悟匠科技有限公司',
  icpNumber: '京ICP备19055542-2',
  // SEO设置默认值
  seoTitle: '悟匠科技 - 北京悟匠科技有限公司 - 定制化开发营销运营服务商',
  seoKeywords: '悟匠科技,数字化转型,AI技术,互联网平台,定制化开发,小程序开发',
  seoDescription: '悟匠科技致力于为企业提供全方位的数字化转型解决方案，让科技赋能业务，创造更大价值。',
  // 性能设置默认值
  cacheEnabled: true,
  imageCompression: 80,
  minifyEnabled: true
};

export default function GeneralSettings() {
  // 状态管理
  const [settings, setSettings] = useState<GeneralSettingsType>(defaultSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [isEdited, setIsEdited] = useState(false);
  
  // 从localStorage加载设置
  useEffect(() => {
    const savedSettings = localStorage.getItem('generalSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // 处理设置变更
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // 处理社交账号字段
    if (name.startsWith('social_')) {
      const socialKey = name.replace('social_', '') as keyof GeneralSettingsType['socialMedia'];
      setSettings(prev => ({
        ...prev,
        socialMedia: {
          ...prev.socialMedia,
          [socialKey]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    setIsEdited(true);
  };

  // 保存设置
  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // 保存到localStorage
      localStorage.setItem('generalSettings', JSON.stringify(settings));
      
      setIsEdited(false);
      toast.success('设置已成功保存');
    } catch (error) {
      toast.error('保存设置失败，请稍后重试');
    } finally {
      setIsSaving(false);
    }
  };

  // 恢复默认设置
  const handleReset = () => {
    if (window.confirm('确定要恢复默认设置吗？当前修改将会丢失。')) {
      setSettings(defaultSettings);
      setIsEdited(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">基本设置</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理网站的基本信息和配置</p>
      </div>
      
      {/* 设置卡片 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-xl font-semibold">网站信息</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">配置网站的基本信息</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={handleReset}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
            >
              恢复默认
            </button>
            <button 
              onClick={handleSave}
              disabled={!isEdited || isSaving}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                !isEdited ? 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed' :
                isSaving ? 'bg-blue-500 text-white opacity-70 cursor-not-allowed' :
                'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isSaving ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  保存中...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>保存设置</span>
                </>
              )}
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 网站名称和描述 */}
          <div>
            <label htmlFor="siteName" className="block text-sm font-medium mb-1">网站名称 <span className="text-red-500">*</span></label>
            <input
              id="siteName"
              name="siteName"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.siteName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div>
            <label htmlFor="siteDescription" className="block text-sm font-medium mb-1">网站描述</label>
            <input
              id="siteDescription"
              name="siteDescription"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.siteDescription}
              onChange={handleChange}
            />
          </div>
          
          {/* Logo设置 */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-3">网站Logo</label>
            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-md overflow-hidden flex items-center justify-center">
                {settings.siteLogo ? (
                  <img 
                    src={settings.siteLogo} 
                    alt="网站Logo" 
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="text-gray-400 text-sm">未上传Logo</div>
                )}
              </div>
              <div className="flex-1">
                <input
                  id="siteLogo"
                  name="siteLogo"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  placeholder="输入Logo图片URL"
                  value={settings.siteLogo}
                  onChange={handleChange}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">建议尺寸：1773x665px，格式：PNG、JPG</p>
              </div>
              <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-1">
                <Upload className="h-4 w-4" />
                <span className="hidden sm:inline">上传</span>
              </button>
            </div>
          </div>
          
          {/* 联系方式设置 */}
          <div className="md:col-span-2 pt-4">
            <h3 className="text-lg font-medium mb-4">联系方式</h3>
          </div>
          
          <div>
            <label htmlFor="contactPhone" className="block text-sm font-medium mb-1">联系电话</label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="contactPhone"
                name="contactPhone"
                type="tel"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={settings.contactPhone}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="contactEmail" className="block text-sm font-medium mb-1">电子邮箱</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="contactEmail"
                name="contactEmail"
                type="email"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={settings.contactEmail}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="contactAddress" className="block text-sm font-medium mb-1">公司地址</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="contactAddress"
                name="contactAddress"
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={settings.contactAddress}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="md:col-span-2 pt-4">
            <h3 className="text-lg font-medium mb-4">社交媒体</h3>
          </div>
          
          <div>
            <label htmlFor="social_facebook" className="block text-sm font-medium mb-1">Facebook</label>
            <div className="relative">
              <Facebook className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="social_facebook"
                name="social_facebook"
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                placeholder="Facebook页面URL"
                value={settings.socialMedia.facebook}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="social_twitter" className="block text-sm font-medium mb-1">Twitter</label>
            <div className="relative">
              <Twitter className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="social_twitter"
                name="social_twitter"
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                placeholder="Twitter页面URL"
                value={settings.socialMedia.twitter}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="social_instagram" className="block text-sm font-medium mb-1">Instagram</label>
            <div className="relative">
              <Instagram className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="social_instagram"
                name="social_instagram"
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                placeholder="Instagram页面URL"
                value={settings.socialMedia.instagram}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="social_linkedin" className="block text-sm font-medium mb-1">LinkedIn</label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="social_linkedin"
                name="social_linkedin"
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                placeholder="LinkedIn页面URL"
                value={settings.socialMedia.linkedin}
                onChange={handleChange}
              />
           </div>
          </div>
          
          {/* 版权信息 */}
          <div className="md:col-span-2 pt-4">
            <h3 className="text-lg font-medium mb-4">版权信息</h3>
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="copyright" className="block text-sm font-medium mb-1">版权声明</label>
            <input
              id="copyright"
              name="copyright"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.copyright}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label htmlFor="icpNumber" className="block text-sm font-medium mb-1">ICP备案号</label>
            <input
              id="icpNumber"
              name="icpNumber"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.icpNumber}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label htmlFor="websiteUrl" className="block text-sm font-medium mb-1">网站URL</label>
            <div className="relative">
              <Globe className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="websiteUrl"
                name="websiteUrl"
                type="url"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={settings.websiteUrl}
                onChange={handleChange}
              />
            </div>
          </div>
          
          {/* SEO设置 */}
          <div className="md:col-span-2 pt-4">
            <h3 className="text-lg font-medium mb-4">SEO设置</h3>
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="seoTitle" className="block text-sm font-medium mb-1">SEO标题</label>
            <input
              id="seoTitle"
              name="seoTitle"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.seoTitle}
              onChange={handleChange}
              placeholder="网站SEO标题"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">建议长度：30-60个字符</p>
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="seoKeywords" className="block text-sm font-medium mb-1">SEO关键词</label>
            <input
              id="seoKeywords"
              name="seoKeywords"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.seoKeywords}
              onChange={handleChange}
              placeholder="用逗号分隔的关键词列表"
            />
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="seoDescription" className="block text-sm font-medium mb-1">SEO描述</label>
            <textarea
              id="seoDescription"
              name="seoDescription"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
              value={settings.seoDescription}
              onChange={handleChange}
              placeholder="网站SEO描述"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">建议长度：70-160个字符</p>
          </div>
          
          {/* 性能设置 */}
          <div className="md:col-span-2 pt-4">
            <h3 className="text-lg font-medium mb-4">性能设置</h3>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">启用缓存</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">开启后，系统将缓存页面内容，提高加载速度</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                name="cacheEnabled"
                checked={settings.cacheEnabled}
                onChange={handleChange}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <h3 className="font-medium">图片压缩质量</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">设置图片压缩质量，影响加载速度和图片清晰度</p>
            </div>
            <div className="sm:w-64 flex items-center gap-3">
              <input
                type="range"
                id="imageCompression"
                name="imageCompression"
                min="0"
                max="100"
                value={settings.imageCompression}
                onChange={handleChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <span className="text-sm min-w-[40px] text-right">{settings.imageCompression}%</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">启用代码压缩</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">压缩CSS和JavaScript文件，减小文件大小</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                name="minifyEnabled"
                checked={settings.minifyEnabled}
                onChange={handleChange}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
      
      {/* 其他设置 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-6">其他设置</h2>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">启用SEO优化</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">开启后，系统将自动生成SEO友好的页面结构</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">维护模式</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">开启后，网站将显示维护页面，仅管理员可访问</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">启用缓存</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">开启后，系统将缓存页面内容，提高加载速度</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">允许评论</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">开启后，用户可以在新闻资讯页面发表评论</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
        
       <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-1 justify-center"
            onClick={() => {
              toast.success('缓存已清除');
            }}
          >
            <X className="h-4 w-4" />
            <span>清除缓存</span>
          </button>
          
          <button 
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors flex items-center gap-1 justify-center"
            onClick={() => {
              toast.success('图片已预加载');
            }}
          >
            <Image className="h-4 w-4" />
            <span>预加载图片</span>
          </button>
          
          <button 
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-1 justify-center"
            onClick={() => {
              toast.success('系统性能优化已执行');
            }}
          >
            <RefreshCw className="h-4 w-4" />
            <span>优化性能</span>
          </button>
        </div>
      </div>
      </div>
      
      {/* 保存提示 */}
      {isEdited && (
        <div className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in-up">
          <Check className="h-4 w-4" />
          <span>有未保存的更改</span>
          <button 
            onClick={handleSave}
            className="ml-2 px-3 py-1 bg-white/20 hover:bg-white/30 rounded-md text-sm transition-colors"
          >
            立即保存
          </button>
        </div>
      )}
    </div>
  );
}