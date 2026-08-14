import { scrollToSection } from '@/lib/utils';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { NavLink } from '@/types';

interface FooterNavProps {
  navLinks: NavLink[];
}

export function FooterNav({ navLinks }: FooterNavProps) {
  const { getText } = useLocalizedText();

  return (
    <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-400 dark:text-slate-400">
      {navLinks.map((link: NavLink) => (
        <button
          key={link.id}
          type="button"
          onClick={() => scrollToSection(link.href)}
          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          {getText(link.label, link.label_italian)}
        </button>
      ))}
    </nav>
  );
}
