/* Graphiques des chapitres 8 et 9 : marché du travail (WS-PS), Phillips, OACT/OALT, modèle OA/DA, chocs, inflation. */
(() => {
  'use strict';
  const G = window.GraphLab, H = G.h;
  const f = H.fmt, fn = H.fn, dot = H.dot, vl = H.vl, hl = H.hl, ar = H.arrow;

  /* Paramètres pédagogiques communs (indices) : L = 100 actifs ; Yₙ de référence = 100 ; π₀ = 2 % ; pente de DA : B */
  const L = 100, N0 = 90, B = 3, PI0 = 2;
  const PS = (N, A, m) => 1.2 * A * Math.pow(N0 / N, 0.7) / (1 + m);              // PS : salaire réel compatible avec la marge
  const Nn = (A, m, w, ratio = 1) => Math.min(L, N0 * Math.pow(1.2 * A * ratio / ((1 + m) * w), 1 / 0.7)); // emploi (WS-PS)
  const Yf = (N, A) => 100 * A * Math.pow(N / N0, 0.3);                            // Y = A F(N,K)
  const DAy = (pi, D) => 100 + D - B * (pi - PI0);                             // DA : Y en fonction de π
  const DApi = (y, D) => PI0 + (100 + D - y) / B;                              // DA : π en fonction de Y
  const oact = (pia, lam, yn) => y => pia + lam * (y - yn);                    // OACT
  const sub = (a, b) => `${a}<sub>${b}</sub>`;

  /* distribution des productivités individuelles (100 personnes) */
  const bins = (() => { const out = []; let tot = 0; for (let c = 0.05; c < 2; c += 0.1) { const w = Math.exp(-0.5 * Math.pow((c - 1) / 0.42, 2)); out.push([+c.toFixed(2), w]); tot += w; } return out.map(([c, w]) => [c, 100 * w / tot]); })();
  const histBars = th => bins.map(([c, n]) => ({ x: c, y: n, c: c > th ? 'gold' : 'teal' }));
  const countAbove = th => bins.reduce((s, [c, n]) => s + (c > th ? n : 0), 0);

  G.register({
    /* ---------- 8.2.1 ---------- */
    hiring_hist: {
      title: 'Qui est embauché ? Productivité individuelle et salaire réel',
      desc: 'Histogramme du cours : les personnes dont la productivité dépasse le salaire réel W/P sont embauchées (jaune) ; les autres restent au chômage (bleu-vert). F′_L(N) est la productivité de la dernière personne embauchée.',
      axes: [{ x: [0, 2], y: [0, 12], xl: 'Productivité individuelle', yl: 'Nombre de travailleurs sur le marché', xticks: [0, 0.5, 1, 1.5, 2], fx: 1, fy: 0 }],
      controls: [['w', 'Salaire réel W/P', 0.2, 1.6, 0.6, 0.05, '']],
      calc: p => {
        const N = countAbove(p.w);
        return {
          panels: [{ ser: [{ bars: histBars(p.w), w: 22, a: 0.85 }, vl(p.w, 'W/P', 'red', { d: true, w: 2.4 })], dots: [], texts: [{ x: p.w + 0.03, y: 11.2, t: 'W/P = F′_L(N)', c: 'red' }, { x: 1.55, y: 9.6, t: 'N : embauchés', c: 'gold' }, { x: 0.05, y: 9.6, t: 'U : chômeurs', c: 'teal' }] }],
          result: `Avec W/P = <b>${f(p.w, 2)}</b> : <b>N = ${f(N, 0)}</b> personnes embauchées et <b>U = ${f(100 - N, 0)}</b> au chômage (L = N + U = 100), soit <b>u = ${f(100 - N, 0)} %</b>. <br>Si W/P ↑, moins de personnes sont assez productives pour être rentables : N ↓. La productivité de la dernière personne embauchée vaut W/P.`
        };
      }
    },

    /* ---------- 8.2.3 salaire minimum ---------- */
    min_wage: {
      title: 'Salaire minimum et chômage des moins productifs',
      desc: 'Un salaire minimum supérieur à la productivité de certains travailleurs les rend « non embauchables ». L’effet n’apparaît que si le minimum est élevé par rapport au salaire de marché.',
      axes: [{ x: [0, 2], y: [0, 12], xl: 'Productivité individuelle', yl: 'Nombre de travailleurs', xticks: [0, 0.5, 1, 1.5, 2], fx: 1, fy: 0 }],
      controls: [['w', 'Salaire réel de marché W/P', 0.2, 1.4, 0.5, 0.05, ''], ['wmin', 'Salaire minimum W_min/P', 0, 1.6, 0, 0.05, '']],
      calc: p => {
        const th = Math.max(p.w, p.wmin), N0_ = countAbove(p.w), N = countAbove(th);
        return {
          panels: [{
            ser: [{ bars: histBars(th), w: 22, a: 0.85 }, vl(p.w, 'Salaire de marché', 'gray', { d: true }), ...(p.wmin > 0 ? [vl(p.wmin, 'Salaire minimum', 'red', { d: true, w: 2.6 })] : [])],
            texts: [{ x: 0.05, y: 10.8, t: p.wmin > p.w ? 'Chômage ↑ : N ↓' : 'Minimum non contraignant', c: p.wmin > p.w ? 'red' : 'teal' }]
          }],
          result: p.wmin > p.w
            ? `Le minimum (<b>${f(p.wmin, 2)}</b>) dépasse le salaire de marché (<b>${f(p.w, 2)}</b>) : les personnes de productivité entre ${f(p.w, 2)} et ${f(p.wmin, 2)} ne sont plus embauchées. <b>N passe de ${f(N0_, 0)} à ${f(N, 0)}</b> : chômage supplémentaire de <b>${f(N0_ - N, 0)} points</b>, surtout chez les jeunes et les peu qualifiés.`
            : `Le minimum (<b>${f(p.wmin, 2)}</b>) est inférieur au salaire de marché (<b>${f(p.w, 2)}</b>) : il ne change rien. C’est pourquoi, dans les données, l’effet n’est pas systématique : il n’apparaît que si le minimum est élevé par rapport au salaire médian.`
        };
      }
    },

    /* ---------- 8.2.4 PS : marge ---------- */
    markup: {
      title: 'Fixation du prix : p* = (1 + 1/ε) × c',
      desc: 'À gauche : le prix optimal selon l’élasticité (petit ε = grand pouvoir de marché). À droite : le profit selon le prix, maximal en p*.',
      axes: [
        { x: [0.5, 8], y: [0, 48], xl: 'ε (plus ε est grand, plus la concurrence est forte)', yl: 'Prix optimal p*', xn: 'ε', t: 'Prix optimal en fonction de ε' },
        { x: [1, 4], y: [0, 1.1], xl: 'Prix p / coût c', yl: 'Profit (en % du profit maximal)', xn: 'p/c', fy: 1, t: 'Profit en fonction du prix' }
      ],
      controls: [['eps', 'Paramètre ε', 0.5, 8, 2, 0.25, ''], ['c', 'Coût unitaire c', 5, 15, 10, 1, '']],
      calc: p => {
        const star = 1 + 1 / p.eps, prof = r => Math.pow(r - 1, 1) * Math.pow(r, -(1 + p.eps)), best = prof(star);
        return {
          panels: [
            { ser: [fn('p* = (1 + 1/ε) c', e => (1 + 1 / e) * p.c, 0.5, 8, 'blue'), hl(p.c, 'p = c (concurrence parfaite)', 'gray')], dots: [dot(p.eps, star * p.c, `p* = ${f(star * p.c, 1)}`, 'red')] },
            { ser: [fn('Profit', r => prof(r) / best, 1, 4, 'teal', { fill: 0 })], dots: [dot(star, 1, `p*/c = ${f(star, 2)}`, 'red')] }
          ],
          result: `ε = <b>${f(p.eps, 2)}</b> ⇒ taux de marge <b>m = 1/ε = ${f(100 / p.eps, 0)} %</b> et prix optimal <b>p* = ${f(star * p.c, 2)}</b> pour un coût c = ${p.c}. Plus ε est petit, plus la marge est grande ; quand ε → ∞ (concurrence parfaite), p* → c.`
        };
      }
    },

    /* ---------- 8.2.2, 8.2.5, 8.2.6 : WS-PS ---------- */
    wsps: {
      title: 'Le modèle WS-PS : emploi et chômage',
      desc: 'PS (décroissante en N) croise WS (horizontale). Quand P_t = P^a_t, on obtient l’emploi structurel N_n. Si les prix sont plus élevés que prévu, WS descend et l’emploi dépasse N_n.',
      axes: [{ x: [50, 105], y: [0.6, 1.6], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2 }],
      controls: [['w', 'Salaire réel cible ω*', 0.9, 1.15, 1, 0.01, ''], ['m', 'Marge m', 0.1, 0.35, 0.2, 0.01, ''], ['A', 'Productivité A', 0.95, 1.05, 1, 0.01, ''], ['r', 'Prix réalisés / prévus (P_t/P^a_t)', 0.95, 1.05, 1, 0.01, '']],
      calc: p => {
        const n0 = Nn(p.A, p.m, p.w), nt = Nn(p.A, p.m, p.w, p.r), wst = p.w / p.r;
        const surprise = Math.abs(p.r - 1) > 0.0005;
        return {
          panels: [{
            ser: [fn('PS = A F′_L /(1+m)', n => PS(n, p.A, p.m), 50, 105, 'blue'), hl(p.w, 'WS long terme : ω*', 'green', { d: true }), surprise ? hl(wst, 'WS court terme : ω*/(P_t/P^a_t)', 'orange', { d: false }) : hl(p.w, '', 'green', { d: true }), vl(L, 'L : actifs', 'red', { d: true })],
            shade: [{ x1: surprise ? nt : n0, x2: L, y1: 0.6, y2: 1.5, c: 'red', a: 0.07 }],
            dots: [dot(n0, p.w, 'E_n', 'green', { gx: 'N_n' }), ...(surprise ? [dot(nt, wst, 'E_t', 'orange', { gx: 'N_t' })] : [])],
            texts: [{ x: ((surprise ? nt : n0) + L) / 2, y: 0.66, t: 'Chômage', c: 'red', al: 'center' }]
          }],
          result: `<b>N_n = ${f(n0, 1)}</b> ⇒ chômage structurel <b>u_n = ${f(100 - n0, 1)} %</b>.${surprise ? ` Avec P_t/P^a_t = ${f(p.r, 2)} : <b>N_t = ${f(nt, 1)}</b> (${nt > n0 ? 'au-dessus' : 'en dessous'} de N_n), <b>u_t = ${f(100 - nt, 1)} %</b>.` : ''}<br>↑ ω* ou ↑ m ⇒ N_n ↓ (chômage ↑) · ↑ A ⇒ N_n ↑. ${n0 >= L ? '<br><i>(Plein emploi atteint : N est plafonné à L.)</i>' : ''}`
        };
      }
    },

    /* ---------- 8.2.6 : ajustement LT ---------- */
    ws_ps_lt: {
      title: 'Ajustement à long terme : baisse du pouvoir de négociation des syndicats',
      desc: 'ω passe de ω₀ à ω∞ < ω₀ pour t > 0. La boucle prix-salaire-ventes (anticipations adaptatives P^a_{t+1} = P_t) fait converger l’emploi vers N∞ (monotone).',
      axes: [
        { x: [85, 102], y: [0.7, 1.4], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2, t: 'Marché du travail' },
        { x: [0, 12], y: [85, 102], xl: 'Période t', yl: 'Emploi N_t', xn: 't', fx: 0, fy: 0, t: 'Convergence de l’emploi' }
      ],
      controls: [['winf', 'Nouveau salaire réel cible ω∞ (ω₀ = 1)', 0.9, 1, 0.96, 0.01, ''], ['eps', 'Élasticité de la demande ε', 1, 6, 3, 0.25, '']],
      calc: p => {
        const A = 1, m = 0.2, D = Yf(Nn(A, m, 1), A), T = 12; // D fixé : P_0 = 1 avant le choc
        let Pa = 1; const Ns = [Nn(A, m, 1)], Ps = [1];
        for (let t = 0; t <= T; t++) {
          const g = P => Yf(Nn(A, m, p.winf * Pa / P, 1) , A) - D * Math.pow(P, -(1 + p.eps));
          const P = H.root(g, 0.3, 3);
          const N = Math.min(L, N0 * Math.pow(1.2 * A / ((1 + m) * p.winf * Pa / P), 1 / 0.7));
          Ns.push(N); Ps.push(P); Pa = P;
        }
        const n0 = Nn(A, m, 1), ninf = Nn(A, m, p.winf);
        return {
          panels: [
            { ser: [fn('PS', n => PS(n, A, m), 85, 102, 'blue'), hl(1, 'WS₀ (ω₀)', 'gray', { d: true }), hl(p.winf, 'WS∞ (ω∞)', 'green', { d: false }), vl(L, 'L', 'red', { d: true })], dots: [dot(n0, 1, 'E₀', 'gray', { gx: 'N₀' }), dot(Math.min(ninf, 101), p.winf, 'E∞', 'green', { gx: 'N∞' })], arrows: [ar(n0, 1, Math.min(ninf, 100) - 0.4, p.winf + 0.003, 'green')] },
            { ser: [H.pts('N_t', Ns.slice(1).map((n, i) => [i, n]), 'blue', { marks: true }), hl(ninf, 'N∞', 'green'), hl(n0, 'N₀', 'gray')] }
          ],
          result: `ω∞ = <b>${f(p.winf, 2)}</b> : W₁ = P₀ × ω∞ < W₀, les coûts baissent, les firmes baissent leurs prix (P₁ = <b>${f(Ps[2], 3)}</b> < 1) et les ventes augmentent ⇒ N₁ = <b>${f(Ns[2], 1)}</b> > N₀ = ${f(n0, 1)}. La boucle continue : N converge vers <b>N∞ = ${f(ninf, 1)}</b>. Les salaires et les prix ont baissé, l’emploi a augmenté.`
        };
      }
    },

    /* ---------- 8.3.1 OALT ---------- */
    oalt: {
      title: 'OALT : de WS-PS au PIB structurel (verticale)',
      desc: 'WS-PS donne N_n, donc Y_n = A F(N_n, K). Y_n ne dépend ni des prix ni de l’inflation : l’OALT est verticale. Y_max (tous les actifs employés) est irréaliste.',
      axes: [
        { x: [50, 105], y: [0.6, 1.6], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2, t: 'Marché du travail' },
        { x: [75, 115], y: [0, 6], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: 'Marché des biens et services' }
      ],
      controls: [['w', 'Salaire réel cible ω*', 0.9, 1.15, 1, 0.01, ''], ['m', 'Marge m', 0.1, 0.35, 0.2, 0.01, ''], ['A', 'Productivité A', 0.95, 1.05, 1, 0.01, '']],
      calc: p => {
        const n = Nn(p.A, p.m, p.w), yn = Yf(n, p.A), ymax = Yf(L, p.A);
        return {
          panels: [
            { ser: [fn('PS', x => PS(x, p.A, p.m), 50, 105, 'blue'), hl(p.w, 'WS : ω*', 'green', { d: true }), vl(L, 'L', 'red', { d: true })], dots: [dot(n, p.w, 'E_n', 'green', { gx: 'N_n' })] },
            { ser: [vl(yn, 'OALT : Y_n = A F(N_n, K)', 'green', { w: 3.2, d: false }), vl(ymax, 'Y_max = A F(L, K)', 'gray', { d: true })], dots: [dot(yn, 3, 'Y_n', 'green', { g: false, r: 4 })] }
          ],
          result: `N_n = <b>${f(n, 1)}</b> ⇒ <b>Y_n = ${f(yn, 1)}</b> (inférieur à Y_max = ${f(ymax, 1)}). ↑ ω* ou ↑ m ⇒ N_n ↓ ⇒ Y_n ↓ (OALT vers la gauche) ; ↑ A ⇒ OALT vers la droite. L’inflation n’intervient jamais : droite verticale.`
        };
      }
    },

    /* ---------- 8.3.2 Phillips ---------- */
    phillips: {
      title: 'De WS-PS à la courbe de Phillips',
      desc: 'Si P_t > P^a_t, la droite WS de court terme descend sous WS de long terme : N_t > N_n (chômage plus bas) et l’inflation dépasse celle qui était prévue. La causalité va de l’emploi vers l’inflation surprise.',
      axes: [
        { x: [50, 105], y: [0.6, 1.6], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2, t: 'WS-PS' },
        { x: [-7, 7], y: [-3.2, 3.2], xl: 'Chômage u_t − u_n (points)', yl: 'Inflation surprise π_t − π^a_t (points)', xn: 'u_t−u_n', fx: 0, fy: 0, t: 'Courbe de Phillips' }
      ],
      controls: [['r', 'Prix réalisés / prévus (P_t/P^a_t)', 0.97, 1.03, 1.02, 0.005, ''], ['m', 'Marge m', 0.1, 0.35, 0.2, 0.01, ''], ['w', 'Salaire réel cible ω*', 0.95, 1.15, 1, 0.01, '']],
      calc: p => {
        const n0 = Nn(1, p.m, p.w), nt = Nn(1, p.m, p.w, p.r), du = -(nt - n0), dpi = 100 * Math.log(p.r);
        const curve = H.lin(0.97, 1.03, 60).map(r => [-(Nn(1, p.m, p.w, r) - n0), 100 * Math.log(r)]);
        const alpha = Math.abs(du) > 0.01 ? -dpi / du : NaN;
        return {
          panels: [
            { ser: [fn('PS', x => PS(x, 1, p.m), 50, 105, 'blue'), hl(p.w, 'WS long terme', 'green', { d: true }), hl(p.w / p.r, 'WS court terme : ω*/(P_t/P^a_t)', 'orange', { d: false })], dots: [dot(n0, p.w, 'E_n', 'green', { gx: 'N_n' }), dot(nt, p.w / p.r, 'E_t', 'orange', { gx: 'N_t' })] },
            { ser: [H.pts('π_t − π^a_t = −α (u_t − u_n)', curve, 'blue')], dots: [dot(du, dpi, 'Équilibre', 'orange')] }
          ],
          result: `P_t/P^a_t = <b>${f(p.r, 3)}</b> ⇒ π_t − π^a_t = log(P_t/P^a_t) ≈ <b>${f(dpi, 2)} pt</b>. WS-PS donne N_t = <b>${f(nt, 1)}</b> vs N_n = ${f(n0, 1)} : u_t − u_n = <b>${f(du, 2)} pt</b>${Number.isFinite(alpha) ? ` ⇒ pente α ≈ <b>${f(alpha, 2)}</b>` : ''}. Chômage plus bas que le structurel ⇒ inflation surprise positive (et inversement).`
        };
      }
    },

    /* ---------- 8.3.3 OACT ---------- */
    oact: {
      title: 'OACT : π_t = π^a_t + λ (Y_t − Y_n)',
      desc: 'Croissante, ancrée sur les anticipations d’inflation (elle passe par (Y_n, π^a)). Si π^a augmente, toute la courbe monte ; Y_n ne bouge pas. La courbe grise rappelle π^a = 2 %.',
      axes: [{ x: [80, 120], y: [-5, 11], xl: 'PIB Y_t', yl: 'Inflation π_t (%)', xn: 'Y', fx: 0, fy: 0 }],
      controls: [['pa', 'Inflation anticipée π^a_t', 0, 6, 3, 0.25, ' %'], ['lam', 'Pente λ', 0.05, 0.3, 0.2, 0.05, ''], ['y', 'PIB réalisé Y_t', 85, 115, 105, 1, '']],
      calc: p => {
        const pit = p.pa + p.lam * (p.y - 100), gap = p.y - 100;
        return {
          panels: [{
            ser: [fn('OACT (π^a = 2 %)', oact(2, p.lam, 100), 80, 120, 'gray', { d: true }), fn(`OACT (π^a = ${f(p.pa, 2)} %)`, oact(p.pa, p.lam, 100), 80, 120, 'orange'), vl(100, 'Y_n (ne bouge pas)', 'green', { d: true })],
            dots: [dot(100, p.pa, 'π^a', 'gray', { gy: 'π^a' }), dot(p.y, pit, 'E_t', 'orange', { gx: 'Y_t', gy: 'π_t' })]
          }],
          result: `Output gap Y_t − Y_n = <b>${f(gap, 0)}</b> ⇒ π_t = ${f(p.pa, 2)} + ${f(p.lam, 2)} × ${f(gap, 0)} = <b>${f(pit, 2)} %</b>. Avec la loi d’Okun (L = 100), le chômage est de <b>${f(-gap, 0)} point(s)</b> ${gap > 0 ? 'sous' : 'au-dessus de'} u_n. ↑ π^a ⇒ OACT vers le haut (salaires négociés à la hausse ⇒ coûts ↑ ⇒ prix ↑).`
        };
      }
    },

    okun: {
      title: 'Loi d’Okun : (Y_t − Y_n) = −L (u_t − u_n)',
      desc: 'L’output gap est l’opposé de l’écart de chômage multiplié par le nombre d’actifs L. C’est ce qui permet de passer de la courbe de Phillips (chômage) à l’OACT (output gap) avec λ = α/L.',
      axes: [{ x: [-5, 5], y: [-8, 8], xl: 'Écart de chômage u_t − u_n (points)', yl: 'Output gap Y_t − Y_n', xn: 'u−u_n', fx: 0, fy: 0 }],
      controls: [['L', 'Nombre d’actifs L', 40, 150, 100, 5, ''], ['u', 'Écart de chômage u_t − u_n', -5, 5, -2, 0.5, ' pt'], ['alpha', 'Pente de Phillips α', 0.2, 1, 0.5, 0.05, '']],
      calc: p => {
        const gap = -p.L * p.u / 100;
        return {
          panels: [{ ser: [fn('Y_t − Y_n = −L (u_t − u_n)', u => -p.L * u / 100, -5, 5, 'blue')], dots: [dot(p.u, gap, 'Écart', 'orange')] }],
          result: `u_t − u_n = <b>${f(p.u, 1)} pt</b> ⇒ output gap = −${p.L} × ${f(p.u / 100, 3)} = <b>${f(gap, 2)}</b>. Pente de l’OACT : <b>λ = α/L = ${f(p.alpha, 2)}/${p.L} = ${f(p.alpha / p.L, 4)}</b>.`
        };
      }
    },

    /* ---------- 8.3.5 choc de productivité ---------- */
    supply_tfp: {
      title: 'Choc de progrès technique A₀ → A₁ (π^a inchangé)',
      desc: 'PS monte, N_n et Y_n augmentent : OALT et OACT se déplacent vers la droite.',
      axes: [
        { x: [50, 105], y: [0.6, 1.6], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2, t: 'Marché du travail' },
        { x: [80, 120], y: [0, 6], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: 'Marché des biens et services' }
      ],
      controls: [['A', 'Nouvelle productivité A₁ (A₀ = 1)', 1, 1.05, 1.03, 0.005, ''], ['pa', 'Inflation anticipée π^a', 1, 5, 3, 0.25, ' %'], ['lam', 'Pente λ', 0.05, 0.5, 0.2, 0.05, '']],
      calc: p => {
        const n0 = Nn(1, 0.2, 1), n1 = Nn(p.A, 0.2, 1), y0 = Yf(n0, 1), y1 = Yf(n1, p.A);
        return {
          panels: [
            { ser: [fn('PS₀ (A₀)', x => PS(x, 1, 0.2), 50, 105, 'gray', { d: true }), fn('PS₁ (A₁)', x => PS(x, p.A, 0.2), 50, 105, 'blue'), hl(1, 'WS : ω*', 'green', { d: true }), vl(L, 'L', 'red', { d: true })], dots: [dot(n0, 1, 'E₀', 'gray', { gx: 'N_n,0' }), dot(n1, 1, 'E₁', 'blue', { gx: 'N_n,1' })], arrows: [ar(n0, 1, n1 - 0.3, 1, 'blue')] },
            { ser: [vl(y0, 'OALT₀', 'gray', { d: true }), vl(y1, 'OALT₁', 'green', { d: false }), fn('OACT₀', oact(p.pa, p.lam, y0), 80, 120, 'gray', { d: true }), fn('OACT₁', oact(p.pa, p.lam, y1), 80, 120, 'orange')], dots: [dot(y0, p.pa, '', 'gray', { gx: 'Y_n,0' }), dot(y1, p.pa, '', 'orange', { gx: 'Y_n,1' })], arrows: [ar(y0 + 0.5, p.pa, y1 - 0.5, p.pa, 'orange')] }
          ],
          result: `A passe de 1 à <b>${f(p.A, 3)}</b> : N_n passe de ${f(n0, 1)} à <b>${f(n1, 1)}</b> et Y_n de ${f(y0, 1)} à <b>${f(y1, 1)}</b>. OALT et OACT se déplacent vers la droite (OACT passe toujours par (Y_n, π^a)).`
        };
      }
    },

    /* ---------- aperçu OA/DA (ch. 6, 7, 8, 9) ---------- */
    oa_da: {
      title: 'Aperçu OA/DA : OALT, OACT et DA',
      desc: 'OALT verticale en Y_n ; OACT croissante ancrée sur π^a ; DA décroissante. Un choc de demande déplace DA : l’effet sur Y est transitoire (court terme), l’effet sur π est durable (long terme).',
      axes: [{ x: [85, 115], y: [-1, 8], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0 }],
      controls: [['D', 'Choc de demande (déplacement de DA)', -6, 6, 3, 0.5, ''], ['pa', 'Inflation anticipée π^a', 0, 6, 2, 0.25, ' %'], ['lam', 'Pente de l’OACT λ', 0.1, 0.6, 0.25, 0.05, '']],
      calc: p => {
        const g = (100 + p.D - B * (p.pa - PI0) - 100) / (1 + B * p.lam); // output gap CT (π^a donné)
        const yt = 100 + g, pit = p.pa + p.lam * g, piLT = PI0 + p.D / B;
        return {
          panels: [{
            ser: [fn('DA₀', y => DApi(y, 0), 85, 115, 'gray', { d: true }), fn('DA (après choc)', y => DApi(y, p.D), 85, 115, 'blue'), vl(100, 'OALT', 'green', { w: 3 }), fn('OACT', oact(p.pa, p.lam, 100), 85, 115, 'orange')],
            dots: [dot(100, PI0, 'E₀', 'gray', { gx: 'Yₙ' }), dot(yt, pit, 'E_t (court terme)', 'orange', { gx: 'Y_t', gy: 'π_t' }), dot(100, piLT, 'E_LT (long terme)', 'blue', { g: false })]
          }],
          result: `À court terme (π^a = ${f(p.pa, 2)} %) : <b>Y_t = ${f(yt, 1)}</b>, <b>π_t = ${f(pit, 2)} %</b>. À long terme : Y = Y_n = 100 et <b>π = ${f(piLT, 2)} %</b>. Un choc de demande a donc un effet réel à CT, nominal à LT.`
        };
      }
    },

    /* ---------- 9.1.2 / 9.1.3 : équilibre structurel ---------- */
    oada_struct: {
      title: 'Équilibre structurel : WS-PS → N_n → Y_n → DA(π_n) = Y_n',
      desc: '1) WS-PS donne N_n ; 2) la fonction de production donne Y_n ; 3) l’intersection de l’OALT avec la DA donne l’inflation structurelle π_n.',
      axes: [
        { x: [50, 105], y: [0.6, 1.6], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2, t: '1. Marché du travail' },
        { x: [75, 120], y: [-3, 9], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: '2.-3. OALT ∩ DA' }
      ],
      controls: [['w', 'Salaire réel cible ω*', 0.9, 1.15, 1, 0.01, ''], ['m', 'Marge m', 0.1, 0.35, 0.2, 0.01, ''], ['A', 'Productivité A', 0.95, 1.05, 1, 0.01, ''], ['D', 'Politique de demande (G↑ ou r*↓ = DA vers la droite)', -4, 4, 0, 0.5, '']],
      calc: p => {
        const n = Nn(p.A, p.m, p.w), yn = Yf(n, p.A), pin = DApi(yn, p.D);
        return {
          panels: [
            { ser: [fn('PS', x => PS(x, p.A, p.m), 50, 105, 'blue'), hl(p.w, 'WS', 'green', { d: true }), vl(L, 'L', 'red', { d: true })], dots: [dot(n, p.w, 'N_n', 'green', { gx: 'N_n' })] },
            { ser: [fn('DA', y => DApi(y, p.D), 75, 120, 'blue'), vl(yn, 'OALT', 'green', { w: 3 })], dots: [dot(yn, pin, 'E_LT', 'orange', { gx: 'Y_n', gy: 'π_n' })] }
          ],
          result: `Étape 1 : N_n = <b>${f(n, 1)}</b>. Étape 2 : Y_n = A F(N_n, K) = <b>${f(yn, 1)}</b>. Étape 3 : DA(π_n) = Y_n ⇒ <b>π_n = ${f(pin, 2)} %</b>. Une politique de demande expansionniste (DA vers la droite) augmente π_n sans changer Y_n ; une hausse de A augmente Y_n et baisse π_n.`
        };
      }
    },

    /* ---------- 9.1.3 / 9.1.4 : équilibre conjoncturel & anticipations rationnelles ---------- */
    oada_cyc: {
      title: 'Équilibre conjoncturel : π_t = π̄ + λ (DA(π_t) − Y_n)',
      desc: 'Pour une anticipation π̄ donnée, l’OACT s’ancre en (Y_n, π̄) et coupe la DA en E_t. Un seul π̄ est auto-réalisateur : celui pour lequel DA(π̄) = Y_n (anticipations rationnelles).',
      axes: [{ x: [85, 115], y: [-1, 8], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0 }],
      controls: [['pb', 'Inflation annoncée π̄ (= π^a_t)', 0, 6, 3.5, 0.25, ' %'], ['lam', 'Pente λ', 0.1, 0.6, 0.25, 0.05, ''], ['D', 'Position de la DA', -6, 6, 0, 0.5, '']],
      calc: p => {
        const piRE = DApi(100, p.D), g = (p.D - B * (p.pb - PI0)) / (1 + B * p.lam), yt = 100 + g, pit = p.pb + p.lam * g;
        const err = p.pb - pit;
        return {
          panels: [{
            ser: [fn('DA', y => DApi(y, p.D), 85, 115, 'blue'), vl(100, 'OALT', 'green', { w: 3 }), fn('OACT_t (ancrée sur π̄)', oact(p.pb, p.lam, 100), 85, 115, 'orange')],
            dots: [dot(100, piRE, 'E_LT = anticipation rationnelle', 'green', { gy: 'π_n' }), dot(yt, pit, 'E_t', 'orange', { gx: 'Y_t', gy: 'π_t' }), dot(100, p.pb, '', 'gray', { g: false, r: 3 })]
          }],
          result: `Anticipation annoncée π̄ = <b>${f(p.pb, 2)} %</b> ⇒ équilibre E_t : <b>Y_t = ${f(yt, 2)}</b>, <b>π_t = ${f(pit, 2)} %</b> (erreur π^a − π_t = <b>${f(err, 2)} pt</b>, output gap ${f(g, 2)}). ${Math.abs(p.pb - piRE) < 0.13 ? '<b>Prophétie auto-réalisatrice :</b> π̄ = π_t = π_n et Y_t = Y_n.' : `Seule l’anticipation <b>π̄ = DA⁻¹(Y_n) = ${f(piRE, 2)} %</b> se réalise ; toute autre annonce est démentie.`}`
        };
      }
    },

    /* ---------- 9.2 : choc de demande, 3 cas ---------- */
    demand_shock: {
      title: 'Choc de demande G₀ < G∞ : les 3 cas d’anticipations',
      desc: 'Cas 1 : agents rationnels et informés (convergence immédiate). Cas 2 : rationnels non informés (erreur en t, puis E_{t+1} = E∞). Cas 3 : anticipations adaptatives π^a_{t+1} = π_t (convergence lente). Déplace la période pour voir l’OACT se déplacer.',
      axes: [
        { x: [92, 108], y: [0, 7], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: 'Diagramme OA-DA' },
        { x: [-1, 10], y: [1, 6], xl: 'Période t', yl: 'Inflation π_t (%)', xn: 't', fx: 0, fy: 1, t: 'Fonction impulsion : inflation' },
        { x: [-1, 10], y: [-1, 5.5], xl: 'Période t', yl: 'Output gap Y_t − Y_n', xn: 't', fx: 0, fy: 1, t: 'Fonction impulsion : PIB' }
      ],
      controls: [{ k: 'cas', l: 'Anticipations', o: [[1, 'Cas 1 : rationnels et informés'], [2, 'Cas 2 : rationnels non informés'], [3, 'Cas 3 : adaptatives']], v: 2 }, ['D', 'Taille du choc de demande', 1, 6, 3, 0.5, ''], ['lam', 'Pente de l’OACT λ', 0.1, 0.6, 0.25, 0.05, ''], ['T', 'Période affichée t', 0, 10, 0, 1, '']],
      play: { k: 'T', a: 0, b: 10, ms: 9000 },
      calc: p => {
        const piInf = PI0 + p.D / B, K = 10, pas = [], pis = [], gaps = [];
        for (let t = 0; t <= K; t++) {
          let pa;
          if (p.cas === 1) pa = piInf; else if (p.cas === 2) pa = t === 0 ? PI0 : piInf; else pa = t === 0 ? PI0 : pis[t - 1];
          const g = (p.D - B * (pa - PI0)) / (1 + B * p.lam), pi = pa + p.lam * g;
          pas.push(pa); pis.push(pi); gaps.push(g);
        }
        const T = p.T, ghost = [];
        for (let t = 0; t < T; t++) ghost.push(fn('', oact(pas[t], p.lam, 100), 92, 108, 'orange', { d: 2, w: 1.6, nolegend: true }));
        const ytT = 100 + gaps[T];
        const prev = T > 0 ? [ar(100 + gaps[T - 1], pis[T - 1], ytT, pis[T], 'purple', { w: 2.4 })] : [ar(100, PI0, ytT, pis[0], 'purple', { w: 2.4 })];
        const path = [[-1, PI0], ...pis.map((v, t) => [t, v])], pathY = [[-1, 0], ...gaps.map((v, t) => [t, v])];
        return {
          panels: [
            { ser: [fn('DA₀', y => DApi(y, 0), 92, 108, 'gray', { d: true }), fn('DA∞', y => DApi(y, p.D), 92, 108, 'blue'), vl(100, 'OALT', 'green', { w: 3 }), ...ghost, fn(`OACT_t (t = ${T})`, oact(pas[T], p.lam, 100), 92, 108, 'orange')], dots: [dot(100, PI0, 'E₀', 'gray', { g: false }), dot(100, piInf, 'E∞', 'blue', { gy: 'π∞' }), dot(ytT, pis[T], `E_t`, 'orange', { gx: 'Y_t', gy: 'π_t' })], arrows: prev },
            { ser: [H.pts('π_t', path, 'orange', { marks: true }), hl(piInf, 'π∞', 'blue'), hl(PI0, 'π₀', 'gray')], dots: [dot(T, pis[T], '', 'purple', { g: false, r: 6 })] },
            { ser: [H.pts('Y_t − Y_n', pathY, 'teal', { marks: true }), hl(0, 'Y_n', 'green')], dots: [dot(T, gaps[T], '', 'purple', { g: false, r: 6 })] }
          ],
          result: `Période t = <b>${T}</b> (cas ${p.cas}) : π^a = <b>${f(pas[T], 2)} %</b>, <b>π_t = ${f(pis[T], 2)} %</b>, output gap = <b>${f(gaps[T], 2)}</b>. Structurel : π∞ = π₀ + D/b = <b>${f(piInf, 2)} %</b>, Y_n inchangé. ${p.cas === 1 ? 'Cas 1 : E_t = E∞ tout de suite, aucun effet réel.' : p.cas === 2 ? 'Cas 2 : erreur seulement en t (output gap > 0), puis E_{t+1} = E∞.' : 'Cas 3 : l’erreur est divisée par 1 + bλ à chaque période : convergence plus lente, output gap positif plus longtemps.'}`
        };
      }
    },

    /* ---------- 9.2.2 choc de TFP ---------- */
    tfp_dynamic: {
      title: 'Hausse non anticipée de la productivité (agents rationnels, non informés)',
      desc: 'En t, les agents prennent encore Y_n,0 et prédisent π₀ : l’OACT passe par (Y_n,∞, π₀). En t+1, ils ont appris : OACT passe par (Y_n,∞, π∞) et E_{t+1} = E∞ (π∞ < π₀, Y_n,∞ > Y_n,0).',
      axes: [
        { x: [90, 110], y: [-2, 5], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: 'Marché des produits' },
        { x: [50, 105], y: [0.6, 1.6], xl: 'Emploi N', yl: 'Salaire réel W/P', xn: 'N', fy: 2, t: 'Marché du travail' }
      ],
      controls: [['A', 'Nouvelle productivité A∞ (A₀ = 1)', 1, 1.04, 1.02, 0.005, ''], ['lam', 'Pente de l’OACT λ', 0.1, 0.6, 0.25, 0.05, ''], { k: 'per', l: 'Période', o: [[0, 'En t (juste après le choc)'], [1, 'En t+1 (ils ont appris)']], v: 0 }],
      calc: p => {
        const n0 = Nn(1, 0.2, 1), ni = Nn(p.A, 0.2, 1), y0 = Yf(n0, 1), yi = Yf(ni, p.A);
        const piInf = PI0 - (yi - y0) / B;      // DA(π∞) = Y_n,∞
        const yt = (y0 + B * p.lam * yi) / (1 + B * p.lam), pit = PI0 + p.lam * (yt - yi);
        const cur = p.per === 0 ? { y: yt, pi: pit, pa: PI0 } : { y: yi, pi: piInf, pa: piInf };
        return {
          panels: [
            { ser: [fn('DA', y => DAy2(y), 90, 110, 'blue'), vl(y0, 'OALT₀', 'gray', { d: true }), vl(yi, 'OALT∞', 'green', { w: 3 }), fn('OACT_t (π^a = π₀)', oact(PI0, p.lam, yi), 90, 110, p.per === 0 ? 'orange' : 'gray', { d: p.per !== 0 }), fn('OACT_{t+1} (π^a = π∞)', oact(piInf, p.lam, yi), 90, 110, p.per === 1 ? 'orange' : 'gray', { d: p.per !== 1 })], dots: [dot(y0, PI0, 'E₀', 'gray', { gx: 'Y_n,0', gy: 'π₀' }), dot(yi, piInf, 'E∞', 'green', { gx: 'Y_n,∞', gy: 'π∞' }), ...(p.per === 0 ? [dot(yt, pit, 'E_t', 'orange', { gx: 'Y_t', gy: 'π_t' })] : [])], arrows: p.per === 1 ? [ar(yt, pit, yi - 0.2, piInf + 0.05, 'purple')] : [ar(y0, PI0, yt - 0.2, pit + 0.03, 'purple')] },
            { ser: [fn('PS₀', n => PS(n, 1, 0.2), 50, 105, 'gray', { d: true }), fn('PS∞', n => PS(n, p.A, 0.2), 50, 105, 'blue'), hl(1, 'WS : ω*', 'green', { d: true }), vl(L, 'L', 'red', { d: true })], dots: [dot(n0, 1, 'N_n,0', 'gray', { gx: 'N_n,0' }), dot(ni, 1, 'N_n,∞', 'green', { gx: 'N_n,∞' })] }
          ],
          result: `A passe de 1 à ${f(p.A, 3)} : N_n ${f(n0, 1)} → <b>${f(ni, 1)}</b>, Y_n ${f(y0, 1)} → <b>${f(yi, 1)}</b>, π ${f(PI0, 2)} % → <b>${f(piInf, 2)} %</b> (π∞ < π₀ : choc d’offre expansionniste). ${p.per === 0 ? `En t : <b>Y_t = ${f(yt, 2)}</b> (entre Y_n,0 et Y_n,∞), <b>π_t = ${f(pit, 2)} %</b>.` : 'En t+1 : E_{t+1} = E∞ (convergence immédiate).'}`
        };
        function DAy2(y) { return PI0 + (100 - y) / B; }
      }
    },

    /* ---------- 9.2.3 choc d'anticipations ---------- */
    expect_shock: {
      title: 'Choc d’anticipations : les marchés anticipent π̄ > π₀',
      desc: 'La BC ne veut pas baisser i*, mais les marchés croient que DA₁ deviendra DA₂. Si la BC maintient DA₁ : récession + inflation. Si elle baisse i* (DA₂) : Y = Y_n, π = π̄ (prophétie auto-réalisatrice).',
      axes: [{ x: [90, 110], y: [0, 8], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0 }],
      controls: [['pb', 'Inflation anticipée π̄ (> π₀ = 2 %)', 2, 6, 4, 0.25, ' %'], ['lam', 'Pente de l’OACT λ', 0.1, 0.6, 0.25, 0.05, ''], { k: 'bc', l: 'Réaction de la banque centrale', o: [[0, 'Elle maintient DA₁ (ne baisse pas i*)'], [1, 'Elle baisse i* : DA₁ → DA₂']], v: 0 }],
      calc: p => {
        const maintain = p.bc === 0, g = maintain ? -B * (p.pb - PI0) / (1 + B * p.lam) : 0, yt = 100 + g, pit = maintain ? p.pb + p.lam * g : p.pb;
        return {
          panels: [{
            ser: [fn('DA₁', y => DApi(y, 0), 90, 110, 'blue'), ...(maintain ? [] : [fn('DA₂', y => p.pb + (100 - y) / B, 90, 110, 'purple')]), vl(100, 'OALT', 'green', { w: 3 }), fn('OACT_t (ancrée sur π̄)', oact(p.pb, p.lam, 100), 90, 110, 'orange')],
            dots: [dot(100, PI0, 'E₀', 'gray', { gy: 'π₀', gx: 'Y_n' }), dot(yt, pit, 'E_t', 'orange', { gx: 'Y_t', gy: 'π_t' })], arrows: maintain ? [] : [ar(94, DApi(94, 0), 94, p.pb + (100 - 94) / B, 'purple')]
          }],
          result: maintain
            ? `La BC maintient DA₁ : <b>Y_t = ${f(yt, 2)} &lt; Y_n</b> (output gap négatif : récession), <b>π_t = ${f(pit, 2)} %</b> avec π₀ &lt; π_t &lt; π̄ = ${f(p.pb, 2)} % : <b>erreur d’anticipation</b>, stagflation et coût réel élevé.`
            : `La BC baisse i* (DA₁ → DA₂) : <b>Y_t = Y_n</b> et <b>π_t = π̄ = ${f(p.pb, 2)} %</b>. Les anticipations sont validées ex post : prophétie auto-réalisatrice, politique monétaire endogène, mais pas de récession.`
        };
      }
    },

    /* ---------- 9.3.1 ZLB ---------- */
    zlb: {
      title: 'Zero lower bound : r_LT = i* + Δ − π^a_LT avec i* ≥ 0',
      desc: 'Si les marchés anticipent de la déflation (π^a_LT < 0), le taux réel de long terme ne peut pas descendre en dessous de Δ − π^a_LT, même avec i* = 0. La BC perd la main : spirale déflationniste.',
      axes: [{ x: [-6, 6], y: [-2, 10], xl: 'Inflation anticipée π^a_LT (%)', yl: 'Taux réel de long terme r_LT (%)', xn: 'π^a', fx: 0, fy: 0 }],
      controls: [['D', 'Prime Δ', 0, 3, 1, 0.25, ' %'], ['r', 'Taux réel cible r*', 0, 4, 2, 0.25, ' %'], ['pa', 'Inflation anticipée π^a_LT', -6, 6, -3, 0.25, ' %']],
      calc: p => {
        const floor = x => p.D - x, ach = x => Math.max(p.r, floor(x)), pa = p.pa, rr = ach(pa), cant = floor(pa) > p.r + 1e-9;
        const xs = p.D - p.r;
        return {
          panels: [{
            ser: [fn('r_LT minimal atteignable (i* = 0) = Δ − π^a', floor, -6, 6, 'red', { d: true }), hl(p.r, 'cible r*', 'green'), fn('r_LT que la BC peut obtenir', ach, -6, 6, 'blue', { w: 3.2 })],
            shade: [{ x1: -6, x2: xs, c: 'red', a: 0.08, t: 'La BC ne peut plus agir' }], dots: [dot(pa, rr, cant ? 'r_LT > r*' : 'r_LT = r*', cant ? 'red' : 'green', { gx: 'π^a' })]
          }],
          result: cant
            ? `Avec π^a_LT = <b>${f(pa, 2)} %</b>, même à i* = 0 : r_LT = 0 + ${f(p.D, 2)} − (${f(pa, 2)}) = <b>${f(floor(pa), 2)} %</b> &gt; r* = ${f(p.r, 2)} %. <b>La BC ne peut pas faire descendre le taux réel</b> : C ↓, I ↓↓, DA ↓, π ↓ : les marchés continuent d’anticiper la déflation (spirale).`
            : `Avec π^a_LT = <b>${f(pa, 2)} %</b>, la BC peut atteindre la cible : i* = r* − Δ + π^a = <b>${f(p.r - p.D + pa, 2)} %</b> ≥ 0. En dessous de π^a = <b>${f(xs, 2)} %</b>, plus de marge de manœuvre. C’est pourquoi on cible π* = 2 %.`
        };
      }
    },

    /* ---------- 9.3.2 ratio de sacrifice ---------- */
    sacrifice: {
      title: 'Désinflation crédible vs non crédible : le ratio de sacrifice',
      desc: 'La BC contracte la DA pour amener π de π₀ à 2 %. Si l’annonce est crédible (c = 1), on passe directement à E_LT sans récession (SR = 0). Sinon, l’OACT descend peu à peu et l’output gap est négatif plusieurs périodes.',
      axes: [
        { x: [82, 104], y: [0, 13], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0, t: 'OA-DA : désinflation' },
        { x: [-0.5, 9.5], y: [0, 16], xl: 'Période t', yl: 'Excès de chômage u_t − u_n (points)', xn: 't', fx: 0, fy: 0, t: 'Coût en chômage' }
      ],
      controls: [['p0', 'Inflation initiale π₀', 5, 12, 8, 0.5, ' %'], ['c', 'Crédibilité de l’annonce c (0 = adaptatives)', 0, 1, 0, 0.05, ''], ['lam', 'Pente de l’OACT λ', 0.2, 1, 0.5, 0.05, '']],
      calc: p => {
        const b = 2, pinf = 2, K = 9, ps = [], gs = [], pas = [];
        let pa = (1 - p.c) * p.p0 + p.c * pinf;
        for (let t = 0; t < K; t++) {
          const e = pa - pinf, g = -b * e / (1 + b * p.lam), pi = pa + p.lam * g;
          pas.push(pa); gs.push(g); ps.push(pi); pa = (1 - p.c) * pi + p.c * pinf;
        }
        const exc = gs.map(g => -g), cum = exc.reduce((s, v) => s + v, 0), SR = cum / (p.p0 - pinf);
        const oacts = pas.slice(0, 5).map((a, t) => fn(t === 0 ? 'OACT_t, OACT_{t+1}…' : '', oact(a, p.lam, 100), 82, 104, 'orange', { d: t > 0 ? 2 : false, w: t === 0 ? 2.4 : 1.6, nolegend: t > 0 }));
        return {
          panels: [
            { ser: [fn('DA₁', y => p.p0 + (100 - y) / b, 82, 104, 'gray', { d: true }), fn('DA₂ (contraction)', y => pinf + (100 - y) / b, 82, 104, 'blue'), vl(100, 'OALT', 'green', { w: 3 }), ...oacts], dots: [dot(100, p.p0, 'E₀', 'gray', { gy: 'π₀', gx: 'Y_n' }), dot(100, pinf, 'E_LT', 'green', { gy: 'π∞' }), ...gs.slice(0, 4).map((g, t) => dot(100 + g, ps[t], `E${t + 1}`, 'orange', { g: false, r: 4 }))] },
            { ser: [{ bars: exc.map((v, t) => ({ x: t, y: Math.max(0, v), t: v > 0.05 ? f(v, 1) : '' })), c: 'red', w: 24 }] }
          ],
          result: `Excès de chômage cumulé : <b>${f(cum, 1)} points</b> pour une baisse d’inflation de <b>${f(p.p0 - pinf, 1)} points</b> ⇒ <b>SR = ${f(SR, 2)}</b> (formule du modèle linéaire : b(1−c)/(bλ + c) = ${f(2 * (1 - p.c) / (2 * p.lam + p.c), 2)}). ${p.c >= 0.99 ? 'Annonce parfaitement crédible : convergence directe, sans récession.' : 'Plus l’annonce est crédible, plus le ratio de sacrifice est faible.'}`
        };
      }
    },

    /* ---------- 9.3.2 Volcker (données du PDF) ---------- */
    volcker: {
      title: 'Les États-Unis 1979-1985 : la désinflation Volcker (données du cours)',
      desc: 'Inflation, chômage et croissance du PIB (tableau du cours). Le chômage excédentaire cumulé rapporté à la désinflation cumulée donne le ratio de sacrifice.',
      axes: [
        { x: [1979, 1985], y: [-3, 14], xl: 'Année', yl: '%', xn: 'année', fx: 0, fy: 0, xticks: [1979, 1980, 1981, 1982, 1983, 1984, 1985], t: 'Inflation, chômage, croissance' },
        { x: [1979.5, 1985.5], y: [0, 14], xl: 'Année', yl: 'Points de pourcentage cumulés', xn: 'année', fx: 0, fy: 0, xticks: [1980, 1981, 1982, 1983, 1984, 1985], t: 'Chômage excédentaire et désinflation cumulés' }
      ],
      controls: [['yr', 'Année (1980-1985)', 1980, 1985, 1984, 1, '']],
      calc: p => {
        const yrs = [1979, 1980, 1981, 1982, 1983, 1984, 1985], gdp = [2.5, -0.5, 1.8, -2.2, 3.9, 6.2, 3.2], un = [5.8, 7.1, 7.6, 9.7, 9.6, 7.5, 7.2], inf = [13.3, 12.5, 8.9, 3.8, 3.8, 3.9, 3.8];
        const cu = [1.0, 2.6, 6.3, 9.9, 11.4, 12.6], di = [0.8, 4.4, 9.5, 9.5, 9.4, 9.5], sr = [1.2, 0.6, 0.7, 1.0, 1.2, 1.3];
        const i = p.yr - 1980;
        return {
          panels: [
            { ser: [H.pts('Inflation (%)', yrs.map((y, k) => [y, inf[k]]), 'red', { marks: true }), H.pts('Chômage (%)', yrs.map((y, k) => [y, un[k]]), 'blue', { marks: true }), H.pts('Croissance du PIB (%)', yrs.map((y, k) => [y, gdp[k]]), 'teal', { marks: true, d: true }), vl(p.yr, '', 'gray', { d: true })] },
            { ser: [{ bars: cu.map((v, k) => ({ x: 1980 + k, y: v, c: 1980 + k === p.yr ? 'red' : 'gray', t: f(v, 1) })), c: 'gray', w: 26, a: 0.8 }, H.pts('Désinflation cumulée', di.map((v, k) => [1980 + k, v]), 'teal', { marks: true })] }
          ],
          result: `En <b>${p.yr}</b> : chômage excédentaire accumulé <b>${f(cu[i], 1)}</b> pts, désinflation cumulée <b>${f(di[i], 1)}</b> pts ⇒ <b>ratio de sacrifice = ${f(cu[i], 1)}/${f(di[i], 1)} ≈ ${f(sr[i], 1)}</b> (tableau : ${f(sr[i], 1)}). Sachs (1985) : (11,4 − 1,0)/(12,5 − 3,9) = <b>1,21</b>. La désinflation a eu un coût, même annoncée : signe d’une annonce peu crédible.`
        };
      }
    },

    /* ---------- 9.3.3 incohérence temporelle ---------- */
    bc_surprise: {
      title: '« Keynésianisme monétaire » : la BC surprend les agents',
      desc: 'La BC annonce π₀ et les agents la croient (π^a = π₀). Si elle fait une expansion monétaire surprise (DA₁ → DA₂), l’output gap devient positif et π > π₀ : incohérence temporelle.',
      axes: [{ x: [92, 108], y: [0, 7], xl: 'PIB Y', yl: 'Inflation π (%)', xn: 'Y', fx: 0, fy: 0 }],
      controls: [['D', 'Expansion monétaire surprise (DA₁ → DA₂)', 0, 6, 3, 0.5, ''], ['lam', 'Pente de l’OACT λ', 0.1, 0.6, 0.25, 0.05, '']],
      calc: p => {
        const g = p.D / (1 + B * p.lam), yt = 100 + g, pit = PI0 + p.lam * g, piLT = PI0 + p.D / B;
        return {
          panels: [{ ser: [fn('DA₁', y => DApi(y, 0), 92, 108, 'gray', { d: true }), fn('DA₂', y => DApi(y, p.D), 92, 108, 'blue'), vl(100, 'OALT', 'green', { w: 3 }), fn('OACT_t (π^a = π₀)', oact(PI0, p.lam, 100), 92, 108, 'orange')], dots: [dot(100, PI0, 'E₀', 'gray', { gy: 'π₀', gx: 'Y_n' }), dot(yt, pit, 'E_t', 'orange', { gx: 'Y_t', gy: 'π_t' }), dot(100, piLT, 'à long terme', 'blue', { g: false, r: 4 })] }],
          result: `Avec π^a = π₀ = 2 % : <b>Y_t = ${f(yt, 2)} &gt; Y_n</b> (output gap positif) et <b>π_t = ${f(pit, 2)} % &gt; π₀</b>. Gain d’activité éphémère ; à long terme π = ${f(piLT, 2)} % et Y = Y_n. Les agents le comprennent : la BC perd sa crédibilité.`
        };
      }
    }
  });
})();
