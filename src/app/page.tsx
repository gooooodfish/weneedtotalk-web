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
            Modern Chat Application
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Built with Next.js 14 + TypeScript + Tailwind CSS
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Features
              </h2>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Next.js 14 App Router
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  TypeScript Support
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Tailwind CSS Styling
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  ESLint + Prettier
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  PWA Support
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Environment Variables
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Tech Stack
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Frontend Framework
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    Next.js 14
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Language
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    TypeScript
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Styling Framework
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    Tailwind CSS
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Code Quality
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    ESLint + Prettier
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    PWA Support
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
              Quick Start
            </h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <a href="/rooms">
                  <Button variant="primary" size="md">
                    Room Management
                  </Button>
                </a>
                <Button variant="outline" size="md">
                  View Docs
                </Button>
                <Button variant="ghost" size="md">
                  Learn More
                </Button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Current Time: {formatDate(new Date())}
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400">
              Room Management:{' '}
              <a
                href="/rooms"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                /rooms
              </a>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
