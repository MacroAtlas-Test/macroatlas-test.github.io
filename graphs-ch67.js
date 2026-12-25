/* Graphiques des chapitres 6 et 7 : conjoncturel/structurel, IS/LM, courbe des taux, politiques de demande, règle de Taylor, courbe DA. */
(() => {
  'use strict';
  const G = window.GraphLab, H = G.h;
  const f = H.fmt, fn = H.fn, dot = H.dot, vl = H.vl, hl = H.hl, ar = H.arrow, pts = H.pts;

  /* ---------- Modèle IS/LM linéaire illustratif ----------
     Équilibre de référence : Y = 100, i = 2 %, G = T = 20, M/P = 40 (C′ = 0,6 ; I′ = 4 par point de taux ; L_Y = 0,5 ; L_i = 5).
     Taux réel de long terme : r = i + Δ − π^a = i − 1 (Δ = 1 ; π^a = 2). */
  const LY = 0.5, LI = 5, M0 = 40;
  const Zc = (c, ir) => 100 - 80 * c - 20 + ir;                         // consommation + investissement autonomes, calibrés pour Y = 100 en référence
  const Aof = (p, u = 0, v0 = 0) => Zc(p.c, p.ir) - p.c * p.T + p.G + u;   // dépense autonome
  const Yrate = (A, ir, c, i) => (A - ir * (i - 1)) / (1 - c);              // IS : Y pour un taux i
  const isI = (A, ir, c, Y) => 1 + (A - (1 - c) * Y) / ir;                  // IS : i en fonction de Y
  const lmI = (M, v, Y) => (LY * Y - M + v) / LI;                           // LM (cible de masse) : i en fonction de Y
  const Ymass = (A, ir, c, M, v) => (A + ir + (ir * (M - v)) / LI) / (1 - c + (ir * LY) / LI); // intersection IS-LM (masse)
  const path = (arr, off = 0) => arr.map((v, i) => [i + off, v]);
  const base = { c: 0.6, ir: 4, G: 20, T: 20 };

  G.register({
    /* ======================= Chapitre 6 ======================= */
    moving_average: {
      title: 'Tendance structurelle et fluctuation conjoncturelle (moyenne mobile)',
      desc: 'Y^struc_T = moyenne des w dernières années ; f_T = Y_T − Y^struc_T. Le PIB (synthétique ici) croît avec des cycles. Comme la moyenne regarde le passé, elle est en retard sur une tendance croissante.',
      axes: [
        { x: [0, 40], y: [90, 340], xl: 'Année', yl: 'PIB (indice)', xn: 't', fy: 0, t: 'PIB et tendance structurelle' },
        { x: [0, 40], y: [-12, 12], xl: 'Année', yl: 'Fluctuation f_T (% de la tendance)', xn: 't', fy: 0, t: 'Fluctuation conjoncturelle' }
      ],
      controls: [['w', 'Années de la moyenne mobile w', 2, 10, 5, 1, ''], ['g', 'Croissance de la tendance', 0, 3, 1.5, 0.25, ' %'], ['a', 'Amplitude des cycles', 0, 8, 4, 1, ' %']],
      calc: p => {
        const Y = t => 100 * Math.exp((p.g / 100) * t) * (1 + (p.a / 100) * (Math.sin((2 * Math.PI * t) / 8) + 0.35 * Math.sin((2 * Math.PI * t) / 3.3 + 1))), N = 40;
        const ys = Array.from({ length: N + 1 }, (_, t) => Y(t)), st = [], fl = [];
        for (let t = 0; t <= N; t++) { if (t < p.w) { st.push(null); fl.push(null); continue; } let s = 0; for (let j = t - p.w; j < t; j++) s += ys[j]; const m = s / p.w; st.push(m); fl.push(100 * (ys[t] - m) / m); }
        const ok = st.map((v, t) => [t, v]).filter(q => q[1] !== null), okf = fl.map((v, t) => [t, v]).filter(q => q[1] !== null), mean = okf.reduce((s, q) => s + q[1], 0) / okf.length;
        return {
          panels: [
            { ser: [pts('PIB Y_t', ys.map((v, t) => [t, v]), 'blue'), pts(`Tendance (moyenne des ${p.w} dernières années)`, ok, 'green', { d: true, w: 2.4 })] },
            { ser: [pts('f_T = Y_T − Y^struc_T', okf, 'orange', { marks: true }), hl(0, '', 'gray', { d: false })] }
          ],
          result: `Fluctuation moyenne : <b>${f(mean, 2)} %</b> ${p.g > 0 ? '(positive même sans cycle : la moyenne du passé est en retard sur une tendance croissante)' : ''}. En récession f_T &lt; 0, en boom f_T &gt; 0. Les fluctuations de court terme sont de l’ordre de quelques %, alors que la tendance cumule bien plus sur 40 ans.`
        };
      }
    },

    /* ======================= Chapitre 7 ======================= */
    is_curve: {
      title: 'Relation IS : Y^d = C(Y − T) + I(r) + G, croix keynésienne et courbe IS',
      desc: 'À gauche : la demande Y^d (droite de pente C′) croise la droite à 45° : équilibre sur le marché des biens. À droite : en faisant varier le taux, on obtient la courbe IS (décroissante : i ↑ ⇒ I ↓ ⇒ Y ↓).',
      axes: [
        { x: [20, 190], y: [20, 190], xl: 'Production / revenu Y', yl: 'Demande Y^d', xn: 'Y', fy: 0, t: 'Croix keynésienne (à i donné)' },
        { x: [20, 190], y: [-2, 9], xl: 'Demande agrégée Y^d', yl: 'Taux directeur i (%)', xn: 'Y', fy: 0, t: 'Courbe IS' }
      ],
      controls: [['c', 'Propension à consommer C′', 0.4, 0.7, 0.6, 0.05, ''], ['ir', 'Sensibilité de I au taux I′', 3, 6, 4, 0.5, ''], ['G', 'Dépenses publiques G', 16, 24, 20, 1, ''], ['T', 'Impôts T', 16, 24, 20, 1, ''], ['i', 'Taux directeur i', 0.5, 4.5, 2, 0.25, ' %']],
      calc: p => {
        const A = Aof(p), A0 = Aof({ ...base, c: p.c, ir: p.ir }), Ye = Yrate(A, p.ir, p.c, p.i), D = Y => A - p.ir * (p.i - 1) + p.c * Y, D0 = Y => A0 - p.ir * (2 - 1) + p.c * Y, mult = 1 / (1 - p.c);
        return {
          panels: [
            { ser: [fn('45° : Y^d = Y', Y => Y, 20, 190, 'gray', { d: true }), fn('Demande de référence', D0, 20, 190, 'gray', { d: 2 }), fn('Demande Y^d(Y) (pente C′)', D, 20, 190, 'blue')], dots: [dot(Ye, Ye, 'E', 'orange', { gx: 'Y*' })] },
            { ser: [fn('IS de référence', Y => isI(A0, p.ir, p.c, Y), 20, 190, 'gray', { d: true }), fn('IS : i en fonction de Y', Y => isI(A, p.ir, p.c, Y), 20, 190, 'blue')], dots: [dot(Ye, p.i, 'E', 'orange', { gx: 'Y*', gy: 'i' })] }
          ],
          result: `Équilibre du marché des biens : Y = <b>${f(Ye, 1)}</b> pour i = ${f(p.i, 2)} %. Multiplicateur keynésien 1/(1−C′) = <b>${f(mult, 2)}</b> : +1 de G ⇒ +${f(mult, 2)} de Y (à taux fixé). Pente de IS : di/dY = −(1−C′)/I′ = <b>${f(-(1 - p.c) / p.ir, 3)}</b> : plus I′ est grand, plus IS est plate. ↑ G ou ↓ T ⇒ IS vers la droite.`
        };
      }
    },

    lm_curve: {
      title: 'Relation LM : M/P = L(Y, i) = L_Y·Y − L_i·i',
      desc: 'À gauche : marché de la monnaie (offre M/P verticale, demande décroissante en i, qui se déplace avec Y). À droite : en balayant Y on obtient la courbe LM, croissante : Y ↑ ⇒ demande de monnaie ↑ ⇒ i ↑.',
      axes: [
        { x: [0, 100], y: [-4, 10], xl: 'Encaisses réelles M/P', yl: 'Taux d’intérêt i (%)', xn: 'M/P', fy: 0, t: 'Marché de la monnaie' },
        { x: [50, 150], y: [-4, 10], xl: 'Production Y', yl: 'Taux d’intérêt i (%)', xn: 'Y', fy: 0, t: 'Courbe LM' }
      ],
      controls: [['M', 'Offre de monnaie M/P', 30, 50, 40, 2, ''], ['Y', 'Niveau de revenu Y', 80, 120, 100, 5, ''], ['li', 'Sensibilité de la demande de monnaie au taux L_i', 4, 8, 5, 0.5, '']],
      calc: p => {
        const iy = (Y, M = p.M) => (LY * Y - M) / p.li, ie = iy(p.Y);
        return {
          panels: [
            { ser: [fn('Demande L(Y, i)', L => (LY * p.Y - L) / p.li, 0, 100, 'blue'), fn('Demande si Y = 100', L => (LY * 100 - L) / p.li, 0, 100, 'gray', { d: true }), vl(p.M, 'Offre M/P', 'red', { w: 3 })], dots: [dot(p.M, ie, 'i*', 'orange', { gy: 'i' })] },
            { ser: [fn('LM : i = (L_Y Y − M/P)/L_i', Y => iy(Y), 50, 150, 'blue'), fn('LM si M/P = 40', Y => iy(Y, 40), 50, 150, 'gray', { d: true })], dots: [dot(p.Y, ie, 'E', 'orange', { gx: 'Y', gy: 'i' })] }
          ],
          result: `Pour Y = ${p.Y} et M/P = ${p.M} : i = <b>${f(ie, 2)} %</b>. Pente de LM : L_Y/L_i = <b>${f(LY / p.li, 3)}</b>. ↑ M/P (injection de monnaie) ⇒ LM vers le bas/la droite ; ↑ Y ⇒ demande de monnaie ↑ ⇒ i ↑ (à M/P donné).`
        };
      }
    },

    yield_curve: {
      title: 'Courbe des taux : i_{t+m} = i_t + Δ(m)',
      desc: 'Régime normal : croissante (prime de maturité Δ > 0). Quand une récession est anticipée à un horizon h, le spread baisse sur ces maturités : la courbe s’aplatit, voire s’inverse. À droite : transmission d’une baisse du taux directeur à l’investissement.',
      axes: [
        { x: [0, 30], y: [-1, 10], xl: 'Maturité m (années)', yl: 'Taux i_{t+m} (%)', xn: 'm', fy: 0, t: 'Courbe des taux' },
        { x: [0, 6], y: [0, 40], xl: 'Taux directeur i_t (%)', yl: 'Investissement I', xn: 'i_t', fy: 0, t: 'Transmission à l’investissement' }
      ],
      controls: [['it', 'Taux directeur i_t', 0, 5, 2, 0.25, ' %'], ['q', 'Récession anticipée (intensité)', 0, 1.5, 0, 0.1, ''], ['h', 'Horizon de la récession h', 1, 10, 5, 1, ' ans'], ['d', 'Prime de risque générale (crise)', 0, 2, 0, 0.25, ' pt']],
      calc: p => {
        const Dn = m => 2.5 * (1 - Math.exp(-m / 10)), Dm = m => Math.max(-0.5, Dn(m) - p.q * 2.4 * Math.exp(-Math.pow((m - p.h) / 3, 2))) + p.d, iy = m => p.it + Dm(m);
        const I = (i, D = Dm(10)) => 20 * Math.exp(-0.2 * (i + D - 2 - 1)), inv = [0, 1, 2, 3, 5, 7, 10, 15, 20, 30].some((m, k, arr) => k > 0 && iy(m) < iy(arr[k - 1]) - 1e-6);
        return {
          panels: [
            { ser: [fn('Régime normal', m => p.it + Dn(m), 0, 30, 'gray', { d: true }), fn('Courbe actuelle', iy, 0, 30, 'blue')], dots: [dot(1, iy(1), '1 an', 'orange', { g: false }), dot(10, iy(10), '10 ans', 'orange', { g: false })] },
            { ser: [fn('I(i_t) avec Δ actuel', i => I(i), 0, 6, 'blue'), fn('I(i_t) régime normal', i => I(i, Dn(10)), 0, 6, 'gray', { d: true })], dots: [dot(p.it, I(p.it), `I = ${f(I(p.it), 1)}`, 'orange', { gx: 'i_t' })] }
          ],
          result: `i_t = ${f(p.it, 2)} % ⇒ taux à 1 an : <b>${f(iy(1), 2)} %</b>, à 10 ans : <b>${f(iy(10), 2)} %</b> (i_LT = i_t + Δ). ${inv ? '<b>La courbe est localement décroissante : inversion</b>, signal d’alerte (récession anticipée).' : 'La courbe est croissante (régime normal).'} Une baisse de i_t translate la courbe vers le bas ⇒ i_LT ↓ ⇒ I ↑ ; une hausse de la prime (crise) la translate vers le haut et neutralise la baisse du taux directeur : I = <b>${f(I(p.it), 1)}</b>.`
        };
      }
    },

    is_lm: {
      title: 'Modèle IS/LM : équilibre et statique comparative',
      desc: 'Deux régimes de banque centrale : cible de taux (LM horizontale en i*, la masse s’ajuste) ou cible de masse (LM croissante). On déplace G, T, i* ou M*, et on ajoute des chocs u (IS) et v (LM).',
      axes: [{ x: [50, 150], y: [-2, 9], xl: 'Demande agrégée Y^d', yl: 'Taux directeur i (%)', xn: 'Y', fy: 0 }],
      controls: [{ k: 'reg', l: 'Politique de la banque centrale', o: [[1, 'Cible de taux i* (LM horizontale)'], [2, 'Cible de masse M* (LM croissante)']], v: 1 }, ['G', 'Dépenses publiques G', 16, 24, 20, 1, ''], ['T', 'Impôts T', 16, 24, 20, 1, ''], ['i', 'Taux directeur i* (régime taux)', 1, 3.5, 2, 0.25, ' %'], ['M', 'Masse monétaire M*/P (régime masse)', 34, 46, 40, 1, ''], ['u', 'Choc de demande u (IS)', -4, 4, 0, 1, ''], ['v', 'Choc de liquidité v (LM)', -4, 4, 0, 1, '']],
      calc: p => {
        const c = 0.6, ir = 4, A0 = Aof({ ...base, c, ir }), A1 = Aof({ c, ir, G: p.G, T: p.T }, p.u), rate = p.reg === 1;
        const E0 = { Y: 100, i: 2 }, Y1 = rate ? Yrate(A1, ir, c, p.i) : Ymass(A1, ir, c, p.M, p.v), i1 = rate ? p.i : lmI(p.M, p.v, Y1), dY = Y1 - 100;
        return {
          panels: [{
            ser: [fn('IS₀', Y => isI(A0, ir, c, Y), 50, 150, 'gray', { d: true }), rate ? hl(2, 'LM₀ (i* = 2)', 'gray') : fn('LM₀ (M* = 40)', Y => lmI(40, 0, Y), 50, 150, 'gray', { d: true }), fn('IS (nouvelle)', Y => isI(A1, ir, c, Y), 50, 150, 'blue'), rate ? hl(p.i, 'LM (i* choisi)', 'red', { d: false }) : fn('LM (nouvelle)', Y => lmI(p.M, p.v, Y), 50, 150, 'red')],
            dots: [dot(E0.Y, E0.i, 'E₀', 'gray', { g: false }), dot(Y1, i1, 'E₁', 'orange', { gx: 'Y', gy: 'i' })], arrows: Math.abs(dY) > 1 ? [ar(E0.Y, E0.i - 0.6, Y1, E0.i - 0.6, 'purple')] : []
          }],
          result: `Nouvel équilibre : Y = <b>${f(Y1, 1)}</b> (${dY >= 0 ? '+' : ''}${f(dY, 1)}), i = <b>${f(i1, 2)} %</b>. ${rate ? `Multiplicateur de G : 1/(1−C′) = <b>${f(1 / (1 - c), 2)}</b> (le taux est fixé : pas d’éviction). ↓ i* de 1 point ⇒ Y ↑ de I′/(1−C′) = ${f(ir / (1 - c), 1)}. Le choc v ne change rien (la banque centrale fournit la monnaie demandée).` : `Multiplicateur de G : 1/(1−C′+I′L_Y/L_i) = <b>${f(1 / (1 - c + (ir * LY) / LI), 2)}</b> (&lt; 1/(1−C′) = ${f(1 / (1 - c), 2)} : la hausse de i « évince » une partie de l’investissement). ↑ M*/P de 1 ⇒ Y ↑ de ${f(ir / LI / (1 - c + (ir * LY) / LI), 2)}.`}`
        };
      }
    },

    is_lm_fiscal: {
      title: 'Multiplicateur des dépenses publiques : ΔY = ΔG (1 + C′ + C′² + …) = ΔG/(1 − C′)',
      desc: 'À gauche : chaque tour de dépense en génère un autre, plus petit. À droite : dans IS/LM, avec cible de taux le multiplicateur vaut 1/(1−C′) ; avec cible de masse, la hausse du taux évince l’investissement et le multiplicateur est plus faible.',
      axes: [
        { x: [-0.5, 10.5], y: [0, 55], xl: 'Tour de dépense k', yl: 'Effet sur Y', xn: 'k', fy: 0, t: 'Chaîne du multiplicateur' },
        { x: [50, 150], y: [-2, 9], xl: 'Demande agrégée Y^d', yl: 'Taux i (%)', xn: 'Y', fy: 0, t: 'IS/LM : cible de taux vs cible de masse' }
      ],
      controls: [['dG', 'Hausse de G (ΔG)', 0, 10, 10, 1, ''], ['c', 'Propension à consommer C′', 0.4, 0.7, 0.6, 0.05, ''], ['ir', 'Sensibilité de I au taux I′', 3, 6, 4, 0.5, '']],
      calc: p => {
        const rounds = Array.from({ length: 11 }, (_, k) => p.dG * Math.pow(p.c, k)), cum = rounds.map((_, k) => rounds.slice(0, k + 1).reduce((s, v) => s + v, 0)), lim = p.dG / (1 - p.c);
        const A0 = Aof({ ...base, c: p.c, ir: p.ir }), A1 = Aof({ c: p.c, ir: p.ir, G: 20 + p.dG, T: 20 }), Yr = Yrate(A1, p.ir, p.c, 2), Ym = Ymass(A1, p.ir, p.c, 40, 0), im = lmI(40, 0, Ym), mm = 1 / (1 - p.c + (p.ir * LY) / LI);
        return {
          panels: [
            { ser: [{ bars: rounds.map((v, k) => ({ x: k, y: v, t: k < 5 ? f(v, 1) : '' })), c: 'teal', w: 20 }, pts('Cumul', cum.map((v, k) => [k, v]), 'blue', { marks: true }), hl(lim, `limite ΔG/(1−C′) = ${f(lim, 1)}`, 'red')] },
            { ser: [fn('IS₀', Y => isI(A0, p.ir, p.c, Y), 50, 150, 'gray', { d: true }), fn('IS₁ (G ↑)', Y => isI(A1, p.ir, p.c, Y), 50, 150, 'blue'), hl(2, 'LM cible de taux', 'green'), fn('LM cible de masse', Y => lmI(40, 0, Y), 50, 150, 'red')], dots: [dot(100, 2, 'E₀', 'gray', { g: false }), dot(Yr, 2, 'cible de taux', 'green', { gx: '' }), dot(Ym, im, 'cible de masse', 'red', { gx: '' })] }
          ],
          result: `ΔG = ${p.dG} ⇒ Σ des tours → <b>${f(lim, 1)}</b> (multiplicateur 1/(1−C′) = ${f(1 / (1 - p.c), 2)}). Dans IS/LM : cible de taux ⇒ ΔY = <b>${f(Yr - 100, 1)}</b> (i inchangé) ; cible de masse ⇒ ΔY = <b>${f(Ym - 100, 1)}</b> (multiplicateur ${f(mm, 2)}) et i monte de <b>${f(im - 2, 2)}</b> point : éviction partielle de l’investissement.`
        };
      }
    },

    shock_policy: {
      title: 'Quel instrument face aux chocs ? Quatre scénarios',
      desc: 'E₀ = avant le choc, E₁ = après le choc sans intervention, E₂ = après intervention. Choc v + politique de taux : rien à faire. Choc v + politique de masse : récession, il faut injecter dv. Choc −u : il faut baisser le taux de du/I′ (et fournir la monnaie correspondante).',
      axes: [{ x: [50, 150], y: [-2, 9], xl: 'Demande agrégée Y^d', yl: 'Taux i (%)', xn: 'Y', fy: 0 }],
      controls: [{ k: 'sc', l: 'Scénario', o: [[1, '1 : choc +v, politique de taux'], [2, '2 : choc +v, politique de masse'], [3, '3 : choc −u, politique de taux'], [4, '4 : choc −u, politique de masse']], v: 2 }, ['z', 'Taille du choc (u ou v)', 0, 14, 8, 1, ''], { k: 'iv', l: 'La banque centrale intervient', t: true, v: 1 }],
      calc: p => {
        const c = 0.6, ir = 4, A0 = Aof({ ...base, c, ir }), sc = p.sc, rate = sc === 1 || sc === 3, u = sc >= 3 ? p.z : 0, v = sc <= 2 ? p.z : 0, A1 = A0 - u;
        let Y1, i1, lm1, E2 = null, lm2 = null;
        if (rate) { i1 = 2; Y1 = Yrate(A1, ir, c, 2); lm1 = hl(2, 'LM (taux fixé)', 'red', { d: false }); if (sc === 3 && p.iv) { const i2 = 2 - u / ir; E2 = { Y: 100, i: i2 }; lm2 = hl(i2, 'LM₂ (nouveau i*)', 'purple', { d: true }); } }
        else { Y1 = Ymass(A1, ir, c, 40, v); i1 = lmI(40, v, Y1); lm1 = fn('LM₁', Y => lmI(40, v, Y), 50, 150, 'red'); if (p.iv) { if (sc === 2) { E2 = { Y: 100, i: 2 }; lm2 = fn('LM₂ = LM₀ (injection dM = dv)', Y => lmI(40 + v, v, Y), 50, 150, 'purple', { d: true }); } else { const i2 = 2 - u / ir, M2 = LY * 100 - LI * i2; E2 = { Y: 100, i: i2 }; lm2 = fn('LM₂ (injection)', Y => lmI(M2, 0, Y), 50, 150, 'purple', { d: true }); } } }
        const txt = { 1: `Un choc +v ne déplace pas LM₀ : la banque centrale fournit automatiquement la monnaie demandée (dM/P = dv = ${p.z}, endogène). <b>E₁ = E₀ : pas besoin d’intervenir.</b>`, 2: `Le choc +v (demande de liquidité ↑) déplace LM vers la gauche : <b>Y₁ = ${f(Y1, 1)}</b>, i₁ = ${f(i1, 2)} %. ${p.iv ? 'Injection dM/P = dv = ' + p.z + ' ⇒ LM₂ = LM₀ : retour en E₀. Il faut mesurer précisément v.' : ''}`, 3: `Choc −u avec taux fixé : IS₁ à gauche, forte contraction : <b>Y₁ = ${f(Y1, 1)}</b> (multiplicateur 1/(1−C′) = 2,5). ${p.iv ? 'Intervention : di = du/I′ = −' + f(u / ir, 2) + ' point ⇒ retour en Y₀ (monnaie fournie : dM/P = L′_i·di = ' + f(LI * u / ir, 1) + ').' : ''}`, 4: `Choc −u avec cible de masse : IS₁ à gauche, mais le taux baisse tout seul (de 2 à ${f(i1, 2)} %) et amortit le choc : <b>Y₁ = ${f(Y1, 1)}</b>. ${p.iv ? 'Intervention : +dM pour ramener i à ' + f(2 - u / ir, 2) + ' % et Y à 100.' : ''}` }[sc];
        return {
          panels: [{ ser: [fn('IS₀', Y => isI(A0, ir, c, Y), 50, 150, 'gray', { d: true }), rate ? hl(2, 'LM₀ (i* = 2)', 'gray', { d: true }) : fn('LM₀ (M* = 40)', Y => lmI(40, 0, Y), 50, 150, 'gray', { d: true }), fn('IS₁', Y => isI(A1, ir, c, Y), 50, 150, 'blue'), lm1, ...(lm2 ? [lm2] : [])], dots: [dot(100, 2, 'E₀', 'gray', { g: false }), dot(Y1, i1, 'E₁', 'orange', { gx: 'Y₁', gy: 'i₁' }), ...(E2 ? [dot(E2.Y, E2.i, 'E₂', 'green', { g: false })] : [])] }],
          result: txt + ` <br><span style="opacity:.8">Règle pratique : si la volatilité de v domine (cas normal), la politique de taux est plus simple ; si c’est celle de u, la politique de masse stabilise mieux.</span>`
        };
      }
    },

    taylor: {
      title: 'Règle de Taylor : i* = (r* + π^a − Δ) + θ (π − π*)',
      desc: 'Quand l’inflation dépasse la cible, la banque centrale relève son taux ; le taux réel de long terme vaut alors r* + θ (π − π*). Principe de Taylor : θ > 0 pour que le taux réel monte quand π monte.',
      axes: [
        { x: [-2, 8], y: [-12, 20], xl: 'Inflation π (%)', yl: 'Taux directeur i* (%)', xn: 'π', fy: 0, t: 'Taux directeur i*' },
        { x: [-2, 8], y: [-10, 16], xl: 'Inflation π (%)', yl: 'Taux réel de long terme r_LT (%)', xn: 'π', fy: 0, t: 'Taux réel r_LT = r* + θ(π − π*)' }
      ],
      controls: [['rs', 'Taux naturel r*', 0, 4, 2, 0.25, ' %'], ['pa', 'Inflation anticipée π^a', 0, 4, 2, 0.25, ' %'], ['D', 'Prime Δ', 0, 2, 1, 0.25, ' %'], ['th', 'Réactivité θ', 0.25, 1.5, 0.5, 0.25, ''], ['ps', 'Cible π*', 1, 4, 2, 0.25, ' %'], ['p', 'Inflation observée π', -1, 8, 4, 0.5, ' %']],
      calc: p => {
        const i = pi => p.rs + p.pa - p.D + p.th * (pi - p.ps), rr = pi => p.rs + p.th * (pi - p.ps);
        return {
          panels: [
            { ser: [fn('i*(π)', i, -2, 8, 'blue'), fn('θ = 0 (pas de réaction)', () => p.rs + p.pa - p.D, -2, 8, 'gray', { d: true }), vl(p.ps, 'cible π*', 'green', { d: true })], dots: [dot(p.p, i(p.p), `i* = ${f(i(p.p), 2)}`, 'orange', { gx: 'π' })] },
            { ser: [fn('r_LT(π)', rr, -2, 8, 'teal'), hl(p.rs, 'r*', 'gray'), vl(p.ps, '', 'green', { d: true })], dots: [dot(p.p, rr(p.p), `r = ${f(rr(p.p), 2)}`, 'orange', { gx: 'π' })] }
          ],
          result: `i* = (${f(p.rs, 2)} + ${f(p.pa, 2)} − ${f(p.D, 2)}) + ${f(p.th, 2)} × (${f(p.p, 2)} − ${f(p.ps, 2)}) = <b>${f(i(p.p), 2)} %</b>. Taux réel de long terme = <b>${f(rr(p.p), 2)} %</b> ${p.p > p.ps ? '&gt; r* : la banque centrale freine la demande pour ramener π vers la cible' : p.p < p.ps ? '&lt; r* : elle stimule la demande' : '= r* : politique neutre'}. ↑ θ ⇒ réaction plus forte.`
        };
      }
    },

    da_curve: {
      title: 'La courbe de demande agrégée DA : Y^d = DA(π ; G, T, r*, π*)',
      desc: 'IS + règle de Taylor : quand π monte, la BC relève i*, le taux réel monte, C et I baissent : DA est décroissante. Pente : dY/dπ = θ (C′_π + I′_π)/(1 − C′_Y − I′_y). G ↑, T ↓, r* ↓ ou π* ↑ déplacent DA vers la droite.',
      axes: [{ x: [50, 150], y: [-4, 10], xl: 'Demande agrégée Y^d', yl: 'Inflation π (%)', xn: 'Y', fy: 0 }],
      controls: [['th', 'Réactivité de la banque centrale θ', 0.5, 1.5, 0.5, 0.25, ''], ['den', 'Dénominateur 1 − C′_Y − I′_y (1/multiplicateur)', 0.2, 0.6, 0.2, 0.05, ''], ['dG', 'Variation de G', -6, 6, 0, 1, ''], ['dT', 'Variation de T', -6, 6, 0, 1, ''], ['dr', 'Variation de r* (points)', -1, 1, 0, 0.25, ''], ['dp', 'Variation de π* (points)', -1, 1, 0, 0.25, '']],
      calc: p => {
        const k = 4, mu = 1 / p.den, slope = -mu * k * p.th, shift = mu * (p.dG - 0.6 * p.dT - k * p.dr + k * p.th * p.dp);
        const DAi = (Y, sh) => 2 + (100 + sh - Y) / (mu * k * p.th), pi1 = DAi(100, shift);
        return {
          panels: [{ ser: [fn('DA₀', Y => DAi(Y, 0), 50, 150, 'gray', { d: true }), fn('DA (après les changements)', Y => DAi(Y, shift), 50, 150, 'blue')], dots: [dot(100, 2, 'π = π* = 2', 'gray', { g: false }), ...(pi1 > -3.8 && pi1 < 9.8 ? [dot(100, pi1, `DA(100) : π = ${f(pi1, 2)}`, 'orange', { gy: '' })] : [])], arrows: Math.abs(shift) > 0.5 ? [ar(100, 8.2, Math.max(52, Math.min(148, 100 + shift)), 8.2, 'purple', { l: 'DA se déplace' })] : [] }],
          result: `Pente dY/dπ = θ × (C′_π + I′_π)/(1 − C′_Y − I′_y) = ${f(p.th, 2)} × (−${k})/${f(p.den, 2)} = <b>${f(slope, 1)}</b> unités de Y par point d’inflation. Déplacement horizontal de DA : <b>${shift >= 0 ? '+' : ''}${f(shift, 1)}</b> ${shift > 0 ? '(vers la droite)' : shift < 0 ? '(vers la gauche)' : ''}. ↑ θ ou ↑ |C′_π + I′_π| ou ↑ multiplicateur ⇒ DA plus plate (plus sensible à π).`
        };
      }
    }
  });
})();
