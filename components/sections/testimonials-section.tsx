'use client';

import { useTestimonials } from '@/hooks/use-testimonials';
import { TestimonialsHeader } from './testimonials/testimonials-header';
import { TestimonialsGrid } from './testimonials/testimonials-grid';

export function TestimonialsSection() {
  const testimonials = useTestimonials();
  if (!testimonials) return null;

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TestimonialsHeader />
        <TestimonialsGrid testimonials={testimonials} />
      </div>
    </section>
  );
}
