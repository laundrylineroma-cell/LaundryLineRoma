import type { SiteConfig } from '@/types';

export function useSiteConfig(): SiteConfig {
  const { siteConfig } = require('@/data/site-config');
  return siteConfig;
}
