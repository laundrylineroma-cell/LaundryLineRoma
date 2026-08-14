import type { Company } from '@/types';

export function useCompanies(): Company[] {
  const { companies } = require('@/data/companies');
  return companies;
}
