import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'تنميات الحياة',
  alternates: { canonical: 'https://thth.ly/ar/', languages: { ar: '/ar/', en: '/en/' } },
  metadataBase: new URL('https://thth.ly')
};
export default function Entry() {
  return <main className="bound block"><h1>تنميات الحياة</h1><p><a href="/ar/">الموقع العربي</a> · <a href="/en/" lang="en">English website</a></p></main>;
}
