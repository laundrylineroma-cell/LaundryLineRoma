import type { Pricing } from '@/types';

export function usePricing(): Pricing {
  const { pricing } = require('@/data/pricing');
  return pricing;
}
