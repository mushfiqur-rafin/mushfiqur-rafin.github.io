const colors={deep:'#1C5D63',teal:'#4B9AA0',slate:'#788585',gray:'#D0D7D9',white:'#FFFFFF'};
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;');
const text=(x,y,value,size=22,fill=colors.deep,extra='')=>`<text x="${x}" y="${y}" ${extra.includes('font-family=')?'':'font-family="Arial,sans-serif"'} font-size="${size}" fill="${fill}" ${extra}>${escape(value)}</text>`;
const rect=(x,y,w,h,fill=colors.white,stroke=colors.gray,rx=18)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const path=(d,color=colors.teal,width=3,dash='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const imageIcon=(x,y)=>`${rect(x,y,78,58,colors.gray,'none',10)}${path(`M${x+12} ${y+45}l17-18 14 13 12-20 14 25`,colors.deep,2.5)}<circle cx="${x+24}" cy="${y+16}" r="5" fill="${colors.teal}"/>`;
const serverIcon=(x,y,color=colors.deep)=>`${path(`M${x} ${y}h24v12h-24zM${x} ${y+20}h24v12h-24z`,color,2)}<circle cx="${x+6}" cy="${y+6}" r="1.8" fill="${color}"/><circle cx="${x+6}" cy="${y+26}" r="1.8" fill="${color}"/>`;
const svgStart=(width,height,title,description)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="sair-title sair-desc"><title id="sair-title">${escape(title)}</title><desc id="sair-desc">${escape(description)}</desc><defs><filter id="paper-shadow" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="9" stdDeviation="14" flood-color="${colors.deep}" flood-opacity=".08"/></filter></defs>`;

export function sairCoverSvg(compact=false,research=false){
  const {deep,teal,slate,gray,white}=colors;
  const workers=[{y:266,title:'Lightweight',model:'MobileNetV2'},{y:402,title:'Balanced',model:'ResNet50'},{y:538,title:'High-accuracy',model:'EfficientNet-B4'}];
  const heading=research?`${text(56,151,'Distributed &',57,deep,'font-family="Georgia,serif"')}${text(56,215,'Adaptive AI',57,deep,'font-family="Georgia,serif"')}`:`${text(55,177,'SAIR',104,deep,'font-family="Georgia,serif" font-weight="400" letter-spacing="-5"')}${text(59,220,'Smart Adaptive Inference Routing',27)}`;
  return `${svgStart(1200,760,research?'Distributed & Adaptive AI — SAIR':'SAIR — Smart Adaptive Inference Routing','An image enters a complexity-aware adaptive router, which selects a lightweight, balanced, or high-accuracy model worker using worker state and client preferences.')}<rect width="1200" height="760" fill="${white}"/><circle cx="601" cy="424" r="237" fill="${teal}" opacity=".055"/><circle cx="601" cy="424" r="203" fill="none" stroke="${gray}" stroke-width="1"/>
  <rect x="56" y="46" width="168" height="31" rx="15.5" fill="${gray}" fill-opacity=".55"/>${text(74,67,research?'SAIR prototype':'Distributed AI',16)}
  ${heading}
  ${path('M298 433H435',teal,4)}${path('M725 431C797 431 792 323 860 323',teal,3)}${path('M725 445H860',deep,4)}${path('M725 459C797 459 792 595 860 595',teal,3)}
  <circle cx="361" cy="433" r="6" fill="${deep}"/><circle cx="797" cy="445" r="6" fill="${deep}"/>
  <g filter="url(#paper-shadow)">${rect(57,341,241,184,white,gray,22)}</g>${imageIcon(139,366)}${text(92,464,'Image input',29)}${text(93,496,'Size · edges · texture',17,deep)}
  ${rect(436,310,289,254,deep,deep,27)}<circle cx="580" cy="392" r="47" fill="${white}" opacity=".12"/>${path('M557 391h21m-9-16 13 16-13 16m12-16h24',white,3)}<circle cx="604" cy="391" r="5" fill="${white}"/>
  ${text(466,483,'Adaptive router',30,white)}${text(463,516,'Complexity + worker state',18,white)}
  ${rect(468,256,223,34,gray,'none',17)}${text(493,279,'Client preference',18)}
  ${workers.map(worker=>`<g filter="url(#paper-shadow)">${rect(860,worker.y,284,114,white,gray,18)}</g>${serverIcon(882,worker.y+32)}${text(926,worker.y+46,worker.title,compact?27:26)}${compact?'':text(926,worker.y+79,worker.model,20,deep)}${compact?path(`M927 ${worker.y+74}h125`,teal,3):''}`).join('')}
  ${text(59,671,'Complexity',20)}${text(229,671,'Load & latency',20)}${text(453,671,'Queue state',20)}${text(636,671,'Client preference',20)}
  ${path('M59 695H1141',gray,1)}${text(59,727,'Source-based architecture visualization',16,deep)}</svg>`;
}

export function sairArchitectureSvg(){
  const {deep,teal,slate,gray,white}=colors;
  const workers=[{y:250,title:'Lightweight',model:'MobileNetV2'},{y:397,title:'Balanced',model:'ResNet50'},{y:544,title:'High-accuracy',model:'EfficientNet-B4'}];
  return `${svgStart(1280,890,'SAIR system architecture','Client requests pass through NGINX to FastAPI. Image features and a Redis cache lookup precede complexity estimation and preference-aware worker scoring. Three model-worker tiers provide inference. Worker health is monitored and request telemetry is logged to MongoDB.')}<rect width="1280" height="890" fill="${white}"/>
  ${text(49,74,'How an image finds its worker',43,deep,'font-family="Georgia,serif"')}${text(51,115,'SAIR · implementation architecture',21,deep)}
  ${rect(49,331,230,179,white,gray,21)}${imageIcon(74,356)}${text(73,452,'Client request',28)}${text(73,485,'NGINX gateway',19)}${path('M279 419H368',teal,4)}
  ${rect(369,211,404,412,white,gray,25)}<path d="M394 211h354a25 25 0 0 1 25 25v62H369v-62a25 25 0 0 1 25-25Z" fill="${deep}"/>${text(394,251,'SAIR coordinator',31,white)}${text(395,281,'FastAPI · adaptive routing',18,white)}
  ${path('M405 331V571',gray,3)}
  ${[{y:344,title:'Image features',sub:'Size, resolution, edges, texture'},{y:418,title:'Cache lookup',sub:'Reuse a stored result on a hit'},{y:492,title:'Complexity estimate',sub:'Scaled features + logistic regression'},{y:566,title:'Worker scoring',sub:'Capability, CPU, latency, queue'}].map(step=>`<circle cx="405" cy="${step.y-7}" r="6" fill="${teal}"/>${text(426,step.y,step.title,24)}${text(427,step.y+27,step.sub,17,deep)}`).join('')}
  ${rect(409,145,324,39,gray,'none',19)}${text(430,171,'Speed · Balanced · Accuracy',20)}${path('M571 184V208',slate,1.8,'4 5')}
  ${path('M773 557C822 557 814 308 869 308',teal,2.5)}${path('M773 557C825 557 819 455 869 455',teal,2.5)}${path('M773 557C826 557 819 602 869 602',teal,2.5)}
  ${workers.map(worker=>`${rect(869,worker.y,357,116,white,gray,18)}${serverIcon(895,worker.y+38)}${text(942,worker.y+47,worker.title,27)}${text(943,worker.y+82,worker.model,22)}`).join('')}
  ${text(880,215,'Model worker tiers',20)}
  ${path('M400 623V676',teal,2,'5 6')}${path('M571 623V676',teal,2,'5 6')}${path('M1048 660V676',teal,2,'5 6')}
  ${rect(291,677,219,108,gray,'none',16)}${text(318,715,'Redis cache',24)}${text(318,746,'Stored predictions',17)}
  ${rect(529,677,272,108,gray,'none',16)}${text(553,715,'MongoDB logs',24)}${text(553,746,'Requests & telemetry',17)}
  ${rect(881,677,345,108,gray,'none',16)}${text(906,715,'Worker health monitor',24)}${text(907,746,'Health · CPU · latency · queue',17)}
  ${path('M881 764H833V603H773',slate,1.8,'5 6')}${text(54,838,'Architecture illustration from the supplied project source. Cache hits can bypass worker inference.',17,deep)}
  ${text(54,867,'Model tiers are implementation roles; no latency or accuracy benchmark is depicted.',16,deep)}</svg>`;
}
