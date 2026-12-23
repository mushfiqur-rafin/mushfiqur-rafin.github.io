const palette={deep:'#1C5D63',teal:'#4B9AA0',slate:'#788585',gray:'#D0D7D9',white:'#FFFFFF'};
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;');
const text=(x,y,value,size=22,fill=palette.deep,extra='')=>`<text x="${x}" y="${y}" ${extra.includes('font-family=')?'':'font-family="Arial,sans-serif"'} font-size="${size}" fill="${fill}" ${extra}>${escape(value)}</text>`;
const box=(x,y,w,h,fill=palette.white,stroke=palette.gray,radius=18)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const line=(d,color=palette.teal,width=3)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

export function ewasteCoverSvg(compact=false,research=false){
  const {deep,teal,slate,gray,white}=palette;
  const title=research?'Sustainable AI & Critical Materials':'AI-Based E-Waste Classification & Component Valuation';
  const heading=research?`${text(55,152,'Sustainable AI',57,deep,'font-family="Georgia,serif"')}${text(55,216,'& Critical Materials',57,deep,'font-family="Georgia,serif"')}`:`${text(55,174,'E-waste AI',91,deep,'font-family="Georgia,serif" letter-spacing="-3"')}${text(59,219,'Classification & component valuation',27)}`;
  const references=[{y:404,label:'Component library',detail:'Families & construction'},{y:472,label:'Material content',detail:'Reference information'},{y:540,label:'Price references',detail:'Parts · scrap · metals'}];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" role="img" aria-labelledby="ewaste-title ewaste-desc"><title id="ewaste-title">${escape(title)}</title><desc id="ewaste-desc">Conceptual project workflow: a device image supports AI recognition, which provides context for component-library, material-content, and price-reference information used in e-waste valuation.</desc><defs><filter id="paper-shadow" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="9" stdDeviation="14" flood-color="${deep}" flood-opacity=".08"/></filter></defs>
  <rect width="1200" height="760" fill="${white}"/><circle cx="597" cy="437" r="230" fill="${teal}" opacity=".055"/><circle cx="597" cy="437" r="199" fill="none" stroke="${gray}"/>
  <rect x="56" y="46" width="188" height="31" rx="15.5" fill="${gray}" fill-opacity=".55"/>${text(74,67,research?'Research focus':'Sustainable AI',16)}${heading}
  ${line('M299 436H434',teal,4)}${line('M746 436H856',teal,4)}<circle cx="366" cy="436" r="6" fill="${deep}"/><circle cx="800" cy="436" r="6" fill="${deep}"/>
  <g filter="url(#paper-shadow)">${box(56,337,243,196,white,gray,22)}</g>
  ${box(146,356,62,87,gray,'none',10)}${line('M158 374h38v48h-38z',deep,2)}${box(169,385,17,17,deep,'none',3)}${line('M177 378v6m0 19v7m-15-17h6m19 0h6',teal,2)}<circle cx="177" cy="433" r="3" fill="${deep}"/>
  ${text(88,480,'Device image',29)}${text(91,511,'Visual recognition input',17)}
  ${box(434,310,312,259,deep,deep,27)}<circle cx="590" cy="391" r="47" fill="${white}" opacity=".12"/>
  ${line('M567 378v-13h14m18 0h14v13m0 20v14h-14m-18 0h-14v-14',white,2.5)}${box(580,379,21,21,white,'none',4)}${line('M590 372v6m0 23v6m-17-17h6m23 0h6',white,2)}
  ${text(485,485,'AI recognition',31,white)}${text(481,518,'Device / model context',20,white)}
  ${box(475,258,230,34,gray,'none',17)}${text(493,281,'Classification context',18)}
  <g filter="url(#paper-shadow)">${box(856,267,288,368,white,gray,22)}</g>
  ${text(884,314,'Component',31)}${text(884,352,'valuation',31)}${text(885,379,'Reference-based support',17)}
  ${references.map(reference=>`${box(879,reference.y,242,compact?48:57,gray,'none',10)}${line(`M894 ${reference.y+15}h14m-14 7h14m-14 7h9`,deep,1.8)}${text(920,reference.y+(compact?30:24),reference.label,compact?20:19)}${compact?'':text(920,reference.y+45,reference.detail,14)}`).join('')}
  ${text(59,674,'Recognition',20)}${text(253,674,'Component references',20)}${text(572,674,'Valuation support',20)}
  ${line('M59 696H1141',gray,1)}${text(59,728,'Conceptual project visualization · reference-based estimates',16)}
  </svg>`;
}
