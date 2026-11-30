'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { contact, copy, type Locale } from './content';

export function HeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const hero = marker.current?.closest<HTMLElement>('.hero');
    if (!hero) return;
    const preferences = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let frame = 0;
    let enabled = false;
    function render() {
      frame = 0;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / bounds.height));
      hero.style.setProperty('--camera', String(progress));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function updatePreference() {
      enabled = !preferences.matches && !connection?.saveData;
      window.removeEventListener('scroll', schedule);
      if (enabled) {
        window.addEventListener('scroll', schedule, { passive: true });
        schedule();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        hero?.style.removeProperty('--camera');
      }
    }
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-quote-service]') : null;
      const index = link?.dataset.quoteService;
      if (index === undefined) return;
      const section = document.getElementById('contact');
      if (!section) return;
      event.preventDefault();
      history.pushState(null, '', link?.href);
      window.dispatchEvent(new CustomEvent('quote-service', {detail:index}));
      section.scrollIntoView({behavior:preferences.matches?'instant':'smooth'});
      section.querySelector('h2')?.focus({preventScroll:true});
    }
    document.addEventListener('click', navigate);
    updatePreference();
    preferences.addEventListener('change', updatePreference);
    return () => {
      document.removeEventListener('click', navigate);
      preferences.removeEventListener('change', updatePreference);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      hero.style.removeProperty('--camera');
    };
  }, []);
  return <span ref={marker} hidden/>;
}

export function ScrollReveal() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-reveal', 'visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: .1 });
    function applyPreference() {
      observer.disconnect();
      for (const element of elements) {
        if (motion.matches || element.getBoundingClientRect().top < innerHeight) {
          element.dataset.reveal = 'visible';
        } else if (element.dataset.reveal !== 'visible') {
          element.dataset.reveal = 'pending';
          observer.observe(element);
        }
      }
    }
    applyPreference();
    motion.addEventListener('change', applyPreference);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', applyPreference);
      elements.forEach(element => { element.dataset.reveal = ''; });
    };
  }, []);
  return null;
}

