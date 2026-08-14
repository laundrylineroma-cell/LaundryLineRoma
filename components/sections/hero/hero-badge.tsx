import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocalizedText } from '@/lib/i18n/helpers';

interface HeroBadgeProps {
  badge: string;
  badge_italian?: string;
}

export function HeroBadge({ badge, badge_italian }: HeroBadgeProps) {
  const { getText } = useLocalizedText();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 3.1 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/20 dark:bg-blue-600/20 border border-white/30 dark:border-blue-400/30 mb-6"
    >
      <Sparkles className="w-4 h-4 text-slate-300 dark:text-blue-400" />
      <span className="text-sm font-semibold text-slate-300 dark:text-blue-400">{getText(badge, badge_italian)}</span>
    </motion.div>
  );
}
