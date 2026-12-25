/* LE POULS DES NATIONS · tactile : jouer au doigt, sur téléphone et tablette.
   Pouce gauche : la manette naît sous le doigt et le suit (à fond : courir). Pouce droit : tourner la vue ; deux doigts : rapprocher. Un toucher bref agit sur ce qu’on touche.
   Plein écran couché dès l’entrée dans le jeu, écran gardé allumé, page installable (quand le site est en ligne).
   window.MVDoigt = { on, manette(calque, X), plein(geste), vibre(ms), dit(texte) } */
(() => {
  'use strict';
  const D = document, clamp = (x, a, b) => x < a ? a : x > b ? b : x, T = window.MVDoigt = { on: matchMedia('(pointer: coarse)').matches || /[?&]doigt=1/.test(location.search) }, reg = () => (window.MV && MV.settings) || {};
  const marque = () => { const r = D.getElementById('mv'); if (r) r.classList.toggle('mv-doigt', T.on); }; if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', marque); marque();
  /* ordinateur à écran tactile : la manette apparaît au premier toucher et s’efface quand la souris revient */
  addEventListener('pointerdown', e => { const d = e.pointerType === 'touch'; if (e.isTrusted && d !== T.on && (d || e.pointerType === 'mouse')) { T.on = d; marque(); } }, { capture: true, passive: true });
  T.vibre = ms => { if (T.on && reg().vibre !== false && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { } };
  /* consignes écrites pour un clavier */
  T.dit = t => !T.on || typeof t !== 'string' ? t : t.replace(/La touche (?:<(?:b|strong)>|\*\*)I(?:<\/(?:b|strong)>|\*\*) consulte le médaillon, la touche (?:<(?:b|strong)>|\*\*)C(?:<\/(?:b|strong)>|\*\*) ouvre le Carnet\./, 'Touche le petit médaillon, sous la carte ronde, pour le consulter, et le livre en haut de l’écran pour ouvrir le Carnet.').replace('essaie la touche V', 'touche son bouton, en bas à droite');

  const lus = new WeakSet(), relit = (o, n) => { if (!o || n > 9 || lus.has(o)) return; lus.add(o); for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string') { if (v.includes('La touche')) o[k] = T.dit(v); } else if (v && typeof v === 'object') relit(v, n + 1); } }; T.textes = () => { if (T.on && window.MV && MV.M && MV.M['0']) relit(MV.M['0'], 0); };

  /* ================= manette ================= */
  T.manette = (calque, X) => {
    const el = (c, h = '', t = 'div') => { const e = D.createElement(t); e.className = c; e.innerHTML = h; return e; };
    const zone = el('mv-zone'), joy = el('mv-joy', '<div class="mv-joy-knob"></div>'), bouton = joy.firstChild; zone.setAttribute('aria-hidden', 'true'); joy.setAttribute('aria-hidden', 'true'); calque.prepend(zone); calque.appendChild(joy);
    const saut = el('mv-ride mv-saut', '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7 9l5-5 5 5M5 20h14"/></svg>', 'button'); saut.setAttribute('aria-label', 'Sauter'); calque.appendChild(saut);
    /* le saut part à l’appui, pas au relâchement */ saut.addEventListener('pointerdown', e => { e.stopPropagation(); if (!X.blocked() && X.saute) { X.saute(); T.vibre(8); } });
    let id = null, x0 = 0, y0 = 0, cx = 0, cy = 0, t0 = 0, parti = false, r = 60, court = false; const cadre = () => calque.getBoundingClientRect();
    const pose = () => { const m = cadre(); joy.style.left = cx - m.left - r + 'px'; joy.style.top = cy - m.top - r + 'px'; joy.style.bottom = 'auto'; };
    const lache = () => { id = null; parti = false; if (court) { court = false; joy.classList.remove('court'); } joy.classList.remove('prise'); joy.style.left = joy.style.top = joy.style.bottom = ''; bouton.style.transform = ''; X.joy(null); };
    const suit = e => { let dx = e.clientX - cx, dy = e.clientY - cy, m = Math.hypot(dx, dy); const max = r * 0.74, loin = max * 1.55; /* le doigt s’éloigne : la manette le suit */ if (m > loin) { const k = (m - loin) / m; cx += dx * k; cy += dy * k; pose(); dx = e.clientX - cx; dy = e.clientY - cy; m = loin; } const v = clamp(m / max, 0, 1), u = v < 0.13 ? 0 : (v - 0.13) / 0.87, k = m > 0 ? 1 / m : 0; bouton.style.transform = `translate(${(dx * k * v * max).toFixed(1)}px,${(dy * k * v * max).toFixed(1)}px)`; const c = u > 0.93; if (c !== court) { court = c; joy.classList.toggle('court', c); if (c) T.vibre(6); } X.joy(u ? { x: dx * k * u, y: dy * k * u } : { x: 0, y: 0 }); };
    const prend = (e, fixe) => { if (id !== null) return; e.stopPropagation(); if (X.blocked() && !fixe) { return; } id = e.pointerId; r = joy.offsetWidth / 2 || 60; x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); parti = false; const m = cadre(); if (fixe) { const b = joy.getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + b.height / 2; } else { cx = clamp(x0, m.left + r * 0.8, m.left + m.width * 0.5); cy = clamp(y0, m.top + r, m.bottom - r * 0.8); } try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { } if (fixe) part(e); };
    const part = e => { parti = true; pose(); joy.classList.add('prise'); X.cancel(); suit(e); };
    const bouge = e => { if (e.pointerId !== id) return; if (!parti) { if (Math.hypot(e.clientX - x0, e.clientY - y0) < 7) return; part(e); return; } suit(e); };
    const fin = (e, annule) => { if (e.pointerId !== id) return; const bref = !parti && !annule && performance.now() - t0 < 450; lache(); if (bref && X.tape) X.tape(x0, y0); };
    for (const [z, f] of [[zone, false], [joy, true]]) { z.addEventListener('pointerdown', e => prend(e, f)); z.addEventListener('pointermove', bouge); z.addEventListener('pointerup', e => fin(e)); z.addEventListener('pointercancel', e => fin(e, 1)); z.addEventListener('lostpointercapture', e => fin(e, 1)); }
    addEventListener('blur', () => { if (id !== null) lache(); });
    let vu = null; return { lache: () => { if (id !== null) lache(); else bouton.style.transform = ''; }, /* la zone ne prend les doigts qu’en jeu, jamais sur la carte ou pendant une scène */ actif: on => { if (on !== vu) { vu = on; zone.hidden = !on; if (!on && id !== null) lache(); if (on) premier(); } } };
  };

  /* ================= plein écran couché, écran allumé ================= */
  const pe = () => D.fullscreenElement || D.webkitFullscreenElement, installee = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true, tel = () => Math.min(screen.width, screen.height) < 620;
  const couche = () => { if (tel() && reg().couche !== false && screen.orientation && screen.orientation.lock) { try { const p = screen.orientation.lock('landscape'); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  T.pleinPossible = () => { const d = D.documentElement; return !!(d.requestFullscreen || d.webkitRequestFullscreen) && (D.fullscreenEnabled !== false); };
  T.plein = () => { if (!T.on || reg().pleinAuto === false || installee || pe() || !T.pleinPossible()) { if (T.on && (installee || pe())) couche(); return; } const d = D.documentElement; try { const p = (d.requestFullscreen || d.webkitRequestFullscreen).call(d, { navigationUI: 'hide' }); if (p && p.then) p.then(couche, () => { }); else couche(); } catch (e) { } };
  let verrou = null; const veille = async () => { if (!T.on || D.hidden || !navigator.wakeLock || (verrou && !verrou.released)) return; try { verrou = await navigator.wakeLock.request('screen'); } catch (e) { } };
  D.addEventListener('visibilitychange', veille);
  /* un vrai geste du joueur est nécessaire : « Entrer », « Nouvelle partie », « Continuer » */
  D.addEventListener('click', e => { if (!T.on) return; if (e.target.closest('.seuil, .titre [data-k="new"], .titre [data-k="go"], .titre [data-k="sand"], [data-l]')) T.plein(); veille(); }, true);
  /* pas de zoom involontaire (double toucher, pincement hors du jeu) ni de menu d’appui long */
  for (const n of ['gesturestart', 'gesturechange']) D.addEventListener(n, e => e.preventDefault(), { passive: false }); D.addEventListener('contextmenu', e => { if (T.on && e.target.closest('#mv') && !e.target.closest('input,textarea,a[href]')) e.preventDefault(); });

  /* ================= page installable (en ligne seulement) ================= */
  if (/^https?:$/.test(location.protocol)) { const m = D.createElement('link'); m.rel = 'manifest'; m.href = 'jeu.webmanifest'; D.head.appendChild(m); }
  T.iphone = () => /iphone|ipod/i.test(navigator.userAgent) && !installee && !T.pleinPossible(); T.installee = installee;

  /* ================= première fois : trois gestes à connaître ================= */
  let attente = 0; const libre = h => !!h.querySelector('.scr-monde') && !h.classList.contains('cine-on') && !h.classList.contains('talk-on') && ![...h.querySelectorAll('.ci,.tk,.mv-modal,.mv-worldload,#mv-voile,.ms')].some(e => { const c = getComputedStyle(e); return !e.hidden && c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0.05; });
  T.initie = () => { if (!T.on) return; try { if (localStorage.getItem('pouls-doigt')) return; } catch (e) { } const h = D.getElementById('mv'); if (!h || D.querySelector('.mv-gestes') || attente) return; /* jamais pendant une cinématique, un dialogue, un panneau ou un chargement : on attend que le joueur ait la main depuis une seconde */ if (!libre(h)) { attente = 1; let n = 0; const t = setInterval(() => { n = libre(h) ? n + 1 : 0; if (n < 4) return; clearInterval(t); attente = 0; T.initie(); }, 280); return; } const d = D.createElement('div'); d.className = 'mv-gestes'; d.innerHTML = `<div class="g-a"><i></i><b>Pouce gauche : marcher</b><small>Pousse à fond pour courir</small></div><div class="g-b"><i></i><b>Pouce droit : regarder</b><small>Deux doigts : rapprocher</small></div><button type="button" class="mv-btn primary">C’est parti</button><p>Touche une personne ou une porte pour y aller tout seul.</p>`; h.appendChild(d); const b = d.querySelector('button'); b.onclick = () => { try { localStorage.setItem('pouls-doigt', '1'); } catch (e) { } d.classList.add('part'); setTimeout(() => d.remove(), 350); }; return d; };
  /* dès que le joueur a vraiment la main (ni scène, ni dialogue, ni chargement) */ let tp = 0; const premier = () => { clearTimeout(tp); if (!T.on) return; tp = setTimeout(() => { const h = D.getElementById('mv'), w = window.MV && MV.ui; if (!h || !w || w.screen() !== 'monde') return; if (h.querySelector('.ci,.tk,.mt,.mv-worldload:not([hidden]),#mv-modal:not([hidden]),.mv-modal-layer.sheet:not([hidden])')) return premier(); T.initie(); T.debout(); }, 1400); };
  /* téléphone debout : le jeu marche, mais couché il est plus grand ; dit une fois */
  let ditD = false; T.debout = () => { if (ditD || !T.on || !tel() || innerWidth > innerHeight) return; ditD = true; if (window.MV && MV.ui) MV.ui.toast('Tourne ton téléphone : le jeu est plus grand à l’horizontale.', 'plein', 5200); };
})();
