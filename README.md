# WeNeedToTalk

一个现代化的聊天应用，构建于 Next.js 14 + TypeScript + Tailwind CSS。

## 🚀 功能特性

- ✅ **Next.js 14** - 使用最新的 App Router
- ✅ **TypeScript** - 完整的类型安全
- ✅ **Tailwind CSS** - 现代化的样式框架
- ✅ **ESLint + Prettier** - 代码规范和格式化
- ✅ **PWA 支持** - 渐进式 Web 应用
- ✅ **环境变量** - 安全的配置管理
- ✅ **响应式设计** - 支持移动端和桌面端

## 📁 项目结构

```
weneedtotalk-web/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API 路由
│   │   ├── globals.css     # 全局样式
│   │   ├── layout.tsx      # 根布局
│   │   └── page.tsx        # 首页
│   ├── components/         # 可重用组件
│   │   └── Button.tsx      # 按钮组件
│   └── lib/               # 工具函数
│       └── utils.ts        # 通用工具
├── public/                # 静态资源
│   └── manifest.json      # PWA 清单
├── .env.local            # 环境变量
├── .prettierrc           # Prettier 配置
├── eslint.config.mjs     # ESLint 配置
└── next.config.ts        # Next.js 配置
```

## 🛠️ 技术栈

- **前端框架**: Next.js 14 (App Router)
- **开发语言**: TypeScript
- **样式框架**: Tailwind CSS
- **代码规范**: ESLint + Prettier
- **PWA 支持**: next-pwa
- **包管理**: npm

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 环境配置

复制环境变量示例文件并配置：

```bash
cp .env.example .env.local
```

编辑 `.env.local` 文件，添加你的配置：

```env
# OpenAI API Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Next.js Configuration
NEXT_PUBLIC_APP_NAME=WeNeedToTalk
NEXT_PUBLIC_APP_VERSION=1.0.0

# PWA Configuration
NEXT_PUBLIC_PWA_NAME=WeNeedToTalk
NEXT_PUBLIC_PWA_SHORT_NAME=WNT
NEXT_PUBLIC_PWA_DESCRIPTION=A modern chat application
NEXT_PUBLIC_PWA_THEME_COLOR=#000000
NEXT_PUBLIC_PWA_BACKGROUND_COLOR=#ffffff
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 📝 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run lint` - 运行 ESLint 检查
- `npm run lint:fix` - 自动修复 ESLint 问题
- `npm run format` - 使用 Prettier 格式化代码
- `npm run format:check` - 检查代码格式
- `npm run type-check` - 运行 TypeScript 类型检查

## 🔧 配置说明

### ESLint 配置

项目使用 ESLint 进行代码质量检查，配置了以下规则：

- Next.js 推荐规则
- TypeScript 支持
- Prettier 集成

### Prettier 配置

统一的代码格式化配置：

- 单引号
- 分号结尾
- 80 字符宽度
- 2 空格缩进

### PWA 配置

应用支持 PWA 功能：

- 可安装到主屏幕
- 离线缓存
- 推送通知（待实现）

## 📱 PWA 功能

应用支持渐进式 Web 应用功能：

1. **可安装**: 可以添加到主屏幕
2. **离线支持**: 基础页面缓存
3. **响应式**: 适配各种屏幕尺寸
4. **快速加载**: 优化的资源加载

## 🔒 环境变量

项目使用环境变量进行配置管理：

- `OPENAI_API_KEY`: OpenAI API 密钥
- `NEXT_PUBLIC_*`: 客户端可访问的变量
- 其他配置变量

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [Vercel](https://vercel.com/) - 部署平台
