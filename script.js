/* Macro Atlas : application statique et hors ligne. */
(()=>{'use strict';
const DATA=(window.COURS_DATA||[]).slice().sort((a,b)=>{const x=a.id.split('.').map(Number),y=b.id.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]??-1)-(y[i]??-1);if(d)return d}return 0});
const GLOSSARY=window.COURS_GLOSSARY||[];
const BY_ID=Object.fromEntries(DATA.map(p=>[p.id,p]));
const CHAPTERS=DATA.filter(p=>p.type==='chapter');
const POINTS=DATA.filter(p=>p.type==='point');
const ALL_SECTIONS=DATA.filter(p=>p.type==='section');
const MAIN=document.querySelector('#main'),NAV=document.querySelector('#chapter-nav');
const NAMES={home:'Sommaire',graphs:'Laboratoire de graphiques',glossary:'Lexique des variables',review:'Cartes de révision',exam:'Entraînement type examen'};
const THEMES_KEY='macro-atlas-theme-v1',PROGRESS_KEY='macro-atlas-mastered-v1';
const SIDEBAR_KEY='macro-atlas-sidebar-collapsed-v4';
let completed=new Set(readStore(PROGRESS_KEY,[]));let glossaryLimit=48,searchTerm='',glossaryFilter='',glossaryChapter='all',reviewIndex=0,reviewShow=false;
let current='home';
// The user, not the active route, decides which groups stay expanded.
const expandedChapters=new Set(),expandedSections=new Set();
let navigationInitialized=false;
function activeNavIds(){
 const m=current.match(/^(?:chapter|point):(\d+)(?:\.(\d+))?/);
 return m?{chapter:m[1],section:m[2]?m[1]+'.'+m[2]:null}:null;
}
function initialiseNavigation(){
 if(navigationInitialized)return;
 navigationInitialized=true;
 const focus=activeNavIds();
 if(focus){expandedChapters.add(focus.chapter);if(focus.section)expandedSections.add(focus.section)}
}

function readStore(key,fallback){try{let raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}}
function store(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch(e){}}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
/* ---------- Mise en forme du texte : mini-markdown + notation mathématique ---------- */
const GREEK='α-ωΑ-Ω';
const GK={α:'alpha',β:'beta',γ:'gamma',δ:'delta',ε:'varepsilon',ζ:'zeta',η:'eta',θ:'theta',ι:'iota',κ:'kappa',λ:'lambda',μ:'mu',ν:'nu',ξ:'xi',π:'pi',ρ:'rho',σ:'sigma',τ:'tau',υ:'upsilon',φ:'phi',χ:'chi',ψ:'psi',ω:'omega',Γ:'Gamma',Δ:'Delta',Θ:'Theta',Λ:'Lambda',Ξ:'Xi',Π:'Pi',Σ:'Sigma',Φ:'Phi',Ψ:'Psi',Ω:'Omega'};
const BASE='(?:[∆])?(?:[A-Za-z'+GREEK+'][\\u0303\\u0302\\u0304]?|[ỹî])';
const WORD='[A-Za-z]{2,4}[\\u0303]?(?=[_^\'′])';
const SCRIPT='(?:_(?:\\{[^}]*\\}|max|min|[A-Z]{2,4}(?![a-z])|[A-Za-z0-9∞'+GREEK+'][\\u0303]?)|\\^[−\\-]?(?:\\{[^}]*\\}|\\([^()]*\\)|[A-Za-z0-9*∞'+GREEK+'])|\\*(?!\\*)|[\'′](?=[_\\s.,;:)\\]|·×=+\\-−/^]|$))';
const ATOM_RE=new RegExp('(^|[^A-Za-z\\u00C0-\\u00FF'+GREEK+'\\\\_^{])((?:(?:['+GREEK+']{0,2}'+BASE+'|d(?=[A-Za-z][*_^\\\'′])'+BASE+'|'+WORD+')(?:'+SCRIPT+')+)+)','g');
const PAREN_POW_RE=/(\((?:[^()]|\([^()]*\))*\))\^(\{[^}]*\}|\([^()]*\)|[−-]?\d+)/g;
const POW_RE=/(^|[^0-9A-Za-z,.])(\d+(?:[,.]\d+)?)\^(\{[^}]*\}|\d+)/g;
const SUPU={'ᵃ':'a','ᵉ':'e','ᵈ':'d','ˢ':'s','ʳ':'r','⁰':'0','¹':'1','²':'2','⁷':'7'},SUBU={'ₜ':'t','ₙ':'n','₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₊':'+','₋':'-'};
const UNI_RE=/([A-Za-z\u0370-\u03FF\u0303′])([ᵃᵉᵈˢʳ⁰¹²⁷]+)?([ₜₙ₀-₄₊₋]+)?/g;
const MATH_SPLIT=/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/;
function normUni(s){return s.replace(UNI_RE,(m,b,sup,sub)=>{
 if(!sup&&!sub)return m;let r=b;
 if(sup){const x=[...sup].map(c=>SUPU[c]).join('');r+='^'+(x.length>1?'{'+x+'}':x)}
 if(sub){const x=[...sub].map(c=>SUBU[c]).join('');r+='_'+(x.length>1?'{'+x+'}':x)}
 return r})}
