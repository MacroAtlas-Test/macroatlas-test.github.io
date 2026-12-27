/* LE POULS DES NATIONS · langage de récit : scènes jouées, dialogues à choix, missions en 6 blocs.
   Tout le scénario est écrit en texte lisible (game/data/*.js) ; ce fichier le transforme en instructions.
   SCÈNE     qui [geste+geste] {humeur} >à_qui: réplique · * qui verbe args (*! attend la fin) · @ plan · ~ pause · # musique|son|meteo|heure…
   CHOIX     ? question / - réponse | rel hector 1 | flag x / … / .        (imbriqués : ?? -- ..)
   LOGIQUE   [si cond] [sinon] [fin] · + rel|flag|indice|lettre|ending … · -> noeud
   NOMBRES   {{expression JS avec ECO et D | décimales}} : les résultats affichés viennent toujours du moteur économique. */
(() => {
  'use strict';
  const MV = window.MV;
  const ENV = ['ECO', 'D', 'MV', 'f', 'rel', 'fait', 'vu', 'choix'];
  const env = x => [window.ECO, window.ECO && window.ECO.D, MV, MV.state.flags, id => MV.rel(id), id => MV.done(id), id => (MV.state.met[id] || {}).n || 0, MV.state.choices];
  const cache = {}; const calc = MV.calc = src => { try { const g = cache[src] || (cache[src] = new Function(...ENV, 'return (' + src + ')')); return g(...env()); } catch (e) { console.error('calcul', src, e.message); return NaN; } };
  /* {{expr|d}} : nombre à la française ; {{expr|%1}} : pourcentage */
  const RX = /\{\{([\s\S]+?)(?:\|(%?)(\d))?\}\}/g, val = (e, p, d) => { const v = calc(e); return typeof v === 'number' ? (p ? MV.pct(v, +(d || 0)) : MV.fr(v, +(d || 0))) : String(v); };
  /* dans une formule, la virgule et les espaces s’écrivent autrement */
  const tpl = MV.tpl = s => { s = String(s ?? ''); if (!s.includes('{{')) return s; return s.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/).map((x, i) => x.replace(RX, (m, e, p, d) => { const v = val(e, p, d); return i % 2 ? v.replace(/,/g, '{,}').replace(/\u202f/g, '\\,').replace(/−/g, '-').replace(/%/g, '\\%') : v; })).join(''); };
  const T = MV.T = s => MV.txt(tpl(s));

  /* ================= analyse d’un bloc de scène ================= */
  const say = s => { const m = s.match(/^([\wÀ-ÿ-]+)\s*((?:\[[^\]]*\]|\{[^}]*\}|>\S+|\s)*):\s*([\s\S]*)$/); if (!m) return null; const g = (m[2].match(/\[([^\]]*)\]/) || [])[1], mood = (m[2].match(/\{([^}]*)\}/) || [])[1], to = (m[2].match(/>(\S+)/) || [])[1]; return { k: 'say', who: m[1].toLowerCase(), t: m[3], g: g ? g.split('+').map(x => x.trim()) : null, mood: mood || null, to: to || null }; };
  const mods = L => { const o = { set: [] }; for (const x of L) { const s = x.trim(); if (!s) continue; const m = s.match(/^si\s+(.*)$/); if (m) o.si = m[1]; else if (s.startsWith('->')) o.go = s.slice(2).trim(); else if (s === 'une fois') o.once = 1; else o.set.push(s); } return o; };
  function parse(txt) {
    const L = String(txt).split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('//')); let i = 0;
    const block = stop => { const out = []; while (i < L.length) { const s = L[i]; if (stop && stop(s)) return out; i++; let m;
      if (s[0] === '*' && /^\*!?\s/.test(s)) { const w = s[1] === '!', p = s.slice(w ? 2 : 1).trim().split(/\s+/); out.push({ k: 'act', who: p[0], verb: p[1], args: p.slice(2), wait: w }); }
      else if (s[0] === '@') { const p = s.slice(1).trim().split(/\s+/); out.push({ k: 'cam', shot: p[0], args: p.slice(1) }); }
      else if (s[0] === '~') out.push({ k: 'wait', t: parseFloat(s.slice(1)) || 1 });
      else if (s[0] === '#') { const p = s.slice(1).trim().split(/\s+/); out.push({ k: 'fx', name: p[0], args: p.slice(1) }); }
      else if ((m = s.match(/^(\?+)\s*(.*)$/))) { const d = m[1].length, opt = new RegExp('^-{' + d + '}\\s+(.*)$'), end = '.'.repeat(d), c = { k: 'choice', t: m[2], o: [] }; while (i < L.length && L[i] !== end) { const q = L[i].match(opt); if (!q) { console.warn('choix : ligne inattendue', L[i]); i++; continue; } i++; const p = q[1].split(' | '); const o = Object.assign({ t: p[0].trim() }, mods(p.slice(1))); o.b = block(x => x === end || opt.test(x)); c.o.push(o); } i++; out.push(c); }
      else if ((m = s.match(/^\[si\s+(.*)\]$/))) { const c = { k: 'if', c: m[1], a: null, b: [] }; c.a = block(x => /^\[(sinon|fin)\]$/.test(x)); if (L[i] === '[sinon]') { i++; c.b = block(x => x === '[fin]'); } i++; out.push(c); }
      else if ((m = s.match(/^->\s*(\S+)$/))) out.push({ k: 'go', to: m[1] });
      else if (s[0] === '+') out.push({ k: 'set', t: s.slice(1).trim() });
      else { const q = say(s); if (q) out.push(q); else { const last = out[out.length - 1]; if (last && last.k === 'say') last.t += ' ' + s; else console.warn('récit : ligne ignorée', s); } } } return out; };
    return block(null);
  }
  MV.parseScene = parse;

  /* effets : rel hector 1 · flag lettre · indice i1 · lettre 1 · choix x=y · eco lumina clé=valeur */
  MV.apply = s => { const p = s.split(/\s+/); switch (p[0]) { case 'rel': MV.rel(p[1], +(p[2] || 1)); if (MV.ui && MV.ui.relPop) MV.ui.relPop(p[1], +(p[2] || 1)); break; case 'flag': MV.flag(p[1], p[2] === undefined ? 1 : p[2] === '0' ? 0 : p[2]); break; case 'choix': { const [k, v] = s.slice(6).split('='); MV.state.choices[k.trim()] = v.trim(); MV.save(); } break; case 'indice': if (MV.clue(p[1]) && MV.ui && MV.ui.cluePop) MV.ui.cluePop(p[1]); break; case 'lettre': if (!MV.state.letters[p[1]]) { MV.state.letters[p[1]] = { t: Date.now(), open: 0 }; MV.save(); if (MV.ui && MV.ui.letterPop) MV.ui.letterPop(p[1]); } break; case 'ouvre': { const l = MV.state.letters[p[1]] || (MV.state.letters[p[1]] = { t: Date.now() }); l.open = 1; MV.save(); } break; case 'rev': { const c = MV.state.clues[p[1]]; if (c) { c.rev = s.split(/\s+/).slice(2).join(' '); MV.save(); if (MV.ui && MV.ui.cluePop) MV.ui.cluePop(p[1], 1); } } break; case 'eco': { const o = {}; p.slice(2).forEach(x => { const [k, v] = x.split('='); o[k] = +v; }); MV.setEco(p[1], o); } break; default: console.warn('effet inconnu', s); } };

  /* ================= lecture ================= */
  /* io : say(b) → 'suite' | 'passer' ; act, cue, wait, fx, choose(c, options) → index */
  /* repères où les acteurs d’une scène vont se placer : la mise en scène y évite les passants */
  MV.reperes = s => { if (s._ou) return s._ou; const R = new Set(), vus = new Set(Object.keys(s.cast || {}).concat('sora')); const voir = L => (L || []).forEach(b => { if (b.k === 'act' && /^(va|entre|assis|la|apparait)$/.test(b.verb)) { const q = b.args.find(x => !/^(court|vite|lent)$/.test(x)); if (q && !vus.has(q)) R.add(q); } else if (b.k === 'choice') b.o.forEach(o => voir(o.b)); else if (b.k === 'if') { voir(b.a); voir(b.b); } }); voir(s.b); return s._ou = [...R]; };
  MV.play = async (prog, io, nodes) => {
    const st = { skip: false };
    const run = async list => { for (const b of list) { if (io.dead && io.dead()) return { end: 1 };
      switch (b.k) {
        case 'say': if (st.skip) break; if (await io.say(Object.assign({}, b, { t: T(b.t), v: MV.voix(tpl(b.t)) })) === 'passer') { st.skip = true; if (io.skipped) io.skipped(); } break;
        case 'act': if (st.skip) { if (io.quick) io.quick(b); break; } { const p = io.act(b); if (b.wait || (p && p.attend)) await p; /* attend : le lecteur demande un instant (une entrée, un départ se voient) */ } break;
        case 'cam': if (!st.skip) io.cue(b); break;
        case 'wait': if (!st.skip) await io.wait(b.t, b); /* b : le lecteur regarde la suite */ break;
        case 'fx': await io.fx(b, st.skip); break;
        case 'set': MV.apply(b.t); break;
        case 'go': return { go: b.to };
        case 'if': { const r = await run(calc(b.c) ? b.a : b.b); if (r) return r; } break;
        case 'choice': { const O = b.o.filter(o => (!o.si || calc(o.si)) && !(o.once && MV.state.flags['_1' + (io.id || '') + o.t])); if (!O.length) break; const w = st.skip; st.skip = false; const n = await io.choose(b, O.map(o => T(o.t)), w); if (n == null || n < 0) return { end: 1 }; const o = O[n]; if (o.once) MV.flag('_1' + (io.id || '') + o.t, 1); o.set.forEach(MV.apply); if (io.chosen) io.chosen(o, n); const r = await run(o.b); if (r) return r; if (o.go) return { go: o.go }; } break;
      } } return null; };
    let r = await run(prog), n = 0; while (r && r.go && r.go !== 'fin' && nodes && n++ < 200) { const q = nodes[r.go]; if (!q) { console.warn('noeud absent', r.go); break; } if (io.node) io.node(r.go); r = await run(q.b); } return st;
  };

  /* ================= analyse d’un fichier de chapitre ================= */
  const kv = s => { const o = {}; (s.match(/[\wÀ-ÿ.-]+=(?:"[^"]*"|\S+)/g) || []).forEach(x => { const i = x.indexOf('='); o[x.slice(0, i)] = x.slice(i + 1).replace(/^"|"$/g, ''); }); return o; };
  const SCN = new Set(['lieu', 'rid', 'at', 'npc', 'sora', 'jour', 'pluie', 'brume', 'gris', 'mus', 'cache', 'reste', 'titre', 'sobre', 'garde', 'fondu']);
  const scn = (head, body) => { const h = kv(head), o = { cast: {}, k: 'scene', b: parse(body) }; for (const k in h) { if (!SCN.has(k)) { o.cast[k] = h[k] === 'ici' ? true : h[k]; continue; } o[k] = h[k]; } if (o.at) o.at = o.at.split(',').map(Number); if (o.cache) o.hidden = o.cache.split(','); return o; };
  const Q_KEYS = /^(rappel|rep|tol|unite|dec|piege|indice|sol|cat|formule|jetons|plot|param|but|texte|repere|fiches|titre|essais|debut):\s?(.*)$/;
  function questions(body) {
    const out = []; let q = null, last = null; const add = (k, v) => { q[k] = v; last = [q, k]; };
    for (const raw of body.split('\n')) { const s = raw.trim(); if (s.startsWith('//')) continue; let m;
      if ((m = s.match(/^\?\s*(\w+)\s+(meca|modele|calcul|interp|avis)\s*\|\s*(.*)$/))) { q = { k: m[1], comp: m[2], q: m[3], o: [], piege: [], param: [] }; out.push(q); last = [q, 'q']; continue; }
      if (!q) { if (s) console.warn('travail : ligne hors question', s); continue; }
      if (!s) { if (last && typeof last[0][last[1]] === 'string') last[0][last[1]] += '\n'; continue; }
      if ((m = s.match(Q_KEYS))) { const k = m[1], v = m[2]; if (k === 'piege') { const [e, t] = v.split(' :: '); q.piege.push({ v: e, t }); last = [q.piege[q.piege.length - 1], 't']; } else if (k === 'param') { const p = v.split('|').map(x => x.trim()); q.param.push({ k: p[0], min: +p[1], max: +p[2], step: +p[3], v: +p[4], t: p[5], u: p[6] || '', d: p[7] ? +p[7] : null }); last = null; } else if (k === 'cat') { q.cat = v.split('|').map(x => { const [a, b] = x.split('='); return [a.trim(), b.trim()]; }); last = null; } else if (k === 'jetons') { q.jetons = v.split(' ; ').map(x => x.trim()); last = null; } else add(k, v); continue; }
      if ((m = s.match(/^([+\-*])\s+(.*)$/)) && ['qcm', 'multi', 'choix', 'courbe'].includes(q.k)) { const [a, fb] = m[2].split(' :: '); const p = a.split(' @ '), w = p[0].split(' | '); q.o.push({ ok: m[1] === '+', t: w[0].trim(), set: w.slice(1).map(x => x.trim()), fb: fb || '', go: p[1] ? Object.fromEntries(p[1].trim().split(/\s+/).map(x => { const [k, v] = x.split('='); return [k, +v]; })) : null }); last = [q.o[q.o.length - 1], 'fb']; continue; }
      if (q.k === 'tri' && (m = s.match(/^o\s+(\S+)\s*\|\s*(.*)$/))) { const [t, fb] = m[2].split(' :: '); q.o.push({ c: m[1], t: t.trim(), fb: fb || '' }); last = [q.o[q.o.length - 1], 'fb']; continue; }
      if (q.k === 'ordre' && (m = s.match(/^#\s*(.*)$/))) { const [t, fb] = m[1].split(' :: '); q.o.push({ t, fb: fb || '' }); last = [q.o[q.o.length - 1], 'fb']; continue; }
      if (last) last[0][last[1]] += (last[0][last[1]] ? '\n' : '') + s; else q.q += '\n' + s; }
    return out;
  }
  const lines = s => s.split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('//'));
  function mission(head, body, ch) {
    const [id, t] = head.split('|').map(s => s.trim()); const m = { id, t, ch, steps: [], fiches: [], niveau: 1 }; const parts = body.split(/^---\s*/m); lines(parts[0]).forEach(l => { const q = l.match(/^(\w+):\s*(.*)$/); if (!q) return; const [, k, v] = q; m[k] = k === 'fiches' ? v.split(/\s+/).filter(Boolean) : k === 'niveau' ? +v : v; });
    for (const p of parts.slice(1)) { const n = p.indexOf('\n'), h = (n < 0 ? p : p.slice(0, n)).trim(), b = n < 0 ? '' : p.slice(n + 1), w = h.split(/\s+/)[0], rest = h.slice(w.length).trim();
      if (w === 'aller') { const [a, txt, tip] = rest.split('|').map(s => s.trim()); const i = a.indexOf(':'), ty = a.slice(0, i), v = a.slice(i + 1); const [vid, rid] = v.split('@'); m.steps.push({ k: 'aller', type: ty, id: vid, rid: rid || null, t: txt || '', tip: tip || '' }); }
      else if (w === 'scene') m.steps.push(scn(rest, b));
      else if (w === 'donnees') { const d = { k: 'donnees', type: rest.split('|')[0].trim() || 'fictives', t: (rest.split('|')[1] || '').trim(), rows: [], hyp: [], note: [] }; lines(b).forEach(l => { if (l[0] === '!') d.hyp.push(l.slice(1).trim()); else if (l[0] === '>') d.note.push(l.slice(1).trim()); else if (l.startsWith('plot:')) d.plot = l.slice(5).trim(); else if (l.startsWith('exact:')) d.exact = l.slice(6).trim(); else d.rows.push(l[0] === '|' ? Object.assign([''].concat(l.slice(1).split(' | ').map(x => x.trim())), { tete: 1 }) : l.split(' | ').map(x => x.trim())); }); m.steps.push(d); }
      else if (w === 'objectif') m.steps.push({ k: 'objectif', t: b.trim() });
      else if (w === 'travail') m.steps.push({ k: 'travail', q: questions(b) });
      else if (w === 'final') { const g = []; lines(b).forEach(l => { let q; if ((q = l.match(/^#\s*(\w+)\s*\|\s*(.*)$/))) g.push({ k: q[1], t: q[2], o: [] }); else if ((q = l.match(/^\*\s*(\w+)\s*\|\s*(.*)$/))) { const [t, d] = q[2].split(' :: '); g[g.length - 1].o.push({ v: q[1], t, d: d || '' }); } }); m.steps.push({ k: 'final', g }); }
      else if (w === 'correction') { const c = Array(7).fill(''); let cur = -1; b.split('\n').forEach(l => { const q = l.trim().match(/^([1-7])\.\s+(.*)$/); if (q && +q[1] === cur + 2) { cur = +q[1] - 1; c[cur] = q[2]; } else if (cur >= 0) c[cur] += '\n' + l.trim(); }); m.steps.push({ k: 'correction', c: c.map(s => s.trim()), go: rest || '' }); }
      else if (w === 'suite') m.steps.push({ k: 'suite', set: lines(b).filter(l => l[0] === '+').map(l => l.slice(1).trim()), t: lines(b).filter(l => l[0] !== '+').join('\n') });
      else console.warn('bloc inconnu', id, h); }
    return m;
  }
  /* === chapitre … / === mission … / === scene nom … / === perso … */
  MV.chapitre = (n, meta, txt) => { const c = Object.assign({ n, scenes: {}, missions: [] }, meta); MV.addChapter(c); const parts = String(txt).split(/^===\s*/m).slice(1); for (const p of parts) { const i = p.indexOf('\n'), h = p.slice(0, i).trim(), b = p.slice(i + 1), w = h.split(/\s+/)[0], rest = h.slice(w.length).trim(); if (w === 'mission') MV.addMission(mission(rest, b, n)); else if (w === 'scene') { const nom = rest.split(/\s+/)[0]; c.scenes[nom] = scn(rest.slice(nom.length), b); } else if (w === 'indice') { const [id, t, cats] = rest.split('|').map(s => s.trim()); MV.INDICES[id] = { id, t, ch: n, vrai: (cats || '').split(/\s+/).filter(Boolean), d: b.trim() }; } else if (w === 'lettre') { const [id, t] = rest.split('|').map(s => s.trim()); MV.LETTRES[id] = { id, t, d: b.trim() }; } else console.warn('section inconnue', h); } return c; };

  /* ================= habitants : portrait, routine, dialogue en arbre =================
     === id | Nom | métier      look: … · routine: … · poste: … · humeur: … · trait: …      --- noeud [| si condition]  … */
  const ALIAS = { body: { strong: 'broad' }, top: { shirt: 'tshirt', vest: 'jacket', coat: 'tunic', robe: 'dress' }, acc: { headphones: 'headset', beret: 'beanie' }, hair: { balding: 'bald', slick: 'side' } };
  const LOOK = s => { const o = {}; s.split(/\s+/).forEach(x => { const [k, v] = x.split('='); if (v === undefined) { if (x === 'f' || x === 'm') o.sex = x; return; } o[k] = /^-?[\d.]+$/.test(v) ? +v : (ALIAS[k] && ALIAS[k][v]) || v; }); if (['scarf', 'tie', 'bowtie', 'necklace'].includes(o.acc)) { o.neck = o.acc; delete o.acc; } return o; };
  MV.habitants = (rid, txt) => { const L = MV.PEOPLE[rid] = MV.PEOPLE[rid] || []; for (const p of String(txt).split(/^===\s*/m).slice(1)) { const i = p.indexOf('\n'), [id, name, job] = p.slice(0, i).split('|').map(s => s.trim()), parts = p.slice(i + 1).split(/^---\s*/m); const d = { id, name, job, rid, look: {}, nodes: {}, order: [] }; lines(parts[0]).forEach(l => { const q = l.match(/^(\w+):\s*(.*)$/); if (!q) return; if (q[1] === 'look') d.look = LOOK(q[2]); else d[q[1]] = q[2]; }); for (const b of parts.slice(1)) { const n = b.indexOf('\n'), [nom, c] = b.slice(0, n).split('|').map(s => s.trim()); d.nodes[nom] = { b: parse(b.slice(n + 1)), si: c ? c.replace(/^si\s+/, '') : null, nom }; d.order.push(nom); } if (!Object.keys(d.look).length && MV.CAST[id]) d.look = MV.CAST[id].look; L.push(d); if (!MV.CAST[id]) MV.CAST[id] = { name, role: job, look: d.look, rid }; MV.TALKS[rid + ':' + id] = d; MV.TALKS[id] = MV.TALKS[id] || d; } };
  MV.talkOf = (id, rid) => MV.TALKS[rid + ':' + id] || MV.TALKS[id];
  /* choisit le début de la conversation : premier contact, nouveauté de l’histoire, sinon retrouvailles */
  MV.talkStart = (id, rid) => { const d = MV.talkOf(id, rid); if (!d) return null; const met = MV.state.met[id] || {}, seen = met.nodes || {}; if (!seen[d.rid + '.debut'] && !(met.n && d.rid === (MV.CAST[id] || {}).rid) && d.nodes.debut && (!d.nodes.debut.si || calc(d.nodes.debut.si))) return 'debut'; for (let i = d.order.length - 1; i >= 0; i--) { const n = d.order[i], q = d.nodes[n]; if (q.si && !seen[d.rid + '.' + n] && calc(q.si)) return n; } return d.nodes.retour ? 'retour' : d.nodes.debut ? 'debut' : d.order[0]; };
  MV.meet = (id, node, rid) => { const rd = (MV.talkOf(id, rid) || {}).rid || ''; const m = MV.state.met[id] = MV.state.met[id] || { n: 0, nodes: {} }; m.nodes[rd + '.' + node] = 1; m.n++; m.t = Date.now(); MV.save(); };
  /* personnages de l’histoire : id | nom | rôle | look */
  MV.distribution = txt => lines(txt).forEach(l => { const [id, name, role, look] = l.split('|').map(s => s.trim()); MV.CAST[id] = { name, role, look: LOOK(look || ''), story: true }; });
})();
