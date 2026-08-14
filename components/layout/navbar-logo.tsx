import { scrollToSection } from '@/lib/utils';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { SiteConfig } from '@/types';
import { LogoSvg } from '@/components/common/LogoSvg';

interface NavbarLogoProps {
  config: SiteConfig;
  scrolled?: boolean;
}

export function NavbarLogo({ config, scrolled }: NavbarLogoProps) {
  const { getText } = useLocalizedText();

  return (
    <button
      type="button"
      onClick={() => scrollToSection('#home')}
      className="flex items-center gap-2.5 shrink-0 group"
    >
      <div className="relative">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow p-1.5">
          <LogoSvg size={24} />
        </div>
        <div className="absolute inset-0 rounded-xl bg-blue-400/30 blur-lg -z-10 group-hover:bg-blue-400/50 transition-colors" />
      </div>
      <div className="flex flex-col items-start leading-none">
        <span className={`text-base font-bold tracking-tight ${scrolled ? 'text-black dark:text-white' : 'text-white'}`}>
          LaundryLine<span className="gradient-text">Roma</span>
        </span>
        <span className={`text-[9.2px] uppercase tracking-[0.18em] ${scrolled ? 'text-gray-800 dark:text-gray-400' : 'text-slate-300'}`}>
          {getText(config.tagline, config.tagline_italian)}
        </span>
      </div>
    </button>
  );
}
