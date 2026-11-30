import { notFound } from 'next/navigation';
import { OriginalText, originalPages } from '../../../original';

export const metadata = { robots: { index: false } };

export function generateStaticParams() {
  return originalPages.map(({locale,id})=>({locale,id}));
}

export default async function OriginalPage({ params }: PageProps<'/[locale]/original/[id]'>) {
  const {locale,id}=await params;
  const page=originalPages.find(entry=>entry.locale===locale&&entry.id===id);
  if(!page) notFound();
  const ar=locale==='ar';
  return <main className="bound block content-archive">
    <a href={'/'+locale+'/original/'}>{ar?'العودة إلى فهرس النصوص':'Back to text index'}</a>
    <h1>{page.title}</h1>
    {page.blocks.length ? <OriginalText blocks={page.blocks}/> : <p>{ar?'لا يوجد نص منشور في متن هذه الصفحة.':'This page has no published body text.'}</p>}
    <p><a href={page.url}>{ar?'الصفحة في الموقع الأصلي':'View the source page'}</a></p>
  </main>;
}
