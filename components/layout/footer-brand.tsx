import { useLocalizedText } from '@/lib/i18n/helpers';
import type { SiteConfig } from '@/types';
import { LogoSvg } from '@/components/common/LogoSvg';

interface FooterBrandProps {
  config: SiteConfig;
}

export function FooterBrand({ config }: FooterBrandProps) {
  const { getText } = useLocalizedText();

  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-1.5">
        <LogoSvg size={24} />
      </div>
      <span className="text-sm text-slate-400 dark:text-slate-300">
        <span className="font-bold gradient-text">LaundryLineRoma</span>: {getText(config.tagline, config.tagline_italian)}
      </span>
    </div>
  );
}
