/* LE POULS DES NATIONS · Terra Oeconomica — où l’on s’assoit exactement : mesuré sur la forme réelle de chaque siège (avancée depuis le centre, hauteur de l’assise),
   pour que les genoux plient au bord du coussin et que rien ne s’enfonce dedans. Fichier produit par l’outil sieges.py. */
(() => {
  const G = {
    '-0.03,0.54': 'aetheris/audience:banc1,banc2,banc3,banc4,banc5,banc6,banc7,banc8,banc13,banc14,banc16,banc17,banc18,banc19,banc20,banc21,banc22,banc23,banc24,banc29,banc31,banc32,bancG0,bancG1,bancD0,bancD1 cendre/monastere:banc3,banc4,banc5,banc6,banc7,banc8,banc11,banc12,banc13,banc14,banc15,banc16 chrono/agence:banc1,banc2,banc3,banc4 ideon/brevets:banc1,banc2,banc3,banc7,banc8,banc9,banc10,banc11,banc12,banc16,banc17,banc18 kinetik/emploi:banc1,banc2,banc8 kinetik/syndicat:banc1,banc2,banc3,banc4,banc5,banc6,banc10,banc11,banc12,banc13,banc14,banc15,banc16,banc17,banc18,banc22,banc23,banc24',
    '-0.03,0.7': 'chrono/usine:bureau1 kinetik/manufacture:bureau1 kinetik/residence:bureau1 lumina/institut:bureau1',
    '-0.05,0.31': 'lumina/ecole:eleve0,eleve1,eleve2,eleve3,eleve4,eleve6,eleve7,eleve8,eleve9,eleve10,eleve11',
    '-0.05,0.54': 'aetheris/audience:banc9,banc10,banc11,banc12,banc15,banc25,banc26,banc27,banc28,banc30,bancG2,bancD2 cendre/monastere:banc1,banc2,banc9,banc10 ideon/brevets:banc4,banc5,banc6,banc13,banc14,banc15 kinetik/emploi:banc3,banc4,banc5,banc6,banc7,banc9,banc10,banc11,banc12 kinetik/syndicat:banc7,banc8,banc9,banc19,banc20,banc21',
    '-0.15,0.39': 'lumina/dispensaire:attente,attente2',
    '0.02,0.4': 'chrono/logis:table0,table1,table2,table3 forge/foyer:table0,table1,table2,table3',
    '0.02,0.45': 'kinetik/prevision:siege1,siege2,siege3,siege4 port/capitainerie:siege1,siege2,siege3,siege4',
    '0.02,0.46': 'solyra/garde:chevet',
    '0.02,0.7': 'aetheris/banque:bureau1 aetheris/victor:bureau1 bourse/banque:bureau1 bourse/finances:bureau1 bourse/marches:bureau1,bureau2,bureau3,bureau4 cendre/commune:bureau1 chrono/bureau:bureau1 forge/plan:bureau1 ideon/bourse:bureau1,bureau2,bureau3,bureau4,bureau5,bureau6 ideon/fondation:bureau1 kinetik/prevision:bureau1 lumina/biblio:bureau1 lumina/ecole:bureau1 lumina/institut:bureau2,bureau3,bureau4,bureau5,bureau6,bureau7 port/agence:bureau1,bureau2,bureau3,bureau4 port/capitainerie:bureau1 solyra/climat:bureau1 solyra/direction:bureau1',
    '0.07,0.47': 'aetheris/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 bourse/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 bourse/finances:siege3,siege4,siege5,siege6 cendre/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 chrono/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 forge/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 forge/plan:siege3,siege4,siege5,siege6 ideon/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 kinetik/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 kinetik/residence:siege1,siege2 lumina/archives:siege1 lumina/biblio:siege1,siege2,siege3,siege4,siege5,siege6 lumina/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 port/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 solyra/cafe:siege5,siege6,siege7,siege8,siege9,siege10,siege11,siege12 solyra/conseil:siege1,siege2,siege3,siege4,siege5,siege6,siege7,siege8',
    '0.07,0.5': 'aetheris/cafe:siege1,siege2,siege3,siege4 bourse/cafe:siege1,siege2,siege3,siege4 cendre/cafe:siege1,siege2,siege3,siege4 chrono/cafe:siege1,siege2,siege3,siege4 forge/cafe:siege1,siege2,siege3,siege4 ideon/cafe:siege1,siege2,siege3,siege4 kinetik/cafe:siege1,siege2,siege3,siege4 lumina/cafe:siege1,siege2,siege3,siege4 port/cafe:siege1,siege2,siege3,siege4 solyra/cafe:siege1,siege2,siege3,siege4',
    '0.22,0.39': 'chrono/logis:canape forge/foyer:canape',
    '0.22,0.4': 'bourse/atelier:canape',
    '0.37,0.46': 'aetheris/victor:jeu1,jeu2',
    '0.41,0.49': 'solyra/garde:fauteuil',
    '0.47,0.45': 'chrono/usine:siege1 kinetik/manufacture:siege1 lumina/institut:siege1,siege2',
    '0.47,0.46': 'bourse/finances:siege1,siege2 cendre/commune:siege1 forge/plan:siege1,siege2 port/garage:siege1,siege2',
    '0.52,0.47': 'chrono/bureau:siege1,siege2 ideon/calque:siege1,siege2 ideon/fondation:siege1,siege2,siege3,siege4 kinetik/prevision:siege5,siege6 kinetik/residence:siege3,siege4 lumina/atelier:fauteuil lumina/biblio:siege7 port/capitainerie:siege5,siege6 solyra/climat:siege1,siege2 solyra/direction:siege1',
    '0.52,0.49': 'aetheris/banque:siege1,siege2,siege3,siege4'
  }, S = window.MVW.SIEGES = {};
  for (const v in G) { const [av, h] = v.split(',').map(Number); G[v].split(' ').forEach(q => { const [r, l] = q.split(':'); l.split(',').forEach(s => { S[r + ':' + s] = [av, h]; }); }); }
  /* corrige les emplacements d’une pièce */
  window.MVW.regle = (k, spots) => { for (const s in spots) { const c = S[k + ':' + s], m = spots[s]; if (!c || !m.sit || m.reg) continue; m.reg = 1; m.x += Math.sin(m.ry) * c[0]; m.z += Math.cos(m.ry) * c[0]; m.sit = c[1]; } return spots; };
})();
