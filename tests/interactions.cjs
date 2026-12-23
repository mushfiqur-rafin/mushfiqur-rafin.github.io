const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const projectData=JSON.parse(read('content/projects.json'));

function setup(file='index.html',options={}){
 const failures=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>failures.push(e.message));
 const dom=new JSDOM(read(file),{url:options.url||'https://portfolio.example/'+file,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
 const w=dom.window,d=w.document,listeners=[];let scheduled=0;
 const nativeTimeout=w.setTimeout.bind(w);w.setTimeout=(...args)=>{scheduled++;return nativeTimeout(...args)};
 w.matchMedia=query=>({matches:query.includes('prefers-reduced-motion')?!!options.reduced:false,addEventListener:(type,fn)=>listeners.push({query,fn})});
 w.ResizeObserver=class{constructor(fn){this.fn=fn}observe(){this.fn()}};
 if(options.stored)w.localStorage.setItem('academic-theme',options.stored);
 if(options.storageBlocked)Object.defineProperty(w,'localStorage',{get(){throw new Error('Storage unavailable')}});
 const bootstrap=[...d.querySelectorAll('head script:not([src]):not([type])')][0];if(bootstrap)w.eval(bootstrap.textContent);
 w.eval(read('site.js'));
 if(file==='projects.html')w.eval(read('projects.js'));
 return{dom,w,d,listeners,failures,get scheduled(){return scheduled}};
}

test('Theme toggle persists, updates the action label and browser color, and restores on load',()=>{
 const s=setup();const toggle=s.d.querySelector('[data-theme-toggle]');assert.equal(s.d.documentElement.dataset.theme,'light');toggle.click();assert.equal(s.d.documentElement.dataset.theme,'dark');assert.equal(s.w.localStorage.getItem('academic-theme'),'dark');assert.equal(toggle.getAttribute('aria-label'),'Switch to light theme');assert.equal(s.d.querySelector('meta[name=theme-color]').content,'#1c5d63');toggle.click();assert.equal(s.d.documentElement.dataset.theme,'light');assert.equal(s.w.localStorage.getItem('academic-theme'),'light');assert.deepEqual(s.failures,[]);s.dom.window.close();const restored=setup('about.html',{stored:'dark'});assert.equal(restored.d.documentElement.dataset.theme,'dark');restored.dom.window.close();
});
test('Theme remains functional when browser storage is unavailable',()=>{
 const s=setup('index.html',{storageBlocked:true});s.d.querySelector('[data-theme-toggle]').click();assert.equal(s.d.documentElement.dataset.theme,'dark');assert.deepEqual(s.failures,[]);s.dom.window.close();
});
test('Mobile navigation opens, focuses a link, closes with Escape, and restores focus',()=>{
 const s=setup();const button=s.d.querySelector('[data-menu-toggle]'),nav=s.d.querySelector('#primary-nav');assert.equal(button.hidden,false);button.click();assert.equal(button.getAttribute('aria-expanded'),'true');assert.ok(nav.classList.contains('is-open'));assert.equal(s.d.activeElement,nav.querySelector('a'));s.d.dispatchEvent(new s.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(button.getAttribute('aria-expanded'),'false');assert.equal(s.d.activeElement,button);button.click();s.d.querySelector('h1').click();assert.equal(button.getAttribute('aria-expanded'),'false');button.click();const link=nav.querySelector('a');link.addEventListener('click',e=>e.preventDefault());link.click();assert.equal(button.getAttribute('aria-expanded'),'false');assert.deepEqual(s.failures,[]);s.dom.window.close();
});
test('Contact section has an active navigation indicator on direct hash links',()=>{
 const s=setup('about.html',{url:'https://portfolio.example/about.html#contact'});const nav=s.d.querySelector('#primary-nav');assert.equal(nav.querySelector('[aria-current]').dataset.nav,'contact');assert.equal(nav.querySelector('[aria-current]').getAttribute('aria-current'),'location');s.dom.window.close();
});

test('Contact form has a native POST fallback, labeled required fields, and a reply address',()=>{
 const dom=new JSDOM(read('contact.html'),{url:'https://portfolio.example/contact.html'}),d=dom.window.document,form=d.querySelector('#contact-form');
 assert.equal(form.method,'post');assert.equal(form.action,'https://formsubmit.co/rafin0830@gmail.com');
 assert.equal(d.querySelector('.contact-direct>a').getAttribute('href'),'mailto:mrafin@umkc.edu');assert.ok(!d.body.textContent.includes('rafin0830@gmail.com'));
 assert.equal(form.elements.namedItem('email').type,'email');
 for(const name of ['name','email','subject','message']){const field=form.elements.namedItem(name);assert.ok(field.required);assert.ok(d.querySelector('label[for="'+field.id+'"]'));}
 assert.equal(form.elements.namedItem('contact_details').required,false);assert.equal(form.elements.namedItem('_captcha'),null);
 assert.equal(form.elements.namedItem('_next').value,'https://mushfiqur-rafin.github.io/contact.html?submitted=1#message-status');
 assert.equal(d.querySelector('#message-status').hidden,true);assert.equal(d.querySelector('[data-contact-card]').hidden,false);
 assert.equal(d.querySelector('#primary-nav [aria-current]').dataset.nav,'contact');dom.window.close();
});

test('Contact validation blocks invalid submissions; valid payload includes sender, subject, contact details, and message',()=>{
 const s=setup('contact.html'),form=s.d.querySelector('#contact-form'),set=(name,value)=>{const field=form.elements.namedItem(name);field.value=value;field.dispatchEvent(new s.w.Event('input',{bubbles:true}));};
 set('name','   ');set('email','visitor@example.com');set('subject','Research collaboration');set('message','I would like to discuss a research idea.');
 let submission=new s.w.Event('submit',{bubbles:true,cancelable:true});form.dispatchEvent(submission);assert.equal(submission.defaultPrevented,true);assert.equal(form.querySelector('[type=submit]').disabled,false);
 set('name','Alex Researcher');set('email','invalid');submission=new s.w.Event('submit',{bubbles:true,cancelable:true});form.dispatchEvent(submission);assert.equal(submission.defaultPrevented,true);
 set('email','visitor@example.com');set('contact_details','https://www.linkedin.com/in/example');
 submission=new s.w.Event('submit',{bubbles:true,cancelable:true});form.dispatchEvent(submission);assert.equal(submission.defaultPrevented,false);
 const payload=new s.w.FormData(form);assert.equal(payload.get('_subject'),'Portfolio: Research collaboration — Alex Researcher');assert.equal(payload.get('name'),'Alex Researcher');assert.equal(payload.get('email'),'visitor@example.com');assert.equal(payload.get('subject'),'Research collaboration');assert.equal(payload.get('contact_details'),'https://www.linkedin.com/in/example');assert.equal(payload.get('message'),'I would like to discuss a research idea.');
 assert.equal(form.querySelector('[type=submit]').disabled,true);s.w.dispatchEvent(new s.w.Event('pageshow'));assert.equal(form.querySelector('[type=submit]').disabled,false);assert.equal(form.querySelector('[data-submit-label]').textContent,'Send message');assert.deepEqual(s.failures,[]);s.dom.window.close();
});

test('Project discussion prefills a safe, bounded subject and the return page acknowledges submission',()=>{
 const topic='Research inquiry: Faster R-CNN + DeepSORT Object Tracking',s=setup('contact.html',{url:'https://portfolio.example/contact.html?subject='+encodeURIComponent(topic)});
 assert.equal(s.d.querySelector('#contact-subject').value,topic);assert.equal(s.d.querySelector('#message-status').hidden,true);assert.deepEqual(s.failures,[]);s.dom.window.close();
 const unsafe='<img src=x onerror=alert(1)>\r\n'+('long '.repeat(100)),bounded=setup('contact.html',{url:'https://portfolio.example/contact.html?subject='+encodeURIComponent(unsafe)});
 assert.equal(bounded.d.querySelector('#contact-subject').value.length,160);assert.ok(!/[\r\n]/.test(bounded.d.querySelector('#contact-subject').value));assert.equal(bounded.d.querySelector('img[onerror]'),null);assert.deepEqual(bounded.failures,[]);bounded.dom.window.close();
 const returned=setup('contact.html',{url:'https://portfolio.example/contact.html?submitted=1#message-status'});assert.equal(returned.d.querySelector('#message-status').hidden,false);assert.equal(returned.d.querySelector('[data-contact-card]').hidden,true);assert.equal(returned.d.activeElement.id,'message-status');assert.deepEqual(returned.failures,[]);returned.dom.window.close();
});

test('Shared Contact and Email links lead to the message page from primary and nested pages',()=>{
 for(const file of ['index.html','about.html','work/object-tracking.html']){const dom=new JSDOM(read(file),{url:'https://portfolio.example/'+file}),d=dom.window.document;for(const selector of ['[data-nav=contact]','.footer-socials a:last-child','.floating-links a:first-child','.footer-contact>a:first-of-type'])assert.equal(new URL(d.querySelector(selector).href).pathname,'/contact.html');dom.window.close();}
 const d=new JSDOM(read('work/object-tracking.html'),{url:'https://portfolio.example/work/object-tracking.html'}).window.document;const link=new URL(d.querySelector('.project-heading-actions a[href*="contact.html"]').href);assert.equal(link.pathname,'/contact.html');assert.equal(link.searchParams.get('subject'),'Research inquiry: Faster R-CNN + DeepSORT Object Tracking');
});
test('Floating contact menu is native, closes on outside click and Escape, and keeps focus',()=>{
 const s=setup();const details=s.d.querySelector('.contact-popover'),summary=details.querySelector('summary');summary.click();assert.equal(details.open,true);s.d.dispatchEvent(new s.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(details.open,false);assert.equal(s.d.activeElement,summary);summary.click();s.d.querySelector('h1').click();assert.equal(details.open,false);summary.click();const mail=details.querySelector('a');mail.addEventListener('click',e=>e.preventDefault());mail.click();assert.equal(details.open,false);assert.equal(s.d.activeElement,summary);assert.deepEqual(s.failures,[]);s.dom.window.close();
});
test('Research browsing uses manual buttons and keyboard, handles edges, and schedules no autoplay',()=>{
 const s=setup('index.html',{reduced:true});const viewport=s.d.querySelector('.research-viewport'),controls=s.d.querySelector('.gallery-controls');Object.defineProperties(viewport,{clientWidth:{value:320},scrollWidth:{value:1000},scrollLeft:{value:0,writable:true}});viewport.querySelector('.research-card').getBoundingClientRect=()=>({width:280});let calls=[];viewport.scrollBy=opts=>{calls.push(opts);viewport.scrollLeft=Math.max(0,Math.min(680,viewport.scrollLeft+opts.left));viewport.dispatchEvent(new s.w.Event('scroll'))};viewport.scrollTo=opts=>{calls.push(opts);viewport.scrollLeft=Math.max(0,Math.min(680,opts.left));viewport.dispatchEvent(new s.w.Event('scroll'))};viewport.dispatchEvent(new s.w.Event('scroll'));assert.equal(controls.hidden,false);assert.equal(s.d.querySelector('[data-gallery-prev]').disabled,true);s.d.querySelector('[data-gallery-next]').click();assert.ok(viewport.scrollLeft>0);assert.equal(calls.at(-1).behavior,'auto');viewport.dispatchEvent(new s.w.KeyboardEvent('keydown',{key:'End',bubbles:true,cancelable:true}));assert.equal(viewport.scrollLeft,680);assert.equal(s.d.querySelector('[data-gallery-next]').disabled,true);viewport.dispatchEvent(new s.w.KeyboardEvent('keydown',{key:'Home',bubbles:true,cancelable:true}));assert.equal(viewport.scrollLeft,0);assert.equal(s.scheduled,0);assert.deepEqual(s.failures,[]);s.dom.window.close();
});
test('Every category filters correctly, updates accessible counts, and keeps the URL shareable',()=>{
 const s=setup('projects.html');const expected={all:13,healthcare:2,vision:7,generative:2,distributed:3,sustainability:2,cloud:3,machinelearning:1,data:2};for(const[id,count]of Object.entries(expected)){s.d.querySelector('[data-filter="'+id+'"]').click();assert.equal(s.d.querySelectorAll('[data-project]:not([hidden])').length,count,id);assert.equal(s.d.querySelector('[data-results-count]').textContent,count+(count===1?' project':' projects'));assert.equal(s.d.querySelector('[data-filter="'+id+'"]').getAttribute('aria-pressed'),'true');assert.equal(new URL(s.w.location).searchParams.get('filter'),id==='all'?null:id);}assert.deepEqual(s.failures,[]);s.dom.window.close();
});
test('Project search combines with filters, handles empty results, and clears predictably',()=>{
 const s=setup('projects.html');const search=s.d.querySelector('#project-search');search.value='LoRA';search.dispatchEvent(new s.w.Event('input'));assert.equal(s.d.querySelector('[data-results-count]').textContent,'1 project');assert.equal(s.d.querySelector('[data-project]:not([hidden])').dataset.project,'summarization');s.d.querySelector('[data-filter="healthcare"]').click();assert.equal(s.d.querySelector('[data-results-count]').textContent,'0 projects');assert.equal(s.d.querySelector('[data-empty]').hidden,false);s.d.querySelector('[data-clear-filters]').click();assert.equal(search.value,'');assert.equal(s.d.querySelectorAll('[data-project]:not([hidden])').length,13);assert.equal(s.d.querySelector('[data-empty]').hidden,true);assert.equal(s.d.activeElement,search);assert.equal(new URL(s.w.location).search,'');assert.deepEqual(s.failures,[]);s.dom.window.close();
});
test('Direct project filter links restore their state; invalid categories fail safely',()=>{
 const s=setup('projects.html',{url:'https://portfolio.example/projects.html?filter=healthcare&q=dose'});assert.equal(s.d.querySelector('[data-filter="healthcare"]').getAttribute('aria-pressed'),'true');assert.equal(s.d.querySelector('[data-results-count]').textContent,'1 project');s.dom.window.close();const invalid=setup('projects.html',{url:'https://portfolio.example/projects.html?filter=unlisted'});assert.equal(invalid.d.querySelectorAll('[data-project]:not([hidden])').length,13);invalid.dom.window.close();
});
test('All detail pages contain nine technical sections, complete metadata, and no empty fake links',()=>{
 for(const p of projectData){const dom=new JSDOM(read('work/'+p.id+'.html'));const d=dom.window.document;assert.equal(d.querySelectorAll('.project-detail-content>section').length,9);assert.equal(d.querySelector('h1').textContent,p.title);assert.ok(d.querySelector('script[type="application/ld+json"]'));for(const a of d.querySelectorAll('a'))assert.ok(a.getAttribute('href')&&a.getAttribute('href')!=='#');if(!p.repository)assert.ok(d.querySelector('#links a[href^="../contact.html?subject="]'));dom.window.close();}
});
test('Résumé print control invokes the browser print action and uses the confirmed Ph.D. date',()=>{
 const s=setup('resume.html');let printed=0;s.w.print=()=>printed++;s.d.querySelector('[data-print]').click();assert.equal(printed,1);assert.ok(s.d.querySelector('.resume-sheet').textContent.includes('August 2025'));assert.ok(s.d.querySelector('.resume-sheet').textContent.includes('Critical Materials Crossroads'));assert.ok(s.d.querySelector('.resume-sheet').textContent.includes('Children’s Mercy'));s.dom.window.close();
});
test('Styles parse and the page remains readable without animation APIs or JavaScript',()=>{
 const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));const dom=new JSDOM('<style>'+read('styles.css')+'</style>',{virtualConsole:vc});assert.deepEqual(errors,[]);dom.window.close();const s=setup('about.html',{reduced:true});assert.ok(!s.d.documentElement.classList.contains('motion-ready'));assert.ok(s.d.querySelector('#bio').textContent.includes('Computer Science and Engineering'));assert.deepEqual(s.failures,[]);s.dom.window.close();const raw=new JSDOM(read('index.html'));assert.equal(raw.window.document.querySelectorAll('.research-card').length,3);assert.equal(raw.window.document.querySelectorAll('.main-nav a').length,6);raw.window.close();
});

test('Research page omits Publications and every public project links to real resources',()=>{const research=new JSDOM(read('research.html')).window.document;assert.equal(research.querySelector('#publications'),null);assert.ok(!research.body.textContent.includes('Publication citations'));assert.ok(!research.querySelector('.section-links').textContent.includes('Publications'));for(const id of ['smartphone-assessment','summarization','smartphone-dataset-lab','smart-image-scraper','mushroom-classification']){const p=projectData.find(p=>p.id===id);assert.ok(p.repository?.startsWith('https://github.com/rafin3007/'));}const summary=new JSDOM(read('work/summarization.html')).window.document;assert.ok(summary.querySelector('.evaluation-figure img'));assert.ok(summary.querySelector('#links').textContent.includes('Recorded project demonstration'));});