function toTex(t){
 t=t.replace(/_([A-Za-z])\u0303/g,'_{\\tilde{$1}}');
 t=t.replace(/\*\^\{/g,'^{\u0001').replace(/\^\*/g,'^{\u0001}').replace(/\*/g,'^{\u0001}');
 t=t.replace(/\^([−-]?)\(([^()]*)\)/g,'^{$1($2)}');
 t=t.replace(/([A-Za-z])\u0303/g,'\\tilde{$1}').replace(/([A-Za-z])\u0302/g,'\\hat{$1}').replace(/([A-Za-z])\u0304/g,'\\bar{$1}').replace(/ỹ/g,'\\tilde{y}').replace(/î/g,'\\hat{\\imath}').replace(/∞/g,'\\infty');
 t=t.replace(/[∆]/g,'Δ').replace(/[α-ωΑ-Ω]/g,c=>GK[c]?'\\'+GK[c]+' ':c);
 t=t.replace(/^([A-Za-z]{2,4})(?=[_^'′])/,'\\mathrm{$1}');
 t=t.replace(/_([A-Z]{2,4}|max|min)(?![A-Za-z])/g,'_{\\mathrm{$1}}').replace(/_(\d{2,})/g,'_{$1}');
 t=t.replace(/_\{([A-Z]{2,}|[a-z]{3,})\}/g,'_{\\mathrm{$1}}');
 t=t.replace(/′/g,"'").replace(/−/g,'-');
 /* k̃*^α ou k̃*′ : on fusionne les exposants (sinon MathJax affiche « double exponent ») */
 for(let k=0;k<3;k++)t=t.replace(/\^\{([^{}]*)\}\^(?:\{([^{}]*)\}|(\\[A-Za-z]+ ?|[A-Za-z0-9]))/g,(m,a,b,c)=>'^{'+a+(b!==undefined?b:c)+'}');
 t=t.replace(/\^\{([^{}]*)\}'+/g,(m,a)=>'^{'+a+'\\prime'.repeat(m.length-a.length-3)+'}');
 return t.replace(/\u0001/g,'*');
}
function plainToTex(g){
 g=g.replace(ATOM_RE,(m,pre,tok)=>pre+toTex(tok));
 return g.replace(/×/g,'\\times ').replace(/·/g,'\\cdot ').replace(/−/g,'-').replace(/,/g,'{,}').replace(/[α-ωΑ-Ω]/g,c=>GK[c]?'\\'+GK[c]+' ':c);
}
function mapText(s,fn){return s.split(MATH_SPLIT).map((seg,i)=>i%2?seg:fn(seg)).join('')}
function pretty(s){
 let t=String(s??'');
 t=mapText(t,seg=>normUni(seg));
 t=mapText(t,seg=>seg.replace(PAREN_POW_RE,(m,a,b)=>{
  const e=b.replace(/^\{|\}$/g,'');
  return '\\('+plainToTex(a)+'^{'+plainToTex(e)+'}\\)';
 }));
 t=mapText(t,seg=>seg.replace(ATOM_RE,(m,pre,tok)=>pre+'\\('+toTex(tok)+'\\)'));
 t=mapText(t,seg=>seg
  .replace(POW_RE,(m,pre,a,b)=>pre+'\\('+plainToTex(a)+'^{'+plainToTex(b.replace(/^\{|\}$/g,''))+'}\\)'));
 return mapText(t,seg=>seg.replace(/([A-Za-z])\u0303/g,'\\(\\tilde{$1}\\)').replace(/ỹ/g,'\\(\\tilde{y}\\)'));
}
function mdInline(s){
 const keep=[];
 s=String(s??'').replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,m=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0002'});
 s=esc(s);
 s=s.replace(/\*\*([^*][\s\S]*?)\*\*/g,'<strong>$1</strong>');
 s=s.replace(/(^|[\s(«“;>—:,])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?=$|[\s.,;:!?)»”&<—])/g,'$1<em>$2</em>');
 return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>esc(keep[+i]));
}
function rich(s){return mdInline(pretty(s))}
function mdTable(rows){
 const cells=r=>r.trim().replace(/^\|/,'').replace(/\|\s*$/,'').split('|').map(c=>c.trim());
 let head=null,body=rows.slice();
 if(rows.length>1&&/^[\s|:\-]+$/.test(rows[1])){head=cells(rows[0]);body=rows.slice(2)}
 const longCell=rows.some(r=>cells(r).some(c=>c.replace(/\\\(.*?\\\)/g,'xx').length>26));
 return '<div class="md-table-wrap"><table class="md-table '+(longCell?'md-table-text':'md-table-compact')+'">'+(head?'<thead><tr>'+head.map(c=>'<th>'+rich(c)+'</th>').join('')+'</tr></thead>':'')+'<tbody>'+body.map(r=>'<tr>'+cells(r).map(c=>'<td>'+rich(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function md(src){
 const lines=String(src??'').replace(/\r/g,'').split('\n'),out=[],st=[];
 let para=[],tbl=[],box=null;
 const fp=()=>{if(para.length){out.push('<p>'+para.map(rich).join('<br>')+'</p>');para=[]}};
 const ft=()=>{if(tbl.length){out.push(mdTable(tbl));tbl=[]}};
 const fl=()=>{while(st.length)out.push('</li></'+st.pop().tag+'>')};
 const fb=()=>{if(box){out.push('<div class="'+(box.key?'md-key':'md-callout')+'">'+md(box.lines.join('\n'))+'</div>');box=null}};
 for(const raw of lines){
  const line=raw.replace(/\s+$/,'');
  const bq=line.match(/^\s*(!?)>\s?(.*)$/);
  if(bq){fp();ft();fl();const key=bq[1]==='!';if(box&&box.key!==key)fb();if(!box)box={key,lines:[]};box.lines.push(bq[2]);continue}
  fb();
  if(!line.trim()){fp();ft();fl();continue}
  const hd=line.match(/^####\s+(.*)$/);
  if(hd){fp();ft();fl();out.push('<h3 class="md-h">'+rich(hd[1])+'</h3>');continue}
  if(/^\s*\\\[[\s\S]*\\\]\s*[.,;:]?\s*$/.test(line)&&!/^\s+/.test(line)){fp();ft();fl();out.push('<div class="math-display">'+esc(line.trim())+'</div>');continue}
  if(/^\s*\|/.test(line)){fp();fl();tbl.push(line);continue}
  ft();
  const m=line.match(/^(\s*)(?:([-•]|\*(?!\*))\s+|(\d+)[.)]\s+)(.*)$/);
  if(m){
   fp();
   const ind=m[1].length,tag=m[3]?'ol':'ul',attr=tag==='ol'&&m[3]!=='1'?' start="'+m[3]+'"':'';
   while(st.length&&ind<st[st.length-1].ind)out.push('</li></'+st.pop().tag+'>');
   const top=st[st.length-1];
   if(top&&top.ind===ind&&top.tag===tag)out.push('</li><li>');
   else if(top&&top.ind===ind){out.push('</li></'+st.pop().tag+'>');st.push({ind,tag});out.push('<'+tag+attr+'><li>')}
   else{st.push({ind,tag});out.push('<'+tag+attr+'><li>')}
   out.push(rich(m[4]));continue;
  }
  if(st.length&&/^\s+/.test(line)){out.push(/^\\\[[\s\S]*\\\][.,;:]?$/.test(line.trim())?'<div class="math-display">'+esc(line.trim())+'</div>':'<br>'+rich(line.trim()));continue}
  fl();para.push(line.trim());
 }
 fb();fp();ft();fl();
 return out.join('');
}
function teaser(p,max=210){
 const clean=x=>x.split('\n').filter(l=>!/^\s*####/.test(l)).map(l=>l.replace(/^\s*!?>\s?/,'')).join('\n').trim();
 let t=String(p.explanation||'').split(/\n\s*\n/).map(clean).find(x=>x&&!/^\\\[/.test(x))||'';
 t=t.replace(/^\s*(?:[-•*]|\d+[.)])\s+/gm,'').replace(/\n+/g,' ').replace(/\*\*/g,'').trim();
 if(t.length>max){
  let cut=t.lastIndexOf(' ',max);if(cut<60)cut=max;
  let head=t.slice(0,cut);
  const opens=(head.match(/\\\(/g)||[]).length,closes=(head.match(/\\\)/g)||[]).length;
  if(opens>closes){const e=t.indexOf('\\)',cut);head=e>0?t.slice(0,e+2):t}
  t=head.replace(/[\s,;:(]+$/,'')+'…';
 }
 return t;
}
const GRAPH_USE={},GRAPHS_BY_CH={};
DATA.forEach(p=>(p.graphs||[]).forEach(g=>{GRAPH_USE[g]=GRAPH_USE[g]||[];if(!GRAPH_USE[g].includes(p.id))GRAPH_USE[g].push(p.id)}));
Object.keys(GRAPH_USE).forEach(g=>{const c=GRAPH_USE[g][0].split('.')[0];(GRAPHS_BY_CH[c]=GRAPHS_BY_CH[c]||[]).push(g)});
let labChapter='1';
function normal(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function count(ch){return POINTS.filter(p=>p.id.startsWith(ch+'.')).length}
function done(ch){return POINTS.filter(p=>p.id.startsWith(ch+'.')&&completed.has(p.id)).length}
function nfmt(n){return n.toLocaleString('fr-CH')}
function percent(){return Math.round(completed.size/POINTS.length*100)}
function pointName(x){return esc(x.title.length>97?x.title.slice(0,94)+'…':x.title)}
function primaryGraph(ch){return ({1:'growth',2:'malthus',3:'solow_phase',4:'romer_ideas',5:'climate_sim',6:'moving_average',7:'is_lm',8:'wsps',9:'oada_cyc',10:'debt_phase'})[ch]}
function closeSidebar(){document.querySelector('#sidebar').classList.remove('open');document.querySelector('#sidebar-overlay').classList.remove('visible')}
function compactRail(){
 const rail=document.querySelector('#chapter-rail');
 rail.innerHTML=`<button type="button" class="rail-home" data-go="home" aria-label="Sommaire" title="Sommaire"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 8-7 8 7v8H4z"/><path d="M10 20v-6h4v6"/></svg></button><span class="rail-rule" aria-hidden="true"></span><div class="rail-chapters">${CHAPTERS.map((ch,i)=>`<button type="button" class="rail-bubble" style="--rail-i:${i}" data-to="#chapitre-${ch.id}" aria-label="Chapitre ${ch.id} : ${esc(ch.title)}" title="Chapitre ${ch.id} : ${esc(ch.title)}"><span>${ch.id}</span></button>`).join('')}</div>`;
}
function updateRail(){
 document.querySelectorAll('.rail-bubble').forEach(b=>{
  const ch=b.dataset.to.slice('#chapitre-'.length);
  const active=current==='chapter:'+ch||current.startsWith('point:'+ch+'.');
  b.classList.toggle('active',active);
  if(active)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');
 });
 const home=document.querySelector('.rail-home');
 if(home){home.classList.toggle('active',current==='home');if(current==='home')home.setAttribute('aria-current','page');else home.removeAttribute('aria-current')}
}
function setSidebarCollapsed(collapsed,save=true){
 document.body.classList.toggle('sidebar-collapsed',!!collapsed);
 const button=document.querySelector('#toggle-sidebar');
 button.setAttribute('aria-expanded',String(!collapsed));
 button.setAttribute('aria-label',collapsed?'Déployer la navigation':'Réduire la navigation');
 button.setAttribute('title',collapsed?'Déployer la navigation':'Réduire la navigation');
 if(save)store(SIDEBAR_KEY,!!collapsed);
}

function link(to,label,cls='btn btn-outline'){return `<a class="${cls}" href="${to}" data-to="${to}">${label}</a>`}
function sectionOf(p){let parts=p.id.split('.');return BY_ID[parts[0]+'.'+parts[1]]||BY_ID[parts[0]]}
function getRoute(){let r=decodeURIComponent(location.hash.slice(1));if(r==='variables')return 'glossary';if(r==='graphiques')return 'graphs';if(r==='revision')return 'review';if(r==='entrainement')return 'exam';if(r.startsWith('chapitre-')){let n=r.slice(9);return BY_ID[n]?.type==='chapter'?'chapter:'+n:'home'}if(r.startsWith('point-')){let id=r.slice(6);return BY_ID[id]?'point:'+id:'home'}return 'home'}
function navRender(){
 initialiseNavigation();
 const terms=normal(searchTerm).trim();
 const SCROLLER=document.querySelector('#sidebar-scroll')||NAV,oldScroll=SCROLLER.scrollTop;
 const parts=[];
 CHAPTERS.forEach(ch=>{
  const n=ch.id,items=DATA.filter(p=>p.id.startsWith(n+'.'));
  const matches=terms?items.filter(p=>normal(p.id+' '+p.title+' '+p.explanation+' '+p.example).includes(terms)):items;
  const matchingChapter=!terms||normal(ch.title+' '+ch.id).includes(terms);
  if(terms&&!matches.length&&!matchingChapter)return;
  const open=terms.length>0||expandedChapters.has(n);
  const active=current==='chapter:'+n||current.startsWith('point:'+n+'.');
  parts.push(`<div class="chapter-group ${open?'open':''} ${active?'active':''}" data-chap-group="${n}">
   <div class="chapter-trigger">
    <span class="chapter-num">${n}</span>
    <button type="button" class="chapter-title" data-to="#chapitre-${n}" title="Voir le plan du chapitre ${n}">${esc(ch.title)}</button>
    <button type="button" class="chapter-chevron" data-toggle-chapter="${n}" aria-label="${open?'Replier':'Déplier'} le chapitre ${n}" aria-expanded="${open}" aria-controls="chapter-items-${n}"><span class="toggle-mark" aria-hidden="true"></span></button>
   </div><div class="chapter-children" id="chapter-items-${n}" ${open?'':'inert'}><div class="chapter-children-inner">`);
  const listed=new Set();
  ALL_SECTIONS.filter(s=>s.id.startsWith(n+'.')).forEach(section=>{
   const childAll=items.filter(p=>p.type==='point'&&p.id.startsWith(section.id+'.'));
   const shown=childAll.filter(p=>matchingChapter||!terms||matches.includes(p));
   if(terms&&!matchingChapter&&!shown.length&&!matches.includes(section))return;
   const sectionOpen=!!terms||expandedSections.has(section.id);
   parts.push(`<div class="nav-section ${sectionOpen?'open':''} ${current==='point:'+section.id||current.startsWith('point:'+section.id+'.')?'active-section':''}">
    <div class="nav-section-head"><button type="button" class="section-label" data-to="#point-${section.id}" title="Ouvrir la section ${section.id}"><span class="section-id">${esc(section.id)}</span> ${pointName(section)}</button>
    ${childAll.length?`<button type="button" class="section-chevron" data-toggle-section="${section.id}" aria-label="${sectionOpen?'Replier':'Déplier'} les points de la section ${section.id}" aria-expanded="${sectionOpen}" aria-controls="section-items-${section.id}"><span class="toggle-mark" aria-hidden="true"></span></button>`:''}</div>`);
   if(childAll.length){
    parts.push(`<div class="section-children" id="section-items-${section.id}" ${sectionOpen?'':'inert'}><div class="section-children-inner">`);
    shown.forEach(p=>{listed.add(p.id);parts.push(`<button type="button" class="point-link ${current==='point:'+p.id?'active':''}" data-to="#point-${p.id}" ${current==='point:'+p.id?'aria-current="page"':''}><span class="point-id">${esc(p.id)}</span><span class="point-link-title">${pointName(p)}</span>${completed.has(p.id)?'<span class="mini-check" aria-label="Maîtrisé">✓</span>':''}</button>`)});
    parts.push('</div></div>');
   }
   parts.push('</div>');
  });
  // Rare points without a numbered parent section.
  items.filter(p=>p.type==='point'&&!listed.has(p.id)&&!ALL_SECTIONS.some(s=>p.id.startsWith(s.id+'.'))&&(matchingChapter||!terms||matches.includes(p)))
   .forEach(p=>parts.push(`<button type="button" class="point-link ${current==='point:'+p.id?'active':''}" data-to="#point-${p.id}"><span class="point-id">${esc(p.id)}</span><span class="point-link-title">${pointName(p)}</span></button>`));
  parts.push('</div></div></div>');
 });
 NAV.innerHTML=parts.join('')||'<div class="nav-empty">Aucun résultat pour cette recherche.</div>';
 SCROLLER.scrollTop=oldScroll;
 updateRail();
 document.querySelectorAll('[data-go]').forEach(el=>el.classList.toggle('active',current===el.dataset.go));
 updateFoldButton();
}
function updateFoldButton(){
 const foldButton=document.querySelector('#fold-all');
 if(foldButton){const any=expandedChapters.size>0;foldButton.textContent=any?'Tout replier':'Tout déplier';foldButton.setAttribute('aria-label',any?'Replier tous les chapitres et sections':'Déplier tous les chapitres et sections')}
}
function revealSelectedInSidebar(){
 const active=NAV.querySelector('.point-link.active')||NAV.querySelector('.nav-section.active-section > .nav-section-head .section-label')||NAV.querySelector('.chapter-group.active .chapter-trigger');
 if(!active)return;
 const SC=[document.querySelector('#sidebar-scroll'),document.querySelector('#sidebar')].find(el=>el&&el.scrollHeight>el.clientHeight+2&&getComputedStyle(el).overflowY!=='visible')||NAV;
 const viewport=SC.getBoundingClientRect(),rect=active.getBoundingClientRect();
 if(rect.bottom>viewport.bottom-10)SC.scrollTop+=rect.bottom-viewport.bottom+15;
 else if(rect.top<viewport.top+10)SC.scrollTop-=viewport.top-rect.top+15;
}
function crumbs(type,p){let v=type==='home'?'Sommaire':type==='chapter'?`Chapitre ${p.id} <span>/</span> ${esc(p.title)}`:type==='point'?`Chapitre ${p.id.split('.')[0]} <span>/</span> ${esc(p.id)} ${pointName(p)}`:esc(NAMES[type]);document.querySelector('#breadcrumb').innerHTML=v;document.title=(type==='point'?p.id+' '+p.title:type==='chapter'?p.title:NAMES[type])+' | Macro Atlas'}
function pageHead(num,title,meta='',actions=''){return `<header class="page-head"><span class="page-num">${num}</span><h1 class="page-title">${title}</h1>${meta?`<p class="page-meta">${meta}</p>`:''}${actions?`<div class="page-actions">${actions}</div>`:''}</header>`}
function home(){
 const nb=n=>POINTS.filter(p=>p.id.startsWith(n+'.')).length;
 const row=ch=>`<li><a class="toc-row" href="#chapitre-${ch.id}" data-to="#chapitre-${ch.id}"><span class="toc-n">${ch.id}</span><span class="toc-t">${esc(ch.title)}</span><span class="toc-dots" aria-hidden="true"></span><span class="toc-c">${nb(ch.id)} points</span></a></li>`;
 const part=(title,text,list)=>`<div class="toc-part"><h3>${title}</h3><p>${text}</p><ol class="toc-list">${list.map(row).join('')}</ol></div>`;
 const B=window.EXAM_BANK||{qcm:[],open:[]};
 return `<div class="home-page">
<header class="cover">
 <p class="cover-course">Analyse économique : macroéconomie, HEC Lausanne</p>
 <h1 class="cover-title">Macro Atlas</h1>
 <p class="cover-lead">Tout le cours en dix chapitres, expliqué simplement. Pour chaque notion : l’idée, les formules, les schémas du cours et des graphiques que tu peux manipuler.</p>
 <div class="page-actions">${link('#chapitre-1','Commencer au chapitre 1','btn btn-primary')}${link('#entrainement','S’entraîner pour l’examen','btn btn-outline')}</div>
</header>
<section class="toc" aria-labelledby="toc-title">
 <h2 id="toc-title">Sommaire</h2>
 ${part('Le long terme : la croissance','Pourquoi certains pays sont riches, et comment le revenu par habitant augmente sur des décennies.',CHAPTERS.filter(c=>+c.id<=5))}
 ${part('Le court terme : les fluctuations','Pourquoi la production et l’inflation s’écartent de leur tendance, et ce que peuvent faire l’État et la banque centrale.',CHAPTERS.filter(c=>+c.id>=6))}
</section>
<section class="home-tools" aria-labelledby="tools-title">
 <h2 id="tools-title">Outils d’étude</h2>
 <ul class="tools-list">
  <li><a href="jeu.html"><strong>Le Pouls des Nations, le jeu</strong><span>Une enquête en 3D dans dix villes, une par chapitre : 56 missions avec des calculs, des graphiques et des choix qui changent l’histoire.</span></a></li>
  <li><a href="#entrainement" data-to="#entrainement"><strong>Entraînement type examen</strong><span>${B.qcm.length} QCM, ${B.open.length} exercices corrigés et un examen blanc chronométré.</span></a></li>
  <li><a href="#graphiques" data-to="#graphiques"><strong>Laboratoire de graphiques</strong><span>Les ${Object.keys(window.GraphLab.defs).length} graphiques interactifs du cours, classés par chapitre.</span></a></li>
  <li><a href="#variables" data-to="#variables"><strong>Lexique des variables</strong><span>Ce que veut dire chaque lettre, chapitre par chapitre.</span></a></li>
  <li><a href="#revision" data-to="#revision"><strong>Cartes de révision</strong><span>Explique un point de mémoire, puis compare avec le cours.</span></a></li>
 </ul>
</section>
</div>`;
}
function plural(n,one,many){return n+' '+(n>1?many:one)}
function listFr(xs){xs=xs.filter(Boolean);return xs.length<2?xs.join(''):xs.slice(0,-1).join(', ')+' et '+xs[xs.length-1]}
function chapterView(n){
 const ch=BY_ID[n],sections=ALL_SECTIONS.filter(s=>s.id.startsWith(n+'.')),pts=POINTS.filter(p=>p.id.startsWith(n+'.')),first=neighbours(n).next||pts[0]||sections[0];
 const inCh=DATA.filter(p=>p.id.startsWith(n+'.'));
 const nF=inCh.reduce((s,p)=>s+(p.formulas||[]).length,0),nFig=inCh.reduce((s,p)=>s+(p.figs||[]).length,0),nG=new Set(inCh.flatMap(p=>p.graphs||[])).size;
 const meta=listFr([plural(pts.length,'point','points'),nF&&plural(nF,'formule','formules'),nG&&plural(nG,'graphique interactif','graphiques interactifs'),nFig&&plural(nFig,'schéma du cours','schémas du cours')])+'.';
 const rows=sections.map(s=>{
  const kids=pts.filter(p=>p.id.startsWith(s.id+'.')),own=[s,...kids];
  const f=own.reduce((a,p)=>a+(p.formulas||[]).length,0),g=new Set(own.flatMap(p=>p.graphs||[])).size;
  const intro=s.explanation?teaser(s,230):kids.slice(0,4).map(k=>k.title).join(', ');
  return `<li><a class="section-row" href="#point-${s.id}" data-to="#point-${s.id}"><span class="sr-num">${esc(s.id)}</span><span class="sr-body"><strong class="sr-title">${rich(s.title)}</strong><span class="sr-text">${rich(intro)}</span><span class="sr-meta">${listFr([plural(kids.length||1,'point','points'),f&&plural(f,'formule','formules'),g&&plural(g,'graphique','graphiques')])}</span></span></a></li>`;
 }).join('');
 return `<div class="chapter-page">`+pageHead(`<span class="num-word">Chapitre </span>${esc(n)}`,rich(ch.title),meta,link('#point-'+first.id,'Commencer le chapitre','btn btn-primary')+`<button type="button" class="btn btn-outline" data-lab-chapter="${n}" data-lab-nav="1">Voir ses graphiques interactifs</button>`)+
`<section class="ch-block"><h2>Ce que tu dois comprendre</h2><div class="md-body ch-intro">${md(ch.explanation)}${ch.example?`<div class="info-strip"><strong>Exemple intuitif :</strong> ${rich(ch.example)}</div>`:''}</div></section>`+
`<section class="ch-block"><h2>Les sections du chapitre</h2><ol class="section-list">${rows}</ol></section>`+
`<section class="ch-block"><h2>Tous les points, dans l’ordre</h2><div class="chapter-index">${pts.map(p=>`<button class="index-item" data-to="#point-${p.id}"><span class="index-num">${esc(p.id)}</span><span><strong>${pointName(p)}</strong><small>${listFr([(p.formulas||[]).length?'formules':null,(p.proofs||[]).length?'démonstration':null,(p.figs||[]).length?'schémas':null,(p.graphs||[]).length?'graphique interactif':null]).replace(/^./,c=>c.toUpperCase())}${completed.has(p.id)?' <span class="index-done">compris</span>':''}</small></span></button>`).join('')}</div></section>`+
`<section class="ch-block"><h2>Le graphique principal du chapitre</h2>${window.GraphLab.html(primaryGraph(n))}</section>${pageNav(n)}</div>`;
}
function fmCard(f){
 const vars=(f.vars||[]).length?`<div class="formula-vars"><h4>Que veut dire chaque lettre ?</h4><dl>${f.vars.map(v=>`<div><dt>\\(${esc(v[0])}\\)</dt><dd>${rich(v[1])}</dd></div>`).join('')}</dl></div>`:'';
 const eff=(f.effects||[]).length?`<div class="formula-effects"><h4>Si une variable exogène change, que se passe-t-il ?</h4><ul>${f.effects.map(e=>`<li>${rich(e)}</li>`).join('')}</ul></div>`:'';
 const ex=f.example?`<div class="formula-example"><strong>Exemple chiffré :</strong> ${rich(f.example)}</div>`:'';
 const rd=f.read?`<div class="formula-read"><strong>Comment la lire :</strong> ${rich(f.read)}</div>`:'';
 return `<div class="formula-card"><div class="formula-label">${rich(f.title)}</div><div class="math-display">\\[${esc(f.tex)}\\]</div>${rd}<div class="formula-intuition"><strong>En clair :</strong> ${rich(f.intuition)}</div>${vars}${eff}${ex}</div>`;
}
function proofHtml(pr){
 return `<details class="proof" open><summary><span class="proof-tag">Démonstration</span><span class="proof-title">${rich(pr.title)}</span><span class="extra-arrow" aria-hidden="true">⌄</span></summary><ol class="proof-steps">${pr.steps.map(s=>`<li><div class="proof-text">${rich(s.text)}</div>${s.tex?`<div class="math-display">\\[${esc(s.tex)}\\]</div>`:''}</li>`).join('')}</ol></details>`;
}
function figHtml(fg){
 return `<figure class="course-fig"><button type="button" class="fig-zoom" data-zoom="${esc(fg.src)}" data-cap="${esc(fg.caption)}" aria-label="Agrandir le schéma : ${esc(fg.caption)}"><img src="${esc(fg.src)}" alt="${esc(fg.caption)}" loading="lazy"><span class="fig-zoom-hint" aria-hidden="true">Agrandir</span></button><figcaption><strong>${rich(fg.caption)}</strong>${fg.note?`<div class="fig-note md-body">${md(fg.note)}</div>`:''}</figcaption></figure>`;
}
/* Page suivante / précédente : on suit l'ordre du cours, sans rien sauter
   (chapitre, puis section, puis ses points, puis section suivante, puis chapitre suivant). */
function neighbours(id){const i=DATA.findIndex(x=>x.id===id);return{previous:i>0?DATA[i-1]:null,next:i>=0&&i<DATA.length-1?DATA[i+1]:null}}
function pageHref(p){return p.type==='chapter'?'#chapitre-'+p.id:'#point-'+p.id}
function pageLabel(p){return p.type==='chapter'?'Chapitre '+p.id+' : '+pointName(p):esc(p.id)+' '+pointName(p)}
function pageNav(id){
 const {previous,next}=neighbours(id);
 return `<nav class="point-bottom-nav" aria-label="Page précédente et page suivante">${previous?link(pageHref(previous),`<small>Précédent</small><span>${pageLabel(previous)}</span>`,'pn pn-prev'):link('#accueil','<small>Précédent</small><span>Sommaire du cours</span>','pn pn-prev')}${next?link(pageHref(next),`<small>Suivant</small><span>${pageLabel(next)}</span>`,'pn pn-next'):link('#revision','<small>Fin du cours</small><span>Réviser avec les cartes</span>','pn pn-next')}</nav>`;
}
function pointView(id){
 const p=BY_ID[id],ch=BY_ID[id.split('.')[0]],section=p.type==='point'?sectionOf(p):p;
 const masteryLabel=completed.has(id)?'Compris (annuler)':'Marquer comme compris';
 const kids=p.type==='section'?POINTS.filter(x=>x.id.startsWith(id+'.')):[];
 const formulas=p.formulas||[],figs=p.figs||[],proofs=p.proofs||[],graphs=p.graphs||[],remember=p.remember||[];
 const answer=remember.length?`<ul class="remember-list">${remember.map(r=>`<li>${rich(r)}</li>`).join('')}</ul>`:`<p>${rich(teaser(p,320))}</p>`;
 return `<div class="lesson-page">
  <header class="lesson-header"><span class="lesson-number">${esc(p.id)}</span>
   <h1 class="point-title">${rich(p.title)}</h1>
   <p class="lesson-context">Chapitre ${ch.id} : ${link('#chapitre-'+ch.id,rich(ch.title),'lesson-plan-link')}${section&&section!==p&&section.type==='section'?`, section ${esc(section.id)}`:''}</p>
   <div class="lesson-toolbar-actions"><button type="button" class="lesson-master ${completed.has(id)?'is-mastered':''}" data-master="${id}">${masteryLabel}</button></div>
  </header>
  <div class="lesson-flow">
   ${p.explanation?`<section class="lesson-explanation" aria-labelledby="explanation-heading"><h2 class="lesson-h2" id="explanation-heading">Comprendre l’idée</h2><div class="lesson-core md-body">${md(p.explanation)}</div></section>`:''}
   ${p.example?`<section class="lesson-example" aria-labelledby="example-heading"><h2 class="lesson-h2" id="example-heading">Exemple concret</h2><div class="md-body">${md(p.example)}</div></section>`:''}
   ${(p.steps||[]).length?`<section class="lesson-main-section"><h2 class="lesson-h2">Le mécanisme, étape par étape</h2><ol class="mechanism-list">${p.steps.map(st=>`<li><span class="step-text">${rich(st)}</span></li>`).join('')}</ol></section>`:''}
   ${p.warning?`<div class="lesson-caution"><strong class="caution-title">À ne pas confondre</strong><div class="md-body">${md(p.warning)}</div></div>`:''}
   ${figs.length?`<section class="lesson-main-section figs-section"><h2 class="lesson-h2">Schémas du cours</h2><p class="section-supporting-text">Les graphiques du cours, avec une lecture simple. Touche un schéma pour l’agrandir.</p><div class="fig-grid">${figs.map(figHtml).join('')}</div></section>`:''}
   ${formulas.length?`<section class="lesson-main-section formulas-section"><h2 class="lesson-h2">Les formules à connaître</h2><p class="section-supporting-text">Chaque formule est expliquée : ce que veulent dire les lettres, ce qui se passe quand une variable exogène change, et un exemple chiffré.</p><div class="formula-list">${formulas.map(fmCard).join('')}</div></section>`:''}
   ${proofs.length?`<section class="lesson-main-section proofs-section"><h2 class="lesson-h2">Les démonstrations, pas à pas</h2><p class="section-supporting-text">Chaque ligne se déduit de la précédente. Tu peux replier une démonstration une fois comprise.</p>${proofs.map(proofHtml).join('')}</section>`:''}
   ${graphs.length?`<section class="lesson-graph-section"><h2 class="lesson-h2">Visualiser le mécanisme</h2><p class="section-supporting-text">Déplace les curseurs : les axes restent fixes, seules les courbes bougent. Les valeurs sont illustratives.</p>${graphs.map(g=>window.GraphLab.html(g)).join('')}</section>`:''}
   ${remember.length?`<section class="lesson-remember"><h2 class="lesson-h2">À retenir</h2><ul class="remember-list">${remember.map(r=>`<li>${rich(r)}</li>`).join('')}</ul></section>`:''}
   ${kids.length?`<section class="lesson-main-section"><h2 class="lesson-h2">Dans cette section</h2><div class="chapter-index">${kids.map(k=>`<button class="index-item" data-to="#point-${k.id}"><span class="index-num">${esc(k.id)}</span><span><strong>${pointName(k)}</strong><small>${rich(teaser(k,120))}</small></span></button>`).join('')}</div></section>`:''}
   <section class="lesson-extras" aria-label="Compléments facultatifs"><h2 class="lesson-h2">Vérifier que tu as compris</h2>
    <details class="extra-detail"><summary><span>Une question pour te tester<small>Réponds de mémoire, puis ouvre la piste de réponse.</small></span><span class="extra-arrow" aria-hidden="true">⌄</span></summary><div class="extra-body"><p class="self-check-question">Sans relire le texte : comment expliquerais-tu <strong>${rich(p.title)}</strong> à quelqu’un qui découvre ce sujet ?</p><details class="source-details self-check-answer"><summary>Voir une piste de réponse</summary><div class="source-content">${answer}</div></details></div></details>
   </section>
  </div>
  ${pageNav(id)}
 </div>`;
}
function glossaryView(){let q=normal(glossaryFilter).trim(),filtered=GLOSSARY.filter(g=>(glossaryChapter==='all'||g.chapter===+glossaryChapter)&&(!q||normal(g.symbol+' '+g.name+' '+g.explanation+' '+g.formula).includes(q)));
return `<div class="tool-page"><header class="tool-head"><h1 class="point-title">Lexique des variables</h1><p class="point-lead">Les ${GLOSSARY.length} symboles du cours, avec leur sens et la formule où ils apparaissent. Une même lettre peut changer de sens d’un modèle à l’autre : le chapitre est indiqué sur chaque fiche.</p></header><div class="glossary-tools"><input id="glossary-search" class="wide-search" type="search" placeholder="Chercher une variable, une formule, une notion…" value="${esc(glossaryFilter)}"><select id="glossary-chapter" class="select" aria-label="Filtrer par chapitre"><option value="all">Tous les chapitres</option>${CHAPTERS.map(c=>`<option value="${c.id}" ${glossaryChapter===c.id?'selected':''}>Chapitre ${c.id} : ${esc(c.title)}</option>`).join('')}</select></div><p class="subtle" id="glossary-count" style="margin-bottom:16px">${filtered.length} variable${filtered.length>1?'s':''} affichée${filtered.length>1?'s':''}</p><div id="glossary-grid" class="glossary-grid">${glossaryCards(filtered.slice(0,glossaryLimit))}</div><div id="glossary-more">${glossaryMore(filtered.length)}</div></div>`;
}
function refreshGlossary(){const f=glossaryFiltered();document.querySelector('#glossary-grid').innerHTML=glossaryCards(f.slice(0,glossaryLimit));document.querySelector('#glossary-more').innerHTML=glossaryMore(f.length);document.querySelector('#glossary-count').textContent=f.length+' variable'+(f.length>1?'s':'')+' affichée'+(f.length>1?'s':'')+(f.length>glossaryLimit?' (les '+glossaryLimit+' premières)':'');typeset();window.MacroFX?.reveal(document.querySelector('#glossary-grid'))}
function glossaryMore(total){return total>glossaryLimit?`<button type="button" class="btn btn-outline" data-action="gloss-more" style="margin:18px auto 0;display:block">Afficher plus (${total-glossaryLimit} restantes)</button>`:''}
function glossaryFiltered(){const q=normal(glossaryFilter).trim();return GLOSSARY.filter(g=>(glossaryChapter==='all'||g.chapter===+glossaryChapter)&&(!q||normal(g.symbol+' '+g.name+' '+g.explanation).includes(q)))}
function glossaryCards(xs){return xs.length?xs.map(g=>`<article class="glossary-card"><div class="glossary-head"><span class="glossary-symbol">\\(${esc(g.symbol)}\\)</span><span><strong>${rich(g.name)}</strong><small>Chapitre ${g.chapter}</small></span></div><p>${rich(g.explanation)}</p><div class="glossary-formula">\\(${esc(g.formula)}\\)</div></article>`).join(''):'<div class="empty-state"><strong>Pas de correspondance</strong>Essaie une autre notation ou un autre chapitre.</div>'}
function labView(){
 const ids=GRAPHS_BY_CH[labChapter]||[];
 return `<div class="tool-page lab-page"><header class="tool-head"><h1 class="point-title">Laboratoire de graphiques</h1><p class="point-lead">Les ${Object.keys(window.GraphLab.defs).length} graphiques interactifs du cours. Déplace les curseurs sous un graphique, puis lis l’explication qui se met à jour. Les axes restent fixes et les nombres sont illustratifs : ce ne sont pas des données historiques.</p></header><div class="lab-tabs" role="tablist" aria-label="Choisir un chapitre">${CHAPTERS.map(ch=>`<button type="button" role="tab" aria-selected="${ch.id===labChapter}" class="lab-tab ${ch.id===labChapter?'active':''}" data-lab-chapter="${ch.id}"><b>${ch.id}</b><small>${(GRAPHS_BY_CH[ch.id]||[]).length} graphiques</small></button>`).join('')}</div><h2 class="lab-chapter-title">Chapitre ${labChapter} : ${rich(BY_ID[labChapter].title)}</h2>${ids.map(g=>`<div id="lab-${g}" class="lab-anchor"><div class="lab-uses">Utilisé aux points ${GRAPH_USE[g].map(id=>`<a href="#point-${id}" data-to="#point-${id}">${esc(id)}</a>`).join(', ')}</div>${window.GraphLab.html(g)}</div>`).join('')||'<div class="empty-state">Aucun graphique pour ce chapitre.</div>'}</div>`;
}
function reviewView(){let flash=POINTS[reviewIndex%POINTS.length],finished=POINTS.filter(p=>completed.has(p.id)).length;
return `<div class="tool-page"><header class="tool-head"><h1 class="point-title">Cartes de révision</h1><p class="point-lead">Une carte = un point du cours. Explique l’idée à voix haute ou sur papier, puis ouvre la réponse pour comparer. Pour t’entraîner au format de l’examen, va plutôt dans <a href="#entrainement" data-to="#entrainement">Entraînement type examen</a>.</p></header><div class="review-stats"><div class="stat-card"><strong>${finished}</strong><span>Points maîtrisés</span></div><div class="stat-card"><strong>${POINTS.length-finished}</strong><span>Points à revoir</span></div><div class="stat-card"><strong>${percent()} %</strong><span>Progression totale</span></div></div><div class="panel"><div class="section-head" style="margin:0 0 12px"><div><h2>Choisir un chapitre à réviser</h2></div></div><div class="glossary-tools"><select id="review-chapter" class="select"><option value="all">Tout le cours</option>${CHAPTERS.map(ch=>`<option value="${ch.id}">Chapitre ${ch.id} : ${esc(ch.title)}</option>`).join('')}</select><button class="btn btn-outline" data-action="review-unmastered">Uniquement les points à revoir</button></div><div class="flashcard"><p class="flash-top">Carte <span id="flash-counter">${reviewIndex+1}</span>, <span id="flash-id">point ${flash.id} (chapitre ${flash.id.split('.')[0]})</span></p><div class="prompt" id="flash-prompt">Explique simplement : ${rich(flash.title)}</div><div class="flash-actions"><button class="btn btn-primary" data-action="flash-reveal" id="flash-reveal">Voir la réponse</button><button class="btn btn-outline" data-action="flash-next">Carte suivante</button></div><div id="flash-answer"></div></div></div><div class="section-head"><div><h2>Progression par chapitre</h2></div></div><div class="cards-grid">${CHAPTERS.map(ch=>`<article class="topic-card"><h3>${esc(ch.title)}</h3><p>${done(ch.id)} points maîtrisés sur ${count(ch.id)}.</p><div class="progress-track" style="background:var(--line)"><span style="width:${100*done(ch.id)/count(ch.id)}%"></span></div>${link('#chapitre-'+ch.id,'Ouvrir le chapitre','btn btn-outline')}</article>`).join('')}</div></div>`;
}
function updateFlash(){const filter=document.querySelector('#review-chapter')?.value||'all',unmastered=window.__onlyUnmastered===true;let deck=POINTS.filter(p=>(filter==='all'||p.id.startsWith(filter+'.'))&&(!unmastered||!completed.has(p.id)));if(!deck.length){document.querySelector('.flashcard').innerHTML='<div class="empty-state">Tous les points de cette sélection sont maîtrisés. Tu peux changer de filtre.</div>';return}
let flash=deck[reviewIndex%deck.length];document.querySelector('#flash-counter').textContent=(reviewIndex%deck.length+1)+' / '+deck.length;document.querySelector('#flash-id').textContent='point '+flash.id+' (chapitre '+flash.id.split('.')[0]+')';document.querySelector('#flash-prompt').innerHTML='Explique simplement : '+rich(flash.title);document.querySelector('#flash-answer').innerHTML=reviewShow?`<div class="flash-answer"><strong>Réponse :</strong><div class="md-body">${md(flash.explanation)}</div>${flash.example?`<div class="md-body"><strong>Exemple :</strong> ${md(flash.example)}</div>`:''}${(flash.formulas||[]).slice(0,3).map(f=>`<div class="math-display">\\[${esc(f.tex)}\\]</div>`).join('')}${(flash.remember||[]).length?`<ul class="remember-list">${flash.remember.map(r=>`<li>${rich(r)}</li>`).join('')}</ul>`:''}<button class="btn btn-teal" data-master="${flash.id}">${completed.has(flash.id)?'Compris (annuler)':'J’ai compris ce point'}</button> ${link('#point-'+flash.id,'Revoir le cours','btn btn-outline')}</div>`:'';document.querySelector('#flash-reveal').textContent=reviewShow?'Masquer la réponse':'Voir la réponse';if(reviewShow)typeset()}
function texParts(t){
 const REL=/^(\\(?:approx|Longrightarrow|Rightarrow|Longleftrightarrow|Leftrightarrow|iff|equiv|leq|geq|le|ge|simeq)(?![a-zA-Z])|=|<|>)/;
 const chunks=[[]];let depth=0,cur='',i=0;
 const push=()=>{chunks[chunks.length-1].push(cur);cur=''};
 while(i<t.length){
  if(t[i]==='\\'&&(t[i+1]==='{'||t[i+1]==='}')){cur+=t.slice(i,i+2);i+=2;continue}
  if(t.startsWith('\\left',i)&&!/[a-zA-Z]/.test(t[i+5]||'')){depth++;cur+='\\left';i+=5;continue}
  if(t.startsWith('\\right',i)&&!/[a-zA-Z]/.test(t[i+6]||'')){depth--;cur+='\\right';i+=6;continue}
  const ch=t[i];
  if(ch==='{'){depth++}else if(ch==='}'){depth--}
  if(depth===0){
   if(t.startsWith('\\qquad',i)){push();chunks.push([]);i+=6;continue}
   const m=t.slice(i).match(REL);
   if(m&&cur.replace(/\\[,;:!]|\s/g,'')){push();chunks[chunks.length-1].push({rel:m[1]});i+=m[1].length;continue}
  }
  cur+=ch;i++;
 }
 push();
 return chunks.map(c=>{
  const out=[];let seg0=null;
  c.forEach(x=>{if(typeof x==='string'){if(seg0===null)seg0=x;else out[out.length-1].seg+=x}else{if(seg0===null)seg0='';out.push({rel:x.rel,seg:''})}});
  return {seg0:seg0||'',pieces:out};
 }).filter(c=>c.seg0.replace(/\\[,;:!]|\s/g,'')||c.pieces.length);
}
function packTex(t,room,measure){
 const chunks=texParts(t);
 if(chunks.length<2&&!(chunks[0]&&chunks[0].pieces.length>1))return null;
 const rows=[];
 chunks.forEach(c=>{
  if(!c.pieces.length){rows.push('&\\quad '+c.seg0);return}
  const w0=measure(c.seg0),lhs=w0<=0.38*room;
  const pre=k=>k===0?c.seg0:(lhs?'\\phantom{'+c.seg0+'}':'\\quad');
  let k=0,cur=[];
  const flush=()=>{const body=cur.map(p=>p.rel+' '+p.seg).join(' ');rows.push(k===0?(lhs?c.seg0+' &'+body:'&'+c.seg0+' '+body):(lhs?'&'+body:'&\\quad '+body));k++;cur=[]};
  if(!lhs&&w0>0.6*room){rows.push('&'+c.seg0);k=1}
  c.pieces.forEach(p=>{
   const trial=pre(k)+' '+cur.concat([p]).map(q=>q.rel+' '+q.seg).join(' ');
   if(cur.length&&measure(trial)>room)flush();
   cur.push(p);
  });
  if(cur.length)flush();
 });
 return rows.length>1?'\\begin{aligned}'+rows.join(' \\\\ ')+'\\end{aligned}':null;
}
function fitOne(c){
 c.style.fontSize='';c.classList.remove('math-scroll');
 const disp=c.getAttribute('display')==='true';
 const host=disp?c:c.closest('p,li,dd,div,td,span.step-text')||c.parentElement;
 if(!host||!host.clientWidth)return 1;
 const svg=c.querySelector('svg');if(!svg)return 1;
 const need=svg.getBoundingClientRect().width,room=(disp?c.clientWidth:host.clientWidth)-2;
 if(need<=room||room<=0)return 1;
 return need/room;
}
function fitMath(root){
 if(!root)return;
 const mj=window.MathJax,doc=mj&&mj.startup&&mj.startup.document;
 root.querySelectorAll('mjx-container').forEach(c=>{
  let r=fitOne(c);
  if(r<=1)return;
  const disp=c.getAttribute('display')==='true';
  if(disp&&r>1.12&&!c.dataset.split&&doc&&mj.tex2svg){
   try{
    const item=doc.getMathItemsWithin(c.parentElement).find(it=>it.typesetRoot===c);
    const tex=item&&item.math;
    const host=c.parentElement,room=c.clientWidth-2;
    const measure=x=>{const w=document.createElement('div');w.style.cssText='position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap';host.appendChild(w);const n=mj.tex2svg('\\displaystyle '+x,{display:false});w.appendChild(n);const sv=n.querySelector('svg');const r=sv?sv.getBoundingClientRect().width:0;w.remove();return r};
    const al=tex&&!/\\begin\{/.test(tex)?packTex(tex,room,measure):null;
    if(al){
     const n=mj.tex2svg(al,{display:true});
     n.dataset.split='1';
     c.replaceWith(n);c=n;r=fitOne(c);
     if(r<=1)return;
    }
   }catch(e){console.warn('Découpage de formule',e)}
  }
  if(r<=1.5){c.style.fontSize=Math.floor(97/r)+'%'}
  else{c.style.fontSize='66%';c.classList.add('math-scroll')}
 });
}
window.fitMath=fitMath;
document.addEventListener('toggle',e=>{if(e.target&&e.target.open)fitMath(e.target)},true);
let fitTimer=null;window.addEventListener('resize',()=>{clearTimeout(fitTimer);fitTimer=setTimeout(()=>fitMath(MAIN),180)});
function typeset(){if(!window.MathJax)return;let mj=window.MathJax;let func=()=>{if(mj.typesetPromise)mj.typesetPromise([MAIN]).then(()=>fitMath(MAIN)).catch(e=>console.warn('Formule',e))};if(mj.startup&&mj.startup.promise)mj.startup.promise.then(func).catch(()=>{});else func()}
function render(){window.GraphLab.dispose?.(MAIN);current=getRoute();const [route,arg]=current.split(':');let page=null;
try {if(route==='home'){MAIN.innerHTML=home();crumbs('home')}else if(route==='chapter'){MAIN.innerHTML=chapterView(arg);crumbs('chapter',BY_ID[arg])}else if(route==='point'){MAIN.innerHTML=pointView(arg);crumbs('point',BY_ID[arg])}else if(route==='glossary'){MAIN.innerHTML=glossaryView();crumbs('glossary')}else if(route==='graphs'){MAIN.innerHTML=labView();crumbs('graphs')}else if(route==='review'){MAIN.innerHTML=reviewView();crumbs('review');updateFlash()}else if(route==='exam'){MAIN.innerHTML=window.ExamUI?window.ExamUI.view():'<section class="panel"><h2>Entraînement indisponible</h2><p>Les fichiers exam.js et data/exam-bank.js sont introuvables.</p></section>';crumbs('exam')}else{MAIN.innerHTML=home();crumbs('home')}
 navRender();revealSelectedInSidebar();window.GraphLab.init(MAIN);typeset();window.scrollTo({top:0,behavior:'instant'});closeSidebar();
 MAIN.classList.remove('view-enter');if(window.__fxNoEnter){window.__fxNoEnter=false}else{void MAIN.offsetWidth;MAIN.classList.add('view-enter')}window.MacroFX?.afterRender(current,MAIN);
}catch(e){console.error(e);MAIN.innerHTML='<section class="panel"><h2>Problème d’affichage</h2><p>Une partie du cours n’a pas été chargée. Vérifie que tous les fichiers sont restés dans leurs dossiers.</p></section>'}}
function go(to){
 const m=to.match(/^#(?:point|chapitre)-(\d+)(?:\.(\d+))?/);
 if(m){expandedChapters.add(m[1]);if(m[2])expandedSections.add(m[1]+'.'+m[2])}
 if(location.hash===to){render()}else{location.hash=to}
}
function openLightbox(src,cap){
 let box=document.querySelector('#lightbox');
 if(!box){box=document.createElement('div');box.id='lightbox';box.className='lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Schéma agrandi');box.innerHTML='<button type="button" class="lightbox-close" aria-label="Fermer">×</button><figure><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(box);box.addEventListener('click',closeLightbox)}
 box.classList.remove('closing');const img=box.querySelector('img');img.src=src;img.alt=cap||'';box.querySelector('figcaption').textContent=cap||'';box.classList.add('open');
}
function closeLightbox(){
 const box=document.querySelector('#lightbox');if(!box||!box.classList.contains('open'))return;
 if(!window.MacroFX||window.MacroFX.reduced()){box.classList.remove('open','closing');return}
 box.classList.add('closing');setTimeout(()=>box.classList.remove('open','closing'),170);
}
function handleClick(e){
let zoom=e.target.closest('[data-zoom]');if(zoom){openLightbox(zoom.dataset.zoom,zoom.dataset.cap);return}
let labTab=e.target.closest('[data-lab-chapter]');if(labTab){labChapter=labTab.dataset.labChapter;if(labTab.dataset.labNav&&current!=='graphs'){location.hash='#graphiques'}else render();return}
let sc=e.target.closest('[data-scroll-to]');if(sc){document.getElementById(sc.dataset.scrollTo)?.scrollIntoView({behavior:'smooth',block:'start'});return}
let togg=e.target.closest('[data-toggle-chapter]');if(togg){let n=togg.dataset.toggleChapter;const op=!expandedChapters.has(n);if(op)expandedChapters.add(n);else expandedChapters.delete(n);if(searchTerm.trim()||!window.MacroFX||!window.MacroFX.toggleNav('chapter',n,op))navRender();else updateFoldButton();return}
let sectionToggle=e.target.closest('[data-toggle-section]');if(sectionToggle){const n=sectionToggle.dataset.toggleSection;const op=!expandedSections.has(n);if(op)expandedSections.add(n);else expandedSections.delete(n);if(searchTerm.trim()||!window.MacroFX||!window.MacroFX.toggleNav('section',n,op))navRender();else updateFoldButton();return}
if(e.target.closest('#fold-all')){if(expandedChapters.size){expandedChapters.clear();expandedSections.clear()}else{CHAPTERS.forEach(ch=>expandedChapters.add(ch.id));ALL_SECTIONS.forEach(s=>expandedSections.add(s.id))}navRender();return}
let a=e.target.closest('[data-to]');if(a){e.preventDefault();let target=a.dataset.to||'#accueil';if(target==='#home-chapters'){document.querySelector('#home-chapters')?.scrollIntoView({behavior:'smooth',block:'start'});return}if(target==='home')target='#accueil';if(target==='graphs')target='#graphiques';if(target==='glossary')target='#variables';if(target==='review')target='#revision';if(target==='exam')target='#entrainement';go(target);return}
let master=e.target.closest('[data-master]');if(master){let id=master.dataset.master;if(completed.has(id))completed.delete(id);else completed.add(id);store(PROGRESS_KEY,[...completed]);if(current==='review'){render()}else{
  navRender();
  const btn=MAIN.querySelector('.lesson-master');
  if(btn&&btn.dataset.master===id){const learned=completed.has(id);btn.classList.toggle('is-mastered',learned);if(learned)window.MacroFX?.mark(btn,'fx-pop');btn.textContent=learned?'✓ Point maîtrisé':'Marquer comme compris'}
 }return}
let goName=e.target.closest('[data-go]');if(goName){go(({home:'#accueil',graphs:'#graphiques',glossary:'#variables',review:'#revision',exam:'#entrainement'})[goName.dataset.go]);return}
let action=e.target.closest('[data-action]');if(action){if(action.dataset.action==='gloss-more'){glossaryLimit+=96;refreshGlossary()}else if(action.dataset.action==='flash-reveal'){reviewShow=!reviewShow;updateFlash()}else if(action.dataset.action==='flash-next'){reviewIndex++;reviewShow=false;updateFlash();window.MacroFX?.swap(document.querySelector('#flash-prompt'))}else if(action.dataset.action==='review-unmastered'){window.__onlyUnmastered=!window.__onlyUnmastered;action.classList.toggle('btn-teal',window.__onlyUnmastered);reviewIndex=0;reviewShow=false;updateFlash()}return}
if(e.target.closest('[data-close-sidebar]'))closeSidebar();}
window.MacroAtlasAPI={md,rich,esc,BY_ID,CHAPTERS,readStore,store,typeset,go};
function setup(){if(DATA.length<180){MAIN.innerHTML='<div class="panel"><h2>Les chapitres n’ont pas été trouvés</h2><p>Conserve index.html, data/, graphs.js et script.js dans leur emplacement.</p></div>';return}
if(readStore(THEMES_KEY,'light')==='dark')document.body.classList.add('dark');compactRail();setSidebarCollapsed(readStore(SIDEBAR_KEY,false),false);document.querySelector('#toggle-sidebar').addEventListener('click',()=>setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed')));document.querySelector('#theme-btn').addEventListener('click',()=>{const run=()=>{let dark=document.body.classList.toggle('dark');store(THEMES_KEY,dark?'dark':'light');render()};window.MacroFX?window.MacroFX.themeSwap(run):run()});MAIN.addEventListener('animationend',e=>{if(e.target===MAIN)MAIN.classList.remove('view-enter')});
document.addEventListener('click',handleClick);document.querySelector('#open-menu').addEventListener('click',()=>{document.querySelector('#sidebar').classList.add('open');document.querySelector('#sidebar-overlay').classList.add('visible')});
document.querySelector('#nav-search').addEventListener('input',e=>{searchTerm=e.target.value;navRender()});document.querySelector('#nav-search').addEventListener('keydown',e=>{if(e.key==='Enter'){let first=NAV.querySelector('.point-link');if(first)go(first.dataset.to)}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();document.querySelector('#nav-search').focus()}if(e.key==='Escape'){closeSidebar();closeLightbox()}});
document.addEventListener('input',e=>{if(e.target.id==='glossary-search'){glossaryFilter=e.target.value;glossaryLimit=48;refreshGlossary()}});
document.addEventListener('change',e=>{if(e.target.id==='glossary-chapter'){glossaryChapter=e.target.value;glossaryLimit=48;let focus=glossaryFilter;MAIN.innerHTML=glossaryView();document.querySelector('#glossary-search').focus();document.querySelector('#glossary-search').setSelectionRange(focus.length,focus.length);typeset();window.MacroFX?.reveal(MAIN)}if(e.target.id==='review-chapter'){reviewIndex=0;reviewShow=false;updateFlash()}});
window.addEventListener('hashchange',()=>{
 const route=getRoute();const m=route.match(/^(?:chapter|point):(\d+)(?:\.(\d+))?/);
 if(m){expandedChapters.add(m[1]);if(m[2])expandedSections.add(m[1]+'.'+m[2])}
 render();
});render()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
