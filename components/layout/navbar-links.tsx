import { scrollToSection } from '@/lib/utils';
import { useLocalizedText } from '@/lib/i18n/helpers';
import type { NavLink } from '@/types';

interface NavbarLinksProps {
  navLinks: NavLink[];
  scrolled?: boolean;
}

export function NavbarLinks({ navLinks, scrolled }: NavbarLinksProps) {
  const { getText } = useLocalizedText();

  return (
    <div className="hidden lg:flex items-center gap-1">
      {navLinks.map((link) => (
        <button
          key={link.id}
          type="button"
          onClick={() => scrollToSection(link.href)}
          className={`btn-ghost text-sm ${scrolled ? 'text-black dark:text-gray-300' : 'text-white dark:text-white'}`}
        >
          {getText(link.label, link.label_italian)}
        </button>
      ))}
    </div>
  );
}
