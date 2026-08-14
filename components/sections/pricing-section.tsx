'use client';

import { usePricing } from '@/hooks/use-pricing';
import { PricingHeader } from './pricing/pricing-header';
import { PricingGrid } from './pricing/pricing-grid';

export function PricingSection() {
  const pricing = usePricing();
  if (!pricing) return null;

  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/40 to-transparent dark:via-blue-950/20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PricingHeader />
        <PricingGrid pricing={pricing} />
      </div>
    </section>
  );
}
