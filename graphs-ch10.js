/* Macro Atlas v17 · graphiques interactifs ajoutés après la relecture des diapositives officielles 2026 :
   transition démographique, dates de décollage, modèle de prévision (EAR), Barro-Gordon et tout le chapitre 10 (dette publique).
   Mêmes règles que les autres : les axes sont fixes, seules les courbes bougent. */
(() => {
  'use strict';
  const { register, h: H } = window.GraphLab;
  const { fn, pts, vl, hl, dot, arrow } = H, f = H.fmt;
  const pct = (x, d = 1) => f(x, d) + ' %';
  const pt = (x, d = 1) => (x > 0 ? '+' : '') + f(x, d);

  /* Marches d'escalier (« toile d'araignée ») entre la droite d'évolution et la diagonale */
  function cobweb(b0, next, n, lim) {
    const path = [[b0, b0]]; let b = b0;
    for (let k = 0; k < n; k++) { const c = next(b); path.push([b, c]); if (Math.abs(c) > lim) break; path.push([c, c]); b = c; }
    return path;
  }

  /* Le même graphique sert trois fois, avec une surprise différente au départ */
  const earDef = (D0, S0, title, lead) => ({
      title,
      desc: lead + `
À gauche, l'année d'avant : les prévisionnistes cherchent l'inflation π^a pour laquelle la demande prévue = le PIB structurel prévu.
À droite, l'année t : l'OACT passe par cette prévision, et on voit ce qui arrive vraiment.
Aucune surprise (curseurs à 0) : la prévision se réalise, π_t = π^a et Y_t = Y_n.
Surprise de demande : la DA est plus forte ou plus faible que prévu.
Surprise d'offre : le PIB structurel n'est pas celui qu'on avait prévu.`,
      axes: [
        { x: [92, 108], y: [-1, 6], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: '(1) Modèle de prévision en t−1' },
        { x: [92, 108], y: [-1, 6], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: '(2) Équilibre macroéconomique en t' }
      ],
      controls: [['D', 'Surprise de demande (DA réelle − DA prévue)', -5, 5, D0, 0.5, ''], ['S', 'Surprise d’offre (Y_n réel − Y_n prévu)', -4, 4, S0, 0.5, ''], ['lam', 'Pente de l’OACT λ', 0.2, 0.8, 0.4, 0.05, '']],
      calc: p => {
        const b = 2, pa = 2, DA = (y, D) => pa + (100 + D - y) / b, Yn = 100 + p.S;
        const Y = (100 + p.D + b * p.lam * Yn) / (1 + b * p.lam), pi = pa + p.lam * (Y - Yn), err = pi - pa;
        const why = Math.abs(err) < 0.005 ? (p.D === 0 && p.S === 0 ? 'Les fondamentaux ont été bien prévus : <b>aucune erreur</b>, le PIB est à son niveau structurel.' : 'Ici les deux surprises se compensent exactement : l’inflation est celle qui était prévue, mais le PIB structurel a changé.') : err > 0 ? 'L’inflation est <b>plus forte que prévu</b> et le PIB est <b>au-dessus</b> du structurel.' : 'L’inflation est <b>plus faible que prévu</b> et le PIB est <b>en dessous</b> du structurel.';
        return {
          panels: [
            { ser: [fn('DA prévue', y => DA(y, 0), 92, 108, 'green'), vl(100, 'OALT prévue', 'blue', { w: 2.6 })], dots: [dot(100, pa, 'prévision', 'purple', { gy: 'π^a' })] },
            { ser: [fn('DA prévue', y => DA(y, 0), 92, 108, 'gray', { d: true }), fn('DA_t réelle', y => DA(y, p.D), 92, 108, 'green'), vl(100, 'Y_n prévu', 'gray', { w: 1.6, d: true }), vl(Yn, 'OALT réelle', 'blue', { w: 2.6 }), fn('OACT_t', y => pa + p.lam * (y - Yn), 92, 108, 'orange')], dots: [dot(Yn, pa, '', 'purple', { gy: 'π^a' }), dot(Y, pi, 'E_t', 'red', { gx: 'Y_t' })] }
          ],
          result: `Prévision : <b>π^a = ${pct(pa)}</b>. Réalité : <b>π_t = ${pct(pi, 2)}</b> et <b>Y_t = ${f(Y, 2)}</b> pour Y_n = ${f(Yn, 1)}. Erreur : π_t − π^a = λ (Y_t − Y_n) = ${f(p.lam, 2)} × ${pt(Y - Yn, 2)} = <b>${pt(err, 2)} point</b>. ${why}`
        };
      }
  });

  register({
    /* ---------- 2.3.5 transition démographique ---------- */
    demo_transition: {
      title: 'Les 5 étapes de la transition démographique',
      desc: `D'abord on meurt moins, puis on fait moins d'enfants. Entre les deux, la population explose.
À gauche : le taux de mortalité baisse le premier, le taux de natalité baisse plus tard.
La zone entre les deux courbes = les gens en plus chaque année.
À droite : la population totale. Elle grandit beaucoup pendant les étapes 2 et 3, puis elle se stabilise.
Plus le retard entre les deux baisses est long, plus la population grossit.`,
      axes: [
        { x: [0, 260], y: [0, 46], xl: 'Années', yl: 'Pour 1 000 habitants par an', xn: 'année', fx: 0, fy: 0, t: 'Naissances et décès' },
        { x: [0, 260], y: [0, 12], xl: 'Années', yl: 'Population (départ = 1)', xn: 'année', fx: 0, fy: 0, t: 'Population totale' }
      ],
      controls: [['D', 'Retard entre la baisse des décès et celle des naissances', 10, 80, 45, 5, ' ans'], ['b5', 'Natalité à la fin (étape 5)', 6, 14, 10, 0.5, ' ‰']],
      play: { k: 'D', a: 10, b: 80, ms: 6000 },
      calc: p => {
        const s = x => { const u = H.clamp(x, 0, 1); return u * u * (3 - 2 * u); }, FALL = 65, t1 = 45, t2 = t1 + p.D;
        const birth = t => 40 - (40 - p.b5) * s((t - t2) / FALL), death = t => 39 - 29 * s((t - t1) / FALL);
        const P = [[0, 1]]; let n = 1, max = 1;
        for (let t = 1; t <= 260; t++) { n *= 1 + (birth(t) - death(t)) / 1000; P.push([t, n]); max = Math.max(max, n); }
        const e = [0, t1, t2, t2 + FALL * 0.62, Math.min(258, t2 + FALL + 25), 260];
        const cols = ['gray', 'blue', 'teal', 'gold', 'purple'];
        const shade = y => cols.map((c, i) => ({ x1: e[i], x2: e[i + 1], y1: y * 0.945, y2: y, c, a: 0.22, t: e[i + 1] - e[i] > 16 ? String(i + 1) : '' }));
        return {
          panels: [
            { shade: shade(46), ser: [fn('Taux de natalité', birth, 0, 260, 'green'), fn('Taux de mortalité', death, 0, 260, 'red')] },
            { shade: shade(12), ser: [pts('Population', P, 'blue', { fill: 0 })] }
          ],
          result: `Avec un retard de <b>${p.D} ans</b>, la population est multipliée par <b>${f(max, 1)}</b>. ` + (p.b5 < 9.7 ? `À la fin, il naît moins de monde qu'il n'en meurt : la population <b>baisse</b> et vieillit (c'est ce qui arrive dans beaucoup de pays riches).` : p.b5 > 10.4 ? `À la fin, il naît encore un peu plus de monde qu'il n'en meurt : la population continue de monter doucement.` : `À la fin, naissances ≈ décès : la population ne bouge presque plus.`)
        };
      }
    },

    /* ---------- 2.3.7 dates de décollage ---------- */
    takeoff_timing: {
      title: 'La grande divergence : tout dépend de la date du décollage',
      desc: `Deux pays partent du même niveau. L'un décolle tôt, l'autre tard.
Avant le décollage : le revenu par tête ne bouge pas (trappe malthusienne).
Après : il grandit de g % par an, comme une boule de neige.
À gauche : les niveaux en dollars. À droite : la même chose en logarithme (la pente = le taux de croissance).
Si le retardataire grandit plus vite que l'autre, il rattrape. S'il grandit au même rythme, l'écart ne se referme jamais.`,
      axes: [
        { x: [1750, 2020], y: [0, 60000], xl: 'Année', yl: 'PIB par tête ($)', xn: 'année', fx: 0, fy: 0, xlab: v => String(Math.round(v)), t: 'En niveau' },
        { x: [1750, 2020], y: [6.5, 11.5], xl: 'Année', yl: 'log(PIB par tête)', xn: 'année', fx: 0, fy: 0, xlab: v => String(Math.round(v)), t: 'En logarithme' }
      ],
      controls: [['T1', 'Décollage du pays A', 1760, 1900, 1810, 10, ''], ['T2', 'Décollage du pays B', 1820, 1990, 1950, 10, ''], ['g', 'Croissance du pays A après le décollage', 0.5, 2, 1.8, 0.1, ' %'], ['g2', 'Croissance du pays B après le décollage', 0.5, 7, 1.8, 0.1, ' %']],
      calc: p => {
        const y0 = 1200, A = t => y0 * Math.pow(1 + p.g / 100, Math.max(0, t - p.T1)), Bb = t => y0 * Math.pow(1 + p.g2 / 100, Math.max(0, t - p.T2));
        const r = A(2020) / Bb(2020), gap = p.T2 - p.T1;
        const trend = p.T2 >= 2020 ? '' : p.g2 > p.g + 0.05 ? `Le pays B grandit plus vite : il <b>rattrape</b> peu à peu son retard.` : p.g2 < p.g - 0.05 ? `Le pays B grandit moins vite : l'écart continue de se <b>creuser</b>.` : `Les deux grandissent au même rythme : en log, les droites sont <b>parallèles</b>, l'écart reste le même pour toujours.`;
        return {
          panels: [
            { ser: [fn('Pays A', A, 1750, 2020, 'blue'), fn('Pays B', Bb, 1750, 2020, 'orange')], dots: [dot(2020, Math.min(60000, A(2020)), '', 'blue', { g: false }), dot(2020, Math.min(60000, Bb(2020)), '', 'orange', { g: false })] },
            { ser: [fn('Pays A', t => Math.log(A(t)), 1750, 2020, 'blue'), fn('Pays B', t => Math.log(Bb(t)), 1750, 2020, 'orange')], dots: [dot(p.T1, Math.log(y0), 'décollage A', 'blue', { g: false }), dot(p.T2, Math.log(y0), 'décollage B', 'orange', { g: false })] }
          ],
          result: `En 2020 : A = <b>${f(A(2020), 0)} $</b>, B = <b>${f(Bb(2020), 0)} $</b>. ` + (r >= 1 ? `Avec ${gap} ans d'écart au départ, A est <b>${f(r, 1)} fois</b> plus riche que B. ` : `B a dépassé A (rapport ${f(1 / r, 1)}). `) + trend
        };
      }
    },

    /* ---------- 9.1.5 à 9.1.8 : prévision en t-1 puis équilibre en t ---------- */
    ear_model: earDef(0, 0, 'Prévoir en t−1, constater en t', 'Si rien ne surprend, la prévision se réalise exactement.'),
    ear_demand: earDef(3, 0, 'La demande est plus forte que prévu', 'La vraie demande (en vert) est à droite de la demande prévue (en pointillés) : plus de production et plus d’inflation que prévu.'),
    ear_supply: earDef(0, -3, 'Le PIB structurel est plus faible que prévu', 'La vraie verticale (en bleu) est à gauche de celle qu’on avait prévue (en pointillés) : le PIB déçoit, et l’inflation dépasse la prévision.'),

    /* ---------- 9.3.4 Barro-Gordon ---------- */
    barro_gordon: {
      title: 'Barro-Gordon : pourquoi promettre ne suffit pas',
      desc: `La banque centrale (BC) voudrait deux choses à la fois : zéro inflation et un output gap égal à ỹ.
À gauche : l'inflation que la BC choisit (droite bleue) selon ce que les marchés ont prévu (π^a).
Les marchés ne se trompent pas seulement là où la droite bleue coupe la diagonale : c'est π = ỹ.
À droite : la BC se déplace sur la droite OACT et cherche le point le plus proche de son rêve (l'étoile).
Résultat : l'inflation vaut ỹ… mais l'output gap est nul. C'est le biais inflationniste.`,
      axes: [
        { x: [0, 8], y: [0, 8], xl: 'Inflation prévue π^a (%)', yl: 'Inflation choisie par la BC π (%)', xn: 'π^a', fx: 0, fy: 0, t: 'Le choix de la BC selon les attentes' },
        { x: [-6, 8], y: [0, 8], xl: 'Output gap y', yl: 'Inflation π (%)', xn: 'y', fx: 0, fy: 0, t: 'Le compromis de la BC' }
      ],
      controls: [['yt', 'Output gap visé par la BC ỹ', 0, 6, 3, 0.5, ''], ['pa', 'Inflation prévue par les marchés π^a', 0, 8, 0, 0.5, ' %']],
      play: { k: 'pa', a: 0, b: 3, ms: 5000 },
      calc: p => {
        const star = (p.yt + p.pa) / 2, gap = star - p.pa, L = 0.5 * star * star + 0.5 * (gap - p.yt) ** 2, R = Math.sqrt(star * star + (gap - p.yt) ** 2);
        const circle = Array.from({ length: 73 }, (_, k) => { const a = k / 72 * Math.PI * 2; return [p.yt + R * Math.cos(a), R * Math.sin(a)]; });
        const web = cobweb(p.pa, x => (p.yt + x) / 2, 7, 50);
        const eq = Math.abs(star - p.pa) < 0.01;
        return {
          panels: [
            { ser: [fn('π* = (ỹ + π^a)/2', x => (p.yt + x) / 2, 0, 8, 'blue'), fn('Prévision juste : π = π^a', x => x, 0, 8, 'gray', { d: true }), pts('Les marchés corrigent', web, 'orange', { w: 1.6 })], dots: [dot(p.yt, p.yt, 'équilibre', 'red', { gx: 'ỹ', gy: 'ỹ' }), dot(p.pa, star, '', 'blue', { g: false })] },
            { ser: [fn('OACT : y = π − π^a', y => p.pa + y, -6, 8, 'orange'), pts('Même perte L pour la BC', circle, 'purple', { d: true, w: 1.6 }), vl(0, 'Y = Y_n', 'green', { w: 1.8 })], dots: [dot(p.yt, 0, '★ rêve de la BC', 'purple', { g: false, dy: -8 }), dot(gap, star, 'choix', 'red')] }
          ],
          result: `Marchés : π^a = ${pct(p.pa)} ⇒ la BC choisit <b>π* = (${f(p.yt, 1)} + ${f(p.pa, 1)})/2 = ${pct(star, 2)}</b>, output gap <b>y = ${pt(gap, 2)}</b>, perte L = ${f(L, 2)}. ` + (p.yt === 0 ? 'Avec ỹ = 0, la BC n’a aucune raison de tricher : <b>π = 0 et y = 0</b>, pas de biais.' : eq ? `Personne n’est surpris : on est à l’équilibre. Inflation = ỹ = ${pct(p.yt)}, output gap = 0, perte L = ỹ² = ${f(p.yt * p.yt, 2)} : <b>le biais inflationniste</b>.` : gap > 0 ? `La BC a <b>surpris</b> les marchés : un peu d’activité en plus cette fois… mais ils reviendront avec une prévision plus haute (marches orange).` : `Les marchés avaient prévu trop d’inflation : l’activité baisse, et ils corrigent vers le bas (marches orange).`)
        };
      }
    },

    /* ---------- 10.1 / 10.2 : le ratio de dette dans le temps ---------- */
    debt_path: {
      title: 'Le ratio dette/PIB au fil des années',
      desc: `Chaque année, deux forces changent le ratio de dette.
La boule de neige : (taux d'intérêt − croissance) × la dette d'hier.
Le solde primaire : ce que l'État gagne moins ce qu'il dépense, sans compter les intérêts.
À gauche : le ratio de dette dans le temps. À droite : les deux forces, année par année.
Barres au-dessus de zéro = la dette monte. Barres en dessous = la dette baisse.`,
      axes: [
        { x: [0, 30], y: [0, 260], xl: 'Années', yl: 'Dette / PIB (%)', xn: 'année', fx: 0, fy: 0, t: 'Le ratio de dette b_t' },
        { x: [0.4, 10.6], y: [-10, 12], xl: 'Années', yl: 'Points de PIB', xn: 'année', fx: 0, fy: 0, xticks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], t: 'Ce qui fait bouger la dette' }
      ],
      controls: [['i', 'Taux d’intérêt apparent i^b', 0, 8, 3, 0.25, ' %'], ['g', 'Croissance nominale g^n', -2, 8, 2, 0.25, ' %'], ['sp', 'Solde primaire sp (− = déficit)', -5, 5, -1, 0.25, ' % PIB'], ['b0', 'Dette au départ b₀', 20, 160, 100, 5, ' % PIB']],
      calc: p => {
        const tau = (p.i - p.g) / 100, R = (1 + p.i / 100) / (1 + p.g / 100), b = [p.b0], ap = [p.b0], sn = [], pr = [];
        for (let t = 1; t <= 30; t++) { b.push(R * b[t - 1] - p.sp); ap.push((1 + tau) * ap[t - 1] - p.sp); if (t <= 10) { sn.push(tau * ap[t - 1]); pr.push(-p.sp); } }
        const st = tau * p.b0;
        return {
          panels: [
            { ser: [pts('Formule exacte', b.map((v, t) => [t, v]), 'blue'), pts('Formule approchée (1 + i − g)', ap.map((v, t) => [t, v]), 'orange', { d: true, w: 1.8 }), hl(p.b0, 'Départ', 'gray')], dots: [dot(30, H.clamp(b[30], 0, 260), `${f(b[30], 0)} %`, 'blue', { g: false })] },
            { ser: [{ n: 'Boule de neige', bars: sn.map((v, k) => ({ x: k + 0.8, y: v })), c: 'red', w: 13 }, { n: 'Déficit primaire (− sp)', bars: pr.map((v, k) => ({ x: k + 1.2, y: v })), c: 'teal', w: 13 }] }
          ],
          result: `Tension τ = i − g = <b>${pt(p.i - p.g, 2)} point</b>. La 1re année : boule de neige ${pt(tau * p.b0, 2)}, solde primaire ${pt(-p.sp, 2)} ⇒ la dette change de <b>${pt(tau * p.b0 - p.sp, 2)} point de PIB</b>. Pour stabiliser la dette, il faudrait un solde primaire de <b>${pt(st, 2)} % du PIB</b> ` + (st > 0.005 ? '(un excédent).' : st < -0.005 ? '(un déficit est donc permis).' : '(équilibre).')
        };
      }
    },

    /* ---------- 10.2.2 : la cascade France 2025 ---------- */
    debt_waterfall: {
      title: 'D’où vient la hausse de la dette ? (France 2025 au départ)',
      desc: `On empile les morceaux qui font monter (ou baisser) le ratio de dette en un an.
1er bloc : la boule de neige = (taux d'intérêt − croissance) × la dette d'hier.
2e bloc : le déficit primaire (dépenses − recettes, sans les intérêts).
3e bloc : les autres ajustements (de petites corrections comptables).
Au départ, les curseurs sont réglés sur la France en 2025 (chiffres du cours). La dette d'hier n'est pas affichée dans le cours : on prend environ 110 % du PIB.`,
      axes: [{ x: [0.4, 4.6], y: [-6, 10], xl: '', yl: 'Points de PIB', xn: 'bloc', fx: 0, fy: 0, xticks: [1, 2, 3, 4], xlab: v => ['', 'Boule de neige', 'Déficit primaire', 'Autres', 'Total'][Math.round(v)] || '' }],
      controls: [['i', 'Taux apparent i^b', 0, 6, 1.99, 0.01, ' %'], ['g', 'Croissance nominale g^n', -5, 9, 1.90, 0.01, ' %'], ['b', 'Dette d’hier b_{t−1}', 40, 160, 110, 1, ' % PIB'], ['d', 'Déficit primaire (− sp)', -4, 7, 2.87, 0.01, ' % PIB'], ['o', 'Autres ajustements', -1, 1, 0.08, 0.01, '']],
      calc: p => {
        const s = (p.i - p.g) / 100 * p.b, tot = s + p.d + p.o;
        const bar = (x, base, v, c) => ({ x, base, y: base + v, c, t: pt(v, 2) });
        return {
          ser: [{ bars: [bar(1, 0, s, s >= 0 ? 'red' : 'green'), bar(2, s, p.d, p.d >= 0 ? 'orange' : 'green'), bar(3, s + p.d, p.o, 'gray'), bar(4, 0, tot, tot >= 0 ? 'blue' : 'green')], c: 'blue' }],
          result: `Boule de neige ${pt(s, 2)} + déficit primaire ${pt(p.d, 2)} + autres ${pt(p.o, 2)} = <b>${pt(tot, 2)} points de PIB</b>. ` + (Math.abs(s) < Math.abs(p.d) / 3 ? 'Ici, c’est surtout le <b>déficit primaire</b> qui fait monter la dette, pas les intérêts.' : 'Ici, la <b>boule de neige</b> compte beaucoup.')
        };
      }
    },

    /* ---------- 10.3.1 / 10.3.2 : stable ou instable ----------
       Les paramètres sont annuels ; pour que les marches se voient, chaque marche du diagramme = 10 ans (la règle annuelle appliquée 10 fois). */
    debt_phase: {
      title: 'La dette se calme-t-elle toute seule ? Le diagramme de la dette',
      desc: `En bas : la dette aujourd'hui. À gauche : la dette 10 ans plus tard.
La diagonale en pointillés = « rien ne change ».
La droite verte = la règle du jeu b_t = (1 + τ) × b_{t−1} − sp, appliquée 10 fois de suite (sinon les marches seraient trop petites pour les voir).
Les marches orange montrent la dette de 10 ans en 10 ans.
Si τ < 0 (croissance > intérêts), la droite est moins raide que la diagonale : la dette revient vers b*.
Si τ > 0 (intérêts > croissance), elle est plus raide : la dette s'enfuit loin de b*.`,
      axes: [
        { x: [0, 200], y: [0, 200], xl: 'Dette aujourd’hui (% du PIB)', yl: 'Dette 10 ans plus tard (% du PIB)', xn: 'dette', fx: 0, fy: 0, t: 'De 10 ans en 10 ans' },
        { x: [0, 80], y: [0, 200], xl: 'Années', yl: 'Dette / PIB (%)', xn: 'année', fx: 0, fy: 0, t: 'Dans le temps' }
      ],
      controls: [['tau', 'Tension τ = i^b − g^n (par an)', -6, 6, -3, 0.5, ' %'], ['sp', 'Solde primaire sp (− = déficit)', -5, 5, -2.5, 0.25, ' % PIB'], ['b0', 'Dette au départ b₀', 5, 195, 180, 5, ' % PIB']],
      calc: p => {
        const t = p.tau / 100, A = Math.pow(1 + t, 10), C = t ? (A - 1) / t * p.sp : 10 * p.sp, nx = b => A * b - C, bs = t !== 0 ? p.sp / t : NaN, path = [[0, p.b0]]; let b = p.b0;
        for (let k = 1; k <= 80; k++) { b = (1 + t) * b - p.sp; path.push([k, b]); if (b < 0 || b > 400) break; }
        const ok = Number.isFinite(bs) && bs > 0 && bs < 200, end = path[path.length - 1][1];
        let msg;
        if (t < 0) msg = ok ? `τ < 0 : la pente annuelle ${f(1 + t, 3)} est plus petite que 1. Quel que soit le départ, la dette <b>converge vers b* = sp/τ = ${f(bs, 0)} %</b>` + (p.sp < 0 ? ', même avec un déficit primaire tous les ans.' : '.') : p.sp < 0 ? `τ < 0 : la dette converge vers b* = ${f(bs, 0)} % (hors du dessin).` : `τ < 0 et l'État n'est pas en déficit : la dette fond et disparaît.`;
        else if (t > 0) msg = p.sp <= 0 ? `τ > 0 sans excédent primaire : toute dette positive <b>grandit sans fin</b>.` : ok ? (Math.abs(p.b0 - bs) < 0.6 ? `Pile sur b* = ${f(bs, 0)} % : la dette ne bouge pas, mais le moindre écart s'amplifie (<b>équilibre instable</b>).` : p.b0 > bs ? `τ > 0 et b₀ > b* = ${f(bs, 0)} % : la dette <b>explose</b>, malgré l'excédent primaire.` : `τ > 0 mais b₀ < b* = ${f(bs, 0)} % : l'excédent suffit, la dette <b>baisse</b>.`) : `τ > 0, mais b* = ${f(bs, 0)} % est plus haut que la dette de départ : l'excédent suffit, la dette baisse.`;
        else msg = `τ = 0 : la dette change simplement de ${pt(-p.sp, 2)} point chaque année.`;
        return {
          panels: [
            { ser: [fn('Rien ne change', x => x, 0, 200, 'gray', { d: true }), fn('Dette 10 ans plus tard', nx, 0, 200, 'green'), pts('De 10 ans en 10 ans', cobweb(p.b0, nx, 14, 400), 'orange', { w: 2 })], dots: [...(ok ? [dot(bs, bs, 'b*', 'green', { gx: 'b*' })] : []), dot(p.b0, p.b0, 'b₀', 'orange', { gx: 'b₀', g: false })] },
            { ser: [pts('Dette', path, 'orange'), ...(ok ? [hl(bs, 'b*', 'green')] : [])], dots: [dot(path[path.length - 1][0], H.clamp(end, 0, 200), end > 200 ? '↑' : `${f(Math.max(0, end), 0)} %`, 'orange', { g: false, dx: -34 })] }
          ],
          result: msg
        };
      }
    },

    /* ---------- 10.3.3 : l'ajustement ---------- */
    debt_adjust: {
      title: 'Arrêter la dette avec un plus grand excédent primaire',
      desc: `Les intérêts dépassent la croissance (τ > 0) : avec le même excédent, la dette continue de monter.
L'année choisie, l'État relève son excédent à sp₁ = τ × b₁.
La droite verte est plus basse que l'orange, avec la même pente, et elle coupe la diagonale exactement là où on se trouve (b₁).
La dette s'arrête net. Mais attention : c'est un équilibre fragile.
Plus on attend, plus la dette est haute, plus l'effort à faire est grand.
(À gauche, une marche = 10 ans, pour que le dessin soit lisible.)`,
      axes: [
        { x: [40, 200], y: [40, 200], xl: 'Dette aujourd’hui (% du PIB)', yl: 'Dette 10 ans plus tard (% du PIB)', xn: 'dette', fx: 0, fy: 0, t: 'La droite s’abaisse' },
        { x: [0, 50], y: [40, 200], xl: 'Années', yl: 'Dette / PIB (%)', xn: 'année', fx: 0, fy: 0, t: 'Dans le temps' }
      ],
      controls: [['tau', 'Tension τ (par an)', 1, 6, 3, 0.5, ' %'], ['sp0', 'Excédent de départ sp₀', 0, 5, 1, 0.5, ' % PIB'], ['b0', 'Dette au départ b₀', 50, 130, 80, 5, ' % PIB'], ['T', 'On agit après', 0, 25, 10, 1, ' ans']],
      calc: p => {
        const t = p.tau / 100, n0 = b => (1 + t) * b - p.sp0, S = Math.pow(1 + t, 10), K = (S - 1) / t, A = [[0, p.b0]], Bn = [[0, p.b0]]; let b = p.b0, c = p.b0, b1 = p.b0;
        for (let k = 1; k <= 50; k++) { c = n0(c); Bn.push([k, c]); if (k <= p.T) { b = n0(b); b1 = b; } A.push([k, b]); }
        const sp1 = t * b1;
        return {
          panels: [
            { ser: [fn('Rien ne change', x => x, 40, 200, 'gray', { d: true }), fn('Avant (sp₀)', x => S * x - K * p.sp0, 40, 200, 'orange'), fn('Après (sp₁)', x => S * x - K * sp1, 40, 200, 'green')], dots: [dot(p.b0, p.b0, 'b₀', 'orange', { g: false, dx: -20 }), dot(b1, b1, 'b₁', 'green', { gx: 'b₁' })] },
            { ser: [pts('Sans agir', Bn, 'orange', { d: true }), pts('Avec l’ajustement', A, 'green')], dots: [dot(p.T, b1, 'on agit', 'green', { g: false })] }
          ],
          result: `Au moment d'agir, la dette vaut <b>${f(b1, 0)} %</b> du PIB. Il faut alors un excédent primaire de <b>sp₁ = τ × b₁ = ${f(p.tau, 1)} % × ${f(b1, 0)} = ${f(sp1, 2)} % du PIB</b> (au lieu de ${f(p.sp0, 1)} %). ` + (sp1 <= p.sp0 + 0.005 ? 'L’excédent de départ suffisait déjà.' : `Soit un effort de ${f(sp1 - p.sp0, 2)} points de PIB. En agissant tout de suite, ${f(t * p.b0, 2)} % auraient suffi.`)
        };
      }
    },

    /* ---------- 10.3.4 : taux de marché -> coût moyen ---------- */
    debt_cost: {
      title: 'Du taux du marché au coût moyen de la dette',
      desc: `L'État ne paie pas tout de suite le nouveau taux sur toute sa dette.
Seule la partie qu'il réemprunte cette année passe au nouveau taux.
Le taux apparent (le coût moyen) suit donc le taux du marché, mais lentement.
À gauche : les deux taux. À droite : les intérêts payés, en % du PIB.
Au départ : France 2025, taux du marché 3,35 %, taux apparent 1,99 %.`,
      axes: [
        { x: [0, 25], y: [0, 7], xl: 'Années', yl: 'Taux (%)', xn: 'année', fx: 0, fy: 0, t: 'Taux du marché et taux apparent' },
        { x: [0, 25], y: [0, 9], xl: 'Années', yl: 'Intérêts (% du PIB)', xn: 'année', fx: 0, fy: 0, t: 'La facture d’intérêts' }
      ],
      controls: [['m', 'Taux du marché (10 ans)', 0, 6, 3.35, 0.05, ' %'], ['i0', 'Taux apparent au départ', 0, 6, 1.99, 0.01, ' %'], ['r', 'Part de la dette renouvelée chaque année', 4, 40, 12, 1, ' %'], ['b', 'Dette / PIB (supposée stable)', 40, 160, 110, 5, ' %']],
      calc: p => {
        const s = [[0, p.i0]]; let i = p.i0; for (let t = 1; t <= 25; t++) { i = (1 - p.r / 100) * i + p.r / 100 * p.m; s.push([t, i]); }
        const half = Math.log(0.5) / Math.log(1 - p.r / 100);
        return {
          panels: [
            { ser: [hl(p.m, 'Taux du marché', 'orange', { d: false, w: 2.4 }), pts('Taux apparent (coût moyen)', s, 'green')], dots: [dot(5, s[5][1], `${f(s[5][1], 2)} %`, 'green', { g: false })] },
            { ser: [pts('Intérêts payés', s.map(([t, v]) => [t, v * p.b / 100]), 'red', { fill: 0 })] }
          ],
          result: `Après 5 ans, le taux apparent est de <b>${pct(s[5][1], 2)}</b> ; il fait la moitié du chemin en environ <b>${f(half, 0)} ans</b>. La facture d'intérêts passe de ${pct(p.i0 * p.b / 100, 2)} à <b>${pct(s[25][1] * p.b / 100, 2)} du PIB</b> au bout de 25 ans.`
        };
      }
    },

    /* ---------- 10.4 : la règle budgétaire ---------- */
    debt_rule: {
      title: 'Une règle budgétaire qui ramène la dette vers sa cible',
      desc: `La règle : plus la dette dépasse la cible b*, plus l'État doit dégager un excédent.
Le frein φ dit à quel point la règle est sévère.
Sans règle (solde fixe), la pente annuelle vaut 1 + τ : au-dessus de 1, la dette s'enfuit.
Avec la règle, elle vaut 1 + τ − φ : en dessous de 1, la dette revient vers b*.
Condition pour que ça marche : φ plus grand que τ.
(À gauche, une marche = 10 ans, pour que le dessin soit lisible. Les réglages de départ sont ceux du cours : 1 + τ = 1,025 et φ = 0,075.)`,
      axes: [
        { x: [0, 160], y: [0, 160], xl: 'Dette aujourd’hui (% du PIB)', yl: 'Dette 10 ans plus tard (% du PIB)', xn: 'dette', fx: 0, fy: 0, t: 'La règle change la pente' },
        { x: [0, 50], y: [0, 160], xl: 'Années', yl: 'Dette / PIB (%)', xn: 'année', fx: 0, fy: 0, t: 'Dans le temps' }
      ],
      controls: [['tau', 'Tension τ = i^b − g^n', -2, 6, 2.5, 0.5, ' %'], ['phi', 'Frein à la dette φ', 0, 20, 7.5, 0.5, ' %'], ['bs', 'Cible b*', 30, 120, 60, 5, ' % PIB'], ['b0', 'Dette au départ b₀', 10, 150, 110, 5, ' % PIB']],
      calc: p => {
        const t = p.tau / 100, ph = p.phi / 100, sps = t * p.bs, sl = 1 + t - ph, R = Math.pow(sl, 10), X = Math.pow(1 + t, 10), rule = b => p.bs + R * (b - p.bs), fix = b => p.bs + X * (b - p.bs);
        const A = [[0, p.b0]], F = [[0, p.b0]]; let a = p.b0, c = p.b0;
        for (let k = 1; k <= 50; k++) { a = sl * a - (t - ph) * p.bs; c = (1 + t) * c - sps; A.push([k, a]); F.push([k, c]); }
        const sp1 = sps + ph * (p.b0 - p.bs);
        return {
          panels: [
            { ser: [fn('Rien ne change', x => x, 0, 160, 'gray', { d: true }), fn('Solde fixe', fix, 0, 160, 'red', { d: 2 }), fn('Avec la règle', rule, 0, 160, 'green'), pts('De 10 ans en 10 ans', cobweb(p.b0, rule, 12, 400), 'orange', { w: 2 })], dots: [dot(p.bs, p.bs, 'b*', 'green', { gx: 'b*' }), dot(p.b0, p.b0, 'b₀', 'orange', { g: false })] },
            { ser: [pts('Solde fixe', F, 'red', { d: true }), pts('Avec la règle', A, 'green'), hl(p.bs, 'Cible b*', 'gray')], dots: [] }
          ],
          result: `Pente annuelle = 1 + τ − φ = <b>${f(sl, 3)}</b>. ` + (p.phi > p.tau ? `φ > τ : l'écart à la cible <b>diminue de ${f((1 - sl) * 100, 1)} % par an</b> (${pt(p.b0 - p.bs, 1)} points aujourd'hui, ${pt(A[1][1] - p.bs, 2)} l'an prochain).` : p.phi === p.tau ? `φ = τ : la dette reste où elle est, elle ne revient pas vers la cible.` : `φ < τ : le frein est trop faible, la dette <b>s'éloigne</b> de la cible.`) + ` Solde primaire demandé la 1re année : ${f(sps, 2)} + ${f(p.phi, 1)} % × ${pt(p.b0 - p.bs, 0)} = <b>${pt(sp1, 2)} % du PIB</b>.`
        };
      }
    }
  });
})();
