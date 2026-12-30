import "./globals.css";
import "flatpickr/dist/flatpickr.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/components/providers/i18n-provider";
import { WhatsAppFloat } from "@/components/common/whatsapp-float";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://laundrylineroma.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Laundry Line Roma | Premium Laundry Service in Rome",
    template: "%s | Laundry Line Roma",
  },
  description:
    "Professional laundry service for tourists in Rome. We collect from your hotel, wash, dry, fold, and deliver — all within hours. €25 per bag.",
  keywords: [
    "laundry Rome",
    "hotel laundry",
    "tourist laundry Rome",
    "washing service Rome",
    "same day laundry Rome",
  ],
  alternates: {
    canonical: "/",
  },
  applicationName: "Laundry Line Roma",
  category: "business",
  creator: "Laundry Line Roma",
  publisher: "Laundry Line Roma",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Laundry Line Roma — Wash, Fold & Deliver",
    description:
      "Premium laundry service for tourists in Rome. Collected, washed, folded, and delivered.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Laundry Line Roma",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Laundry Line Roma premium laundry service in Rome",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Laundry Line Roma — Wash, Fold & Deliver",
    description:
      "Premium laundry service for tourists in Rome. Collected, washed, folded, and delivered.",
    images: ["/favicon.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  other: {
    "theme-color": "#2563eb",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={jakarta.variable}>
      <body className="font-sans antialiased">
        <I18nProvider>
          <Providers>
            {children}
            <WhatsAppFloat />
            <Toaster position="top-right" richColors closeButton expand />
          </Providers>
        </I18nProvider>
      </body>
    </html>
  );
}
