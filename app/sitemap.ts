import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['ar','en'].map(locale => ({
    url: 'https://thth.ly/'+locale+'/',
    alternates: { languages: { ar: 'https://thth.ly/ar/', en: 'https://thth.ly/en/' } }
  }));
}
