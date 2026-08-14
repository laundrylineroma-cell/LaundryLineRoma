'use client';

import { useServices } from '@/hooks/use-services';
import { ServicesHeader } from './services/services-header';
import { ServicesGrid } from './services/services-grid';

export function ServicesSection() {
  const services = useServices();
  if (!services) return null;

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sapphire-800/5 dark:bg-sapphire-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ServicesHeader />
        <ServicesGrid services={services} />
      </div>
    </section>
  );
}
