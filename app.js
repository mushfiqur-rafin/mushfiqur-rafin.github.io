'use strict';

const projects = {
  ipsr: {number:'01', category:'Robotics / Computer vision', title:'Industrial Product Sorting Robot', summary:'An AI-enabled robotic system that recognizes, classifies, and sorts industrial products automatically.', approach:'This project combines computer vision with robotics to connect image-based recognition to physical sorting. Recognition accuracy improved as more training data was added, illustrating the role of data in making an applied system more capable.', flow:['Visual input','Recognize & classify','Robotic sorting'], tags:['Computer vision','Robotics','Image classification']},
  smartphone: {number:'02', category:'Applied AI / Sustainability', title:'Smartphone Detection & Condition Assessment', summary:'An image-based pipeline for identifying smartphone models and assessing their visible condition.', approach:'A live-camera Streamlit interface brings image analysis into an interactive workflow. The pipeline combines visual condition assessment with specification-driven analysis, connecting device recognition with a clearer understanding of the device itself.', flow:['Camera input','Identify device','Assess condition'], tags:['Streamlit','Image analysis','Model identification','Product specifications']},
  tracking: {number:'03', category:'Real-time perception', title:'Object Detection & Multi-Object Tracking', summary:'Real-time pedestrian detection and tracking across successive video frames.', approach:'Faster R-CNN detects pedestrians while DeepSORT associates detections across frames. Together, detection and multi-object tracking allow the system to follow multiple people through a video sequence.', flow:['Video frames','Faster R-CNN','DeepSORT tracking'], tags:['Faster R-CNN','DeepSORT','Object detection','Multi-object tracking']},
  edge: {number:'04', category:'Edge / Cloud computing', title:'Adaptive Edge–Cloud AI', summary:'An exploration of uncertainty-aware inference offloading between edge and cloud resources.', approach:'This work explores the trade-offs between latency and accuracy under different quality-of-service constraints. Uncertainty helps inform when an inference workload should remain at the edge and when cloud resources may be more appropriate.', flow:['Inference request','Assess constraints','Edge / cloud'], tags:['Edge–cloud AI','Uncertainty awareness','Quality of service','Adaptive offloading']},
  sair: {number:'05', category:'Distributed intelligence', title:'SAIR / Smart Adaptive Inference Routing', summary:'A distributed AI framework that routes inference workloads across heterogeneous servers.', approach:'SAIR considers server load and latency when routing inference work. The framework explores adaptive workload placement across servers with different capabilities, connecting distributed computing with practical AI execution.', flow:['Inference workload','Load & latency','Route to server'], tags:['Distributed inference','Heterogeneous servers','Adaptive routing','Latency']},
  rag: {number:'06', category:'Generative AI / Evaluation', title:'Faithfulness-Aware LLM Summarization', summary:'A retrieval-augmented summarization pipeline with automated faithfulness evaluation and benchmarking.', approach:'Retrieval-augmented generation connects summarization to source material. Automated evaluation and benchmarking examine whether generated summaries remain faithful to that material, making evaluation part of the pipeline.', flow:['Retrieve context','Generate summary','Evaluate faithfulness'], tags:['LLMs','RAG','Summarization','Faithfulness evaluation','Benchmarking']},
  spam: {number:'07', category:'Machine learning / Cloud', title:'Cloud-Based Spam / Ham Detection', summary:'A scalable classification platform combining traditional machine learning, LLM components, and cloud infrastructure.', approach:'The platform brings classification methods and cloud infrastructure together to distinguish spam from legitimate messages. The project explores the combination of traditional machine learning with language-model components in a cloud-based system.', flow:['Message input','ML / LLM classification','Spam / ham'], tags:['Machine learning','LLMs','Cloud computing','Classification']}
};

const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu(){mobileNav.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')==='true';mobileNav.hidden=open;menuToggle.setAttribute('aria-expanded',String(!open));menuToggle.setAttribute('aria-label',open?'Open navigation':'Close navigation');});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.matchMedia('(min-width:621px)').addEventListener('change',e=>{if(e.matches)closeMenu();});

const filterButtons=[...document.querySelectorAll('[data-filter]')];
const projectRows=[...document.querySelectorAll('.project-row')];
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filterButtons.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  let count=0;projectRows.forEach(row=>{const show=filter==='all'||row.dataset.category===filter;row.hidden=!show;if(show)count++;});
  document.querySelector('#project-count').textContent=`${count} ${count===1?'project':'projects'}`;
}));

