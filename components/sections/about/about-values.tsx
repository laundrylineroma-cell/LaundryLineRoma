import { Reveal } from '@/components/common/reveal';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { Value } from '@/types';

function ValueIcon({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Sparkles;
  return <Icon className={className} />;
}

interface AboutValuesProps {
  values: Value[];
}

export function AboutValues({ values }: AboutValuesProps) {
  const { getText } = useLocalizedText();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
      {values.map((value: Value, i: number) => (
        <Reveal key={value.id} delay={0.3 + i * 0.08}>
          <div className="glass-card rounded-xl p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
              <ValueIcon name={value.icon} className="w-5 h-5 text-blue-500 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{getText(value.label, value.label_italian)}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{getText(value.description, value.description_italian)}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
