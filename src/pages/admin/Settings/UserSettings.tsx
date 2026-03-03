// 用户设置管理页面
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  Plus, Trash2, Edit2, Search, Save, X, 
  User, Lock, Mail, Users, Check, CheckCircle2,
  Eye, EyeOff, AlertCircle, Calendar
} from 'lucide-react';
import { z } from 'zod';

// 用户类型接口
interface UserType {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  createdAt: string;
  lastLogin: string;
  password?: string; // 仅在创建或编辑时使用
  passwordLastChanged?: string;
  lastIP?: string;
  loginAttempts?: number;
}

// 默认管理员用户
const defaultAdminUser: UserType = {
  id: 1,
  username: 'admin',
  email: 'admin@example.com',
  role: 'admin',
  status: 'active',
  createdAt: '2025-01-01',
  lastLogin: new Date().toISOString().split('T')[0]
};

// 用户验证模式
const userSchema = z.object({
  username: z.string().min(3, "用户名至少需要3个字符"),
  email: z.string().email("请输入有效的电子邮箱地址"),
  role: z.enum(['admin', 'editor', 'viewer']),
  status: z.enum(['active', 'inactive']),
  password: z.string().optional()
});

export default function UserSettings() {
  // 状态管理
  const [users, setUsers] = useState<UserType[]>([defaultAdminUser]);
  const [filteredUsers, setFilteredUsers] = useState<UserType[]>([defaultAdminUser]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserType>({
    id: 0,
    username: '',
    email: '',
    role: 'editor',
    status: 'active',
    createdAt: new Date().toISOString().split('T')[0],
    lastLogin: new Date().toISOString().split('T')[0]
  });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // 从localStorage加载用户数据
  useEffect(() => {
    const savedUsers = localStorage.getItem('usersData');
    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);
      // 确保始终有一个管理员用户
      const hasAdmin = parsedUsers.some((user: UserType) => user.role === 'admin' && user.status === 'active');
      if (hasAdmin) {
        setUsers(parsedUsers);
      } else {
        // 如果没有活跃的管理员，添加默认管理员
        const updatedUsers = [...parsedUsers, defaultAdminUser];
        setUsers(updatedUsers);
        localStorage.setItem('usersData', JSON.stringify(updatedUsers));
      }
    } else {
      // 首次加载，使用默认管理员
      localStorage.setItem('usersData', JSON.stringify([defaultAdminUser]));
    }
  }, []);

  // 保存用户数据到localStorage
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('usersData', JSON.stringify(users));
    }
  }, [users]);

  // 过滤用户
  useEffect(() => {
    let result = [...users];
    
    // 按角色过滤
    if (selectedRole !== 'all') {
      result = result.filter(user => user.role === selectedRole);
    }
    
    // 按搜索词过滤
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        user => user.username.toLowerCase().includes(term) || user.email.toLowerCase().includes(term)
      );
    }
    
    setFilteredUsers(result);
  }, [searchTerm, selectedRole, users]);

  // 打开创建新用户的模态框
  const handleAddUser = () => {
    setIsEditing(false);
    setCurrentUser({
      id: Date.now(),
      username: '',
      email: '',
      role: 'editor',
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: new Date().toISOString().split('T')[0]
    });
    setValidationErrors({});
    setIsModalOpen(true);
  };

  // 打开编辑用户的模态框
  const handleEditUser = (user: UserType) => {
    setIsEditing(true);
    // 不传递密码信息
    const { password: _, ...userWithoutPassword } = user;
    setCurrentUser({ ...userWithoutPassword });
    setValidationErrors({});
    setIsModalOpen(true);
  };

  // 删除用户
  const handleDeleteUser = (id: number) => {
    // 防止删除最后一个管理员
    const userToDelete = users.find(user => user.id === id);
    if (userToDelete && userToDelete.role === 'admin') {
      const activeAdmins = users.filter(user => user.role === 'admin' && user.status === 'active');
      if (activeAdmins.length <= 1) {
        toast.error('不能删除最后一个活跃的管理员账户');
        return;
      }
    }
    
    if (window.confirm('确定要删除这个用户吗？此操作不可撤销。')) {
      setUsers(users.filter(user => user.id !== id));
      toast.success('用户已成功删除');
    }
  };

  // 切换用户状态
  const toggleUserStatus = (id: number) => {
    // 防止禁用最后一个活跃的管理员
    const userToToggle = users.find(user => user.id === id);
    if (userToToggle && userToToggle.role === 'admin' && userToToggle.status === 'active') {
      const activeAdmins = users.filter(user => user.role === 'admin' && user.status === 'active');
      if (activeAdmins.length <= 1) {
        toast.error('不能禁用最后一个活跃的管理员账户');
        return;
      }
    }
    
    setUsers(users.map(user => 
      user.id === id 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    ));
    toast.success('用户状态已更新');
  };

  // 验证用户数据
  const validateUser = (userData: any): boolean => {
    try {
      userSchema.parse(userData);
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

  // 保存用户（创建或编辑）
  const handleSaveUser = async () => {
    // 检查用户名是否已存在（编辑时排除当前用户）
    const isUsernameTaken = users.some(
      user => user.username === currentUser.username && (!isEditing || user.id !== currentUser.id)
    );
    
    const isEmailTaken = users.some(
      user => user.email === currentUser.email && (!isEditing || user.id !== currentUser.id)
    );
    
    if (isUsernameTaken) {
      setValidationErrors({ username: '用户名已被使用' });
      return;
    }
    
    if (isEmailTaken) {
      setValidationErrors({ email: '电子邮箱已被使用' });
      return;
    }
    
    // 验证数据
    if (!validateUser(currentUser)) {
      return;
    }
    
    setIsSaving(true);
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 800));
      
      if (isEditing) {
        setUsers(users.map(user => 
          user.id === currentUser.id ? { ...user, ...currentUser } : user
        ));
        toast.success('用户信息已成功更新');
      } else {
        // 新建用户必须设置密码
        if (!currentUser.password || currentUser.password.length < 6) {
          setValidationErrors({ password: '密码至少需要6个字符' });
          setIsSaving(false);
          return;
        }
        
        setUsers([...users, currentUser]);
        toast.success('新用户已成功创建');
      }
      
      setIsModalOpen(false);
    } catch (error) {
      toast.error('保存用户失败，请稍后重试');
    } finally {
      setIsSaving(false);
    }
  };

  // 获取角色名称
  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin': return '超级管理员';
      case 'editor': return '编辑';
      case 'viewer': return '查看者';
      default: return role;
    }
  };

  // 获取状态样式
  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full">活跃</span>
      : <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-800 dark:text-gray-300 text-xs rounded-full">禁用</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">用户管理</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">管理系统用户和权限</p>
      </div>
      
      {/* 工具栏 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="搜索用户..."
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          
          <select
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors appearance-none pr-10"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="all">所有角色</option>
            <option value="admin">超级管理员</option>
            <option value="editor">编辑</option>
            <option value="viewer">查看者</option>
          </select>
        </div>
        
        <button 
          onClick={handleAddUser}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full sm:w-auto justify-center sm:justify-start"
        >
          <Plus className="h-4 w-4" />
          <span>添加用户</span>
        </button>
      </div>
      
      {/* 用户列表 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">用户名</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">电子邮箱</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">角色</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">状态</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">创建时间</th>
                <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">最后登录</th>
                <th className="py-3 px-4 text-right text-sm font-medium text-gray-500 dark:text-gray-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr 
                    key={user.id}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                        <span>{user.username}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">{user.email}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        user.role === 'admin' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' :
                        user.role === 'editor' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
                        'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300'
                      }`}>
                        {getRoleName(user.role)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(user.status)}
                    </td>
                    <td className="py-4 px-4 text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {user.createdAt}
                    </td>
                    <td className="py-4 px-4 text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {user.lastLogin}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={() => toggleUserStatus(user.id)}
                          className={`text-sm px-3 py-1 rounded-md transition-colors ${
                            user.status === 'active' 
                              ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30'
                              : 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30'
                          }`}
                        >
                          {user.status === 'active' ? '禁用' : '启用'}
                        </button>
                        <button 
                          onClick={() => handleEditUser(user)}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(user.id)}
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
                  <td colSpan={7} className="py-12 text-center">
                    <div className="flex flex-col items-center">
                      <Users className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
                      <h3 className="text-lg font-medium mb-1">没有找到用户</h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-md">
                        尝试更改搜索条件或添加新用户
                      </p>
                      <button 
                        onClick={handleAddUser}
                        className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                      >
                        添加用户
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* 用户编辑/创建模态框 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">{isEditing ? '编辑用户' : '添加新用户'}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* 用户名 */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium mb-1">用户名 <span className="text-red-500">*</span></label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <input
                    id="username"
                    name="username"
                    type="text"
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all dark:bg-gray-900 ${
                      validationErrors.username 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'
                    }`}
                    placeholder="输入用户名"
                    value={currentUser.username}
                    onChange={(e) => setCurrentUser({ ...currentUser, username: e.target.value })}
                    required
                  />
                </div>
                {validationErrors.username && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {validationErrors.username}
                  </p>
                )}
              </div>
              
              {/* 电子邮箱 */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">电子邮箱 <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all dark:bg-gray-900 ${
                      validationErrors.email 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'
                    }`}
                    placeholder="输入电子邮箱"
                    value={currentUser.email}
                    onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                    required
                  />
                </div>
                {validationErrors.email && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {validationErrors.email}
                  </p>
                )}
              </div>
              
              {/* 角色 */}
              <div>
                <label htmlFor="role" className="block text-sm font-medium mb-1">角色 <span className="text-red-500">*</span></label>
                <select
                  id="role"
                  name="role"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  value={currentUser.role}
                  onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value as 'admin' | 'editor' | 'viewer' })}
                  required
                >
                  <option value="admin">超级管理员</option>
                  <option value="editor">编辑</option>
                  <option value="viewer">查看者</option>
                </select>
              </div>
              
              {/* 状态 */}
              <div>
                <label htmlFor="status" className="block text-sm font-medium mb-1">状态</label>
                <select
                  id="status"
                  name="status"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-900"
                  value={currentUser.status}
                  onChange={(e) => setCurrentUser({ ...currentUser, status: e.target.value as 'active' | 'inactive' })}
                >
                  <option value="active">活跃</option>
                  <option value="inactive">禁用</option>
                </select>
              </div>
              
              {/* 密码（新建用户或需要修改密码时显示） */}
              {(isEditing && currentUser.id !== defaultAdminUser.id) || !isEditing ? (
                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-1">
                    {isEditing ? '新密码 (留空表示不修改)' : '密码 <span className="text-red-500">*</span>'}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className={`w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all dark:bg-gray-900 ${
                        validationErrors.password 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'
                      }`}
                      placeholder={isEditing ? "输入新密码（留空表示不修改）" : "输入密码（至少6个字符）"}
                      value={currentUser.password || ''}
                      onChange={(e) => setCurrentUser({ ...currentUser, password: e.target.value })}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {validationErrors.password && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {validationErrors.password}
                    </p>
                  )}
                </div>
              ) : null}
              
              {/* 管理员提示 */}
              {isEditing && currentUser.id === defaultAdminUser.id && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-yellow-500 mr-3 flex-shrink-0" />
                    <p className="text-sm text-yellow-800 dark:text-yellow-300">
                      这是系统默认管理员账户，无法修改其密码。如有需要，请创建新的管理员账户。
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleSaveUser}
                disabled={isSaving}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1 ${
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
                    <span>保存</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}