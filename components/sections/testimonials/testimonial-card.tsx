import { Quote } from 'lucide-react';
import { StarRating } from '@/components/common/star-rating';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { getText } = useLocalizedText();

  return (
    <div className="step-card h-full flex flex-col">
      <Quote className="w-8 h-8 text-blue-500/30 mb-3" />
      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex-1 italic">
        &ldquo;{getText(testimonial.review, testimonial.review_italian)}&rdquo;
      </p>
      <div className="mt-5 pt-5 border-t border-blue-100 dark:border-blue-500/15">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{getText(testimonial.name, testimonial.name_italian)}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{getText(testimonial.designation, testimonial.designation_italian)} · {testimonial.date}</p>
          </div>
          <StarRating value={testimonial.rating} size={14} />
        </div>
      </div>
    </div>
  );
}
