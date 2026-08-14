import { Check, Crown } from 'lucide-react';
import { Reveal, TiltCard } from '@/components/common/reveal';
import { useTranslation } from 'react-i18next';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { Pricing } from '@/types';

interface TourDirectorCardProps {
  pricing: Pricing;
}

export function TourDirectorCard({ pricing }: TourDirectorCardProps) {
  const { t } = useTranslation();
  const { getText } = useLocalizedText();

  return (
    <Reveal delay={0.12}>
      <TiltCard className="h-full rounded-2xl">
        <div className="relative rounded-2xl p-8 h-full overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl shadow-blue-500/30">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -top-4 -right-4 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
            {t('pricing.tourDirectors')}
          </div>
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="w-5 h-5 text-amber-300" />
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-100">{t('pricing.tdOffer')}</span>
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-5xl font-bold">{pricing.tourDirectorOffer}</span>
            </div>
            <p className="text-sm text-blue-100 mb-6">{getText(pricing.tourDirectorIncludes, pricing.tourDirectorIncludes_italian)}</p>
            <ul className="space-y-3">
              {[t('pricing.freeIroning'), t('pricing.dryClean'), t('pricing.priority')].map((item: string) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}
