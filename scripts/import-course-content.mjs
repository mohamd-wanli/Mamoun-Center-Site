import fs from 'node:fs/promises';
const root = new URL('./course-source/', import.meta.url);
const clean = s => s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g,'&').replace(/&#8211;/g,'–').replace(/&#8217;/g,"'").replace(/&#8220;|&#8221;|&quot;/g,'"').replace(/\s+/g,' ').trim();
await fs.mkdir(root,{recursive:true});
const listing=new URL('listing.html',root);
try { await fs.access(listing); } catch {
 const response=await fetch('https://www.mamoun-mic.com/'+encodeURIComponent('دوراتنا')+'/');
 if(!response.ok) throw new Error(`Listing HTTP ${response.status}`);
 await fs.writeFile(listing,await response.text());
}
const html = await fs.readFile(listing,'utf8');
const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>({url:m[1],title:clean(m[2])})).filter(x=> /^(دورة |دورات |أكاديمية |برامج )/.test(x.title));
const unique = [...new Map(links.map(x=>[x.url,x])).values()];
await fs.writeFile(new URL('index.json',root),JSON.stringify(unique,null,2));
for(let i=0;i<unique.length;i++) {
 const file = new URL(`${i}.html`,root);
 try { await fs.access(file); } catch { const response=await fetch(unique[i].url); if(!response.ok) throw new Error(`${response.status}: ${unique[i].url}`); await fs.writeFile(file,await response.text()); }
 console.log(i,unique[i].title);
}
