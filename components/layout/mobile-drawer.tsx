'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from '@/components/common/language-selector';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { NavLink } from '@/types';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  navLinks: NavLink[];
  phone: string;
  scrolled: boolean;
}

export function MobileDrawer({ open, onClose, navLinks, phone, scrolled }: MobileDrawerProps) {
  const { t } = useTranslation();
  const { getText } = useLocalizedText();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-obsidian/70 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 240 }}
            className="fixed right-0 top-0 z-[61] h-full w-[80vw] max-w-sm p-6 lg:hidden
                       bg-white dark:bg-navy border-l border-blue-200 dark:border-blue-500/20
                       shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-bold gradient-text">{t('navbar.menu', { defaultValue: 'Menu' })}</span>
              <div className="flex items-center gap-2">
                <LanguageSelector scrolled={scrolled} isMobile={true} />
                <ThemeToggle />
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    scrollToSection(link.href);
                    onClose();
                  }}
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                  className="px-4 py-3.5 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200
                             hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400
                             transition-colors text-left w-full"
                >
                  {getText(link.label, link.label_italian)}
                </motion.button>
              ))}
            </nav>
            <div className="mt-6">
              <button onClick={() => { window.dispatchEvent(new CustomEvent('book-now')); onClose(); }} className="btn-primary w-full" suppressHydrationWarning>
                {t('navbar.bookNow')}
              </button>
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="btn-secondary w-full mt-3">
                {phone}
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}


