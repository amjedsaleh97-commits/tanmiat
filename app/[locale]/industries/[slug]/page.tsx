import { notFound } from 'next/navigation';
import { isLocale } from '../../../content';
import { SourceDocument, originalPages } from '../../../original';
import { industryGroups } from '../../../service-content';

export function generateStaticParams() {
  return industryGroups.map(({slug})=>({slug}));
}

export default async function IndustryPage({params}: PageProps<'/[locale]/industries/[slug]'>) {
  const {locale,slug}=await params;
  if (!isLocale(locale)) notFound();
  const group=industryGroups.find(industry=>industry.slug===slug);
  if (!group) notFound();
  const industry=originalPages.find(page=>page.id===group[locale]);
  if (!industry) notFound();
  const ar=locale==='ar';
  const other=ar?'en':'ar';
  return <main className="service-detail">
    <header className="service-detail-hero"><div className="bound">
      <a href={'/'+locale+'/#industries'}>{ar?'العودة إلى القطاعات':'Back to industries'}</a>
      <a className="detail-language" lang={other} href={'/'+other+'/industries/'+slug+'/'}>{ar?'English':'العربية'}</a>
      <h1>{industry.title}</h1>
    </div></header>
    <div className="bound block detail-body">
      <SourceDocument blocks={industry.blocks}/>
      <nav className="related-services" aria-label={ar?'قطاعات أخرى':'Other industries'}>
        {industryGroups.filter(item=>item.slug!==slug).map(item=>{
          const page=originalPages.find(entry=>entry.id===item[locale]);
          return page&&<a key={item.slug} href={'/'+locale+'/industries/'+item.slug+'/'}>{page.title}</a>;
        })}
      </nav>
    </div>
  </main>;
}
