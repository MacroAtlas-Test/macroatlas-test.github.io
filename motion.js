/* Macro Atlas · v8.1 — animations de transition.
   Principes d'optimisation :
   - on n'anime que opacity / transform (composités par le navigateur) et, pour le surligneur, background-size (simple repeinte) ;
   - un seul IntersectionObserver pour tout le site ; chaque bloc est « oublié » dès qu'il est apparu ;
   - les classes d'animation sont retirées à la fin de l'animation (aucun calque ne reste actif) ;
   - rien n'est animé si l'utilisateur a demandé « réduire les animations » (préférence du système). */
(() => {
  'use strict';
  const mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => !!(mq && mq.matches);
  const hasIO = 'IntersectionObserver' in window;

  /* Blocs qui apparaissent en glissant quand on les atteint en défilant */
  const BLOCKS = [
    '.lesson-flow > section', '.lesson-flow > .lesson-caution', '.lesson-remember', '.lesson-extras', '.point-bottom-nav',
    '.formula-card', '.course-fig', '.graph-card', '.proof',
    '.toc-part', '.home-tools', '.ch-block', '.section-row', '.chapter-index .index-item',
    '.glossary-card', '.ex-card', '.topic-card', '.flashcard', '.lab-anchor'
  ].join(',');
  const MAX_BLOCKS = 450;

  const clean = el => {
    el.classList.remove('fx-rv', 'fx-in');
    el.style.removeProperty('--fx-d');
  };
  const onEnd = e => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    e.currentTarget.removeEventListener('transitionend', onEnd);
    clean(e.currentTarget);
  };

  const io = hasIO ? new IntersectionObserver(entries => {
    let i = 0;
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target;
      io.unobserve(el);
      if (el.classList.contains('fx-hl')) { el.classList.add('fx-hl-on'); continue; }
      el.style.setProperty('--fx-d', Math.min(i++, 5) * 55 + 'ms');
      el.addEventListener('transitionend', onEnd);
      el.classList.add('fx-in');
      setTimeout(() => clean(el), 1200); /* filet de sécurité si transitionend ne vient pas */
    }
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0 }) : null;

  /* Prépare l'apparition des blocs situés sous le bas de l'écran (ceux déjà visibles arrivent avec la page). */
  function reveal(root) {
    if (!io || reduced() || !root) return;
    requestAnimationFrame(() => {
      const vh = innerHeight;
      const list = [...root.querySelectorAll(BLOCKS)].slice(0, MAX_BLOCKS);
      const rects = list.map(el => el.getBoundingClientRect()); /* lectures groupées… */
      list.forEach((el, k) => {                                    /* …puis écritures groupées */
        const r = rects[k];
        if (r.top < vh * 0.94 || el.classList.contains('fx-rv')) return;
        /* Les très grands blocs ne sont pas animés eux-mêmes (trop coûteux à repeindre sur téléphone) :
           ce sont leurs cartes (formules, schémas, graphiques) qui apparaissent une à une. */
        if (r.height > vh * 0.9) return;
        el.classList.add('fx-rv');
        io.observe(el);
      });
      /* Surligneur : l'idée clé se « surligne » quand on l'atteint */
      root.querySelectorAll('.md-key > p:only-child').forEach(p => {
        const box = p.parentElement;
        if (box.classList.contains('fx-hl')) return;
        box.classList.add('fx-hl');
        io.observe(box);
      });
    });
  }

  /* Rejoue une petite animation sur un élément déjà présent */
  function swap(el, cls = 'fx-swap') {
    if (!el || reduced()) return;
    el.classList.remove(cls);
    void el.offsetWidth; /* une seule lecture, au clic : coût négligeable */
    el.classList.add(cls);
    const h = e => { if (e.target !== el) return; el.classList.remove(cls); el.removeEventListener('animationend', h); };
    el.addEventListener('animationend', h);
  }
  /* Marque un élément tout neuf (inséré par innerHTML/outerHTML) */
  function mark(el, cls) {
    if (!el || reduced()) return;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 900);
  }

  /* Après chaque changement de page */
  let lastRoute = null;
  function afterRender(route, root) {
    if (route !== lastRoute) {
      lastRoute = route;
      const act = document.querySelector('.point-link.active, .side-home.active, .tool-link.active');
      if (act) mark(act, 'fx-mark');
    }
    reveal(root);
  }

  /* Ouverture / fermeture d'un chapitre ou d'une section du menu, sans tout redessiner (la transition CSS se voit) */
  function toggleNav(kind, id, open) {
    const nav = document.querySelector('#chapter-nav');
    if (!nav) return false;
    let group, kids, btn;
    if (kind === 'chapter') {
      group = nav.querySelector(`.chapter-group[data-chap-group="${CSS.escape(id)}"]`);
      kids = group && group.querySelector(':scope > .chapter-children');
      btn = group && group.querySelector('.chapter-chevron');
    } else {
      kids = document.getElementById('section-items-' + id);
      group = kids && kids.parentElement;
      btn = group && group.querySelector('.section-chevron');
    }
    if (!group || !kids || !btn) return false;
    group.classList.toggle('open', open);
    if (open) kids.removeAttribute('inert'); else kids.setAttribute('inert', '');
    btn.setAttribute('aria-expanded', String(open));
    const label = btn.getAttribute('aria-label') || '';
    btn.setAttribute('aria-label', label.replace(/^(Replier|Déplier)/, open ? 'Replier' : 'Déplier'));
    return true;
  }

  /* Changement de thème en fondu enchaîné (View Transitions), sinon instantané */
  function themeSwap(run) {
    if (!reduced() && document.startViewTransition) {
      window.__fxNoEnter = true;
      try { document.startViewTransition(run); return; } catch (e) { window.__fxNoEnter = false; }
    }
    run();
  }

  window.MacroFX = { reveal, swap, mark, afterRender, toggleNav, themeSwap, reduced };
})();
