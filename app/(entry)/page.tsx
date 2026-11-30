import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'تنميات الحياة',
  alternates: {
    canonical: 'https://thth.ly/ar/',
  },
};

export default function Entry() {
  return (
    <main lang="ar" dir="rtl">
      <meta httpEquiv="refresh" content="0;url=./ar/" />
      <a href="./ar/">الدخول إلى موقع تنميات الحياة</a>
    </main>
  );
}
