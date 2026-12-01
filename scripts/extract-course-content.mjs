import fs from 'node:fs/promises';
const dir = new URL('./course-source/', import.meta.url);
const index = JSON.parse(await fs.readFile(new URL('index.json', dir), 'utf8'));
const decode = s => s.replace(/&#(x[\da-f]+|\d+);/gi, (_, n) => String.fromCodePoint(n[0] === 'x' ? parseInt(n.slice(1),16) : +n)).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
function parse(html) {
 const root={tag:'root',children:[],attrs:{}}; const stack=[root];
 for(const m of html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-z][^>]*>|[^<]+/gi)) {
  const token=m[0];
  if(token.startsWith('</')) {const tag=token.slice(2,-1).trim(); const i=stack.findLastIndex(n=>n.tag===tag);if(i>0) stack.length=i;}
  else if(/^<[a-z]/i.test(token)) {const tag=token.match(/^<(\w+)/)[1].toLowerCase();const attrs=Object.fromEntries([...token.matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(a=>[a[1],decode(a[2]??a[3])]));const n={tag,attrs,children:[]};stack.at(-1).children.push(n);if(!/^(img|br|hr|input|meta|link|source|wbr|area|embed)$/.test(tag)&&!token.endsWith('/>')) stack.push(n);}
  else if(!token.startsWith('<')) stack.at(-1).children.push(decode(token));
 }
 return root;
}
const text = n => typeof n==='string'?n:n.children.map(text).join(' ').replace(/\s+/g,' ').trim();
const find = (n,p) => typeof n==='string'?[]:[...(p(n)?[n]:[]),...n.children.flatMap(c=>find(c,p))];
const cls = (n,c) => (n.attrs.class||'').split(/\s+/).includes(c);
const pages=[];
for(let i=0;i<index.length;i++) {
 const html=await fs.readFile(new URL(`${i}.html`,dir),'utf8'); const tree=parse(html);
 const accordions=find(tree,n=>cls(n,'cz_acc_child_content')).map(n=>({body:n,paragraphs:find(n,c=>c.tag==='p'||c.tag==='li').map(text).filter(Boolean)}));
 const titles=find(tree,n=>cls(n,'cz_acc_child')).map(text);
 const sections=accordions.map((a,j)=>({title:titles[j],paragraphs:[...new Set(a.paragraphs.length?a.paragraphs:[text(a.body)])].filter(p=>p&&!/^\.+$/.test(p))}));
 const faqStart=sections.findIndex(s=>/هل|كم |ما هي|ماهي|ما ال|من يستطيع/.test(s.title)&&!s.title.includes('ستتعلم'));
 const galleryStart=html.indexOf('معرض الدورات السابقة'); const galleryEnd=html.indexOf('elementor-headline',galleryStart);
 const galleryHtml=galleryStart<0?'':html.slice(galleryStart,galleryEnd>galleryStart?galleryEnd:html.indexOf('elementor-testimonial',galleryStart));
 const images=[...new Set([...galleryHtml.matchAll(/data-src="([^"]+)"/g)].map(m=>m[1]))];
 const testimonials=find(tree,n=>cls(n,'elementor-testimonial')).map(n=>({name:text(find(n,c=>cls(c,'elementor-testimonial__name'))[0]||''),quote:text(find(n,c=>cls(c,'elementor-testimonial__text'))[0]||'')})).filter(x=>x.name&&x.quote);
 pages.push({...index[i],sections:faqStart<0?sections:sections.slice(0,faqStart),faq:faqStart<0?[]:sections.slice(faqStart).filter(s=>s.paragraphs.length).map(s=>({question:s.title,answer:s.paragraphs.join('\n\n')})),images,testimonials});
 console.log(i,index[i].title,sections.length,images.length,testimonials.length, pages.at(-1).faq.length);
}
await fs.writeFile(new URL('../src/data/course-source.json',import.meta.url),JSON.stringify(pages,null,2)+'\n');
