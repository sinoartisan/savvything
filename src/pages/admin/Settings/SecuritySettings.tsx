// 安全设置页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Save, X, Lock, Shield, Eye, EyeOff, AlertCircle,
  CheckCircle2, Calendar, User, Clock, ChevronDown,
  Key, RefreshCw, AlertTriangle, Plus, ChevronRight
} from 'lucide-react';
import { z } from 'zod';

// 登录历史记录接口
interface LoginHistoryItem {
  id: string;
  timestamp: string;
  ipAddress: string;
  device: string;
  browser: string;
  status: 'success' | 'failed';
  location?: string;
}

// 密码修改表单接口
interface PasswordFormType {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// 密码验证模式
const passwordSchema = z.object({
  currentPassword: z.string().min(6, "当前密码至少需要6个字符"),
  newPassword: z.string()
    .min(6, "新密码至少需要6个字符")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/, 
      "新密码必须包含至少一个大写字母、一个小写字母、一个数字和一个特殊字符"),
  confirmPassword: z.string().min(6, "确认密码至少需要6个字符")
});

export default function SecuritySettings() {
  // 状态管理
  const [passwordForm, setPasswordForm] = useState<PasswordFormType>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [loginHistory, setLoginHistory] = useState<LoginHistoryItem[]>([]);
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    loginAlertEnabled: true,
    sessionTimeout: 30, // 分钟
    passwordExpiryDays: 90,
    failedLoginAttempts: 5,
    ipRestrictionEnabled: false,
    allowedIps: ['192.168.1.1', '10.0.0.1']
  });
  const [isSettingsEdited, setIsSettingsEdited] = useState(false);
  
  // 模拟登录历史数据
  const mockLoginHistory: LoginHistoryItem[] = [
    {
      id: '1',
      timestamp: '2025-12-22 08:45:32',
      ipAddress: '192.168.1.100',
      device: 'Windows 10',
      browser: 'Chrome 98.0',
      status: 'success',
      location: '北京市'
    },
    {
      id: '2',
      timestamp: '2025-12-21 15:30:12',
      ipAddress: '192.168.1.101',
      device: 'MacOS 12',
      browser: 'Safari 15.0',
      status: 'success',
      location: '上海市'
    },
    {
      id: '3',
      timestamp: '2025-12-20 22:15:45',
      ipAddress: '203.0.113.42',
      device: 'Linux Ubuntu',
      browser: 'Firefox 96.0',
      status: 'failed',
      location: '未知位置'
    },
    {
      id: '4',
      timestamp: '2025-12-19 10:20:33',
      ipAddress: '192.168.1.100',
      device: 'Windows 10',
      browser: 'Edge 98.0',
      status: 'success',
      location: '北京市'
    }
  ];
  
  // 初始化数据
  useEffect(() => {
    // 加载登录历史
    setLoginHistory(mockLoginHistory);
    
    // 从localStorage加载安全设置
    const savedSettings = localStorage.getItem('securitySettings');
    if (savedSettings) {
      setSecuritySettings(JSON.parse(savedSettings));
    }
  }, []);
  
  // 保存安全设置到localStorage
  useEffect(() => {
    if (isSettingsEdited) {
      localStorage.setItem('securitySettings', JSON.stringify(securitySettings));
    }
  }, [securitySettings, isSettingsEdited]);
  
  // 处理密码表单变更
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    // 清除对应字段的验证错误
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // 处理安全设置变更
  const handleSettingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, type, value, checked } = e.target;
    
    setSecuritySettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    setIsSettingsEdited(true);
  };
  
  // 验证密码表单
  const validatePasswordForm = (): boolean => {
    try {
      passwordSchema.parse(passwordForm);
      
      // 检查新密码和确认密码是否一致
      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        setValidationErrors({ confirmPassword: '新密码和确认密码不一致' });
        return false;
      }
      
      // 检查当前密码是否为默认密码
      if (passwordForm.currentPassword === 'password') {
        setValidationErrors({ currentPassword: '请使用您的实际当前密码' });
        return false;
      }
      
      setValidationErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        error.issues.forEach(issue => {
          errors[issue.path[0] as string] = issue.message;
        });
        setValidationErrors(errors);
      }
      return false;
    }
  };
  
  // 保存密码更改
  const handleSavePassword = async () => {
    if (!validatePasswordForm()) {
      return;
    }
    
    setIsSaving(true);
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟密码修改成功
      // 在实际应用中，这里应该调用API修改密码
      
      // 重置表单
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      
      toast.success('密码已成功修改，请重新登录');
      
       // 5秒后自动退出登录
      setTimeout(() => {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('authToken');
        localStorage.removeItem('tokenExpiry');
        localStorage.removeItem('csrfToken');
        window.location.href = '/login';
      }, 5000);
      
    } catch (error) {
      toast.error('密码修改失败，请稍后重试');
    } finally {
      setIsSaving(false);
    }
  };
  
  // 保存安全设置
  const handleSaveSettings = async () => {
    setIsSaving(true);
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // 保存到localStorage
      localStorage.setItem('securitySettings', JSON.stringify(securitySettings));
      
      setIsSettingsEdited(false);
      toast.success('安全设置已成功保存');
    } catch (error) {
      toast.error('保存安全设置失败，请稍后重试');
    } finally {
      setIsSaving(false);
    }
  };
  
  // 切换密码显示/隐藏
  const togglePasswordVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };
  
  // 获取状态样式
  const getStatusBadge = (status: string) => {
    return status === 'success' 
      ? <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full">成功</span>
      : <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 text-xs rounded-full">失败</span>;
  };
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">安全设置</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理账户安全和系统安全设置</p>
      </div>
      
      {/* 修改密码卡片 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Lock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          修改密码
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium mb-1">当前密码 <span className="text-red-500">*</span></label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="currentPassword"
                name="currentPassword"
                type={showPasswords.current ? "text" : "password"}
                className={`w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all dark:bg-gray-900 ${
                  validationErrors.currentPassword 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'
                }`}
                placeholder="输入当前密码"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                onClick={() => togglePasswordVisibility('current')}
              >
                {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {validationErrors.currentPassword && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {validationErrors.currentPassword}
              </p>
            )}
          </div>
          
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium mb-1">新密码 <span className="text-red-500">*</span></label>
            <div className="relative">
              <Key className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="newPassword"
                name="newPassword"
                type={showPasswords.new ? "text" : "password"}
                className={`w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all dark:bg-gray-900 ${
                  validationErrors.newPassword 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'
                }`}
                placeholder="输入新密码"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                onClick={() => togglePasswordVisibility('new')}
              >
                {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {validationErrors.newPassword && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {validationErrors.newPassword}
              </p>
            )}
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1">确认新密码 <span className="text-red-500">*</span></label>
            <div className="relative">
              <CheckCircle2 className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="confirmPassword"name="confirmPassword"
                type={showPasswords.confirm ? "text" : "password"}
                className={`w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all dark:bg-gray-900 ${
                  validationErrors.confirmPassword 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'
                }`}
                placeholder="再次输入新密码"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                onClick={() => togglePasswordVisibility('confirm')}
              >
                {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {validationErrors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {validationErrors.confirmPassword}
              </p>
            )}
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleSavePassword}
              disabled={isSaving}
              className={`px-6 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                isSaving ? 'bg-blue-500 text-white opacity-70 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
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
                  <span>修改密码</span>
                </>
              )}
            </button>
            
            <div className="flex-1">
              <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>上次修改时间: 2025-12-01</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 安全设置卡片 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              安全设置
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">配置系统安全相关选项</p>
          </div>
          <button 
            onClick={handleSaveSettings}
            disabled={!isSettingsEdited || isSaving}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1 ${
              !isSettingsEdited ? 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed' :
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
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">启用两步验证</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">开启后，登录时需要额外的验证码确认</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                name="twoFactorEnabled"
                checked={securitySettings.twoFactorEnabled}
                onChange={handleSettingChange}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">异地登录提醒</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">检测到异常登录时发送通知</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                name="loginAlertEnabled"
                checked={securitySettings.loginAlertEnabled}
                onChange={handleSettingChange}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <h3 className="font-medium">会话超时时间</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">设置自动登出的时间（分钟）</p>
            </div>
            <div className="sm:w-64">
              <select
                name="sessionTimeout"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={securitySettings.sessionTimeout}
                onChange={handleSettingChange}
              >
                {[15, 30, 45, 60, 120, 240].map(minutes => (
                  <option key={minutes} value={minutes}>{minutes} 分钟</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <h3 className="font-medium">密码过期天数</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">设置密码有效期（天）</p>
            </div>
            <div className="sm:w-64">
              <select
                name="passwordExpiryDays"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={securitySettings.passwordExpiryDays}
                onChange={handleSettingChange}
              >
                {[30, 60, 90, 180, 365].map(days => (
                  <option key={days} value={days}>{days} 天</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <h3 className="font-medium">失败登录尝试次数</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">超过次数后账户将被临时锁定</p>
            </div>
            <div className="sm:w-64">
              <select
                name="failedLoginAttempts"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                value={securitySettings.failedLoginAttempts}
                onChange={handleSettingChange}
              >
                {[3, 5, 10, 15, 20].map(attempts => (
                  <option key={attempts} value={attempts}>{attempts} 次</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">IP地址限制</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">仅允许指定IP地址访问后台</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                name="ipRestrictionEnabled"
                checked={securitySettings.ipRestrictionEnabled}
                onChange={handleSettingChange}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          {securitySettings.ipRestrictionEnabled && (
            <div className="pl-0 sm:pl-8 mt-4">
              <h4 className="font-medium mb-3">允许的IP地址</h4>
              <div className="space-y-2">
                {securitySettings.allowedIps.map((ip, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span>{ip}</span>
                    </div>
                    <button className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <button className="w-full py-2 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                  <Plus className="h-4 w-4" />
                  <span>添加IP地址</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* 登录历史卡片 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <RefreshCw className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          登录历史
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">登录时间</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">IP地址</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">设备</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">浏览器</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">位置</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">状态</th>
              </tr>
            </thead>
            <tbody>
              {loginHistory.length > 0 ? (
                loginHistory.map((item) => (
                  <tr 
                    key={item.id}
                    className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors ${
                      item.status === 'failed' ? 'bg-red-50 dark:bg-red-900/10' : ''
                    }`}
                  >
                    <td className="py-4 px-4 text-sm">{item.timestamp}</td>
                    <td className="py-4 px-4 font-mono text-sm">{item.ipAddress}</td>
                    <td className="py-4 px-4 text-sm">{item.device}</td>
                    <td className="py-4 px-4 text-sm">{item.browser}</td>
                    <td className="py-4 px-4 text-sm">{item.location || '未知位置'}</td>
                    <td className="py-4 px-4">
                      {getStatusBadge(item.status)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <div className="flex flex-col items-center">
                      <AlertCircle className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
                      <h3 className="text-lg font-medium mb-1">没有登录历史记录</h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-md">
                        登录历史将从现在开始记录
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            显示 {loginHistory.length} 条记录
          </div>
          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm flex items-center gap-1">
            <span>清除历史记录</span>
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
      
           {/* 安全提示 */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex">
          <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3 flex-shrink-0" />
          <p className="text-sm text-blue-800 dark:text-blue-300">
            安全建议：1. 定期修改密码；2. 使用包含大小写字母、数字和特殊字符的强密码；3. 不要在多个平台使用相同密码；4. 启用两步验证提高账户安全性。
          </p>
        </div>
      </div>
       
       {/* 安全分数 */}
       <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
         <h2 className="text-lg font-semibold mb-4">安全评分</h2>
         <div className="flex flex-col sm:flex-row items-center gap-6">
           <div className="flex flex-col items-center">
             <div className="relative w-24 h-24">
               <svg className="w-full h-full" viewBox="0 0 100 100">
                 <circle
                   cx="50"
                   cy="50"
                   r="45"
                   fill="none"
                   stroke="#e2e8f0"
                   strokeWidth="8"
                 />
                 <circle
                   cx="50"
                   cy="50"
                   r="45"
                   fill="none"
                   stroke="#3b82f6"
                   strokeWidth="8"
                   strokeDasharray="283"
                   strokeDashoffset="71"
                   strokeLinecap="round"
                   transform="rotate(-90 50 50)"
                 />
               </svg>
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-3xl font-bold">75%</span>
               </div>
             </div>
             <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">中等安全级别</p>
           </div>
           
           <div className="flex-1 space-y-2">
             <div className="flex items-center justify-between">
               <span className="text-sm">密码强度</span>
               <span className="text-sm font-medium text-amber-600 dark:text-amber-400">中等</span>
             </div>
             <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
               <div className="bg-amber-500 h-2 rounded-full" style={{ width: '60%' }}></div>
             </div>
             
             <div className="flex items-center justify-between">
               <span className="text-sm">账户保护</span>
               <span className="text-sm font-medium text-green-600 dark:text-green-400">良好</span>
             </div>
             <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
               <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
             </div>
             
             <div className="flex items-center justify-between">
               <span className="text-sm">系统安全</span>
               <span className="text-sm font-medium text-green-600 dark:text-green-400">良好</span>
             </div>
             <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
               <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
             </div>
           </div>
         </div>
         
         <div className="mt-4">
           <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm flex items-center gap-1">
             <span>查看安全建议</span>
             <ChevronRight className="h-3 w-3" />
           </button>
         </div>
       </div>
      
      {/* 设置更改提示 */}
      {isSettingsEdited && (
        <div className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in-up">
          <CheckCircle2 className="h-4 w-4" />
          <span>有未保存的设置更改</span>
          <button 
            onClick={handleSaveSettings}
            className="ml-2 px-3 py-1 bg-white/20 hover:bg-white/30 rounded-md text-sm transition-colors"
          >
            立即保存
          </button>
        </div>
      )}
    </div>
  );
}