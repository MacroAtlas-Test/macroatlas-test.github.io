/* Espaces insécables du français : « », ; : ! ? % € et les milliers ne se retrouvent jamais seuls au début d’une ligne.
   On remplace seulement l’espace ordinaire par un espace insécable dans le texte affiché ; les formules ne sont pas touchées. */
(() => {
  'use strict';
  const UTILE = / [;:!?»%€]|« |\d \d{3}/, MATH = /(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$)/, SAUF = 'script,style,textarea,pre,code,mjx-container,svg', N = '\u00a0';
  const corrige = s => s.split(MATH).map((p, i) => i % 2 ? p : p.replace(/ (?=[;:!?»%€])/g, N).replace(/« /g, '«' + N).replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + N)).join('');
  const noeud = t => { const v = t.nodeValue; if (!UTILE.test(v)) return; const p = t.parentElement; if (!p || p.closest(SAUF)) return; const u = corrige(v); if (u !== v) t.nodeValue = u; };
  const passe = n => { if (n.nodeType === 3) return noeud(n); if (n.nodeType !== 1 || n.matches(SAUF)) return; const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); for (let t = w.nextNode(); t; t = w.nextNode()) noeud(t); };
  const go = () => { passe(document.body); new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) passe(n); }).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
