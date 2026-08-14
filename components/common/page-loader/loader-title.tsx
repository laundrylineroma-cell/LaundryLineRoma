import { motion } from 'framer-motion';

export function LoaderTitle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="text-center"
    >
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
        LaundryLine<span className="text-blue-600 dark:text-blue-400">Roma</span>
      </h1>
      <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-400 dark:text-slate-400 mb-8">
        Wash, Fold & Deliver
      </p>
    </motion.div>
  );
}
