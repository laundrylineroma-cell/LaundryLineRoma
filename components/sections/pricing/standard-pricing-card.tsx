import { Check, Sparkles, Shield, Crown } from 'lucide-react';
import { Reveal, TiltCard } from '@/components/common/reveal';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { PricingPlan } from '@/types';

interface StandardPricingCardProps {
  plan: PricingPlan;
}

const planConfig = {
  ESSENTIAL: {
    icon: Sparkles,
    bgColor: 'from-blue-500/10 to-blue-700/10',
    iconColor: 'text-blue-600 dark:text-blue-400',
    checkColor: 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
  },
  STANDARD: {
    icon: Shield,
    bgColor: 'from-blue-500/10 to-blue-700/10',
    iconColor: 'text-blue-600 dark:text-blue-400',
    checkColor: 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
  },
  PREMIUM: {
    icon: Crown,
    bgColor: 'from-blue-500/10 to-blue-700/10',
    iconColor: 'text-blue-600 dark:text-blue-400',
    checkColor: 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
  }
};

export function StandardPricingCard({ plan }: StandardPricingCardProps) {
  const { getText, getTextArray } = useLocalizedText();
  const config = planConfig[plan.size as keyof typeof planConfig] || planConfig.STANDARD;
  const Icon = config.icon;

  return (
    <Reveal>
      <TiltCard className="h-full rounded-2xl">
        <div className="glass-card rounded-2xl p-8 h-full relative overflow-hidden">
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${config.bgColor} rounded-full blur-2xl`} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <Icon className={`w-5 h-5 ${config.iconColor}`} />
              <span className={`text-sm font-semibold uppercase tracking-wider ${config.iconColor}`}>{plan.size}</span>
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-5xl font-bold gradient-text-hero">€{plan.price}</span>
              <span className="text-slate-500 dark:text-slate-400">{getText(plan.unit, plan.unit_italian)}</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
              {getText(plan.weight, plan.weight_italian)}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Minimum order {getText(plan.minimumOrder, plan.minimumOrder_italian)}
            </p>
            <ul className="space-y-3">
              {getTextArray(plan.features, plan.features_italian).map((item: string, i: number) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                  <span className={`w-5 h-5 rounded-full ${config.checkColor} flex items-center justify-center`}>
                    <Check className="w-3 h-3" />
                  </span>
                  {item}
                </li>
              ))}
              <li className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 italic">
                {getText(plan.note, plan.note_italian)}
              </li>
            </ul>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}
