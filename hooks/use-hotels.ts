import type { Hotel } from '@/types';

export function useHotels(): Hotel[] {
  const { hotels } = require('@/data/hotels');
  return hotels;
}
