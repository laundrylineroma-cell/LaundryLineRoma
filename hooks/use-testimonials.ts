import type { Testimonial } from '@/types';

export function useTestimonials(): Testimonial[] {
  const { testimonials } = require('@/data/testimonials');
  return testimonials;
}
