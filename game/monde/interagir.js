/* LE POULS DES NATIONS · Terra Oeconomica — un monde qui répond (window.MVI) : registre des objets par cellules, choix de l’objet visé, invite E,
   action (on s’approche, la main touche, l’objet réagit), réactions au passage, sièges, objets qui bougent, retour à l’état normal, sécurité de l’histoire.
   Le catalogue (que fait chaque chose ?) est dans interagir_genres.js, les effets dans interagir_effets.js, les textes dans interagir_textes.js,
   la petite physique dans interagir_physique.js. Règle : histoire > personnes > lieux > objets ; pendant une scène ou un dialogue, tout est inerte.
   MVI.genre(nom, {…}) déclare un genre · MVI.lie('modèle modèle…', genre, {…}) rattache des modèles MVO à un genre · MVI.ajoute({ genre, x, y, z, ry, piece, … }) pose un point
   W.inter(lot, { genre, x, y, z, … }) : même chose depuis une façade en construction (repère du lot). Mode d’emploi : work/v19/notes/inter.md */
(() => {
  'use strict';
  const W = window.MVW, T = window.THREE, MVR = window.MVR, PI = Math.PI, clamp = (x, a, b) => x < a ? a : x > b ? b : x, hyp = Math.hypot;
  const MVI = window.MVI = { genres: {}, liens: {}, essai: null, stats: { ms: 0, vus: 0, prets: 0 } };
  /* secousses lues par l’herbe et les buissons (terre_herbe.js) : x, z, rayon, force ; créées avant le monde */
  if (MVR && MVR.u && !MVR.u.chocs) MVR.u.chocs = { value: Array.from({ length: 8 }, () => new T.Vector4()) };

  /* ================= genres =================
     libelle, icone : texte ou fonction(o) ; r : portée depuis le bord (m) ; p : priorité (plus petit = d’abord) ; h : hauteur de la main ; prise, main, tient : voir av.touche ;
     geste : geste nommé au lieu de la main ; agir(o, J) : réaction, au contact ; passe(o, ev) : réaction quand on frôle ; places : sièges [[u, v, ry]…] ; duree : occupé après le contact */
  const DEF = { libelle: 'Toucher', icone: 'main', r: 0.85, p: 0, dist: 0.42, prise: 'plat', aller: 0.32, tient: 0.3, retour: 0.4, duree: 0.25, rp: 0.55, vp: 0.7, cd: 1.4 };
  MVI.genre = (nom, d) => { MVI.genres[nom] = Object.assign({}, DEF, d, { nom }); return MVI; };
  MVI.lie = (noms, genre, o) => { for (const n of noms.split(/\s+/)) if (n) MVI.liens[n] = Object.assign({ genre }, o); return MVI; };

  /* ================= objets ================= */
  let nid = 0; const val = (f, o) => typeof f === 'function' ? f(o) : f;
  class Objet {
    constructor(G, o) { this.type = 'objet'; this.G = G; this.id = 'o' + (++nid); this.rid = o.rid || ''; this.x = o.x || 0; this.y = o.y || 0; this.z = o.z || 0; this.ry = o.ry || 0; this.c = Math.cos(this.ry); this.s = Math.sin(this.ry); this.hw = o.hw; this.hd = o.hd; this.m = o.m || 0; this.haut = o.haut || 0; this.h = o.h; this.r = o.r; this.piece = o.piece || null; this.e = o.e || 0; this.nom = o.nom || ''; this.q = o.q || null; this.inst = o.inst || null; this.agir = o.agir || null; this.passe = o.passe || null; this.mobiles = o.mobiles || null; this.mesh = o.mesh || null; this.lib = o.libelle || null; this.ico = o.icone || null; this.places = o.places || G.places || null; this.sit = o.sit || G.sit || 0; this.px = null; this.py = null; this.vis = false; this.cd = 0; this.t = 0; this.off = false; this.ordre = 0; this.k = this.id; this.vu = 0; }
    get libelle() { return this.lib && !this.G.force ? val(this.lib, this) : val(this.G.libelle, this); }
    get icone() { return this.ico || val(this.G.icone, this); }
  }
  MVI.Objet = Objet;
  /* distance du bord de l’emprise au point (x, z) */
  const bord = MVI.bord = (o, x, z) => { const dx = x - o.x, dz = z - o.z; if (o.hw != null) { const u = Math.abs(dx * o.c - dz * o.s) - o.hw, v = Math.abs(dx * o.s + dz * o.c) - o.hd; return u <= 0 && v <= 0 ? Math.max(u, v) : hyp(Math.max(u, 0), Math.max(v, 0)); } return hyp(dx, dz) - o.m; };
  /* point du bord le plus proche de (x, z) → S2 = [x, z] ; à l’intérieur, sort par le côté le plus proche */
  const S2 = [0, 0]; const pied = MVI.pied = (o, x, z, retrait = 0) => { const dx = x - o.x, dz = z - o.z; if (o.hw != null) { const hw = Math.max(0.02, o.hw - retrait), hd = Math.max(0.02, o.hd - retrait); let u = clamp(dx * o.c - dz * o.s, -hw, hw), v = clamp(dx * o.s + dz * o.c, -hd, hd); S2[0] = o.x + u * o.c + v * o.s; S2[1] = o.z - u * o.s + v * o.c; } else { const d = hyp(dx, dz) || 1, m = Math.max(0, o.m - retrait); S2[0] = o.x + dx / d * m; S2[1] = o.z + dz / d * m; } return S2; };

  /* ---------- registre : points fixes du monde (cellules de 12 m), objets des pièces, instances MVO reconnues à leur nom ---------- */
  const CEL = 12, GR = new Map(), PIECES = new Map(), cle = (x, z) => (Math.floor(x / CEL) + 2048) * 4096 + Math.floor(z / CEL) + 2048; let E = null, version = 0;
  /* brut : simple fiche, transformée en objet quand le joueur s’en approche (des milliers de points de façade) */ MVI.ajoute = (o, brut) => { const G = MVI.genres[o.genre] || MVI.genres.objet; if (!G) return null; const q = o instanceof Objet || brut ? o : new Objet(G, o); if (q.piece) { let l = PIECES.get(q.piece); if (!l) PIECES.set(q.piece, l = []); l.push(q); } else { const k = cle(q.x, q.z); let l = GR.get(k); if (!l) GR.set(k, l = []); l.push(q); } version++; return q; };
  MVI.retire = q => { const l = q.piece ? PIECES.get(q.piece) : GR.get(cle(q.x, q.z)); if (l) { const i = l.indexOf(q); if (i >= 0) l.splice(i, 1); } q.off = true; version++; };
  MVI.dePiece = k => PIECES.get(k) || []; const vrai = (l, i) => { const o = l[i]; if (o instanceof Objet) return o; const q = l[i] = new Objet(MVI.genres[o.genre] || MVI.genres.objet, o); if (o.volets) q.volets = 1; return q; }; MVI.tous = () => { const T = []; for (const l of GR.values()) for (let i = 0; i < l.length; i++) T.push(vrai(l, i)); return T; };
  /* depuis une façade ou un décor en construction : (x, y, z) dans le repère du lot b ; la ville vient de W.villeEnCours */
  W.inter = (b, o) => { const id = o.ville || W.villeEnCours, c = id && W.cities[id], p = b.pt(o.x || 0, 0, o.z || 0), a = b.ry() + (o.ry || 0), e = b.s || 1; let X = p[0], Z = p[2], Y = p[1], ry = a, sol; if (c && !W.horsVille && hyp(p[0], p[2]) < 140) { [X, Z] = c.toW(p[0], p[2]); sol = c.e; Y += c.e; ry = a + c.ry; } else sol = W.groundH0(X, Z);
    /* étage : hors de portée ; sinon le pied de l’objet est le sol devant lui */ const bas = Y + (o.y0 || 0) * e - sol; if (bas > 2.4 || bas < -1.2) return null; const fx = Math.sin(ry), fz = Math.cos(ry), g = W.groundH0(X + fx * 0.5, Z + fz * 0.5), dy = g > -900 && Math.abs(g - sol) < 3 ? g : sol; const q = { rid: c && !W.horsVille ? id : '', genre: o.genre, nom: o.nom, x: X, z: Z, y: dy, ry, haut: o.haut || 2, h: o.h0 != null ? clamp(o.h0, 0.03, 1.75) : clamp((o.y || 1) * e + Y - dy, 0.6, 1.3) }; if (o.m != null) q.m = o.m; else { q.hw = o.hw || 0.5; q.hd = o.hd || 0.06; } return MVI.ajoute(q, true); };
  W.groundH0 = (x, z) => { try { return W.groundH(x, z); } catch (e) { return 0; } };

  /* instance MVO → objet interactif (une fois ; gardé sur l’instance) */
  const MAT = {}; for (const n of 'lampClassic lampModern lampParis lampWood arceau potelet hydrant feu_tricolore abribus horloge_rue grille_fer drapeau velo'.split(' ')) MAT[n] = 'metal'; for (const n of 'fut_acier fut_bleu poubelle_tole poubelle_ville poubelle_paris benne'.split(' ')) MAT[n] = 'tole'; for (const n of 'borne borne_pierre statue obelisque puits fontaine portique_pilier mur_neuf mur_neuf_b mur_neuf_f'.split(' ')) MAT[n] = 'pierre';
  const SANS = { off: true }; const deInstance = s => { const L = MVI.liens[s.nom]; if (!L) return s.mvi = SANS; const B = window.MVO.boite(s.nom); if (!B) return null; const e = s.m.elements, kx = hyp(e[0], e[1], e[2]), ky = hyp(e[4], e[5], e[6]), kz = hyp(e[8], e[9], e[10]), cx = (B.min.x + B.max.x) / 2, cz = (B.min.z + B.max.z) / 2, ry = Math.atan2(e[8], e[10]); const G = MVI.genres[L.genre]; if (!G) return s.mvi = SANS; if (e[5] / ky < 0.8) return s.mvi = SANS; /* couché : ce n’est plus un meuble */
    const o = new Objet(G, { x: e[0] * cx + e[8] * cz + e[12], y: e[13] + B.min.y * ky, z: e[2] * cx + e[10] * cz + e[14], ry, hw: (B.max.x - B.min.x) / 2 * kx, hd: (B.max.z - B.min.z) / 2 * kz, haut: (B.max.y - B.min.y) * ky, inst: s, nom: L.nom || '', q: L, places: L.places, sit: L.sit ? L.sit * ky : 0, h: L.h, r: L.r }); o.matiere = L.matiere || MAT[s.nom] || B.matiere; if (L.pied) { /* poteau : le fût est à l’origine du modèle, pas au milieu de sa boîte */ o.x = e[12]; o.z = e[14]; o.hw = o.hd = undefined; o.m = L.pied * kx; } if (L.libelle) o.lib = L.libelle; if (L.icone) o.ico = L.icone; return s.mvi = o; };
  MVI.deInstance = deInstance;

  /* ================= le monde ================= */
  W.interagir = E0 => {
    E = MVI.E = E0; GR.clear(); PIECES.clear(); version++; const S = E.S, cam = E.cam, wd = E.wd, V3 = T.Vector3, C = W.cities; const FX = MVI.fx ? MVI.fx(E) : null; if (MVI.catalogue) MVI.catalogue(E); const PH = MVI.physique ? MVI.physique(E) : null; const wrap = E.wrap;
    const J = { S, E, get av() { return E.player(); } }; MVI.J = J;
    let temps = 0; MVI.temps = () => temps;
    /* ---------- peut-on toucher aux objets ? jamais pendant une scène, un dialogue, un voyage, une pause ---------- */
    const libre = MVI.libre = () => cam.mode === 'follow' && !(E.auto && E.auto.dedans()) && !cam.stage && !cam.focus && !E.occupe() && S.init && !(E.stage && E.stage.active && E.stage.active());

    /* ---------- candidats : tout ce qui répond à moins de 14 m ---------- */
    const L = MVI.liste = [], tmpM = [], tmpV = [], arbres = [], betes = []; let lx = 1e9, lz = 1e9, lk = '?', lt = 0, lv = -1; const RAY = 14;
    const AR = new Map(), BE = new Map(); /* une fiche par arbre et par bête, gardée tant qu’on reste dans le coin */ const fiche = (M, id, G) => { let o = M.get(id); if (!o) { if (M.size > 500) M.clear(); M.set(id, o = new Objet(G, {})); } o.G = G; o.off = false; return o; };
    /* objet qui bouge (voiture, bateau, caisse poussée) : sa place est relue sur l’instance */
    const relis = MVI.relis = o => { const s = o.inst, B = MVO.boite(s.nom), e = s.m.elements, cx = (B.min.x + B.max.x) / 2, cz = (B.min.z + B.max.z) / 2, x = e[0] * cx + e[8] * cz + e[12], z = e[2] * cx + e[10] * cz + e[14]; if (hyp(x - o.x, z - o.z) > 0.03) o.bougeA = temps; o.x = x; o.z = z; o.y = e[13] + B.min.y; o.ry = Math.atan2(e[8], e[10]); o.c = Math.cos(o.ry); o.s = Math.sin(o.ry); o.roule = o.G.nom === 'voiture' && E.cars ? E.cars.list().some(k => hyp(k.x - x, k.z - z) < 1.2) : false; };
    function collecte() {
      L.length = 0; const x = S.pos.x, z = S.pos.z; if (S.room) { let l = PIECES.get(S.room.k); if (!l && MVI.garnit) { MVI.garnit(S.room.k, E); l = PIECES.get(S.room.k); if (!l) PIECES.set(S.room.k, l = []); } if (l) for (const o of l) if (!o.off) L.push(o); return; }
      const a = Math.floor(x / CEL), b = Math.floor(z / CEL), n = Math.ceil(RAY / CEL); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const l = GR.get((a + i + 2048) * 4096 + b + j + 2048); if (l) for (let i = 0; i < l.length; i++) { const o = l[i]; if (!o.off && hyp(o.x - x, o.z - z) < RAY + 2) L.push(vrai(l, i)); } }
      if (window.MVO && MVO.proches) { tmpM.length = 0; MVO.proches(x, z, RAY + 3, tmpM); for (const s of tmpM) { let o = s.mvi; if (o === undefined) o = deInstance(s); if (o && !o.off && !s.cache) L.push(o); } }
      /* arbres et buissons : fiches réutilisées */ if (window.MVT && MVT.proches && MVI.genres.arbre) { const k = MVT.proches(x, z, 4.5, tmpV); for (let i = 0; i < k && i < 40; i++) { const v = tmpV[i], bu = MVI.BUISSONS.has(v.espece), ro = v.espece === 'rocher', G = MVI.genres[ro ? 'rocher' : bu ? 'buisson' : 'arbre'], o = fiche(AR, v.id, G); o.x = v.x; o.y = v.y; o.z = v.z; o.m = bu ? 0.45 : Math.max(0.12, v.r); o.haut = v.h; o.nom = v.espece; o.q = v; o.vid = v.id; o.k = 'v' + v.id; L.push(o); } }
      for (const o of L) if (o.inst && o.G.mobile) relis(o);
    }
    MVI.aRelire = () => { version++; };
    /* bêtes : leur place change sans cesse, on les relit trois fois par seconde */
    let bt = 0, nb = 0; function litBetes(dt) { if ((bt -= dt) > 0) return; bt = 0.33; nb = 0; if (S.room || !window.MVO || !MVO.betes || !MVO.betes.proches || !MVI.genres.bete) return; const B = MVO.betes.proches(S.pos.x, S.pos.z, 7); for (let i = 0; i < B.length && i < 24; i++) { const b = B[i], esp = MVI.BETES[b.espece]; if (!esp) continue; const o = betes[nb++] = fiche(BE, b.id, MVI.genres.bete); o.x = b.x; o.y = b.y; o.z = b.z; o.m = esp.m; o.haut = b.haut; o.h = b.haut; o.nom = b.espece; o.bid = b.id; o.k = 'b' + b.id; o.q = esp; o.r = esp.r || null; } }

    /* ---------- l’objet visé ---------- */
    let vise = null, vt = 0, retard = 0, cand = null, candT = 0; const A = MVI.action = { o: null, ph: 0, t: 0, d: 0, x: 0, z: 0, yaw: 0, fait: false };
    const tete = new V3(), pt = new V3(), n3 = new V3(); const portee = o => o.r != null ? o.r : o.G.r;
    const visible = o => { E.headOf(E.player(), tete); pt.set(o.x, o.y + Math.min(1.2, Math.max(0.35, o.h || o.haut * 0.7 || 0.8)), o.z); if (o.hd != null && o.hd < 0.1 && !o.inst) /* façade : il suffit d’être du bon côté */ return (S.pos.x - o.x) * o.s + (S.pos.z - o.z) * o.c > 0; pied(o, S.pos.x, S.pos.z); const vx = tete.x - S2[0], vz = tete.z - S2[1], d = hyp(vx, vz); if (d < 0.6) return true; /* point posé dans son propre socle (phare, cairn) : le socle ne le cache pas */ if (!o.inst && d < 2.6 && wd.around(o.x, o.z).some(q => !q.off && E.inside(q, o.x, o.z, 0.05))) return true; /* on s’arrête un peu avant le bord : l’objet lui-même est souvent un obstacle */ pt.x = S2[0] + vx / d * 0.42; pt.z = S2[1] + vz / d * 0.42; tete.y -= 0.12; return E.clipRay(tete, pt, true) > 0.99; };
    function choisit() {
      const x = S.pos.x, z = S.pos.z, fx = Math.sin(S.yaw), fz = Math.cos(S.yaw), gx = -Math.sin(cam.yaw), gz = -Math.cos(cam.yaw); let b = null, bs = 1.25;
      for (let k = 0; k < L.length + nb; k++) { const o = k < L.length ? L[k] : betes[k - L.length], G = o.G; if (o.off || G.muet || Math.abs(o.y - S.pos.y) > 2.4) continue; const d = bord(o, x, z) - 0.3, r = portee(o); if (d > r) continue; if (G.quand && !G.quand(o)) continue; const dx = o.x - x, dz = o.z - z, l = hyp(dx, dz) || 1, c = Math.max((dx * fx + dz * fz) / l, 0.85 * (dx * gx + dz * gz) / l); if (c < -0.1 && d > 0.25) continue; const s = Math.max(0, d) / r * 0.6 + (1 - c) * 0.42 + G.p + (o === vise ? -0.16 : 0); if (s < bs) { bs = s; b = o; } }
      if (b && b !== vise && !b.piece && !visible(b)) { b = null; } return b; }
    const api = { get PH() { return PH; }, version: () => version, vise: () => vise, occupe: () => !!(A.o || pose.on), tenu: () => pose.on && pose.ph === 'tenu', dy: 0, sol: (x, z) => E.floorY(x, z) };
    /* best : personne, lieu ou borne à portée ; ils passent toujours avant un objet (sauf quand on tient une longue-vue ou qu’on se balance) */
    api.proche = best => {
      if (!libre()) { vise = null; return null; } if (pose.on) return pose.ph === 'tenu' && (!best || pose.pas) ? pose.o : null; if (A.o || best) return null;
      if ((S.ride && S.v > 2.6) || S.v > 5.4 || (S.path && S.goal)) { vise = null; retard = 0.18; return null; } if (retard > 0) return null;
      return vise; };

    /* ---------- agir ---------- */
    const main = (o, G) => { /* le point que la main touche : bord le plus proche, à bonne hauteur, à portée d’un bras sans forcer */ if (G.point) { G.point(o, pt); return pt; } pied(o, S.pos.x, S.pos.z, 0.015); const h = o.h != null ? o.h : o.haut ? Math.min(o.haut * 0.94, 1.12) : 1.0; pt.set(S2[0], o.y + clamp(h, 0.04, 1.75), S2[1]); return pt; };
    const praticable = (x, z) => S.room ? S.room.sol.clear(x, z, 0.3) && S.room.sol.walkable(x, z) : wd.clear(x, z, 0.3) && wd.walkable(x, z, 0.25);
    const droit = (x, z) => { const n = Math.ceil(hyp(x - S.pos.x, z - S.pos.z) / 0.2); for (let i = 1; i <= n; i++) if (!praticable(S.pos.x + (x - S.pos.x) * i / n, S.pos.z + (z - S.pos.z) * i / n)) return false; return true; };
    const cible = new V3(), suit = () => cible; /* point suivi par la main (il peut bouger : tiroir, corde) */
    MVI.cible = cible;
    api.agir = o => {
      if (!libre()) return false; if (pose.on) { leve(); return true; } if (A.o) return false; const G = o.G; if (S.ride) E.ride(false); retard = 0; A.o = o; A.ph = 0; A.t = 0; A.fait = false; A.d = 0; if (o.places && (G.siege || o.sit)) { const m = place(o); A.o = null; if (m) { assied(o, m); return true; } if (FX) FX.lit('', 'Toutes les places sont prises.', o); return false; }
      main(o, G); const dx0 = S.pos.x - pt.x, dz0 = S.pos.z - pt.z, l = hyp(dx0, dz0) || 1; let X = S.pos.x, Z = S.pos.z; const veut = G.dist; if (l > veut + 0.16 || l < veut - 0.2) { const x = pt.x + dx0 / l * veut, z = pt.z + dz0 / l * veut; /* aussi près que possible : la table ou le trottoir peut arrêter avant */ for (let k = 1; k > 0.1; k -= 0.125) { const x2 = S.pos.x + (x - S.pos.x) * k, z2 = S.pos.z + (z - S.pos.z) * k; if (praticable(x2, z2) && droit(x2, z2)) { X = x2; Z = z2; break; } } } A.x = X; A.z = Z; A.yaw = Math.atan2(pt.x - X, pt.z - Z); S.nudgeQ = null; S.nudge = hyp(X - S.pos.x, Z - S.pos.z) > 0.08 ? [X, Z] : null; S.v = 0; return true; };
    function finAction() { A.o = null; retard = 0.12; }
    function action(dt) {
      const o = A.o; if (!o) return; A.t += dt; const G = o.G; if (S.v > 0.9 && !S.nudge) { if (!A.fait && J.av.lache) J.av.lache(); return finAction(); }
      if (A.ph === 0) { if (!S.nudge || A.t > 1.3) { S.nudge = null; const e = wrap(A.yaw - S.yaw); S.yaw += clamp(e, -dt * 7.5, dt * 7.5); if (Math.abs(e) < 0.14 || A.t > 1.9) { A.ph = 1; A.t = 0; main(o, G); cible.copy(pt); const av = J.av; let d = 0.2; const g = G.geste ? val(G.geste, o) : null, /* trop loin pour être touché sans forcer (socle large, vitrine en retrait) : pas de bras tendu dans le vide */ pr = hyp(pt.x - S.pos.x, pt.z - S.pos.z) > 1.15 ? null : val(G.prise, o); if (g) { d = G.contact || 0.45; if (av.gesture) av.gesture(g, G.dg); } else if (av.touche && pr) { n3.set(S.pos.x - pt.x, 0, S.pos.z - pt.z).normalize(); const haut = o.haut && pt.y > o.y + o.haut - 0.06; d = av.touche(suit, { main: G.main, prise: pr, aller: G.aller, tient: G.tient, retour: G.retour, normale: G.prise === 'plat' ? (haut ? HAUT : n3) : undefined }) || 0.25; } else if (pr && av.gesture) { /* ancien corps : pas de main guidée */ av.gesture(G.ancien || 'prend'); d = 0.42; } if (G.debut) G.debut(o, J, d); A.d = d; } } return; }
      if (A.ph === 1) { if (A.t >= A.d) { A.fait = true; reagit(o); A.ph = 2; A.t = 0; } return; }
      if (A.t >= val(G.duree, o)) finAction(); }
    const HAUT = new V3(0, 1, 0);
    const note = (o, quoi) => { if (MVI.essai) MVI.essai.push({ id: o.id, genre: o.G.nom, nom: o.nom, quoi }); };
    /* réaction : celle de l’objet, sinon celle du genre ; les pièces mobiles suivent l’état */
    function reagit(o) { note(o, 'action'); o.t = temps; o.vu++; if (o.mobiles) { o.e = o.e ? 0 : 1; bouge(o); } try { const f = o.agir || o.G.agir; if (f) f(o, J, FX); } catch (e) { console.warn('objet', o.G.nom, e.message); } E.updateNear(true); }
    MVI.reagit = reagit;

    /* ---------- pièces mobiles : glissent ou tournent vers leur nouvelle place ---------- */
    const ANIM = []; const anime = MVI.anime = (obj, axe, vers, d = 0.5, fin, el) => { let a = ANIM.find(q => q.obj === obj && q.axe === axe); const lit = axe[0] === 'p' ? obj.position[axe[1]] : obj.rotation[axe]; if (!a) ANIM.push(a = {}); a.obj = obj; a.axe = axe; a.de = lit; a.a = vers; a.t = 0; a.d = d; a.fin = fin || null; a.el = el || 0; return a; };
    const met = (o, axe, v) => { if (axe[0] === 'p') o.position[axe[1]] = v; else o.rotation[axe] = v; };
    function anims(dt) { for (let i = ANIM.length - 1; i >= 0; i--) { const a = ANIM[i]; a.t += dt; const u = Math.min(1, a.t / a.d); let k = u * u * (3 - 2 * u); if (a.el) k = 1 - Math.pow(1 - u, 3) * Math.cos(u * PI * 2.2 * a.el); met(a.obj, a.axe, a.de + (a.a - a.de) * k); if (u >= 1) { met(a.obj, a.axe, a.a); ANIM.splice(i, 1); if (a.fin) a.fin(); } } }
    const bouge = MVI.bouge = o => { for (const m of o.mobiles) anime(m.o, m.axe || 'y', o.e ? m.a : (m.de || 0), m.d || 0.5); };
    /* une instance MVO bousculée : elle penche autour de son pied et revient (ressort amorti) */
    const BR = [], m0 = new T.Matrix4(), m1 = new T.Matrix4(), m2 = new T.Matrix4(), q1 = new T.Quaternion(), ax = new V3();
    const ebranle = MVI.ebranle = (o, force = 1, dx = 0, dz = 1) => { const s = o.inst; if (!s || !window.MVO || !MVO.mets) return false; const cp = MVI.corpsDe && MVI.corpsDe(s); if (cp && cp.bouge) return false; let b = BR.find(q => q.s === s); if (!b) { if (BR.length > 14) return false; BR.push(b = { s, m: new T.Matrix4().copy(s.m), t: 0 }); } const l = hyp(dx, dz) || 1; b.ax = dz / l; b.az = -dx / l; b.t = 0; b.k = clamp(force, 0.2, 2) * clamp(0.1 / Math.max(0.35, o.haut || 1), 0.03, 0.16); b.f = clamp(13 / Math.sqrt(Math.max(0.3, o.haut || 1)), 6, 18); return true; };
    function branle(dt) { for (let i = BR.length - 1; i >= 0; i--) { const b = BR[i]; const cp = MVI.corpsDe && MVI.corpsDe(b.s); if (cp && cp.bouge) { BR.splice(i, 1); continue; } b.t += dt; const k = Math.exp(-b.t * 4.2), a = b.k * k * Math.sin(b.t * b.f), e = b.m.elements; if (k < 0.03) { MVO.mets(b.s.id, m0.copy(b.m)); BR.splice(i, 1); continue; } q1.setFromAxisAngle(ax.set(b.ax, 0, b.az), a); m1.makeRotationFromQuaternion(q1); m2.makeTranslation(-e[12], -e[13], -e[14]); m0.makeTranslation(e[12], e[13], e[14]).multiply(m1).multiply(m2).multiply(b.m); MVO.mets(b.s.id, m0); } }

    /* ---------- s’asseoir, regarder, se balancer : postures tenues par le joueur ---------- */
    const pose = MVI.pose = { on: false, ph: '', o: null, m: null, p: null, a: null, t: 0, sens: 0, L: [], fin: null, pas: null, son: 0 };
    const occupee = (x, z) => { const A2 = E.hab ? E.hab.active : null; if (A2) for (const n of A2) if (n.av && (n.space || null) === (S.room ? S.room.k : null) && hyp(n.x - x, n.z - z) < 0.55) return true; return false; };
    /* la meilleure place libre d’un siège */
    function place(o) { let b = null, bd = 1e9; for (const q of o.places) { const x = o.x + q[0] * o.c + q[1] * o.s, z = o.z - q[0] * o.s + q[1] * o.c; if (occupee(x, z)) continue; const d = hyp(x - S.pos.x, z - S.pos.z); if (d < bd) { bd = d; b = { x, z, ry: o.ry + (q[2] || 0), sit: q[3] || o.sit || 0.45, y: 0, o: q[4] || null }; } } return b; }
    MVI.place = place; MVI.placePrise = o => !place(o);
    const solides = (x, z) => S.room ? S.room.sol.around(x, z) : wd.around(x, z), dedans = (x, z) => !S.room || (Math.abs(x) < S.room.w / 2 - 0.25 && z > -S.room.d / 2 + 0.25 && z < S.room.dz - 0.25);
    function assied(o, m) { const p = W.approche(m, solides, dedans); note(o, 'assise'); Object.assign(pose, { on: true, ph: 'va', o, m, p, a: null, t: 0, son: 0, pas: null, fin: null, touches: false }); pose.L.length = 0; const d = hyp(p.ax - S.pos.x, p.az - S.pos.z); let pts = null; if (d > 0.9) pts = S.room ? E.roomPath(S.room, S.pos.x, S.pos.z, p.ax, p.az) : E.walkPath(S.pos.x, S.pos.z, p.ax, p.az); if (pts) for (let i = 1; i < pts.length; i++) pose.L.push(pts[i]); else pose.L.push([p.ax, p.az]); pose.L.push([p.x, p.z]); E.cancel(); }
    /* posture libre : o.G.tenue(o, J, pose) installe ; pose.pas(dt) à chaque image ; pose.fin() à la sortie */
    MVI.tiens = (o, pas, fin) => { Object.assign(pose, { on: true, ph: 'tenu', o, m: null, p: null, a: null, t: 0, pas, fin, touches: false }); A.o = null; };
    const quitte = () => { const f = pose.apres; pose.apres = null; if (f) f(); };
    function leve() { if (!pose.on || pose.ph === 'leve') return; quitte(); if (pose.pas || pose.fin || !pose.m) { const f = pose.fin; pose.on = false; pose.pas = pose.fin = null; if (f) f(false); retard = 0.25; return; } if (pose.ph === 'va' || pose.ph === 'tourne') { pose.on = false; retard = 0.2; return; } if (pose.ph === 'assied') { pose.ph = 'leve'; const k = pose.a.k(); pose.a = new W.Assise(J.av, pose.m, pose.p, -1); pose.a.t = pose.a.d * (1 - k); return; } pose.ph = 'leve'; pose.t = 0; pose.a = new W.Assise(J.av, pose.m, pose.p, -1); }
    MVI.leve = leve;
    /* tout lâcher sur-le-champ : une scène commence, on voyage, on change de pièce */
    const lache = api.lache = () => { if (A.o) { if (J.av.lache) J.av.lache(); A.o = null; } if (!pose.on) return; quitte(); const f = pose.fin; if (pose.m && pose.ph !== 'va' && pose.ph !== 'tourne') { J.av.base('stand', { net: 1 }); if (!cam.stage) { S.pos.x = pose.p.ax; S.pos.z = pose.p.az; } } pose.on = false; pose.pas = pose.fin = null; if (f) f(true); };
    const bougeV = () => { const k = E.keys; return k.has('f') || k.has('b') || k.has('l') || k.has('r') || !!E.manette() || (S.path && !pose.L.length); };
    /* mène le joueur à la place des touches ; rend null quand il est libre */
    const M0 = { moving: false, auto: false, mz: 0 };
    api.mene = dt => {
      if (!pose.on) return null; if (!libre()) { lache(); return null; } const Q = pose; Q.t += dt; S.nudge = null;
      if (Q.ph === 'va') { const q = Q.L[0]; if (bougeV() && Q.t > 0.15) { Q.on = false; S.v = 0; return null; } if (!q) { Q.ph = 'tourne'; Q.t = 0; S.v = 0; return M0; } const dx = q[0] - S.pos.x, dz = q[1] - S.pos.z, d = hyp(dx, dz), last = Q.L.length === 1, v = last ? 0.95 : d > 2 || Q.L.length > 2 ? 2.6 : 1.7; if (d < v * dt + 0.03) { S.pos.x = q[0]; S.pos.z = q[1]; Q.L.shift(); return M0; } S.v += (v - S.v) * Math.min(1, dt * 10); S.pos.x += dx / d * v * dt; S.pos.z += dz / d * v * dt; if (d > 0.12) S.yaw += wrap(Math.atan2(dx, dz) - S.yaw) * Math.min(1, dt * 11); if (Q.t > 14) { Q.on = false; S.v = 0; } return M0; }
      S.v = 0;
      if (Q.ph === 'tourne') { const e = wrap(Q.m.ry - S.yaw); S.yaw += clamp(e, -dt * 6, dt * 6); if (Math.abs(e) < 0.1 || Q.t > 1.2) { Q.a = new W.Assise(J.av, Q.m, Q.p, 1); Q.ph = 'assied'; Q.x = S.pos.x; Q.z = S.pos.z; Q.t = 0; } return M0; }
      if (Q.ph === 'assied') { const r = Q.a.pas(dt), k = Math.min(1, Q.a.t / 0.25); S.pos.x = Q.x + (r.x - Q.x) * k; S.pos.z = Q.z + (r.z - Q.z) * k; S.yaw += wrap(r.yaw - S.yaw) * Math.min(1, dt * 12); if (!Q.son && Q.a.t > Q.a.d * 0.55) { Q.son = 1; E.sfx('assoit', 0.7); } if (r.fin) { Q.ph = 'tenu'; Q.t = 0; const m = Q.m; if (m.o) J.av.base('sit', Object.assign({ h: m.sit / (J.av.group.scale.y || 1) }, m.o)); note(Q.o, 'assis'); const f = Q.o.agir || Q.o.G.assis; if (f) f(Q.o, J, FX); E.updateNear(true); } return M0; }
      if (Q.ph === 'leve') { const r = Q.a.pas(dt); S.pos.x = r.x; S.pos.z = r.z; S.yaw += wrap(r.yaw - S.yaw) * Math.min(1, dt * 12); if (r.fin) { Q.on = false; S.pos.x = Q.p.x; S.pos.z = Q.p.z; retard = 0.35; note(Q.o, 'debout'); } return M0; }
      if (Q.ph === 'tenu') { if (Q.pas) { if (Q.pas(dt) === false) { leve(); return M0; } } if (Q.touches ? S.path && Q.t > 0.4 : bougeV() && Q.t > 0.25) { E.cancel(); leve(); } return M0; } return M0; };

    /* ---------- réactions au passage : le joueur, sa planche, les voitures, les habitants ---------- */
    const ev = { qui: 'joueur', v: 0, dx: 0, dz: 1, ride: false }; let pt2 = 0; const chocs = MVR && MVR.u && MVR.u.chocs ? MVR.u.chocs.value : null; let ic = 3;
    /* secousse dans l’herbe et les buissons */
    const choc = MVI.choc = (x, z, r = 1.4, f = 1) => { if (!chocs) return; ic = ic >= chocs.length - 1 ? 3 : ic + 1; chocs[ic].set(x, z, r, f); };
    function passages(dt) {
      if (!libre()) return; const v = S.v || 0, x = S.pos.x, z = S.pos.z; if (chocs) { if (S.ride && v > 0.5) { chocs[0].set(x - Math.sin(S.yaw) * 0.4, z - Math.cos(S.yaw) * 0.4, 1.1 + v * 0.05, clamp(v / 9, 0.25, 1)); } else chocs[0].w = Math.max(0, chocs[0].w - dt * 2.5); for (let i = 1; i < chocs.length; i++) if (chocs[i].w > 0) chocs[i].w = Math.max(0, chocs[i].w - dt * 1.3); }
      if (v > 0.5) { ev.qui = 'joueur'; ev.v = v; ev.dx = Math.sin(S.yaw); ev.dz = Math.cos(S.yaw); ev.ride = S.ride; for (const o of L) { const G = o.G, f = o.passe || G.passe; if (o.cd > 0) o.cd -= dt; if (!f || o.off || o.cd > 0 || v < G.vp || Math.abs(o.y - S.pos.y) > 2) continue; if (bord(o, x, z) < 0.34 + G.rp) { o.cd = G.cd; note(o, 'passage'); f(o, ev, FX, J); } } } else for (const o of L) if (o.cd > 0) o.cd -= dt;
      /* voitures et habitants : quatre fois par seconde, tout près du joueur */ if ((pt2 -= dt) > 0 || S.room) return; pt2 = 0.25; let c = 1; if (E.cars) for (const k of E.cars.list()) { if (hyp(k.x - x, k.z - z) > 30 || k.v < 1) continue; if (chocs && c < 3) chocs[c++].set(k.x, k.z, 2.4, clamp(k.v / 9, 0.2, 0.9)); if (FX && FX.sillage) FX.sillage(k.x, k.z, k.yaw, k.v); ev.qui = 'voiture'; ev.v = k.v; ev.dx = Math.sin(k.yaw); ev.dz = Math.cos(k.yaw); for (const o of L) if (o.G.passe && o.G.voiture && o.cd <= 0 && bord(o, k.x, k.z) < 1.7) { o.cd = o.G.cd * 2; o.G.passe(o, ev, FX, J); } } }

    /* ---------- retour à l’état normal : au début d’une scène, ou quand le joueur est loin ---------- */
    const CHANGES = new Set(); MVI.change = o => CHANGES.add(o); MVI.normal = o => { CHANGES.delete(o); if (o.e) { o.e = 0; if (o.mobiles) bouge(o); if (o.G.normal) o.G.normal(o, J, FX); } };
    let scene = false, rt = 0; function securite(dt) { const a = !!(cam.stage || (E.stage && E.stage.active && E.stage.active())); if (a && !scene) { lache(); for (const o of [...CHANGES]) MVI.normal(o); if (PH) PH.range(true); if (FX && FX.tait) FX.tait(); } scene = a; if (cam.focus && (pose.on || A.o)) lache(); if ((rt -= dt) > 0) return; rt = 2; for (const o of CHANGES) if (!o.piece && hyp(o.x - S.pos.x, o.z - S.pos.z) > (o.G.loin || 60)) MVI.normal(o); }

    /* ---------- place de l’invite à l’écran ---------- */
    const pe = new V3(); function ecran(o) { if (!o) return; const h = o.G.anc != null ? o.G.anc : Math.min(o.haut || 1.1, 1.7) + 0.16; if (pose.on && pose.o === o) { o.px = null; return; } pied(o, S.pos.x, S.pos.z, 0.2); const mx = (S2[0] + o.x) / 2, mz = (S2[1] + o.z) / 2; pe.set(mx, o.y + Math.max(0.35, Math.max(h, (o.h || 0) + 0.2)), mz); if (E.view.side !== E.view.own) { o.vis = false; o.px = 0; o.py = 0; return; } pe.project(E.camera); const ct = E.taille ? E.taille() : null, w = ct ? ct.clientWidth : innerWidth, H = ct ? ct.clientHeight : innerHeight; o.vis = pe.z < 1 && Math.abs(pe.x) < 0.94 && pe.y > -0.86 && pe.y < 0.8; o.px = (pe.x + 1) / 2 * w; o.py = (1 - pe.y) / 2 * H; }

    /* ---------- pour les clics : l’objet sous le pointeur ; sa place pour y marcher ---------- */
    api.vise2 = (o, d, tmax) => { let b = null, bt2 = tmax; for (let k = 0; k < L.length + nb; k++) { const q = k < L.length ? L[k] : betes[k - L.length]; if (q.off || q.G.muet) continue; const h = Math.min(q.haut || 1, 2.4), R = Math.max(0.35, Math.min(1.3, (q.hw != null ? Math.max(q.hw, q.hd) : q.m) || 0.4)), ux = q.x - o.x, uy = q.y + h / 2 - o.y, uz = q.z - o.z, t = ux * d.x + uy * d.y + uz * d.z; if (t < 0.5 || t > bt2) continue; const e2 = ux * ux + uy * uy + uz * uz - t * t, rr = Math.max(R, h * 0.45); if (e2 < rr * rr) { bt2 = t; b = q; } } api.vt = bt2; return b; };
    api.ou = t => { pied(t, S.pos.x, S.pos.z); return { space: t.piece || null, rid: t.rid || E.region(), lieu: t.piece ? t.piece.split('/')[1] : null, x: S2[0], z: S2[1], reach: 1.05, h: 1.4 }; };

    /* clochette des commerces quand leur porte s’ouvre */ let lieux = false, pret = false; const COM = /cafe|halle|boutique|marche|librairie|auberge|salon/; const clochettes = () => { const f = wd.onDoor; wd.onDoor = (d, on) => { if (f) f(d, on); if (on && d.lieu && COM.test(d.lieu) && libre()) FX.apres(0.18, () => FX.son('grelot', S.room ? null : d.px, d.pz, 0.45)); }; };
    /* ---------- à chaque image ---------- */
    api.step = dt => {
      const t0 = MVI.mesure ? performance.now() : 0; temps += dt; if (retard > 0) retard -= dt; securite(dt); const k = S.room ? S.room.k : ''; lt -= dt; if (k !== lk || lt <= 0 || version !== lv || (S.pos.x - lx) ** 2 + (S.pos.z - lz) ** 2 > 4) { if (k !== lk && MVI.piecesSortie) MVI.piecesSortie(); lk = k; lt = 1.1; lv = version; lx = S.pos.x; lz = S.pos.z; collecte(); MVI.stats.prets = L.length; } litBetes(dt); if (!lieux && E.doneJobs && E.doneJobs.has('campagne') && MVI.poseLieux) { lieux = true; MVI.poseLieux(E); version++; } if (!pret && FX) { pret = true; clochettes(); }
      if (libre()) { if (!A.o && !pose.on && (vt -= dt) <= 0) { vt = 0.07; /* en marchant, l’invite attend qu’un objet reste visé un instant : pas de clignotement le long d’une rue */ const c = choisit(); if (c !== cand) { cand = c; candT = 0; } else candT += 0.07; if (!c || c === vise || S.v < 1.6 || candT > 0.2) vise = c; } } else vise = null; action(dt); passages(dt); anims(dt); branle(dt); if (PH) PH.pas(dt, S, L); if (FX) { FX.pas(dt); if (MVI.eclats && !S.room && libre()) MVI.eclats(dt, L, S); } const n = api.near = E.cible(); if (n && n.type === 'objet') ecran(n); if (FX && FX.contour) FX.contour(n && n.type === 'objet' && !pose.on ? n : null, dt); if (t0) MVI.stats.ms += (performance.now() - t0 - MVI.stats.ms) * 0.05; };
    api.catalogue = MVI; if (MVI.pret) MVI.pret(E); return api; };
})();
