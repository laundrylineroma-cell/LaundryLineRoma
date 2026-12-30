"use client";

import { siteConfig } from "@/data/site-config";

export function WhatsAppFloat() {
  if (!siteConfig.whatsapp) return null;

  const digits = siteConfig.whatsapp.replace(/[^\d]/g, "");

  return (
    <div className="fixed bottom-5 md:bottom-8 right-5 md:right-8 z-50 h-12 w-12">
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ping" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ping [animation-delay:0.6s]" />
      <a
        href={`https://wa.me/${digits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8 fill-white"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.71.45 3.37 1.3 4.84L2.05 22l5.37-1.41a9.9 9.9 0 0 0 4.62 1.18h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 1.67a8.2 8.2 0 0 1 5.83 2.42 8.2 8.2 0 0 1 2.41 5.82c0 4.55-3.7 8.25-8.25 8.25a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.19.84.85-3.1-.2-.32a8.17 8.17 0 0 1-1.26-4.36c0-4.55 3.7-8.25 8.25-8.25M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.76 2.69 4.33 3.76.6.26 1.07.42 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.07-.11-.24-.17-.5-.3-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.17.26-.68.86-.84 1.03-.15.18-.3.2-.56.07-.27-.13-1.11-.41-2.12-1.31-.78-.7-1.31-1.56-1.47-1.82-.15-.26-.02-.4.12-.53.12-.12.27-.31.4-.47.14-.15.18-.26.27-.44.1-.17.05-.33-.02-.46-.07-.13-.6-1.47-.84-2.01-.22-.52-.44-.45-.6-.46a11 11 0 0 0-.51-.01Z" />
        </svg>
      </a>
    </div>
  );
}
