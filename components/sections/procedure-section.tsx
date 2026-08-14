'use client';

import { useProcedureSteps } from '@/hooks/use-procedure-steps';
import { ProcedureHeader } from './procedure/procedure-header';
import { ProcedureStepsGrid } from './procedure/procedure-steps-grid';

export function ProcedureSection() {
  const steps = useProcedureSteps();
  if (!steps) return null;

  return (
    <section id="procedure" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-transparent via-blue-50/40 to-transparent dark:via-blue-950/20">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProcedureHeader />
        <ProcedureStepsGrid steps={steps} />
      </div>
    </section>
  );
}
