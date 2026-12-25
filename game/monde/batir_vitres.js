/* LE POULS DES NATIONS · vitres : toutes les fenêtres d’une ville en UN seul lot instancié (un carré par baie).
   Derrière la vitre, une pièce en volume (parallaxe calculée dans le shader, images cuites dans Blender : game/actifs/villes/interieurs.js), des rideaux ou des
   stores éclairés par le vrai soleil, des lampes qui s’allument le soir, fenêtre par fenêtre. La vitre reflète le ciel au-dessus des toits d’en face.
   Le châssis (petits bois) est aussi dessiné dans le shader : de loin, il remplace les pièces modelées.
   b.vitre(x, y, z, w, h, o) : coin bas au milieu ; o = { ry, piece, rideau, lum, cadre, cols, rangs, ep, ao, hor, g, grp } (grp 1, 2, 3 avec le même g : trois travées d’une même pièce) */
(() => {
  'use strict';
  const W = window.MVW, T = window.THREE, { clamp } = W.U;
  /* pièces : rang de l’image dans l’atlas (4 × 4) */
  const PIECES = { salon: 0, salonMod: 1, chambre: 2, cuisine: 3, bureau: 4, biblio: 5, plateau: 6, atelier: 7, hall: 8, rustique: 9, boutique: 10, boulangerie: 11, resto: 12, lobby: 13, labo: 14, pauvre: 15 };
  const RIDEAU = { non: 0, voile: 1, drape: 2, store: 3, venitien: 4, ferme: 5 }; W.PIECES = PIECES;
  /* une vitre dans un lot */
  W.Batch.prototype.vitre = function (x, y, z, w, h, o = {}) { const P = this.pt(x, y, z), a = this.ry() + (o.ry || 0), s = this.s, c = Math.cos(a), n = Math.sin(a), k = W.oct(o.cadre || '#ece8de'), g = o.g == null ? Math.abs(Math.sin((P[0] * 12.9898 + P[1] * 78.233 + P[2] * 37.719 + w * 9.1))) * 43758.5453 % 1 : o.g; const pc = Array.isArray(o.piece) ? o.piece[Math.floor(g * 7919) % o.piece.length] : o.piece || 'salon', rd = Array.isArray(o.rideau) ? o.rideau[Math.floor(g * 6007) % o.rideau.length] : o.rideau || 'non'; this.vi.push([[c * w * s, 0, -n * w * s, 0, 0, h * s, 0, 0, n * s, 0, c * s, 0, P[0], P[1], P[2], 1], [Math.floor(g * 255), PIECES[pc] ?? 0, RIDEAU[rd] ?? 0, Math.round((o.lum ?? 0.5) * 255), k[0], k[1], k[2], Math.round(clamp((o.ep ?? 0.05) / 0.2) * 255), Math.min(15, o.cols ?? 1) + 16 * (o.grp || 0) /* 1…3 : place dans une pièce commune à trois travées */, o.rangs ?? 1, Math.round((o.ao ?? 1) * 255), Math.round(clamp(o.hor ?? 0.35) * 255)]]); return this; };

  const VS0 = `attribute vec4 iV0, iV1, iV2; uniform float uAvance; varying vec2 vqP; flat varying vec2 vqD; varying vec3 vqV; flat varying vec4 vq0, vq1, vq2; varying vec3 vqW;
`;
  const VS1 = `{ vec3 t = instanceMatrix[0].xyz; vqD = vec2(length(t), length(instanceMatrix[1].xyz)); t /= vqD.x; vec3 n = instanceMatrix[2].xyz; mat3 mm = mat3(modelMatrix); t = normalize(mm * t); n = normalize(mm * n); vqP = vec2(position.x * vqD.x, position.y * vqD.y); vec4 wq = modelMatrix * instanceMatrix * vec4(position, 1.); vqW = wq.xyz; vec3 d = wq.xyz - cameraPosition; vqV = vec3(dot(d, t), d.y, dot(d, n)); vq0 = iV0; vq1 = iV1; vq2 = iV2; }
`;
  const FS0 = `uniform sampler2D uPieces; uniform sampler2D uBruit; uniform float uNuitV, uTempsV, uPiecesOk; varying vec2 vqP; flat varying vec2 vqD; varying vec3 vqV; flat varying vec4 vq0, vq1, vq2; varying vec3 vqW;
float vqCad, vqRid, vqH; vec3 vqInt, vqColRid; float vqh(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
`;
  const FS1 = `{ float g = vq0.x / 255., w = vqD.x, h = vqD.y; vec2 p = vqP; float x = p.x / w + .5, y = p.y / h; float gk = floor(vq2.x / 16. + .001); vec2 cr = max(vec2(vq2.x - gk * 16., vq2.y), vec2(1.)); vec2 fw = fwidth(p) + 1e-5; float e = vq1.w / 255. * .2;
 /* châssis dessiné : bords et petits bois */
 vec2 pb = vec2(w * .5 - abs(p.x), min(p.y, h - p.y)); float bord = min(pb.x, pb.y); vec2 ce = fract(vec2(x, y) * cr); vec2 dc = min(ce, 1. - ce) / cr * vec2(w, h); float mi = min(cr.x > 1.5 && x > .5 / cr.x && x < 1. - .5 / cr.x ? dc.x : 9., cr.y > 1.5 && y > .5 / cr.y && y < 1. - .5 / cr.y ? dc.y : 9.); float a1 = max(fw.x, fw.y); vqCad = max(1. - smoothstep(e - a1, e + a1, bord), 1. - smoothstep(e * .32 - a1, e * .32 + a1, mi)); float bo = 1. - smoothstep(e - a1, e + a1, bord); vqCad = max(bo, (1. - smoothstep(e * .16 - a1 * .7, e * .16 + a1 * .7, mi)) * smoothstep(30., 40., length(vqV))); if (e < .001) vqCad = 0.;
 /* regard dans le repère de la baie */
 vec3 d = normalize(vqV); d.z = min(d.z, -.04); float dist = length(vqV);
 vec3 dim = vec3(4.2, 2.9, 4.2); float hs = vq0.y > 9.5 && vq0.y < 13.5 ? .35 : .85; vec3 o = vec3(p.x + (vqh(g * 37.) - .5) * max(0., dim.x - w) * .7, min(p.y, dim.y - .1) + max(0., min(hs, dim.y - h)), 0.); if (gk > .5) o.x = (p.x + (gk - 2.) * w) * min(1., dim.x / (3. * w) * .995); else if (w > dim.x) o.x *= dim.x / w; if (h > dim.y) o.y = p.y / h * dim.y; float mir = vqh(g * 11.) > .5 ? -1. : 1.;
 vec3 tk = vec3((sign(d.x) * dim.x * .5 - o.x) / (abs(d.x) < 1e-4 ? 1e-4 : d.x), ((d.y > 0. ? dim.y : 0.) - o.y) / (abs(d.y) < 1e-4 ? 1e-4 : d.y), -dim.z / d.z); float t = min(tk.x, min(tk.y, tk.z)); vec3 q = o + d * t; float s = dim.z / (dim.z - q.z); vec2 uv = vec2(q.x * s / dim.x * mir + .5, ((q.y - dim.y * .5) * s) / dim.y + .5); uv = clamp(uv, .004, .996);
 vec2 cas = vec2(mod(vq0.y, 4.), floor(vq0.y / 4.)); vec2 ua = vec2((cas.x + uv.x) * .25, (cas.y + 1. - uv.y) * .25); vec2 gx = clamp(dFdx(uv), -.06, .06) * .25, gy = clamp(dFdy(uv), -.06, .06) * .25; vec3 im = uPiecesOk > .5 ? textureGrad(uPieces, ua, gx * vec2(1., -1.), gy * vec2(1., -1.)).rgb : vec3(.16, .13, .10) * (1.2 + q.z * .15); im *= im * 1.35;
 /* lampes : chaque fenêtre a son heure ; teinte chaude, parfois froide */
 float al = smoothstep(vqh(g * 71.) * .55, vqh(g * 71.) * .55 + .12, uNuitV) * step(vqh(g * 53. + 3.), vq0.w / 255.); vec3 cl = mix(vec3(1., .72, .42), vec3(.86, .92, 1.), step(.82, vqh(g * 29.))) * mix(.75, 1.5, vqh(g * 13.));
 vec3 jour = im * mix(.62, .02, uNuitV) * vec3(.92, .97, 1.) * (vq2.z / 255. * .7 + .3); vqInt = jour + im * cl * al * 2.6; vqH = al;
 /* rideaux : voile, drapé, store, vénitien, volet intérieur */
 vec2 r = p + d.xy * (.11 / -d.z); float rx = r.x / w + .5, ry = r.y / h, k = vq0.z, m = 0.; vec3 cr0 = mix(vec3(.80, .77, .70), mix(vec3(.62, .48, .36), vec3(.55, .60, .62), vqh(g * 17.)), step(.6, vqh(g * 23.))); float pli = .82 + .18 * sin(r.x * 38. + sin(r.x * 7. + g * 20.) * 2.2) ; float nn = vqh(g * 5.);
 if (k > .5 && k < 1.5) { float ou = nn > .5 ? 0. : .16 + .1 * vqh(g * 7.); m = .74 * smoothstep(ou, ou + .05, abs(rx - .5) + (1. - ry) * .02); cr0 = vec3(.84, .83, .80); }
 else if (k > 1.5 && k < 2.5) { float ou = mix(.24, .40, nn), ga = ou + .07 * smoothstep(.75, .35, ry) - .05 * smoothstep(.35, .1, ry); m = smoothstep(ga, ga + .02, abs(rx - .5)); pli = .7 + .3 * sin(r.x * 52. + sin(ry * 3. + g * 9.) * .8); }
 else if (k > 2.5 && k < 3.5) { float ba = mix(.35, .92, nn); m = smoothstep(ba - .004, ba + .004, ry); pli = 1. - .25 * smoothstep(ba + .03, ba, ry); }
 else if (k > 3.5 && k < 4.5) { float ba = mix(-.05, .5, nn), l = fract(r.y * 26.); m = step(ba, ry) * smoothstep(.0, .12, l) * smoothstep(1., .82, l); pli = .75 + .25 * l; cr0 = vec3(.78, .77, .74); }
 else if (k > 4.5) { m = 1.; pli = .85 + .15 * step(.06, abs(fract(r.y * 9.) - .5)); cr0 = mix(vec3(.55, .50, .42), vec3(.42, .46, .42), nn); }
 vqRid = m * step(0., rx) * step(rx, 1.); vqColRid = cr0 * pli;
 /* poussière au bas de la vitre, ombre du châssis */
 float sale = smoothstep(.5, .0, bord / .22) * .16 + texture(uBruit, p * .9 + g).g * .05; float omb = mix(.62, 1., smoothstep(0., .10, bord - e)) * mix(.8, 1., smoothstep(0., .05, mi));
 vec3 cb = vec3(.30, .29, .27) * sale + vqColRid * vqRid * .62 * omb; vqInt = vqInt * (1. - vqRid) + vqColRid * vqRid * cl * al * .55; vqInt *= omb;
 diffuseColor.rgb = mix(cb, vq1.rgb * vq1.rgb / 65025. * .86 * (.75 + .25 * smoothstep(0., e, bord)), vqCad); }
`;
  const FS2 = `{ float g = vq0.x / 255.; vec2 ce = floor(vec2(vqP.x / vqD.x + .5, vqP.y / vqD.y) * max(vec2(mod(vq2.x, 16.), vq2.y), vec2(1.))) + floor(vq2.x / 16.) * 3.; vec2 j = vec2(vqh(g * 7. + ce.x * 3.1 + ce.y * 5.7), vqh(g * 19. + ce.x * 1.7 + ce.y * 2.3)) - .5; vec2 on = (texture(uBruit, vqP * .35 + g * 3.).rg - .5) * .02; vec3 tx = normalize(dFdx(-vViewPosition)), ty = normalize(cross(normal, tx)); normal = normalize(normal + (tx * (j.x * .016 + on.x) + ty * (j.y * .012 + on.y)) * (1. - vqCad)); }
`;
  const FS3 = `{ float F = .04 + .96 * pow(1. - clamp(dot(geometryNormal, geometryViewDir), 0., 1.), 5.); vec3 R = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix); float az = atan(R.z, R.x) * 3.1, ho = vq2.w / 255. * (.72 + .5 * texture(uBruit, vec2(az * .11 + vqW.x * .004 + vqW.z * .003, .37)).r) + .05 * step(.55, fract(az * 1.7 + vqW.x * .02)); float ci = smoothstep(ho - .02, ho + .02, R.y); vec3 bat = vec3(.34, .29, .24) * (.55 + .5 * texture(uBruit, vec2(az * .5, R.y * 2.)).g);
#ifdef MV_CADRE
 vec3 le = mvCiel(vec3(R.x, .35, R.z)) * .55; vec3 cie = mvCiel(R);
#else
 vec3 le = vec3(.5, .56, .62); vec3 cie = mix(vec3(.75, .85, .95), vec3(.25, .45, .8), clamp(R.y * 1.4, 0., 1.));
#endif
 float ve = 1. - vqCad; reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, mix(bat * le, cie, ci) * (.13 + .87 * (F - .04) / .96), ve); reflectedLight.indirectDiffuse *= mix(1., vq2.z / 255., .8); totalEmissiveRadiance += vqInt * (.86 - .8 * F) * ve; }
`;
  const u = { uPieces: { value: null }, uPiecesOk: { value: 0 }, uAvance: { value: 0 }, uNuitV: { value: 0 } }; let MAT = null;
  W.vitresU = u; const nuit0 = W.setNight; W.setNight = k => { nuit0(k); u.uNuitV.value = k; };
  W.matVitres = () => { if (MAT) return MAT; if (window.MVA && MVA.texture) { const t = MVA.texture('villes/interieurs', 'pieces', { srgb: 0, repete: false, fond: '#5a4a3a', aniso: 4 }); u.uPieces.value = t; t.userData.pret.then(() => { u.uPiecesOk.value = 1; }).catch(() => { }); } else u.uPieces.value = W.couches.u.uBruit.value;
    const m = MAT = new T.MeshStandardMaterial({ roughness: 0.05, metalness: 0, emissive: '#000000' }); m.name = 'vitres'; m.defines = { MV_MATIERE: 1, MV_VITRE: 1 };
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u, { uBruit: W.couches.u.uBruit, uTempsV: window.MVR ? MVR.u.temps : { value: 0 } }); s.vertexShader = VS0 + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.z += uAvance;').replace('#include <project_vertex>', '#include <project_vertex>\n' + VS1); s.fragmentShader = FS0 + s.fragmentShader.replace('#include <color_fragment>', FS1).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(.05, .55, vqCad);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FS2).replace('#include <aomap_fragment>', '#include <aomap_fragment>\n' + FS3); }; m.customProgramCacheKey = () => 'mv-vitres'; return m; };
  let CARRE = null; const carre = () => { if (CARRE) return CARRE; const g = CARRE = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
  /* maillage de toutes les vitres d’une liste [matrice, réglages] */
  W.mailleVitres = L => { const n = L.length, c = carre(), g = new T.BufferGeometry(); g.setAttribute('position', c.attributes.position); g.setAttribute('normal', c.attributes.normal); g.setIndex(c.index); const M = new Float32Array(n * 16), X = new Uint8Array(n * 12); L.forEach((q, i) => { M.set(q[0], i * 16); X.set(q[1], i * 12); }); const ib = new T.InstancedInterleavedBuffer(X, 12, 1); for (let i = 0; i < 3; i++) g.setAttribute('iV' + i, new T.InterleavedBufferAttribute(ib, 4, i * 4, false)); const me = new T.InstancedMesh(g, W.matVitres(), n); me.instanceMatrix = new T.InstancedBufferAttribute(M, 16); me.castShadow = true /* sans quoi le soleil traverse le bâtiment de fenêtre en fenêtre */; me.receiveShadow = true; me.name = 'vitres'; me.computeBoundingSphere(); return me; };
})();
