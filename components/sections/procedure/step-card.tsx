import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { ProcedureStep } from '@/types';

function StepIcon({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Circle;
  return <Icon className={className} />;
}

interface StepCardProps {
  step: ProcedureStep;
}

export function StepCard({ step }: StepCardProps) {
  const { getText } = useLocalizedText();

  return (
    <div className="relative">
      <div className="step-card h-full text-center">
        <div className="relative mx-auto w-16 h-16 mb-5">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 opacity-20 blur-md" />
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <StepIcon name={step.icon} className="w-7 h-7 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white dark:bg-navy border-2 border-blue-500 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-400">
            {step.step}
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">{getText(step.title, step.title_italian)}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{getText(step.description, step.description_italian)}</p>
      </div>
    </div>
  );
}
