/* LE POULS DES NATIONS · retour : le bouton « précédent » (souris, clavier, geste, téléphone) recule DANS le jeu au lieu de quitter la page.
   Même effet que la touche Échap : ferme la fenêtre, quitte la carte ou le carnet, ouvre la pause. À l’écran titre, il faut le demander deux fois pour revenir au cours. */
(() => {
  'use strict';
  const FOND = 3; let dernier = -9999, sort = 0, parti = false;
  const recule = () => { const t = performance.now(); if (t - dernier < 220 || parti) return; dernier = t; const ui = window.MV && MV.ui, r = document.querySelector('[data-screen]'), titre = !r || r.dataset.screen === 'titre', ouvert = ['mv-modal', 'mv-sheet'].some(i => { const e = document.getElementById(i); return e && !e.hidden; });
    if (titre && !ouvert) { if (t - sort < 3500) { parti = true; try { window.MV && MV.save && MV.save(true); } catch (e) { } location.href = 'index.html'; return; } sort = t; if (ui && ui.toast) ui.toast('Encore une fois pour revenir au cours.'); return; }
    (document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true })); };
  /* bouton latéral de la souris : arrêté avant que le navigateur ne change de page */
  const cote = e => { if (e.button !== 3 && e.button !== 4) return; e.preventDefault(); e.stopPropagation(); if (e.button === 3 && e.type === 'mouseup') recule(); }; for (const n of ['mousedown', 'mouseup', 'auxclick']) addEventListener(n, cote, { capture: true, passive: false });
  /* Alt + flèche, touche « précédent », geste du pavé tactile, bouton du téléphone : quelques étapes d’avance dans l’historique, remises à chaque action du joueur (les navigateurs ignorent celles posées sans action) */
  const prof = () => (history.state && history.state.jeu) || 0, garnit = () => { if (parti) return; try { if (!prof()) history.replaceState({ jeu: 1 }, ''); while (prof() < FOND) history.pushState({ jeu: prof() + 1 }, ''); } catch (e) { } };
  for (const n of ['pointerup', 'keydown', 'touchend']) addEventListener(n, e => { if (n === 'keydown' && ((e.altKey && /^Arrow/.test(e.key)) || !e.isTrusted)) return; garnit(); }, { capture: true, passive: true });
  addEventListener('keydown', e => { if ((e.altKey && e.key === 'ArrowLeft') || e.key === 'BrowserBack' || e.key === 'GoBack') { e.preventDefault(); recule(); } }, true);
  addEventListener('popstate', () => { if (parti) return; recule(); if (prof() < 2) garnit(); });
})();
