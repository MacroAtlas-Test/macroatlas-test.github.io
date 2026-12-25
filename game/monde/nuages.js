/* LE POULS DES NATIONS · nuages : cumulus du ciel et mer de nuages au pied de l’île, tous deux en volume.
   Cumulus : un panorama du ciel (azimut × hauteur) est calculé par petits carreaux, avec beaucoup de pas par rayon ; l’image ne fait que le lire, décalé selon le vent
             et le chemin parcouru. Deux versions se fondent l’une dans l’autre : rien ne saute, rien ne scintille. Lu par le ciel, l’environnement et l’eau (bloc mv_nues).
   Mer de nuages : nappe bosselée suivie rayon par rayon, à résolution réduite, arrêtée par le décor ; elle bat les falaises du nord, de l’est et du sud
             (MVW.merNuages) et s’effiloche là où commence la vraie mer.
   MVR.nuages(chaîne) → { tex, maj(e, œil, temps, net), remplit(cadre, œil), mer(caméra), force() } ; couleurs : e.nueS (faces au soleil), e.nueO (faces à l’ombre), voir ambiances.js */
(() => {
  'use strict';
  const T = window.THREE, MVR = window.MVR, v = x => ({ value: x }), { clamp, mix } = MVR._, PI = Math.PI;
  const BASE = 760, EPAIS = 1050, HC = BASE + 260 /* altitude moyenne, pour le décalage */, ECH = 1 / 5600 /* carte de couverture : mètres → texture */;
  MVR.NUES = { BASE, EPAIS, HC, ECH };
  /* couverture partagée : panorama, ombres au sol (bloc mv_ombre) */
  const COUV = `float mvCouvDe( sampler2D t, vec2 w, vec4 k ) { float a = textureLod( t, w * k.x, 2.2 ).r, b = textureLod( t, w.yx * k.x * .23 + .41, 1. ).g; return smoothstep( k.w, k.w + .24, a + ( b - .5 ) * .42 ); }\n`;
  T.ShaderChunk.mv_couv = `#ifndef MV_COUV_F\n#define MV_COUV_F\n${COUV}#endif`;
  /* lecture du panorama : lumière ajoutée (rgb) et part du ciel qui passe (a) */
  T.ShaderChunk.mv_nues = `#include <mv_brume>
#ifndef MV_NUES_F
#define MV_NUES_F
#ifdef MV_CADRE
uniform highp sampler2DArray mvNuesT;
#ifdef MV_NUES_FIN
/* agrandissement sans crénelage : quatre lectures pondérées (B-spline cubique) */
vec4 mvPano( vec3 u ) { vec2 T = vec2( textureSize( mvNuesT, 0 ).xy ), p = u.xy * T - .5, f = fract( p ); p -= f; vec2 g = 1. - f, a = g * g * g, d = f * f * f, b = 4. - 6. * f * f + 3. * d, c = 4. - 6. * g * g + 3. * a, s0 = a + b, s1 = c + d, o0 = p - .5 + b / s0, o1 = p + 1.5 + d / s1; o0 /= T; o1 /= T; s0 /= 6.; s1 /= 6.; return ( textureLod( mvNuesT, vec3( o0, u.z ), 0. ) * s0.x + textureLod( mvNuesT, vec3( o1.x, o0.y, u.z ), 0. ) * s1.x ) * s0.y + ( textureLod( mvNuesT, vec3( o0.x, o1.y, u.z ), 0. ) * s0.x + textureLod( mvNuesT, vec3( o1, u.z ), 0. ) * s1.x ) * s1.y; }
#else
vec4 mvPano( vec3 u ) { return textureLod( mvNuesT, u, 0. ); }
#endif
vec4 mvNuesDe( vec3 d ) {
  if ( mvNueW.w <= 0. || d.y < .006 ) return vec4( 0., 0., 0., 1. ); float t = mvNueW.z / d.y; vec4 s = vec4( 0. );
  for ( int i = 0; i < 2; i ++ ) { float w = mvNueW[ i ]; if ( w <= 0. ) continue; vec3 e = normalize( vec3( d.x * t + mvNueP[ i ].x, mvNueP[ i ].z, d.z * t + mvNueP[ i ].y ) ); vec4 k = mvPano( vec3( atan( e.z, e.x ) * .1591549431 + .5, sqrt( asin( clamp( e.y, 0., 1. ) ) * .6366197724 ), mvNueP[ i ].w ) ); s += w * vec4( k.r * k.r * 6., k.g * 1.5, k.b, k.a ); }
  float op = ( 1. - s.b ) * mvNueW.w * smoothstep( .006, .035, d.y ); if ( op < .002 ) return vec4( 0., 0., 0., 1. ); vec3 L, Tr; mvBrumeCalc( mvOeil.xyz + d * ( s.a * s.a * 40000. ), L, Tr );
  return vec4( ( mvNueS.rgb * s.r + mvNueO.rgb * s.g ) * Tr * mvNueW.w * smoothstep( .006, .035, d.y ) + L * op, 1. - op );
}
#else
vec4 mvNuesDe( vec3 d ) { return vec4( 0., 0., 0., 1. ); }
#endif
#endif`;

  /* ---------- bruit en volume (R : masses, G : bosses serrées), qui se répète sans couture ---------- */
  const BRUIT = `uniform float uZ; uvec3 pcg( uvec3 a ) { a = a * 1664525u + 1013904223u; a.x += a.y * a.z; a.y += a.z * a.x; a.z += a.x * a.y; a ^= a >> 16u; a.x += a.y * a.z; a.y += a.z * a.x; a.z += a.x * a.y; return a; }
vec3 h3( ivec3 c, int p, uint s ) { c = ( c % p + p ) % p; return vec3( pcg( uvec3( c ) + uvec3( s, s * 7u + 3u, s * 13u + 5u ) ) >> 8u ) / 16777216.; }
float bosse( vec3 x, int p, uint s ) { x *= float( p ); ivec3 i = ivec3( floor( x ) ); vec3 f = x - floor( x ); float d = 9.; for ( int k = -1; k < 2; k ++ ) for ( int j = -1; j < 2; j ++ ) for ( int l = -1; l < 2; l ++ ) { ivec3 o = ivec3( l, j, k ); vec3 r = vec3( o ) + h3( i + o, p, s ) - f; d = min( d, dot( r, r ) ); } return 1. - min( sqrt( d ), 1. ); }
float grad( vec3 x, int p, uint s ) { x *= float( p ); ivec3 i = ivec3( floor( x ) ); vec3 f = x - floor( x ), u = f * f * f * ( f * ( f * 6. - 15. ) + 10. ); float r = 0.; for ( int k = 0; k < 8; k ++ ) { ivec3 o = ivec3( k & 1, ( k >> 1 ) & 1, k >> 2 ); vec3 g = normalize( h3( i + o, p, s ) * 2. - 1. + 1e-4 ), w = mix( 1. - u, u, vec3( o ) ); r += w.x * w.y * w.z * dot( g, f - vec3( o ) ); } return r; }
void main() { vec3 p = vec3( uv, uZ ); float f = 0., a = 1.; int n = 4; for ( int i = 0; i < 4; i ++ ) { f += a * grad( p, n, uint( 11 + i ) ); a *= .5; n *= 2; } f = clamp( f * .62 + .5, 0., 1. );
float w = bosse( p, 4, 31u ) * .6 + bosse( p, 8, 37u ) * .27 + bosse( p, 16, 41u ) * .13; float g = bosse( p, 8, 53u ) * .55 + bosse( p, 16, 59u ) * .29 + bosse( p, 32, 61u ) * .16; S = vec4( clamp( w + f * ( 1. - w ) * .9, 0., 1. ), clamp( g * 1.25 - .05, 0., 1. ), 0., 1. ); }`;

  /* ---------- cumulus : un rayon du panorama ---------- */
  const CUMUL = `precision highp sampler3D; uniform highp sampler3D tN; uniform sampler2D tB; uniform vec4 uO, uNu, uS, uQ; /* œil · échelle, dérive x z, seuil · lumière · pas, pas vers la lumière, –, – */
const float BA = ${BASE}., EP = ${EPAIS}.;
${COUV}
/* dôme bourgeonnant à base plate : c couverture (1 au cœur), Hm hauteur du nuage, puis trois tailles de bosses qui mordent les bords */
float dens( vec3 w, float lod, bool fin ) { float h = ( w.y - BA ) / EP; if ( h <= 0. || h >= 1. ) return 0.; vec2 dv = textureLod( tN, w * vec3( .00041, .00062, .00041 ) + .5, lod ).rg - vec2( .72, .5 ); float c = mvCouvDe( tB, w.xz + dv * vec2( 620., 420. ) * h, uNu ); if ( c < .02 ) return 0.;
  float Hm = mix( .24, 1., smoothstep( .38, .64, textureLod( tB, w.zx * uNu.x * .47 + .13, 1. ).g ) ), y = h / Hm, s = 1. - c, f = ( 1. - y * y - s * s ) * smoothstep( 0., .045, h ); if ( f <= 0. ) return 0.;
  vec3 z = w * vec3( .00061, .00079, .00061 ); float n = textureLod( tN, z, lod ).r * .5 + textureLod( tN, z * 2.3 + .3, lod ).r * .5; f = f * 1.05 - ( 1. - n ) * 1.75; if ( f <= -.16 ) return 0.;
  if ( fin ) { float g = textureLod( tN, w * .0019 + vec3( .1, .7, .2 ), lod ).g * .6 + textureLod( tN, w * .0056, lod ).g * .4; f -= ( .60 - g ) * .46 * ( 1. - smoothstep( .15, .8, f ) ); } return smoothstep( 0., 1., f * 3.4 ) * mix( .6, 1., smoothstep( 0., .35, h ) ); }
float ph( float m, float g ) { return .0795775 * ( 1. - g * g ) / pow( 1. + g * g - 2. * g * m, 1.5 ); }
float h12( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * .1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
void main() { float az = ( uv.x - .5 ) * 6.2831853, el = uv.y * uv.y * 1.5707963; vec3 d = vec3( cos( az ) * cos( el ), sin( el ), sin( az ) * cos( el ) ); S = vec4( 0., 0., 1., 1. ); if ( d.y < .012 ) return;
  vec3 o = vec3( uO.x + uNu.y, uO.y, uO.z + uNu.z ); float t0 = ( BA - o.y ) / d.y, t1 = ( BA + EP - o.y ) / d.y; if ( t0 > 34000. ) return; t1 = min( t1, t0 + 9000. ); float n = uQ.x, dt = ( t1 - t0 ) / n, j = h12( gl_FragCoord.xy ), t = t0 + dt * j * .6, T = 1., sl = 0., am = 0., td = 0., tw = 0.; float mu = dot( d, uS.xyz ), lod = clamp( log2( dt / 60. ) * .7, 0., 3. ) + uQ.z;
  /* diffusions multiples approchées : trois octaves de plus en plus douces */ vec3 P = vec3( mix( ph( mu, .58 ), ph( mu, -.2 ), .45 ), mix( ph( mu, .3 ), ph( mu, -.1 ), .45 ), .0795775 );
  float fin = dt * .3, vide = 99.; /* grands pas dans le vide, petits pas dans la matière */
  for ( float i = 0.; i < n * 1.9; i ++ ) { if ( t > t1 ) break; vec3 w = o + d * t; bool g = vide > 5.; float r = dens( w, lod, ! g ); if ( g ) { if ( r > 0. ) { t -= dt * .8; vide = 0.; } else t += dt; continue; } if ( r > .004 ) { vide = 0.; float od = 0., l = 26., a = 0.; for ( float k = 0.; k < uQ.y; k ++ ) { float m = a + l * .5; od += dens( w + uS.xyz * m, lod + k * .4, k < 2. ) * l; a += l; l *= 1.75; } od *= .024;
      float h = ( w.y - BA ) / EP, e = r * .026, st = exp( - e * fin ), di = ( exp( - od ) * P.x + .62 * exp( - od * .40 ) * P.y + ( .38 * exp( - od * .14 ) + mix( .08, .55, smoothstep( .2, 1., mu ) ) * exp( - od * .032 ) ) * P.z ) * 2.1; di *= 1. - .45 * exp( - r * 6. ); /* bords minces : moins de lumière renvoyée vers soi */
      float ha = dens( w + vec3( 0., 85., 0. ), lod + 1., false ) * 85. + dens( w + vec3( 30., 260., 20. ), lod + 1.6, false ) * 210., ab = mix( .42, 1.12, exp( - ha * .0085 ) ) * mix( .72, 1.06, smoothstep( 0., .5, h ) ) * mix( 1.06, .82, r ); float q = T * ( 1. - st ); sl += di * q; am += ab * q; td += t * q; tw += q; T *= st; if ( T < .012 ) break; } else vide += 1.; t += fin; }
  T = T < .012 ? 0. : T; S = vec4( sqrt( min( sl, 6. ) / 6. ), min( am / 1.5, 1. ), T, sqrt( min( tw > 0. ? td / tw : t0, 40000. ) / 40000. ) ); S += ( h12( gl_FragCoord.xy + 71.7 ) - .5 ) / 255.; }`;

  /* ---------- mer de nuages ---------- */
  const MER = `precision highp sampler3D; uniform highp sampler3D tN; uniform sampler2D tB, tK, tL; uniform mat4 uInv; uniform vec4 uP, uD, uL, uQ; /* tangentes, taille · dérive (m), –, – · lumière · pas, facteur de taille, –, – */ uniform vec3 uCS, uCO;
const float YH = 170., SG = .075;
/* présence, ampleur */ vec2 lieu( vec2 p ) { return textureLod( tK, p / ( length( p ) + 2500. ) * .5 + .5, 0. ).rg; }
/* dessus de la nappe : grosses bosses rondes au large, petites près des falaises, creux bien marqués ; y : bosse (0 creux, 1 sommet) */
vec2 dessus( vec2 p, vec2 k, float lod ) { vec2 w = p + uD.xy; float a = textureLod( tN, vec3( w.x, 1300., w.y ) / 4100., lod - 1.8 ).g, b = textureLod( tN, vec3( w.y, 420., w.x ) / 1230., lod ).g, c = smoothstep( .36, .64, textureLod( tB, w / 9700. + .71, 1. ).g ); a = smoothstep( .12, .92, a ); b = smoothstep( .1, .9, b );
  return vec2( 9. + ( a * a * mix( 30., 128., c ) * k.y + b * mix( 13., 34., k.y ) ) * mix( .4, 1., k.x ) - ( 1. - k.x ) * 24., mix( b, a * .55 + b * .45, k.y ) ); }
float dens( vec3 p, float H, vec2 k, float lod ) { float e = mix( 6., 15., k.y ), d = ( H - p.y ) / e; if ( d <= 0. ) return 0.; vec3 w = vec3( p.x + uD.x, p.y - uD.z, p.z + uD.y ); float g = textureLod( tN, w * vec3( .0062, .0080, .0062 ), lod ).g * .6 + textureLod( tN, w * .0147, lod + 1. ).g * .4; return clamp( ( min( d, 1.6 ) - ( 1. - g ) * 1.15 ) * 2.4, 0., 1. ) * smoothstep( 0., .12, k.x ); }
float ph( float m, float g ) { return .0795775 * ( 1. - g * g ) / pow( 1. + g * g - 2. * g * m, 1.5 ); }
void main() { S = vec4( 0., 0., 0., 1. ); vec2 f = gl_FragCoord.xy * uQ.y; float D = texelFetch( tL, ivec2( min( f, uP.zw - 1. ) ), 0 ).r; vec3 r = vec3( ( f / uP.zw * 2. - 1. ) * uP.xy, -1. ); float lr = length( r ), tm = D > 11000. ? 1e6 : D * lr; vec3 d = mat3( uInv ) * ( r / lr ), o = uInv[ 3 ].xyz;
  /* tranche d’altitude 0 … YH, hors du cercle intérieur de l’île */ float y0 = o.y, a = 0., b = tm; if ( d.y < 0. ) { a = max( a, ( YH - y0 ) / d.y ); b = min( b, - y0 / d.y ); } else { if ( y0 > YH ) return; b = min( b, ( YH - y0 ) / max( d.y, 1e-5 ) ); }
  float A = dot( d.xz, d.xz ), B = dot( o.xz, d.xz ), Cc = dot( o.xz, o.xz ) - uQ.z * uQ.z; if ( Cc < 0. ) a = max( a, ( - B + sqrt( B * B - A * Cc ) ) / max( A, 1e-6 ) ); if ( a >= b ) return; float bf = b; b = min( b, max( a, 60. ) + 9000. );
  ivec2 q = ivec2( gl_FragCoord.xy ) & 1; float jt = ( float( q.x * 2 + ( q.y ^ q.x ) ) + .5 ) * .25, t = a, tp = a, T = 1., td = 0., tw = 0.; vec3 c = vec3( 0. ); float mu = dot( d, uL.xyz ); vec3 P = vec3( mix( ph( mu, .62 ), ph( mu, -.2 ), .45 ), mix( ph( mu, .32 ), ph( mu, -.1 ), .4 ), .0795775 ); bool dans = false; float lam = 1.;
  for ( float i = 0.; i < uQ.x; i ++ ) { if ( t > b ) break; float pas = 3.4 + t * .013, lod = clamp( log2( pas / 9. ), 0., 4. ); vec3 p = o + d * t; vec2 k = lieu( p.xz ); if ( k.x < .004 ) { tp = t; t += max( pas * 2., 26. ); dans = false; continue; }
    vec2 H = dessus( p.xz, k, lod ); float dy = p.y - H.x; if ( dy > 0. ) { tp = t; t += max( pas, dy * 1.35 ); dans = false; continue; }
    if ( ! dans ) { /* surface exacte, puis pente éclairée */ dans = true; float u = tp, v = t; for ( int n = 0; n < 5; n ++ ) { float m = .5 * ( u + v ); vec3 z = o + d * m; if ( z.y > dessus( z.xz, lieu( z.xz ), lod ).x ) u = m; else v = m; } t = v + pas * .5 * jt; p = o + d * t; k = lieu( p.xz ); H = dessus( p.xz, k, lod ); float s = 7. + t * .008; vec3 N = normalize( vec3( H.x - dessus( p.xz + vec2( s, 0. ), k, lod ).x, s, H.x - dessus( p.xz + vec2( 0., s ), k, lod ).x ) ); lam = .30 + .85 * clamp( dot( N, uL.xyz ) * .85 + .15, 0., 1. ); }
    float ro = dens( p, H.x, k, lod ); if ( ro > .004 ) { float od = 0., l = 10., s = 0.; for ( int n = 0; n < 4; n ++ ) { vec3 z = p + uL.xyz * ( s + l * .5 ); od += clamp( ( dessus( z.xz, lieu( z.xz ), lod + 1. ).x - z.y ) / 14. - .2, 0., 1. ) * l; s += l; l *= 2.3; } od *= SG * .8;
      float st = exp( - ro * SG * pas ), w = T * ( 1. - st ), pr = clamp( ( H.x - p.y ) / 26., 0., 1. ), cr = smoothstep( .0, .8, H.y ); vec3 li = uCS * lam * ( ( exp( - od ) * P.x + .55 * exp( - od * .38 ) * P.y + .32 * exp( - od * .13 ) * P.z ) * 2.05 ) + uCO * mix( 1.15, .6, pr ) * mix( .5, 1.15, cr ); c += li * w; td += t * w; tw += w; T *= st; if ( T < .015 ) { T = 0.; break; } } tp = t; t += pas; }
  /* au loin : nappe unie, qui se perd dans l’horizon */ if ( T > .02 && d.y < 0. ) { float tz = ( 17. - y0 ) / d.y; if ( tz > 0. && tz < bf ) { float k = smoothstep( .25, .8, lieu( o.xz + d.xz * min( tz, 60000. ) ).x ), w = T * k; c += ( uCS * .19 + uCO * .85 ) * w; td += min( tz, 90000. ) * w; tw += w; T *= 1. - k; } }
  if ( tw <= 0. ) return; vec3 L, Tr; mvBrumeCalc( o + d * ( td / tw ), L, Tr ); S = vec4( c * Tr + L * ( 1. - T ), T ); }`;

  MVR.nuages = C => {
    const R = C.R, M = MVR.matiere, q = MVR.q, W = window.MVW; if (q < 1 || !W) return null;
    /* ---------- bruit ---------- */
    const N = q >= 3 ? 128 : 64, n3 = new T.WebGL3DRenderTarget(N, N, N, { type: T.UnsignedByteType, format: T.RGFormat, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, depthBuffer: false }); { const t = n3.texture; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.name = 'nuages : bruit'; t.mipmapsAutoUpdate = false; const u = { uZ: v(0) }, m = M('nuages : bruit', BRUIT, u); for (let i = 0; i < N; i++) { t.mipmapsAutoUpdate = i === N - 1; u.uZ.value = (i + 0.5) / N; C.passe(m, n3, i); } m.dispose(); }
    /* ---------- panorama : trois couches (deux montrées, une en cours) ---------- */
    const PW = [0, 1280, 1792, 2560, 3072][q], PH = PW / 4, NX = 16, NY = 5; const pano = new T.WebGLArrayRenderTarget(PW, PH, 3, { type: T.UnsignedByteType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, depthBuffer: false }); pano.texture.wrapS = T.RepeatWrapping; pano.texture.name = 'nuages : panorama'; R.initRenderTarget(pano);
    const vite = new T.WebGLRenderTarget(q >= 3 ? 960 : 640, q >= 3 ? 240 : 160, { type: T.UnsignedByteType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, depthBuffer: false }); vite.texture.wrapS = T.RepeatWrapping;
    const uC = { tN: v(n3.texture), tB: v(C.bruit), uO: v(new T.Vector4()), uNu: v(new T.Vector4()), uS: v(new T.Vector4()), uQ: v(new T.Vector4()) }, mC = M('nuages : cumulus', CUMUL, uC), mCopie = M('nuages : copie', 'uniform sampler2D tA; void main() { vec2 t = 1. / vec2( textureSize( tA, 0 ) ); vec4 s = textureLod( tA, uv, 0. ) * 4.; for ( int i = 0; i < 4; i ++ ) { vec2 d = vec2( float( i & 1 ), float( i >> 1 ) ) * 2. - 1.; s += textureLod( tA, uv + d * t, 0. ) + textureLod( tA, uv + ( i < 2 ? vec2( d.x, 0. ) : vec2( 0., d.x ) ) * t, 0. ) * 2.; } S = s / 16.; }', { tA: v(vite.texture) });
    const PAS = [0, 34, 48, 72, 96][q], PASL = [0, 4, 5, 6, 6][q]; /* couche : œil et dérive au moment du calcul */ const cou = [0, 1, 2].map(i => ({ i, x: 0, y: 0, z: 0, dx: 0, dz: 0, sol: new T.Vector3(0, 1, 0), seuil: 0 })); let A = cou[0], B = cou[1], X = cou[2], k = 1 /* part de B */, tuile = -1, pret = false; const dir = new T.Vector3(), O = { x: 0, y: 0, z: 0, dx: 0, dz: 0, seuil: 0.5 };
    const prend = c => { c.x = O.x; c.y = O.y; c.z = O.z; c.dx = O.dx; c.dz = O.dz; c.seuil = O.seuil; c.sol.copy(dir); uC.uO.value.set(c.x, c.y, c.z, 0); uC.uNu.value.set(ECH, c.dx, c.dz, c.seuil); uC.uS.value.set(c.sol.x, c.sol.y, c.sol.z, 0); };
    /* version rapide, tout de suite (coupe, voyage) : elle est remplacée en fondu par la version fine */
    const rapide = () => { prend(B); uC.uQ.value.set(PAS * 0.6, 4, 0.7, 0); C.passe(mC, vite); C.passe(mCopie, pano, B.i); A = B === cou[0] ? cou[1] : cou[0]; if (A === X) A = cou.find(c => c !== B && c !== X); k = 1; tuile = -1; pret = true; };
    const carreau = i => { const x = i % NX, y = (i / NX) | 0; pano.scissorTest = true; pano.scissor.set(x * PW / NX, y * PH / NY, PW / NX, PH / NY); uC.uQ.value.set(PAS, PASL, 0, 0); C.passe(mC, pano, X.i); pano.scissorTest = false; };
    const finit = () => { /* la couche calculée devient la version montrée, en fondu */ const vieux = A; A = B; B = X; X = vieux; k = 0; tuile = -1; };
    const api = { tex: pano.texture, bruit: n3.texture, mC, uC, derive: { x: 0, z: 0 }, presence: 1, pret: () => pret ? 1 : 0, couche: () => B.i, seuil: () => O.seuil };
    /* chaque image : quelques carreaux, un fondu ; net : coupe de plan ou saut d’heure */
    api.maj = (e, oeil, temps, net, dt) => { const s = clamp(1 - e.nuitCiel * 2); /* crépuscule : le soleil couché éclaire encore les nuages par en dessous */ if (e.clefC.r + e.clefC.g + e.clefC.b < 0.05 && e.nuitCiel < 0.5) { dir.set(e.solDir.x, 0, e.solDir.z).normalize(); dir.y = 0.05; dir.normalize(); } else dir.copy(e.clefDir); O.dx = api.derive.x = temps * 3.4; O.dz = api.derive.z = temps * 2.1; O.x = oeil.x; O.y = clamp(oeil.y, 0, BASE - 260); O.z = oeil.z; O.seuil = 0.74 - e.cumulus * 0.42; api.presence = 1 - clamp(e.gris * 1.15);
      if (api.presence <= 0.001) return; if (!pret || net && (B.sol.dot(dir) < 0.9995 || Math.abs(B.seuil - O.seuil) > 0.02 || Math.hypot(B.x - O.x, B.z - O.z) > 260)) { rapide(); return; }
      if (k < 1) { k = Math.min(1, k + (dt || 0.016) / 0.9); return; } if (tuile < 0) { tuile = 0; prend(X); } uC.uO.value.set(X.x, X.y, X.z, 0); uC.uNu.value.set(ECH, X.dx, X.dz, X.seuil); uC.uS.value.set(X.sol.x, X.sol.y, X.sol.z, 0); for (let i = 0; i < 2 && tuile < NX * NY; i++) carreau(tuile++); if (tuile >= NX * NY) finit(); };
    /* photo : version fine tout de suite */
    api.force = () => { prend(B); for (let i = 0; i < NX * NY; i++) { const x = X; X = B; carreau(i); X = x; } k = 1; tuile = -1; pret = true; };
    api.remplit = (c, oeil, e) => { const L = [A, B], w = [1 - k, k]; for (let i = 0; i < 2; i++) { const l = L[i]; c.pose('mvNueP', oeil.x - l.x + api.derive.x - l.dx, oeil.z - l.z + api.derive.z - l.dz, HC - l.y, l.i, i); } c.pose('mvNueW', w[0], w[1], Math.max(60, HC - oeil.y), pret ? api.presence : 0); c.coul('mvNueS', e.nueS, 0); c.coul('mvNueO', e.nueO, 0); };

    /* ---------- mer de nuages : carte de présence et d’ampleur ---------- */
    const K = 512, R0 = 2500, dK = new Uint8Array(K * K * 4); let rMin = 9e9; { const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, D = C.bruit.image.data, br = (x, z, e, c) => { let u = x / e * 256, w = z / e * 256; const i = Math.floor(u), j = Math.floor(w); u -= i; w -= j; const g = (a, b) => D[(((b & 255) << 8) + (a & 255)) * 4 + c]; return (mix(mix(g(i, j), g(i + 1, j), u), mix(g(i, j + 1), g(i + 1, j + 1), u), w)) / 255; };
      /* bord de la vraie mer : frange de nuages épars, jamais une ligne droite ; u = p / (|p| + R0) */
      for (let j = 0, o = 0; j < K; j++) for (let i = 0; i < K; i++, o += 4) { const ux = (i + 0.5) / K * 2 - 1, uz = (j + 0.5) / K * 2 - 1, l = Math.min(0.985, Math.hypot(ux, uz)), r = l * R0 / (1 - l), a = Math.atan2(ux, -uz), x = Math.sin(a) * r, z = -Math.cos(a) * r, c = W.coast(a), n0 = 1 - sst(0.02, 0.8, W.nature(a)); let n = n0; if (n0 > 0 || r > 1500) { const h = br(x, z, 5200, 0) - 0.5, h2 = br(z, x, 1700, 0) - 0.5, da = (br(x + 900, z, 9000, 1) - 0.5) * 0.55, n1 = 1 - sst(0.02, 0.8, W.nature(a + da)); n = sst(0.36, 0.66, n1 + (h * 0.9 + h2 * 0.5) * 4 * n1 * (1 - n1) + (n1 > 0.98 ? 0.2 : 0)); n = Math.min(n, sst(-300, 500, r - c) * 0.999 + n0); } const p = n * sst(-75, -8, r - c); dK[o] = p * 255; dK[o + 1] = sst(60, 1500, r - c) * n * 255; if (p > 0.01) rMin = Math.min(rMin, r); } }
    const tK = new T.DataTexture(dK, K, K, T.RGBAFormat, T.UnsignedByteType); tK.magFilter = tK.minFilter = T.LinearFilter; tK.needsUpdate = true; api.rMin = rMin;
    const ech = [0, 4, 3, 2, 2][q], cible = (w, h) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false, depthBuffer: false }); let mA = null, mB = null;
    const TETE = '#define MV_CADRE\n' + MVR._.BLOC, uM = { tN: v(n3.texture), tB: v(C.bruit), tK: v(tK), tL: v(null), mvCielT: C.communs.mvCielT, uInv: v(new T.Matrix4()), uP: v(new T.Vector4()), uD: v(new T.Vector4()), uL: v(new T.Vector4()), uQ: v(new T.Vector4()), uCS: v(new T.Vector3()), uCO: v(new T.Vector3()) }, mM = M('nuages : mer', TETE + '#include <mv_brume>\n' + MER, uM);
    const uF = { tA: v(null), tL: v(null), uP: v(new T.Vector4()) }, mF = M('nuages : flou', `uniform sampler2D tA, tL; uniform vec4 uP; float D( ivec2 p ) { return texelFetch( tL, min( ivec2( ( vec2( p ) + .5 ) * uP.z ), ivec2( uP.w, 99999 ) ), 0 ).r; } void main() { ivec2 p = ivec2( gl_FragCoord.xy ), m = ivec2( uP.xy ) - 1; float d = D( p ); vec4 s = vec4( 0. ); float w = 0.; for ( int j = 0; j < 2; j ++ ) for ( int i = 0; i < 2; i ++ ) { ivec2 z = clamp( p + ivec2( i, j ), ivec2( 0 ), m ); float k = 1. / ( .02 + abs( D( z ) - d ) / d ); s += texelFetch( tA, z, 0 ) * k; w += k; } S = s / w; }`, uF);
    const uA = { tA: v(null), tL: v(null), uP: v(new T.Vector4()) }, mAp = M('nuages : application', `uniform sampler2D tA, tL; uniform vec4 uP; void main() { vec2 g = gl_FragCoord.xy / uP.z - .5; ivec2 b = ivec2( floor( g ) ), m = ivec2( uP.xy ) - 1; vec2 f = g - floor( g ); float d = texelFetch( tL, ivec2( gl_FragCoord.xy ), 0 ).r; vec4 s = vec4( 0. ); float w = 0.; for ( int j = 0; j < 2; j ++ ) for ( int i = 0; i < 2; i ++ ) { ivec2 z = clamp( b + ivec2( i, j ), ivec2( 0 ), m ); float dz = texelFetch( tL, min( ivec2( ( vec2( z ) + .5 ) * uP.z ), textureSize( tL, 0 ) - 1 ), 0 ).r, k = ( ( i == 0 ? 1. - f.x : f.x ) * ( j == 0 ? 1. - f.y : f.y ) + .01 ) / ( .01 + abs( dz - d ) / d ); s += texelFetch( tA, z, 0 ) * k; w += k; } S = s / w; if ( S.a > .998 ) discard; }`, uA, { transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.SrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });
    const dimensions = () => { const w = Math.ceil(C.W / ech), h = Math.ceil(C.H / ech); if (mA && mA.width === w && mA.height === h) return; if (mA) { mA.dispose(); mB.dispose(); } mA = cible(w, h); mB = cible(w, h); };
    /* dessine la mer de nuages dans l’image, après l’eau et avant les autres transparents */
    const fr = new T.Vector3(); api.mer = (cam, e, temps) => { /* rien à voir depuis l’intérieur de l’île quand tout le pourtour est caché : le tracé s’arrête de lui-même (cercle intérieur) */ dimensions(); const G = C.G, w = Math.ceil(C.w / ech), h = Math.ceil(C.h / ech); mA.viewport.set(0, 0, w, h); mB.viewport.set(0, 0, w, h); const p = cam.projectionMatrix.elements; uM.tL.value = uF.tL.value = uA.tL.value = G.lin.texture; uM.uInv.value.copy(cam.matrixWorld); uM.uP.value.set(1 / p[0], 1 / p[5], C.w, C.h); uM.uD.value.set(temps * 1.5, temps * 0.9, temps * 0.35, 0); uM.uL.value.set(dir.x, Math.max(dir.y, 0.03), dir.z, 0); uM.uQ.value.set([0, 34, 46, 64, 84][q], ech, rMin - 20, 0); const S = e.nueS, O2 = e.nueO; uM.uCS.value.set(S.r, S.g, S.b).multiplyScalar(0.92); uM.uCO.value.set(O2.r, O2.g, O2.b);
      C.monde.lie(); C.passe(mM, mA); uF.tA.value = mA.texture; uF.uP.value.set(w, h, ech, C.w - 1); C.passe(mF, mB); uA.tA.value = mB.texture; uA.uP.value.set(w, h, ech, 0); C.passe(mAp, G.hdr); };
    api.libere = () => [n3, pano, vite, mA, mB, tK].forEach(x => x && x.dispose()); C.communs.mvNuesT = v(pano.texture); return api;
  };
})();
