import { motion } from 'framer-motion';
import { LogoSvg } from '@/components/common/LogoSvg';
import {useTheme} from "next-themes";

export function HeroVisual() {
  const {theme} = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 3.3 }}
      className="lg:col-span-5 hidden lg:flex justify-center items-center"
    >
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <div className="w-72 h-72 rounded-full bg-gradient-to-br from-blue-500/30 to-blue-800/30 backdrop-blur-xl border border-white/20 dark:border-blue-400/30 flex items-center justify-center glow-blue p-8">
          <LogoSvg size={112} fill={theme === 'dark' ? '#93C5FD' : '#3B82F6'} />
        </div>
        <div className="absolute -inset-4 rounded-full border border-blue-400/20 animate-pulse" />
        <div className="absolute -inset-8 rounded-full border border-blue-400/10" />
      </motion.div>
    </motion.div>
  );
}
