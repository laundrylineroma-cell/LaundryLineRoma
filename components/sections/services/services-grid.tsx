import { Reveal, TiltCard } from '@/components/common/reveal';
import { ServiceCard } from './service-card';
import type { Service } from '@/types';

interface ServicesGridProps {
  services: Service[];
}

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service: Service, i: number) => (
        <Reveal key={service.id} delay={i * 0.08}>
          <TiltCard className="h-full rounded-2xl">
            <ServiceCard service={service} />
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}