const dialog=document.querySelector('#project-dialog');
let projectTrigger;
projectRows.forEach(button=>button.addEventListener('click',()=>{
  const project=projects[button.dataset.project];projectTrigger=button;
  document.querySelector('#dialog-category').textContent=project.category;
  document.querySelector('#dialog-index').textContent=`PROJECT / ${project.number}`;
  document.querySelector('#dialog-title').textContent=project.title;
  document.querySelector('#dialog-summary').textContent=project.summary;
  document.querySelector('#dialog-approach').textContent=project.approach;
  const tags=document.querySelector('#dialog-tags');tags.replaceChildren(...project.tags.map(t=>{const el=document.createElement('span');el.textContent=t;return el;}));
  const flow=document.querySelector('#dialog-flow');flow.replaceChildren();project.flow.forEach((t,i)=>{if(i){const arrow=document.createElement('i');arrow.textContent='→';arrow.setAttribute('aria-hidden','true');flow.append(arrow);}const step=document.createElement('span');step.textContent=t;flow.append(step);});
  document.querySelector('#dialog-contact').href=`mailto:mrafin@umkc.edu?subject=${encodeURIComponent('Let’s talk about '+project.title)}`;
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('dialog-open');
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');projectTrigger?.focus({preventScroll:true});});

document.querySelector('#year').textContent=new Date().getFullYear();
let copyTimer;
document.querySelector('#copy-email').addEventListener('click',async()=>{
  const status=document.querySelector('#copy-status');clearTimeout(copyTimer);
  try{await navigator.clipboard.writeText('mrafin@umkc.edu');status.textContent='Email address copied.';}
  catch{status.textContent='Email: mrafin@umkc.edu — select the address to copy it.';}
  copyTimer=setTimeout(()=>{status.textContent='';},6000);
});

// An abstract, procedural field. This visual represents research themes, not model output.
const canvas=document.querySelector('#research-field');
const ctx=canvas.getContext('2d');
if(ctx){
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduced.matches, visible=true, mode=0, morph=0, width=500,height=375,clock=0,last=0,raf=0;
  let pointer={x:0,y:0},smoothPointer={x:0,y:0};
  const n=360, gold=Math.PI*(3-Math.sqrt(5));
  const particles=Array.from({length:n},(_,i)=>{
    const y=1-(i/(n-1))*2,r=Math.sqrt(1-y*y),theta=gold*i;
    const sphere={x:Math.cos(theta)*r,y,z:Math.sin(theta)*r};
    const angle=(i/n)*Math.PI*2*6;
    const ring={x:(.79+.23*Math.cos(angle*3))*Math.cos(angle),y:.38*Math.sin(angle*3),z:(.79+.23*Math.cos(angle*3))*Math.sin(angle)};
    const cluster=i%3,a=(i/n)*Math.PI*2*12,cy=[-.38,.36,.05][cluster],cx=[-.65,.63,0][cluster],cz=[.05,.05,-.5][cluster];
    const network={x:cx+sphere.x*.38,y:cy+sphere.y*.38,z:cz+sphere.z*.38};
    return {states:[sphere,ring,network],x:sphere.x,y:sphere.y,z:sphere.z,accent:i%17===0||i%23===0,size:i%11===0?1.6:.85};
  });
  function resize(){const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(paused)render(0);}
  function render(t){
    raf=0;const delta=last?Math.min((t-last)/1000,.05):.016;last=t;if(!paused)clock+=delta;
    smoothPointer.x+=(pointer.x-smoothPointer.x)*.06;smoothPointer.y+=(pointer.y-smoothPointer.y)*.06;
    ctx.clearRect(0,0,width,height);const size=Math.min(width*.34,height*.38),cx=width*.5,cy=height*.49;
    const glow=ctx.createRadialGradient(cx,cy,5,cx,cy,size*1.5);glow.addColorStop(0,'rgba(117,136,86,0.075)');glow.addColorStop(1,'rgba(117,136,86,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    // A quiet reference grid and orbital path frame the adaptive field.
    ctx.strokeStyle='rgba(141,153,120,0.07)';ctx.lineWidth=.7;
    for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(cx-size*1.25,cy+i*size*.5);ctx.lineTo(cx+size*1.25,cy+i*size*.5);ctx.stroke();ctx.beginPath();ctx.moveTo(cx+i*size*.5,cy-size*1.2);ctx.lineTo(cx+i*size*.5,cy+size*1.2);ctx.stroke();}
    ctx.save();ctx.translate(cx,cy);ctx.rotate(-.38);ctx.beginPath();ctx.ellipse(0,0,size*1.37,size*.48,0,0,Math.PI*2);ctx.strokeStyle='rgba(139,154,112,0.24)';ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,size*1.48,size*.55,0,.25,2.5);ctx.strokeStyle='rgba(242,120,75,0.4)';ctx.stroke();ctx.restore();
    const angle=clock*.12+smoothPointer.x*.25,tilt=-.18+smoothPointer.y*.15;let moving=false;
    const projected=particles.map(p=>{const target=p.states[mode];const ease=paused?.18:.045;p.x+=(target.x-p.x)*ease;p.y+=(target.y-p.y)*ease;p.z+=(target.z-p.z)*ease;if(Math.abs(target.x-p.x)+Math.abs(target.y-p.y)+Math.abs(target.z-p.z)>.002)moving=true;const x=p.x*Math.cos(angle)+p.z*Math.sin(angle),z=-p.x*Math.sin(angle)+p.z*Math.cos(angle),y=p.y*Math.cos(tilt)-z*Math.sin(tilt),zz=p.y*Math.sin(tilt)+z*Math.cos(tilt);const perspective=3.5/(3.5-zz*.55);return {x:cx+x*size*perspective,y:cy+y*size*perspective,z:zz,accent:p.accent,size:p.size};});
    for(let i=0;i<n;i++){const p=projected[i];for(let j=i+1;j<n;j++){const q=projected[j];const distance=Math.hypot(p.x-q.x,p.y-q.y);if(distance<size*.18&&Math.abs(p.z-q.z)<.3){const depth=(p.z+q.z+2)/4;ctx.strokeStyle=`rgba(155,172,128,${(.07+depth*.12)*(1-distance/(size*.18))})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}}
    projected.sort((a,b)=>a.z-b.z).forEach(p=>{const alpha=.23+(p.z+1)*.3;ctx.fillStyle=p.accent?`rgba(242,120,75,${Math.min(1,alpha+.2)})`:`rgba(181,194,156,${alpha})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size*(.8+(p.z+1)*.25),0,Math.PI*2);ctx.fill();if(p.accent&&p.z>.3){ctx.strokeStyle='rgba(242,120,75,.18)';ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);ctx.stroke();}});
    if(visible&&(!paused||moving))raf=requestAnimationFrame(render);
  }
  function start(){if(!raf&&visible){last=0;raf=requestAnimationFrame(render);}}
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};if(!paused)start();});
  canvas.addEventListener('pointerleave',()=>{pointer={x:0,y:0};});
  const captions=[['See the possibility.','Perception turns pixels into understanding.'],['Adapt to the question.','Intelligence responds to changing constraints.'],['Connect the intelligence.','Good systems bring capabilities together.']];
  document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{mode=Number(button.dataset.mode);document.querySelectorAll('[data-mode]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});document.querySelector('#field-number').textContent=String(mode+1).padStart(2,'0');document.querySelector('#field-title').textContent=captions[mode][0];document.querySelector('#field-description').textContent=captions[mode][1];start();}));
  const motionButton=document.querySelector('.motion-toggle');
  function syncMotion(){motionButton.setAttribute('aria-label',paused?'Play animation':'Pause animation');motionButton.title=paused?'Play animation':'Pause animation';motionButton.firstElementChild.textContent=paused?'▷':'Ⅱ';}
  motionButton.addEventListener('click',()=>{paused=!paused;syncMotion();start();});
  reduced.addEventListener('change',e=>{paused=e.matches;syncMotion();start();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else start();});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else if(raf){cancelAnimationFrame(raf);raf=0;}},{threshold:0}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);syncMotion();resize();start();
}
