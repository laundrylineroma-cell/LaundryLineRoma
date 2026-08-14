'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollToSection } from '@/lib/utils';
import { ScrollProgress } from '@/components/common/scroll-progress';
import { PageLoader } from '@/components/common/page-loader';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { ProcedureSection } from '@/components/sections/procedure-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { BookingSection } from '@/components/sections/booking-section';
import { ReviewFormSection } from '@/components/sections/review-form-section';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleBookNow = () => scrollToSection('#booking');
    window.addEventListener('book-now', handleBookNow);
    return () => window.removeEventListener('book-now', handleBookNow);
  }, []);

  useEffect(() => {
    const minDuration = 3000;
    const interval = 50;
    const increment = 100 / (minDuration / interval);
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + increment;
      });
    }, interval);

    const handleLoad = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);
      
      setTimeout(() => {
        setIsLoading(false);
      }, remaining);
    };

    const startTime = Date.now();

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      clearInterval(timer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <PageLoader progress={Math.round(progress)} />}
      </AnimatePresence>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <ScrollProgress />
        <Navbar />

        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <ProcedureSection />
        {/* <TestimonialsSection /> */}
        <BookingSection />
        <ReviewFormSection />
        <Footer />
      </motion.main>
    </>
  );
}
