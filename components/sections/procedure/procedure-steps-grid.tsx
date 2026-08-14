import { Reveal } from '@/components/common/reveal';
import { StepCard } from './step-card';
import type { ProcedureStep } from '@/types';

interface ProcedureStepsGridProps {
  steps: ProcedureStep[];
}

export function ProcedureStepsGrid({ steps }: ProcedureStepsGridProps) {
  return (
    <div className="relative">
      <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step: ProcedureStep, i: number) => (
          <Reveal key={step.id} delay={i * 0.12}>
            <StepCard step={step} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
