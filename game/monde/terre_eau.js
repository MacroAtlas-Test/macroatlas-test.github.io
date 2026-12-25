/* LE POULS DES NATIONS · terre : l’eau. Un seul plan à y = 0 pour la mer, le lagon, le lac de Bourselac et le canal ; les rivières, les ruisseaux du plateau et
   l’étang sont des rubans posés à leur niveau ; les cascades sont des nappes qui tombent vraiment (vitesse, déchirure, embruns, arc-en-ciel).
   Couleur : lumière absorbée selon l’épaisseur d’eau traversée (image des opaques et distances de « rendu »), fond déformé par les rides, caustiques,
   reflets du ciel et des rives (marche dans l’image), écume au bord, autour des obstacles et dans les rapides. Repli sans image : transparence simple.
   MVT.eau = { u, mat(genre) } — genres 'mer', 'flux' (rubans), 'bassin' (fontaines des villes) · W.chutes, W.etangs · poolMat() des villes est remplacé ici. */
(() => {
  'use strict';
  const W = window.MVW, T = window.THREE, MVT = window.MVT, PI = Math.PI, q = window.MVR ? MVR.q : 0, D0 = window.MVT_PLAN;
  W.chutes = D0.chutes || []; { const e = (D0.lieux || []).find(l => l.id === 'etang'); W.etangs = e ? [{ x: e.x, z: e.z, r: 23, y: e.e - 0.22 }] : []; for (const p of D0.abords || []) if (p[1] === 'mare') W.etangs.push({ x: p[2], z: p[3], r: Math.min(p[5], p[6]) * 0.62, y: p[7] - 0.20 }); /* mares autour des villes */ }
  /* niveau de l’eau : ajoute les étangs à la version de carte.js */
  const eauY = W.eauY; W.eauY = (x, z) => { for (const e of W.etangs) if (Math.abs(x - e.x) < e.r * 1.3 && Math.abs(z - e.z) < e.r && W.gridH(x, z) < e.y) return e.y; return eauY(x, z); };
  const E = MVT.eau = { u: null };
  const uniformes = () => E.u || (E.u = { uVag: MVT.mosaique('eau', 'vagues', 512, { fond: [128, 128, 128, 40] }), uHaut: { value: MVT.haut }, uImg: window.MVR ? MVR.u.imageOpaque : { value: null }, uPro: window.MVR ? MVR.u.profondeur : { value: null }, uTaille: window.MVR ? MVR.u.taille : { value: new T.Vector4(1, 1, 1, 1) }, uProj: { value: new T.Matrix4() }, uT: window.MVR ? MVR.u.temps : { value: 0 }, uSoleil: window.MVR ? MVR.u.soleil : { value: new T.Vector3(0.4, 0.8, 0.4) }, uSoleilC: window.MVR ? MVR.u.soleilC : { value: new T.Color('#fff4de') }, uPluie: window.MVR ? MVR.u.pluie : { value: 0 } });
  /* la texture de vagues se répète : la mosaïque la donne sans répétition */
  const repete = u => { u.pret.then(() => { const t = u.value; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true; }); };
  /* houle : direction, 2π / longueur, hauteur ; partagée par les sommets et les pixels */
  const HOULE = [[1, 0.28, 46, 0.26], [0.86, -0.5, 29, 0.19], [0.62, 0.78, 17.3, 0.11], [0.98, -0.12, 10.1, 0.06], [0.3, -0.95, 6.3, 0.035]].map(([x, z, l, a]) => { const n = Math.hypot(x, z); return [x / n, z / n, 2 * PI / l, a]; });
  const COMMUN = `
const vec4 HO[5] = vec4[5](${HOULE.map(h => `vec4(${h.map(x => x.toFixed(5)).join(',')})`).join(',')});
float mvExpo(vec2 xz){ return smoothstep(1130., 1290., length(xz)); }
/* hauteur (x), pente (yz) et crête (w) de la houle ; port : distance de fondu en longueurs d’onde */
vec4 mvHoule(vec2 xz, float t, float D, float port){ vec4 r = vec4(0.); for (int i = 0; i < 5; i++) { vec4 h = HO[i]; float w = 1. - smoothstep(port * .45, port, D * h.z * .159); if (w <= 0.) continue; float ph = h.z * dot(h.xy, xz) - sqrt(9.81 * h.z) * t * .8 + float(i) * 1.7, s = sin(ph), e = exp((s - 1.) * .8); r.x += h.w * w * (e * 2. - 1.05); r.yz += h.xy * (h.w * h.z * w * e * cos(ph) * 1.6); r.w += h.w * w * e; } return r; }
`;
  const SOMMET = g => `${MVT.GLSL}${COMMUN}
uniform float uT; varying vec3 vP; varying float vZ; varying vec4 vFlux; varying float vAmp;
${g === 'flux' ? 'attribute vec4 aFlux;' : ''}
void main(){ ${g === 'mer' ? `vec2 o = floor(cameraPosition.xz / 2.) * 2.; vec3 P = vec3(position.x + o.x, 0., position.z + o.y); float D = distance(P.xz, cameraPosition.xz); vAmp = 0.; vFlux = vec4(0.);
  if (D < 1500.) { float pv = -mvSol(P.xz); vAmp = smoothstep(1.6, 13., pv) * mvExpo(P.xz); if (max(abs(P.x), abs(P.z)) > 1790.) vAmp = 1.; } else vAmp = mvExpo(P.xz);
  if (vAmp > .01) P.y += mvHoule(P.xz, uT, D, 6.).x * vAmp;` : `vec3 P = (modelMatrix * vec4(position, 1.)).xyz; vAmp = 0.; vFlux = ${g === 'flux' ? 'aFlux' : 'vec4(0.)'};`}
  vP = P; vec4 m = viewMatrix * vec4(P, 1.); vZ = -m.z; gl_Position = projectionMatrix * m;
  /* la mer va jusqu’à l’horizon, bien au-delà du plan lointain de la caméra */
  #ifdef USE_REVERSED_DEPTH_BUFFER
  gl_Position.z = max(gl_Position.z, 0.);
  #else
  gl_Position.z = min(gl_Position.z, gl_Position.w * .999999);
  #endif
}`;
  const PAS = [0, 0, 0, 15, 22][q];
  const PIXEL = g => `precision highp float; precision highp sampler2D;
${MVT.GLSL}${COMMUN}
uniform sampler2D uVag, uImg, uPro; uniform vec4 uTaille; uniform mat4 uProj; uniform float uT, uRefr, uPluie; uniform vec3 uSoleil, uSoleilC; varying vec3 vP; varying float vZ; varying vec4 vFlux; varying float vAmp;
#include <mv_brume>
#include <mv_ombre>
float lisZ(vec2 uv){ return texture(uPro, uv).r; }
vec2 lisN(vec2 p){ return texture(uVag, p).xy * 2. - 1.; }
float ggx(vec3 N, vec3 V, vec3 L, float a){ vec3 H = normalize(V + L); float nh = max(dot(N, H), 0.), nl = max(dot(N, L), 0.), nv = max(dot(N, V), 1e-3), a2 = a * a, d = nh * nh * (a2 - 1.) + 1., k = a * .5; return min(a2 / (3.14159 * d * d) / (4. * (nl * (1. - k) + k) * (nv * (1. - k) + k)) * nl, 90.); }
#if ${PAS} > 0
/* reflet des rives : on suit le rayon dans l’image des opaques */
vec4 reflet(vec3 P, vec3 R, float br){ vec4 cand = vec4(0.); /* passage derrière un feuillage : gardé en réserve, sinon le ciel perce en grains blancs */ vec3 p0 = (viewMatrix * vec4(P, 1.)).xyz, d = (viewMatrix * vec4(R, 0.)).xyz; float s = 0., av = 0., pas = .5 + vZ * .035; vec2 k = uTaille.xy * uTaille.zw;
  for (int i = 0; i < ${PAS}; i++) { av = s; s += pas * (.75 + .5 * br); pas *= ${q >= 4 ? '1.33' : '1.5'}; vec3 p = p0 + d * s; if (p.z > -.1) break; vec4 c = uProj * vec4(p, 1.); vec2 uv = c.xy / c.w * .5 + .5; if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) break; float z = lisZ(uv * k);
    if (-p.z > z) { float lo = av, hi = s; for (int j = 0; j < 5; j++) { float m = .5 * (lo + hi); vec3 w = p0 + d * m; vec4 e = uProj * vec4(w, 1.); uv = e.xy / e.w * .5 + .5; z = lisZ(uv * k); if (-w.z > z) hi = m; else lo = m; } float ec = -(p0.z + d.z * hi) - z; vec2 b = smoothstep(vec2(0.), vec2(.09), uv) * smoothstep(vec2(0.), vec2(.09), 1. - uv); if (ec > max(1.5, .035 * z + (s - av) * .12)) { if (cand.a <= 0. && z > 7.) cand = vec4(min(texture(uImg, uv * k).rgb, vec3(12.)), b.x * b.y * .85); continue; } return vec4(min(texture(uImg, uv * k).rgb, vec3(12.)), b.x * b.y); } }
  return cand; }
#endif
void main(){ vec3 V = cameraPosition - vP; float D = length(V); V /= D; vec2 q = vP.xz; float hs = mvSol(q), pv = vP.y - hs;
  ${g === 'mer' ? 'if (pv < -.6 && max(abs(q.x), abs(q.y)) < 1790.) discard; if (max(abs(q.x), abs(q.y)) > 1788.) pv = 80.;' : g === 'flux' ? 'if (vP.y < .05 || pv < -.4) discard;' : 'pv = .5;'}
  float expo = ${g === 'mer' ? 'mvExpo(q)' : '0.'}, t = uT;
  /* rides : trois échelles qui dérivent ; risées ; rivières : le motif suit le courant (deux phases) */
  vec2 n; float ec0 = 0.;
  ${g === 'flux' ? `vec2 fl = vFlux.xy * vFlux.z; float v = vFlux.z, p0 = fract(t * .42), p1 = fract(t * .42 + .5), w0 = abs(1. - 2. * p0); vec2 qa = q - fl * (p0 - .5) * 2.38, qb = q - fl * (p1 - .5) * 2.38 + 3.7; n = mix(lisN(qa * .27), lisN(qb * .27), w0) * (.30 + .40 * smoothstep(.4, 3., v)) + mix(lisN(qa.yx * .093), lisN(qb.yx * .093), w0) * (.26 + .4 * vFlux.w); n += lisN(q * .11 + t * vec2(.017, .012)) * .14;`
      : g === 'mer' ? `float risee = .55 + .75 * smoothstep(.35, .7, texture(uVag, q * .0021 + t * vec2(.0016, .0009)).b); n = lisN(q * .131 + t * vec2(.031, .017)) * .30 + lisN(q.yx * .047 - t * vec2(.012, .015)) * .34 + lisN(q * .0137 + t * vec2(.0052, -.0031)) * .26; n *= risee * mix(.62, 1.15, expo); { float loin = smoothstep(120., 900., D); n = mix(n, (lisN(q * .0041 + t * vec2(.002, .001)) + lisN(q.yx * .0017 - t * .0009)) * .16, loin * .8); }`
        : `n = lisN(q * .43 + t * vec2(.06, .037)) * .34 + lisN(q.yx * .19 - t * vec2(.035, .05)) * .36;`}
  if (uPluie > .02 && D < 60.) { for (int i = 0; i < 2; i++) { vec2 g = q * (i == 0 ? 2.3 : 3.1) + float(i) * 7.3, c = floor(g), f = fract(g) - .5; float h = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5), a = fract(t * 1.3 + h), l = length(f - (vec2(h, fract(h * 7.7)) - .5) * .5); n += normalize(f + 1e-4) * sin((l - a * .45) * 46.) * exp(-abs(l - a * .45) * 22.) * (1. - a) * uPluie * .9 * (1. - D / 60.); } }
  ${g === 'mer' ? 'vec4 ho = vec4(0.); if (vAmp > .01) { ho = mvHoule(q, t, D, 190.) * vAmp; n += ho.yz * -1.; }' : 'vec4 ho = vec4(0.);'}
  vec3 N = normalize(vec3(n.x * .55, 1., n.y * .55)); if (dot(N, V) < .02) N = normalize(N + V * (.02 - dot(N, V)) * 1.2);
  #ifdef MV_CADRE
  vec3 S = mvSoleil.xyz, Sc = mvSoleilC.rgb; float om = mvOmbre(vP + vec3(0., .05, 0.), vec3(0., 1., 0.)) * mvNuages(vP) * mvRelief(vP); vec3 am = (mvCiel(vec3(0., 1., 0.)) * .55 + mvCiel(normalize(vec3(-V.x, .3, -V.z))) * .45) * mvAmb.rgb;
  #else
  vec3 S = normalize(uSoleil), Sc = uSoleilC * .8; float om = 1.; vec3 am = vec3(.15, .22, .30);
  #endif
  if (S.y < 0.) Sc = vec3(0.); vec3 lum = Sc * om * max(S.y, 0.) * .318 + am; /* éclairement reçu par une surface blanche horizontale */
  /* ---- fond vu à travers l’eau ---- */
  vec2 uv = gl_FragCoord.xy * uTaille.zw; float ep = 1e3, pf = max(pv, 0.); vec3 fond = vec3(0.); float bord = smoothstep(.0, .07, pv);
  if (uRefr > .5) { float z0 = lisZ(uv); if (z0 > 11000.) z0 = 1e6; /* rien derrière : eau sans fond jusqu’à l’horizon */ float e0 = max(0., z0 - vZ); vec2 dec = (viewMatrix * vec4(N.x, 0., N.z, 0.)).xy * vec2(1., 1.) * min(e0, 2.5) * .34 / max(vZ, 1.2); vec2 u2 = clamp(uv + dec * vec2(uTaille.w / uTaille.z * uTaille.z / uTaille.w, 1.), uTaille.zw, uTaille.xy * uTaille.zw - uTaille.zw); float z1 = lisZ(u2); if (z1 > 11000.) z1 = 1e6; if (z1 < vZ + .02) { u2 = uv; z1 = z0; } fond = texture(uImg, u2).rgb; ep = max(0., z1 - vZ) * D / max(vZ, .01); pf = min(ep * V.y, ${g === 'bassin' ? '2.' : '90.'});
    /* lignes de rive nettes, même contre un bateau ou un pieu */ float pc = max(0., (z0 - vZ)) * D / max(vZ, .01) * max(V.y, .12); bord = smoothstep(0., .05, pc); pv = min(pv, mix(pc * 1.6, pv, smoothstep(.0, .6, abs(pc - pv) - .25) * step(pv, pc)));
    vec3 Pf = vP - V * ep; float prof = vP.y - Pf.y; if (D < 170. && prof < 9.) { vec2 k = Pf.xz + S.xz / max(S.y, .25) * prof * .6; float a = texture(uVag, k * .135 + t * vec2(.021, .013)).a, b = texture(uVag, k.yx * .102 - t * vec2(.017, .022)).a; float ca = min(a, b) * 1.9 + a * b * 2.6; fond *= 1. + (ca - .42) * om * smoothstep(.02, .45, prof) * exp(-prof * .28) * smoothstep(.05, .5, S.y) * (1. - smoothstep(70., 170., D)) * 1.15; } }
  else ep = pf / max(V.y, .18);
  /* absorption et diffusion : lagon turquoise, large bleu profond, rivières vertes et claires */
  ${g === 'mer' ? `float large = smoothstep(3.5, 26., pv) * mix(.35, 1., expo); vec3 ab = mix(vec3(.300, .046, .034), vec3(.40, .085, .052), large), di = mix(vec3(.010, .245, .285), vec3(.004, .062, .125), large); float kd = mix(.105, .20, large);`
      : g === 'flux' ? 'float loinF = smoothstep(40., 170., D); vec3 ab = vec3(.42, .105, .125), di = mix(vec3(.018, .115, .098), vec3(.010, .175, .205), loinF); float kd = .19;' : 'vec3 ab = vec3(.42, .07, .05), di = vec3(.02, .26, .30); float kd = .30;'}
  float ch = min(ep, 140.) * .62 + pf * .5; ${g === 'flux' ? '/* de loin, on voit la couleur de l’eau, pas chaque galet */ ch = ch * (1. + 5. * loinF) + 2.2 * loinF * bord;' : ''} vec3 Tr = exp(-ab * ch); vec3 corps = di * lum * (1. - exp(-kd * ch)); ${g === 'mer' ? 'corps += di * vec3(.5, 1.1, .9) * Sc * om * pow(max(dot(-V, S), 0.), 3.) * max(ho.w, 0.) * .10;' : ''}
  /* ---- reflet ---- */
  float ru = ${g === 'mer' ? 'mix(.045, .20, smoothstep(6., 700., D))' : g === 'flux' ? 'mix(.05, .16, smoothstep(6., 300., D)) + vFlux.w * .12' : '.05'}; float nv = max(dot(N, V), 0.); float F = .02 + .98 * pow(1. - nv, 5. * exp(-2.69 * ru)) / (1. + 22.7 * pow(ru, 1.5));
  vec3 R = reflect(-V, N); R.y = abs(R.y) + ru * mix(.35, 1.7, smoothstep(300., 2600., D)); /* au loin, les vagues renvoient le ciel d’un peu plus haut */ R = normalize(R); vec3 rf = min(mvCiel(R), vec3(5.));
  #if ${PAS} > 0
  if (uRefr > .5 && F > .03) { vec3 N2 = normalize(vec3(N.x * .45, N.y, N.z * .45)), R2 = reflect(-V, N2); R2.y = max(R2.y, .015); vec4 r = reflet(vP, normalize(R2), fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))); rf = mix(rf, r.rgb, r.a); }
  #endif
  vec3 sp = Sc * om * ggx(N, V, S, max(ru, .055)) * (.02 + .98 * pow(1. - max(dot(normalize(V + S), V), 0.), 5.)); sp = min(sp, vec3(${g === 'mer' ? '24.' : '4.'}));
  /* ---- écume ---- */
  vec2 qe = ${g === 'flux' ? 'mix(qa, qb, step(.5, w0))' : 'q + N.xz * .35'}; ${g === 'flux' ? 'float d1 = texture(uVag, qa * .19).a, d2 = texture(uVag, qb * .19).a, den = mix(d1, d2, w0), h1 = mix(texture(uVag, qa * .13).b, texture(uVag, qb * .13).b, w0);' : 'float den = texture(uVag, qe * .165 + t * vec2(.008, .005)).a * .65 + texture(uVag, qe.yx * .071 - t * .004).a * .55, h1 = texture(uVag, q * .037 + t * vec2(.006, .004)).b;'}
  float m = 0.; { ${g === 'mer' ? `float va = pv * 1.05 + t * .16 + h1 * 1.1, ba = pow(.5 + .5 * sin(6.2832 * va), 5.) * smoothstep(2.1, .35, pv) * smoothstep(.0, .12, pv); float q0 = max(smoothstep(.30, .02, pv) * .85, ba * mix(.30, 1., expo)); q0 *= mix(.42, 1., expo); q0 = max(q0, smoothstep(.62, 1.05, ho.w * 1.7 + (h1 - .5) * .7) * .55 * (1. - smoothstep(150., 900., D)));` : g === 'flux' ? 'float q0 = max(vFlux.w, smoothstep(.16, .02, pv) * .45 * smoothstep(.3, 1.5, v));' : 'float q0 = smoothstep(.0, 1., 0.);'}
    m = smoothstep(1.02 - q0 * 1.02, 1.30 - q0 * .82, den * .75 + h1 * .55 ${g === 'flux' ? '+ vFlux.w * .25' : ''}) * step(.004, q0); ${g === 'flux' ? 'm = max(m, smoothstep(.72, 1., vFlux.w) * (.55 + .45 * h1));' : ''} }
  vec3 cm = vec3(.66, .70, .72) * (Sc * om * (max(S.y, 0.) * .75 + .22) * .318 + am * .95);
  F *= bord; sp *= bord; vec3 T1 = mix(vec3(1.), Tr, bord) * (1. - F) * (1. - m); vec3 aj = (corps * bord * (1. - F) + rf * F) * (1. - m) + sp * (1. - m) + cm * m; vec4 b = mvBrumeDe(cameraPosition - V * min(D, 7000.));
  if (D > 5000.) { /* l’horizon se fond dans le ciel */ float k = smoothstep(5000., 40000., D) * .8; vec3 ch = mvCiel(normalize(vec3(-V.x, .03, -V.z))) * .94; aj = mix(aj, ch, k); b = mix(b, vec4(0., 0., 0., 1.), k); T1 *= 1. - k; }
  if (uRefr > .5) gl_FragColor = vec4(fond * T1 + aj * b.a + b.rgb * (1. - T1), 1.); else { float al = 1. - T1.g; gl_FragColor = vec4(aj * b.a + b.rgb * al, al); }
  #ifndef MV_CADRE
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #endif
}`;
  const M = {}; E.mat = g => { if (M[g]) return M[g]; const u = uniformes(), neuf = !E.rep; if (neuf) { E.rep = 1; repete(u.uVag); } const m = M[g] = new T.ShaderMaterial({ name: 'eau-' + g, uniforms: Object.assign({}, u, { uRefr: { get value() { return u.uImg.value && u.uPro.value ? 1 : 0; }, set value(x) { } } }), vertexShader: SOMMET(g), fragmentShader: PIXEL(g), transparent: true, depthWrite: true, fog: false, side: g === 'bassin' ? T.DoubleSide : T.FrontSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor }); return m; };

  /* ---------- nappes des cascades et embruns ---------- */
  const chuteMat = () => new T.ShaderMaterial({ name: 'cascade', uniforms: uniformes(), transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, vertexShader: `attribute vec4 aC; uniform float uT; varying vec4 vC; varying vec3 vP, vN; varying float vL; attribute float aL;
void main(){ vC = aC; vL = aL; vec3 P = position; float w = aC.w; P += normal * (sin(uT * 2.3 + aC.x * 1.9 + w * 9.) * .10 + sin(uT * 4.1 + aC.x * 3.7 - w * 15.) * .05) * w; vP = P; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }`, fragmentShader: `precision highp float; uniform sampler2D uVag; uniform float uT; uniform vec3 uSoleil, uSoleilC; varying vec4 vC; varying vec3 vP, vN; varying float vL;
#include <mv_brume>
#include <mv_ombre>
void main(){ /* vC : largeur en mètres, bord −1…1, temps de chute, part 0…1 */ float T0 = uT * 1.02 + vL * 3.3, u = vC.x, f = vC.z, w = vC.w; vec2 g = vec2(u * .145 + vL * .37, (f - T0) * .52), g2 = vec2(u * .41 + vL * .21, (f - T0) * .95); float a = texture(uVag, g).b, b = texture(uVag, g2).b, c = texture(uVag, vec2(u * .9, (f - T0) * 1.7)).b; float d = a * .55 + b * .33 + c * .18; float bo = 1. - abs(vC.y); bo = smoothstep(0., .30, bo + (b - .5) * .25);
  float s = mix(.10, .47, smoothstep(.0, .75, w)) + vL * .05; float al = smoothstep(s, s + .26, d) * bo; al = max(al, (1. - smoothstep(.0, .10, w)) * .82 * bo); al *= smoothstep(1., .93, w) * .94;
  #ifdef MV_CADRE
  vec3 S = mvSoleil.xyz, Sc = mvSoleilC.rgb; float om = mvOmbre(vP, vN) * mvNuages(vP) * mvRelief(vP); vec3 am = (mvCiel(vec3(0., 1., 0.)) + mvCiel(normalize(vec3(vN.x, .25, vN.z)))) * .5 * mvAmb.rgb;
  #else
  vec3 S = normalize(uSoleil), Sc = uSoleilC * .8; float om = 1.; vec3 am = vec3(.15, .22, .30);
  #endif
  float nl = abs(dot(vN, S)) * .5 + .32; vec3 lu = Sc * om * nl * .318 + am; float ec = smoothstep(.25, .75, d + w * .25); vec3 co = mix(vec3(.16, .40, .46), vec3(.74, .79, .82), ec) * lu * (.72 + .5 * c); co += Sc * om * pow(max(dot(normalize(vP - cameraPosition), S), 0.), 4.) * .10 * (1. - ec * .5);
  vec4 br = mvBrumeDe(vP); gl_FragColor = vec4(co * br.a + br.rgb, al);
  #ifndef MV_CADRE
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #endif
}` });
  const embrunMat = () => new T.ShaderMaterial({ name: 'embruns', uniforms: Object.assign({}, uniformes(), { uRefr: E.mat('flux').uniforms.uRefr }), transparent: true, depthWrite: false, vertexShader: `attribute vec4 aB, aE; uniform float uT; varying vec2 vQ; varying vec3 vP; varying float vA, vZ, vG;
void main(){ /* aB : base et hauteur de chute ; aE : direction, demi-largeur, hasard */ float h = aE.w, v = fract(uT * mix(.10, .17, fract(h * 7.3)) + h), H = min(aB.w, 32.); vec2 d = aE.xy, c = vec2(-d.y, d.x); float la = (fract(h * 13.7) * 2. - 1.) * (aE.z + 1.2); vec3 P = aB.xyz + vec3(c.x * la, 0., c.y * la) + vec3(d.x, 0., d.y) * (.5 + v * (1.6 + H * .16) + fract(h * 3.1) * 1.2); P.y += .3 + v * (1.1 + H * .17) * (1. - v * .35); float R = (1.0 + H * .085) * (.55 + v * 1.25); vA = smoothstep(0., .16, v) * (1. - v) * (1. - v * .4); vG = h; vQ = position.xy;
  vec3 dr = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), ha = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); P += (dr * position.x + ha * position.y) * R; vP = P; vec4 m = viewMatrix * vec4(P, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`, fragmentShader: `precision highp float; precision highp sampler2D; uniform sampler2D uVag, uPro; uniform vec4 uTaille; uniform float uT, uRefr; uniform vec3 uSoleil, uSoleilC; varying vec2 vQ; varying vec3 vP; varying float vA, vZ, vG;
#include <mv_brume>
#include <mv_ombre>
void main(){ float r = length(vQ); if (r > 1.) discard; float n = texture(uVag, vQ * .055 + vG * 3.7 + uT * vec2(.004, -.012)).b; float a = pow(1. - r, 1.4) * smoothstep(.18, .75, n + (1. - r) * .35) * vA * .42; if (uRefr > .5) a *= smoothstep(0., 1.6, texture(uPro, gl_FragCoord.xy * uTaille.zw).r - vZ); a *= smoothstep(.6, 3., vZ);
  #ifdef MV_CADRE
  vec3 S = mvSoleil.xyz, Sc = mvSoleilC.rgb; float om = mvOmbre(vP, vec3(0., 1., 0.)) * mvNuages(vP) * mvRelief(vP); vec3 am = mvCiel(vec3(0., 1., 0.)) * mvAmb.rgb;
  #else
  vec3 S = normalize(uSoleil), Sc = uSoleilC * .8; float om = 1.; vec3 am = vec3(.15, .22, .30);
  #endif
  vec3 dv = normalize(vP - cameraPosition); float mu = dot(dv, S); vec3 co = Sc * om * (.17 + .55 * pow(max(mu, 0.), 5.)) + am * .85; vec4 br = mvBrumeDe(vP); co = co * br.a + br.rgb;
  /* arc-en-ciel : 40,5° à 42,5° du point opposé au soleil */ float x = (degrees(acos(clamp(-mu, -1., 1.))) - 39.8) / 3.0; if (x > 0. && x < 1.) { vec3 ar = clamp(vec3(1.6 - abs(x - .84) * 5., 1.5 - abs(x - .52) * 5., 1.5 - abs(x - .22) * 5.), 0., 1.) * sin(x * 3.1416); co += ar * Sc * om * .30; a = min(1., a * 1.35); }
  gl_FragColor = vec4(co, a);
  #ifndef MV_CADRE
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #endif
}` });

  const mailleMer = () => { const [M0, N0] = [[40, 48], [48, 56], [74, 80], [108, 112], [140, 144]][q], R = 90000, g = Math.pow(R / 1.1 + 1, 1 / M0), p = [0, 0, 0], ix = []; for (let i = 1; i <= M0; i++) { const r = 1.1 * (Math.pow(g, i) - 1); for (let j = 0; j < N0; j++) { const a = (j + (i & 1) * 0.5) / N0 * 2 * PI; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); } } for (let j = 0; j < N0; j++) ix.push(0, 1 + (j + 1) % N0, 1 + j); for (let i = 1; i < M0; i++) for (let j = 0; j < N0; j++) { const a = 1 + (i - 1) * N0 + j, b = 1 + (i - 1) * N0 + (j + 1) % N0, c = a + N0, d = b + N0; if (i & 1) ix.push(a, b, d, a, d, c); else ix.push(a, b, c, b, d, c); } const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); o.setIndex(ix); o.boundingSphere = new T.Sphere(new T.Vector3(), 1e6); return o; };
  /* rubans : cinq points en travers ; vitesse et écume d’après la pente et les chutes ; coupés à l’endroit des cascades */
  const mailleFlux = () => { const p = [], f = [], ix = [], U = [-1, -0.5, 0, 0.5, 1]; for (const r of W.rivieres) { const n = r.pts.length; for (let i = 0; i < n; i++) { const a = r.pts[Math.max(0, i - 1)], b = r.pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, w = r.larg[i] / 2 + 0.9; let i0 = Math.max(0, i - 2), i1 = Math.min(n - 1, i + 2); while (i0 < i && r.ys[i0] - r.ys[i0 + 1] > 3) i0++; while (i1 > i && r.ys[i1 - 1] - r.ys[i1] > 3) i1--; for (let k = i0; k < i; k++) if (r.ys[k] - r.ys[k + 1] > 3) i0 = k + 1; for (let k = i1; k > i; k--) if (r.ys[k - 1] - r.ys[k] > 3) i1 = k - 1; const pe = Math.max(0, (r.ys[i0] - r.ys[i1]) / Math.max(1, r.s[i1] - r.s[i0])); let ec = Math.min(1, Math.max(0, (pe - 0.045) / 0.22)), dc = 1e9; for (const c of W.chutes) { const d = Math.hypot(r.pts[i][0] - c.x - c.dx * 5, r.pts[i][1] - c.z - c.dz * 5); if (Math.abs(r.ys[i] - c.y0) < 2) dc = Math.min(dc, d); } ec = Math.max(ec, Math.min(1, 1.15 * Math.exp(-dc / 7.5))); const v = 0.35 + 3.4 * Math.sqrt(pe) + 1.2 * Math.exp(-dc / 9); for (const u of U) { p.push(r.pts[i][0] - dz * w * u, r.ys[i], r.pts[i][1] + dx * w * u); f.push(dx, dz, v * (1 - 0.45 * u * u), ec); } const o = p.length / 3 - 10; if (i && r.ys[i - 1] - r.ys[i] < 3) for (let k = 0; k < 4; k++) ix.push(o + k, o + k + 1, o + k + 5, o + k + 1, o + k + 6, o + k + 5); } }
    for (const e of W.etangs) { const b = p.length / 3, N0 = 40; p.push(e.x, e.y, e.z); f.push(1, 0, 0.05, 0); for (let j = 0; j < N0; j++) { const a = j / N0 * 2 * PI; p.push(e.x + Math.cos(a) * e.r * 1.25, e.y, e.z + Math.sin(a) * e.r); f.push(1, 0, 0.05, 0); ix.push(b, b + 1 + (j + 1) % N0, b + 1 + j); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('aFlux', new T.BufferAttribute(new Float32Array(f), 4)); g.setIndex(ix); g.computeBoundingSphere(); return g; };
  const mailleChutes = () => { const p = [], nn = [], c = [], lz = [], ix = []; for (const h of W.chutes) for (let L = 0; L < 3; L++) { const H = h.y1 - h.y0 + 0.25, tf = Math.sqrt(H / 4.9), v0 = 1.5 + 0.55 * L, w = h.w * (1.12 - 0.13 * L), NX = 12, NY = 22, b = p.length / 3, tx = -h.dz, tz = h.dx; for (let j = 0; j <= NY; j++) { const t = tf * j / NY, x = v0 * t - 0.35, y = h.y1 + 0.03 - 4.9 * t * t, ny = v0, nx = 9.8 * t, l = Math.hypot(nx, ny), la = 1 + 0.28 * (t / tf) * (t / tf); for (let i = 0; i <= NX; i++) { const u = i / NX * 2 - 1, cx = x + 0.45 * (1 - u * u) * (0.3 + t); p.push(h.x + h.dx * cx + tx * u * w / 2 * la, y, h.z + h.dz * cx + tz * u * w / 2 * la); const a = nx / l, e = ny / l, k = u * 0.35; const X = h.dx * a + tx * k, Z = h.dz * a + tz * k, m = Math.hypot(X, e, Z); nn.push(X / m, e / m, Z / m); c.push(u * w / 2 * la, u, t, j / NY); lz.push(L); } } for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = b + j * (NX + 1) + i; ix.push(a, a + NX + 1, a + 1, a + 1, a + NX + 1, a + NX + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nn), 3)); g.setAttribute('aC', new T.BufferAttribute(new Float32Array(c), 4)); g.setAttribute('aL', new T.BufferAttribute(new Float32Array(lz), 1)); g.setIndex(ix); g.computeBoundingSphere(); return g; };
  const mailleEmbruns = () => { const nb = q >= 3 ? 26 : 14, B = [], F = []; let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (const h of W.chutes) { const H = h.y1 - h.y0, x = (1.7 * Math.sqrt(H / 4.9)); for (let i = 0; i < nb; i++) { B.push(h.x + h.dx * x, h.y0, h.z + h.dz * x, H); F.push(h.dx, h.dz, h.w / 2, r()); } } const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 1, 3, 2]); g.setAttribute('aB', new T.InstancedBufferAttribute(new Float32Array(B), 4)); g.setAttribute('aE', new T.InstancedBufferAttribute(new Float32Array(F), 4)); g.instanceCount = B.length / 4; g.boundingSphere = new T.Sphere(new T.Vector3(), 1e6); return g; };
  W.World.prototype.eaux = function* () { MVA.charge('terre/eau', 7); const u = uniformes(), met = (g, m, nom, ordre) => { const o = new T.Mesh(g, m); o.name = nom; o.renderOrder = ordre; o.matrixAutoUpdate = false; o.frustumCulled = false; o.receiveShadow = true; this.root.add(o); return o; };
    this.sea = met(mailleMer(), E.mat('mer'), 'mer', 2); yield 0.3; met(mailleFlux(), E.mat('flux'), 'rivieres', 2); yield 0.6; if (W.chutes.length) { met(mailleChutes(), chuteMat(), 'cascades', 3); met(mailleEmbruns(), embrunMat(), 'embruns', 4); } yield 0.9;
    { const sc = this.scene, av = sc.onBeforeRender; sc.onBeforeRender = function (r, s, cam, c) { if (av) av.call(this, r, s, cam, c); if (!cam.isOrthographicCamera) u.uProj.value.copy(cam.projectionMatrix); }; } };
  W.World.prototype.poolMat = function () { return E.mat('bassin'); };
  W.World.prototype.eauStep = function (dt, t) { if (window.MVR && MVR.u.temps.value < t) MVR.u.temps.value = t; };
})();
