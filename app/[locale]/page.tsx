import { notFound } from 'next/navigation';
import { DetailOverlay } from "../detail-overlay";
import { SourceDocument, OriginalText, originalHome, originalPages } from '../original';
import { industryGroups, serviceGroups } from '../service-content';
import { contact, copy, isLocale, portfolio } from '../content';
import { ContactForm, Gallery, HeroMotion, Instrument, MobileMenu, ScrollReveal } from '../interactions';

const anchors = ['about', 'services', 'work', 'partners', 'contact'];
const icons = [
 'M4 16V8m5 8V4m5 12v-5m5 5V6M3 20h18',
 'M8 3h8m-6 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8',
 'M3 20h18M5 17h14M7 8v7m5-7v7m5-7v7M3 6l9-4 9 4H3',
 'M12 2c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z',
 'M4 7h16m-13 0v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7M9 7V4h6v3',
 'M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Zm-3-10 2 2 4-4'
];

export default async function Page({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const ar = locale === 'ar';
  const other = ar ? 'en' : 'ar';
  const blocks = originalHome(locale).blocks.filter(block=>block.text!=="أضف النص الخاص بالعنوان هنا");
  const serviceLines=originalHome(locale).blocks[17].text.split(/\n(?=\d+[ .-])/);
  const profile = originalPages.find(page => page.id === (ar ? "4035" : "5400"))!;
  const profileBlocks = profile.blocks[0]?.text === profile.title ? profile.blocks.slice(1) : profile.blocks;
  const aboutStart = blocks.findIndex(block=>block.text===(ar?'معلومات عنا':'About Us'));
  const contactStart = blocks.findIndex(block=>block.text===(ar?'اتصل بنا':'Contact Us'));
  const archiveLink = '/'+locale+'/original/';
  return <>
    <a className="skip" href="#content">{t.skip}</a>
    <header className="sitehead" id="top">
      <a className="brand" href="#top"><img src="/assets/logo.jpg" alt="" width="51" height="42"/><span>{t.brand}<small>{ar ? "TANMIYAT AL-HAYAT" : "تنميات الحياة"}</small></span></a>
      <nav aria-label={t.menu}><a href="#home">{ar ? "الرئيسية" : "Home"}</a>{anchors.map((id,index)=><a key={id} href={'#'+id}>{t.nav[index]}</a>)}</nav>
      <div className="head-actions"><a className="lang" href={'/'+other+'/'} lang={other} hrefLang={other}>{other==='en'?'English':'العربية'}</a><a className="head-contact" href="#contact">{ar ? "ابدأ مشروعك" : "Start your project"}</a><MobileMenu locale={locale}/></div>
    </header>
    <main id="content"><ScrollReveal/>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <figure className="hero-art">
          <picture><source media="(max-width: 640px)" srcSet="/assets/cover-mobile.webp"/><img src="/assets/concept-field.webp" alt="" width="1480" height="987" fetchPriority="high"/></picture>
          <figcaption>{t.sceneLabel}</figcaption>
        </figure>
        <div className="bound hero-inner">
          <div className="hero-content">
            <span className="section-tag">{ar ? 'دراسات وأعمال بيئية وأثرية' : 'Environmental and archaeological studies'}</span>
            <h1 id="hero-title">{ar ? <>دراسات تبدأ<br/>من <em>الميدان</em></> : <>Studies that start<br/>in the <em>field</em></>}</h1>
            <p>{t.description}</p>
            <div className="hero-actions"><a className="action" href="#services">{t.cta}</a><a className="action secondary" href="#about">{ar ? 'تعرّف علينا' : 'About us'}</a></div>
            <dl className="hero-stats"><div><dt>{t.registration}</dt><dd>13028</dd></div><div><dt>{t.chamber}</dt><dd>9197</dd></div></dl>
          </div>
        </div>
        <a className="scroll-cue" href="#about">{ar ? 'اسحب للأسفل' : 'Scroll to explore'}<i aria-hidden="true"/></a>
        <HeroMotion/>
      </section>
      <section className="about" id="about"><div className="bound block about-grid">
        <div data-reveal=""><span className="section-tag">{ar ? "من نحن" : "About us"}</span><h2>{t.about}</h2><OriginalText blocks={blocks.slice(aboutStart+1,contactStart).filter(block=>block.kind!=="item")}/><a className="action" aria-haspopup="dialog" data-overlay="company-profile" data-title={profile.title} href={archiveLink+profile.id+"/"}>{profile.title}</a><div hidden id="company-profile"><OriginalText blocks={profileBlocks}/></div><dl><div><dt>{t.registration}</dt><dd>13028</dd></div><div><dt>{t.chamber}</dt><dd>9197</dd></div></dl></div>
        <Instrument locale={locale}/>
      </div></section>
      <section className="bound block services" id="services">
        <header className="section-head" data-reveal=""><span className="section-tag">{ar ? "خدماتنا" : "Services"}</span><h2>{ar?"مجالات العمل والخدمات":"Areas of work and services"}</h2><p>{t.serviceIntro}</p></header>
        <div className="service-list">{t.areas.map(([title,description],index)=><article className="service" data-reveal="" key={title}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d={icons[index]}/></svg>
          <h3><a aria-haspopup="dialog" data-overlay={"service-"+index} data-title={title} className="service-detail-link" href={"/"+locale+"/services/"+serviceGroups[index].slug+"/"}>{title}</a></h3><p>{description}</p><span className="service-card-label" aria-hidden="true">{serviceGroups[index].points.length} {ar?"· عرض البنود":"· View scope"}</span><a data-quote-service={index} href={'?service='+index+'#contact'}>{t.contactButton}<span className="sr-only"> – {title}</span></a>
        </article>)}</div>
        <a className="document-choice field-overview" href={archiveLink+originalHome(locale).id+"/"} data-overlay="field-overview" data-title={blocks[0].text} aria-haspopup="dialog">{blocks[0].text}</a><div hidden id="field-overview"><OriginalText blocks={blocks.slice(1,4)}/></div>
        {serviceGroups.map((group,i)=><div hidden id={'service-'+i} key={group.slug}>
          <OriginalText blocks={([ [12], [4,14], [], [6], [], [8,10] ][i]).flatMap(n=>blocks.slice(n,n+2))}/><h3>{blocks[16].text}</h3><ul className="catalog-lines">{group.points.map(n=><li key={n}>{serviceLines[n]}</li>)}</ul>
          {group[locale].map(id=>{const doc=originalPages.find(p=>p.id===id);return doc&&<a className="document-choice" key={id} data-overlay={"doc-"+id} data-title={doc.title} href={archiveLink+id+"/"} aria-haspopup="dialog">{doc.title}</a>})}
        </div>)}
        {industryGroups.map(group=>{const doc=originalPages.find(p=>p.id===group[locale]);return doc&&<div hidden id={'industry-'+group.slug} key={group.slug}><SourceDocument blocks={doc.blocks}/></div>})}
        {serviceGroups.flatMap(group=>group[locale].map(id=>{const doc=originalPages.find(p=>p.id===id);return doc&&<div hidden key={id} id={"doc-"+id}><SourceDocument blocks={doc.blocks}/></div>}))}<DetailOverlay closeLabel={ar?'إغلاق':'Close'}/>
      </section>
      <section className="bound block industries" id="industries">
        <h2>{ar?'خدمات الصناعات':'Industry services'}</h2>
        <div className="original-service-grid industry-grid">{industryGroups.map(item=>{
          const page=originalPages.find(entry=>entry.id===item[locale]);
          return page&&<a aria-haspopup="dialog" data-overlay={"industry-"+item.slug} data-title={page.title} className="industry-card" key={item.slug} href={'/'+locale+'/industries/'+item.slug+'/'}>
            <strong>{page.title}</strong><span>{ar?'عرض التفاصيل':'View details'}</span>
          </a>;
        })}</div>
      </section>
      <section className="bound block" id="work">
        <header className="section-head" data-reveal=""><span className="section-tag">{ar ? "مشاريعنا" : "Projects"}</span><h2>{t.work}</h2><p>{t.workIntro}</p></header>
        <dl className="project-list" data-reveal="">{t.projects.map(([title,place])=><div key={title}><dt>{title}</dt><dd>{place}</dd></div>)}</dl>
        <a className="text-link" href={portfolio}>{t.portfolio}</a>
        <Gallery locale={locale}/>
        </section>
      <section className="bound block partners-section" id="partners">
        <header className="section-head" data-reveal=""><h2>{ar ? "شركاؤنا" : "Our partners"}</h2></header>
        <div className="partner-gallery">
          <figure className="partner-logo" data-reveal=""><img src="/assets/partner.png" width="594" height="594" alt="" loading="lazy"/><figcaption>{t.partner}</figcaption></figure>
        </div>
      </section>
      <section className="cta-band"><div className="bound block" data-reveal=""><h2>{t.contactTitle}</h2><p>{t.contactIntro}</p><a className="action" href="#contact">{ar ? "ابدأ مشروعك" : "Start your project"}</a></div></section>
      <section className="contact" id="contact"><div className="bound block contact-grid">
        <div data-reveal=""><h2 tabIndex={-1}>{t.contactTitle}</h2><div className="source-panel source-contact"><OriginalText blocks={blocks.slice(contactStart,contactStart+2)}/><dl className="contact-source-grid">{[contactStart+2,contactStart+4,contactStart+6].map(i=><div key={i}><dt>{blocks[i].text}</dt><dd>{blocks[i+1].text}</dd></div>)}</dl></div><address className="contact-methods"><span className="contact-location">{t.location}</span>
        <a href={'tel:'+contact.phone}><strong>{ar?'اتصل بنا':'Call us'}</strong><bdi>+218 91 391 9072</bdi></a>
        <a href={'mailto:'+contact.email}><strong>{ar?'البريد الإلكتروني':'Email'}</strong><bdi>{contact.email}</bdi></a>
        <a className="contact-whatsapp" href={'https://wa.me/'+contact.whatsapp}><strong>{t.direct}</strong><span aria-hidden="true">↗</span></a></address></div>
        <ContactForm locale={locale}/>
      </div></section>
    </main>
    <footer className="bound footer"><strong>{t.legal}</strong><a href={archiveLink}>{ar?"نصوص الموقع الأصلي":"Original website text"}</a><a href="#top">{t.top}</a></footer>
  </>;
}















