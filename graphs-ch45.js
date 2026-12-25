/* Graphiques des chapitres 4 et 5 : économie des idées (Romer), capital mobile, environnement et climat. */
(() => {
  'use strict';
  const G = window.GraphLab, H = G.h;
  const f = H.fmt, fn = H.fn, dot = H.dot, vl = H.vl, hl = H.hl, ar = H.arrow, pts = H.pts;
  const lg = Math.log;
  const path = (arr, off = 0) => arr.map((v, i) => [i + off, v]);
  const inb = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- Solow (rappel) pour le capital mobile et Romer ---------- */
  const kstar = (s, a, tot) => Math.pow(s / tot, 1 / (1 - a));
  const stepK = (k, s, a, d, n, g, cc = 0) => ((1 - d) * k + s * Math.pow(k, a) - cc) / ((1 + n) * (1 + g));

  G.register({
    /* ============ CHAPITRE 4 ============ */
    non_rivalry: {
      title: 'Bien rival vs idée : le coût moyen d’une idée décroît avec la quantité vendue',
      desc: 'À gauche : bien rival (CM en U, Cm le coupe en son minimum). À droite : une idée (coût fixe C̄ + coût marginal faible c) : CM décroît et reste au-dessus de Cm. Avec p = Cm l’innovateur perd C̄ ⇒ il faut un pouvoir de monopole.',
      axes: [
        { x: [0, 150], y: [0, 15], xl: 'Quantité Y', yl: 'Coûts', xn: 'Y', fy: 0, t: 'Bien rival : CM en U' },
        { x: [0, 150], y: [0, 25], xl: 'Quantité Y', yl: 'Prix et coûts', xn: 'Y', fy: 0, t: 'Idée : CM = C̄/Y + c décroissant' }
      ],
      controls: [['Cb', 'Coût fixe C̄ (R&D)', 100, 1500, 400, 50, ''], ['c', 'Coût marginal c', 1, 5, 2, 0.5, ''], ['M', 'Taille du marché', 0.5, 2, 1, 0.1, '']],
      calc: p => {
        const a = 20, b = 0.2 / p.M, D = Y => a - b * Y, RM = Y => a - 2 * b * Y, CM = Y => p.Cb / Y + p.c, Ym = (a - p.c) / (2 * b), pm = D(Ym), prof = (pm - p.c) * Ym - p.Cb, Yc = (a - p.c) / b;
        return {
          panels: [
            { ser: [fn('CM = 100/Y + 2 + 0,05Y', Y => 100 / Y + 2 + 0.05 * Y, 3, 150, 'blue'), fn('Cm = 2 + 0,1Y', Y => 2 + 0.1 * Y, 0, 150, 'red')], dots: [dot(Math.sqrt(2000), 100 / Math.sqrt(2000) + 2 + 0.05 * Math.sqrt(2000), 'min CM = Cm', 'green', { g: false })] },
            { ser: [fn('CM décroissant', CM, 4, 150, 'blue'), hl(p.c, 'Cm = c', 'red'), fn('Demande', D, 0, 150, 'teal'), fn('Recette marginale', RM, 0, 150, 'purple', { d: true })], shade: [{ x1: 0, x2: Ym, y1: CM(Ym), y2: pm, c: prof >= 0 ? 'gold' : 'red', a: 0.2 }], dots: [dot(Ym, pm, 'Monopole', 'orange', { gx: 'Y_m', gy: 'p_m' }), dot(Math.min(149, Yc), p.c, 'p = Cm', 'gray', { g: false })] }
          ],
          result: `Idée : CM(Y) = ${f(p.Cb, 0)}/Y + ${f(p.c, 1)}. Si le prix était égal au coût marginal (p = ${f(p.c, 1)}), l’innovateur perdrait tout son coût fixe, soit <b>${f(p.Cb, 0)}</b>. En monopole (Rm = Cm) : Y = <b>${f(Ym, 0)}</b>, p = <b>${f(pm, 2)}</b>, profit = <b>${f(prof, 0)}</b> ${prof >= 0 ? '(projet rentable)' : '(pas rentable : l’idée ne sera pas produite)'}. Un marché plus grand ou un C̄ plus faible rend l’innovation rentable.`
        };
      }
    },

    imitation: {
      title: 'Imitation et incitation à innover : p* ≥ CM > p ≥ c',
      desc: 'L’innovateur doit vendre au moins à p* = CM pour couvrir son coût fixe ; l’imitateur (sans R&D) peut vendre moins cher et capter le marché. Un brevet (barrière à l’imitation) rétablit l’incitation.',
      axes: [{ x: [0, 600], y: [0, 14], xl: 'Taille du marché Y', yl: 'Prix', xn: 'Y', fy: 0 }],
      controls: [['Cb', 'Coût fixe de R&D C̄', 200, 1500, 1000, 100, ''], ['c', 'Coût marginal c', 1, 4, 2, 0.5, ''], ['Y0', 'Taille du marché Y₀', 150, 600, 500, 50, ''], ['ph', 'Prix de l’imitateur (0 = c ; 1 = p*)', 0, 1, 0.4, 0.05, ''], { k: 'pat', l: 'Brevet (barrière à l’imitation)', t: true, v: 0 }],
      calc: p => {
        const CM = Y => p.Cb / Y + p.c, ps = CM(p.Y0), pi = p.c + p.ph * (ps - p.c), gI = (pi - p.c) * p.Y0;
        return {
          panels: [{
            ser: [fn('CM = C̄/Y + c', CM, 40, 600, 'blue'), hl(p.c, 'Cm = c', 'red'), hl(pi, 'prix de l’imitateur p', p.pat ? 'gray' : 'orange', { d: !!p.pat })], shade: [{ x1: 0, x2: 600, y1: p.c, y2: ps, c: 'gold', a: 0.08 }],
            dots: [dot(p.Y0, ps, 'p* (innovateur)', 'blue', { gx: 'Y₀', gy: 'p*' })]
          }],
          result: p.pat
            ? `<b>Brevet</b> : l’imitation est interdite, l’innovateur peut vendre à p* = <b>${f(ps, 2)}</b> et couvre son coût fixe (profit nul au prix p* ; positif s’il fixe un prix de monopole). L’incitation à innover est préservée ; contrepartie : un prix plus élevé pour les consommateurs.`
            : `p* = C̄/Y₀ + c = <b>${f(ps, 2)}</b>. L’imitateur vend à p = <b>${f(pi, 2)}</b> (&lt; p*) et gagne <b>${f(gI, 0)}</b> sans avoir payé C̄ ; l’innovateur, s’il s’aligne, perd C̄ = ${f(p.Cb, 0)}. Anticipant cela, les entreprises renoncent à la R&D : d’où les brevets et autres barrières à l’imitation.`
        };
      }
    },

    romer_ideas: {
      title: 'Dynamique de la technologie : ΔA_t = ρ A_t^φ L_a^λ',
      desc: 'À gauche : nouvelles idées selon le nombre de chercheurs (λ < 1 : « on se marche sur les pieds »). À droite : le taux de progrès technique g_A converge vers g_A* = λ n/(1−φ) (φ < 1 : les idées faciles sont trouvées en premier).',
      axes: [
        { x: [0, 100], y: [0, 100], xl: 'Chercheurs L_a', yl: 'Nouvelles idées / (ρ A^φ)', xn: 'L_a', fy: 0, t: 'Effet de la taille : L_a^λ' },
        { x: [0, 200], y: [0, 0.12], xl: 'Années', yl: 'Taux de progrès technique g_A,t', xn: 't', fy: 3, t: 'Convergence de g_A vers g_A*' }
      ],
      controls: [['phi', 'Effet des idées passées φ', 0, 0.7, 0.5, 0.05, ''], ['lam', 'Duplication λ (1 = aucune)', 0.3, 1, 0.75, 0.05, ''], ['n', 'Croissance de la population n', 0.005, 0.025, 0.01, 0.005, ''], ['r', 'Technologie de départ A₀ / A*₀', 0.5, 1.5, 0.6, 0.05, '']],
      calc: p => {
        const rho = 0.05, sR = 0.2, L0 = 100, gs = p.lam * p.n / (1 - p.phi), As = Math.pow(rho * Math.pow(sR * L0, p.lam) / gs, 1 / (1 - p.phi));
        let A = p.r * As; const g = [];
        for (let t = 0; t < 200; t++) { const La = sR * L0 * Math.pow(1 + p.n, t), dA = rho * Math.pow(A, p.phi) * Math.pow(La, p.lam); g.push(dA / A); A += dA; }
        return {
          panels: [
            { ser: [fn('L_a^λ (avec duplication)', x => Math.pow(x, p.lam), 0, 100, 'blue'), fn('L_a (λ = 1)', x => x, 0, 100, 'gray', { d: true })], dots: [dot(50, Math.pow(50, p.lam), '', 'blue', { g: false })] },
            { ser: [pts('g_A,t', path(g), 'blue'), hl(gs, 'g_A* = λn/(1−φ)', 'green')], dots: [dot(0, g[0], '', 'purple', { g: false })] }
          ],
          result: `g_A* = λ n/(1−φ) = ${f(p.lam, 2)} × ${f(100 * p.n, 1)} % / ${f(1 - p.phi, 2)} = <b>${f(100 * gs, 2)} %</b> par an. Doubler les chercheurs ne multiplie les idées que par <b>${f(Math.pow(2, p.lam), 2)}</b> (λ = ${f(p.lam, 2)}). Le taux de progrès technique initial vaut ${f(100 * g[0], 2)} % puis converge vers g_A* : <b>c’est la croissance de la population qui entretient la croissance de la technologie</b>.`
        };
      }
    },

    romer_growth: {
      title: 'Croissance du progrès technique sur le SCE : g_A* = λ n / (1 − φ)',
      desc: 'Elle ne dépend ni du taux d’épargne ni de la part de chercheurs s_R, mais de la croissance de la population n et des « externalités » φ (idées passées) et λ (duplication). Plus φ est proche de 1, plus la croissance explose.',
      axes: [
        { x: [0, 0.03], y: [0, 0.17], xl: 'Croissance de la population n', yl: 'g_A*', xn: 'n', fy: 3, t: 'g_A* selon n' },
        { x: [0, 0.8], y: [0, 0.17], xl: 'Externalité φ', yl: 'g_A*', xn: 'φ', fy: 3, t: 'g_A* selon φ' }
      ],
      controls: [['lam', 'Duplication λ', 0.2, 1, 0.75, 0.05, ''], ['phi', 'Externalité φ', 0, 0.8, 0.5, 0.05, ''], ['n', 'Croissance de la population n', 0, 0.03, 0.01, 0.005, '']],
      calc: p => {
        const gs = (n, phi, lam = p.lam) => lam * n / (1 - phi), g0 = gs(p.n, p.phi);
        return {
          panels: [
            { ser: [fn('g_A* (φ choisi)', n => gs(n, p.phi), 0, 0.03, 'blue'), fn('φ = 0', n => gs(n, 0), 0, 0.03, 'gray', { d: true })], dots: [dot(p.n, g0, '', 'orange', { gx: 'n' })] },
            { ser: [fn('g_A* (n choisi)', phi => gs(p.n, phi), 0, 0.8, 'teal'), fn('λ = 1', phi => gs(p.n, phi, 1), 0, 0.8, 'gray', { d: true })], dots: [dot(p.phi, g0, '', 'orange', { gx: 'φ' })] }
          ],
          result: `g_A* = <b>${f(100 * g0, 2)} %</b> par an. Si n = 0, g_A* = 0 : sans croissance de la population, pas de croissance durable du PT (avec φ &lt; 1). Une hausse de s_R ou de s ne change pas g_A* : elle change seulement le <b>niveau</b>. Pour g_A* > 0 sans n, il faudrait φ = 1 (cas « knife-edge »).`
        };
      }
    },

    romer_sce: {
      title: 'Romer : diagramme de Solow ajusté et effet de la part de chercheurs s_R',
      desc: 'Une part s_R des travailleurs fait de la R&D : le PIB intensif est (1−s_R)^(1−α) k̃^α. Augmenter s_R réduit le niveau initial mais augmente le niveau de la technologie : y* = A*·(1−s_R)·(s/(n+δ+g_A*))^(α/(1−α)). La pente de long terme (g_A*) ne change pas.',
      axes: [
        { x: [0, 14], y: [0, 2.6], xl: 'Capital intensif k̃', yl: 'ỹ, épargne, remplacement', xn: 'k̃', fy: 1, t: 'Diagramme de phase' },
        { x: [0, 60], y: [-5, 3.5], xl: 'Années', yl: 'log (y* / y* de départ à s_R = 0,2)', xn: 't', fy: 1, t: 'PIB/tête sur le SCE : niveau' }
      ],
      controls: [['sR', 'Part de chercheurs s_R (base : 0,2)', 0.05, 0.5, 0.35, 0.05, ''], ['phi', 'Externalité φ', 0, 0.7, 0.5, 0.05, ''], ['lam', 'Duplication λ', 0.3, 1, 0.75, 0.05, ''], ['n', 'Croissance de la population n', 0.005, 0.02, 0.01, 0.005, ''], ['s', 'Taux d’épargne s', 0.1, 0.3, 0.2, 0.01, '']],
      calc: p => {
        const a = 0.33, d = 0.06, gs = p.lam * p.n / (1 - p.phi), tot = p.n + d + gs, ks = (1 - p.sR) * Math.pow(p.s / tot, 1 / (1 - a)), c1 = Math.pow(1 - p.sR, 1 - a), L0 = 100, rho = 0.05;
        const lA = sR => (1 / (1 - p.phi)) * (lg(rho) + p.lam * lg(sR * L0) - lg(gs)), ly = (sR, t) => lA(sR) + t * gs + lg(1 - sR) + (a / (1 - a)) * lg(p.s / tot);
        const base = ly(0.2, 0);
        const yk = k => c1 * Math.pow(k, a);
        return {
          panels: [
            { ser: [fn('ỹ = (1−s_R)^(1−α) k̃^α', yk, 0, 14, 'orange'), fn('épargne s·ỹ', k => p.s * yk(k), 0, 14, 'green'), fn('remplacement (n+δ+g_A*) k̃', k => tot * k, 0, 14, 'blue')], dots: [dot(ks, tot * ks, 'k̃*', 'green', { gx: 'k̃*' })] },
            { ser: [fn('s_R = 0,2 (base)', t => ly(0.2, t) - base, 0, 60, 'gray', { d: true }), fn(`s_R = ${f(p.sR, 2)}`, t => ly(p.sR, t) - base, 0, 60, 'blue')], dots: [dot(0, ly(p.sR, 0) - base, '', 'blue', { g: false })] }
          ],
          result: `g_A* = <b>${f(100 * gs, 2)} %</b> (indépendant de s_R et de s). Niveau de y* par rapport à s_R = 0,2 : <b>${f(100 * (Math.exp(ly(p.sR, 0) - base) - 1), 0)} %</b> (effet R&D : plus de technologie ; effet inverse : moins de travail productif (1−s_R)). En log, les deux droites ont la même pente g_A*.`
        };
      }
    },

    romer_sr: {
      title: 'Romer simplifié (à connaître) : A_{t+1} = A_t + ρ s_R L_t',
      desc: 'g_A,t = ρ s_R L_t / A_t converge vers n. Sur le SCE : y* = (1−s_R)·ρ·(s_R/g_A*)·L_t·(s/(n+δ+g_A*))^(α/(1−α)) : effet de taille (L_t), effet R&D (s_R) et effet accumulation du capital.',
      axes: [
        { x: [0, 200], y: [0, 0.08], xl: 'Années', yl: 'Taux de progrès technique g_A,t', xn: 't', fy: 3, t: 'g_A,t converge vers n' },
        { x: [0, 1], y: [0, 160], xl: 'Part de chercheurs s_R', yl: 'PIB/tête de SCE y*', xn: 's_R', fy: 0, t: 'y* selon s_R : courbe en cloche' }
      ],
      controls: [['sR', 'Part de chercheurs s_R', 0.05, 0.9, 0.2, 0.05, ''], ['n', 'Croissance de la population n', 0.01, 0.03, 0.01, 0.005, ''], ['L', 'Population (taille) L', 50, 150, 100, 10, ''], ['s', 'Taux d’épargne s', 0.1, 0.3, 0.2, 0.01, ''], ['r', 'Technologie de départ A₀ / A*₀', 0.5, 1.5, 0.6, 0.05, '']],
      calc: p => {
        const rho = 0.02, a = 0.33, d = 0.06, acc = s => Math.pow(s / (2 * p.n + d), a / (1 - a)), ystar = (sR, L = p.L) => (1 - sR) * rho * sR / p.n * L * acc(p.s);
        let A = p.r * rho * p.sR * p.L / p.n; const g = [];
        for (let t = 0; t < 200; t++) { const L = p.L * Math.pow(1 + p.n, t), dA = rho * p.sR * L; g.push(dA / A); A += dA; }
        return {
          panels: [
            { ser: [pts('g_A,t', path(g), 'blue'), hl(p.n, 'n (= g_A*)', 'green')] },
            { ser: [fn('y*(s_R)', s => ystar(s), 0, 1, 'teal'), fn('avec 1,5 L (effet de taille)', s => ystar(s, 1.5 * p.L), 0, 1, 'gray', { d: true }), vl(0.5, 's_R = 0,5', 'red', { d: true })], dots: [dot(p.sR, ystar(p.sR), 'ici', 'orange', { gx: 's_R' })] }
          ],
          result: `g_A* = n = <b>${f(100 * p.n, 1)} %</b>. y* = <b>${f(ystar(p.sR), 1)}</b>. Trois effets : <b>R&D</b> (s_R ↑ ⇒ A* ↑ mais (1−s_R) ↓ : maximum en s_R = 0,5), <b>taille</b> (y* proportionnel à L : un pays plus grand est plus riche) et <b>accumulation</b> du capital ((s/(n+δ+g_A*))^(α/(1−α))). Doubler L double y*.`
        };
      }
    },

    capital: {
      title: 'Solow en économie ouverte : I_t = S_t − CC_t',
      desc: 'Un pays pauvre en capital reçoit des capitaux (CC < 0) : il accumule plus vite et converge plus rapidement vers le MÊME état stationnaire. Un pays riche exporte du capital (CC > 0) : croissance transitoirement plus faible. Le SCE ne change pas.',
      axes: [
        { x: [0, 60], y: [-1, 3], xl: 'Années', yl: 'log du PIB par tête', xn: 't', fy: 1, t: 'Niveau (log)' },
        { x: [0, 60], y: [-0.02, 0.14], xl: 'Années', yl: 'Croissance de y', xn: 't', fy: 2, t: 'Croissance g_y' },
        { x: [0, 60], y: [-0.4, 0.4], xl: 'Années', yl: 'Compte courant CC̃_t', xn: 't', fy: 2, t: 'Compte courant par unité de travail effectif' }
      ],
      controls: [['kr', 'Capital initial k̃₀ / k̃*', 0.1, 1.5, 0.3, 0.05, ''], ['th', 'Ouverture financière θ', 0, 3, 1.5, 0.25, ''], ['s', 'Taux d’épargne s', 0.1, 0.3, 0.2, 0.01, '']],
      calc: p => {
        const a = 0.33, d = 0.06, n = 0.01, g = 0.02, ks = kstar(p.s, a, n + g + d), run = th => {
          let k = p.kr * ks; const ly = [a * lg(k)], gy = [], cc = [];
          for (let t = 0; t < 60; t++) { const c = -th * 0.05 * (ks - k) * 1; const kn = stepK(k, p.s, a, d, n, g, c); gy.push((1 + g) * Math.pow(kn / k, a) - 1); cc.push(c); k = kn; ly.push((t + 1) * lg(1 + g) + a * lg(k)); }
          ly[0] = a * lg(p.kr * ks); return { ly, gy, cc };
        };
        const cl = run(0), op = run(p.th);
        return {
          panels: [
            { ser: [pts('Économie fermée', path(cl.ly), 'gray', { d: true }), pts('Économie ouverte', path(op.ly), 'blue')] },
            { ser: [pts('g_y fermée', path(cl.gy), 'gray', { d: true }), pts('g_y ouverte', path(op.gy), 'blue'), hl(g, 'g', 'green')] },
            { ser: [pts('CC̃_t', path(op.cc), 'orange'), hl(0, '', 'gray', { d: false })] }
          ],
          result: `${p.kr < 1 ? '<b>Pays émergent</b> (k̃ < k̃*) : CC̃ < 0 (afflux de capitaux, PMK élevée) ⇒ investissement supérieur à l’épargne ⇒ croissance plus rapide' : p.kr > 1 ? '<b>Pays avancé</b> (k̃ > k̃*) : CC̃ > 0 (exportation de capital) ⇒ croissance transitoirement plus faible' : 'Pays sur son SCE : pas de flux.'}. Croissance initiale : <b>${f(100 * op.gy[0], 2)} %</b> contre ${f(100 * cl.gy[0], 2)} % en économie fermée. À long terme, CC̃ → 0 et la croissance revient à g : <b>aucun effet sur le SCE</b>.`
        };
      }
    },

    capital_pmk: {
      title: 'Paradoxe de Lucas : PMK = r + δ = α A^(1−α) k^(α−1)',
      desc: 'La productivité marginale du capital baisse avec k : le pays pauvre a une PMK élevée, donc devrait recevoir du capital des pays riches. (r^AUT+δ)/(r^w+δ) = (k^W/k^AUT)^(1−α). Dans les données, les flux Nord-Nord dominent : c’est le « paradoxe ».',
      axes: [
        { x: [0, 20], y: [0, 0.8], xl: 'Capital par tête k', yl: 'PMK = r + δ', xn: 'k', fy: 2, t: 'PMK décroissante' },
        { x: [1, 20], y: [0, 5], xl: 'Capital par tête en autarcie k^AUT', yl: '(r^AUT+δ) / (r^w+δ)', xn: 'k', fy: 1, t: 'Écart de rendement avec le monde' }
      ],
      controls: [['a', 'Part du capital α', 0.25, 0.45, 0.33, 0.01, ''], ['kw', 'Capital par tête mondial k^W', 3, 8, 5, 0.5, ''], ['kp', 'Pays pauvre k^AUT', 1, 5, 2, 0.5, ''], ['kr', 'Pays riche k^AUT', 8, 18, 12, 1, '']],
      calc: p => {
        const pmk = k => p.a * Math.pow(k, p.a - 1), rat = k => Math.pow(p.kw / k, 1 - p.a);
        return {
          panels: [
            { ser: [fn('PMK(k)', pmk, 0.3, 20, 'blue'), hl(pmk(p.kw), 'r^w + δ (monde)', 'green')], dots: [dot(p.kp, pmk(p.kp), 'Pauvre', 'red', { gx: 'k_p' }), dot(p.kr, pmk(p.kr), 'Riche', 'purple', { gx: 'k_r' }), dot(p.kw, pmk(p.kw), 'Monde', 'green', { g: false })], arrows: [ar(p.kr - 0.5, pmk(p.kr) + 0.05, p.kp + 0.5, pmk(p.kp) + 0.05, 'orange', { l: 'capital attendu', d: true })] },
            { ser: [fn('(k^W / k^AUT)^(1−α)', rat, 1, 20, 'blue'), hl(1, '= 1 : pas de flux', 'gray')], dots: [dot(p.kp, rat(p.kp), 'Pauvre', 'red', { g: false }), dot(p.kr, rat(p.kr), 'Riche', 'purple', { g: false })] }
          ],
          result: `PMK du pays pauvre = <b>${f(pmk(p.kp), 3)}</b>, du pays riche = <b>${f(pmk(p.kr), 3)}</b>, du monde = ${f(pmk(p.kw), 3)}. Rapport pauvre/monde = <b>${f(rat(p.kp), 2)}</b> &gt; 1 ⇒ entrée de capitaux (CC̃ &lt; 0) ; riche/monde = <b>${f(rat(p.kr), 2)}</b> &lt; 1 ⇒ sortie (CC̃ &gt; 0). La théorie prédit des flux Nord → Sud ; on observe surtout du Nord → Nord (prix des biens d’investissement, fiscalité, institutions, technologie différents).`
        };
      }
    },

    /* ============ CHAPITRE 5 ============ */
    ces: {
      title: 'Bien-être CES : consommation et environnement, substituts ou compléments ?',
      desc: 'U = (C^((σ−1)/σ) + E^((σ−1)/σ))^(σ/(σ−1)). σ > 1 : substituts (même si E → 0, U ≈ C). σ < 1 : compléments (si E → 0, U → 0 : on a besoin des deux). σ = 1 est le cas limite Cobb-Douglas.',
      axes: [
        { x: [0, 10], y: [0, 50], xl: 'Qualité de l’environnement E', yl: 'Bien-être U', xn: 'E', fy: 0, t: 'U selon E (C fixé)' },
        { x: [0, 10], y: [0, 10], xl: 'Consommation C', yl: 'Environnement E', xn: 'C', fy: 0, t: 'Courbes d’indifférence (U constant)' }
      ],
      controls: [{ k: 'sg', l: 'Élasticité de substitution σ', o: [[0.5, 'σ = 0,5 (compléments forts)'], [0.8, 'σ = 0,8 (compléments)'], [1.25, 'σ = 1,25 (substituts)'], [2, 'σ = 2 (substituts)'], [4, 'σ = 4 (substituts forts)']], v: 0.5 }, ['C', 'Consommation matérielle C', 1, 10, 4, 0.5, ''], ['U0', 'Niveau de bien-être U₀ (courbes)', 1, 6, 3, 0.5, '']],
      calc: p => {
        const r = (p.sg - 1) / p.sg, U = (C, E) => Math.pow(Math.pow(C, r) + Math.pow(E, r), 1 / r), iso = C => { const v = Math.pow(p.U0, r) - Math.pow(C, r); return v > 0 ? Math.pow(v, 1 / r) : NaN; };
        const E1 = 0.05, Ulow = U(p.C, E1);
        return {
          panels: [
            { ser: [fn('U(C, E)', E => U(p.C, E), 0.02, 10, 'blue'), hl(p.C, 'U = C', 'gray')], dots: [dot(E1, Ulow, `E ≈ 0 ⇒ U = ${f(Ulow, 2)}`, 'red', { g: false })] },
            { ser: [fn(`U = ${f(p.U0, 1)}`, iso, 0.01, 10, 'purple'), fn('U = 1,5 × U₀', C => { const v = Math.pow(1.5 * p.U0, r) - Math.pow(C, r); return v > 0 ? Math.pow(v, 1 / r) : NaN; }, 0.01, 10, 'gray', { d: true })] }
          ],
          result: p.sg > 1 ? `σ = ${p.sg} &gt; 1 : <b>substituts</b>. Quand l’environnement disparaît (E → 0), U reste proche de C = ${p.C} (ici ${f(Ulow, 2)}) : la consommation compense. Les courbes d’indifférence touchent les axes.` : `σ = ${p.sg} &lt; 1 : <b>compléments</b>. Quand E → 0, U → 0 (ici ${f(Ulow, 2)} alors que C = ${p.C}) : aucune consommation ne compense un environnement détruit. Les courbes d’indifférence sont coudées autour d’asymptotes. C’est l’hypothèse la plus réaliste selon le cours.`
        };
      }
    },

    discount: {
      title: 'Générations présentes et futures : le taux d’actualisation ρ',
      desc: 'W = U₀ + U₁/(1+ρ) + U₂/(1+ρ)² + … : un ρ élevé écrase le poids des générations futures (ρ ≈ r = PMK − δ). Un dommage de 100 dans T ans « vaut » aujourd’hui 100/(1+ρ)^T.',
      axes: [
        { x: [0, 200], y: [0, 1], xl: 'Années dans le futur t', yl: 'Poids 1/(1+ρ)^t', xn: 't', fy: 2, t: 'Poids des générations futures' },
        { x: [0, 8], y: [0, 100], xl: 'Taux d’actualisation ρ (%)', yl: 'Valeur actuelle d’un dommage de 100', xn: 'ρ', fy: 0, t: 'Valeur actuelle d’un dommage futur' }
      ],
      controls: [['rho', 'Taux d’actualisation ρ', 0, 8, 3, 0.25, ' %'], ['T', 'Horizon T du dommage', 10, 200, 100, 10, ' ans']],
      calc: p => {
        const w = (r, t) => Math.pow(1 + r / 100, -t), pv = (r, T) => 100 * w(r, T);
        return {
          panels: [
            { ser: [fn(`ρ = ${f(p.rho, 2)} %`, t => w(p.rho, t), 0, 200, 'blue'), fn('ρ = 0 (même poids)', t => 1, 0, 200, 'gray', { d: true }), fn('ρ = 6 %', t => w(6, t), 0, 200, 'red', { d: true })], dots: [dot(p.T, w(p.rho, p.T), '', 'orange', { gx: 'T' })] },
            { ser: [fn(`T = ${p.T} ans`, r => pv(r, p.T), 0, 8, 'blue'), fn('T = 50 ans', r => pv(r, 50), 0, 8, 'teal', { d: true }), fn('T = 200 ans', r => pv(r, 200), 0, 8, 'red', { d: true })], dots: [dot(p.rho, pv(p.rho, p.T), `${f(pv(p.rho, p.T), 1)}`, 'orange', { gx: 'ρ' })] }
          ],
          result: `Avec ρ = <b>${f(p.rho, 2)} %</b>, un dommage de 100 dans <b>${p.T} ans</b> ne vaut plus que <b>${f(pv(p.rho, p.T), 1)}</b> aujourd’hui. À 6 %, un dommage de 100 dans 100 ans ne vaut que ${f(pv(6, 100), 2)} : on peut alors « justifier » de ne rien faire. C’est pourquoi le choix de ρ (éthique : égalité entre générations vs lien avec r = i − π) est décisif pour la politique climatique.`
        };
      }
    },

    resource_prod: {
      title: 'Ressource naturelle comme facteur : Y = K^α (A L)^β R^φ',
      desc: 'Les facteurs sont complémentaires : sans ressource R, le capital et le travail produisent moins ; plus de R augmente la productivité de K. Avec α + β + φ = 1 (rendements d’échelle constants).',
      axes: [
        { x: [0, 100], y: [0, 120], xl: 'Ressource utilisée R', yl: 'Production Y', xn: 'R', fy: 0, t: 'Y selon R (K et A·L fixés)' },
        { x: [0, 100], y: [0, 120], xl: 'Capital K', yl: 'Production Y', xn: 'K', fy: 0, t: 'Y selon K, pour deux niveaux de R' }
      ],
      controls: [['a', 'Part du capital α', 0.2, 0.4, 0.25, 0.01, ''], ['ph', 'Part de la ressource φ', 0.05, 0.3, 0.15, 0.01, ''], ['K', 'Capital K', 20, 100, 60, 5, ''], ['R', 'Ressource R', 10, 100, 50, 5, '']],
      calc: p => {
        const b = 1 - p.a - p.ph, AL = 50, Y = (K, R) => Math.pow(K, p.a) * Math.pow(AL, b) * Math.pow(R, p.ph), y0 = Y(p.K, p.R), mR = p.ph * y0 / p.R;
        return {
          panels: [
            { ser: [fn('Y(R)', R => Y(p.K, R), 0.5, 100, 'teal'), fn('pente (PM de R)', R => y0 + mR * (R - p.R), 0, 100, 'orange', { d: true })], dots: [dot(p.R, y0, 'Y', 'teal', { gx: 'R' })] },
            { ser: [fn(`R = ${p.R}`, K => Y(K, p.R), 0.5, 100, 'blue'), fn(`R = ${f(p.R / 2, 0)} (moitié)`, K => Y(K, p.R / 2), 0.5, 100, 'red', { d: true })], dots: [dot(p.K, y0, '', 'blue', { gx: 'K' })] }
          ],
          result: `β = 1 − α − φ = <b>${f(b, 2)}</b>. Y = <b>${f(y0, 1)}</b>. Diviser la ressource par 2 réduit la production de <b>${f(100 * (1 - Math.pow(0.5, p.ph)), 1)} %</b> (= 1 − 0,5^φ) à K donné ; la productivité marginale du capital est plus faible quand R est rare : le capital ne peut pas tout remplacer.`
        };
      }
    },

    hotelling: {
      title: 'Règle d’Hotelling : p₂ / p₁ = 1 + ρ',
      desc: 'Une ressource épuisable doit rapporter autant que le taux d’intérêt : son prix augmente au rythme ρ. Gauche : le partage optimal entre 2 périodes (valeur marginale actualisée égale). Milieu : trajectoire du prix. Droite : stock restant R_{t+1} = (1−p) R_t.',
      axes: [
        { x: [0, 10], y: [0, 10], xl: 'Quantité extraite en période 1 (q₁) ← → quantité en période 2 (q₂ = R₀ − q₁)', yl: 'Valeur marginale', xn: 'q₁', fy: 1, t: 'Deux périodes : v₁′(q₁) = v₂′(q₂)/(1+ρ)' },
        { x: [0, 40], y: [0, 1000], xl: 'Années', yl: 'Prix (départ = 100)', xn: 't', fy: 0, t: 'Prix de la ressource p_t' },
        { x: [0, 40], y: [0, 100], xl: 'Années', yl: 'Stock restant (départ = 100)', xn: 't', fy: 0, t: 'Stock R_t' }
      ],
      controls: [['rho', 'Taux d’intérêt ρ', 0, 0.06, 0.03, 0.005, ''], ['p', 'Taux d’extraction p', 0, 0.1, 0.05, 0.01, '']],
      calc: p => {
        const a = 10, b = 1, R0 = 10, q1 = (p.rho * a + b * R0) / (b * (2 + p.rho)), q2 = R0 - q1, v1 = q => a - b * q, v2 = q => (a - b * (R0 - q)) / (1 + p.rho), pr = t => 100 * Math.pow(1 + p.rho, t), st = t => 100 * Math.pow(1 - p.p, t);
        return {
          panels: [
            { ser: [fn('v₁′(q₁) (période 1)', v1, 0, R0, 'blue'), fn('v₂′(q₂)/(1+ρ) (période 2, actualisée)', v2, 0, R0, 'orange')], dots: [dot(q1, v1(q1), 'optimum', 'green', { gx: 'q₁*' })] },
            { ser: [fn('p_t = p₀ (1+ρ)^t', pr, 0, 40, 'red'), fn('ρ = 0', () => 100, 0, 40, 'gray', { d: true })] },
            { ser: [fn('R_t = (1−p)^t R₀', st, 0, 40, 'teal')] }
          ],
          result: `Avec ρ = ${f(100 * p.rho, 1)} % : q₁* = <b>${f(q1, 2)}</b> et q₂* = <b>${f(q2, 2)}</b> (la période 1 est un peu plus exploitée quand ρ augmente : on extrait plus tôt). Le prix suit <b>p₂/p₁ = 1 + ρ</b> ⇒ ×${f(pr(40) / 100, 1)} en 40 ans. Stock : il reste ${f(st(40), 1)} % après 40 ans (jamais zéro avec q_t = p R_t, mais de plus en plus petit).`
        };
      }
    },

    resource_growth: {
      title: 'Croissance avec ressource épuisable : g_y = 0,8 g_A − 0,2 p − 0,00224',
      desc: 'α = 0,25 ; φ = 0,15 ; β = 0,6 ; n = 1,12 %. La ressource est un frein à la croissance : g_y = [β g_A − φ (p + n)]/(1−α). Il faut que le progrès technique compense : g_y > 0 ⇔ g_A > φ(p+n)/β.',
      axes: [
        { x: [0, 0.25], y: [-0.05, 0.03], xl: 'Taux d’extraction p', yl: 'Croissance du revenu par tête g_y', xn: 'p', fy: 3, t: 'g_y selon p, pour plusieurs g_A' },
        { x: [0, 0.05], y: [-0.06, 0.05], xl: 'Croissance du progrès technique g_A', yl: 'g_y', xn: 'g_A', fy: 3, t: 'Avec ressource vs sans ressource (Solow)' }
      ],
      controls: [['gA', 'Progrès technique g_A', 0.01, 0.04, 0.02, 0.005, ''], ['p', 'Taux d’extraction p', 0, 0.25, 0.1, 0.01, '']],
      calc: p => {
        const gy = (gA, pp) => 0.8 * gA - 0.2 * pp - 0.00224, pstar = 4 * p.gA - 0.0112, gstar = (0.15 * (p.p + 0.0112)) / 0.6;
        return {
          panels: [
            { ser: [fn('g_A = 1 %', x => gy(0.01, x), 0, 0.25, 'gray', { d: true }), fn('g_A = 2 %', x => gy(0.02, x), 0, 0.25, 'gray', { d: true }), fn('g_A = 3 %', x => gy(0.03, x), 0, 0.25, 'gray', { d: true }), fn('g_A = 4 %', x => gy(0.04, x), 0, 0.25, 'gray', { d: true }), fn(`g_A = ${f(100 * p.gA, 1)} % (choisi)`, x => gy(p.gA, x), 0, 0.25, 'blue'), hl(0, '', 'red', { d: false })], dots: [dot(p.p, gy(p.gA, p.p), 'g_y', 'orange', { gx: 'p' }), ...(pstar >= 0 && pstar <= 0.25 ? [dot(pstar, 0, 'p*', 'red', { g: false })] : [])] },
            { ser: [fn('Avec ressource (p choisi)', x => gy(x, p.p), 0, 0.05, 'blue'), fn('Sans ressource : g_y = g_A', x => x, 0, 0.05, 'green', { d: true }), hl(0, '', 'red', { d: false })], dots: [dot(p.gA, gy(p.gA, p.p), '', 'orange', { gx: 'g_A' }), ...(gstar <= 0.05 ? [dot(gstar, 0, 'g_A min', 'red', { g: false })] : [])] }
          ],
          result: `g_y = 0,8×${f(100 * p.gA, 1)} % − 0,2×${f(100 * p.p, 0)} % − 0,224 % = <b>${f(100 * gy(p.gA, p.p), 2)} %</b> par an. Seuil d’extraction : p* = 4 g_A − 0,0112 = <b>${f(100 * pstar, 2)} %</b> (au-delà, g_y &lt; 0). Seuil de progrès technique : g_A &gt; φ(p+n)/β = <b>${f(100 * gstar, 2)} %</b>. Sans ressource (φ = 0), g_y = g_A : la ressource coûte (φ(p+n))/(1−α) = ${f(100 * 0.2 * (p.p + 0.0112) * 1, 2)} point de croissance environ.`
        };
      }
    },

    renewable: {
      title: 'Ressource renouvelable : g_y = [β g_A − φ (p − r + n)] / (1 − α)',
      desc: 'Si l’extraction p ne dépasse pas la régénération r, le stock ne diminue pas : la ressource cesse d’être un frein (p = r ⇒ seul le terme φ n subsiste, lié à la population).',
      axes: [
        { x: [0, 40], y: [0, 350], xl: 'Années', yl: 'Stock de ressource (départ = 100)', xn: 't', fy: 0, t: 'Stock R_t' },
        { x: [0, 0.1], y: [-0.03, 0.05], xl: 'Taux d’extraction p', yl: 'g_y', xn: 'p', fy: 3, t: 'Croissance selon l’extraction' }
      ],
      controls: [['p', 'Extraction p', 0.02, 0.1, 0.06, 0.01, ''], ['r', 'Régénération r', 0, 0.05, 0.02, 0.01, ''], ['gA', 'Progrès technique g_A', 0.01, 0.04, 0.02, 0.005, '']],
      calc: p => {
        const R = t => 100 * Math.pow(1 + p.r - p.p, t), gy = pp => (0.6 * p.gA - 0.15 * (pp - p.r + 0.0112)) / 0.75, sust = p.p <= p.r + 1e-9;
        return {
          panels: [
            { ser: [fn('R_t = (1 − p + r)^t R₀', R, 0, 40, sust ? 'green' : 'red'), hl(100, '', 'gray')] },
            { ser: [fn('g_y(p)', gy, 0.02, 0.1, 'blue'), hl(0, '', 'red', { d: false }), vl(p.r, 'p = r', 'green', { d: true })], dots: [dot(p.p, gy(p.p), 'ici', 'orange', { gx: 'p' })] }
          ],
          result: `p − r = <b>${f(100 * (p.p - p.r), 1)} point</b> ⇒ le stock ${sust ? 'est <b>stable ou croissant</b> (extraction soutenable)' : 'diminue de <b>' + f(100 * (p.p - p.r), 1) + ' % par an</b>'}. g_y = <b>${f(100 * gy(p.p), 2)} %</b>. Quand p ≤ r, la ressource ne ralentit plus la croissance, à condition que le renouvellement ne soit pas détruit.`
        };
      }
    },

    damage: {
      title: 'Fonction de dommage climatique D(T) et lien carbone → température',
      desc: 'Plus la température T monte, plus D baisse ⇒ y = D × (production de Solow). T = β (C₀ + Σ émissions) : le dommage dépend du carbone CUMULÉ. Forme utilisée ici : D = 1/(1 + θ₁ T^θ₂) (voir la remarque du cours : D = 1 sans anomalie).',
      axes: [
        { x: [0, 8], y: [0, 1], xl: 'Anomalie de température T (°C)', yl: 'D(T) : part de la production qui survit', xn: 'T', fy: 2, t: 'Fonction de dommage' },
        { x: [0, 5000], y: [0, 1], xl: 'Carbone cumulé C₀ + Σ E (GtC)', yl: 'D', xn: 'C', fy: 2, t: 'Dommage selon le carbone cumulé' }
      ],
      controls: [['t1', 'Sensibilité θ₁', 0.001, 0.01, 0.002384, 0.0005, ''], ['t2', 'Convexité θ₂', 1, 3, 2, 0.25, ''], ['be', 'Carbone → température β', 0.001, 0.003, 0.0018, 0.0001, ''], ['T', 'Anomalie de température T', 0, 8, 3, 0.5, ' °C']],
      calc: p => {
        const D = T => 1 / (1 + p.t1 * Math.pow(T, p.t2)), C = p.T / p.be;
        return {
          panels: [
            { ser: [fn('D(T)', D, 0, 8, 'red')], dots: [dot(p.T, D(p.T), `D = ${f(D(p.T), 3)}`, 'orange', { gx: 'T' })] },
            { ser: [fn('D(β·C)', c => D(p.be * c), 0, 5000, 'blue')], dots: [dot(Math.min(4990, C), D(p.T), `C = ${f(C, 0)}`, 'orange', { gx: 'C' })] }
          ],
          result: `Avec T = <b>${f(p.T, 1)} °C</b> : D = <b>${f(D(p.T), 3)}</b> ⇒ la production est réduite de <b>${f(100 * (1 - D(p.T)), 1)} %</b>. T = β·C ⇔ carbone cumulé C = <b>${f(C, 0)}</b> GtC. Doubler T multiplie le terme θ₁ T^θ₂ par 2^θ₂ = ${f(Math.pow(2, p.t2), 1)} (effet non linéaire). Note : l’écriture du cours (D = 1/(θ₁T^θ₂)) est reprise sous la forme 1/(1+θ₁T^θ₂) pour que D = 1 sans anomalie ; dans les deux cas D baisse quand T monte.`
        };
      }
    },

    emissions: {
      title: 'Émissions de carbone : E_t = σ_t Y_t',
      desc: 'Deux forces opposées : le PIB Y_t augmente, l’intensité en carbone σ_t baisse. Les émissions montent tant que la croissance l’emporte, puis redescendent quand la décarbonation s’accélère (courbe en cloche).',
      axes: [
        { x: [0, 190], y: [-6, 6], xl: 'Années depuis 2010', yl: 'Logarithme (indice, 2010 = 0)', xn: 't', fy: 0, t: 'ln Y_t, ln σ_t et ln E_t' },
        { x: [0, 190], y: [0, 6], xl: 'Années depuis 2010', yl: 'Émissions E_t (2010 = 1)', xn: 't', fy: 1, t: 'Émissions E_t' }
      ],
      controls: [['g', 'Croissance du PIB g_Y', 0.005, 0.025, 0.02, 0.0025, ''], ['k', 'Baisse de σ (κ)', 0.005, 0.03, 0.01, 0.0025, ''], ['psi', 'Accélération de la décarbonation ψ (× 10⁻⁵)', 0, 10, 5, 1, '']],
      calc: p => {
        const ps = p.psi * 1e-5, lY = t => p.g * t, lS = t => -p.k * t - ps * t * t, E = t => Math.exp(lY(t) + lS(t)), tp = ps > 0 ? (p.g - p.k) / (2 * ps) : NaN, hasPeak = tp > 0 && tp < 190;
        return {
          panels: [
            { ser: [fn('ln Y (pente g_Y)', lY, 0, 190, 'blue'), fn('ln σ (baisse)', lS, 0, 190, 'green'), fn('ln E = ln Y + ln σ', t => lY(t) + lS(t), 0, 190, 'red')] },
            { ser: [fn('E_t = σ_t Y_t', E, 0, 190, 'red'), hl(1, '2010', 'gray')], dots: hasPeak ? [dot(tp, E(tp), `pic ${f(2010 + tp, 0)}`, 'orange', { gx: '' })] : [] }
          ],
          result: hasPeak ? `Les émissions atteignent un <b>maximum vers ${f(2010 + tp, 0)}</b> (×${f(E(tp), 2)} par rapport à 2010) puis baissent : en 2200 elles valent ×${f(E(190), 2)}. Elles baissent dès que σ diminue plus vite que Y n’augmente (condition : κ + 2ψt &gt; g_Y). Exemple : Y double et σ est divisé par 2 ⇒ E inchangé.` : `Sans accélération suffisante de la décarbonation, E ${p.g > p.k ? 'continue d’augmenter (g_Y > κ)' : 'diminue dès le départ (κ > g_Y)'} : en 2200, ×${f(E(190), 2)}.`
        };
      }
    },

    climate_sim: {
      title: 'Simulation pédagogique : Solow + dommages climatiques (2010-2200)',
      desc: 'Paramètres du cours : α = 0,3 ; s = 0,25 ; δ = 0,1 ; g_A = 1,5 % ; θ₁ = 0,002384 ; θ₂ = 2 ; β = 0,0018 ; δ₁ = 0,01 ; γ = 0,001. Ajoute les trois externalités une à une. (Simulation illustrative : unités de carbone et population simplifiées.)',
      axes: [
        { x: [2010, 2200], y: [0, 2000], xl: 'Année', yl: 'PIB par tête (2010 = 100)', xn: 'année', fy: 0, xticks: [2010, 2050, 2100, 2150, 2200], t: 'Revenu par tête' },
        { x: [2010, 2200], y: [0, 40], xl: 'Année', yl: 'Émissions (GtC par an)', xn: 'année', fy: 0, xticks: [2010, 2050, 2100, 2150, 2200], t: 'Émissions de carbone' },
        { x: [2010, 2200], y: [0, 12], xl: 'Année', yl: 'Anomalie de température (°C)', xn: 'année', fy: 1, xticks: [2010, 2050, 2100, 2150, 2200], t: 'Température' }
      ],
      controls: [{ k: 'dom', l: 'Dommages sur la production D_t', t: true, v: 1 }, { k: 'dep', l: 'Dépréciation du capital δ_t = δ₀ + δ₁T', t: true, v: 0 }, { k: 'pt', l: 'Progrès technique g_A,t = g_A − γT', t: true, v: 0 }, ['n', 'Croissance de la population n', 0, 0.01, 0.005, 0.0025, ''], ['kap', 'Décarbonation κ', 0.01, 0.02, 0.012, 0.0025, '']],
      calc: p => {
        const a = 0.3, s = 0.25, d0 = 0.1, gA0 = 0.015, th1 = 0.002384, bet = 0.0018, d1 = 0.01, gam = 0.001, psi = 5e-5, C0 = 600, N = 190;
        const ks = Math.pow(s / (p.n + gA0 + d0), 1 / (1 - a)), yref = Math.pow(ks, a), sig0 = 9 / yref;
        const run = on => {
          let k = ks, A = 1, C = C0; const y = [], E = [], T = [];
          for (let t = 0; t <= N; t++) {
            const Tt = bet * C, D = on.dom ? 1 / (1 + th1 * Tt * Tt) : 1, yt = A * D * Math.pow(k, a), Y = yt * Math.pow(1 + p.n, t), e = sig0 * Math.exp(-p.kap * t - psi * t * t) * Y;
            y.push(100 * yt / yref); E.push(e); T.push(Tt); C += e;
            const dep = d0 + (on.dep ? d1 * Tt : 0), gA = gA0 - (on.pt ? gam * Tt : 0);
            k = ((1 - dep) * k + s * D * Math.pow(k, a)) / ((1 + p.n) * (1 + gA)); A *= 1 + gA;
          }
          return { y, E, T };
        };
        const ref = run({}), sc = run({ dom: p.dom, dep: p.dep, pt: p.pt }), loss = i => 100 * (1 - sc.y[i] / ref.y[i]), pk = sc.E.indexOf(Math.max(...sc.E)), gy = i => 100 * (sc.y[i + 1] / sc.y[i] - 1);
        return {
          panels: [
            { ser: [pts('Sans dommage (référence)', path(ref.y, 2010), 'green', { d: true }), pts('Scénario choisi', path(sc.y, 2010), 'red')], dots: [dot(2200, sc.y[N], f(sc.y[N], 0), 'red', { g: false })] },
            { ser: [pts('Référence', path(ref.E, 2010), 'green', { d: true }), pts('Scénario', path(sc.E, 2010), 'red')], dots: [dot(2010 + pk, sc.E[pk], `pic ${2010 + pk}`, 'orange', { g: false })] },
            { ser: [pts('Référence', path(ref.T, 2010), 'green', { d: true }), pts('Scénario', path(sc.T, 2010), 'red')], dots: [dot(2200, sc.T[N], `${f(sc.T[N], 1)} °C`, 'red', { g: false })] }
          ],
          result: `En 2100 : le revenu par tête est inférieur de <b>${f(loss(90), 0)} %</b> à la référence sans dommage ; en 2200 : <b>${f(loss(N), 0)} %</b> (le cours : −27 % en 2100 et plus de −60 % en 2200 avec les trois effets). Température 2200 : <b>${f(sc.T[N], 1)} °C</b> ; pic des émissions : <b>${2010 + pk}</b>. Croissance du revenu/tête en 2190 : <b>${f(gy(180), 2)} %</b> par an. ${p.pt ? 'L’externalité sur le progrès technique ralentit la croissance elle-même : c’est la plus forte.' : 'Active l’externalité sur le progrès technique pour voir un ralentissement de la croissance (pas seulement du niveau).'}`
        };
      }
    }
  });
})();
