/* LE POULS DES NATIONS · transitions d’images : un seul gestionnaire pour tout le jeu (scènes, trajets, écrans).
   Principe : on COUVRE l’image (par une couleur, ou par une photo exacte de l’image affichée), on CHANGE tout dessous, on attend que la nouvelle image soit
   vraiment PRÊTE (pièce construite, personnages chargés et en place, caméra posée, plusieurs images dessinées sans à-coup), puis on DÉCOUVRE.
   L’opacité avance image par image, ici, et pas dans la feuille de style : une transition CSS continue de tourner pendant que la page est occupée, elle
   laissait donc voir l’ancien lieu (v18). Onglet masqué : tout attend. Une nouvelle transition reprend l’image là où en est la précédente, sans clignoter.
     MVVoile.passe('noir' | 'blanc' | 'fondu' | 'coupe', changement, { entre, sort, pret, max }) → Promise (image d’arrivée entièrement découverte)
     MVVoile.noir(vrai | faux, secondes) : noir voulu par une scène, tenu jusqu’à nouvel ordre · MVVoile.fige() : photo de l’image, tenue · MVVoile.leve(s, { delai }) : découvre
     MVVoile.libre() : tout enlever tout de suite · MVVoile.etat() → { opaque, couvre, type, attente, tenu } */
