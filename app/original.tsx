import rows from './original-content.json';
import type { Locale } from './content';

function contentBlocks(row: (typeof rows)[number]) {
  const blocks = row.blocks.filter(block => block.text !== 'أضف النص الخاص بالعنوان هنا');
  if (!['services', 'industries'].includes(row.group)) return blocks;
  const labels = row.locale === 'ar'
    ? ['نبذة عن الشركة', 'إجراءات السلامة', 'اتصل بنا']
    : ['About company', 'Safety procedures', 'Contact Us'];
  const start = blocks[0]?.kind === 'heading' ? 1 : 0;
  const hasMenu = labels.every((label, i) => blocks[start+i]?.kind === 'item' && blocks[start+i].text.trim() === label);
  // The enclosing sector header or service summary already supplies the title.
  const content = hasMenu ? blocks.slice(start + labels.length) : blocks;
  const title = row.title.trim();
  let first = 0;
  while (content[first]?.kind === 'heading' && content[first].text.trim() === title) first++;
  return content.slice(first);
}
export const originalPages = rows.filter(row=>row.group!=='posts'&&row.id!=='4514').map(row=>({
  ...row,
  blocks: contentBlocks(row)
}));
export type OriginalBlock = (typeof rows)[number]['blocks'][number];

export function originalHome(locale: Locale) {
  const page = rows.find(row => row.locale === locale && row.group === 'home');
  if (!page) throw new Error('Missing original home for '+locale);
  return page;
}

export function OriginalText({ blocks }: { blocks: OriginalBlock[] }) {
  return <div className="original-text">{blocks.map(({kind,text},index)=>{
    if (/^\d+[ .-]/.test(text) && /\n\d+[ .-]/.test(text)) {
      return <ul className="source-numbered" key={index}>{text.split(/\n(?=\d+[ .-])/).map((line,i)=><li key={i}>{line}</li>)}</ul>;
    }
    if(kind==='heading' && text.length<120) return <h3 key={index}>{text}</h3>;
    return <p key={index}>{text}</p>;
  })}</div>;
}

export function SourceDocument({ blocks }: { blocks: OriginalBlock[] }) {
  const groups: {heading?: string; content: OriginalBlock[]}[] = [{content:[]}];
  for (const block of blocks) {
    if (block.kind==='heading' && block.text.length<115 && !/^\d+[ .-]/.test(block.text)) {
      groups.push({heading:block.text,content:[]});
    } else {
      groups.at(-1)!.content.push(block);
    }
  }
  return <div className="source-document">{groups.filter(group=>group.heading||group.content.length).map((group,index)=><section className="source-panel source-chapter" key={index}>
    {group.heading&&<h3>{group.heading}</h3>}
    <OriginalText blocks={group.content}/>
  </section>)}</div>;
}


