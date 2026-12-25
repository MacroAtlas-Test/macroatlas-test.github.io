/* LE POULS DES NATIONS · garde-robe : qui est qui (identité, âge réel) et ce que chacun porte.
   MVGarde.habille(look) → le look complété pour MVCorps : id, age (ans), gabarit (enfant, préadolescent, adolescent), adulte, coupe du haut et du bas, chaussures, pièces signature, couleurs.
   Rien n'est écrit dans les données de l'histoire : les looks de MV.CAST restent la source (couleurs, métier, identité) ; ici on choisit seulement la coupe. */
(() => {
  'use strict';
  const G = window.MVGarde = {};

  /* ================= identité : l'objet look de chaque personnage reçoit son nom une fois pour toutes ================= */
  let faits = 0; const marque = () => { const MV = window.MV; if (!MV || !MV.CAST) return; const n = Object.keys(MV.CAST).length + Object.keys(MV.PEOPLE || {}).reduce((a, r) => a + MV.PEOPLE[r].length, 0); if (n === faits) return; faits = n; for (const id in MV.CAST) { const l = MV.CAST[id].look; if (l && !l.id) l.id = id; } for (const r in MV.PEOPLE || {}) for (const d of MV.PEOPLE[r]) if (d.look && !d.look.id) d.look.id = d.id; if (MV.SORA && !MV.SORA.id) MV.SORA.id = 'sora'; };
  G.marque = marque;

  /* ================= âges ================= */
  /* seulement ceux que l'histoire donne (fiches et chapitres) ou montre comme enfants ; les autres sont adultes. L'épilogue se passe treize ans plus tard : nilad, aya2, nils2 sont adultes. */
  G.AGES = { petite: 7, perrine: 8, aya: 8, nils: 9, yuna: 10, mila: 10, nila: 12, fille: 13, lou: 16 };
  /* taille réelle selon l'âge (m), douce ; gabarit de couture correspondant */
  const TAILLE = [[6, 1.16], [7, 1.22], [8, 1.28], [9, 1.33], [10, 1.39], [12, 1.51], [13, 1.56], [14, 1.60], [16, 1.63], [18, 1.66]];
  G.tailleDe = a => { let i = 0; while (i < TAILLE.length - 2 && a > TAILLE[i + 1][0]) i++; const [x, y] = TAILLE[i], [u, v] = TAILLE[i + 1]; return y + (v - y) * Math.max(0, Math.min(1, (a - x) / (u - x))); };
  G.gabaritDe = a => a >= 18 || !a ? null : a <= 10 ? 'e' : a <= 14 ? 'p' : 'j';

  /* ================= tenue ================= */
  /* Une ligne par personnage : nom, haut, puis dans n'importe quel ordre bas, chaussures, accessoires | couleurs : haut, accent, bas, chaussures.
     bas : pantalon cigarette rentre bouffant jupe short · chaussures : chaussures talon basket richelieu grosse daim chausson botte · accessoires : sac cape attirail outils echarpe cravate noeud collier · queue, chale : autre coupe du haut.
     Même métier, mêmes couleurs de base que son look, en plus clair et plus vif, le bas dans une autre teinte que le haut. Les sept héros (sora, hector, elena, mara, kaito, victor, tomas) gardent leur tenue validée. */
  const TOUTES = `
# prologue et épilogue
fille hoodie jupe basket | ee6c4d ffd166 3d6fa5 f4efe6
calque suit richelieu noeud | 2fa39a ffb347 35516b 7a4a2c
nilad labcoat cigarette basket | f3f6f4 ff9f43 3b6ea5 f4efe6
aya2 overalls grosse outils | ffd98a ffe08a d9574a 7a4a2c
nils2 suit richelieu cravate | 3a86b0 ffd166 2d4a6b 5a3a26
petite hoodie short basket | 4fae93 ffe08a 5b4b8a ee5d4b
# Lumina-Nox : bleu de nuit, or, couleurs franches de la capitale
nila hoodie short basket sac | f28a3d ffd166 3d6fa5 f2ece0
arven suit richelieu | 6f8f4e f2c14e 3a4152 7a4a2c
leonie tunic cigarette botte | b3283c ffd166 2a3350 3a2a26
oumar tshirt pantalon daim | f6ecd6 d9822b 8a5a3c 6b4226
wendel jacket pantalon daim noeud | 7d5fa3 ecd28a 4a5a73 6b4226
ines labcoat cigarette basket | eef3f7 2fb3ae 2fb3ae ffffff
vance suit richelieu cravate | 2f62c9 ff7a59 1f2f5c 3a2a22
suzanne dress chaussures echarpe | 8a63b8 f2dfa0 5a4a7a 6b4a3a
basile jacket rentre botte | c2573a f7c948 4c6b52 6b3f22
kim hoodie short basket sac | 2fae7d ffd23f 2b3a55 ff7a3d
anselme tunic bouffant botte | 4d5fa8 d9973c 2f3a5c 3a2f2a
# Cendréblé : blé, lin, terre cuite, mousse
clotilde dress chaussures cape | 66739c f3efe2 4a5270 3a2f2a
berthe dress chaussures | c04848 f7e6bf 7a3b3b 5a3423
gaspard tunic bouffant botte cape | a3a05c e6c98a 6b5a3c 6b4226
ysaline dress talon | e87fa3 fff3d6 c96b8c 8a5a4a
colin shirt bouffant botte | f3ead2 b5873f 8f7448 6b4a2c
mathurin suit richelieu cravate | 7a4f8a e2b33a 4a3a5c 2f2622
ondine tunic bouffant chaussures | 5fb39a f5e3a3 3f7f6c 7a4f36
perrine dress chaussures | f2bf3f ffffff d99a2e a0522d
# Forgédon et Académia : orange de chantier, acier, prune et olive de l'université
maren overalls grosse outils | e9c08a f0913a 3f74a8 6b4226
leo hoodie pantalon basket | 58a874 f4c95d 3b4f73 e8dfcc
radek jacket pantalon grosse | f0812c ffe08a 3c5068 6b4a2c
hedda suit jupe talon | 8a5a9e d8e27a 5a3f73 3a2a42
bruno shirt pantalon grosse | fbf6ea d8402f 5a6b82 4a3a30
salome jacket cigarette basket sac | ea5a45 f7d95e 33427a f6f1e6
viktor jacket pantalon botte echarpe | 5f7d5a c7a35a 47505a 4a3626
greta suit cigarette talon collier | 2f7d76 f2cf70 2a5560 1f3a3a
odilon hoodie pantalon grosse sac | 8a8f52 d8742a 5c5344 6b4a2c
# Idéon : turquoise, orange, violet des inventeurs
irene suit cigarette talon collier | 343a5e e0c27f 2a2f4d 1c1f33
kessler sweater cigarette chaussures | f09a2e 7a4a22 6b5240 4a3226
tobias jacket pantalon botte | 35508f ffd97a 2b3a63 2f2a2c
yuna overalls grosse sac | ffd98a ff7a59 3fb5dc ffd23f
felix suit richelieu noeud | b0894f b04545 5f5646 4a2f20
nour tunic cigarette chaussures | cf6f84 8a3f63 6b4460 4a2a36
gustavo tshirt pantalon basket | 2f9478 f7c948 4a4a55 e8dfcc
abel overalls grosse | cfe0a0 e0b32f 5d9a54 6b4a2c
# Solyra-les-Mines : soleil, ardoise, cuivre
klara jacket rentre botte | a8623a f0a040 4f4a55 4a3020
maya tshirt cigarette basket | fbbf37 2f7fa8 2f6fa0 efe6d0
nord sweater pantalon daim | 4a86a8 eef4f7 3b5068 5a4636
rolf overalls grosse | e6d3a8 f7c948 5c6b80 5a3f2a
edda dress chaussures | 4f9fb5 f7e6b0 3f7486 7a5236
ivo jacket pantalon grosse | b0503c f0d9a5 3f4b60 5a3a26
petra sweater jupe chaussures | a04a68 f7dca0 6b3650 4a2a22
lucio jacket rentre grosse sac | e06a35 f7e6b8 5f7350 7a4a2a
wilma labcoat cigarette basket | eaf1f0 d8483a 5f9488 ffffff
# Chronopolis : pétrole, cuivre, crème
salim jacket pantalon grosse echarpe | 5a83a8 eeb060 3f4c63 5a3f2a
nadia sweater cigarette chaussures | 3a6f95 eeb060 2f3a55 3a2a2a
aya dress chaussures | e85f4f ffe08a 4a6fa0 f5edda
yasmine labcoat cigarette basket | dfeaf0 5f9fd0 4f7ba5 ffffff
lou hoodie short basket sac | 4a9a80 f7d97a 6b5a48 a83a32
anatole suit queue pantalon richelieu noeud | 73568a e6c060 463f5c 2a2230
delorme suit richelieu cravate | 4f6694 d08a45 3a4663 2a2624
oriel jacket jupe chaussures collier | a8738f f3dfb5 6b5268 4a3436
yannis sweater pantalon daim echarpe | 73965f f3e6c8 5a5270 6b4a30
perrin jacket pantalon richelieu cravate | 9a6242 eccb85 4f463f 2f211a
roza dress chaussures echarpe | b34f45 f7e3b0 73403a 4a2620
# Bourselac : vert de lac, or, bordeaux des banques
camille jacket rentre botte echarpe | 43857f f0ad4a 4a4f68 8a5030
jeanne suit jupe talon collier | 2b4a85 ecc24d 233a68 1a2440
fabien suit richelieu cravate | a04f73 f7d362 5f3852 3a2230
ilan suit basket | 4373b5 7fe0b5 2f4676 f2efe6
solange suit jupe talon | a85068 f0dfb5 73384a 4a2030
theophile sweater pantalon daim | c98a45 fbeec8 6b5f58 5a4030
samia suit cigarette chaussures | 3a8f86 f3d68e 2f6660 24403e
cyprien suit richelieu noeud | f7f2e6 22262e 2a2f42 1c1c22
clemence sweater jupe chaussures | 9583cc f7e6ae 6b5fa0 4a3f66
amadou jacket pantalon richelieu | b5812f f3dca0 4f4a45 7a3b1f
# Kinetik-Ville : atelier et canal, vert, orange, bleu de travail
bastian hoodie pantalon grosse | 8aa653 f7dd95 4f6278 7a4a2c
lina jacket cigarette basket | f0703a ffe8ad 3f5068 f5ecda
marco jacket pantalon richelieu echarpe | d03c34 f7e3aa 3a4055 2a1f1c
celeste overalls grosse outils | f3d3a5 f0944d 4a78a5 6b4a30
zofia sweater jupe chaussures | 8f73b8 f7cfa5 5f5080 4a3a48
theodora suit jupe talon collier | 6570a5 eef1fa 454d7a 24284a
emil sweater pantalon basket | a5ba62 f5ecce 56607a 3a3a42
priya jacket rentre basket sac | 2fb8a0 ffd166 33415f ee5a43
raoul sweater pantalon botte | 3f6f9a ecdfbd 5f5a48 4a3a2a
norbert shirt pantalon grosse | f6f1e6 c93b34 56677a 4a3a30
# Aetheris-Fédéral : ivoire, violet, bleu des institutions
mireille jacket jupe chaussures | 8fa8d9 f7dfae 63769c 4a4a63
remi hoodie pantalon basket | 46a890 fbe2a8 43566b efe7d6
aurore suit jupe talon | 8a4276 f0d999 5f2f55 3a1f36
casimir suit queue pantalon richelieu noeud | 2f3d6b e0b23f 28335a 1c1f30
wanda overalls grosse | fbe3a0 f7c948 73a04a 6b4a2c
igor labcoat pantalon basket | dfe8ef 3f7fd0 46597a f2f2f2
pelagie dress chaussures | f08a3f fff3c7 c0653a 8a4a2c
ferdinand suit richelieu echarpe | 8fae9f f7ecd0 6b8076 3a3f3a
dalia suit cigarette talon | 3596ab f6f5ea 2c7383 1f4550
mila tshirt short basket | fbd04f ee6444 4a86a8 ee6444
# Port-Créance : marine, rouge, ciré jaune
ada jacket jupe talon | 3a8078 f3cd6b 2d5f5b 1f403e
matthias jacket pantalon grosse | f0863a fbe9b5 465870 5a3f2a
ysolde jacket rentre botte echarpe | 2f4f8f f2c455 2a3d68 3a2620
nils tshirt short basket | 35a5c2 ffd166 73604a e0553f
ottilie dress chaussures collier | 966a96 f5e3ba 6b4a6b 4a3042
juno tunic cigarette chaussures | b5624a f7e8c5 6b4236 4a2a20
carmen dress talon | ea5f48 ffe8b0 b0473a 6b2a20
brahim overalls grosse | f3dba5 f5cd70 4a8aa8 5a3f2a
edgar sweater pantalon botte | f3ead5 c9473f 4f6680 e0b23f`;
  const COU = { collier: 'necklace', echarpe: 'scarf', cravate: 'tie', noeud: 'bowtie' }, DOS = { sac: 'backpack', cape: 'cape' }, BAS = { jupe: 'skirt', short: 'shorts' };
  G.TENUES = {}; for (const l of TOUTES.split('\n')) { if (!l || l[0] === '#') continue; const [g, d] = l.split('|'), [id, top, ...M] = g.trim().split(/\s+/), [outfit, accent, pants, shoes] = d.trim().split(/\s+/).map(c => '#' + c), t = G.TENUES[id] = { vif: 1, top, outfit, accent, pants, shoes, legs: 'pants', neck: 'none', back: 'none' };
    for (const m of M) if (BAS[m]) t.legs = BAS[m]; else if (/^(pantalon|cigarette|rentre|bouffant)$/.test(m)) t.coupe = m; else if (COU[m]) t.neck = COU[m]; else if (DOS[m]) t.back = DOS[m]; else if (/^(queue|chale)$/.test(m)) t.haut = m; else if (/^(attirail|outils)$/.test(m)) (t.plus = t.plus || []).push(m); else t.chauss = m; }
  G.habille = look => { marque(); const L = Object.assign({}, look); const a = L.age > 0 ? L.age : L.id ? G.AGES[L.id] : 0; if (a && a < 18) { L.age = a; L.gabarit = G.gabaritDe(a); L.taille = G.tailleDe(a); L.adulte = false; } const t = L.id && G.TENUES[L.id]; if (t) Object.assign(L, t); return L; };
})();
