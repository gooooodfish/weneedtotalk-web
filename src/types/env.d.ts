declare global {
  namespace NodeJS {
    interface ProcessEnv {
      OPENAI_API_KEY: string;
      NEXT_PUBLIC_APP_NAME: string;
      NEXT_PUBLIC_APP_VERSION: string;
      NEXT_PUBLIC_PWA_NAME: string;
      NEXT_PUBLIC_PWA_SHORT_NAME: string;
      NEXT_PUBLIC_PWA_DESCRIPTION: string;
      NEXT_PUBLIC_PWA_THEME_COLOR: string;
      NEXT_PUBLIC_PWA_BACKGROUND_COLOR: string;
      NODE_ENV: 'development' | 'production' | 'test';
    }
  }
}

export {};
