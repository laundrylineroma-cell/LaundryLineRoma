'use client';

import { motion } from 'framer-motion';
import { LoaderBubbles } from './page-loader/loader-bubbles';
import { LoaderLogo } from './page-loader/loader-logo';
import { LoaderTitle } from './page-loader/loader-title';
import { LoaderProgress } from './page-loader/loader-progress';

interface PageLoaderProps {
  progress: number;
}

export function PageLoader({ progress }: PageLoaderProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-obsidian"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading Washing Rome"
    >
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-transparent to-white dark:from-blue-950/50 dark:via-transparent dark:to-obsidian" />

      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/20 dark:bg-blue-600/20 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sapphire-800/20 dark:bg-sapphire-800/20 rounded-full blur-3xl animate-float [animation-delay:2s] pointer-events-none" />

      <LoaderBubbles />

      <div className="relative flex flex-col items-center px-6">
        <LoaderLogo />
        <LoaderTitle />
        <LoaderProgress progress={progress} />
      </div>
    </motion.div>
  );
}
