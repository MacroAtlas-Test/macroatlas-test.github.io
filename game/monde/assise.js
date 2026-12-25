/* LE POULS DES NATIONS · Terra Oeconomica — s’asseoir et se lever : on vient devant le siège (ou de côté si une table gêne), on se tourne, le bassin recule
   et descend pendant que les pieds restent plantés ; pour se lever, le même mouvement à l’envers. Commun aux scènes et à la vie des habitants. */
(() => {
  'use strict';
  const W = window.MVW, REC = 0.4, LAT = 0.56; const up = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const dist = (s, x, z) => { if (s.r != null) return Math.hypot(x - s.x, z - s.z) - s.r; const dx = x - s.x, dz = z - s.z, u = Math.abs(dx * s.c - dz * s.s) - s.hw, v = Math.abs(dx * s.s + dz * s.c) - s.hd; return Math.hypot(Math.max(u, 0), Math.max(v, 0)) || Math.max(u, v); };
  /* m : siège { x, z, ry, sit } ; solides : fonction (x, z) → obstacles proches ; dedans : (x, z) → praticable */
  W.approche = (m, solides, dedans = () => true) => { const fx = Math.sin(m.ry), fz = Math.cos(m.ry), rx = fz, rz = -fx; const bloque = (x, z, r) => !dedans(x, z) || solides(x, z).some(s => !s.off && (s.h == null || s.h > 0.3) && dist(s, m.x, m.z) > -0.02 && dist(s, x, z) < r);
    const T = []; T.push({ lat: 0, x: m.x + fx * REC, z: m.z + fz * REC, ax: m.x + fx * 0.72, az: m.z + fz * 0.72 }); /* canapé, fauteuil à accoudoirs : jamais par le côté */ const large = solides(m.x, m.z).some(s => s.hw != null && dist(s, m.x, m.z) < 0 && Math.min(s.hw, s.hd) > 0.62); if (!large) for (const s of [1, -1]) T.push({ lat: s, x: m.x + rx * s * LAT, z: m.z + rz * s * LAT, ax: m.x + rx * s * (LAT + 0.22), az: m.z + rz * s * (LAT + 0.22) });
    /* point de départ de l’approche : assez loin du siège pour y arriver sans en raser le coin */
    const loin = (t, d) => t.lat ? [m.x + rx * t.lat * (LAT + d), m.z + rz * t.lat * (LAT + d)] : [m.x + fx * (REC + d), m.z + fz * (REC + d)];
    for (const [r, r2, D] of [[0.19, 0.34, [0.42, 0.34]], [0.19, 0.24, [0.32, 0.22]], [0.15, 0.17, [0.32, 0.22]]]) for (const t of T) if (!bloque(t.x, t.z, r)) for (const d of D) { const [ax, az] = loin(t, d); if (!bloque(ax, az, r2)) return Object.assign(t, { ok: 1, ax, az }); }
    /* table basse tout près : on se glisse entre les deux, en longeant le siège */
    for (const t of T) if (!bloque(t.x, t.z, 0.12)) { for (const s of [1, -1]) for (const d of [1.0, 0.8, 1.3]) { const ax = t.x + rx * s * d, az = t.z + rz * s * d; if (!t.lat && !bloque(ax, az, 0.24)) return Object.assign(t, { ok: 1, ax, az, serre: 1 }); } return Object.assign(t, { ok: 1, ax: t.x, az: t.z, serre: 1 }); } return Object.assign(T[0], { ok: 0 }); };
  /* mouvement : av = personnage, m = siège, p = approche ; sens 1 = s’asseoir, −1 = se lever ; pas(dt) → { x, z, yaw, fin } */
  W.Assise = class { constructor(av, m, p, sens = 1, d) { this.av = av; this.m = m; this.p = p; this.sens = sens; this.t = 0; this.d = d || (p.lat ? 1.6 : 1.35) /* mouv : on s’assoit sans se laisser tomber */ * (sens < 0 ? 0.95 : 1); this.h = (m.sit || 0.5) / (av.group.scale.y || 1); const e = av.group.scale.y || 1; this.o = { h: this.h, back: m.back, table: m.table && m.table / e, pied: m.pied && m.pied / e, rebord: m.rebord }; /* pièces : plateau devant soi, repose-pieds des tabourets hauts */ av.base('sit', Object.assign({}, this.o, { lat: p.lat, k: sens > 0 ? 0 : 1 })); }
    k() { const u = Math.min(1, this.t / this.d); return this.sens > 0 ? u : 1 - u; }
    ou(k) { const { m, p } = this, a = window.MVGestes.avance(k, p.lat), q = 1 - a; return p.lat ? [m.x + (p.x - m.x) * q, m.z + (p.z - m.z) * q] : [m.x + Math.sin(m.ry) * REC * q, m.z + Math.cos(m.ry) * REC * q]; }
    pas(dt) { this.t += dt; const k = this.k(), [x, z] = this.ou(k), fin = this.t >= this.d; if (fin) { if (this.sens > 0) this.av.base('sit', this.o); else this.av.base('stand', { net: 1 }); } else this.av.assis(k); return { x, z, yaw: this.m.ry, fin }; } };
  W.REC = REC;
})();
