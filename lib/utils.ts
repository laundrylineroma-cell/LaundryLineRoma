import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollToSection(href: string) {
  const id = href.replace(/^#/, '');
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
