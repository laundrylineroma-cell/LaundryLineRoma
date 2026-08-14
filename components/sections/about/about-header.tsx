import { Reveal } from '@/components/common/reveal';
import { useLocalizedText } from '@/lib/i18n/helpers';

interface AboutHeaderProps {
  sectionBadge: string;
  sectionBadge_italian?: string;
  title: string;
  title_italian?: string;
}

export function AboutHeader({ sectionBadge, sectionBadge_italian, title, title_italian }: AboutHeaderProps) {
  const { getText } = useLocalizedText();

  return (
    <Reveal>
      <span className="section-badge mb-4">{getText(sectionBadge, sectionBadge_italian)}</span>
      <h2 className="section-title text-balance mb-6">{getText(title, title_italian)}</h2>
    </Reveal>
  );
}
