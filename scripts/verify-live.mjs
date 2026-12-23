import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const profile=JSON.parse(await readFile(path.join(root,'content/profile.json'),'utf8'));
const projects=JSON.parse(await readFile(path.join(root,'content/projects.json'),'utf8'));
const media=JSON.parse(await readFile(path.join(root,'content/ewaste-media.json'),'utf8'));
const pages=['index.html','research.html','projects.html','about.html','resume.html','contact.html',...projects.map(p=>`work/${p.id}.html`)];
const files=[...projects.map(project=>`assets/covers/${project.id}.svg`),...['healthcare','sustainability','distributed'].map(id=>`assets/covers/research-${id}.svg`),...Object.values(media).flatMap(image=>[image.src,...(image.cardSrc?[image.cardSrc]:[])]),...pages,'styles.css','site.js','projects.js','sitemap.xml','robots.txt','fonts/manrope.woff2','favicon.svg','assets/profile-720.webp','assets/profile-360.webp','assets/profile-share.jpg','assets/evidence/summarization-rouge.png',...projects.flatMap(p=>[`assets/diagrams/${p.id}-card.svg`,`assets/diagrams/${p.id}.svg`]),...['healthcare','sustainability','distributed'].map(id=>`assets/diagrams/research-${id}.svg`)];
const sairMedia=JSON.parse(await readFile(path.join(root,'content/sair-media.json'),'utf8'));
files.push(...Object.values(sairMedia).flatMap(image=>[image.src,...(image.cardSrc?[image.cardSrc]:[])]));
const trackingMedia=JSON.parse(await readFile(path.join(root,'content/tracking-media.json'),'utf8'));
files.push(...Object.values(trackingMedia).flatMap(image=>[image.src,...(image.cardSrc?[image.cardSrc]:[])]));
let checked=0;
for(let offset=0;offset<files.length;offset+=6){
 await Promise.all(files.slice(offset,offset+6).map(async file=>{
  const response=await fetch(profile.url+(file==='index.html'?'':file),{signal:AbortSignal.timeout(25000)});
  assert.equal(response.status,200,file);
  const actual=Buffer.from(await response.arrayBuffer());
  const expected=await readFile(path.join(root,file));
  if(/\.(webp|png|jpe?g|woff2)$/.test(file))assert.ok(actual.equals(expected),file+' must match deployed source');
  else assert.equal(actual.toString('utf8').replaceAll('\r\n','\n'),expected.toString('utf8').replaceAll('\r\n','\n'),file+' must match deployed source');
  if(file.endsWith('.html'))assert.ok(!/(?:\+1\s*\(816\)|616[ -]?5000|tel:)/i.test(actual.toString('utf8')),file);
  checked++;
 }));
}
console.log(`LIVE VERIFIED: ${checked} public pages and assets match the local source. ${profile.url}`);
