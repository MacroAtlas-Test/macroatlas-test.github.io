/* LE POULS DES NATIONS · Terra Oeconomica — matières : W.mat(nom) donne la matière partagée ; W.Batch regroupe les géométries (peu d’appels
   d’affichage) ; modèles KayKit et éléments répétés (W.kit).
   Les ~90 matières photographiées (briques, pierres, enduits, bois, métaux, tuiles, pavés, tissus… liste dans couches.js et notes/villes.md) ne font
   qu’UN matériau graphique : la couche de texture est un attribut de sommet (mt), donc un lot de 20 matières = 1 seul appel d’affichage.
   Convention : uv en MÈTRES (u à droite, v vers le haut), couleur de sommet = couleur moyenne voulue (la photo apporte les variations). */
(() => {
  'use strict';
  const W = window.MVW = window.MVW || {};
  const T = () => window.THREE;
  /* ---------- hasard reproductible, bruit périodique ---------- */
  W.rng = seed => { let s = (seed >>> 0) || 7; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const lat = (() => { const r = W.rng(4242), a = new Float32Array(65536); for (let i = 0; i < 65536; i++) a[i] = r(); return a; })();
  const sm = t => t * t * (3 - 2 * t);
  const vn = (x, y, p, s) => { const xi = Math.floor(x), yi = Math.floor(y), fx = sm(x - xi), fy = sm(y - yi); const m = (a, b) => lat[((((a % p) + p) % p) * 73 + (((b % p) + p) % p) * 6151 + s * 977) & 65535]; const a = m(xi, yi), b = m(xi + 1, yi), c = m(xi, yi + 1), d = m(xi + 1, yi + 1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; };
  const fbm = (u, v, p, o, s) => { let f = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { f += a * vn(u * p, v * p, p, s + i); n += a; a *= 0.5; p *= 2; } return f / n; };
  W.noise = { vn, fbm };
  const hash = (a, b, s) => lat[(a * 131 + b * 7919 + s * 31337) & 65535];
  const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  const mix = (a, b, t) => a + (b - a) * t;
  const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  W.U = { clamp, mix, sst };

  /* ---------- recettes : (u, v) dans [0,1[ → [hauteur, clarté, (teinte r,g,b)] ---------- */
  /* (ne servent plus qu’au terrain d’avant et au feuillage simple ; tout le reste vient de couches.js) */
  const REC = {
    grass: { s: 512, tile: 7, n: 1.5, rgb: 1, f: (u, v) => { const a = fbm(u, v, 5, 4, 81), b = fbm(u, v, 90, 2, 82), c = fbm(u, v, 22, 3, 83); const k = 0.72 + (a - 0.5) * 0.34 + (b - 0.5) * 0.5 + (c - 0.5) * 0.22; return [b * 0.7 + c * 0.4, k, 0.96 + (a - 0.5) * 0.35, 1, 0.9 - (a - 0.5) * 0.2]; } },
    dirt: { s: 512, tile: 5, n: 1.8, f: (u, v) => { const a = fbm(u, v, 6, 5, 91), b = fbm(u, v, 60, 2, 92); return [a * 0.6 + b * 0.35, 0.82 + (a - 0.5) * 0.34 + (b - 0.5) * 0.26]; } },
    sand: { s: 256, tile: 5, n: 0.9, f: (u, v) => { const a = fbm(u, v, 6, 4, 93), b = fbm(u, v, 70, 2, 94), w = Math.sin((v + a * 0.18) * Math.PI * 2 * 9) * 0.5 + 0.5; return [w * 0.5 + b * 0.2, 0.9 + (a - 0.5) * 0.12 + (b - 0.5) * 0.12 + (w - 0.5) * 0.05]; } },
    rock: { s: 512, tile: 9, n: 3.0, f: (u, v) => { const a = fbm(u, v, 5, 6, 95), r = Math.abs(fbm(u, v, 7, 5, 96) - 0.5) * 2, st = fbm(u * 0.25, v, 24, 3, 97); return [a * 0.8 + r * 0.6, 0.7 + (a - 0.5) * 0.5 + r * 0.22 + (st - 0.5) * 0.16]; } }
  };
  function makeTex(name) {
    const R = REC[name], S = R.s, th = T(); const H = new Float32Array(S * S), im = new Uint8ClampedArray(S * S * 4), nm = new Uint8ClampedArray(S * S * 4);
    for (let y = 0, k = 0; y < S; y++) for (let x = 0; x < S; x++, k++) { const q = R.f((x + 0.5) / S, (y + 0.5) / S); H[k] = q[0]; const c = q[1] * 255, o = k * 4; if (R.rgb) { im[o] = c * q[2]; im[o + 1] = c * q[3]; im[o + 2] = c * q[4]; } else im[o] = im[o + 1] = im[o + 2] = c; im[o + 3] = 255; }
    const st = R.n * S / 256; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const l = H[y * S + (x + S - 1) % S], r = H[y * S + (x + 1) % S], u = H[((y + S - 1) % S) * S + x], d = H[((y + 1) % S) * S + x]; let nx = (l - r) * st, ny = (u - d) * st; const n = 1 / Math.hypot(nx, ny, 1), o = (y * S + x) * 4; nm[o] = (nx * n * 0.5 + 0.5) * 255; nm[o + 1] = (-ny * n * 0.5 + 0.5) * 255; nm[o + 2] = (n * 0.5 + 0.5) * 255; nm[o + 3] = 255; }
    const mk = (d, srgb) => { const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').putImageData(new ImageData(d, S, S), 0, 0); const t = new th.CanvasTexture(c); t.wrapS = t.wrapT = th.RepeatWrapping; t.repeat.set(1 / R.tile, 1 / R.tile); t.anisotropy = 8; if (srgb) t.colorSpace = th.SRGBColorSpace; return t; };
    return { map: mk(im, true), normalMap: mk(nm, false) };
  }
  const TX = {}; const tex = n => TX[n] || (TX[n] = makeTex(n));
  W.tex = tex;

  /* ---------- textures dessinées : vitres, façades vitrées, feuillage ---------- */
  function canvasTex(w, h, draw, opt = {}) { const th = T(), c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new th.CanvasTexture(c); if (opt.repeat) t.wrapS = t.wrapT = th.RepeatWrapping; if (opt.rep) t.repeat.set(opt.rep[0], opt.rep[1]); t.anisotropy = 8; if (!opt.linear) t.colorSpace = th.SRGBColorSpace; return t; }
  W.canvasTex = canvasTex;
  function curtainTex(lit) { /* mur-rideau : 4 × 4 vitres de 3 m × 3,8 m */
    const r = W.rng(77); return canvasTex(512, 512, (g, w, h) => { g.fillStyle = lit ? '#000' : '#cfd8e6'; g.fillRect(0, 0, w, h);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 128 + 5, y = j * 128 + 7, on = r() < 0.4, k = r(); if (lit) { if (on) { const gr = g.createLinearGradient(0, y, 0, y + 112); gr.addColorStop(0, ['#fff0c8', '#ffe2a4', '#d8ecff'][Math.floor(k * 3)]); gr.addColorStop(1, '#6a4c22'); g.fillStyle = gr; g.fillRect(x, y, 118, 112); g.fillStyle = 'rgba(20,16,30,.75)'; if (k > 0.5) g.fillRect(x + 20 + k * 30, y + 60, 40, 52); } } else { const gr = g.createLinearGradient(x, y, x + 60, y + 112); gr.addColorStop(0, '#7f9fc4'); gr.addColorStop(1, k > 0.5 ? '#50709a' : '#5c7ea8'); g.fillStyle = gr; g.fillRect(x, y, 118, 112); g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(x, y + 74, 118, 4); } }
    }, { repeat: 1, rep: [1 / 12, 1 / 15.2] }); }
  function glassTex(lit) { return canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (lit) { gr.addColorStop(0, '#ffe9b8'); gr.addColorStop(1, '#c98a3a'); } else { gr.addColorStop(0, '#8fb0cf'); gr.addColorStop(0.55, '#54728f'); gr.addColorStop(1, '#38506b'); } g.fillStyle = gr; g.fillRect(0, 0, w, h); /* rideaux */ g.fillStyle = lit ? 'rgba(255,248,225,.55)' : 'rgba(235,240,248,.34)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(74, 0); g.quadraticCurveTo(60, 130, 22, 256); g.lineTo(0, 256); g.fill(); g.beginPath(); g.moveTo(256, 0); g.lineTo(182, 0); g.quadraticCurveTo(196, 130, 234, 256); g.lineTo(256, 256); g.fill(); if (!lit) { g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(90, 0); g.lineTo(150, 0); g.lineTo(60, 256); g.lineTo(10, 256); g.fill(); } }); }
  function leafTex() { const r = W.rng(5); return canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let k = 0; k < 95; k++) { const a = r() * 6.283, d = Math.sqrt(r()) * 104, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, s = 13 + r() * 9; g.save(); g.translate(x, y); g.rotate(r() * 6.283); const c = 170 + Math.floor(r() * 85); g.fillStyle = `rgb(${c},${c},${c})`; g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * 0.75, -s * 0.2, 0, s); g.quadraticCurveTo(-s * 0.75, -s * 0.2, 0, -s); g.fill(); g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -s); g.lineTo(0, s); g.stroke(); g.restore(); } }); }
  function grassTex() { const r = W.rng(9); return canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); for (let k = 0; k < 26; k++) { const x = 10 + r() * 108, l = 50 + r() * 70, b = (r() - 0.5) * 46; const gr = g.createLinearGradient(0, h, 0, h - l); gr.addColorStop(0, '#c4c4c4'); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 4, h); g.quadraticCurveTo(x - 2 + b * 0.3, h - l * 0.6, x + b, h - l); g.quadraticCurveTo(x + 4 + b * 0.3, h - l * 0.5, x + 4, h); g.fill(); } }); }

  /* ================= la matière unique : MeshStandardMaterial + textures en couches (couches.js) =================
     attributs : uv (mètres), color (rgb = racine de la couleur voulue, a = ciel visible), mt = [matière, 2e matière (255 : aucune), quantité de la 2e, salissure].
     Sans attribut mt (géométrie quelconque) : la matière est donnée par l’uniforme uMat et color est une couleur linéaire ordinaire.
     Variante « kit » (pièces répétées des bâtiments) : mt.y = n° de teinte ; les teintes viennent de l’instance (iT0, iT1, iT2). */
  const VS0 = `attribute vec4 mt; uniform sampler2D uPar; uniform float uMat; varying vec2 mvU; varying vec3 mvP; varying vec2 mvS; flat varying vec4 mvA, mvB, mvC, mvE, mvF; flat varying float mvV; uniform float uHerbe; flat varying float mvHb;
#ifdef MV_KIT
 attribute vec4 iT0, iT1, iT2;
#endif
`;
  const VS1 = `{ vec4 q = mt; if (q.x > 250.) q = vec4(uMat, 255., 0., 0.);
#ifdef USE_COLOR_ALPHA
 else vColor.rgb *= color.rgb;
#endif
#ifdef MV_KIT
 vec4 tk = q.y < .5 ? iT0 : q.y < 1.5 ? iT1 : q.y < 2.5 ? iT2 : vec4(1.); vColor.rgb *= tk.rgb * tk.rgb; vColor.a *= iT0.a; q.w = max(q.w, iT1.a * 255.); q.y = 255.;
#endif
 int i = int(q.x + .5); mvA = texelFetch(uPar, ivec2(i, 0), 0); mvB = texelFetch(uPar, ivec2(i, 1), 0); vec4 n0 = texelFetch(uPar, ivec2(i, 2), 0), d0 = texelFetch(uPar, ivec2(i, 3), 0);
 if (mvB.w > .9 && min(vColor.r, min(vColor.g, vColor.b)) > .97) vColor.rgb = n0.rgb; /* métal nu sans teinte : sa couleur naturelle */
 float ec = distance(normalize(vColor.rgb + .0005), normalize(n0.rgb)); mvC = vec4(d0.x, 255., 1. - .8 * smoothstep(.05, .45, ec), n0.w > .5 ? -1. : d0.y); mvE = vec4(0.); mvF = vec4(0.);
 if (q.y < 250.) { int j = int(q.y + .5); vec4 a1 = texelFetch(uPar, ivec2(j, 0), 0), n1 = texelFetch(uPar, ivec2(j, 2), 0), d1 = texelFetch(uPar, ivec2(j, 3), 0); if (n1.w > .5) { mvC.y = d1.x; mvE = vec4(a1.xyz, a1.w); mvF = n1; } }
 mvS = q.zw / 255.; mvU = uv; mvV = d0.z; mvHb = abs(float(i) - uHerbe) < .5 ? 0. : 1.; }
`;
  const VS2 = `{ vec4 wq = vec4(transformed, 1.);
#ifdef USE_BATCHING
 wq = batchingMatrix * wq;
#endif
#ifdef USE_INSTANCING
 wq = instanceMatrix * wq;
#endif
 mvP = (modelMatrix * wq).xyz; }
`;
  const FS0 = `uniform sampler2DArray uCoul, uNorm, uRel; uniform sampler2D uBruit; uniform float uMouille, uPluie, uTemps; varying vec2 mvU; varying vec3 mvP; varying vec2 mvS; flat varying vec4 mvA, mvB, mvC, mvE, mvF; flat varying float mvV, mvHb;
float mvRug, mvMetal, mvOcc, mvCreux; vec2 mvN2, mvGx, mvGy;
vec2 mvRonds(vec2 p, float t) { vec2 i = floor(p), f = fract(p) - .5; float h = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), c = fract(t * 1.3 + h), d = length(f + (vec2(fract(h * 17.), fract(h * 53.)) - .5) * .5), w = sin((d - c * .5) * 55.) * smoothstep(.09, .0, abs(d - c * .45)) * (1. - c); return normalize(f + 1e-4) * w; }
`;
  const FS1 = `{ mvGx = dFdx(mvU); mvGy = dFdy(mvU); vec3 u0 = vec3(mvU.x * mvA.x, -mvU.y * mvA.x, mvC.x); vec4 k0 = texture(uCoul, u0); vec2 r0 = texture(uRel, u0).xy; mvN2 = texture(uNorm, u0).xy * 2. - 1.;
 if (mvC.w > 0.) { k0 = vec4(vec3(1. / mvA.y), mvC.w); r0 = vec2(1., .6); mvN2 = vec2(0.); }
 vec3 rel = k0.rgb * mvA.y; vec3 alb = mix(vec3(dot(rel, mvB.rgb)), rel, mvC.z); mvRug = clamp(k0.a * mvA.z + mvA.w, .045, 1.); mvMetal = mvB.w; mvCreux = r0.x; mvOcc = 1.;
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
 alb *= vColor.rgb; mvOcc = vColor.a;
#endif
 vec3 Ng = normalize(cross(dFdx(mvP), dFdy(mvP))); float plat = smoothstep(.6, .9, abs(Ng.y)); vec2 mp = plat > .5 ? mvP.xz : vec2(mvP.x * .83 + mvP.z * 1.17, mvP.y); vec4 b1 = texture(uBruit, mp * .031), b2 = texture(uBruit, mp * .137 + .37);
 if (mvC.y < 250.) { float n = b2.r * .5 + b1.g * .35 + (1. - r0.y) * .15, qe = mvS.x * 1.1 - .05, m = smoothstep(n - .035, n + .035, qe * .6 + .2); if (m > .003) { vec3 u1 = vec3(mvU.x * mvE.x, -mvU.y * mvE.x, mvC.y); vec2 dx = mvGx * mvE.x * vec2(1., -1.), dy = mvGy * mvE.x * vec2(1., -1.); vec4 k1 = textureGrad(uCoul, u1, dx, dy); alb = mix(alb, k1.rgb * mvE.y * mvF.rgb, m); mvRug = mix(mvRug, clamp(k1.a * mvE.z + mvE.w, .045, 1.), m); mvN2 = mix(mvN2, textureGrad(uNorm, u1, dx, dy).xy * 2. - 1., m); mvCreux = mix(mvCreux, textureGrad(uRel, u1, dx, dy).x, m) * (1. - .35 * m * (1. - m) * 4.); } }
 float vg = ((b1.r - .5) * .42 + (b2.g - .5) * .2) * mvV; alb *= 1. + vg; mvRug = clamp(mvRug * (1. - vg * .3), .045, 1.);
 if (mvS.y > .004) { float c = plat > .5 ? b2.b : texture(uBruit, vec2(mp.x * .19, mp.y * .021)).b, g = clamp(mvS.y * 1.5 - c * .75 + (.5 - r0.y) * .35, 0., 1.); g = g * g * (3. - 2. * g); alb = mix(alb, alb * vec3(.33, .30, .26) + vec3(.012, .011, .009), g * .85); mvRug = mix(mvRug, .92, g * .6); }

#ifdef MV_CADRE
 float mvMo = uMouille * ( 1. - mvMode.x ), mvPl = uPluie * ( 1. - mvMode.x ); /* jamais mouillé à l’intérieur */
#else
 float mvMo = uMouille, mvPl = uPluie;
#endif
 if (mvMo > .004) { float up = clamp(Ng.y, 0., 1.), w = mvMo * mix(.45, 1., up), po = clamp(mvRug * 1.2, 0., 1.); alb *= mix(1., .5, w * po * (1. - mvMetal)); mvRug = mix(mvRug, max(.10, mvRug * .42), w); float fl = smoothstep(0., .22, mvMo * 1.05 - .62 + (b1.g - .5) * 1.5 + (.42 - r0.y) * .5) * smoothstep(.96, .995, up) * mvHb; mvRug = mix(mvRug, .05, fl); alb *= 1. - .4 * fl; mvN2 *= 1. - fl * .97; mvCreux = mix(mvCreux, 1., fl); if (mvPl > .02 && fl + w > .1) mvN2 += (mvRonds(mvP.xz * 3.1, uTemps) + mvRonds(mvP.xz * 4.7 + 3.3, uTemps * 1.17)) * mvPl * .35 * up * max(fl, w * .4); }
 alb = max(alb, 0.); diffuseColor.rgb *= alb * (1. - .17 * min(alb, vec3(1.))) ; /* jamais plus clair qu’une peinture blanche réelle */ }
`;
  const FS2 = `{ vec3 e1 = dFdx(-vViewPosition), e2 = dFdy(-vViewPosition), a = cross(e2, normal), b = cross(normal, e1), t = a * mvGx.x + b * mvGy.x, s = a * mvGx.y + b * mvGy.y; float d = max(dot(t, t), dot(s, s)), k = d < 1e-20 ? 0. : inversesqrt(d); normal = normalize(t * (mvN2.x * k) + s * (mvN2.y * k) + normal * sqrt(max(.02, 1. - dot(mvN2, mvN2)))); }
`;
  const FS3 = `{ float oc = mvOcc * mvCreux; reflectedLight.indirectDiffuse *= oc; reflectedLight.directDiffuse *= .55 + .45 * mvCreux; reflectedLight.indirectSpecular *= clamp(pow(clamp(dot(geometryNormal, geometryViewDir), 0., 1.) + oc, exp2(-16. * material.roughness - 1.)) - 1. + oc, 0., 1.); }
`;
  const uMV = () => { const m = window.MVR && MVR.u; return { uMouille: m ? m.mouille : { value: 0 }, uPluie: m ? m.pluie : { value: 0 }, uTemps: m ? m.temps : { value: 0 } }; };
  /* W.matiere(nom, { kit, side, … }) : nouvelle matière graphique (même programme pour tous les noms) ; W.mat(nom) rend toujours la même */
  W.matiere = (nom, o = {}) => { const th = T(), K = W.couches, id = K.id(nom); if (id == null) throw new Error('matière inconnue : ' + nom); const { kit, avant, cle, ...r } = o; const m = new th.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 1, metalness: 1 }, r)); m.defines = Object.assign({ MV_MATIERE: 1 }, kit ? { MV_KIT: 1 } : {}); m.defaultAttributeValues = { color: [1, 1, 1, 1], mt: [255, 255, 0, 0], iT0: [1, 1, 1, 1], iT1: [1, 1, 1, 1], iT2: [1, 1, 1, 1] }; const u = { value: id }; m.userData.uMat = u;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, K.u, uMV(), { uMat: u, uHerbe: { value: K.id('grass') } }); s.vertexShader = VS0 + s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n' + VS1).replace('#include <project_vertex>', '#include <project_vertex>\n' + VS2); s.fragmentShader = FS0 + s.fragmentShader.replace('#include <color_fragment>', FS1).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mvRug;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mvMetal;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FS2).replace('#include <aomap_fragment>', '#include <aomap_fragment>\n' + FS3); if (avant) avant(s); };
    m.customProgramCacheKey = () => 'mv-matiere' + (cle || ''); m.name = nom; return m; };

  /* ---------- matériaux partagés ---------- */
  const MATS = {}, DOUBLE = { roofside: 1 };
  W.night = { value: 0 }; /* 0 = jour, 1 = nuit : allume les fenêtres et les lampes */
  W.wind = { value: 0 };
  const emissives = [];
  function mat(name) {
    if (MATS[name]) return MATS[name];
    const th = T(); const std = o => new th.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 0.9, metalness: 0 }, o));
    let m;
    switch (name) {
      case 'ville': m = W.matiere('flat'); break; /* lots fusionnés (Batch) */
      case 'ville2': m = W.matiere('flat', { side: th.DoubleSide }); break;
      case 'kk': { const im = new Image(); const t = new th.Texture(im); im.onload = () => { t.needsUpdate = true; }; im.src = window.MVAssets.tex; t.flipY = false; t.colorSpace = th.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = th.LinearFilter; m = std({ map: t, roughness: 0.72 }); break; }
      case 'glass': m = std({ map: glassTex(false), roughness: 0.05, metalness: 0, envMapIntensity: 1.6 }); break;
      case 'glassLit': { const t = glassTex(true); m = std({ map: glassTex(false), roughness: 0.06, metalness: 0, envMapIntensity: 1.4, emissive: new th.Color('#ffffff'), emissiveMap: t, emissiveIntensity: 0.12 }); emissives.push([m, 0.12, 1.25]); break; }
      case 'curtain': { m = std({ map: curtainTex(false), roughness: 0.06, metalness: 0.2, envMapIntensity: 1.5, emissive: new th.Color('#ffffff'), emissiveMap: curtainTex(true), emissiveIntensity: 0.1 }); emissives.push([m, 0.1, 1.2]); break; }
      case 'glow': m = new th.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); m.color.setScalar(1.5); break;
      case 'lamp': m = std({ emissive: new th.Color('#ffd08a'), emissiveIntensity: 0.25, roughness: 0.5 }); emissives.push([m, 0.25, 3.2]); break;
      case 'clear': m = std({ transparent: true, opacity: 0.24, roughness: 0.04, metalness: 0, depthWrite: false, envMapIntensity: 1.6 }); break;
      case 'leaf': m = std({ map: leafTex(), alphaTest: 0.42, side: th.DoubleSide, roughness: 0.85 }); sway(m, 0.06); break;
      case 'tuft': m = std({ map: grassTex(), alphaTest: 0.4, side: th.DoubleSide, roughness: 0.95 }); sway(m, 0.09); break;
      case 'terrain': { const x = tex('grass'); m = std({ map: x.map, normalMap: x.normalMap }); const sa = tex('sand').map, ro = tex('rock').map; m.onBeforeCompile = s => { s.uniforms.tSand = { value: sa }; s.uniforms.tRock = { value: ro }; s.vertexShader = 'attribute vec3 aW; varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vW = aW;'); s.fragmentShader = 'uniform sampler2D tSand, tRock; varying vec3 vW;\nvec3 dtl(sampler2D t, vec2 u, float q){ return mix(texture2D(t, u).rgb, sqrt(texture2D(t, u * 0.173 + 0.31).rgb * texture2D(t, u * 0.0413 + 0.17).rgb), 0.35 + 0.6 * q); }\n' + s.fragmentShader.replace('#include <map_fragment>', `float dq = smoothstep(18., 130., vViewPosition.z); vec3 tg = dtl(map, vMapUv, dq); if (vW.x > 0.01) tg = mix(tg, dtl(tSand, vMapUv, dq), smoothstep(0.25, 0.75, vW.x + (tg.g - 0.55) * 0.35)); if (vW.y > 0.01) tg = mix(tg, dtl(tRock, vMapUv * 0.6, dq), smoothstep(0.2, 0.8, vW.y + (tg.g - 0.55) * 0.35)); tg = mix(tg, vec3(0.97), vW.z * 0.8); diffuseColor *= vec4(tg * 1.04, 1.);`); }; break; }
      default: if (W.couches.a(name)) m = W.matiere(name, DOUBLE[name] ? { side: th.DoubleSide } : {}); else throw new Error('matière inconnue : ' + name);
    }
    m.name = name; MATS[name] = m; return m;
  }
  /* balancement au vent (feuillage, herbe) */
  function sway(m, amp) { m.onBeforeCompile = s => { s.uniforms.uWind = W.wind; s.vertexShader = 'uniform float uWind;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\n vec4 wp0 = instanceMatrix * vec4(position,1.0);\n#else\n vec4 wp0 = vec4(position,1.0);\n#endif\n float sw = sin(uWind*1.7 + wp0.x*0.35 + wp0.z*0.27) + 0.5*sin(uWind*3.1 + wp0.x*1.1);\n transformed.x += sw*${amp.toFixed(3)}*uv.y; transformed.z += sw*${(amp * 0.6).toFixed(3)}*uv.y;`); }; m.customProgramCacheKey = () => 'sway' + amp; }
  W.mat = mat;
  W.setNight = k => { W.night.value = k; emissives.forEach(([m, a, b]) => { m.emissiveIntensity = a + (b - a) * k; }); };

  /* ---------- modèles KayKit ---------- */
  let BIN = null; const MC = {};
  W.model = name => {
    if (MC[name]) return MC[name]; const A = window.MVAssets, d = A.m[name]; if (!d) throw new Error('modèle inconnu : ' + name);
    if (!BIN) { const s = atob(A.b); BIN = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) BIN[i] = s.charCodeAt(i); A.b = ''; }
    const [nv, ni, o, ou, oi, mx, my, mz, ext, xx, xy, xz] = d; const q = new Uint16Array(BIN.buffer, o, nv * 3), nb = new Int8Array(BIN.buffer, o + nv * 6, nv * 3), uq = new Uint16Array(BIN.buffer, ou, nv * 2); const idx = new Uint16Array(BIN.buffer.slice(oi, oi + ni * 2));
    const p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), u = new Float32Array(nv * 2), k = ext / 65535; for (let i = 0; i < nv; i++) { p[i * 3] = q[i * 3] * k + mx; p[i * 3 + 1] = q[i * 3 + 1] * k + my; p[i * 3 + 2] = q[i * 3 + 2] * k + mz; n[i * 3] = nb[i * 3] / 127; n[i * 3 + 1] = nb[i * 3 + 1] / 127; n[i * 3 + 2] = nb[i * 3 + 2] / 127; u[i * 2] = uq[i * 2] / 65535; u[i * 2 + 1] = uq[i * 2 + 1] / 65535; }
    return MC[name] = { p, n, u, idx, min: [mx, my, mz], max: [xx, xy, xz] };
  };

  /* ---------- regroupement ---------- */
  const COLC = {}; const col = c => { if (Array.isArray(c)) return c; if (COLC[c]) return COLC[c]; const k = new (T().Color)(c); return COLC[c] = [k.r, k.g, k.b]; };
  W.col = col; W.shade = (c, k) => { const a = col(c); return [clamp(a[0] * k), clamp(a[1] * k), clamp(a[2] * k)]; };
  W.mixc = (a, b, t) => { a = col(a); b = col(b); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
  /* tas de sommets d’une matière de la bibliothèque : tableaux typés qui grandissent (couleur : racine carrée du linéaire ; C.a = ciel visible ; M = matière, 2e matière, quantité, salissure) */
  class Tas {
    constructor(id) { this.id = id; this.nv = 0; this.ni = 0; this.alloue(192, 288); }
    alloue(v, i) { const g = (C, a, n) => { const b = new C(n); if (a) b.set(a.subarray(0, Math.min(a.length, n))); return b; }; this.cv = v; this.ci = i; this.P = g(Float32Array, this.P, v * 3); this.N = g(Int8Array, this.N, v * 4); this.U = g(Float32Array, this.U, v * 2); this.C = g(Uint8Array, this.C, v * 4); this.M = g(Uint8Array, this.M, v * 4); this.I = g(Uint32Array, this.I, i); }
    place(v, i) { if (this.nv + v > this.cv || this.ni + i > this.ci) this.alloue(Math.max(this.nv + v, this.nv + v > this.cv ? this.cv * 2 : this.cv), Math.max(this.ni + i, this.ni + i > this.ci ? this.ci * 2 : this.ci)); }
    som(x, y, z, nx, ny, nz, u, v, k, a, e2, eq, es) { const i = this.nv++, a3 = i * 3, a4 = i * 4; this.P[a3] = x; this.P[a3 + 1] = y; this.P[a3 + 2] = z; this.N[a4] = Math.round(nx * 127); this.N[a4 + 1] = Math.round(ny * 127); this.N[a4 + 2] = Math.round(nz * 127); this.U[i * 2] = u; this.U[i * 2 + 1] = v; this.C[a4] = k[0]; this.C[a4 + 1] = k[1]; this.C[a4 + 2] = k[2]; this.C[a4 + 3] = a; this.M[a4] = this.id; this.M[a4 + 1] = e2; this.M[a4 + 2] = eq; this.M[a4 + 3] = es; return i; }
    tri(a, b, c) { const I = this.I; let n = this.ni; I[n] = a; I[n + 1] = b; I[n + 2] = c; this.ni = n + 3; }
  }
  const C8 = {}; const oct = c => { if (!Array.isArray(c)) { const q = C8[c]; if (q) return q; return C8[c] = oct(col(c)); } return [Math.round(Math.sqrt(clamp(c[0])) * 255), Math.round(Math.sqrt(clamp(c[1])) * 255), Math.round(Math.sqrt(clamp(c[2])) * 255)]; }; W.oct = oct;
  /* couleur d’une matière de la bibliothèque ; null : la teinte naturelle de la photo */ const teinte = (m, c) => oct(c == null ? W.couches.info(m).nat : c);
  class Buf { constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.nv = 0; } }
  const GC = {}; /* géométries de base gardées en mémoire */
  class Batch {
    constructor() { this.b = {}; this.t = {}; this.k = {}; this.pi = {}; this.vi = []; this.st = []; this.x = 0; this.y = 0; this.z = 0; this.cs = 1; this.sn = 0; this.s = 1; this.ea = 255; this.e2 = 255; this.eq = 0; this.es = 0; }
    /* état des sommets qui suivent : { sal: salissure 0…1, m2: 2e matière, q2: sa quantité 0…1, ao: ciel visible 0…1 } ; null = neutre */
    etat(o) { o = o || {}; this.ea = Math.round((o.ao == null ? 1 : o.ao) * 255); this.e2 = o.m2 ? W.couches.id(o.m2) : 255; this.eq = Math.round((o.q2 || 0) * 255); this.es = Math.round((o.sal || 0) * 255); return this; }
    /* repère local : translation + rotation autour de y + échelle uniforme */
    push(x, y, z, ry = 0, s = 1) { this.st.push([this.x, this.y, this.z, this.cs, this.sn, this.s]); const [X, Y, Z] = this.pt(x, y, z); const c = Math.cos(ry), n = Math.sin(ry); const cs = this.cs * c - this.sn * n, sn = this.sn * c + this.cs * n; this.x = X; this.y = Y; this.z = Z; this.cs = cs; this.sn = sn; this.s *= s; return this; }
    pop() { [this.x, this.y, this.z, this.cs, this.sn, this.s] = this.st.pop(); return this; }
    pt(x, y, z) { x *= this.s; y *= this.s; z *= this.s; return [this.x + x * this.cs + z * this.sn, this.y + y, this.z - x * this.sn + z * this.cs]; }
    ry() { return Math.atan2(this.sn, this.cs); }
    buf(m) { return this.b[m] || (this.b[m] = new Buf()); }
    tas(m) { return this.t[m] || (W.couches.a(m) ? this.t[m] = new Tas(W.couches.id(m)) : null); }
    /* un sommet dans le repère local → tas (rend son numéro) */
    som(T, x, y, z, nx, ny, nz, u, v, k, a = this.ea, sl = this.es) { const s = this.s, c = this.cs, n = this.sn; x *= s; y *= s; z *= s; return T.som(this.x + x * c + z * n, this.y + y, this.z - x * n + z * c, nx * c + nz * n, ny, -nx * n + nz * c, u, v, k, a, this.e2, this.eq, sl); }
    /* quadrilatère a b c d (sens direct vu de l’extérieur), uv en mètres ; e = { ao: [4], sal: [4] } par sommet, facultatif */
    quad(m, a, b, c, d, color = '#ffffff', uv, e) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const T = this.tas(m);
      const s = this.s, lu = Math.hypot(ux, uy, uz) * s, lv = Math.hypot(vx, vy, vz) * s; const P = [a, b, c, d];
      if (T) { const k = teinte(m, color); T.place(4, 6); let o = 0; for (let q = 0; q < 4; q++) { const p = P[q], i = this.som(T, p[0], p[1], p[2], nx, ny, nz, uv ? uv[q][0] : q === 1 || q === 2 ? lu : 0, uv ? uv[q][1] : q > 1 ? lv : 0, k, e && e.ao ? Math.round(e.ao[q] * this.ea) : this.ea, e && e.sal ? Math.round(e.sal[q] * 255) : this.es); if (!q) o = i; } T.tri(o, o + 1, o + 2); T.tri(o, o + 2, o + 3); return this; }
      const B = this.buf(m), k = col(color), cs = this.cs, sn = this.sn, o = B.nv, U = uv || [[0, 0], [lu, 0], [lu, lv], [0, lv]]; for (let q = 0; q < 4; q++) { const p = this.pt(P[q][0], P[q][1], P[q][2]); B.p.push(p[0], p[1], p[2]); B.n.push(nx * cs + nz * sn, ny, -nx * sn + nz * cs); B.u.push(U[q][0], U[q][1]); B.c.push(k[0], k[1], k[2]); }
      B.i.push(o, o + 1, o + 2, o, o + 2, o + 3); B.nv += 4; return this;
    }
    tri(m, a, b, c, color = '#ffffff', uv) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l); const lu = Math.hypot(...u), ex = u.map(x => x / (lu || 1)), px = v[0] * ex[0] + v[1] * ex[1] + v[2] * ex[2], py = Math.sqrt(Math.max(0, v[0] ** 2 + v[1] ** 2 + v[2] ** 2 - px * px)), s = this.s; const U = uv || [[0, 0], [lu * s, 0], [px * s, py * s]], P = [a, b, c], T = this.tas(m);
      if (T) { const k = teinte(m, color); T.place(3, 3); const o = T.nv; for (let q = 0; q < 3; q++) this.som(T, P[q][0], P[q][1], P[q][2], n[0], n[1], n[2], U[q][0], U[q][1], k); T.tri(o, o + 1, o + 2); return this; }
      const B = this.buf(m), k = col(color), cs = this.cs, sn = this.sn; for (let q = 0; q < 3; q++) { B.p.push(...this.pt(P[q][0], P[q][1], P[q][2])); B.n.push(n[0] * cs + n[2] * sn, n[1], -n[0] * sn + n[2] * cs); B.u.push(U[q][0], U[q][1]); B.c.push(k[0], k[1], k[2]); } B.i.push(B.nv, B.nv + 1, B.nv + 2); B.nv += 3; return this; }
    /* grille verticale (plan z, face +z) : xs, ys croissants ; plein(i, j) faux = trou ; sommets partagés ; ao(x, y), sal(x, y) facultatifs */
    grille(m, xs, ys, z, color, plein, o = {}) { const T = this.tas(m), k = teinte(m, color), nx = xs.length, ny = ys.length, u0 = o.u || 0; T.place(nx * ny, (nx - 1) * (ny - 1) * 6); const b0 = T.nv; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) this.som(T, xs[i], ys[j], z, 0, 0, 1, u0 + xs[i], ys[j], k, o.ao ? Math.round(o.ao(xs[i], ys[j]) * this.ea) : this.ea, o.sal ? Math.round(clamp(o.sal(xs[i], ys[j])) * 255) : this.es); for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { if (plein && !plein(i, j)) continue; const a = b0 + j * nx + i; T.tri(a, a + 1, a + nx + 1); T.tri(a, a + nx + 1, a + nx); } return this; }
    /* pavé : centre de la base en (x, y, z). faces : 'udfblr' (haut, bas, avant, arrière, gauche, droite) */
    box(m, w, h, d, x = 0, y = 0, z = 0, color = '#ffffff', o = {}) {
      const X = w / 2, Z = d / 2, f = o.faces || 'ufblr' + (o.bottom ? 'd' : ''); const r = o.ry; if (r) { this.push(x, y, z, r); x = y = z = 0; }
      const uo = o.uv || 0; const q = (a, b, c, e, uu, vv, lu, lv) => this.quad(m, a, b, c, e, color, [[uu, vv], [uu + lu, vv], [uu + lu, vv + lv], [uu, vv + lv]]);
      if (f.includes('f')) q([x - X, y, z + Z], [x + X, y, z + Z], [x + X, y + h, z + Z], [x - X, y + h, z + Z], uo, y, w, h);
      if (f.includes('b')) q([x + X, y, z - Z], [x - X, y, z - Z], [x - X, y + h, z - Z], [x + X, y + h, z - Z], uo, y, w, h);
      if (f.includes('r')) q([x + X, y, z + Z], [x + X, y, z - Z], [x + X, y + h, z - Z], [x + X, y + h, z + Z], uo, y, d, h);
      if (f.includes('l')) q([x - X, y, z - Z], [x - X, y, z + Z], [x - X, y + h, z + Z], [x - X, y + h, z - Z], uo, y, d, h);
      if (f.includes('u')) q([x - X, y + h, z + Z], [x + X, y + h, z + Z], [x + X, y + h, z - Z], [x - X, y + h, z - Z], 0, 0, w, d);
      if (f.includes('d')) q([x - X, y, z - Z], [x + X, y, z - Z], [x + X, y, z + Z], [x - X, y, z + Z], 0, 0, w, d);
      if (r) this.pop(); return this;
    }
    /* géométrie three.js quelconque : matrice locale facultative { x, y, z, rx, ry, rz, s, sx, sy, sz } ; uvs en mètres ≈ échelle fournie */
    geo(m, g, o = {}, color = '#ffffff') {
      const th = T(), M = new th.Matrix4().compose(new th.Vector3(o.x || 0, o.y || 0, o.z || 0), new th.Quaternion().setFromEuler(new th.Euler(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), new th.Vector3((o.s || 1) * (o.sx || 1), (o.s || 1) * (o.sy || 1), (o.s || 1) * (o.sz || 1)));
      const N = new th.Matrix3().getNormalMatrix(M), v = new th.Vector3(), n = new th.Vector3(), P = g.attributes.position, Q = g.attributes.normal, U = g.attributes.uv; const us = o.us || 1, vs = o.vs || 1, K = this.tas(m), ix = g.index ? g.index.array : null, ni = ix ? ix.length : P.count;
      if (K) { const k = teinte(m, color); K.place(P.count, ni); const o0 = K.nv; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); n.fromBufferAttribute(Q, i).applyMatrix3(N).normalize(); this.som(K, v.x, v.y, v.z, n.x, n.y, n.z, U ? U.getX(i) * us : 0, U ? U.getY(i) * vs : 0, k); } for (let i = 0; i < ni; i++) K.I[K.ni++] = (ix ? ix[i] : i) + o0; return this; }
      const B = this.buf(m), k = col(color); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); const q = this.pt(v.x, v.y, v.z); B.p.push(q[0], q[1], q[2]); v.fromBufferAttribute(Q, i).applyMatrix3(N).normalize(); B.n.push(v.x * this.cs + v.z * this.sn, v.y, -v.x * this.sn + v.z * this.cs); B.u.push(U ? U.getX(i) * us : 0, U ? U.getY(i) * vs : 0); B.c.push(k[0], k[1], k[2]); }
      for (let i = 0; i < ni; i++) B.i.push((ix ? ix[i] : i) + B.nv); B.nv += P.count; return this;
    }
    cyl(m, rt, rb, h, x = 0, y = 0, z = 0, color = '#ffffff', o = {}) { const seg = o.seg || 14, key = `c${rt}|${rb}|${h}|${seg}|${o.open ? 1 : 0}`, us = Math.PI * 2 * Math.max(rt, rb); let g = GC[key]; if (!g) { g = GC[key] = new (T().CylinderGeometry)(rt, rb, h, seg, 1, !!o.open); /* dessus et dessous : la matière à plat, sans étirement */ const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; for (let i = 0; i < P.count; i++) if (Math.abs(N.getY(i)) > 0.99 && Math.abs(N.getX(i)) < 1e-6) U.setXY(i, P.getX(i) / us, P.getZ(i) / h); } return this.geo(m, g, { x, y: y + h / 2, z, rx: o.rx, ry: o.ry, rz: o.rz, us, vs: h }, color); }
    /* cylindre couché entre deux points */
    rod(m, a, b, r, color = '#ffffff', seg = 8) { const th = T(), A = new th.Vector3(...a), C = new th.Vector3(...b), d = C.clone().sub(A), L = d.length(); const key = `r${r}|${L.toFixed(3)}|${seg}`; const g = GC[key] || (GC[key] = new th.CylinderGeometry(r, r, L, seg)); const q = new th.Quaternion().setFromUnitVectors(new th.Vector3(0, 1, 0), d.normalize()), e = new th.Euler().setFromQuaternion(q, 'YXZ'); const c = A.add(C).multiplyScalar(0.5); return this.geo(m, g, { x: c.x, y: c.y, z: c.z, rx: e.x, ry: e.y, rz: e.z, us: Math.max(0.2, r * 6.28), vs: L }, color); }
    sphere(m, r, x, y, z, color = '#ffffff', o = {}) { const key = `s${o.seg || 16}|${o.half ? 1 : 0}`; const g = GC[key] || (GC[key] = new (T().SphereGeometry)(1, o.seg || 16, Math.round((o.seg || 16) * (o.half ? 0.4 : 0.7)), 0, Math.PI * 2, 0, o.half ? Math.PI / 2 : Math.PI)); return this.geo(m, g, { x, y, z, s: r, sx: o.sx, sy: o.sy, sz: o.sz, us: r * 6, vs: r * 3 }, color); }
    torus(m, R, r, x, y, z, color, o = {}) { const key = `t${R}|${r}|${o.arc || 0}`; const g = GC[key] || (GC[key] = new (T().TorusGeometry)(R, r, 10, 40, o.arc || Math.PI * 2)); return this.geo(m, g, { x, y, z, rx: o.rx, ry: o.ry, rz: o.rz, us: R * 6.28, vs: r * 6.28 }, color); }
    /* polygone horizontal extrudé vers le haut : pts [[x,z],…] ; dessus + côtés */
    slab(m, pts, y0, y1, color = '#ffffff', o = {}) {
      const th = T(); const sh = pts.map(p => new th.Vector2(p[0], -p[1])); if (!th.ShapeUtils.isClockWise(sh)) { /* sens direct vu du dessus */ } else { sh.reverse(); pts = pts.slice().reverse(); }
      const tr = th.ShapeUtils.triangulateShape(sh, []), K = this.tas(m);
      if (K) { const k = teinte(m, color); K.place(pts.length, tr.length * 3); const o0 = K.nv; pts.forEach(p => { const q = this.pt(p[0], y1, p[1]); this.som(K, p[0], y1, p[1], 0, 1, 0, q[0], q[2], k); }); tr.forEach(t => K.tri(o0 + t[0], o0 + t[1], o0 + t[2])); }
      else { const B = this.buf(m), k = col(color), o0 = B.nv; pts.forEach(p => { const q = this.pt(p[0], y1, p[1]); B.p.push(...q); B.n.push(0, 1, 0); B.u.push(q[0], q[2]); B.c.push(...k); }); tr.forEach(t => B.i.push(o0 + t[0], o0 + t[1], o0 + t[2])); B.nv += pts.length; }
      if (y1 - y0 > 1e-4 && !o.top) { const ms = o.side || m, cs = o.sideColor || color; let run = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); this.quad(ms, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], cs, [[run, y0], [run + L, y0], [run + L, y1], [run, y1]]); run += L; } }
      return this;
    }
    /* modèle KayKit fusionné */
    model(name, x = 0, y = 0, z = 0, ry = 0, s = 1, tint = '#ffffff', o = {}) {
      if (!window.MVAssets) { if (!W.sansKK) { W.sansKK = 1; console.warn('modèle KayKit demandé après leur retrait :', name); } return this; } /* pièces : modeles.js n’est plus chargé */
      const g = W.model(name), B = this.buf('kk'), k = col(tint); const c0 = Math.cos(ry), s0 = Math.sin(ry); const sx = s * (o.sx || 1), sy = s * (o.sy || 1), sz = s * (o.sz || 1); const nv = g.p.length / 3;
      for (let i = 0; i < nv; i++) { const px = g.p[i * 3] * sx, py = g.p[i * 3 + 1] * sy, pz = g.p[i * 3 + 2] * sz; const q = this.pt(x + px * c0 + pz * s0, y + py, z - px * s0 + pz * c0); B.p.push(q[0], q[1], q[2]); const nx = g.n[i * 3], ny = g.n[i * 3 + 1], nz = g.n[i * 3 + 2]; const ax = nx * c0 + nz * s0, az = -nx * s0 + nz * c0; B.n.push(ax * this.cs + az * this.sn, ny, -ax * this.sn + az * this.cs); B.u.push(g.u[i * 2], g.u[i * 2 + 1]); B.c.push(k[0], k[1], k[2]); }
      for (let i = 0; i < g.idx.length; i++) B.i.push(g.idx[i] + B.nv); B.nv += nv; return this;
    }
    /* élément répété (instances) : KITS[kit] = { pièce: { mat, geo } } ; couleurs par pièce */
    inst(kit, x, y, z, ry = 0, colors = {}, sc = [1, 1, 1], alt) {
      const K = W.kit(kit); const P = this.pt(x, y, z), a = this.ry() + ry; for (const part in K) { let mt = K[part].mat; if (mt === 'glass' && alt) mt = 'glassLit'; const key = kit + '|' + part + '|' + mt; const I = this.k[key] || (this.k[key] = { kit, part, mat: mt, m: [], c: [] }); const s = this.s; const c0 = Math.cos(a), s0 = Math.sin(a); I.m.push(c0 * sc[0] * s, 0, -s0 * sc[0] * s, 0, 0, sc[1] * s, 0, 0, s0 * sc[2] * s, 0, c0 * sc[2] * s, 0, P[0], P[1], P[2], 1); const c = col(colors[part.split('.')[0]] || colors.all || '#ffffff'); I.c.push(c[0], c[1], c[2]); }
      return this;
    }
    /* pièce de façade (batir_formes.js) : instance à trois teintes [menuiserie, encadrement, accent] ; o = { sx, sy, sz, ao, sal, g: graine 0…1, rz } */
    piece(nom, x, y, z, ry = 0, teintes = [], o = {}) { const nq = W.normePiece && W.normePiece(nom); if (nq) nom = nq[0]; const I = this.pi[nom] || (this.pi[nom] = { m: [], t: [] }), P = this.pt(x, y, z), a = this.ry() + ry, s = this.s, c0 = Math.cos(a), s0 = Math.sin(a), sx = (o.sx || 1) * s * (nq ? nq[1] : 1), sy = (o.sy || 1) * s * (nq ? nq[2] : 1), sz = (o.sz || 1) * s * (nq ? nq[3] : 1); if (o.rz) { const c = Math.cos(o.rz), n = Math.sin(o.rz); I.m.push(c0 * c * sx, n * sx, -s0 * c * sx, 0, -c0 * n * sy, c * sy, s0 * n * sy, 0, s0 * sz, 0, c0 * sz, 0, P[0], P[1], P[2], 1); } else I.m.push(c0 * sx, 0, -s0 * sx, 0, 0, sy, 0, 0, s0 * sz, 0, c0 * sz, 0, P[0], P[1], P[2], 1); const B = '#ffffff', a0 = oct(teintes[0] || B), a1 = oct(teintes[1] || B), a2 = oct(teintes[2] || B); I.t.push(a0[0], a0[1], a0[2], Math.round((o.ao ?? 1) * 255), a1[0], a1[1], a1[2], Math.round((o.sal || 0) * 255), a2[0], a2[1], a2[2], Math.round((o.g || 0) * 255)); return this; }
    count() { let t = 0; for (const k in this.b) if (this.b[k]) t += this.b[k].i.length / 3; for (const k in this.t) if (this.t[k]) t += this.t[k].ni / 3; for (const k in this.k) { const g = W.kit(this.k[k].kit)[this.k[k].part].geo; t += (g.index ? g.index.count : g.attributes.position.count) / 3 * this.k[k].m.length / 16; } return t; }
    /* o.seul = { nom: 1 } : matières gardées dans leur propre maillage ; o.noCast = { nom: 1 } : sans ombre portée ; toutes les autres matières de la
       bibliothèque sont fondues dans un seul maillage nommé « ville » (« ville2 » : deux faces) */
    build(parent, o = {}) {
      const th = T(), out = [], noCast = o.noCast || {}, GR = {}; const nc = m => o.cast === false || noCast[m] || m === 'glow' || m === 'clear' ? 0 : 1; const pose = (g, nom, ombre) => { const me = new th.Mesh(g, W.mat(nom)); me.castShadow = !!ombre; me.receiveShadow = nom !== 'glow' && nom !== 'clear'; me.name = nom; if (nom === 'clear') me.renderOrder = 5; parent.add(me); out.push(me); return me; };
      for (const m in this.t) { const B = this.t[m]; if (B && B.nv) { const k = (o.seul && o.seul[m] ? m : DOUBLE[m] ? 'ville2' : 'ville') + '|' + nc(m); (GR[k] = GR[k] || []).push(B); } }
      for (const cle in GR) { const [nom, ombre] = cle.split('|'), g = Tas.fond(GR[cle], o.niv), me = pose(g, nom, +ombre); if (o.niv) { me.userData.nv = 3; me.onBeforeShadow = ombreAvant; me.onAfterShadow = ombreApres; } }
      for (const m in this.b) { const B = this.b[m]; if (!B || !B.nv) continue; const nv = B.nv, g = new th.BufferGeometry(), N = new Int8Array(nv * 4), C = new Uint8Array(nv * 3); for (let i = 0; i < nv; i++) for (let c = 0; c < 3; c++) { N[i * 4 + c] = Math.round(B.n[i * 3 + c] * 127); C[i * 3 + c] = Math.round(clamp(B.c[i * 3 + c]) * 255); } g.setAttribute('position', new th.BufferAttribute(new Float32Array(B.p), 3)); g.setAttribute('normal', new th.InterleavedBufferAttribute(new th.InterleavedBuffer(N, 4), 3, 0, true)); g.setAttribute('uv', new th.BufferAttribute(new Float32Array(B.u), 2)); g.setAttribute('color', new th.BufferAttribute(C, 3, true)); g.setIndex(new th.BufferAttribute(nv > 65535 ? new Uint32Array(B.i) : new Uint16Array(B.i), 1)); pose(g, m, nc(m)); }
      for (const k in this.k) { const I = this.k[k], n = I.m.length / 16, K = W.kit(I.kit)[I.part]; const me = new th.InstancedMesh(K.geo, W.mat(I.mat), n); me.instanceMatrix = new th.InstancedBufferAttribute(new Float32Array(I.m), 16); me.instanceColor = new th.InstancedBufferAttribute(new Float32Array(I.c), 3); me.castShadow = o.cast !== false && K.cast !== false; me.receiveShadow = true; me.name = k; me.computeBoundingSphere(); parent.add(me); out.push(me); }
      /* pièces de façade et vitres d’un lot isolé (hameau, essai) : sans réserve, un seul niveau de détail (o.detail : 0 fin, 1 simple) */
      if (W.posePieces && !o.sansPieces) { W.posePieces(this, parent, o, out); this.pi = {}; this.vi = []; }
      this.b = {}; this.t = {}; this.k = {}; return out;
    }
  }
  /* fond plusieurs tas en une géométrie */
  Tas.fond = (L, niv) => { const th = T(); let nv = 0, ni = 0; for (const B of L) { nv += B.nv; ni += B.ni; } const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), U = new Float32Array(nv * 2), C = new Uint8Array(nv * 4), M = new Uint8Array(nv * 4), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v = 0, q = 0; for (const B of L) { P.set(B.P.subarray(0, B.nv * 3), v * 3); N.set(B.N.subarray(0, B.nv * 4), v * 4); U.set(B.U.subarray(0, B.nv * 2), v * 2); C.set(B.C.subarray(0, B.nv * 4), v * 4); M.set(B.M.subarray(0, B.nv * 4), v * 4); for (let i = 0; i < B.ni; i++) I[q + i] = B.I[i] + v; v += B.nv; q += B.ni; }
    const g = new th.BufferGeometry(); g.setAttribute('position', new th.BufferAttribute(P, 3)); g.setAttribute('normal', new th.InterleavedBufferAttribute(new th.InterleavedBuffer(N, 4), 3, 0, true)); g.setAttribute('uv', new th.BufferAttribute(U, 2)); g.setAttribute('color', new th.BufferAttribute(C, 4, true)); g.setAttribute('mt', new th.BufferAttribute(M, 4)); if (niv) g.userData.niv = parTaille(P, I); g.setIndex(new th.BufferAttribute(I, 1)); return g; };
  /* range les triangles du plus grand au plus fin (par plus petite hauteur : 0,6 m, 0,3 m, 0,1 m) : de loin et dans les ombres, on ne dessine que le début de la liste ; rend les fins de chaque classe */
  const SEUILS = [0.6, 0.3, 0.1]; const parTaille = (P, I) => { const n = I.length / 3, k = new Uint8Array(n), nb = [0, 0, 0, 0]; for (let t = 0; t < n; t++) { const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], wx = vx - ux, wy = vy - uy, wz = vz - uz, h = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / Math.sqrt(Math.max(ux * ux + uy * uy + uz * uz, vx * vx + vy * vy + vz * vz, wx * wx + wy * wy + wz * wz, 1e-9)); nb[k[t] = h >= SEUILS[0] ? 0 : h >= SEUILS[1] ? 1 : h >= SEUILS[2] ? 2 : 3]++; }
    const o = [0, nb[0], nb[0] + nb[1], nb[0] + nb[1] + nb[2]], fin = [o[1] * 3, o[2] * 3, o[3] * 3, n * 3], A = I.slice(); for (let t = 0; t < n; t++) { const q = o[k[t]]++ * 3; I[q] = A[t * 3]; I[q + 1] = A[t * 3 + 1]; I[q + 2] = A[t * 3 + 2]; } return fin; };
  /* ombres d’un maillage ainsi rangé : cascades proches sans le très fin, cascades lointaines avec les grands triangles seulement */
  const ombreAvant = function (R, o, c, s, g) { const L = s.right - s.left; g.setDrawRange(0, g.userData.niv[L < 60 ? 2 : L < 200 ? 1 : 0]); }, ombreApres = function (R, o, c, s, g) { g.setDrawRange(0, g.userData.niv[this.userData.nv]); };
  W.niveau = (me, n) => { const g = me.geometry; if (!g || !g.userData.niv || me.userData.nv === n) return; me.userData.nv = n; g.setDrawRange(0, g.userData.niv[n]); };
  W.Tas = Tas;
  W.Batch = Batch;
  const KITS = {}, KDEF = {};
  W.defKit = (name, fn) => { KDEF[name] = fn; };
  W.kit = name => { if (KITS[name]) return KITS[name]; if (!KDEF[name]) throw new Error('élément inconnu : ' + name); const th = T(); const b = {}; const P = part => b[part] || (b[part] = new Batch()); KDEF[name](P); const res = {}; for (const part in b) { const L = []; for (const m in b[part].t) if (b[part].t[m].nv) L.push([m, Tas.fond([b[part].t[m]])]); for (const m in b[part].b) { const B = b[part].b[m]; if (!B.nv) continue; const g = new th.BufferGeometry(); g.setAttribute('position', new th.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new th.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new th.Float32BufferAttribute(B.u, 2)); g.setAttribute('color', new th.Float32BufferAttribute(B.c, 3)); g.setIndex(B.i); L.push([m, g]); } for (const [m, g] of L) res[L.length > 1 ? part + '.' + m : part] = { mat: m, geo: g }; } return KITS[name] = res; };
  W.warm = () => { };
})();
