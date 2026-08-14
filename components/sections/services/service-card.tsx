import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { Service } from '@/types';
import { LogoSvg } from '@/components/common/LogoSvg';
import {useTheme} from "next-themes";


interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { getText } = useLocalizedText();
  const { theme } = useTheme();

  function ServiceIcon({ name, className }: { name: string; className?: string }) {
    if (name === 'logo') {
      return <LogoSvg size={24} fill={theme === 'dark' ? '#60a5fa' : '#3b82f6'} />;
    }
    const Icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Sparkles;
    return <Icon className={className} />;
  }

  return (
    <div className="step-card h-full">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-700/20 border border-blue-400/30 flex items-center justify-center mb-4">
        <ServiceIcon name={service.icon} className="w-6 h-6 text-blue-500 dark:text-blue-400" />
      </div>
      <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">{getText(service.title, service.title_italian)}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{getText(service.description, service.description_italian)}</p>
    </div>
  );
}
