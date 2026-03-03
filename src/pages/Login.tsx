import React from 'react';
// 后台管理系统登录页面
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { z } from 'zod';

// 登录表单验证
const loginSchema = z.object({
  username: z.string().min(3, "用户名至少需要3个字符"),
  password: z.string().min(6, "密码至少需要6个字符")
});

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { setIsAuthenticated, setAuthToken } = useContext(AuthContext);
  const navigate = useNavigate();

  // 生成安全的token（实际项目中应由服务器生成）
  const generateAuthToken = () => {
    // 简单生成随机字符串作为token
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let token = '';
    for (let i = 0; i < 64; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    try {
      loginSchema.parse({ username, password });
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach(issue => {
          newErrors[issue.path[0] as string] = issue.message;
        });
        setErrors(newErrors);
        return;
      }
    }
    
    // 模拟登录请求
    setIsLoading(true);
    
    // 模拟API请求延迟
    setTimeout(() => {
      // 这里使用简单的硬编码凭证
      // 在实际项目中，应该使用API调用来验证用户
      if (username === 'admin' && password === 'password') {
        setIsAuthenticated(true);
        localStorage.setItem('adminLoggedIn', 'true');
        
        // 生成并存储token
        const token = generateAuthToken();
        const expiry = Date.now() + 24 * 60 * 60 * 1000; // 24小时后过期
        localStorage.setItem('authToken', token);
        localStorage.setItem('tokenExpiry', expiry.toString());
        
        // 如果有setAuthToken方法，调用它
        if (setAuthToken) {
          setAuthToken(token, expiry);
        }
        
        // 添加CSRF token
        const csrfToken = Math.random().toString(36).substring(2);
        localStorage.setItem('csrfToken', csrfToken);
        
        toast.success('登录成功！');
        navigate('/admin/dashboard');
      } else {
        // 模拟登录失败记录
        const attempts = parseInt(localStorage.getItem('loginAttempts') || '0') + 1;
        localStorage.setItem('loginAttempts', attempts.toString());
        
        // 如果连续失败3次，显示验证码
        if (attempts >= 3) {
          toast.error('登录失败次数过多，请稍后再试');
        } else {
          toast.error('用户名或密码错误');
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  // 密码强度检查
  const checkPasswordStrength = (pwd: string) => {
    if (pwd.length === 0) return '';
    if (pwd.length < 6) return 'weak';
    if (/^[a-z]+$/.test(pwd) || /^[A-Z]+$/.test(pwd) || /^[0-9]+$/.test(pwd)) return 'medium';
    if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(pwd)) return 'strong';
    return 'medium';
  };

  const passwordStrength = checkPasswordStrength(password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <h1 className="text-2xl font-bold text-white">悟匠科技后台管理系统</h1>
            <p className="text-blue-100 mt-2">请登录您的账户</p>
          </div>
          
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-gray-700 font-medium mb-2">
                  用户名
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    id="username"
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.username ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                    }`}
                    placeholder="请输入用户名"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (errors.username) {
                        setErrors(prev => {
                          const newErrors = { ...prev };
                          delete newErrors.username;
                          return newErrors;
                        });
                      }
                    }}
                    autoComplete="username"
                  />
                </div>
                {errors.username && (
                  <p className="mt-1 text-sm text-red-500">{errors.username}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
                  密码
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <Lock size={18} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    className={`w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                    }`}
                    placeholder="请输入密码"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) {
                        setErrors(prev => {
                          const newErrors = { ...prev };
                          delete newErrors.password;
                          return newErrors;
                        });
                      }
                    }}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "隐藏密码" : "显示密码"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                )}
                
                {/* 密码强度指示器 */}
                {password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex space-x-1">
                      <div className={`h-1 rounded-full flex-1 transition-colors ${
                        passwordStrength === 'weak' ? 'bg-red-500' : 
                        passwordStrength === 'medium' ? 'bg-yellow-500' : 
                        'bg-green-500'
                      }`}></div>
                      <div className={`h-1 rounded-full flex-1 transition-colors ${
                        passwordStrength === 'medium' || passwordStrength === 'strong' ? 'bg-yellow-500' : 'bg-gray-200'
                      }`}></div>
                      <div className={`h-1 rounded-full flex-1 transition-colors ${
                        passwordStrength === 'strong' ? 'bg-green-500' : 'bg-gray-200'
                      }`}></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {passwordStrength === 'weak' && '密码强度：弱'}
                      {passwordStrength === 'medium' && '密码强度：中'}
                      {passwordStrength === 'strong' && '密码强度：强'}
                    </p>
                  </div>
                )}
              </div>
              
              <button
                type="submit"
                className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center ${
                  isLoading ? 'opacity-80 cursor-not-allowed' : ''
                }`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    登录中...
                  </>
                ) : (
                  '登录'
                )}
              </button>
            </form>
            
            <div className="mt-6 text-center text-sm text-gray-500">
              <p>默认账号：admin | 默认密码：password</p>
              <p className="mt-1">请定期更改密码以确保账户安全</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>&copy; 2025 北京悟匠科技有限公司. 保留所有权利.</p>
        </div>
      </div>
    </div>
  );
}