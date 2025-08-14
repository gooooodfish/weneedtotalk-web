declare module 'next-pwa' {
  import { NextConfig } from 'next';

  interface PWAConfig {
    dest?: string;
    register?: boolean;
    skipWaiting?: boolean;
    disable?: boolean;
    runtimeCaching?: unknown[];
    buildExcludes?: unknown[];
    fallbacks?: Record<string, string>;
    cacheOnFrontEndNav?: boolean;
    reloadOnOnline?: boolean;
    sw?: string;
    scope?: string;
    swMinify?: boolean;
    workboxOptions?: Record<string, unknown>;
  }

  function withPWA(config: NextConfig & { pwa?: PWAConfig }): NextConfig;

  export = withPWA;
}
