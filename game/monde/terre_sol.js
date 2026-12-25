/* LE POULS DES NATIONS · terre : la matière du sol. Quatorze matières photographiées (Poly Haven, CC0) mélangées selon la pente, l’altitude, le climat et les
   masques peints hors ligne ; la hauteur de chaque photo décide laquelle dépasse (l’herbe entre les cailloux, la neige dans les creux). Parois en projection
   sur trois faces. Loin de l’œil, seules les teintes et les grandes photos restent.
   masque 3 (prés) : éclat, teinte, nappes de fleurs, couleur des fleurs · masque 1 : sous-bois, sécheresse, alluvions, ciel visible · masque 2 : chemins et bas-côtés, champs (0,5 = bord), fleurs, hauteur de l’herbe
   teintes : couleur de l’herbe de chaque région (racine de x × 2,6) et sécheresse
   MVT.solMat(u) → matériau ; MVT.sol = { couches, masques… } sert aussi à l’herbe et aux plantes */
(() => {
  'use strict';
  const T = window.THREE, W = window.MVW, MVT = window.MVT, { N, STEP, HALF } = W.T;
  /* nom, mètres par répétition, couleur moyenne de la photo, rugosité, paquet, couleur voulue (null : celle de la région) */
  const C = [['pre', 2.0, 0.3199, 0.236, 0.1062, 'sol_a', null], ['drue', 2.0, 0.0817, 0.0491, 0.0086, 'sol_a', null], ['seche', 2.0, 0.4255, 0.3041, 0.2019, 'sol_b', [0.36, 0.285, 0.125]], ['mousse', 3.0, 0.2946, 0.1789, 0.057, 'sol_a', [0.13, 0.115, 0.042]], ['feuilles', 1.26, 0.1981, 0.1183, 0.0459, 'sol_b', [0.275, 0.150, 0.056]], ['chemin', 2.0, 0.299, 0.2238, 0.1513, 'sol_a', [0.36, 0.265, 0.165]], ['labour', 1.3, 0.0791, 0.0623, 0.0414, 'sol_b', [0.125, 0.078, 0.044]], ['sable', 15.0, 0.2276, 0.174, 0.1098, 'sol_a', [0.72, 0.60, 0.425]], ['galets', 2.16, 0.2325, 0.1955, 0.1554, 'sol_b', [0.26, 0.235, 0.20]], ['alpe', 15.0, 0.0753, 0.0617, 0.0302, 'sol_b', [0.135, 0.145, 0.055]], ['roche', 2.7, 0.2326, 0.1455, 0.0839, 'sol_a', [0.30, 0.25, 0.20]], ['calcaire', 20.0, 0.2999, 0.2713, 0.2355, 'sol_a', [0.40, 0.375, 0.345]], ['falaise', 12.66, 0.5451, 0.389, 0.28, 'sol_b', [0.60, 0.465, 0.335]], ['neige', 2.0, 0.3789, 0.3784, 0.3885, 'sol_b', [0.845, 0.865, 0.90]]];
  /* part de la couleur propre de la photo (le reste ne garde que son clair-obscur) */
  const CHROMA = [0.5, 0.18, 0.5, 0.75, 1, 0.8, 0.5, 0.6, 1, 0.45, 0.8, 0.8, 0.9, 0.2];
  const I = Object.fromEntries(C.map((c, i) => [c[0], i])), K = C.length;
  /* cultures : une case de 8 m par point, débordant de 24 m autour de chaque champ ; lue par les sommets pour teinter les champs au loin */
  const cultures = () => { const M = 448, d = new Uint8Array(M * M), t = new T.DataTexture(d, M, M, T.RedIntegerFormat, T.UnsignedByteType); t.internalFormat = 'R8UI'; t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.unpackAlignment = 1; t.needsUpdate = true; MVA.json('terre/vivant', 'champs').then(L => { for (const [x, z, hw, hd, an, ty] of L) { const c = Math.cos(an), s = Math.sin(an), R = Math.hypot(hw, hd) + 26; for (let j = Math.max(0, Math.floor((z - R + HALF) / 8)); j <= Math.min(M - 1, (z + R + HALF) / 8); j++) for (let i = Math.max(0, Math.floor((x - R + HALF) / 8)); i <= Math.min(M - 1, (x + R + HALF) / 8); i++) { const dx = i * 8 + 4 - HALF - x, dz = j * 8 + 4 - HALF - z, u = Math.abs(dx * c + dz * s) - hw, w = Math.abs(-dx * s + dz * c) - hd, e = Math.max(u, w); if (e < 24 && (e < 1 || !d[j * M + i])) d[j * M + i] = ty + 1; } } t.needsUpdate = true; }).catch(() => { }); return t; };
  MVT.CULTURES = [[0.46, 0.345, 0.13], [0.30, 0.31, 0.10], [0.62, 0.50, 0.045], [0.23, 0.165, 0.36], [0.44, 0.33, 0.035], [0.135, 0.17, 0.045], [0.125, 0.078, 0.044]]; /* blé, orge, colza, lavande, tournesol, vigne, labour */
  const sol = MVT.sol = { C, I, u: null, demarre() { if (sol.u) return sol.u; const q = window.MVR ? MVR.q : 3; const tb = MVT.tableau({ nom: 'sol', n: window.MVR && MVR.cote ? MVR.cote(1024) : 512, mode: 'sol', pieces: C.map(c => [c[5], c[0]]), prio: 5 }); const pret = { value: tb.pret }; MVA.charge('terre/masques', 9); MVA.charge('terre/sol_a', 7); MVA.charge('terre/sol_b', 6);
    return sol.u = { uSolC: tb.c, uSolN: tb.n, uSolR: tb.r, uPret: pret, uCouche: { value: C.map(c => new T.Vector2(1 / c[1], CHROMA[I[c[0]]])) }, uMoy: { value: C.map(c => new T.Vector3(c[2], c[3], c[4])) }, uCible: { value: C.map(c => c[6] ? new T.Vector3(...c[6]) : new T.Vector3(0.1, 0.17, 0.04)) }, uMasq: MVT.mosaiques('masques', ['m1', 'm2', 'm3'], 897, [[0, 60, 0, 240], [0, 0, 0, 90], [128, 128, 0, 0]]), uTeinte: MVT.mosaique('masques', 'te', 256, { fond: [128, 168, 80, 90] }), uBruit: W.couches.u.uBruit, uCult: { value: cultures() } }; } };
  /* lecture des masques et de la normale, partagée par le sol, l’herbe et les plantes */
  MVT.GLSL_SOL = `uniform sampler2D uTeinte; uniform highp sampler2DArray uMasq;
vec2 mvUvG(vec2 xz){ return (xz + ${HALF}.) / ${STEP}.; }
vec4 mvM(vec2 xz, float k){ return textureLod(uMasq, vec3((mvUvG(xz) * .5 + .5) / 897., k), 0.); }
vec4 mvM1(vec2 xz){ return mvM(xz, 0.); }
vec4 mvM2(vec2 xz){ return mvM(xz, 1.); }
vec4 mvM3(vec2 xz){ return mvM(xz, 2.); }
vec4 mvTe(vec2 xz){ vec4 t = textureLod(uTeinte, (mvUvG(xz) + .5) / ${N}., 0.); return vec4(t.rgb * t.rgb / 2.6, t.a); }
/* chaque pré a son vert : éclat (m.r), du vert profond au vert doré (m.g) */
vec3 mvPre(vec3 h, vec4 m){ float e = (m.r - .5) * 2., t = (m.g - .5) * 2.; h *= 1. + e * .36; return h * (t < 0. ? mix(vec3(1.), vec3(.74, 1.02, .82), -t) : mix(vec3(1.), vec3(1.30, 1.12, .76), t)); }
float mvSeche(float sec, float g1, float g2, vec4 m){ return clamp(sec * 1.15 - .40 + g2 * .95 + g1 * .45 + (m.g - .5) * .30, 0., 1.); }
/* couleur des nappes de fleurs : jaune, blanc, rouge, mauve */
vec3 mvFleur(float a){ a *= 3.; const vec3 J = vec3(.78, .56, .03), B = vec3(.74, .67, .53), R = vec3(.66, .065, .030), M = vec3(.40, .185, .58); return a < 1. ? mix(J, B, a) : a < 2. ? mix(B, R, a - 1.) : mix(R, M, a - 2.); }
`;
  MVT.solMat = u => { const q = window.MVR ? MVR.q : 3, FIN = q >= 2, m = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, metalness: 0 }); Object.assign(u, sol.demarre()); u.uAut = { value: new T.Vector4(W.cities.cendre.x, W.cities.cendre.z, W.cities.forge.x, W.cities.forge.z) }; m.name = 'sol'; m.defines = Object.assign(m.defines || {}, { SOL_FIN: FIN ? 1 : 0 });
    m.onBeforeCompile = s => { s.vertexShader = `uniform highp usampler2D uCult; varying vec4 vCult; const vec3 mvCu[8] = vec3[8](vec3(0.),${MVT.CULTURES.map(c => `vec3(${c.map(x => x.toFixed(3)).join(',')})`).join(',')});\n` + s.vertexShader.replace('vSol = transformed;', 'vSol = transformed; { int c = int(texelFetch(uCult, clamp(ivec2((transformed.xz + ' + HALF + '.) / 8.), ivec2(0), ivec2(447)), 0).r); vCult = vec4(mvCu[c], c > 0 && c < 7 ? 1. : 0.); }'); s.fragmentShader = `varying vec4 vCult; varying vec3 vSol; uniform vec3 uOeil; uniform sampler2D uNorm, uBruit; precision highp sampler2DArray; uniform sampler2DArray uSolC, uSolN, uSolR; uniform float uPret[${K}]; uniform vec2 uCouche[${K}]; uniform vec3 uMoy[${K}], uCible[${K}];
${MVT.GLSL_SOL}
struct Mat { vec3 c; float r; vec3 d; float o; float h; }; /* couleur, rugosité, écart de normale (monde), occlusion, hauteur */
vec2 gX, gZ; float gD; /* dérivées et distance à l’œil */
vec3 rel(int i, vec3 c) { const vec3 L = vec3(.25, .65, .10); return clamp(mix(vec3(dot(c, L) / dot(uMoy[i], L)), c / uMoy[i], uCouche[i].y), 0., 3.); }
/* une couche projetée : p = coordonnées en mètres, ax/ay = directions du monde vers la droite et le haut de la photo */
Mat lis(int i, vec2 p, vec2 px, vec2 py, vec3 cible, vec3 ax, vec3 ay, float gros) {
  float k = uCouche[i].x / gros; vec3 q = vec3(p * k, float(i)); vec4 c = textureGrad(uSolC, q, px * k, py * k); Mat m; m.c = rel(i, c.rgb); m.r = c.a; m.d = vec3(0.); m.o = 1.; m.h = .5;
  #if SOL_FIN == 1
  /* seconde lecture, plus grande et tournée : casse les répétitions avec la distance */
  float s = smoothstep(9., 70., gD) * .8; { vec2 p2 = mat2(.8, .6, -.6, .8) * p; vec2 a = mat2(.8, .6, -.6, .8) * px, b = mat2(.8, .6, -.6, .8) * py; float k2 = k * .173; vec4 c2 = textureGrad(uSolC, vec3(p2 * k2 + .37, float(i)), a * k2, b * k2); m.c = mix(m.c, rel(i, c2.rgb), s); m.r = mix(m.r, c2.a, s); }
  if (gD < 260.) { vec2 n = textureGrad(uSolN, q, px * k, py * k).xy * 2. - 1.; m.d = (ax * n.x + ay * n.y) * (1. - smoothstep(120., 260., gD)); vec2 r = textureGrad(uSolR, q, px * k, py * k).xy; m.o = r.x; m.h = r.y; }
  #endif
  float pr = uPret[i]; m.c = mix(vec3(1.), m.c, pr) * cible; m.r = mix(.9, m.r, pr); m.d *= pr; m.o = mix(1., m.o, pr); m.h = mix(.5, m.h, pr); return m; }
Mat plat(int i, vec3 cible) { return lis(i, vSol.xz, gX.xy, gZ.xy, cible, vec3(1., 0., 0.), vec3(0., 0., -1.), 1.); }
/* paroi : deux faces verticales et le dessus */
Mat paroi(int i, vec3 cible, vec3 n, float gros) { vec3 w = abs(n); w = w * w * w; w = max(w - .05, 0.); w /= w.x + w.y + w.z; vec3 dx = dFdx(vSol), dy = dFdy(vSol); Mat a; a.c = vec3(0.); a.r = a.o = a.h = 0.; a.d = vec3(0.);
  if (w.x > .02) { Mat m = lis(i, vec2(vSol.z, -vSol.y), vec2(dx.z, -dx.y), vec2(dy.z, -dy.y), cible, vec3(0., 0., 1.), vec3(0., 1., 0.), gros); a.c += m.c * w.x; a.r += m.r * w.x; a.o += m.o * w.x; a.h += m.h * w.x; a.d += m.d * w.x; }
  if (w.z > .02) { Mat m = lis(i, vec2(vSol.x, -vSol.y), vec2(dx.x, -dx.y), vec2(dy.x, -dy.y), cible, vec3(1., 0., 0.), vec3(0., 1., 0.), gros); a.c += m.c * w.z; a.r += m.r * w.z; a.o += m.o * w.z; a.h += m.h * w.z; a.d += m.d * w.z; }
  if (w.y > .02) { Mat m = lis(i, vSol.xz, dx.xz, dy.xz, cible, vec3(1., 0., 0.), vec3(0., 0., -1.), gros); a.c += m.c * w.y; a.r += m.r * w.y; a.o += m.o * w.y; a.h += m.h * w.y; a.d += m.d * w.y; }
  float t = max(w.x * float(w.x > .02) + w.y * float(w.y > .02) + w.z * float(w.z > .02), .01); a.c /= t; a.r /= t; a.o /= t; a.h /= t; a.d /= t; return a; }
/* pose la couche b sur a : p = quantité voulue ; la plus haute des deux photos l’emporte dans la zone de mélange */
void pose(inout Mat a, Mat b, float p) { float k = clamp((p * 1.5 - .25) + (b.h - a.h) * .9 * (1. - abs(p * 2. - 1.)), 0., 1.); k = mix(p, smoothstep(.18, .82, k), 1. - smoothstep(60., 220., gD)); a.c = mix(a.c, b.c, k); a.r = mix(a.r, b.r, k); a.d = mix(a.d, b.d, k); a.o = mix(a.o, b.o, k); a.h = mix(a.h, b.h, k); }
/* forêts d’automne : Cendre et Forgédon */
uniform vec4 uAut; float mvPresDe(vec2 p, vec2 c){ p -= c; return exp(-dot(p, p) / 3.0e5); }
vec3 gN; float gAO, mvNeige = 0.;
` + s.fragmentShader.replace('#include <map_fragment>', `
  gX = dFdx(vSol.xz); gZ = dFdy(vSol.xz); gD = distance(vSol, uOeil); vec2 uvN = (mvUvG(vSol.xz) + .5) / ${N}.; vec2 qn = texture2D(uNorm, uvN).xy; vec3 nT = vec3(qn.x, sqrt(max(.01, 1. - dot(qn, qn))), qn.y); float pente = length(qn) / nT.y, alt = vSol.y;
  vec2 uvM = (mvUvG(vSol.xz) * .5 + .5) / 897.; vec4 m1 = texture(uMasq, vec3(uvM, 0.)), m2 = texture(uMasq, vec3(uvM, 1.)), m3 = texture(uMasq, vec3(uvM, 2.)), te = texture2D(uTeinte, uvN); vec3 herbe = mvPre(te.rgb * te.rgb / 2.6, m3); float sec = te.a;
  vec4 b1 = texture2D(uBruit, vSol.xz / 233.), b2 = texture2D(uBruit, vSol.xz / 41.), b3 = texture2D(uBruit, vSol.xz / 9.3); float g1 = b1.r - .5, g2 = b2.g - .5, g3 = b3.r - .5;
  /* prairie : trois herbes, teinte de la région, grandes nappes claires et sombres */
  float seche = mvSeche(m1.g, g1, g2, m3), drue = clamp(.5 - g2 * 2.2 - g1 * 1.2 - seche * .6, 0., 1.); vec3 ha = herbe * mix(1.18, .86, smoothstep(-.2, .2, g1 + g2 * .5)), hs = mix(vec3(.40, .325, .130), herbe * 1.25, .46);
  Mat S = plat(${I.pre}, ha); if (gD < 240.) { if (drue > .02) pose(S, plat(${I.drue}, ha * .80), drue * .8); if (seche > .02) pose(S, plat(${I.seche}, hs), seche * .8); } else S.c = mix(S.c, mix(ha * .84, hs, seche), .55);
  /* nappes de fleurs : de loin, leur couleur couvre le pré ; de près, les vraies fleurs (terre_herbe.js) */
  { float fl = m3.b; if (fl > .03) { float n1 = texture2D(uBruit, vSol.xz / 17.).g - .5, co = smoothstep(.22, .78, fl + n1 * 1.0 + g3 * .55) * mix(.14, .66, smoothstep(30., 150., gD)) * (1. - .42 * (1. - smoothstep(.04, .17, abs(m3.a - .333)))); /* les pâquerettes ne font qu’éclaircir le pré */ S.c = mix(S.c, mvFleur(m3.a) * (.82 + .5 * dot(S.c, vec3(.4, 1.4, .3))), co); } }
  float haut = smoothstep(105., 180., alt + g1 * 60.); if (haut > .02) pose(S, plat(${I.alpe}, mix(vec3(.135, .150, .055), herbe, .50)), haut * .8);
  /* sous-bois : mousse et brindilles, feuilles d’automne, ou herbe sèche et aiguilles sous les pins du sud */
  float bois = smoothstep(.22, .62, m1.r + g3 * .35 + g2 * .3); if (bois > .02) { float pin = smoothstep(.58, .76, sec + g2 * .12), aut = smoothstep(.36, .58, max(mvPresDe(vSol.xz, uAut.xy), mvPresDe(vSol.xz, uAut.zw)) + g2 * .25) * (1. - pin); Mat b = plat(${I.mousse}, mix(uCible[${I.mousse}], herbe * .8, .3)); if (pin > .05) pose(b, plat(${I.seche}, vec3(.335, .262, .128) * (1. + g2 * .5)), pin * .82); if (aut > .05) pose(b, plat(${I.feuilles}, uCible[${I.feuilles}]), clamp(aut * .80 + g3 * .9 + g2 * .8, 0., 1.)); pose(S, b, bois * .92); }
  /* champs labourés, alluvions */
  float champ = smoothstep(.49, .53, m2.g + g3 * .02); if (champ > .01) { float lo = vCult.a * smoothstep(46., 92., gD); pose(S, plat(${I.labour}, mix(uCible[${I.labour}], vCult.rgb / max(vCult.a, .01), lo) * (1. + g2 * .5)), champ); }
  float allu = smoothstep(.42, .80, m1.b + g3 * .4) * step(alt, 260.); if (allu > .02) pose(S, plat(${I.galets}, uCible[${I.galets}]), allu * .9);
  /* roche : elle sort où la pente se redresse ; calcaire gris en altitude, falaise blonde sur la mer */
  float rd = 1. - smoothstep(75., 165., alt + g2 * 30.), roc = smoothstep(.60, 1.02, pente + g2 * .5 + g3 * .22 + haut * .12) ; if (roc > .01) { vec3 cr = mix(uCible[${I.calcaire}] * (1. + g1 * .35), mix(uCible[${I.roche}], uCible[${I.calcaire}], .18) * .66, rd * .92);
    #if SOL_FIN == 1
    Mat r = paroi(${I.calcaire}, cr, nT, 1.); float cote = smoothstep(.02, .3, uPret[${I.falaise}]) * smoothstep(1250., 1330., length(vSol.xz)) * (1. - smoothstep(70., 110., alt)) * step(vSol.x * .35 - vSol.z * .2, 900.); if (cote > .02) { Mat fa = paroi(${I.falaise}, uCible[${I.falaise}] * (1. + g2 * .3), nT, 1.); r.c = mix(r.c, fa.c, cote); r.r = mix(r.r, fa.r, cote); r.d = mix(r.d, fa.d, cote); r.o = mix(r.o, fa.o, cote); r.h = mix(r.h, fa.h, cote); }
    if (gD < 90.) { /* de près : grain de la pierre et fissures fines */ Mat p = paroi(${I.roche}, vec3(1.), nT, 1.); float k = 1. - smoothstep(35., 90., gD); r.c *= mix(vec3(1.), clamp(pow(max(p.c, .02), vec3(1.35)), .28, 2.1), k * .85); r.d += p.d * k * 1.5; r.o *= mix(1., p.o, k); r.h = mix(r.h, p.h, k * .6);
      if (gD < 42.) { Mat f = paroi(${I.calcaire}, vec3(1.), nT, .16); float k2 = 1. - smoothstep(16., 42., gD), l = clamp(pow(max(dot(f.c, vec3(.3, .5, .2)), .05), 1.5), .38, 1.7); r.c *= mix(1., l, k2 * .75); r.d += f.d * k2 * 1.5; r.o *= mix(1., f.o, k2); } }
    /* mousse et herbe sur les replats de la roche */ float mou = smoothstep(.55, .85, nT.y + g3 * .3) * (1. - haut) * (1. - sec * .7); r.c = mix(r.c, mix(herbe * .75, herbe * vec3(.50, .44, .46), rd), mou * mix(.55, .86, rd)); /* en plaine : mousse sombre, pas de plaques pâles */
    #else
    Mat r = plat(${I.calcaire}, cr); { float mou = smoothstep(.55, .85, nT.y + g3 * .3) * (1. - haut) * (1. - sec * .7); r.c = mix(r.c, mix(herbe * .75, herbe * vec3(.50, .44, .46), rd), mou * mix(.55, .86, rd)); }
    #endif
    pose(S, r, roc); }
  /* plages et fonds */
  float nv = 1. - smoothstep(330., 346., 0.); float sab = 1. - smoothstep(1.15, 2.5, alt + g2 * 1.5 + g3 * .5); sab *= 1. - smoothstep(.7, 1.1, pente); sab *= 1. - smoothstep(.05, .20, m2.a) * step(.55, alt); if (sab > .01) { vec3 cs = uCible[${I.sable}] * (1. + g1 * .3 + g2 * .16); Mat sb = plat(${I.sable}, cs); pose(S, sb, sab); if (alt < -1.) S.c = mix(S.c, vec3(.46, .42, .30), smoothstep(-1., -9., alt)); }
  /* chemins, bas-côtés */
  float ch = smoothstep(.72, .93, m2.r + g3 * .18 + g2 * .08) * step(.5, alt); if (ch > .01) pose(S, plat(${I.chemin}, uCible[${I.chemin}] * (1. + g2 * .25)), ch);
  /* neige : au-dessus de ~210 m ; le vent pèle les arêtes (ciel grand ouvert) et les parois, les couloirs la gardent */
  float na = alt + g1 * 80. + g2 * 30.; float ng = smoothstep(176., 236., na) * (1. - smoothstep(.84, 1.30, pente + g3 * .20 + g2 * .12 + (m1.a - .885) * 3.4 - smoothstep(205., 300., na) * .42)); if (ng > .01) { pose(S, plat(${I.neige}, uCible[${I.neige}] * (1. + g2 * .10)), ng); mvNeige = ng; }
  /* rives mouillées */
  float mou = (1. - smoothstep(.12, .62, alt + g3 * .25)) * step(-20., alt); S.c *= mix(1., .58, mou * step(-.2, alt + 1.)); S.r = mix(S.r, .22, mou);
  diffuseColor.rgb = clamp(S.c, .008, .86); gN = normalize(nT + S.d * 1.05); gAO = S.o * mix(.35, 1., m1.a);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(S.r, .06, 1.);').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n nonPerturbedNormal = normalize((viewMatrix * vec4(nT, 0.)).xyz);').replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(gN, 0.)).xyz);')
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO * gAO; /* neige : éclat franc au soleil, ombres bleues */ reflectedLight.directDiffuse *= mix(vec3(1.), vec3(1.10, 1.13, 1.18), mvNeige); reflectedLight.indirectDiffuse *= mix(vec3(1.), vec3(1.02, 1.16, 1.42), mvNeige);'); }; m.customProgramCacheKey = () => 'terre-sol' + (FIN ? 1 : 0); return m; };
})();
