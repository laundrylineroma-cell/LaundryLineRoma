import type { Service } from '@/types';

export function useServices(): Service[] {
  const { services } = require('@/data/services');
  return services;
}
