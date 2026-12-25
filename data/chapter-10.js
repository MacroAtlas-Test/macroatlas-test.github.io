window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "10",
  "title": "Dynamique et soutenabilité de la dette publique",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Imagine que tu as une dette envers la banque.\n- Chaque année, la banque ajoute des **intérêts** : la dette grossit.\n- Mais ton **salaire** augmente aussi : la dette pèse moins lourd.\n- Et tu peux mettre un peu d'argent de côté pour **rembourser**.\n\nLa dette d'un pays, c'est pareil : intérêts, croissance et effort de remboursement.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCe chapitre répond à une question que tout le monde se pose : **quand est-ce que la dette d'un pays devient un problème ?**\n\n#### Ce qu'on va faire\n1. **La contrainte budgétaire** (10.1) : d'où vient la dette, et pourquoi on la compare toujours au PIB.\n2. **La dynamique de la dette** (10.2) : l'effet **boule de neige**, qui dépend d'une course entre le taux d'intérêt et la croissance.\n3. **La soutenabilité** (10.3) : dans quels cas la dette se calme toute seule, et dans quels cas elle s'emballe.\n4. **Les règles budgétaires** (10.4) : comment un pays peut se fixer une limite, et ce que font la zone euro, le Royaume-Uni, l'Allemagne et la Suisse.\n\n!> Tout le chapitre tient dans une seule formule : \\(\\Delta b_t=(i^b_t-g^n_t)\\,b_{t-1}-sp_t\\).",
  "short": "Ce chapitre répond à une question que tout le monde se pose : quand est-ce que la dette d'un pays devient un problème ?",
  "graph": null
 },
 {
  "id": "10.1",
  "title": "Contrainte budgétaire",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCette section explique **comment naît la dette publique** (10.1.1), puis **pourquoi on la mesure en pourcentage du PIB** (10.1.2).",
  "short": "Cette section explique comment naît la dette publique (10.1.1), puis pourquoi on la mesure en pourcentage du PIB (10.1.2).",
  "graph": null
 },
 {
  "id": "10.1.1",
  "title": "Déficit, solde primaire et dette",
  "type": "point",
  "formulas": [
   {
    "title": "Évolution de la dette publique",
    "tex": "B_t-B_{t-1}=i^b_t\\,B_{t-1}-SP_t",
    "intuition": "La dette grossit avec les intérêts et maigrit avec l’excédent primaire.",
    "read": "« La hausse de la dette égale les intérêts sur la dette d’hier, moins le solde primaire. »",
    "vars": [
     [
      "B_t",
      "dette publique nominale à la fin de l’année t"
     ],
     [
      "i^b_t",
      "taux d’intérêt apparent (coût moyen de la dette)"
     ],
     [
      "SP_t",
      "solde primaire = recettes − dépenses hors intérêts"
     ]
    ],
    "effects": [
     "↑ i^b_t ⇒ la dette augmente plus vite.",
     "↑ SP_t (plus d’impôts ou moins de dépenses) ⇒ la dette augmente moins vite, ou baisse.",
     "SP_t = 0 et i^b_t > 0 ⇒ la dette augmente quand même."
    ],
    "example": "B hier = 100, i^b = 3 %, SP = +2 ⇒ B = 101. Avec SP = −2 : B = 105."
   },
   {
    "title": "Solde primaire",
    "tex": "SP_t=T_t-G_t",
    "intuition": "Il mesure l’effort de l’État cette année, sans tenir compte des dettes du passé.",
    "read": "« Le solde primaire égale les recettes moins les dépenses, sans les intérêts. »",
    "vars": [
     [
      "T_t",
      "recettes (impôts)"
     ],
     [
      "G_t",
      "dépenses hors intérêts"
     ]
    ],
    "effects": [
     "↑ T_t ou ↓ G_t ⇒ ↑ SP_t.",
     "En récession, T baisse tout seul et G monte (chômage) ⇒ ↓ SP_t."
    ],
    "example": "T = 52 et G = 50 ⇒ SP = +2 (excédent). T = 48 et G = 50 ⇒ SP = −2 (déficit)."
   }
  ],
  "steps": [],
  "warning": "**Déficit et dette, ce n’est pas la même chose.** Le déficit est un **flux** (ce qui coule dans la baignoire cette année). La dette est un **stock** (toute l’eau déjà dans la baignoire). Et **déficit total** = déficit primaire **+ intérêts**.",
  "example": "L'État doit 100 milliards, au taux moyen de 3 %. Cette année, il encaisse 52 milliards d'impôts et dépense 50 milliards (hors intérêts).\n\n1. Intérêts : \\(3\\,\\%\\times100=3\\) milliards.\n2. Solde primaire : \\(52-50=+2\\) milliards (excédent).\n3. Nouvelle dette : \\(100+3-2=101\\) milliards.\n\nMalgré l'excédent primaire, la dette augmente : 2 milliards ne suffisent pas à payer les 3 milliards d'intérêts.",
  "graphs": [
   "debt_path"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "B_t − B_{t−1} = i^b_t B_{t−1} − SP_t (déficit total).",
   "Solde primaire SP = T − G : sans les intérêts.",
   "Avec un solde primaire nul, la dette augmente quand même à cause des intérêts."
  ],
  "explanation": "#### En une phrase\nLa dette d'aujourd'hui = la dette d'hier + les intérêts à payer − ce que l'État a réussi à mettre de côté.\n\n#### Les trois mots à connaître\n- **La dette \\(B_t\\)** : tout ce que l'État doit, à la fin de l'année. C'est un **stock** (comme l'eau dans une baignoire).\n- **La charge d'intérêts \\(i^b_tB_{t-1}\\)** : ce que l'État paie cette année parce qu'il a emprunté avant.\n  - \\(i^b_t\\) est le **taux apparent** : le coût **moyen** de toute la dette héritée (les vieux emprunts et les récents mélangés).\n- **Le solde primaire \\(SP_t=T_t-G_t\\)** : les recettes moins les dépenses, **sans compter les intérêts**.\n  - \\(SP_t>0\\) : **excédent** primaire (l'État gagne plus qu'il ne dépense) ;\n  - \\(SP_t<0\\) : **déficit** primaire.\n\n#### La formule de base\n\\[B_t-B_{t-1}=\\underbrace{i^b_tB_{t-1}-SP_t}_{\\text{déficit total}}\\]\nEn mots : **la dette augmente du montant du déficit total**. Et le déficit total = les intérêts + le déficit primaire.\n\n#### Un piège important\n**Même avec un solde primaire nul, la dette augmente**, car il faut encore payer les intérêts (s'ils sont positifs).\n\n> **Imagine que tu dépenses exactement ce que tu gagnes.** Tu crois que ta dette ne bouge pas. Mais la banque ajoute ses intérêts tous les ans : ta dette monte quand même.\n\n#### Ce qu'on suppose\nC'est une **identité comptable** (elle est vraie par définition), à deux conditions :\n- le déficit est entièrement payé en **empruntant** ;\n- il n'y a **pas d'autre ajustement** de la dette (par exemple vendre une entreprise publique).",
  "short": "La dette d'aujourd'hui = la dette d'hier + les intérêts à payer − ce que l'État a réussi à mettre de côté.",
  "graph": "debt_path"
 },
 {
  "id": "10.1.2",
  "title": "Du stock de dette au ratio dette/PIB",
  "type": "point",
  "formulas": [
   {
    "title": "Dynamique du ratio de dette",
    "tex": "b_t=\\frac{1+i^b_t}{1+g^n_t}\\,b_{t-1}-sp_t\\;\\approx\\;(1+i^b_t-g^n_t)\\,b_{t-1}-sp_t",
    "intuition": "Les intérêts font grossir la dette (en haut de la fraction). La croissance fait grossir le PIB (en bas). La dette « pèse » plus ou moins selon celui qui gagne.",
    "read": "« Le ratio de dette égale le ratio d’hier, gonflé par les intérêts et dégonflé par la croissance, moins le solde primaire. »",
    "vars": [
     [
      "b_t",
      "dette / PIB nominal"
     ],
     [
      "i^b_t",
      "taux d’intérêt apparent de la dette"
     ],
     [
      "g^n_t",
      "taux de croissance du PIB nominal"
     ],
     [
      "sp_t",
      "solde primaire / PIB (positif = excédent)"
     ]
    ],
    "effects": [
     "↑ i^b_t ⇒ ↑ b_t.",
     "↑ g^n_t (croissance réelle ou inflation) ⇒ ↓ b_t.",
     "↑ sp_t ⇒ ↓ b_t."
    ],
    "example": "b hier = 100 %, i^b = 3 %, g^n = 2 %, sp = −1 % ⇒ b ≈ 102 %."
   },
   {
    "title": "Croissance nominale et croissance réelle",
    "tex": "1+g^n_t=(1+\\pi_t)(1+\\gamma^y_t)\\;\\Rightarrow\\;\\gamma^y_t\\approx g^n_t-\\pi_t",
    "intuition": "Si le PIB en francs monte de 3 % et que les prix montent de 2 %, on produit vraiment environ 1 % de choses en plus.",
    "read": "« La croissance réelle est à peu près la croissance nominale moins l’inflation. »",
    "vars": [
     [
      "g^n_t",
      "croissance du PIB nominal (en francs)"
     ],
     [
      "\\pi_t",
      "inflation (déflateur du PIB)"
     ],
     [
      "\\gamma^y_t",
      "croissance du PIB réel (en quantités)"
     ]
    ],
    "effects": [
     "↑ π_t à croissance réelle donnée ⇒ ↑ g^n_t ⇒ la dette pèse moins."
    ],
    "example": "π = 2 % et γ = 1 % : g^n = 1,02 × 1,01 − 1 = 3,02 %. La version simple donne 3 %."
   }
  ],
  "steps": [],
  "warning": "L’égalité \\(\\gamma^y_t=g^n_t-\\pi_t\\) est une **approximation** (on oublie le petit terme \\(\\pi_t\\gamma^y_t\\)). Elle est très bonne pour des taux de quelques pour cent.",
  "example": "La dette vaut 100 % du PIB. Le taux apparent est de 3 %, la croissance nominale de 2 %, et le déficit primaire de 1 % du PIB (\\(sp=-1\\,\\%\\)).\n\n- Version exacte : \\(\\dfrac{1{,}03}{1{,}02}\\times100+1\\approx101{,}98\\,\\%\\).\n- Version simple : \\((1+0{,}03-0{,}02)\\times100+1=102\\,\\%\\).\n\nL'approximation est très bonne : 0,02 point d'écart.",
  "graphs": [
   "debt_path"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "De la dette en francs au ratio dette/PIB",
    "steps": [
     {
      "text": "On part de l’évolution de la dette et on regroupe la dette d’hier.",
      "tex": "B_t=(1+i^b_t)\\,B_{t-1}-SP_t"
     },
     {
      "text": "On divise tout par le PIB nominal de l’année t.",
      "tex": "\\dfrac{B_t}{P_tY_t}=(1+i^b_t)\\,\\dfrac{B_{t-1}}{P_tY_t}-\\dfrac{SP_t}{P_tY_t}"
     },
     {
      "text": "Le PIB de cette année = celui d’hier × (1 + croissance nominale).",
      "tex": "P_tY_t=(1+g^n_t)\\,P_{t-1}Y_{t-1}"
     },
     {
      "text": "On remplace dans la fraction du milieu : on reconnaît le ratio d’hier.",
      "tex": "b_t=\\dfrac{1+i^b_t}{1+g^n_t}\\,b_{t-1}-sp_t"
     },
     {
      "text": "Pour x petit, 1/(1+x) ≈ 1 − x ; on néglige aussi le tout petit produit i × g.",
      "tex": "\\dfrac{1+i^b_t}{1+g^n_t}\\approx(1+i^b_t)(1-g^n_t)\\approx1+i^b_t-g^n_t"
     }
    ]
   }
  ],
  "remember": [
   "b = dette / PIB nominal ; sp = solde primaire / PIB nominal.",
   "b_t ≈ (1 + i^b − g^n) b_{t−1} − sp_t.",
   "La croissance nominale (réelle + inflation) allège la dette héritée."
  ],
  "explanation": "#### En une phrase\nOn compare toujours la dette à la **richesse produite par le pays** (le PIB) : une même dette est lourde pour un petit pays et légère pour un grand.\n\n#### Pourquoi diviser par le PIB ?\n> **Imagine deux personnes qui doivent 50 000 francs.** L'une gagne 40 000 francs par an, l'autre 400 000. La dette est la même, mais la première est en difficulté et la seconde non.\n\nPour un pays, le « salaire », c'est son **PIB nominal** \\(P_tY_t\\). On définit :\n- le **ratio de dette** : \\(b_t=\\dfrac{B_t}{P_tY_t}\\) ;\n- le **solde primaire en part de PIB** : \\(sp_t=\\dfrac{SP_t}{P_tY_t}\\).\n\n(Majuscule = en francs. Minuscule = en % du PIB.)\n\n#### La formule du ratio\n\\[b_t=\\dfrac{1+i^b_t}{1+g^n_t}\\,b_{t-1}-sp_t\\]\nPour de petits pourcentages, on utilise la version simple :\n\\[b_t\\approx(1+i^b_t-g^n_t)\\,b_{t-1}-sp_t\\]\n\n#### La croissance nominale\n\\(g^n_t\\) est la **croissance nominale** du PIB. Elle mélange deux choses :\n- la **croissance réelle** \\(\\gamma^y_t\\) (on produit plus de choses) ;\n- l'**inflation** \\(\\pi_t\\) (les prix montent), mesurée par le déflateur du PIB.\n\\[1+g^n_t=(1+\\pi_t)(1+\\gamma^y_t)\\quad\\Rightarrow\\quad\\gamma^y_t\\approx g^n_t-\\pi_t\\]\n\n!> **À taux d'intérêt et solde primaire donnés, la croissance nominale réduit le poids de la dette héritée.** La dette d'hier ne bouge pas, mais le pays devient plus grand.",
  "short": "On compare toujours la dette à la richesse produite par le pays (le PIB) : une même dette est lourde pour un petit pays et légère pour un grand.",
  "graph": "debt_path"
 },
 {
  "id": "10.2",
  "title": "Dynamique de la dette",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCette section montre **ce qui fait monter ou baisser le ratio de dette** : l'effet boule de neige (10.2.1), l'effort qu'il faut faire pour le stabiliser (10.2.2), et l'exemple de la France (10.2.3).",
  "short": "Cette section montre ce qui fait monter ou baisser le ratio de dette : l'effet boule de neige (10.2.1), l'effort qu'il faut faire pour le stabiliser (10.2.2), et l'exemple de la France (10.2.3).",
  "graph": null
 },
 {
  "id": "10.2.1",
  "title": "La boule de neige : l’écart entre taux d’intérêt et croissance",
  "type": "point",
  "formulas": [
   {
    "title": "Variation du ratio de dette",
    "tex": "\\Delta b_t=\\tau_t\\,b_{t-1}-sp_t\\qquad\\text{avec}\\qquad\\tau_t=i^b_t-g^n_t=r^b_t-\\gamma^y_t",
    "intuition": "Ce qui vient du passé (boule de neige) moins l’effort d’aujourd’hui.",
    "read": "« La variation du ratio de dette égale la tension fois la dette d’hier, moins le solde primaire. »",
    "vars": [
     [
      "\\Delta b_t",
      "variation du ratio de dette, en points de PIB"
     ],
     [
      "\\tau_t",
      "tension sur la dette (différentiel taux d’intérêt − croissance)"
     ],
     [
      "b_{t-1}",
      "ratio de dette hérité"
     ],
     [
      "sp_t",
      "solde primaire en part de PIB"
     ],
     [
      "r^b_t",
      "taux d’intérêt réel apparent"
     ],
     [
      "\\gamma^y_t",
      "croissance du PIB réel"
     ]
    ],
    "effects": [
     "↑ i^b_t ⇒ ↑ τ_t ⇒ la dette monte plus vite.",
     "↑ g^n_t ⇒ ↓ τ_t ⇒ la dette monte moins vite, ou baisse.",
     "↑ b_{t−1} ⇒ l’effet boule de neige est plus fort (en bien ou en mal).",
     "↑ sp_t ⇒ ↓ Δb_t."
    ],
    "example": "τ = 1 %, b hier = 110 %, sp = −2 % ⇒ Δb = 1,1 + 2 = +3,1 points de PIB."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "La dette vaut 110 % du PIB.\n\n- Si \\(i^b=3\\,\\%\\) et \\(g^n=2\\,\\%\\) : \\(\\tau=+1\\,\\%\\). Boule de neige : \\(1\\,\\%\\times110=+1{,}1\\) point de PIB par an.\n- Si \\(i^b=2\\,\\%\\) et \\(g^n=5\\,\\%\\) : \\(\\tau=-3\\,\\%\\). Boule de neige : \\(-3\\,\\%\\times110=-3{,}3\\) points par an. La dette fond toute seule !\n\nAvec une dette de 40 % du PIB seulement, les effets seraient de +0,4 et −1,2 point.",
  "graphs": [
   "debt_path"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Pourquoi l’inflation disparaît en termes réels",
    "steps": [
     {
      "text": "On part du différentiel nominal.",
      "tex": "\\tau_t=i^b_t-g^n_t"
     },
     {
      "text": "Fisher : taux nominal = taux réel + inflation. De même pour la croissance.",
      "tex": "i^b_t=r^b_t+\\pi_t\\qquad g^n_t=\\gamma^y_t+\\pi_t"
     },
     {
      "text": "On remplace : l’inflation s’annule.",
      "tex": "\\tau_t=(r^b_t+\\pi_t)-(\\gamma^y_t+\\pi_t)=r^b_t-\\gamma^y_t"
     }
    ]
   }
  ],
  "remember": [
   "Δb = τ·b_{t−1} − sp, avec τ = i^b − g^n = r^b − γ^y.",
   "τ > 0 : la dette fait boule de neige ; τ < 0 : elle fond.",
   "L’effet est d’autant plus fort que la dette héritée est élevée."
  ],
  "explanation": "#### En une phrase\nLa dette est dans une **course** : si le taux d'intérêt court plus vite que la croissance, la dette fait boule de neige ; si la croissance court plus vite, la dette fond.\n\n#### La formule la plus importante du chapitre\nOn part de \\(b_t=(1+i^b_t-g^n_t)\\,b_{t-1}-sp_t\\) et on retire \\(b_{t-1}\\) de chaque côté :\n\\[\\Delta b_t=\\underbrace{(i^b_t-g^n_t)\\,b_{t-1}}_{\\text{effet boule de neige}}-\\underbrace{sp_t}_{\\text{solde primaire/PIB}}\\]\n\nDeux forces, et rien d'autre :\n1. **L'effet boule de neige** : il vient du passé (la dette déjà là).\n2. **Le solde primaire** : il vient des choix d'aujourd'hui.\n\n#### La même chose en termes réels\nOn retire l'inflation des deux côtés : \\(r^b_t=i^b_t-\\pi_t\\) (Fisher) et \\(\\gamma^y_t=g^n_t-\\pi_t\\). L'inflation disparaît :\n\\[\\Delta b_t=(r^b_t-\\gamma^y_t)\\,b_{t-1}-sp_t\\]\n\n#### La « tension » sur la dette\nOn donne un nom à cet écart :\n\\[\\tau_t=i^b_t-g^n_t=r^b_t-\\gamma^y_t\\]\n- \\(\\tau_t>0\\) : **tension**. La boule de neige roule vers le bas de la pente et grossit.\n- \\(\\tau_t<0\\) : **détente**. La boule de neige fond.\n- Plus la **dette héritée** est grande, plus l'effet est fort (dans un sens comme dans l'autre).\n\n> **Imagine une boule de neige sur une pente.** Si la pente descend (\\(\\tau>0\\)), elle roule et grossit toute seule. Et une grosse boule ramasse bien plus de neige qu'une petite.\n\n#### De quoi dépend \\(\\tau_t\\) en pratique ?\n- de la **courbe des taux** (le prix auquel l'État emprunte) ;\n- des **maturités** des anciens emprunts (quand doit-on les renouveler ?) ;\n- de la **croissance réelle** du PIB.",
  "short": "La dette est dans une course : si le taux d'intérêt court plus vite que la croissance, la dette fait boule de neige ; si la croissance court plus vite, la dette fond.",
  "graph": "debt_path"
 },
 {
  "id": "10.2.2",
  "title": "Quel solde primaire stabilise la dette ?",
  "type": "point",
  "formulas": [
   {
    "title": "Solde primaire stabilisant",
    "tex": "sp^{stab}_t=\\tau_t\\,b_{t-1}=(i^b_t-g^n_t)\\,b_{t-1}",
    "intuition": "L’effort exact pour annuler la boule de neige. Ni plus, ni moins.",
    "read": "« Le solde primaire qui stabilise la dette égale la tension fois la dette d’hier. »",
    "vars": [
     [
      "sp^{stab}_t",
      "solde primaire (en % du PIB) qui garde b constant"
     ],
     [
      "\\tau_t",
      "tension = taux apparent − croissance nominale"
     ],
     [
      "b_{t-1}",
      "ratio de dette hérité"
     ]
    ],
    "effects": [
     "↑ τ_t ⇒ il faut un plus grand excédent.",
     "↑ b_{t−1} avec τ_t > 0 ⇒ l’effort est plus lourd.",
     "τ_t < 0 ⇒ sp^{stab} < 0 : un déficit primaire est compatible avec une dette stable."
    ],
    "example": "France 2025 : τ = 1,99 − 1,90 = 0,09 % ; avec une dette d’environ 110 % du PIB ⇒ sp^{stab} ≈ 0,10 % du PIB."
   }
  ],
  "steps": [],
  "warning": "Le cours n’affiche pas la dette héritée \\(b_{t-1}\\) de la France. Pour retrouver +0,10 à partir de \\(\\tau=0{,}09\\,\\%\\), il faut une dette d’environ **110 % du PIB** (les chiffres sont arrondis).",
  "example": "Un pays doit 120 % de son PIB.\n\n- Avec \\(i^b=4\\,\\%\\) et \\(g^n=2\\,\\%\\) : \\(sp^{stab}=2\\,\\%\\times120=2{,}4\\,\\%\\) du PIB. Il doit dégager un excédent primaire de 2,4 %.\n- Avec \\(i^b=2\\,\\%\\) et \\(g^n=4\\,\\%\\) : \\(sp^{stab}=-2{,}4\\,\\%\\). Il peut avoir un déficit primaire de 2,4 %, et sa dette reste à 120 %.",
  "graphs": [
   "debt_waterfall",
   "debt_path"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "sp^{stab} = τ × b_{t−1}.",
   "τ > 0 : il faut un excédent ; τ < 0 : un déficit est permis ; τ = 0 : équilibre.",
   "France 2025 : +0,10 (boule de neige) + 2,87 (déficit primaire) + 0,08 (autres) = +3,05 points."
  ],
  "explanation": "#### En une phrase\nPour que la dette ne bouge plus, l'État doit dégager un solde primaire **juste assez grand pour annuler la boule de neige**.\n\n#### Le calcul\n« La dette ne bouge plus » veut dire \\(\\Delta b_t=0\\). On remplace dans la formule :\n\\[0=\\tau_t\\,b_{t-1}-sp^{stab}_t\\qquad\\Longrightarrow\\qquad sp^{stab}_t=\\tau_t\\,b_{t-1}\\]\n\n#### Trois cas\n- **Si \\(i^b_t>g^n_t\\)** : la tension est positive. Il faut un **excédent primaire**.\n- **Si \\(i^b_t<g^n_t\\)** : il y a de la détente (\\(\\tau_t<0\\)). Un **déficit primaire** est possible, et la dette reste stable quand même !\n- **Si \\(i^b_t=g^n_t\\)** : il faut un solde primaire **nul**.\n\n> **Imagine un tapis roulant.** S'il recule (\\(\\tau>0\\)), tu dois marcher pour rester à la même place. S'il avance (\\(\\tau<0\\)), tu peux même faire un pas en arrière sans reculer.\n\n#### L'exemple de la France en 2025\n- Le taux apparent (**1,99 %**) dépasse de peu la croissance nominale (**1,90 %**).\n- L'excédent qui stabiliserait la dette est donc tout petit : environ **0,10 % du PIB**.\n- Mais, hors intérêts, l'État est en **déficit de 2,87 % du PIB**.\n\nAu total :\n\\[\\Delta b_t=\\underbrace{+0{,}10}_{\\text{boule de neige}}+\\underbrace{2{,}87}_{\\text{déficit primaire}}+\\underbrace{0{,}08}_{\\text{autres ajustements}}=3{,}05\\]\nLa dette française a donc augmenté de **3,05 points de PIB** en un an, et presque tout vient du **déficit primaire**, pas des intérêts.\n\n(« Autres ajustements » : l'écart entre la hausse de la dette et le déficit total. Ce sont de petites opérations comptables. Calculs du cours sur données Eurostat.)",
  "short": "Pour que la dette ne bouge plus, l'État doit dégager un solde primaire juste assez grand pour annuler la boule de neige.",
  "graph": "debt_waterfall"
 },
 {
  "id": "10.2.3",
  "title": "La France de 2000 à 2025 : la course entre taux et croissance",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Prenons une dette de 100 % du PIB.\n\n- **2020** : taux apparent d'environ 1,3 %, croissance d'environ −4,7 %. Tension : \\(1{,}3-(-4{,}7)=+6\\). La dette prend 6 points **sans qu'on ait rien dépensé de plus**.\n- **2021** : taux d'environ 1,3 %, croissance d'environ +8,2 %. Tension : \\(-6{,}9\\). La dette perd presque 7 points.",
  "graphs": [
   "debt_waterfall"
  ],
  "figs": [
   {
    "src": "img/c10-france-ecart.jpg",
    "caption": "France : taux apparent de la dette et croissance du PIB nominal, 2000-2025",
    "note": "En vert : le taux apparent, qui baisse doucement de 5 % à 1,3 % puis remonte un peu.\n\nEn orange : la croissance nominale, qui plonge en 2009 et en 2020, puis rebondit en 2021.\n\nQuand l’orange est au-dessus du vert : la dette est « détendue »."
   }
  ],
  "proofs": [],
  "remember": [
   "Le taux apparent bouge lentement ; la croissance nominale bouge brusquement.",
   "2009 et 2020 : la chute du PIB accentue la boule de neige. 2021 : le rebond l’inverse.",
   "En 2025, l’écart se referme (1,99 % contre 1,90 %)."
  ],
  "explanation": "#### En une phrase\nLe taux apparent bouge **lentement**, la croissance bouge **par à-coups** : ce sont donc les crises qui déclenchent la boule de neige.\n\n#### Lire la figure\nDeux courbes, et une seule chose à regarder : **laquelle est au-dessus ?**\n- **Vert au-dessus de l'orange** (\\(i^b>g^n\\)) : tension, la boule de neige grossit.\n- **Orange au-dessus du vert** (\\(i^b<g^n\\)) : détente, la boule de neige fond.\n\n#### Les moments importants\n1. **2009 (crise financière)** : la croissance nominale tombe à environ −2,7 %. Le PIB rétrécit : la dette pèse d'un coup beaucoup plus lourd.\n2. **2020 (Covid)** : la chute du PIB nominal (près de −5 %) **accentue l'effet boule de neige**.\n3. **2021** : le rebond (plus de +8 %) **inverse son signe**. La dette fond un peu.\n4. **2022-2023** : l'inflation gonfle le PIB nominal. La croissance reste au-dessus du taux apparent.\n5. **2025** : après s'être creusé en faveur de la croissance, **l'écart se referme** : 1,99 % contre 1,90 %.\n\n> **Imagine une course entre une tortue et un lièvre.** La tortue (le taux apparent) avance toujours à la même allure. Le lièvre (la croissance) court très vite, puis s'écroule. Le classement change chaque fois que le lièvre trébuche.\n\n#### Pourquoi le taux apparent est-il si calme ?\nParce que c'est une **moyenne** de tous les emprunts, anciens et nouveaux. On l'explique au point 10.3.4.",
  "short": "Le taux apparent bouge lentement, la croissance bouge par à-coups : ce sont donc les crises qui déclenchent la boule de neige.",
  "graph": "debt_waterfall"
 },
 {
  "id": "10.3",
  "title": "Soutenabilité",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nUne dette est **soutenable** si elle ne s'emballe pas. Tout dépend du signe de la tension \\(\\tau\\) : si la croissance gagne (10.3.1), la dette se calme toute seule ; si l'intérêt gagne (10.3.2), elle s'enfuit, sauf si l'État réagit (10.3.3). Et attention au **taux du marché**, qui finit toujours par arriver dans la facture (10.3.4).",
  "short": "Une dette est soutenable si elle ne s'emballe pas. Tout dépend du signe de la tension \\tau : si la croissance gagne (10.3.1), la dette se calme toute seule ; si l'intérêt gagne (10.3.2), elle s'enfuit, sauf si l'État réagit (10.3.3). Et attention au taux du marché, qui finit toujours par arriver dans la facture (10.3.4).",
  "graph": null
 },
 {
  "id": "10.3.1",
  "title": "Quand la croissance dépasse le taux d’intérêt",
  "type": "point",
  "formulas": [
   {
    "title": "Ratio de dette stationnaire",
    "tex": "b^*=\\frac{sp}{\\tau}",
    "intuition": "L’endroit exact où la boule de neige et le solde primaire se compensent.",
    "read": "« Le niveau stable de la dette égale le solde primaire divisé par la tension. »",
    "vars": [
     [
      "b^*",
      "ratio de dette qui ne bouge plus"
     ],
     [
      "sp",
      "solde primaire (en part de PIB), supposé constant"
     ],
     [
      "\\tau",
      "tension i^b − g^n, supposée constante"
     ]
    ],
    "effects": [
     "Avec τ < 0 : plus de déficit (sp plus négatif) ⇒ ↑ b*.",
     "Avec τ < 0 : croissance plus rapide (τ plus négatif) ⇒ ↓ b*."
    ],
    "example": "sp = −2 % et τ = −2 % ⇒ b* = 100 %. Avec un déficit de 3 % : b* = 150 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Tension \\(\\tau=-2\\,\\%\\) et déficit primaire de 2 % du PIB (\\(sp=-2\\)).\n\n1. \\(b^*=\\dfrac{-2}{-0{,}02}=100\\,\\%\\) du PIB.\n2. Si on part de 60 % : \\(0{,}98\\times60+2=60{,}8\\). La dette monte doucement… vers 100.\n3. Si on part de 150 % : \\(0{,}98\\times150+2=149\\). Elle baisse doucement… vers 100.",
  "graphs": [
   "debt_phase"
  ],
  "figs": [
   {
    "src": "img/c10-dette-stable.jpg",
    "caption": "Cas stable : i^b < g^n",
    "note": "La droite verte est moins raide que la diagonale.\n\nLes marches orange vont toujours vers b* : en montant depuis b₀ (petite dette), en descendant depuis b₀′ (grosse dette)."
   }
  ],
  "proofs": [
   {
    "title": "Pourquoi la dette converge quand τ < 0",
    "steps": [
     {
      "text": "On écrit la règle du jeu pour b_t et pour b*.",
      "tex": "b_t=(1+\\tau)b_{t-1}-sp\\qquad b^*=(1+\\tau)b^*-sp"
     },
     {
      "text": "On soustrait : le solde primaire disparaît.",
      "tex": "b_t-b^*=(1+\\tau)\\,(b_{t-1}-b^*)"
     },
     {
      "text": "Après t années, l’écart de départ a été multiplié t fois par (1+τ).",
      "tex": "b_t-b^*=(1+\\tau)^t\\,(b_0-b^*)"
     },
     {
      "text": "Si τ < 0, alors 1+τ < 1 : l’écart devient de plus en plus petit.",
      "tex": "(1+\\tau)^t\\to0\\quad\\Rightarrow\\quad b_t\\to b^*"
     }
    ]
   }
  ],
  "remember": [
   "i^b < g^n (τ < 0) : pente 1 + τ < 1 ⇒ la dette converge vers b* = sp/τ.",
   "Un déficit primaire permanent est alors compatible avec une dette stable.",
   "Image : une bille au fond d’un bol."
  ],
  "explanation": "#### En une phrase\nSi la croissance est plus rapide que l'intérêt, la dette **finit toujours par se calmer** à un certain niveau \\(b^*\\), même avec un déficit primaire tous les ans.\n\n#### On suppose que la tension ne change pas\nOn prend \\(\\tau_t=\\tau\\) constant et un solde primaire constant. La règle du jeu devient :\n\\[b_t=(1+\\tau)\\,b_{t-1}-sp\\]\n\n#### Le niveau où la dette ne bouge plus\nOn cherche \\(b^*\\) tel que \\(b_t=b_{t-1}=b^*\\) :\n\\[b^*=(1+\\tau)\\,b^*-sp\\qquad\\Longrightarrow\\qquad b^*=\\dfrac{sp}{\\tau}\\]\n\nIci \\(\\tau<0\\). Si l'État est en déficit primaire (\\(sp<0\\)), alors \\(b^*\\) est **positif** (moins divisé par moins = plus).\n\n#### Le diagramme, pas à pas\n- En bas : la dette d'hier \\(b_{t-1}\\). À gauche : la dette d'aujourd'hui \\(b_t\\).\n- La **diagonale** en pointillés (\\(b_t=b_{t-1}\\)) : « rien ne change ».\n- La **droite verte** : ce qui se passe vraiment. Sa pente \\(1+\\tau\\) est **plus petite que 1**.\n- Les **marches orange** : on monte ou descend jusqu'à la droite verte, puis on va à la diagonale, et on recommence.\n\nRésultat :\n- si on part de \\(b_0<b^*\\) : la dette **monte** vers \\(b^*\\) ;\n- si on part de \\(b'_0>b^*\\) : la dette **baisse** vers \\(b^*\\).\n\n!> \\(i^b<g^n\\) : la dynamique est **stable**, malgré un déficit primaire qui dure (\\(sp<0\\)).\n\n> **Imagine une bille au fond d'un bol.** Tu la pousses à gauche ou à droite : elle revient toujours au fond.",
  "short": "Si la croissance est plus rapide que l'intérêt, la dette finit toujours par se calmer à un certain niveau b^*, même avec un déficit primaire tous les ans.",
  "graph": "debt_phase"
 },
 {
  "id": "10.3.2",
  "title": "Quand le taux d’intérêt dépasse la croissance",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Tension \\(\\tau=+2\\,\\%\\) et excédent primaire de 2 % du PIB (\\(sp=+2\\)). Donc \\(b^*=2/0{,}02=100\\,\\%\\).\n\n- **Pays A**, dette de 110 % : \\(1{,}02\\times110-2=110{,}2\\). Puis 110,4… La dette monte, de plus en plus vite.\n- **Pays B**, dette de 90 % : \\(1{,}02\\times90-2=89{,}8\\). Puis 89,6… La dette baisse, de plus en plus vite.\n\nMême effort, même taux, mais deux destins opposés : tout dépend du point de départ.",
  "graphs": [
   "debt_phase"
  ],
  "figs": [
   {
    "src": "img/c10-dette-instable.jpg",
    "caption": "Cas instable : i^b > g^n",
    "note": "La droite verte est plus raide que la diagonale.\n\nLes marches orange s’éloignent de b* : vers le haut depuis b₀′ (la dette explose), vers le bas depuis b₀ (la dette disparaît)."
   }
  ],
  "proofs": [],
  "remember": [
   "i^b > g^n (τ > 0) : pente 1 + τ > 1 ⇒ b* est instable.",
   "Au-dessus de b*, la dette explose même avec un excédent primaire ; en dessous, elle baisse.",
   "Avec sp ≤ 0, toute dette positive augmente.",
   "Image : une bille au sommet d’une colline."
  ],
  "explanation": "#### En une phrase\nSi l'intérêt est plus rapide que la croissance, la dette est **instable** : un tout petit peu trop de dette, et elle s'envole.\n\n#### Ce qui change\nMaintenant \\(\\tau>0\\), donc la pente \\(1+\\tau\\) est **plus grande que 1** : la droite verte est plus raide que la diagonale.\n\n#### Cas (i) : l'État dégage un excédent primaire (\\(sp>0\\))\n\\(b^*=sp/\\tau\\) existe et il est positif, mais il est **instable** :\n- si on part **au-dessus** (\\(b'_0>b^*\\)) : la dette **augmente sans fin**, malgré l'excédent primaire !\n- si on part **en dessous** (\\(b_0<b^*\\)) : la dette **baisse** tant que l'État est endetté.\n\n#### Cas (ii) : solde primaire nul ou déficit (\\(sp\\leq0\\))\n**Toute dette positive augmente**, quel que soit le point de départ.\n\n!> \\(i^b>g^n\\) : la dynamique est **instable** sans ajustement budgétaire.\n\n> **Imagine une bille posée au sommet d'une colline.** Pile en haut, elle tient. Mais au moindre souffle, elle roule d'un côté ou de l'autre, et elle ne revient jamais.\n\n#### Le cas limite : \\(i^b=g^n\\)\nLa pente vaut exactement 1. Plus de boule de neige : le ratio change de \\(-sp\\) chaque année, tout simplement. Avec un déficit de 1 %, la dette prend 1 point par an.",
  "short": "Si l'intérêt est plus rapide que la croissance, la dette est instable : un tout petit peu trop de dette, et elle s'envole.",
  "graph": "debt_phase"
 },
 {
  "id": "10.3.3",
  "title": "Stabiliser la dette par une hausse de l’excédent primaire",
  "type": "point",
  "formulas": [
   {
    "title": "Excédent qui arrête la dette en b₁",
    "tex": "sp_1=\\tau\\,b_1",
    "intuition": "C’est le solde primaire stabilisant du point 10.2.2, calculé à l’endroit où l’on décide d’agir.",
    "read": "« Le nouvel excédent égale la tension fois la dette atteinte. »",
    "vars": [
     [
      "sp_1",
      "nouvel excédent primaire (en part de PIB)"
     ],
     [
      "b_1",
      "ratio de dette au moment où l’on agit"
     ],
     [
      "\\tau",
      "tension i^b − g^n"
     ]
    ],
    "effects": [
     "↑ b_1 (on attend) ⇒ ↑ sp_1 : l’effort est plus grand.",
     "↑ τ ⇒ ↑ sp_1."
    ],
    "example": "τ = 2 % et b₁ = 120 % ⇒ sp₁ = 2,4 % du PIB."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Tension \\(\\tau=2\\,\\%\\). L'État a un excédent de 1 % et une dette qui monte.\n\n- S'il agit quand la dette est à **100 %** : il faut \\(sp_1=2\\,\\%\\times100=2\\,\\%\\) du PIB.\n- S'il attend qu'elle soit à **150 %** : il faut \\(sp_1=2\\,\\%\\times150=3\\,\\%\\) du PIB.\n\nAttendre coûte 1 point de PIB d'effort en plus, **chaque année**.",
  "graphs": [
   "debt_adjust"
  ],
  "figs": [
   {
    "src": "img/c10-dette-ajustement.jpg",
    "caption": "L’ajustement budgétaire : de sp₀ à sp₁",
    "note": "En orange : la droite de départ. En vert : la nouvelle droite, plus basse mais avec la même pente.\n\nElle coupe la diagonale en b₁ : la dette s’arrête là."
   }
  ],
  "proofs": [],
  "remember": [
   "Une hausse de sp abaisse la droite sans changer sa pente.",
   "sp₁ = τ b₁ arrête la dette en b₁, même si i^b > g^n.",
   "L’équilibre obtenu est fragile, et plus on attend, plus l’effort est grand."
  ],
  "explanation": "#### En une phrase\nMême quand l'intérêt dépasse la croissance, l'État peut **arrêter la dette** : il suffit qu'il augmente assez son excédent primaire.\n\n#### Ce que fait un plus grand excédent\nUne hausse de \\(sp\\) **abaisse la droite** \\(b_t=(1+\\tau)b_{t-1}-sp\\), **sans changer sa pente**.\n\n#### L'histoire en deux temps\n1. **Avant** (excédent \\(sp_0\\)) : la dette passe de \\(b_0\\) à \\(b_1\\). Avec le même excédent, elle continuerait à s'éloigner.\n2. **Après** : une fois à \\(b_1\\), l'État fixe\n\\[sp_1=\\tau\\,b_1\\]\nLa nouvelle droite coupe la diagonale **exactement en \\(b_1\\)** : la dette s'arrête.\n\nSi \\(sp_1\\) est maintenu et si \\(\\tau\\) ne change pas, **le ratio reste à \\(b_1\\)**.\n\n!> Un ajustement budgétaire peut stabiliser le ratio dette/PIB **même si \\(i^b>g^n\\)**.\n\n#### Mais c'est fragile\nComme \\(1+\\tau>1\\), un petit écart autour de \\(b_1\\) **s'amplifie** si l'excédent ne change pas. Il faut surveiller et réajuster.\n\n> **Imagine un vélo sur une pente qui descend.** Tu peux t'arrêter en serrant les freins. Mais si tu les desserres un tout petit peu, il repart. Et plus tu attends pour freiner, plus il faut serrer fort.",
  "short": "Même quand l'intérêt dépasse la croissance, l'État peut arrêter la dette : il suffit qu'il augmente assez son excédent primaire.",
  "graph": "debt_adjust"
 },
 {
  "id": "10.3.4",
  "title": "Du taux de marché au coût de la dette",
  "type": "point",
  "formulas": [
   {
    "title": "Du taux de marché au taux apparent (pour comprendre)",
    "tex": "i^b_t\\approx(1-\\mu)\\,i^b_{t-1}+\\mu\\,i^{marché}_t",
    "intuition": "Cette formule n’est pas dans la diapositive : elle écrit simplement ce que dit le texte du cours. La part μ de la dette renouvelée prend le nouveau taux, le reste garde l’ancien.",
    "read": "« Le coût moyen d’aujourd’hui mélange le coût moyen d’hier et le taux du marché. »",
    "vars": [
     [
      "i^b_t",
      "taux apparent (coût moyen de la dette)"
     ],
     [
      "i^{marché}_t",
      "taux auquel l’État emprunte aujourd’hui"
     ],
     [
      "\\mu",
      "part de la dette renouvelée chaque année"
     ]
    ],
    "effects": [
     "↑ taux de marché ⇒ ↑ i^b, mais avec retard.",
     "↑ μ (emprunts plus courts) ⇒ la hausse arrive plus vite."
    ],
    "example": "i^b hier = 2 %, marché = 4 %, μ = 10 % ⇒ i^b = 2,2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un État doit 1 000 milliards, à 2 % en moyenne. Le taux du marché passe à 4 %. Chaque année, il renouvelle 10 % de sa dette.\n\n- Année 1 : \\(90\\,\\%\\times2+10\\,\\%\\times4=2{,}2\\,\\%\\).\n- Année 2 : \\(90\\,\\%\\times2{,}2+10\\,\\%\\times4=2{,}38\\,\\%\\).\n- Année 10 : environ 3,3 %.\n\nIl faut plus de six ans pour faire la moitié du chemin.",
  "graphs": [
   "debt_cost"
  ],
  "figs": [
   {
    "src": "img/c10-france-taux-marche.jpg",
    "caption": "France : taux apparent et taux souverain à dix ans, 2000-2025",
    "note": "En orange : le taux auquel l’État emprunte aujourd’hui. Il est tombé sous 0 % en 2020, puis il est remonté à 3,35 % en 2025.\n\nEn vert : le coût moyen de toute la dette. Il réagit avec beaucoup de retard."
   }
  ],
  "proofs": [],
  "remember": [
   "Taux de marché = prix d’un nouvel emprunt ; taux apparent = coût moyen de toute la dette.",
   "Les hausses de taux arrivent peu à peu, au rythme des émissions et du refinancement.",
   "France 2025 : 3,35 % (dix ans) contre 1,99 % (apparent) ; 65,7 milliards d’euros d’intérêts."
  ],
  "explanation": "#### En une phrase\nQuand les taux du marché montent, la facture de l'État **ne monte pas d'un coup** : elle monte petit à petit, au fur et à mesure qu'il renouvelle ses emprunts.\n\n#### Deux taux différents\n- **Le taux de marché** (ici, le taux souverain à dix ans) : le prix d'un **nouvel** emprunt **aujourd'hui**.\n- **Le taux apparent \\(i^b\\)** : le coût **moyen** de **tous** les emprunts, anciens et nouveaux.\n\n#### Pourquoi le taux apparent traîne derrière\nL'État a emprunté pendant des années, souvent pour 5, 10 ou 30 ans, à un taux fixé d'avance.\n1. Chaque année, seule **une partie** de la dette arrive à échéance.\n2. L'État la **refinance** : il réemprunte pour rembourser, mais au taux d'aujourd'hui.\n3. Il ajoute aussi de **nouvelles émissions** (pour payer le déficit).\n4. Le coût moyen se rapproche donc **peu à peu** du taux de marché.\n\n> **Imagine un seau d'eau froide** où tu verses chaque jour un verre d'eau chaude, en retirant un verre du mélange. L'eau se réchauffe, mais lentement.\n\n#### La France en 2025\n- taux à dix ans : **3,35 %** en moyenne ;\n- taux apparent : **1,99 %** seulement ;\n- intérêts versés : **65,7 milliards d'euros**.\n\n!> Tant que le taux de marché reste au-dessus du taux apparent, **la facture d'intérêts va continuer à monter**, même si l'État ne dépense rien de plus.",
  "short": "Quand les taux du marché montent, la facture de l'État ne monte pas d'un coup : elle monte petit à petit, au fur et à mesure qu'il renouvelle ses emprunts.",
  "graph": "debt_cost"
 },
 {
  "id": "10.4",
  "title": "Règles budgétaires",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPour ne pas laisser la dette déraper, un pays peut s'imposer une **règle** : comment la choisir (10.4.1), pourquoi elle stabilise la dette (10.4.2), et ce que font vraiment les pays (10.4.3).",
  "short": "Pour ne pas laisser la dette déraper, un pays peut s'imposer une règle : comment la choisir (10.4.1), pourquoi elle stabilise la dette (10.4.2), et ce que font vraiment les pays (10.4.3).",
  "graph": null
 },
 {
  "id": "10.4.1",
  "title": "Comment fixer une règle budgétaire ?",
  "type": "point",
  "formulas": [
   {
    "title": "Règle budgétaire",
    "tex": "sp_t=sp^*+\\phi\\,(b_{t-1}-b^*)\\qquad\\text{avec}\\qquad sp^*=\\tau\\,b^*",
    "intuition": "Loin de la cible : gros effort. Sur la cible : on fait juste ce qu’il faut pour y rester.",
    "read": "« Le solde primaire égale le solde de croisière, plus un effort proportionnel au dépassement de la cible. »",
    "vars": [
     [
      "sp_t",
      "solde primaire demandé par la règle"
     ],
     [
      "sp^*",
      "surplus primaire structurel (celui qui garde la dette à la cible)"
     ],
     [
      "\\phi",
      "vitesse d’ajustement (sévérité du frein)"
     ],
     [
      "b^*",
      "cible de dette/PIB"
     ],
     [
      "b_{t-1}",
      "ratio de dette hérité"
     ]
    ],
    "effects": [
     "↑ φ ⇒ règle plus stricte : l’effort est plus fort quand on dépasse la cible.",
     "↑ b_{t−1} ⇒ ↑ sp_t.",
     "b_{t−1} < b* ⇒ sp_t < sp* : on peut relâcher un peu."
    ],
    "example": "b* = 60 %, τ = 2 %, φ = 5 %, b hier = 100 % ⇒ sp = 1,2 + 2 = 3,2 % du PIB."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Cible \\(b^*=60\\,\\%\\), tension \\(\\tau=2\\,\\%\\), frein \\(\\phi=5\\,\\%\\). La dette est à 100 %.\n\n1. Excédent de base : \\(sp^*=2\\,\\%\\times60=1{,}2\\,\\%\\) du PIB.\n2. Effort en plus : \\(5\\,\\%\\times(100-60)=2\\,\\%\\).\n3. Excédent demandé : \\(1{,}2+2=3{,}2\\,\\%\\) du PIB.\n\nQuand la dette sera descendue à 80 %, la règle ne demandera plus que \\(1{,}2+1=2{,}2\\,\\%\\).",
  "graphs": [
   "debt_rule"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Règle : sp_t = τb* + φ(b_{t−1} − b*). φ = sévérité du frein.",
   "Avantages : discipline, crédibilité, meilleure note, taux plus bas.",
   "Danger en récession : elle peut empêcher les stabilisateurs automatiques et aggraver la crise.",
   "Solution : juger le surplus primaire ajusté du cycle (il faut estimer l’output gap)."
  ],
  "explanation": "#### En une phrase\nUne règle budgétaire dit : **« plus ta dette dépasse la cible, plus tu dois faire d'efforts »**.\n\n#### Étape 1 : choisir une cible\nOn choisit le niveau de dette qu'on veut : \\(b^*\\) (par exemple 60 % du PIB). Pour y rester, il faut un **surplus primaire structurel** \\(sp^*\\) tel que :\n\\[b^*=(1+\\tau)\\,b^*-sp^*\\qquad\\Longrightarrow\\qquad sp^*=\\tau\\,b^*\\]\n\n#### Étape 2 : écrire la règle\n\\[sp_t=sp^*+\\phi\\,(b_{t-1}-b^*)\\]\n- \\(b_{t-1}-b^*\\) : de combien la dette dépasse la cible ;\n- \\(\\phi>0\\) : la **vitesse d'ajustement**, ou « frein à la dette ». Plus \\(\\phi\\) est grand, plus la règle est **stricte**.\n\n> **Imagine un régulateur de vitesse.** Tu choisis 100 km/h. Si la voiture est à 120, il freine beaucoup. À 105, il freine un peu. À 90, il laisse aller.\n\n#### Les avantages d'une règle serrée\n- Elle **protège** les finances publiques de politiques trop « généreuses ».\n- Elle **signale de la discipline** : les prêteurs ont confiance (crédibilité budgétaire).\n- La note de la dette (le *rating*) s'améliore, et l'État emprunte à un **taux plus bas** (le *spread* diminue).\n\n#### Le danger d'une règle trop serrée\nEn **récession** :\n1. les **recettes fiscales baissent** (moins de salaires, moins de ventes) ;\n2. les **indemnités de chômage augmentent** ;\n3. le déficit se creuse donc **tout seul**, pour un temps.\n\nCe sont les **stabilisateurs automatiques** : ils soutiennent la demande au bon moment, sans qu'on ait rien décidé.\n\nMais une règle trop serrée oblige alors à **couper les dépenses** ou à **augmenter les impôts**… en pleine crise ! Cela risque d'**aggraver la récession**.\n\n#### La solution du cours\n!> On applique la règle au **surplus primaire ajusté du cycle** : on retire l'effet de la récession avant de juger. Les stabilisateurs automatiques peuvent alors jouer leur rôle.\n\nLa difficulté : il faut **estimer l'output gap**, et personne ne le connaît exactement.",
  "short": "Une règle budgétaire dit : « plus ta dette dépasse la cible, plus tu dois faire d'efforts ».",
  "graph": "debt_rule"
 },
 {
  "id": "10.4.2",
  "title": "Une règle budgétaire qui stabilise le ratio de dette",
  "type": "point",
  "formulas": [
   {
    "title": "Dette avec règle budgétaire",
    "tex": "b_t=(1+\\tau-\\phi)\\,b_{t-1}-(\\tau-\\phi)\\,b^*",
    "intuition": "Le frein φ travaille contre la tension τ. S’il est plus fort, la dette revient à la maison.",
    "read": "« La dette d’aujourd’hui dépend de celle d’hier, avec une pente réduite par le frein φ. »",
    "vars": [
     [
      "1+\\tau-\\phi",
      "pente : part de l’écart qui reste après un an"
     ],
     [
      "\\phi",
      "frein à la dette"
     ],
     [
      "\\tau",
      "tension i^b − g^n"
     ],
     [
      "b^*",
      "cible"
     ]
    ],
    "effects": [
     "φ > τ ⇒ pente < 1 ⇒ convergence vers b*.",
     "φ = τ ⇒ pente = 1 ⇒ la dette ne bouge pas.",
     "φ < τ ⇒ pente > 1 ⇒ la dette s’éloigne.",
     "↑ φ ⇒ retour plus rapide vers la cible."
    ],
    "example": "τ = 2,5 % et φ = 7,5 % ⇒ pente 0,95 : l’écart diminue de 5 % par an."
   }
  ],
  "steps": [],
  "warning": "**Un détail pour aller plus loin.** La condition complète est \\(\\tau<\\phi<2+\\tau\\). Si le frein était absurde (φ plus grand que 200 % !), la dette oscillerait autour de la cible de plus en plus fort. En pratique, \\(\\phi\\) vaut quelques pour cent : la condition \\(\\tau<\\phi\\) suffit.",
  "example": "Tension \\(\\tau=2{,}5\\,\\%\\), cible \\(b^*=60\\,\\%\\), dette de 70 %.\n\n- **Solde fixe** (\\(sp=1{,}5\\,\\%\\)) : l'écart de 10 points devient 10,25, puis 10,5… La dette s'enfuit.\n- **Règle avec \\(\\phi=7{,}5\\,\\%\\)** : 10 → 9,5 → 9,0 → 8,6… Au bout de 14 ans environ, l'écart est divisé par deux.\n- **Règle trop molle avec \\(\\phi=1\\,\\%\\)** : pente \\(1{,}015>1\\). Elle ralentit la fuite, mais ne l'arrête pas.",
  "graphs": [
   "debt_rule"
  ],
  "figs": [
   {
    "src": "img/c10-regle.jpg",
    "caption": "La règle change la pente de la droite",
    "note": "En pointillés : solde fixe, droite trop raide, dette instable.\n\nEn vert : avec la règle, droite moins raide que la diagonale. Les marches orange reviennent vers b*."
   }
  ],
  "proofs": [
   {
    "title": "De la règle à la nouvelle pente",
    "steps": [
     {
      "text": "On part de la dynamique de la dette et de la règle.",
      "tex": "b_t=(1+\\tau)b_{t-1}-sp_t\\qquad sp_t=\\tau b^*+\\phi(b_{t-1}-b^*)"
     },
     {
      "text": "On remplace sp_t.",
      "tex": "b_t=(1+\\tau)b_{t-1}-\\tau b^*-\\phi b_{t-1}+\\phi b^*"
     },
     {
      "text": "On regroupe ce qui multiplie b_{t−1}, puis ce qui multiplie b*.",
      "tex": "b_t=(1+\\tau-\\phi)b_{t-1}-(\\tau-\\phi)b^*"
     },
     {
      "text": "On retire b* de chaque côté : l’écart à la cible est multiplié par la pente.",
      "tex": "b_t-b^*=(1+\\tau-\\phi)\\,(b_{t-1}-b^*)"
     }
    ]
   }
  ],
  "remember": [
   "La règle ramène la pente de (1 + τ) à (1 + τ − φ).",
   "Convergence si τ < φ.",
   "Exemple : 1 + τ = 1,025 et φ = 0,075 ⇒ pente 0,95 ⇒ l’écart baisse de 5 % par an."
  ],
  "explanation": "#### En une phrase\nLa règle transforme une dette **instable** en dette **stable**, à condition que le frein \\(\\phi\\) soit **plus fort** que la tension \\(\\tau\\).\n\n#### On met la règle dans la formule\nOn remplace \\(sp_t\\) par la règle dans \\(b_t=(1+\\tau)b_{t-1}-sp_t\\). On obtient :\n\\[b_t=(1+\\tau-\\phi)\\,b_{t-1}-(\\tau-\\phi)\\,b^*\\]\n\n#### Ce que ça change\n- Les deux droites (avec et sans règle) passent par la **même cible** \\(b^*\\).\n- Mais la règle **réduit la pente** : elle passe de \\((1+\\tau)\\) à \\((1+\\tau-\\phi)\\).\n\n**La dette converge si la pente est plus petite que 1**, c'est-à-dire :\n\\[\\tau<\\phi\\]\n\n#### À quelle vitesse ?\nL'écart à la cible est multiplié chaque année par la pente \\((1+\\tau-\\phi)\\). Exemple du cours : \\(1+\\tau=1{,}025\\) et \\(\\phi=0{,}075\\).\n- La pente vaut \\(1{,}025-0{,}075=0{,}95\\).\n- Un écart de **10 points** passe à **9,5 points** en un an : **−5 %**.\n\n> **Imagine la bille au sommet de la colline** (cas instable). La règle, c'est comme retourner le paysage : la colline devient un **bol**, et la bille revient toujours au fond.",
  "short": "La règle transforme une dette instable en dette stable, à condition que le frein \\phi soit plus fort que la tension \\tau.",
  "graph": "debt_rule"
 },
 {
  "id": "10.4.3",
  "title": "Quatre cadres de règles budgétaires",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Les règles changent souvent (l’Allemagne a modifié la sienne en 2025). Ce tableau reprend l’état décrit dans le cours d’automne 2026.",
  "example": "Une récession fait perdre 2 % de PIB de recettes à deux pays.\n\n- **Pays à règle stricte sur le déficit total** : il doit couper dans ses dépenses tout de suite. La récession s'aggrave.\n- **Pays à la suisse** : on corrige les recettes du cycle ; le déficit est permis cette année. Mais il faudra un excédent pendant la reprise.",
  "graphs": [
   "debt_rule"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Zone euro : 3 % de déficit, 60 % de dette, suivi des dépenses nettes.",
   "Royaume-Uni : budget courant à l’équilibre et passifs nets en baisse à la 3e année de prévision.",
   "Allemagne : emprunt structurel ≤ 0,35 % du PIB (exceptions défense depuis 2025). Suisse : dépenses ≤ recettes corrigées du cycle."
  ],
  "explanation": "#### En une phrase\nChaque pays a choisi **sa propre règle** ; en voici quatre à connaître.\n\n#### Le tableau\n\n| Pays | La règle, en simple |\n|---|---|\n| **Zone euro** | Déficit total de **3 % du PIB** au maximum et dette de **60 % du PIB** (Pacte de stabilité et de croissance). On suit surtout la trajectoire des **dépenses nettes** de chaque pays à moyen terme. |\n| **Royaume-Uni** | À la **troisième année** de prévision : le **budget courant** au moins à l'équilibre, et des **passifs financiers nets** du secteur public qui baissent par rapport au PIB. |\n| **Allemagne** | Un frein **inscrit dans la Constitution** : le nouvel emprunt **structurel** fédéral est limité, en principe, à **0,35 % du PIB**. La réforme de **2025** exempte certaines dépenses de défense et de sécurité au-delà de 1 % du PIB. |\n| **Suisse** | Un frein **inscrit dans la Constitution** : les dépenses ordinaires fédérales sont plafonnées aux **recettes corrigées du cycle**. Déficit permis quand l'économie va mal, **excédent exigé** quand elle va bien. |\n\n#### Ce qu'il faut comparer\n- **Sur quoi porte la règle ?** Le déficit total (zone euro), le budget courant (Royaume-Uni), l'emprunt structurel (Allemagne), les dépenses (Suisse).\n- **Tient-elle compte du cycle ?** Oui en Allemagne (« structurel ») et en Suisse (« corrigées du cycle »). Cela laisse travailler les **stabilisateurs automatiques**.\n- **Est-elle difficile à changer ?** Très, quand elle est dans la **Constitution** (Allemagne, Suisse).\n\n> **Imagine quatre familles qui surveillent leur budget.** La première interdit de dépasser un certain découvert. La deuxième regarde où elle en sera dans trois ans. La troisième a écrit la règle dans le marbre. La quatrième s'autorise à puiser dans la cagnotte les mauvaises années, mais doit la remplir les bonnes.",
  "short": "Chaque pays a choisi sa propre règle ; en voici quatre à connaître.",
  "graph": "debt_rule"
 }
]);
