import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, isRtl, type Locale } from "@/i18n/config";
import CustomCursor from "@/components/ui/CustomCursor";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yanchar Mega Tahlil — Do'konlar tarmog'i uchun CRM + POS",
    template: "%s | Yanchar Mega Tahlil",
  },
  description:
    "Retail do'konlar uchun zamonaviy CRM, POS terminal, ombor va hisobot tizimi. Bir platformada hamma narsa.",
  keywords: ["CRM", "POS", "retail", "do'kon", "ombor", "hisobot"],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    siteName: "Yanchar Mega Tahlil",
    type: "website",
    locale: "uz_UZ",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yanchar Mega Tahlil — CRM + POS",
    description: "Retail do'konlar uchun zamonaviy boshqaruv tizimi",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = isRtl(locale as Locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className="dark">
      <body
        className={`${inter.variable} antialiased min-h-screen bg-(--bg) text-(--text)`}
      >
        <CustomCursor />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
