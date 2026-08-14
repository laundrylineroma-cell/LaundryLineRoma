import { Reveal } from '@/components/common/reveal';

interface AboutImageProps {
  imageUrl: string;
}

export function AboutImage({ imageUrl }: AboutImageProps) {
  return (
    <Reveal direction="right">
      <div className="relative">
        <div className="relative rounded-3xl overflow-hidden glass-card">
          <img
            src={imageUrl}
            alt="Washing Rome team"
            className="w-full h-[460px] object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
            <p className="text-sm font-medium text-white">Alessandro, Federico, Marianna &amp; Vincenzo</p>
            <p className="text-xs text-blue-200">Your Italian laundry team</p>
          </div>
        </div>
        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl -z-10" />
      </div>
    </Reveal>
  );
}
