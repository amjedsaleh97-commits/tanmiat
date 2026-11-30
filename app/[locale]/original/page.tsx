import { notFound } from 'next/navigation';
import { isLocale } from '../../content';
import { originalPages } from '../../original';

const groups = ['home','company','services','industries','posts'] as const;
const names = {
 ar: ['الرئيسية الأصلية','عن الشركة والتواصل','الخدمات','القطاعات','تدوينات الموقع القديم'],
 en: ['Original homepage','Company and contact','Services','Industries','Posts from the original site']
};

export default async function OriginalIndex({params}: PageProps<'/[locale]/original'>) {
  const {locale}=await params;
  if(!isLocale(locale)) notFound();
  const ar=locale==='ar';
  return <main className="bound block content-archive">
    <a href={'/'+locale+'/'}>{ar?'العودة إلى الرئيسية':'Back to homepage'}</a>
    <h1>{ar?'نصوص الموقع الأصلي':'Text from the original website'}</h1>
    {groups.map((group,index)=>{
      const pages=originalPages.filter(page=>page.locale===locale&&page.group===group).sort((a,b)=>a.title.localeCompare(b.title,locale));
      return pages.length>0 && <section key={group}><h2>{names[locale][index]}</h2><ul>{pages.map(page=><li key={page.id}><a href={'/'+locale+'/original/'+page.id+'/'}>{page.title}</a></li>)}</ul></section>;
    })}
    <a href={'/'+(ar?'en':'ar')+'/original/'} lang={ar?'en':'ar'}>{ar?'English':'العربية'}</a>
  </main>;
}
