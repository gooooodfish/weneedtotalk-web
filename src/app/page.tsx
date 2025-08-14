import Button from '@/components/Button';
import { formatDate } from '@/lib/utils';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            WeNeedToTalk
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            现代化的聊天应用
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            构建于 Next.js 14 + TypeScript + Tailwind CSS
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                功能特性
              </h2>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Next.js 14 App Router
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  TypeScript 支持
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Tailwind CSS 样式
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  ESLint + Prettier
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  PWA 支持
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  环境变量配置
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                技术栈
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    前端框架
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    Next.js 14
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    开发语言
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    TypeScript
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    样式框架
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    Tailwind CSS
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    代码规范
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    ESLint + Prettier
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    PWA 支持
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    next-pwa
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              快速开始
            </h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <a href="/rooms">
                  <Button variant="primary" size="md">
                    房间管理
                  </Button>
                </a>
                <Button variant="outline" size="md">
                  查看文档
                </Button>
                <Button variant="ghost" size="md">
                  了解更多
                </Button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                当前时间: {formatDate(new Date())}
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400">
              API 测试:{' '}
              <a
                href="/api/hello"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                /api/hello
              </a>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