(() => {
  'use strict';
  const M = window.MVVoile = {}; let box = null, cv = null, g = null, pl = null, tour = null, monde = () => null;
  /* couleur c (0…1) au-dessus de la photo i (0…1) */
  let c = 0, i = 0, teinte = 'noir', tenu = false, jeton = 0, boucle = 0, dern = 0, taches = [], attente = 0, vu = null;
  const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  M.monte = (racine, w) => { monde = w; if (box && box.isConnected) return; box = document.createElement('div'); box.id = 'mv-voile'; box.innerHTML = '<canvas></canvas><i class="pl"></i><div class="tour" hidden><u></u><span></span></div>'; racine.appendChild(box); cv = box.querySelector('canvas'); g = cv.getContext('2d'); pl = box.querySelector('.pl'); tour = box.querySelector('.tour'); peint(); };
  const reduit = () => !!(window.MV && MV.state && MV.settings && MV.settings.reduce);
  function peint() { if (!box) return; const k = c.toFixed(3) + '|' + i.toFixed(3) + '|' + teinte; if (k === vu) return; vu = k; pl.style.opacity = c; pl.style.background = teinte === 'blanc' ? '#fbf7ee' : '#05070d'; cv.style.opacity = i; box.style.visibility = c > 0.001 || i > 0.001 ? 'visible' : 'hidden'; }
  /* une tâche : { d, f(k 0…1), fin } ; le pas de temps est borné, un à-coup de la machine ne fait donc jamais sauter un fondu */
  function image(t) { boucle = 0; const dt = Math.min(0.05, Math.max(0.001, (t - dern) / 1000)); dern = t; for (const q of taches.slice()) { if (q.pas(dt) === true) { taches = taches.filter(x => x !== q); q.ok(); } } peint(); if (taches.length) relance(); }
  function relance() { if (!boucle) { boucle = requestAnimationFrame(image); } }
  const tache = (pas, j = jeton) => new Promise(ok => { if (!taches.length) dern = performance.now(); taches.push({ pas: dt => j !== jeton || pas(dt), ok }); relance(); });
  const va = (lit, ecrit, but, d) => { const de = lit(); let t = 0; if (d <= 0 || Math.abs(but - de) < 0.002) { ecrit(but); peint(); return Promise.resolve(); } return tache(dt => { t += dt / d; ecrit(de + (but - de) * doux(t)); if (t >= 1) ecrit(but); return t >= 1; }); };
  const couleur = (but, d) => va(() => c, v => { c = v; }, but, d), photo = (but, d) => va(() => i, v => { i = v; }, but, d);

  /* photo de l’image affichée (3D), y compris au milieu d’un fondu : ce que le joueur voit, exactement */
  M.fige = () => { const w = monde(), src = w && w.E && w.E.renderer && w.E.renderer.domElement; if (!box || !src || !src.width || !w.state.init) return false; try { w.renderOnce(0); } catch (e) { return i > 0.5; } if (cv.width !== src.width || cv.height !== src.height) { cv.width = src.width; cv.height = src.height; i = 0; } g.globalAlpha = 1 - i; g.drawImage(src, 0, 0); g.globalAlpha = 1; i = 1; jeton++; peint(); return true; };
  /* attend que l’image d’arrivée soit prête : condition du moteur, puis trois images dessinées, la dernière sans à-coup */
  async function prete(j, pret, max) { attente = 1; let t = 0, n = 0, bon = 0; await tache(dt0 => { const p = performance.now(), dt = (p - (prete.p || p)) / 1000; prete.p = p; t += Math.min(dt, 0.5); n++; tourne(t); if (n > 1) bon = dt < 0.12 ? bon + 1 : 0; let ok = true; try { ok = !pret || !!pret(t); } catch (e) { } return t > max || (ok && n >= 3 && (bon >= 2 || n > 14)); }, j); prete.p = 0; attente = 0; tourne(0); }
  /* l’attente dure : un petit signe, pour que l’écran n’ait pas l’air figé */
  function tourne(t) { if (!tour) return; const on = t > 0.9; if (tour.hidden === on) tour.hidden = !on; if (on) { const l = document.querySelector('.mv-worldload'), u = l && !l.hidden && l.querySelector('u'), n = u ? 'Construction de Terra Oeconomica… ' + (u.style.width || '') : ''; tour.classList.toggle('grand', !!u); const e = tour.querySelector('span'); if (e.textContent !== n) e.textContent = n; } }

  M.passe = async (type, change, o = {}) => { const vite = reduit(); let j = ++jeton; if (type === 'fondu' || type === 'coupe') { if (c < 0.98 && !M.fige()) type = 'noir'; j = jeton; }
    if (type === 'noir' || type === 'blanc') { if (c < 0.02) teinte = type; await couleur(1, vite ? 0.05 : (o.entre ?? 0.35) * (1 - c)); if (j !== jeton) return false; i = 0; }
    tenu = false; try { if (change) { const p = change(); if (p && p.then) { let fini = 0; p.then(() => { fini = 1; }, e => { fini = 1; console.error(e); }); attente = 1; let t = 0; await tache(dt => { t += dt; tourne(t); return !!fini; }, j); attente = 0; await p.catch(() => { }); } } } catch (e) { console.error(e); }
    if (j !== jeton) return false; if (o.reste) return true; /* reste couvert : la suite découvrira */ await prete(j, o.pret, o.max || 8); if (j !== jeton) return false; const d = type === 'coupe' ? 0 : vite ? 0.05 : o.sort ?? 0.5; await Promise.all([couleur(0, d), photo(0, d)]); return j === jeton; };
  /* couvre d’une couleur et reste couvert (la suite : passe ou leve) */
  M.couvre = async (type = 'noir', d = 0.35) => { const j = ++jeton; tenu = false; if (c < 0.02) teinte = type; await couleur(1, reduit() ? 0.05 : d * (1 - c)); if (j === jeton) { i = 0; peint(); } return j === jeton; };
  /* noir (ou blanc) voulu par le texte d’une scène */
  M.noir = async (on, d = 0.6, t = 'noir') => { jeton++; tenu = !!on; if (on) { if (c < 0.02) teinte = t; await couleur(1, reduit() ? 0.05 : d); if (tenu) { i = 0; peint(); } } else await Promise.all([couleur(0, reduit() ? 0.05 : d), photo(0, d)]); };
  /* découvre ce qui est couvert (photo ou couleur), une fois la nouvelle image prête ; delai : laisse le temps à une autre scène de prendre la suite */
  M.leve = async (d = 0.5, o = {}) => { const j = ++jeton; tenu = false; if (c < 0.001 && i < 0.001) return true; if (o.delai) { let t = 0; await tache(dt => (t += dt) >= o.delai, j); if (j !== jeton) return false; } await prete(j, o.pret, o.max || 6); if (j !== jeton) return false; const k = reduit() ? 0.05 : d; await Promise.all([couleur(0, k), photo(0, k)]); return j === jeton; };
  M.libre = () => { jeton++; tenu = false; c = i = 0; attente = 0; tourne(0); peint(); };
  M.tenu = () => tenu; M.etat = () => ({ opaque: teinte === 'noir' || teinte === 'blanc' ? c : 0, photo: i, couvre: c > 0.98 || i > 0.98 ? 1 : 0, type: i > c ? 'photo' : teinte, attente, tenu, image: cv, taches: taches.length });
})();
