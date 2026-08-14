import { Reveal, TiltCard } from '@/components/common/reveal';
import { TestimonialCard } from './testimonial-card';
import type { Testimonial } from '@/types';

interface TestimonialsGridProps {
  testimonials: Testimonial[];
}

export function TestimonialsGrid({ testimonials }: TestimonialsGridProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {testimonials.map((testimonial: Testimonial, i: number) => (
        <Reveal key={testimonial.id} delay={i * 0.1}>
          <TiltCard className="h-full rounded-2xl">
            <TestimonialCard testimonial={testimonial} />
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}
