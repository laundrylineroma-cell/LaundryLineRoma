import { motion } from 'framer-motion';

interface LoaderProgressProps {
  progress: number;
}

export function LoaderProgress({ progress }: LoaderProgressProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="w-full max-w-xs"
    >
      <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-400 mb-2">
        <span>Preparing your experience</span>
        <span className="tabular-nums text-slate-400 dark:text-blue-400 font-semibold">{progress}%</span>
      </div>

      <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-700 via-blue-500 to-blue-300"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="w-2 h-2 rounded-full bg-slate-400 dark:bg-blue-500"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
            transition={{
              duration: 1.1,
              delay: dot * 0.18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
