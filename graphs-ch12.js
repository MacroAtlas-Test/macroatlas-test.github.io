/* Graphiques des chapitres 1 et 2 : croissance, logarithmes, règle des 70, faits stylisés, modèle de Malthus. */
(() => {
  'use strict';
  const G = window.GraphLab, H = G.h;
  const f = H.fmt, fn = H.fn, dot = H.dot, vl = H.vl, hl = H.hl, ar = H.arrow, pts = H.pts;

  /* ======================= Chapitre 1 ======================= */
  const lbl = names => x => names[Math.round(x) - 1] || '';

  /* Modèle de Malthus (valeurs illustratives) : y(pop) = A (100/pop)^0,4 ; b(y) croissante, m(y) décroissante */
  const yOf = (pop, A) => A * Math.pow(100 / pop, 0.4);
  const popOf = (y, A) => 100 * Math.pow(A / y, 2.5);
  const bF = (y, db) => Math.max(0.002, (0.035 - db) * (1 + 0.6 * (y - 1)));
  const mF = (y, dm) => Math.max(0.002, (0.035 + dm) * (1 - 0.5 * (y - 1)));
  const yStar = (db, dm) => 1 + (dm + db) / (0.6 * (0.035 - db) + 0.5 * (0.035 + dm));
  /* Simulation : une période = 10 ans, s = réactivité de la démographie */
  const simM = (y0, A, db, dm, s, K) => {
    let pop = popOf(y0, A); const P = [pop], Y = [y0];
    for (let t = 0; t < K; t++) {
      const y = yOf(pop, A);
      pop *= 1 + 10 * s * (bF(y, db) - mF(y, dm));
      P.push(pop); Y.push(yOf(pop, A));
    }
    return { P, Y };
  };

  G.register({
    cycle_trend: {
      title: 'Tendance de long terme et fluctuations de court terme',
      desc: 'Le PIB = une tendance (pente = taux de croissance g) × des zigzags autour de cette tendance. Les théories de la croissance étudient la tendance ; le court terme étudie les zigzags.',
      axes: [{ x: [0, 40], y: [60, 360], xl: 'Années', yl: 'PIB (indice, début = 100)', xn: 't', fy: 0 }],
      controls: [['g', 'Croissance de la tendance g', 0.5, 3, 2, 0.25, ' %'], ['a', 'Amplitude des fluctuations', 0, 12, 6, 1, ' %'], ['T', 'Durée d’un cycle', 3, 12, 7, 1, ' ans']],
      calc: p => {
        const tr = t => 100 * Math.exp(p.g / 100 * t), act = t => tr(t) * (1 + p.a / 100 * Math.sin((2 * Math.PI * t) / p.T));
        return {
          panels: [{ ser: [fn('Tendance (long terme)', tr, 0, 40, 'green', { d: true }), fn('PIB observé', act, 0, 40, 'blue')], dots: [dot(40, tr(40), 'Tendance', 'green', { g: false })] }],
          result: `La tendance multiplie le PIB par <b>${f(tr(40) / 100, 2)}</b> en 40 ans (pente g = ${f(p.g, 2)} %). Les fluctuations (±${f(p.a, 0)} %, cycle de ${p.T} ans) font osciller le PIB autour de la tendance sans changer sa direction : <b>long terme = pente, court terme = zigzags</b>.`
        };
      }
    },

    wellbeing_gdp: {
      title: 'Revenu et bien-être : relation concave (droite en logarithmes)',
      desc: 'Bonheur ≈ a + b · log(revenu). À gauche, échelle ordinaire : concave (utilité marginale décroissante). À droite, échelle logarithmique du revenu : une droite.',
      axes: [
        { x: [0, 100], y: [2, 9], xl: 'Revenu par tête (milliers de $)', yl: 'Bonheur / bien-être (0-10)', xn: 'Y', t: 'Échelle linéaire du revenu', fy: 0 },
        { x: [Math.log(0.5), Math.log(100)], y: [2, 9], xl: 'Revenu par tête (échelle log)', yl: 'Bonheur / bien-être (0-10)', xn: 'ln Y', t: 'Échelle logarithmique du revenu', fy: 0, xticks: [0.5, 1, 2, 5, 10, 20, 50, 100].map(Math.log), xlab: x => f(Math.exp(x), Math.exp(x) < 2 ? 1 : 0) }
      ],
      controls: [['b', 'Sensibilité du bonheur au revenu (b)', 0.3, 1, 0.65, 0.05, ''], ['y1', 'Revenu du pays pauvre (k$)', 1, 10, 2, 1, ''], ['y2', 'Revenu du pays riche (k$)', 20, 90, 50, 5, '']],
      calc: p => {
        const h = Y => 4 + p.b * Math.log(Math.max(Y, 0.05)), g1 = h(p.y1 + 1) - h(p.y1), g2 = h(p.y2 + 1) - h(p.y2);
        return {
          panels: [
            { ser: [fn('Bonheur', Y => h(Y), 0.5, 100, 'teal')], dots: [dot(p.y1, h(p.y1), 'Pauvre', 'red'), dot(p.y2, h(p.y2), 'Riche', 'blue')] },
            { ser: [fn('Bonheur = a + b ln Y', x => 4 + p.b * x, Math.log(0.5), Math.log(100), 'teal')], dots: [dot(Math.log(p.y1), h(p.y1), 'Pauvre', 'red'), dot(Math.log(p.y2), h(p.y2), 'Riche', 'blue')] }
          ],
          result: `+1 000 $ pour le pays à ${p.y1} k$ : bonheur <b>+${f(g1, 3)}</b> ; pour le pays à ${p.y2} k$ : <b>+${f(g2, 3)}</b>. Le gain est <b>${f(g1 / g2, 1)} fois plus grand</b> dans le pays pauvre : c’est l’utilité marginale décroissante. En log, la relation est une droite de pente b.`
        };
      }
    },

    growth: {
      title: 'Croissance cumulée : de petits écarts de taux deviennent énormes',
      desc: 'Deux économies démarrent au même niveau (100). À gauche, les niveaux ; à droite, le rapport entre elles. Pente de la droite en log = taux de croissance.',
      axes: [
        { x: [0, 50], y: [0, 2000], xl: 'Années', yl: 'PIB par tête (indice)', xn: 't', fy: 0, t: 'Niveaux' },
        { x: [0, 50], y: [0, 20], xl: 'Années', yl: 'Rapport B / A', xn: 't', fy: 1, t: 'Rapport des niveaux (B ÷ A)' }
      ],
      controls: [['gA', 'Croissance pays A', 0, 6, 2, 0.25, ' %'], ['gB', 'Croissance pays B', 0, 6, 4, 0.25, ' %']],
      calc: p => {
        const A = t => 100 * Math.pow(1 + p.gA / 100, t), B = t => 100 * Math.pow(1 + p.gB / 100, t), r = t => B(t) / A(t);
        return {
          panels: [
            { ser: [fn('Pays A', A, 0, 50, 'blue'), fn('Pays B', B, 0, 50, 'teal')], dots: [dot(50, A(50), '', 'blue', { g: false }), dot(50, B(50), '', 'teal', { g: false })] },
            { ser: [fn('B / A', r, 0, 50, 'orange'), hl(1, '', 'gray')], dots: [dot(50, r(50), `×${f(r(50), 1)}`, 'orange', { g: false })] }
          ],
          result: `Après 50 ans : A = <b>${f(A(50), 0)}</b>, B = <b>${f(B(50), 0)}</b> ; B est <b>${f(r(50), 2)} fois</b> plus riche. Temps de doublement (≈ 70/g) : A <b>${p.gA ? f(70 / p.gA, 1) + ' ans' : '∞'}</b>, B <b>${p.gB ? f(70 / p.gB, 1) + ' ans' : '∞'}</b>. Même 2 points de croissance en plus changent tout sur une génération.`
        };
      }
    },

    log_trajectories: {
      title: 'À quoi sert le log : une croissance constante devient une droite',
      desc: 'Même trajectoire en niveaux (courbe) et en logarithmes (droite). La pente de la droite = log(1 + g) ≈ g. Deux droites qui se croisent = rattrapage.',
      axes: [
        { x: [0, 50], y: [0, 2000], xl: 'Années', yl: 'PIB par tête (niveau)', xn: 't', fy: 0, t: 'En niveaux : des courbes' },
        { x: [0, 50], y: [2.5, 7.8], xl: 'Années', yl: 'log du PIB par tête', xn: 't', fy: 1, t: 'En logarithmes : des droites' }
      ],
      controls: [['y0', 'Niveau initial du pays B (A = 100)', 20, 100, 35, 5, ''], ['gA', 'Croissance du pays A (riche)', 0.5, 4, 1.8, 0.1, ' %'], ['gB', 'Croissance du pays B (pauvre)', 0.5, 6, 5, 0.25, ' %']],
      calc: p => {
        const a = p.gA / 100, b = p.gB / 100, A = t => 100 * Math.pow(1 + a, t), B = t => p.y0 * Math.pow(1 + b, t);
        const tc = b > a ? Math.log(100 / p.y0) / Math.log((1 + b) / (1 + a)) : Infinity, ok = Number.isFinite(tc) && tc >= 0 && tc <= 50;
        return {
          panels: [
            { ser: [fn('Pays A', A, 0, 50, 'blue'), fn('Pays B', B, 0, 50, 'teal')], dots: ok ? [dot(tc, A(tc), `Rattrapage (${f(tc, 0)} ans)`, 'red')] : [] },
            { ser: [fn('log A (pente ≈ g_A)', t => Math.log(A(t)), 0, 50, 'blue'), fn('log B (pente ≈ g_B)', t => Math.log(B(t)), 0, 50, 'teal')], dots: ok ? [dot(tc, Math.log(A(tc)), '', 'red', { g: false })] : [] }
          ],
          result: `Pentes en log : <b>${f(Math.log(1 + a), 4)}</b> (A) et <b>${f(Math.log(1 + b), 4)}</b> (B) ≈ g. ${b > a ? (Number.isFinite(tc) ? `B rattrape A au bout de <b>${f(tc, 1)} ans</b> ${ok ? '' : '(au-delà de 50 ans)'}.` : '') : '<b>B ne rattrape pas A</b> : la droite de B est moins pentue (ou parallèle).'}`
        };
      }
    },

    rule70: {
      title: 'La règle des 70 : t ≈ 70 / G',
      desc: 'Le temps de doublement d’un revenu qui croît de G % par an. À droite : le nombre de doublements au fil du temps (chaque marche = ×2).',
      axes: [
        { x: [0.5, 10], y: [0, 140], xl: 'Taux de croissance G (% par an)', yl: 'Années pour doubler', xn: 'G', fy: 0, t: 'Temps de doublement' },
        { x: [0, 140], y: [0, 8], xl: 'Années', yl: 'Nombre de doublements', xn: 't', fy: 0, t: 'Combien de doublements ?' }
      ],
      controls: [['G', 'Taux de croissance G', 0.5, 10, 2, 0.25, ' %']],
      calc: p => {
        const ex = G_ => Math.log(2) / Math.log(1 + G_ / 100), td = 70 / p.G, te = ex(p.G);
        return {
          panels: [
            { ser: [fn('t = 70 / G (règle)', x => 70 / x, 0.5, 10, 'blue'), fn('Valeur exacte ln2 / ln(1+g)', ex, 0.5, 10, 'orange', { d: true })], dots: [dot(p.G, td, `${f(td, 1)} ans`, 'blue')] },
            { ser: [fn('doublements = t ln(1+g) / ln 2', t => (t * Math.log(1 + p.G / 100)) / Math.log(2), 0, 140, 'teal'), hl(1, '×2', 'gray'), hl(2, '×4', 'gray'), hl(3, '×8', 'gray'), hl(4, '×16', 'gray')], dots: [dot(te, 1, `${f(te, 0)} ans`, 'teal')] }
          ],
          result: `À <b>${f(p.G, 2)} %</b> par an, le revenu double en ≈ <b>${f(td, 1)} ans</b> (valeur exacte ${f(te, 1)}). Il est multiplié par 4 en ${f(2 * te, 0)} ans et par 8 en ${f(3 * te, 0)} ans. Exemple : 2 % → 35 ans ; 7 % → 10 ans.`
        };
      }
    },

    theil: {
      title: 'Inégalités mondiales : entre pays ou au sein des pays (indice de Theil)',
      desc: 'Données du cours : global = au sein des pays + entre pays. Entre 1820 et 1992, l’inégalité globale double ; presque tout vient des écarts ENTRE pays.',
      axes: [
        { x: [0.4, 3.6], y: [0, 1], xl: 'Année', yl: 'Indice de Theil', xn: 'année', fy: 2, xticks: [1, 2, 3], xlab: lbl(['1820', '1929', '1992']), t: 'Inégalité globale décomposée' },
        { x: [0.4, 3.6], y: [0, 100], xl: 'Année', yl: 'Part des écarts entre pays (%)', xn: 'année', fy: 0, xticks: [1, 2, 3], xlab: lbl(['1820', '1929', '1992']), t: 'Part « entre pays » dans le total' }
      ],
      controls: [{ k: 'd', l: 'Année mise en avant', o: [[0, '1820'], [1, '1929'], [2, '1992']], v: 2 }],
      calc: p => {
        const w = [0.37, 0.36, 0.33], b = [0.05, 0.33, 0.50], tot = w.map((v, i) => v + b[i]), sh = tot.map((t, i) => 100 * b[i] / t), d = p.d;
        return {
          panels: [
            { ser: [{ bars: w.map((v, i) => ({ x: i + 1, y: v, c: 'gold', t: f(v, 2) })), w: 52, a: 0.9 }, { bars: b.map((v, i) => ({ x: i + 1, y: w[i] + v, base: w[i], c: 'teal', t: f(tot[i], 2) })), w: 52, a: 0.9 }, { bars: [{ x: d + 1, y: tot[d], c: 'red', base: tot[d] - 0.012 }], w: 62 }], texts: [{ x: 0.5, y: 0.93, t: '■ au sein des pays', c: 'gold' }, { x: 1.55, y: 0.93, t: '■ entre pays', c: 'teal' }] },
            { ser: [{ bars: sh.map((v, i) => ({ x: i + 1, y: v, c: i === d ? 'red' : 'teal', t: f(v, 0) + ' %' })), w: 52 }] }
          ],
          result: `En <b>${['1820', '1929', '1992'][d]}</b> : global = <b>${f(tot[d], 2)}</b> = au sein des pays ${f(w[d], 2)} + entre pays ${f(b[d], 2)} (${f(sh[d], 0)} % du total). De 1820 à 1992 : global ×${f(tot[2] / tot[0], 1)}, entre pays ×${f(b[2] / b[0], 0)}, au sein des pays presque stable.`
        };
      }
    },

    india_growth: {
      title: 'L’Inde : la croissance n’est pas constante dans le temps',
      desc: 'Croissance annuelle du PIB par tête (cours). À gauche : par sous-période. À droite : ce que donnerait chaque rythme sur un horizon donné (base 100).',
      axes: [
        { x: [0.4, 4.6], y: [0, 8], xl: 'Période', yl: 'Croissance annuelle du PIB/tête (%)', xn: 'période', fy: 1, xticks: [1, 2, 3, 4], xlab: lbl(['1960-80', '1980-90', '1990-00', '2000-08']), t: 'Taux de croissance par période' },
        { x: [0, 40], y: [80, 1300], xl: 'Années', yl: 'PIB/tête (base 100)', xn: 't', fy: 0, t: 'Même rythme maintenu pendant T années' }
      ],
      controls: [['T', 'Horizon T', 5, 40, 20, 5, ' ans']],
      calc: p => {
        const g = [1.3, 3.4, 4, 6.4], nm = ['1960-80', '1980-90', '1990-00', '2000-08'], col = ['gray', 'gold', 'teal', 'blue'], lvl = (gg, t) => 100 * Math.pow(1 + gg / 100, t);
        return {
          panels: [
            { ser: [{ bars: g.map((v, i) => ({ x: i + 1, y: v, c: col[i], t: f(v, 1) + ' %' })), w: 56 }, hl(2, 'moyenne 1960-90 : 2 %', 'red')] },
            { ser: [...g.map((v, i) => fn(nm[i] + ` (${f(v, 1)} %)`, t => lvl(v, t), 0, 40, col[i])), vl(p.T, '', 'gray', { d: true })], dots: g.map((v, i) => dot(p.T, lvl(v, p.T), '', col[i], { g: false })) }
          ],
          result: `Au rythme de 1960-80 (<b>1,3 %</b>), le revenu double en <b>${f(70 / 1.3, 0)} ans</b> ; à <b>6,4 %</b> (2000-08), en <b>${f(70 / 6.4, 0)} ans</b>. Sur ${p.T} ans : ×${f(lvl(1.3, p.T) / 100, 2)} contre ×${f(lvl(6.4, p.T) / 100, 2)}. <b>La pauvreté n’est pas définitive.</b>`
        };
      }
    },

    /* ======================= Chapitre 2 ======================= */
    decoupling: {
      title: 'Le découplage population – revenu par tête',
      desc: 'Croissance annuelle moyenne (cours). Avant 1820 : la population croît plus vite que le revenu/tête (régime malthusien). Après 1820 : le revenu/tête croît plus vite que la population.',
      axes: [
        { x: [0.4, 3.6], y: [0, 1], xl: 'Période', yl: 'Croissance annuelle moyenne (%)', xn: 'période', fy: 1, xticks: [1, 2, 3], xlab: lbl(['1000-1500', '1500-1820', '1820-1913']), t: 'Croissance annuelle moyenne' },
        { x: [0, 200], y: [80, 620], xl: 'Années', yl: 'Indice (début = 100)', xn: 't', fy: 0, t: 'Sur 200 ans au rythme de la période choisie' }
      ],
      controls: [{ k: 'e', l: 'Période étudiée', o: [[0, '1000-1500'], [1, '1500-1820'], [2, '1820-1913']], v: 1 }],
      calc: p => {
        const y = [0.05, 0.07, 0.84], n = [0.10, 0.27, 0.58], e = p.e, L = (g, t) => 100 * Math.pow(1 + g / 100, t);
        return {
          panels: [
            { ser: [{ bars: y.map((v, i) => ({ x: i + 0.82, y: v, c: 'teal', t: f(v, 2) })), w: 34 }, { bars: n.map((v, i) => ({ x: i + 1.18, y: v, c: 'orange', t: f(v, 2) })), w: 34 }], texts: [{ x: 0.5, y: 0.93, t: '■ revenu par tête', c: 'teal' }, { x: 1.6, y: 0.93, t: '■ population', c: 'orange' }] },
            { ser: [fn('Revenu par tête', t => L(y[e], t), 0, 200, 'teal'), fn('Population', t => L(n[e], t), 0, 200, 'orange')] }
          ],
          result: e < 2 ? `Période ${['1000-1500', '1500-1820'][e]} : population <b>${f(n[e], 2)} %</b> vs revenu/tête <b>${f(y[e], 2)} %</b> : la population croît <b>${f(n[e] / y[e], 1)} fois plus vite</b> que le revenu par tête : régime malthusien.` : `1820-1913 : revenu/tête <b>${f(y[e], 2)} %</b> &gt; population <b>${f(n[e], 2)} %</b> : <b>découplage</b> (transformation structurelle et transition démographique).`
        };
      }
    },

    malthus_example: {
      title: 'Le progrès technique est absorbé par la population',
      desc: 'Exemple du cours : un progrès technique augmente le revenu de 10 % ; la population augmente ensuite et le gain fond (+10 % → +7 % → …) jusqu’au retour au niveau de subsistance.',
      axes: [
        { x: [-1, 20], y: [95, 125], xl: 'Génération t (0 = choc)', yl: 'Revenu par tête (subsistance = 100)', xn: 't', fy: 0, t: 'Revenu par tête' },
        { x: [-1, 20], y: [95, 180], xl: 'Génération t', yl: 'Population (début = 100)', xn: 't', fy: 0, t: 'Population' }
      ],
      controls: [['J', 'Progrès technique (hausse de A)', 0, 20, 10, 1, ' %'], ['s', 'Réactivité de la démographie', 0.3, 2, 1, 0.1, '']],
      calc: p => {
        const A = 1 + p.J / 100, K = 20;
        const sim = (() => { let pop = 100; const yy = [100 * yOf(pop, A)], pp = [pop]; for (let t = 0; t < K; t++) { const y = yOf(pop, A); pop *= 1 + 10 * p.s * (bF(y, 0) - mF(y, 0)); pp.push(pop); yy.push(100 * yOf(pop, A)); } return { pp, yy }; })();
        const popEnd = 100 * Math.pow(A, 2.5);
        return {
          panels: [
            { ser: [pts('Revenu par tête', [[-1, 100], ...sim.yy.map((v, i) => [i, v])], 'blue', { marks: true }), hl(100, 'subsistance y*', 'green')] },
            { ser: [pts('Population', [[-1, 100], ...sim.pp.map((v, i) => [i, v])], 'orange', { marks: true }), hl(popEnd, 'pop* finale', 'gray')] }
          ],
          result: `Choc : revenu <b>+${f(p.J, 0)} %</b> en t = 0. Génération 1 : <b>+${f(sim.yy[1] - 100, 1)} %</b> ; génération 5 : <b>+${f(sim.yy[5] - 100, 1)} %</b> ; génération 20 : <b>+${f(sim.yy[20] - 100, 1)} %</b>. Le revenu retombe à y* ; c’est la population qui augmente durablement : <b>+${f(popEnd - 100, 0)} %</b> (population = « proxy » du progrès technique).`
        };
      }
    },

    malthus_prod: {
      title: 'Rendements décroissants : Y = F(pop, T) et y = Y/pop = y(pop)',
      desc: 'En haut : production totale concave. La pente du rayon qui joint l’origine au point = revenu par tête. En bas : y décroît quand la population croît (terre limitée).',
      axes: [
        { x: [0, 400], y: [0, 400], xl: 'Population', yl: 'Production Y', xn: 'pop', fy: 0, t: 'Production totale Y = F(pop, T)' },
        { x: [0, 400], y: [0, 3], xl: 'Population', yl: 'Revenu par tête y = Y/pop', xn: 'pop', fy: 1, t: 'Revenu par tête y(pop)' }
      ],
      controls: [['pop1', 'Population pop₁', 80, 400, 250, 10, ''], ['A', 'Technologie A', 0.8, 1.5, 1, 0.05, '']],
      calc: p => {
        const Y = n => p.A * Math.pow(100, 0.4) * Math.pow(n, 0.6), p0 = 60, y0 = yOf(p0, p.A), y1 = yOf(p.pop1, p.A);
        return {
          panels: [
            { ser: [fn('Y = F(pop, T)', Y, 1, 400, 'blue'), fn('pente = y₀', n => y0 * n, 0, 400, 'green', { d: true }), fn('pente = y₁', n => y1 * n, 0, 400, 'red', { d: true })], dots: [dot(p0, Y(p0), 'pop₀', 'green', { gx: 'pop₀' }), dot(p.pop1, Y(p.pop1), 'pop₁', 'red', { gx: 'pop₁' })] },
            { ser: [fn('y(pop) : décroissante', n => yOf(n, p.A), 15, 400, 'blue')], dots: [dot(p0, y0, 'y₀', 'green', { gx: 'pop₀', gy: 'y₀' }), dot(p.pop1, y1, 'y₁', 'red', { gx: 'pop₁', gy: 'y₁' })] }
          ],
          result: `Quand la population passe de <b>60</b> à <b>${p.pop1}</b>, la production totale passe de ${f(Y(60), 0)} à <b>${f(Y(p.pop1), 0)}</b> (elle augmente) mais le revenu par tête passe de <b>${f(y0, 2)}</b> à <b>${f(y1, 2)}</b> (il baisse) : plus on est nombreux sur la même terre, moins chacun a. ↑ A déplace les deux courbes vers le haut.`
        };
      }
    },

    malthus: {
      title: 'Dynamique malthusienne : retour vers le niveau de subsistance y*',
      desc: 'y > y* ⇒ natalité > mortalité ⇒ la population augmente ⇒ y baisse (et inversement). Le point fixe b(y*) = m(y*) est stable : c’est la trappe malthusienne.',
      axes: [
        { x: [0, 3], y: [0, 0.085], xl: 'Revenu par tête y', yl: 'Taux de natalité b, mortalité m', xn: 'y', fy: 3, t: 'Natalité b(y) et mortalité m(y)' },
        { x: [10, 400], y: [0, 3], xl: 'Population', yl: 'Revenu par tête y', xn: 'pop', fy: 1, t: 'Revenu par tête y(pop)' },
        { x: [0, 40], y: [0.5, 2], xl: 'Période (10 ans)', yl: 'Revenu par tête y_t', xn: 't', fy: 1, t: 'Convergence de y_t' }
      ],
      controls: [['y0', 'Revenu initial y₀', 0.6, 1.8, 1.5, 0.1, ''], ['s', 'Réactivité de la démographie', 0.3, 2, 1, 0.1, ''], ['t', 'Période t', 0, 40, 0, 1, '']],
      play: { k: 't', a: 0, b: 40, ms: 9000 },
      calc: p => {
        const K = 40, { P, Y } = simM(p.y0, 1, 0, 0, p.s, K), ys = 1, t = p.t, yt = Y[t], tr = P.map((n, i) => [n, Y[i]]).slice(0, t + 1);
        const up = yt > ys + 0.005, dn = yt < ys - 0.005;
        return {
          panels: [
            { ser: [fn('Natalité b(y)', y => bF(y, 0), 0, 3, 'teal'), fn('Mortalité m(y)', y => mF(y, 0), 0, 3, 'red')], dots: [dot(ys, bF(ys, 0), 'y*', 'green', { gx: 'y*' }), dot(yt, bF(yt, 0), '', 'teal', { g: false, r: 4 }), dot(yt, mF(yt, 0), '', 'red', { g: false, r: 4 })], arrows: up || dn ? [ar(yt, 0.005, yt + (up ? -1 : 1) * Math.min(0.45, Math.abs(yt - ys) * 0.8 + 0.12), 0.005, 'purple')] : [] },
            { ser: [fn('y(pop)', n => yOf(n, 1), 10, 400, 'blue'), pts('trajectoire', tr, 'purple', { d: 2, w: 1.8 })], dots: [dot(100, ys, 'E : pop*', 'green', { gx: 'pop*', gy: 'y*' }), dot(P[t], yt, `t = ${t}`, 'orange', { gx: '', gy: '' })] },
            { ser: [pts('y_t', Y.map((v, i) => [i, v]), 'blue', { w: 2 }), hl(ys, 'y*', 'green')], dots: [dot(t, yt, '', 'orange', { g: false, r: 6 })] }
          ],
          result: `Période <b>${t}</b> : y = <b>${f(yt, 3)}</b> (y* = 1), population <b>${f(P[t], 1)}</b>. ${up ? 'y &gt; y* ⇒ b &gt; m ⇒ pop ↑ ⇒ y ↓.' : dn ? 'y &lt; y* ⇒ b &lt; m ⇒ pop ↓ ⇒ y ↑.' : 'Équilibre atteint : b = m, la population ne bouge plus.'} L’équilibre est <b>stable</b> : peu importe le point de départ, y revient à y*.`
        };
      }
    },

    malthus_plague: {
      title: 'Test empirique : la peste noire de 1348',
      desc: 'Une grande partie de la population disparaît ; la terre reste la même, donc le salaire réel (revenu par tête) bondit, puis redescend quand la population se reconstitue (~300 ans dans les données).',
      axes: [
        { x: [-20, 400], y: [95, 150], xl: 'Années après la peste', yl: 'Salaire réel (subsistance = 100)', xn: 'années', fy: 0, t: 'Salaire réel (revenu par tête)' },
        { x: [-20, 400], y: [30, 110], xl: 'Années après la peste', yl: 'Population (avant peste = 100)', xn: 'années', fy: 0, t: 'Population' }
      ],
      controls: [['d', 'Part de la population morte', 30, 60, 50, 5, ' %'], ['s', 'Réactivité de la démographie', 0.2, 1.5, 0.4, 0.1, '']],
      calc: p => {
        const K = 40; let pop = 100 * (1 - p.d / 100); const P = [pop], Y = [100 * yOf(pop, 1)];
        for (let t = 0; t < K; t++) { const y = yOf(pop, 1); pop *= 1 + 10 * p.s * (bF(y, 0) - mF(y, 0)); P.push(pop); Y.push(100 * yOf(pop, 1)); }
        const ex0 = Y[0] - 100, tb = Y.findIndex(v => v - 100 < 0.1 * ex0) * 10;
        return {
          panels: [
            { ser: [pts('Salaire réel', [[-20, 100], [0, 100], ...Y.map((v, i) => [i * 10, v])], 'blue'), hl(100, 'niveau pré-peste', 'green')], dots: [dot(0, Y[0], `+${f(Y[0] - 100, 0)} %`, 'red', { g: false })] },
            { ser: [pts('Population', [[-20, 100], [0, 100], ...P.map((v, i) => [i * 10, v])], 'orange'), hl(100, 'pop* (pré-peste)', 'green')], dots: [dot(0, P[0], '', 'red', { g: false })] }
          ],
          result: `Mortalité <b>${p.d} %</b> ⇒ le salaire réel passe de 100 à <b>${f(Y[0], 0)}</b> (+${f(ex0, 0)} %) car il y a moins de monde pour la même terre. Il faut environ <b>${tb > 0 ? tb : '> 400'} ans</b> pour que 90 % du gain disparaisse (les données anglaises donnent ≈ 300 ans).`
        };
      }
    },

    malthus_checks: {
      title: 'Statique comparative : preventive check, positive check, progrès technique',
      desc: 'On change un paramètre : l’état stationnaire bouge. Preventive check (b ↓) ou positive check (m ↑) : y* ↑ et pop* ↓. Progrès technique (A ↑) : y* inchangé, pop* ↑.',
      axes: [
        { x: [0, 3], y: [0, 0.085], xl: 'Revenu par tête y', yl: 'Natalité b, mortalité m', xn: 'y', fy: 3, t: 'Natalité et mortalité' },
        { x: [10, 400], y: [0, 3], xl: 'Population', yl: 'Revenu par tête y', xn: 'pop', fy: 1, t: 'Revenu par tête y(pop)' }
      ],
      controls: [{ k: 'sc', l: 'Changement étudié', o: [[1, 'Preventive check : natalité b ↓'], [2, 'Positive check : mortalité m ↑'], [3, 'Progrès technique : A ↑']], v: 1 }, ['a', 'Intensité du changement', 0, 1, 1, 0.1, '']],
      calc: p => {
        const db = p.sc === 1 ? 0.01 * p.a : 0, dm = p.sc === 2 ? 0.01 * p.a : 0, A1 = p.sc === 3 ? 1 + 0.3 * p.a : 1;
        const y0 = 1, y1 = p.sc === 3 ? 1 : yStar(db, dm), pop0 = 100, pop1 = popOf(y1, A1);
        return {
          panels: [
            { ser: [fn('b₀', y => bF(y, 0), 0, 3, 'teal', { d: true }), fn('m₀', y => mF(y, 0), 0, 3, 'red', { d: true }), fn('b (après)', y => bF(y, db), 0, 3, 'teal'), fn('m (après)', y => mF(y, dm), 0, 3, 'red')], dots: [dot(y0, bF(y0, 0), 'E₀', 'gray', { gx: 'y*₀' }), dot(y1, bF(y1, db), 'E₁', 'green', { gx: p.sc === 3 ? '' : 'y*₁' })], arrows: p.sc === 3 || p.a === 0 ? [] : [ar(y0, 0.075, y1, 0.075, 'purple')] },
            { ser: [fn('y₀(pop)', n => yOf(n, 1), 10, 400, 'gray', { d: true }), fn('y(pop) (après)', n => yOf(n, A1), 10, 400, 'blue')], dots: [dot(pop0, y0, 'E₀', 'gray', { gx: 'pop*₀', gy: 'y*₀' }), dot(pop1, y1, 'E₁', 'green', { gx: 'pop*₁', gy: 'y*₁' })], arrows: p.a === 0 ? [] : [ar(pop0, y0 - 0.12, pop1, y1 - 0.12, 'purple')] }
          ],
          result: p.sc === 3 ? `Progrès technique : y* reste <b>1</b> (b et m ne bougent pas) mais pop* passe de 100 à <b>${f(pop1, 0)}</b> : le gain est absorbé par une population plus nombreuse.` : `${p.sc === 1 ? 'Preventive check (mariage tardif, contrôle des naissances)' : 'Positive check (guerres, migrations forcées)'} : y* passe de 1 à <b>${f(y1, 3)}</b> et pop* de 100 à <b>${f(pop1, 0)}</b> : moins nombreux, plus riches par tête.`
        };
      }
    },

    takeoff_capital: {
      title: 'Sortie de la trappe : le capital peut suivre la population, la terre non',
      desc: 'Régime agricole : y = (T/pop)^(1−α) baisse quand pop croît. Avec capital accumulable : y = A (K/pop)^α reste constant si K croît aussi vite que pop (et monte si K croît plus vite).',
      axes: [
        { x: [0, 100], y: [0, 6], xl: 'Années', yl: 'Population et capital (indice 1 = départ)', xn: 't', fy: 1, t: 'Population et capital' },
        { x: [0, 100], y: [0, 4], xl: 'Années', yl: 'Revenu par tête (départ = 1)', xn: 't', fy: 1, t: 'Revenu par tête' }
      ],
      controls: [['n', 'Croissance de la population n', 0, 3, 1.5, 0.25, ' %'], ['gk', 'Croissance du capital g_K', 0, 4, 1.5, 0.25, ' %']],
      calc: p => {
        const n = p.n / 100, gk = p.gk / 100, al = 1 / 3, pop = t => Math.exp(n * t), K = t => Math.exp(gk * t);
        const yLand = t => Math.pow(1 / pop(t), 1 - al), yCap = t => Math.pow(K(t) / pop(t), al);
        return {
          panels: [
            { ser: [fn('Population', pop, 0, 100, 'orange'), fn('Capital K', K, 0, 100, 'blue'), hl(1, '', 'gray')] },
            { ser: [fn('Agriculture (terre fixe)', yLand, 0, 100, 'red'), fn('Capital accumulable', yCap, 0, 100, 'green'), hl(1, '', 'gray')] }
          ],
          result: `Après 100 ans : régime <b>agricole</b> y = ×${f(yLand(100), 2)} ; avec <b>capital accumulable</b> y = ×${f(yCap(100), 2)}. ${gk >= n ? 'Le capital suit (ou dépasse) la population : y ne baisse plus.' : 'Ici le capital croît moins vite que la population : K/pop baisse, y baisse (mais moins que dans le régime agricole).'} (α = 1/3 ici).`
        };
      }
    }
  });
})();
