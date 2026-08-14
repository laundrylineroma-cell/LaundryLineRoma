import { Suspense } from 'react';

export function HeroBackground() {
  return (
    <>
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/hero-bg.mp4"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Overlay to ensure content readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-gray-900/45 to-black/70 dark:from-blue-950/85 dark:via-slate-900/80 dark:to-obsidian/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70 dark:from-blue-950/30 dark:via-transparent dark:to-obsidian/40" />

      <div className="absolute inset-0 pointer-events-none opacity-60">
        <Suspense fallback={null}>
          {/* <HeroScene /> */}
        </Suspense>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sapphire-800/20 rounded-full blur-3xl animate-float [animation-delay:2s]" />
      </div>
    </>
  );
}
