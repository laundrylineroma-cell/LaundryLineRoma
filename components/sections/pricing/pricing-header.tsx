import { Reveal } from '@/components/common/reveal';
import { useTranslation } from 'react-i18next';

export function PricingHeader() {
  const { t } = useTranslation();

  return (
    <Reveal className="text-center mb-12">
      <span className="section-badge mb-4">{t('pricing.badge')}</span>
      <h2 className="section-title">{t('pricing.heading')}</h2>
    </Reveal>
  );
}
