/* LE POULS DES NATIONS · son : musiques de fond (fondus enchaînés), bruitages et ambiances (vrais enregistrements, sons.js), voix enregistrées des personnages. */
(() => {
  'use strict';
  const A = window.MVAudio = {};
  let unlocked = false, pending = null, ctx = null, master = null, mondeG = null, uiG = null;
  const decks = [new Audio(), new Audio()]; let cur = 0, curKey = null, fadeTimer = 0, duck = 1;
  decks.forEach(d => { d.loop = true; d.preload = 'auto'; d.volume = 0; });
  const S = () => (window.MV && MV.state && MV.state.settings) || {}; let vEl = null;
  const vol = () => (S().music ?? 0.6) * duck;
  /* sous une voix, la musique s’efface en douceur ; elle ne remonte que si le silence dure (pas de va-et-vient entre deux répliques) */
  let duckC = 1, duckI = 0, duckW = 0;
  function baisse(c) {
    clearTimeout(duckW); if (c === duck && c === duckC) return;
    const va = () => { duckC = c; if (!duckI) duckI = setInterval(() => { const e = duckC - duck; duck = Math.abs(e) < 0.03 ? duckC : duck + (e < 0 ? -0.06 : 0.025); if (!fadeTimer && curKey) decks[cur].volume = Math.min(1, vol()); if (duck === duckC) { clearInterval(duckI); duckI = 0; } }, 40); };
    if (c < 1) va(); else duckW = setTimeout(va, 1400);
  }

  /* ---------- déverrouillage : on essaie de jouer tout de suite ; si le navigateur refuse, le premier geste suffit ---------- */
  function contexte() { if (ctx) return ctx; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createDynamicsCompressor(); master.threshold.value = -12; master.knee.value = 10; master.ratio.value = 5; master.attack.value = 0.004; master.release.value = 0.18; master.connect(ctx.destination); mondeG = ctx.createGain(); uiG = ctx.createGain(); mondeG.connect(master); uiG.connect(master); setSfx(); } catch (e) { ctx = null; } return ctx; }
  function ouvre() { if (unlocked) return; unlocked = true; contexte(); if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => { }); }
  function unlock() { if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => { }); if (unlocked) return; ouvre(); if (pending) { const p = pending, d = decks[cur]; pending = null; if (d._cle === p) { /* déjà chargée : elle part sur-le-champ */ curKey = p; d.volume = Math.min(1, vol()); const q = d.play(); if (q && q.catch) q.catch(() => { if (curKey === p) A.music(p, true); }); } else A.music(p, true); } }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, unlock, { capture: true, passive: true }));
  A.unlocked = () => unlocked; A._ctx = () => unlocked ? contexte() : null; A._monde = () => mondeG; /* inter : sons de synthèse des objets */ A.boucle = (...a) => boucle(...a);
  /* la musique peut-elle démarrer sans geste ? (promesse : vrai si elle joue déjà) */
  A.demarre = key => { if (unlocked) { A.music(key); return Promise.resolve(true); } const file = A.trackFile(key); if (!file) return Promise.resolve(false); const d = decks[cur]; pending = key; d._cle = key; d.src = file; d.volume = Math.min(1, vol()); let p; try { p = d.play(); } catch (e) { return Promise.resolve(false); } return Promise.resolve(p).then(() => { ouvre(); pending = null; curKey = key; return true; }, () => false); };

  /* ---------- musique ---------- */
  A.trackFile = key => { const T = (window.MV && MV.MUSIC && MV.MUSIC.tracks) || {}; return T[key] ? 'audio/' + T[key] : null; };
  A.music = (key, force) => {
    if (!key) return;
    if (key === curKey && !force) return;
    if (!unlocked) { pending = key; curKey = null; return; } if (!A.trackFile(key)) return;
    const file = A.trackFile(key); if (!file) return;
    curKey = key;
    const from = decks[cur], to = decks[1 - cur]; cur = 1 - cur;
    to._cle = key; to.src = file; to.currentTime = 0; to.volume = 0;
    const p = to.play(); if (p && p.catch) p.catch(() => { });
    clearInterval(fadeTimer);
    const steps = 24; let k = 0; const fromV = from.volume;
    fadeTimer = setInterval(() => {
      k++; const f = k / steps;
      to.volume = Math.min(1, vol() * f); from.volume = Math.max(0, fromV * (1 - f));
      if (k >= steps) { clearInterval(fadeTimer); fadeTimer = 0; from.pause(); from._cle = null; from.removeAttribute('src'); try { from.load(); } catch (e) { } }
    }, 45);
  };
  /* silence voulu : la musique s’efface doucement (scènes sobres) */
  A.quiet = () => { if (!curKey) { pending = null; return; } curKey = null; const d = decks[cur], v = d.volume; let k = 0; clearInterval(fadeTimer); fadeTimer = setInterval(() => { k++; d.volume = Math.max(0, v * (1 - k / 40)); if (k >= 40) { clearInterval(fadeTimer); fadeTimer = 0; d.pause(); } }, 50); };
  A.current = () => curKey; A._volume = () => +decks[cur].volume.toFixed(3);
  A.stopMusic = () => { decks.forEach(d => { d.pause(); }); curKey = null; };
  A.applyVolumes = () => { decks[cur].volume = Math.min(1, vol()); setSfx(); };
  function setSfx() { const v = (S().sfx ?? 0.7) * 1.2; if (uiG) uiG.gain.value = v; if (mondeG) mondeG.gain.value = fige ? 0 : v; }
  document.addEventListener('visibilitychange', () => { if (document.hidden) decks[cur].pause(); else if (curKey && unlocked) { const p = decks[cur].play(); if (p && p.catch) p.catch(() => { }); } });

  /* ---------- bruitages : de vrais enregistrements, plusieurs prises par son pour ne jamais entendre deux fois la même ---------- */
  const BUF = {}, BOU = {}, DER = {}; let fige = false;
  const octets = b64 => { const t = atob(b64), n = t.length, u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = t.charCodeAt(i); return u.buffer; };
  const decode = b64 => new Promise(ok => { try { const p = ctx.decodeAudioData(octets(b64), ok, () => ok(null)); if (p && p.catch) p.catch(() => ok(null)); } catch (e) { ok(null); } });
  /* décodage en arrière-plan, les sons les plus courants d’abord */
  async function prepare() { const M = window.MVSons; if (!M || !contexte()) return; const D = ['clic', 'livre', 'livreFerme', 'ok', 'ko', 'pasPave', 'pasBois', 'porte', 'porteFerme'], K = D.concat(Object.keys(M.s).filter(k => !D.includes(k))), T = []; for (const k of K) { BUF[k] = []; (M.s[k] || []).forEach(b => T.push([b, q => BUF[k].push(q)])); M.s[k] = null; } for (const k in M.b) { const [b, L] = M.b[k]; T.push([b, q => { BOU[k] = [q, L]; }]); M.b[k] = null; } for (let i = 0; i < T.length; i += 12) { await Promise.all(T.slice(i, i + 12).map(async ([b, f]) => { const q = await decode(b); if (q) f(q); })); await new Promise(r => setTimeout(r, 0)); } A.pret = true; }
  if (document.readyState === 'complete') setTimeout(prepare, 300); else window.addEventListener('load', () => setTimeout(prepare, 300));
  /* noms employés par le jeu et les scènes → enregistrements ; v : niveau propre à chaque son */
  const NOM = { click: 'clic', open: 'livre', close: 'livreFerme', step: 'pasPave', stepIn: 'pasBois', door: 'porte', doorClose: 'porteFerme', slide: 'coulisse', boardOn: 'planche', boardOff: 'plancheFin', clue: 'indice', quest: 'quete', level: 'niveau', toast: 'pose', medaillon: 'montre', alarm: 'alarme', klaxon: 'honk1', whoosh: 'souffle' };
  const NIV = { pasPave: 0.48, pasBois: 0.42, pasMou: 0.5, pasTerre: 0.5, pasHerbe: 0.5, porte: 0.9, porteFerme: 0.75, coulisse: 0.8, honk0: 0.75, honk1: 0.7, honk2: 0.75, telephone: 0.85, alarme: 0.8, corne: 1, clic: 0.8, planche: 0.5, assoit: 0.6, effondre: 0.8 };
  const ECRAN = new Set(['clic', 'ok', 'ko', 'indice', 'quete', 'niveau', 'livre', 'livreFerme', 'montre']); /* sons de l’interface : jamais coupés par la pause */
  const JUSTE = new Set(['ok', 'ko', 'indice', 'quete', 'niveau', 'montre', 'cloche', 'telephone', 'corne', 'tic', 'tac']); /* hauteur exacte, pas de variation */
  /* o : pan −1…1, loin 0…1 (étouffé par la distance), vite (vitesse de lecture) */
  function joue(name, v = 1, o = {}) { const L = BUF[name]; if (!L || !L.length || !ctx) return null; let i = Math.floor(Math.random() * L.length); if (L.length > 1 && i === DER[name]) i = (i + 1) % L.length; DER[name] = i; const q = ctx.createBufferSource(), g = ctx.createGain(); q.buffer = L[i]; q.playbackRate.value = (o.vite || 1) * (JUSTE.has(name) ? 1 : 0.96 + Math.random() * 0.08); g.gain.value = v * (NIV[name] || 1) * (JUSTE.has(name) ? 1 : 0.88 + Math.random() * 0.24); let n = q; if (o.loin > 0.02) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 5200 * Math.pow(0.16, Math.min(1, o.loin)); n.connect(f); n = f; } n.connect(g); n = g; if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-0.85, Math.min(0.85, o.pan)); n.connect(p); n = p; } n.connect(ECRAN.has(name) ? uiG : mondeG); q.start(); return q; }
  A.sfx = (name, v = 1, o) => { if (!unlocked || !ctx) return; const k = NOM[name] || name; if (fige && !ECRAN.has(k)) return; try { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); joue(BUF[k] ? k : 'clic', v == null ? 1 : v, o); } catch (e) { } };
  /* ---------- sons continus : boucles sans couture, démarrées et arrêtées en douceur ---------- */
  const LOOP = {}; const glisse = (p, v, t) => { p.cancelScheduledValues(ctx.currentTime); p.setTargetAtTime(v, ctx.currentTime, t); };
  function boucle(id, son, v, vite = 1, t = 0.15, pan = 0) { let L = LOOP[id]; if (!L) { if (v <= 0.001 || !unlocked || !ctx || !BOU[son]) return; const [buf, dur] = BOU[son], q = ctx.createBufferSource(), g = ctx.createGain(); q.buffer = buf; q.loop = true; q.loopStart = 0.1; q.loopEnd = 0.1 + dur; q.playbackRate.value = vite * (id === 'hover' ? 0.55 : 1); g.gain.value = 0; q.connect(g); let n = g, p = null; if (ctx.createStereoPanner) { p = ctx.createStereoPanner(); g.connect(p); n = p; } n.connect(mondeG); q.start(0, 0.1 + Math.random() * dur); L = LOOP[id] = { q, g, p, v: 0 }; } glisse(L.g.gain, v, t); glisse(L.q.playbackRate, vite, Math.max(0.12, t)); if (L.p) glisse(L.p.pan, pan, 0.12); if (v <= 0.001) { if (!L.fin) L.fin = setTimeout(() => { try { L.q.stop(); } catch (e) { } delete LOOP[id]; }, 2600); } else if (L.fin) { clearTimeout(L.fin); L.fin = 0; } L.v = v; }
  /* planche volante : un souffle électrique grave et doux ; le vent monte avec la vitesse. v : −1 à l’arrêt, sinon 0…1 */
  /* v25 : le moteur de MA voiture : cinq vraies boucles à régime constant (28 à 195 explosions par seconde), fondues selon le régime, plus claires quand on accélère ; roulement et air avec la vitesse
     o = { f explosions/s, gaz 0…1, v volume 0…1, vit vitesse 0…1, pan } ou null */
  const REG = [['mot_r', 28.36], ['mot_1', 50], ['mot_2', 82], ['mot_3', 135], ['mot_4', 195]]; let MJ = null;
  A.bolide = o => { if (!o || o.v <= 0.004) { if (MJ && !MJ.fin) { glisse(MJ.g.gain, 0, 0.12); const m = MJ; MJ.fin = setTimeout(() => { m.L.forEach(l => { try { l.q.stop(); } catch (e) { } }); try { m.g.disconnect(); } catch (e) { } if (MJ === m) MJ = null; }, 900); } boucle('pneuJ', 'roule', 0, 0.9, 0.2); boucle('airJ', 'air', 0, 0.8, 0.3); return; }
    if (!unlocked || !ctx || !REG.every(r => BOU[r[0]])) return; if (MJ && MJ.fin) { clearTimeout(MJ.fin); MJ.fin = 0; }
    if (!MJ) { const g = ctx.createGain(), lp = ctx.createBiquadFilter(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null; lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.4; g.gain.value = 0; lp.connect(g); if (p) { g.connect(p); p.connect(mondeG); } else g.connect(mondeG); MJ = { g, lp, p, L: REG.map(([n]) => { const [buf, dur] = BOU[n], q = ctx.createBufferSource(), h = ctx.createGain(); q.buffer = buf; q.loop = true; q.loopStart = 0.1; q.loopEnd = 0.1 + dur; h.gain.value = 0; q.connect(h); h.connect(lp); q.start(0, 0.1 + Math.random() * dur); return { q, h }; }), fin: 0 }; }
    const f = Math.max(16, Math.min(260, o.f)), x = Math.log2(f); REG.forEach(([, f0], i) => { const c = Math.log2(f0), a = i ? Math.log2(REG[i - 1][1]) : -9, b = i < REG.length - 1 ? Math.log2(REG[i + 1][1]) : 19; let w = x < c ? (i ? (x - a) / (c - a) : 1) : (i < REG.length - 1 ? (b - x) / (b - c) : 1); w = Math.sqrt(Math.max(0, w)); glisse(MJ.L[i].h.gain, w, 0.035); glisse(MJ.L[i].q.playbackRate, f / f0, 0.03); });
    glisse(MJ.g.gain, o.v * (0.62 + 0.62 * o.gaz + 0.25 * Math.min(1, f / 150)), 0.06); glisse(MJ.lp.frequency, 750 + 2900 * o.gaz + f * 7, 0.08); if (MJ.p) glisse(MJ.p.pan, o.pan || 0, 0.12); const k = Math.min(1, o.vit || 0); boucle('pneuJ', 'roule', o.v * k * 0.75, 0.75 + k * 0.5, 0.25, o.pan || 0); boucle('airJ', 'air', o.v * k * k * 0.42, 0.7 + k * 0.4, 0.35); };
  A.hover = v => { if (v < 0) { if (LOOP.hover) { boucle('hover', 'hover', 0, 0.5, 0.3); boucle('hoverAir', 'air', 0, 0.8, 0.3); } return; } const k = Math.min(1, v); boucle('hover', 'hover', 0.2 + k * 0.12, 0.8 + k * 0.6, 0.3); boucle('hoverAir', 'air', 0.02 + k * k * 0.34, 0.85 + k * 0.35, 0.35); };
  /* voitures proches (deux au plus) : [{ v proximité 0…1, sp vitesse 0…1, pan }] ; moteur feutré, roulement des pneus */
  A.motor = (C, sp) => { if (!Array.isArray(C)) C = C > 0.01 ? [{ v: C, sp: sp || 0, pan: 0 }] : []; for (let i = 0; i < 2; i++) { const c = C[i], a = c ? c.v * c.v : 0; if (!c && !LOOP['mot' + i]) continue; boucle('mot' + i, 'moteur', a * 0.6, c ? 0.92 + c.sp * 0.5 : 0.92, 0.22, c ? c.pan : 0); boucle('pneu' + i, 'roule', c ? a * Math.min(1, c.sp * 1.3) * 0.6 : 0, c ? 0.8 + c.sp * 0.35 : 0.9, 0.25, c ? c.pan : 0); } };
  A.rain = v => boucle('pluie', 'pluie', Math.max(0, v) * 0.5, 1, 0.8);
  /* fond sonore du lieu : oiseaux, nuit, mer, ville, vent (0…1 chacun) */
  A.ambiance = o => { const N = { oiseaux: 1.05, nuit: 0.34, mer: 0.62, ville: 0.52, vent: 0.26 }; for (const k in N) { const v = (o && o[k] || 0) * N[k]; if (v > 0.001 || LOOP['amb_' + k]) boucle('amb_' + k, k, v, 1, 1.1); } };
  A.tictac = v => { clearInterval(A._tt); if (v > 0) { let k = 0; A._tt = setInterval(() => { if (unlocked && !fige) A.sfx(k++ % 2 ? 'tac' : 'tic', Math.min(1.6, 0.5 + v * 1.8)); }, 500); } };
  /* pause d’une cinématique : le monde se tait, l’interface reste audible */
  A.fige = on => { on = !!on; if (on === fige) return; fige = on; if (mondeG) { const v = on ? 0 : (S().sfx ?? 0.7) * 1.2; glisse(mondeG.gain, v, on ? 0.04 : 0.12); } /* v22 : une voix déjà finie ne repart pas du début à la reprise */ if (vEl && !vEl.ended) { try { on ? vEl.pause() : vEl.play().catch(() => { }); } catch (e) { } } };
  A._etat = () => ({ sons: Object.keys(BUF).map(k => k + ':' + BUF[k].length), boucles: Object.keys(BOU), actives: Object.keys(LOOP).filter(k => LOOP[k].v > 0.001), fige, ctx: ctx && ctx.state });

  /* ---------- voix : uniquement des enregistrements (jamais de voix de synthèse du navigateur) ---------- */
  A.voiceAvailable = () => !!(window.MVVoices && Object.keys(window.MVVoices).length);
  A.clean = t => String(t || '')
    .replace(/\\\(|\\\)|\\\[|\\\]/g, ' ').replace(/\*\*|__|`|#+ /g, '').replace(/\|[^\n]*\|/g, ' ').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/→/g, ', donc ').replace(/≈/g, ' environ ').replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/≥/g, ' supérieur ou égal à ').replace(/≤/g, ' inférieur ou égal à ')
    .replace(/\bΔ/g, 'variation de ').replace(/π\*/g, 'pi étoile').replace(/π/g, 'pi').replace(/α/g, 'alpha').replace(/β/g, 'bêta').replace(/δ/g, 'delta').replace(/ρ/g, 'rho').replace(/σ/g, 'sigma').replace(/φ/g, 'phi').replace(/λ/g, 'lambda').replace(/θ/g, 'thêta')
    .replace(/([A-Za-z])\*/g, '$1 étoile').replace(/_([A-Za-z0-9]+)/g, ' $1').replace(/\^/g, ' puissance ').replace(/\{name\}/g, (window.MV && MV.state && MV.state.name) || 'agent')
    .replace(/\s+/g, ' ').trim();
  /* clé d’une réplique : empreinte de « personnage|texte » ; le fichier est audio/voice/<clé>.mp3 */
  const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); };
  /* Sora a deux voix possibles (fille ou garçon, selon le personnage du joueur) ; MVVoixAlias : répliques qui s’entendent pareil au masculin et au féminin */
  A.voiceKey = (text, who) => { const sp = who === 'sora' ? 'sora_' + (window.MV && MV.state && MV.state.pron === 'm' ? 'm' : 'f') : (who || 'narrator'), k = fnv(sp + '|' + String(text || '')); return (window.MVVoixAlias && window.MVVoixAlias[k]) || k; };
  A.hasRecording = (text, who) => !!(window.MVVoices && window.MVVoices[A.voiceKey(text, who)]);
  /* forme de la voix en cours (volume de 0 à 9, douze fois par seconde) : la bouche du personnage la suit */
  let forme = null; A.forme = () => forme;
  /* silence à laisser après la réplique en cours : une riposte fuse, un aveu se fait attendre */
  let apres = null; A.apres = () => apres;
  /* les voix sont rangées par paquets (audio/voix/vNN.js, dans l’ordre de l’histoire) : 46 fichiers au lieu de 2 731 ; le paquet suivant est
     préparé d’avance, les plus anciens sont oubliés. Une voix sans paquet se lit dans audio/voice/<clé>.mp3 (kit voix). */
  const PV = new Map(); let pvT = 0; window.MVVoixRecu = (n, d) => { const q = PV.get(n); if (q) { q.d = d; q.ok(d); } };
  const paquetV = n => { let q = PV.get(n); if (!q) { q = { d: null, t: 0 }; q.p = new Promise((ok, ko) => { q.ok = ok; q.ko = ko; }); q.p.catch(() => { }); PV.set(n, q); const e = document.createElement('script'); e.async = true; e.src = 'audio/voix/v' + String(n).padStart(2, '0') + '.js'; e.onload = () => { e.remove(); if (!q.d) q.ko(new Error('paquet de voix vide')); }; e.onerror = () => { e.remove(); q.ko(new Error('paquet de voix absent')); }; document.head.appendChild(e); if (PV.size > 7) { let v = null; for (const [k, o] of PV) if (o.d && k !== n && (!v || o.t < v[1].t)) v = [k, o]; if (v) PV.delete(v[0]); } } q.t = ++pvT; return q; };
  const ficheV = key => { const f = window.MVVoices && window.MVVoices[key]; return Array.isArray(f) ? f : null; };
  /* prépare les voix de répliques à venir : [[texte, qui], …] */
  A.prevoir = L => { const N = new Set(); for (const [t, w] of L || []) { const f = ficheV(A.voiceKey(t, w)); if (f && f[3]) N.add(f[3]); if (N.size > 3) break; } for (const n of N) paquetV(n); };
  A.speak = (text, who) => {
    A.stopVoice(true); forme = null; apres = null;
    if (!(S().voice ?? true) || (S().voiceVol ?? 1) <= 0) { A.stopVoice(); return null; }
    const key = A.voiceKey(text, who), fiche = window.MVVoices && window.MVVoices[key], dur = Array.isArray(fiche) ? fiche[0] : fiche;
    const rate = Math.max(0.7, Math.min(1.5, S().voiceRate ?? 1));
    if (dur && unlocked) {
      try {
        const np = Array.isArray(fiche) && fiche[3], pq = np ? paquetV(np) : null; vEl = new Audio(); const direct = 'audio/voice/' + key + '.mp3', donnee = d => 'data:audio/mpeg;base64,' + d[key]; if (!pq) vEl.src = direct; else if (pq.d) vEl.src = pq.d[key] ? donnee(pq.d) : direct; vEl.volume = Math.min(1, S().voiceVol ?? 1); vEl.playbackRate = rate; if ('preservesPitch' in vEl) vEl.preservesPitch = true;
        baisse(0.42); if (Array.isArray(fiche)) { if (fiche[1]) forme = { f: fiche[1], v: rate }; if (fiche[2] >= 0) apres = fiche[2]; }
        const moi = vEl, done = () => { if (vEl === moi) baisse(1); };
        vEl.onended = vEl.onerror = done; const joue = () => { if (!fige) { const pr = moi.play(); if (pr && pr.catch) pr.catch(done); } }; if (moi.getAttribute('src')) joue(); else pq.p.then(d => { if (vEl !== moi) return; moi.src = d[key] ? donnee(d) : direct; joue(); }, () => { if (vEl !== moi) return; moi.src = direct; joue(); }); if (np) setTimeout(() => { const L = window.MVVoices, k2 = np + 1; if (!PV.has(k2) && Object.keys(L).some(k => L[k][3] === k2)) paquetV(k2); }, 1500);
        return dur / rate;
      } catch (e) { }
    }
    if (window.__voiceMiss) window.__voiceMiss.push([who, text]);
    A.stopVoice(); return null;
  };
  /* secondes encore à entendre dans la voix en cours (0 : finie, ou pas de voix). Une voix chargée en retard n’est ainsi jamais coupée par la réplique suivante */
  A.voixReste = () => { const e = vEl; if (!e || e.ended || e.error) return 0; const d = e.duration; return isFinite(d) && d > 0 ? Math.max(0, d - e.currentTime) / (e.playbackRate || 1) : 0.4; };
  /* v21 : une voix presque finie n’est plus arrêtée : l’ordinateur (et surtout un casque sans fil) a jusqu’à un tiers de seconde de retard sur ce que l’on entend, l’arrêt mangeait la dernière syllabe */ A.stopVoice = (keepDuck) => { if (vEl) { const e = vEl, r = e.duration - e.currentTime; if (!(!e.paused && isFinite(r) && r < 0.45)) try { e.pause(); } catch (x) { } vEl = null; } if (!keepDuck) baisse(1); };
})();
