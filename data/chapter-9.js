window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "9",
  "title": "Modèle OA/DA",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "C'est comme un marché :\n- l'offre (ce que les entreprises veulent produire) rencontre la demande (ce que les ménages et l'État veulent acheter) ;\n- le prix (ici l'inflation) s'ajuste jusqu'à ce que les deux soient égales.\n\nLa nouveauté : les entreprises fixent leurs prix à l'avance, sur la base de ce qu'elles prévoient. Si elles se trompent, l'économie s'écarte de son niveau structurel.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCe chapitre **assemble les deux côtés de l'économie** : l'**offre agrégée** (chapitre 8) et la **demande agrégée** (chapitre 7).\n\n#### Ce qu'on va faire\n1. Trouver l'**équilibre macroéconomique** : il se trouve à l'intersection de l'offre et de la demande dans le plan \\((Y,\\pi)\\).\n2. Voir ce qui se passe quand un **choc** (de demande, d'offre ou d'anticipations) perturbe cet équilibre.\n3. Étudier les **coûts de l'inflation** et le rôle de la **banque centrale** (crédibilité).",
  "short": "Ce chapitre assemble les deux côtés de l'économie :",
  "graph": null
 },
 {
  "id": "9.1",
  "title": "Équilibre macroéconomique",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCette section assemble l'offre (OACT, OALT) et la demande (DA) pour trouver l'**équilibre structurel** (long terme) et l'**équilibre conjoncturel** (court terme), puis explique pourquoi les **anticipations rationnelles** « disciplinent » le modèle.",
  "short": "Cette section assemble l'offre (OACT, OALT) et la demande (DA) pour trouver l'équilibre structurel (long terme) et l'équilibre conjoncturel (court terme), puis explique pourquoi les anticipations rationnelles « disciplinent » le modèle.",
  "graph": null
 },
 {
  "id": "9.1.1",
  "title": "Aperçu, rappel des résultats du modèle OA/DA",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un choc de demande, c'est comme une grosse commande imprévue.\n- À court terme, les entreprises produisent plus et embauchent (effet réel).\n- À long terme, une fois que tout le monde a ajusté ses prix et ses salaires, il ne reste que des prix plus élevés (effet nominal).",
  "graphs": [
   "oa_da"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "OACT ≠ OALT : salaires visqueux + erreurs d'anticipation.",
   "L'OACT se déplace quand les anticipations sont révisées.",
   "Choc de DA : effet réel + nominal à CT ; seulement nominal à LT."
  ],
  "explanation": "#### En une phrase\nÀ court terme, un choc de demande change la production et les prix ; à long terme, il ne change plus que les prix.\n\n#### Les trois idées à retenir\n1. **Salaires nominaux visqueux et erreurs d'anticipations : OACT \\(\\neq\\) OALT.**\n2. Après un choc exogène, il faut étudier **la dynamique d'ajustement du court terme au long terme**. Le **déplacement de l'OACT est gouverné par les révisions des prévisions / anticipations des agents** !\n3. ⇒ **Les chocs sur la DA ont un impact réel et nominal à court terme (CT) ; uniquement nominal à long terme (LT).**\n\n- « Réel » = sur les quantités (production, emploi).\n- « Nominal » = sur les prix (inflation).",
  "short": "À court terme, un choc de demande change la production et les prix ; à long terme, il ne change plus que les prix.",
  "graph": "oa_da"
 },
 {
  "id": "9.1.2",
  "title": "Structure du modèle OA/DA",
  "type": "point",
  "formulas": [
   {
    "title": "OACT (offre agrégée de court terme)",
    "tex": "\\begin{cases}P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\[2mm]W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\end{cases}\\;\\Longrightarrow\\;\\pi_t=\\pi^a_t+\\lambda\\cdot(Y^s_t-Y_n)\\qquad(\\text{OACT}_t)",
    "intuition": "En combinant PS et WS, on obtient une relation entre l'inflation réalisée πₜ et la production Yˢₜ. L'inflation attendue πᵃₜ est fixée en t−1 ; Yₙ est déterminé par les fondamentaux.",
    "read": "« PS et WS ensemble donnent : inflation = inflation prévue + λ fois l'output gap. »",
    "vars": [
     [
      "\\pi_t",
      "inflation qui se réalise"
     ],
     [
      "\\pi^a_t",
      "inflation anticipée (fixée en t−1)"
     ],
     [
      "\\lambda",
      "pente de l'OACT (λ > 0)"
     ],
     [
      "Y^s_t-Y_n",
      "output gap"
     ]
    ],
    "effects": [
     "↑ π^a_t ⇒ OACT se déplace vers le haut.",
     "↑ Y^s_t (au-dessus de Y_n) ⇒ ↑ π_t (déplacement le long de l'OACT).",
     "↑ λ ⇒ OACT plus pentue."
    ],
    "example": "π^a = 2 %, λ = 0,5, Y^s_t − Y_n = +2 ⇒ π_t = 2 + 0,5 × 2 = 3 %."
   },
   {
    "title": "OALT (offre agrégée de long terme)",
    "tex": "\\frac{1}{1+m}\\cdot A\\,F'_L(N_n,K)=\\omega^*\\;\\;(\\text{WS-PS})\\;\\Longrightarrow\\;Y_n=A\\,F(N_n,K)\\qquad(\\text{OALT})",
    "intuition": "Sans erreur de prévision, WS-PS fixe l'emploi Nₙ, donc le PIB Yₙ. Ni les prix ni l'inflation n'interviennent : l'OALT est une droite verticale dans le plan (Y, π).",
    "read": "« WS-PS sans erreur de prévision donne Nₙ, puis Yₙ = A F(Nₙ, K). »",
    "vars": [
     [
      "N_n",
      "emploi structurel"
     ],
     [
      "Y_n",
      "PIB structurel"
     ]
    ],
    "effects": [
     "↑ ω* ou ↑ m ⇒ ↓ N_n ⇒ ↓ Y_n.",
     "↑ A ⇒ ↑ N_n ⇒ ↑ Y_n."
    ],
    "example": "Voir le chapitre 8 : N_n = 94, Y_n = A F(94, K)."
   },
   {
    "title": "Règle monétaire (taux réel de long terme)",
    "tex": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)",
    "intuition": "Le taux réel qui compte pour les ménages et les entreprises est le taux directeur plus la prime, moins l'inflation attendue. La banque centrale le fait dépendre de l'inflation : plus l'inflation dépasse la cible, plus elle fait monter le taux réel.",
    "read": "« Le taux réel de long terme est le taux directeur + la prime − l'inflation attendue ; la BC le fixe à r* + θ(π − π*). »",
    "vars": [
     [
      "i^*",
      "taux directeur"
     ],
     [
      "\\Delta",
      "prime (écart entre taux de long terme et taux directeur)"
     ],
     [
      "\\pi^a_{LT}",
      "inflation anticipée de long terme"
     ],
     [
      "r^*",
      "cible de taux réel de long terme"
     ],
     [
      "\\theta",
      "réactivité de la BC à l'écart d'inflation"
     ],
     [
      "\\pi^*",
      "cible d'inflation"
     ]
    ],
    "effects": [
     "↑ π_t ⇒ ↑ r_LT (la BC resserre).",
     "↑ θ ⇒ la BC réagit plus fort à un même écart d'inflation."
    ],
    "example": "r* = 2 %, θ = 0,5, π* = 2 % : si π_t = 4 %, r_LT = 2 + 0,5 × 2 = 3 %."
   },
   {
    "title": "DA : équation IS-RM",
    "tex": "Y^d_t=C\\Big(\\underset{(+)}{Y^d_t-T},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+I\\Big(\\underset{(+)}{Y^d_t},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+G\\;\\Longrightarrow\\;Y^d_t=DA(\\underset{(-)}{\\pi_t})",
    "intuition": "On met la règle monétaire dans la relation IS : la demande dépend de l'inflation (à travers le taux réel). Le résultat est la courbe DA, décroissante.",
    "read": "« La demande égale C + I + G, avec un taux réel qui dépend de l'inflation ; cela donne une DA décroissante. »",
    "vars": [
     [
      "Y^d_t",
      "demande agrégée"
     ],
     [
      "C(\\cdot),\\;I(\\cdot)",
      "consommation et investissement"
     ],
     [
      "G,\\;T",
      "dépenses publiques et taxes"
     ],
     [
      "DA(\\pi_t)",
      "relation décroissante"
     ]
    ],
    "effects": [
     "↑ π_t ⇒ ↑ r_LT ⇒ ↓ I, ↓ C ⇒ ↓ Y^d.",
     "↑ G ou ↓ T ou ↓ r* ou ↑ π* ⇒ DA se déplace vers la droite."
    ],
    "example": "avec θ = 0,5 : π passe de 2 % à 6 % ⇒ r_LT passe de 2 % à 4 % ⇒ I baisse ⇒ Y^d baisse."
   },
   {
    "title": "Contrainte budgétaire de l'État",
    "tex": "G-T=\\frac{M}{P}+\\frac{Dette}{P}",
    "intuition": "Le déficit de l'État (dépenses moins impôts) est financé soit en créant de la monnaie, soit en émettant de la dette.",
    "read": "« Le déficit public est financé par de la monnaie ou par de la dette. »",
    "vars": [
     [
      "G-T",
      "déficit public"
     ],
     [
      "M/P",
      "monnaie réelle"
     ],
     [
      "Dette/P",
      "dette publique réelle"
     ]
    ],
    "effects": [
     "↑ (G − T) ⇒ ↑ M/P et/ou ↑ Dette/P."
    ],
    "example": "déficit de 5 : financé par 2 de monnaie et 3 de dette."
   },
   {
    "title": "Équilibre macroéconomique",
    "tex": "Y^s_t=Y^d_t",
    "intuition": "Le niveau d'inflation endogène πₜ s'ajuste pour que l'offre (OACT) soit égale à la demande (DA).",
    "read": "« L'offre égale la demande. »",
    "vars": [
     [
      "Y^s_t",
      "offre agrégée"
     ],
     [
      "Y^d_t",
      "demande agrégée"
     ]
    ],
    "effects": [
     "Un choc de DA ou d'OA déplace la courbe correspondante, donc πₜ et Yₜ."
    ],
    "example": "DA(π) = OACT(π) ⇒ on résout pour π (voir 9.1.3)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- L'OACT, c'est « combien les entreprises veulent produire pour chaque niveau d'inflation ».\n- La DA, c'est « combien les clients veulent acheter pour chaque niveau d'inflation ».\n\nQuand les deux sont égales, on a l'équilibre.",
  "graphs": [
   "oada_struct"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "OACT : πₜ = πᵃₜ + λ(Yˢₜ − Yₙ). OALT : (1/(1+m)) A F′_L(Nₙ,K) = ω* ⇒ Yₙ = A F(Nₙ,K).",
   "RM : r_LT = r* + θ(πₜ − π*). DA : Yᵈₜ = DA(πₜ) (−).",
   "Équilibre : Yˢₜ = Yᵈₜ ; contrainte budgétaire G − T = M/P + Dette/P."
  ],
  "explanation": "#### En une phrase\nLe modèle a quatre pièces : l'OACT, l'OALT, la DA, et l'équilibre où offre = demande.\n\n#### Les facteurs de production\n**Offre de facteurs de production :**\n- le **capital \\(K\\)** est, par hypothèse simplificatrice, **utilisé à pleine capacité** ;\n- il y a **\\(L\\) actifs**.\n\n#### Pièce 1 : l'OACT (offre de court terme)\n**OACT\\(_t\\) :** les rigidités réelles [WS] et la prise de marge [PS] déterminent le niveau d'emploi \\(N_t\\), donc la production. Les anticipations des marchés \\(\\pi^a_t\\) sont **fixées dans le passé (en \\(t-1\\))** par les prévisionnistes.\n\\[\\pi_t=\\pi^a_t+\\lambda\\cdot(Y^s_t-Y_n)\\]\n\n#### Pièce 2 : l'OALT (offre de long terme)\n**OALT :** le niveau structurel de l'emploi \\(N_n\\) et du PIB \\(Y_n\\) apparaissent **en l'absence d'erreur d'anticipation** : \\(\\pi_t=\\pi^a_t\\) et \\(P_t=P^a_t\\).\n- **L'OALT ne dépend ni des prix, ni de l'inflation !** Elle est **verticale** dans le plan \\((Y,\\pi)\\).\n\n#### Pièce 3 : la DA (demande)\n**DA :** IS/LM avec **Règle Monétaire (RM)** détermine implicitement le niveau de demande \\(Y^d_t\\) :\n- **Taux directeur** : \\(r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\) (taux réel de long terme).\n- **Règle monétaire (RM)** : \\(r_{LT}=r^*+\\theta(\\pi_t-\\pi^*)\\), où :\n  - \\(r^*\\) = **cible de taux (réel) de long terme** ;\n  - \\(\\pi^*\\) = **cible d'inflation de la BC**.\n\n**Rappel :** si \\(\\pi_t\\uparrow\\) :\n1. la BC augmente \\(i^*\\) ;\n2. \\(r_{LT}\\) augmente ;\n3. **les investissements diminuent, la consommation baisse, la demande se contracte, \\(Y^d_t\\downarrow\\)**.\n\n#### Pièce 4 : l'équilibre\nL'inflation \\(\\pi_t\\) s'ajuste pour que l'offre soit égale à la demande : \\(Y^s_t=Y^d_t\\).\n\nEn plus, l'État doit financer son déficit : \\(G-T=\\dfrac{M}{P}+\\dfrac{Dette}{P}\\).\n\n> **Imagine deux personnes qui se mettent d'accord sur un prix.** Le vendeur (l'offre) et l'acheteur (la demande) discutent ; le « prix » qui les met d'accord, ici, c'est l'inflation.",
  "short": "Le modèle a quatre pièces : l'OACT, l'OALT, la DA, et l'équilibre où offre = demande.",
  "graph": "oada_struct"
 },
 {
  "id": "9.1.3",
  "title": "Résolution algébrique",
  "type": "point",
  "formulas": [
   {
    "title": "Équilibre structurel (les 3 étapes)",
    "tex": "\\underbrace{\\tfrac{1}{1+m}A\\,F'_L(N_n,K)=\\omega^*}_{1.\\ N_n}\\;\\Longrightarrow\\;\\underbrace{Y_n=A\\,F(N_n,K)}_{2.\\ Y_n}\\;\\Longrightarrow\\;\\underbrace{DA(\\pi_n)=Y_n}_{3.\\ \\pi_n}",
    "intuition": "Trois étapes dans l'ordre : (1) l'emploi structurel, (2) le PIB structurel, (3) l'inflation structurelle qui rend la demande égale à ce PIB.",
    "read": "« 1. WS-PS donne Nₙ ; 2. la production donne Yₙ ; 3. DA(πₙ) = Yₙ donne πₙ. »",
    "vars": [
     [
      "N_n,\\;Y_n,\\;\\pi_n",
      "emploi, PIB et inflation structurels"
     ]
    ],
    "effects": [
     "↑ G (DA → droite) ⇒ ↑ π_n, Y_n inchangé.",
     "↑ A ⇒ ↑ N_n, ↑ Y_n, ↓ π_n (à DA donnée)."
    ],
    "example": "Y_n = 100 et DA(π) = 100 − 3(π − 2) ⇒ DA(π_n) = 100 ⇒ π_n = 2 %."
   },
   {
    "title": "Équilibre conjoncturel : point fixe de π_t",
    "tex": "\\pi_t=\\bar\\pi+\\lambda\\cdot\\Big(\\underbrace{DA(\\underset{(-)}{\\pi_t})}_{=\\,Y^s_t}-Y_n\\Big),\\qquad\\pi^a_t=\\bar\\pi",
    "intuition": "On remplace la production Yˢₜ par la demande DA(πₜ) dans l'OACT : πₜ apparaît des deux côtés de l'équation. On en cherche la valeur qui vérifie l'égalité (un point fixe).",
    "read": "« L'inflation égale l'inflation prévue + λ fois (demande − PIB structurel). »",
    "vars": [
     [
      "\\bar\\pi",
      "inflation anticipée (donnée)"
     ],
     [
      "DA(\\pi_t)",
      "demande, égale à l'offre à l'équilibre"
     ],
     [
      "Y_n",
      "PIB structurel (donné par WS-PS)"
     ]
    ],
    "effects": [
     "↑ π̄ (anticipations plus élevées) ⇒ ↑ π_t mais ↓ Y_t (on remonte la DA vers la gauche).",
     "↓ π̄ ⇒ ↓ π_t mais ↑ Y_t."
    ],
    "example": "DA(π) = 100 − 3(π − 2), Y_n = 100, λ = 0,25, π̄ = 3 : π = 3 + 0,25 (100 − 3(π−2) − 100) = 3 − 0,75 (π − 2) ⇒ 1,75 π = 3 + 1,5 = 4,5 ⇒ π ≈ 2,57 % ; Y = 100 − 3 × 0,57 ≈ 98,3 < Y_n."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Les prévisionnistes annoncent 3 % d'inflation alors que l'économie « normale » aurait 2 %.\n1. Les syndicats négocient des salaires en conséquence.\n2. Les prix suivent.\n3. La banque centrale resserre ses taux face à cette inflation.\n4. La demande baisse : la production passe en dessous de la normale.\n\nSe tromper en prévoyant trop d'inflation a un coût réel.",
  "graphs": [
   "oada_struct",
   "oada_cyc"
  ],
  "figs": [
   {
    "src": "img/c9-equilibre-structurel-conjoncturel.jpg",
    "caption": "Équilibre structurel et équilibre conjoncturel",
    "note": "À gauche : WS-PS donne Nₙ, puis Yₙ, puis E_LT = OALT ∩ DA.\n\nÀ droite : avec πᵃₜ = π̄ (fixé dans le passé), E_CT = OACTₜ ∩ DA.\n\nIci, les agents ont annoncé trop d'inflation, donc Yₜ < Yₙ."
   }
  ],
  "proofs": [],
  "remember": [
   "Structurel : Nₙ (WS-PS) ⇒ Yₙ = A F(Nₙ, K) ⇒ πₙ tel que DA(πₙ) = Yₙ.",
   "Conjoncturel : πᵃₜ = π̄ donné ; πₜ = π̄ + λ (DA(πₜ) − Yₙ) (point fixe).",
   "On doit connaître le structurel pour calculer le conjoncturel."
  ],
  "explanation": "#### En une phrase\nOn calcule d'abord le long terme (structurel), puis le court terme (conjoncturel), qui n'est qu'un écart par rapport au long terme.\n\n#### Étape A : l'équilibre structurel (long terme)\n**Équilibre structurel.** On résout d'abord l'équilibre structurel : **vecteur de variables endogènes \\(\\{Y_n,N_n,\\pi_n\\}\\)**.\n1. On commence par le **marché du travail** (WS-PS)\\(_{LT}\\) pour trouver l'emploi structurel.\n2. On l'**injecte dans la fonction de production** pour obtenir le PIB structurel.\n3. On **croise avec la demande** dans l'équilibre macroéconomique (EM) pour obtenir l'**inflation structurelle**.\n\n#### Étape B : l'équilibre conjoncturel (court terme)\n**Équilibre conjoncturel.** On résout ensuite l'équilibre conjoncturel : **vecteur de variables endogènes \\(\\{Y^s_t,Y^d_t,\\pi_t\\}\\)** (ceux qu'on observe dans les données). La procédure est simple :\n- on part d'un niveau d'anticipation \\(\\pi^a_t=\\bar\\pi\\), **exogène** (déterminé dans le passé par les prévisionnistes) ;\n- **l'inflation s'ajuste pour que \\(Y^s_t=Y^d_t\\)** ;\n- on met l'OACT\\(_t\\) et la DA dans l'EM : **l'inflation d'équilibre se trouve comme un point fixe** de l'équation\n\\[\\pi_t=\\bar\\pi+\\lambda\\cdot\\big(DA(\\pi_t)-Y_n\\big)\\]\n\n(« Point fixe » : \\(\\pi_t\\) apparaît des deux côtés ; on cherche la valeur qui rend l'égalité vraie.)\n\n- On résout donc **par blocs** : d'abord le bloc structurel, ensuite le bloc conjoncturel.\n- Cette équation n'a pas toujours une solution qu'on peut écrire à la main. Dans ce cas, un ordinateur cherche la réponse (**simulation numérique**). Dans les exercices du cours, c'est **toujours faisable à la main**.\n- C'est aussi pour cela que la **résolution graphique** est si utile.\n\n#### Pourquoi il faut d'abord le structurel\n- Regardons l'**OACT donnée par** \\(\\pi_t=\\pi^a_t+\\lambda(Y^s_t-Y_n)\\) :\n  - \\(\\pi^a_t\\) est **fixé en \\(t-1\\)** ;\n  - \\(Y_n\\) est **déterminé par le structurel (WS-PS)** ;\n  - \\(Y^s_t\\) est l'offre.\n- **On doit donc connaître le structurel pour calculer le conjoncturel !** (Conjoncturel = déviation par rapport au structurel.)\n\n#### La résolution graphique, pas à pas\n**Résolution graphique** (numéros des étapes du cours) :\n1. Dans le marché du travail, WS-PS donne \\(N_n\\).\n2. On en déduit \\(Y_n\\) (OALT verticale).\n3. On trace l'OALT, puis 4. la DA : leur intersection est l'**équilibre structurel \\(E_{LT}\\)** (inflation structurelle \\(\\pi_n\\)).\n5. Pour le conjoncturel : on fixe \\(\\pi^a_t=\\bar\\pi\\) (« fixé dans le passé ») ; 6. on trace l'OACT\\(_t\\), qui passe par \\((Y_n,\\bar\\pi)\\) ; 7. et 8. l'équilibre conjoncturel \\(E_{CT}\\) est à l'intersection de l'OACT\\(_t\\) et de la DA ; 9. on y lit \\(\\pi_t\\) et \\(Y_t\\).\n\n- Sur l'exemple du cours, les agents « se sont trompés : ils ont annoncé trop d'inflation » (\\(\\bar\\pi>\\pi_n\\)) ⇒ **\\(Y_t<Y_n\\)**.",
  "short": "On calcule d'abord le long terme (structurel), puis le court terme (conjoncturel), qui n'est qu'un écart par rapport au long terme.",
  "graph": "oada_struct"
 },
 {
  "id": "9.1.4",
  "title": "L'équilibre à anticipations rationnelles",
  "type": "point",
  "formulas": [
   {
    "title": "Modèle de prévision (anticipations rationnelles)",
    "tex": "DA(\\bar\\pi)=Y_n\\qquad\\Longleftrightarrow\\qquad DA(\\pi_t)=Y_n+\\frac{1}{\\lambda}\\,(\\pi_t-\\pi^a_t)\\ \\text{ avec }\\pi_t=\\pi^a_t=\\bar\\pi",
    "intuition": "Les prévisionnistes rationnels annoncent l'inflation qui rend la demande égale au PIB structurel. Graphiquement : l'intersection entre la DA et la verticale en Yₙ. C'est la seule prévision qui ne sera pas démentie.",
    "read": "« La bonne prévision π̄ est celle pour laquelle la demande égale le PIB structurel. »",
    "vars": [
     [
      "\\bar\\pi",
      "inflation annoncée (unique prophétie auto-réalisatrice)"
     ],
     [
      "DA(\\cdot)",
      "demande agrégée"
     ],
     [
      "Y_n",
      "PIB structurel"
     ],
     [
      "\\lambda",
      "pente de l'OACT"
     ]
    ],
    "effects": [
     "↑ G (DA → droite) ⇒ ↑ π̄ (prévision plus élevée).",
     "↑ Y_n (offre) ⇒ ↓ π̄."
    ],
    "example": "DA(π) = 100 − 3 (π − 2) et Y_n = 100 ⇒ DA(π̄) = 100 ⇒ π̄ = 2 %. Si G augmente et que DA(π) = 103 − 3 (π − 2) : π̄ = 3 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un prévisionniste rationnel raisonne ainsi :\n1. « À l'équilibre, offre = demande. »\n2. « Pour que mon annonce ne soit pas démentie, je dois annoncer l'inflation pour laquelle la demande est exactement égale au PIB structurel. »\n\nS'il annonce autre chose, il sera surpris par la réalité.",
  "graphs": [
   "oada_cyc",
   "ear_model"
  ],
  "figs": [
   {
    "src": "img/c9-anticipations-deux-equilibres.jpg",
    "caption": "Deux niveaux d'anticipations, deux équilibres",
    "note": "OACT ancrée sur π̄₁ ou π̄₂ : E₁ ≠ E₂.\n\nDans les deux cas πᵃₜ > πₜ (erreur d'anticipation) et Yₜ < Yₙ."
   },
   {
    "src": "img/c9-anticipations-rationnelles.jpg",
    "caption": "Équilibre à anticipation rationnelle",
    "note": "Si πᵃₜ = π̄ = πₜ, on est à l'intersection OACT ∩ DA qui est aussi sur la verticale Yₙ : Yₜ = Yₙ."
   }
  ],
  "proofs": [
   {
    "title": "Démonstration : le modèle de prévision DA(π̄) = Yₙ",
    "steps": [
     {
      "text": "À l'équilibre, l'offre (OACT) est égale à la demande : on remplace Yˢₜ par DA(πₜ) dans l'OACT.",
      "tex": "\\pi_t=\\pi^a_t+\\lambda\\,(DA(\\pi_t)-Y_n)"
     },
     {
      "text": "On isole DA(πₜ) :",
      "tex": "DA(\\pi_t)=Y_n+\\frac{1}{\\lambda}\\,(\\pi_t-\\pi^a_t)"
     },
     {
      "text": "Ne pas faire d'erreur de prédiction signifie πᵃₜ = π̄ = πₜ : le terme entre parenthèses est nul.",
      "tex": "\\pi_t-\\pi^a_t=0"
     },
     {
      "text": "On obtient le modèle de prévision (indépendant de λ !) :",
      "tex": "DA(\\bar\\pi)=Y_n\\;\\Longleftrightarrow\\;DA(\\pi_t)=Y_n\\;\\Longleftrightarrow\\;DA(\\pi^a_t)=Y_n"
     }
    ]
   }
  ],
  "remember": [
   "Anticipation rationnelle : DA(π̄) = Yₙ ⇒ π̄ unique, auto-réalisatrice (πₜ = π̄ = πᵃₜ).",
   "Yₙ = seul niveau de PIB compatible avec les anticipations rationnelles.",
   "Erreur d'anticipation seulement si choc (de DA ou d'offre) non anticipé en t−1."
  ],
  "explanation": "#### En une phrase\nIl existe **une seule** prévision qui se réalise exactement : celle où la demande est égale au PIB structurel. C'est l'**équilibre à anticipation rationnelle**.\n\n#### Le problème : tout dépend des prévisions\n**Nécessité de discipliner les anticipations.** Selon ce que les prévisionnistes annoncent en \\(t-1\\), l'équilibre en \\(t\\) ne sera pas le même : à chaque niveau d'anticipation (\\(\\bar\\pi_1\\) ou \\(\\bar\\pi_2\\)) correspond un **équilibre conjoncturel différent** !\n- **Tout peut-il arriver ? Le modèle est-il donc incapable de faire des prédictions claires ?** Non ! Il faut comprendre et « **discipliner** » la façon dont les marchés forment leurs anticipations.\n- Dans la figure du cours : si \\(\\pi^a_t=\\bar\\pi_1\\) (avec \\(\\pi_t<\\pi^a_t\\)) ou \\(\\pi^a_t=\\bar\\pi_2\\) (avec \\(\\bar\\pi_2>\\bar\\pi_1\\)), les agents « se sont trompés » dans les deux cas : \\(E_1\\neq E_2\\) ou \\(\\bar\\pi_{1}\\neq\\bar\\pi_2\\) !\n- **Rappel :** \\(\\pi_t=\\pi^a_t+\\lambda(Y^s_t-Y_n)\\) (OACT).\n\n#### La prévision comme prophétie auto-réalisatrice\n**La prédiction comme une prophétie auto-réalisatrice.** *Prévision et ancrage :*\n- les prévisionnistes annoncent \\(\\pi^a_t=\\bar\\pi\\) ;\n- ⇒ **ancrage de l'OACT\\(_t\\)** (l'OACT s'accroche à cette valeur) ;\n- ⇒ \\(\\{\\pi_t\\}=OACT_t\\cap DA\\) : l'inflation qui se réalisera est l'intersection entre l'OACT et la DA.\n\nQuelques remarques :\n- Les agents rationnels (un statisticien, un conjoncturiste) veulent être le plus précis possible et ne pas se tromper ! (Cela pose la question de la **manipulation des anticipations** pour atteindre un certain PIB ou une certaine inflation — exemple cité dans le cours : un dirigeant politique (Trump) qui annonce de fausses informations pour réaliser ses objectifs — et de la **perte de crédibilité** des prévisions.)\n- **À l'équilibre, a-t-on \\(\\{\\pi_t\\}=\\bar\\pi=\\pi^a_t\\) ?** Si oui, \\(\\bar\\pi\\) est un **point fixe du processus d'ancrage des anticipations**. On parle de **prophétie auto-réalisatrice** : « j'ai annoncé \\(\\bar\\pi=3\\,\\%\\), l'OACT s'est basée dessus, et au final on observe \\(\\pi_t=\\bar\\pi\\) ! » ⇒ auto-réalisatrice !\n- **Dans la figure précédente, aucun des équilibres n'est auto-réalisateur** (il y a des erreurs).\n- On peut montrer qu'**il existe un et un seul équilibre auto-réalisateur \\(\\bar\\pi\\)** ⇒ on le nomme **équilibre à anticipation rationnelle**. En effet, des prévisionnistes rationnels et parfaitement informés annonceront \\(\\pi^a_t=\\bar\\pi\\) pour être sûrs de ne pas se tromper.\n\n> **Imagine une météo qui ferait la pluie.** Si annoncer « pluie » faisait vraiment pleuvoir, le bon météorologue chercherait l'unique annonce qui se vérifie à coup sûr.\n\n#### Comment les prévisionnistes rationnels trouvent cette valeur\n**Détermination de l'équilibre à anticipation rationnelle.** Enjeu : trouver **le modèle utilisé par les prévisionnistes en \\(t-1\\)** pour annoncer une prévision \\(\\bar\\pi\\) telle que \\(\\pi^a_t=\\bar\\pi=\\pi_t\\).\n\n**Modèle prédictif de l'inflation utilisé par des prévisionnistes rationnels :** ils font tourner leur modèle en \\((t-1)\\). **Être rationnel, c'est comprendre le fonctionnement de la macroéconomie** : ils savent donc qu'en \\(t\\), à l'équilibre (uniquement), on aura DA = OACT.\n\nLe calcul (voir la démonstration) donne une règle très simple :\n\\[DA(\\bar\\pi)=Y_n\\]\n\n- Cette relation est le **modèle prédictif utilisé par des prévisionnistes rationnels en \\((t-1)\\)**.\n- Elle détermine l'**unique niveau d'inflation anticipée auto-réalisatrice \\(\\bar\\pi\\)**.\n- **Graphiquement, c'est l'inflation au point d'intersection entre \\(Y_n\\) et DA**.\n- Il y aura donc **erreur d'anticipation** seulement si les prévisionnistes se trompent en \\((t-1)\\) sur les fondamentaux de DA ou de \\(Y_n\\) en \\(t\\) : des « **chocs** » d'offre ou de demande en \\(t\\) qui n'ont pas été anticipés en \\(t-1\\).\n\n!> **Le PIB structurel \\(Y_n\\) est le seul niveau d'output compatible avec les anticipations rationnelles.**",
  "short": "Il existe une seule prévision qui se réalise exactement :",
  "graph": "oada_cyc"
 },
 {
  "id": "9.1.5",
  "title": "Le modèle de prévision des prévisionnistes rationnels",
  "type": "point",
  "formulas": [
   {
    "title": "Modèle de prévision de l’inflation (utilisé en t−1)",
    "tex": "DA^a_t(\\pi^a_t)=Y^a_n",
    "intuition": "On cherche l’inflation pour laquelle la demande tombe pile sur ce que l’économie sait produire normalement. C’est la seule annonce qui ne sera pas démentie.",
    "read": "« La demande agrégée prévue, calculée à l’inflation prévue, égale le PIB structurel prévu. »",
    "vars": [
     [
      "DA^a_t(\\cdot)",
      "courbe de demande agrégée prévue pour l’année t"
     ],
     [
      "\\pi^a_t",
      "inflation prévue (annoncée en t−1)"
     ],
     [
      "Y^a_n",
      "PIB structurel prévu pour l’année t"
     ]
    ],
    "effects": [
     "Demande prévue plus forte (DA^a vers la droite) ⇒ ↑ π^a.",
     "PIB structurel prévu plus grand (↑ Y^a_n) ⇒ ↓ π^a."
    ],
    "example": "DA^a : Y = 108 − 2π et Y^a_n = 100 ⇒ π^a = (108 − 100)/2 = 4 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le prévisionniste pense que l'an prochain :\n- la demande sera \\(DA^a : Y=108-2\\pi\\) ;\n- le PIB structurel sera \\(Y^a_n=100\\).\n\nIl résout \\(108-2\\pi^a=100\\), donc **\\(\\pi^a=4\\,\\%\\)**. C'est son annonce.",
  "graphs": [
   "ear_model"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Pourquoi la prévision juste vérifie DA(π̄) = Yₙ",
    "steps": [
     {
      "text": "À l’équilibre de l’année t, la demande est égale à l’offre de court terme. On écrit l’OACT « à l’envers » (Y en fonction de π).",
      "tex": "DA_t(\\pi_t)=Y_n+\\dfrac{1}{\\lambda}\\,(\\pi_t-\\bar\\pi)"
     },
     {
      "text": "Ne pas se tromper veut dire que l’inflation réalisée est l’inflation annoncée.",
      "tex": "\\pi_t=\\pi^a_t=\\bar\\pi"
     },
     {
      "text": "On remplace : la parenthèse devient nulle.",
      "tex": "DA_t(\\bar\\pi)=Y_n+\\dfrac{1}{\\lambda}\\times 0"
     },
     {
      "text": "Il reste la règle du prévisionniste.",
      "tex": "DA_t(\\bar\\pi)=Y_n"
     }
    ]
   }
  ],
  "remember": [
   "En t−1, les prévisionnistes rationnels résolvent DA^a_t(π^a_t) = Y^a_n.",
   "La prévision fixe la position de l’OACT_t.",
   "Erreur seulement si DA ou Yₙ ne sont pas ceux qu’on avait prévus (choc non anticipé)."
  ],
  "explanation": "#### En une phrase\nUn an à l'avance, les prévisionnistes cherchent l'inflation pour laquelle **la demande prévue est égale au PIB structurel prévu** : c'est leur annonce.\n\n#### Qui fait quoi, et quand ?\n1. **En \\(t-1\\)** : les prévisionnistes font tourner leur modèle et annoncent \\(\\pi^a_t=\\bar\\pi\\).\n2. Les syndicats et les patrons négocient les salaires avec ce chiffre en tête : l'**OACT\\(_t\\) s'accroche** (« s'ancre ») à \\(\\bar\\pi\\).\n3. **En \\(t\\)** : la vraie demande et la vraie offre se rencontrent, et on découvre \\(\\pi_t\\).\n\n#### Le raisonnement du prévisionniste\nÊtre **rationnel**, c'est comprendre comment marche l'économie. Il se dit :\n- « L'an prochain, l'équilibre vérifiera DA = OACT. »\n- « Je ne veux pas me tromper : je veux \\(\\pi_t=\\pi^a_t=\\bar\\pi\\). »\n- « Dans ce cas, l'écart \\(\\pi_t-\\bar\\pi\\) vaut zéro, donc la demande doit être égale au PIB structurel. »\n\nD'où sa règle :\n\\[DA^a_t(\\pi^a_t)=Y^a_n\\]\n\nLes petits « \\(a\\) » veulent dire **anticipé** (prévu en \\(t-1\\)).\n\n**Graphiquement :** c'est l'inflation au point où se croisent la verticale \\(Y^a_n\\) et la courbe \\(DA^a_t\\).\n\n#### Quand se trompe-t-il ?\nIl y a une **erreur d'anticipation** seulement s'il se trompe, en \\(t-1\\), sur ce que seront en \\(t\\) :\n- les **fondamentaux de la demande** (la courbe DA) ;\n- ou les **fondamentaux de l'offre** (\\(Y_n\\)).\n\nAutrement dit : quand arrive un **choc que personne n'avait vu venir**.\n\n> **Imagine un boulanger qui prépare sa pâte la veille.** Il calcule combien de clients viendront demain. Si son calcul est juste, tout le pain est vendu. S'il y a un marathon devant sa boutique et qu'il ne le savait pas, sa prévision tombe à côté. Il n'est pas bête : il lui manquait une information.\n\n!> Le PIB structurel est le **seul** niveau de demande compatible avec les anticipations rationnelles.",
  "short": "Un an à l'avance, les prévisionnistes cherchent l'inflation pour laquelle la demande prévue est égale au PIB structurel prévu : c'est leur annonce.",
  "graph": "ear_model"
 },
 {
  "id": "9.1.6",
  "title": "Information parfaite : la prévision se réalise",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "On reprend \\(DA:Y=108-2\\pi\\), \\(Y_n=100\\) et l'annonce \\(\\pi^a=4\\,\\%\\), avec \\(\\lambda=0{,}5\\).\n\n1. OACT : \\(\\pi=4+0{,}5\\,(Y-100)\\).\n2. On remplace \\(Y\\) par \\(108-2\\pi\\) : \\(\\pi=4+0{,}5\\,(8-2\\pi)=8-\\pi\\).\n3. Donc \\(2\\pi=8\\), soit \\(\\pi=4\\,\\%\\) et \\(Y=100\\).\n\nLa prévision était juste.",
  "graphs": [
   "ear_model"
  ],
  "figs": [
   {
    "src": "img/c9-ear-parfaite.jpg",
    "caption": "EAR en information parfaite",
    "note": "À gauche (en t−1) : la prévision π^a est à l’intersection de DA^a et de OALT^a.\n\nÀ droite (en t) : l’OACT passe par π^a, la vraie DA est celle prévue. L’équilibre E_t tombe pile sur Yₙ."
   }
  ],
  "proofs": [],
  "remember": [
   "Information parfaite : πₜ = π^a et Yₜ = Yₙ. L’erreur de prévision est nulle."
  ],
  "explanation": "#### En une phrase\nSi les prévisionnistes connaissent bien la demande et l'offre de l'année suivante, **leur prévision se réalise exactement** et le PIB est à son niveau structurel.\n\n#### Les deux photos\n**(1) En \\(t-1\\), la prévision.** On trace la demande prévue \\(DA^a_t\\) et la verticale \\(OALT^a\\). Elles se croisent à la hauteur \\(\\pi^a_t\\). Cette prévision **fixe la position de l'OACT\\(_t\\)**.\n\n**(2) En \\(t\\), la réalité.** On trace la vraie demande \\(DA_t\\) et l'OACT\\(_t\\). Ici, tout est comme prévu :\n- \\(DA_t=DA^a_t\\) (la demande est celle qu'on attendait) ;\n- \\(Y_n=Y^a_n\\) (la capacité de production aussi).\n\nRésultat :\n\\[\\pi_t=\\pi^a_t\\qquad\\text{et}\\qquad Y_t=Y_n\\]\n\n!> **En information parfaite, l'erreur de prévision est nulle et le PIB est égal au PIB structurel.** Pas de chômage « en trop », pas de surchauffe.\n\n> **Imagine un rendez-vous.** Tu as bien noté l'heure et le lieu, ton ami aussi. Vous arrivez au même endroit, au même moment. Rien à corriger.",
  "short": "Si les prévisionnistes connaissent bien la demande et l'offre de l'année suivante, leur prévision se réalise exactement et le PIB est à son niveau structurel.",
  "graph": "ear_model"
 },
 {
  "id": "9.1.7",
  "title": "Information imparfaite : la demande surprend",
  "type": "point",
  "formulas": [
   {
    "title": "Erreur de prévision",
    "tex": "\\pi_t-\\pi^a_t=\\lambda\\,(Y_t-Y_n)",
    "intuition": "C’est l’OACT, lue autrement : l’erreur sur l’inflation est proportionnelle à l’écart entre le PIB et son niveau normal.",
    "read": "« L’inflation réalisée moins l’inflation prévue égale lambda fois l’output gap. »",
    "vars": [
     [
      "\\pi_t-\\pi^a_t",
      "erreur de prévision (inflation surprise)"
     ],
     [
      "\\lambda",
      "pente de l’OACT"
     ],
     [
      "Y_t-Y_n",
      "output gap"
     ]
    ],
    "effects": [
     "DA plus forte que prévu ⇒ Y_t > Y_n ⇒ erreur positive.",
     "DA plus faible que prévu ⇒ Y_t < Y_n ⇒ erreur négative.",
     "↑ λ ⇒ une même surprise fait plus d’inflation et moins de production."
    ],
    "example": "λ = 0,5 et un output gap de +2 ⇒ l’inflation dépasse la prévision de 1 point."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Annonce : \\(\\pi^a=4\\,\\%\\), \\(Y_n=100\\), \\(\\lambda=0{,}5\\). Mais la vraie demande est \\(Y=112-2\\pi\\) (au lieu de \\(108-2\\pi\\)).\n\n1. \\(\\pi=4+0{,}5\\,(112-2\\pi-100)=10-\\pi\\).\n2. Donc \\(\\pi_t=5\\,\\%\\) et \\(Y_t=102\\).\n3. Erreur : \\(5-4=1\\) point \\(=0{,}5\\times(102-100)\\). ✓",
  "graphs": [
   "ear_demand"
  ],
  "figs": [
   {
    "src": "img/c9-ear-demande.jpg",
    "caption": "Erreur sur la demande : DA plus forte que prévu",
    "note": "À gauche : la prévision, faite avec DA^a (en vert).\n\nÀ droite : la vraie DA_t est plus haute. L’équilibre glisse sur l’OACT vers le haut et la droite : Yₜ > Yₙ et πₜ > π^a."
   }
  ],
  "proofs": [],
  "remember": [
   "DA plus forte que prévu ⇒ Yₜ > Yₙ et πₜ > π^a.",
   "Erreur de prévision = λ (Yₜ − Yₙ)."
  ],
  "explanation": "#### En une phrase\nSi la demande est **plus forte que prévu**, l'économie produit plus que la normale et l'inflation dépasse la prévision.\n\n#### Ce qui se passe\n1. **En \\(t-1\\)** : on prévoit \\(\\pi^a_t\\) avec la demande \\(DA^a_t\\). L'OACT\\(_t\\) est fixée. On ne peut plus la changer cette année.\n2. **En \\(t\\)** : la vraie demande \\(DA_t\\) est **plus à droite**. Par exemple, l'État dépense plus que prévu (\\(G\\) plus élevé).\n3. L'économie se déplace **le long de l'OACT\\(_t\\)**, vers le haut et vers la droite.\n\n**Surprise de demande positive :**\n\\[Y_t>Y_n\\qquad\\text{et}\\qquad\\pi_t>\\pi^a_t\\]\n\n#### De combien se trompe-t-on ?\nL'erreur de prévision est donnée par l'OACT :\n\\[\\pi_t-\\pi^a_t=\\lambda\\,(Y_t-Y_n)>0\\]\nPlus l'économie dépasse la normale, plus l'erreur est grande.\n\n#### Et si la demande est plus faible que prévu ?\nTout est inversé : \\(Y_t<Y_n\\) et \\(\\pi_t<\\pi^a_t\\).\n\n> **Imagine une fête.** Tu prévois 10 invités et tu prépares pour 10. Il en vient 15. Tout le monde s'active en cuisine (la production monte), et à la fin les derniers sandwichs se vendent à prix d'or (les prix montent plus que prévu).",
  "short": "Si la demande est plus forte que prévu, l'économie produit plus que la normale et l'inflation dépasse la prévision.",
  "graph": "ear_demand"
 },
 {
  "id": "9.1.8",
  "title": "Information imparfaite : l’offre surprend",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Annonce : \\(\\pi^a=4\\,\\%\\), faite avec \\(Y^a_n=100\\). La demande est bien \\(Y=108-2\\pi\\). Mais le vrai PIB structurel est \\(Y_n=96\\).\n\n1. \\(\\pi=4+0{,}5\\,(108-2\\pi-96)=10-\\pi\\).\n2. Donc \\(\\pi_t=5\\,\\%\\) et \\(Y_t=98\\).\n3. On a bien \\(96<98<100\\), et l'erreur vaut \\(0{,}5\\times(98-96)=1\\) point. ✓",
  "graphs": [
   "ear_supply"
  ],
  "figs": [
   {
    "src": "img/c9-ear-offre.jpg",
    "caption": "Erreur sur l’offre : PIB structurel plus faible que prévu",
    "note": "À droite : la verticale OALT est plus à gauche que prévu (flèche).\n\nL’OACT passe par le vrai Yₙ à la hauteur π^a. L’équilibre E_t est entre les deux : Yₙ < Yₜ < Y^aₙ."
   }
  ],
  "proofs": [],
  "remember": [
   "Yₙ plus faible que prévu ⇒ Yₙ < Yₜ < Y^aₙ et πₜ > π^a.",
   "Le PIB déçoit, mais il est au-dessus du vrai structurel : l’économie surchauffe."
  ],
  "explanation": "#### En une phrase\nSi l'économie est **moins capable de produire que prévu**, le PIB déçoit et l'inflation est plus forte que prévu.\n\n#### Ce qui se passe\n1. **En \\(t-1\\)** : on prévoit \\(\\pi^a_t\\) en pensant que le PIB structurel sera \\(Y^a_n\\).\n2. **En \\(t\\)** : surprise, la productivité est **plus faible que prévu**. Le vrai PIB structurel est \\(Y_n<Y^a_n\\).\n3. L'OACT\\(_t\\) passe par le **vrai** \\(Y_n\\), à la hauteur de la prévision \\(\\pi^a_t\\) : elle est donc plus à gauche.\n4. La demande, elle, est bien celle qui était prévue (\\(DA_t=DA^a_t\\)).\n\n**Le résultat est entre les deux :**\n\\[Y_n<Y_t<Y^a_n\\qquad\\text{et}\\qquad\\pi_t>\\pi^a_t\\]\n\n#### Attention au piège\nLe PIB \\(Y_t\\) est **plus bas que prévu**… mais il est **au-dessus du vrai PIB structurel** ! L'économie « force » : elle produit plus que ce qu'elle peut tenir, et c'est pour ça que les prix montent.\n\\[\\pi_t-\\pi^a_t=\\lambda\\,(Y_t-Y_n)>0\\]\n\n> **Imagine un camion qu'on croit capable de porter 10 tonnes.** En réalité, il en supporte 8. On en charge 9. C'est moins que les 10 prévues, mais c'est trop pour lui : le moteur chauffe.",
  "short": "Si l'économie est moins capable de produire que prévu, le PIB déçoit et l'inflation est plus forte que prévu.",
  "graph": "ear_supply"
 },
 {
  "id": "9.1.9",
  "title": "L’équilibre à anticipations rationnelles en deux équations",
  "type": "point",
  "formulas": [
   {
    "title": "L’équilibre à anticipations rationnelles (EAR)",
    "tex": "\\begin{cases}DA^a_t(\\pi^a_t)=Y^a_n&\\text{(prévision, en }t-1)\\\\[4pt]\\pi_t=\\pi^a_t+\\lambda\\,\\big(DA(\\pi_t)-Y_n\\big)&\\text{(équilibre, en }t)\\end{cases}",
    "intuition": "La première équation donne la prévision. La seconde donne l’inflation qu’on observe. Si rien n’a surpris, les deux inflations sont égales.",
    "read": "« D’abord on prévoit ; ensuite la réalité tombe. »",
    "vars": [
     [
      "\\pi^a_t",
      "inflation prévue (1re inconnue)"
     ],
     [
      "\\pi_t",
      "inflation réalisée (2e inconnue)"
     ],
     [
      "Y^a_n,\\;Y_n",
      "PIB structurel prévu, puis réel"
     ]
    ],
    "effects": [
     "DA = DA^a et Y_n = Y^a_n ⇒ π_t = π^a_t (information parfaite).",
     "DA > DA^a (surprise) ⇒ π_t > π^a_t et Y_t > Y_n.",
     "Y_n < Y^a_n (surprise) ⇒ π_t > π^a_t et Y_n < Y_t < Y^a_n."
    ],
    "example": "DA^a : Y = 108 − 2π, Y^a_n = 100 ⇒ π^a = 4 %. Si tout se réalise : π_t = 4 % et Y_t = 100."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une surprise de demande : DA augmente de \\(dD\\) en \\(t\\), sans qu'on l'ait prévu. Avec une demande \\(Y=\\text{constante}+D-b\\,\\pi\\) :\n\n- équation 1 : rien ne change en \\(t-1\\), donc \\(d\\pi^a=0\\) ;\n- équation 2 : \\(d\\pi=\\lambda\\,(dD-b\\,d\\pi)\\), donc \\(d\\pi=\\dfrac{\\lambda}{1+\\lambda b}\\,dD\\).\n\nAvec \\(\\lambda=0{,}5\\), \\(b=2\\) et \\(dD=4\\) : \\(d\\pi=0{,}25\\times4=1\\) point. C'est le résultat du point 9.1.7.",
  "graphs": [
   "ear_model"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "EAR = 2 équations (prévision puis équilibre), 2 inconnues (π^a puis π).",
   "On résout WS-PS d’abord, puis la prévision, puis l’équilibre."
  ],
  "explanation": "#### En une phrase\nTout l'équilibre tient en **deux équations** : une pour la prévision (faite en \\(t-1\\)), une pour la réalité (en \\(t\\)).\n\n#### Équation 1 : la prévision (en \\(t-1\\))\n\\[DA^a_t(\\pi^a_t)=Y^a_n\\]\n\\(DA^a_t\\) et \\(Y^a_n\\) sont la demande et le PIB structurel **prévus pour l'année \\(t\\)**. Attention : ils peuvent être **différents de la réalité** (information imparfaite).\n\n#### Équation 2 : la réalité (en \\(t\\))\n\\[\\pi_t=\\pi^a_t+\\lambda\\cdot\\big(DA(\\pi_t)-Y_n\\big)\\]\n\n#### Deux équations, deux inconnues\nLes deux inconnues sont \\(\\pi^a_t\\) et \\(\\pi_t\\). On résout **dans l'ordre** :\n1. on trouve \\(Y^a_n\\) et \\(Y_n\\) avec le marché du travail (WS-PS structurel) ;\n2. on trouve \\(\\pi^a_t\\) avec l'équation 1 ;\n3. on met \\(\\pi^a_t\\) dans l'équation 2 et on trouve \\(\\pi_t\\) ;\n4. on lit \\(Y_t\\) sur la DA.\n\n#### Et la statique comparative ?\nPour savoir ce que fait un choc, on **différencie** les deux équations (et aussi l'équation WS-PS de long terme si le choc touche l'offre, pour avoir \\(dY_n\\)).\n\n(Version avec une cible de masse monétaire : lecture optionnelle, point 9.4.)",
  "short": "Tout l'équilibre tient en deux équations : une pour la prévision (faite en t-1), une pour la réalité (en t).",
  "graph": "ear_model"
 },
 {
  "id": "9.2",
  "title": "Chocs et politiques macroéconomiques",
  "type": "section",
  "formulas": [],
  "steps": [
   "Résoudre pour l'équilibre initial de long terme **\\(E_0\\)** (pré-choc).",
   "Résoudre pour le nouvel équilibre de long terme **\\(E_\\infty\\)** (post-choc).",
   "Comprendre **quel modèle prédictif est utilisé en \\((t-1)\\)** pour prévoir \\(\\pi^a_t\\) (ensemble d'information, etc.).",
   "Se placer en \\(t\\) et construire **DA\\(_t\\)** et **OACT\\(_t\\)**.",
   "Calculer l'équilibre de court terme \\(E_t=DA_t\\cap OACT_t\\).",
   "Répéter les étapes (2)-(4) en décalant l'indice de temps (\\(t+1\\)).",
   "Arrêter lorsque convergence vers \\(E_\\infty\\) → long terme."
  ],
  "warning": "",
  "example": "Vois cette méthode comme une recette :\n- (1) où on était ;\n- (2) où on arrive à la fin ;\n- (3) ce que les prévisionnistes savent ;\n- (4)-(5) où on est aujourd'hui ;\n- (6)-(7) on recommence jusqu'à arriver au bout.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Algorithme : E₀ → E∞ → modèle prédictif de t−1 → DAₜ & OACTₜ → Eₜ = DAₜ ∩ OACTₜ → décaler → arrêt à E∞."
  ],
  "explanation": "#### En une phrase\nUn événement imprévu (un « choc ») bouscule l'équilibre ; on apprend ici une méthode en 7 étapes pour suivre ce qui se passe, du court au long terme.\n\n#### C'est quoi, un choc ?\n**Choc** : une guerre, des découvertes scientifiques, ChatGPT, etc. Ces événements viennent perturber l'équilibre macro. Cela peut être un choc de **demande** ou d'**offre**.\n\n#### L'objectif\n**Objectif.** Dans cette section, nous analysons l'**impact de CT et de LT de chocs sur les fondamentaux (exogènes) de la demande ou de l'offre.**\n\nÀ maîtriser :\n- **l'analyse graphique** ;\n- **l'analyse algébrique** (c'est-à-dire la différentiation des équations d'équilibre) ;\n- **les intuitions**.\n\n#### La méthode (l'algorithme)\n**Algorithme de résolution :**",
  "short": "Un événement imprévu (un « choc ») bouscule l'équilibre ; on apprend ici une méthode en 7 étapes pour suivre ce qui se passe, du court au long terme.",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1",
  "title": "Choc sur la demande agrégée",
  "type": "point",
  "formulas": [
   {
    "title": "Équilibre de long terme après un choc de demande",
    "tex": "E_\\infty=OALT_\\infty\\cap DA_\\infty\\;\\;\\Rightarrow\\;\\;\\text{on trouve }\\pi_\\infty\\qquad\\text{(avec }Y_n\\text{ inchangé)}",
    "intuition": "À long terme, l'offre n'a pas bougé (OALT inchangée) ; seule la demande a changé. Le nouvel équilibre est à la même production Yₙ mais à une inflation plus élevée π∞.",
    "read": "« Le nouvel équilibre de long terme est le croisement de l'OALT (inchangée) et de la nouvelle DA. »",
    "vars": [
     [
      "OALT_\\infty=OALT_0",
      "offre de LT inchangée (verticale en Y_n)"
     ],
     [
      "DA_\\infty",
      "nouvelle demande"
     ],
     [
      "\\pi_\\infty",
      "nouvelle inflation structurelle"
     ]
    ],
    "effects": [
     "↑ G ⇒ DA → droite ⇒ ↑ π_∞ (Y_n inchangé).",
     "↓ G ⇒ ↓ π_∞."
    ],
    "example": "DA_0 : Y = 100 − 3(π − 2) ; DA_∞ : Y = 103 − 3(π − 2). Y_n = 100 ⇒ π_0 = 2 % et π_∞ = 3 %."
   },
   {
    "title": "Équilibre de court terme après un choc de demande",
    "tex": "E_t=OACT_t\\cap DA_\\infty\\qquad\\text{avec}\\quad OACT_t:\\;\\pi_t=\\pi^a_t+\\lambda\\,(Y^s_t-Y_n)",
    "intuition": "Dès la date t, la demande est déjà DA∞ (le choc a eu lieu). L'offre de court terme dépend des anticipations πᵃₜ faites avant le choc. Selon ce que savent les agents, Eₜ sera différent.",
    "read": "« L'équilibre de court terme est le croisement de l'OACT (ancrée sur πᵃₜ) et de la nouvelle DA. »",
    "vars": [
     [
      "OACT_t",
      "offre de CT ancrée en π^a_t"
     ],
     [
      "DA_\\infty",
      "demande après le choc"
     ]
    ],
    "effects": [
     "↑ π^a_t ⇒ OACT_t → haut ⇒ ↑ π_t, ↓ Y_t."
    ],
    "example": "Cas 1 : π^a_t = π_∞ ⇒ E_t = E_∞. Cas 2 ou 3 : π^a_t = π_0 < π_∞ ⇒ E_t ≠ E_∞."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le gouvernement annonce un grand plan d'investissement.\n- Si tout le monde le sait (cas 1), les prix s'ajustent tout de suite.\n- S'il est une surprise (cas 2, 3), les entreprises produisent plus à court terme, et les prix suivent progressivement.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Choc de G ⇒ ↑ inflation structurelle π∞ ; Yₙ ne bouge pas (OALT inchangée).",
   "Eₜ = OACTₜ ∩ DA∞ ; tout dépend de πᵃₜ.",
   "3 cas : rationnels informés / rationnels non informés / adaptatifs."
  ],
  "explanation": "#### En une phrase\nL'État dépense plus : à long terme, seule l'inflation monte ; à court terme, tout dépend de ce que les gens avaient prévu.\n\n#### Le scénario\n**Contexte.** *Scénario :*\n- le temps est discret (\\(1,2,\\dots,t,t+1,t+2,\\dots\\)) ;\n- **avant la période \\(t\\), le régime macroéconomique est stationnaire \\((Y_n,\\pi_0)=E_0\\)** (rien ne bouge) ;\n- **au tout début de la période \\(t\\), il y a un choc expansionniste sur la DA** (lié ou non à une politique publique).\n\n→ **Quel est l'effet de ce choc ?**\n\n#### Tout dépend des anticipations\nTout dépend du **processus de révision des anticipations par les agents**. Il dépend de leur « rationalité » (leur compréhension du système économique) **et** de leur ensemble d'information. **Plusieurs cas possibles :**\n1. Les agents sont **rationnels** et le choc est **parfaitement anticipé** ☺.\n2. Les agents sont **rationnels** mais le choc **n'est pas anticipé à la date \\(t\\)**. À partir de la date \\(t+1\\), les agents comprennent que DA a bougé.\n3. Les agents sont **irrationnels**. Ils révisent leurs anticipations de manière **adaptative**.\n\n**Savoir-faire :** la résolution graphique sur le diagramme OA-DA, et tracer la dynamique d'ajustement des prix et du PIB en fonction du temps.\n\n#### L'exemple du cours : l'État dépense plus\n**Exemple du cours : choc de demande \\(G_0<G_\\infty\\) (expansion des dépenses publiques).**\n- La frise : \\(DA_0<DA_\\infty\\) ; \\(E_0\\) (LT) avant le choc ; \\(E_t,E_{t+1},\\dots\\) pendant l'ajustement ; \\(E_\\infty\\) (LT) à la fin.\n- **Un choc de \\(G\\) a pour effet d'augmenter l'inflation structurelle.**\n\n**Étape 1 — Équilibre initial (pré-choc) :** \\(\\{E_0\\}=OALT_0\\cap DA_0\\) (cf. DA\\(_0\\) : IS et RM \\(\\Rightarrow Y^d_t=DA_0(\\pi_t)\\)). WS-PS donne \\(N_n\\), d'où \\(Y_n\\) (« on peut trouver \\(Y_n\\) »).\n\n**Étape 2 — Équilibre final \\(E_\\infty\\) ?**\n- WS-PS est inchangé : \\(N_n\\) et \\(Y_n\\) inchangés, donc **\\(OALT_0=OALT_\\infty\\)** (les fondamentaux de l'offre n'ont pas changé).\n- **MAIS la DA va changer ! (IS-LM : \\(Y^d_t=DA_\\infty(\\pi_t)\\))**.\n- Le nouvel équilibre de long terme : \\(E_\\infty=OALT_\\infty\\cap DA_\\infty\\).\n\n**Étapes 3 à 5 — Le court terme :** dès \\(t\\), la demande est déjà \\(DA_\\infty\\). L'équilibre est \\(E_t=OACT_t\\cap DA_\\infty\\). Où passe l'OACT ? Cela dépend de \\(\\pi^a_t\\), donc du cas (1, 2 ou 3).",
  "short": "L'État dépense plus : à long terme, seule l'inflation monte ; à court terme, tout dépend de ce que les gens avaient prévu.",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1.1",
  "title": "Cas 1 : agents rationnels et parfaitement informés",
  "type": "point",
  "formulas": [
   {
    "title": "Cas 1 : OACT ancrée sur π∞",
    "tex": "\\pi^a_t=\\pi_\\infty\\ \\ (\\text{car }DA_\\infty(\\pi^a_t)=Y_n)\\quad\\Longrightarrow\\quad OACT_t:\\;\\pi_t=\\pi_\\infty+\\lambda\\,(Y^s_t-Y_n)\\quad\\Longrightarrow\\quad E_t=E_\\infty",
    "intuition": "Les agents rationnels et informés savent que la DA a changé. Leur modèle prédictif DA∞(πᵃ) = Yₙ leur donne π∞. L'OACT passe donc par (Yₙ, π∞) et coupe DA∞ en E∞ : on y est immédiatement.",
    "read": "« Les agents prévoient π∞, donc l'OACT passe par (Yₙ, π∞), donc on est tout de suite en E∞. »",
    "vars": [
     [
      "\\pi^a_t",
      "inflation anticipée (= π_∞)"
     ],
     [
      "E_t,\\;E_\\infty",
      "équilibres de CT et de LT"
     ]
    ],
    "effects": [
     "Effet sur Y : nul (Y_t = Y_n).",
     "Effet sur π : immédiat, π_t = π_∞ > π_0."
    ],
    "example": "π_0 = 2 % ; le choc fait passer π_∞ à 3 % ; si tout est anticipé, π_t = 3 % dès t et Y_t = Y_n."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le gouvernement annonce en décembre qu'il augmentera ses dépenses en janvier. Tous les syndicats, entreprises et banques s'y attendent.\n- Les salaires de janvier sont déjà fixés en en tenant compte.\n- Les prix montent tout de suite au bon niveau.\n- Personne n'est surpris, aucun emploi n'est créé.\n\nSeule l'inflation change.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [
   {
    "src": "img/c9-cas1-annonce.jpg",
    "caption": "Cas 1 : choc de DA parfaitement anticipé",
    "note": "OACT passe par DA′ et Yₙ ; convergence immédiate vers E∞.\n\nE_t = E_{t+1} = … = E∞ (pas d'effet réel)."
   },
   {
    "src": "img/c9-cas1-schema.jpg",
    "caption": "Cas 1 : résolution complète (schéma du cours)",
    "note": "WS-PS (Nₙ, Yₙ), E₀ = OALT₀ ∩ DA₀, E∞ = OALT∞ ∩ DA∞.\n\nOACTₜ : πₜ = π∞ + λ(Yˢ − Yₙ), donc Eₜ = E∞ (convergence immédiate)."
   }
  ],
  "proofs": [],
  "remember": [
   "Cas 1 : πᵃₜ = π∞ ⇒ Eₜ = E∞ immédiatement ; Y = Yₙ ; effet nominal uniquement."
  ],
  "explanation": "#### En une phrase\nSi tout le monde voit venir le choc, on saute directement au nouvel équilibre : seuls les prix changent, la production ne bouge pas.\n\n#### Ce qui se passe\n**Scénario 1 : agents rationnels avec information parfaite.**\n1. Les agents savent que la DA a changé. Leur modèle \\(DA_\\infty(\\pi^a_t)=Y_n\\) leur donne \\(\\pi^a_t=\\pi_\\infty\\).\n2. **Anticipation parfaite implique que l'OACT passe par DA′ (\\(DA_\\infty\\)) et \\(Y_n\\).**\n3. **Convergence immédiate** vers l'équilibre de long terme \\(E_\\infty\\).\n\n!> **Pas d'effet réel des chocs sur DA (seulement des effets nominaux !).** Seule l'inflation \\(\\pi\\) est affectée.",
  "short": "Si tout le monde voit venir le choc, on saute directement au nouvel équilibre :",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1.2",
  "title": "Cas 2 : agents rationnels mais non informés à la date t",
  "type": "point",
  "formulas": [
   {
    "title": "Cas 2 : en t, puis en t+1",
    "tex": "\\underbrace{DA_0(\\pi^a_t)=Y_n\\Rightarrow\\pi^a_t=\\pi_0}_{\\text{en }t}\\ \\Rightarrow\\ OACT_t:\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n)\\ \\Rightarrow\\ E_t\\neq E_\\infty;\\qquad \\underbrace{DA_\\infty(\\pi^a_{t+1})=Y_n\\Rightarrow\\pi^a_{t+1}=\\pi_\\infty}_{\\text{en }t+1}\\ \\Rightarrow\\ E_{t+1}=E_\\infty",
    "intuition": "En t, les agents n'ont pas encore appris que la DA a changé : ils ancrent l'OACT sur π₀ et se trompent (Eₜ ≠ E∞). En t+1, ils sont informés : OACT se déplace vers le haut et l'économie arrive directement en E∞.",
    "read": "« En t : prévision π₀ (fausse), donc Eₜ ≠ E∞. En t+1 : prévision π∞ (juste), donc on arrive en E∞. »",
    "vars": [
     [
      "\\pi^a_t=\\pi_0",
      "prévision erronée (« il se sont trompés »)"
     ],
     [
      "\\pi^a_{t+1}=\\pi_\\infty",
      "prévision corrigée"
     ],
     [
      "E_t,\\;E_{t+1},\\;E_\\infty",
      "équilibres"
     ]
    ],
    "effects": [
     "En t : Y_t > Y_n (output gap positif) et π_0 < π_t < π_∞.",
     "En t+1 : Y_{t+1} = Y_n et π_{t+1} = π_∞ (E_{t+1} = E_∞)."
    ],
    "example": "π_0 = 2 %, π_∞ = 3 %, b = 3 (pente de DA), λ = 0,25, choc +3 : Y_t − Y_n = 3/(1 + 0,75) ≈ +1,7 ; π_t = 2 + 0,25 × 1,7 ≈ 2,43 % ; puis π_{t+1} = 3 %, Y = Y_n."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Surprise : le gouvernement décide d'un plan de relance du jour au lendemain.\n1. Les salaires sont déjà fixés pour l'année, en tenant compte de 2 % de hausse des prix.\n2. Les entreprises vendent plus, produisent plus (PIB au-dessus de Yₙ) et augmentent un peu leurs prix.\n3. L'année suivante, tout le monde a compris : les salaires sont révisés, les prix atteignent leur nouveau niveau, et la production revient à Yₙ.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [
   {
    "src": "img/c9-cas2-courbe.jpg",
    "caption": "Cas 2 : OACT ancrée sur π₀ (schéma du cours)",
    "note": "Choc non anticipé : OACTₜ ancrée à π₀ ; anticipations révisées en fin de période.\n\nOACT_{t+1} ancrée sur π∞ ; E_{t+1} = E_{t+2} = … = E∞."
   },
   {
    "src": "img/c9-cas2-schema.jpg",
    "caption": "Cas 2 : résolution complète (schéma du cours)",
    "note": "WS-PS inchangé ⇒ OALT₀ = OALT∞.\n\nEn t : OACTₜ : π = π₀ + λ(Yˢ − Yₙ), Eₜ ≠ E∞.\n\nEn t+1 : OACT_{t+1} : π = π∞ + λ(Yˢ − Yₙ), E_{t+1} = E∞ (convergence immédiate)."
   }
  ],
  "proofs": [],
  "remember": [
   "Cas 2 : πᵃₜ = π₀ (erreur) ⇒ Eₜ ≠ E∞ (Yₜ > Yₙ, π₀ < πₜ < π∞) ; πᵃₜ₊₁ = π∞ ⇒ Eₜ₊₁ = E∞."
  ],
  "explanation": "#### En une phrase\nLe choc est une surprise : pendant une période, on produit plus et les prix montent un peu ; dès la période suivante, tout le monde a compris et on arrive au nouvel équilibre.\n\n#### Ce qui se passe, période par période\n**Cas 2 :** choc **non anticipé** ⇒ **OACT\\(_t\\) ancrée à \\(\\pi^a_t=\\pi_0\\)**.\n\n**En \\(t-1\\) (avant le choc) :**\n- les agents **ne savent pas** que la DA va passer à \\(DA_\\infty\\) ;\n- ils **laissent dans leur modèle \\(DA_0\\)** (l'ancienne demande) ;\n- ils prédisent \\(\\pi_0\\) → l'OACT s'ancre dessus → on obtient \\(E_t\\) (≠ \\(E_\\infty\\)).\n\n**À la fin de \\(t\\) :**\n- les anticipations sont **révisées** : \\(\\pi^a_{t+1}=\\pi_\\infty\\) ;\n- quand ils prédisent pour \\(t+1\\), ils savent que la DA a changé : ils prédisent les bonnes valeurs !\n- ⇒ l'offre se déplace vers OACT\\(_{t+1}\\), et \\(E_{t+1}=E_\\infty\\).\n\n!> **Convergence plus lente qu'au cas 1.**",
  "short": "Le choc est une surprise : pendant une période, on produit plus et les prix montent un peu ; dès la période suivante, tout le monde a compris et on arrive au nouvel équilibre.",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1.3",
  "title": "Cas 3 : anticipations adaptatives",
  "type": "point",
  "formulas": [
   {
    "title": "Cas 3 : anticipations adaptatives",
    "tex": "\\pi^a_t=\\pi_{t-1}=\\pi_0\\;\\Rightarrow\\;OACT_t:\\;\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n);\\qquad\\pi^a_{t+1}=\\pi_t\\;\\Rightarrow\\;OACT_{t+1}:\\;\\pi_{t+1}=\\pi_t+\\lambda(Y^s_{t+1}-Y_n);\\ \\dots",
    "intuition": "Les agents ne comprennent pas le modèle : ils prédisent simplement « l'inflation de demain = celle d'hier ». À chaque période l'erreur diminue, mais l'ajustement vers π∞ est lent.",
    "read": "« À chaque période, on prévoit l'inflation de la période d'avant ; l'OACT s'ancre dessus. »",
    "vars": [
     [
      "\\pi^a_t=\\pi_{t-1}",
      "anticipation adaptative"
     ],
     [
      "OACT_t,\\;OACT_{t+1},\\dots",
      "OACT successives"
     ]
    ],
    "effects": [
     "La suite des équilibres E_t, E_{t+1}, E_{t+2}, … converge vers E∞ en se rapprochant de plus en plus.",
     "L'output gap reste positif plus longtemps qu'au cas 2."
    ],
    "example": "π_0 = 2 %, π_∞ = 3 % (modèle linéaire du graphique : pente de DA b = 3, λ = 0,25) : π_t ≈ 2,43 % ; π_{t+1} ≈ 2,67 % ; π_{t+2} ≈ 2,81 % ; … → 3 %. À chaque période, l'écart à π_∞ est divisé par 1,75."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le cas 3, c'est le prévisionniste qui dit chaque matin « il fera comme hier ».\n\nIl se trompe de moins en moins, mais il lui faut plusieurs jours pour rattraper le nouveau temps.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [
   {
    "src": "img/c9-cas3-schema.jpg",
    "caption": "Cas 3 : résolution complète (schéma du cours)",
    "note": "OACT_t, OACT_{t+1}, OACT_{t+2}… se déplacent progressivement vers OACT∞.\n\nL'erreur devient de plus en plus petite : « ils apprennent ! ». Output gap positif."
   }
  ],
  "proofs": [
   {
    "title": "Complément : pourquoi la convergence est-elle lente ? (version linéaire du graphique)",
    "steps": [
     {
      "text": "DA\\(_\\infty\\) linéaire : Y = Yₙ + D − b(π − π₀), donc π∞ = π₀ + D/b. OACT : π = πᵃ + λ (Y − Yₙ).",
      "tex": "Y_t-Y_n=D-b(\\pi_t-\\pi_0),\\quad \\pi_t=\\pi^a_t+\\lambda\\,(Y_t-Y_n)"
     },
     {
      "text": "On résout pour l'output gap en fonction de l'erreur eₜ = πᵃₜ − π∞ :",
      "tex": "Y_t-Y_n=\\frac{-b\\,e_t}{1+b\\lambda}\\quad\\text{avec}\\quad e_t=\\pi^a_t-\\pi_\\infty"
     },
     {
      "text": "Cas 3 : πᵃₜ₊₁ = πₜ, donc l'erreur est multipliée à chaque période par 1/(1 + bλ) :",
      "tex": "e_{t+1}=\\frac{e_t}{1+b\\lambda}\\;\\Rightarrow\\;e_{t+k}=\\frac{e_t}{(1+b\\lambda)^k}"
     },
     {
      "text": "Cas 2 : πᵃₜ₊₁ = π∞ ⇒ e = 0 dès t+1 (facteur 0). Cas 1 : e = 0 dès t.",
      "tex": "e_{t+1}=0"
     }
    ]
   }
  ],
  "remember": [
   "Cas 3 : πᵃₜ₊₁ = πₜ ⇒ OACT se déplace progressivement ; convergence plus lente qu'aux cas 1 et 2 ; output gap positif plus longtemps."
  ],
  "explanation": "#### En une phrase\nLes gens prévoient « comme hier » : ils se trompent un peu moins à chaque période, et l'économie rejoint le nouvel équilibre lentement.\n\n#### Ce qui se passe, période par période\n**Cas 3 :** à nouveau, **choc non anticipé** ⇒ **OACT\\(_t\\) ancrée à \\(\\pi^a_t=\\pi_0\\)**.\n1. Fin de la période \\(t\\) : les anticipations sont révisées, \\(\\pi^a_{t+1}=\\pi_t\\) ⇒ l'offre se déplace vers OACT\\(_{t+1}\\).\n2. Fin de la période \\(t+1\\) : \\(\\pi^a_{t+2}=\\pi_{t+1}\\) ⇒ l'offre se déplace vers OACT\\(_{t+2}\\)…\n3. Et ainsi de suite.\n\n!> **Convergence plus lente qu'aux cas 1 et 2.**\n\n#### Ce qu'il faut en retenir\n- On **reconverge vers l'équilibre structurel alors même qu'on est irrationnel**.\n- Les agents **apprennent peu à peu** : leurs prédictions sont de plus en plus précises !\n- **L'output gap positif profite à la société. L'économie va rester plus longtemps éloignée du structurel.**\n\n> **Imagine quelqu'un qui marche vers une porte** en faisant à chaque pas la moitié du chemin restant. Il s'approche toujours, mais de moins en moins vite.",
  "short": "Les gens prévoient « comme hier » : ils se trompent un peu moins à chaque période, et l'économie rejoint le nouvel équilibre lentement.",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1.4",
  "title": "Fonction impulsion et illustration empirique",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La banque centrale injecte 3 % de monnaie en plus.\n- À terme, les prix montent de 3 % de manière durable.\n- Mais sur le moment, l'activité réelle bondit un peu (+1,8 %) avant de retomber.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [
   {
    "src": "img/c9-impulsion-inflation.jpg",
    "caption": "Fonction impulsion de l'inflation : cas 2 et cas 3",
    "note": "Cas 2 : πₜ atteint π∞ presque tout de suite ; cas 3 : montée plus lente.\n\nπ₀ = point de départ."
   },
   {
    "src": "img/c9-impulsion-pib.jpg",
    "caption": "Fonction impulsion du PIB : cas 2 et cas 3",
    "note": "Cas 2 : bosse brève puis retour à Yₙ.\n\nCas 3 : bosse plus étalée, retour plus lent à Yₙ."
   },
   {
    "src": "img/c9-expansion-monetaire.jpg",
    "caption": "Expansion monétaire permanente de 3 % (modèle de Taylor)",
    "note": "L'inflation (déflateur du PNB) monte durablement jusqu'à 3 % en 5-6 ans.\n\nLe PNB réel monte puis redescend vers 0 : effet réel transitoire, effet nominal permanent."
   },
   {
    "src": "img/c9-barro-mishkin.jpg",
    "caption": "Barro et Mishkin : effet sur la production d’une hausse de 1 % de la monnaie",
    "note": "Première ligne : hausse anticipée. Deuxième ligne : hausse surprise.\n\nLa surprise agit davantage, et l’effet s’efface après 12 à 16 trimestres."
   }
  ],
  "proofs": [],
  "remember": [
   "Fonction impulsion : réponse de π et Y au temps ; plus lente en cas 3 qu'en cas 2.",
   "Illustration empirique : +3 % de masse monétaire ⇒ inflation → 3 % (5-6 ans), PIB réel : bosse transitoire.",
   "Barro et Mishkin : une hausse de monnaie non anticipée a plus d’effet sur la production ; l’effet s’efface en 3 à 4 ans."
  ],
  "explanation": "#### En une phrase\nUne « fonction impulsion » montre, au fil du temps, comment l'inflation et le PIB réagissent à un choc ; les données confirment la théorie.\n\n#### C'est quoi, une fonction impulsion ?\n**« Fonction impulsion »** = **dynamique de l'inflation et du PIB en fonction du temps en réponse au choc initial** (ici, on l'extrapole au temps continu…).\n- En clair : « On regarde le **temps de réponse de notre économie** à tel ou tel choc ».\n- **La dynamique d'ajustement est plus lente dans le cas 3 que dans le cas 2.**\n\n#### Ce qu'on voit sur les courbes\n- **Inflation \\(\\pi_t\\)** :\n  - cas 2 : elle rejoint presque immédiatement \\(\\pi_\\infty\\) ;\n  - cas 3 : elle y arrive par une courbe lisse et plus lente.\n- **PIB \\(Y_t\\)** :\n  - cas 2 : un pic bref, puis retour à \\(Y_n\\) ;\n  - cas 3 : un pic plus étalé, et un retour à \\(Y_n\\) plus lent (« output gap positif plus longtemps »).\n\n#### Et dans la réalité ?\n**Illustration empirique.**\n- *Choc :* hausse permanente de **3 %** de la masse monétaire sur 4 trimestres (modèle macroéconométrique de **Taylor**) (opération d'open market).\n- **L'inflation augmente de manière permanente jusqu'à atteindre les 3 % → valide ce que dit la théorie !**\n- Il faut **5-6 ans pour avoir convergé**.\n- Le PIB réel monte d'abord (une bosse d'environ 1,8 %), puis revient à zéro.\n\n#### Anticipé ou pas ? L'étude de Barro et Mishkin\nUne autre étude compare deux cas pour une **hausse permanente de 1 %** du stock de monnaie. Voici l'effet sur la **production** (en %), trimestre après trimestre :\n\n| Trimestres après la hausse | 0 | 2 | 4 | 6 | 12 | 16 |\n|---|---|---|---|---|---|---|\n| La hausse avait été **anticipée** | 1,3 | 1,9 | 1,8 | 1,3 | 0,7 | −0,6 |\n| La hausse **n'avait pas** été anticipée | 1,9 | 2,3 | 2,2 | 2,0 | 0,5 | −0,4 |\n\nDeux leçons :\n- l'effet sur la production est **plus fort quand la hausse est une surprise** (2,3 contre 1,9 au maximum) : c'est ce que dit la théorie ;\n- dans les deux cas, l'effet **disparaît après 3 à 4 ans** : à long terme, la monnaie ne rend pas plus riche.\n\n(Même anticipée, la hausse a ici un petit effet réel : dans la vraie vie, tout le monde n'est pas parfaitement informé.)",
  "short": "Une « fonction impulsion » montre, au fil du temps, comment l'inflation et le PIB réagissent à un choc ; les données confirment la théorie.",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1.5",
  "title": "Intuition des mécanismes d'ajustement",
  "type": "point",
  "formulas": [
   {
    "title": "Les 3 équations de l'ajustement d'OA",
    "tex": "W_t=\\omega^*\\times P^a_t\\ \\ (\\text{WS})\\qquad P_t=(1+m)\\times\\frac{W_t}{A\\,F'_L(N_t,K)}\\ \\ (\\text{PS})\\qquad A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}\\ \\ (\\text{Vente})",
    "intuition": "(1) négociations salariales ; (2) fixation des prix au niveau micro ; (3) ventes, où D est la dépense nominale (≈ DA).",
    "read": "« Salaire = ω* × prix attendu ; prix = (1 + m) × salaire ÷ productivité ; production = ventes. »",
    "vars": [
     [
      "D",
      "dépense nominale (≈ DA)"
     ],
     [
      "\\epsilon",
      "élasticité de la demande"
     ]
    ],
    "effects": [
     "↑ D ⇒ ↑ ventes ⇒ ↑ N_t ⇒ ↓ productivité ⇒ ↑ coûts ⇒ ↑ P_t."
    ],
    "example": "Voir l'exemple ci-dessous."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Après une grosse commande imprévue :\n1. une usine embauche des intérimaires moins expérimentés : coûts ↑, prix ↑ ;\n2. la banque centrale monte ses taux pour freiner ;\n3. au prochain tour de salaires, les syndicats demandent plus (« l'inflation a monté ») : les coûts montent encore.\n\nEt ainsi de suite, jusqu'à ce que tout le monde ait compris.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "OA : WS (Wₜ = ω*Pᵃₜ), PS (Pₜ = (1+m)Wₜ/AF′_L), ventes AF(Nₜ,K) = D·Pₜ^−(1+ε).",
   "Expansion de G non anticipée : D ↑ ⇒ N ↑ ⇒ productivité ↓ ⇒ P ↑ ⇒ BC monte i* ⇒ DA ↓ jusqu'à Yᵈ = Yˢ ; puis anticipations ↑ ⇒ W ↑ ⇒ OACT ↑."
  ],
  "explanation": "#### En une phrase\nDerrière les courbes, il y a une chaîne concrète : plus de ventes → plus d'embauches → coûts plus hauts → prix plus hauts → la banque centrale freine → les salaires suivent…\n\n#### Ce qui fait bouger la DA et l'OA\n- **Pour l'ajustement de DA :** se souvenir des ajustements au sein de IS et LM.\n- **Pour l'ajustement de OA :** il faut considérer **les 3 équations gouvernant la boucle prix-salaire** et l'ajustement des ventes. On sait que cette boucle assure la **convergence à moyen terme vers l'emploi (et la production) structurel**.\n\nLes 3 équations :\n1. négociations salariales (WS) ;\n2. fixation des prix au niveau micro (PS) ;\n3. ventes, où \\(D\\) est la dépense nominale (≈ DA).\n\n#### Exemple : l'État dépense plus, par surprise\n**Exemple d'une expansion budgétaire non anticipée :**\n1. **Expansion de \\(G\\)** : elle entraîne toute la **demande \\(Y^d_t\\)**, par l'effet du multiplicateur keynésien.\n2. Sur le marché des biens et services, **la taille du marché \\(D\\) augmente**. Toutes les firmes embauchent **plus qu'au structurel**. La productivité baisse et les coûts augmentent, sans que ce soit prévu.\n3. Cela pousse à la **hausse les prix \\(P_t\\)** : les firmes montent leurs prix pour garder leur marge. Cette hausse des prix :\n   - pousse la **BC à augmenter ses taux directeurs** pour lutter contre l'inflation ; consommation et investissement rebaissent, donc la demande \\(Y^d_t\\) se recontracte ;\n   - cet ajustement s'arrête **lorsque \\(Y^d_t=Y^s_t\\)**.\n4. Il y a **révision à la hausse des prévisions d'inflation**. Au prochain round de négociation salariale, \\(W_{t+1}\\) augmente : l'OACT s'ajuste (vers le haut).\n5. Si la révision n'est pas assez forte, il y a un **nouvel excès de demande** de biens, donc… une nouvelle pression à la hausse sur les prix \\(P\\). Dans ce cas, l'étape (2) se répète.\n\n#### En résumé\n**En résumé :** \\(N_t\\uparrow\\), productivité \\(\\downarrow\\), \\(c_t\\uparrow\\), prix \\(\\uparrow\\), inflation \\(\\uparrow\\), la BC augmente \\(i^*\\) (R.M.), \\(r_{LT}\\uparrow\\), les entreprises investissent (et les ménages consomment) moins, DA \\(\\downarrow\\).\n\n**Puisqu'il y a eu de l'inflation, les salaires nominaux augmentent, les coûts augmentent, les prix augmentent → l'inflation continue d'augmenter…**",
  "short": "Derrière les courbes, il y a une chaîne concrète :",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.1.6",
  "title": "Résumé, résultats et neutralité monétaire",
  "type": "point",
  "formulas": [
   {
    "title": "Neutralité monétaire de long terme",
    "tex": "\\frac{\\Delta M}{M}\\approx\\pi\\;\\;(\\text{LT})\\qquad\\text{et}\\qquad\\text{aucun effet de }\\Delta M\\text{ sur }Y_n\\;\\;(\\text{LT})",
    "intuition": "À long terme, créer 10 % de monnaie en plus fait monter les prix d'environ 10 %, et ne change pas le PIB réel. À court terme, ce n'est pas le cas.",
    "read": "« À long terme, la croissance de la monnaie ≈ l'inflation, et la monnaie ne change pas Yₙ. »",
    "vars": [
     [
      "\\Delta M/M",
      "taux de croissance de la masse monétaire"
     ],
     [
      "\\pi",
      "inflation"
     ]
    ],
    "effects": [
     "↑ ΔM/M ⇒ ↑ π (LT) ; Y_n inchangé.",
     "À court terme (surprise) ⇒ effet réel transitoire."
    ],
    "example": "Un pays imprime 20 % de monnaie en plus de manière durable : à LT, ses prix augmentent d'environ 20 % et son PIB réel est le même qu'avant."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "On double tous les billets en circulation.\n- Tous les prix finissent par doubler : personne n'est plus riche en réalité.\n- Mais pendant la transition, ceux qui reçoivent la nouvelle monnaie en premier dépensent plus : l'activité bouge un peu.",
  "graphs": [
   "demand_shock"
  ],
  "figs": [
   {
    "src": "img/c9-neutralite-monetaire.jpg",
    "caption": "Neutralité monétaire dans le long terme (110 pays, 1960-90)",
    "note": "Gauche : croissance de M2 et inflation : forte corrélation positive (ΔM/M ≈ π dans le LT).\n\nDroite : croissance de M2 et croissance du PIB réel : aucune corrélation ⇒ neutralité monétaire."
   }
  ],
  "proofs": [],
  "remember": [
   "Choc de demande non anticipé : effets réels à CT ; anticipé : pas d'effet réel.",
   "LT : dichotomie classique, neutralité monétaire (ΔM/M ≈ π, aucun effet sur Yₙ, uₙ).",
   "Entreprises gagnantes / salariés perdants lors d'un choc non anticipé (salaire réel baisse)."
  ],
  "explanation": "#### En une phrase\nUn choc de demande surprise agit sur la production à court terme, mais à long terme il ne change que les prix : c'est la **neutralité monétaire**.\n\n#### Le résumé du mécanisme\n**Résumé.**\n- L'ajustement du CT vers le LT se fait par **déplacement successif de l'OACT**.\n- Chaque déplacement correspond à **une révision des anticipations d'inflation**.\n- Le processus d'ajustement dépend de **la vitesse de révision des anticipations**.\n- Cette vitesse dépend du **degré de rationalité** et de l'**information** des agents.\n\n#### Les 4 résultats\n**Résultats :**\n1. **Un choc expansionniste sur la demande agrégée non anticipé a des effets réels dans le CT.** (Effet réel : sur l'emploi, le chômage, la production, etc. ; effet nominal : ne touche que les prix.)\n2. **Un choc complètement anticipé n'a pas d'effet réel dans le CT.**\n3. **La magnitude des effets réels transitoires dépend de la précision des anticipations.** Il est donc crucial de savoir si les agents vont anticiper, ou non, le choc de demande… Cela dépend beaucoup du contexte (réputation de la BC, cycle électoral, parti politique, contexte international, etc.).\n   - *Remarque :* quand les ménages et les firmes se trompent dans leurs anticipations, leur bien-être ou leurs profits baissent. Par exemple : des marges de monopole inadéquates (trop basses ou trop élevées), ou des salaires réels trop bas. Se tromper est donc une stratégie dominée (perdante)… qui disparaît à long terme.\n   - Dans le modèle du cours, **les entreprises profitent des chocs non anticipés**, alors que **les salariés sont les perdants**. En effet, leur salaire est fixé en \\(t-1\\) sur \\(\\pi^a_t<\\pi_t\\) : leur salaire réel en \\(t\\) baisse (→ grève).\n4. **La « dichotomie classique » : dans le LT, les chocs de demande n'ont pas d'effet réel.** Seules les variables nominales (prix, inflation, taux directeurs) changent.\n   - Les politiques monétaires et budgétaires **ne peuvent pas modifier les variables structurelles** (PIB \\(Y_n\\), chômage \\(u_n\\), etc.) ; elles n'ont d'effets qu'à CT.\n   - Elles peuvent servir à **stabiliser l'économie** soumise à des chocs transitoires (= stabiliser les fluctuations de CT).\n   - **Il y a neutralité monétaire dans le long terme** mais pas dans le court terme.\n\n#### La preuve dans les données\n**Évidence sur la neutralité monétaire dans le long terme.** Dans les données (110 pays, 1960-90) :\n- à gauche : une **corrélation positive et élevée** entre croissance monétaire (M2) et inflation (\\(\\Delta M/M\\approx\\pi\\) dans le LT) ;\n- à droite : **aucune corrélation** entre croissance monétaire et croissance de la production réelle (« pas d'effet réel » de M sur l'offre Y : **neutralité monétaire**).\n\n> **Imagine qu'on ajoute un zéro sur tous les billets et tous les prix.** Tu n'es ni plus riche ni plus pauvre : seuls les chiffres ont changé. C'est la neutralité monétaire à long terme.",
  "short": "Un choc de demande surprise agit sur la production à court terme, mais à long terme il ne change que les prix :",
  "graph": "demand_shock"
 },
 {
  "id": "9.2.2",
  "title": "Chocs sur l'offre agrégée",
  "type": "point",
  "formulas": [
   {
    "title": "Nouvel équilibre structurel après une hausse de TFP",
    "tex": "\\omega^*=\\frac{A_\\infty F'_L(N_{n,\\infty},K)}{1+m}\\;\\Longrightarrow\\;Y_{n,\\infty}=A_\\infty F(N_{n,\\infty},K)\\;\\Longrightarrow\\;E_\\infty=DA_\\infty\\cap OACT_\\infty",
    "intuition": "On refait WS-PS avec la nouvelle productivité A∞ : on trouve le nouvel emploi structurel, puis le nouveau PIB structurel. L'équilibre final est à l'intersection de la DA et de la nouvelle offre de LT.",
    "read": "« WS-PS avec A∞ donne Nₙ,∞, puis Yₙ,∞, puis le nouvel équilibre E∞. »",
    "vars": [
     [
      "A_\\infty",
      "nouvelle productivité"
     ],
     [
      "N_{n,\\infty}",
      "nouvel emploi structurel"
     ],
     [
      "Y_{n,\\infty}",
      "nouveau PIB structurel"
     ]
    ],
    "effects": [
     "↑ A ⇒ ↑ N_n, ↑ Y_n ; à DA donnée, ↓ π_∞ (le même panier de demande est atteint avec des prix plus bas)."
    ],
    "example": "A passe de 1 à 1,02 ; Y_n passe de 100 à environ 104 (modèle linéaire du graphique) ; π_∞ baisse."
   },
   {
    "title": "Choc de TFP : en t puis en t+1",
    "tex": "\\underbrace{OACT_t:\\ \\pi_t=\\pi_0+\\lambda(Y_t-Y_{n,\\infty})}_{\\text{en }t\\text{ (juste après le choc)}}\\qquad\\underbrace{OACT_{t+1}:\\ \\pi_{t+1}=\\pi_\\infty+\\lambda(Y_{t+1}-Y_{n,\\infty})}_{\\text{en }t+1\\text{ : ils ont appris !}}\\ \\Rightarrow\\ E_{t+1}=E_\\infty",
    "intuition": "En t, les agents rationnels non informés prennent encore le PIB structurel de départ et prédisent π₀ ; l'OACT passe par (Yₙ,∞ , π₀). En t+1, ils ont appris : l'OACT passe par (Yₙ,∞ , π∞) et on est en E∞.",
    "read": "« En t, l'OACT passe par (Yₙ,∞ ; π₀) ; en t+1, par (Yₙ,∞ ; π∞), et on est en E∞. »",
    "vars": [
     [
      "Y_{n,\\infty}",
      "nouveau PIB structurel (output gap mesuré par rapport à lui)"
     ],
     [
      "\\pi_0,\\;\\pi_\\infty",
      "inflations initiale et finale"
     ]
    ],
    "effects": [
     "En t : Y_0 < Y_t < Y_{n,∞} et π_∞ < π_t < π_0 (convergence « en escalier » vers E_∞).",
     "En t+1 : E_{t+1} = E_∞ (Y = Y_{n,∞}, π = π_∞ < π_0)."
    ],
    "example": "Y_{n,0} = 100 → Y_{n,∞} = 104 ; π_0 = 2 % → π_∞ ≈ 0,65 % (DA : Y = 100 − 3(π − 2)). En t : Y_t ≈ 101,7 et π_t ≈ 1,4 % ; en t+1 : Y = 104, π ≈ 0,65 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une nouvelle technologie arrive sans que personne l'ait prévue : les entreprises produisent à moindre coût.\n1. Tout de suite, leurs prix ne baissent qu'en partie (les salaires et les prévisions sont déjà fixés), et la production augmente.\n2. À la période suivante, salaires et prix s'ajustent.\n3. L'économie se stabilise à une production plus élevée et une inflation plus basse.",
  "graphs": [
   "tfp_dynamic"
  ],
  "figs": [
   {
    "src": "img/c9-choc-tfp-schema.jpg",
    "caption": "Choc de TFP (schéma du cours) : marché du travail et marché des produits",
    "note": "PS monte de PS₀ à PS∞ : Nₙ,₀ → Nₙ,∞ ; OALT₀ → OALT∞.\n\nEn t : Eₜ = OACTₜ ∩ DA ; en t+1 : E_{t+1} = E∞ (convergence). Agents rationnels et non informés."
   }
  ],
  "proofs": [],
  "remember": [
   "Chocs d'offre : transitoires (OACT seul) ou permanents (OACT + OALT) ; il faut redéfinir Yₙ (PIB potentiel par WS-PS).",
   "TFP ↑ (non anticipé, rationnels non informés) : en t, OACTₜ passe par (Yₙ,∞, π₀) ; en t+1, par (Yₙ,∞, π∞) ⇒ E∞.",
   "Effet : ↑ Yₙ, ↓ π∞."
  ],
  "explanation": "#### En une phrase\nUn choc d'offre (par ex. un progrès technique) change ce que l'économie peut produire ; il déplace l'OACT, et parfois aussi l'OALT.\n\n#### D'où viennent les chocs d'offre ?\nLes **chocs d'offre** (exogènes ou liés à une intervention) touchent les fondamentaux de l'**OALT** et/ou de l'**OACT** :\n- le **marché des facteurs** ⇒ choc sur [PS] et sur \\(F(\\cdot)\\) ;\n- les **négociations salariales** ⇒ choc sur [WS] ;\n- la **fonction de production** ⇒ choc sur [PS] et sur \\(F(\\cdot)\\) ;\n- les **anticipations d'inflation** ⇒ choc sur l'**OACT** ;\n- l'**intensité de la concurrence entre firmes** ⇒ choc sur [PS].\n\n**Exemples :** progrès technique (\\(A\\)), productivité du travail (éducation), prix des matières premières, destruction du stock de capital (guerre, catastrophe naturelle), dérégulation du marché des biens, « Paix du travail » (1937), accords de Grenelle (mai 68), etc.\n\n#### Transitoire ou permanent ?\n**Conceptuellement, il faut distinguer** :\n- les chocs **transitoires**, qui touchent **seulement l'OACT** ;\n- les chocs **permanents**, qui touchent **l'OACT et l'OALT**.\n\nTechniquement, ils sont un peu **plus difficiles à résoudre** que les chocs de DA. Pourquoi ? Il faut savoir, à chaque période, ce que serait la production sans erreur d'anticipation. Dans l'OACT (côté output gap), **le PIB structurel doit être remplacé par un PIB potentiel déterminé par WS-PS**.\n\n#### Exemple : une hausse de la TFP\n**Exemple de résolution : augmentation de TFP** (choc non anticipé, agents rationnels). Il faut combiner l'analyse OA/DA avec l'ajustement sur le marché du travail WS/PS, et **réécrire les relations WS/PS et OA en explicitant \\(A\\)**.\n\n**Le long terme :** on refait WS-PS avec \\(A_\\infty\\) → nouvel emploi \\(N_{n,\\infty}\\) → nouveau PIB \\(Y_{n,\\infty}\\) → \\(E_\\infty\\).\n\n**Trouver l'équilibre conjoncturel \\(E_t=DA_t\\cap OACT_t\\) (agents rationnels non informés) :**\n1. **Modèle prédictif de l'inflation** (choc non anticipé avec agents rationnels) : \\(DA(\\pi^a_t)=Y_{n,0}\\Rightarrow\\pi^a_t=\\pi_0\\). Ils prennent \\(Y_{n,0}\\), car ils ne savent pas qu'il y aura un choc !\n2. **OACT\\(_t\\) :** \\(\\pi_t=\\pi_0+\\lambda\\,(Y_t-Y_{n,\\infty})\\) → la courbe passe par \\(Y_{n,\\infty}\\) et \\(\\pi_0\\).\n3. \\(E_t=DA\\cap OACT_t\\).\n4. En \\(t+1\\), ils ont appris : l'OACT passe par \\((Y_{n,\\infty},\\pi_\\infty)\\), et on est en \\(E_\\infty\\).\n\n#### Le mécanisme concret\n**Intuition des mécanismes d'ajustement.** Pour l'ajustement d'OA, on regarde les 3 équations de la boucle prix-salaire et l'ajustement des ventes (WS, PS, ventes) :\n1. **Choc expansionniste d'offre** ⇒ **baisse des coûts** (productivité et salaires nominaux) ;\n2. ⇒ **baisse de \\(P\\)** (les firmes ajustent leur prix) et **augmentation des ventes** (**effet ambigu sur l'emploi**) ;\n3. ⇒ l’OA se déplace vers la droite et la quantité demandée augmente dans le court terme (on **glisse le long de la DA** : la courbe DA elle-même ne bouge pas) ;\n4. ⇒ \\(W\\) diminue (au round de négociation suivant) ⇒ \\(P\\) diminue ⇒ (…) ;\n5. ⇒ **l'OA retourne au structurel**.",
  "short": "Un choc d'offre (par ex. un progrès technique) change ce que l'économie peut produire ; il déplace l'OACT, et parfois aussi l'OALT.",
  "graph": "tfp_dynamic"
 },
 {
  "id": "9.2.3",
  "title": "Choc sur les anticipations",
  "type": "point",
  "formulas": [
   {
    "title": "Choc d'anticipations, BC inchangée",
    "tex": "\\pi_t<\\bar\\pi=\\pi^a_t\\qquad\\text{et}\\qquad Y_t<Y_n\\ (\\text{output gap négatif})",
    "intuition": "L'OACT est ancrée sur π̄ (trop haut), mais la DA reste DA₁ : l'équilibre se trouve plus haut que π₀ (inflation plus élevée) mais avec une production en dessous de Yₙ. Les marchés se sont trompés (πₜ < π̄).",
    "read": "« L'inflation réalisée est sous l'inflation prévue, et la production est sous Yₙ. »",
    "vars": [
     [
      "\\bar\\pi",
      "inflation anticipée par les marchés"
     ],
     [
      "\\pi_t",
      "inflation réalisée"
     ],
     [
      "Y_t-Y_n",
      "output gap (négatif)"
     ]
    ],
    "effects": [
     "Inflation ↑ (π_0 < π_t < π̄), PIB ↓ (Y_t < Y_n) : stagflation / récession.",
     "Plus l'écart π̄ − π_0 est grand, plus la récession est profonde."
    ],
    "example": "π_0 = 2 %, π̄ = 4 %, b = 3, λ = 0,25 : Y_t − Y_n = −3 × 2/(1 + 0,75) ≈ −3,4 ; π_t = 4 + 0,25 × (−3,4) ≈ 3,1 %."
   },
   {
    "title": "Choc d'anticipations, la BC accommode",
    "tex": "DA_1\\to DA_2\\;\\Longrightarrow\\;Y_t=Y_n\\quad\\text{et}\\quad\\pi_t=\\bar\\pi=\\pi^a_t",
    "intuition": "La BC baisse son taux directeur pour valider les anticipations : la demande monte juste assez pour que l'économie reste à Yₙ. L'inflation prévue se réalise : c'est une prophétie auto-réalisatrice.",
    "read": "« La DA passe de DA₁ à DA₂ : la production reste à Yₙ et l'inflation égale celle prévue. »",
    "vars": [
     [
      "DA_1,\\;DA_2",
      "demandes avant et après la baisse de i*"
     ]
    ],
    "effects": [
     "Pas d'output gap ; π_t = π̄ (inflation plus élevée)."
    ],
    "example": "π̄ = 4 % : la BC déplace DA pour que DA₂(4 %) = Y_n ⇒ Y_t = Y_n et π_t = 4 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Tout le monde pense que la banque centrale va baisser ses taux : les syndicats exigent plus d'augmentation, les entreprises montent leurs prix.\n- Si la banque centrale ne bouge pas : l'économie se refroidit (récession).\n- Si elle baisse quand même ses taux : elle valide l'inflation prévue.\n\nDans les deux cas, c'est coûteux : d'où l'importance d'une communication crédible.",
  "graphs": [
   "expect_shock"
  ],
  "figs": [
   {
    "src": "img/c9-anticipations-sans-bc.jpg",
    "caption": "BC inchangée : récession et inflation",
    "note": "OACT ancrée sur π̄ ; DA₁ inchangée.\n\nEₜ au-dessus de E₀ en inflation, mais Yₜ < Yₙ (output gap négatif) et πₜ < π̄ (erreur d'anticipation)."
   },
   {
    "src": "img/c9-anticipations-bc-baisse.jpg",
    "caption": "BC baisse i* : stagflation, prophétie auto-réalisatrice",
    "note": "DA₁ → DA₂ ; Eₜ sur la verticale Yₙ.\n\nπₜ = π̄ = πᵃₜ : pas d'erreur d'anticipation, pas d'output gap."
   }
  ],
  "proofs": [],
  "remember": [
   "Choc d'anticipations (π̄ > π₀) : BC inchangée ⇒ Yₜ < Yₙ, πₜ < π̄ (récession + inflation) ; BC baisse i* ⇒ DA₁ → DA₂, Yₜ = Yₙ, πₜ = π̄ (prophétie auto-réalisatrice, politique monétaire endogène).",
   "Parade : engagement crédible et transparence de la BC."
  ],
  "explanation": "#### En une phrase\nSi les marchés croient à tort que la banque centrale va baisser ses taux, ils prévoient plus d'inflation ; la banque centrale doit alors choisir entre une récession et valider cette inflation.\n\n#### Le scénario\n**Scénario.**\n- Avant la date \\(t\\), le régime macroéconomique est stationnaire \\((Y_n,\\pi_0)=E_0\\).\n- **La BC souhaite laisser inchangée la courbe \\(DA_1\\)** : elle ne veut pas baisser son taux directeur \\(i^*\\).\n- **Mais à la fin de l'année \\(t-1\\), les marchés révisent à la hausse leur anticipation d'inflation du niveau \\(\\pi_0\\) au niveau \\(\\bar\\pi>\\pi_0\\).**\n- La raison : **les marchés croient que \\(DA_1\\) va s'expandre en \\(DA_2\\)** (ils croient qu'une baisse du taux directeur va avoir lieu).\n\n→ Les marchés anticipent **un switch de DA, alors que ce n'est pas le souhait de la BC. Cette erreur va créer de l'inflation !** (Par exemple sous l'effet de la propagande d'un dirigeant — dans le cours, Trump — qui annonce que la BC va baisser \\(i^*\\), alors qu'elle n'a jamais dit cela.)\n\n**Quel est l'effet de ce choc ?** Deux cas.\n\n#### Cas A : la BC ne bouge pas\n**Cas A : la BC ne change pas son taux directeur et maintient \\(DA_1\\).**\n- L'OACT est ancrée sur \\(\\bar\\pi\\) (trop haut), mais la demande reste \\(DA_1\\).\n- À la date \\(t\\), le PIB va baisser et les prix vont augmenter à un niveau \\(\\pi_t\\) ⇒ **contraction réelle et inflation !**\n- **Output gap négatif ⇒ plus de chômage et inflation ⇒ récession** (il est très coûteux pour l'économie de maintenir les taux inchangés).\n- **Pour éviter cette récession, la BC devrait-elle changer ses plans et baisser les taux directeurs ?** Mais cela pose un problème de **crédibilité** : elle dit qu'elle ne baisse pas ses taux, puis les baisse quand même…\n\n#### Cas B : la BC cède et baisse son taux\n**Cas B : la BC réagit à cette menace de récession en baissant son taux directeur.**\n- Elle déplace \\(DA_1\\) en \\(DA_2\\) ⇒ le PIB reste à son niveau structurel, et il y a de l'inflation.\n- **C'est une situation dite de stagflation.**\n- Le niveau des prix \\(\\pi_t\\) est égal à \\(\\bar\\pi=\\pi^a_t\\). Ainsi, les anticipations des marchés sont validées ex-post (après coup) !\n\n#### Ce qu'il faut en retenir\n**L'inflation résulte alors d'une prophétie auto-réalisatrice.**\n- La conduite de la politique monétaire « échappe » au contrôle de la banque centrale : elle « répond » aux attentes des marchés.\n- **La récession est évitée !** NB : la politique monétaire doit s'aligner avec les prévisions des marchés !\n- Cet exemple montre que **la politique monétaire est dans certains cas endogène** (elle est dictée par le système, pas choisie librement).\n\nCe danger de **spirale inflationniste** est évité si la banque centrale :\n- **s'engage à contrôler l'inflation… et s'y tient afin d'invalider les anticipations des agents** (mais cela peut poser un problème de crédibilité…) ;\n- a aussi une **grande transparence de la communication**.\n\n**Exemple historique :** cela illustre bien **le régime macroéconomique après le premier choc pétrolier (73-85)**. La situation ne s'est pas répétée en Europe après le choc pétrolier de 2007, car la BCE a mené une communication réussie.\n\n> **Imagine une rumeur dans une cour d'école** : « demain, pas de devoirs ! ». Si le prof dément, des élèves sont pris au dépourvu (récession). S'il cède, la rumeur devient vraie (prophétie auto-réalisatrice). Mieux vaut un prof dont la parole est claire et crue de tous.",
  "short": "Si les marchés croient à tort que la banque centrale va baisser ses taux, ils prévoient plus d'inflation ; la banque centrale doit alors choisir entre une récession et valider cette inflation.",
  "graph": "expect_shock"
 },
 {
  "id": "9.3",
  "title": "Inflation et banque centrale",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCette section répond à trois grandes questions : **pourquoi l'inflation est-elle coûteuse ?** (9.3.1), **combien coûte sa réduction ?** (ratio de sacrifice, 9.3.2) et **pourquoi la crédibilité de la banque centrale est-elle essentielle ?** (9.3.3). Ensuite, on met cette histoire de confiance en équations avec le **modèle de Barro-Gordon** (9.3.4 et 9.3.5), et on cherche les **solutions** (9.3.6).",
  "short": "Cette section répond à trois questions : pourquoi l'inflation est-elle coûteuse ?",
  "graph": null
 },
 {
  "id": "9.3.1",
  "title": "Les coûts économiques de l'inflation",
  "type": "point",
  "formulas": [
   {
    "title": "Relation de Fisher",
    "tex": "r=i-\\pi",
    "intuition": "Le taux d'intérêt réel est le taux nominal moins l'inflation.",
    "read": "« Le taux réel égale le taux nominal moins l'inflation. »",
    "vars": [
     [
      "r",
      "taux d'intérêt réel"
     ],
     [
      "i",
      "taux nominal"
     ],
     [
      "\\pi",
      "inflation"
     ]
    ],
    "effects": [
     "↑ π (à i donné) ⇒ ↓ r.",
     "Rendement réel d'un compte courant (i = 0) : −π."
    ],
    "example": "i = 3 %, π = 2 % ⇒ r = 1 %. Compte courant (i = 0) avec π = 3 % ⇒ r = −3 %."
   },
   {
    "title": "Les quatre coûts de l'inflation",
    "tex": "\\text{(1) rendement réel de la monnaie}=-\\pi\\quad\\text{(2) pouvoir d'achat}\\downarrow\\quad\\text{(3) redistribution via }r=i-\\pi\\quad\\text{(4) volatilité de }\\pi\\uparrow\\Rightarrow I\\downarrow",
    "intuition": "L'inflation (1) taxe ceux qui gardent du cash ; (2) rogne les revenus fixés en nominal ; (3) enrichit les emprunteurs au détriment des prêteurs ; (4) rend les prix moins lisibles et décourage l'investissement.",
    "read": "« (1) le cash perd π ; (2) le pouvoir d'achat baisse ; (3) on redistribue via r = i − π ; (4) plus de volatilité, moins d'investissement. »",
    "vars": [
     [
      "\\pi",
      "inflation"
     ],
     [
      "r=i-\\pi",
      "taux réel"
     ]
    ],
    "effects": [
     "↑ π ⇒ ↓ valeur réelle du cash, des retraites nominales, des créances.",
     "↑ π ⇒ ↑ volatilité ⇒ ↓ I."
    ],
    "example": "Une retraite de 2 000 CHF fixe avec 5 % d'inflation par an perd environ 100 CHF de pouvoir d'achat chaque année."
   },
   {
    "title": "Zero lower bound : taux réel de long terme",
    "tex": "i^*\\ge0\\;\\Longrightarrow\\;r_{LT}=0+\\Delta-\\pi^a_{LT}\\ \\ (\\text{valeur minimale atteignable})",
    "intuition": "Quand les marchés anticipent de la déflation, le taux réel monte même si la BC met son taux directeur à zéro. On ne peut plus agir : les marchés continuent à anticiper la déflation → spirale.",
    "read": "« Le taux directeur ne descend pas sous 0, donc le taux réel ne descend pas sous Δ − πᵃ_LT. »",
    "vars": [
     [
      "i^*",
      "taux directeur (≥ 0)"
     ],
     [
      "\\Delta",
      "prime"
     ],
     [
      "\\pi^a_{LT}",
      "inflation anticipée de LT (ici < 0)"
     ]
    ],
    "effects": [
     "↓ π^a_LT (plus de déflation anticipée) ⇒ ↑ r_LT, même avec i* = 0.",
     "Cercle vicieux : ↑ r_LT ⇒ ↓ C, ↓↓ I ⇒ ↓ DA ⇒ ↓ π ⇒ ↓ π^a ⇒ …"
    ],
    "example": "Δ = 1 % et π^a_LT = −2 % ⇒ r_LT ≥ 0 + 1 − (−2) = 3 %, même si i* = 0. La BC ne peut pas faire descendre le taux réel en dessous de 3 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si tout baisse de prix :\n1. personne n'achète aujourd'hui (« ce sera moins cher demain ») ;\n2. les entreprises vendent moins et licencient ;\n3. la demande baisse encore : la déflation s'auto-entretient.\n\nEt la banque centrale, déjà à taux zéro, n'a plus de levier. C'est pourquoi une petite inflation positive (2 %) donne une marge de manœuvre.",
  "graphs": [
   "zlb"
  ],
  "figs": [
   {
    "src": "img/c9-spirale-deflationniste.jpg",
    "caption": "Spirale déflationniste et zero lower bound",
    "note": "πᵃ_LT < 0 ⇒ r_LT ↑ ⇒ C ↓, I ↓↓ ⇒ DA ↓ ⇒ πₜ < 0 (auto-réalisateur).\n\nLa BC ne peut pas descendre i* en dessous de 0 : r_LT = 0 + Δ − πᵃ_LT ; les marchés continuent d'anticiper la déflation."
   }
  ],
  "proofs": [],
  "remember": [
   "Fisher : r = i − π. 4 coûts : taxe sur le cash, érosion du pouvoir d'achat, redistribution (emprunteurs gagnants), volatilité (↓ I).",
   "Trop d'inflation ⇒ BC resserre ⇒ output gap < 0 ; déflation pire : spirale déflationniste, ZLB (r_LT = Δ − πᵃ_LT).",
   "Cible π* = 2 % pour se protéger des deux risques."
  ],
  "explanation": "#### En une phrase\nTrop d'inflation coûte cher (cash, retraites, épargnants, investissement) ; mais la déflation est encore pire. D'où la cible de 2 %.\n\n#### L'outil clé : la relation de Fisher\n**La relation de Fisher est cruciale pour comprendre les coûts de l'inflation** (rappel : Fisher : \\(r=i-\\pi\\)).\n\nEn mots : le taux réel = le taux nominal − l'inflation.\n\n#### Les 4 coûts de l'inflation\n**4 raisons pour lesquelles l'inflation a des effets (coûteux) sur l'économie :**\n1. **Taxe inflationniste sur les ménages** : le liquide « rapporte » \\(-\\pi\\) en termes réels, donc le garder **coûte** \\(\\pi\\). Le **seigneuriage** est une taxe indirecte ! (Le rendement du compte courant est \\(0-\\pi\\).)\n2. **Érosion du pouvoir d'achat des ménages** dont :\n   - le revenu nominal est fixe (par exemple les retraités ont des rentes → leur pouvoir d'achat baisse avec l'inflation) ;\n   - le salaire est ajusté avec retard à l'inflation (viscosité nominale de CT).\n3. **Effet redistributif** : les contrats de dette sont écrits en nominal et rarement indexés sur l'inflation ⇒\n   - **gains pour les ménages emprunteurs nets** (ils remboursent moins en réel) ;\n   - **pertes pour les ménages créditeurs nets** (\\(r=i-\\pi\\)).\n4. **Volatilité de l'inflation** : elle augmente avec son niveau. Cela :\n   - nuit à l'**investissement** \\(I\\) (incertitude sur le taux d'intérêt réel \\(r=i-\\pi\\) ; rappel : les investissements sont très sensibles aux risques) ;\n   - détériore **la qualité du signal lié aux prix relatifs** (= la rareté relative des biens devient difficile à lire).\n\n#### L'inflation et les élections\n**Sanction électorale :** dans les données, on observe une **corrélation négative entre chance de réélection et inflation**. (Biden vs Trump, élection de 2024 aux États-Unis : une forte inflation pendant un mandat diminue les chances d'être réélu. Il y a eu beaucoup d'inflation pendant le mandat de Biden, juste après le Covid : le cours se demande si c'est une des raisons pour lesquelles Trump a été réélu.)\n\n#### Trop d'inflation… mais la déflation est pire\n- **Trop d'inflation est néfaste.** Si \\(\\pi^a_t\\gg0\\) ⇒ \\(i^*\\uparrow\\uparrow\\) ⇒ DA \\(\\downarrow\\) ⇒ \\(\\pi_t\\downarrow\\) ⇒ **output gap négatif**, mais **la déflation est encore pire !**\n- **Spirale déflationniste et politique monétaire inopérante** (\\(r=i-\\pi\\)) :\n  1. \\(\\pi^a_{LT}<0\\) (on prévoit des baisses de prix) ;\n  2. \\(r_{LT}\\uparrow\\) ;\n  3. \\(C\\downarrow\\), \\(I\\downarrow\\downarrow\\) ;\n  4. DA \\(\\downarrow\\) ;\n  5. \\(\\pi_t<0\\) (auto-réalisateur).\n- Le mécanisme de départ : les gens **reportent leurs achats** (« ce sera moins cher demain »).\n- La BC baisse \\(i^*\\downarrow\\), mais **\\(i^*\\) ne peut pas descendre plus bas que 0 (« zero lower bound »)**. Le taux réel minimum est alors \\(r_{LT}=0+\\Delta-\\pi^a_{LT}\\).\n- **Exemple réel : le Japon après 1995.** Prix qui baissent, taux déjà à zéro, et une économie qui n'arrive pas à repartir pendant des années.\n\n!> **Pour mitiger le risque de haute vs basse inflation → cible inflationniste \\(\\pi^*=2\\,\\%\\).**\n\n> **Imagine un magasin où tout sera moins cher demain.** Personne n'achète aujourd'hui. Le magasin vend moins, licencie, et les gens ont encore moins d'argent : la spirale s'emballe.",
  "short": "Trop d'inflation coûte cher (cash, retraites, épargnants, investissement) ; mais la déflation est encore pire.",
  "graph": "zlb"
 },
 {
  "id": "9.3.2",
  "title": "Lutte contre l'inflation",
  "type": "point",
  "formulas": [
   {
    "title": "Ratio de sacrifice",
    "tex": "SR=\\frac{\\text{Cumul des excès de chômage par rapport à }u_n}{\\text{réduction d'inflation}}=\\frac{(u_1-u_n)+(u_2-u_n)+\\dots}{\\pi_0-\\pi_\\infty}",
    "intuition": "On additionne tous les points de chômage « en trop » pendant la désinflation, et on divise par le nombre de points d'inflation qu'on a réussi à enlever : c'est le prix de chaque point de désinflation, en points de chômage.",
    "read": "« SR = total des points de chômage en trop, divisé par les points d'inflation enlevés. »",
    "vars": [
     [
      "u_t-u_n",
      "excès de chômage en t"
     ],
     [
      "\\pi_0",
      "inflation de départ"
     ],
     [
      "\\pi_\\infty",
      "inflation finale (objectif)"
     ]
    ],
    "effects": [
     "↑ crédibilité de l'annonce ⇒ ↓ SR (SR = 0 si l'annonce est parfaitement crédible).",
     "Anticipations adaptatives (annonce non crédible) ⇒ SR plus élevé."
    ],
    "example": "Désinflation de 8 points (de 10 % à 2 %) avec 4 + 3 + 1 = 8 points de chômage excédentaire cumulés ⇒ SR = 8/8 = 1."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Pour faire baisser l'inflation de 8 à 2 % :\n- si les agents n'y croient pas, il faut les « convaincre » par une récession : chaque point de désinflation coûte environ 1,2 point de chômage cumulé (Volcker) ;\n- si les agents y croient dès l'annonce, les salaires s'ajustent tout de suite et le coût est nul.",
  "graphs": [
   "sacrifice",
   "volcker"
  ],
  "figs": [
   {
    "src": "img/c9-desinflation-credible.jpg",
    "caption": "Désinflation avec annonce crédible",
    "note": "DA₁ → DA₂ ; πᵃ₁ = π∞ ⇒ OACT_{t+1} passe directement par E_LT.\n\nConvergence directe et sans récession, SR = 0."
   },
   {
    "src": "img/c9-desinflation-non-credible.jpg",
    "caption": "Désinflation avec annonce non crédible (anticipations adaptatives)",
    "note": "OACT_{t+1}, OACT_{t+2}, … baissent progressivement ; E₁, E₂, E₃ … → E_LT ; output gaps négatifs.\n\nRatio = [(u₁−uₙ) + (u₂−uₙ) + …]/(π₀ − π∞)."
   },
   {
    "src": "img/c9-volcker-tableau.jpg",
    "caption": "États-Unis 1979-1985 : désinflation et chômage",
    "note": "Croissance du PIB (2,5 ; −0,5 ; 1,8 ; −2,2 ; 3,9 ; 6,2 ; 3,2), chômage (5,8 ; 7,1 ; 7,6 ; 9,7 ; 9,6 ; 7,5 ; 7,2), inflation (13,3 ; 12,5 ; 8,9 ; 3,8 ; 3,8 ; 3,9 ; 3,8).\n\nChômage excédentaire accumulé (1,0 ; 2,6 ; 6,3 ; 9,9 ; 11,4 ; 12,6), désinflation cumulée (0,8 ; 4,4 ; 9,5 ; 9,5 ; 9,4 ; 9,5), ratio de sacrifice (1,2 ; 0,6 ; 0,7 ; 1,0 ; 1,2 ; 1,3)."
   }
  ],
  "proofs": [
   {
    "title": "Complément : SR dans la version linéaire du graphique « sacrifice »",
    "steps": [
     {
      "text": "DA₂ linéaire passant par (Yₙ, π∞) : Y − Yₙ = −b(π − π∞). OACT : π = πᵃ + λ(Y − Yₙ). Avec e = πᵃ − π∞ :",
      "tex": "Y_t-Y_n=\\frac{-b\\,e_t}{1+b\\lambda},\\qquad \\pi_t-\\pi_\\infty=\\frac{e_t}{1+b\\lambda}"
     },
     {
      "text": "Anticipations : πᵃₜ₊₁ = (1 − c) πₜ + c π∞ (c = crédibilité, c = 0 adaptatif, c = 1 parfaitement crédible).",
      "tex": "e_{t+1}=(1-c)\\,\\frac{e_t}{1+b\\lambda},\\qquad e_0=(1-c)(\\pi_0-\\pi_\\infty)"
     },
     {
      "text": "Okun (avec L = 100) : l'excès de chômage en points = −(Yₜ − Yₙ). On somme sur toutes les périodes :",
      "tex": "SR=\\frac{\\sum_t -(Y_t-Y_n)}{\\pi_0-\\pi_\\infty}=\\frac{b\\,(1-c)}{b\\lambda+c}"
     },
     {
      "text": "Cas particuliers :",
      "tex": "c=1\\Rightarrow SR=0\\qquad\\text{et}\\qquad c=0\\Rightarrow SR=\\frac{1}{\\lambda}"
     }
    ]
   }
  ],
  "remember": [
   "SR = (cumul des excès de chômage par rapport à uₙ) / (réduction d'inflation).",
   "Annonce crédible ⇒ SR = 0 ; non crédible (adaptatives) ⇒ récession, SR > 0.",
   "Volcker (Sachs 1985) : SR = 10,4/(12,5 − 3,9) ≈ 1,21 ; tableau : SR = 11,4/9,4 ≈ 1,2 en 1984."
  ],
  "explanation": "#### En une phrase\nFaire baisser l'inflation coûte du chômage à court terme ; ce coût (le « ratio de sacrifice ») est d'autant plus petit que la banque centrale est crue.\n\n#### Pourquoi la désinflation coûte du chômage\n**Ratio de sacrifice.** L'OACT relie inflation et chômage. Donc **une désinflation aura un coût en termes de chômage à court terme, et ce coût disparaît dans le long terme**.\n\nPourquoi ?\n1. Réduire l'inflation correspond à une **contraction de la DA** (par des politiques monétaires).\n2. Cela crée, à court terme, un **excès de chômage au-dessus du niveau structurel**.\n\n#### Mesurer ce coût : le ratio de sacrifice\nLe **ratio de sacrifice (SR)** résume le coût de la désinflation : il indique **combien de points de % de chômage sont nécessaires pour réaliser une baisse donnée de l'inflation**.\n\\[SR=\\frac{(u_1-u_n)+(u_2-u_n)+\\dots}{\\pi_0-\\pi_\\infty}\\]\n\nEn mots : on additionne tous les points de chômage « en trop », puis on divise par le nombre de points d'inflation enlevés.\n\n#### Le rôle de la crédibilité\n**Rôle de la crédibilité.** Le ratio de sacrifice est **d'autant plus faible que les anticipations des prix par les agents sont correctes** (proches des anticipations rationnelles). C'est d'autant plus vrai que **l'annonce de politique de désinflation est crédible** !\n\n**Illustration graphique d'une annonce de politique de désinflation crédible vs non crédible :**\n- **Annonce crédible** (modèle prédictif informé : \\(DA_2(\\pi^a_1)=Y_n\\Rightarrow\\pi^a_1=\\pi_\\infty\\)) :\n  - **convergence directe et sans récession** ;\n  - \\(E_1=E_{LT}\\) ;\n  - **SR = 0**.\n- **Annonce non crédible** (anticipations adaptatives, années 70) :\n  - OACT\\(_{t+1}\\), OACT\\(_{t+2}\\), OACT\\(_{t+3}\\)… se déplacent **progressivement vers le bas** ;\n  - \\(E_1,E_2,E_3,\\dots\\to E_{LT}\\), avec des output gaps négatifs (\\(Y_1<Y_2<Y_3<\\dots<Y_n\\)) ;\n  - **Ratio** : \\(\\dfrac{(u_1-u_n)+(u_2-u_n)+(\\dots)}{\\pi_0-\\pi_\\infty}\\).\n\n#### Un cas réel : la récession Volcker\n**Le traumatisme de la récession Volcker.** Jeffrey Sachs (1985) a fait le calcul pour les USA au début des années 80 :\n- l'inflation est passée de **12,5 % en 1980 à 3,9 % seulement en 1984** ;\n- cela s'est accompagné d'un **cumul d'écarts au taux de chômage naturel de 10,4 %** (11,4 − 1,0) ;\n- soit un **ratio de sacrifice de 1,21** (= 10,4 / (12,5 − 3,9)).\n\nOn constate que **la désinflation a été source de chômage additionnel dans tous les pays**, même quand l'objectif de désinflation était largement annoncé par les gouvernements. → Cela laisse penser que **l'annonce de la désinflation n'était pas crédible**.\n\n> **Imagine un professeur qui annonce « dorénavant, les retards seront punis ».** Si les élèves le croient, ils arrivent à l'heure tout de suite : aucune punition n'est nécessaire (SR = 0). S'ils ne le croient pas, il faudra punir plusieurs fois avant qu'ils changent (coût élevé).",
  "short": "Faire baisser l'inflation coûte du chômage à court terme ; ce coût (le « ratio de sacrifice ») est d'autant plus petit que la banque centrale est crue.",
  "graph": "sacrifice"
 },
 {
  "id": "9.3.3",
  "title": "Problème de crédibilité",
  "type": "point",
  "formulas": [
   {
    "title": "Incohérence temporelle de la politique monétaire",
    "tex": "\\pi^a_t=\\pi_0\\quad\\text{et}\\quad DA_1\\to DA_2\\;\\Longrightarrow\\;Y_t>Y_n\\ \\ \\text{et}\\ \\ \\pi_t>\\pi_0",
    "intuition": "La BC annonce π₀, les agents la croient, puis la BC fait une expansion surprise : elle gagne un peu de production à court terme au prix d'une inflation plus élevée. Mais les agents le comprennent et ne la croient plus ensuite.",
    "read": "« Les agents prévoient π₀, la BC pousse la DA : la production dépasse Yₙ et l'inflation dépasse π₀. »",
    "vars": [
     [
      "\\pi_0",
      "cible annoncée"
     ],
     [
      "\\pi^a_t",
      "anticipation des agents"
     ]
    ],
    "effects": [
     "Surprise monétaire ⇒ Y_t > Y_n transitoirement, π_t > π_0 durablement.",
     "Répétée, elle détruit la crédibilité de la BC."
    ],
    "example": "π_0 = 2 % annoncé ; la BC baisse ses taux ⇒ Y_t = Y_n + 2 et π_t ≈ 2,4 % : gain d'activité éphémère, inflation plus élevée."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un entraîneur promet « pas de changement avant la fin du match », puis change la tactique à la dernière minute.\n- La première fois, ça marche.\n- Ensuite, les joueurs n'y croient plus, et l'équipe doit se battre plus fort pour rétablir la confiance.\n\nUne banque centrale crédible, c'est celle dont la parole vaut déjà action.",
  "graphs": [
   "bc_surprise"
  ],
  "figs": [
   {
    "src": "img/c9-keynesianisme-monetaire.jpg",
    "caption": "« Keynésianisme monétaire » : la BC surprend les agents",
    "note": "πᵃₜ = π₀ ; DA₁ → DA₂ (expansion monétaire surprise).\n\nEₜ : Yₜ > Yₙ et πₜ > π₀. Incohérence temporelle."
   },
   {
    "src": "img/c9-independance-bc.jpg",
    "caption": "Indépendance de la banque centrale et inflation (Alesina et Summers, 1993)",
    "note": "À droite = banque centrale plus indépendante. En bas = moins d’inflation.\n\nLa droite descend : l’Allemagne et la Suisse sont les plus indépendantes et ont la plus faible inflation."
   }
  ],
  "proofs": [],
  "remember": [
   "Années 50-60 : incohérence temporelle (surprise monétaire : Y > Yₙ, π > π₀).",
   "Années 70 : perte de crédibilité ⇒ (a) récession (SR) ou (b) spirale inflationniste / stagflation.",
   "Années 80 : BC autonomes, cible d'inflation, pas de cible d'output, transparence, règle de Taylor. 1990-2005 : Grande Modération. 2008 → : taux ≈ 0, QE, macroprudentiel, transition verte.",
   "Alesina et Summers (1993) : plus la BC est indépendante, plus l’inflation moyenne est basse (Allemagne, Suisse ≈ 3 %)."
  ],
  "explanation": "#### En une phrase\nUne banque centrale qui « triche » (surprend les gens) gagne un peu de production à court terme, mais perd la confiance ; regagner cette confiance coûte cher.\n\n#### Le problème\n**Vue d'ensemble.** L'exemple précédent montre que **les agents ne croient pas que les autorités monétaires vont effectivement mettre en place les politiques de réduction de l'inflation**.\n\nDeux questions : d'où vient ce problème de crédibilité ? Comment rétablir la crédibilité ?\n\n#### Les solutions proposées\n- **Milton Friedman** avait proposé d'inscrire **dans la constitution le taux de croissance annuel de la masse monétaire**.\n- La littérature sur la crédibilité propose de créer des **banques centrales indépendantes** (pour réduire la cible d'output gap), avec **beaucoup de transparence dans leur communication** (pour ancrer les anticipations).\n\n#### Est-ce que l'indépendance marche ? Les données\nAlesina et Summers (1993) ont donné une note d'**indépendance** à la banque centrale de chaque pays riche, puis ils ont regardé son inflation moyenne.\n- **Peu indépendante** (Nouvelle-Zélande, Espagne, Italie) : inflation moyenne de **7 à 8,5 %**.\n- **Très indépendante** (Allemagne, Suisse) : inflation moyenne d'environ **3 %**.\n\n!> Plus la banque centrale est indépendante du pouvoir politique, plus l'inflation est basse en moyenne.\n\n#### L'histoire, décennie par décennie\n**Intuition historique :**\n\n**Années 50-60 :** les banques centrales sont **assujetties au pouvoir politique** (≠ autonomes). Elles poursuivent **2 cibles contradictoires : output gap et inflation**.\n1. La BC annonce une cible d'inflation \\(\\pi_0\\) ;\n2. les agents la croient et fixent leur anticipation \\(\\pi^a_t=\\pi_0\\) ;\n3. la BC **surprend les agents avec une expansion monétaire** : l'output gap est positif et l'inflation est \\(\\pi_t>\\pi_0\\).\n\nOn parle de **l'incohérence temporelle de la politique monétaire** (« **Keynésianisme monétaire** ») : ce qu'on annonce aujourd'hui n'est pas ce qu'on aura envie de faire demain.\n\n**Années 70 : perte de crédibilité.**\n1. La BC annonce \\(\\pi_0\\) ;\n2. les agents ne la croient plus et anticipent \\(\\bar\\pi>\\pi_0\\).\n\n**2 scénarios possibles :**\n- **(a)** la BC ne fait pas d'expansion monétaire… Cela contracte le PIB \\(Y_t\\), mais permet de **rétablir graduellement la crédibilité**, car l'inflation réalisée \\(\\pi_t\\) est inférieure à \\(\\bar\\pi\\) ;\n- **(b)** la BC, pour limiter les pertes de production, fait quand même une expansion monétaire. Cela **valide ex-post les anticipations des agents mais mène à une spirale inflationniste** ! **Stagflation.**\n\n⇒ **Conclusion : la perte de crédibilité est coûteuse en termes d'inflation (cas b) ; et le rétablissement de la crédibilité l'est aussi (ratio de sacrifice, cas a)…**\n\n**Années 1980 :** rétablissement **rapide mais coûteux** de la crédibilité (en chômage), **grâce à l'autonomie des banques centrales** :\n- un **objectif d'inflation faible** et **pas de cible d'output gap** ;\n- une plus grande **transparence** dans la politique monétaire (pour stabiliser les anticipations) ;\n- un élément clé : l'établissement de **« règles de politique monétaire » comme la règle de Taylor**.\n\n**Années 1990 → milieu des années 2000 :** consolidation de l'**orthodoxie monétaire** et défense ferme de la crédibilité des banques centrales. C'est la **« Grande Modération »** (inflation faible et stable).\n\n**2008 → aujourd'hui :** de nouveaux défis pour les banques centrales :\n- **taux d'intérêt proche de zéro** et **assouplissement quantitatif** (programmes d'achat d'actifs) ;\n- **politiques macroprudentielles** (stabilité du système financier et des banques) ;\n- **transition verte** : les BC peuvent-elles (doivent-elles) rendre la politique monétaire « plus verte » ? Peuvent-elles (doivent-elles) limiter l'inflation potentiellement engendrée par la transition verte ?",
  "short": "Une banque centrale qui « triche » (surprend les gens) gagne un peu de production à court terme, mais perd la confiance ; regagner cette confiance coûte cher.",
  "graph": "bc_surprise"
 },
 {
  "id": "9.3.4",
  "title": "Le biais inflationniste : le jeu de Barro-Gordon (1983)",
  "type": "point",
  "formulas": [
   {
    "title": "OACT simplifiée du jeu",
    "tex": "\\pi_t-\\pi^a_t=y_t\\qquad\\text{avec}\\qquad y_t\\equiv Y_t-Y_n,\\;\\lambda=1",
    "intuition": "Pour avoir plus d’activité que la normale, la BC doit faire plus d’inflation que ce que les marchés avaient prévu. Il faut surprendre.",
    "read": "« L’inflation surprise égale l’output gap. »",
    "vars": [
     [
      "y_t",
      "output gap (production − production structurelle)"
     ],
     [
      "\\pi_t",
      "inflation choisie par la BC avec son taux directeur"
     ],
     [
      "\\pi^a_t",
      "prévision des marchés, déjà fixée"
     ]
    ],
    "effects": [
     "π_t > π^a_t (surprise) ⇒ y_t > 0.",
     "π_t = π^a_t (bien prévu) ⇒ y_t = 0.",
     "π_t < π^a_t ⇒ y_t < 0 (récession)."
    ],
    "example": "Les marchés prévoient 2 %. Si la BC fait 3 %, l’output gap vaut +1. Si elle fait 2 %, il vaut 0."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un parent dit : « Si tu ne ranges pas ta chambre, pas de vacances. »\n- L'enfant réfléchit **à rebours** : « Le jour du départ, papa aura déjà payé l'hôtel. Il partira quand même. »\n- Donc la menace n'est pas crédible… et l'enfant ne range pas.\n\nLes marchés font pareil avec les promesses de la banque centrale.",
  "graphs": [
   "barro_gordon"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Jeu séquentiel : (E1) les marchés prévoient, (E2) la BC choisit son taux, (E3) l’économie tombe à l’équilibre.",
   "On résout à rebours : E3, puis E2, puis E1.",
   "Discrétionnaire = sans règle qui engage la BC à l’avance."
  ],
  "explanation": "#### En une phrase\nOn imagine un **jeu** entre deux joueurs malins, les marchés et la banque centrale : chacun essaie de deviner ce que l'autre va faire.\n\n#### Les deux joueurs\n- **Les marchés** : ils veulent prévoir l'inflation sans se tromper.\n- **La banque centrale (BC)** : elle veut peu d'inflation, mais elle aimerait aussi un peu plus d'activité.\n\nLes deux sont **rationnels** : ils comprennent les règles et savent réfléchir.\n\n#### Les étapes du jeu\nC'est un jeu **séquentiel** : on joue chacun son tour.\n- **(E1)** En \\(t-1\\), **les marchés** fixent leur prévision \\(\\pi^a_t\\).\n- **(E2)** En \\(t\\), **la BC** choisit son taux directeur \\(i^*_t\\) de manière **discrétionnaire** : elle fait ce qu'elle veut, aucune règle ne l'engage à l'avance. Avec ce taux, elle pilote la demande \\(Y^d_t\\).\n- **(E3)** En \\(t\\), **l'économie** tombe à l'équilibre (DA croise OACT) : on découvre \\(Y_t\\) et \\(\\pi_t\\).\n\nPour simplifier, on pose \\(\\lambda=1\\) et on note l'output gap \\(y_t\\equiv Y_t-Y_n\\). L'OACT devient toute simple :\n\\[\\pi_t-\\pi^a_t=y_t\\]\nEn mots : **l'inflation surprise est égale à l'output gap**.\n\n#### Comment on résout un tel jeu ? En partant de la fin\nOn utilise l'**induction à rebours** : on résout d'abord la **dernière** étape (E3), puis (E2), puis (E1).\n\nPourquoi ? Parce qu'un joueur malin se demande toujours : « Si je fais ça, que fera l'autre ensuite ? »\n\n> **Imagine le « jeu de la vie ».** À 20 ans tu choisis tes études, à 25 ans ton métier, à 30 ans ton style de vie. Pour bien choisir à 20 ans, tu dois d'abord imaginer ce que voudra le « toi » de 30 ans, puis le « toi » de 25 ans. Tu raisonnes **de la fin vers le début**.",
  "short": "On imagine un jeu entre deux joueurs malins, les marchés et la banque centrale : chacun essaie de deviner ce que l'autre va faire.",
  "graph": "barro_gordon"
 },
 {
  "id": "9.3.5",
  "title": "Barro-Gordon résolu à rebours",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de perte de la banque centrale",
    "tex": "L_t=\\tfrac12\\,\\pi_t^2+\\tfrac12\\,(y_t-\\tilde y)^2",
    "intuition": "Un thermomètre du mécontentement de la BC. Zéro = tout est parfait. Les carrés veulent dire : une grande erreur fait beaucoup plus mal que deux petites.",
    "read": "« La perte égale la moitié de l’inflation au carré, plus la moitié de l’écart entre l’output gap et sa cible, au carré. »",
    "vars": [
     [
      "\\pi_t",
      "inflation (la BC voudrait 0)"
     ],
     [
      "y_t",
      "output gap"
     ],
     [
      "\\tilde y",
      "output gap visé par la BC (≥ 0)"
     ]
    ],
    "effects": [
     "↑ |π_t| ⇒ ↑ L.",
     "y_t s’éloigne de ỹ ⇒ ↑ L.",
     "↑ ỹ (BC plus « keynésienne » ou plus contrôlée par la politique) ⇒ plus d’inflation à la fin."
    ],
    "example": "π = 1,5 ; y = 1,5 ; ỹ = 3 ⇒ L = 0,5 × 2,25 + 0,5 × 2,25 = 2,25."
   },
   {
    "title": "Ciblage d’inflation (choix optimal de la BC)",
    "tex": "\\pi^*_t=\\frac{\\tilde y}{2}+\\frac{\\pi^a_t}{2}",
    "intuition": "La BC coupe la poire en deux entre ce qu’elle voudrait obtenir et ce que les gens attendent.",
    "read": "« L’inflation choisie est la moyenne entre l’output gap visé et l’inflation prévue. »",
    "vars": [
     [
      "\\pi^*_t",
      "inflation choisie par la BC"
     ],
     [
      "\\tilde y",
      "output gap visé"
     ],
     [
      "\\pi^a_t",
      "inflation prévue par les marchés"
     ]
    ],
    "effects": [
     "↑ ỹ de 1 ⇒ ↑ π* de 0,5 à prévision donnée.",
     "↑ π^a de 1 ⇒ ↑ π* de 0,5."
    ],
    "example": "ỹ = 3 et π^a = 0 ⇒ π* = 1,5 %. ỹ = 3 et π^a = 3 ⇒ π* = 3 % : plus aucune surprise."
   },
   {
    "title": "Équilibre du jeu : le biais inflationniste",
    "tex": "\\pi^a_t=\\pi_t=\\tilde y,\\qquad y_t=0,\\qquad L_t=\\tilde y^2",
    "intuition": "On paie toute l’inflation et on ne gagne aucune activité.",
    "read": "« À l’équilibre, l’inflation prévue et réalisée valent ỹ, et l’output gap est nul. »",
    "vars": [
     [
      "\\tilde y",
      "le biais inflationniste"
     ]
    ],
    "effects": [
     "ỹ = 0 (BC conservatrice) ⇒ π = 0, y = 0, L = 0 : le meilleur des mondes.",
     "↑ ỹ ⇒ ↑ inflation, sans rien gagner."
    ],
    "example": "ỹ = 3 ⇒ inflation de 3 %, output gap de 0, perte de 9."
   }
  ],
  "steps": [],
  "warning": "Le cours parle ici de « stagflation ». Dans ce modèle, l’output gap est nul (y = 0) : il y a de l’inflation **sans gain** d’activité. Dans le langage courant, « stagflation » veut dire inflation **et** activité faible.",
  "example": "La BC vise un output gap \\(\\tilde y=3\\).\n\n| Situation | Prévision \\(\\pi^a\\) | Inflation \\(\\pi\\) | Output gap \\(y\\) | Perte \\(L\\) |\n|---|---|---|---|---|\n| Les marchés la croient (0 %) et elle tient parole | 0 | 0 | 0 | 4,5 |\n| Les marchés la croient (0 %) et elle triche | 0 | 1,5 | +1,5 | 2,25 |\n| Les marchés ont compris (équilibre) | 3 | 3 | 0 | 9 |\n\nTricher une fois est tentant (2,25 < 4,5). Mais à la fin, tout le monde est perdant (9 !).",
  "graphs": [
   "barro_gordon"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Le choix de la BC (étape 2)",
    "steps": [
     {
      "text": "On écrit la perte en remplaçant y par π − π^a (l’OACT).",
      "tex": "L_t=\\tfrac12\\,\\pi_t^2+\\tfrac12\\,(\\pi_t-\\pi^a_t-\\tilde y)^2"
     },
     {
      "text": "On cherche le minimum : la dérivée par rapport à π doit être nulle.",
      "tex": "\\dfrac{\\partial L_t}{\\partial\\pi_t}=\\pi_t+(\\pi_t-\\pi^a_t-\\tilde y)=0"
     },
     {
      "text": "On regroupe les π.",
      "tex": "2\\,\\pi_t=\\tilde y+\\pi^a_t"
     },
     {
      "text": "On divise par 2.",
      "tex": "\\pi^*_t=\\dfrac{\\tilde y+\\pi^a_t}{2}"
     }
    ]
   },
   {
    "title": "La prévision des marchés (étape 1) et le résultat",
    "steps": [
     {
      "text": "Les marchés prévoient exactement ce que fera la BC.",
      "tex": "\\pi^a_t=\\dfrac{\\tilde y+\\pi^a_t}{2}"
     },
     {
      "text": "On multiplie par 2, puis on retire π^a de chaque côté.",
      "tex": "2\\,\\pi^a_t=\\tilde y+\\pi^a_t\\;\\Rightarrow\\;\\pi^a_t=\\tilde y"
     },
     {
      "text": "On remet cette prévision dans le choix de la BC.",
      "tex": "\\pi_t=\\dfrac{\\tilde y+\\tilde y}{2}=\\tilde y"
     },
     {
      "text": "L’OACT donne l’output gap.",
      "tex": "y_t=\\pi_t-\\pi^a_t=0"
     },
     {
      "text": "Et la perte vaut :",
      "tex": "L_t=\\tfrac12\\,\\tilde y^2+\\tfrac12\\,(0-\\tilde y)^2=\\tilde y^2"
     }
    ]
   }
  ],
  "remember": [
   "Perte : L = ½π² + ½(y − ỹ)². Choix de la BC : π* = (ỹ + π^a)/2.",
   "Équilibre : π^a = π = ỹ, y = 0, L = ỹ². C’est le biais inflationniste.",
   "Conservateur : ỹ ≈ 0. Keynésien : ỹ ≫ 0. Le contrôle politique augmente ỹ."
  ],
  "explanation": "#### En une phrase\nParce que la BC a envie de tricher un peu, les marchés le devinent, et on finit avec **de l'inflation pour rien** : c'est le **biais inflationniste**.\n\n#### Étape 3 : l'économie\nLa prévision \\(\\pi^a_t\\) est déjà fixée. En choisissant son taux, la BC choisit en fait l'inflation \\(\\pi_t\\), et l'output gap suit : \\(y_t=\\pi_t-\\pi^a_t\\).\n\n#### Étape 2 : que veut la banque centrale ?\nElle veut que sa **« perte »** (son mécontentement) soit la plus petite possible :\n\\[L_t=\\tfrac12\\,\\pi_t^2+\\tfrac12\\,(y_t-\\tilde y)^2\\]\n\nElle a **deux objectifs qui se contredisent** :\n- (i) une inflation **proche de zéro** (premier morceau) ;\n- (ii) un output gap **proche d'une cible \\(\\tilde y\\geq0\\)** (deuxième morceau).\n\n**Pourquoi viser \\(\\tilde y>0\\) ?** Pour corriger les défauts du marché (marges des firmes, salaires négociés trop haut) et réduire le chômage structurel.\n\n**Quel type de banquier central ?**\n- **« Conservateur »** : \\(\\tilde y\\approx0\\). Il ne s'intéresse qu'à l'inflation.\n- **« Keynésien »** : \\(\\tilde y\\gg0\\). Il veut absolument plus d'activité.\n- Plus le **pouvoir politique** contrôle la BC, plus \\(\\tilde y\\) est grand (avant une élection, on veut de l'emploi !).\n\nEn cherchant le minimum de \\(L_t\\), on trouve le **ciblage d'inflation** :\n\\[\\pi^*_t=\\dfrac{\\tilde y+\\pi^a_t}{2}\\]\nEn mots : la BC fait de l'inflation pour deux raisons : **(i) pousser l'activité** (\\(\\tilde y\\)) et **(ii) suivre ce que les marchés attendent** (\\(\\pi^a_t\\)).\n\n⇒ Dès que \\(\\tilde y\\neq\\pi^a_t\\), la BC a intérêt à **déjouer les attentes** des marchés.\n\n#### Étape 1 : que prévoient les marchés ?\nIls sont malins : ils connaissent la formule de la BC. Ils prévoient donc exactement ce qu'elle fera :\n\\[\\pi^a_t=\\dfrac{\\tilde y+\\pi^a_t}{2}\\quad\\Longrightarrow\\quad\\pi^a_t=\\tilde y\\]\n\n#### Le résultat final\nOn remonte les étapes :\n- inflation observée : \\(\\pi_t=\\tilde y\\) ;\n- output gap : \\(y_t=0\\) ;\n- perte de la BC : \\(L_t=\\tilde y^2\\).\n\n!> **La politique discrétionnaire crée un biais inflationniste sans aucun effet réel** : on a l'inflation, mais pas l'activité en plus. Une inflation nulle est impossible, sauf si \\(\\tilde y\\approx0\\).\n\n> **Imagine un vendeur qui promet « dernier prix, 10 francs ! »** alors que tout le monde sait qu'il ajoute toujours 3 francs à la fin. Les clients comptent déjà 13 francs. Il n'arrive plus à surprendre personne : le prix est juste plus haut, et il ne vend pas plus.",
  "short": "Parce que la BC a envie de tricher un peu, les marchés le devinent, et on finit avec de l'inflation pour rien : c'est le biais inflationniste.",
  "graph": "barro_gordon"
 },
 {
  "id": "9.3.6",
  "title": "Les solutions pour éliminer le biais inflationniste",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "- **BC sans crédibilité**, avec \\(\\tilde y=3\\) : inflation de 3 %, output gap nul, perte de 9.\n- **BC indépendante et crédible**, avec \\(\\tilde y=0\\) : inflation de 0 %, output gap nul, perte de 0.\n\nMême activité dans les deux cas. La seule différence, c'est l'inflation.",
  "graphs": [
   "barro_gordon"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Mentir (ỹ > 0 caché) : gain une fois, puis réputation perdue et biais inflationniste.",
   "Être crue : indépendance, gouverneur conservateur, actes conformes aux annonces.",
   "Une règle (Taylor) plutôt que la discrétion : comme Ulysse attaché au mât."
  ],
  "explanation": "#### En une phrase\nPour ne plus avoir d'inflation inutile, la banque centrale doit **vraiment** ne viser que l'inflation, et **tout le monde doit la croire**.\n\n#### Les cinq mots clés\n**Communication, crédibilité, cohérence, transparence, indépendance.**\n\n#### Le point de départ : une promesse\nEn \\(t-1\\), la BC annonce : « Mon seul but est de stabiliser l'inflation », c'est-à-dire \\(\\tilde y=0\\). Si les marchés la croient, ils prévoient \\(\\pi^a_t=0\\).\n\n#### (a) Et si elle ment ?\nSon vrai but est en fait \\(\\tilde y>0\\).\n- Elle surprend les marchés à l'étape 2 : \\(\\pi^*_t>0\\). Elle gagne un peu d'activité **cette fois-ci**.\n- Mais le mensonge **coûte sa réputation** : en \\(t+1\\), \\(t+2\\)…, plus personne ne la croit. Les marchés prévoient \\(\\tilde y>0\\), et le **biais inflationniste** s'installe.\n\nC'est l'**incohérence temporelle** : ce qu'on promet hier n'est plus ce qu'on a envie de faire aujourd'hui.\n\n#### (b) Et si elle dit vrai ?\nSon vrai but est \\(\\tilde y=0\\). Alors **plus de biais** : \\(\\pi_t=y_t=0\\).\n\nMais encore faut-il que l'annonce soit **crédible**. Pour cela, la BC peut :\n1. **(i)** être **indépendante** du pouvoir politique ;\n2. **(ii)** nommer un gouverneur à la réputation **conservatrice** (connu pour détester l'inflation) ;\n3. **(iii)** faire en \\(t\\) **exactement ce qu'elle a annoncé** en \\(t-1\\), encore et encore.\n\n#### (c) S'attacher les mains : une règle\nInstaurer une **règle de politique monétaire** (le contraire de la discrétion), comme la **règle de Taylor**, permet de concilier tout cela : la BC ne peut plus tricher, donc on la croit.\n\n> **Imagine Ulysse et les sirènes.** Il sait qu'il aura envie de plonger en les entendant. Alors il se fait **attacher au mât** à l'avance. La règle monétaire, c'est la corde d'Ulysse.\n\n!> Une banque centrale crédible obtient **moins d'inflation sans perdre d'activité**.",
  "short": "Pour ne plus avoir d'inflation inutile, la banque centrale doit vraiment ne viser que l'inflation, et tout le monde doit la croire.",
  "graph": "barro_gordon"
 },
 {
  "id": "9.4",
  "title": "Appendice : l’équilibre avec une cible de masse monétaire",
  "type": "section",
  "formulas": [
   {
    "title": "LM écrite en logarithmes",
    "tex": "\\log M_t-\\pi_t=\\log L(Y^d_t,i_t)+\\log P_{t-1}",
    "intuition": "C’est la LM habituelle (M/P = L), écrite pour faire apparaître l’inflation : les prix d’aujourd’hui = les prix d’hier + l’inflation (en log).",
    "read": "« Le log de la monnaie moins l’inflation égale le log de la demande de monnaie plus le log des prix d’hier. »",
    "vars": [
     [
      "M_t",
      "masse monétaire (choisie par la BC)"
     ],
     [
      "P_{t-1}",
      "niveau des prix de l’année passée (déjà connu)"
     ],
     [
      "L(Y^d_t,i_t)",
      "demande réelle de monnaie"
     ]
    ],
    "effects": [
     "↑ π_t à M_t donné ⇒ moins de monnaie réelle ⇒ ↑ i_t ⇒ ↓ demande.",
     "↑ M_t ⇒ ↓ i_t ⇒ ↑ demande."
    ],
    "example": "Si M augmente de 3 % et les prix de 3 %, la monnaie réelle ne change pas : la demande non plus."
   },
   {
    "title": "EAR avec cible de masse monétaire",
    "tex": "\\begin{cases}DA^a(\\pi^a_t,\\pi_n)=Y^a_n&\\text{(prévision, en }t-1)\\\\[4pt]\\pi_t=\\pi^a_t+\\lambda\\,\\big(DA(\\pi_t,\\pi_n)-Y_n\\big)&\\text{(équilibre, en }t)\\end{cases}",
    "intuition": "La même méthode en deux temps, avec une variable de plus dans la demande : l’inflation attendue à long terme.",
    "read": "« On prévoit, puis on constate, avec une demande qui dépend aussi de l’inflation de long terme. »",
    "vars": [
     [
      "\\pi_n",
      "inflation structurelle (= π^a de long terme)"
     ],
     [
      "DA(\\cdot,\\cdot)",
      "demande agrégée obtenue en combinant IS et LM"
     ]
    ],
    "effects": [
     "↑ π_n ⇒ ↑ demande à π_t donné (le taux réel de long terme baisse)."
    ],
    "example": "Si rien ne surprend, π_t = π^a_t = π_n et Y_t = Y_n."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Deux façons de remplir une baignoire :\n- fixer la **température** (le taux) et laisser couler la quantité d'eau qu'il faut ;\n- fixer la **quantité d'eau** (la monnaie) et accepter la température qui en résulte.\n\nDans les deux cas, on finit par avoir un bain : le raisonnement est le même, seul le bouton change.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Lecture optionnelle : M fixé, i s’ajuste. DA dépend de πₜ (−) et de π^a de long terme (+)."
  ],
  "explanation": "#### En une phrase\n(**Lecture optionnelle.**) On refait l'équilibre à anticipations rationnelles, mais cette fois la banque centrale fixe la **quantité de monnaie** au lieu du taux d'intérêt.\n\n#### Ce qui change\n- Avant : la BC fixait le taux \\(i^*_t\\) avec la règle de Taylor.\n- Ici : \\(M_t\\) est **exogène** (choisi par la BC) et le taux \\(i_t\\) est **endogène** (il s'ajuste tout seul).\n\n#### Étape 1 : trouver la demande agrégée\nOn part de IS et de LM, et on **élimine \\(i_t\\)** (on le remplace dans l'autre équation). On obtient :\n\\[Y^d_t=DA(\\pi_t,\\;\\pi^a_{LT})\\]\n- \\(\\pi_t\\uparrow\\) ⇒ demande \\(\\downarrow\\) : quand les prix montent, la même quantité de monnaie achète moins de choses ; le taux monte et on investit moins ;\n- \\(\\pi^a_{LT}\\uparrow\\) ⇒ demande \\(\\uparrow\\) : si on prévoit plus d'inflation à long terme, le taux réel baisse et on investit plus.\n\n#### Étape 2 : l'inflation structurelle\nÀ long terme, l'inflation est celle qu'on prévoit : \\(\\pi_n=\\pi^a_{LT}\\). On la trouve avec :\n\\[Y_n=DA(\\pi_n,\\;\\pi_n)\\]\n\n#### Étape 3 : la prévision (en \\(t-1\\))\n\\[DA^a(\\pi^a_t,\\;\\pi_n)=Y^a_n\\]\n\n#### Étape 4 : l'équilibre (en \\(t\\))\n\\[\\pi_t=\\pi^a_t+\\lambda\\cdot\\big(DA(\\pi_t,\\;\\pi_n)-Y_n\\big)\\]\n\nC'est **exactement la même logique** que dans le point 9.1.9 : d'abord la prévision, ensuite la réalité.",
  "short": "(Lecture optionnelle.) On refait l'équilibre à anticipations rationnelles, mais cette fois la banque centrale fixe la quantité de monnaie au lieu du taux d'intérêt.",
  "graph": null
 }
]);
