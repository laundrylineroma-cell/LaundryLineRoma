import { Reveal } from '@/components/common/reveal';
import { useTranslation } from 'react-i18next';

export function ProcedureHeader() {
  const { t } = useTranslation();

  return (
    <Reveal className="text-center mb-16">
      <span className="section-badge mb-4">{t('procedure.badge')}</span>
      <h2 className="section-title">{t('procedure.heading')}</h2>
      <p className="section-subtitle mt-4 max-w-2xl mx-auto">{t('procedure.description')}</p>
    </Reveal>
  );
}
