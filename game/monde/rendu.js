/* LE POULS DES NATIONS · rendu : la chaîne d’affichage et les valeurs partagées par tous les matériaux du monde.
   MVR.q      qualité : 0 essai (rendu direct, sans effets ni ombres) · 1 éco · 2 moyenne · 3 élevée · 4 ultra ; ?q=N dans l’adresse la force
   MVR.u      uniformes communs, mêmes objets partout (onBeforeCompile = s => Object.assign(s.uniforms, { uTemps: MVR.u.temps }))
   MVR.lampe  lumière locale (réverbère, vitrine, lanterne…) : voir plus bas · MVR.net({ distance, force }) : mise au point (cinématiques)
   MVR.cree   fabrique la chaîne pour un moteur three : cible HDR multi-échantillonnée → opaques → occlusion → transparents → effets → écran
   Les blocs de shader de three (brouillard, ombres, soleil, environnement, alpha des opaques) sont remplacés ici, une fois pour toutes, mais seulement
   dans les programmes de notre moteur (#define MV_CADRE) : les portraits et la qualité 0 gardent l’éclairage ordinaire de three.
   Unités : 1 = blanc d’écran ; soleil de midi ≈ 4 ; ciel ≈ 1. Profondeur inversée (1 près, 0 loin) sur la carte graphique, matrices ordinaires en JavaScript. */
