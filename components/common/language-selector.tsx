'use client';

import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

function UKFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
      <clipPath id="s">
        <path d="M0,0 v30 h60 v-30 z M0,0 L60,30 M60,0 L0,30" />
      </clipPath>
      <g clipPath="url(#s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath="url(#s)" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function ItalyFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="30" fill="#009246" />
      <rect x="20" width="20" height="30" fill="#fff" />
      <rect x="40" width="20" height="30" fill="#CE2B37" />
    </svg>
  );
}

const languages = [
  { code: 'en', name: 'English', flag: UKFlag },
  { code: 'it', name: 'Italiano', flag: ItalyFlag },
];

interface Props {
  scrolled: boolean,
  isMobile?: boolean
}

export function LanguageSelector({scrolled, isMobile}: Props) {
  const { i18n } = useTranslation();

  const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0];

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`w-10 h-10 rounded-xl backdrop-blur-lg bg-white/5 dark:glass hover:bg-white/10 hover:text-slate-200 dark:hover:bg-blue-500/20 transition-colors focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:outline-none ${scrolled ? 'text-black hover:text-black dark:text-slate-300' : `${isMobile ? 'text-black dark:text-slate-300' : 'text-slate-300'}`}`}
          aria-label="Select language"
        >
          <Globe className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[160px] z-[70] focus:outline-none focus:ring-0">
        {languages.map((language) => {
          const FlagIcon = language.flag;
          return (
            <DropdownMenuItem
              key={language.code}
              onClick={() => changeLanguage(language.code)}
              className="flex items-center gap-3 cursor-pointer focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:outline-none data-[state=open]:focus:outline-none data-[state=open]:focus:ring-0"
            >
              <FlagIcon className="w-6 h-3" />
              <span>{language.name}</span>
              {language.code === i18n.language && (
                <span className="ml-auto text-blue-600">✓</span>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
