import assert from 'node:assert/strict';
import {readFile,access,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const profile=JSON.parse(await readFile(path.join(root,'content/profile.json'),'utf8'));
const projects=JSON.parse(await readFile(path.join(root,'content/projects.json'),'utf8'));
const main=['index.html','research.html','projects.html','about.html','resume.html'];
const files=[...main,...projects.map(p=>`work/${p.id}.html`)];
const texts=new Map(await Promise.all(files.map(async file=>[file,await readFile(path.join(root,file),'utf8')])));
const titles=new Set(),descriptions=new Set();
const resolveFile=async(file,ref)=>{
 if(/^(https?:|mailto:)/.test(ref))return;
 assert.ok(!/^[a-z]+:/i.test(ref),'Unexpected URL scheme: '+ref);
 const url=new URL(ref,'https://portfolio.example/'+file);
 const target=decodeURIComponent(url.pathname.slice(1))||'index.html';
 await access(path.join(root,target));
 if(url.hash){const text=texts.get(target);assert.ok(text&&new RegExp('id="'+url.hash.slice(1).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"').test(text),file+' -> '+ref);}
};
for(const[file,text]of texts){
 assert.ok(!/(?:\+1\s*\(816\)|616[ -]?5000|tel:)/i.test(text),'Phone exclusion: '+file);
 const title=text.match(/<title>(.*?)<\/title>/s)?.[1];assert.ok(title&&!titles.has(title),'Unique title: '+file);titles.add(title);
 const description=text.match(/<meta name="description" content="([^"]+)"/s)?.[1];assert.ok(description&&!descriptions.has(description),'Unique description: '+file);descriptions.add(description);
 assert.equal((text.match(/<h1(?:\s|>)/g)||[]).length,1,'One H1: '+file);
 const ids=[...text.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,'Unique IDs: '+file);
 for(const match of text.matchAll(/\s(?:href|src)="([^"]+)"/g))await resolveFile(file,match[1].replaceAll('&amp;','&'));
 const nav=text.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)?.[0];assert.ok(nav);assert.equal((nav.match(/<a /g)||[]).length,6);assert.equal((nav.match(/aria-current="page"/g)||[]).length,1);
 for(const img of text.matchAll(/<img\s[^>]+>/g)){assert.ok(/\salt="[^"]*"/.test(img[0]));assert.ok(/\swidth="\d+"/.test(img[0]));assert.ok(/\sheight="\d+"/.test(img[0]));}
 const structured=[...text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];assert.equal(structured.length,1);const data=JSON.parse(structured[0][1]);assert.equal(data['@context'],'https://schema.org');assert.equal(data['@graph'][0].name,profile.name);assert.ok(text.includes('twitter:card'));
}
assert.equal(profile.phdStart,'August 2025');
for(const file of ['about.html','resume.html']){assert.ok(texts.get(file).includes('August 2025'));assert.ok(!texts.get(file).includes('Fall 2026'));}
for(const p of projects){assert.equal(p.flow.length,4);assert.ok(p.stack.length);for(const key of ['overview','problem','approach','architecture','tools','dataset','results','lessons','links'])assert.ok(texts.get(`work/${p.id}.html`).includes(`id="${key}"`));assert.ok(!p.demo||/^https:\/\//.test(p.demo));}
assert.equal(projects.length,new Set(projects.map(p=>p.id)).size);
for(const record of profile.publications){assert.ok(['Journal article','Conference paper','Preprint','Manuscript'].includes(record.type));assert.ok(['Published','Accepted','Preprint','Under review'].includes(record.status));assert.ok(record.title&&record.authors&&(record.url||record.doi));}
const sitemap=await readFile(path.join(root,'sitemap.xml'),'utf8');const locations=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(locations.length,files.length);assert.equal(locations.length,new Set(locations).size);assert.ok((await readFile(path.join(root,'robots.txt'),'utf8')).includes(profile.url+'sitemap.xml'));
const css=await readFile(path.join(root,'styles.css'),'utf8');for(const match of css.matchAll(/url\(['"]?([^)'"\s]+)/g))await access(path.join(root,match[1]));
const vars=block=>Object.fromEntries([...block.matchAll(/--([\w-]+):([^;}]+)/g)].map(m=>[m[1],m[2].trim()]));
const lum=hex=>{let raw=hex.replace('#','');if(raw.length===3)raw=[...raw].map(c=>c+c).join('');const c=raw.match(/.{2}/g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
for(const block of [css.match(/:root\{([^}]+)\}/)[1],css.match(/:root\[data-theme=light\]\{([^}]+)\}/)[1]]){const v=vars(block);for(const[a,b]of [['text','bg'],['muted','surface'],['soft','bg'],['accent','surface'],['accent-ink','accent']])assert.ok(contrast(v[a],v[b])>=4.5,`Contrast ${a}/${b}: ${contrast(v[a],v[b])}`);}
assert.ok(css.includes('@media print'));assert.ok(css.includes('break-inside:avoid'));assert.ok(css.includes('@media(prefers-reduced-motion:reduce)'));
assert.ok((await stat(path.join(root,'assets/profile-720.webp'))).size<100000);assert.ok((await stat(path.join(root,'assets/profile-360.webp'))).size<25000);assert.ok((await stat(path.join(root,'site.js'))).size<15000);assert.ok((await stat(path.join(root,'projects.js'))).size<8000);
console.log(`PASS: ${files.length} pages; local routes and anchors; semantic metadata; structured data; sitemap/robots; confirmed dates; project sections; publication data; theme contrast pairs; reduced-motion/print rules; asset budgets; phone exclusion.`);
