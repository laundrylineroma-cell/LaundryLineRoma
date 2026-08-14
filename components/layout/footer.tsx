'use client';

import { useSiteConfig } from '@/hooks/use-site-config';
import { FooterContactCard } from './footer-contact-card';
import { FooterBrand } from './footer-brand';
import { FooterNav } from './footer-nav';

export function Footer() {
  const config = useSiteConfig();
  if (!config) return null;

  return (
    <footer id="contact" className="relative pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/30 to-obsidian dark:via-blue-950/20 dark:to-obsidian" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FooterContactCard config={config} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-blue-100 dark:border-blue-500/15">
          <FooterBrand config={config} />
          <FooterNav navLinks={config.navLinks} />
        </div>
      </div>
    </footer>
  );
}
