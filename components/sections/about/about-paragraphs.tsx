import { Reveal } from '@/components/common/reveal';
import { useLocalizedText } from '@/lib/i18n/helpers';

interface AboutParagraphsProps {
  paragraphs: string[];
  paragraphs_italian?: string[];
}

export function AboutParagraphs({ paragraphs, paragraphs_italian }: AboutParagraphsProps) {
  const { getTextArray } = useLocalizedText();

  return (
    <div className="space-y-4">
      {getTextArray(paragraphs, paragraphs_italian).map((para: string, i: number) => (
        <Reveal key={i} delay={0.1 + i * 0.08}>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{para}</p>
        </Reveal>
      ))}
    </div>
  );
}
