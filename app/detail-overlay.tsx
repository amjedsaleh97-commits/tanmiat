'use client';
import { useEffect, useRef } from 'react';

export function DetailOverlay({closeLabel}:{closeLabel:string}) {
  const ref=useRef<HTMLDialogElement>(null);
  const previous = useRef<{nodes: Node[]; title: string; scroll: number; link: HTMLElement} | null>(null);
  useEffect(()=>{
    const dialog=ref.current!;
    const body=dialog.querySelector<HTMLElement>('.overlay-body')!;
    function open(event:MouseEvent) {
      const link=(event.target as Element).closest<HTMLAnchorElement>('a[data-overlay]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const content=document.getElementById(link.dataset.overlay!);
      if(!content) return;
      event.preventDefault();
      const heading = dialog.querySelector("h2")!;
      const back = dialog.querySelector<HTMLButtonElement>("[data-back]")!;
      previous.current = dialog.open ? {nodes:Array.from(body.childNodes), title:heading.textContent!, scroll:body.scrollTop, link} : null;
      back.hidden = !previous.current;
      body.replaceChildren(...Array.from(content.childNodes,node=>node.cloneNode(true)));
      dialog.querySelector('h2')!.textContent=link.dataset.title!;
      if (!dialog.open) dialog.showModal();
      else { back.focus(); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) body.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}], {duration:200}); }
      body.scrollTop=0;
    }
    document.addEventListener('click',open);
    return ()=>document.removeEventListener('click',open);
  },[]);
  async function close() {
    const dialog=ref.current!;
    if(dialog.dataset.closing) return;
    dialog.dataset.closing='true';
    await Promise.allSettled(dialog.getAnimations().map(animation=>animation.finished));
    dialog.close();
    delete dialog.dataset.closing;
  }
  return <dialog ref={ref} className="detail-overlay" aria-labelledby="overlay-heading" onCancel={e=>{e.preventDefault();void close()}} onClick={e=>{if(e.target===ref.current)void close()}}>
    <header><button type="button" hidden data-back="" aria-label={closeLabel==="Close"?"Back":"رجوع"} onClick={e=>{const saved=previous.current;if(!saved)return;const dialog=ref.current!;const body=dialog.querySelector<HTMLElement>(".overlay-body")!;body.replaceChildren(...saved.nodes);dialog.querySelector("h2")!.textContent=saved.title;e.currentTarget.hidden=true;saved.link.focus({preventScroll:true});body.scrollTop=saved.scroll;previous.current=null}}>‹</button><h2 id="overlay-heading"/><button type="button" autoFocus onClick={close} aria-label={closeLabel}>×</button></header><div className="overlay-body"/>
  </dialog>;
}

