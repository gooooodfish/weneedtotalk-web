# WeNeedToTalk

A modern chat application built with Next.js 14 + TypeScript + Tailwind CSS.

## 🚀 Features

- ✅ **Next.js 14** - Using the latest App Router
- ✅ **TypeScript** - Complete type safety
- ✅ **Tailwind CSS** - Modern styling framework
- ✅ **ESLint + Prettier** - Code standards and formatting
- ✅ **PWA Support** - Progressive Web Application
- ✅ **Environment Variables** - Secure configuration management
- ✅ **Responsive Design** - Support for mobile and desktop

## 📁 Project Structure

```
weneedtotalk-web/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # Reusable components
│   │   └── Button.tsx      # Button component
│   └── lib/               # Utility functions
│       └── utils.ts        # Common utilities
├── public/                # Static assets
│   └── manifest.json      # PWA manifest
├── .env.local            # Environment variables
├── .prettierrc           # Prettier configuration
├── eslint.config.mjs     # ESLint configuration
└── next.config.ts        # Next.js configuration
```

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 14 (App Router)
- **Development Language**: TypeScript
- **Styling Framework**: Tailwind CSS
- **Code Quality**: ESLint + Prettier
- **PWA Support**: next-pwa
- **Package Manager**: npm

## 🚀 Quick Start

### Requirements

- Node.js 18+
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Environment Configuration

Copy the environment variables example file and configure:

```bash
cp .env.example .env.local
```

Edit the `.env.local` file and add your configuration:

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

### Development Mode

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

### Build Production Version

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint checks
- `npm run lint:fix` - Auto-fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## 🔧 Configuration Details

### ESLint Configuration

The project uses ESLint for code quality checks with the following rules:

- Next.js recommended rules
- TypeScript support
- Prettier integration

### Prettier Configuration

Unified code formatting configuration:

- Single quotes
- Semicolon endings
- 80 character width
- 2 space indentation

### PWA Configuration

The application supports PWA functionality:

- Installable to home screen
- Offline caching
- Push notifications (to be implemented)

## 📱 PWA Features

The application supports Progressive Web Application features:

1. **Installable**: Can be added to home screen
2. **Offline Support**: Basic page caching
3. **Responsive**: Adapts to various screen sizes
4. **Fast Loading**: Optimized resource loading

## 🔒 Environment Variables

The project uses environment variables for configuration management:

- `OPENAI_API_KEY`: OpenAI API key
- `NEXT_PUBLIC_*`: Client-accessible variables
- Other configuration variables

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vercel](https://vercel.com/) - Deployment platform