(() => {
  'use strict';
  const T = window.THREE, PI = Math.PI, v = x => ({ value: x }), clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t;
  const m = /[?&]q=(\d)/.exec(location.search);
  const MVR = window.MVR = {
    envoie: 1 /* le moteur appelle MVA.envoie lui-même */,
    q: m ? Math.min(4, +m[1]) : 3, force: !!m, u: {
      temps: v(0), vent: v(new T.Vector4(0.8, 0.6, 1, 0)) /* direction x z, force, phase des rafales */, nuit: v(0), pluie: v(0), mouille: v(0), flaques: v(0), soleil: v(new T.Vector3(0.4, 0.8, 0.4)), soleilC: v(new T.Color('#fff4de')), joueur: v(new T.Vector3()), oeil: v(new T.Vector3()),
      pieceJour: v(new T.Color(0.9, 0.9, 0.9)), pieceSoleil: v(new T.Color(4, 3.9, 3.6)), pieceLampes: v(new T.Color(1, 1, 1)), pieceVue: v(new T.Color(1, 1, 1)) /* pièces : ciel, soleil, lampes, vue des fenêtres */, imageOpaque: v(null), profondeur: v(null), taille: v(new T.Vector4(1, 1, 1, 1)), ombreRelief: v(null)
    }
  };

  /* ================= données d’image : un seul bloc d’uniformes, rempli une fois par image et par scène ================= */
  const CHAMPS = [['mat4', 'mvOmbreM', 4], ['vec4', 'mvOmbreP', 4] /* décalage de normale (m), –, marge, actif */, ['vec4', 'mvOmbreR', 4] /* case de l’atlas : coin, côté, texel */, ['vec4', 'mvSoleil'] /* direction vers la lumière, ombres 0/1 */, ['vec4', 'mvSoleilC'] /* couleur × force, part des ombres de nuages */, ['vec4', 'mvOeil'] /* caméra, temps */,
    ['vec4', 'mvBrume'] /* densité basse, décroissance, altitude, voile uniforme */, ['vec4', 'mvBrume2'] /* début, g, –, distance des rayons */, ['vec4', 'mvBrumeA'] /* couleur de la nappe */, ['vec4', 'mvBrumeS'] /* nappe éclairée par le soleil */, ['vec4', 'mvVent'], ['vec4', 'mvPluie'] /* pluie, mouillé, flaques, neige */, ['vec4', 'mvJoueur'], ['vec4', 'mvTaille'], ['vec4', 'mvProf'],
    ['vec4', 'mvGrille'] /* lampes : origine x z, 1/case, cases par côté */, ['vec4', 'mvGrille2'] /* rang de la grille, rang des lampes, nuit, mobiles */, ['vec4', 'mvMode'] /* pièce 0/1, qualité, nuit, – */, ['vec4', 'mvNuage'] /* cumulus : échelle, dérive x z (m), seuil de couverture */, ['vec4', 'mvAmb'] /* lumière ambiante, part neutralisée */, ['mat4', 'mvVPAv'] /* vue × projection de l’image précédente */, ['vec4', 'mvMob', 8] /* lampes mobiles : (x y z rayon) (r g b –) × 4 */, ['vec4', 'mvPlus', 4] /* étalonnage : (expo, contraste, saturation, b) (balance, c) (teinte des ombres, –) (teinte des hautes lumières, –) */, ['vec4', 'mvVoile'] /* teinte du voile des lointains, clarté de l’air proche */,
    ['vec4', 'mvNueP', 2] /* cumulus : décalage x z, hauteur, couche (deux versions) */, ['vec4', 'mvNueW'] /* parts des deux versions, hauteur au-dessus de l’œil, présence */, ['vec4', 'mvNueS'] /* faces au soleil */, ['vec4', 'mvNueO'] /* faces à l’ombre */];
  const OFF = {}; let TAILLE = 0; const GLSL_UBO = CHAMPS.map(([t, n, k]) => { OFF[n] = TAILLE; TAILLE += (t === 'mat4' ? 16 : 4) * (k || 1); return ` highp ${t} ${n}${k ? `[${k}]` : ''};`; }).join('\n');
  const LOIN = '#ifdef USE_REVERSED_DEPTH_BUFFER\n#define MV_LOIN(p) vec4((p).xy,0.,(p).w)\n#else\n#define MV_LOIN(p) (p).xyww\n#endif';
  const PREFIXE = `#define MV_CADRE\nlayout(std140) uniform MVCadre {\n${GLSL_UBO}\n};\n${LOIN}`;

  /* ================= blocs GLSL ================= */
  const B = T.ShaderChunk, remplace = (n, a, b) => { if (!B[n].includes(a)) { console.warn('rendu : bloc three inattendu', n); return; } B[n] = B[n].replace(a, b); };
  /* couleur du ciel et brouillard : nappe basse (exponentielle en hauteur) + voile bleuté des lointains, tous deux éclairés par le soleil */
  B.mv_brume = `#ifdef MV_CADRE
#ifndef MV_BRUME_F
#define MV_BRUME_F
uniform sampler2D mvCielT;
vec3 mvCiel( vec3 d ) { float e = asin( clamp( d.y, -1., 1. ) ) * .6366197724; return textureLod( mvCielT, vec2( atan( d.z, d.x ) * .1591549431 + .5, .5 + .5 * sign( e ) * sqrt( abs( e ) ) ), 0. ).rgb; }
void mvBrumeCalc( vec3 P, out vec3 L, out vec3 Tr ) {
  vec3 r = P - mvOeil.xyz; float D = length( r ); vec3 d = r / max( D, 1e-3 ); float b = mvBrume.y, dh = clamp( r.y * b, -30., 30. );
  float k = abs( dh ) > 1e-3 ? ( 1. - exp( - dh ) ) / dh : 1. - .5 * dh;
  float tb = min( mvBrume.x * exp( - clamp( ( mvOeil.y - mvBrume.z ) * b, -3., 40. ) ) * k * max( 0., D - 6. ), 30. );
  /* voile : air limpide près de soi, il ne compte vraiment qu’au-delà de mvBrume2.x mètres, et s’éclaircit en altitude */
  float th = mvBrume.w * D * D / ( D + mvBrume2.x ) * exp( - max( 0., .5 * ( P.y + mvOeil.y ) - 120. ) * .0011 );
  float mu = dot( d, mvSoleil.xyz ), g = mvBrume2.y, ph = .25 * ( 1. - g * g ) / pow( max( 1. + g * g - 2. * g * mu, 1e-3 ), 1.5 );
  /* sur un court trajet la lumière diffusée est bleue et sombre ; elle ne rejoint la couleur de l’horizon que dans les grands lointains */
  vec3 cH = mvCiel( normalize( vec3( d.x, max( d.y, .03 ), d.z ) ) ) * mvVoile.rgb * mix( vec3( .52, .74, 1.08 ) * mvVoile.w, vec3( 1. ), 1. - exp( - th * 1.6 ) ), cB = mvBrumeA.rgb + mvBrumeS.rgb * ph;
  Tr = exp( - tb - th * vec3( .72, 1., 1.42 ) ); L = ( 1. - Tr ) * mix( cH, cB, tb / max( tb + th, 1e-5 ) );
}
vec4 mvBrumeDe( vec3 P ) { vec3 L, Tr; mvBrumeCalc( P, L, Tr ); return vec4( L, Tr.g ); }
#endif
#else
#ifndef MV_BRUME_F
#define MV_BRUME_F
vec3 mvCiel( vec3 d ) { return mix( vec3( .75, .86, .95 ), vec3( .2, .42, .75 ), sqrt( max( d.y, 0. ) ) ); }
vec4 mvBrumeDe( vec3 P ) { return vec4( 0., 0., 0., 1. ); }
#endif
#endif`;
  /* valeur non finie (division par zéro, puissance d’un nombre négatif…) : un seul pixel suffirait à noircir tout l’écran par le halo ; test sur les bits, que les compilateurs n’effacent pas */
  B.mv_sain = `#ifndef MV_SAIN_F\n#define MV_SAIN_F\nbool mvFou( vec3 c ) { return any( equal( floatBitsToUint( c ) & uvec3( 0x7f800000u ), uvec3( 0x7f800000u ) ) ); }\n#endif`;
  /* étalonnage et son inverse exact : lumière de la scène ↔ couleur affichée (sRGB 0…1).
     Courbe par canal y = z / (b·z + c), z = x^contraste, entre un léger mélange des canaux et son démélange (les hautes lumières tendent vers le blanc sans virer) */
  const ETAL = `const vec3 MV_Y = vec3( .2126, .7152, .0722 ); const float MV_KI = .14, MV_KO = .20;
vec3 mvMele( vec3 c, float k ) { return mix( c, vec3( dot( c, vec3( 1. / 3. ) ) ), k ); } vec3 mvDemele( vec3 c, float k ) { return ( c - dot( c, vec3( 1. / 3. ) ) * k ) / ( 1. - k ); }
vec3 mvTeinteL( float l ) { return mix( mvPlus[ 2 ].rgb, mvPlus[ 3 ].rgb, smoothstep( .02, .9, l ) ); }
vec3 mvEtalonne( vec3 c ) { vec4 E = mvPlus[ 0 ]; c *= E.x * mvPlus[ 1 ].rgb; c *= mvTeinteL( max( dot( c, MV_Y ), 0. ) ); c = pow( max( mvMele( c, MV_KI ), 0. ), vec3( E.y ) ); c = mvDemele( c / ( c * E.w + mvPlus[ 1 ].w ), MV_KO ); float l = dot( c, MV_Y ); c = clamp( l + ( c - l ) * E.z, 0., 1. ); return mix( c * 12.92, 1.055 * pow( c, vec3( 1. / 2.4 ) ) - .055, step( .0031308, c ) ); }
vec3 mvDefait( vec3 d ) { vec4 E = mvPlus[ 0 ]; d = clamp( d, 0., .985 ); vec3 c = mix( d / 12.92, pow( ( d + .055 ) / 1.055, vec3( 2.4 ) ), step( .04045, d ) ); float l = dot( c, MV_Y ); c = mvMele( l + ( c - l ) / E.z, MV_KO ); c = mvPlus[ 1 ].w * c / max( 1. - E.w * c, 1e-3 ); c = mvDemele( pow( max( c, 0. ), vec3( 1. / E.y ) ), MV_KI ); l = max( dot( c, MV_Y ), 0. ); l = max( dot( c / mvTeinteL( l ), MV_Y ), 0. ); c /= mvTeinteL( l ); return c / ( E.x * mvPlus[ 1 ].rgb ); }`;
  B.mv_etalon = `#ifndef MV_ETALON_F\n#define MV_ETALON_F\n#ifdef MV_CADRE\n${ETAL}\n#else\nvec3 mvEtalonne( vec3 c ) { return c; }\nvec3 mvDefait( vec3 d ) { d = clamp( d, 0., 1. ); return mix( d / 12.92, pow( ( d + .055 ) / 1.055, vec3( 2.4 ) ), step( .04045, d ) ); }\n#endif\n#endif`;
  /* ombres du soleil : atlas de cascades, filtre en tente 5 × 5 (neuf lectures comparées), fondu d’une cascade à l’autre ; ombres des nuages */
  B.mv_ombre = `#ifdef MV_CADRE
#ifndef MV_OMBRE_F
#define MV_OMBRE_F
uniform highp sampler2DShadow mvOmbreT;
#ifndef MV_BRUIT_F
#define MV_BRUIT_F
uniform sampler2D mvBruitT;
#endif
#include <mv_couv>
float mvOmbreCase( int i, vec3 c ) {
  vec4 R = mvOmbreR[ i ]; float T = R.w; vec2 uv = ( R.xy + c.xy * R.z ) / T, b = floor( uv + .5 ); float s = uv.x + .5 - b.x, t = uv.y + .5 - b.y; b = ( b - .5 ) * T;
  #if MV_Q >= 2
  vec3 uw = vec3( 4. - 3. * s, 7., 1. + 3. * s ), vw = vec3( 4. - 3. * t, 7., 1. + 3. * t );
  vec3 u = vec3( ( 3. - 2. * s ) / uw.x - 2., ( 3. + s ) / 7., s / uw.z + 2. ) * T + b.x, w = vec3( ( 3. - 2. * t ) / vw.x - 2., ( 3. + t ) / 7., t / vw.z + 2. ) * T + b.y;
  float o = 0.;
  o += vw.x * ( uw.x * textureLod( mvOmbreT, vec3( u.x, w.x, c.z ), 0. ) + uw.y * textureLod( mvOmbreT, vec3( u.y, w.x, c.z ), 0. ) + uw.z * textureLod( mvOmbreT, vec3( u.z, w.x, c.z ), 0. ) );
  o += vw.y * ( uw.x * textureLod( mvOmbreT, vec3( u.x, w.y, c.z ), 0. ) + uw.y * textureLod( mvOmbreT, vec3( u.y, w.y, c.z ), 0. ) + uw.z * textureLod( mvOmbreT, vec3( u.z, w.y, c.z ), 0. ) );
  o += vw.z * ( uw.x * textureLod( mvOmbreT, vec3( u.x, w.z, c.z ), 0. ) + uw.y * textureLod( mvOmbreT, vec3( u.y, w.z, c.z ), 0. ) + uw.z * textureLod( mvOmbreT, vec3( u.z, w.z, c.z ), 0. ) );
  return o / 144.;
  #else
  vec2 uw = vec2( 3. - 2. * s, 1. + 2. * s ), vw = vec2( 3. - 2. * t, 1. + 2. * t ); vec2 u = vec2( ( 2. - s ) / uw.x - 1., s / uw.y + 1. ) * T + b.x, w = vec2( ( 2. - t ) / vw.x - 1., t / vw.y + 1. ) * T + b.y;
  return ( vw.x * ( uw.x * textureLod( mvOmbreT, vec3( u.x, w.x, c.z ), 0. ) + uw.y * textureLod( mvOmbreT, vec3( u.y, w.x, c.z ), 0. ) ) + vw.y * ( uw.x * textureLod( mvOmbreT, vec3( u.x, w.y, c.z ), 0. ) + uw.y * textureLod( mvOmbreT, vec3( u.y, w.y, c.z ), 0. ) ) ) / 16.;
  #endif
}
float mvOmbre( vec3 P, vec3 N ) {
  if ( mvSoleil.w < .5 ) return 1.;
  float nl = dot( N, mvSoleil.xyz ), s = .3 + sqrt( clamp( 1. - nl * nl, 0., 1. ) );
  for ( int i = 0; i < 4; i ++ ) {
    vec4 p = mvOmbreP[ i ]; if ( p.w < .5 ) break;
    vec3 c = ( mvOmbreM[ i ] * vec4( P + N * ( p.x * s ), 1. ) ).xyz; vec2 e = abs( c.xy - .5 ); float b = max( e.x, e.y ), l = .5 - p.z;
    if ( b < l && c.z > 0. ) {
      float o = mvOmbreCase( i, c ), t = smoothstep( l - .07, l, b );
      if ( t > 0. ) { float o2 = 1.; if ( i < 3 ) { vec4 q = mvOmbreP[ i + 1 ]; if ( q.w > .5 ) { vec3 c2 = ( mvOmbreM[ i + 1 ] * vec4( P + N * ( q.x * s ), 1. ) ).xyz; if ( max( abs( c2.x - .5 ), abs( c2.y - .5 ) ) < .5 - q.z ) o2 = mvOmbreCase( i + 1, c2 ); } } o = mix( o, o2, t ); }
      return o;
    }
  }
  return 1.;
}
/* terre : altitude (+ 200 m) sous laquelle une montagne cache le soleil ; 1 hors de l’île et dans les pièces */
uniform sampler2D mvReliefT;
float mvRelief( vec3 P ) { if ( mvMode.x > .5 || max( abs( P.x ), abs( P.z ) ) > 1792. ) return 1.; return 1. - mix( .5, 1., smoothstep( .08, .30, mvSoleil.y ) ) * ( 1. - smoothstep( -3.6, -.3, P.y + 200. - textureLod( mvReliefT, ( P.xz + 1795.507 ) / 3591.014, 0. ).r ) ); /* soleil très bas : ombre adoucie, sinon toutes les vallées seraient noires */ }
float mvNuages( vec3 P ) { if ( mvSoleilC.w <= 0. ) return 1.; vec2 w = P.xz + mvSoleil.xz / max( mvSoleil.y, .2 ) * ( 900. - P.y ) + mvNuage.yz; return 1. - mvSoleilC.w * smoothstep( .12, .8, mvCouvDe( mvBruitT, w, mvNuage ) ); }
#endif
#else
#ifndef MV_OMBRE_F
#define MV_OMBRE_F
float mvOmbre( vec3 P, vec3 N ) { return 1.; }
float mvNuages( vec3 P ) { return 1.; }
float mvRelief( vec3 P ) { return 1.; }
#endif
#endif`;
  /* lampes : une grille au sol donne, pour chaque case, les huit lampes les plus fortes ; aucune limite de nombre dans le monde */
  B.mv_lampes = `#ifdef MV_CADRE
#ifndef MV_LAMPES_F
#define MV_LAMPES_F
uniform highp sampler2D mvLampesT;
/* L : direction vers la lampe (monde) ; renvoie couleur × atténuation */
vec3 mvLampe( float n, vec3 P, out vec3 L ) {
  int k = int( n + .5 ); ivec2 o = ivec2( ( k & 127 ) * 4, int( mvGrille2.y ) + ( k >> 7 ) ); vec4 a = texelFetch( mvLampesT, o, 0 );
  vec3 d = a.xyz - P; float r2 = dot( d, d ), i2 = 1. / ( a.w * a.w ); L = d * inversesqrt( max( r2, 1e-6 ) ); float f = r2 * i2; if ( f >= 1. ) return vec3( 0. ); vec4 c = texelFetch( mvLampesT, o + ivec2( 1, 0 ), 0 );
  f = 1. - f * f; f = f * f / ( r2 + .25 ); vec4 e = texelFetch( mvLampesT, o + ivec2( 2, 0 ), 0 ); if ( e.w > -1. ) f *= smoothstep( e.w, mix( e.w, 1., .55 ), dot( - L, e.xyz ) );
  return c.rgb * f * mix( 1., mvGrille2.z, c.w );
}
vec3 mvLampeMob( int i, vec3 P, out vec3 L ) { vec4 a = mvMob[ i * 2 ]; vec3 d = a.xyz - P; float r2 = dot( d, d ), f = r2 / ( a.w * a.w ); L = d * inversesqrt( max( r2, 1e-6 ) ); if ( f >= 1. ) return vec3( 0. ); f = 1. - f * f; return mvMob[ i * 2 + 1 ].rgb * f * f / ( r2 + .25 ); }
/* rang dans la texture de la case qui contient P, ou -1 */
ivec2 mvCase( vec3 P ) { vec2 g = floor( ( P.xz - mvGrille.xy ) * mvGrille.z ); if ( g.x < 0. || g.y < 0. || g.x >= mvGrille.w || g.y >= mvGrille.w ) return ivec2( -1 ); int k = int( g.y * mvGrille.w + g.x ) * 2; return ivec2( k & 511, int( mvGrille2.x ) + ( k >> 9 ) ); }
#endif
#endif`;
  /* le brouillard remplace celui de three partout ; la position dans le monde est toujours transmise */
  const b0 = { fp: B.fog_pars_vertex, fv: B.fog_vertex, ff: B.fog_pars_fragment, fr: B.fog_fragment };
  B.fog_pars_vertex = `#ifdef MV_CADRE\nvarying highp vec3 vMvPos;\n#else\n${b0.fp}\n#endif`;
  B.fog_vertex = `#ifdef MV_CADRE\nvMvPos = transpose( mat3( viewMatrix ) ) * ( mvPosition.xyz - viewMatrix[ 3 ].xyz );\n#else\n${b0.fv}\n#endif`;
  B.fog_pars_fragment = `#ifdef MV_CADRE\nvarying highp vec3 vMvPos;\n#include <mv_brume>\n#else\n${b0.ff}\n#endif`;
  B.fog_fragment = `#ifdef MV_CADRE
#ifdef USE_FOG
{ vec3 mvL, mvTr; mvBrumeCalc( vMvPos, mvL, mvTr );
  #ifdef MV_ADDITIF
  gl_FragColor.rgb *= mvTr;
  #else
  vec3 mvC = gl_FragColor.rgb * mvTr;
  #if defined( OPAQUE ) && defined( MV_AMBIANT )
  gl_FragColor.a = 1. - ( 1. - gl_FragColor.a ) * dot( mvC, vec3( .3, .6, .1 ) ) / max( dot( mvC + mvL, vec3( .3, .6, .1 ) ), 1e-5 );
  #endif
  gl_FragColor.rgb = mvC + mvL;
  #endif
}
#endif
#else
${b0.fr}
#endif`;
  /* soleil (cascades + nuages) puis lampes, à la place des lumières directionnelles de three */
  B.mv_eclairage = `vec3 mvSoleilV = normalize( ( viewMatrix * vec4( mvSoleil.xyz, 0. ) ).xyz ); vec3 mvNg = transformNormalByInverseViewMatrix( nonPerturbedNormal, viewMatrix ); float mvLumSoleil = 1.;
directLight.visible = true; directLight.direction = mvSoleilV;
#ifndef MV_TRANSLUCIDE
if ( dot( geometryNormal, mvSoleilV ) <= 0. ) mvLumSoleil = 0.; else
#endif
{
  #ifdef USE_SHADOWMAP
  if ( receiveShadow ) mvLumSoleil = mvOmbre( vMvPos, mvNg );
  #endif
  mvLumSoleil *= mvNuages( vMvPos );
  mvLumSoleil *= mvRelief( vMvPos ); /* terre : ombre lointaine des montagnes (terre_ombre.js) */
}
directLight.color = mvSoleilC.rgb * mvLumSoleil;
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
/* reflet du soleil : plafond doux, sinon un barreau de quelques pixels vaut mille fois le blanc */ { float mvE = max( reflectedLight.directSpecular.r, max( reflectedLight.directSpecular.g, reflectedLight.directSpecular.b ) ); reflectedLight.directSpecular *= 14. / ( 14. + mvE ); }
mvPartSoleil = reflectedLight.directDiffuse + reflectedLight.directSpecular;
#if MV_Q == 1 && defined( STANDARD )
/* v32 : cartes modestes : le reflet de chaque réverbère par une formule courte ; la nuit, huit lampes par pixel coûtaient plus que tout le reste */
#define MV_LAMPE_BRDF { float mvNl = dot( geometryNormal, directLight.direction ); if ( mvNl > 0. ) { vec3 mvCl = directLight.color * mvNl, mvH = normalize( directLight.direction + geometryViewDir ); reflectedLight.directDiffuse += mvCl * material.diffuseContribution * RECIPROCAL_PI; float mvA1 = material.roughness * material.roughness, mvA2 = mvA1 * mvA1, mvNh = max( dot( geometryNormal, mvH ), 0. ), mvLh = dot( directLight.direction, mvH ), mvDd1 = mvNh * mvNh * ( mvA2 - 1. ) + 1.; reflectedLight.directSpecular += mvCl * material.specularColorBlended * min( mvA2 / ( PI * mvDd1 * mvDd1 * 4. * max( .1, mvLh * mvLh ) * ( mvA1 + .5 ) ), 60. ); } }
#else
#define MV_LAMPE_BRDF RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if MV_Q >= 1
{ ivec2 mvO = mvCase( vMvPos ); vec3 mvD;
  #ifdef MV_SANS_LAMPE_DIFFUSE
  vec3 mvDd = reflectedLight.directDiffuse; /* lumière des lampes déjà cuite dans la matière : on n’ajoute que leur reflet */
  #endif
  if ( mvO.x >= 0 ) for ( int i = 0; i < 2; i ++ ) { vec4 n = texelFetch( mvLampesT, mvO + ivec2( i, 0 ), 0 ); if ( n.x < 0. ) break;
    for ( int j = 0; j < 4; j ++ ) { float k = n[ j ]; if ( k < 0. ) break; if ( mvGrille2.z < .004 && fract( k ) > .2 ) continue; /* v32 : réverbère éteint le jour : rien à lire */ directLight.color = mvLampe( k, vMvPos, mvD ); if ( directLight.color.r + directLight.color.g + directLight.color.b > .0015 ) { directLight.direction = normalize( ( viewMatrix * vec4( mvD, 0. ) ).xyz ); MV_LAMPE_BRDF } } }
  int nm = int( mvGrille2.w ); for ( int i = 0; i < 4; i ++ ) { if ( i >= nm ) break; directLight.color = mvLampeMob( i, vMvPos, mvD ); if ( directLight.color.r + directLight.color.g + directLight.color.b > .0015 ) { directLight.direction = normalize( ( viewMatrix * vec4( mvD, 0. ) ).xyz ); MV_LAMPE_BRDF } }
  #ifdef MV_SANS_LAMPE_DIFFUSE
  reflectedLight.directDiffuse = mvDd;
  #endif
}
#endif`;
  /* pluie : les surfaces tournées vers le haut foncent et luisent, des flaques se forment ; les matières des villes (MV_MATIERE) font la même chose à leur façon ; rien dans les pièces (mvPluie = 0) */
  B.lights_physical_fragment = `#if defined( MV_CADRE ) && ! defined( MV_MATIERE ) && ! defined( MV_TRANSLUCIDE )
if ( mvPluie.y > .01 ) { vec3 mvNw = transformNormalByInverseViewMatrix( normal, viewMatrix ); float mvW = mvPluie.y * smoothstep( .15, .85, mvNw.y ) * ( 1. - metalnessFactor ), mvF = mvPluie.z * smoothstep( .965, .995, mvNw.y ) * smoothstep( .50, .62, textureLod( mvBruitT, vMvPos.xz * .071, 0. ).r + .1 * mvPluie.z );
  diffuseColor.rgb *= 1. - mvW * ( .42 - .2 * dot( diffuseColor.rgb, vec3( .33 ) ) ); roughnessFactor = mix( roughnessFactor, min( roughnessFactor, .34 ), mvW * .85 ); roughnessFactor = mix( roughnessFactor, .06, mvF ); normal = normalize( mix( normal, ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz, mvF * .92 ) ); }
#endif
` + B.lights_physical_fragment;
  /* reflets écran (q ≥ 3) : le rayon réfléchi est suivi dans l’image et la profondeur précédentes ; s’il sort de l’image, l’environnement prend le relais */
  B.mv_reflet = `#if defined( MV_CADRE ) && MV_Q >= 3 && defined( MV_REFLET )
uniform highp sampler2D mvImageT, mvLinT;
#include <mv_sain>
vec4 mvReflet( vec3 P, vec3 N, vec3 V ) { vec3 R = reflect( - V, N ); float D = length( P - mvOeil.xyz ), pas = .10 + D * .022, s = .05 + D * .010 + pas * ( .35 + .3 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) ), av = 0.; if ( D > 60. ) return vec4( 0. );
  for ( int i = 0; i < 18; i ++ ) { vec4 q = mvVPAv * vec4( P + R * s, 1. ); if ( q.w < .05 ) break; vec2 u = q.xy / q.w * .5 + .5; if ( max( abs( u.x - .5 ), abs( u.y - .5 ) ) > .499 ) break; float e = q.w - texelFetch( mvLinT, ivec2( u * mvTaille.xy ), 0 ).r;
    if ( e > 0. && e < pas * 1.7 + .12 ) { float a = av, b = s; for ( int k = 0; k < 4; k ++ ) { float m = .5 * ( a + b ); vec4 z = mvVPAv * vec4( P + R * m, 1. ); vec2 w = z.xy / z.w * .5 + .5; if ( z.w > texelFetch( mvLinT, ivec2( w * mvTaille.xy ), 0 ).r ) { b = m; u = w; } else a = m; } vec2 f = smoothstep( vec2( 0. ), vec2( .10 ), .5 - abs( u - .5 ) ); vec3 mvIm = textureLod( mvImageT, u * mvTaille.xy * mvTaille.zw, 0. ).rgb; if ( mvFou( mvIm ) ) return vec4( 0. ); return vec4( min( mvIm, vec3( 24. ) ), f.x * f.y * ( 1. - smoothstep( 18., 46., s ) ) * ( 1. - smoothstep( 24., 58., D ) ) ); }
    av = s; s += pas; pas *= 1.27; } return vec4( 0. ); }
#endif`;
  remplace('lights_fragment_maps', 'radiance += iblRadiance;', `#if defined( MV_CADRE ) && MV_Q >= 3 && defined( MV_REFLET )
	if ( material.roughness < .42 && mvMode.w > .5 ) { vec3 mvN = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		#ifndef MV_VITRE
		if ( mvN.y > .75 )
		#endif
		{ vec4 mvS = mvReflet( vMvPos, mvN, normalize( mvOeil.xyz - vMvPos ) ); iblRadiance = mix( iblRadiance, mvS.rgb, mvS.a * ( 1. - smoothstep( .16, .42, material.roughness ) ) ); } }
	#endif
	radiance += iblRadiance;`);
  B.lights_pars_begin = '#include <mv_ombre>\n#include <mv_lampes>\n#include <mv_reflet>\n#include <mv_sain>\n#ifdef MV_CADRE\nvec3 mvPartSoleil = vec3( 0. );\n#endif\n' + B.lights_pars_begin;
  remplace('lights_fragment_begin', '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )', '#if defined( MV_CADRE ) && defined( RE_Direct )\n#include <mv_eclairage>\n#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )');
  remplace('lights_fragment_maps', 'irradiance += getIBLIrradiance( geometryNormal );', '#ifdef MV_CADRE\n\t\t\t{ vec3 mvI = getIBLIrradiance( geometryNormal ); irradiance += mix( mvI, vec3( dot( mvI, vec3( .2126, .7152, .0722 ) ) ), mvAmb.w ) * mvAmb.rgb; } /* l’œil s’habitue au bleu de l’ombre : on n’en garde qu’une partie */\n\t\t\t#else\n\t\t\tirradiance += getIBLIrradiance( geometryNormal );\n\t\t\t#endif');
  B.lights_fragment_end += '\n#define MV_AMBIANT';
  remplace('lights_fragment_begin', 'vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );', `vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( MV_CADRE ) && defined( TOON )
	if ( mvMode.x < .5 ) { /* three ne donne pas d’environnement à MeshToon : sans cela, tout visage à contre-jour serait noir */ float mvLn = dot( mvNueO.rgb, vec3( .2126, .7152, .0722 ) ); irradiance += mix( mvNueO.rgb, vec3( mvLn ), max( mvAmb.w, .6 ) ) * mvAmb.rgb * 3.4 * ( .8 + .2 * dot( transformNormalByInverseViewMatrix( geometryNormal, viewMatrix ), vec3( 0., 1., 0. ) ) ); }
	#endif`);
  /* plus de coordonnées d’ombre par sommet : la position monde suffit */
  B.shadowmap_pars_vertex = `#ifndef MV_CADRE\n${B.shadowmap_pars_vertex}\n#endif`; B.shadowmap_vertex = `#ifndef MV_CADRE\n${B.shadowmap_vertex}\n#endif`; B.shadowmap_pars_fragment = `#ifndef MV_CADRE\n${B.shadowmap_pars_fragment}\n#endif`; B.shadowmask_pars_fragment = `#ifdef MV_CADRE\nfloat getShadowMask() { return mvOmbre( vMvPos, vec3( 0., 1., 0. ) ); }\n#else\n${B.shadowmask_pars_fragment}\n#endif`;
  /* alpha des opaques = part de lumière directe : l’occlusion ambiante n’assombrit que le reste */
  remplace('opaque_fragment', 'gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `#if defined( MV_CADRE ) && defined( OPAQUE ) && defined( MV_AMBIANT )
{ vec3 mvPo = vec3( .3, .6, .1 ); float mvTo = max( dot( outgoingLight, mvPo ), 1e-4 ); /* soleil et lumière propre échappent à l’occlusion ; ciel, reflets et lampes la reçoivent */
diffuseColor.a = clamp( dot( mvPartSoleil + max( outgoingLight - reflectedLight.directDiffuse - reflectedLight.directSpecular - reflectedLight.indirectDiffuse - reflectedLight.indirectSpecular, 0. ), mvPo ) / mvTo, 0., 1. ); }
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );
#if defined( MV_CADRE ) && defined( MV_AMBIANT )
if ( mvFou( gl_FragColor.rgb ) ) gl_FragColor.rgb = vec3( 0. ); gl_FragColor.rgb = min( gl_FragColor.rgb, vec3( 900. ) );
#endif`);
  /* même texture pour occlusion, rugosité et métal : une seule lecture, une seule unité */
  B.metalnessmap_fragment = `#ifdef MV_ORM\nfloat metalnessFactor = metalness * texelRoughness.b;\n#else\n${B.metalnessmap_fragment}\n#endif`;
  remplace('aomap_fragment', 'texture2D( aoMap, vAoMapUv ).r', 'MV_AO_LU'); B.aomap_fragment = '#ifdef MV_ORM\n#define MV_AO_LU texelRoughness.r\n#else\n#define MV_AO_LU texture2D( aoMap, vAoMapUv ).r\n#endif\n' + B.aomap_fragment;

  /* ================= petites textures de bruit (faites au démarrage) ================= */
  const bruit = () => { const S = 256, n = S * S, D = new Uint8Array(n * 4), rnd = (() => { let s = 90210; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })(); const L = new Float32Array(65536); for (let i = 0; i < 65536; i++) L[i] = rnd(); const sm = t => t * t * t * (t * (t * 6 - 15) + 10);
    const val = (x, y, p, s) => { const xi = Math.floor(x), yi = Math.floor(y), fx = sm(x - xi), fy = sm(y - yi), x0 = ((xi % p) + p) % p, x1 = (x0 + 1) % p, y0 = ((yi % p) + p) % p, y1 = (y0 + 1) % p, h = (a, b) => L[(a * 73 + b * 6151 + s * 977) & 65535]; const a = h(x0, y0), b = h(x1, y0), c = h(x0, y1), d = h(x1, y1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; };
    const fbm = (u, w, p, o, s) => { let f = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { f += a * val(u * p, w * p, p, s + i * 7); t += a; a *= 0.5; p *= 2; } return f / t; };
    const vor = (u, w, p, s) => { const x = u * p, y = w * p, xi = Math.floor(x), yi = Math.floor(y); let d = 9; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const a = ((xi + i) % p + p) % p, b = ((yi + j) % p + p) % p, q = (a * 131 + b * 7919 + s * 337) & 65535, dx = xi + i + L[q] - x, dy = yi + j + L[(q * 31 + 7) & 65535] - y; d = Math.min(d, dx * dx + dy * dy); } return Math.sqrt(d); };
    for (let j = 0, k = 0; j < S; j++) for (let i = 0; i < S; i++, k += 4) { const u = i / S, w = j / S; const f = fbm(u, w, 4, 5, 1), c = 1 - vor(u + (f - 0.5) * 0.06, w, 7, 3), c2 = 1 - vor(u, w + (f - 0.5) * 0.04, 15, 5); D[k] = clamp((f * 0.62 + c * 0.32 + c2 * 0.14 - 0.24) * 1.35) * 255; D[k + 1] = fbm(u, w, 16, 4, 40) * 255; D[k + 2] = L[(k >> 2) & 65535] * 255; const g = fbm(u, w, 3, 3, 70); D[k + 3] = clamp(fbm(u * 1 + (g - 0.5) * 0.35, w, 8, 5, 90) * 1.5 - 0.25) * 255; }
    const t = new T.DataTexture(D, S, S, T.RGBAFormat, T.UnsignedByteType); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; t.name = 'bruit'; return t; };

  /* ================= lampes ================= */
  const LW = 512, LR = 24 /* rangs de lampes : 24 × 128 */, GN = 450, GC = 8, PR = 2 /* rangs de la grille des pièces */; const lampes = MVR.lampes = { liste: [], libres: [], mob: [], tex: null, data: null, sale: new Set(), pieces: new Map(), courante: null };
  /* rangs de la texture : [0, LR[ lampes · [LR, LR + PR[ grille de la pièce montrée · ensuite grille du monde */
  const lampesInit = () => { if (lampes.data) return; const h = LR + PR + Math.ceil(GN * GN * 2 / LW); lampes.h = h; lampes.data = new Float32Array(LW * h * 4); lampes.data.fill(-1, LR * LW * 4); const t = lampes.tex = new T.DataTexture(lampes.data, LW, h, T.RGBAFormat, T.FloatType); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; t.name = 'lampes'; };
  const ligne = y => lampes.sale.add(y);
  const ecritLampe = l => { const d = lampes.data, o = (Math.floor(l.n / 128) * LW + (l.n % 128) * 4) * 4, c = l.C, f = l.vivante ? l.force : 0; d[o] = l.x; d[o + 1] = l.y; d[o + 2] = l.z; d[o + 3] = l.rayon; d[o + 4] = c.r * f; d[o + 5] = c.g * f; d[o + 6] = c.b * f; d[o + 7] = l.nuit; if (l.dir) { d[o + 8] = l.dir[0]; d[o + 9] = l.dir[1]; d[o + 10] = l.dir[2]; d[o + 11] = Math.cos(l.angle * PI / 180); } else d[o + 11] = -2; ligne(Math.floor(l.n / 128)); };
  /* place une lampe dans une case : garde les huit plus fortes ; v32 : + 0,25 pour une lampe qui ne s’allume que la nuit (le numéro reste la partie entière) */
  const codeL = l => l.n + (l.nuit >= 1 ? 0.25 : 0);
  const caseAjoute = (o, l, i, j, x0, z0, c) => { const d = lampes.data, px = clamp(l.x, x0 + i * c, x0 + (i + 1) * c) - l.x, pz = clamp(l.z, z0 + j * c, z0 + (j + 1) * c) - l.z; if (px * px + pz * pz > l.rayon * l.rayon) return; const poids = n => { const q = lampes.liste[Math.floor(n)]; if (!q) return 0; const dx = x0 + (i + 0.5) * c - q.x, dz = z0 + (j + 0.5) * c - q.z; return q.force * (1 - Math.min(0.98, Math.hypot(dx, dz) / (q.rayon + c))) / (4 + dx * dx + dz * dz); }; let k = 0; while (k < 8 && d[o + k] >= 0) { if (Math.floor(d[o + k]) === l.n) return; k++; } if (k < 8) d[o + k] = codeL(l); else { let p = 0, pm = 1e9; for (let q = 0; q < 8; q++) { const w = poids(d[o + q]); if (w < pm) { pm = w; p = q; } } if (poids(l.n) > pm) d[o + p] = codeL(l); } };
  const X0 = -GN * GC / 2; const pose = (l, enleve) => { const R = l.rayon, i0 = Math.max(0, Math.floor((l.x - R - X0) / GC)), i1 = Math.min(GN - 1, Math.floor((l.x + R - X0) / GC)), j0 = Math.max(0, Math.floor((l.z - R - X0) / GC)), j1 = Math.min(GN - 1, Math.floor((l.z + R - X0) / GC)), d = lampes.data; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const t = (j * GN + i) * 2, o = ((LR + PR + (t >> 9)) * LW + (t & 511)) * 4; ligne(LR + PR + (t >> 9)); if (enleve) { let k = 0; for (let q = 0; q < 8; q++) if (d[o + q] >= 0 && Math.floor(d[o + q]) !== l.n) d[o + k++] = d[o + q]; for (; k < 8; k++) d[o + k] = -1; } else caseAjoute(o, l, i, j, X0, X0, GC); } };
  /* grille de la pièce montrée : 16 × 16 cases de 3 m */
  const PN = 16, PC = 3, posePiece = k => { lampes.courante = k; const d = lampes.data; d.fill(-1, LR * LW * 4, (LR + PR) * LW * 4); for (const l of lampes.pieces.get(k) || []) for (let j = 0; j < PN; j++) for (let i = 0; i < PN; i++) { const t = (j * PN + i) * 2; caseAjoute(((LR + (t >> 9)) * LW + (t & 511)) * 4, l, i, j, -PN * PC / 2, -PN * PC / 2, PC); } for (let y = LR; y < LR + PR; y++) ligne(y); };
  /* réverbères des rues et des routes (posés par putProp de monde.js) : hauteur, avancée, couleur, force, portée ; W.decor.<nom>.lampe l’emporte */
  MVR.LAMPES = { lampClassic: { y: 3.75, couleur: '#ffc27a', force: 34, rayon: 15 }, lampModern: { y: 4.9, z: 0.9, couleur: '#ffd9a8', force: 44, rayon: 17, dir: [0, -1, 0], angle: 82 }, lampNeon: { y: 3.0, couleur: '#9fe4ff', force: 22, rayon: 13 }, lampWood: { y: 2.75, z: 0.6, couleur: '#ffb264', force: 24, rayon: 12 } };
  MVR.lampe = o => { lampesInit(); const l = { x: 0, y: 3, z: 0, force: 4, rayon: 10, nuit: o.piece ? 0 : 1, halo: 0.6, angle: 75, dir: null, piece: null, mobile: 0, vivante: true, C: new T.Color(o.couleur || '#ffd9a0') }; for (const k in o) if (o[k] !== undefined && k !== 'couleur') l[k] = o[k]; if (l.dir) { const n = Math.hypot(...l.dir) || 1; l.dir = l.dir.map(x => x / n); }
    let f = l.force; Object.defineProperty(l, 'force', { get: () => f, set: x => { if (x === f) return; f = x; if (!l.mobile) ecritLampe(l); lampes.haloSale = true; } }); l.couleur = c => { l.C.set(c); if (!l.mobile) ecritLampe(l); lampes.haloSale = true; return l; }; l.eteins = () => { l.vivante = false; if (!l.mobile) ecritLampe(l); lampes.haloSale = true; }; l.allume = () => { l.vivante = true; if (!l.mobile) ecritLampe(l); lampes.haloSale = true; };
    l.enleve = () => { if (l.mobile) { const i = lampes.mob.indexOf(l); if (i >= 0) lampes.mob.splice(i, 1); return; } if (l.piece) { const L = lampes.pieces.get(l.piece) || [], i = L.indexOf(l); if (i >= 0) L.splice(i, 1); if (lampes.courante === l.piece) posePiece(l.piece); } else pose(l, true); lampes.liste[l.n] = null; lampes.libres.push(l.n); lampes.haloSale = true; };
    l.bouge = (x, y, z) => { if (l.mobile) { l.x = x; l.y = y; l.z = z; return; } if (!l.piece) pose(l, true); l.x = x; l.y = y; l.z = z; ecritLampe(l); if (!l.piece) pose(l); else if (lampes.courante === l.piece) posePiece(l.piece); };
    if (l.mobile) { lampes.mob.push(l); return l; } l.n = lampes.libres.length ? lampes.libres.pop() : lampes.liste.length; if (l.n >= LR * 128) { console.warn('trop de lampes'); return l; } lampes.liste[l.n] = l; ecritLampe(l); lampes.haloSale = true; if (l.piece) { if (!lampes.pieces.has(l.piece)) lampes.pieces.set(l.piece, []); lampes.pieces.get(l.piece).push(l); if (lampes.courante === l.piece) posePiece(l.piece); } else pose(l); return l; };
  /* lampes mobiles (phares, médaillon, étincelles) : les quatre qui comptent le plus autour de l’œil, écrites dans le bloc d’uniformes ; renvoie leur nombre */
  const mobP = new Float64Array(4), mobL = [null, null, null, null]; MVR.mobiles = (c, piece, x, y, z, nuit) => { let n = 0; for (const l of lampes.mob) { if (!l.vivante || (l.piece || null) !== piece) continue; const f = l.force * (l.nuit ? mix(1, nuit, l.nuit) : 1); if (f < 0.01) continue; const p = f / (9 + (l.x - x) ** 2 + (l.y - y) ** 2 + (l.z - z) ** 2); let i = n; while (i > 0 && mobP[i - 1] < p) { if (i < 4) { mobP[i] = mobP[i - 1]; mobL[i] = mobL[i - 1]; } i--; } if (i < 4) { mobP[i] = p; mobL[i] = l; if (n < 4) n++; } }
    for (let i = 0; i < n; i++) { const l = mobL[i], f = l.force * (l.nuit ? mix(1, nuit, l.nuit) : 1); c.pose('mvMob', l.x, l.y, l.z, l.rayon, i * 2); c.pose('mvMob', l.C.r * f, l.C.g * f, l.C.b * f, 0, i * 2 + 1); mobL[i] = null; } return n; };
  MVR.lampesPiece = k => { lampesInit(); if (k !== lampes.courante) posePiece(k); };
  const lampesEnvoie = (R, gl) => { if (!lampes.sale.size || !lampes.tex) return; const p = R.properties.get(lampes.tex); if (!p.__webglTexture || lampes.sale.size > 200) { lampes.tex.needsUpdate = true; lampes.sale.clear(); return; } R.state.activeTexture(gl.TEXTURE0); R.state.bindTexture(gl.TEXTURE_2D, p.__webglTexture); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); let n = 0; for (const y of lampes.sale) { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, LW, 1, gl.RGBA, gl.FLOAT, lampes.data, y * LW * 4); lampes.sale.delete(y); if (++n > 40) break; } };

  /* ================= mise au point (cinéma) ================= */
  const net = { d: 6, f: 0, dv: 6, fv: 0 }; MVR.net = o => { if (!o) { net.fv = 0; return; } net.dv = o.distance > 0 ? o.distance : net.dv; net.fv = clamp(o.force || 0); if (o.coupe) { net.d = net.dv; net.f = net.fv; } };

  /* ================= passes plein écran ================= */
  const VS = 'in vec3 position; out vec2 uv; void main() { uv = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }';
  const TETE = 'precision highp float; precision highp int; precision highp sampler2D; precision highp samplerCube; in vec2 uv; layout(location = 0) out vec4 S;\n';
  const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const plan = new T.Mesh(tri, new T.MeshBasicMaterial()); plan.frustumCulled = false; const camP = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  MVR.matiere = (nom, fs, uniforms = {}, o = {}) => new T.RawShaderMaterial(Object.assign({ name: nom, glslVersion: T.GLSL3, vertexShader: VS, fragmentShader: TETE + fs, uniforms, depthTest: false, depthWrite: false, blending: T.NoBlending }, o));
  const passe = MVR.passe = (R, mat, cible, face = 0, niveau = 0) => { const p = R.patient; R.patient = false; /* une passe n’est jamais sautée */ R.setRenderTarget(cible, face, niveau); plan.material = mat; R.render(plan, camP); R.patient = p; };
  /* compile d’avance une passe qui ne servira que plus tard (mise au point…) */ MVR.preparePasse = (R, mat, cible) => { const t = R.getRenderTarget(); R.setRenderTarget(cible); plan.material = mat; try { R.compile(plan, camP); } catch (e) { } R.setRenderTarget(t); };
  const BLOC = `layout(std140) uniform MVCadre {\n${GLSL_UBO}\n};\n`;

  /* ================= ombres en cascades : un atlas de cases carrées, chacune suit une tranche du champ de vision =================
     Une case couvre la sphère qui englobe sa tranche (taille constante : rien ne scintille quand la caméra tourne) et se déplace par pas d’un texel.
     Les cases lointaines sont redessinées moins souvent ; chaque case garde la matrice avec laquelle elle a été dessinée. */
  MVR.cascades = (R, lumiere, o) => {
    const n = o.coupes.length, ex = n > 1 ? 2 : 1, sh = lumiere.shadow, cote = o.cote, X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), c = new T.Vector3(), haut = new T.Vector3(), inv = R.state.buffers.depth.getReversed(), m4 = new T.Matrix4(), S01 = new T.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, inv ? -0.5 : 0.5, 0.5, 0, 0, 0, 1);
    const cams = o.coupes.map(() => { const k = new T.OrthographicCamera(-1, 1, 1, -1, 0, 100); k.matrixAutoUpdate = false; k.matrixWorldAutoUpdate = false; return k; }), fr = cams.map(() => new T.Frustum()), vp = cams.map((_, i) => new T.Vector4(i % 2, i >> 1, 1, 1)), M = cams.map(() => new T.Matrix4()), info = cams.map(() => ({ r: 0, texel: 0, pret: false }));
    sh.mapSize.set(cote, cote); sh._frameExtents.set(ex, ex); sh._viewportCount = n; sh._viewports = vp; sh.getViewport = i => vp[i]; sh.getCamera = i => cams[i]; sh.getFrustum = i => fr[i]; sh.updateMatrices = () => { }; sh.autoUpdate = false; sh.aFaire = 0; sh.tailleMin = o.tailleMin || cams.map(() => 0); lumiere.castShadow = true;
    const place = (i, centre, r, dir) => { const k = cams[i], f = info[i]; Z.copy(dir).normalize(); haut.set(0, 1, 0); if (Math.abs(Z.y) > 0.995) haut.set(0, 0, 1); X.crossVectors(haut, Z).normalize(); Y.crossVectors(Z, X); const t = 2 * r / cote, u = Math.floor(centre.dot(X) / t) * t, w = Math.floor(centre.dot(Y) / t) * t, d = centre.dot(Z) + r + (o.arriere || 120); k.matrixWorld.makeBasis(X, Y, Z); k.matrixWorld.setPosition(c.set(0, 0, 0).addScaledVector(X, u).addScaledVector(Y, w).addScaledVector(Z, d)); k.matrix.copy(k.matrixWorld); k.matrixWorldInverse.copy(k.matrixWorld).invert(); k.left = k.bottom = -r; k.right = k.top = r; k.near = 0; k.far = 2 * r + (o.arriere || 120) + (o.avant || 40); k.updateProjectionMatrix(); m4.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse); fr[i].setFromProjectionMatrix(m4); M[i].multiplyMatrices(S01, m4); f.r = r; f.texel = t; f.pret = true; sh.aFaire |= 1 << i; sh.needsUpdate = true; };
    /* sphère englobant la tranche [a, b] du champ de vision */
    const fwd = new T.Vector3(), ce = new T.Vector3(); const tranche = (cam, a, b, k2) => { let z, r; if (k2 >= (b - a) / (b + a)) { z = b; r = b * Math.sqrt(k2); } else { z = 0.5 * (b + a) * (1 + k2); r = 0.5 * Math.sqrt((b - a) * (b - a) + 2 * (b * b + a * a) * k2 + (b + a) * (b + a) * k2 * k2); } ce.setFromMatrixPosition(cam.matrixWorld).addScaledVector(fwd, z); return r; };
    let img = 0; return { n, cams, info, sh, place, dessine() { sh.aFaire = 0; }, pas(cam, dir, ech, forcer) { img++; const e = cam.matrixWorld.elements; fwd.set(-e[8], -e[9], -e[10]).normalize(); /* champ arrondi : un zoom ne fait pas trembler les ombres */ const fov = Math.max(48, Math.ceil(cam.fov / 8) * 8), ty = Math.tan(fov * PI / 360), tx = ty * Math.max(1, Math.ceil(cam.aspect * 4) / 4), k2 = tx * tx + ty * ty; sh.aFaire = 0; for (let i = 0; i < n; i++) { if (!forcer && info[i].pret && (i === 1 ? img % (MVR.q <= 1 ? 4 : 2) : i === 2 ? img % 4 !== 1 : i > 2 ? img % 8 !== 3 : 0)) continue; const a = i ? o.coupes[i - 1] * 0.85 * ech : 0.1, b = o.coupes[i] * ech; let r = tranche(cam, a, b, k2) * 1.04 + (i > 1 ? 3 : 0.3); r = Math.ceil(r * 4) / 4; place(i, ce, r, dir); } },
      remplit(cadre) { for (let i = 0; i < 4; i++) { const ok = i < n && info[i].pret; if (ok) cadre.mat('mvOmbreM', M[i], i); cadre.pose('mvOmbreP', ok ? info[i].texel * 2.2 : 0, 0, 4 / cote, ok ? 1 : 0, i); cadre.pose('mvOmbreR', (i % 2) / ex, (i >> 1) / ex, 1 / ex, 1 / (cote * ex), i); } } };
  };
  /* qualité 0 : rien qu’un repli pour les shaders maison */
  MVR.simple = R => { R.prefixe = '#define MV_Q 0\n' + LOIN; };

  /* ================= la chaîne ================= */
  MVR.cree = R => {
    const gl = R.getContext(), q = () => MVR.q, ok32 = !!R.extensions.has('EXT_color_buffer_float'); lampesInit(); const C = { R, w: 0, h: 0, W: 0, H: 0, echelle: 1, prete: false };
    R.prefixe = `#define MV_Q ${q()}\n` + PREFIXE; R.ombrePente = 1.6; R.petit = 0;
    const bruitT = bruit(); /* carte d’ombre vide (tout est éclairé) tant que la vraie n’est pas dessinée */ const vide = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1) }); vide.depthTexture.compareFunction = R.state.buffers.depth.getReversed() ? T.GreaterEqualCompare : T.LessEqualCompare; vide.depthTexture.minFilter = vide.depthTexture.magFilter = T.LinearFilter; R.setRenderTarget(vide); R.clear(true, true, false); R.setRenderTarget(null);
    const communs = R.communs = { mvOmbreT: { get value() { const l = C.lumiere; return l && l.shadow.map ? l.shadow.map.depthTexture : vide.depthTexture; } } /* lue au moment de l’envoi : la carte vient d’être dessinée */, mvCielT: v(null), mvBruitT: v(bruitT), mvLampesT: v(lampes.tex), mvImageT: v(null), mvLinT: v(null), mvReliefT: { get value() { return MVR.u.ombreRelief.value || bruitT; } } }; C.communs = communs; C.bruit = bruitT;
    /* reflets écran : villes, vitres, pièces ; jamais le terrain ni la végétation, déjà à la limite de 16 textures par programme */ const SANS = /^(sol|herbe|rocher|arbre|feuill|ecorce|écorce|verdure|eau|relief|foret|forêt|plante|fleur|buisson|champ|cailloux)/i;
    R.drapeaux = (mat, obj) => { let s = ''; if (mat.isMeshStandardMaterial && !(mat.defines && mat.defines.MV_SANS_REFLET !== undefined) && (mat.defines && mat.defines.MV_MATIERE !== undefined || !SANS.test(mat.name || ''))) s += '#define MV_REFLET\n'; if (mat.blending === T.AdditiveBlending) s += '#define MV_ADDITIF\n'; if (mat.roughnessMap && mat.roughnessMap === mat.metalnessMap && (!mat.aoMap || (mat.aoMap === mat.roughnessMap && mat.aoMap.channel === mat.roughnessMap.channel))) s += '#define MV_ORM\n'; return s; };
    /* blocs d’uniformes : monde et pièce */
    const cadre = () => { const b = gl.createBuffer(), d = new Float32Array(TAILLE); gl.bindBuffer(gl.UNIFORM_BUFFER, b); gl.bufferData(gl.UNIFORM_BUFFER, d.byteLength, gl.DYNAMIC_DRAW); return { b, d, pose(n, x, y, z, w, k = 0) { const o = OFF[n] + k * 4; d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = w; }, coul(n, c, w, k = 0) { this.pose(n, c.r, c.g, c.b, w, k); }, mat(n, m4, k = 0) { d.set(m4.elements, OFF[n] + k * 16); }, envoie() { gl.bindBuffer(gl.UNIFORM_BUFFER, b); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, d); }, lie() { gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, b); } }; };
    C.monde = cadre(); C.piece = cadre(); C.monde.lie();
    /* ---------- cibles ---------- */
    const cible = (w, h, o = {}) => { const t = new T.WebGLRenderTarget(w, h, Object.assign({ type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, depthBuffer: false, stencilBuffer: false }, o)); t.sansResolution = true; return t; };
    let G = null; const NB = 6; const libere = () => { if (!G) return; for (const k in G) { const t = G[k]; (Array.isArray(t) ? t : [t]).forEach(x => { if (x && x.dispose) { if (x.depthTexture) x.depthTexture.dispose(); x.dispose(); } }); } G = null; };
    C.dimensions = (W, H) => { if (G && C.W === W && C.H === H && C.qg === q()) return; libere(); C.W = W; C.H = H; C.qg = q(); const ech = q() >= 2 ? 4 : 0, prof = new T.DepthTexture(W, H, q() >= 2 ? T.FloatType : T.UnsignedInt248Type, undefined, undefined, undefined, T.NearestFilter, T.NearestFilter, undefined, T.DepthStencilFormat);
      G = C.G = { hdr: cible(W, H, { samples: ech, depthBuffer: true, stencilBuffer: true, depthTexture: prof }), fin: cible(W, H, ech ? {} : { depthBuffer: true, stencilBuffer: true, depthTexture: new T.DepthTexture(W, H, T.UnsignedInt248Type, undefined, undefined, undefined, T.NearestFilter, T.NearestFilter, undefined, T.DepthStencilFormat) }), lin: cible(W, H, { type: ok32 ? T.FloatType : T.HalfFloatType, format: T.RedFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), sdr: cible(W, H, { type: T.UnsignedByteType }), ao: cible(Math.ceil(W / 2), Math.ceil(H / 2), { minFilter: T.NearestFilter, magFilter: T.NearestFilter }), aoF: cible(Math.ceil(W / 2), Math.ceil(H / 2), { minFilter: T.NearestFilter, magFilter: T.NearestFilter }), mes: cible(16, 9), flou: [] };
      for (let i = 0, w = W, h = H; i < NB; i++) { w = Math.max(2, Math.ceil(w / 2)); h = Math.max(2, Math.ceil(h / 2)); G.flou.push(cible(w, h), cible(w, h)); } for (const k in G) (Array.isArray(G[k]) ? G[k] : [G[k]]).forEach(t => { R.initRenderTarget(t); }); C.regle(C.echelle); MVR.u.imageOpaque.value = ech ? G.hdr.texture : G.fin.texture; MVR.u.profondeur.value = G.lin.texture; C.communs.mvImageT.value = G.fin.texture; C.communs.mvLinT.value = G.lin.texture; C.vues = 0; C.prete = true; };
    /* résolution interne : on ne réalloue rien, on n’utilise qu’une partie des cibles */
    C.regle = s => { C.echelle = s; C.w = Math.max(16, Math.round(C.W * s)); C.h = Math.max(16, Math.round(C.H * s)); if (!G) return; for (const k of ['hdr', 'fin', 'lin', 'sdr']) G[k].viewport.set(0, 0, C.w, C.h); for (const k of ['ao', 'aoF']) G[k].viewport.set(0, 0, Math.ceil(C.w / 2), Math.ceil(C.h / 2)); let w = C.w, h = C.h; for (let i = 0; i < NB; i++) { w = Math.max(1, Math.ceil(w / 2)); h = Math.max(1, Math.ceil(h / 2)); for (const t of [G.flou[i * 2], G.flou[i * 2 + 1]]) { t.viewport.set(0, 0, w, h); } } MVR.u.taille.value.set(C.w, C.h, 1 / C.W, 1 / C.H); };
    const partie = t => new T.Vector2(t.viewport.z / t.width, t.viewport.w / t.height); const setP = (u, t) => u.value.set(t.viewport.z / t.width, t.viewport.w / t.height, 0.5 / t.width, 0.5 / t.height);
    const copie = (a, b, masque) => { const A = R.properties.get(a), Bp = R.properties.get(b); R.state.setScissorTest(false); R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, A.__webglMultisampledFramebuffer || A.__webglFramebuffer); R.state.bindFramebuffer(gl.DRAW_FRAMEBUFFER, Bp.__webglFramebuffer); gl.blitFramebuffer(0, 0, C.w, C.h, 0, 0, C.w, C.h, masque, gl.NEAREST); R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, null); R.state.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); };
    /* ---------- matières des passes ---------- */
    const LIRE = B.mv_sain + '\nuniform sampler2D tA; uniform vec4 uA; vec4 lit( vec2 p ) { vec4 c = textureLod( tA, clamp( p * uA.xy, uA.zw, uA.xy - uA.zw ), 0. ); return mvFou( c.rgb ) ? vec4( 0., 0., 0., 1. ) : c; }\n';
    const mLin = MVR.matiere('profondeur', 'uniform sampler2D tP; uniform vec4 uP; void main() { float d = texelFetch( tP, ivec2( gl_FragCoord.xy ), 0 ).r; S = vec4( 1. / max( d * uP.x + uP.y, 1e-6 ), 0., 0., 1. ); }', { tP: v(null), uP: v(new T.Vector4()) });
    const mBas = MVR.matiere('halo ↓', LIRE + `uniform vec4 uT; /* texel, seuil, premier */ vec3 k( vec2 p ) { return min( lit( p ).rgb, vec3( 40. ) ); } float w( vec3 c ) { return uT.w > .5 ? 1. / ( 1. + max( c.r, max( c.g, c.b ) ) ) : 1.; }
/* premier étage : chaque lecture pèse d’autant moins qu’elle est claire ; un reflet d’un pixel ne devient plus une boule blanche */ vec3 g4( vec3 a, vec3 b, vec3 c, vec3 d ) { float x = w( a ), y = w( b ), z = w( c ), t = w( d ); return ( a * x + b * y + c * z + d * t ) / ( x + y + z + t ); }
void main() { vec2 t = uT.xy; vec3 a = k( uv + t * vec2( -2., 2. ) ), b = k( uv + t * vec2( 0., 2. ) ), c = k( uv + t * vec2( 2., 2. ) ), d = k( uv + t * vec2( -2., 0. ) ), e = k( uv ), f = k( uv + t * vec2( 2., 0. ) ), g = k( uv + t * vec2( -2., -2. ) ), h = k( uv + t * vec2( 0., -2. ) ), i = k( uv + t * vec2( 2., -2. ) ), j = k( uv + t * vec2( -1., 1. ) ), l = k( uv + t * vec2( 1., 1. ) ), m = k( uv + t * vec2( -1., -1. ) ), n = k( uv + t * vec2( 1., -1. ) );
vec3 g0 = g4( j, l, m, n ), g1 = g4( a, b, d, e ), g2 = g4( b, c, e, f ), g3 = g4( d, e, g, h ), g5 = g4( e, f, h, i ); float w0 = .5 * w( g0 ), w1 = .125 * w( g1 ), w2 = .125 * w( g2 ), w3 = .125 * w( g3 ), w4 = .125 * w( g5 ); vec3 r = ( g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g5 * w4 ) / ( w0 + w1 + w2 + w3 + w4 );
if ( uT.w > .5 ) { float x = max( r.r, max( r.g, r.b ) ), s = uT.z; float y = clamp( x - s * .5, 0., s ); y = y * y / ( 2. * s + 1e-4 ); r *= max( y, x - s ) / max( x, 1e-4 ); } S = vec4( r, 1. ); }`, { tA: v(null), uA: v(new T.Vector4()), uT: v(new T.Vector4()) });
    const mHaut = MVR.matiere('halo ↑', LIRE + 'uniform sampler2D tB; uniform vec4 uB, uT; void main() { vec2 t = uT.xy; vec3 r = lit( uv ).rgb * 4. + ( lit( uv + vec2( t.x, 0. ) ).rgb + lit( uv - vec2( t.x, 0. ) ).rgb + lit( uv + vec2( 0., t.y ) ).rgb + lit( uv - vec2( 0., t.y ) ).rgb ) * 2. + lit( uv + t ).rgb + lit( uv - t ).rgb + lit( uv + vec2( t.x, - t.y ) ).rgb + lit( uv - vec2( t.x, - t.y ) ).rgb; S = vec4( textureLod( tB, clamp( uv * uB.xy, uB.zw, uB.xy - uB.zw ), 0. ).rgb * uT.w + r / 16. * uT.z, 1. ); }', { tA: v(null), uA: v(new T.Vector4()), tB: v(null), uB: v(new T.Vector4()), uT: v(new T.Vector4()) });
    /* profondeur de champ : cercle de flou à demi-taille d’après la distance, puis rassemblement en spirale ; un point net ne bave pas sur le fond flou */
    const COC = 'uniform vec4 uC; /* distance nette, force (px), –, – */ float coc( float d ) { return clamp( abs( d - uC.x ) / max( d, .05 ) - .035, 0., 1. ) * uC.y; }\n';
    const mNet1 = MVR.matiere('mise au point : préparation', LIRE + COC + 'uniform sampler2D tL; uniform vec4 uP; void main() { ivec2 p = ivec2( gl_FragCoord.xy ) * 2, m = ivec2( uP.xy ) - 1; vec3 c = vec3( 0. ); float w = 0., d = 1e6; for ( int j = 0; j < 2; j ++ ) for ( int i = 0; i < 2; i ++ ) d = min( d, texelFetch( tL, min( p + ivec2( i, j ), m ), 0 ).r ); vec3 a = min( lit( uv ).rgb, vec3( 40. ) ); S = vec4( a, d ); }', { tA: v(null), uA: v(new T.Vector4()), tL: v(null), uP: v(new T.Vector4()), uC: v(new T.Vector4()) });
    const mNet2 = MVR.matiere('mise au point : flou', COC + 'uniform sampler2D tA; uniform vec4 uP; void main() { vec4 c = texelFetch( tA, ivec2( gl_FragCoord.xy ), 0 ); float R = uC.y, r0 = coc( c.a ), tot = 1., r = .8; vec3 s = c.rgb; vec2 t = 1. / uP.zw; float an = 0.; for ( int i = 0; i < 72; i ++ ) { if ( r > R ) break; an += 2.39996323; vec2 u = clamp( gl_FragCoord.xy + vec2( cos( an ), sin( an ) ) * r, vec2( .5 ), uP.xy - .5 ) * t; vec4 a = textureLod( tA, u, 0. ); float z = coc( a.a ); if ( a.a > c.a ) z = min( z, r0 * 2. ); float m = smoothstep( r - .6, r + .6, z ); float l = 1. / ( 1. + .12 * dot( a.rgb, vec3( .33 ) ) ); s += mix( s / tot, a.rgb, m ); tot += 1.; r += uC.z / r; } s /= tot; S = vec4( s, max( r0, 0. ) ); }', { tA: v(null), uP: v(new T.Vector4()), uC: v(new T.Vector4()) });
    const mComp = MVR.matiere('image', BLOC + ETAL + '\n' + LIRE + `uniform sampler2D tB; uniform vec4 uB, uVig; /* aspect x y, vignettage, halo */
uniform sampler2D tD, tL; uniform vec4 uC, uD; /* distance nette, force (px à demi-taille), actif, – · taille du flou, texel */ void main() { vec3 c = max( lit( uv ).rgb, 0. ); if ( uC.z > .5 ) { float d = texelFetch( tL, ivec2( gl_FragCoord.xy ), 0 ).r, k = clamp( abs( d - uC.x ) / max( d, .05 ) - .035, 0., 1. ) * uC.y; vec2 p = clamp( uv * uD.xy, uD.zw, uD.xy - uD.zw ); vec4 f = textureLod( tD, p, 0. ); /* devant le sujet, le flou déborde ; derrière, il s’arrête au bord */ float w = smoothstep( .35, 1.6, d > uC.x ? k : max( k, f.a ) ); c = mix( c, f.rgb, w ); } c = mix( c, max( textureLod( tB, clamp( uv * uB.xy, uB.zw, uB.xy - uB.zw ), 0. ).rgb, 0. ), uVig.w ); vec2 p = ( uv - .5 ) * uVig.xy; c *= 1. - uVig.z * smoothstep( .25, 1.1, dot( p, p ) ); c = mvEtalonne( c ); S = vec4( c, dot( c, vec3( .299, .587, .114 ) ) ); }`, { tA: v(null), uA: v(new T.Vector4()), tB: v(null), uB: v(new T.Vector4()), uVig: v(new T.Vector4(1, 1, 0.16, 0.05)), tD: v(null), tL: v(null), uC: v(new T.Vector4()), uD: v(new T.Vector4()) });
    /* occlusion ambiante (GTAO) en demi-résolution : deux ou trois tranches par point, motif 4 × 4 effacé par un flou de même taille qui respecte les profondeurs */
    const mAo = MVR.matiere('occlusion', `uniform sampler2D tL; uniform vec4 uP, uR; /* tan x, tan y, l, h (plein format) · rayon, croissance, pixels par mètre à 1 m, – */
/* position du centre exact du pixel lu : le milieu d’un pixel de demi-taille tombe pile entre deux pixels entiers, et l’arrondi basculait par lignes (ou colonnes) entières : c’étaient les rayures des sols et des murs unis */
vec3 pix( ivec2 i ) { i = clamp( i, ivec2( 0 ), ivec2( uP.zw ) - 1 ); float d = texelFetch( tL, i, 0 ).r; return vec3( ( ( vec2( i ) + .5 ) / uP.zw * 2. - 1. ) * uP.xy * d, - d ); } vec3 pos( vec2 p ) { return pix( ivec2( floor( p * uP.zw ) ) ); }
void main() { ivec2 c0 = ivec2( gl_FragCoord.xy ) * 2; vec2 uv0 = ( vec2( c0 ) + .5 ) / uP.zw; vec3 P = pix( c0 ); float d0 = - P.z; if ( d0 > 2500. ) { S = vec4( 1., d0, 0., 1. ); return; } vec2 t = 1. / uP.zw; vec3 l = pix( c0 - ivec2( 1, 0 ) ), r = pix( c0 + ivec2( 1, 0 ) ), b = pix( c0 - ivec2( 0, 1 ) ), h = pix( c0 + ivec2( 0, 1 ) );
ivec2 cm = ivec2( uP.zw ) - 1; /* au bord de l’image, le voisin absent est le pixel lui-même : on prend l’autre */ vec3 dx = c0.x > 0 && ( c0.x >= cm.x || abs( l.z - P.z ) < abs( r.z - P.z ) ) ? P - l : r - P, dy = c0.y > 0 && ( c0.y >= cm.y || abs( b.z - P.z ) < abs( h.z - P.z ) ) ? P - b : h - P, N = normalize( cross( dx, dy ) ), V = normalize( - P ); P += N * d0 * .0012; /* décollage : pas d’auto-occlusion */
float R = uR.x + d0 * uR.y, rp = min( R * uR.z / d0, uP.w * .16 ); if ( rp < 2.5 ) { S = vec4( 1., d0, 0., 1. ); return; } ivec2 q = ivec2( gl_FragCoord.xy ) & 3; float n1 = ( float( ( q.x * 4 + q.y * 9 + ( q.x ^ q.y ) * 5 ) & 15 ) + .5 ) / 16., n2 = ( float( ( q.x * 11 + q.y * 5 + ( q.x & q.y ) * 7 ) & 15 ) + .5 ) / 16., vis = 0.; float R2 = R * uR.z / d0 > rp ? rp * d0 / uR.z : R;
for ( int i = 0; i < TR; i ++ ) { float ph = ( float( i ) + n1 ) * 3.14159265 / float( TR ); vec2 o = vec2( cos( ph ), sin( ph ) ); vec3 dv = vec3( o, 0. ), od = dv - dot( dv, V ) * V, ax = normalize( cross( od, V ) ), pn = N - ax * dot( N, ax ); float pl = length( pn ), cn = clamp( dot( pn, V ) / max( pl, 1e-4 ), 0., 1. ), n = sign( dot( od, pn ) ) * acos( cn ), l0 = cos( n + 1.5707963 ), l1 = cos( n - 1.5707963 ), h0 = l0, h1 = l1;
for ( int j = 0; j < PA; j ++ ) { float s = ( float( j ) + n2 ) / float( PA ); s = s * s * rp + 1.3; vec2 of = o * s * t; vec3 a = pos( uv0 + of ) - P, c = pos( uv0 - of ) - P; float da = length( a ), dc = length( c ); h0 = max( h0, mix( l0, dot( a / da, V ), clamp( 1.6 - 1.6 * da / R2, 0., 1. ) ) ); h1 = max( h1, mix( l1, dot( c / dc, V ), clamp( 1.6 - 1.6 * dc / R2, 0., 1. ) ) ); }
float a0 = - acos( clamp( h1, -1., 1. ) ), a1 = acos( clamp( h0, -1., 1. ) ), sn = sin( n ); vis += pl * ( cn + 2. * a0 * sn - cos( 2. * a0 - n ) + cn + 2. * a1 * sn - cos( 2. * a1 - n ) ) * .25; } vis = clamp( vis / float( TR ), 0., 1. ); S = vec4( mix( pow( vis, 1.5 ), 1., smoothstep( 900., 2400., d0 ) ), d0, 0., 1. ); }`.replace(/TR/g, q() >= 4 ? '3' : '2').replace(/PA/g, q() >= 3 ? '4' : '3'), { tL: v(null), uP: v(new T.Vector4()), uR: v(new T.Vector4()) });
    const mAoF = MVR.matiere('occlusion : flou', `uniform sampler2D tA; uniform vec4 uP; void main() { ivec2 p = ivec2( gl_FragCoord.xy ), m = ivec2( uP.xy ) - 1; vec2 c = texelFetch( tA, p, 0 ).rg; float q = 1. / c.g, a0 = 1. / texelFetch( tA, max( p - ivec2( 1, 0 ), ivec2( 0 ) ), 0 ).g, a1 = 1. / texelFetch( tA, min( p + ivec2( 1, 0 ), m ), 0 ).g, b0 = 1. / texelFetch( tA, max( p - ivec2( 0, 1 ), ivec2( 0 ) ), 0 ).g, b1 = 1. / texelFetch( tA, min( p + ivec2( 0, 1 ), m ), 0 ).g;
/* sur une surface plane, 1 / distance varie en ligne droite à l’écran : on compare à ce plan, sinon un sol vu en biais garde le motif en bandes */ vec2 g = vec2( abs( a1 - q ) < abs( q - a0 ) ? a1 - q : q - a0, abs( b1 - q ) < abs( q - b0 ) ? b1 - q : q - b0 ); float s = 0., w = 0.; for ( int j = -2; j < 2; j ++ ) for ( int i = -2; i < 2; i ++ ) { vec2 a = texelFetch( tA, clamp( p + ivec2( i, j ), ivec2( 0 ), m ), 0 ).rg; float k = exp( - abs( 1. / a.g - q - g.x * float( i ) - g.y * float( j ) ) * c.g * 45. ) + 1e-4; s += a.r * k; w += k; } S = vec4( s / w, c.g, 0., 1. ); }`, { tA: v(null), uP: v(new T.Vector4()) });
    /* application dans l’image multi-échantillonnée : alpha (part directe) devient le facteur, puis multiplie la couleur */
    const mAo1 = MVR.matiere('occlusion : facteur', 'uniform sampler2D tA, tL; uniform vec4 uP; void main() { ivec2 p = ivec2( gl_FragCoord.xy ), m = ivec2( uP.xy ) - 1; float d = texelFetch( tL, p, 0 ).r; vec2 g = gl_FragCoord.xy * .5 - .5; ivec2 b = ivec2( floor( g ) ); vec2 f = g - floor( g ); float s = 0., w = 0.; for ( int j = 0; j < 2; j ++ ) for ( int i = 0; i < 2; i ++ ) { vec2 a = texelFetch( tA, clamp( b + ivec2( i, j ), ivec2( 0 ), m ), 0 ).rg; float k = ( i == 0 ? 1. - f.x : f.x ) * ( j == 0 ? 1. - f.y : f.y ) + .02; k *= 1. / ( .004 + abs( a.g - d ) / d ); s += a.r * k; w += k; } S = vec4( 0., 0., 0., s / w ); }', { tA: v(null), tL: v(null), uP: v(new T.Vector4()) }, { transparent: true, blending: T.CustomBlending, blendSrc: T.ZeroFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneMinusDstAlphaFactor, blendDstAlpha: T.OneFactor });
    const mAo2 = MVR.matiere('occlusion : application', 'void main() { S = vec4( 0., 0., 0., 1. ); }', {}, { transparent: true, blending: T.CustomBlending, blendSrc: T.ZeroFactor, blendDst: T.DstAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.ZeroFactor });
    /* mesure de la lumière : moyenne des logarithmes, le bas et le centre comptent plus que le ciel */
    const mMes = MVR.matiere('mesure', LIRE + 'void main() { float s = 0.; for ( int j = 0; j < 3; j ++ ) for ( int i = 0; i < 3; i ++ ) { vec3 c = lit( uv + ( vec2( i, j ) - 1. ) / vec2( 48., 27. ) ).rgb; s += log2( clamp( dot( c, vec3( .2126, .7152, .0722 ) ), 2e-4, 6. ) ); } vec2 p = uv - vec2( .5, .42 ); float w = exp( - dot( p, p ) * 3.5 ) * mix( 1., .45, smoothstep( .55, .8, uv.y ) ); S = vec4( s / 9. * w, w, 0., 1. ); }', { tA: v(null), uA: v(new T.Vector4()) });
    /* dernière passe : lissage des bords (FXAA), agrandissement, netteté selon le contraste, grain et tramage */
    const mFin = MVR.matiere('écran', LIRE + `uniform vec4 uT; /* texel affiché, netteté, fxaa */ uniform vec4 uG; vec4 l0( vec2 p ) { return textureLod( tA, clamp( p, uA.zw, uA.xy - uA.zw ), 0. ); }
vec3 lisse( vec2 p, vec2 t ) { vec4 M = l0( p ); float n = l0( p + vec2( 0., t.y ) ).a, s = l0( p - vec2( 0., t.y ) ).a, e = l0( p + vec2( t.x, 0. ) ).a, w = l0( p - vec2( t.x, 0. ) ).a, hi = max( M.a, max( max( n, s ), max( e, w ) ) ), lo = min( M.a, min( min( n, s ), min( e, w ) ) ), r = hi - lo; if ( uT.w < .5 || r < max( .04, hi * .125 ) ) return M.rgb;
float nw = l0( p + vec2( - t.x, t.y ) ).a, ne = l0( p + t ).a, sw = l0( p - t ).a, se = l0( p + vec2( t.x, - t.y ) ).a; float b = smoothstep( 0., 1., clamp( abs( ( ( n + s + e + w ) * 2. + nw + ne + sw + se ) / 12. - M.a ) / r, 0., 1. ) ); b = b * b * .7;
float hz = abs( nw + sw - 2. * w ) + 2. * abs( n + s - 2. * M.a ) + abs( ne + se - 2. * e ), vt = abs( nw + ne - 2. * n ) + 2. * abs( w + e - 2. * M.a ) + abs( sw + se - 2. * s ); bool H = hz >= vt; float L1 = H ? s : w, L2 = H ? n : e, g1 = abs( L1 - M.a ), g2 = abs( L2 - M.a ); float st = H ? t.y : t.x, g = max( g1, g2 ) * .25, la; if ( g1 >= g2 ) { st = - st; la = .5 * ( L1 + M.a ); } else la = .5 * ( L2 + M.a );
vec2 q = p, o = H ? vec2( t.x, 0. ) : vec2( 0., t.y ); if ( H ) q.y += st * .5; else q.x += st * .5; vec2 q1 = q - o, q2 = q + o; float d1 = l0( q1 ).a - la, d2 = l0( q2 ).a - la; bool f1 = abs( d1 ) >= g, f2 = abs( d2 ) >= g; float k = 1.5; for ( int i = 0; i < 8; i ++ ) { if ( f1 && f2 ) break; if ( ! f1 ) { q1 -= o * k; d1 = l0( q1 ).a - la; f1 = abs( d1 ) >= g; } if ( ! f2 ) { q2 += o * k; d2 = l0( q2 ).a - la; f2 = abs( d2 ) >= g; } k = i > 3 ? 4. : 2.; }
float a1 = H ? p.x - q1.x : p.y - q1.y, a2 = H ? q2.x - p.x : q2.y - p.y; bool c1 = a1 < a2; float po = .5 - min( a1, a2 ) / ( a1 + a2 ); bool vb = ( ( c1 ? d1 : d2 ) < 0. ) != ( M.a - la < 0. ); float f = max( vb ? po : 0., b ); vec2 z = p; if ( H ) z.y += f * st; else z.x += f * st; return l0( z ).rgb; }
float h12( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * .1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
void main() { vec2 p = uv * uA.xy, t = uA.zw * 2.; vec3 c = lisse( p, t ); if ( uT.z > 0. ) { vec3 n = l0( p + vec2( 0., t.y ) ).rgb, s = l0( p - vec2( 0., t.y ) ).rgb, e = l0( p + vec2( t.x, 0. ) ).rgb, w = l0( p - vec2( t.x, 0. ) ).rgb, lo = min( c, min( min( n, s ), min( e, w ) ) ), hi = max( c, max( max( n, s ), max( e, w ) ) ); vec3 a = sqrt( clamp( min( lo, 1. - hi ) / max( hi, 1e-3 ), 0., 1. ) ), k = - a * uT.z * .2; c = clamp( ( c + ( n + s + e + w ) * k ) / ( 1. + 4. * k ), 0., 1. ); }
float g = h12( gl_FragCoord.xy + uG.x ) + h12( gl_FragCoord.xy + uG.x + 17.3 ) - 1.; c += g * ( uG.y * ( 1. - .6 * dot( c, vec3( .33 ) ) ) + 1. / 255. ); S = vec4( c, 1. ); }`, { tA: v(null), uA: v(new T.Vector4()), uT: v(new T.Vector4()), uG: v(new T.Vector4(0, 0.0032, 0, 0)) });
    C.mat = { mLin, mBas, mHaut, mComp, mFin, mAo, mMes }; C.passe = (mt, c, f, n) => passe(R, mt, c, f, n);
    /* ---------- déroulé d’une image ---------- */
    C.debut = coul => { lampesEnvoie(R, gl); R.setRenderTarget(G.hdr); R.setClearColor(coul, 1); R.clear(true, true, true); };
    /* phase 1 : opaques (et ombres) ; phase 2 : transparents. c : bloc d’uniformes, o : ombres, env : cube d’environnement */
    C.rend = (scene, cam, phase, c) => { c.lie(); C.lumiere = c.lumiere; R.setRenderTarget(G.hdr); R.phase = phase; R.render(scene, cam); R.phase = 0; };
    /* entre les deux : résolution, profondeur en mètres, occlusion */
    C.milieu = (cam, cam2, quad) => { const ms = G.hdr.samples > 0; if (ms) copie(G.hdr, G.hdr, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); else copie(G.hdr, G.fin, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); mLin.uniforms.tP.value = ms ? G.hdr.depthTexture : G.fin.depthTexture; const e = cam.projectionMatrix.elements, inv = R.state.buffers.depth.getReversed(); /* distance = 1 / (d·x + y) */ const a = e[10], b = e[14];
      { /* D = b / (z + a), z = 2d - 1 (ordinaire) ou 1 - 2d (inversée) */ const s = inv ? -2 : 2, k = inv ? 1 : -1; mLin.uniforms.uP.value.set(s / b, (k + a) / b, 0, 0); } passe(R, mLin, G.lin);
      if (q() >= 2 && C.occlusion !== false) { const ty = 1 / e[5], tx = 1 / e[0], hw = G.ao.viewport.z, hh = G.ao.viewport.w; mAo.uniforms.tL.value = G.lin.texture; mAo.uniforms.uP.value.set(tx, ty, C.w, C.h); mAo.uniforms.uR.value.set(C.aoRayon || 0.9, 0.028, C.h * 0.5 / ty, 0); passe(R, mAo, G.ao); mAoF.uniforms.tA.value = G.ao.texture; mAoF.uniforms.uP.value.set(hw, hh, 0, 0); passe(R, mAoF, G.aoF); mAo1.uniforms.tA.value = G.aoF.texture; mAo1.uniforms.tL.value = G.lin.texture; mAo1.uniforms.uP.value.set(hw, hh, 0, 0); passe(R, mAo1, G.hdr); passe(R, mAo2, G.hdr); } };
    /* ---------- exposition : l’œil s’habitue ; écart limité autour de celle de l’ambiance ---------- */
    const tete = (img, n) => { let src = img; for (let i = 0; i < n; i++) { const d = G.flou[i * 2]; mBas.uniforms.tA.value = src.texture; setP(mBas.uniforms.uA, src); mBas.uniforms.uT.value.set(1 / src.viewport.z, 1 / src.viewport.w, 0, i === 0 ? 1 : 0); passe(R, mBas, d); src = d; } };
    const oeil = { ev: 0, but: 0, pbo: null, garde: null, d: new Float32Array(16 * 9 * 4) }; C.oeil = oeil; const juge = () => { let s = 0, w = 0; for (let i = 0; i < oeil.d.length; i += 4) if (oeil.d[i + 1] > 0) { s += oeil.d[i]; w += oeil.d[i + 1]; } if (w > 0 && isFinite(s)) { const m = s / w + Math.log2(C.expo || 1); oeil.moy = m; oeil.but = clamp((Math.log2(0.17) - m) * 0.62, -1.15, 1.35); } };
    const lisMes = synchrone => { R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, R.properties.get(G.mes).__webglFramebuffer); if (synchrone) { gl.readPixels(0, 0, 16, 9, gl.RGBA, gl.FLOAT, oeil.d); juge(); } else { /* un tampon neuf à chaque mesure : réécrire le même fait perdre à Chrome sa copie de lecture rapide (un avertissement par image, et une attente possible) */ oeil.pbo = gl.createBuffer(); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, oeil.pbo); gl.bufferData(gl.PIXEL_PACK_BUFFER, oeil.d.byteLength, gl.STREAM_READ); gl.readPixels(0, 0, 16, 9, gl.RGBA, gl.FLOAT, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); oeil.garde = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); } R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, null); };
    C.mesure = (img, synchrone) => { mMes.uniforms.tA.value = G.flou[6].texture; setP(mMes.uniforms.uA, G.flou[6]); passe(R, mMes, G.mes); lisMes(synchrone); };
    /* changement brusque (coupe, voyage) : mesure immédiate sur une première image, l’image montrée est déjà juste */
    C.jauge = () => { const ms = G.hdr.samples > 0; let img = G.hdr; if (ms) { copie(G.hdr, G.fin, gl.COLOR_BUFFER_BIT); img = G.fin; } tete(img, 4); C.mesure(img, true); oeil.ev = oeil.but; oeil.vif = 0.9; };
    /* la même mesure sans bloquer : le résultat arrive une ou deux images plus tard (oeil.recu) */ C.jaugeDouce = () => { const ms = G.hdr.samples > 0; let img = G.hdr; if (ms) { copie(G.hdr, G.fin, gl.COLOR_BUFFER_BIT); img = G.fin; } if (oeil.garde) { gl.deleteSync(oeil.garde); gl.deleteBuffer(oeil.pbo); oeil.garde = oeil.pbo = null; } oeil.recu = false; tete(img, 4); C.mesure(img, false); gl.flush(); }; C.vise = () => { oeil.ev = oeil.but; oeil.vif = 0.9; };
    C.adapte = dt => { if (oeil.garde) { const s = gl.getSyncParameter(oeil.garde, gl.SYNC_STATUS); if (s === gl.SIGNALED) { gl.deleteSync(oeil.garde); oeil.garde = null; gl.bindBuffer(gl.PIXEL_PACK_BUFFER, oeil.pbo); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, oeil.d); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.deleteBuffer(oeil.pbo); oeil.pbo = null; juge(); oeil.recu = true; } } const d = oeil.but - oeil.ev, vif = oeil.vif > 0; oeil.vif -= dt; oeil.ev += d * (1 - Math.exp(-dt * (vif ? 7 : d < 0 ? 2.2 : 1.1))); /* juste après une coupe, l’écart restant se rattrape vite */ };
    /* valeurs d’étalonnage pour tous (image finale et personnages, qui le défont) */
    C.etalon = (e, L) => { const a = e.contraste, mi = 0.18, ia = Math.pow(mi, a), ha = Math.pow(11, a), b = (ha * mi - ia) / ((ha - ia) * mi), k = ha * ia * (1 - mi) / ((ha - ia) * mi); C.expo = e.expo * 1.7; const x = C.expo * Math.pow(2, oeil.ev); for (const c of L) { c.pose('mvPlus', x, a, e.saturation, b, 0); c.pose('mvPlus', e.balance.x, e.balance.y, e.balance.z, k, 1); c.pose('mvPlus', e.ombres.x, e.ombres.y, e.ombres.z, 0, 2); c.pose('mvPlus', e.hautes.x, e.hautes.y, e.hautes.z, 0, 3); } };
    C.fin = (o, dt) => { const ms = G.hdr.samples > 0; let img = G.hdr; if (ms) { copie(G.hdr, G.fin, gl.COLOR_BUFFER_BIT); img = G.fin; }
      /* halo par paliers */ const n = q() >= 2 ? NB : 4; tete(img, n); if (!oeil.garde && (oeil.att = (oeil.att || 0) - dt) <= 0) { oeil.att = oeil.vif > 0 ? 0.04 : 0.12; C.mesure(img, false); } for (let i = n - 2; i >= 0; i--) { const d = G.flou[i * 2 + 1], pet = i === n - 2 ? G.flou[(i + 1) * 2] : G.flou[(i + 1) * 2 + 1], base = G.flou[i * 2]; mHaut.uniforms.tA.value = pet.texture; setP(mHaut.uniforms.uA, pet); mHaut.uniforms.tB.value = base.texture; setP(mHaut.uniforms.uB, base); mHaut.uniforms.uT.value.set(1 / pet.viewport.z, 1 / pet.viewport.w, 0.62, 0.38); passe(R, mHaut, d); }
      /* mise au point demandée par la mise en scène (MVR.net), adoucie en dioptries */ { const k = 1 - Math.exp(-dt / 0.16); net.d = 1 / mix(1 / Math.max(net.d, 0.2), 1 / Math.max(net.dv, 0.2), k); net.f += (net.fv - net.f) * k; if (net.fv === 0 && net.f < 0.004) net.f = 0; }
      const u = mComp.uniforms, fl = q() >= 1 && net.f > 0.004; u.uC.value.z = fl ? 1 : 0; if (fl) { const w = Math.ceil(C.w / 2), h = Math.ceil(C.h / 2), W2 = Math.ceil(C.W / 2), H2 = Math.ceil(C.H / 2); if (!C.net1 || C.net1.width !== W2 || C.net1.height !== H2) { if (C.net1) { C.net1.dispose(); C.net2.dispose(); } C.net1 = cible(W2, H2); C.net2 = cible(W2, H2); } C.net1.viewport.set(0, 0, w, h); C.net2.viewport.set(0, 0, w, h); const R1 = net.f * h * 0.026 * Math.min(1.25, Math.sqrt(3.2 / net.d)); for (const m of [mNet1, mNet2, mComp]) m.uniforms.uC.value.set(net.d, R1, m === mComp ? 1 : R1 * R1 / (q() >= 3 ? 130 : 80) + 0.25, 0); mNet1.uniforms.tA.value = img.texture; setP(mNet1.uniforms.uA, img); mNet1.uniforms.tL.value = u.tL.value = G.lin.texture; mNet1.uniforms.uP.value.set(C.w, C.h, 0, 0); passe(R, mNet1, C.net1); mNet2.uniforms.tA.value = C.net1.texture; mNet2.uniforms.uP.value.set(w, h, W2, H2); passe(R, mNet2, C.net2); u.tD.value = C.net2.texture; setP(u.uD, C.net2); }
      u.tA.value = img.texture; setP(u.uA, img); u.tB.value = G.flou[1].texture; setP(u.uB, G.flou[1]); const asp = C.w / C.h; u.uVig.value.set(asp > 1 ? 1.1 : 1.1 * asp, asp > 1 ? 1.1 / asp * 1.25 : 1.1, o.vignette, o.halo); passe(R, mComp, G.sdr);
      const f = mFin.uniforms; f.tA.value = G.sdr.texture; setP(f.uA, G.sdr); f.uT.value.set(0, 0, q() >= 2 ? o.nettete : 0.2, 1); f.uG.value.x = (o.temps * 61.7) % 251; passe(R, mFin, null); };
    /* passes rarement utilisées : compilées dès le début, sans bloquer */
    C.prepare = () => { for (const m of [mNet1, mNet2]) MVR.preparePasse(R, m, G.flou[0]); };
    /* clarté moyenne de l’image finie (contrôle au démarrage) */
    C.controle = () => { const d = new Uint8Array(4 * 16); let s = 0; R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, R.properties.get(G.sdr).__webglFramebuffer); for (let i = 1; i < 5; i++) { gl.readPixels(Math.floor(C.w * i / 5), Math.floor(C.h * (0.2 + 0.15 * i)), 4, 4, gl.RGBA, gl.UNSIGNED_BYTE, d); for (let k = 0; k < 64; k += 4) s += d[k] + d[k + 1] + d[k + 2]; } R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, null); return s / (4 * 16 * 3); };
    C.libere = libere; MVR.chaine = C; return C;
  };
  MVR._ = { OFF, TAILLE, BLOC, clamp, mix, lampesEnvoie, PN, PC, GN, GC, X0, LR, PR, net };
})();
