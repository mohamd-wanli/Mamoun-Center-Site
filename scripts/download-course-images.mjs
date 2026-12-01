import fs from 'node:fs/promises';
import path from 'node:path';
const file=new URL('../src/data/course-source.json',import.meta.url);
const pages=JSON.parse(await fs.readFile(file,'utf8'));
const folder=new URL('../public/images/course-gallery/',import.meta.url);
await fs.mkdir(folder,{recursive:true});
const originalUrl=image=>typeof image==='string'?image:image.sourceUrl;
const urls=[...new Set(pages.flatMap(p=>p.images.map(originalUrl)))];
for(let i=0;i<urls.length;i+=6) await Promise.all(urls.slice(i,i+6).map(async url=>{
 const name=path.basename(new URL(url).pathname);const dest=new URL(name,folder);
 try{await fs.access(dest);}catch{const r=await fetch(url);if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw new Error(`Invalid image: ${url}`);await fs.writeFile(dest,Buffer.from(await r.arrayBuffer()));}
}));
for(const p of pages) p.images=p.images.map(originalUrl).map(url=>({src:'/images/course-gallery/'+path.basename(new URL(url).pathname),sourceUrl:url}));
await fs.writeFile(file,JSON.stringify(pages,null,2)+'\n');
console.log(`Saved ${urls.length} unique gallery images for ${pages.length} source programs.`);
