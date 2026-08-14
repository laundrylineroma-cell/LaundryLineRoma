import { CalendarCheck, Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { LanguageSelector } from '@/components/common/language-selector';
import { useTranslation } from 'react-i18next';

interface NavbarActionsProps {
  onOpenMobileMenu: () => void;
  scrolled: boolean
}

export function NavbarActions({ onOpenMobileMenu, scrolled }: NavbarActionsProps) {
  const { t } = useTranslation();

  const handleBookNow = () => {
    window.dispatchEvent(new CustomEvent('book-now'));
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
      <div className="hidden lg:flex items-center gap-2">
        <LanguageSelector scrolled={scrolled} />
        <ThemeToggle />
      </div>
      <button onClick={handleBookNow} className="hidden sm:inline-flex btn-primary text-sm py-2.5 px-5" suppressHydrationWarning>
        <CalendarCheck className="w-4 h-4" />
        {t('navbar.bookNow')}
      </button>
      <button
        onClick={onOpenMobileMenu}
        className="lg:hidden w-10 h-10 rounded-xl glass flex items-center justify-center"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );
}