export function Instrument({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<{ setAngle: (angle: number) => void } | null>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [angle, setAngle] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const ar = locale === 'ar';
  useEffect(() => {
    const element = host.current;
    if (!active || !element) return;
    let cancelled = false;
    let dispose: (()=>void) | undefined;
    import('./survey-model').then(({ mountInstrument }) => {
      if (cancelled) return;
      const model = mountInstrument(element);
      controller.current = model;
      dispose = model.dispose;
      setReady(true);
    }).catch(() => {
      if (!cancelled) setUnavailable(true);
    });
    return () => { cancelled = true; controller.current = null; dispose?.(); };
  }, [active]);
  return <figure className="instrument" data-reveal="">
    <div className="instrument-stage" data-ready={ready}>
      <img src="/assets/field.webp" alt={t.sceneFallback} width="768" height="573" loading="lazy"/>
      <div className="instrument-canvas" ref={host} aria-hidden="true"/>
    </div>
    <figcaption><h3>{t.sceneTitle}</h3>
      <p>{ready?t.sceneText:(ar?'صورة من أعمال القياس الميداني المنشورة على موقع الشركة.':'A field measurement photograph from the company website.')}</p>
      {ready ? <label className="orbit">{t.orbit}<input type="range" min="-135" max="135" value={angle} onChange={event=>{const next = Number(event.target.value); setAngle(next); controller.current?.setAngle(next);}}/></label> :
        <button type="button" className="model-button" disabled={active} onClick={()=>setActive(true)}>{unavailable?(ar?'المجسم غير متاح على هذا الجهاز':'3D model unavailable on this device'):active?(ar?'جارٍ تحميل المجسم…':'Loading the model…'):(ar?'استكشف المجسم التوضيحي':'Explore the 3D illustration')}</button>}
    </figcaption>
  </figure>;
}

export function Gallery({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [selected,setSelected] = useState(0);
  const ar = locale === 'ar';
  const photos = [
    {src:'/assets/field.webp',label:t.field,width:768,height:573},
    {src:'/assets/laboratory.jpg',label:t.lab,width:1032,height:774},
    {src:'/assets/partner-3675.webp',label:ar?'فحص جهاز في موقع صناعي':'Equipment inspection at an industrial site',width:1024,height:768},
    {src:'/assets/partner-3676.webp',label:ar?'عمل ميداني في الموقع':'Fieldwork at the site',width:1024,height:768}
  ];
  const current = photos[selected];
  return <section className="gallery-section" aria-labelledby="gallery-title">
    <h3 id="gallery-title">{t.photos}</h3>
    <div className="gallery">{photos.map((photo,index)=><button data-reveal="" type="button" key={photo.src} onClick={event=>{
      opener.current = event.currentTarget;
      setSelected(index);
      dialog.current?.showModal();
    }}><img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy"/><span>{photo.label}</span></button>)}</div>
    <dialog ref={dialog} aria-label={current.label} onClose={()=>opener.current?.focus()} onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close();}}>
      <button className="close" type="button" autoFocus aria-label={t.close} onClick={()=>dialog.current?.close()}>×</button>
      <img src={current.src} alt={current.label} width={current.width} height={current.height} loading="lazy"/><p>{current.label}</p>
    </dialog>
  </section>;
}

export function ContactForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [service,setService] = useState('');
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get('service');
    if (requested !== null && /^(0|[1-5])$/.test(requested)) setService(requested);
    function selectFromLink(event: Event) {
      const index = (event as CustomEvent<string>).detail;
      setService(index);
    }
    window.addEventListener('quote-service', selectFromLink);
    return () => window.removeEventListener('quote-service', selectFromLink);
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();
    const chosen = service === 'other' ? t.other : t.areas[Number(service)]?.[0];
    if (!name || !message || !chosen) return;
    const text = [t.name+': '+name,t.area+': '+chosen,t.message+': '+message].join('\n');
    location.assign('https://wa.me/'+contact.whatsapp+'?text='+encodeURIComponent(text));
  }
  return <form method="post" onSubmit={submit}>
    <label htmlFor="contact-name">{t.name}</label><input id="contact-name" name="name" required maxLength={100} pattern=".*\S.*" autoComplete="name"/>
    <label htmlFor="contact-service">{t.area}</label><select id="contact-service" name="service" value={service} required onChange={event=>setService(event.currentTarget.value)}><option value="">{t.choose}</option>{t.areas.map(([title],index)=><option key={title} value={index}>{title}</option>)}<option value="other">{t.other}</option></select>
    <label htmlFor="contact-message">{t.message}</label><textarea id="contact-message" name="message" required maxLength={1000} rows={4} onInput={event=>{const field=event.currentTarget;field.setCustomValidity(field.value.trim()||!field.value?'':locale==='ar'?'أدخل تفاصيل المشروع.':'Enter your project details.');}}/>
    <button type="submit" className="action" aria-describedby="form-help">{t.whatsapp}</button><p id="form-help">{t.help}</p>
  </form>;
}

export function MobileMenu({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const t = copy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const sections = ['about','services','work','partners','contact'];
  return <>
    <button type="button" className="menu-trigger" aria-label={t.menu} aria-haspopup="dialog" ref={trigger} onClick={()=>dialog.current?.showModal()}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
    </button>
    <dialog className="mobile-nav" aria-label={t.menu} ref={dialog} onClose={()=>trigger.current?.focus()}>
      <button className="close" type="button" aria-label={ar?'إغلاق القائمة':'Close menu'} onClick={()=>dialog.current?.close()}>×</button>
      <a href="#home" onClick={()=>dialog.current?.close()}>{ar?'الرئيسية':'Home'}</a>
      {sections.map((section,index)=><a key={section} href={'#'+section} onClick={()=>dialog.current?.close()}>{t.nav[index]}</a>)}
    </dialog>
  </>;
}



