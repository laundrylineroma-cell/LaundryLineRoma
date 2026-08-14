import type { ProcedureStep } from '@/types';

export function useProcedureSteps(): ProcedureStep[] {
  const { procedureSteps } = require('@/data/procedure-steps');
  return procedureSteps;
}
