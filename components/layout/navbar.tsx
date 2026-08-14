'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MobileDrawer } from './mobile-drawer';
import { useSiteConfig } from '@/hooks/use-site-config';
import { NavbarLogo } from './navbar-logo';
import { NavbarLinks } from './navbar-links';
import { NavbarActions } from './navbar-actions';

export function Navbar() {
  const config = useSiteConfig();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = config?.navLinks ?? [];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-4 bg-white/40 dark:bg-obsidian/80 backdrop-blur-2xl border-b border-blue-100/50 dark:border-blue-500 shadow-sm'
            : 'py-6 bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <NavbarLogo config={config} scrolled={scrolled} />
          <NavbarLinks navLinks={navLinks} scrolled={scrolled} />
          <NavbarActions scrolled={scrolled} onOpenMobileMenu={() => setDrawerOpen(true)} />
        </nav>
      </motion.header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navLinks={navLinks}
        phone={config?.phone ?? ''}
        scrolled={scrolled}
      />
    </>
  );
}
