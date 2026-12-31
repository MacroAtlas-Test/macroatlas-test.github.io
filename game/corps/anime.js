/* LE POULS DES NATIONS · matières « anime » (window.MVAnime), partagées par « corps » (peau, vêtements) et « visages » (visage, yeux, cheveux).
   Principe : chaque surface donne trois couleurs (claire, ombre, creux) et un seuil peint ; une seule lumière dominante (soleil, lune ou lampe la plus forte) choisit entre elles
   par un passage net. La lumière du monde ne change que la teinte et le niveau général, dans des limites où le personnage reste toujours lisible.
   Couleurs : on travaille dans les valeurs de l'écran (sRGB, 0…1) ; la sortie défait l'étalonnage de « rendu » (exposition, AgX, contraste, saturation),
   donc la couleur choisie est bien celle qu'on voit. Le brouillard, le halo et les ombres du monde s'appliquent normalement.

   MVAnime.matiere({ nom, surface, … }) → matière three (MeshStandardMaterial rapiécée, garde peau, formes, ombres, brouillard)
     surface    GLSL qui remplit « S » (voir MvaSurf) ; à sa disposition : vMvaUv (uv), vMvaP (position monde), normal (vue, modifiable), vColor si vertexColors, vAvant/vDroite si visage:true
     pars, vertexPars, vertex   déclarations et code ajoutés (vertex : après la mise en pose ; « transformed », « mvPosition » disponibles)
     uniforms, defines, visage (axes de la tête), cote (T.FrontSide…), transparent, alphaTest, decale (polygonOffset)
   MVAnime.contour({ largeur: 1.3, couleur, attribut: 'aLisse', …}) → coque inversée à l'encre colorée (même géométrie, second maillage)
   MVAnime.peau(hex) / .teinte(hex, genre) → { clair, ombre, creux, trait } en hexadécimal ; .rgb(hex) → [r, v, b] écran
   MVAnime.regle({ contour, ombre, bord }) : réglages communs. */
