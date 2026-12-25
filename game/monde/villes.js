/* LE POULS DES NATIONS · Terra Oeconomica — les plans des dix villes. Repère local : centre (0,0), −z vers le centre du monde (monorail,
   Aetheris-Fédéral), +z vers l’extérieur. Portes : nord (0,−84), est (78,−32), ouest (−78,−32). */
(() => {
  'use strict';
  const W = window.MVW, { Plan, pick } = W, PI = Math.PI, H = PI / 2, G = W.G;
  const V = {}; W.plans = V;
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  /* petit marché : deux étals tournés vers la place, et le panneau où chacun affiche ses nouvelles */
  const marche = (P, L, label) => L.forEach(([x, z, c, ry], i) => { const r = ry != null ? ry : face(x, z, 0, 0), poser = (n, a, b, w, d, q) => { const B = { x: a, z: b, ry: r, hw: w, hd: d }; if (!P.freeC(a, b, Math.hypot(w, d) + 0.25, false) || P.hitStreet(B, 0.15)) return false; return P.prop(n, a, b, r, q, 1) !== false; }; if (!poser('stall', x, z, 1.7, 1.3, { color: c })) return; if (!i && label) { const u = Math.cos(r), v = Math.sin(r); for (const [a, b] of [[3.1, 1.1], [-3.1, 1.1], [3.6, 0], [-3.6, 0], [3.1, 2.4], [-3.1, 2.4]]) if (poser('chevalet', x + u * a + v * b, z - v * a + u * b, 0.75, 0.35, { label })) break; } });
  const pol = (a, r) => [Math.sin(a * PI / 180) * r, -Math.cos(a * PI / 180) * r];
  /* éléments communs : gare du monorail, arches d’entrée, panneaux */
  const commun = (P, name, color, o = {}) => {
    const sx = o.sx || 24, sz = -G.RING0 + Math.sqrt(G.RAIL0 * G.RAIL0 - sx * sx), a = Math.atan2(sx, sz + G.RING0); /* place de la gare inchangée dans la ville (terre, v19) */
    P.place({ id: 'gare', x: sx, z: sz, ry: a, w: 14, d: 7, style: 'station', accent: color, label: 'GARE · ' + name.toUpperCase(), kind: 'gare' });
    P.spawn = { x: 0, z: -69, ry: 0 };
    P.street([[0, -81.6], [sx + 6, -81.6]], 4.2, { nobuild: 1, bare: 1, foot: 1 });
    P.porte = (x, z, ry, back) => { const c = Math.cos(ry), s = Math.sin(ry); for (const k of [-7.4, 7.4]) P.solid.push({ x: x + k * c, z: z - k * s, r: 1.15, h: 6, col: 1 }); P.props.push({ name: 'porte', x, z, ry, q: { label: name, color, back } }); };
    P.porte(0, -75, PI, 'Vers Aetheris'); if (!o.noEW) { P.porte(72, -32, H); P.porte(-72, -32, -H); }
  };

  /* ============ 1 · LUMINA-NOX : au nord, la ville de verre ; au sud, le quartier oublié ============ */
  V.lumina = P => {
    Object.assign(P, { name: 'Lumina-Nox', ground: ['slabs', '#c3cbda'], road: ['asphalt', '#565d6e'], walk: ['slabs', '#dfe5ef'], mark: '#f2f4f8', far: '#a9bcd8' });
    commun(P, 'Lumina-Nox', '#4cc9ff');
    /* le sol de Nox : terre battue et vieux béton */
    P.pave('concrete', '#a39a8c', W.clipDisc(P.disc(87.5, 64), 20.2)); P.nox = 18.4;
    P.street([[0, -84], [0, -32]], 10).street([[-78, -32], [78, -32]], 10).street([[-42, -70], [-42, 66]], 8).street([[42, -70], [42, 66]], 8).street([[-72, 14], [72, 14]], 8).street([[0, 14], [0, 78]], 8).street([[-60, 50], [60, 50]], 8);
    P.pave('herring', '#cfd6e4', P.rect(-37.8, -26.8, 37.8, 9.8)); P.plaza = P.rect(-37.8, -26.8, 37.8, 9.8);
    P.place({ id: 'musee', x: -29.6, z: -8.5, ry: H, w: 19, d: 14, style: 'modern', floors: 5, label: 'MUSÉE DES NATIONS', accent: '#4cc9ff', wall: '#e9edf3' });
    P.place({ id: 'biblio', x: 29.2, z: -8.5, ry: -H, w: 19, d: 15, style: 'tech', floors: 4, label: 'BIBLIOTHÈQUE', accent: '#ffd166' });
    P.place({ id: 'institut', x: -18, z: -48, ry: 0, w: 20, d: 15, style: 'tower', floors: 16, label: 'INSTITUT DU DÉVELOPPEMENT', accent: '#4fd1a5' });
    P.place({ id: 'archives', x: 18, z: -47.5, ry: 0, w: 17, d: 14, style: 'modern', floors: 5, label: 'ARCHIVES STATISTIQUES', square: 1, wall: '#cfd6e2', accent: '#a78bfa' });
    P.place({ id: 'dispensaire', x: -19.5, z: 28.4, ry: PI, w: 15, d: 13, style: 'brick', floors: 2, label: 'DISPENSAIRE DE NOX', wall: '#b9a08c', noawn: 1 });
    P.place({ id: 'ecole', x: 20, z: 28.4, ry: PI, w: 16, d: 13, style: 'brick', floors: 2, roof: 'gable', label: 'ÉCOLE DE NOX', wall: '#c08e76' });
    P.place({ id: 'cafe', x: 60.5, z: -6, ry: -H, w: 15, d: 12, style: 'modern', floors: 4, label: 'CAFÉ DES DEUX RIVES', accent: '#ff8a5a', kind: 'cafe', wall: '#e8dccb' });
    P.prop('screen', 0, 6.6, PI, { w: 15, h: 7.4, y: 1.8, kind: 'gdp', both: 1 }, 1);
    P.prop('fountain', 0, -14.6, 0, { color: '#dfe6f2' }, 1); P.prop('borne', 9.5, 2.5, PI, { kind: 'log', color: '#4cc9ff' }, 1); P.kiosk = [9.5, 2.5];
    for (const s of [-1, 1]) { P.prop('planterTree', s * 14.5, -21.5, 0, {}); P.prop('planterTree', s * 14.5, -1.6, 0, {}); P.prop('planterTree', s * 14.5, 5.4, 0, {}); P.prop('bench', s * 9.4, -20.8, 0, { color: '#8a97b5' }); P.prop('bench', s * 13.8, -14.6, -s * H, { color: '#8a97b5' }); P.prop('flag', s * 11.5, 6.6, 0, { color: '#2b5a94', stripe: '#4cc9ff' }); P.prop('lampModern', s * 7.6, -24.6); P.prop('lampModern', s * 19, -24.6); }
    P.zone(0, -8.5, 76, 37);
    /* la place de Nox : pompe, bancs dépareillés, étals */
    P.prop('well', 10.6, 62.4, 0.2); P.prop('bench', 6.6, 58.2, 0.5, { color: '#7a5a40' }); P.prop('bench', 15.4, 58.4, -0.6, { color: '#6b5a48' }); P.prop('stall', -10.6, 62.6, 0.3, { color: '#8a7a5a' }); P.prop('crates', -16.8, 58.6, 0.5); P.prop('barrels', -6.6, 58.4, 0.2); P.prop('dumpster', 20.8, 63.4, 0.2); P.zone(0, 62.5, 44, 14);
    P.nila = [6.5, 61];
    const C = ['#4cc9ff', '#a78bfa', '#ff6b9a', '#4fd1a5', '#ffd166'];
    P.fill((r, st, si, side, s) => { const q = P.at(st, s); if (q[1] > 12.5 && !(Math.abs(q[1] - 14) < 1 && side < 0)) return r() < 0.5 ? { style: 'brick', w: 8 + r() * 3.4, d: 8 + r() * 1.6, floors: 1 + Math.floor(r() * 3), ground: r() < 0.25 ? 'shop' : 'home', roof: r() < 0.6 ? 'gable' : '', wall: pick(r, ['#a58b78', '#9c8674', '#b09886', '#8f8276']), space: 0.4 + r() * 2.4 } : { style: 'cottage', w: 7.4 + r() * 2, d: 7 + r(), floors: 1 + (r() < 0.4 ? 1 : 0), wall: pick(r, ['#cdbfa6', '#bfae96', '#c9b8a0']), space: 0.6 + r() * 3 }; return r() < 0.44 ? { style: 'tower', w: 12 + r() * 4, d: 12 + r() * 3, floors: 10 + Math.floor(r() * 13), accent: pick(r, C) } : { style: 'modern', w: 11 + r() * 6, d: 11 + r() * 3, floors: 5 + Math.floor(r() * 6), balc: r() < 0.5, square: r() < 0.5, accent: pick(r, C) }; });
    const nord = (x, z) => z < 19, sud = (x, z) => z > 17;
    P.line([['lampModern', 15, 0.8], ['trafficlight', 999, 0.6], ['bollard', 13, 0.45], [['trash', 'hydrant', 'bench'], 23, 0.85], ['planterTree', 19, 1.35, { p: 0.8 }], ['bikeRack', 61, 1.0, { p: 0.5 }], ['busstop', 83, 1.4, { p: 0.9 }]], { ok: nord });
    P.line([['lampWood', 24, 0.8], [['crates', 'barrels', 'dumpster', 'pallet', 'boxes', 'trash'], 15, 1.2, { p: 0.8 }]], { ok: sud });
    P.cars(0.3); P.scatter(22, ['birch', 'oak3', 'planter', 'bush'], { crown: 1, ok: nord }); P.scatter(20, ['bush', 'oak2', 'rockS', 'stump'], { crown: 1, ok: sud });
    marche(P, [[-18, 1, '#2b5a94'], [-10, -15, '#d79a2b']], 'MARCHÉ DU MATIN');
  };

  /* ============ 2 · CENDRÉBLÉ-SUR-FIEF : la vallée de blé, ses moulins, ses registres ============ */
  V.cendre = P => {
    Object.assign(P, { name: 'Cendréblé-sur-Fief', ground: ['grass', '#a9c862'], road: ['cobble', '#c2b49c'], walk: ['dirt', '#c9a877'], walkW: 1.1, far: '#d8c39a', noline: 1 });
    commun(P, 'Cendréblé', '#e9b949', {});
    P.street([[0, -84], [2.5, -66], [-1.5, -46], [0, -26]], 6.5).street([[-78, -32], [-60, -31], [-42, -23], [-20, -11]], 6.5).street([[78, -32], [60, -31], [42, -23], [20, -11]], 6.5).circle(20, 6.5, 36, 0, PI * 2, 0, -6).street([[0, 14], [-4, 28], [0, 46]], 6).street([[17, 5], [30, 17], [44, 33]], 6).street([[-17, 5], [-30, 17], [-44, 34], [-50, 44]], 6);
    P.pave('cobble', '#d3c6ae', P.disc(16.9, 40, 0, -6));
    P.prop('well', 0, -6, 0.3, {}, 1); P.prop('borne', 7, -1, PI * 0.8, { kind: 'gdp', color: '#ffd166' }, 1); P.kiosk = [7, -1];
    P.prop('stall', -8.5, -11.5, 0.7, { color: '#c4473a' }); P.prop('stall', 8.8, -12, -0.7, { color: '#d79a2b' }); P.prop('stall', -9, 1.4, 2.3, { color: '#2f6f5e' }); P.prop('barrels', 3.6, 6.2, 0.2); P.prop('hay', -3.4, 6.6, 0.4); P.prop('pumpkins', -13.2, -5.4, H); P.prop('bench', 4.2, -11.5, 2.5, { color: '#8a5a33' }); P.prop('bench', -4.4, -1, 0.7, { color: '#8a5a33' }); P.prop('sacks', 12.8, -5.4, -H);
    P.zones.push({ x: 0, z: -6, r: 17 });
    P.place({ id: 'commune', x: -23.2, z: -29.2, ry: PI / 4, w: 13, d: 11, style: 'cottage', label: 'MAISON COMMUNE' });
    P.place({ id: 'forge', x: 23.4, z: -29.4, ry: -PI / 4, w: 14, d: 12, style: 'cottage', label: 'FORGE DE TOMAS', wall: '#e9d3a9' });
    P.place({ id: 'grenier', x: -39.2, z: 1.4, ry: 0.77, w: 15, d: 16, style: 'barn', label: 'GRENIER COMMUNAL' });
    P.place({ id: 'cafe', x: 41.6, z: -7.6, ry: PI + 0.49, w: 14, d: 11, style: 'cottage', label: 'AUBERGE DU BOISSEAU', kind: 'cafe', wall: '#f3e7cc' });
    P.place({ id: 'monastere', x: 0, z: 64, ry: PI, w: 15, d: 22, style: 'abbey', label: 'ABBAYE DES REGISTRES' });
    /* la ferme et la charrue de Tomas */
    P.pave('dirt', '#c9a877', P.disc(10.5, 26, 49, 41)); P.ferme = [49, 42.5]; P.prop('hay', 44.6, 47.6, 0.3); P.prop('hay', 55.6, 36.6, 1.1); P.prop('wheelbarrow', 55.4, 41.5, 1.8); P.prop('poules', 46.4, 41.4); P.prop('sacks', 52.6, 47.8, 0.2);
    P.lots.push({ style: 'barn', w: 13, d: 10, box: { x: 64, z: 50, ry: -2.2, hw: 6.5, hd: 5 }, seed: 5 }); P.solid.push({ x: 64, z: 50, ry: -2.2, hw: 6.5, hd: 5, tall: 1 }); P.lots.push({ style: 'cottage', w: 9, d: 8, floors: 2, thatch: 1, box: { x: 65, z: 31, ry: -1.35, hw: 4.5, hd: 4 }, seed: 8 }); P.solid.push({ x: 65, z: 31, ry: -1.35, hw: 4.9, hd: 4.4, tall: 1 });
    const pen = (x0, z0, x1, z1, list) => { const n = Math.round((x1 - x0) / 2.1), m = Math.round((z1 - z0) / 2.1); for (let i = 0; i < n; i++) for (const z of [z0, z1]) P.prop('fence', x0 + (i + 0.5) * (x1 - x0) / n, z, 0, {}, 1); for (let i = 0; i < m; i++) for (const x of [x0, x1]) P.prop('fence', x, z0 + (i + 0.5) * (z1 - z0) / m, H, {}, 1); list.forEach(([k, x, z, r]) => P.prop(k, x, z, r, {}, 1)); P.zone((x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0); };
    pen(28, 47, 40.6, 59.6, [['vache', 31.5, 51, 0.6], ['vache', 36.4, 54, 2.4], ['vache', 32.4, 56.4, -0.8]]); pen(43, 58, 53.5, 66.4, [['mouton', 46, 61, 0.3], ['mouton', 49.5, 63.2, 1.8], ['mouton', 51, 60.4, -1.2], ['mouton', 46.6, 64.2, 2.6]]);
    /* fouilles */
    P.pave('dirt', '#c4a06d', P.rect(-61, 47, -39, 64)); P.prop('fouilles', -50, 56, PI, {}, 1); P.fouilles = [-50, 48.6]; P.prop('tent', -64.5, 52, 1.2); P.zone(-50, 55, 23, 19);
    /* champs */
    const champ = (x0, z0, x1, z1, c) => { P.pave('crops', c, P.rect(x0, z0, x1, z1), { h: 0.02 }); P.zone((x0 + x1) / 2, (z0 + z1) / 2, x1 - x0 + 1, z1 - z0 + 1); };
    champ(-76, -14, -56, 4, '#e2c25a'); champ(-76, 8, -62, 30, '#8fbf52'); champ(58, -12, 78, 6, '#dcb64e'); champ(12, 48, 25, 72, '#9ac85a'); champ(-32, 46, -14, 60, '#e2c25a');
    P.prop('windmill', -30, 70.5, 0.4, {}, 1); P.prop('windmill', 73, 15, -0.9, {}, 1); P.prop('windmill', -73, -62 + 14, 0.9);
    P.fill((r, st) => ({ style: 'cottage', w: 8 + r() * 2.6, d: 7.2 + r() * 1.4, floors: r() < 0.72 ? 2 : 1, thatch: r() < 0.32, walk: 2.4 }), { walk: 2.2 });
    P.line([['lampWood', 15, 0.8], [['barrel', 'sacks', 'stonepile', 'lumber', 'crates', 'barrels'], 17, 1.3, { p: 0.75 }]]);
    P.scatter(46, ['oak1', 'oak2', 'autumn', 'oak3', 'birch'], { crown: 1 }); P.scatter(60, ['bush', 'flower', 'bush', 'rockS', 'stump'].filter(k => W.decor[k]), { clear: 0.7 });
  };

  /* ============ 3 · FORGÉDON & ACADÉMIA : usines en ruine à relever (à l’est et à l’ouest), ville d’études au sud ============ */
  V.forge = P => {
    Object.assign(P, { name: 'Forgédon & Académia', ground: ['concrete', '#b7ab9a'], road: ['asphalt', '#66625e'], walk: ['slabs', '#cfc4b2'], mark: '#f1e6cf', far: '#b98a72' });
    commun(P, 'Forgédon', '#ff8a3d');
    /* Académia : pelouses et dalles claires */
    P.pave('grass', '#9cc878', W.clipDisc(P.disc(87.5, 64), 30.2)); P.aca = 28;
    P.street([[0, -84], [0, 44]], 10).street([[-78, -32], [78, -32]], 9).street([[-38, -32], [-38, 58]], 8).street([[38, -32], [38, 58]], 8).street([[-64, 26], [64, 26]], 8);
    P.place({ id: 'universite', x: 0, z: 63, ry: PI, w: 23, d: 16, style: 'classic', label: 'ACADÉMIA', wall: '#f0dcbc', trim: '#fff6e6', roofC: '#8f5a3c' });
    P.place({ id: 'ateliers', x: -54.5, z: -5, ry: H, w: 23, d: 19, style: 'factory', h: 8.5, label: 'ATELIERS DE FORGÉDON', wall: '#a9705a', trim: '#e8d8c0' });
    P.place({ id: 'temoin', x: 52.6, z: -7, ry: -H, w: 18, d: 15, style: 'factory', h: 7, label: 'USINE-TÉMOIN', wall: '#b58468', trim: '#f0e2cc', flat: 1 });
    P.place({ id: 'plan', x: -16.4, z: -9, ry: H, w: 21, d: 15, style: 'brick', floors: 3, label: 'MAISON DE LA RECONSTRUCTION', wall: '#b97e66' });
    P.place({ id: 'foyer', x: 16.6, z: -9.6, ry: -H, w: 15, d: 14, style: 'brick', floors: 4, label: 'FOYER DES OUVRIERS', wall: '#a86f5c' });
    P.place({ id: 'cafe', x: -20, z: 40, ry: PI, w: 15, d: 13, style: 'haussmann', floors: 2, label: 'CAFÉ DES ÉTUDES', kind: 'cafe', wall: '#eadcc0' });
    /* ruines et chantiers */
    P.prop('ruine', -58, -56, 0.4, { w: 15, d: 11, seed: 3 }); P.prop('ruine', 57, -57, -0.3, { w: 14, d: 12, seed: 8 }); P.prop('ruine', 62, 9.5, 0.1, { w: 13, d: 9, seed: 5 }); P.prop('ruine', -61, 14.6, -0.1, { w: 12, d: 8, seed: 12 });
    P.prop('echafaud', -22, -47, 0, { w: 13, d: 10, seed: 4 }); P.prop('echafaud', 23, -47.4, 0, { w: 13, d: 10, seed: 9 }); P.prop('crane', -36.2, -60, 0.6); P.prop('crane', 72, -18, -0.5);
    P.prop('fountain', 20, 41, 0, { color: '#f3e6cc' }); P.pave('slabs', '#e6d8bd', P.disc(9, 30, 20, 41)); P.prop('borne', 9.4, 34.2, PI * 0.85, { kind: 'solow', color: '#ffb347' }, 1); P.kiosk = [9.4, 34.2]; for (const [x, z] of [[12.4, 47], [28.4, 47.4], [28.6, 35]]) P.prop('oak3', x, z, x); P.prop('bench', 20, 48.4, PI, { color: '#8a5a33' }); P.prop('bench', 13, 41, H, { color: '#8a5a33' }); P.zones.push({ x: 20, z: 41, r: 10 });
    for (const [x, z, r] of [[-52, 40, 0.3], [-60, 47, 0], [52, 40, 0.1], [61, 46, 0]]) P.prop('bench', x, z, r, { color: '#8a5a33' }); P.prop('statue', -52, 48, 0.4); P.prop('statue', 54, 49, -0.4);
    P.prop('watertower', -70, -14); P.prop('silo', 68, -40); P.prop('tank', -72, 5); P.stacks = [[-68.5, -24, 15]]; P.stacks.forEach(([x, z]) => P.solid.push({ x, z, r: 1.6, tall: 1 }));
    P.fill((r, st, si, side, s) => { const q = P.at(st, s); return q[1] > 27 ? { style: r() < 0.6 ? 'haussmann' : 'classic', w: 10 + r() * 3, d: 9 + r() * 2, floors: 2 + Math.floor(r() * 2), ground: r() < 0.4 ? 'shop' : 'home', wall: pick(r, ['#eadcc0', '#e6d3b4', '#f0e4cc']), porch: 2, space: 2 + r() * 3 } : { style: 'brick', w: 9 + r() * 4, d: 8.6 + r() * 2.4, floors: 1 + Math.floor(r() * 3), ground: r() < 0.3 ? 'shop' : 'home', roof: r() < 0.4 ? 'gable' : '', wall: pick(r, ['#a56f5c', '#946656', '#8d7568']), space: 1 + r() * 4 }; });
    P.line([['lampClassic', 17, 0.8], [['crates', 'barrels', 'pallet', 'lumber', 'gravats', 'gravats'], 13, 1.4, { p: 0.85 }], ['busstop', 77, 1.4]], { ok: (x, z) => z < 24 });
    P.line([['lampClassic', 15, 0.8], [['bench', 'planter', 'trash'], 17, 1.1, { p: 0.85 }], ['bikeRack', 31, 1.0]], { ok: (x, z) => z > 28 });
    P.cars(0.16); P.scatter(20, ['gravats', 'rockS', 'gravats', 'stonepile'], { ok: (x, z) => z < 22 }); P.scatter(34, ['oak1', 'oak3', 'birch', 'cypress', 'blossom'], { crown: 1, ok: (x, z) => z > 30 });
    marche(P, [[-8, 17, '#c4473a'], [29, 41, '#2f6f5e']], 'ON EMBAUCHE');
  };

  /* ============ 4 · IDEON : campus futuriste ============ */
  V.ideon = P => {
    Object.assign(P, { name: 'Idéon', ground: ['grass', '#8fd07a'], road: ['concrete', '#cbd1e0'], walk: ['slabs', '#dfe3ee'], mark: '#b9a8ff', far: '#d3d9f2' });
    commun(P, 'Idéon', '#a78bfa');
    P.circle(33, 7.5, 48).street([[0, -84], [0, -33]], 9).street([[-78, -32], [-54, -23], [-30.6, -12.4]], 8).street([[78, -32], [54, -23], [30.6, -12.4]], 8).street([[-30.6, 12.4], [-52, 24], [-64, 34]], 7).street([[30.6, 12.4], [52, 24], [64, 34]], 7);
    P.street([[0, -29], [0, -11.4]], 4, { nobuild: 1, foot: 1, nocar: 1 }).street([[0, 29], [0, 11.4]], 4, { nobuild: 1, foot: 1, nocar: 1 }).street([[-29, 0], [-11.4, 0]], 4, { nobuild: 1, foot: 1, nocar: 1 }).street([[29, 0], [11.4, 0]], 4, { nobuild: 1, foot: 1, nocar: 1 }).circle(11.2, 3.2, 32, 0, PI * 2, 0, 0, { nobuild: 1, foot: 1, nocar: 1, bare: 1 });
    P.prop('globe', 0, 0, 0, { ball: '#b9a8ff' }, 1);
    for (const a of [45, 135, 225, 315]) { const [x, z] = pol(a, 14.6); P.prop('bench', x, z, face(x, z, 0, 0), { color: '#b9a8d8' }); const [u, v] = pol(a, 21.5); P.prop('blossom', u, v, a); const [m, n] = pol(a + 19, 24); P.prop('birch', m, n, a); const [c, d] = pol(a - 19, 24); P.prop('oak3', c, d, a, { color: '#8fd67a' }); }
    const at = (a, d, o) => { const [x, z] = pol(a, 40 + d / 2); P.place(Object.assign({ x, z, ry: face(x, z, 0, 0), d, style: 'tech' }, o)); };
    at(34, 19, { id: 'bourse', w: 22, floors: 3, label: 'BOURSE DES CAPITAUX', accent: '#4fd1a5', round: 0.42 });
    at(326, 17, { id: 'brevets', w: 18, floors: 5, label: 'OFFICE DES BREVETS', accent: '#ffd166' });
    at(94, 15, { id: 'calque', w: 18, floors: 4, label: 'LABORATOIRES CALQUE', accent: '#ff8fc0' });
    at(180, 17, { id: 'mara', w: 23, floors: 4, label: 'LABORATOIRE DE MARA', accent: '#7df9ff', twist: 0.4 });
    at(266, 14, { id: 'fondation', w: 17, floors: 6, label: 'FONDATION PÉRENNE', accent: '#a78bfa', step: 0.02 });
    at(148, 12, { id: 'cafe', w: 14, floors: 2, label: 'CAFÉ EURÊKA', accent: '#ff9a7a', kind: 'cafe' });
    P.prop('borne', 6.4, -14.4, PI, { kind: 'code', color: '#b79cff' }, 1); P.kiosk = [6.4, -14.4];
    P.zones.push({ x: 0, z: 0, r: 28.5 });
    P.fill((r) => ({ style: r() < 0.7 ? 'tech' : 'modern', w: 13 + r() * 5, d: 11 + r() * 3, floors: 2 + Math.floor(r() * 5), accent: pick(r, ['#a78bfa', '#5ab8e8', '#6fd3a8', '#ff9a7a', '#ff8fc0']), balc: 1, wall: pick(r, ['#f5f7fb', '#eef0fa', '#f7f2fb']) }), { walk: 3.4 });
    P.line([['lampModern', 14, 0.8], ['bikeRack', 47, 1.0, { p: 0.7 }], [['bench', 'planter', 'trash'], 21, 1.1], ['blossom', 17, 2.3, { s: 0.72 }]]);
    P.cars(0.12, 8); P.scatter(40, ['blossom', 'birch', 'oak3', 'cypress'], { crown: 1 }); P.scatter(34, ['bush', 'flower', 'planter'].filter(k => W.decor[k]));
    marche(P, [[14, 5, '#7a3b6b'], [-14, -5, '#2b5a94']], 'IDÉES À PARTAGER');
  };

  /* ============ 5 · SOLYRA-LES-MINES : la montagne, la mine et le premier parc solaire ============ */
  V.solyra = P => {
    Object.assign(P, { name: 'Solyra-les-Mines', ground: ['grass', '#8fb861'], road: ['cobble', '#a9a294'], walk: ['dirt', '#b99a6c'], walkW: 1.2, far: '#a98a5c', noline: 1 });
    commun(P, 'Solyra', '#61e294');
    P.circle(18, 7, 34, 0, PI * 2, 0, -10).street([[0, -84], [-3, -62], [3, -44], [0, -28]], 7).street([[-78, -32], [-58, -31], [-38, -20], [-18, -12]], 7).street([[78, -32], [58, -31], [38, -20], [18, -12]], 7).street([[-15, -1], [-30, 10], [-40, 20]], 6).street([[-33, 13], [-25, 27], [-21, 40]], 5).street([[15, -1], [28, 12], [34, 30], [38, 46]], 6);
    P.pave('cobble', '#c9c2b2', P.disc(14.6, 36, 0, -10)); P.prop('fountain', 0, -10, 0, { color: '#cfd3c4' }, 1); P.prop('borne', 8.6, -17.4, -2.4, { kind: 'climate', color: '#8dffb0' }, 1); P.kiosk = [8.6, -17.4]; for (const a of [60, 120, 240, 300]) { const [x, z] = pol(a, 10.4); P.prop('bench', x, z - 10, face(x, z, 0, 0), { color: '#8a5a33' }); } P.zones.push({ x: 0, z: -10, r: 14.8 });
    P.place({ id: 'conseil', x: 0, z: 30, ry: PI, w: 21, d: 17, style: 'classic', label: 'CONSEIL RÉGIONAL', wall: '#eef0e2', trim: '#ffffff', roofC: '#5f8f6a' });
    P.place({ id: 'direction', x: -42, z: -38, ry: 0.35, w: 16, d: 13, style: 'modern', floors: 5, label: 'DIRECTION DE LA MINE', wall: '#b9b2a6', accent: '#ff8a5a' });
    P.place({ id: 'mine', x: -60, z: 30, ry: 1.95, w: 16, d: 14, style: 'mine', label: '', kind: 'mine' });
    P.place({ id: 'climat', x: 52, z: 4, ry: -1.95, w: 20, d: 15, style: 'eco', label: 'STATION CLIMATIQUE' });
    P.place({ id: 'cafe', x: 24, z: -36.5, ry: -0.6, w: 13, d: 11, style: 'chalet', label: 'LE REFUGE', kind: 'cafe' });
    P.prop('pallet', -46, 40, 0.3); P.prop('barrels', -52, 44, 1); P.prop('stonepile', -40, 28.5, 0.4); P.prop('stonepile', -53, 17, 1.2);
    /* maison de garde : la dernière halte d’Hector */
    P.pave('dirt', '#b99a6c', P.disc(9.4, 24, 41, 53)); P.place({ id: 'garde', x: 46.6, z: 63, ry: -2.6, w: 12, d: 10, style: 'chalet', label: 'MAISON DE GARDE' }); P.prop('lumber', 33.6, 49.4, 0.8); P.prop('bench', 33.6, 57, 1.9, { color: '#8a5a33' }); P.zones.push({ x: 40, z: 52, r: 8.6 });
    /* le parc solaire de Maya */
    P.pave('dirt', '#b99a6c', P.rect(-34, 45, -8, 68)); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) P.prop('solarPanel', -30.6 + i * 6.2, 48.6 + j * 5.4, 0, {}, 1); P.parc = [-21, 42.6]; P.zone(-21, 56.5, 27, 25); P.zone(-21, 42.6, 6, 4);
    P.prop('windturbine', 12, 72, 0.3); P.prop('windturbine', 74, 24, 0.3);
    P.fill((r) => ({ style: r() < 0.82 ? 'chalet' : 'eco', w: 9 + r() * 3, d: 8 + r() * 1.6, floors: 2 + (r() < 0.25 ? 1 : 0), green: r() < 0.4, space: 2 + r() * 3, dome: 0, gap: 1.4 }), { walk: 3 });
    P.line([['lampWood', 16, 0.8], [['lumber', 'stump', 'bench', 'rockS', 'barrel'], 19, 1.2, { p: 0.8 }]]);
    P.scatter(130, ['pine', 'pine', 'pine', 'oak2', 'birch', 'pine'], { crown: 0.8, clear: 1.4 }); P.scatter(60, ['bush', 'flower', 'rockS', 'rockL', 'stump'].filter(k => W.decor[k]));
    marche(P, [[21, -21, '#2f6f5e'], [-16, 7, '#d79a2b']], 'FROMAGE ET MIEL');
  };

  /* ============ 6 · CHRONOPOLIS : la ville des horloges, usines à l’arrêt et volets baissés ============ */
  V.chrono = P => {
    Object.assign(P, { name: 'Chronopolis', ground: ['concrete', '#b3aea4'], road: ['asphalt', '#5b5e66'], walk: ['slabs', '#c9c3b6'], mark: '#efe6cc', far: '#a08878' });
    commun(P, 'Chronopolis', '#e0a85a');
    P.street([[0, -84], [0, -32]], 10).street([[-78, -32], [78, -32]], 9).street([[-14, -32], [-14, 50]], 7).street([[14, -32], [14, 50]], 7).street([[-70, 9], [70, 9]], 8).street([[-62, 50], [62, 50]], 8).street([[-48, -32], [-48, 50]], 8).street([[48, -32], [48, 50]], 8);
    /* le Mail des Heures : une allée, douze repères, une tour au bout */
    P.pave('herring', '#d6cbb6', P.rect(-10.2, -27.2, 10.2, 4.8)); P.pave('herring', '#d6cbb6', P.rect(-10.2, 13.2, 10.2, 45.8));
    for (const [z0, n] of [[-22, 4], [18.6, 4]]) for (let i = 0; i < n; i++) for (const k of [-1, 1]) { P.prop(i % 2 ? 'clock' : 'lampClassic', k * 8.4, z0 + i * 7, 0, {}); if (i % 2 === 0) P.prop('planterTree', k * 8.2, z0 + 3.4 + i * 7, 0, {}); else P.prop('bench', k * 7.8, z0 + 3.4 + i * 7, -k * H, { color: '#7a5a40' }); }
    P.prop('fountain', 0, -11, 0, { color: '#e2d8c6', s: 0.8 }, 1); P.prop('borne', 4.6, -22.4, PI, { kind: 'cycle', color: '#ffc26b' }, 1); P.kiosk = [4.6, -22.4]; P.prop('screen', 0, 41, PI, { w: 11, h: 5.6, y: 1.8, kind: 'unemp', both: 1 }, 1);
    P.zone(0, -11, 21, 32); P.zone(0, 29.5, 21, 33);
    P.place({ id: 'tour', x: 0, z: 66, ry: PI, w: 13, d: 13, style: 'tour', label: 'TOUR DES HORLOGES', wall: '#b07a5e' });
    for (const [dx, dz, r] of [[0, -6.62, PI], [0, 6.62, 0], [-6.62, 0, -H], [6.62, 0, H]]) P.props.push({ name: 'cadran', x: dx, z: 66 + dz, ry: r, q: { dy: 19.2, r: 2.7 } });
    P.place({ id: 'bureau', x: 29.4, z: -11, ry: -H, w: 21, d: 15, style: 'modern', floors: 5, label: 'BUREAU DE LA CONJONCTURE', accent: '#e0a85a', wall: '#dcd6ca' });
    P.place({ id: 'usine', x: -31.4, z: -11.4, ry: H, w: 24, d: 19, style: 'factory', h: 8.6, label: 'MANUFACTURE MÉRIDIENNE', wall: '#a5705c', trim: '#ddd2bf' });
    P.place({ id: 'agence', x: 29.2, z: 30, ry: -H, w: 20, d: 15, style: 'brick', floors: 3, label: 'AGENCE POUR L’EMPLOI', wall: '#b88672' });
    P.place({ id: 'logis', x: -28.6, z: 22.2, ry: H, w: 14, d: 13.4, style: 'brick', floors: 5, label: 'IMMEUBLE DES QUARTS', wall: '#a86f5c' });
    P.place({ id: 'cafe', x: -28, z: 38.0, ry: H, w: 13.4, d: 12.4, style: 'haussmann', floors: 3, label: 'LE QUART D’HEURE', kind: 'cafe', wall: '#e2d3b6' });
    P.prop('chevalet', -18.6, -1.6, H, { label: 'USINE FERMÉE' }); P.prop('chevalet', -18.4, 14.6, H, { label: 'BAIL À CÉDER' }); P.prop('chevalet', 18.6, 14.8, -H, { label: 'PAS D’EMBAUCHE' });
    P.stacks = [[-60.6, -24, 18], [-57.2, -24, 15]]; P.stacks.forEach(([x, z]) => P.solid.push({ x, z, r: 1.6, tall: 1 })); P.froid = 1;
    P.prop('watertower', 66, -12); P.prop('tank', -66, -14); P.prop('tank', -66, -6.6); P.prop('container', 62, 22, 0.1); P.prop('container', 65.4, 22, 0.05); P.prop('crane', -66, 30, 0.8);
    P.fill((r) => r() < 0.24 ? { style: 'factory', w: 14 + r() * 4, d: 12, h: 6.4, wall: pick(r, ['#a5705c', '#97766a', '#8a7a72']) } : { style: r() < 0.72 ? 'brick' : 'haussmann', w: 9 + r() * 4, d: 9 + r() * 2.6, floors: 2 + Math.floor(r() * 3), ground: r() < 0.5 ? 'shop' : 'home', roof: r() < 0.5 ? 'gable' : '', wall: pick(r, ['#b07a66', '#a06b58', '#b98f7c', '#c9b79c']) });
    P.line([['lampClassic', 16, 0.8], [['crates', 'pallet', 'dumpster', 'barrels', 'boxes', 'trash'], 19, 1.1, { p: 0.7 }], ['clock', 47, 0.9, { p: 0.8 }], ['busstop', 71, 1.4]]);
    P.cars(0.2, 8); P.scatter(30, ['autumn', 'oak2', 'birch', 'autumn'], { crown: 1 });
    marche(P, [[0, 30, '#c4473a'], [39, 16, '#2f6f5e']]);
  };

  /* ============ 10 · PORT-CRÉANCE : le port franc où l’on échange les dettes du monde ============ */
  V.port = P => {
    const ok = (x, z) => z < 55.5;
    Object.assign(P, { name: 'Port-Créance', ground: ['slabs', '#e6cfa8'], road: ['cobble', '#b79f86'], walk: ['tileflr', '#f0dcb8'], mark: '#fff', noline: 1, far: '#e6a886', ok, water: 57 });
    commun(P, 'Port-Créance', '#ff8a7a');
    P.street([[0, -84], [0, -32]], 9).street([[-78, -32], [78, -32]], 9).street([[-35, -32], [-35, 46]], 8).street([[35, -32], [35, 46]], 8).street([[-70, 19], [70, 19]], 8).street([[0, 19], [0, 46]], 7).street([[-66, 46], [66, 46]], 8, { quay: 1 });
    P.pave('tileflr', '#e3c899', P.rect(-30.8, -27.3, 30.8, 14.8));
    P.prop('screen', 0, 11.6, PI, { w: 15, h: 7, y: 1.8, kind: 'debt', both: 1 }, 1); P.prop('screen', -17.5, 9.5, PI - 0.5, { w: 9, h: 5, y: 1.8, kind: 'yield' }, 1); P.prop('screen', 17.5, 9.5, PI + 0.5, { w: 9, h: 5, y: 1.8, kind: 'candle' }, 1);
    const goods = ['#c4473a', '#2f6f5e', '#2b5a94', '#d79a2b', '#7a3b6b', '#e07a5f']; let k = 0; for (const z of [-21, -11.4, -1.8]) for (const x of [-24, -17.4, 17.4, 24]) { P.prop(k % 4 === 1 ? 'carpetstall' : 'stall', x, z, x < 0 ? H : -H, { color: goods[k % 6] }); k++; }
    P.prop('fountain', 0, -13, 0, { color: '#f0dcb8' }, 1); P.prop('borne', 8.2, -4.6, PI, { kind: 'debt', color: '#ff9d8a' }, 1); P.kiosk = [8.2, -4.6]; for (const [x, z] of [[-8, -22], [8, -22], [-9.5, -5], [9.5, -21 + 8]]) P.prop('palm', x, z, x); P.zone(0, -6, 62, 43);
    P.place({ id: 'agence', x: -50, z: -7, ry: H, w: 19, d: 15, style: 'town', floors: 3, roof: 'flat', arch: 1, wall: '#e9d2a8', label: 'AGENCE DE LA DETTE' });
    P.place({ id: 'halle', x: 50.6, z: -7, ry: -H, w: 22, d: 17, style: 'factory', h: 8.4, wall: '#8fb2ae', trim: '#fff0d8', label: 'HALLE DES CRÉANCES' });
    P.place({ id: 'capitainerie', x: -17.4, z: 32.5, ry: PI, w: 18, d: 13, style: 'modern', floors: 4, label: 'CAPITAINERIE', wall: '#cfd6e2', accent: '#ff6b9a' });
    P.place({ id: 'garage', x: 17.4, z: 32.5, ry: PI, w: 17, d: 13, style: 'brick', floors: 1, label: 'GARAGE DES DOCKS', wall: '#cc8d70' });
    P.place({ id: 'cafe', x: 51.5, z: 32.4, ry: PI, w: 15, d: 12.6, style: 'town', floors: 2, arch: 1, wall: '#f2c48d', label: 'LA BONNE ÉCHÉANCE', kind: 'cafe' });
    P.prop('car', 28, 27.6 - 1, 0.1);
    /* port */
    P.piers = [[-44, 57, 5, 17], [-14, 57, 5, 20], [16, 57, 5, 17], [46, 57, 5, 14]]; P.boats = [[-38, 66, 0.1], [-50, 68, PI], [-8, 68, 0], [-20.6, 65, PI + 0.1], [22, 66, 0.1], [10, 70, PI], [52, 65, 0], [39, 70, 0.6], [-64, 74, 1.2], [66, 72, -1]];
    P.prop('lighthouse', -69, 38.5, 0); for (const [n, x, z, r] of [['crates', -30, 53.4, 0.2], ['barrels', -24.6, 53.2, 0], ['boxes', -2, 53.4, 0.3], ['crates', 6, 53.2, 0], ['barrels', 29, 53.2, 0], ['boxes', 35, 53.4, 0.5], ['crates', 58, 53, 0.1], ['container', -58, 53, H], ['bench', -34.5, 53.2, 0], ['bench', 1.8 + 10, 53.2, 0]]) P.prop(n, x, z, r);
    P.fill((r, st) => ({ style: 'town', w: 9 + r() * 4, d: 9 + r() * 2.5, floors: 2 + Math.floor(r() * 3), ground: r() < 0.7 ? 'shop' : 'home', roof: r() < 0.55 ? 'flat' : '', arch: r() < 0.6 }), { ok: (x, z) => z < 41.4 });
    P.line([['lampClassic', 15, 0.8], ['palm', 19, 1.5, { s: 0.8 }], [['crates', 'barrels', 'sacks', 'planter', 'boxes'], 14, 1.1, { p: 0.8 }]], { ok });
    P.cars(0.14, 8); P.scatter(16, ['palm', 'planter'], { crown: 1, ok });
  };

  /* ============ 7 · BOURSELAC : la place financière ============ */
  V.bourse = P => {
    Object.assign(P, { name: 'Bourselac', ground: ['slabs', '#eadfc6'], road: ['cobble', '#a59c8e'], walk: ['slabs', '#f6edd8'], mark: '#fff6dc', noline: 1, far: '#e6d3ae' });
    commun(P, 'Bourselac', '#ffd166');
    P.circle(24, 9, 48).street([[0, -84], [0, -24]], 10).street([[-78, -32], [-22.2, -9.2]], 9).street([[78, -32], [22.2, -9.2]], 9).street([[-18, 15.6], [-56, 48]], 8).street([[18, 15.6], [56, 48]], 8).circle(62, 7.5, 34, 80 * PI / 180, 146 * PI / 180).circle(62, 7.5, 34, 214 * PI / 180, 280 * PI / 180).street([[-60.9, -11], [-61.3, -25]], 7.5).street([[60.9, -11], [61.3, -25]], 7.5);
    P.pave('marble', '#dccfae', P.disc(19.4, 48)); P.prop('fountain', 0, 0, 0, { color: '#fff3d6' }, 1);
    for (const a of [45, 135, 225, 315]) { const [x, z] = pol(a, 14.4); P.prop('cypress', x, z, 0); const [u, v] = pol(a + 22, 12.6); P.prop('bench', u, v, face(u, v, 0, 0), { color: '#a9794c' }); const [m, n] = pol(a - 22, 16.4); P.prop('lampClassic', m, n); }
    P.prop('borne', 9.6, -11.8, 2.5, { kind: 'islm', color: '#ffe08a' }, 1); P.kiosk = [9.6, -11.8]; P.zones.push({ x: 0, z: 0, r: 19.6 });
    P.place({ id: 'banque', x: 0, z: 47, ry: PI, w: 27, d: 20, style: 'classic', floors: 3, dome: 5.4, label: 'BANQUE CENTRALE', wall: '#f6e6bf', trim: '#fffaf0', roofC: '#c9a13b' });
    const at = (a, d, o) => { const p = o.style === 'classic' ? 5.45 : 0, [x, z] = pol(a, 32 + p + d / 2); P.place(Object.assign({ x, z, ry: face(x, z, 0, 0), d }, o)); };
    at(99, 14, { id: 'finances', w: 18, style: 'classic', label: 'MINISTÈRE DES FINANCES', wall: '#f3dcb4' });
    at(261, 14, { id: 'marches', w: 19, style: 'classic', label: 'SALLE DES MARCHÉS', wall: '#efe0c0' });
    at(33, 13, { id: 'atelier', w: 15, style: 'haussmann', floors: 4, label: 'ATELIER CAMILLE', wall: '#f3ead6' });
    at(327, 13, { id: 'cafe', w: 15, style: 'haussmann', floors: 4, label: 'CAFÉ DE LA CORBEILLE', kind: 'cafe', wall: '#efe3c8' });
    P.fill((r) => ({ style: 'haussmann', w: 10 + r() * 4, d: 9.5 + r() * 2, floors: 4 + Math.floor(r() * 2), ground: 'shop' }));
    P.line([['lampClassic', 14, 0.8], [['bench', 'kiosk', 'planter', 'trash'], 21, 1.1, { p: 0.8 }], ['planterTree', 16, 1.5, { p: 0.8 }], ['clock', 59, 0.9]]);
    P.cars(0.26); P.scatter(20, ['cypress', 'oak3', 'planterTree', 'hedge'], { crown: 1 });
    marche(P, [[16, -4, '#d79a2b'], [-29, 10, '#7a3b6b']], 'COURS DU JOUR');
  };

  /* ============ 8 · KINETIK-VILLE : manufactures, canal et files d’attente ============ */
  V.kinetik = P => {
    const ok = (x, z) => z < 24.6 || z > 47.4;
    Object.assign(P, { name: 'Kinetik-Ville', ground: ['concrete', '#b4afa8'], road: ['asphalt', '#5f6066'], walk: ['slabs', '#cdc6ba'], mark: '#f4e3b0', far: '#b9806a', ok, canal: [26, 46] });
    commun(P, 'Kinetik-Ville', '#8ecae6');
    P.street([[0, -84], [0, 78]], 9, { bridge: [26, 46] }).street([[-78, -32], [78, -32]], 9).street([[-40, -32], [-40, 16]], 8).street([[40, -32], [40, 16]], 8).street([[-72, 16], [72, 16]], 8, { quay: 1 }).street([[-64, 55], [64, 55]], 8, { quay: 1 });
    P.place({ id: 'manufacture', x: 19.2, z: -9.6, ry: -H, w: 25, d: 22, style: 'factory', h: 10, label: 'MANUFACTURE CÉLESTE', wall: '#b9705a' });
    P.place({ id: 'syndicat', x: -17, z: -17.6, ry: H, w: 17, d: 17.6, style: 'brick', floors: 2, roof: 'gable', label: 'MAISON DES SYNDICATS', wall: '#c07a62' });
    P.place({ id: 'prevision', x: -15.6, z: 0.8, ry: H, w: 15, d: 15, style: 'brick', floors: 4, label: 'BUREAU DE PRÉVISION', wall: '#bb8672' });
    P.place({ id: 'emploi', x: -17.4, z: 70.4, ry: PI, w: 19, d: 16, style: 'brick', floors: 3, label: 'MAISON DE L’EMPLOI', wall: '#cc8d70' });
    P.place({ id: 'residence', x: 16, z: 69, ry: PI, w: 14, d: 13, style: 'brick', floors: 5, label: 'RÉSIDENCE DU CANAL', wall: '#b06a55' });
    P.place({ id: 'cafe', x: -17, z: -45.6, ry: 0, w: 15, d: 12, style: 'brick', floors: 3, label: 'CANTINE DES ÉCLUSES', kind: 'cafe', wall: '#a5614f' });
    P.stacks = [[34.5, -20, 19], [34.5, -9, 23], [34.5, 2, 17]]; P.stacks.forEach(([x, z]) => P.solid.push({ x, z, r: 1.6, tall: 1 }));
    P.prop('borne', 9, 22, 0, { kind: 'wsps', color: '#9fd8ff' }, 1); P.kiosk = [9, 22]; P.prop('crane', 60, 23 + 26.8 + 13, 0.4); P.prop('watertower', -66, -14); P.prop('tank', 66, -10); P.prop('tank', 66, -2.6);
    for (const [n, x, z, r] of [['container', 52, 22.4, H], ['container', 59.4, 22.4, H], ['crates', 30, 22.6, 0.1], ['pallet', 35, 22.7, 0.4], ['barrels', -22, 22.6, 0], ['boxes', -30, 22.7, 0.2], ['bench', -10, 23.2, 0], ['bench', 20, 23.2, 0], ['bench', -12, 49.3, PI], ['bench', 12, 49.3, PI], ['container', -56, 22.4, H], ['lumber', -44, 22.6, 0]]) P.prop(n, x, z, r);
    P.boats = [[-48, 34, H], [-20, 38, -H], [26, 34.6, H], [54, 39, -H], [-72, 39, H]];
    P.fill((r) => r() < 0.16 ? { style: 'factory', w: 15 + r() * 4, d: 12.5, h: 6.6, wall: pick(r, ['#b9705a', '#a8776a', '#8f7f78']) } : { style: 'brick', w: 9 + r() * 4, d: 9 + r() * 3, floors: 2 + Math.floor(r() * 3), ground: r() < 0.5 ? 'shop' : 'home', roof: r() < 0.5 ? 'gable' : '' }, { ok });
    P.line([['lampModern', 16, 0.8], [['crates', 'pallet', 'barrels', 'dumpster', 'hydrant', 'boxes'], 17, 1.1, { p: 0.8 }], ['bikeRack', 43, 1.0, { p: 0.6 }], ['busstop', 71, 1.4]], { ok });
    P.cars(0.32, 8); P.scatter(34, ['oak2', 'birch', 'autumn', 'oak3'], { crown: 1, ok });
    marche(P, [[-31, 8, '#c4473a'], [29, 7, '#d79a2b']], 'RÉUNION CE SOIR');
  };

  /* ============ 9 · AETHERIS-FÉDÉRAL : la capitale des institutions, au centre du monde ============ */
  V.aetheris = P => {
    Object.assign(P, { name: 'Aetheris-Fédéral', ground: ['grass', '#93cf78'], road: ['slabs', '#b9c4d8'], walk: ['slabs', '#dde4f0'], mark: '#9fd8ff', noline: 1, far: '#e6ecf7' });
    P.circle(30, 9, 56).circle(66, 8, 72); W.RO.forEach((id, i) => { const a = W.cities[id].th * 180 / PI; P.street([pol(a, 84), pol(a, i % 2 ? 66 : 30)], 9); });
    P.pave('marble', '#d3dbe8', P.disc(25.2, 56)); P.prop('balance', 0, 0, 0, {}, 1);
    for (let i = 0; i < 8; i++) { const [x, z] = pol(i * 45 + 22.5, 20.6); P.prop(i % 2 ? 'cypress' : 'planterTree', x, z, 0); const [u, v] = pol(i * 45 + 22.5, 14.2); P.prop('bench', u, v, face(u, v, 0, 0), { color: '#b9c3d6' }); const [m, n] = pol(i * 45 + 9, 22.6); P.prop('lampModern', m, n); } for (const a of [31, 59, 121, 149, 211, 239, 301, 329]) { const [x, z] = pol(a, 23.2); P.prop('flag', x, z, 0, { color: ['#4cc9ff', '#e9b949', '#ff8a3d', '#a78bfa', '#61e294', '#ff6b9a', '#ffd166', '#8ecae6'][Math.floor(a / 45)], stripe: '#ffffff' }); }
    P.prop('borne', 10.6, -14.2, 2.5, { kind: 'oada', color: '#9fd8ff' }, 1); P.kiosk = [10.6, -14.2]; P.zones.push({ x: 0, z: 0, r: 25.4 });
    const at = (a, d, o) => { const p = o.style === 'classic' ? 5.45 : 0, [x, z] = pol(a, 38 + p + d / 2); P.place(Object.assign({ x, z, ry: face(x, z, 0, 0), d }, o)); };
    at(155, 17, { id: 'banque', w: 22, style: 'tech', floors: 7, label: 'BANQUE CENTRALE FÉDÉRALE', accent: '#4cc9ff', step: 0.03, round: 0.4 });
    at(235, 16, { id: 'centre', w: 20, style: 'tech', floors: 4, label: 'CENTRE DE COORDINATION', accent: '#a78bfa', wall: '#dfe4f5', round: 0.45 });
    at(75, 15, { id: 'audience', w: 20, style: 'classic', label: 'PALAIS DES AUDIENCES', wall: '#f7f8fb', trim: '#ffffff', roofC: '#8fa3c4' });
    at(355, 13, { id: 'cafe', w: 15, style: 'classic', label: 'CAFÉ DES PROMESSES', wall: '#f7f8fb', trim: '#ffffff', roofC: '#8fa3c4', kind: 'cafe' });
    at(295, 12, { id: 'victor', w: 13, style: 'haussmann', floors: 3, label: 'CABINET DE VICTOR', wall: '#eef2fa', trim: '#ffffff', roofC: '#8fa3c4' });
    { const [x, z] = pol(15, 77); P.prop('navette', x, z, 0, {}, 1); { const [u, v] = pol(355, 76); P.spawn = { x: u, z: v, ry: face(u, v, 0, 0) }; } P.gare = pol(10.6, 72.4); P.prop('panneau', ...pol(9, 73.8), 0, { arrows: [['NAVETTE', 0.2, '#2b5a94']] }); }
    P.fill((r, st) => { const R = Math.hypot(...st.pts[0]); return R > 80 ? null : { style: r() < 0.5 ? 'haussmann' : r() < 0.5 ? 'tech' : 'modern', w: 11 + r() * 4, d: 10 + r() * 2, floors: 3 + Math.floor(r() * 2), wall: pick(r, ['#f7f8fb', '#eef2fa', '#fbf6ec']), trim: '#ffffff', roofC: '#8fa3c4', ground: 'shop', accent: '#4cc9ff', balc: 1 }; }, { rad: 86 });
    P.line([['lampModern', 14, 0.8], [['bench', 'planter', 'trash'], 19, 1.1, { p: 0.8 }], ['planterTree', 15, 1.5, { p: 0.85 }], ['clock', 71, 0.9]]);
    P.cars(0.14, 8); P.scatter(46, ['cypress', 'birch', 'oak3', 'blossom'], { crown: 1 }); P.scatter(24, ['bush', 'flower'].filter(k => W.decor[k]));
    marche(P, [[17, 0, '#2b5a94'], [-21, 4, '#7a3b6b']], 'AUDIENCE PUBLIQUE');
  };

  /* génération (collisions, chemins) : rapide, sans aucun objet 3D */
  const SERREES = {aetheris:[[45.85,-43.24],[-11.14,54.78],[-44.33,44.85],[28.5,-62.83],[-14.43,40.65],[-49.51,-0.9]],bourse:[[44.68,-22.08],[38.71,-19.75]],chrono:[[4.02,-62.2],[-30.6,-28.48],[23.8,53.02],[-22.6,12.02],[28.6,5.98],[-27.4,46.98],[30.2,53.02],[23.8,46.98],[-44.98,-10.2],[-44.98,34.6],[51.02,-10.2]],forge:[[4.02,-68.6]],ideon:[[3.52,-49.4],[-58.61,-21.61]],kinetik:[[-3.52,-62.2],[-62.6,-28.48],[-49.8,-28.48],[-30.6,-28.48],[-62.6,-35.52],[-43.02,-16.6],[-36.98,-10.2],[43.02,2.6],[13.8,12.98]],lumina:[[4.02,-55.8],[4.02,-68.6],[38.2,35],[33,17.02],[-3.8,23],[-12.6,53.8]],port:[[3.52,-62.2],[-49.8,-35.52],[65.4,-28.48],[-38.02,28.2],[-9.8,22.02]]};
  W.makePlans = () => { const L = W.ORDER.map(id => { const P = new Plan(id); V[id](P); P.solid.forEach(s => { if (s.prop && !s.h) s.h = 1; }); { /* places de stationnement trop près d’une voie : une voiture qui passe toucherait la voiture garée (liste calculée hors du jeu : work/v20/garees.js) */ const G = SERREES[id] || [], loin = q => !G.some(g => Math.hypot(g[0] - q.x, g[1] - q.z) < 1.1); P.props = P.props.filter(q => q.name !== 'car' || loin(q)); P.solid = P.solid.filter(q => q.prop !== 'car' || loin(q)); } W.cities[id].plan = P; W.doorSteps(P); return P; }); if (W.makeSites) W.makeSites(); return L; };
  W.doorSteps = P => { for (const o of P.story) { const E = W.entryOf ? W.entryOf(o) : { step: 0 }; if (!E.step) continue; const c = Math.cos(o.ry || 0), s = Math.sin(o.ry || 0), v = E.z + 0.5; P.steps.push({ x: o.x + v * s, z: o.z + v * c, ry: o.ry || 0, w: E.w + 1.4, d: 1.65, y0: E.y + E.step, y1: E.y + E.step }); } };
})();
