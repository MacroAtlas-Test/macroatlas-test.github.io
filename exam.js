/* Entraînement type examen : QCM + exercices ouverts avec corrigés.
   Les données viennent de data/exam-bank.js (window.EXAM_BANK). La progression
   est conservée uniquement dans le navigateur (localStorage). */
(()=>{'use strict';
const KEY='macro-atlas-exam-v1';
const A=()=>window.MacroAtlasAPI;
const BANK=()=>window.EXAM_BANK||{qcm:[],open:[]};
const LV={1:['Niveau 1','application directe'],2:['Niveau 2','type examen'],3:['Niveau 3','difficile']};
const LET='abcd';
const esc=s=>A().esc(s),rich=s=>A().rich(s),md=s=>A().md(s);
let S=null;
const ui={tab:'qcm',ch:'all',lvl:'all',st:'all',kind:'all',show:10,exp:new Set(),sol:new Set(),sim:null,resetArmed:false};

/* ---------- état persistant ---------- */
function st(){
 if(!S){
  const raw=A().readStore(KEY,null)||{};
  S={q:raw.q&&typeof raw.q==='object'?raw.q:{},o:raw.o&&typeof raw.o==='object'?raw.o:{},sims:Array.isArray(raw.sims)?raw.sims:[]};
 }
 return S;
}
function save(){A().store(KEY,S)}
const byId=(arr,id)=>arr.find(x=>x.id===id);
const chTitle=n=>{const c=A().BY_ID[String(n)];return c?c.title:''};
const pts=n=>n+' pt'+(n>1?'s':'');
function typesetEl(el){
 const mj=window.MathJax;if(!mj||!el)return;
 const f=()=>{if(mj.typesetPromise)mj.typesetPromise([el]).then(()=>{if(window.fitMath)window.fitMath(el)}).catch(e=>console.warn('Formule',e))};
 if(mj.startup&&mj.startup.promise)mj.startup.promise.then(f).catch(()=>{});else f();
}
function fx(k,...a){const F=window.MacroFX;if(F&&F[k])F[k](...a)}
function mount(el){typesetEl(el);if(window.GraphLab&&window.GraphLab.init)window.GraphLab.init(el)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* ---------- liens vers le cours ---------- */
function links(ids){
 const out=(ids||[]).filter(id=>A().BY_ID[id]).map(id=>{const p=A().BY_ID[id],t=p.title.length>58?p.title.slice(0,55)+'…':p.title;return `<a href="#point-${id}" data-to="#point-${id}">${esc(id)} ${rich(t)}</a>`});
 return out.length?`<div class="ex-links"><span>Revoir dans le cours :</span>${out.join('')}</div>`:'';
}

/* ---------- QCM ---------- */
function qScore(q,a){return a==null||a<0?0:(a===q.ans?5:-1)}
function qcmHTML(q,n,o={}){
 const run=o.mode==='run',done=o.mode==='done';
 const pick=o.pick!==undefined?o.pick:(run||done?undefined:st().q[q.id]);
 const answered=pick!==undefined&&pick!==null;
 const reveal=run?false:(done?true:answered);
 const stem=q.mode==='V'?'Laquelle des affirmations suivantes est <strong>VRAIE</strong> ?':'Laquelle des affirmations suivantes est <strong>FAUSSE</strong> ?';
 const act=run?'sim-pick':'pick';
 const opts=q.opts.map((t,i)=>{
  const isAns=i===q.ans,isPick=pick===i;
  let cls='ex-opt';
  if(isPick&&!reveal)cls+=' sel';
  if(reveal&&isAns)cls+=' ok';
  if(reveal&&isPick&&!isAns)cls+=' bad';
  if(reveal&&!isAns&&!isPick)cls+=' dim';
  const mark=reveal&&isAns?'<span class="ex-opt-m" aria-label="bonne réponse">✓</span>':reveal&&isPick&&!isAns?'<span class="ex-opt-m" aria-label="réponse choisie, incorrecte">✗</span>':'';
  return `<button type="button" class="${cls}" data-ex="${act}" data-q="${q.id}" data-i="${i}" ${reveal?'disabled':''} aria-pressed="${isPick}"><span class="ex-opt-l">${LET[i]}</span><span class="ex-opt-t">${rich(t)}</span>${mark}</button>`;
 }).join('');
 const skip=run?`<button type="button" class="ex-opt ex-skip${pick===-1?' sel':''}" data-ex="sim-pick" data-q="${q.id}" data-i="-1" aria-pressed="${pick===-1}"><span class="ex-opt-l">–</span><span class="ex-opt-t">Je ne sais pas <small>(0 point)</small></span></button>`:'';
 let fb='';
 if(reveal){
  const good=pick===q.ans,blank=pick==null||pick<0;
  const head=blank?`<strong>Sans réponse.</strong> La bonne réponse était <b>(${LET[q.ans]})</b>.`:good?`<strong>Correct !</strong>`:`<strong>Pas tout à fait.</strong> La bonne réponse est <b>(${LET[q.ans]})</b>${q.mode==='F'?' (c’est l’affirmation fausse)':''}.`;
  fb=`<div class="ex-why ${good?'good':'miss'}"><p class="ex-why-head">${head}</p><div class="md-body">${md(q.why)}</div>${links(q.pts)}${o.mode==='practice'||(!done&&!run)?`<button type="button" class="btn btn-ghost ex-retry" data-ex="retry" data-q="${q.id}">Refaire cette question</button>`:''}</div>`;
 }
 const head=`<div class="ex-qhead"><span class="ex-num">${n}</span><span class="chip">Chap. ${q.ch}</span><span class="chip lv${q.lvl}" title="${LV[q.lvl][1]}">${LV[q.lvl][0]}</span><span class="chip">${q.mode==='V'?'Vraie':'Fausse'}</span><span class="ex-qtitle">${rich(q.title)}</span></div>`;
 return `<article class="ex-card ex-qcm" id="exq-${q.id}" data-q="${q.id}">${head}<div class="ex-ctx">${rich(q.ctx)}</div><p class="ex-stem">${stem}</p><div class="ex-opts" role="group" aria-label="Choix de réponse">${opts}${skip}</div><div class="ex-fb">${fb}</div></article>`;
}

/* ---------- Exercices ouverts ---------- */
function gradeVal(o,p){const g=st().o[o.id+'.'+p.n];return g==='ok'?p.pts:g==='half'?p.pts/2:g==='ko'?0:null}
function openTotals(o){
 let got=0,graded=0,max=0;
 o.parts.forEach(p=>{const v=gradeVal(o,p);if(v!==null){got+=v;graded++;max+=p.pts}});
 return {got,graded,max,n:o.parts.length};
}
function scoreLabel(o){
 const t=openTotals(o);
 if(!t.graded)return '';
 const f=x=>String(Math.round(x*10)/10).replace('.',',');
 return t.graded===t.n?`<span class="ex-sc full">${f(t.got)} / ${o.total}</span>`:`<span class="ex-sc">${t.graded}/${t.n} corrigées</span>`;
}
function solHTML(o,p,key){
 const g=st().o[key];
 const btn=(v,l)=>`<button type="button" class="ex-g ${g===v?'on '+v:''}" data-ex="grade" data-key="${key}" data-v="${v}" aria-pressed="${g===v}">${l}</button>`;
 return `<div class="ex-sol"><div class="ex-sol-label">Corrigé</div><div class="md-body">${md(p.sol)}</div>${p.graphs.length?`<div class="ex-sol-graphs"><div class="ex-sol-label">Pour visualiser</div>${p.graphs.map(g=>window.GraphLab.html(g)).join('')}</div>`:''}${p.rub?`<div class="ex-rub"><strong>Barème :</strong> ${rich(p.rub)}</div>`:''}<div class="ex-grade" role="group" aria-label="Auto-évaluation"><span>Ta réponse était…</span>${btn('ok','Juste')}${btn('half','Partielle')}${btn('ko','À revoir')}</div></div>`;
}
function partHTML(o,p){
 const key=o.id+'.'+p.n,shown=ui.sol.has(key);
 return `<section class="ex-part" id="exp-${key}" data-key="${key}"><div class="ex-part-q"><span class="ex-qn">${esc(p.n)})</span><div class="ex-qtext">${rich(p.q)}</div><span class="chip ex-pts">${pts(p.pts)}</span></div><div class="ex-part-actions"><button type="button" class="btn btn-outline ex-sol-btn" data-ex="sol" data-key="${key}" aria-expanded="${shown}">${shown?'Masquer le corrigé':'Voir le corrigé'}</button></div>${shown?solHTML(o,p,key):''}</section>`;
}
function openBody(o){
 return `<div class="ex-intro md-body">${md(o.intro)}</div>${o.parts.map(p=>partHTML(o,p)).join('')}<div class="ex-open-foot">${links(o.pts)}<span class="ex-total">Total : ${o.total} points</span></div>`;
}
function openHTML(o){
 const exp=ui.exp.has(o.id);
 return `<article class="ex-card ex-open${exp?' open':''}" id="exo-${o.id}" data-oid="${o.id}"><button type="button" class="ex-open-head" data-ex="toggle" data-id="${o.id}" aria-expanded="${exp}"><span class="ex-badge ${o.id.startsWith('QC')?'qc':o.kind==='Long terme'?'lt':'ct'}">${o.id}</span><span class="ex-open-title"><strong>${rich(o.title)}</strong><small>${o.kind}, chapitre ${o.ch}, ${LV[o.lvl][0].toLowerCase()}, ${o.fmt==='cours'?'question de cours':'exercice'}, ${pts(o.total)}</small></span><span class="ex-open-score" data-score-of="${o.id}">${scoreLabel(o)}</span><span class="ex-chev" aria-hidden="true">▾</span></button>${exp?`<div class="ex-open-body">${openBody(o)}</div>`:''}</article>`;
}

/* ---------- filtres ---------- */
function chapOptions(list,cur){
 const chs=[...new Set(list.map(x=>x.ch))].sort((a,b)=>a-b);
 return `<option value="all">Tous les chapitres</option>${chs.map(c=>`<option value="${c}" ${String(c)===cur?'selected':''}>Chapitre ${c} : ${esc(chTitle(c))}</option>`).join('')}`;
}
function sel(id,label,opts,cur){
 return `<label class="ex-filter"><span>${label}</span><select id="${id}" class="select">${opts.map(([v,l])=>`<option value="${v}" ${String(v)===String(cur)?'selected':''}>${l}</option>`).join('')}</select></label>`;
}
const lvlOpts=[['all','Tous les niveaux'],[1,'Niveau 1 : direct'],[2,'Niveau 2 : type examen'],[3,'Niveau 3 : difficile']];
function qcmList(){
 const Sq=st().q;
 return BANK().qcm.filter(q=>(ui.ch==='all'||String(q.ch)===ui.ch)&&(ui.lvl==='all'||String(q.lvl)===ui.lvl)&&(ui.st==='all'||(ui.st==='todo'&&Sq[q.id]==null)||(ui.st==='wrong'&&Sq[q.id]!=null&&Sq[q.id]!==q.ans)));
}
function openList(){
 return BANK().open.filter(o=>(ui.ch==='all'||String(o.ch)===ui.ch)&&(ui.lvl==='all'||String(o.lvl)===ui.lvl)&&(ui.kind==='all'||(ui.kind==='cours'?o.fmt==='cours':(o.fmt!=='cours'&&o.kind===ui.kind))));
}

/* ---------- onglets ---------- */
function qcmTab(){
 const all=BANK().qcm,list=qcmList(),shown=list.slice(0,ui.show);
 const filters=`<div class="ex-filters">${sel('ex-ch','Chapitre',[['all','Tous les chapitres'],...[...new Set(all.map(q=>q.ch))].sort((a,b)=>a-b).map(c=>[c,'Chapitre '+c+' : '+chTitle(c)])],ui.ch)}${sel('ex-lvl','Difficulté',lvlOpts,ui.lvl)}${sel('ex-st','Statut',[['all','Toutes'],['todo','Pas encore faites'],['wrong','Ratées']],ui.st)}</div>`;
 const info=`<p class="ex-count">${list.length} question${list.length>1?'s':''}${list.length!==all.length?' sur '+all.length:''}. Réponds, puis lis la correction et les liens vers le cours.</p>`;
 const cards=shown.length?shown.map((q,i)=>qcmHTML(q,i+1,{mode:'practice'})).join(''):'<div class="empty-state"><strong>Aucune question dans cette sélection</strong>Change les filtres pour en afficher.</div>';
 const more=list.length>shown.length?`<div class="ex-more"><button type="button" class="btn btn-outline" data-ex="more">Afficher ${Math.min(10,list.length-shown.length)} questions de plus</button></div>`:'';
 return filters+info+cards+more;
}
function openTab(){
 const all=BANK().open,list=openList();
 const filters=`<div class="ex-filters">${sel('ex-ch','Chapitre',[['all','Tous les chapitres'],...[...new Set(all.map(o=>o.ch))].sort((a,b)=>a-b).map(c=>[c,'Chapitre '+c+' : '+chTitle(c)])],ui.ch)}${sel('ex-lvl','Difficulté',lvlOpts,ui.lvl)}${sel('ex-kind','Type',[['all','Tous'],['Long terme','Exercices long terme'],['Court terme','Exercices court terme'],['cours','Questions de cours']],ui.kind)}</div>`;
 const info=`<p class="ex-count">${list.length} exercice${list.length>1?'s':''}. Réponds sur ta feuille, puis ouvre le corrigé question par question et note-toi.</p>`;
 return filters+info+(list.length?list.map(openHTML).join(''):'<div class="empty-state"><strong>Aucun exercice dans cette sélection</strong>Change les filtres.</div>');
}

/* ---------- simulation ---------- */
function pickSim(full){
 /* 8 questions ; le chapitre 10 (dette publique) remplace une fois sur deux la 2e question du chapitre 3 */
 const debt=Math.random()<.5,Q=BANK().qcm,plan=[[[1,2],1],[[3],debt?1:2],[[4],1],[[5],1],[[7],1],[[8],1],[[9],1],...(debt?[[[10],1]]:[])];
 const used=new Set(),out=[];
 for(const [chs,n] of plan){
  let pool=shuffle(Q.filter(q=>chs.includes(q.ch)&&q.lvl>=2&&!used.has(q.id)));
  if(pool.length<n)pool=shuffle(Q.filter(q=>chs.includes(q.ch)&&!used.has(q.id)));
  pool.slice(0,n).forEach(q=>{used.add(q.id);out.push(q)});
 }
 out.sort((a,b)=>a.ch-b.ch);
 const sim={full,ids:out.map(q=>q.id),ans:{},done:false,ex:[]};
 if(full){
  const O=BANK().open.filter(o=>o.fmt!=='cours'&&o.lvl>=2&&o.total>=14&&o.total<=25);
  const lt=shuffle(O.filter(o=>o.kind==='Long terme'))[0],ct=shuffle(O.filter(o=>o.kind==='Court terme'))[0];
  sim.ex=[lt,ct].filter(Boolean).map(o=>o.id);
  sim.ex.forEach(id=>{ui.exp.add(id);byId(BANK().open,id).parts.forEach(p=>{ui.sol.delete(id+'.'+p.n);delete st().o[id+'.'+p.n]})});
  save();
 }
 return sim;
}
function simScore(sim){
 let s=0,good=0,bad=0,blank=0;
 sim.ids.forEach(id=>{const q=byId(BANK().qcm,id),a=sim.ans[id];s+=qScore(q,a);if(a==null||a<0)blank++;else if(a===q.ans)good++;else bad++});
 return {s,good,bad,blank};
}
function exSummary(sim){
 return sim.ex.map(id=>{const o=byId(BANK().open,id),t=openTotals(o);return {o,got:t.got,graded:t.graded,n:t.n}});
}
function simSummaryHTML(sim){
 const r=simScore(sim),f=x=>String(Math.round(x*10)/10).replace('.',',');
 let rows=`<div class="ex-sum-row"><span>Partie III : QCM</span><b>${Math.max(0,r.s)} / ${sim.ids.length*5}</b><small>${r.good} bonne${r.good>1?'s':''} (+5), ${r.bad} fausse${r.bad>1?'s':''} (−1), ${r.blank} sans réponse (0)</small></div>`;
 let tot=Math.max(0,r.s),max=sim.ids.length*5;
 exSummary(sim).forEach(e=>{
  const label=e.o.kind==='Long terme'?'Partie I : long terme':'Partie II : court terme';
  rows+=`<div class="ex-sum-row"><span>${label} (${e.o.id})</span><b>${e.graded?f(e.got)+' / '+e.o.total:'à auto-évaluer'}</b><small>${esc(e.o.title)}${e.graded&&e.graded<e.n?', '+e.graded+'/'+e.n+' questions corrigées':''}</small></div>`;
  tot+=e.got;max+=e.o.total;
 });
 return `<div class="ex-summary" id="ex-sim-summary">${rows}<div class="ex-sum-total"><span>Total estimé</span><b>${f(tot)} / ${max}</b><small>${Math.round(100*tot/max)} %</small></div></div>`;
}
function simTab(){
 const sim=ui.sim,hist=st().sims.slice(-5).reverse();
 if(!sim){
  const h=hist.length?`<div class="ex-hist"><h3>Tes dernières simulations</h3><ul>${hist.map(x=>`<li><span>${new Date(x.t).toLocaleDateString('fr-CH',{day:'numeric',month:'short'})}</span><span>${x.k==='full'?'Examen blanc (QCM)':'Simulation QCM'}</span><b>${x.s} / ${x.m}</b></li>`).join('')}</ul></div>`:'';
  return `<div class="ex-sim-intro"><p>Les examens d’annales durent 2 heures et valent 120 points : <strong>40 points de long terme, 40 de court terme et 40 de QCM</strong> (8 questions, +5 si juste, −1 si fausse, 0 sans réponse). Entraîne-toi dans ces conditions : sans cours, avec calculatrice.</p><div class="ex-sim-cards"><article class="ex-card ex-sim-card"><span class="ex-badge lt">QCM</span><h3>Simulation QCM</h3><p>8 questions tirées au hasard sur tout le cours, 25 minutes. Correction et score à la fin, avec les points négatifs.</p><button type="button" class="btn btn-primary" data-ex="sim-start" data-full="0">Commencer</button></article><article class="ex-card ex-sim-card"><span class="ex-badge ct">EXAMEN</span><h3>Examen blanc</h3><p>8 QCM, un exercice de long terme et un exercice de court terme (environ 1 h 30). Tu t’auto-évalues avec les barèmes.</p><button type="button" class="btn btn-primary" data-ex="sim-start" data-full="1">Commencer</button></article></div></div>${h}`;
 }
 const Q=BANK().qcm;
 const qs=sim.ids.map((id,i)=>qcmHTML(byId(Q,id),i+1,sim.done?{mode:'done',pick:sim.ans[id]===undefined?null:sim.ans[id]}:{mode:'run',pick:sim.ans[id]})).join('');
 const answered=sim.ids.filter(id=>sim.ans[id]!==undefined).length;
 const head=sim.done?`<h2 class="ex-sim-h">Résultat</h2>${simSummaryHTML(sim)}`:`<div class="ex-sim-bar"><strong>${sim.full?'Examen blanc':'Simulation QCM'}</strong><span id="ex-sim-count">${answered} / ${sim.ids.length} réponses</span></div>`;
 const exs=sim.full?sim.ex.map(id=>{const o=byId(BANK().open,id);return `<h2 class="ex-sim-h">${o.kind==='Long terme'?'Partie I : long terme':'Partie II : court terme'}</h2>${openHTML(o)}`}).join(''):'';
 const qhead=`<h2 class="ex-sim-h">${sim.full?'Partie III : ':''}QCM <small>8 questions ; +5 si juste, −1 si fausse, 0 sans réponse</small></h2>`;
 const foot=sim.done?`<div class="ex-more"><button type="button" class="btn btn-outline" data-ex="sim-reset">Refaire une simulation</button></div>`:`<div class="ex-more"><button type="button" class="btn btn-primary" data-ex="sim-submit">Terminer et corriger les QCM</button></div>`;
 return head+exs+qhead+qs+foot;
}

/* ---------- page ---------- */
function stats(){
 const Sq=st().q,Q=BANK().qcm,done=Q.filter(q=>Sq[q.id]!=null),ok=done.filter(q=>Sq[q.id]===q.ans).length;
 let parts=0,graded=0,got=0,max=0;
 BANK().open.forEach(o=>o.parts.forEach(p=>{parts++;const v=gradeVal(o,p);if(v!==null){graded++;got+=v;max+=p.pts}}));
 const best=st().sims.length?Math.max(...st().sims.map(x=>x.s)):null;
 return `<div class="review-stats ex-stats"><div class="stat-card"><strong>${done.length} / ${Q.length}</strong><span>QCM traités${done.length?', '+Math.round(100*ok/done.length)+' % de réussite':''}</span></div><div class="stat-card"><strong>${graded} / ${parts}</strong><span>Questions d’exercices auto-évaluées${max?', '+Math.round(100*got/max)+' % des points':''}</span></div><div class="stat-card"><strong>${best===null?'—':best+' / 40'}</strong><span>Meilleur score en simulation QCM</span></div></div>`;
}
function body(){return ui.tab==='qcm'?qcmTab():ui.tab==='open'?openTab():simTab()}
function view(){
 st();
 const tabs=[['qcm','QCM',BANK().qcm.length],['open','Exercices ouverts',BANK().open.length],['sim','Simulation d’examen','']];
 return `<div class="exam-page"><header class="tool-head"><h1 class="point-title">Entraînement type examen</h1><p class="point-lead">${BANK().qcm.length} QCM et ${BANK().open.length} exercices corrigés, au format des examens passés (AEM Hiver) : QCM « laquelle est vraie / fausse » et exercices ouverts avec barème. Les questions sont originales, mais de même forme, de même difficulté et sur les mêmes notions que les annales et les séries.</p><p class="point-lead">Cherche d’abord seul·e sur papier, puis ouvre le corrigé. Les valeurs ont été recalculées, mais compare toujours avec le cours et les formules du chapitre. Tes résultats restent dans ton navigateur.</p></header><div id="ex-stats">${stats()}</div><div class="ex-tabs" role="tablist" aria-label="Type d’entraînement">${tabs.map(([k,l,n])=>`<button type="button" role="tab" class="ex-tab ${ui.tab===k?'active':''}" aria-selected="${ui.tab===k}" data-ex="tab" data-tab="${k}">${l}${n?`<small>${n}</small>`:''}</button>`).join('')}</div><div id="ex-body">${body()}</div><div class="ex-reset"><button type="button" class="btn btn-ghost" data-ex="reset-all">${ui.resetArmed?'Confirmer : effacer tous mes résultats':'Réinitialiser mes résultats'}</button></div></div>`;
}
function refreshBody(){
 const el=document.querySelector('#ex-body');if(!el)return;
 el.innerHTML=body();mount(el);
}
function refreshStats(){const el=document.querySelector('#ex-stats');if(el)el.innerHTML=stats()}

/* ---------- événements ---------- */
function onClick(e){
 const t=e.target.closest('[data-ex]');
 if(!t||!t.closest('.exam-page'))return;
 const a=t.dataset.ex;
 if(a!=='reset-all'&&ui.resetArmed){ui.resetArmed=false;const b=document.querySelector('[data-ex="reset-all"]');if(b)b.textContent='Réinitialiser mes résultats'}
 if(a==='tab'){
  ui.tab=t.dataset.tab;ui.show=10;
  if(ui.tab!=='qcm')ui.st='all';
  document.querySelectorAll('.ex-tab').forEach(b=>{const on=b.dataset.tab===ui.tab;b.classList.toggle('active',on);b.setAttribute('aria-selected',on)});
  refreshBody();fx('swap',document.querySelector('#ex-body'));fx('reveal',document.querySelector('#ex-body'));
 }else if(a==='pick'){
  const q=byId(BANK().qcm,t.dataset.q);if(!q||st().q[q.id]!=null)return;
  st().q[q.id]=+t.dataset.i;save();
  const card=document.getElementById('exq-'+q.id);
  const n=card.querySelector('.ex-num').textContent;
  card.outerHTML=qcmHTML(q,n,{mode:'practice'});
  mount(document.getElementById('exq-'+q.id));refreshStats();fx('mark',document.getElementById('exq-'+q.id),'fx-answered');
 }else if(a==='retry'){
  const q=byId(BANK().qcm,t.dataset.q);if(!q)return;
  delete st().q[q.id];save();
  const card=document.getElementById('exq-'+q.id),n=card.querySelector('.ex-num').textContent;
  card.outerHTML=qcmHTML(q,n,{mode:'practice'});
  mount(document.getElementById('exq-'+q.id));refreshStats();fx('mark',document.getElementById('exq-'+q.id),'fx-new');
 }else if(a==='more'){
  const before=document.querySelectorAll('#ex-body .ex-card').length;ui.show+=10;refreshBody();[...document.querySelectorAll('#ex-body .ex-card')].slice(before).forEach(c=>fx('mark',c,'fx-new'));
 }else if(a==='toggle'){
  const id=t.dataset.id,o=byId(BANK().open,id);if(!o)return;
  const card=document.getElementById('exo-'+id);
  if(ui.exp.has(id))ui.exp.delete(id);else ui.exp.add(id);
  card.outerHTML=openHTML(o);
  mount(document.getElementById('exo-'+id));if(ui.exp.has(id))fx('mark',document.getElementById('exo-'+id),'fx-open');
 }else if(a==='sol'){
  const key=t.dataset.key,[oid]=key.split('.'),o=byId(BANK().open,oid),p=o.parts.find(x=>oid+'.'+x.n===key);
  if(ui.sol.has(key))ui.sol.delete(key);else ui.sol.add(key);
  const sec=document.getElementById('exp-'+key);
  sec.outerHTML=partHTML(o,p);
  mount(document.getElementById('exp-'+key));if(ui.sol.has(key))fx('mark',document.getElementById('exp-'+key),'fx-open');
 }else if(a==='grade'){
  const key=t.dataset.key,oid=key.split('.')[0],o=byId(BANK().open,oid);
  const cur=st().o[key];
  if(cur===t.dataset.v)delete st().o[key];else st().o[key]=t.dataset.v;
  save();
  const g=st().o[key];
  document.querySelectorAll(`#exp-${CSS.escape(key)} .ex-g`).forEach(b=>{const on=b.dataset.v===g;b.className='ex-g'+(on?' on '+b.dataset.v:'');b.setAttribute('aria-pressed',on)});
  const sc=document.querySelector(`[data-score-of="${oid}"]`);if(sc)sc.innerHTML=scoreLabel(o);
  refreshStats();
  if(ui.sim&&ui.sim.full&&ui.sim.ex.includes(oid)){const s=document.getElementById('ex-sim-summary');if(s&&ui.sim.done)s.outerHTML=simSummaryHTML(ui.sim)}
 }else if(a==='sim-start'){
  ui.sim=pickSim(t.dataset.full==='1');ui.tab='sim';refreshBody();fx('swap',document.querySelector('#ex-body'));window.scrollTo({top:0,behavior:'smooth'});
 }else if(a==='sim-pick'){
  const sim=ui.sim;if(!sim||sim.done)return;
  const i=+t.dataset.i,id=t.dataset.q;
  if(sim.ans[id]===i&&i>=0)delete sim.ans[id];else sim.ans[id]=i;
  const card=document.getElementById('exq-'+id);
  card.querySelectorAll('.ex-opt').forEach(b=>{const on=sim.ans[id]!==undefined&&+b.dataset.i===sim.ans[id];b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
  const c=document.getElementById('ex-sim-count');if(c)c.textContent=sim.ids.filter(x=>sim.ans[x]!==undefined).length+' / '+sim.ids.length+' réponses';
 }else if(a==='sim-submit'){
  const sim=ui.sim;if(!sim||sim.done)return;
  sim.done=true;const r=simScore(sim);
  st().sims.push({t:Date.now(),k:sim.full?'full':'qcm',s:Math.max(0,r.s),m:sim.ids.length*5});
  st().sims=st().sims.slice(-20);save();
  refreshBody();refreshStats();fx('swap',document.querySelector('#ex-body'));window.scrollTo({top:0,behavior:'smooth'});
 }else if(a==='sim-reset'){
  ui.sim=null;refreshBody();fx('swap',document.querySelector('#ex-body'));window.scrollTo({top:0,behavior:'smooth'});
 }else if(a==='reset-all'){
  if(!ui.resetArmed){ui.resetArmed=true;t.textContent='Confirmer : effacer tous mes résultats';return}
  ui.resetArmed=false;S={q:{},o:{},sims:[]};save();ui.exp.clear();ui.sol.clear();ui.sim=null;
  document.querySelector('#main').innerHTML=view();mount(document.querySelector('#main'));fx('reveal',document.querySelector('#main'));
 }
}
function onChange(e){
 const id=e.target.id;if(!/^ex-(ch|lvl|st|kind)$/.test(id||''))return;
 if(id==='ex-ch')ui.ch=e.target.value;
 if(id==='ex-lvl')ui.lvl=e.target.value;
 if(id==='ex-st')ui.st=e.target.value;
 if(id==='ex-kind')ui.kind=e.target.value;
 ui.show=10;refreshBody();fx('swap',document.querySelector('#ex-body'));fx('reveal',document.querySelector('#ex-body'));
}
document.addEventListener('click',onClick);
document.addEventListener('change',onChange);
window.ExamUI={view};
})();
