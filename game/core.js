/* LE POULS DES NATIONS · noyau : registre des chapitres et missions, sauvegardes, progression (4 compétences), journal d’enquête, relations.
   Trois choses sont rangées séparément : l’histoire (choix, relations, fins), la maîtrise du cours (compétences, erreurs) et l’état économique des régions. */
(() => {
  'use strict';
  const MV = window.MV = window.MV || {};
  MV.VERSION = 17;
  MV.esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  MV.$ = (s, r) => (r || document).querySelector(s); MV.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  /* nombres à la française */
  const fr = MV.fr = (x, d = 0) => { if (x == null || !isFinite(x)) return '–'; const s = Math.abs(x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); return (x < 0 && +Math.abs(x).toFixed(d) !== 0 ? '−' : '') + s.join(','); };
  MV.pct = (x, d = 1) => fr(x * 100, d) + ' %';
  MV.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ================= registre ================= */
  MV.CH = []; MV.byRegion = {}; MV.M = {}; MV.order = []; MV.CAST = {}; MV.PEOPLE = {}; MV.INDICES = {}; MV.LETTRES = {}; MV.TALKS = {};
  MV.addChapter = c => { c.missions = c.missions || []; MV.CH[c.n] = c; if (c.id) MV.byRegion[c.id] = MV.byRegion[c.id] || c; };
  MV.addMission = m => { const c = MV.CH[m.ch]; if (!c) throw new Error('chapitre ' + m.ch + ' absent'); m.i = c.missions.length; m.rid = m.rid || c.id; c.missions.push(m); MV.M[m.id] = m; MV.order.push(m.id); };

  /* ================= cours ================= */
  MV.course = () => { if (MV._c) return MV._c; const data = window.COURS_DATA || [], bank = window.EXAM_BANK || { qcm: [], open: [] }; return (MV._c = { data, by: Object.fromEntries(data.map(p => [p.id, p])), bank }); };

  /* ================= état ================= */
  const settings0 = () => ({ music: 0.55, sfx: 0.7, voice: true, voiceRate: 1, textSpeed: 'normal', auto: true, quality: 'high', day: 'auto', mouseSens: 1, mouseCam: 'glisser', mouseV: 2, fontScale: 1, reduce: false, guide: true });
  /* v30 : chaque partie a son numéro ; la même partie se reconnaît d’un appareil à l’autre */ MV.numero = () => { const A = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < 9; i++) s += A[Math.floor(Math.random() * A.length)]; return s; };
  const fresh = () => ({
    id: MV.numero(), v: MV.VERSION, name: 'Sora', pron: 'f', look: null, created: Date.now(), updated: Date.now(), played: 0, sandbox: false,
    region: 'lumina', world: null, started: false,
    ch: {}, m: {},                                           /* aventure : chapitres et missions */
    rel: {}, flags: {}, choices: {}, met: {}, letters: {}, clues: {}, ends: {}, final: null, epilogue: 0,
    comp: {}, err: [], stats: { answered: 0, first: 0, best: 0, streak: 0 },     /* maîtrise du cours */
    eco: {}                                                  /* paramètres des modèles régionaux */
  });
  const NS = 'pouls-', MAX = 6; MV.MAX_SLOTS = MAX;
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del: k => { try { localStorage.removeItem(k); } catch (e) { } } };
  const parse = s => { try { return JSON.parse(s || 'null'); } catch (e) { return null; } };
  const read = n => parse(ls.get(NS + 'slot-' + n));
  MV.slot = (parse(ls.get(NS + 'index')) || {}).current || 1;
  const old = () => { /* réglages de l’ancienne version (volumes, graphismes) : repris une seule fois, les anciennes parties ne sont ni lues ni effacées */ for (let n = 1; n <= 6; n++) { const o = parse(ls.get('macroverse-slot-' + n)); if (o && o.settings) return o.settings; } return null; };
  { const lu = parse(ls.get(NS + 'settings')) || old() || {}; /* v23 : la caméra tourne tant que le clic est tenu ; l’ancien réglage par défaut (souris capturée) est remplacé une fois */ if (lu.mouseV !== 2) { delete lu.mouseCam; lu.mouseV = 2; } MV.settings = Object.assign(settings0(), lu); }
  if (!['high', 'eco', 'mini', '2d'].includes(MV.settings.quality)) MV.settings.quality = 'high';
  if (!MV.settings.v18) { MV.settings.auto = true; MV.settings.v18 = 1; } /* l’ancien bouton ⏸ des cinématiques coupait la lecture automatique pour toujours */
  MV.saveSettings = () => ls.set(NS + 'settings', JSON.stringify(MV.settings));
  const attach = s => { Object.defineProperty(s, 'settings', { get: () => MV.settings, enumerable: false, configurable: true }); return s; };
  MV.state = attach(fresh()); MV.neuf = fresh;
  MV.merge = s => attach(Object.assign(fresh(), s || {}, { stats: Object.assign(fresh().stats, (s || {}).stats) }));
  MV.listSlots = () => { const out = []; for (let n = 1; n <= MAX; n++) { const s = read(n); if (s) out.push({ n, s, done: Object.values(s.m || {}).filter(x => x.s === 'done').length }); } return out; };
  MV.freeSlot = () => { for (let n = 1; n <= MAX; n++) if (!read(n)) return n; return 0; };
  MV.useSlot = n => { MV.slot = n; ls.set(NS + 'index', JSON.stringify({ current: n })); };
  MV.lisSlot = n => read(n); MV.poseSlot = (n, s) => { const ok = ls.set(NS + 'slot-' + n, JSON.stringify(s)); if (window.MVVoyage) MVVoyage.secours(); return ok; };
  MV.hasSave = () => !!read(MV.slot);
  MV.load = n => { if (n) MV.useSlot(n); MV.state = MV.merge(read(MV.slot)); return MV.state; };
  MV.newGame = (o = {}) => { const n = MV.freeSlot(); if (!n) return 0; MV.useSlot(n); MV.state = attach(fresh()); if (o.sandbox) { MV.state.sandbox = true; MV.state.started = true; } MV.save(true); return n; };
  MV.deleteSlot = n => { ls.del(NS + 'slot-' + n); if (window.MVVoyage) MVVoyage.copie(); if (n === MV.slot) { const l = MV.listSlots().sort((a, b) => b.s.updated - a.s.updated); if (l.length) MV.load(l[0].n); else { MV.useSlot(1); MV.state = attach(fresh()); } } };
  let tm = 0; MV.saveOK = true;
  MV.save = now => { const go = () => { MV.state.updated = Date.now(); if (MV.state.started || MV.state.look) { MV.saveOK = ls.set(NS + 'slot-' + MV.slot, JSON.stringify(MV.state)); if (window.MVVoyage) MVVoyage.secours(); } }; clearTimeout(tm); if (now) go(); else tm = setTimeout(go, 250); };
  /* export / import : la partie voyage entre l’ordinateur et le téléphone */
  MV.exportJSON = () => JSON.stringify({ jeu: 'Le Pouls des Nations', version: MV.VERSION, date: new Date().toISOString(), etat: MV.state }, null, 1);
  MV.importJSON = txt => { const o = parse(txt); const s = o && o.etat; if (!s || typeof s !== 'object' || !s.m || !s.comp) return { ok: false, why: 'Ce fichier n’est pas une sauvegarde du Pouls des Nations.' }; const n = MV.freeSlot(); if (!n) return { ok: false, why: 'Les ' + MAX + ' emplacements sont pleins : supprime une partie d’abord.' }; MV.useSlot(n); MV.state = MV.merge(s); MV.save(true); return { ok: true, n }; };

  /* ================= déroulement ================= */
  MV.ms = id => (MV.state.m[id] = MV.state.m[id] || { s: 'new', k: 0, q: {} });
  MV.done = id => (MV.state.m[id] || {}).s === 'done';
  MV.cs = n => (MV.state.ch[n] = MV.state.ch[n] || {});
  MV.chapterDone = n => { const c = MV.CH[n]; return !!c && c.missions.length > 0 && c.missions.every(m => MV.done(m.id)); };
  MV.chapterOpen = n => { if (!MV.CH[n]) return false; if (MV.state.sandbox || n === 0) return true; for (let k = 0; k < n; k++) if (MV.CH[k] && !MV.chapterDone(k)) return false; return true; };
  MV.available = m => MV.state.sandbox || (MV.chapterOpen(m.ch) && MV.CH[m.ch].missions.slice(0, m.i).every(x => MV.done(x.id)));
  /* mission en cours, sinon la prochaine de l’histoire */
  MV.current = () => { const a = MV.state.active; if (a && MV.M[a] && !MV.done(a)) return MV.M[a]; if (MV.state.sandbox) return null; const id = MV.order.find(i => !MV.done(i)); return id ? MV.M[id] : null; };
  MV.countDone = () => MV.order.filter(MV.done).length;

  /* ================= compétences : mécanisme, modèle, calcul, interprétation ================= */
  MV.COMP = { meca: ['⚙️', 'Mécanisme'], modele: ['🧭', 'Modèle'], calcul: ['🧮', 'Calcul'], interp: ['💬', 'Interprétation'] };
  MV.ETATS = ['Pas encore vue', 'Découverte', 'Compréhension', 'Maîtrise'];
  const cp = f => (MV.state.comp[f] = MV.state.comp[f] || {});
  MV.see = f => { const c = cp(f); if (!c.seen) { c.seen = Date.now(); MV.save(); } };
  MV.credit = (fiches, comp, ok) => { (fiches || []).forEach(f => { const c = cp(f); c.seen = c.seen || Date.now(); if (ok) c[comp] = 1; }); MV.save(); };
  MV.mastery = f => { const c = MV.state.comp[f]; if (!c || !c.seen) return 0; const n = Object.keys(MV.COMP).filter(k => c[k]).length; return n >= 4 ? 3 : n >= 1 ? 2 : 1; };
  MV.masteryOf = m => { const c = {}; Object.keys(MV.COMP).forEach(k => { c[k] = (m.fiches || []).some(f => (MV.state.comp[f] || {})[k]); }); return c; };
  /* erreurs fréquentes : gardées pour les révisions ciblées */
  MV.fail = (mid, q, label) => { const L = MV.state.err, e = L.find(x => x.m === mid && x.q === q); if (e) { e.n++; e.t = Date.now(); } else L.unshift({ m: mid, q, l: label, n: 1, t: Date.now() }); MV.state.err = L.slice(0, 80); MV.save(); };
  MV.fix = (mid, q) => { MV.state.err = MV.state.err.filter(x => !(x.m === mid && x.q === q)); MV.save(); };

  /* ================= récit : relations, drapeaux, choix ================= */
  MV.rel = (id, d) => { if (d) { MV.state.rel[id] = Math.max(-5, Math.min(10, (MV.state.rel[id] || 0) + d)); MV.save(); } return MV.state.rel[id] || 0; };
  MV.flag = (k, v) => { if (v !== undefined) { MV.state.flags[k] = v; MV.save(); } return MV.state.flags[k]; };
  MV.HUMEUR = r => r >= 6 ? 'Confiance totale' : r >= 3 ? 'T’apprécie beaucoup' : r >= 1 ? 'T’apprécie' : r <= -3 ? 'Fâché' : r <= -1 ? 'Méfiance' : 'Neutre';
  /* textes accordés : {il|elle} suit le pronom choisi, {nom} le prénom */
  MV.voix = s => String(s ?? '').replace(/\{nom\}/g, (MV.state.name || 'Sora') === 'Sora' ? 'Sora' : '{nom}').replace(/\{([^{}|\\]*)\|([^{}|\\]*)\}/g, (m, a, b) => MV.state.pron === 'm' ? a : b);
  MV.txt = s => String(s ?? '').replace(/\{nom\}/g, MV.state.name || 'Sora').replace(/\{([^{}|\\]*)\|([^{}|\\]*)\}/g, (m, a, b) => MV.state.pron === 'm' ? a : b);

  /* ================= journal d’enquête ================= */
  MV.CATS = { auto: ['🌧️', 'Crise économique autonome', 'Un mécanisme économique suffit à l’expliquer.'], inst: ['🏛️', 'Décision institutionnelle ou erreur politique', 'Quelqu’un a décidé, ou s’est trompé.'], zero: ['⭕', 'Indice lié à l’Architecture Zéro', 'Le Cercle a laissé une trace.'] };
  MV.clue = id => { const s = MV.state.clues; if (!s[id] && MV.INDICES[id]) { s[id] = { t: Date.now(), cat: null }; MV.save(); return true; } return false; };
  MV.classify = (id, cat) => { const c = MV.state.clues[id]; if (c) { c.cat = cat; c.n = (c.n || 0) + 1; MV.save(); } };

  /* ================= état économique des régions (lu par les cartes, le médaillon et les écrans) ================= */
  MV.eco = rid => Object.assign({}, (MV.byRegion[rid] && MV.byRegion[rid].eco) || {}, MV.state.eco[rid] || {});
  MV.setEco = (rid, o) => { MV.state.eco[rid] = Object.assign({}, MV.state.eco[rid] || {}, o); MV.save(); };
  MV.indic = rid => { const c = MV.byRegion[rid]; if (!c || !c.indic) return []; try { return c.indic(MV.eco(rid), window.ECO).filter(Boolean); } catch (e) { console.error(e); return []; } };
})();
