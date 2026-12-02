import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { getPersonalInfo } from "@/data/personal-info";
import { siteUrl } from "@/lib/seo";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import MarketClockBar from "@/components/ui/market-clock-bar";
import { routing, type Locale } from "@/i18n/routing";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale: candidate } = await params;
  const locale = hasLocale(routing.locales, candidate) ? candidate : routing.defaultLocale;
  const info = getPersonalInfo(locale);
  return { metadataBase: new URL(siteUrl), title: { default: `${info.fullName} | Finance & Technology`, template: `%s | ${info.fullName}` }, description: info.shortBio };
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}})()` }} /></head>
    <body className={`${inter.className} min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased`}>
    <NextIntlClientProvider locale={locale as Locale} messages={messages}>
      <div className="flex min-h-screen flex-col">
        <MarketClockBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </NextIntlClientProvider>
    <Analytics />
    </body>
    </html>
  );
}
