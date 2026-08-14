import { motion } from 'framer-motion';
import { LogoSvg } from '@/components/common/LogoSvg';

export function LoaderLogo() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-8"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center glow-blue shadow-2xl shadow-blue-500/30 p-4"
      >
        <LogoSvg size={44} />
      </motion.div>

      {[0, 1, 2].map((ring) => (
        <motion.span
          key={ring}
          className="absolute inset-0 rounded-3xl border border-blue-400/40"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.8 + ring * 0.35, opacity: 0 }}
          transition={{
            duration: 2.4,
            delay: ring * 0.55,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </motion.div>
  );
}
