import type { ReactNode } from 'react';
import '../fonts.css';
import '../site.css';

export default function EntryLayout({ children }: { children: ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
