/* LE POULS DES NATIONS · kit de mise en forme extrait automatiquement de script.js (tools/build_game_kit.py) */
(()=>{'use strict';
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

window.MVKit={esc,rich,md,toTex,fmCard,proofHtml,figHtml,fitMath};
})();
