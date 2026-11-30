import { DetailOverlay } from "../../../detail-overlay";
import { notFound } from 'next/navigation';
import { copy, isLocale } from '../../../content';
import { SourceDocument, originalHome, originalPages } from '../../../original';
import { serviceGroups } from '../../../service-content';

export function generateStaticParams() {
  return serviceGroups.map(({slug})=>({slug}));
}

export default async function ServicePage({params}: PageProps<'/[locale]/services/[slug]'>) {
  const {locale,slug}=await params;
  if (!isLocale(locale)) notFound();
  const index=serviceGroups.findIndex(group=>group.slug===slug);
  if(index<0) notFound();
  const group=serviceGroups[index];
  const ar=locale==='ar';
  const base='/'+locale+'/';
  const title=copy[locale].areas[index][0];
  const source=originalHome(locale).blocks[17];
  const lines=source.text.split(/\n(?=\d+[ .-])/);
  const documents=group[locale].map(id=>originalPages.find(page=>page.id===id)!);
  return <main className="service-detail">
    <header className="service-detail-hero"><div className="bound">
      <a href={base+'#services'}>{ar?'كل الخدمات':'All services'}</a>
      <a className="detail-language" lang={ar?'en':'ar'} href={'/'+(ar?'en':'ar')+'/services/'+slug+'/'}>{ar?'English':'العربية'}</a>
      <h1>{title}</h1>
      <a className="action" href={base+'?service='+index+'#contact'}>{copy[locale].contactButton}</a>
    </div></header>
    <div className="bound block detail-body">
      <section className="source-panel">
        <h2>{ar?'الخدمات التي تقدمها الشركة':'Services Provided'}</h2>
        <ul className="source-numbered point-grid">{group.points.map(point=><li key={point}>{lines[point]}</li>)}</ul>
      </section>
      {documents.map(page=><div key={page.id}><a className="document-choice" href={base+'original/'+page.id+'/'} data-overlay={'doc-'+page.id} data-title={page.title} aria-haspopup="dialog">{page.title}</a><div hidden id={'doc-'+page.id}><SourceDocument blocks={page.blocks}/></div></div>)}
      <DetailOverlay closeLabel={ar?'إغلاق':'Close'}/>
      {!ar&&group.ar.length>group.en.length&&<a className="text-link" href={'/ar/services/'+slug+'/'} lang="ar">مواد إضافية منشورة بالعربية</a>}
      <nav aria-label={copy[locale].menu} className="related-services">{serviceGroups.map((item,i)=>item.slug!==slug&&<a key={item.slug} href={base+'services/'+item.slug+'/'}>{copy[locale].areas[i][0]}</a>)}</nav>
    </div>
  </main>;
}


