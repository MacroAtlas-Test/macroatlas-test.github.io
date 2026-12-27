/* LE POULS DES NATIONS · gestes, postures et objets tenus en main.
   Repère : buste au repos, mètres ; x = vers l’extérieur du côté de la main, y = hauteur, z = vers l’avant.
   R(x, y, z, coude x, y, z, rotation du poignet) = main droite, L(…) = main gauche ; q = le reste du corps
   (s* buste, h* tête, tf/k/f cuisse-genou-pied, p* bassin). Le moteur (avatar.js) calcule épaules et coudes, et adoucit tout. */
(() => {
  'use strict';
  const S = Math.sin, C = Math.cos, PI = Math.PI;
  const cyc = (t, p) => (t % p) / p, up = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const bump = (t, a, b, c, d) => up((t - a) / (b - a)) * (1 - up((t - c) / (d - c)));
  /* d : durée conseillée ; prop : objet associé ; point : index tendu */
  /* hauteur d’un plan de travail (o.h, en mètres) dans le repère du buste */
  const plan = (c, y0) => c.o && c.o.h ? c.o.h - c.q.py + 0.045 : y0;
  /* jonglage : P période d’une main, D temps en main, F temps en l’air (F + D = 1,5 P : cascade à trois), h hauteur du lancer donnée par la pesanteur */
  const JV = [0, 0, 0], JO = { P: 0.62, D: 0.38, F: 0.55, h: 9.81 * 0.55 * 0.55 / 8, z: 0.25, y: 1.16,
    /* main i : x vers l’extérieur, y */ main(i, t, o) { const P = JO.P, D = JO.D; let u = (t + (i ? P / 2 : 0)) % P; if (u < 0) u += P; const a = 0.26, b = 0.1; if (u < D) { const k = u / D; o[0] = a + (b - a) * k * k * (3 - 2 * k); o[1] = JO.y - 0.07 * Math.sin(Math.PI * k); } else { const k = (u - D) / (P - D); o[0] = b + (a - b) * k * k * (3 - 2 * k); o[1] = JO.y + 0.015 * Math.sin(Math.PI * k); } return o; },
    /* balle k : x (vers la gauche du personnage), y */ balle(k, t, o) { const P = JO.P, D = JO.D, F = JO.F; let u = (t + k * P) % (3 * P); if (u < 0) u += 3 * P; const m = u < 1.5 * P ? 0 : 1, v = u - m * 1.5 * P, s = m ? 1 : -1; if (v < D) { JO.main(m, v - (m ? P / 2 : 0), o); o[0] *= s; o[1] += 0.052; return o; } const q = (v - D) / F; o[0] = s * 0.1 + (-s * 0.26 - s * 0.1) * q; o[1] = JO.y + 0.052 + 4 * JO.h * q * (1 - q); return o; } };
  const G = {
    /* ----- parler, montrer ----- */
    salut: { d: 1.9, f(c, t) { c.R(c.A.ax + 0.16 + S(t * 10.5) * 0.1, 1.84, 0.12, 1, -0.5, 0.1); c.q.hz += 0.06; c.q.sz -= 0.03; } },
    montre: { d: 2.4, point: 1, f(c, t) { const u = (c.o.up || 0); c.R(c.A.ax - 0.07 + (c.o.x || 0) * 0.3, 1.43 + u * 0.32 + S(t * 5) * 0.012, 0.5, 0.6, -0.8, -0.2); c.q.sx += 0.05; c.q.sy += 0.12; } },
    montre_haut: { d: 2.4, point: 1, f(c, t) { c.R(c.A.ax + 0.08, 1.8 + S(t * 4) * 0.015, 0.36, 0.9, -0.5, 0); c.q.hx -= 0.2; c.q.sy += 0.06; } },
    montre_cote: { d: 2.4, point: 1, f(c, t) { c.R(c.A.ax + 0.46, 1.46 + S(t * 4) * 0.012, 0.18, 0, -1, -0.4); c.q.sy -= 0.16; c.q.hy -= 0.35; } },
    menace: { d: 2, point: 1, f(c, t) { c.R(c.A.ax - 0.12, 1.42 + S(t * 9) * 0.045, 0.44, 0.7, -0.8, 0); c.q.sx += 0.1; } },
    explique: { d: 3, f(c, t) { const A = c.A; c.R(A.ax - 0.01 + S(t * 2.3) * 0.06, 1.17 + S(t * 4.6) * 0.045, A.D + 0.24, 0.8, -0.7, -0.2, 0.9); c.L(A.ax - 0.03 + S(t * 2.1 + 1.4) * 0.05, 1.14 + S(t * 4.2 + 1) * 0.045, A.D + 0.21, 0.8, -0.7, -0.2, 0.9); c.q.sy += S(t * 1.6) * 0.05; } },
    precise: { d: 2.2, f(c, t) { c.R(c.A.ax - 0.1, 1.33 + S(t * 7) * 0.035, c.A.D + 0.25, 0.7, -0.8, 0, 0.25); c.q.sx += 0.03; c.q.hx += 0.04; } },
    compte: { d: 3, point: 1, f(c, t) { const k = Math.floor(t * 1.25) % 3; c.L(0.07, 1.28, c.A.D + 0.2, 0.8, -0.7, 0, 0.9); c.R(0.02 + 0.025 * k, 1.35 + S(t * 7.8) * 0.025, c.A.D + 0.2, 0.9, -0.6, 0); c.q.hx += 0.2; } },
    invite: { d: 2, f(c, t) { c.R(c.A.ax + 0.2, 1.2, 0.33, 0.5, -1, -0.2, 1.2); c.q.sy -= 0.14; c.q.hx -= 0.02; } },
    appelle: { d: 2, f(c, t) { const w = (S(t * 6.5) + 1) / 2; c.R(c.A.ax + 0.04, 1.62 - w * 0.12, 0.22 + w * 0.16, 1, -0.5, 0); } },
    /* ----- réagir ----- */
    oui: { d: 1.3, f(c, t) { c.q.hx += Math.max(0, S(t * 9)) * 0.24 * bump(t, 0, 0.1, 1.0, 1.3); } },
    non: { d: 1.5, f(c, t) { c.q.hy += S(t * 8) * 0.38 * bump(t, 0, 0.15, 1.1, 1.5); c.q.hx += 0.03; } },
    hausse: { d: 1.7, f(c, t) { const k = bump(t, 0, 0.3, 1.1, 1.7); for (const f of [c.R, c.L]) f(c.A.ax + 0.17, 1.19, 0.2, 0.35, -1, -0.25, 1.35); c.q.e0 = c.q.e1 = 0.05 * k; c.q.hz += 0.12 * k; } },
    pense: { d: 3, f(c, t) { c.R(0.03, 1.525, 0.19, 0.7, -0.9, 0.1); c.L(-0.1, 1.16, c.A.D + 0.13, 0.9, -0.6, 0.1); c.q.hx += 0.08; c.q.hz += 0.07 + S(t * 0.9) * 0.02; } },
    croise: { d: 4, f(c, t) { const D = c.A.D; c.R(-0.03, 1.22, D + 0.135, 1, -0.45, 0.1); c.L(-0.02, 1.145, D + 0.085, 1, -0.45, 0.1); c.q.sx -= 0.02; } },
    hanches: { d: 3, f(c) { const x = c.A.W + 0.09; c.R(x, 1.0, 0.02, 1, 0.1, -0.35); c.L(x, 1.0, 0.02, 1, 0.1, -0.35); c.q.sx -= 0.02; } },
    dos: { d: 4, f(c) { if (c.A.cape || c.A.pack) return; const z = -(c.A.D + 0.075); c.R(0.05, 1.02, z, 1, -0.2, -0.3); c.L(0.05, 1.05, z, 1, -0.2, -0.3); c.q.sx -= 0.03; } },
    coeur: { d: 2.6, f(c, t) { c.R(-0.035, 1.29, c.A.D + 0.065, 0.7, -0.8, 0.1); c.q.hx += 0.08; c.q.sx += 0.02; } },
    surprise: { d: 1.6, f(c, t) { const k = bump(t, 0, 0.12, 0.9, 1.6); for (const f of [c.R, c.L]) f(c.A.ax - 0.02, 1.3, c.A.D + 0.2, 1, -0.5, -0.3, 0.6); c.q.sx -= 0.14 * k; c.q.hx -= 0.08 * k; c.q.e0 = c.q.e1 = 0.03 * k; } },
    bouche: { d: 2.2, f(c, t) { c.R(0.02, 1.665, 0.285, 0.8, -0.8, 0.1); c.q.sx -= 0.04; c.q.hx += 0.03; } },
    front: { d: 2.6, f(c, t) { c.R(0.06, 1.89, 0.262, 1, -0.4, 0); c.q.hx += 0.16; c.q.sx += 0.05; } },
    nuque: { d: 2.2, f(c, t) { c.R(0.11, 1.68 + S(t * 9) * 0.012, -0.21, 1, 0.3, -0.1); c.q.hz += 0.1; c.q.hx += 0.08; } },
    visage: { d: 3.4, f(c, t) { for (const f of [c.R, c.L]) f(0.075, 1.80, 0.285, 0.7, -0.9, 0.1, 0.2); c.q.hx += 0.24; c.q.sx += 0.14 + S(t * 9) * 0.012; } },
    essuie_larme: { d: 2.2, f(c, t) { c.R(0.1, 1.80 - 0.03 * S(t * 3), 0.265, 0.9, -0.7, 0.1); c.q.hx += 0.14; } },
    supplie: { d: 2.6, f(c, t) { for (const f of [c.R, c.L]) f(0.036, 1.33 + S(t * 6) * 0.012, c.A.D + 0.2, 0.9, -0.7, 0); c.q.sx += 0.07; } },
    joint: { d: 3, f(c) { for (const f of [c.R, c.L]) f(0.045, 1.09, c.A.D + 0.13, 1, -0.4, -0.1); } },
    poing: { d: 1.6, f(c, t) { const k = bump(t, 0, 0.18, 1, 1.6); c.R(c.A.ax - 0.02, 1.36 + 0.3 * k, 0.24, 1, -0.6, 0); c.q.sx -= 0.05 * k; c.q.hx -= 0.08 * k; } },
    victoire: { d: 2.2, f(c, t) { const y = 1.9 + S(t * 9) * 0.03; c.R(c.A.ax + 0.12, y, 0.06, 1, -0.3, 0); c.L(c.A.ax + 0.12, y, 0.06, 1, -0.3, 0); c.q.hx -= 0.14; c.q.py += Math.abs(S(t * 9)) * 0.03; } },
    applaudit: { d: 2.6, f(c, t) { const w = Math.abs(S(t * 8.5)); for (const f of [c.R, c.L]) f(0.045 + 0.09 * w, 1.29, c.A.D + 0.23, 1, -0.5, -0.1); } },
    rit: { d: 2.2, f(c, t) { c.R(0.02, 1.16, c.A.D + 0.07, 1, -0.4, 0); c.q.sx += 0.05 + S(t * 15) * 0.018; c.q.hx -= 0.16; c.q.py += Math.abs(S(t * 15)) * 0.012; } },
    soupire: { d: 2, f(c, t) { const k = S(Math.min(1, t / 1.8) * PI); c.q.sx += 0.1 * up(t - 0.6) - 0.05 * k; c.q.hx += 0.16 * up(t - 0.6); c.q.e0 = c.q.e1 = 0.03 * k; } },
    salue_bas: { d: 1.9, f(c, t) { const k = bump(t, 0, 0.45, 1.2, 1.9); c.q.sx += 0.5 * k; c.q.hx += 0.2 * k; c.q.pz -= 0.05 * k; c.R(0.05, 1.12, c.A.D + 0.08, 1, -0.4, 0); } },
    regarde_montre: { d: 2.2, f(c) { c.L(0.02, 1.27, c.A.D + 0.22, 1, -0.5, 0); c.q.hx += 0.26; c.q.hy += 0.12; } },
    ecoute: { d: 2.6, f(c, t) { c.R(0.275, 1.79, 0.07, 1, -0.7, 0.1); c.q.hz += 0.1; c.q.hy += 0.12; } },
    cherche: { d: 3, f(c, t) { c.q.hy += S(t * 1.9) * 0.75; c.q.hx += 0.05; c.R(0.05, 1.93, 0.255, 1, -0.3, 0); } },
    /* ----- à deux ----- */
    serre_main: { d: 2, f(c, t) { c.R(0.03, 1.13 + S(t * 9) * 0.022, 0.46, 0.7, -0.9, -0.1); c.q.sx += 0.06; } },
    main_epaule: { d: 2.8, f(c, t) { c.R(c.A.ax - 0.14, 1.41, 0.49, 0.8, -0.8, 0); c.q.sx += 0.05; c.q.hx += 0.04; } },
    calin: { d: 3.4, f(c, t) { c.R(0.13, 1.37, 0.42, 1, 0.1, -0.1); c.L(0.11, 1.22, 0.4, 1, -0.1, -0.1); c.q.sx += 0.08; c.q.hz += 0.16; c.q.hx += 0.08; } },
    /* de la main à la main : z = moitié de la distance entre les deux personnes */
    passe: { d: 1.9, f(c, t) { const z = Math.max(0.36, Math.min(0.62, (c.o && c.o.z) || 0.48)), k = bump(t, 0, 0.55, 1.15, 1.8), pr = Math.max(0, z - 0.44); c.q.sx += (0.05 + pr * 1.1) * k; c.R(c.A.ax - 0.15, 1.2 + (c.o && c.o.recoit ? -0.03 : 0.02), 0.2 + (z - 0.2 - pr * 0.4) * k, 0.5, -1, -0.1, c.o && c.o.recoit ? 0.9 : 0.25); } },
    tend: { d: 2.6, f(c, t) { c.R(c.A.ax - 0.12, 1.2, 0.47, 0.5, -1, -0.1, 0.25); c.q.sx += 0.06; } },
    tend2: { d: 2.6, f(c) { c.R(0.1, 1.2, 0.46, 0.9, -0.8, -0.1); c.L(0.1, 1.2, 0.46, 0.9, -0.8, -0.1); c.q.sx += 0.08; } },
    prend: { d: 1.8, f(c, t) { const k = bump(t, 0, 0.5, 0.8, 1.5); c.R(c.A.ax - 0.12 - 0.08 * (1 - k), 1.2, 0.24 + 0.24 * k, 0.6, -1, -0.1, 0.25); c.q.sx += 0.06 * k; } },
    /* ----- objets ----- */
    lit: { d: 5, lire: 1, prop: 'lettre', f(c, t) { c.R(0.115, 1.31, c.A.D + 0.235, 1, -0.7, 0); c.L(0.115, 1.31, c.A.D + 0.235, 1, -0.7, 0); c.q.hx += 0.2; c.q.hy += S(t * 0.9) * 0.05; } },
    journal: { d: 5, lire: 1, prop: 'journal_ouvert', f(c, t) { c.R(0.265, 1.33, c.A.D + 0.3, 0.8, -0.8, -0.2); c.L(0.265, 1.33, c.A.D + 0.3, 0.8, -0.8, -0.2); c.q.hx += 0.12; c.q.hy += S(t * 0.7) * 0.1; } },
    livre: { d: 5, lire: 1, prop: 'livre', f(c, t) { const p = bump(t % 6, 4.6, 5, 5.2, 5.6); c.R(0.13 - 0.14 * p, 1.27 + 0.05 * p, c.A.D + 0.24, 1, -0.7, 0, 0.7); c.L(0.13, 1.26, c.A.D + 0.24, 1, -0.7, 0, 0.7); c.q.hx += 0.24; } },
    dossier: { d: 5, lire: 1, prop: 'dossier', f(c, t) { c.R(0.0 + 0.05 * S(t * 2), 1.3, c.A.D + 0.27, 1, -0.7, 0); c.L(0.1, 1.17, c.A.D + 0.17, 1, -0.7, 0, 0.8); c.q.hx += 0.2; } },
    tablette: { d: 5, lire: 1, prop: 'tablette', f(c, t) { c.R(0.02 + 0.05 * S(t * 2.7), 1.27 + 0.03 * S(t * 3.9), c.A.D + 0.27, 1, -0.7, 0); c.L(0.1, 1.17, c.A.D + 0.18, 1, -0.7, 0, 0.8); c.q.hx += 0.2; } },
    medaillon: { d: 4, lire: 1, prop: 'medaillon', f(c, t) { c.R(0.055, 1.25, c.A.D + 0.2, 1, -0.7, 0, 1.2); c.L(0.05, 1.22, c.A.D + 0.18, 1, -0.7, 0, 1.2); c.q.hx += 0.28; } },
    telephone: { d: 4, prop: 'telephone', f(c, t) { c.R(0.268, 1.73, 0.1, 1, -0.7, 0.1); c.q.hz += 0.06; } },
    note: { d: 4, lire: 1, hand: 1, prop: 'carnet', prop2: 'stylo', f(c, t) { c.L(0.08, 1.22, c.A.D + 0.2, 1, -0.7, 0, 1.1); c.R(0.02 + 0.03 * S(t * 7), 1.29 + 0.012 * S(t * 11), c.A.D + 0.21, 1, -0.6, 0); c.q.hx += 0.24; } },
    boit: { d: 3.6, prop: 'tasse', f(c, t) { const k = bump(t % 4.6, 0.3, 1.1, 1.9, 2.7); c.R(0.06 - 0.03 * k, 1.24 + 0.4 * k, c.A.D + 0.22 - 0.03 * k, 0.9, -0.8, 0); c.q.hx -= 0.1 * k; } },
    mange: { d: 3.6, prop: 'pain', f(c, t) { const k = bump(t % 3.2, 0.2, 0.8, 1.2, 1.9); c.R(0.06 - 0.03 * k, 1.26 + 0.38 * k, c.A.D + 0.22 - 0.03 * k, 0.9, -0.8, 0); } },
    porte: { d: 5, prop: 'caisse', f(c, t) { c.R(0.225, 1.1, c.A.D + 0.24, 1, -0.5, -0.4); c.L(0.225, 1.1, c.A.D + 0.24, 1, -0.5, -0.4); c.q.sx -= 0.06; } },
    loupe: { d: 4, prop: 'loupe', f(c, t) { c.R(0.1 + 0.03 * S(t * 1.3), 1.53 + 0.012 * S(t * 0.9), 0.4 + 0.02 * S(t * 0.7), 0.8, -0.8, 0); c.q.sx += 0.16; c.q.hx += 0.1; } },
    lanterne: { d: 5, prop: 'lanterne', f(c, t) { c.R(c.A.ax - 0.03, 1.46 + S(t * 1.4) * 0.01, 0.42, 0.7, -0.8, -0.1); } },
    depose: { d: 1.8, f(c, t) { const k = bump(t, 0, 0.6, 1, 1.8); c.R(0.12, 1.2 - 0.2 * k, 0.3 + 0.14 * k, 0.8, -0.7, -0.1); c.q.sx += 0.26 * k; c.q.hx += 0.1 * k; } },
    /* ----- travailler ----- */
    ecrit: { d: 5, prop: 'stylo', f(c, t) { c.R(0.06 + 0.05 * ((t * 0.35) % 1) + 0.008 * S(t * 17), plan(c, 1.115) + 0.006 * S(t * 13), 0.42, 0.9, -0.5, -0.5); c.L(0.17, plan(c, 1.105), 0.37, 1, -0.4, -0.4, 0.2); c.q.sx += 0.12; c.q.hx += 0.26; } },
    tape: { d: 5, f(c, t) { c.R(0.1 + 0.03 * S(t * 3.1), plan(c, 1.12) + 0.012 * S(t * 19), 0.42, 0.9, -0.6, -0.4, 0.1); c.L(0.1 + 0.03 * S(t * 2.7), plan(c, 1.12) + 0.012 * S(t * 16 + 1), 0.42, 0.9, -0.6, -0.4, 0.1); c.q.sx += 0.05; c.q.hx += 0.06; } },
    table: { d: 5, f(c) { c.R(0.15, plan(c, 1.12), 0.36, 1, -0.3, -0.4, 0.1); c.L(0.15, plan(c, 1.12), 0.36, 1, -0.3, -0.4, 0.1); c.q.sx += 0.08; } },
    tableau: { d: 4, prop: 'craie', f(c, t) { c.R(c.A.ax - 0.12 + 0.11 * S(t * 1.5), 1.58 + 0.07 * S(t * 4.3), 0.44, 0.9, -0.6, 0); c.q.hx -= 0.08; } },
    marteau: { d: 4, prop: 'marteau', f(c, t) { const p = cyc(t, 1.15), k = p < 0.55 ? up(p / 0.55) : 1 - up((p - 0.55) / 0.16); c.R(c.A.ax - 0.1, 1.12 + 0.52 * k, 0.4 - 0.12 * k, 1, -0.2, -0.3); c.L(0.12, 1.07, 0.38, 1, -0.4, -0.3); c.q.sx += 0.18 - 0.16 * k; c.q.hx += 0.14; } },
    balaie: { d: 4, prop: 'balai', f(c, t) { const w = S(t * 2.9) * 0.13; c.R(0.02 - w * 0.4, 1.27, c.A.D + 0.2, 1, -0.4, 0); c.L(0.05 + w, 1.02, c.A.D + 0.24, 1, -0.4, 0); c.q.sy += w * 1.1; c.q.sx += 0.12; c.q.hx += 0.16; } },
    arrose: { d: 4, prop: 'arrosoir', f(c, t) { c.R(c.A.ax - 0.08 + S(t * 1.2) * 0.07, 1.14, 0.42, 0.7, -0.8, -0.2); c.q.sx += 0.12; c.q.hx += 0.14; } },
    essuie: { d: 4, prop: 'chiffon', f(c, t) { c.R(0.12 + S(t * 3.2) * 0.13, plan(c, 1.11), 0.4, 1, -0.4, -0.3); c.L(0.2, plan(c, 1.1), 0.3, 1, -0.3, -0.4); c.q.sx += 0.16; c.q.hx += 0.14; c.q.sy += S(t * 3.2) * 0.05; } },
    creuse: { d: 4, prop: 'pelle', f(c, t) { const k = (1 - C(t * 2.6)) / 2; c.R(0.05, 1.05 + 0.24 * k, 0.33, 1, -0.4, -0.2); c.L(0.02, 0.98 + 0.16 * k, 0.42, 1, -0.4, 0); c.q.sx += 0.4 - 0.3 * k; c.q.tf0 += 0.25; c.q.k0 += 0.3; } },
    remue: { d: 4, prop: 'cuillere', f(c, t) { c.R(0.07 + C(t * 4) * 0.05, 1.2, c.A.D + 0.27 + S(t * 4) * 0.05, 0.9, -0.7, 0); c.L(0.13, 1.1, c.A.D + 0.22, 1, -0.5, 0); c.q.hx += 0.2; } },
    /* choisir à l’étal : on tend la main, on hésite, on prend */
    achat: { d: 5, f(c, t) { const k = bump(t % 5, 0.6, 1.3, 2.4, 3.1), m = bump(t % 5, 3.2, 3.7, 4.2, 4.8); c.R(c.A.ax - 0.06, 1.05 + 0.1 * k - 0.05 * m, c.A.D + 0.12 + 0.24 * k, 0.8, -0.8, -0.1, 0.9 * k); if (m > 0.02) c.L(0.02, 1.2 + 0.3 * m, c.A.D + 0.16, 0.8, -0.8, 0); c.q.hx += 0.16 + 0.05 * k; c.q.hy += S(t * 0.9) * 0.16; c.q.sx += 0.04 * k; } },
    vend: { d: 4, f(c, t) { const k = (S(t * 1.5) + 1) / 2; c.R(c.A.ax - 0.05 + 0.1 * k, 1.16 + 0.05 * k, 0.4, 0.7, -0.9, -0.1, 0.9); c.q.sy -= 0.06 * k; } },
    peint: { d: 4, prop: 'pinceau', f(c, t) { c.R(c.A.ax - 0.1 + 0.05 * S(t * 3), 1.48 + 0.12 * S(t * 1.9), 0.42, 0.9, -0.6, 0); c.q.hz += 0.06; } },
    violon: { d: 6, prop: 'violon', prop2: 'archet', f(c, t) { c.L(0.12, 1.5, 0.42, 0.6, -0.9, 0, 0.8); c.R(0.07 + S(t * 2.6) * 0.12, 1.49 + S(t * 2.6) * 0.03, 0.3, 1, -0.4, 0); c.q.hz -= 0.2; c.q.hy += 0.2; c.q.sz += S(t * 1.3) * 0.03; } },
    guitare: { d: 6, prop: 'guitare', f(c, t) { c.L(0.36, 1.27, 0.27, 0.8, -0.7, -0.2, 0.8); c.R(0.0, 1.1 + S(t * 9) * 0.03, c.A.D + 0.17, 1, 0.15, 0.35); c.q.hx += 0.1; c.q.sz += S(t * 1.6) * 0.03; } },
    /* vraie cascade à trois balles : chaque main attrape dehors, porte vers l’intérieur, lance (voir JO) */ jongle: { d: 5, prop: 'balles', f(c, t) { const r = JO.main(0, t, JV), x = r[0], y = r[1]; c.R(x, y, c.A.D + JO.z, 0.8, -0.8, -0.2); const l = JO.main(1, t, JV); c.L(l[0], l[1], c.A.D + JO.z, 0.8, -0.8, -0.2); c.q.hx -= 0.1; } },
    danse: { d: 5, f(c, t) { const w = S(t * 5.2); c.R(c.A.ax + 0.12, 1.35 + 0.2 * w, 0.2, 1, -0.5, -0.1); c.L(c.A.ax + 0.12, 1.35 - 0.2 * w, 0.2, 1, -0.5, -0.1); c.q.sy += w * 0.16; c.q.rz += w * 0.05; c.q.px += w * 0.05; c.q.py += Math.abs(C(t * 5.2)) * 0.035; c.q.tf0 += Math.max(0, w) * 0.4; c.q.k0 += Math.max(0, w) * 0.7; c.q.tf1 += Math.max(0, -w) * 0.4; c.q.k1 += Math.max(0, -w) * 0.7; } },
    etire: { d: 3, f(c, t) { const k = bump(t, 0, 0.9, 1.9, 3); c.R(c.A.ax + 0.02, 1.4 + 0.52 * k, 0.05, 1, 0, -0.2); c.L(c.A.ax + 0.02, 1.4 + 0.5 * k, 0.05, 1, 0, -0.2); c.q.sx -= 0.12 * k; c.q.hx -= 0.15 * k; } }
  };
  /* recul du bassin entre « debout devant le siège » et « assis » ; avance(k) : part du chemin déjà faite */
  const REC = 0.4, avance = (k, lat) => lat ? up((k - 0.04) / 0.62) : up(k / 0.85);
  /* postures de base ; o.h : hauteur de l’assise (m) ramenée à la taille du personnage */
  const B = {
    surf: { f(c, t) { const q = c.q, w = S(t * 2.1) * 0.05; q.ry = 0.85; q.hy = -0.72; q.sy = -0.1; q.tf0 = 0.5; q.k0 = 0.85; q.f0 = 0.35; q.tf1 = 0.3; q.k1 = 0.7; q.f1 = 0.4; q.ta0 = 0.3; q.ta1 = 0.26; q.sx += 0.16; q.sz = w; c.R(c.A.ax + 0.34, 1.24 + w, 0.1, 0.2, -0.6, -0.7); c.L(c.A.ax + 0.32, 1.3 - w, 0.14, 0.2, -0.6, -0.7); } },
    /* s’asseoir : o.k va de 0 (debout devant le siège) à 1 (assis). Les pieds restent plantés, le bassin recule et descend, le buste se penche pour garder l’équilibre.
       o.lat : on se glisse de côté sur une chaise rangée devant une table */
    sit: { f(c, t, o) { const q = c.q, k = o.k == null ? 1 : Math.max(0, Math.min(1, o.k)), bas = (o.h ?? 0.5) - 0.80 + (c.A.skirt ? 0.02 : 0.005), e = o.lat ? up((k - 0.5) / 0.5) : up((k - 0.1) / 0.9), a = o.lat ? up(k / 0.6) : up(k / 0.85); let py = bas * e; const L1 = 0.4, L2 = 0.39, cheville = 0.09;
      for (const i of [0, 1]) { const fz = (REC + (i ? 0.05 : 0)) * a; py = Math.min(py, Math.sqrt(Math.max(0.01, 0.783 * 0.783 - fz * fz)) + cheville - 0.88); }
      q.py = py; const hh = 0.88 + py; for (const i of [0, 1]) { const fz = (REC + (i ? 0.05 : 0)) * a, dy = hh - cheville, d = Math.min(0.788, Math.max(0.15, Math.hypot(fz, dy))), tf = Math.atan2(fz, dy) + Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), kn = PI - Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2)))); q['tf' + i] = tf; q['k' + i] = kn; q['f' + i] = tf - kn; q['ta' + i] = 0.045 + 0.055 * k; }
      if (c.A.pack) q.pz += 0.07 * k; q.sk = up((k - 0.05) / 0.7); q.ass = up((k - 0.35) / 0.6); const pench = S(PI * Math.min(1, k / 0.96)); q.sx += (o.lat ? 0.2 : 0.4) * pench * pench + (o.back ? -0.12 : 0.03) * up((k - 0.6) / 0.4); q.hx -= 0.16 * pench * pench; const m = up((k - 0.25) / 0.55); for (const i of [0, 1]) for (const [n, v] of [['x', 0.125], ['y', 0.985], ['z', 0.31], ['u', 1], ['v', -0.2], ['w', -0.5], ['r', 0.2]]) q[n + i] += (v - q[n + i]) * m; return false; } },
    lean: { f(c, t, o) { /* accoudé à un comptoir (hauteur o.h) */ const q = c.q; q.sx += 0.24; q.hx -= 0.12; q.pz -= 0.06; q.tf1 = 0.12; q.k1 = 0.3; q.f1 = 0.35; const y = (o.h || 1.1) + 0.06; c.R(0.05, y, 0.34, 1, -0.1, -0.3, 0.2); c.L(0.1, y, 0.32, 1, -0.1, -0.3, 0.2); } },
    mur: { f(c, t) { /* adossé */ const q = c.q; q.rx = -0.1; q.pz = -0.03; q.tf0 = 0.55; q.k0 = 1.05; q.f0 = 0.4; q.tf1 = 0.16; q.k1 = 0.04; const D = c.A.D; c.R(-0.03, 1.22, D + 0.135, 1, -0.45, 0.1); c.L(-0.02, 1.145, D + 0.085, 1, -0.45, 0.1); } },
    squat: { f(c, t) { const q = c.q; q.tf0 = 1.75; q.tf1 = 1.6; q.k0 = q.k1 = 2.15; q.f0 = -0.35; q.f1 = -0.5; q.ta0 = q.ta1 = 0.16; q.sx += 0.35; q.sk = 0.9; q.hx -= 0.15; c.R(0.12, 1.02, 0.42, 1, -0.2, -0.4); c.L(0.12, 1.02, 0.42, 1, -0.2, -0.4); } },
    genou: { f(c, t) { const q = c.q; q.py = -0.4; q.tf0 = 1.42; q.k0 = 1.42; q.tf1 = 0.12; q.k1 = 1.62; q.f1 = 1.2; q.sk = 0.6; q.sx += 0.12; c.R(0.11, 1.0, 0.34, 1, -0.2, -0.5); return false; } },
    lit: { f(c, t, o) { const q = c.q; q.rx = -PI / 2; q.py = (o.h ?? 0.6) + 0.15 - 0.93; q.hx += 0.3; q.tf0 = 0.04; q.tf1 = 0.02; q.k0 = q.k1 = 0.05; c.R(0.05, 1.13, c.A.D + 0.06, 1, -0.3, -0.1); c.L(0.07, 1.06, c.A.D + 0.06, 1, -0.3, -0.1); return false; } }
  };

  /* ---------- objets : petits volumes à couleurs par sommet, un seul maillage chacun ---------- */
  let MAT = null;
  function prop(T, kind, i, grad) {
    const s = i ? 1 : -1, geos = []; const c = new T.Color(), m4 = new T.Matrix4(), e = new T.Euler(), qq = new T.Quaternion(), v = new T.Vector3(), one = new T.Vector3();
    const add = (g, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, k = 1) => { g = g.index ? g.toNonIndexed() : g; m4.compose(v.set(x, y, z), qq.setFromEuler(e.set(rx, ry, rz)), Array.isArray(k) ? one.set(...k) : one.set(k, k, k)); g.applyMatrix4(m4); c.set(col); const n = g.attributes.position.count, C3 = new Float32Array(n * 3); for (let j = 0; j < n; j++) C3.set([c.r, c.g, c.b], j * 3); g.setAttribute('color', new T.BufferAttribute(C3, 3)); geos.push(g); };
    const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 12, o) => new T.CylinderGeometry(a, b, h, n, 1, !!o), sph = (r, n = 10) => new T.SphereGeometry(r, n, Math.max(6, n - 3)), tor = (r, t, n = 18) => new T.TorusGeometry(r, t, 6, n);
    let chest = 0, upr = 0, P = [0, 0, 0], RO = [0, 0, 0]; const X = -s * 0.045; /* côté paume */ const VX = PI / 2; /* objet dressé : son axe y devient l’axe +z de la main */
    switch (kind) {
      /* pages : la face écrite (+z) regarde les yeux de celui qui lit, le haut de la page est à l’opposé de lui : RO = [inclinaison, π, 0] */
      case 'lettre': chest = 1; P = [0, 0.1, 0.29]; RO = [0.95, PI, 0]; add(box(0.21, 0.27, 0.004), '#fbf3dd'); add(box(0.19, 0.003, 0.0045), '#e3d6b4', 0, 0.045, 0); add(box(0.19, 0.003, 0.0045), '#e3d6b4', 0, -0.045, 0); add(cyl(0.017, 0.017, 0.006, 12), '#a5322e', 0, 0.02, -0.004, VX); for (let k = 0; k < 7; k++) add(box(k === 6 ? 0.08 : 0.15, 0.006, 0.006), '#7a6a58', k === 6 ? -0.035 : 0, 0.09 - k * 0.028, 0.001); break;
      case 'livre': chest = 1; P = [0, 0.045, 0.27]; RO = [1.05, PI, 0]; for (const k of [-1, 1]) { add(box(0.155, 0.225, 0.012), '#7a3b2e', k * 0.078, 0, -0.012, 0, -k * 0.22, 0); add(box(0.145, 0.21, 0.022), '#fbf6e6', k * 0.076, 0, 0.004, 0, -k * 0.22, 0); for (let j = 0; j < 6; j++) add(box(0.1, 0.005, 0.003), '#9a8f80', k * 0.075, 0.07 - j * 0.026, 0.019, 0, -k * 0.22, 0); } break;
      case 'dossier': chest = 1; P = [0, 0.005, 0.235]; RO = [1.08, PI, 0]; add(box(0.1, 0.035, 0.006), '#f4e6c8', 0, 0.06, -0.017); add(box(0.24, 0.31, 0.012), '#c98f45', 0, 0, -0.01); add(box(0.21, 0.28, 0.008), '#ffffff', 0, -0.004, 0); for (let j = 0; j < 4; j++) add(box(0.15, 0.006, 0.004), '#6b7488', 0, 0.09 - j * 0.025, 0.005); add(box(0.14, 0.08, 0.004), '#dfeaf7', 0, -0.06, 0.005); [0.02, 0.035, 0.05, 0.066].forEach((h, j) => add(box(0.018, h, 0.005), '#2b6cc3', -0.045 + j * 0.03, -0.095 + h / 2, 0.007)); break;
      case 'tablette': chest = 1; P = [0, 0.0, 0.235]; RO = [1.0, PI, 0]; add(cyl(0.012, 0.012, 0.003, 12), '#5b6680', 0, 0.02, -0.008, VX); add(box(0.25, 0.18, 0.014), '#232a3b'); add(box(0.225, 0.155, 0.004), '#a9dcff', 0, 0, 0.008); [0, 1, 2, 3, 4].forEach(j => add(box(0.03, 0.006, 0.004), '#1a5fa8', -0.07 + j * 0.035, -0.035 + [0, 0.02, 0.012, 0.045, 0.065][j], 0.011)); break;
      case 'carnet': chest = 1; P = [0.035, -0.005, 0.235]; RO = [1.12, PI, 0]; add(box(0.13, 0.18, 0.012), '#8a3b36', 0, 0, -0.008); add(box(0.12, 0.17, 0.008), '#fff8e6', 0, 0, 0.001); for (let j = 0; j < 6; j++) add(box(0.09, 0.004, 0.003), '#8a8fa8', 0, 0.06 - j * 0.02, 0.006); add(box(0.13, 0.012, 0.018), '#5a2420', 0, 0.085, -0.004); break;
      case 'medaillon': chest = 1; P = [0, 0.045, 0.215]; RO = [0.95, PI, 0]; medaillon(add, cyl, tor, box, sph); break;
      case 'medaillon_main': P = [X, -0.02, 0.02]; RO = [0.2, s * -1.2, 0]; medaillon(add, cyl, tor, box, sph); break;
      case 'telephone': P = [X, -0.01, 0.0]; RO = [0.35, 0, 0]; add(box(0.018, 0.15, 0.075), '#1c2233'); add(box(0.004, 0.13, 0.062), '#a9dcff', -Math.sign(X) * -0.011, 0, 0); break;
      case 'combine': P = [X, -0.01, 0.0]; RO = [0.35, 0, 0]; add(cyl(0.016, 0.016, 0.16, 10), '#23262e'); add(cyl(0.032, 0.028, 0.035, 12), '#23262e', 0, 0.08, 0.012, 0.9); add(cyl(0.032, 0.028, 0.035, 12), '#23262e', 0, -0.08, 0.012, 2.2); break;
      case 'tasse': upr = 1; P = [-s * 0.03, 0.0, 0.03]; add(cyl(0.036, 0.03, 0.075, 16), '#ffffff'); add(cyl(0.031, 0.031, 0.004, 14), '#5a3420', 0, 0.036, 0); add(tor(0.022, 0.006, 12), '#ffffff', 0, 0, 0.044, 0, VX, 0); break;
      case 'verre': upr = 1; P = [-s * 0.03, 0.0, 0.03]; add(cyl(0.03, 0.026, 0.095, 14), '#cfeaf6'); break;
      case 'pain': P = [X, -0.03, 0.01]; RO = [0.3, 0, 0]; add(new T.CapsuleGeometry(0.034, 0.1, 5, 12), '#d99a4e'); for (let k = -1; k < 2; k++) add(box(0.05, 0.007, 0.03), '#f0c988', 0, k * 0.036, 0.028, 0, 0, 0.5); break;
      case 'caisse': chest = 1; P = [0, -0.16, 0.24]; add(box(0.4, 0.27, 0.3), '#c69353'); for (const y of [-0.105, 0.105]) add(box(0.41, 0.04, 0.31), '#8f6233', 0, y, 0); for (const x of [-0.185, 0.185]) add(box(0.04, 0.27, 0.31), '#8f6233', x, 0, 0); break;
      case 'colis': chest = 1; P = [0, -0.15, 0.22]; add(box(0.34, 0.22, 0.26), '#d9b27c'); add(box(0.05, 0.222, 0.262), '#f0e2c4'); break;
      case 'loupe': P = [X * 0.4, -0.05, 0.0]; RO = [0, 0, 0]; add(cyl(0.011, 0.013, 0.11, 10), '#6b4326', 0, 0.0, 0); add(tor(0.05, 0.008, 20), '#c9a227', 0, -0.105, 0, 0, 0, 0); add(new T.CircleGeometry(0.047, 20), '#cfeaf6', 0, -0.105, 0); break;
      case 'lanterne': upr = 1; P = [0, 0, 0.02]; add(tor(0.04, 0.005, 14), '#3a3f49', 0, -0.03, 0); add(cyl(0.035, 0.05, 0.03, 8), '#3a3f49', 0, -0.075, 0); add(cyl(0.042, 0.042, 0.1, 8), '#ffd98a', 0, -0.14, 0); for (let k = 0; k < 4; k++) add(box(0.009, 0.11, 0.009), '#3a3f49', C(k * PI / 2 + 0.78) * 0.047, -0.14, S(k * PI / 2 + 0.78) * 0.047); add(cyl(0.055, 0.055, 0.02, 8), '#3a3f49', 0, -0.2, 0); break;
      case 'stylo': P = [X * 0.5, -0.05, 0.035]; RO = [-0.9, 0, 0]; add(cyl(0.006, 0.006, 0.12, 8), '#23406b'); add(new T.ConeGeometry(0.006, 0.02, 8), '#d9c48a', 0, -0.07, 0, PI); break;
      case 'craie': P = [X * 0.3, -0.07, 0.03]; RO = [0.2, 0, 0]; add(cyl(0.008, 0.008, 0.06, 8), '#ffffff'); break;
      case 'marteau': P = [X * 0.5, -0.01, 0.0]; RO = [VX, 0, 0]; add(cyl(0.015, 0.017, 0.34, 10), '#8a5a33', 0, 0.1, 0); add(box(0.075, 0.075, 0.15), '#5c6470', 0, 0.27, 0.0); break;
      case 'balai': P = [X * 0.4, 0, 0.0]; RO = [VX - 0.18, 0, 0]; add(cyl(0.014, 0.014, 1.25, 8), '#b98a52', 0, -0.4, 0); add(cyl(0.03, 0.05, 0.07, 10), '#7a4a2a', 0, -1.0, 0); add(cyl(0.045, 0.11, 0.17, 12), '#e0b45c', 0, -1.1, 0, 0, 0, 0, [1.4, 1, 0.6]); break;
      case 'pelle': P = [X * 0.4, 0, 0.0]; RO = [VX - 0.5, 0, 0]; add(cyl(0.015, 0.015, 1.0, 8), '#8a5a33', 0, -0.34, 0); add(box(0.17, 0.22, 0.014), '#7b8390', 0, -0.92, 0); add(box(0.13, 0.03, 0.03), '#8a5a33', 0, 0.17, 0); break;
      case 'arrosoir': upr = 1; P = [0, 0.0, 0.01]; RO = [0.42, 0, 0]; add(tor(0.05, 0.009, 14), '#2f6f5e', 0, -0.03, 0, 0, VX, 0); add(cyl(0.075, 0.085, 0.14, 14), '#3f8f76', 0, -0.14, 0); add(cyl(0.012, 0.02, 0.2, 8), '#3f8f76', 0, -0.11, 0.13, 0.95); add(cyl(0.035, 0.014, 0.03, 10), '#2f6f5e', 0, -0.05, 0.215, 0.95); break;
      case 'chiffon': P = [X * 0.2, -0.03, -0.045]; add(box(0.13, 0.12, 0.018), '#f0f4fa'); add(box(0.132, 0.02, 0.019), '#4c8bd6', 0, 0.035, 0); break;
      case 'cuillere': P = [X * 0.5, -0.01, -0.03]; RO = [VX, 0, 0]; add(cyl(0.007, 0.007, 0.2, 8), '#b98a52', 0, -0.05, 0); add(sph(0.022), '#b98a52', 0, -0.155, 0, 0, 0, 0, [1, 1.2, 0.5]); break;
      case 'pinceau': P = [X * 0.4, -0.06, 0.03]; RO = [0.25, 0, 0]; add(cyl(0.006, 0.008, 0.15, 8), '#b98a52'); add(new T.ConeGeometry(0.012, 0.035, 8), '#2b6cc3', 0, -0.09, 0, PI); break;
      case 'violon': chest = 1; P = [0.13, 0.27, 0.12]; RO = [-0.35, 0.55, -1.25]; add(sph(0.095, 14), '#a4582c', 0, -0.05, 0, 0, 0, 0, [1, 1.1, 0.35]); add(sph(0.075, 14), '#a4582c', 0, 0.09, 0, 0, 0, 0, [1, 1, 0.38]); add(box(0.026, 0.3, 0.018), '#3b2a1a', 0, 0.21, 0.028); add(box(0.03, 0.05, 0.03), '#3b2a1a', 0, 0.37, 0.024); break;
      /* archet : tenu par la hausse, la mèche du côté −z */ case 'archet': add(cyl(0.0042, 0.0036, 0.7, 6), '#6b3a1e', 0, 0.32, 0.008); add(box(0.008, 0.62, 0.002), '#f3ead6', 0, 0.33, -0.006); add(box(0.012, 0.05, 0.018), '#2a1a12', 0, 0.02, 0); add(box(0.009, 0.02, 0.016), '#2a1a12', 0, 0.655, 0); break;
      case 'guitare': chest = 1; P = [0.03, -0.13, 0.075]; RO = [0, 0, -1.2]; add(cyl(0.15, 0.15, 0.08, 22), '#c98a4a', 0, -0.05, 0, VX); add(cyl(0.115, 0.115, 0.08, 20), '#c98a4a', 0, 0.13, 0, VX); add(cyl(0.045, 0.045, 0.004, 16), '#3b2a1a', 0, 0.03, 0.041, VX); add(box(0.045, 0.42, 0.028), '#5b3b24', 0, 0.42, 0.02); add(box(0.065, 0.1, 0.026), '#3b2a1a', 0, 0.67, 0.02); break;
      case 'lettre_main': P = [X * 0.4, -0.09, 0.02]; RO = [0.1, 0, 0]; add(box(0.012, 0.13, 0.19), '#fbf3dd'); add(box(0.014, 0.024, 0.024), '#a5322e', 0, 0, 0); break;
      case 'journal': P = [X * 0.5, -0.05, 0]; RO = [0.2, 0, 0]; add(cyl(0.028, 0.028, 0.28, 12), '#efece2'); for (let k = -2; k < 3; k++) add(cyl(0.029, 0.029, 0.006, 12), '#8a8f9a', 0, k * 0.05, 0); break;
      case 'journal_ouvert': chest = 1; P = [0, 0.13, 0.33]; RO = [0.6, PI, 0]; for (const k of [-1, 1]) { add(box(0.285, 0.4, 0.005), '#efece2', k * 0.14, 0, 0, 0, -k * 0.16, 0); for (const f of [-1, 1]) { add(box(0.23, 0.03, 0.003), '#3d434f', k * 0.14, 0.15, f * 0.004, 0, -k * 0.16, 0); for (let j = 0; j < 7; j++) for (const u of [-1, 1]) add(box(0.1, 0.006, 0.002), '#9298a4', k * 0.14 + u * 0.06, 0.1 - j * 0.035, f * 0.004 + (u * k > 0 ? 0.009 : -0.009), 0, -k * 0.16, 0); } } break;
      case 'cle': P = [X * 0.4, -0.06, 0.01]; add(tor(0.022, 0.006, 14), '#c9a227', 0, 0.03, 0, 0, VX, 0); add(cyl(0.006, 0.006, 0.09, 8), '#c9a227', 0, -0.03, 0); add(box(0.006, 0.012, 0.022), '#c9a227', 0, -0.06, 0.012); add(box(0.006, 0.01, 0.018), '#c9a227', 0, -0.04, 0.011); break;
      case 'piece': P = [X * 0.3, -0.06, 0.03]; RO = [0, 0, VX]; add(cyl(0.024, 0.024, 0.005, 18), '#ffd166'); break;
      case 'billets': P = [X * 0.3, -0.07, 0.02]; for (let k = 0; k < 4; k++) add(box(0.004, 0.13, 0.065), ['#7fb58a', '#8fc49a'][k % 2], k * 0.006 - 0.009, 0, k * 0.004); break;
      case 'fleur': upr = 1; P = [0, 0.02, 0.02]; add(cyl(0.005, 0.005, 0.2, 6), '#4f8a3f', 0, 0.02, 0); for (let k = 0; k < 6; k++) add(sph(0.019, 8), '#ff8fb0', C(k * PI / 3) * 0.026, 0.13, S(k * PI / 3) * 0.026); add(sph(0.016, 8), '#ffd166', 0, 0.138, 0); break;
      case 'valise': upr = 1; P = [0, -0.1, 0.0]; RO = [0, VX, 0]; add(box(0.38, 0.27, 0.12), '#8a4f32', 0, -0.06, 0); add(box(0.385, 0.03, 0.125), '#5b3b24', 0, 0.02, 0); add(tor(0.035, 0.009, 12), '#5b3b24', 0, 0.09, 0); break;
      case 'sac': upr = 1; P = [0, -0.1, 0.0]; add(box(0.12, 0.24, 0.26), '#c8a26a', 0, -0.06, 0); add(tor(0.05, 0.006, 12), '#8a6a42', 0, 0.09, 0, 0, VX, 0); add(new T.CapsuleGeometry(0.022, 0.16, 4, 8), '#d99a4e', 0, 0.09, 0.05, 0.2); add(sph(0.03, 8), '#6fae4c', 0, 0.075, -0.05); break;
      case 'drapeau': upr = 1; P = [0, 0, 0.01]; add(cyl(0.01, 0.01, 0.6, 8), '#d8cfc0', 0, 0.2, 0); add(box(0.004, 0.17, 0.26), '#4cc9ff', 0, 0.4, -0.135); break;
      case 'pancarte': upr = 1; P = [0, 0, 0.02]; add(cyl(0.013, 0.013, 0.75, 8), '#a9794c', 0, 0.22, 0); add(box(0.5, 0.32, 0.02), '#fff6e0', 0, 0.68, 0.0, 0, s * 0, 0); add(box(0.36, 0.035, 0.024), '#c0392b', 0, 0.74, 0); add(box(0.28, 0.035, 0.024), '#23406b', 0, 0.66, 0); break;
      case 'casque': P = [X, -0.05, 0]; add(new T.SphereGeometry(0.11, 16, 8, 0, PI * 2, 0, PI / 2), '#ffd166', 0, -0.04, 0); add(cyl(0.13, 0.13, 0.012, 18), '#e0a800', 0, -0.04, 0.015); break;
      /* trois balles, placées à chaque image (mouvement-gestes.js) */ case 'balles': { const o = new T.Group(); ['#e4572e', '#f3c13a', '#2e86c1'].forEach((h, q) => { const m = new T.Mesh(new T.SphereGeometry(0.034, 16, 12), new T.MeshStandardMaterial({ color: h, roughness: 0.55 })); m.position.set((q - 1) * 0.07, -0.08, 0.2); o.add(m); }); o.userData.chest = 1; return o; }
      case 'cadran': chest = 1; P = [0, 0.02, 0.25]; RO = [-0.7, 0, 0]; add(cyl(0.13, 0.13, 0.03, 26), '#7d7f86', 0, 0, 0, VX); add(cyl(0.112, 0.112, 0.012, 26), '#e9e4d6', 0, 0, 0.014, VX); for (let k = 0; k < 12; k++) add(box(0.007, 0.018, 0.005), '#3a3f49', S(k * PI / 6) * 0.095, C(k * PI / 6) * 0.095, 0.022, 0, 0, -k * PI / 6); add(box(0.009, 0.085, 0.005), '#a5322e', 0.025, 0.03, 0.024, 0, 0, -0.7); break;
      default: return null;
    }
    let n = 0; geos.forEach(g => { n += g.attributes.position.count; }); const PP = new Float32Array(n * 3), N = new Float32Array(n * 3), CC = new Float32Array(n * 3); let o = 0; geos.forEach(g => { PP.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); CC.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; g.dispose(); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(PP, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(CC, 3));
    if (!MAT) MAT = new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad, side: T.DoubleSide }); const m = new T.Mesh(g, MAT); m.position.set(...P); m.rotation.set(...RO); m.userData.chest = chest; if (upr) { m.userData.upright = 1; m.userData.pos = m.position.clone(); m.userData.rot = m.rotation.clone(); } return m;
  }
  /* le médaillon : moitié pierre (long terme), moitié mercure (court terme), deux aiguilles */
  function medaillon(add, cyl, tor, box, sph) { const VX = PI / 2; add(tor(0.052, 0.0075, 26), '#c9a227'); add(cyl(0.05, 0.05, 0.012, 26), '#b08d1f', 0, 0, -0.004, VX); add(new window.THREE.CircleGeometry(0.044, 18, PI / 2, PI), '#8b8578', 0, 0, 0.0045); add(new window.THREE.CircleGeometry(0.044, 18, -PI / 2, PI), '#dfe9f2', 0, 0, 0.0045); add(box(0.004, 0.034, 0.003), '#3b2a1a', -0.012, 0.012, 0.007, 0, 0, 0.55); add(box(0.0035, 0.026, 0.003), '#1f6fb2', 0.013, 0.01, 0.007, 0, 0, -0.75); add(sph(0.006, 8), '#ffd166', 0, 0, 0.007); add(tor(0.032, 0.002, 22), '#8a6a14', 0, 0, -0.0105); add(cyl(0.02, 0.02, 0.003, 6), '#d9b84a', 0, 0, -0.0105, VX); add(cyl(0.008, 0.008, 0.004, 12), '#8a6a14', 0, 0, -0.0115, VX); add(tor(0.011, 0.003, 10), '#c9a227', 0, 0.063, 0); for (let k = 0; k < 8; k++) for (const s of [-1, 1]) add(tor(0.006, 0.0018, 8), '#d9b84a', s * (0.008 + k * 0.009), 0.073 + k * 0.0105, -0.001 * k, 0, k % 2 ? VX : 0, 0); }
  /* gestes nommés par l’objet que l’on a en main */
  const avec = (n, base, p) => { if (!G[n]) G[n] = Object.assign({}, G[base], { prop: p || n }); };
  avec('lettre', 'lit'); avec('carnet', 'note'); avec('billets', 'tend'); avec('pain', 'tend'); avec('verre', 'boit'); avec('tasse', 'boit'); avec('caisse', 'porte'); avec('colis', 'porte'); /* v23 : un colis est plus étroit qu’une caisse, les mains se resserrent jusqu’au carton */ G.colis.f = (c, t) => { c.R(0.207, 1.1, c.A.D + 0.24, 1, -0.5, -0.4); c.L(0.207, 1.1, c.A.D + 0.24, 1, -0.5, -0.4); c.q.sx -= 0.06; }; avec('fleur', 'tend'); avec('cle', 'tend'); avec('sac', 'porte'); avec('pelle', 'creuse'); avec('valise', 'porte');
  /* d’où vient chaque objet : poche, intérieur du manteau, sac ou derrière soi ; la main va l’y chercher et l’y remet */
  const SRC = {}; 'caisse colis valise sac pelle balai pancarte lanterne arrosoir marteau violon archet guitare drapeau casque cadran'.split(' ').forEach(k => { SRC[k] = 'sol'; }); 'telephone stylo carnet craie cle piece billets medaillon medaillon_main chiffon loupe cuillere pinceau combine balles'.split(' ').forEach(k => { SRC[k] = 'poche'; }); 'lettre lettre_main'.split(' ').forEach(k => { SRC[k] = 'manteau'; });
  window.MVGestes = { G, B, prop, list: Object.keys(G), REC, avance, source: k => SRC[k] || 'sac', JO };
})();
