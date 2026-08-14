'use client';

import { useSiteConfig } from '@/hooks/use-site-config';
import { AboutCarousel } from './about/about-carousel';
import { AboutHeader } from './about/about-header';
import { AboutParagraphs } from './about/about-paragraphs';
import { AboutValues } from './about/about-values';

export function AboutSection() {
  const config = useSiteConfig();
  if (!config) return null;
  const about = config.about;

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <AboutCarousel />

        <div>
          <AboutHeader
            sectionBadge={about.sectionBadge}
            sectionBadge_italian={about.sectionBadge_italian}
            title={about.title}
            title_italian={about.title_italian}
          />
          <AboutParagraphs paragraphs={about.paragraphs} paragraphs_italian={about.paragraphs_italian} />
          {about.values && <AboutValues values={about.values} />}
        </div>
      </div>
    </section>
  );
}
