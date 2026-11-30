import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { copy, isLocale, locales } from '../content';
import '../fonts.css';
import '../site.css';
import '../reference.css';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return {
    metadataBase: new URL('https://thth.ly'),
    title: t.legal,
    description: t.description,
    alternates: { canonical: '/' + locale + '/', languages: { ar: '/ar/', en: '/en/', 'x-default': '/ar/' } },
    openGraph: { type: 'website', locale: locale === 'ar' ? 'ar_LY' : 'en_US', title: t.legal, description: t.description, images: ['/assets/concept-field.webp'] }
  };
}

export default async function Layout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}><body>{children}</body></html>;
}

