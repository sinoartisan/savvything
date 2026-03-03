import React, { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // 更新 state 使下一次渲染能够显示降级 UI
    return { hasError: true, error, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // 你同样可以将错误日志上报给服务器
    console.error('Uncaught error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleRefresh = () => {
    // 刷新页面
    window.location.reload();
  };

  handleHome = () => {
    // 导航到首页
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      // 你可以自定义降级 UI 并渲染
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
          <div className="text-center bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 max-w-md">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="h-8 w-8 text-red-500 dark:text-red-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">抱歉，出现了错误</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">页面加载时遇到问题，请尝试刷新或返回首页</p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleRefresh}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>刷新页面</span>
              </button>
              <button
                onClick={this.handleHome}
                className="flex-1 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Home className="h-4 w-4" />
                <span>返回首页</span>
              </button>
            </div>
            
            {this.state.errorInfo && (
              <div className="mt-6 text-left">
                <details className="text-sm">
                  <summary className="text-gray-500 dark:text-gray-400 cursor-pointer">错误详情</summary>
                  <pre className="mt-2 p-3 bg-gray-100 dark:bg-gray-900 rounded-md text-xs text-gray-800 dark:text-gray-300 overflow-auto">
                    {this.state.error?.toString()}
                    <br />
                    {this.state.errorInfo.componentStack}
                  </pre>
                </details>
              </div>
            )}
          </div>
        </div>
      );
    }

    // 正常情况下，渲染子组件
    return this.props.children;
  }
}