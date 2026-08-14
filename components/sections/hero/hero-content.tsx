import { motion } from 'framer-motion';
import { useLocalizedText } from '@/lib/i18n/helpers';

interface HeroContentProps {
  title: string;
  title_italian?: string;
  subtitle: string;
  subtitle_italian?: string;
  description: string;
  description_italian?: string;
}

export function HeroContent({ title, title_italian, subtitle, subtitle_italian, description, description_italian }: HeroContentProps) {
  const { getText } = useLocalizedText();

  return (
    <>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 3.2 }}
        className="text-4xl sm:text-5xl lg:text-[4rem] font-semibold leading-[1.05] tracking-tight"
      >
        <span className="text-white drop-shadow-sm">{getText(title, title_italian)}</span>
        <br />
        <span className="gradient-text-hero">{getText(subtitle, subtitle_italian)}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 3.35 }}
        className="mt-6 text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
      >
        {getText(description, description_italian)}
      </motion.p>
    </>
  );
}
