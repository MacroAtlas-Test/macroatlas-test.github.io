/* Graphiques du chapitre 3 : modèle de Solow (capital physique) et modèle de Lucas (capital humain). */
(() => {
  'use strict';
  const G = window.GraphLab, H = G.h;
  const f = H.fmt, fn = H.fn, dot = H.dot, vl = H.vl, hl = H.hl, ar = H.arrow, pts = H.pts;

  /* ---------- outils Solow ---------- */
  const Q = p => ({ a: p.a ?? 0.33, d: p.d ?? 0.06, n: p.n ?? 0.01, g: p.g ?? 0.02 });
  const kstar = (s, q) => Math.pow(s / (q.n + q.g + q.d), 1 / (1 - q.a));
  const step = (k, s, q) => ((1 - q.d) * k + s * Math.pow(k, q.a)) / ((1 + q.n) * (1 + q.g));
  const lg = x => Math.log(x);
  /* simulation : k0, fonction d'épargne s(t), horizon T, choc de capital {t0, share} éventuel */
  const sim = (k0, sf, q, T, shock) => {
    const K = [k0], S = [];
    for (let t = 0; t < T; t++) {
      let k = K[t];
      if (shock && t === shock.t0) k *= 1 - shock.share;
      if (shock && t === shock.t0) K[t] = k;
      K.push(step(k, sf(t), q));
    }
    const k = K, y = k.map(v => Math.pow(v, q.a));
    const ly = k.map((v, t) => t * lg(1 + q.g) + q.a * lg(v));
    const gy = k.slice(0, T).map((v, t) => (1 + q.g) * Math.pow(k[t + 1] / v, q.a) - 1);
    return { k, y, ly, gy };
  };
  const T0 = 60;
  const path = (arr, off = 0) => arr.map((v, i) => [i + off, v]);

  /* contrôles réutilisables */
  const cA = ['a', 'Part du capital α', 0.25, 0.4, 0.33, 0.01, ''];
  const cS = ['s', 'Taux d’épargne s', 0.1, 0.3, 0.2, 0.01, ''];
  const cN = ['n', 'Croissance de la population n', 0, 0.03, 0.01, 0.005, ''];
  const cG = ['g', 'Croissance technologique g', 0, 0.03, 0.02, 0.005, ''];
  const cD = ['d', 'Dépréciation δ', 0.06, 0.12, 0.06, 0.01, ''];
  const cK = ['kr', 'Capital initial k̃₀ / k̃*', 0.1, 2, 0.4, 0.05, ''];
  const ax = (o = {}) => Object.assign({ x: [0, T0], xl: 'Années', xn: 't', fy: 1 }, o);

  G.register({
    /* 3.1.4 */
    solow_production: {
      title: 'Fonction de production Y = K^α (A L)^(1−α) et rémunération des facteurs',
      desc: 'Rendements d’échelle constants, mais rendements décroissants de chaque facteur pris seul. La pente de la courbe = productivité marginale = rémunération du facteur (r = αY/K, w = (1−α)Y/L).',
      axes: [
        { x: [0, 150], y: [0, 200], xl: 'Capital K (travail effectif fixé)', yl: 'Production Y', xn: 'K', fy: 0, t: 'Y en fonction de K' },
        { x: [0, 150], y: [0, 200], xl: 'Travail effectif A·L (capital fixé)', yl: 'Production Y', xn: 'AL', fy: 0, t: 'Y en fonction de A·L' }
      ],
      controls: [['a', 'Part du capital α', 0.1, 0.7, 0.33, 0.01, ''], ['K', 'Capital K', 20, 140, 60, 5, ''], ['AL', 'Travail effectif A·L', 20, 140, 80, 5, '']],
      calc: p => {
        const Y = (K, AL) => Math.pow(K, p.a) * Math.pow(AL, 1 - p.a), y0 = Y(p.K, p.AL), mpk = p.a * y0 / p.K, mpl = (1 - p.a) * y0 / p.AL;
        return {
          panels: [
            { ser: [fn('Y(K)', K => Y(K, p.AL), 0.5, 150, 'blue'), fn('tangente (pente = αY/K = r)', K => y0 + mpk * (K - p.K), 0, 150, 'orange', { d: true })], dots: [dot(p.K, y0, 'Y', 'blue', { gx: 'K' })] },
            { ser: [fn('Y(AL)', AL => Y(p.K, AL), 0.5, 150, 'teal'), fn('tangente (pente = (1−α)Y/L = w)', AL => y0 + mpl * (AL - p.AL), 0, 150, 'orange', { d: true })], dots: [dot(p.AL, y0, 'Y', 'teal', { gx: 'AL' })] }
          ],
          result: `Y = <b>${f(y0, 1)}</b>. Rendement du capital r = αY/K = <b>${f(mpk, 3)}</b> ; salaire par unité de travail effectif w = (1−α)Y/(AL) = <b>${f(mpl, 3)}</b>. Part des revenus du capital = α = <b>${f(100 * p.a, 0)} %</b>, du travail = <b>${f(100 * (1 - p.a), 0)} %</b>. Doubler K et AL double Y (rendements d’échelle constants) ; doubler K seul multiplie Y par moins de 2.`
        };
      }
    },

    /* 3.1.5 */
    solow_decreasing: {
      title: 'Rendement décroissant du capital : y = A^(1−α) k^α',
      desc: 'À gauche : production par travailleur en fonction du capital par travailleur (concave). À droite : sa pente, la productivité marginale du capital, qui diminue quand k augmente.',
      axes: [
        { x: [0, 20], y: [0, 8], xl: 'Capital par travailleur k', yl: 'Production par travailleur y', xn: 'k', fy: 0, t: 'Production par tête' },
        { x: [0, 20], y: [0, 1.5], xl: 'Capital par travailleur k', yl: 'Productivité marginale du capital', xn: 'k', fy: 2, t: 'Productivité marginale du capital' }
      ],
      controls: [['a', 'Part du capital α', 0.2, 0.6, 0.33, 0.01, ''], ['A', 'Technologie A', 0.5, 2, 1, 0.1, ''], ['k', 'Capital par tête k', 1, 19, 4, 1, '']],
      calc: p => {
        const y = k => Math.pow(p.A, 1 - p.a) * Math.pow(k, p.a), m = k => p.a * Math.pow(p.A, 1 - p.a) * Math.pow(k, p.a - 1), k2 = p.k + 1;
        return {
          panels: [
            { ser: [fn('y = A^(1−α) k^α', y, 0.05, 20, 'blue'), fn('pente en k', k => y(p.k) + m(p.k) * (k - p.k), Math.max(0, p.k - 4), Math.min(20, p.k + 4), 'orange', { d: true })], dots: [dot(p.k, y(p.k), 'y', 'blue', { gx: 'k' })] },
            { ser: [fn('PMK = α A^(1−α) k^(α−1)', m, 0.3, 20, 'orange')], dots: [dot(p.k, m(p.k), 'PMK', 'orange', { gx: 'k' })] }
          ],
          result: `Au point k = ${p.k} : y = <b>${f(y(p.k), 2)}</b> et PMK = <b>${f(m(p.k), 3)}</b>. Gagner une unité de capital en plus augmente y de <b>${f(y(k2) - y(p.k), 3)}</b> ; à k = ${p.k + 8} l’effet ne serait que de <b>${f(y(p.k + 9) - y(p.k + 8), 3)}</b> : rendements décroissants. ↑ A relève les deux courbes.`
        };
      }
    },

    /* 3.1.6 / 3.1.7 */
    solow_exogenous: {
      title: 'Population et technologie exogènes ; capital intensif k̃ = K/(AL)',
      desc: 'L_t croît au taux n, A_t au taux g : le travail effectif A·L croît à environ n + g. Le capital K s’accumule : K_{t+1} = (1−δ)K_t + sY_t. Le ratio k̃ = K/(AL) converge vers k̃*.',
      axes: [
        { x: [0, 60], y: [0, 22], xl: 'Années', yl: 'Indice (début = 1)', xn: 't', fy: 0, t: 'Population, technologie, travail effectif' },
        { x: [0, 60], y: [0, 25], xl: 'Années', yl: 'Capital par unité de travail effectif', xn: 't', fy: 1, t: 'Capital intensif k̃_t' }
      ],
      controls: [cN, cG, cS, cD, cA],
      calc: p => {
        const q = Q(p), L = t => Math.pow(1 + q.n, t), A = t => Math.pow(1 + q.g, t), ks = kstar(p.s, q), r = sim(0.3, () => p.s, q, 60);
        return {
          panels: [
            { ser: [fn('L_t (croît à n)', L, 0, 60, 'orange'), fn('A_t (croît à g)', A, 0, 60, 'teal'), fn('A_t L_t (≈ n + g)', t => A(t) * L(t), 0, 60, 'blue')] },
            { ser: [pts('k̃_t', path(r.k), 'blue'), hl(ks, 'k̃* = (s/(n+g+δ))^(1/(1−α))', 'green')], dots: [dot(0, 0.3, 'k̃₀', 'gray', { g: false })] }
          ],
          result: `Le travail effectif A·L est multiplié par <b>${f(A(60) * L(60), 2)}</b> en 60 ans (croissance ≈ n + g = ${f(100 * (q.n + q.g), 1)} % par an). Le capital intensif k̃ converge vers <b>k̃* = ${f(ks, 2)}</b> : à long terme, K croît au même rythme que A·L.`
        };
      }
    },

    /* 3.1.8 – 3.1.10 */
    solow_phase: {
      title: 'Diagramme de phase du modèle de Solow et état stationnaire',
      desc: 'k̃* est à l’intersection de l’épargne s·k̃^α et de la droite de remplacement (n+g+δ)·k̃. À gauche, le capital s’accumule ; à droite, il diminue : l’état stationnaire est stable. L’écart entre y et s·y est la consommation.',
      axes: [
        { x: [0, 16], y: [0, 3.2], xl: 'Capital par unité de travail effectif k̃', yl: 'ỹ, épargne, remplacement', xn: 'k̃', fy: 1, t: 'Diagramme de phase' },
        { x: [0, 80], y: [0, 16], xl: 'Années', yl: 'k̃_t', xn: 't', fy: 0, t: 'Convergence vers k̃*' }
      ],
      controls: [cA, cS, cN, cG, cD, cK],
      calc: p => {
        const q = Q(p), ks = kstar(p.s, q), k0 = Math.min(15.5, p.kr * ks), tot = q.n + q.g + q.d, ys = Math.pow(ks, q.a), r = sim(k0, () => p.s, q, 80), dir = k0 < ks ? 1 : -1;
        return {
          panels: [
            { ser: [fn('ỹ = k̃^α', k => Math.pow(k, q.a), 0, 16, 'orange'), fn('épargne s·k̃^α', k => p.s * Math.pow(k, q.a), 0, 16, 'green'), fn('remplacement (n+g+δ)·k̃', k => tot * k, 0, 16, 'blue')],
              dots: [dot(ks, ys, 'ỹ*', 'orange', { gx: 'k̃*', gy: 'ỹ*' }), dot(ks, p.s * ys, 'épargne = remplacement', 'green', { g: false }), dot(k0, Math.pow(k0, q.a), 'départ', 'purple', { gx: 'k̃₀' })],
              arrows: Math.abs(k0 - ks) > 0.3 ? [ar(k0, 0.12, k0 + dir * Math.min(1.8, Math.abs(ks - k0) * 0.7), 0.12, 'purple')] : [] },
            { ser: [pts('k̃_t', path(r.k), 'blue'), hl(ks, 'k̃*', 'green')] }
          ],
          result: `k̃* = (s/(n+g+δ))^(1/(1−α)) = <b>${f(ks, 2)}</b> ; ỹ* = <b>${f(ys, 2)}</b> ; consommation c̃* = (1−s)ỹ* = <b>${f((1 - p.s) * ys, 2)}</b>. ${k0 < ks ? 'On part à gauche de k̃* : épargne &gt; remplacement ⇒ k̃ augmente.' : k0 > ks ? 'On part à droite de k̃* : épargne &lt; remplacement ⇒ k̃ diminue.' : 'On part de l’état stationnaire : rien ne bouge.'} ↑ s relève la courbe verte, ↑ (n+g+δ) rend la droite bleue plus pentue.`
        };
      }
    },

    /* 3.1.11 */
    solow_sce: {
      title: 'Sentier de croissance équilibrée (SCE)',
      desc: 'À l’état stationnaire, y, k et c par tête croissent tous au taux g (droites parallèles en log) ; les variables agrégées Y, K, C au taux g + n ; r est constant et le salaire w croît à g.',
      axes: [
        { x: [0, 60], y: [-1.5, 4], xl: 'Années', yl: 'Logarithme (variables par tête)', xn: 't', fy: 1, t: 'Par tête : pente g' },
        { x: [0, 60], y: [-3, 4.5], xl: 'Années', yl: 'Logarithme', xn: 't', fy: 1, t: 'Agrégats Y, K, C : pente g + n ; r constant ; w : pente g' }
      ],
      controls: [cS, cN, cG, cA],
      calc: p => {
        const q = Q(p), ks = kstar(p.s, q), ys = Math.pow(ks, q.a), cs = (1 - p.s) * ys, A = t => t * lg(1 + q.g), Lg = t => t * lg(1 + q.n), r = q.a * ys / ks;
        return {
          panels: [
            { ser: [fn('ln y_t', t => A(t) + lg(ys), 0, 60, 'orange'), fn('ln k_t', t => A(t) + lg(ks), 0, 60, 'blue'), fn('ln c_t', t => A(t) + lg(cs), 0, 60, 'green')] },
            { ser: [fn('ln Y_t', t => A(t) + Lg(t) + lg(ys), 0, 60, 'orange'), fn('ln K_t', t => A(t) + Lg(t) + lg(ks), 0, 60, 'blue'), fn('ln C_t', t => A(t) + Lg(t) + lg(cs), 0, 60, 'green'), fn('ln w_t', t => A(t) + lg((1 - q.a) * ys), 0, 60, 'purple', { d: true }), hl(lg(r), 'ln r (constant)', 'red')] }
          ],
          result: `Sur le SCE : <b>g_y = g_k = g_c = g = ${f(100 * q.g, 1)} %</b> ; <b>g_Y = g_K = g_C = g + n ≈ ${f(100 * (q.g + q.n), 1)} %</b>. Le rendement du capital r = αY/K = <b>${f(r, 3)}</b> est constant, le salaire w croît à g. Une hausse de s ou une baisse de n change le niveau des droites, pas leur pente.`
        };
      }
    },

    /* 3.1.12 */
    solow_golden: {
      title: 'Règle d’or : le taux d’épargne qui maximise la consommation à long terme',
      desc: 'c̃*(s) = (1−s)·(s/(n+g+δ))^(α/(1−α)) est maximale pour s = α. En dessous de α on peut gagner à épargner plus ; au-dessus, on épargne trop (sur-accumulation).',
      axes: [
        { x: [0, 0.75], y: [0, 2], xl: 'Taux d’épargne s', yl: 'Consommation de long terme c̃*', xn: 's', fy: 2, t: 'Consommation c̃* selon s' },
        { x: [0, 0.75], y: [0, 30], xl: 'Taux d’épargne s', yl: 'Capital de long terme k̃*', xn: 's', fy: 2, t: 'Capital k̃* selon s' }
      ],
      controls: [['a', 'Part du capital α', 0.2, 0.4, 0.33, 0.01, ''], ['s', 'Taux d’épargne s', 0.05, 0.7, 0.2, 0.01, ''], ['d', 'n + g + δ', 0.1, 0.15, 0.1, 0.01, '']],
      calc: p => {
        const cs = s => (1 - s) * Math.pow(s / p.d, p.a / (1 - p.a)), kS = s => Math.pow(s / p.d, 1 / (1 - p.a)), c0 = cs(p.s), cmax = cs(p.a), over = p.s > p.a + 0.005, under = p.s < p.a - 0.005;
        return {
          panels: [
            { ser: [fn('c̃*(s)', cs, 0.005, 0.75, 'green'), vl(p.a, 's^OR = α', 'red', { d: true })], dots: [dot(p.a, cmax, 'Règle d’or', 'red', { gx: 'α' }), dot(p.s, c0, 'Votre s', 'blue', { gx: 's' })] },
            { ser: [fn('k̃*(s)', kS, 0.005, 0.75, 'blue'), vl(p.a, '', 'red', { d: true })], dots: [dot(p.a, kS(p.a), 'k̃ règle d’or', 'red', { g: false }), dot(p.s, kS(p.s), '', 'blue', { gx: 's', g: false })] }
          ],
          result: `s = <b>${f(p.s, 2)}</b> ⇒ c̃* = <b>${f(c0, 3)}</b> ; règle d’or s^OR = α = <b>${f(p.a, 2)}</b> ⇒ c̃^OR = <b>${f(cmax, 3)}</b>. ${over ? '<b>Sur-épargne</b> : s &gt; α, on pourrait consommer plus à long terme en épargnant moins.' : under ? 's &lt; α : épargner davantage augmenterait la consommation de long terme (mais coûte de la consommation pendant la transition).' : 'Vous êtes sur la règle d’or.'}`
        };
      }
    },

    /* 3.1.13 */
    solow_transition: {
      title: 'Hors SCE : PIB/tête = tendance (SCE) × ajustement transitoire',
      desc: 'y_t = y*_t × (k̃_t/k̃*)^α. Si le capital de départ est trop bas, le pays croît plus vite que g pendant la transition, puis rejoint le SCE.',
      axes: [
        ax({ y: [-1, 3], yl: 'log du PIB par tête', t: 'Niveau : log y_t et SCE' }),
        ax({ y: [-0.03, 0.16], yl: 'Taux de croissance de y', fy: 3, t: 'Croissance g_y = g + α g_k̃' })
      ],
      controls: [cK, cS, cG, cA],
      calc: p => {
        const q = Q(p), ks = kstar(p.s, q), k0 = p.kr * ks, r = sim(k0, () => p.s, q, T0), sce = t => t * lg(1 + q.g) + q.a * lg(ks);
        return {
          panels: [
            { ser: [fn('SCE : ln y*_t', sce, 0, T0, 'green', { d: true }), pts('ln y_t (réel)', path(r.ly), 'blue')], dots: [dot(0, r.ly[0], 'départ', 'purple', { g: false })] },
            { ser: [pts('g_y,t', path(r.gy), 'blue'), hl(q.g, 'g (SCE)', 'green')], dots: [dot(0, r.gy[0], '', 'purple', { g: false })] }
          ],
          result: `Départ à <b>${f(100 * p.kr, 0)} %</b> de k̃*. Croissance initiale <b>${f(100 * r.gy[0], 2)} %</b> par an (SCE : ${f(100 * q.g, 1)} %). ${p.kr < 1 ? 'Pays pauvre en capital : croissance supérieure à g (rattrapage), qui diminue peu à peu.' : p.kr > 1 ? 'Capital en excès : croissance inférieure à g.' : 'Sur le SCE : g_y = g.'} Écart de niveau avec le SCE : α·ln(k̃₀/k̃*) = <b>${f(q.a * lg(p.kr), 3)}</b>.`
        };
      }
    },

    /* 3.1.14 */
    solow_gk: {
      title: 'Taux de croissance du capital intensif g_k̃ : décroissant en k̃',
      desc: 'g_k̃ = (s·k̃^(α−1) − (n+g+δ)) / ((1+n)(1+g)). Il est grand quand k̃ est petit, nul en k̃*, négatif au-delà : la composante transitoire disparaît.',
      axes: [
        { x: [0, 16], y: [-0.1, 0.8], xl: 'Capital intensif k̃', yl: 'g_k̃', xn: 'k̃', fy: 2, t: 'g_k̃ en fonction de k̃' },
        { x: [0, 60], y: [-0.1, 0.8], xl: 'Années', yl: 'g_k̃,t', xn: 't', fy: 2, t: 'g_k̃ au cours du temps' }
      ],
      controls: [cS, cN, cG, cD, cA, cK],
      calc: p => {
        const q = Q(p), ks = kstar(p.s, q), tot = q.n + q.g + q.d, gk = k => (p.s * Math.pow(k, q.a - 1) - tot) / ((1 + q.n) * (1 + q.g)), k0 = Math.min(15.5, p.kr * ks), r = sim(k0, () => p.s, q, 60), gks = r.k.slice(0, 60).map((v, i) => (r.k[i + 1] - v) / v);
        return {
          panels: [
            { ser: [fn('g_k̃(k̃)', gk, 0.3, 16, 'blue'), hl(0, '', 'gray', { d: false })], dots: [dot(ks, 0, 'k̃*', 'green', { g: false }), dot(k0, gk(k0), 'départ', 'purple', { gx: 'k̃₀' })] },
            { ser: [pts('g_k̃,t', path(gks), 'blue'), hl(0, '', 'gray', { d: false })] }
          ],
          result: `Au départ : g_k̃ = <b>${f(100 * gk(k0), 2)} %</b> ; en k̃* = ${f(ks, 2)} : <b>0</b>. Plus le capital est rare, plus il croît vite (rendements décroissants). Ensuite g_y = g + α·g_k̃ : croissance du PIB/tête = croissance de long terme + composante transitoire.`
        };
      }
    },

    /* 3.1.15 / 3.1.16 */
    solow_convergence: {
      title: 'Convergence vers le SCE : deux pays, même technologie',
      desc: 'Même fonction de production, même g. Si les deux pays ont le même s, les droites finissent par se confondre (convergence absolue). S’ils ont des s différents, chacun converge vers son propre SCE (convergence conditionnelle).',
      axes: [
        ax({ y: [-1, 3], yl: 'log du PIB par tête', t: 'Niveau (log)' }),
        ax({ y: [0, 0.12], yl: 'Taux de croissance de y', fy: 3, t: 'Croissance g_y' })
      ],
      controls: [['sB', 'Taux d’épargne du pays B (A : 0,20)', 0.1, 0.3, 0.2, 0.01, ''], ['kA', 'Capital initial pays A (relatif à son k̃*)', 0.1, 1.5, 0.3, 0.05, ''], ['kB', 'Capital initial pays B (relatif à son k̃*)', 0.1, 1.5, 1, 0.05, ''], cG],
      calc: p => {
        const q = Q(p), kA = kstar(0.2, q), kB = kstar(p.sB, q), rA = sim(p.kA * kA, () => 0.2, q, T0), rB = sim(p.kB * kB, () => p.sB, q, T0);
        const gap0 = rA.ly[0] - rB.ly[0], gap1 = rA.ly[T0] - rB.ly[T0];
        return {
          panels: [
            { ser: [pts('Pays A', path(rA.ly), 'blue'), pts('Pays B', path(rB.ly), 'orange'), fn('SCE de A', t => t * lg(1 + q.g) + q.a * lg(kA), 0, T0, 'blue', { d: true }), fn('SCE de B', t => t * lg(1 + q.g) + q.a * lg(kB), 0, T0, 'orange', { d: true })] },
            { ser: [pts('g_y pays A', path(rA.gy), 'blue'), pts('g_y pays B', path(rB.gy), 'orange'), hl(q.g, 'g', 'gray')] }
          ],
          result: `Écart A−B en log : <b>${f(gap0, 2)}</b> au départ, <b>${f(gap1, 2)}</b> après ${T0} ans. ${Math.abs(p.sB - 0.2) < 0.005 ? 'Même s : les SCE sont confondus, l’écart tend vers 0 (<b>convergence absolue</b>).' : 'Des s différents : les SCE sont parallèles mais à des niveaux différents, l’écart tend vers une constante non nulle (<b>convergence conditionnelle</b>).'} Le pays le plus loin de son SCE croît le plus vite.`
        };
      }
    },

    /* 3.1.17 */
    solow_war: {
      title: 'Destruction de capital (guerre) puis rattrapage',
      desc: 'À t = 10, une part du capital est détruite. k̃ chute, le PIB/tête chute, puis la croissance est supérieure à g jusqu’au retour sur le SCE (la population et la technologie, elles, restent intactes).',
      axes: [
        ax({ y: [-1, 3], yl: 'log du PIB par tête', t: 'Niveau (log)' }),
        ax({ y: [-0.3, 0.15], yl: 'Taux de croissance de y', fy: 2, t: 'Croissance g_y' })
      ],
      controls: [['sh', 'Part du capital détruite', 0, 0.8, 0.5, 0.05, ''], cS, cG],
      calc: p => {
        const q = Q(p), ks = kstar(p.s, q), shock = { t0: 10, share: p.sh }, r = sim(ks, () => p.s, q, T0, shock), c = sim(ks, () => p.s, q, T0), g = r.gy.map((v, t) => t === 10 ? (1 + q.g) * Math.pow(r.k[11] / (r.k[10]), q.a) - 1 : v);
        const lost = Math.min(...r.ly.slice(10).map((v, i) => v - c.ly[i + 10]));
        const rec = r.ly.findIndex((v, t) => t > 10 && c.ly[t] - v < 0.1 * (c.ly[10] - r.ly[10]));
        return {
          panels: [
            { ser: [pts('Sans guerre (SCE)', path(c.ly), 'green', { d: true }), pts('Avec destruction', path(r.ly), 'blue')], dots: [dot(10, r.ly[10], '', 'red', { g: false })] },
            { ser: [pts('g_y', path(g), 'blue'), hl(q.g, 'g', 'gray')] }
          ],
          result: `Une destruction de <b>${f(100 * p.sh, 0)} %</b> du capital fait baisser le PIB/tête de <b>${f(100 * (1 - Math.exp(lost)), 0)} %</b> (α·ln(1 − part)). Ensuite, croissance supérieure à g : ${rec > 0 ? `90 % de l’écart est comblé après <b>${rec - 10} ans</b>` : 'le rattrapage est encore en cours à la fin'}. Exemples historiques : Allemagne et Japon après 1945.`
        };
      }
    },

    /* 3.1.18 */
    solow_s_level: {
      title: 'Effet d’une hausse de s sur le NIVEAU du PIB/tête',
      desc: 'À t = 10, s passe à s′ > s. La courbe d’épargne monte, k̃* augmente, et le SCE se décale vers le haut de α/(1−α)·ln(s′/s) en log : effet sur le niveau, pas sur la pente.',
      axes: [
        { x: [0, 16], y: [0, 3.2], xl: 'Capital intensif k̃', yl: 'ỹ, épargne, remplacement', xn: 'k̃', fy: 1, t: 'Diagramme de phase' },
        ax({ y: [-1, 3], yl: 'log du PIB par tête', t: 'log y_t : décalage du niveau' })
      ],
      controls: [['s1', 'Nouveau taux d’épargne s′ (avant : 0,15)', 0.15, 0.3, 0.25, 0.01, ''], cA, cN, cG, cD],
      calc: p => {
        const q = Q(p), s0 = 0.15, k0 = kstar(s0, q), k1 = kstar(p.s1, q), tot = q.n + q.g + q.d, r = sim(k0, t => (t >= 10 ? p.s1 : s0), q, T0), c = sim(k0, () => s0, q, T0), d = q.a / (1 - q.a) * lg(p.s1 / s0);
        return {
          panels: [
            { ser: [fn('ỹ = k̃^α', k => Math.pow(k, q.a), 0, 16, 'orange'), fn('s·k̃^α (avant)', k => s0 * Math.pow(k, q.a), 0, 16, 'gray', { d: true }), fn('s′·k̃^α (après)', k => p.s1 * Math.pow(k, q.a), 0, 16, 'green'), fn('(n+g+δ)·k̃', k => tot * k, 0, 16, 'blue')], dots: [dot(k0, tot * k0, 'E₀', 'gray', { gx: 'k̃*₀' }), dot(k1, tot * k1, 'E₁', 'green', { gx: 'k̃*₁' })], arrows: [ar(k0 + 0.2, 0.1, k1 - 0.2, 0.1, 'purple')] },
            { ser: [pts('Avant (s)', path(c.ly), 'gray', { d: true }), pts('Avec s′ à partir de t = 10', path(r.ly), 'green')], dots: [dot(10, r.ly[10], '', 'red', { g: false })] }
          ],
          result: `k̃* passe de <b>${f(k0, 2)}</b> à <b>${f(k1, 2)}</b> ; ỹ* de ${f(Math.pow(k0, q.a), 2)} à <b>${f(Math.pow(k1, q.a), 2)}</b>. À long terme le niveau de y est <b>${f(100 * (Math.exp(d) - 1), 1)} % plus haut</b> (log y₁* − log y₀* = α/(1−α)·[log s′ − log s] = ${f(d, 3)}) ; la croissance de long terme reste g.`
        };
      }
    },

    /* 3.1.19 */
    solow_s_growth: {
      title: 'Effet d’une hausse de s sur la CROISSANCE : transitoire seulement',
      desc: 'Après la hausse de s (t = 10), g_y dépasse temporairement g (g_k̃ > 0), puis revient à g. Aucun effet durable sur le taux de croissance.',
      axes: [
        ax({ y: [-1, 3], yl: 'log du PIB par tête', t: 'Niveau (log)' }),
        ax({ y: [0, 0.08], yl: 'Taux de croissance de y', fy: 3, t: 'Croissance g_y' })
      ],
      controls: [['s1', 'Nouveau taux d’épargne s′ (avant : 0,15)', 0.15, 0.3, 0.25, 0.01, ''], cA, cG],
      calc: p => {
        const q = Q(p), s0 = 0.15, k0 = kstar(s0, q), r = sim(k0, t => (t >= 10 ? p.s1 : s0), q, T0), mx = Math.max(...r.gy), tm = r.gy.indexOf(mx);
        return {
          panels: [
            { ser: [pts('log y_t', path(r.ly), 'blue')], dots: [dot(10, r.ly[10], '', 'red', { g: false })] },
            { ser: [pts('g_y,t', path(r.gy), 'blue'), hl(q.g, 'g', 'green')], dots: [dot(tm, mx, `max ${f(100 * mx, 2)} %`, 'red', { g: false })] }
          ],
          result: `Au moment du choc, g_y monte jusqu’à <b>${f(100 * mx, 2)} %</b> (contre g = ${f(100 * q.g, 1)} %), puis redescend vers g : g_y = g + α·g_k̃ avec g_k̃ → 0. En <b>${T0} ans</b>, la croissance moyenne n’a augmenté que de <b>${f(100 * (r.ly[T0] - r.ly[10] - 50 * lg(1 + q.g)) / 50, 3)} point</b> par an : l’effet est un décalage de niveau, pas une croissance permanente.`
        };
      }
    },

    /* 3.1.20 */
    solow_irf: {
      title: 'Fonctions d’impulsion : hausse de s sur les variables intensives',
      desc: 'k̃ et ỹ montent progressivement vers leurs nouvelles valeurs ; l’investissement ı̃ = s·ỹ saute puis monte ; la consommation c̃ = (1−s)·ỹ chute au début puis remonte (plus haut seulement si s < α).',
      axes: [
        ax({ y: [0, 4], yl: 'Capital et production intensifs', t: 'k̃_t et ỹ_t' }),
        ax({ y: [0, 1.6], yl: 'Investissement et consommation intensifs', t: 'ı̃_t et c̃_t' })
      ],
      controls: [['s1', 'Nouveau taux d’épargne s′ (avant : 0,15)', 0.15, 0.3, 0.25, 0.01, ''], cA],
      calc: p => {
        const q = Q(p), s0 = 0.15, k0 = kstar(s0, q), r = sim(k0, t => (t >= 10 ? p.s1 : s0), q, T0), sv = t => (t >= 10 ? p.s1 : s0), ii = r.y.map((v, t) => sv(t) * v), cc = r.y.map((v, t) => (1 - sv(t)) * v);
        const c0 = cc[0], cmin = Math.min(...cc), cend = cc[T0];
        return {
          panels: [
            { ser: [pts('k̃_t', path(r.k), 'blue'), pts('ỹ_t', path(r.y), 'orange')], dots: [dot(10, r.k[10], '', 'red', { g: false })] },
            { ser: [pts('ı̃_t = s ỹ_t', path(ii), 'green'), pts('c̃_t = (1−s) ỹ_t', path(cc), 'purple')] }
          ],
          result: `La consommation passe de <b>${f(c0, 3)}</b> à <b>${f(cc[10], 3)}</b> au moment du choc (on épargne plus, on consomme moins), atteint un creux de ${f(cmin, 3)}, puis converge vers <b>${f(cend, 3)}</b> : ${cend > c0 ? 'plus haut qu’avant car s′ reste inférieur à la règle d’or (α)' : 'plus bas qu’avant : s′ dépasse la règle d’or'}.`
        };
      }
    },

    /* 3.1.21 */
    solow_irf_log: {
      title: 'Fonctions d’impulsion en logarithme : variables par tête',
      desc: 'En log, y et c ont la même pente g à long terme ; après la hausse de s, leur niveau se déplace. Écart de niveau en log = α/(1−α)·[log s′ − log s] pour y, et α/(1−α)·[…] + log((1−s′)/(1−s)) pour c.',
      axes: [
        ax({ y: [-1, 3], yl: 'Logarithmes (par tête)', t: 'log y_t, log c_t, log i_t' }),
        ax({ y: [0, 0.08], yl: 'Taux de croissance', fy: 3, t: 'Croissance de y et de c' })
      ],
      controls: [['s1', 'Nouveau taux d’épargne s′ (avant : 0,15)', 0.15, 0.3, 0.25, 0.01, ''], cA, cG],
      calc: p => {
        const q = Q(p), s0 = 0.15, k0 = kstar(s0, q), sv = t => (t >= 10 ? p.s1 : s0), r = sim(k0, sv, q, T0), lc = r.ly.map((v, t) => v + lg(1 - sv(t))), li = r.ly.map((v, t) => v + lg(sv(t)));
        const gc = lc.slice(0, T0).map((v, t) => Math.exp(lc[t + 1] - v) - 1), dy = q.a / (1 - q.a) * lg(p.s1 / s0), dc = dy + lg((1 - p.s1) / (1 - s0));
        return {
          panels: [
            { ser: [pts('log y_t', path(r.ly), 'orange'), pts('log c_t', path(lc), 'purple'), pts('log i_t', path(li), 'green')], dots: [dot(10, lc[10], '', 'red', { g: false })] },
            { ser: [pts('g_y', path(r.gy), 'orange'), pts('g_c', path(gc), 'purple'), hl(q.g, 'g', 'gray')] }
          ],
          result: `Écart de long terme (log) : y <b>${dy >= 0 ? '+' : ''}${f(dy, 3)}</b>, c <b>${dc >= 0 ? '+' : ''}${f(dc, 3)}</b> (${f(100 * (Math.exp(dc) - 1), 1)} %). En log, y et c finissent parallèles à leur ancien sentier : <b>effet de niveau, pas de croissance</b>. La consommation chute à l’impact (log((1−s′)/(1−s)) = ${f(lg((1 - p.s1) / (1 - s0)), 3)}).`
        };
      }
    },

    /* 3.2 */
    solow_predictions: {
      title: 'Prédictions du modèle : y* selon l’épargne et la démographie',
      desc: 'y*_t = A_t·(β s/(n+g+δ))^(α/(1−α)). Plus d’épargne ⇒ plus riche ; plus de croissance de la population ⇒ plus pauvre (dilution du capital). β < 1 : le système bancaire n’achemine pas toute l’épargne vers l’investissement.',
      axes: [
        { x: [0, 0.5], y: [0, 5], xl: 'Taux d’épargne s', yl: 'y* / A', xn: 's', fy: 1, t: 'y* et taux d’épargne' },
        { x: [0, 0.05], y: [0, 5], xl: 'Croissance de la population n', yl: 'y* / A', xn: 'n', fy: 1, t: 'y* et croissance de la population' }
      ],
      controls: [['a', 'Part du capital α', 0.25, 0.45, 0.33, 0.01, ''], ['beta', 'Efficacité du système bancaire β', 0.5, 1, 1, 0.05, ''], ['s', 'Taux d’épargne s', 0.05, 0.5, 0.2, 0.01, ''], ['n', 'Croissance de la population n', 0, 0.05, 0.01, 0.005, '']],
      calc: p => {
        const e = p.a / (1 - p.a), yy = (s, n) => Math.pow(p.beta * s / (n + 0.02 + 0.06), e), y0 = yy(p.s, p.n);
        return {
          panels: [
            { ser: [fn('y*/A', s => yy(s, p.n), 0.005, 0.5, 'blue'), fn('y*/A (β = 1)', s => Math.pow(s / (p.n + 0.08), e), 0.005, 0.5, 'gray', { d: true })], dots: [dot(p.s, y0, 'pays', 'orange', { gx: 's' })] },
            { ser: [fn('y*/A', n => yy(p.s, n), 0, 0.05, 'teal'), fn('y*/A (β = 1)', n => Math.pow(p.s / (n + 0.08), e), 0, 0.05, 'gray', { d: true })], dots: [dot(p.n, y0, 'pays', 'orange', { gx: 'n' })] }
          ],
          result: `y*/A = <b>${f(y0, 2)}</b>. <b>Elasticité par rapport à s</b> : α/(1−α) = ${f(e, 2)} (une hausse de 10 % de s augmente y* d’environ ${f(100 * (Math.pow(1.1, e) - 1), 1)} %). Prédiction testée : les pays qui épargnent plus et ont une natalité plus faible ont, en moyenne, un revenu par tête plus élevé.`
        };
      }
    },

    /* ---------- Lucas ---------- */
    lucas_education: {
      title: 'Le secteur de l’éducation : H_{t+1} = (1 − δ_H) H_t + u H_t',
      desc: 'Une part u du temps (ou des ressources) est consacrée à la formation. Le capital humain croît au taux g_H = u − δ_H (constant) : c’est ce qui engendre une croissance durable.',
      axes: [
        { x: [0, 0.1], y: [-0.05, 0.1], xl: 'Effort de formation u', yl: 'Croissance du capital humain g_H', xn: 'u', fy: 2, t: 'g_H = u − δ_H' },
        { x: [0, 50], y: [0, 50], xl: 'Années', yl: 'Capital humain H_t (H₀ = 1)', xn: 't', fy: 0, t: 'Capital humain au cours du temps' }
      ],
      controls: [['u', 'Effort de formation u', 0, 0.08, 0.04, 0.005, ''], ['dh', 'Dépréciation du capital humain δ_H', 0, 0.04, 0.01, 0.005, '']],
      calc: p => {
        const gH = p.u - p.dh, H_ = t => Math.pow(1 + gH, t);
        return {
          panels: [
            { ser: [fn('g_H = u − δ_H', u => u - p.dh, 0, 0.1, 'blue'), hl(0, '', 'gray', { d: false })], dots: [dot(p.u, gH, 'g_H', 'orange', { gx: 'u' })] },
            { ser: [fn('H_t', H_, 0, 50, 'teal')], dots: [dot(50, H_(50), `×${f(H_(50), 1)}`, 'teal', { g: false })] }
          ],
          result: `g_H = u − δ_H = <b>${f(100 * gH, 1)} %</b> par an : en 50 ans, H est multiplié par <b>${f(H_(50), 1)}</b>. Si u = δ_H, le capital humain stagne (on ne fait que remplacer ce qui s’efface) ; ↑ u ⇒ ↑ g_H.`
        };
      }
    },

    lucas_sce: {
      title: 'Modèle de Lucas : k̃ = K/H, SCE et croissance g_Y = α g_K + (1−α) g_H',
      desc: 'Le capital humain H joue le rôle de la technologie : sur le SCE, Y, K et H croissent tous au taux u − δ_H. Le capital par unité de capital humain k̃ converge vers k̃*.',
      axes: [
        { x: [0, 16], y: [0, 3], xl: 'Capital par unité de capital humain k̃', yl: 'Production, épargne, remplacement', xn: 'k̃', fy: 1, t: 'Diagramme de phase de Lucas' },
        ax({ y: [0, 60], yl: 'Niveaux (début = 1)', fy: 0, t: 'Y, K, H' })
      ],
      controls: [['u', 'Effort de formation u', 0.02, 0.12, 0.05, 0.01, ''], ['dh', 'Dépréciation δ_H', 0, 0.04, 0.01, 0.005, ''], ['s', 'Taux d’épargne s', 0.1, 0.3, 0.2, 0.01, ''], cA, ['kr', 'Capital initial k̃₀ / k̃*', 0.2, 1.5, 0.4, 0.05, '']],
      calc: p => {
        const a = p.a, dh = Math.min(p.dh, p.u), d = 0.06, gH = p.u - dh, den = d + gH, ks = (1 - p.u) * Math.pow(p.s / den, 1 / (1 - a)), yk = k => Math.pow(k, a) * Math.pow(1 - p.u, 1 - a);
        let k = p.kr * ks, K = k, Hh = 1; const Kp = [K], Hp = [1], Yp = [yk(k)];
        for (let t = 0; t < T0; t++) { k = ((1 - d) * k + p.s * yk(k)) / (1 + gH); Hh *= 1 + gH; Kp.push(k * Hh); Hp.push(Hh); Yp.push(yk(k) * Hh); }
        const k0 = p.kr * ks, Kn = Kp.map(v => v / Kp[0]), Yn = Yp.map(v => v / Yp[0]);
        return {
          panels: [
            { ser: [fn('ỹ = k̃^α (1−u)^(1−α)', yk, 0, 14, 'orange'), fn('épargne s·ỹ', k => p.s * yk(k), 0, 14, 'green'), fn('remplacement (δ+u−δ_H) k̃', k => den * k, 0, 14, 'blue')], dots: [dot(ks, den * ks, 'k̃*', 'green', { gx: 'k̃*' }), dot(Math.min(13.5, k0), yk(Math.min(13.5, k0)), 'départ', 'purple', { g: false })] },
            { ser: [pts('Y_t', path(Yn), 'orange'), pts('K_t', path(Kn), 'blue'), pts('H_t', path(Hp), 'teal', { d: true })] }
          ],
          result: `k̃* = (1−u)·(s/(δ+u−δ_H))^(1/(1−α)) = <b>${f(ks, 2)}</b>. Sur le SCE, <b>g_Y = g_K = g_H = u − δ_H = ${f(100 * gH, 1)} %</b>. Contrairement à Solow, cette croissance dépend d’un choix de la société (l’effort de formation u). Loi de mouvement : k̃_{t+1} − k̃_t = [s k̃^α(1−u)^(1−α) − (δ+u−δ_H) k̃]/(1+u−δ_H).`
        };
      }
    },

    lucas_effort: {
      title: 'Effort de formation : on gagne en croissance, on perd en niveau',
      desc: 'y*_t = H_t·(1−u)·(s/(δ+u−δ_H))^(α/(1−α)) avec g_H = u − δ_H. Un u plus élevé réduit le niveau initial (moins de temps de travail) mais augmente la pente : les deux trajectoires se croisent.',
      axes: [
        { x: [0, 60], y: [-1, 5], xl: 'Années', yl: 'log du PIB par tête sur le SCE', xn: 't', fy: 1, t: 'Deux efforts de formation' },
        { x: [0.02, 0.1], y: [-1, 3], xl: 'Effort de formation u', yl: 'log du niveau initial et pente × 40', xn: 'u', fy: 1, t: 'Niveau initial vs croissance selon u' }
      ],
      controls: [['u0', 'Effort faible u₀', 0.02, 0.06, 0.03, 0.005, ''], ['u1', 'Effort élevé u₁', 0.06, 0.1, 0.08, 0.005, ''], ['s', 'Taux d’épargne s', 0.1, 0.3, 0.2, 0.01, ''], cA],
      calc: p => {
        const dh = 0.01, d = 0.06, ly = (u, t) => t * lg(1 + u - dh) + lg(1 - u) + (p.a / (1 - p.a)) * lg(p.s / (d + u - dh)), lv = u => ly(u, 0), gr = u => 40 * lg(1 + u - dh);
        const tc = (lv(p.u0) - lv(p.u1)) / (lg(1 + p.u1 - dh) - lg(1 + p.u0 - dh));
        return {
          panels: [
            { ser: [fn(`u₀ = ${f(p.u0, 3)}`, t => ly(p.u0, t), 0, 60, 'blue'), fn(`u₁ = ${f(p.u1, 3)}`, t => ly(p.u1, t), 0, 60, 'orange')], dots: tc > 0 && tc < 60 ? [dot(tc, ly(p.u0, tc), `croisement ${f(tc, 0)} ans`, 'red')] : [] },
            { ser: [fn('log y*(0) selon u (niveau)', lv, 0.02, 0.1, 'blue'), fn('40 × log(1 + g_H) (croissance)', gr, 0.02, 0.1, 'green')], dots: [dot(p.u0, lv(p.u0), '', 'blue', { g: false }), dot(p.u1, lv(p.u1), '', 'orange', { g: false })] }
          ],
          result: `u₀ → u₁ : niveau initial <b>${f(100 * (Math.exp(lv(p.u1) - lv(p.u0)) - 1), 0)} %</b>, croissance de ${f(100 * (p.u0 - dh), 1)} % à <b>${f(100 * (p.u1 - dh), 1)} %</b> par an. ${tc > 0 && tc < 60 ? `Le pays qui forme plus dépasse l’autre au bout de <b>${f(tc, 0)} ans</b>.` : tc >= 60 ? `Le croisement n’a lieu qu’au bout de ${f(tc, 0)} ans (au-delà de l’horizon).` : 'Pas de croisement.'}`
        };
      }
    },

    lucas_phi: {
      title: 'Éducation à rendements décroissants (φ < 1) : la croissance s’éteint',
      desc: 'H_{t+1} = (1−δ_H) H_t + u H_t^φ. Avec φ = 1 la croissance g_H = u − δ_H est constante ; avec φ < 1, g_H,t = u H_t^(φ−1) − δ_H décroît vers 0 : plus de croissance durable sans autre moteur.',
      axes: [
        { x: [0, 100], y: [0, 6], xl: 'Années', yl: 'log du capital humain', xn: 't', fy: 1, t: 'log H_t' },
        { x: [0, 100], y: [-0.01, 0.1], xl: 'Années', yl: 'Croissance de H', xn: 't', fy: 3, t: 'g_H,t' }
      ],
      controls: [['phi', 'Rendements de l’éducation φ', 0.5, 0.95, 0.8, 0.05, ''], ['u', 'Effort de formation u', 0.03, 0.1, 0.06, 0.01, ''], ['dh', 'Dépréciation δ_H', 0.03, 0.06, 0.03, 0.005, '']],
      calc: p => {
        const run = phi => { let h = 1; const L = [0], g = []; for (let t = 0; t < 100; t++) { const n = (1 - p.dh) * h + p.u * Math.pow(h, phi); g.push(n / h - 1); h = n; L.push(lg(h)); } return { L, g }; };
        const a = run(p.phi), b = run(1), hstar = Math.pow(p.u / p.dh, 1 / (1 - p.phi));
        return {
          panels: [
            { ser: [pts('φ < 1', path(a.L), 'blue'), pts('φ = 1 (croissance constante)', path(b.L), 'gray', { d: true })] },
            { ser: [pts('g_H,t (φ < 1)', path(a.g), 'blue'), pts('g_H (φ = 1)', path(b.g), 'gray', { d: true }), hl(0, '', 'gray', { d: false })] }
          ],
          result: `Avec φ = <b>${f(p.phi, 2)}</b> : la croissance de H tombe de <b>${f(100 * a.g[0], 1)} %</b> à <b>${f(100 * a.g[99], 2)} %</b> ; H tend vers H* = (u/δ_H)^(1/(1−φ)) = <b>${f(hstar, 0)}</b> (log = ${f(lg(hstar), 1)}). Avec φ = 1, g_H reste égal à u − δ_H = ${f(100 * (p.u - p.dh), 1)} %. Δlog g_H,t = (φ − 1) g_H,t &lt; 0 : la croissance ralentit.`
        };
      }
    }
  });
})();
