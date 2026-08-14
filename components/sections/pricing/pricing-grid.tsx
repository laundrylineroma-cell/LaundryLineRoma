import { StandardPricingCard } from './standard-pricing-card';
import type { Pricing } from '@/types';

interface PricingGridProps {
  pricing: Pricing;
}

export function PricingGrid({ pricing }: PricingGridProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {pricing.plans.map((plan) => (
        <StandardPricingCard key={plan.size} plan={plan} />
      ))}
    </div>
  );
}
