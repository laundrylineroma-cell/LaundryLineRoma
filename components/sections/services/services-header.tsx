import { Reveal } from '@/components/common/reveal';
import { useTranslation } from 'react-i18next';

export function ServicesHeader() {
  const { t } = useTranslation();

  return (
    <Reveal className="text-center mb-16">
      <span className="section-badge mb-4">{t('services.badge')}</span>
      <h2 className="section-title text-balance max-w-3xl mx-auto">
        {t('services.heading')}
      </h2>
      <p className="section-subtitle mt-4 max-w-2xl mx-auto">
        {t('services.description')}
      </p>
    </Reveal>
  );
}
