/* LE POULS DES NATIONS · personnages : personnages en volumes simples, construits pour que rien ne se traverse.
   Chaque pièce est posée sur la surface calculée de la pièce qu’elle recouvre :
   - les cheveux sont une coque qui suit la tête et s’arrête à une ligne de cheveux placée au-dessus des sourcils et des oreilles ;
   - les cheveux longs tombent derrière les épaules (leur longueur est limitée par le corps, le sac à dos ou la cape) ;
   - chapeaux, casquettes, casques, bandeaux et couronnes sont ajustés à la coiffure réelle ;
   - cravate, revers, bretelles, colliers et écharpes suivent la surface du torse ;
   - jupes, robes et blouses sont assez larges pour les jambes et les bras, et la marche est plus courte avec un vêtement long.
   Le même modèle sert pour la ville et pour les portraits (rendu 3D mis en cache). */
(() => {
  'use strict';
  const SKINS = ['#ffe0cc', '#f6d5bf', '#eac4a5', '#e0b48f', '#d6a27e', '#c68e62', '#b47d57', '#9c6a45', '#8d5a3b', '#734a2f', '#5e3b26', '#432a1b'];
  const HAIRC = ['#0f0c0a', '#2b1d14', '#4a2f1d', '#6b3a1e', '#8a5a2b', '#b07a3c', '#d9a95b', '#f2d16b', '#e8e0d0', '#9b9ba6', '#b23a2e', '#e2683c', '#ff6b9a', '#a78bfa', '#4cc9ff', '#61e294'];
  const CLOTH = ['#4cc9ff', '#2b59c3', '#1f2a44', '#a78bfa', '#7a1f2b', '#ff6b9a', '#ff8a3d', '#ffd166', '#61e294', '#3a7d5c', '#5a4632', '#2d2d3a', '#f4f6fb', '#111318', '#c0392b', '#0f9b8e'];

  const OPTIONS = {
    sex: [['f', 'Féminine'], ['m', 'Masculine']],
    body: [['slim', 'Fine'], ['regular', 'Moyenne'], ['broad', 'Athlétique'], ['round', 'Ronde']],
    hair: [['short', 'Courts'], ['buzz', 'Rasés'], ['bald', 'Chauve'], ['side', 'Mèche'], ['curly', 'Bouclés'], ['afro', 'Afro'], ['wavy', 'Mi-longs'], ['bob', 'Carré'], ['long', 'Longs'], ['ponytail', 'Queue de cheval'], ['bun', 'Chignon'], ['pigtails', 'Couettes'], ['braids', 'Tresses'], ['dreads', 'Dreadlocks'], ['mohawk', 'Crête'], ['spiky', 'En pics'], ['hijab', 'Voile'], ['hood', 'Capuche']],
    top: [['jacket', 'Veste'], ['suit', 'Costume'], ['tshirt', 'T-shirt'], ['hoodie', 'Sweat à capuche'], ['sweater', 'Pull'], ['dress', 'Robe'], ['labcoat', 'Blouse de labo'], ['overalls', 'Salopette'], ['tunic', 'Tunique longue'], ['armor', 'Combinaison futuriste']],
    legs: [['pants', 'Pantalon'], ['shorts', 'Short'], ['skirt', 'Jupe']],
    beard: [['none', 'Aucune'], ['stubble', 'Barbe de 3 jours'], ['short', 'Barbe courte'], ['full', 'Grande barbe'], ['mustache', 'Moustache'], ['goatee', 'Bouc']],
    acc: [['none', 'Aucun'], ['glasses', 'Lunettes'], ['sunglasses', 'Lunettes de soleil'], ['monocle', 'Monocle'], ['visor', 'Visière holo'], ['headset', 'Casque audio'], ['hat', 'Chapeau'], ['cap', 'Casquette'], ['beanie', 'Bonnet'], ['helmet', 'Casque de chantier'], ['headband', 'Bandeau'], ['crown', 'Couronne'], ['earrings', 'Boucles d’oreilles'], ['flower', 'Fleur']],
    neck: [['none', 'Rien'], ['scarf', 'Écharpe'], ['tie', 'Cravate'], ['bowtie', 'Nœud papillon'], ['necklace', 'Collier']],
    back: [['none', 'Rien'], ['backpack', 'Sac à dos'], ['cape', 'Cape']]
  };
  const PALETTES = { skin: SKINS, hairColor: HAIRC, outfit: CLOTH, accent: CLOTH, pants: CLOTH, shoes: ['#111318', '#3b2a1a', '#f4f6fb', '#7a1f2b', '#2b59c3', '#ffd166'], eyes: ['#3b2412', '#6b4422', '#3a7d5c', '#2b6cc3', '#7a8a9a', '#1a1a1a'] };
  const DEFAULT = { sex: 'f', skin: '#e0b48f', body: 'regular', height: 1, hair: 'short', hairColor: '#2b1d14', eyes: '#3b2412', top: 'jacket', outfit: '#2b59c3', accent: '#ffd166', legs: 'pants', pants: '#1f2a44', shoes: '#111318', beard: 'none', acc: 'none', neck: 'none', back: 'none', freckles: false, badge: '' };

  function shade(hex, k) {
    const n = parseInt(String(hex).replace('#', '').padEnd(6, '0').slice(0, 6), 16);
    const r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    const f = c => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k)));
    return '#' + [f(r), f(g), f(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  function mix(a, b, t) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const c = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t); return '#' + [c(16), c(8), c(0)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.3 * (n >> 16 & 255) + 0.59 * (n >> 8 & 255) + 0.11 * (n & 255)) / 255; };
  function normalize(look = {}, sexHint) {
    const L = Object.assign({}, DEFAULT, look);
    if (typeof look.skin === 'number') L.skin = ['#f6d5bf', '#eac4a5', '#d6a27e', '#b47d57', '#8d5a3b', '#5e3b26'][look.skin] || DEFAULT.skin;
    if (look.hair === 'default') L.hair = 'short';
    if (!look.hair) L.hair = look.acc === 'mask' ? 'hood' : DEFAULT.hair;
    if (look.beard === 1 || look.beard === true) L.beard = 'short';
    if (!look.beard) L.beard = 'none';
    if (look.acc === 'scarf') { L.neck = 'scarf'; L.acc = 'none'; }
    if (look.acc === 'badge') { L.acc = 'none'; L.badge = look.badge || '#ffd166'; }
    if (!look.top) L.top = look.acc === 'helmet' ? 'overalls' : (look.collar ? 'suit' : 'jacket');
    if (!look.accent) L.accent = look.collar || '#f4f6fb';
    if (!look.pants) L.pants = shade(L.outfit, -0.45);
    L.sex = look.sex || sexHint || (L.beard !== 'none' ? 'm' : ['long', 'bun', 'bob', 'ponytail', 'pigtails', 'braids', 'wavy'].includes(L.hair) ? 'f' : 'm');
    if (L.body === 'athletic') L.body = 'broad';
    if (!OPTIONS.body.some(o => o[0] === L.body)) L.body = 'regular';
    L.height = Math.max(0.88, Math.min(1.12, +L.height || 1));
    return L;
  }
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296; }
  function randomLook(seed = Date.now()) {
    const R = rng(seed), pick = a => a[Math.floor(R() * a.length)], val = k => pick(OPTIONS[k])[0];
    const sex = R() < 0.5 ? 'f' : 'm';
    const L = { sex, skin: pick(SKINS), body: val('body'), height: +(0.94 + R() * 0.12).toFixed(2), hair: val('hair'), hairColor: pick(HAIRC.slice(0, 10)), eyes: pick(PALETTES.eyes), top: val('top'), outfit: pick(CLOTH), accent: pick(CLOTH), legs: R() < 0.7 ? 'pants' : val('legs'), pants: pick(CLOTH), shoes: pick(PALETTES.shoes), beard: sex === 'm' && R() < 0.45 ? val('beard') : 'none', acc: R() < 0.5 ? 'none' : val('acc'), neck: R() < 0.6 ? 'none' : val('neck'), back: R() < 0.8 ? 'none' : val('back'), freckles: R() < 0.2 };
    if (L.hair === 'hood' || L.hair === 'hijab') L.hair = 'short';
    return L;
  }

  /* ================= outils géométriques ================= */
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const interp = (pts, u) => { for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) { const [u0, y0] = pts[i - 1], [u1, y1] = pts[i]; return y0 + (y1 - y0) * smooth(u0, u1, u); } return pts[pts.length - 1][1]; };
  const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  /* surface paramétrée : fn(u, v) -> { p:[x,y,z], n:[x,y,z] } */
  function surf(T, nu, nv, fn) {
    const pos = new Float32Array((nu + 1) * (nv + 1) * 3), nor = new Float32Array(pos.length), idx = [];
    let k = 0;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const r = fn(i / nu, j / nv); pos.set(r.p, k); nor.set(r.n || [0, 1, 0], k); k += 3; }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setIndex(idx);
    return g;
  }
  /* tube le long d’une liste de points */
  function tube(T, pts, r, closed, seg = 8) { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2])), !!closed); return new T.TubeGeometry(c, Math.max(8, pts.length * 2), r, seg, !!closed); }

  /* membre effilé, du pivot (0, 0, 0) vers le bas ; bouts arrondis (sauf si « open ») ; n anneaux pour se plier sans cassure */
  function limb(T, r0, r1, len, n = 16, seg = 12, open) {
    const prof = [], q = 5; if (!open) for (let i = 0; i < q; i++) { const a = i / q * Math.PI / 2; prof.push([r0 * Math.sin(a), r0 * Math.cos(a), Math.cos(a), Math.sin(a)]); }
    for (let i = 0; i <= n; i++) { const t = i / n; prof.push([r0 + (r1 - r0) * t, -t * len, 0, 1]); }
    if (!open) for (let i = 1; i <= q; i++) { const a = i / q * Math.PI / 2; prof.push([r1 * Math.cos(a), -len - r1 * Math.sin(a) * 0.9, -Math.sin(a), Math.cos(a)]); }
    const m = prof.length - 1; return surf(T, seg, m, (u, v) => { const p = prof[Math.round(v * m)], a = u * Math.PI * 2; return { p: [p[0] * Math.sin(a), p[1], p[0] * Math.cos(a)], n: [p[3] * Math.sin(a), p[2], p[3] * Math.cos(a)] }; });
  }

  /* ----- tête : ellipsoïde ----- */
  const HY = 1.80, R0 = 0.235, R1 = 0.25, R2 = 0.23;
  const ell = (th, az, k) => { const sx = Math.sin(th) * Math.sin(az), cy = Math.cos(th), sz = Math.sin(th) * Math.cos(az); return { p: [R0 * k * sx, R1 * k * cy, R2 * k * sz], n: nrm([sx / R0, cy / R1, sz / R2]) }; };
  const faceZ = (x, y) => R2 * Math.sqrt(Math.max(0, 1 - (x / R0) ** 2 - (y / R1) ** 2));
  const faceN = (x, y) => { const z = faceZ(x, y); return nrm([x / (R0 * R0), y / (R1 * R1), z / (R2 * R2)]); };
  const thOf = y => Math.acos(clamp(y / R1, -1, 1));
  const uOf = az => { let a = az; while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return Math.abs(a) / Math.PI; };
  /* ligne des cheveux (hauteur locale selon u = 0 devant … 1 derrière) : au-dessus des sourcils (0,12) et des oreilles (0,035) */
  const HAIRLINE = [[0, 0.16], [0.17, 0.15], [0.3, 0.118], [0.4, 0.078], [0.5, 0.055], [0.6, 0.03], [0.75, -0.06], [1, -0.125]];
  const hairline = u => interp(HAIRLINE, u);
  const HEADWEAR = new Set(['hat', 'cap', 'beanie', 'helmet', 'crown']);
  const CURTAIN = { bob: { u0: 0.4, len: -0.2, flare: 0.07 }, wavy: { u0: 0.42, len: -0.34, flare: 0.1, wave: 1 }, long: { u0: 0.42, len: -0.68, flare: 0.05 } };

  /* ================= matériaux ================= */
  let gradTex = null;
  function toonGrad(T) {
    if (gradTex) return gradTex;
    gradTex = new T.DataTexture(new Uint8Array([100, 170, 235, 255]), 4, 1, T.RedFormat); gradTex.minFilter = gradTex.magFilter = T.NearestFilter; gradTex.needsUpdate = true;
    return gradTex;
  }
  const FMATS = {};
  function faceMat(T, n) { if (FMATS[n]) return FMATS[n]; const m = new T.MeshToonMaterial(Object.assign({ vertexColors: true, gradientMap: toonGrad(T), side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 * (n + 1), polygonOffsetUnits: -4 * (n + 1) }, n === 0 ? { transparent: true, opacity: 0.55, depthWrite: false } : {})); return FMATS[n] = m; }
  let SKINM = null;
  function skinMat(T) { if (!SKINM) SKINM = new T.MeshToonMaterial({ vertexColors: true, gradientMap: toonGrad(T), side: T.DoubleSide, shadowSide: T.BackSide }); return SKINM; }
  let OUTL = null;
  /* contour encré : même géométrie, agrandie le long des normales ; les pièces sans contour (aOut = 0) sont repliées en un point */
  function outlineMat(T) {
    if (OUTL) return OUTL;
    OUTL = new T.MeshBasicMaterial({ color: 0x1a1726, side: T.BackSide });
    OUTL.onBeforeCompile = sh => { sh.vertexShader = 'attribute float aOut;\n' + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = aOut < 0.5 ? vec3( 0.0, 1.0, 0.0 ) : vec3( position ) + normal * clamp( length( ( modelViewMatrix * vec4( position, 1.0 ) ).xyz ) * 0.0026, 0.0036, 0.0105 );'); };
    OUTL.customProgramCacheKey = () => 'mv-outline-v17b';
    return OUTL;
  }
  /* ================= modèle 3D ================= */
  function build3D(lookIn, opts = {}) {
    const T = window.THREE; if (!T) return null;
    const L = normalize(lookIn, opts.sex);
    const mats = {}, own = [];
    const mat = (c, extra) => { const k = c + (extra ? JSON.stringify(extra) : ''); if (!mats[k]) { const o = Object.assign({ color: new T.Color(c), gradientMap: toonGrad(T) }, extra || {}); if (o.emissive) o.emissive = new T.Color(o.emissive); if (o.side === 'double') o.side = T.DoubleSide; mats[k] = new T.MeshToonMaterial(o); } return mats[k]; };
    let TAG = 'body';
    const mk = (geo, c, x = 0, y = 0, z = 0, extra, ud) => { const m = new T.Mesh(geo, typeof c === 'string' ? mat(c, extra) : c); m.position.set(x, y, z); m.userData.tag = TAG; if (ud) Object.assign(m.userData, ud); return m; };
    const root = new T.Group(), body = new T.Group(); root.add(body);

    /* --- proportions --- */
    const fem = L.sex === 'f';
    const bw = { slim: 0.88, regular: 1, broad: 1.14, round: 1.2 }[L.body] || 1, bd = { slim: 0.94, regular: 1, broad: 1.06, round: 1.34 }[L.body] || 1;
    const W = 0.205 * bw * (fem ? 0.95 : 1.04), Dp = 0.145 * bd, ZS = Dp / W;
    const yTop = 1.5, yBot = 0.88, c0 = yBot + W, c1 = yTop - W;
    const hipK = fem ? 1.08 : 1.0;
    const skin = L.skin, top = L.outfit, acc = L.accent, hc = L.hairColor;
    const masked = L.acc === 'mask';
    const longCoat = L.top === 'labcoat' || L.top === 'tunic', skirted = L.top === 'dress' || L.legs === 'skirt';
    let armA = 0.1;
    const legAmp = longCoat ? 0.3 : skirted ? 0.36 : 0.5;
    const ra = 0.066 * (bw > 1.1 ? 1.08 : 1), armX = W + ra + 0.008, legR = 0.08 * Math.min(bw, 1.15), hipX = 0.098 * bw * hipK;

    /* surface du torse (capsule aplatie) */
    const tS = (x, y, side = 1, off = 0) => {
      const yc = clamp(y, c0, c1), d = y - yc, r = Math.sqrt(Math.max(W * W - d * d, 1e-6)), xx = clamp(x, -r * 0.999, r * 0.999);
      const z = side * ZS * Math.sqrt(Math.max(r * r - xx * xx, 0)); const n = nrm([xx, d, z / (ZS * ZS)]);
      return { p: [xx + n[0] * off, y + n[1] * off, z + n[2] * off], n };
    };
    const torsoTopAt = r => r >= W ? c1 : c1 + Math.sqrt(W * W - r * r);
    /* bande qui suit le torse : de y0 à y1, entre xa(y) et xb(y) */
    const tStrip = (y0, y1, xa, xb, side, off, nu = 6, nv = 14) => surf(T, nu, nv, (u, v) => { const y = y0 + (y1 - y0) * v; const x = xa(y) + (xb(y) - xa(y)) * u; const r = tS(x, y, side, off); return side < 0 ? { p: r.p, n: r.n } : r; });
    /* point sur le dessus des épaules : x fixé, angle phi de 0 (devant) à PI (derrière) */
    const tArc = (x, phi, off) => { const rx = Math.sqrt(Math.max(W * W - x * x, 1e-6)), d = rx * Math.sin(phi), zu = rx * Math.cos(phi), z = ZS * zu; const n = nrm([x, d, z / (ZS * ZS)]); return { p: [x + n[0] * off, c1 + d + n[1] * off, z + n[2] * off], n }; };
    const strap = (xc, hw, yF, yB, c) => {
      const L1 = c1 - yF, L2 = Math.PI * Math.sqrt(W * W - xc * xc) * 0.85, L3 = c1 - yB, tot = L1 + L2 + L3;
      const g = surf(T, 3, 36, (u, v) => { const x = xc - hw + 2 * hw * u, sL = v * tot; let r; if (sL < L1) r = tS(x, yF + sL, 1, 0.006); else if (sL < L1 + L2) r = tArc(x, (sL - L1) / L2 * Math.PI, 0.006); else r = tS(x, c1 - (sL - L1 - L2), -1, 0.006); return r; });
      return strip(g, c);
    };
    const strip = (geo, c, ud) => { const m = mk(geo, c, 0, 0, 0, { side: 'double' }, Object.assign({ noOutline: 1 }, ud || {})); body.add(m); return m; };
    /* anneau posé sur le haut du torse (col, collier, écharpe, capuche) */
    const ring = (rh, tr, extraOff = 0, arc = [0, 1], dip = 0, n = 40) => {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const t = arc[0] + (arc[1] - arc[0]) * i / n, th = t * Math.PI * 2; const s = Math.sin(th), c = Math.cos(th);
        const need = (0.064 + tr + 0.006) / Math.sqrt(s * s + c * c * ZS * ZS);
        const r = Math.min(W * 0.97, Math.max(rh + dip * Math.max(0, c) ** 2, need));
        const y = torsoTopAt(r), x = r * s, z = r * c * ZS; const nn = nrm([x, y - c1, z / (ZS * ZS)]);
        pts.push([x + nn[0] * (tr + 0.004 + extraOff), y + nn[1] * (tr + 0.004 + extraOff), z + nn[2] * (tr + 0.004 + extraOff)]);
      }
      return pts;
    };

    TAG = 'leg';
    /* --- jambes : un seul volume souple de la hanche à la cheville, plié au genou par le squelette --- */
    const legs = [];
    const legColor = L.legs === 'pants' && L.top !== 'dress' ? L.pants : skin;
    for (const s of [-1, 1]) {
      const pv = new T.Group(); pv.position.set(hipX * s, yBot, 0); body.add(pv);
      pv.add(mk(limb(T, legR, legR * 0.82, 0.8, 20, 12), legColor, 0, 0, 0));
      if (L.legs === 'shorts' && L.top !== 'dress') pv.add((TAG = 'shorts', mk(limb(T, legR + 0.013, legR + 0.012, 0.31, 10, 12), L.pants, 0, 0.012, 0))); TAG = 'leg';
      if (legColor !== skin) { TAG = 'leg'; pv.add(mk(limb(T, legR * 0.82 + 0.009, legR * 0.82 + 0.011, 0.055, 4, 12, 1), shade(legColor, -0.14), 0, -0.715, 0, null, { noOutline: 1 })); }
      TAG = 'shoe'; const shoe = mk(new T.SphereGeometry(1, 16, 12), L.shoes, 0, -0.826, 0.035); shoe.scale.set(legR * 1.18, 0.055, 0.125); pv.add(shoe);
      const sole = mk(new T.CylinderGeometry(1, 1, 0.022, 18), shade(L.shoes, lum(L.shoes) > 0.5 ? -0.35 : 0.35), 0, -0.868, 0.035, null, { noOutline: 1 }); sole.scale.set(legR * 1.1, 1, 0.118); pv.add(sole); TAG = 'leg';
      legs.push(pv);
    }
    TAG = 'pelvis';
    /* --- bassin --- */
    const pelvisC = L.top === 'dress' ? top : (L.legs === 'skirt' ? L.pants : L.pants);
    const pel = mk(new T.SphereGeometry(1, 18, 12), pelvisC, 0, 0.93, 0); pel.scale.set(W * hipK * 1.02, 0.125, Dp * 1.02); body.add(pel);
    const pelR = y => { const dy = (y - 0.93) / 0.125; return Math.abs(dy) >= 1 ? 0 : W * hipK * 1.02 * Math.sqrt(1 - dy * dy); };
    const torR = y => { const yc = clamp(y, c0, c1), d = y - yc; return Math.sqrt(Math.max(W * W - d * d, 0)); };
    const pelD = y => { const dy = (y - 0.93) / 0.125; return Math.abs(dy) >= 1 ? 0 : Dp * 1.02 * Math.sqrt(1 - dy * dy); };
    const skirts = []; /* {y0,y1,rx0,rz0,rx1,rz1} */
    const skirtAt = (sk, y) => { const v = (sk.y0 - y) / (sk.y0 - sk.y1); return v < 0 || v > 1 ? null : { rx: sk.rx0 + (sk.rx1 - sk.rx0) * v, rz: sk.rz0 + (sk.rz1 - sk.rz0) * v }; };
    const depthAt = y => { let d = Math.max(torR(y) * ZS, pelD(y)); skirts.forEach(sk => { const r = skirtAt(sk, y); if (r) d = Math.max(d, r.rz); }); return d; };
    /* jupe / robe / pan de blouse ou de tunique : cône elliptique qui englobe torse, bassin, jambes et mains */
    const flareSkirt = (y0, y1, grow, c) => {
      const zEnd = 0.86; let rx0 = 0.05, rz0 = 0.04;
      const R = (v, a0, b0) => ({ rx: a0 * (1 + grow * v), rz: b0 + (a0 * (1 + grow) * zEnd - b0) * v });
      const bodyX = y => { let b = Math.max(torR(y), pelR(y)) + 0.014; skirts.forEach(o => { const q = skirtAt(o, y); if (q) b = Math.max(b, q.rx + 0.016); }); return b; };
      const bodyZ = y => { let b = Math.max(torR(y) * ZS, pelD(y)) + 0.014; skirts.forEach(o => { const q = skirtAt(o, y); if (q) b = Math.max(b, q.rz + 0.016); }); return b; };
      for (let i = 0; i <= 24; i++) { const v = i / 24, y = y0 + (y1 - y0) * v; rx0 = Math.max(rx0, bodyX(y) / (1 + grow * v)); }
      for (let i = 0; i <= 24; i++) { const v = i / 24, y = y0 + (y1 - y0) * v, e = rx0 * (1 + grow) * zEnd; if (v < 1) rz0 = Math.max(rz0, (bodyZ(y) - e * v) / (1 - v)); else if (e < bodyZ(y)) rx0 *= bodyZ(y) / e; }
      for (let it = 0; it < 200; it++) {
        let ok = true;
        for (let i = 0; i <= 24 && ok; i++) {
          const v = i / 24, y = y0 + (y1 - y0) * v, r = R(v, rx0, rz0);
          let bx = Math.max(torR(y), pelR(y)) + 0.012, bz = Math.max(torR(y) * ZS, pelD(y)) + 0.012;
          skirts.forEach(o => { const q = skirtAt(o, y); if (q) { bx = Math.max(bx, q.rx + 0.014); bz = Math.max(bz, q.rz + 0.014); } });
          if (r.rx < bx) { rx0 *= 1.02; ok = false; break; } if (r.rz < bz) { rz0 *= 1.02; ok = false; break; }
          if (y < yBot) { const lz = (yBot - y) * Math.sin(legAmp) + legR + 0.012, lx = hipX + legR + 0.012; if ((lx / r.rx) ** 2 + (lz / r.rz) ** 2 > 0.92 || (lx / r.rx) > 0.92) { rx0 *= 1.02; ok = false; break; } }
        }
        if (ok) break;
      }
      const sk = { y0, y1, rx0, rz0, rx1: rx0 * (1 + grow), rz1: rx0 * (1 + grow) * zEnd }; skirts.push(sk);
      const g = surf(T, 36, 8, (u, v) => { const a = u * Math.PI * 2, y = y0 + (y1 - y0) * v, r = R(v, rx0, rz0); const sx = Math.sin(a), cz = Math.cos(a); return { p: [r.rx * sx, y, r.rz * cz], n: nrm([sx / r.rx, grow * 0.5, cz / r.rz]) }; });
      const sm = mk(g, c, 0, 0, 0, { side: 'double' }); sm.userData.skirt = sk; body.add(sm);
      return sk;
    };
    TAG = 'skirt';
    if (skirted) flareSkirt(0.99, 0.5, 0.62, L.top === 'dress' ? top : L.pants);
    if (longCoat) flareSkirt(1.02, 0.44, 0.58, L.top === 'labcoat' ? '#f4f6fb' : top);
    /* les mains passent à l’extérieur des pans de vêtement */
    skirts.forEach(sk => { for (const yh of [0.8, 0.835, 0.87]) { const r = skirtAt(sk, yh); if (!r) continue; const need = (r.rx + 0.075 - armX) / 0.565; if (need > Math.sin(armA)) armA = Math.min(0.42, Math.asin(Math.min(0.9, need)) + 0.02); } });

    TAG = 'torso';
    /* --- torse --- */
    const torsoC = L.top === 'labcoat' ? '#f4f6fb' : top;
    const torso = mk(new T.CapsuleGeometry(W, c1 - c0, 8, 22), torsoC, 0, (c0 + c1) / 2, 0); torso.scale.z = ZS; body.add(torso);
    TAG = 'deco';
    const shirt = lum(acc) > 0.5 || acc === top ? (acc === top ? '#f4f6fb' : acc) : '#f4f6fb';
    const fx = (k) => () => k;
    if (L.top === 'suit' || L.top === 'labcoat' || L.top === 'jacket') {
      const vb = L.top === 'jacket' ? 1.2 : 1.16;
      strip(tStrip(vb, 1.47, y => -0.062 * smooth(vb, 1.47, y) - 0.004, y => 0.062 * smooth(vb, 1.47, y) + 0.004, 1, 0.004), L.top === 'labcoat' ? L.outfit : shirt);
      for (const s of [-1, 1]) strip(tStrip(vb - 0.02, 1.48, y => s * (0.062 * smooth(vb, 1.47, y) + 0.004) - (s < 0 ? 0.03 : 0), y => s * (0.062 * smooth(vb, 1.47, y) + 0.004) + (s > 0 ? 0.03 : 0), 1, 0.007), shade(torsoC, -0.18));
      if (L.top !== 'labcoat') for (let i = 0; i < (L.top === 'suit' ? 2 : 3); i++) { const r = tS(0, vb - 0.06 - i * 0.075, 1, 0.004); body.add(mk(new T.SphereGeometry(0.012, 8, 6), shade(torsoC, -0.35), r.p[0], r.p[1], r.p[2], null, { noOutline: 1 })); }
      if (L.top === 'labcoat') { const r = tS(-0.11, 1.18, 1, 0.006); const pk = mk(new T.BoxGeometry(0.08, 0.07, 0.006), '#dfe6f0', r.p[0], r.p[1], r.p[2], null, { noOutline: 1 }); pk.lookAt(r.p[0] + r.n[0], r.p[1] + r.n[1], r.p[2] + r.n[2]); body.add(pk); }
    }
    if (L.top === 'tshirt' || L.top === 'dress' || L.top === 'sweater' || L.top === 'armor') body.add(mk(tube(T, ring(0.082, 0.014), 0.014, true), shade(torsoC, -0.2), 0, 0, 0, null, { noOutline: 1 }));
    if (L.top === 'sweater') { const band = mk(new T.CylinderGeometry(W + 0.004, W + 0.004, 0.07, 28, 1, true), shade(acc === top ? '#f4f6fb' : acc, 0), 0, (c0 + c1) / 2 + 0.03, 0, { side: 'double' }, { noOutline: 1 }); band.scale.z = ZS * (W + 0.004 + 0.003 / ZS) / (W + 0.004); body.add(band); }
    if (L.top === 'hoodie') {
      body.add(mk(tube(T, ring(0.14, 0.04, 0, [0.36, 0.64]), 0.04, false), top, 0, 0, 0));
      strip(tStrip(0.97, 1.1, fx(-0.12), fx(0.12), 1, 0.005), shade(top, -0.16));
      for (const s of [-1, 1]) strip(tStrip(1.26, 1.44, fx(0.035 * s - 0.006), fx(0.035 * s + 0.006), 1, 0.006), '#f4f6fb');
    }
    if (L.top === 'overalls') {
      strip(tStrip(0.98, 1.3, fx(-0.115), fx(0.115), 1, 0.004), L.pants);
      for (const s of [-1, 1]) {
        strap(s * 0.1, 0.022, 1.28, 1.12, L.pants);
        const r = tS(s * 0.1, 1.28, 1, 0.006); body.add(mk(new T.SphereGeometry(0.016, 8, 6), acc, r.p[0], r.p[1], r.p[2], null, { noOutline: 1 }));
      }
    }
    if (L.top === 'armor') {
      const r = tS(0, 1.26, 1, 0.012); const em = mk(new T.TorusGeometry(0.06, 0.012, 8, 20), '#7df9ff', r.p[0], r.p[1], r.p[2], { emissive: '#2aa8c0' }, { noOutline: 1 }); em.lookAt(r.p[0] + r.n[0], r.p[1] + r.n[1], r.p[2] + r.n[2]); body.add(em);
      const belt = mk(new T.CylinderGeometry(W + 0.006, W + 0.006, 0.05, 28, 1, true), acc, 0, c0 + 0.02, 0, { side: 'double' }, { noOutline: 1 }); belt.scale.z = (Dp + 0.006) / (W + 0.006); body.add(belt);
    }
    if (L.top === 'dress' || L.top === 'tunic') { const belt = mk(new T.CylinderGeometry(W + 0.006, W + 0.006, 0.04, 28, 1, true), acc === top ? shade(top, -0.3) : acc, 0, c0 + 0.03, 0, { side: 'double' }, { noOutline: 1 }); belt.scale.z = (Dp + 0.006) / (W + 0.006); body.add(belt); }
    if (L.badge) { const r = tS(0.1 * bw, 1.33, 1, 0.006); const b = mk(new T.CylinderGeometry(0.026, 0.026, 0.008, 14), L.badge, r.p[0], r.p[1], r.p[2], null, { noOutline: 1 }); b.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...r.n)); body.add(b); }

    TAG = 'arm';
    /* --- épaules + bras (pivot à l’épaule) --- */
    const sleeveLong = !(L.top === 'tshirt' || L.top === 'dress');
    const armC = L.top === 'labcoat' ? '#f4f6fb' : top;
    const arms = [];
    for (const s of [-1, 1]) {
      TAG = 'shoulder'; body.add(mk(new T.SphereGeometry(L.top === 'armor' ? 0.1 : ra + 0.005, 14, 10), L.top === 'armor' ? acc : armC, s * (armX - 0.022), 1.386, 0)); TAG = 'arm';
      const pv = new T.Group(); pv.position.set(s * armX, 1.4, 0); body.add(pv);
      pv.add(mk(limb(T, ra, ra * 0.84, 0.485, 18, 12), sleeveLong ? armC : skin, 0, -ra * 0.35, 0));
      if (!sleeveLong) pv.add((TAG = 'sleeve', mk(limb(T, ra + 0.013, ra + 0.017, 0.17, 7, 12), armC, 0, -ra * 0.3, 0)));
      else { TAG = 'sleeve'; pv.add(mk(limb(T, ra * 0.84 + 0.006, ra * 0.84 + 0.008, 0.045, 3, 12, 1), shade(armC, -0.16), 0, -0.462, 0, null, { noOutline: 1 })); }
      /* main : paume, quatre doigts réunis et pouce */
      TAG = 'hand'; const palm = mk(new T.SphereGeometry(1, 14, 10), skin, 0, -0.556, 0.004); palm.scale.set(0.043, 0.06, 0.054); pv.add(palm);
      const doigts = mk(new T.SphereGeometry(1, 12, 9), skin, 0, -0.6, 0.008); doigts.scale.set(0.034, 0.045, 0.047); pv.add(doigts);
      const pouce = mk(new T.CapsuleGeometry(0.0165, 0.034, 4, 8), skin, -s * 0.012, -0.556, 0.056); pouce.rotation.x = -0.75; pv.add(pouce); TAG = 'arm';
      arms.push(pv);
    }

    TAG = 'neck';
    /* --- cou + tête --- */
    body.add(mk(new T.CylinderGeometry(0.062, 0.066, 0.26, 14), skin, 0, 1.53, 0));
    TAG = 'head';
    const head = new T.Group(); head.position.set(0, HY, 0); body.add(head);
    const headM = mk(new T.SphereGeometry(1, 28, 20), masked ? '#11121a' : skin); headM.scale.set(R0, R1, R2); head.add(headM);
    const face = new T.Group(); head.add(face);
    const onFace = (o, x, y, off) => { const z = faceZ(x, y), n = faceN(x, y); o.position.set(x + n[0] * off, y + n[1] * off, z + n[2] * off); o.lookAt(o.position.x + n[0], o.position.y + n[1], o.position.z + n[2]); o.userData.keep = 1; return o; };

    TAG = 'hair';
    /* --- cheveux (calculés avant les oreilles : les coiffures qui les couvrent les cachent) --- */
    const hairMeshes = [];
    const B = { W, Dp, ZS, armX, ra, back: L.back };
    const hair = hairStyle(L);
    const hairMat = c => mat(c, { side: 'double' });
    const addHair = (geo, c, x = 0, y = 0, z = 0) => { const m = mk(geo, c || hc, x, y, z, { side: 'double' }); head.add(m); hairMeshes.push(m); return m; };
    /* hauteur minimale (repère tête) où peuvent descendre des cheveux posés en (x, z) */
    const clearY = (x, z, rad = 0) => {
      let y = -Infinity; const r = Math.hypot(x, z / ZS) - rad;
      if (r < W + 0.035) y = Math.max(y, torsoTopAt(clamp(r, 0, W)) + 0.04);
      if (Math.abs(x) + rad > armX - ra - 0.03) y = Math.max(y, 1.4 + ra + 0.07);
      if (L.back === 'backpack' && Math.abs(x) < 0.2 * bw && z < 0) y = Math.max(y, 1.42 + 0.05);
      if (L.top === 'hoodie' && z < 0.02 && r < W + 0.12) y = Math.max(y, 1.53);
      if (L.neck === 'scarf' && r < W + 0.05) y = Math.max(y, 1.53);
      if (L.back === 'cape' && Math.abs(x) < W + 0.05 && z < 0) y = Math.max(y, 1.47 + 0.04);
      if (Math.abs(x) < 0.08 && Math.abs(z) < 0.08) y = Math.max(y, 1.6);
      return y - HY;
    };
    if (hair.cap) {
      const kc = hair.kTop || 1.08, ke = hair.kEdge || 1.03, cut = hair.capLine || hairline;
      addHair(surf(T, 64, 20, (u, v) => {
        const az = (u * 2 - 1) * Math.PI, uu = Math.abs(az) / Math.PI;
        const keU = hair.curtain ? ke + (kc - ke) * smooth(hair.curtain.u0 - 0.12, hair.curtain.u0, uu) : ke;
        const th = v * thOf(cut(uu)); let k = keU + (kc - keU) * (1 - smooth(0.55, 1, v));
        if (hair.afro) k += 0.4 * (1 - smooth(0.25, 1, v)) * (0.65 + 0.35 * smooth(0, 0.6, uu));
        return ell(th, az, k);
      }), hair.capColor || hc);
    }
    if (hair.curtain) {
      const C = hair.curtain, kc = 1.095, th0 = thOf(0.13);
      const cols = 72, botY = [];
      for (let i = 0; i <= cols; i++) {
        const az = C.u0 * Math.PI + (i / cols) * (2 - 2 * C.u0) * Math.PI;
        const R = (k) => ({ x: R0 * k * Math.sin(az), z: R2 * k * Math.cos(az) });
        const e = R(kc), b = R(kc + C.flare);
        const uu = uOf(az), want = C.len < -0.25 ? -0.24 + (C.len + 0.24) * smooth(0.52, 0.94, uu) : C.len;
        botY.push(Math.max(want, clearY(e.x, e.z), clearY(b.x, b.z)));
      }
      const g = surf(T, cols, 18, (u, v) => {
        const i = Math.round(u * cols), az = C.u0 * Math.PI + u * (2 - 2 * C.u0) * Math.PI;
        const yb = botY[i]; const s = 0.42; // part supérieure : suit le crâne ; partie basse : tombe droit
        const wav = C.wave ? 0.012 * Math.sin(az * 9) * smooth(0.4, 1, v) : 0;
        if (v <= s) { const th = th0 + (Math.PI / 2 - th0) * (v / s); return ell(th, az, kc + wav * 0); }
        const t = (v - s) / (1 - s), y = 0 + (yb - 0) * t, k = kc + C.flare * t + wav;
        const sx = Math.sin(az), cz = Math.cos(az); return { p: [R0 * k * sx, y, R2 * k * cz], n: nrm([sx / R0, 0, cz / R2]) };
      });
      addHair(g);
    }
    if (hair.extra) hair.extra({ T, addHair, mk, hc, clearY, head, ell, L, B });

    TAG = 'ear';
    /* oreilles (cachées sous les coiffures qui les couvrent) */
    if (!hair.coversEars && !masked) for (const s of [-1, 1]) { const e = mk(new T.SphereGeometry(1, 12, 10), skin, 0.226 * s, -0.022, -0.006); e.scale.set(0.03, 0.05, 0.038); head.add(e); }

    TAG = 'face';
    /* --- visage : décalques épousant la tête (formes définies en vue de face, donc yeux et bouche bien droits) --- */
    const onHead = (x, y, k) => { const X = R0 * k, Y = R1 * k, Z = R2 * k; const z = Z * Math.sqrt(Math.max(1 - (x / X) ** 2 - (y / Y) ** 2, 0)); return { p: [x, y, z], n: nrm([x / (X * X), y / (Y * Y), z / (Z * Z)]) }; };
    const patch = (nu, nv, k, f) => surf(T, nu, nv, (u, v) => { const [x, y] = f(u, v); return onHead(x, y, k); });
    const oval = (cx, cy, rx, ry, k, seg = 22) => patch(seg, 2, k, (u, v) => [cx + rx * v * Math.cos(u * Math.PI * 2), cy + ry * v * Math.sin(u * Math.PI * 2)]);
    /* bande (trait) le long d’une courbe c(t), t ∈ [-1, 1], d’épaisseur w(t) */
    const band = (k, c, w, seg = 18) => patch(seg, 2, k, (u, v) => { const t = u * 2 - 1, P = c(t), e = 0.002, P2 = c(Math.min(1, t + e)), P1 = c(Math.max(-1, t - e)); const dx = P2[0] - P1[0], dy = P2[1] - P1[1], l = Math.hypot(dx, dy) || 1; const h = (v - 0.5) * w(t); return [P[0] - dy / l * h, P[1] + dx / l * h]; });
    /* tout le visage est fusionné en quelques maillages à couleurs par sommet : blancs + paupières, iris (mobiles : le regard), sourcils, bouche, joues */
    const fuse = list => { let nv = 0, ni = 0; list.forEach(([g]) => { nv += g.attributes.position.count; ni += g.index.count; }); const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), I = new Uint16Array(ni); let o = 0, q = 0; const cc = new T.Color(); list.forEach(([g, c]) => { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); cc.set(c); for (let i = 0; i < g.attributes.position.count; i++) C.set([cc.r, cc.g, cc.b], (o + i) * 3); const ix = g.index.array; for (let i = 0; i < ix.length; i++) I[q + i] = ix[i] + o; o += g.attributes.position.count; q += ix.length; g.dispose(); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setIndex(new T.BufferAttribute(I, 1)); own.push(g); return g; };
    const fmesh = (list, n) => { const m = new T.Mesh(fuse(list), faceMat(T, n)); m.userData.keep = 1; m.renderOrder = n; face.add(m); return m; };
    const EY = 0.035, EX = 0.083, ERX = 0.041, ERY = 0.048;
    const browC = hc === '#e8e0d0' ? '#9b9ba6' : shade(hc, -0.2);
    const browGeo = (s, ang, by) => { const cx = EX * s, cy = 0.104 + by, Lh = 0.037, ca = Math.cos(ang), sa = Math.sin(ang); return band(1.02, t => { const x0 = t * Lh, y0 = 0.006 * (1 - t * t); return [cx + x0 * ca - y0 * sa, cy + x0 * sa + y0 * ca]; }, t => 0.006 + 0.007 * (1 - t * t), 16); };
    let eyesM = null, irisM = null, lidsM = null, halfM = null; const browM = {}, mouthM = {};
    if (!masked) {
      const wh = [], ir = [], li = [], hf = [];
      for (const s of [-1, 1]) {
        const cx = EX * s;
        wh.push([oval(cx, EY, ERX, ERY, 1.006), '#fbfbff']);
        /* paupière supérieure : trait foncé au bord du blanc (un peu plus épais avec un petit cil pour la silhouette féminine) */
        wh.push([band(1.019, t => { const a = Math.PI * (0.06 + 0.88 * (t + 1) / 2); return [cx + ERX * 1.02 * Math.cos(a), EY + ERY * 1.02 * Math.sin(a)]; }, t => (fem ? 0.0085 : 0.0065) * (0.55 + 0.45 * Math.sin(Math.PI * (t + 1) / 2))), '#1a1418']);
        if (fem) { const ox = cx + ERX * s * 0.98, oy = EY + ERY * 0.32; wh.push([band(1.019, t => [ox + s * 0.012 * (t + 1) / 2, oy + 0.008 * (t + 1) / 2], () => 0.0045, 6), '#1a1418']); }
        ir.push([oval(cx - 0.003 * s, EY - 0.003, 0.026, 0.03, 1.011), L.eyes], [oval(cx - 0.003 * s, EY - 0.003, 0.013, 0.016, 1.0135), '#0c0b10'], [oval(cx - 0.003 * s - 0.009, EY + 0.009, 0.0075, 0.0075, 1.016, 12), '#ffffff']);
        /* œil fermé (clignement) et paupière mi-close (fatigue, tendresse) */
        li.push([oval(cx, EY, ERX * 1.03, ERY * 1.03, 1.0175), shade(skin, -0.05)], [band(1.02, t => [cx + t * ERX, EY - 0.004 - 0.009 * (1 - t * t)], t => 0.006 * (0.5 + 0.5 * (1 - t * t))), '#1a1418']);
        hf.push([patch(18, 3, 1.0185, (u, v) => { const t = u * 2 - 1, x = t * ERX * 1.03, top = EY + ERY * 1.04 * Math.sqrt(Math.max(0, 1 - t * t)), low = EY + 0.012 - 0.003 * (1 - t * t); return [cx + x, top + (Math.min(low, top) - top) * v]; }), shade(skin, -0.06)], [band(1.0205, t => [cx + t * ERX * 1.0, EY + 0.012 - 0.003 * (1 - t * t)], t => 0.0055 * (0.5 + 0.5 * (1 - t * t))), '#1a1418']);
      }
      eyesM = fmesh(wh, 1); irisM = fmesh(ir, 2); lidsM = fmesh(li, 3); lidsM.visible = false; halfM = fmesh(hf, 3); halfM.visible = false;
      const nose = mk(new T.SphereGeometry(0.027, 10, 8), shade(skin, -0.07)); onFace(nose, 0, -0.022, -0.006); nose.userData.keep = 0; nose.scale.set(1, 0.9, 0.85); head.add(nose);
      if (L.freckles) { const f = []; for (let i = 0; i < 8; i++) f.push([oval((i < 4 ? -1 : 1) * (0.07 + (i % 2) * 0.03), -0.025 - (i % 4 > 1 ? 0.02 : 0), 0.005, 0.005, 1.006, 8), shade(skin, -0.28)]); fmesh(f, 1); }
      /* rides d’expression pour les personnages âgés */
      if (L.old) { const f = []; for (const s of [-1, 1]) { f.push([band(1.006, t => [s * (0.062 + 0.012 * (1 - t * t)), -0.075 + t * 0.03], () => 0.0032, 10), shade(skin, -0.2)], [band(1.006, t => [s * (EX + t * 0.03), EY - 0.062 - 0.006 * (1 - t * t)], () => 0.003, 10), shade(skin, -0.17)]); } f.push([band(1.006, t => [t * 0.05, 0.142 + 0.004 * (1 - t * t)], () => 0.003, 12), shade(skin, -0.15)]); fmesh(f, 1); }
      { const m = new T.Mesh(fuse([-1, 1].map(s => [oval(0.128 * s, -0.055, 0.03, 0.022, 1.004, 16), mix(skin, '#ff6b81', 0.22)])), faceMat(T, 0)); m.userData.keep = 1; face.add(m); }
    } else {
      const v = mk(surf(T, 24, 3, (u, w) => { const az = (u * 2 - 1) * Math.PI * 0.36, th = thOf(0.07 - 0.07 * w); return ell(th, az, 1.05); }), '#ff3d6e', 0, 0, 0, { emissive: '#ff3d6e', side: 'double' }, { noOutline: 1 }); head.add(v);
    }
    /* bouche : une forme par humeur, et trois ouvertures pour parler */
    const MY = -0.108, MW = 0.044, lips = L.lips || (fem ? '#b23a52' : '#7a2e2e'), inside = '#4a1420';
    const openGeo = (h, wide = 1) => patch(18, 2, 1.008, (u, v) => { const a = u * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a); const top = sn > 0 ? 0.35 : 1; return [c * MW * 0.72 * wide * v, MY - 0.004 + sn * h * top * v]; });
    const MOUTHS = {
      smile: () => [[band(1.008, t => [t * MW, MY - 0.011 * (1 - t * t)], t => 0.0045 + 0.0065 * Math.sqrt(1 - t * t)), lips]],
      sad: () => [[band(1.008, t => [t * MW * 0.85, MY - 0.004 + 0.012 * (1 - t * t)], t => 0.004 + 0.006 * Math.sqrt(1 - t * t)), lips]],
      flat: () => [[band(1.008, t => [t * MW * 0.8, MY + 0.002 * t * t], t => 0.0045 + 0.004 * Math.sqrt(1 - t * t)), lips]],
      smirk: () => [[band(1.008, t => [t * MW * 0.9, MY - 0.007 * (1 - t * t) + 0.007 * t], t => 0.004 + 0.006 * Math.sqrt(1 - t * t)), lips]],
      grin: () => [[patch(18, 2, 1.008, (u, v) => { const t = u * 2 - 1, yTop = MY + 0.004 - 0.003 * t * t, yBot = MY - 0.004 - 0.02 * (1 - t * t); return [t * MW * 0.95, yTop + (yBot - yTop) * v]; }), inside], [patch(14, 2, 1.0105, (u, v) => { const t = u * 2 - 1, yTop = MY + 0.0035 - 0.003 * t * t; return [t * MW * 0.8, yTop - 0.0065 * v * (1 - 0.3 * t * t)]; }), '#ffffff'], [oval(0, MY - 0.016, 0.014, 0.0065, 1.0105, 12), '#e8707a']],
      o: () => [[oval(0, MY - 0.004, 0.015, 0.019, 1.008, 18), inside], [band(1.0105, t => { const a = Math.PI * (t + 1); return [0.0165 * Math.cos(a), MY - 0.004 + 0.0205 * Math.sin(a)]; }, () => 0.004, 24), lips]],
      t0: () => [[openGeo(0.007), inside], [oval(0, MY - 0.004 - 0.007 * 0.55, 0.013, 0.0028, 1.0105, 10), '#e8707a']],
      t1: () => [[openGeo(0.012), inside], [oval(0, MY - 0.004 - 0.012 * 0.55, 0.013, 0.0048, 1.0105, 10), '#e8707a']],
      t2: () => [[openGeo(0.018), inside], [oval(0, MY - 0.004 - 0.018 * 0.55, 0.013, 0.006, 1.0105, 10), '#e8707a']]
    };
    const showMouth = k => { if (masked) return; if (!mouthM[k]) mouthM[k] = fmesh(MOUTHS[k](), 2); for (const q in mouthM) mouthM[q].visible = q === k; };
    const showBrow = (ang, by) => { if (masked) return; const k = ang.toFixed(2) + by.toFixed(3); if (!browM[k]) browM[k] = fmesh([-1, 1].map(s => [browGeo(s, ang * s, by), browC]), 3); for (const q in browM) browM[q].visible = q === k; };
    TAG = 'beard';
    /* --- barbe --- */
    if (!masked && L.beard !== 'none') beard3D(T, head, L, mk, hc, skin, hair);

    TAG = 'acc';
    /* --- accessoires de tête (ajustés aux cheveux) --- */
    head.updateMatrixWorld(true);
    const fit = fitter(T, hairMeshes);
    acc3D(T, head, L, mk, fit, hair, hc);

    TAG = 'neckacc';
    /* --- cou, dos --- */
    if (L.neck === 'scarf') {
      body.add(mk(tube(T, ring(0.1, 0.042), 0.042, true, 10), acc));
      strip(tStrip(1.12, 1.42, fx(0.05), fx(0.12), 1, 0.012), shade(acc, -0.08));
    }
    if (L.neck === 'tie' && !['hoodie', 'sweater', 'armor', 'overalls'].includes(L.top)) {
      const tc = acc === top ? '#c0392b' : acc;
      strip(tStrip(1.08, 1.43, y => -(y > 1.4 ? 0.016 : 0.013 + 0.024 * (1 - smooth(1.1, 1.38, y)) * (y < 1.1 ? (y - 1.08) / 0.02 : 1)), y => (y > 1.4 ? 0.016 : 0.013 + 0.024 * (1 - smooth(1.1, 1.38, y)) * (y < 1.1 ? (y - 1.08) / 0.02 : 1)), 1, 0.009, 4, 16), tc);
      const r = tS(0, 1.44, 1, 0.02); const kn = mk(new T.SphereGeometry(1, 10, 8), shade(tc, -0.12), r.p[0], r.p[1], r.p[2], null, { noOutline: 1 }); kn.scale.set(0.022, 0.02, 0.012); body.add(kn);
    }
    if (L.neck === 'bowtie') { const r = tS(0, 1.45, 1, 0.036), bc = acc === top ? '#c0392b' : acc; for (const s of [-1, 1]) { const b = mk(new T.ConeGeometry(0.032, 0.06, 4), bc, r.p[0] + 0.03 * s, r.p[1], r.p[2], null, { noOutline: 1 }); b.rotation.z = Math.PI / 2 * s; body.add(b); } body.add(mk(new T.SphereGeometry(0.014, 8, 6), shade(bc, -0.2), r.p[0], r.p[1], r.p[2] + 0.004, null, { noOutline: 1 })); }
    if (L.neck === 'necklace') { body.add(mk(tube(T, ring(0.105, 0.007, 0, [0, 1], 0.045), 0.007, true, 6), '#ffd166', 0, 0, 0, { emissive: '#4a3500' }, { noOutline: 1 })); const r = tS(0, 1.395, 1, 0.022); body.add(mk(new T.SphereGeometry(0.018, 10, 8), '#ff6b9a', r.p[0], r.p[1], r.p[2], { emissive: '#5a1030' }, { noOutline: 1 })); }
    TAG = 'back';
    const capeG = new T.Group(); let capeWalk = 0; const shoeBack = y => (y < 0.12 ? 0.06 : 0);
    if (L.back === 'backpack') {
      const pw = 0.17 * bw, ph = 0.36, pd = 0.15; const zb = -(Dp + pd * 0.4 + 0.004);
      const bp = mk(new T.CapsuleGeometry(pd / 2, ph - pd, 4, 10), acc, 0, 1.24, zb); bp.scale.set(pw / (pd / 2), 1, 0.8); body.add(bp);
      const pocket = mk(new T.CapsuleGeometry(0.035, 0.1, 3, 8), shade(acc, -0.2), 0, 1.16, zb - pd / 2 + 0.012); pocket.rotation.z = Math.PI / 2; pocket.scale.set(1, 1.6, 0.7); pocket.position.z = zb - pd * 0.4 + 0.01; body.add(pocket);
      for (const s of [-1, 1]) strap(s * 0.105, 0.017, 1.2, 1.26, shade(acc, -0.25));
    }
    if (L.back === 'cape') {
      const yA = 1.47, len = 0.92, cw = W * 0.97;
      capeG.position.set(0, yA, 0); body.add(capeG); TAG = 'cape';
      const prof = y => Math.max(depthAt(y), y < yBot ? legR * 0.9 : 0) + 0.035;
      const pz = []; { let m = 0; for (let i = 0; i <= 14; i++) { m = Math.max(m, prof(yA - len * i / 14)); pz.push(m); } }
      const cg = surf(T, 16, 14, (u, v) => { const xn = u * 2 - 1, y = -len * v, x = xn * cw * (1 + 0.12 * v); const z = -(pz[Math.round(v * 14)] + 0.02 * (1 - xn * xn)); return { p: [x, y, z], n: [0, 0, -1] }; });
      /* angle à donner à la cape en marchant pour rester derrière les jambes */
      for (let i = 1; i <= 20; i++) { const d = len * i / 20, y = yA - d; if (y >= yBot) continue; const need = (yBot - y) * Math.sin(legAmp) + legR + shoeBack(y) + 0.03 - prof(y); if (need > 0) capeWalk = Math.max(capeWalk, Math.asin(Math.min(0.9, need / d))); }
      capeG.add(mk(cg, acc, 0, 0, 0, { side: 'double' }));
      body.add(mk(tube(T, ring(0.13, 0.018, 0, [0.3, 0.7]), 0.018, false), shade(acc, -0.25)));
    }
    const h = L.height || 1, SC = h * (opts.scale || 1);
    /* ================= squelette : bassin, buste, tête, épaules, coudes, hanches, genoux, chevilles, cape =================
       Toutes les pièces sont fusionnées en un seul maillage à couleurs par sommet ; chaque sommet suit un ou deux os
       (plis souples aux coudes, aux genoux et à la taille). Un personnage = un appel de dessin, plus son contour et son visage. */
    const NB = ['hips', 'spine', 'head', 'a0', 'f0', 'a1', 'f1', 'l0', 's0', 't0', 'l1', 's1', 't1', 'k0', 'k1', 'c1', 'c2', 'c3'], BI = {}; NB.forEach((n, i) => { BI[n] = i; });
    const EL = 0.285, KN = 0.4, AN = 0.79, PV = { hips: [0, 0.93, 0], spine: [0, 1.02, 0], head: [0, 1.6, 0], a0: [-armX, 1.4, 0], f0: [-armX, 1.4 - EL, 0], a1: [armX, 1.4, 0], f1: [armX, 1.4 - EL, 0], l0: [-hipX, yBot, 0], s0: [-hipX, yBot - KN, 0], t0: [-hipX, yBot - AN, 0], l1: [hipX, yBot, 0], s1: [hipX, yBot - KN, 0], t1: [hipX, yBot - AN, 0], k0: [-hipX, yBot, 0], k1: [hipX, yBot, 0], c1: [0, 1.47, 0], c2: [0, 1.17, 0], c3: [0, 0.87, 0] };
    const UP = { spine: 'hips', head: 'spine', a0: 'spine', f0: 'a0', a1: 'spine', f1: 'a1', l0: 'hips', s0: 'l0', t0: 's0', l1: 'hips', s1: 'l1', t1: 's1', k0: 'hips', k1: 'hips', c1: 'spine', c2: 'c1', c3: 'c2' };
    const bones = {}; NB.forEach(n => { const o = bones[n] = new T.Bone(); o.name = n; const u = UP[n], q = u ? PV[u] : [0, 0, 0]; o.position.set(PV[n][0] - q[0], PV[n][1] - q[1], PV[n][2] - q[2]); (u ? bones[u] : root).add(o); });
    const parts = []; const collect = (grp, base, kind, src = grp) => src.traverse(m => { if (!m.isMesh || m.userData.keep) return; let k = m, m4 = new T.Matrix4(); while (k !== grp) { k.updateMatrix(); m4.premultiply(k.matrix); k = k.parent; } m4.premultiply(new T.Matrix4().makeTranslation(base[0], base[1], base[2])); parts.push({ m, m4, kind, tag: m.userData.tag }); });
    const isSub = new Set([head, ...legs, ...arms, capeG]); for (const o of [...body.children]) if (!isSub.has(o)) collect(body, [0, 0, 0], 'body', o);
    function collectSub() { const face0 = face.parent; face0.remove(face); collect(head, [0, HY, 0], 'head'); legs.forEach((g, i) => collect(g, [i ? hipX : -hipX, yBot, 0], 'l' + i)); arms.forEach((g, i) => collect(g, [i ? armX : -armX, 1.4, 0], 'a' + i)); collect(capeG, [0, 1.47, 0], 'cape'); }
    collectSub();
    const W4 = [0, 0, 0, 0, 0, 0]; const two = (a, b, t) => { W4[0] = BI[a]; W4[1] = 1 - t; W4[2] = BI[b]; W4[3] = t; W4[4] = 0; W4[5] = 0; };
    const weigh = (p, x, y, z) => { const k = p.kind, t = p.tag;
      if (k === 'head') { if (t === 'hair' && y < 1.64) return two('head', 'spine', smooth(1.62, 1.44, y)); return two('head', 'head', 0); }
      if (k === 'cape') { const v = 1.47 - y; if (v < 0.3) return two('c1', 'c2', smooth(0.14, 0.46, v)); if (v < 0.62) return two(v < 0.46 ? 'c1' : 'c2', v < 0.46 ? 'c2' : 'c3', v < 0.46 ? smooth(0.14, 0.46, v) : smooth(0.46, 0.76, v)); return two('c2', 'c3', smooth(0.46, 0.76, v)); }
      if (k[0] === 'a') { if (t === 'hand') return two('f' + k[1], 'f' + k[1], 0); return two(k, 'f' + k[1], smooth(EL - 0.05, EL + 0.05, 1.4 - y)); }
      if (k[0] === 'l') { if (t === 'shoe') return two('t' + k[1], 't' + k[1], 0); return two(k, 's' + k[1], smooth(KN - 0.065, KN + 0.065, yBot - y)); }
      if (t === 'neck') return two('spine', 'head', smooth(1.5, 1.64, y)); if (t === 'shoulder') return two('spine', 'spine', 0); if (t === 'pelvis') return two('hips', 'hips', 0);
      if (t === 'skirt') { if (y > 0.9) return two('hips', 'spine', smooth(0.93, 1.15, y)); /* sous le pli de la hanche, le vêtement suit franchement la cuisse : assis, il l’enveloppe sans la laisser percer ni traverser le siège */ const q = smooth(0.9, z < 0 ? 0.8 : 0.775, y), r = smooth(-0.11, 0.11, x); W4[0] = BI.hips; W4[1] = 1 - q; W4[2] = BI.k0; W4[3] = q * (1 - r); W4[4] = BI.k1; W4[5] = q * r; return; }
      return two('hips', 'spine', smooth(0.93, 1.15, y)); };
    const headBox = new T.Box3();
    (function bake() {
      const main = [], extra = new Map(); parts.forEach(p => { const mt = p.m.material; if (mt.transparent) { const b = p.kind === 'head' ? 'head' : p.kind === 'body' ? 'spine' : p.kind; const k = mt.uuid + b; if (!extra.has(k)) extra.set(k, { mt, b, list: [] }); extra.get(k).list.push(p); } else main.push(p); });
      let nv = 0, ni = 0; main.forEach(p => { const g = p.m.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; });
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Uint8Array(nv * 3), SI = new Uint8Array(nv * 4), SW = new Float32Array(nv * 4), O = new Uint8Array(nv), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, q = 0; const v = new T.Vector3(), n = new T.Vector3(), nm = new T.Matrix3(), c = new T.Color();
      main.forEach(p => { const g = p.m.geometry, A = g.attributes.position, B2 = g.attributes.normal, mt = p.m.material; nm.getNormalMatrix(p.m4); c.copy(mt.color); if (mt.emissive) c.add(mt.emissive.clone().multiplyScalar(0.7)); const cr = Math.min(1, c.r) * 255, cg = Math.min(1, c.g) * 255, cb = Math.min(1, c.b) * 255, ou = p.m.userData.noOutline ? 0 : 1;
        for (let i = 0; i < A.count; i++) { v.fromBufferAttribute(A, i).applyMatrix4(p.m4); n.fromBufferAttribute(B2, i).applyMatrix3(nm).normalize(); const j = o + i; P[j * 3] = v.x; P[j * 3 + 1] = v.y; P[j * 3 + 2] = v.z; N[j * 3] = n.x; N[j * 3 + 1] = n.y; N[j * 3 + 2] = n.z; C[j * 3] = Math.round(cr); C[j * 3 + 1] = Math.round(cg); C[j * 3 + 2] = Math.round(cb); O[j] = ou; weigh(p, v.x, v.y, v.z); SI[j * 4] = W4[0]; SI[j * 4 + 1] = W4[2]; SI[j * 4 + 2] = W4[4]; SW[j * 4] = W4[1]; SW[j * 4 + 1] = W4[3]; SW[j * 4 + 2] = W4[5]; if (p.kind === 'head') headBox.expandByPoint(v); }
        if (g.index) { const ix = g.index.array; for (let i = 0; i < ix.length; i++) I[q + i] = ix[i] + o; q += ix.length; } else { for (let i = 0; i < A.count; i++) I[q + i] = o + i; q += A.count; } o += A.count; g.dispose(); });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3, true)); g.setAttribute('skinIndex', new T.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(SW, 4)); g.setAttribute('aOut', new T.BufferAttribute(O, 1)); g.setIndex(new T.BufferAttribute(I, 1)); own.push(g);
      root.updateMatrixWorld(true); const sk = new T.Skeleton(NB.map(k => bones[k])); const bs = new T.Sphere(new T.Vector3(0, 1.05, 0), 1.7);
      const add = mt => { const m = new T.SkinnedMesh(g, mt); m.bind(sk, new T.Matrix4()); m.boundingSphere = bs; m.raycast = () => { }; m.userData.skin = 1; root.add(m); return m; };
      root.userData.body = add(skinMat(T)); if (opts.outline !== false) { const m = add(outlineMat(T)); m.userData.outline = 1; m.castShadow = false; root.userData.outline = m; } root.userData.skel = sk;
      extra.forEach(({ mt, b, list }) => list.forEach(p => { const g2 = p.m.geometry.clone(); p.m4.elements[12] -= PV[b][0]; p.m4.elements[13] -= PV[b][1]; p.m4.elements[14] -= PV[b][2]; g2.applyMatrix4(p.m4); own.push(g2); const m = new T.Mesh(g2, mt); m.userData.keep = 1; bones[b].add(m); p.m.geometry.dispose(); }));
    })();
    root.remove(body); face.position.set(0, HY - 1.6, 0); bones.head.add(face);
    /* points d’attache : mains (axe −y = prolongement de l’avant-bras, +z = côté du pouce), poitrine */
    const hands = [0, 1].map(i => { const g = new T.Group(); g.position.set(0, -(0.575 - EL), 0.004); bones['f' + i].add(g); return g; }); const chest = new T.Group(); chest.position.set(0, 1.25 - 1.02, Dp); bones.spine.add(chest);
    const idx = [0, 1].map(i => { const m = new T.Mesh(new T.CapsuleGeometry(0.0135, 0.052, 4, 8), mat(skin)); m.position.set((i ? -1 : 1) * 0.004, -0.076, 0.03); m.visible = false; m.userData.keep = 1; own.push(m.geometry); hands[i].add(m); return m; });
    root.scale.setScalar(SC);
    /* ombre douce au sol */
    const shadow = new T.Mesh(new T.CircleGeometry(0.42, 20), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.012; shadow.userData.keep = 1; root.add(shadow); own.push(shadow.geometry);
    /* zone de clic invisible */
    const picker = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 2.2, 8), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
    picker.position.y = 1.1; picker.userData.keep = 1; root.add(picker); own.push(picker.geometry);

    /* ================= animation ================= */
    const A = { ax: armX, W, D: Math.max(Dp, 0.12), armA, skirt: skirts.length > 0, long: longCoat, cape: L.back === 'cape', pack: L.back === 'backpack', legAmp, rest: 0.55 };
    let ph = Math.random() * 6, voix = null, voixT = 0, talkT = 0, blinkT = 2 + Math.random() * 3, blink = 0, mood = 'neutral', time = Math.random() * 10, vLast = 0, beat = 0, beatT = 1 + Math.random() * 2, beatSide = 0;
    const MOODS = {
      neutral: { m: 'smile', brow: 0, by: 0 }, happy: { m: 'grin', brow: -0.12, by: 0.006, hx: -0.05, sx: -0.03 }, smirk: { m: 'smirk', brow: 0.14, by: 0, hz: 0.06 }, tender: { m: 'smile', brow: -0.16, by: 0.003, half: 1, hz: 0.05 }, peace: { m: 'smile', brow: -0.1, by: 0, shut: 1 },
      worried: { m: 'flat', brow: -0.3, by: 0.004, hx: 0.05, sx: 0.03 }, sad: { m: 'sad', brow: -0.34, by: 0.004, hx: 0.17, sx: 0.08 }, cry: { m: 'sad', brow: -0.4, by: 0.002, shut: 1, hx: 0.24, sx: 0.12 }, tired: { m: 'flat', brow: -0.2, by: 0, half: 1, hx: 0.12, sx: 0.09 },
      angry: { m: 'flat', brow: 0.36, by: -0.005, hx: 0.05, sx: 0.05 }, determined: { m: 'smile', brow: 0.24, by: -0.003, hx: -0.04, sx: -0.02 }, surprised: { m: 'o', brow: -0.04, by: 0.009, hx: -0.07, sx: -0.05 }, fear: { m: 'o', brow: -0.36, by: 0.007, hx: -0.03, sx: -0.09 }, serious: { m: 'flat', brow: 0.12, by: 0 }
    };
    let shownMood = null, shownMouth = null;
    function applyMood() {
      if (masked) return; const M = MOODS[mood] || MOODS.neutral, talking = talkT > 0 && !st.muet;
      if (shownMood !== mood) { shownMood = mood; showBrow(M.brow || 0, M.by || 0); }
      const o = !talking ? 0 : voix ? (+voix.f[Math.floor(voixT * 12 * voix.v)] || 0) / 9 * (0.82 + 0.18 * Math.sin(time * 23)) : Math.max(0, Math.sin(time * 17) * 0.55 + Math.sin(time * 9.3) * 0.4), k = !talking ? M.m : o < 0.25 ? 't0' : o < 0.6 ? 't1' : 't2'; if (k !== shownMouth) { shownMouth = k; showMouth(k); }
      const closed = M.shut || (blink > 0.03 && blink < 0.13); eyesM.visible = irisM.visible = !closed; lidsM.visible = !!closed; halfM.visible = !closed && !!M.half;
    }
    /* pose courante, lissée ; mains données par leur position cible (repère du buste au repos), le coude est calculé */
    const KEYS = ['px', 'py', 'pz', 'rx', 'ry', 'rz', 'sx', 'sy', 'sz', 'hx', 'hy', 'hz', 'x0', 'y0', 'z0', 'u0', 'v0', 'w0', 'r0', 'x1', 'y1', 'z1', 'u1', 'v1', 'w1', 'r1', 'e0', 'e1', 'tf0', 'ta0', 'k0', 'f0', 'tf1', 'ta1', 'k1', 'f1', 'cp', 'sk', 'ass', 'gz', 'gu'];
    /* assis, un vêtement long s’aplatit : le pan arrière à plat sous les cuisses (jamais dans le siège), le pan avant posé dessus ; échelle skZ, relevé skT */
    let skZ = 1, skT = 0; if (skirts.length) { const k1 = Math.max(...skirts.map(s => s.rz1)), km = Math.max(...skirts.map(s => { const r = skirtAt(s, 0.74); return r ? r.rz : 0.16; })); skT = Math.max(0.012, (legR + 0.03 - km * (legR + 0.012) / k1) / (1 + km / k1)); skZ = Math.min(1, (legR + 0.012 + skT) / k1); }
    const cur = {}, q = {}, g1 = {}; KEYS.forEach(k => { cur[k] = q[k] = 0; });
    const restPose = p => { for (const k of KEYS) p[k] = 0; const sa = Math.sin(armA), ca = Math.cos(armA); for (const i of [0, 1]) { p['x' + i] = armX + A.rest * sa; p['y' + i] = 1.4 - A.rest * ca; p['z' + i] = 0.035; p['u' + i] = 0.25; p['v' + i] = 0; p['w' + i] = -1; } };
    const st = { base: 'stand', bo: {}, hold: null, g: null, t: 0, look: null, lx: 0, ly: 0, w: 0, wh: 0 };
    const setHand = (p, i) => (x, y, z, u = 0.3, v = -0.2, w = -1, r = 0) => { p['x' + i] = x; p['y' + i] = y; p['z' + i] = z; p['u' + i] = u; p['v' + i] = v; p['w' + i] = w; p['r' + i] = r; };
    const ctxOf = p => ({ R: setHand(p, 0), L: setHand(p, 1), A, q: p, sin: Math.sin, cos: Math.cos });
    const GX = { base: ctxOf(q), g: ctxOf(g1) }; const LIB = () => window.MVGestes || { G: {}, B: {} };
    function loco(dt, v) { /* v : vitesse réelle en m/s, ramenée à la taille du modèle */
      const s = v / SC; if (s < 0.05) return 0; const run = smooth(2.6, 4.6, s), lim = legAmp; let amp = Math.min(lim * (1 + 0.25 * run), 0.3 + 0.085 * s); const stride = 4 * 0.86 * Math.sin(amp) * (1 + 0.55 * run), rate = Math.min(13.5, 2 * Math.PI * s / stride); ph += dt * rate; const k = smooth(0.05, 0.6, s); amp *= k;
      for (const i of [0, 1]) { const f = ph + i * Math.PI, sn = Math.sin(f), cs = Math.cos(f), kA = (A.skirt ? 0.5 : 0.72) + run * (A.skirt ? 0.35 : 0.75); q['tf' + i] = amp * sn + 0.06 * run; q['k' + i] = kA * k * Math.pow(Math.max(0, Math.cos(f + 0.35)), 1.4) + 0.05 + 0.22 * run * k; q['f' + i] = (q['tf' + i] - q['k' + i]) * 0.72 + 0.5 * Math.max(0, -sn) * Math.max(0, -cs) * k; const a = -sn * amp * 0.95, x = 'x' + i, y = 'y' + i, z = 'z' + i, w = -sn; const wz = q[z] + 0.5 * Math.sin(a) + 0.03, wy = q[y] + (1 - Math.cos(a)) * 0.3 + 0.006; q[z] = wz + (0.17 + 0.17 * w - wz) * run; q[y] = wy + (1.13 + 0.12 * w - wy) * run; q[x] -= (0.035 + 0.05 * Math.max(0, w)) * run * (A.skirt ? 0.3 : 1); }
      q.sy = Math.sin(ph) * 0.09 * k; q.ry = -Math.sin(ph) * 0.05 * k; q.sx += 0.03 * k + 0.13 * run; q.hx -= 0.08 * run; q.py = Math.abs(Math.cos(ph)) * 0.05 * run; q.cp = capeWalk * Math.min(1, k) + 0.2 * run; return k; }
    const V3 = T.Vector3, vS = new V3(), vH = new V3(), vU = new V3(), vP = new V3(), vE = new V3(), vX = new V3(), vY = new V3(), vZ = new V3(), M4 = new T.Matrix4(), Q1 = new T.Quaternion(), Q2 = new T.Quaternion(), Q3 = new T.Quaternion(), XA = new V3(1, 0, 0), YA = new V3(0, 1, 0), LA = EL, LB = 0.575 - EL;
    function arm(i) { /* cinématique inverse à deux segments : épaule, coude, main */
      const s = i ? 1 : -1, up = bones['a' + i], fo = bones['f' + i]; const sh = cur['e' + i]; up.position.set(s * armX, 1.4 - 1.02 + sh, 0); vS.set(s * armX, 1.4 + sh, 0); vH.set(s * cur['x' + i], cur['y' + i], cur['z' + i]);
      /* la main ne traverse pas le buste */
      if (vH.y > 0.84 && vH.y < 1.46) { const a = W + 0.05, b = A.D + 0.052, d = (vH.x / a) ** 2 + (vH.z / b) ** 2; if (d < 1) { const m = 1 / Math.sqrt(Math.max(d, 1e-3)); vH.x *= m; vH.z *= m; } }
      vU.subVectors(vH, vS); let d = vU.length(); if (d < 1e-4) vU.set(0, -1, 0); else vU.multiplyScalar(1 / d); d = clamp(d, 0.12, LA + LB - 0.002); vP.set(s * cur['u' + i], cur['v' + i], cur['w' + i]); vP.addScaledVector(vU, -vP.dot(vU)); if (vP.lengthSq() < 1e-6) vP.set(0, 0, -1).addScaledVector(vU, vU.z); vP.normalize();
      const pr = (LA * LA - LB * LB + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, LA * LA - pr * pr)); vE.set(0, 0, 0).addScaledVector(vU, pr).addScaledVector(vP, hh);
      vX.crossVectors(vU, vP).normalize(); vY.copy(vE).multiplyScalar(-1 / LA).normalize(); vZ.crossVectors(vX, vY); M4.makeBasis(vX, vY, vZ); up.quaternion.setFromRotationMatrix(M4);
      const fx = Math.PI - Math.acos(clamp((LA * LA + LB * LB - d * d) / (2 * LA * LB), -1, 1)); fo.quaternion.setFromAxisAngle(XA, -fx).multiply(Q3.setFromAxisAngle(YA, -s * cur['r' + i])); }
    function apply() {
      const b = bones, c = cur; b.hips.position.set(c.px, 0.93 + c.py, c.pz); b.hips.rotation.set(c.rx, c.ry, c.rz); b.spine.rotation.set(c.sx, c.sy, c.sz); b.head.rotation.set(c.hx, c.hy, c.hz, 'YXZ');
      for (const i of [0, 1]) { const s = i ? 1 : -1; b['l' + i].rotation.set(-c['tf' + i], 0, s * c['ta' + i]); b['s' + i].rotation.x = c['k' + i]; b['t' + i].rotation.x = c['f' + i]; const K = b['k' + i]; K.rotation.set(-c['tf' + i] * c.sk, 0, s * c['ta' + i] * c.ass); if (skZ < 1) { K.scale.z = 1 - (1 - skZ) * c.ass; const t = skT * c.ass, an = c['tf' + i] * c.sk; K.position.set(s * hipX, yBot - 0.93 + t * Math.sin(an), t * Math.cos(an)); } arm(i); }
      if (A.cape) b.c1.scale.set(1, 1 - 0.36 * c.ass, 1 - 0.25 * c.ass);
      b.c1.rotation.x = 0.015 + c.cp; b.c2.rotation.x = c.cp * 0.25 + Math.sin(time * 1.4) * 0.012; b.c3.rotation.x = c.cp * 0.2 + Math.sin(time * 1.4 - 0.7) * 0.02; if (irisM) { irisM.rotation.y = c.gz; irisM.rotation.x = c.gu; } }
    function overlay(name, t, dur, w, o) { const D = LIB().G[name]; if (!D || w <= 0.001) return 0; for (const k of KEYS) g1[k] = q[k]; GX.g.o = o || {}; GX.g.d = dur; D.f(GX.g, t); if (o && o.side === 1) { for (const k of ['x', 'y', 'z', 'u', 'v', 'w', 'r', 'e']) { const a = g1[k + 0]; g1[k + 0] = g1[k + 1]; g1[k + 1] = a; } g1.sy = -(g1.sy - q.sy) + q.sy; g1.hy = -(g1.hy - q.hy) + q.hy; g1.hz = -(g1.hz - q.hz) + q.hz; g1.sz = -(g1.sz - q.sz) + q.sz; } for (const k of KEYS) q[k] += (g1[k] - q[k]) * w; return D.point ? w : 0; }
    const vW = new V3(), vI = new V3();
    function pose(dt, v) {
      time += dt; vLast = v; restPose(q); const M = MOODS[mood] || MOODS.neutral;
      /* respiration, transfert de poids */
      const br = Math.sin(time * 1.7), moving = v > 0.05; q.sx += br * 0.008 + (M.sx || 0) * (moving ? 0.5 : 1); q.hx += (M.hx || 0) + br * 0.006; q.hz += M.hz || 0; q.y0 += br * 0.006; q.y1 += br * 0.006;
      let ground = true;
      if (st.base !== 'stand' && !moving) { const D = LIB().B[st.base]; if (D) { GX.base.o = st.bo; ground = D.f(GX.base, time, st.bo) !== false; } } else if (moving) loco(dt, v); else { const w = Math.sin(time * 0.43 + 1.3); q.px = w * 0.012; q.rz = -w * 0.014; q.sz = w * 0.016; q.ta0 = 0.045; q.ta1 = 0.045; }
      let pt = 0, lire = 0;
      const hk = st.hold ? 1 : 0; st.wh += clamp(hk - st.wh, -dt * 4, dt * 4); if (st.hold) st.lastHold = st.hold; else if (st.wh <= 0) st.lastHold = null; if (st.lastHold) { st.ht = (st.ht || 0) + dt; pt = Math.max(pt, overlay(st.lastHold.n, st.ht, 1e9, st.wh, st.lastHold.o)); lire = Math.max(lire, lit(st.lastHold.n) * st.wh); }
      if (st.g) { const G = st.g; G.t += dt; const w = smooth(0, 1, Math.min(1, Math.max(0, G.t) * 4.5, Math.max(0, (G.d - G.t) * 4))); if (G.t >= G.d) st.g = null; else { pt = Math.max(pt, overlay(G.n, Math.max(0, G.t), G.d, w, G.o)); lire = Math.max(lire, lit(G.n) * w); } }
      /* parler : bouche, hochements, petits gestes d’accompagnement si aucun geste n’est demandé */
      if (talkT > 0) { talkT -= dt; voixT += dt; q.hx += Math.sin(time * 6.1) * 0.022 + Math.sin(time * 2.3) * 0.02; q.hy += Math.sin(time * 1.9) * 0.035; if (!st.g && !st.hold && st.base === 'stand' && !moving && !opts.calm) { beatT -= dt; if (beatT < 0) { beat = 1; beatT = 1.5 + Math.random() * 1.9; beatSide = Math.random() < 0.65 ? 0 : 1; } } }
      if (beat > 0) { beat = Math.max(0, beat - dt * 0.85); const w = Math.sin(Math.PI * (1 - beat)) * 0.8, i = beatSide; const H = [armX + 0.03, 1.13, A.D + 0.2]; q['x' + i] += (H[0] - q['x' + i]) * w; q['y' + i] += (H[1] + Math.sin(time * 7) * 0.02 - q['y' + i]) * w; q['z' + i] += (H[2] - q['z' + i]) * w; q['u' + i] += (0.7 - q['u' + i]) * w; q['r' + i] += (0.9 - q['r' + i]) * w; }
      /* regard : la tête, puis un peu le buste, se tournent vers la cible */
      let ty = 0, tp = 0; if (st.look) { vW.copy(st.look.isVector3 ? st.look : st.look()); root.worldToLocal(vI.copy(vW)); const dx = vI.x, dz = vI.z, dy = vI.y - 1.78; const a = Math.atan2(dx, dz), r = Math.hypot(dx, dz); if (Math.abs(a) < 2.3 && r > 0.15) { ty = clamp(a, -1.15, 1.15) * (1 - 0.7 * lire); tp = clamp(-Math.atan2(dy, r), -0.55, 0.6) * (1 - 0.85 * lire); } } mains(dt); st.ly += (ty - st.ly) * Math.min(1, dt * 5); st.lx += (tp - st.lx) * Math.min(1, dt * 5); q.hy += st.ly * 0.72; q.sy += st.ly * (st.base === 'stand' ? 0.24 : 0.12); q.hx += st.lx * 0.8; q.gz = clamp((ty - st.ly) * 0.09 + st.ly * 0.02, -0.055, 0.055); q.gu = clamp((tp - st.lx) * 0.07 + 0.045 * lire, -0.04, 0.05); q.hx += 0.12 * lire;
      if (st.lent > 0) st.lent -= dt; const a = dt > 0 ? 1 - Math.exp(-dt * (st.vif ? 34 : moving ? 22 : st.lent > 0 ? 6 : 13)) : 1; for (const k of KEYS) cur[k] += (q[k] - cur[k]) * a;
      /* les pieds restent au sol : le bassin descend selon l’ouverture des jambes */
      if (ground) { const e = i => (KN * Math.cos(cur['tf' + i]) + (AN - KN) * Math.cos(cur['tf' + i] - cur['k' + i])) * Math.cos(cur['ta' + i]); const s = st.off || 0; bones.hips.position.y; cur.gy = Math.max(e(0), e(1)) - AN; } else cur.gy = 0;
      const py = cur.py; cur.py = py + cur.gy; apply(); tient(dt); cur.py = py; idx[0].visible = pt > 0.4 && !(st.g && st.g.o && st.g.o.side === 1); idx[1].visible = pt > 0.4 && !!(st.g && st.g.o && st.g.o.side === 1);
      blinkT -= dt; if (blinkT < 0) { blink = 0.16; blinkT = 2.2 + Math.random() * 3.5; } blink = Math.max(0, blink - dt); applyMood();
    }
    /* ================= objets : la main va les chercher (poche, manteau, sac, table, sol), ils sortent avec elle, et y retournent =================
       u : 0 dans la main, bras le long du corps ; 1 à la place où l’on s’en sert (devant la poitrine) ; s : 0 rangé … 1 sorti */
    const props = {}, TA = 0.36, TP = 0.8, RA = 0.42, lit = n => { const D = LIB().G[n]; return D && D.lire ? 1 : 0; };
    const POCHE = Math.max(W + 0.05, ...skirts.map(k => { const r = skirtAt(k, 0.93); return r ? r.rx + 0.03 : 0; }));
    const GRAND = new Set(['caisse', 'colis', 'violon', 'guitare', 'cadran']); /* toujours portés à deux mains */
    function objet(kind, i) { const F = window.MVGestes && MVGestes.prop; if (!F) return null; const key = kind + i; if (props[key]) return props[key]; const o = F(T, kind, i, toonGrad(T)); if (!o) return null; o.traverse(m => { m.userData.keep = 1; if (m.geometry) own.push(m.geometry); m.castShadow = true; }); const ch = !!o.userData.chest; (ch ? chest : hands[i]).add(o); o.visible = false; return props[key] = { key, kind, i, o, ch, etat: 'cache', t: 0, s: 0, u: 0, libre: 0, attente: 2.4, kept: 0, P: o.position.clone(), Q: o.quaternion.clone() }; }
    /* prend un objet ; o.net : déjà en main (début de scène, hors champ) ; o.src, o.h : d’où il vient (table à la hauteur h) */
    function saisit(kind, i = 0, o = {}) { const r = objet(kind, i); if (!r) return null; r.libre = 0; r.attente = 2.4; if (r.etat === 'tenu' || r.etat === 'prise') { if (o.net) { r.etat = 'tenu'; r.s = 1; } return r; } r.src = o.src || (LIB().source ? LIB().source(kind) : 'poche'); r.h = o.h || 0; if (r.src === 'table' && !r.h) r.src = 'sac'; r.relais = null; if (o.net || (r.etat === 'range' && r.s > 0.9)) { r.etat = 'tenu'; r.s = 1; if (o.net) r.u = 1; } else { r.etat = 'prise'; r.t = 0; r.s = 0; r.u = 0; r.neuf = 1; } return r; }
    const cache = r => { r.etat = 'cache'; r.plein = 0; r.s = 0; r.u = 0; r.kept = 0; r.relais = null; r.o.visible = false; };
    const sert = r => r.kept || (st.g && st.g.R && st.g.R.includes(r)) || (st.hr && st.hr.includes(r));
    /* la main vers la source */
    function versSource(r, w) { const i = r.i, s = r.src, P = s === 'manteau' ? [-0.085, 1.265, A.D + 0.06, 0.9, -0.6, 0.1, 0] : s === 'sac' ? [W + 0.11, 1.0, -(A.D + 0.03), 0.7, 0, -0.75, 0] : s === 'table' ? [0.13, r.h + 0.03 - q.py, 0.42, 0.9, -0.5, -0.4, 0.2] : s === 'sol' ? [0.17, 0.98, 0.43, 0.9, -0.4, -0.4, 0.3] : [POCHE, 0.945, 0.03, 0.2, 0, -1, 0]; const N = ['x', 'y', 'z', 'u', 'v', 'w', 'r']; N.forEach((n, k) => { q[n + i] += (P[k] - q[n + i]) * w; }); if (s === 'sol') { N.forEach((n, k) => { q[n + (1 - i)] += (P[k] - q[n + (1 - i)]) * w; }); q.sx += 0.62 * w; q.hx += 0.1 * w; if (st.base === 'stand') for (const j of [0, 1]) { q['tf' + j] += (0.95 - q['tf' + j]) * w; q['k' + j] += (1.35 - q['k' + j]) * w; q['f' + j] += (-0.4 - q['f' + j]) * w; } q.sk = Math.max(q.sk, 0.8 * w); return; }
      /* l’autre main attend que l’objet soit là */ if (r.ch) { const j = 1 - i, sa = Math.sin(armA), ca = Math.cos(armA); [['x', armX + A.rest * sa], ['y', 1.4 - A.rest * ca], ['z', 0.035]].forEach(([n, v]) => { q[n + j] += (v - q[n + j]) * w * 0.85; }); } const sd = i ? 1 : -1; if (s === 'table') { q.sx += 0.14 * w; q.hx += 0.2 * w; } else { q.hx += 0.2 * w; q.hy += (s === 'manteau' ? -sd * 0.12 : sd * 0.3) * w; if (s === 'sac') q.sy += sd * 0.16 * w; } }
    function mains(dt) { for (const k in props) { const r = props[k]; if (r.etat === 'cache') continue; r.t += dt; const U = sert(r); let w = 0;
        if (r.etat === 'prise') { r.s = r.plein ? +(r.t >= TA) : clamp((r.t - TA) / 0.13, 0, 1); w = smooth(0, 0.24, r.t) * (1 - smooth(TA + 0.02, TP - 0.06, r.t)); if (r.t >= TP) { r.etat = 'tenu'; r.s = 1; r.plein = 0; } if (!U && r.t < TA) { cache(r); continue; } }
        else if (r.etat === 'tenu') { r.s = 1; if (U) r.libre = 0; else if ((r.libre += dt) > r.attente) { r.etat = 'range'; r.t = 0; } }
        else if (r.etat === 'range') { if (U && r.t < RA) { r.etat = 'tenu'; } else { r.s = 1 - clamp((r.t - RA) / 0.12, 0, 1); w = smooth(0, 0.26, r.t) * (1 - smooth(RA + 0.08, RA + 0.42, r.t)); if (r.t > RA + 0.45) { cache(r); continue; } } }
        if (w > 0.001) versSource(r, w); /* gardé sans s’en servir : dans la main, le long du corps */ const lu = (st.g && st.g.R && st.g.R.includes(r)) || (st.hr && st.hr.includes(r)); const but = GRAND.has(r.kind) ? 1 : r.ch && lu && r.etat !== 'range' ? 1 - w : 0; r.u += (but - r.u) * (dt > 0 ? 1 - Math.exp(-dt * 13) : 1); if (GRAND.has(r.kind)) r.u = 1; } }
    const qU = new T.Quaternion(), qB = new T.Quaternion(), mA = new T.Matrix4(), mB = new T.Matrix4(), pA = new T.Vector3(), sA = new T.Vector3(), qA = new T.Quaternion(), EPORT = [0, 1].map(i => new T.Quaternion().setFromEuler(new T.Euler(0, (i ? 1 : -1) * Math.PI / 2, 0))), PPORT = [0, 1].map(i => new T.Vector3((i ? 1 : -1) * 0.022, -0.115, 0.012)), UN = new T.Vector3(1, 1, 1);
    /* place chaque objet : dans la main, devant la poitrine, ou entre les deux pendant le geste */
    function tient(dt) { for (const k in props) { const r = props[k], o = r.o; o.visible = r.s > 0.03; if (!o.visible) continue; o.scale.setScalar(Math.max(0.06, r.s)); const i = r.i;
        if (r.ch) { if (r.u > 0.995) { o.position.copy(r.P); o.quaternion.copy(r.Q); } else { const up = bones['a' + i], fo = bones['f' + i], h = hands[i]; up.updateMatrix(); fo.updateMatrix(); h.updateMatrix(); chest.updateMatrix(); mA.copy(chest.matrix).invert().multiply(up.matrix).multiply(fo.matrix).multiply(h.matrix).multiply(mB.compose(PPORT[i], EPORT[i], UN)); mA.decompose(pA, qA, sA); const e = r.u * r.u * (3 - 2 * r.u); o.position.copy(pA).lerp(r.P, e); o.quaternion.copy(qA).slerp(r.Q, e); } }
        else if (o.userData.upright) { qU.copy(bones.hips.quaternion).multiply(bones.spine.quaternion).multiply(bones['a' + i].quaternion).multiply(bones['f' + i].quaternion).invert(); qB.setFromEuler(o.userData.rot); o.quaternion.copy(qU).multiply(qB); o.position.copy(o.userData.pos).applyQuaternion(qU); }
        /* relais de main à main : l’objet glisse de l’une à l’autre sans saut */
        if (r.relais) { r.relais.t += dt; const e = smooth(0, 0.34, r.relais.t); if (e >= 1) { r.relais = null; if (!r.ch && !o.userData.upright) { o.position.copy(r.P); o.quaternion.copy(r.Q); } } else { if (!r.ch && !o.userData.upright) { o.position.copy(r.P); o.quaternion.copy(r.Q); } o.parent.updateWorldMatrix(true, false); mA.copy(o.parent.matrixWorld).invert().multiply(r.relais.m).decompose(pA, qA, sA); o.position.lerp(pA, 1 - e); o.quaternion.slerp(qA, 1 - e); } } } }
    /* objets d’un geste : l’objet principal, et le second (le stylo du carnet) */
    const outils = (D, o = {}) => { const L = []; const p = o.prop || D.prop; if (p) L.push(saisit(p, o.side === 1 ? 1 : (D.hand || 0), o)); if (D.prop2) L.push(saisit(D.prop2, 0, o)); return L.filter(Boolean); };
    pose(0, 0);
    const api = {
      group: root, head: bones.head, bones, hands, chest, look: L, height: 2.1 * h, picker, headBox, A, _dbg: { armA, legAmp, skirts, cur, st },
      update(dt, speed = 0) { pose(Math.min(dt || 0, 0.1), speed); },
      talk(sec = 1.4, forme) { if (forme && forme.f) { voix = forme; voixT = 0; talkT = sec; } else { voix = null; talkT = Math.max(talkT, sec); } }, hush() { talkT = 0; voix = null; beat = 0; }, talking: () => talkT > 0,
      wave() { api.gesture('salut'); },
      setMood(m) { mood = MOODS[m] ? m : 'neutral'; applyMood(); }, mood: () => mood, moods: Object.keys(MOODS),
      /* gesture : geste ponctuel ; hold : geste tenu ; base : posture (debout, assis, accoudé…) ; prop : objet en main */
      gesture(n, d, o = {}) { const D = LIB().G[n]; if (!D) return 0; const dur = d || D.d || 2, R = outils(D, o); st.g = { n, t: R.some(r => r.etat === 'prise') ? -0.5 : 0, d: dur, o, R }; return dur + (st.g.t < 0 ? 0.5 : 0); },
      hold(n, o = {}) { if (!n) { st.hold = null; st.hr = null; return; } const D = LIB().G[n]; if (!D) return; if (!st.hold || st.hold.n !== n) st.ht = 0; st.hold = { n, o }; st.hr = outils(D, o); if (o.net) { st.wh = 1; st.lastHold = st.hold; } },
      holding: () => st.hold && st.hold.n, gesturing: () => st.g && st.g.n, /* net : tout disparaît d’un coup (hors champ) ; sinon les objets sont rangés */ stop(net) { st.g = null; api.hold(null); if (net) api.takeAll(true); else for (const k in props) props[k].attente = Math.min(props[k].attente, 0.15); },
      base(n = 'stand', o = {}) { if (n !== st.base && !o.net && !(n === 'sit' && o.k != null) && !(st.base === 'sit' && st.bo.k != null)) st.lent = 0.75; st.base = n; st.bo = o; st.vif = n === 'sit' && o.k != null && o.k < 1; }, /* progression d’une assise : 0 debout … 1 assis */ assis(k) { st.bo.k = k; st.vif = k > 0 && k < 1; }, posture: () => st.base,
      /* donne ou reprend un objet : animé, sauf o.net */ give(kind, i = 0, o) { const r = saisit(kind, i, o); if (r) r.kept = 1; return r && r.key; }, take(kind, i = 0, net) { const r = props[kind + i]; if (r) { r.kept = 0; if (net) cache(r); else r.attente = 0; } }, takeAll(net) { for (const k in props) { const r = props[k]; r.kept = 0; if (net) cache(r); else r.attente = 0; } },
      /* objet en main : son maillage, sa place dans le monde ; relais d’une main à l’autre */ enMain(kind) { for (const k in props) { const r = props[k]; if ((!kind || r.kind === kind) && r.etat !== 'cache' && r.s > 0.5) return r; } return null; }, /* ramasser : l’objet posé là (matrice m) rejoint les mains */ relaie(kind, i, m) { const r = props[kind + i]; if (r && r.etat === 'prise') { r.plein = 1; r.t = Math.max(r.t, TA); r.s = 1; r.relais = { m, t: 0 }; } return !!r; }, cede(r) { r.o.updateWorldMatrix(true, false); const m = r.o.matrixWorld.clone(); cache(r); return m; }, recoit(kind, i, m, kept) { const r = objet(kind, i); if (!r) return null; r.etat = 'tenu'; r.s = 1; r.u = r.u || 0; r.t = 0; r.libre = 0; r.attente = 2.4; r.src = LIB().source ? LIB().source(kind) : 'poche'; r.relais = m ? { m, t: 0 } : null; if (kept) r.kept = 1; return r; }, objets: () => Object.values(props).filter(r => r.etat !== 'cache').map(r => ({ kind: r.kind, i: r.i, kept: r.kept })),
      muet(b) { st.muet = !!b; applyMood(); },
      /* termine d’un coup ce qui est en cours (scène passée) : objets sortis ou rangés, gestes finis, posture atteinte */ fixe() { st.g = null; st.lent = 0; st.vif = false; beat = 0; for (const k in props) { const r = props[k]; if (r.etat === 'prise') { r.etat = 'tenu'; r.s = 1; r.u = r.ch && sert(r) ? 1 : 0; } else if (r.etat === 'range' || (r.etat === 'tenu' && !sert(r) && r.attente < 0.5)) cache(r); r.relais = null; } st.wh = st.hold ? 1 : 0; pose(0, 0); applyMood(); },
      /* photographie de l’état d’un acteur, pour revenir en arrière dans une scène */ photo: () => ({ base: st.base, bo: Object.assign({}, st.bo), hold: st.hold ? { n: st.hold.n, o: Object.assign({}, st.hold.o) } : null, mood, P: Object.values(props).filter(r => r.etat === 'tenu' || r.etat === 'prise').map(r => [r.kind, r.i, r.kept, r.u]) }),
      remets(f) { st.g = null; talkT = 0; beat = 0; api.takeAll(true); st.base = f.base; st.bo = Object.assign({}, f.bo); st.vif = false; st.lent = 0; for (const [k, i, kept, u] of f.P) { const r = saisit(k, i, { net: 1 }); if (r) { r.kept = kept; r.u = u; } } st.hold = null; st.hr = null; st.lastHold = null; st.wh = 0; if (f.hold) api.hold(f.hold.n, Object.assign({ net: 1 }, f.hold.o)); mood = f.mood; pose(0, 0); applyMood(); },
      lookAt(t) { st.look = t || null; },
      setPose(t) { time = t; for (let i = 0; i < 2; i++) pose(0, 0); },
      snap() { pose(0, vLast); },
      lod(d) { face.visible = !(d >= 58); if (root.userData.outline) root.userData.outline.visible = d < 60; },
      dispose() { root.userData.skel.dispose(); own.forEach(g => g && g.dispose && g.dispose()); Object.values(mats).forEach(m => m.dispose()); shadow.material.dispose(); picker.material.dispose(); }
    };
    return api;
  }

  /* ================= coiffures ================= */
  function hairStyle(L) {
    let st = L.hair; const hw = HEADWEAR.has(L.acc);
    if (hw && st === 'spiky') st = 'short';
    if (hw && st === 'mohawk') st = 'buzz';
    if (hw && st === 'bun') st = 'short';
    const base = { cap: true };
    switch (st) {
      case 'bald': return { cap: false };
      case 'buzz': return { cap: true, kTop: 1.022, kEdge: 1.014, capColor: mix(L.hairColor, L.skin, 0.35) };
      case 'short': return base;
      case 'side': return { cap: true, extra: ({ T, addHair, hc }) => { const m = addHair(new T.SphereGeometry(1, 16, 10)); m.position.set(0.075, 0.215, 0.105); m.scale.set(0.14, 0.055, 0.1); m.rotation.z = -0.35; } };
      case 'spiky': return { cap: true, extra: ({ T, addHair, ell }) => { for (let i = 0; i < 11; i++) { const az = (i / 11) * Math.PI * 2, th = i % 2 ? 0.55 : 0.85; const e = ell(i === 10 ? 0 : th, az, 1.04); const c = addHair(new T.ConeGeometry(0.045, 0.14, 6)); c.position.set(...e.p); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...e.n)); c.translateY(0.06); } } };
      case 'curly': return {
        cap: true, kTop: 1.07, extra: ({ T, addHair, ell, L }) => {
          const hw2 = HEADWEAR.has(L.acc);
          for (let j = 0; j < 4; j++) for (let i = 0; i < 12 + j * 2; i++) {
            const az = (i / (12 + j * 2)) * Math.PI * 2 + j * 0.3, uu = uOf(az), th = 0.25 + j * 0.33; const e = ell(th, az, 1.07);
            if (e.p[1] - 0.05 < hairline(uu) + 0.015) continue; if (hw2 && e.p[1] > 0.1) continue;
            const s = addHair(new T.SphereGeometry(0.055, 10, 8)); s.position.set(...e.p);
          }
        }
      };
      case 'afro': return { cap: true, afro: true, kTop: 1.1, kEdge: 1.04, coversEars: false };
      case 'wavy': return { cap: true, kTop: 1.09, curtain: CURTAIN.wavy, coversEars: true };
      case 'bob': return { cap: true, kTop: 1.09, curtain: CURTAIN.bob, coversEars: true };
      case 'long': return { cap: true, kTop: 1.09, curtain: CURTAIN.long, coversEars: true };
      case 'ponytail': return {
        cap: true, extra: ({ T, addHair, mk, head, clearY, L }) => {
          const band = mk(new T.TorusGeometry(0.04, 0.014, 6, 14), '#ff6b9a', 0, 0.06, -0.255); head.add(band);
          const pts = []; let x = 0, y = 0.055, z = -0.27; for (let i = 0; i < 7; i++) { pts.push([x, y, z]); y -= 0.065; z -= 0.022 - i * 0.002; }
          const lim = clearY(0, pts[pts.length - 1][2], 0.05) + 0.045; while (pts.length > 3 && pts[pts.length - 1][1] < lim) pts.pop();
          const g = tube(T, pts, 0.045, false, 10); const pos = g.attributes.position; // effilé vers le bas
          addHair(g); const tip = addHair(new T.SphereGeometry(0.045, 10, 8)); tip.position.set(...pts[pts.length - 1]); tip.scale.set(0.7, 1, 0.7);
          const top = addHair(new T.SphereGeometry(0.047, 10, 8)); top.position.set(...pts[0]);
        }
      };
      case 'bun': return { cap: true, extra: ({ T, addHair, mk, head }) => { const b = addHair(new T.SphereGeometry(0.1, 14, 10)); b.position.set(0, 0.22, -0.15); const r = mk(new T.TorusGeometry(0.07, 0.012, 6, 16), '#ff6b9a', 0, 0.175, -0.12); r.rotation.x = -0.9; head.add(r); } };
      case 'pigtails': return {
        cap: true, extra: ({ T, addHair, mk, head, clearY }) => {
          for (const s of [-1, 1]) {
            const x0 = 0.215 * s, y0 = 0.07, z0 = -0.07; const pts = [[x0, y0, z0], [x0 + 0.06 * s, y0 - 0.1, z0 - 0.01], [x0 + 0.085 * s, y0 - 0.2, z0 - 0.015], [x0 + 0.09 * s, y0 - 0.28, z0 - 0.02]];
            const lim = clearY(pts[3][0], pts[3][2], 0.045) + 0.042; while (pts.length > 2 && pts[pts.length - 1][1] < lim) pts.pop();
            addHair(tube(T, pts, 0.042, false, 10)); const tip = addHair(new T.SphereGeometry(0.042, 10, 8)); tip.position.set(...pts[pts.length - 1]);
            const tie = mk(new T.SphereGeometry(0.03, 8, 6), '#ff6b9a', x0 + 0.012 * s, y0 + 0.012, z0); head.add(tie);
          }
        }
      };
      case 'braids': return {
        cap: true, extra: ({ T, addHair, mk, head, clearY, B }) => {
          for (const s of [-1, 1]) {
            const x = 0.115 * s, z = -Math.max(B.Dp + 0.075, 0.215); let y = -0.06, r = 0.04, n = 0;
            while (n < 9) { const lim = clearY(x, z, r + 0.005); if (y - r * 1.15 < lim) break; const b = addHair(new T.SphereGeometry(r, 10, 8)); b.position.set(x, y, z); b.scale.y = 1.15; y -= r * 1.75; r *= 0.97; n++; }
            const yEnd = y + r * 1.75; const tie = mk(new T.SphereGeometry(0.024, 8, 6), '#ff6b9a', x, yEnd - 0.04, z); if (n > 1) head.add(tie);
            const link = addHair(tube(T, [[x * 0.6, 0.0, -0.2], [x, -0.06, z]], 0.035, false, 8));
          }
        }
      };
      case 'dreads': return {
        cap: true, kTop: 1.08, coversEars: true, extra: ({ T, addHair, ell, clearY }) => {
          for (let i = 0; i < 17; i++) {
            const az = Math.PI * 0.42 + (i / 16) * Math.PI * 1.16, uu = uOf(az); const e = ell(thOf(hairline(uu) + 0.04), az, 1.09);
            const x = e.p[0], z = e.p[2]; const yb = Math.max(-0.42 + 0.05 * (i % 3), clearY(x, z, 0.035) + 0.03); const len = e.p[1] - yb; if (len < 0.06) continue;
            const c = addHair(new T.CapsuleGeometry(0.03, Math.max(0.01, len - 0.06), 3, 8)); c.position.set(x, (e.p[1] + yb) / 2, z);
          }
        }
      };
      case 'mohawk': return { cap: true, kTop: 1.022, kEdge: 1.014, capColor: mix(L.hairColor, L.skin, 0.4), extra: ({ T, addHair, ell }) => { for (let i = 0; i < 8; i++) { const th = -0.75 + i * 0.25, e = ell(Math.abs(th), th < 0 ? 0 : Math.PI, 1.02); const f = addHair(new T.BoxGeometry(0.045, 0.13 - Math.abs(i - 3.5) * 0.012, 0.075)); f.position.set(...e.p); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...e.n)); f.translateY(0.045); } } };
      case 'hijab': return { cap: false, coversEars: true, wrap: 'hijab', extra: wrapHead };
      case 'hood': return { cap: false, coversEars: true, wrap: 'hood', extra: wrapHead };
      default: return base;
    }
  }
  /* voile / capuche : coque autour de la tête avec une ouverture ovale pour le visage */
  function wrapHead({ T, addHair, L, B, clearY }) {
    const hood = L.hair === 'hood', c = hood ? L.outfit : (L.accent === L.skin ? '#3a7d5c' : L.accent);
    const k = hood ? 1.17 : 1.085, A0 = hood ? 0.45 : 0.42, yc = hood ? -0.02 : -0.04, hy = hood ? 0.23 : 0.205, thEnd = Math.PI * (hood ? 0.8 : 0.82);
    const open = y => { const t = (y - yc) / hy; return Math.abs(t) >= 1 ? 0 : A0 * Math.PI * Math.sqrt(1 - t * t); };
    addHair(surf(T, 72, 28, (u, v) => { const th = v * thEnd, y = R1 * Math.cos(th), A = open(y); const az = A + u * (2 * Math.PI - 2 * A); return ell(th, az, k); }), c);
    if (!hood) {
      const yTopL = R1 * k * Math.cos(thEnd), r0 = Math.sin(thEnd) * k;
      const yb = Math.max(1.47 + 0.05 - HY, -0.36);
      addHair(surf(T, 48, 6, (u, v) => {
        const y = yTopL + (yb - yTopL) * v; const az = u * Math.PI * 2; const A = open(y) * (1 - v); const a = A + (az / (Math.PI * 2)) * (2 * Math.PI - 2 * A);
        const rx = R0 * r0 + (B.W + 0.03 - R0 * r0) * v * 0.9, rz = R2 * r0 + (B.Dp + 0.05 - R2 * r0) * v;
        return { p: [rx * Math.sin(a), y, rz * Math.cos(a)], n: nrm([Math.sin(a) / rx, 0.3, Math.cos(a) / rz]) };
      }), c);
    }
  }

  /* ================= barbes ================= */
  function beard3D(T, head, L, mk, hc, skin, hair) {
    let b = L.beard; if ((hair.wrap === 'hijab' || L.neck === 'scarf') && b === 'full') b = 'short';
    const add = (geo, c) => { const m = mk(geo, c, 0, 0, 0, { side: 'double' }); head.add(m); return m; };
    const shell = (topFront, topSide, kFn, A = Math.PI * 0.44, thBot = 2.74) => add(surf(T, 30, 12, (u, v) => {
      const az = (u * 2 - 1) * A, uu = Math.abs(az) / Math.PI; const yt = topFront + (topSide - topFront) * smooth(0.12, 0.42, uu);
      const th = thOf(yt) + (thBot - thOf(yt)) * v; return ell(th, az, kFn(uu, v, th, az));
    }), b === 'stubble' ? mix(skin, hc, 0.24) : hc);
    const mustache = () => { for (const s of [-1, 1]) { const m = mk(new T.SphereGeometry(1, 12, 8), hc); const x = 0.032 * s, y = -0.07, z = faceZ(x, y), n = faceN(x, y); m.position.set(x + n[0] * 0.006, y + n[1] * 0.006, z + n[2] * 0.006); m.scale.set(0.038, 0.014, 0.016); m.rotation.z = -0.25 * s; head.add(m); } };
    if (b === 'stubble') shell(-0.058, -0.035, () => 1.009, Math.PI * 0.4);
    if (b === 'short') { shell(-0.172, 0.02, (uu, v) => 1.03 + 0.03 * smooth(0, 0.6, v)); mustache(); }
    if (b === 'full') { shell(-0.172, 0.03, (uu, v, th, az) => 1.035 + 0.25 * smooth(0.25, 1, v) * Math.cos(az) ** 2); mustache(); }
    if (b === 'mustache') mustache();
    if (b === 'goatee') { const g = mk(new T.SphereGeometry(1, 12, 10), hc); const y = -0.205, z = faceZ(0, y), n = faceN(0, y); g.position.set(0, y + n[1] * 0.02, z + n[2] * 0.02 - 0.01); g.scale.set(0.045, 0.045, 0.03); head.add(g); mustache(); }
  }

  /* ================= ajustement des accessoires à la coiffure ================= */
  function fitter(T, hairMeshes) {
    const NA = 36, NT = 18, km = new Float32Array(NA * NT).fill(1);
    const v = new T.Vector3();
    hairMeshes.forEach(m => {
      m.updateMatrix(); const p = m.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m.matrix);
        const q = [v.x / R0, v.y / R1, v.z / R2], s = Math.hypot(q[0], q[1], q[2]); if (s < 1e-6) continue;
        const th = Math.acos(clamp(q[1] / s, -1, 1)), az = Math.atan2(q[0], q[2]);
        const ia = ((Math.round((az + Math.PI) / (2 * Math.PI) * NA) % NA) + NA) % NA, it = clamp(Math.round(th / Math.PI * (NT - 1)), 0, NT - 1);
        if (s > km[it * NA + ia]) km[it * NA + ia] = s;
      }
    });
    const dil = new Float32Array(km); // dilatation : chaque case prend le max de ses voisines
    for (let t = 0; t < NT; t++) for (let a = 0; a < NA; a++) { let m = 0; for (let dt = -1; dt <= 1; dt++) for (let da = -1; da <= 1; da++) { const tt = t + dt; if (tt < 0 || tt >= NT) continue; m = Math.max(m, km[tt * NA + ((a + da + NA) % NA)]); } dil[t * NA + a] = m; }
    const K = (th, az) => { const ia = ((Math.round((az + Math.PI) / (2 * Math.PI) * NA) % NA) + NA) % NA, it = clamp(Math.round(th / Math.PI * (NT - 1)), 0, NT - 1); return dil[it * NA + ia]; };
    /* étendue de la coiffure au-dessus d’une hauteur */
    const efit = (y0) => { let q = Math.sqrt(Math.max(0, 1 - (y0 / R1) ** 2)), my = R1; const w = new T.Vector3(); hairMeshes.forEach(m => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { w.fromBufferAttribute(p, i).applyMatrix4(m.matrix); if (w.y < y0) continue; q = Math.max(q, Math.hypot(w.x / R0, w.z / R2)); my = Math.max(my, w.y); } }); return { q, my }; };
    const ext = (y0) => { let mx = R0, mz = R2, my = R1, mzb = R2; const w = new T.Vector3(); hairMeshes.forEach(m => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { w.fromBufferAttribute(p, i).applyMatrix4(m.matrix); if (w.y < y0) continue; mx = Math.max(mx, Math.abs(w.x)); if (w.z > 0) mz = Math.max(mz, w.z); else mzb = Math.max(mzb, -w.z); my = Math.max(my, w.y); } }); return { mx, mz, mzb, my }; };
    return { K, ext, efit };
  }

  function acc3D(T, head, L, mk, fit, hair, hc) {
    const a = L.acc; const add = m => { head.add(m); return m; };
    const ringY = u => 0.162 - 0.13 * smooth(0.3, 1, u);
    const dome = (c, pad, lineFn, extra) => add(mk(surf(T, 48, 16, (u, v) => { const az = (u * 2 - 1) * Math.PI, uu = Math.abs(az) / Math.PI; const th = v * thOf(lineFn(uu)); const k = Math.max(fit.K(th, az), 1) + pad; return ell(th, az, k); }), c, 0, 0, 0, Object.assign({ side: 'double' }, extra || {})));
    const eyeY = 0.035, eyeX = 0.083;
    if (a === 'glasses' || a === 'sunglasses' || a === 'monocle') {
      const fc = a === 'monocle' ? '#c9a227' : '#1c2233';
      for (const s of (a === 'monocle' ? [1] : [-1, 1])) {
        const x = eyeX * s, z = faceZ(x, eyeY), n = faceN(x, eyeY), o = 0.034;
        const r = mk(new T.TorusGeometry(0.05, 0.0075, 6, 20), fc, x + n[0] * o, eyeY + n[1] * o, z + n[2] * o, null, { noOutline: 1 }); r.lookAt(r.position.x + n[0], r.position.y + n[1], r.position.z + n[2]); add(r);
        if (a === 'sunglasses') { const d = mk(new T.CircleGeometry(0.048, 20), '#14161d', x + n[0] * (o + 0.001), eyeY + n[1] * (o + 0.001), z + n[2] * (o + 0.001), { side: 'double' }, { noOutline: 1 }); d.lookAt(d.position.x + n[0], d.position.y + n[1], d.position.z + n[2]); add(d); }
        if (a !== 'monocle') {
          const azE = Math.atan2(x + 0.05 * s, z) ; const umax = 0.3; const pts = [];
          for (let i = 0; i <= 6; i++) { const az = azE + (umax * Math.PI * s - azE) * i / 6, th = thOf(eyeY + 0.005); const k = Math.max(1, fit.K(th, az)) + 0.03; const e = ell(th, az, k + (i === 0 ? 0.1 : 0.1 * (1 - i / 6))); pts.push(e.p); }
          add(mk(tube(T, pts, 0.006, false, 5), fc, 0, 0, 0, null, { noOutline: 1 }));
        }
      }
      if (a !== 'monocle') { const z = faceZ(0, eyeY + 0.01), n = faceN(0, eyeY); const br = mk(new T.CapsuleGeometry(0.006, 0.05, 3, 5), '#1c2233', 0, eyeY + 0.012, z + 0.04, null, { noOutline: 1 }); br.rotation.z = Math.PI / 2; add(br); }
      else { const z = faceZ(eyeX, eyeY) + 0.03; add(mk(tube(T, [[eyeX + 0.03, eyeY - 0.04, z], [eyeX + 0.07, -0.12, z - 0.02], [eyeX + 0.05, -0.2, z - 0.05]], 0.003, false, 4), '#c9a227', 0, 0, 0, null, { noOutline: 1 })); }
    }
    if (a === 'visor') add(mk(surf(T, 30, 3, (u, v) => { const az = (u * 2 - 1) * Math.PI * 0.37, th = thOf(0.085 - 0.095 * v); return ell(th, az, 1.2); }), '#7df9ff', 0, 0, 0, { transparent: true, opacity: 0.6, emissive: '#2aa8c0', side: 'double' }, { noOutline: 1 }));
    if (a === 'headset') {
      const cupX = s => Math.max(R0 * (Math.max(1, fit.K(Math.PI / 2, s * Math.PI / 2)) + 0.03), 0.262) + 0.0235;
      const pts = []; for (let i = 0; i <= 16; i++) { const t = Math.PI * i / 16, dx = Math.cos(t), dy = Math.sin(t); const th = Math.acos(dy), az = dx >= 0 ? Math.PI / 2 : -Math.PI / 2; const k = Math.max(1, fit.K(th, az)) + 0.07 + 0.1 * dx * dx; pts.push([Math.max(R0 * k, Math.abs(dx) > 0.98 ? cupX(Math.sign(dx)) : 0) * dx, R1 * k * dy, 0]); }
      add(mk(tube(T, pts, 0.016, false, 6), '#1c2233'));
      for (const s of [-1, 1]) { const x = cupX(s); const cup = mk(new T.CylinderGeometry(0.065, 0.065, 0.045, 16), L.outfit, x * s, 0.0, 0); cup.rotation.z = Math.PI / 2; add(cup); if (s > 0) { const mic = mk(tube(T, [[x, -0.03, 0.03], [x - 0.01, -0.1, 0.12], [0.07, -0.125, faceZ(0.07, -0.125) + 0.045]], 0.006, false, 4), '#1c2233', 0, 0, 0, null, { noOutline: 1 }); add(mic); } }
    }
    if (a === 'hat') {
      const y0 = 0.165, e = fit.efit(y0 - 0.03); const rx = R0 * e.q + 0.016, rz = R2 * e.q + 0.016, top = Math.max(e.my, R1) + 0.045;
      const crown = mk(new T.CylinderGeometry(1, 1.04, top - y0, 28, 1, true), '#3b2a1a', 0, (top + y0) / 2, 0, { side: 'double' }); crown.scale.set(rx, 1, rz); add(crown);
      const lid = mk(new T.CircleGeometry(1, 28), '#3b2a1a', 0, top, 0, { side: 'double' }); lid.rotation.x = -Math.PI / 2; lid.scale.set(rx, rz, 1); add(lid);
      const brim = mk(surf(T, 40, 2, (u, v) => { const a = u * Math.PI * 2, k = 1.04 + v * 0.5; const rr = [rx * 1.04 + v * 0.12, rz * 1.04 + v * 0.12]; return { p: [rr[0] * Math.sin(a), y0 - 0.008 * v, rr[1] * Math.cos(a)], n: [0, 1, 0] }; }), '#3b2a1a', 0, 0, 0, { side: 'double' }); add(brim);
      const edge = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; edge.push([(rx * 1.04 + 0.12) * Math.sin(a), y0 - 0.008, (rz * 1.04 + 0.12) * Math.cos(a)]); } add(mk(tube(T, edge, 0.01, true, 5), '#2e2014'));
      const band = mk(new T.CylinderGeometry(1.002, 1.035, 0.045, 28, 1, true), L.accent, 0, y0 + 0.035, 0, { side: 'double' }, { noOutline: 1 }); band.scale.set(rx * 1.04 + 0.001, 1, rz * 1.04 + 0.001); add(band);
    }
    if (a === 'cap') {
      dome(L.accent, 0.03, u => 0.165 - 0.14 * smooth(0.25, 1, u));
      const k = Math.max(1, fit.K(thOf(0.165), 0)) + 0.03, z0 = R2 * k * Math.sin(thOf(0.165));
      const vis = mk(surf(T, 16, 4, (u, v) => { const x = (u * 2 - 1) * 0.13 * (1 - 0.35 * v * v), z = z0 + 0.002 + v * 0.15; const y = 0.165 * k - 0.02 * v * v; return { p: [x, y, z], n: [0, 1, 0] }; }), shade(L.accent, -0.15), 0, 0, 0, { side: 'double' }); add(vis);
      add(mk(new T.SphereGeometry(0.018, 8, 6), shade(L.accent, -0.2), 0, R1 * (Math.max(1, fit.K(0, 0)) + 0.03) + 0.012, 0));
    }
    if (a === 'beanie') {
      dome(L.accent, 0.035, u => 0.15 - 0.12 * smooth(0.25, 1, u));
      const rim = []; for (let i = 0; i <= 48; i++) { const az = (i / 48) * Math.PI * 2 - Math.PI, uu = Math.abs(az) / Math.PI, th = thOf(0.15 - 0.12 * smooth(0.25, 1, uu) + 0.025); const k = Math.max(1, fit.K(th, az)) + 0.035 + 0.026 / R2; rim.push(ell(th, az, k).p); }
      add(mk(tube(T, rim, 0.022, true, 8), shade(L.accent, -0.2)));
      add(mk(new T.SphereGeometry(0.055, 12, 10), '#f4f6fb', 0, R1 * (Math.max(1, fit.K(0, 0)) + 0.035) + 0.05, 0));
    }
    if (a === 'helmet') {
      dome('#ffd166', 0.05, u => 0.17 - 0.1 * smooth(0.3, 1, u));
      const rim = []; for (let i = 0; i <= 48; i++) { const az = (i / 48) * Math.PI * 2 - Math.PI, uu = Math.abs(az) / Math.PI, th = thOf(0.17 - 0.1 * smooth(0.3, 1, uu)); const k = Math.max(1, fit.K(th, az)) + 0.05 + 0.022 / R2 + (uu < 0.25 ? 0.08 * (1 - uu / 0.25) : 0); rim.push(ell(th, az, k).p); }
      add(mk(tube(T, rim, 0.018, true, 6), '#e0a800'));
      const k0 = Math.max(1, fit.K(0, 0)) + 0.05; const ridge = mk(new T.CapsuleGeometry(0.022, 0.2, 3, 8), '#e0a800', 0, R1 * k0 + 0.012, 0); ridge.rotation.x = Math.PI / 2; add(ridge);
    }
    if (a === 'headband') add(mk(surf(T, 56, 3, (u, v) => { const az = (u * 2 - 1) * Math.PI, uu = Math.abs(az) / Math.PI, y = 0.142 - 0.1 * smooth(0.3, 1, uu) + 0.045 * v, th = thOf(y); return ell(th, az, Math.max(1, fit.K(th, az)) + 0.022); }), L.accent, 0, 0, 0, { side: 'double' }));
    if (a === 'crown') {
      const e = fit.efit(0.12); const y0 = Math.max(e.my, R1) - 0.05, e2 = fit.efit(y0 - 0.01); const rx = R0 * e2.q + 0.015, rz = R2 * e2.q + 0.015;
      const cr = mk(new T.CylinderGeometry(1, 1, 0.08, 20, 1, true), '#ffd166', 0, y0 + 0.04, 0, { side: 'double', emissive: '#6a4a00' }); cr.scale.set(rx, 1, rz); add(cr);
      for (let i = 0; i < 6; i++) { const ang = i / 6 * Math.PI * 2; const p = mk(new T.ConeGeometry(0.026, 0.07, 4), '#ffd166', Math.sin(ang) * rx, y0 + 0.115, Math.cos(ang) * rz, { emissive: '#6a4a00' }); add(p); add(mk(new T.SphereGeometry(0.012, 6, 5), '#ff3d6e', Math.sin(ang) * rx, y0 + 0.155, Math.cos(ang) * rz, null, { noOutline: 1 })); }
    }
    if (a === 'earrings' && !hair.coversEars) for (const s of [-1, 1]) { add(mk(new T.SphereGeometry(0.016, 8, 6), '#ffd166', 0.245 * s, -0.088, -0.006, { emissive: '#4a3500' }, { noOutline: 1 })); }
    if (a === 'flower') {
      const az = 0.62, th = thOf(0.14); const k = Math.max(1, fit.K(th, az)) + 0.045; const e = ell(th, az, k);
      const fg = new T.Group(); fg.position.set(...e.p); fg.lookAt(e.p[0] + e.n[0], e.p[1] + e.n[1], e.p[2] + e.n[2]); add(fg);
      fg.add(mk(new T.SphereGeometry(0.026, 8, 6), '#ffd166', 0, 0, 0.018));
      for (let i = 0; i < 5; i++) { const ang = i / 5 * Math.PI * 2; const p = mk(new T.SphereGeometry(1, 8, 6), '#ff6b9a', Math.cos(ang) * 0.038, Math.sin(ang) * 0.038, 0.01); p.scale.set(0.03, 0.03, 0.012); fg.add(p); }
    }
  }

  /* ================= portraits (rendu 3D du même modèle, mis en cache) ================= */
  const PCACHE = new Map(); let PR = null;
  function portraitURL(lookIn, mood = 'neutral', opts = {}) {
    const T = window.THREE; if (!T) return null;
    const L = normalize(lookIn, opts.sex);
    const key = JSON.stringify(L) + '|' + mood; if (PCACHE.has(key)) return PCACHE.get(key);
    if (PR === null) {
      try {
        const cv = document.createElement('canvas'); cv.width = cv.height = 256;
        const r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0x000000, 0); if (r.outputColorSpace !== undefined) r.outputColorSpace = T.SRGBColorSpace;
        const sc = new T.Scene(); sc.add(new T.HemisphereLight(0xffffff, 0x8899aa, 1.5)); const dl = new T.DirectionalLight(0xffffff, 1.9); dl.position.set(1.2, 2.2, 3); sc.add(dl);
        PR = { cv, r, sc, cam: new T.PerspectiveCamera(22, 1, 0.1, 20) };
      } catch (e) { PR = false; }
    }
    if (!PR) return null;
    const av = build3D(L, opts); if (!av) return null;
    av.setMood(mood); av.setPose(0.3); PR.sc.add(av.group); av.group.updateMatrixWorld(true);
    const h = L.height || 1, box = av.headBox.clone(); box.min.multiplyScalar(h); box.max.multiplyScalar(h);
    const yTop = box.max.y + 0.02, yBot = 1.36 * h, yc = (yTop + yBot) / 2, span = Math.max(yTop - yBot, (box.max.x - box.min.x) * 1.05);
    const dist = span / 2 / Math.tan(11 * Math.PI / 180) * 1.04;
    PR.cam.position.set(0.12 * dist, yc + 0.05, dist); PR.cam.lookAt(0, yc, 0);
    PR.r.render(PR.sc, PR.cam);
    let url = PR.cv.toDataURL('image/webp', 0.9); if (!/^data:image\/webp/.test(url)) url = PR.cv.toDataURL('image/png');
    PR.sc.remove(av.group); av.dispose();
    PCACHE.set(key, url); return url;
  }

  /* drone (Pixel, Cassandre) */
  function buildDrone(color = '#7df9ff') {
    const T = window.THREE; if (!T) return null;
    const g = new T.Group(); const geos = [], mats = [];
    const m = (geo, c, x, y, z, ex) => { geos.push(geo); const mt = new T.MeshToonMaterial(Object.assign({ color: new T.Color(c), gradientMap: toonGrad(T) }, ex || {})); mats.push(mt); const me = new T.Mesh(geo, mt); me.position.set(x, y, z); g.add(me); return me; };
    m(new T.SphereGeometry(0.3, 16, 12), '#1c2a4f', 0, 1.6, 0).scale.y = 0.8;
    m(new T.SphereGeometry(0.12, 12, 10), color, 0, 1.6, 0.22, { emissive: new T.Color(color) });
    const rot = [];
    for (const s of [-1, 1]) { m(new T.BoxGeometry(0.3, 0.03, 0.04), '#7a8aa8', 0.35 * s, 1.68, 0); rot.push(m(new T.CylinderGeometry(0.16, 0.16, 0.01, 16), color, 0.5 * s, 1.72, 0, { transparent: true, opacity: 0.5 })); }
    let t = 0;
    return { group: g, head: g, height: 2, update(dt) { t += dt; rot.forEach(r => { r.rotation.y += dt * 30; }); g.position.y = Math.sin(t * 2.2) * 0.08; }, talk() { }, wave() { }, setMood() { }, dispose() { geos.forEach(x => x.dispose()); mats.forEach(x => x.dispose()); } };
  }

  /* ================= façade =================
     Les personnages du jeu sont les personnages anime de game/corps/branche.js (corps, vêtements, tête, mouvements). Le modèle de ce fichier sert de repli :
     jeu.html?anime=0 (essais), ou un look que la garde-robe ne sait pas encore habiller. Personne n'est jamais montré à moitié fait : av.pret (promesse) et av.la() disent quand il est complet. */
  const neuf = () => window.MVBranche && MVBranche.actif() ? MVBranche : null;
  const construit = (look, opts = {}) => { const B = neuf(); if (B) try { const a = B.cree(look || {}, opts); if (a) return a; } catch (e) { console.warn('personnage anime', e.message, (e.stack || '').split('\n')[1]); } const a = build3D(look, opts); if (a) { a.la = () => true; a.pret = Promise.resolve(true); } return a; };
  /* adresse de l’image, ou promesse de cette adresse */
  const photo = (look, mood, opts) => { const B = neuf(); if (B) try { const p = B.portrait(look || {}, mood, opts); if (p) return typeof p === 'string' ? p : p.then(u => u || portraitURL(look, mood, opts)); } catch (e) { console.warn('portrait', e.message); } return portraitURL(look, mood, opts); };
  window.MVAvatar = { OPTIONS, PALETTES, DEFAULT, normalize, randomLook, build3D: construit, prepare: (look, opts) => { const B = neuf(); if (B) try { return B.prepare(look || {}, opts); } catch (e) { console.warn('personnage anime', e.message); } return null; }, ancien3D: build3D, buildDrone, shade, portraitURL: photo, precharge: L => { const B = neuf(); return B ? B.precharge(L) : Promise.resolve(true); }, preload() { }, ready: () => true, _internals: { HY, R0, R1, R2, hairline } };
})();
