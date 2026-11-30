import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'تنميات الحياة',
  alternates: { canonical: 'https://thth.ly/ar/', languages: { ar: '/ar/', en: '/en/' } },
  metadataBase: new URL('https://thth.ly')
};
export default function Entry() {
return <main lang="ar" dir="rtl"><meta httpEquiv="refresh" content="0;url=./ar/" /><a href="./ar/">الدخول إلى الموقع العربي</a></main>;
}
