import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { LogoSvg } from '@/components/common/LogoSvg';

export function HeroActions() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 3.5 }}
      className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
    >
      <button
        onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
        className="btn-primary"
      >
        <LogoSvg size={20} />
        {t('hero.bookWash')}
      </button>
      <button
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
        className="btn-secondary"
      >
        {t('hero.exploreServices')}
      </button>
    </motion.div>
  );
}