(() => {
  'use strict';
  const T = window.THREE; if (!T) return; const v = x => ({ value: x }), clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t;
  const A = window.MVAnime = { reglage: { contour: 1.3, ombre: 1, bord: 1 } };

  /* ================= couleurs : espace perceptif OKLCH (clarté, vivacité, teinte) ================= */
  const lin = c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4), enc = c => c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  const rgb = A.rgb = h => { const n = parseInt(String(h).replace('#', '').padEnd(6, '0').slice(0, 6), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const hex = A.hex = c => '#' + c.map(x => Math.round(clamp(x) * 255).toString(16).padStart(2, '0')).join('');
  const lch = A.lch = h => { const [r, g, b] = rgb(h).map(lin); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s; return [L, Math.hypot(a, B), Math.atan2(B, a) * 180 / Math.PI]; };
  const brut = (L, C, H) => { const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180), l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]; };
  /* vers l'écran, en réduisant la vivacité si la couleur sort de la gamme */
  const deLch = A.deLch = (L, C, H) => { let c = brut(L, C, H); for (let i = 0; i < 14 && c.some(x => x < -0.0005 || x > 1.0005); i++) { C *= 0.93; c = brut(L, C, H); } return hex(c.map(x => enc(clamp(x)))); };
  const vers = (h, cible, k, max) => { let d = ((cible - h + 540) % 360) - 180; return h + clamp(d * k, -max, max); };
  /* peau : claire et lumineuse, ombre rose pêche */
  A.peau = h => { const [L, C, H] = lch(h), t = clamp((L - 0.30) / 0.62), l = mix(0.505, 0.950, Math.pow(t, 0.72)), c = C * mix(1.50, 0.62, Math.pow(t, 0.80)), hh = vers(H, 50, 0.4, 12); return { clair: deLch(l, c, hh), ombre: deLch(l * mix(0.80, 0.892, t), c * 0.98 + mix(0.012, 0.030, t), hh - mix(8, 14, t)), creux: deLch(l * mix(0.65, 0.79, t), c * 1.02 + mix(0.016, 0.044, t), hh - mix(14, 22, t)), trait: deLch(mix(0.22, 0.43, t), mix(0.06, 0.09, t), 32), rose: deLch(l * 0.90, c + 0.062, 20) }; };
  /* étoffes, cuirs, cheveux : les couleurs très sombres s'éclairent un peu ; l'ombre d'une couleur glisse un peu vers le froid ; noirs, gris et blancs restent neutres (joueur : « le noir donne du violet ») */
  A.teinte = h => { let [L, C, H] = lch(h); H = (H + 360) % 360; const g = 1 - clamp((C - 0.016) / 0.034), t = clamp((L - 0.10) / 0.42); L = clamp(L + mix(0.115, 0.045, g) * Math.pow(1 - t, 1.2), 0.19, 0.972); C *= 1 - 0.65 * g; C *= mix(1.06, 1, clamp((L - 0.75) * 4)); const k = clamp((L - 0.25) / 0.65);
    const ton = (fl, fc, dh, lilas) => { const l = L * fl, hh = vers(H, 285, 0.16, dh * (1 - g)) * Math.PI / 180, li = lilas * 0.10 * k * g, c = C * fc, a = c * Math.cos(hh) + li * Math.cos(4.974), b = c * Math.sin(hh) + li * Math.sin(4.974); return deLch(l, Math.hypot(a, b), Math.atan2(b, a) * 180 / Math.PI); };
    return { clair: deLch(L, C, H), ombre: ton(mix(0.735, 0.858, k), 0.97, 13, 0.034), creux: ton(mix(0.55, 0.71, k), 0.93, 22, 0.050), trait: ton(clamp(0.36 + 0.05 / L, 0.3, 0.62), 0.72, 24, 0.03), vif: deLch(Math.min(0.985, L + (1 - L) * 0.30 + 0.03), C * 0.86, H) }; };

  /* ================= GLSL commun ================= */
  const uCommun = { uMvaR: v(new T.Vector4(1.3, 1, 1, 0)) /* contour, ombre, bord, – */, uMvaL: v(new T.Vector3(0.45, 0.75, 0.62).normalize()) /* lumière quand le monde n'en donne pas (portraits) */ };
  A.uniforms = uCommun; A.regle = o => { Object.assign(A.reglage, o || {}); uCommun.uMvaR.value.set(A.reglage.contour, A.reglage.ombre, A.reglage.bord, 0); };
  /* étalonnage de l'image → bloc d'image (appelé par moteur.js, cadres()) : la matière sait le défaire */
  A.cadre = (cadre, e) => { if (!cadre || !e) return; const t = (q, k) => { const a = q.isColor ? [q.r, q.g, q.b] : [q.x, q.y, q.z]; cadre.pose('mvPlus', a[0], a[1], a[2], 0, k); }; cadre.pose('mvPlus', e.expo * 1.55, e.contraste, e.saturation, 1, 0); t(e.balance, 1); t(e.ombres, 2); t(e.hautes, 3); };
  const SORTIE = `
/* couleur voulue à l'écran (sRGB 0…1) → lumière de la scène : inverse exact de l'étalonnage, fourni par rendu.js (bloc mv_etalon) */
#include <mv_etalon>
const vec3 MVA_Y = vec3( .2126, .7152, .0722 );
vec3 mvaDefait( vec3 d ) {
#ifdef MV_CADRE
  return mvDefait( min( d, vec3( .97 ) ) );
#else
  d = clamp( d, 0., 1. ); return mix( d / 12.92, pow( ( d + .055 ) / 1.055, vec3( 2.4 ) ), step( .04045, d ) );
#endif
}`;
  const LUMIERE = `
uniform vec4 uMvaR; uniform vec3 uMvaL;
struct MvaSurf { vec3 clair, ombre, creux; /* couleurs écran */ float seuil; /* peint : .5 neutre, moins = plus vite à l'ombre */ float doux; /* demi-largeur du passage : .02 net, .12 doux */ float relief; /* 0 aplat … 1 modelé complet */
  float sdf; /* < 0 : aucune ; sinon carte de champ de distance du visage 0…1 */ vec3 reflet; /* lumière ajoutée au clair (couleur écran) */ float refletM; /* son masque 0…1, déjà découpé */ float bord; /* lumière de contour 0…1 */ float metal; /* 0…1 : reflets en bandes */ float fixe; /* 0 éclairé … 1 couleur telle quelle */ float porte; /* ombres portées reçues 0…1 */ float alpha; };
struct MvaLum { vec3 L; /* direction dominante, monde */ float jour; /* 1 en pleine lumière, 0 à l'ombre du décor */ vec3 clair, ombre; /* teintes × niveau */ float niveau; vec3 bordC; };
float mvaPas( float s, float w, float x ) { w = max( w, fwidth( x ) * .75 ); return smoothstep( s - w, s + w, x ); }
MvaLum mvaMonde( vec3 P, vec3 N, float porte ) {
  MvaLum m; vec3 V = normalize( cameraPosition - P );
#ifdef MV_CADRE
  vec3 S = mvSoleil.xyz, Sc = mvSoleilC.rgb * RECIPROCAL_PI; float om = 1.;
  #ifdef USE_SHADOWMAP
  if ( receiveShadow ) { om = mvOmbre( P + S * .035 + N * .015, N ); om = mix( 1., smoothstep( .30, .70, om ), porte ); }
  #endif
  om *= mvNuages( P );
  #ifdef MV_RELIEF
  om *= mvRelief( P );
  #endif
  vec3 am = vec3( .35 );
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
  am = ( textureCubeUV( envMap, envMapRotation * vec3( 0., 1., 0. ), 1. ).rgb * .6 + textureCubeUV( envMap, envMapRotation * normalize( vec3( V.x, .15, V.z ) ), 1. ).rgb * .4 ) * envMapIntensity;
  #endif
  am *= mvAmb.rgb; vec3 la = vec3( 0. ), di = vec3( 0. );
  #if MV_Q >= 1
  { ivec2 o = mvCase( P ); vec3 d; if ( o.x >= 0 ) for ( int i = 0; i < 2; i ++ ) { vec4 n = texelFetch( mvLampesT, o + ivec2( i, 0 ), 0 ); if ( n.x < 0. ) break; for ( int j = 0; j < 4; j ++ ) { if ( n[ j ] < 0. ) break; vec3 c = mvLampe( n[ j ], P, d ) * RECIPROCAL_PI; la += c; di += d * dot( c, MVA_Y ); } }
    int nm = int( mvGrille2.w ); for ( int i = 0; i < 4; i ++ ) { if ( i >= nm ) break; vec3 c = mvLampeMob( i, P, d ) * RECIPROCAL_PI; la += c; di += d * dot( c, MVA_Y ); } }
  #endif
  float ls = dot( Sc, MVA_Y ), ll = dot( la, MVA_Y ), lm = dot( am, MVA_Y ), ex = max( mvPlus[ 0 ].x, 1. );
  /* direction : soleil adouci (jamais à la verticale), lampes, et un appoint venu de la caméra et du ciel quand rien ne domine */
  vec3 Sd = normalize( vec3( S.x, min( S.y, .62 ), S.z ) ); vec3 ap = normalize( V + vec3( 0., .9, 0. ) + .55 * normalize( vec3( V.z, 0., - V.x ) + 1e-4 ) );
  m.L = normalize( Sd * ls * 1.6 + di + ap * ( lm * .30 + .02 ) ); m.jour = mix( 1., om, clamp( ls * 1.6 / max( ls * 1.6 + ll + lm * .30, 1e-3 ), 0., 1. ) );
  vec3 Ec = Sc * om + la + am, Eo = am + la * .6 + Sc * .10; float yc = dot( Ec, MVA_Y ), yo = dot( Eo, MVA_Y );
  m.niveau = mix( .58, 1.015, smoothstep( 0., 1., clamp( log2( max( yc * ex, 1e-3 ) / .14 ) / 3.7, 0., 1. ) ) );
  vec3 tc = Ec / max( yc, 1e-4 ), to = Eo / max( yo, 1e-4 ); tc = mix( vec3( 1. ), pow( max( tc, .02 ), vec3( .454 ) ), .28 ); to = mix( vec3( 1. ), pow( max( to, .02 ), vec3( .454 ) ), .24 ); tc /= max( max( tc.r, tc.g ), max( tc.b, 1. ) ) * .5 + .5; to /= max( max( to.r, to.g ), max( to.b, 1. ) ) * .5 + .5;
  m.clair = tc * m.niveau; m.ombre = to * m.niveau * mix( .93, 1., smoothstep( .15, .6, yo / max( yc, 1e-4 ) ) ); m.bordC = mix( vec3( 1. ), tc, .5 ) * mix( .75, 1.05, m.niveau );
#else
  m.L = normalize( uMvaL ); m.jour = 1.; m.clair = m.ombre = vec3( 1. ); m.niveau = 1.; m.bordC = vec3( 1. );
#endif
  return m;
}
/* métal : une image de sphère peinte (sol chaud, ventre, bande claire, horizon sombre, éclat) lue par la normale vue : le dessin glisse quand la caméra tourne */
vec3 mvaMetal( vec3 b, vec3 o, vec3 n ) { float u = n.y * .92 + n.x * .30; vec3 vf = min( b * 1.16 + .13, 1. ), c = mix( o * .90, b, smoothstep( -.34, -.26, u ) ); c = mix( c, min( b * 1.02 + vec3( .10, .05, 0. ), 1. ), smoothstep( -.60, -.70, u ) * .8 ); c = mix( c, vf, smoothstep( .08, .14, u ) * ( 1. - smoothstep( .40, .46, u ) ) ); c = mix( c, o, smoothstep( .46, .50, u ) * ( 1. - smoothstep( .60, .66, u ) ) * .70 ); return mix( c, vec3( 1., .985, .94 ), smoothstep( .72, .77, u ) ); }
vec3 mvaEclaire( MvaSurf S, vec3 P, vec3 nv ) {
  vec3 N = normalize( ( vec4( nv, 0. ) * viewMatrix ).xyz ), V = normalize( cameraPosition - P ); MvaLum m = mvaMonde( P, N, S.porte * uMvaR.y ); float t, c2, h;
  if ( S.sdf >= 0. ) { /* visage : l'ombre suit la carte, selon l'angle de la lumière autour de la tête */
    vec3 av = normalize( vAvantM ), dr = normalize( vDroiteM ), up = cross( av, dr ); vec3 l = m.L - up * dot( m.L, up ); l = normalize( l + av * 1e-3 ); float a = 1. - ( dot( av, l ) * .5 + .5 ); t = mvaPas( a, S.doux, S.sdf ) ; t *= mvaPas( .30, .10, S.seuil ); c2 = mvaPas( .16, .06, S.seuil ); h = t; }
  else { h = mix( .74, dot( N, m.L ) * .5 + .5, S.relief ) + ( S.seuil - .5 ) * .9; t = mvaPas( .5, S.doux, h ); /* le ton le plus sombre vient surtout des creux peints, à peine de l'angle de la lumière */ c2 = mvaPas( .15, S.doux + .025, .235 + .20 * smoothstep( .0, .5, h ) + ( S.seuil - .5 ) * .62 ); }
  float t0 = t; t *= m.jour; vec3 so = mix( S.creux, S.ombre, c2 ), cl = S.clair;
  /* à l'ombre du décor, la forme se lit encore : un demi-ton entre l'ombre et le clair */
  vec3 mi = mix( S.ombre, S.clair, .42 ); so = mix( so, mix( so, mi, t0 ), 1. - m.jour );
  cl += S.reflet * S.refletM; vec3 c = mix( so * m.ombre, cl * m.clair, t );
  if ( S.metal > 0. ) c = mix( c, mvaMetal( S.clair, S.ombre, nv ) * mix( m.ombre, m.clair, .35 + .65 * t ), S.metal );
  /* lumière de contour : fine, blanche, du côté du ciel et de la lumière */
  float f = 1. - max( dot( N, V ), 0. ), r = mvaPas( .74, .035, f + .10 * dot( N, m.L ) ) * smoothstep( -.25, .45, N.y + .55 * dot( N, m.L ) ) * S.bord * uMvaR.z; c = mix( c, min( S.clair * 1.12 + .16, 1. ) * m.bordC, r * mix( .42, .72, t0 ) );
  c = mix( c, S.clair * mix( m.clair, vec3( 1. ), .25 ), S.fixe );
  /* de nuit, un blanc reste un blanc de nuit : sous le seuil du halo */ float pl = mix( .74, 1., smoothstep( .70, .98, m.niveau ) ), mx = max( c.r, max( c.g, c.b ) ); return mx > pl ? c * ( pl / mx ) : c;
}`;
  A.GLSL = { sortie: SORTIE, lumiere: LUMIERE };

  /* ================= v30 : tissus et cheveux ne traversent pas les membres =================
     Le calcul des tissus ne connaît que ses nœuds (tous les 8 à 15 cm) ; entre deux nœuds, un pan pouvait passer dans une cuisse, une mèche dans un bras. Ici, chaque sommet porté par un os souple est poussé hors de quatorze membres
     (épaules, bras, avant-bras, mains, pieds, mollets, cuisses : axe et épaisseur mesurée, calculés par mouvement-souple.js). Il garde au plus près la distance qu'il avait à la fabrication : un tissu ajusté reste ajusté. */
  const ND = A.ND = 14; A.dep = () => ({ uDepA: v(new Float32Array(ND * 3)), uDepB: v(new Float32Array(ND * 3)), uDepR: v(new Float32Array(ND * 4)), uDepA0: v(new Float32Array(ND * 3)), uDepB0: v(new Float32Array(ND * 3)), uDepK: v(new T.Vector4(999, 0, 1, -9)) /* premier os souple, en marche (2 : buste mesuré aussi), échelle du repère de fabrication, hauteur sous laquelle une barbe compte comme souple */, uDepS: v(new T.Vector4(0, 0, 0.3, 0.3)) /* siège : hauteur, présence, demi-largeur, avancée */, uDepT: v(vide1()), uDepP: v(new Float32Array(18)), uDepQ: v(new Float32Array(24)), uDepP0: v(new Float32Array(18)), uDepQ0: v(new Float32Array(24)) /* colonne : bassin, trois vertèbres, cou, tête */ }); let v1 = null; const vide1 = () => { if (!v1) { v1 = new T.DataTexture(new Float32Array(32 * 26), 32, 26, T.RedFormat, T.FloatType); v1.needsUpdate = true; } return v1; };
  const DEPV = `uniform vec3 uDepA[ ${ND} ], uDepB[ ${ND} ], uDepA0[ ${ND} ], uDepB0[ ${ND} ]; uniform vec4 uDepR[ ${ND} ], uDepK, uDepS; uniform highp sampler2D uDepT; uniform vec3 uDepP[ 6 ], uDepP0[ 6 ]; uniform vec4 uDepQ[ 6 ], uDepQ0[ 6 ];
vec3 depTourne( vec4 q, vec3 p ) { return p + 2. * cross( q.xyz, cross( q.xyz, p ) + q.w * p ); }
/* distance au buste habillé (table mesurée : 26 rangs, 32 angles) et direction de sortie ; 9 : hors de portée */
float depBuste( vec3 x, vec3 P[ 6 ], vec4 Q[ 6 ], float ech, out vec3 dir, out float fo ) { float bd = 1e9, bt = 0.; int bk = 0; vec3 be = vec3( 0. ); for ( int k = 0; k < 5; k ++ ) { vec3 d = P[ k + 1 ] - P[ k ], p = x - P[ k ]; float t = clamp( dot( p, d ) / dot( d, d ), k == 0 ? -1.25 : 0., 1. ); vec3 e = p - d * t; float m = dot( e, e ); if ( m < bd ) { bd = m; bk = k; bt = t; be = e; } }
dir = vec3( 0. ); fo = 0.; float rg = ( float( bk ) + bt + 1.25 ) * 4.; if ( bd > .16 * ech * ech || rg < .4 || rg > 22.5 ) return 9.; vec4 q = mix( Q[ bk ], Q[ bk + 1 ] * sign( dot( Q[ bk ], Q[ bk + 1 ] ) ), max( bt, 0. ) ); q = normalize( q ); vec3 l = depTourne( vec4( - q.xyz, q.w ), be ); float n = max( length( l.yz ), 1e-4 ); fo = smoothstep( .4, 2.6, rg ) * ( 1. - smoothstep( 20., 22.5, rg ) ) * ( 1. - smoothstep( 13., 15.5, rg ) * smoothstep( .7, 1.1, abs( l.z ) / max( abs( l.y ), 1e-4 ) ) ); /* s'efface sous le bassin, au cou et, en haut, sur les côtés : ce sont les épaules ; jamais de cassure dans le tissu */
float j = atan( l.z, l.y ) / 6.2831853 * 32.; j = mod( j + 32., 32. ); int r0 = int( min( rg, 24. ) ), j0 = int( j ); float u = rg - float( r0 ), w = j - float( j0 ); j0 = j0 % 32; int j1 = ( j0 + 1 ) % 32; float R = mix( mix( texelFetch( uDepT, ivec2( j0, r0 ), 0 ).r, texelFetch( uDepT, ivec2( j1, r0 ), 0 ).r, w ), mix( texelFetch( uDepT, ivec2( j0, r0 + 1 ), 0 ).r, texelFetch( uDepT, ivec2( j1, r0 + 1 ), 0 ).r, w ), u ) * ech; dir = depTourne( q, vec3( 0., l.yz / n ) ); return n - R; }
float depR( vec4 r, float t ) { t *= 3.; return t < 1. ? mix( r.x, r.y, t ) : t < 2. ? mix( r.y, r.z, t - 1. ) : mix( r.z, r.w, t - 2. ); }`, DEP = `#ifdef USE_SKINNING
if ( uDepK.y > .5 ) { float ws = dot( step( vec4( uDepK.x - .5 ), skinIndex ), skinWeight ); bool cv = uDepK.w > -8. && ws > .04; /* cheveux : jamais dedans, même cousus un peu dedans */ if ( uDepK.w > -8. ) ws = max( ws, smoothstep( - uDepK.w, - uDepK.w + .02, - position.y ) ); /*COTE*/if ( ws > .04 ) { vec3 avant = transformed; ws = min( 1., ws * 1.5 ); if ( uDepK.y > 1.5 ) { vec3 n, n0; float fo, f0, g = depBuste( transformed, uDepP, uDepQ, 1., n, fo ); if ( g < .006 ) { float g0 = depBuste( position, uDepP0, uDepQ0, uDepK.z, n0, f0 ) / uDepK.z; if ( cv ) g0 = max( g0, -.004 ); g = min( .005, g0 ) - g; if ( g > 0. ) transformed += n * g * ws * fo; } } for ( int q = 0; q < 2; q ++ ) for ( int k = 0; k < ${ND}; k ++ ) { vec3 a = uDepA[ k ], d = uDepB[ k ] - a, p = transformed - a; float t = clamp( dot( p, d ) / dot( d, d ), 0., 1. ); vec3 e = p - d * t; float l = length( e ), r = depR( uDepR[ k ], t ); if ( k > 1 && k < 6 && uDepS.y > .5 && l < r + .035 && position.y < uDepP0[ 0 ].y + .06 ) { /* assis : la main est posée sur la jupe, le tissu passe dessous */ vec3 f = normalize( vec3( e.x * .6, - max( abs( e.y ), .6 * l ), e.z * .6 ) ); float up = e.y > 0. ? 1. - smoothstep( r + .015, r + .035, l ) : step( l, r + .003 ); vec3 dp = ( a + d * t + f * ( r + .003 ) - transformed ) * up * ws; transformed += dp * min( 1., ( k > 3 ? .05 : .022 ) / max( length( dp ), 1e-4 ) ); continue; } if ( l > r + .004 ) continue;
vec3 a0 = uDepA0[ k ], d0 = uDepB0[ k ] - a0, p0 = position - a0; float t0 = clamp( dot( p0, d0 ) / dot( d0, d0 ), 0., 1. ), g = r + min( .004, max( ( length( p0 - d0 * t0 ) - depR( uDepR[ k ], t0 ) * uDepK.z ) / uDepK.z, cv ? -.004 : -9. ) ) - l; if ( g > 0. ) transformed += e / max( l, 1e-4 ) * g * ws; } if ( uDepK.w > -8. && ! cv ) { /* barbe, voile : cousus au visage, ils ne bougent que d'un rien */ vec3 dp = transformed - avant; transformed = avant + dp * min( 1., .014 / max( length( dp ), 1e-4 ) ); } }
/* assis : le bassin, le bas d'une veste et le dessous d'une jupe se posent sur l'assise, ils ne pendent pas au travers */ if ( uDepS.y > .01 && transformed.y < uDepS.x + .006 ) { float w = min( 1., 1.4 * ( dot( step( skinIndex, vec4( 3.5 ) ) + step( abs( skinIndex - 46. ), vec4( .5 ) ) + step( abs( skinIndex - 50. ), vec4( .5 ) ) /* bassin, dos, cuisses */, skinWeight ) + ws ) ); vec3 q = transformed - uDepP[ 0 ]; w *= uDepS.y * ( 1. - smoothstep( uDepS.w, uDepS.w + .08, q.z ) ) * ( 1. - smoothstep( uDepS.z, uDepS.z + .05, abs( q.x ) ) ); float ec = uDepS.x + .006 - transformed.y; transformed.y = mix( transformed.y, uDepS.x + .006 - .006 * smoothstep( 0., .12, ec ), w ); } }
#endif`; /* une mèche longue tombe devant ou derrière l'épaule (son côté : aMeche.w), en rideau : elle suit l'arrondi de l'épaule puis pend droit devant le bras */
  const COTE = `if ( abs( aMeche.w ) > .5 ) { mat4 ms = bindMatrixInverse * ( boneMatX * skinWeight.x + boneMatY * skinWeight.y + boneMatZ * skinWeight.z + boneMatW * skinWeight.w ) * bindMatrix; vec3 mc = transformed - mat3( ms ) * vec3( aMeche.x * .06, 0., aMeche.y * .06 ); /* l'axe de la mèche, à cette hauteur : toute la mèche bouge d'un bloc */ vec3 D = depTourne( uDepQ[ 3 ], vec3( 0., 1., 0. ) ); D.y = 0.; D = normalize( D ) * sign( aMeche.w ); vec3 L = vec3( D.z, 0., - D.x ); float de = -1.; for ( int i = 0; i < 4; i ++ ) { int k = i < 2 ? 12 + i : i - 2; vec3 a = uDepA[ k ], d = uDepB[ k ] - a, p = mc - a; float t, al = 1.; vec2 e; if ( i < 2 ) { float dl = dot( d, L ); t = clamp( dot( p, L ) / ( abs( dl ) < 1e-3 ? 1e-3 : dl ), 0., 1. ); e = vec2( dot( p, L ) - dl * t, max( 0., p.y - d.y * t ) * .5 ); } else { float dd = dot( d, D ); vec3 d2 = d - D * dd, p2 = p - D * dot( p, D ); t = clamp( dot( p2, d2 ) / max( dot( d2, d2 ), 1e-5 ), 0., 1. ); p2 -= d2 * t; e = vec2( length( p2 ), 0. ); al = smoothstep( .55, .85, - d.y / length( d ) ); /* bras baissé ; levé, il écarte les mèches comme il les trouve */ }
float r = depR( uDepR[ k ], t ) + .010, q = r * r - dot( e, e ); if ( q <= 0. || al <= 0. ) continue; float c = dot( a + d * t - mc, D ), b = c > 0. ? c * smoothstep( 0., .35, q / ( r * r ) ) : c; de = max( de, ( b + sqrt( q ) ) * al ); } de = de > -.03 ? min( .2, de < .03 ? ( de + .03 ) * ( de + .03 ) / .12 : de ) : 0.; if ( uDepK.y > 1.5 ) for ( int i = 0; i < 4; i ++ ) { vec3 n; float fo, g = depBuste( mc + D * de, uDepP, uDepQ, 1., n, fo ); if ( g > .009 || g < -.3 ) break; de += ( .010 - g ) / max( dot( n, D ), .4 ); } transformed += D * min( de, .22 ); }
`; const dep = (a, U) => U.uDepK ? a.replace('#include <common>', '#include <common>\n' + (U.uDepH ? 'attribute vec4 aMeche;\n' : '') + DEPV).replace('#include <skinning_vertex>', '#include <skinning_vertex>\n' + DEP.replace('/*COTE*/', U.uDepH ? COTE : '')) : a;

  /* ================= fabrique de matières ================= */
  let nb = 0; A.matiere = (o = {}) => {
    const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, side: o.cote === undefined ? T.FrontSide : o.cote, transparent: !!o.transparent, alphaTest: o.alphaTest || 0, vertexColors: !!o.vertexColors, depthWrite: o.depthWrite === undefined ? !o.transparent : o.depthWrite }); m.name = o.nom || 'anime'; m.toneMapped = false; m.shadowSide = o.coteOmbre === undefined ? T.FrontSide : o.coteOmbre; if (o.decale) { m.polygonOffset = true; m.polygonOffsetFactor = o.decale; m.polygonOffsetUnits = o.decale; }
    const U = m.userData.u = Object.assign({}, o.uniforms), cle = 'mva12-' + (o.cle || o.nom || 'x' + nb++); m.defines = Object.assign({ STANDARD: '' }, o.defines);
    m.onBeforeCompile = s => { Object.assign(s.uniforms, uCommun, U); let a = s.vertexShader, f = s.fragmentShader;
      a = a.replace('#include <common>', `#include <common>\nvarying vec2 vMvaUv; varying vec3 vMvaP; ${o.visage ? 'varying vec3 vAvantM, vDroiteM;' : ''}\n${o.vertexPars || ''}`).replace('#include <project_vertex>', `#include <project_vertex>\nvMvaP = transpose( mat3( viewMatrix ) ) * ( mvPosition.xyz - viewMatrix[ 3 ].xyz ); ${o.sansUv ? 'vMvaUv = vec2( 0. );' : 'vMvaUv = uv;'}
${o.visage ? '{ mat3 k = mat3( modelMatrix );\n#ifdef USE_SKINNING\nk = k * mat3( skinMatrix );\n#endif\nvAvantM = k * vec3( 0., 0., 1. ); vDroiteM = k * vec3( 1., 0., 0. ); }' : ''}\n${o.vertex || ''}`);
      if (o.debut) a = a.replace('#include <beginnormal_vertex>', o.debutN || '#include <beginnormal_vertex>').replace('#include <begin_vertex>', o.debut);
      f = f.replace('#include <common>', `#include <common>\nvarying vec2 vMvaUv; varying vec3 vMvaP; ${o.visage ? 'varying vec3 vAvantM, vDroiteM;' : 'const vec3 vAvantM = vec3( 0., 0., 1. ), vDroiteM = vec3( 1., 0., 0. );'}`).replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${SORTIE}\n${LUMIERE}\n${o.pars || ''}`);
      f = f.replace('#include <lights_physical_fragment>', '').replace('#include <lights_fragment_begin>', '').replace('#include <lights_fragment_maps>', '').replace('#include <lights_fragment_end>', '').replace('#include <aomap_fragment>', '');
      const i = f.indexOf('#include <opaque_fragment>'); f = f.slice(0, i).replace(/vec3 totalDiffuse[\s\S]*$/, '') + `MvaSurf S; S.clair = diffuseColor.rgb; S.ombre = S.clair * .8; S.creux = S.clair * .6; S.seuil = .5; S.doux = .035; S.relief = 1.; S.sdf = -1.; S.reflet = vec3( 0. ); S.refletM = 0.; S.bord = .8; S.metal = 0.; S.fixe = 0.; S.porte = 1.; S.alpha = 1.;
{ ${o.surface || ''} }
diffuseColor.a = S.alpha;
vec3 outgoingLight = mvaDefait( mvaEclaire( S, vMvaP, normalize( normal ) ) );
` + f.slice(i); s.vertexShader = dep(a, U); s.fragmentShader = f; if (o.apres) o.apres(s); };
    m.customProgramCacheKey = () => cle; return m; };

  /* contour : coque inversée d'épaisseur constante à l'écran (≈ 1,3 pixel en 1080p, un peu plus de près, s'efface au loin) ; normale lissée dans l'attribut (xyz ; w = épaisseur 0…1) */
  A.contour = (o = {}) => { const at = o.attribut, m = new T.MeshBasicMaterial({ color: 0xffffff, side: T.BackSide }); m.name = (o.nom || 'anime') + '-contour'; m.toneMapped = false; const U = m.userData.u = Object.assign({ uMvaTrait: v(new T.Color(o.couleur || '#4a2620')), uMvaE: v(new T.Vector4(o.largeur === undefined ? 1 : o.largeur, o.recul === undefined ? 0.0012 : o.recul, o.max || 0.0042, 0)), uMvaTaille: window.MVR ? MVR.u.taille : v(new T.Vector4(1280, 800, 1, 1)) }, o.uniforms);
    { const c = rgb(o.couleur || '#4a2620'); U.uMvaTrait.value.setRGB(c[0], c[1], c[2], T.LinearSRGBColorSpace); }
    m.onBeforeCompile = s => { Object.assign(s.uniforms, uCommun, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform vec4 uMvaE, uMvaTaille; uniform vec4 uMvaR; ${at ? `attribute vec4 ${at};` : ''} varying float vMvaT, vMvaG; varying vec3 vMvaP;\n${o.vertexPars || ''}`).replace('#include <beginnormal_vertex>', `vec3 objectNormal = vec3( ${at ? at + '.xyz' : 'normal'} ); float mvaE = ${at ? at + '.w' : '1.'};\n${o.normale || ''}`).replace('#include <begin_vertex>', `#if ! defined( USE_ENVMAP ) && ! defined( USE_SKINNING )\nvec3 objectNormal = vec3( ${at ? at + '.xyz' : 'normal'} ); float mvaE = ${at ? at + '.w' : '1.'};\n${o.normale || ''}\n#endif\nvec3 transformed = vec3( position );\n${o.debut || ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvMvaP = transpose( mat3( viewMatrix ) ) * ( mvPosition.xyz - viewMatrix[ 3 ].xyz ); vMvaT = 1.;
{ vec3 mvaN = objectNormal; /* déjà posée par skinnormal_vertex */ mvaN = normalMatrix * mvaN; float l = length( mvaN ); mvaN = l > 1e-5 ? mvaN / l : vec3( 0. );
float d = max( - mvPosition.z, .05 ), px = 2. * d / ( projectionMatrix[ 1 ][ 1 ] * max( uMvaTaille.y, 200. ) ), w = min( uMvaR.x * uMvaE.x * mvaE * px * ( 1. - smoothstep( 16., 42., d ) ) * max( uMvaTaille.y, 200. ) / 1080., uMvaE.z ); ${o.vertex || ''} mvPosition.xyz += mvaN * w; mvPosition.xyz *= 1. + uMvaE.y / d; gl_Position = projectionMatrix * mvPosition; vMvaG = mvaE < .004 || w < px * .06 ? 0. : 1.; vMvaT = mvaE; }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vMvaT, vMvaG; varying vec3 vMvaP; uniform vec3 uMvaTrait;\n${o.pars || ''}`).replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${SORTIE}`).replace('#include <map_fragment>', `if ( vMvaG < .999 || vMvaT < .002 ) discard; vec3 mvaC = uMvaTrait; ${o.surface || ''}
#ifdef MV_CADRE
{ float y = dot( mvSoleilC.rgb * RECIPROCAL_PI + mvAmb.rgb * .4, MVA_Y ) * max( mvPlus[ 0 ].x, 1. ); mvaC *= mix( .62, 1., clamp( log2( max( y, 1e-3 ) / .14 ) / 3.7, 0., 1. ) ); }
#endif
diffuseColor.rgb = mvaDefait( mvaC );`); s.vertexShader = dep(s.vertexShader, U); if (o.apres) o.apres(s); };
    const cle = 'mva1-trait-' + (o.cle || at || 'n'); m.customProgramCacheKey = () => cle; return m; };
})();
