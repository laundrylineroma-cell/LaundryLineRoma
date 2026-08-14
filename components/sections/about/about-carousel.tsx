'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export function AboutCarousel() {
  const SLIDES = [
    '/images/slides/slide-1.png',
    '/images/slides/slide-2.png',
    '/images/slides/slide-3.png',
    '/images/slides/slide-4.png',
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [SLIDES.length]);

  return (
    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
      <div className="relative h-full w-full">
        {SLIDES.map((src, i) => (
          <div key={i} className={`absolute inset-0 w-full h-full block ${i === index ? 'opacity-100 z-10' : 'opacity-0'} transition-opacity duration-700`}>
            <Image
              src={src}
              alt={`slide-${i}`}
              fill
              className="object-cover"
              priority={i === 0}
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
          </div>
        ))}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 items-center z-10">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:w-4'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
