'use client';

import { useSiteConfig } from '@/hooks/use-site-config';
import { HeroBackground } from './hero/hero-background';
import { HeroBadge } from './hero/hero-badge';
import { HeroContent } from './hero/hero-content';
import { HeroActions } from './hero/hero-actions';
import { HeroVisual } from './hero/hero-visual';

export function HeroSection() {
  const config = useSiteConfig();
  if (!config) return null;
  const hero = config.hero;

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12">
      <HeroBackground />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
          <HeroBadge badge={hero.badge} badge_italian={hero.badge_italian} />
          <HeroContent
            title={hero.title}
            title_italian={hero.title_italian}
            subtitle={hero.subtitle}
            subtitle_italian={hero.subtitle_italian}
            description={hero.description}
            description_italian={hero.description_italian}
          />
          <HeroActions />
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
