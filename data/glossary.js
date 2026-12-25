window.COURS_GLOSSARY = [
 {
  "symbol": "y_t",
  "name": "PIB (ou revenu) par tête à la date t",
  "chapter": 1,
  "explanation": "Selon le contexte : niveau de la variable (ex. PIB par tête) à la date t ; niveau actuel ; niveau à la date t. Intervient dans : PIB par tête (point 1.2.1) ; Définition du taux de croissance (point 1.2.3) ; Évolution temporelle du niveau (point 1.2.3).",
  "formula": "y_t=\\frac{Y_t}{Pop_t}"
 },
 {
  "symbol": "Y_t",
  "name": "PIB total (valeur de la production du pays)",
  "chapter": 1,
  "explanation": "Selon le contexte : PIB (production totale). Intervient dans : PIB par tête (point 1.2.1) ; Fonction de production (point 1.4.1).",
  "formula": "y_t=\\frac{Y_t}{Pop_t}"
 },
 {
  "symbol": "Pop_t",
  "name": "Population (nombre d'habitants)",
  "chapter": 1,
  "explanation": "Intervient dans : PIB par tête (point 1.2.1).",
  "formula": "y_t=\\frac{Y_t}{Pop_t}"
 },
 {
  "symbol": "g_t",
  "name": "Taux de croissance de y entre t et t+1 (en décimal, 0,02 = 2 %)",
  "chapter": 1,
  "explanation": "Selon le contexte : taux de croissance entre t et t+1. Intervient dans : Définition du taux de croissance (point 1.2.3) ; Évolution temporelle du niveau (point 1.2.3).",
  "formula": "g_t\\equiv\\frac{y_{t+1}-y_t}{y_t}=\\frac{\\Delta y_t/\\Delta t}{y_t}\\approx\\frac{\\Delta\\log y_t}{\\Delta t}"
 },
 {
  "symbol": "\\Delta y_t",
  "name": "Variation de y_t sur la période (y_{t+1} − y_t)",
  "chapter": 1,
  "explanation": "Intervient dans : Définition du taux de croissance (point 1.2.3).",
  "formula": "g_t\\equiv\\frac{y_{t+1}-y_t}{y_t}=\\frac{\\Delta y_t/\\Delta t}{y_t}\\approx\\frac{\\Delta\\log y_t}{\\Delta t}"
 },
 {
  "symbol": "\\Delta t",
  "name": "Durée de la période (ici 1 an)",
  "chapter": 1,
  "explanation": "Intervient dans : Définition du taux de croissance (point 1.2.3).",
  "formula": "g_t\\equiv\\frac{y_{t+1}-y_t}{y_t}=\\frac{\\Delta y_t/\\Delta t}{y_t}\\approx\\frac{\\Delta\\log y_t}{\\Delta t}"
 },
 {
  "symbol": "y_{t+1}",
  "name": "Niveau l'an prochain",
  "chapter": 1,
  "explanation": "Intervient dans : Évolution temporelle du niveau (point 1.2.3).",
  "formula": "y_{t+1}=(1+g_t)\\times y_t"
 },
 {
  "symbol": "y_0",
  "name": "Niveau initial (au départ)",
  "chapter": 1,
  "explanation": "Intervient dans : Croissance cumulée (exponentielle) (point 1.2.4).",
  "formula": "y_t=(1+g)\\times y_{t-1}=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t"
 },
 {
  "symbol": "g",
  "name": "Taux de croissance annuel moyen (décimal)",
  "chapter": 1,
  "explanation": "Selon le contexte : taux de croissance annuel moyen. Intervient dans : Croissance cumulée (exponentielle) (point 1.2.4) ; Taux de croissance moyen par les logarithmes (point 1.2.4).",
  "formula": "y_t=(1+g)\\times y_{t-1}=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t"
 },
 {
  "symbol": "t",
  "name": "Nombre d'années",
  "chapter": 1,
  "explanation": "Selon le contexte : nombre d'années écoulées ; nombre d'années pour doubler. Intervient dans : Croissance cumulée (exponentielle) (point 1.2.4) ; Taux de croissance moyen par les logarithmes (point 1.2.4) ; Règle des 70 (point 1.2.6).",
  "formula": "y_t=(1+g)\\times y_{t-1}=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t"
 },
 {
  "symbol": "\\log y_t - \\log y_0",
  "name": "Variation totale du log du revenu entre 0 et t",
  "chapter": 1,
  "explanation": "Intervient dans : Taux de croissance moyen par les logarithmes (point 1.2.4).",
  "formula": "\\frac{\\log y_t-\\log y_0}{t}=\\log(1+g)\\approx g"
 },
 {
  "symbol": "\\log(x)",
  "name": "Logarithme naturel de x",
  "chapter": 1,
  "explanation": "Intervient dans : Dérivée du logarithme (point 1.2.5).",
  "formula": "\\frac{d\\log(x)}{dx}=\\frac{1}{x}\\qquad\\Longrightarrow\\qquad\\Delta\\log(x)\\approx\\frac{\\Delta x}{x}"
 },
 {
  "symbol": "\\Delta x / x",
  "name": "Variation relative (le taux de croissance) de x",
  "chapter": 1,
  "explanation": "Intervient dans : Dérivée du logarithme (point 1.2.5).",
  "formula": "\\frac{d\\log(x)}{dx}=\\frac{1}{x}\\qquad\\Longrightarrow\\qquad\\Delta\\log(x)\\approx\\frac{\\Delta x}{x}"
 },
 {
  "symbol": "x, y",
  "name": "Deux variables positives",
  "chapter": 1,
  "explanation": "Intervient dans : Log d'un produit et d'un quotient (point 1.2.5).",
  "formula": "\\log(xy)=\\log(x)+\\log(y)\\qquad\\text{et}\\qquad\\log\\!\\left(\\frac{x}{y}\\right)=\\log(x)-\\log(y)"
 },
 {
  "symbol": "g_x, g_y",
  "name": "Taux de croissance de x et de y",
  "chapter": 1,
  "explanation": "Intervient dans : Taux de croissance d'un produit et d'un quotient (point 1.2.5).",
  "formula": "g_{xy}=g_x+g_y\\qquad\\text{et}\\qquad g_{x/y}=g_x-g_y"
 },
 {
  "symbol": "g_{xy}",
  "name": "Taux de croissance du produit xy",
  "chapter": 1,
  "explanation": "Intervient dans : Taux de croissance d'un produit et d'un quotient (point 1.2.5).",
  "formula": "g_{xy}=g_x+g_y\\qquad\\text{et}\\qquad g_{x/y}=g_x-g_y"
 },
 {
  "symbol": "g_{x/y}",
  "name": "Taux de croissance du rapport x/y",
  "chapter": 1,
  "explanation": "Intervient dans : Taux de croissance d'un produit et d'un quotient (point 1.2.5).",
  "formula": "g_{xy}=g_x+g_y\\qquad\\text{et}\\qquad g_{x/y}=g_x-g_y"
 },
 {
  "symbol": "G",
  "name": "Taux de croissance annuel en pourcents (G = 100 g)",
  "chapter": 1,
  "explanation": "Intervient dans : Règle des 70 (point 1.2.6).",
  "formula": "t\\approx\\frac{70}{G}"
 },
 {
  "symbol": "A_t",
  "name": "Productivité / niveau de technologie",
  "chapter": 1,
  "explanation": "Intervient dans : Fonction de production (point 1.4.1).",
  "formula": "Y_t=F(A_t,K_t,H_t)"
 },
 {
  "symbol": "K_t",
  "name": "Capital physique (machines, bâtiments, infrastructures)",
  "chapter": 1,
  "explanation": "Intervient dans : Fonction de production (point 1.4.1).",
  "formula": "Y_t=F(A_t,K_t,H_t)"
 },
 {
  "symbol": "H_t",
  "name": "Capital humain et travail (nombre de travailleurs et leurs compétences)",
  "chapter": 1,
  "explanation": "Intervient dans : Fonction de production (point 1.4.1).",
  "formula": "Y_t=F(A_t,K_t,H_t)"
 },
 {
  "symbol": "\\text{PPA}",
  "name": "Parité de pouvoir d’achat ",
  "chapter": 1,
  "explanation": "comparer les niveaux de vie en tenant compte des écarts de prix entre pays.",
  "formula": "\\text{PPA}"
 },
 {
  "symbol": "y_t",
  "name": "Revenu (production) par tête",
  "chapter": 2,
  "explanation": "Intervient dans : Revenu par tête (point 2.2.3).",
  "formula": "y_t=\\frac{Y_t}{pop_t}"
 },
 {
  "symbol": "Y_t",
  "name": "Revenu agrégé (production totale)",
  "chapter": 2,
  "explanation": "Intervient dans : Revenu par tête (point 2.2.3).",
  "formula": "y_t=\\frac{Y_t}{pop_t}"
 },
 {
  "symbol": "pop_t",
  "name": "Population",
  "chapter": 2,
  "explanation": "Intervient dans : Revenu par tête (point 2.2.3) ; [2] Technologie : le revenu par tête baisse quand la population augmente (point 2.2.3) ; Production par tête avec capital accumulable (point 2.3.2).",
  "formula": "y_t=\\frac{Y_t}{pop_t}"
 },
 {
  "symbol": "b_t",
  "name": "Taux de natalité (la part de naissances dans la population)",
  "chapter": 2,
  "explanation": "Intervient dans : [1a] Natalité (point 2.2.3).",
  "formula": "b_t=b(y_t)\\quad(+)"
 },
 {
  "symbol": "b(\\cdot)",
  "name": "Fonction croissante (signe +)",
  "chapter": 2,
  "explanation": "Intervient dans : [1a] Natalité (point 2.2.3).",
  "formula": "b_t=b(y_t)\\quad(+)"
 },
 {
  "symbol": "m_t",
  "name": "Taux de mortalité (la part de décès dans la population)",
  "chapter": 2,
  "explanation": "Intervient dans : [1b] Mortalité (point 2.2.3).",
  "formula": "m_t=m(y_t)\\quad(-)"
 },
 {
  "symbol": "m(\\cdot)",
  "name": "Fonction décroissante (signe −)",
  "chapter": 2,
  "explanation": "Intervient dans : [1b] Mortalité (point 2.2.3).",
  "formula": "m_t=m(y_t)\\quad(-)"
 },
 {
  "symbol": "y(\\cdot)",
  "name": "Fonction décroissante de la population",
  "chapter": 2,
  "explanation": "Intervient dans : [2] Technologie : le revenu par tête baisse quand la population augmente (point 2.2.3).",
  "formula": "y_t=y(pop_t)\\quad(-)"
 },
 {
  "symbol": "F(\\cdot)",
  "name": "Fonction de production, croissante (+) en pop_t et en T",
  "chapter": 2,
  "explanation": "Intervient dans : Fonction de production agricole (point 2.2.3).",
  "formula": "Y_t=F(pop_t,\\,T)\\qquad\\text{et donc}\\qquad y_t=\\frac{F(pop_t,\\,T)}{pop_t}"
 },
 {
  "symbol": "T",
  "name": "Quantité de terre fertile (fixe, limitée)",
  "chapter": 2,
  "explanation": "Intervient dans : Fonction de production agricole (point 2.2.3).",
  "formula": "Y_t=F(pop_t,\\,T)\\qquad\\text{et donc}\\qquad y_t=\\frac{F(pop_t,\\,T)}{pop_t}"
 },
 {
  "symbol": "K_t",
  "name": "Capital physique (machines, bâtiments)",
  "chapter": 2,
  "explanation": "Selon le contexte : capital physique. Intervient dans : Version « moderne » (avec capital) (point 2.2.3) ; Production par tête avec capital accumulable (point 2.3.2).",
  "formula": "y_t=\\frac{F(K_t,\\,pop_t)}{pop_t}"
 },
 {
  "symbol": "\\Delta pop_t",
  "name": "Variation de la population en une génération",
  "chapter": 2,
  "explanation": "Selon le contexte : variation de la population. Intervient dans : Loi de mouvement de la population (point 2.2.5) ; Loi de mouvement du revenu par tête (point 2.2.5).",
  "formula": "\\Delta pop_t\\equiv b_t\\times pop_t-m_t\\times pop_t\\quad\\Longrightarrow\\quad\\frac{\\Delta pop_t}{pop_t}=b(y_t)-m(y_t)"
 },
 {
  "symbol": "b_t, m_t",
  "name": "Taux de natalité et de mortalité",
  "chapter": 2,
  "explanation": "Intervient dans : Loi de mouvement de la population (point 2.2.5).",
  "formula": "\\Delta pop_t\\equiv b_t\\times pop_t-m_t\\times pop_t\\quad\\Longrightarrow\\quad\\frac{\\Delta pop_t}{pop_t}=b(y_t)-m(y_t)"
 },
 {
  "symbol": "b(y_t)",
  "name": "Croissante en y (signe +)",
  "chapter": 2,
  "explanation": "Intervient dans : Loi de mouvement de la population (point 2.2.5).",
  "formula": "\\Delta pop_t\\equiv b_t\\times pop_t-m_t\\times pop_t\\quad\\Longrightarrow\\quad\\frac{\\Delta pop_t}{pop_t}=b(y_t)-m(y_t)"
 },
 {
  "symbol": "m(y_t)",
  "name": "Décroissante en y (signe −)",
  "chapter": 2,
  "explanation": "Intervient dans : Loi de mouvement de la population (point 2.2.5).",
  "formula": "\\Delta pop_t\\equiv b_t\\times pop_t-m_t\\times pop_t\\quad\\Longrightarrow\\quad\\frac{\\Delta pop_t}{pop_t}=b(y_t)-m(y_t)"
 },
 {
  "symbol": "y'(pop_t)",
  "name": "Pente de la courbe y(pop), négative",
  "chapter": 2,
  "explanation": "Intervient dans : Loi de mouvement du revenu par tête (point 2.2.5).",
  "formula": "\\Delta y_t=y'(pop_t)\\times\\Delta pop_t\\qquad\\text{avec }y'(pop_t)<0"
 },
 {
  "symbol": "y^*",
  "name": "Niveau de subsistance (revenu par tête d'équilibre)",
  "chapter": 2,
  "explanation": "Intervient dans : Équilibre stationnaire (niveau de subsistance) (point 2.2.5).",
  "formula": "b(y^*)=m(y^*)\\qquad\\Longrightarrow\\qquad\\Delta pop_t=\\Delta y_t=0"
 },
 {
  "symbol": "A",
  "name": "Productivité (technologie)",
  "chapter": 2,
  "explanation": "Intervient dans : Production par tête avec capital accumulable (point 2.3.2).",
  "formula": "y_t=\\frac{AK_t^{\\alpha}\\,pop_t^{1-\\alpha}}{pop_t}=A\\left(\\frac{K_t}{pop_t}\\right)^{\\alpha}"
 },
 {
  "symbol": "\\alpha",
  "name": "Part du capital dans la production (entre 0 et 1)",
  "chapter": 2,
  "explanation": "Intervient dans : Production par tête avec capital accumulable (point 2.3.2).",
  "formula": "y_t=\\frac{AK_t^{\\alpha}\\,pop_t^{1-\\alpha}}{pop_t}=A\\left(\\frac{K_t}{pop_t}\\right)^{\\alpha}"
 },
 {
  "symbol": "K_t/pop_t",
  "name": "Capital par habitant",
  "chapter": 2,
  "explanation": "Intervient dans : Production par tête avec capital accumulable (point 2.3.2).",
  "formula": "y_t=\\frac{AK_t^{\\alpha}\\,pop_t^{1-\\alpha}}{pop_t}=A\\left(\\frac{K_t}{pop_t}\\right)^{\\alpha}"
 },
 {
  "symbol": "C_t",
  "name": "Consommation",
  "chapter": 3,
  "explanation": "Intervient dans : Consommation et épargne (point 3.1.3).",
  "formula": "C_t=c\\times Y_t\\quad\\Rightarrow\\quad S_t\\equiv Y_t-C_t=(1-c)\\times Y_t=s\\,Y_t"
 },
 {
  "symbol": "c",
  "name": "Propension marginale à consommer (constante, ~0,9 dans la vraie vie)",
  "chapter": 3,
  "explanation": "Intervient dans : Consommation et épargne (point 3.1.3).",
  "formula": "C_t=c\\times Y_t\\quad\\Rightarrow\\quad S_t\\equiv Y_t-C_t=(1-c)\\times Y_t=s\\,Y_t"
 },
 {
  "symbol": "S_t",
  "name": "Épargne",
  "chapter": 3,
  "explanation": "Intervient dans : Consommation et épargne (point 3.1.3).",
  "formula": "C_t=c\\times Y_t\\quad\\Rightarrow\\quad S_t\\equiv Y_t-C_t=(1-c)\\times Y_t=s\\,Y_t"
 },
 {
  "symbol": "s",
  "name": "Taux d'épargne = 1 − c (constant, ~0,1)",
  "chapter": 3,
  "explanation": "Selon le contexte : taux d'épargne (la part du revenu qu'on met de côté) ; taux d'épargne. Intervient dans : Consommation et épargne (point 3.1.3) ; Capital intensif d'état stationnaire (point 3.1.10) ; Revenu par tête de long terme avec système bancaire (point 3.2.1).",
  "formula": "C_t=c\\times Y_t\\quad\\Rightarrow\\quad S_t\\equiv Y_t-C_t=(1-c)\\times Y_t=s\\,Y_t"
 },
 {
  "symbol": "Y_t",
  "name": "Production (PIB)",
  "chapter": 3,
  "explanation": "Intervient dans : Fonction de production Cobb-Douglas (point 3.1.4).",
  "formula": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "K_t",
  "name": "Stock de capital physique",
  "chapter": 3,
  "explanation": "Selon le contexte : capital physique. Intervient dans : Fonction de production Cobb-Douglas (point 3.1.4) ; Fonction de production de Lucas (point 3.3.3).",
  "formula": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "A_t",
  "name": "Productivité (progrès technique)",
  "chapter": 3,
  "explanation": "Selon le contexte : productivité ; technologie (le savoir-faire, qui progresse au taux g) ; technologie. Intervient dans : Fonction de production Cobb-Douglas (point 3.1.4) ; Production par travailleur (point 3.1.5) ; Capital par tête de long terme (point 3.1.10).",
  "formula": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "L_t",
  "name": "Nombre de travailleurs",
  "chapter": 3,
  "explanation": "Intervient dans : Fonction de production Cobb-Douglas (point 3.1.4).",
  "formula": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "\\alpha",
  "name": "Part du capital dans le revenu (≈ 1/3), 0 < α < 1",
  "chapter": 3,
  "explanation": "Selon le contexte : part du capital dans la valeur ajoutée ; élasticité de la production au capital (0 < α < 1) ; élasticité de la production au capital. Intervient dans : Fonction de production Cobb-Douglas (point 3.1.4) ; Rémunération du capital (rendement réel) (point 3.1.4) ; Production par travailleur (point 3.1.5).",
  "formula": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "r_t",
  "name": "Rendement réel du capital (ce que rapporte une unité de capital)",
  "chapter": 3,
  "explanation": "Selon le contexte : rendement réel du capital. Intervient dans : Rémunération du capital (rendement réel) (point 3.1.4) ; Rendement du capital et salaires sur le SCE (point 3.1.11).",
  "formula": "\\alpha\\,\\frac{P_tY_t}{K_t}=r_t\\;\\Rightarrow\\;\\alpha\\,\\frac{Y_t}{K_t}=r_t\\qquad\\text{donc}\\qquad\\alpha=\\frac{r_tK_t}{P_tY_t}"
 },
 {
  "symbol": "P_t",
  "name": "Prix du bien (normalisé à 1)",
  "chapter": 3,
  "explanation": "Intervient dans : Rémunération du capital (rendement réel) (point 3.1.4).",
  "formula": "\\alpha\\,\\frac{P_tY_t}{K_t}=r_t\\;\\Rightarrow\\;\\alpha\\,\\frac{Y_t}{K_t}=r_t\\qquad\\text{donc}\\qquad\\alpha=\\frac{r_tK_t}{P_tY_t}"
 },
 {
  "symbol": "w_t",
  "name": "Salaire réel",
  "chapter": 3,
  "explanation": "Intervient dans : Rémunération du travail (salaire réel) (point 3.1.4) ; Rendement du capital et salaires sur le SCE (point 3.1.11).",
  "formula": "(1-\\alpha)\\,\\frac{P_tY_t}{L_t}=w_t\\;\\Rightarrow\\;(1-\\alpha)\\,\\frac{Y_t}{L_t}=w_t\\qquad\\text{donc}\\qquad 1-\\alpha=\\frac{w_tL_t}{P_tY_t}"
 },
 {
  "symbol": "Y_t/L_t",
  "name": "Production par travailleur",
  "chapter": 3,
  "explanation": "Intervient dans : Rémunération du travail (salaire réel) (point 3.1.4).",
  "formula": "(1-\\alpha)\\,\\frac{P_tY_t}{L_t}=w_t\\;\\Rightarrow\\;(1-\\alpha)\\,\\frac{Y_t}{L_t}=w_t\\qquad\\text{donc}\\qquad 1-\\alpha=\\frac{w_tL_t}{P_tY_t}"
 },
 {
  "symbol": "1-\\alpha",
  "name": "Part du travail dans la valeur ajoutée",
  "chapter": 3,
  "explanation": "Intervient dans : Rémunération du travail (salaire réel) (point 3.1.4).",
  "formula": "(1-\\alpha)\\,\\frac{P_tY_t}{L_t}=w_t\\;\\Rightarrow\\;(1-\\alpha)\\,\\frac{Y_t}{L_t}=w_t\\qquad\\text{donc}\\qquad 1-\\alpha=\\frac{w_tL_t}{P_tY_t}"
 },
 {
  "symbol": "y_t",
  "name": "Production par travailleur",
  "chapter": 3,
  "explanation": "Intervient dans : Production par travailleur (point 3.1.5).",
  "formula": "y_t=\\frac{Y_t}{L_t}=\\frac{K_t^{\\alpha}(A_tL_t)^{1-\\alpha}}{L_t}=K_t^{\\alpha}A_t^{1-\\alpha}L_t^{-\\alpha}=A_t^{1-\\alpha}\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}=A_t^{1-\\alpha}k_t^{\\alpha}"
 },
 {
  "symbol": "k_t",
  "name": "Capital par travailleur K_t/L_t",
  "chapter": 3,
  "explanation": "Intervient dans : Production par travailleur (point 3.1.5).",
  "formula": "y_t=\\frac{Y_t}{L_t}=\\frac{K_t^{\\alpha}(A_tL_t)^{1-\\alpha}}{L_t}=K_t^{\\alpha}A_t^{1-\\alpha}L_t^{-\\alpha}=A_t^{1-\\alpha}\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}=A_t^{1-\\alpha}k_t^{\\alpha}"
 },
 {
  "symbol": "n",
  "name": "Taux de croissance de la population",
  "chapter": 3,
  "explanation": "Selon le contexte : croissance de la population. Intervient dans : Population et technologie exogènes (point 3.1.6) ; Taux de croissance sur le SCE : variables agrégées (point 3.1.11) ; Revenu par tête de long terme avec système bancaire (point 3.2.1).",
  "formula": "L_{t+1}=(1+n)L_t\\;\\Rightarrow\\;L_t=L_0(1+n)^t\\qquad\\qquad A_{t+1}=(1+g)A_t\\;\\Rightarrow\\;A_t=A_0(1+g)^t"
 },
 {
  "symbol": "g",
  "name": "Taux de croissance de la technologie (PTF)",
  "chapter": 3,
  "explanation": "Selon le contexte : taux de croissance de la technologie ; croissance du progrès technique (permanente). Intervient dans : Population et technologie exogènes (point 3.1.6) ; Taux de croissance de long terme (point 3.1.10) ; Taux de croissance hors SCE (point 3.1.13).",
  "formula": "L_{t+1}=(1+n)L_t\\;\\Rightarrow\\;L_t=L_0(1+n)^t\\qquad\\qquad A_{t+1}=(1+g)A_t\\;\\Rightarrow\\;A_t=A_0(1+g)^t"
 },
 {
  "symbol": "L_0, A_0",
  "name": "Valeurs initiales",
  "chapter": 3,
  "explanation": "Intervient dans : Population et technologie exogènes (point 3.1.6).",
  "formula": "L_{t+1}=(1+n)L_t\\;\\Rightarrow\\;L_t=L_0(1+n)^t\\qquad\\qquad A_{t+1}=(1+g)A_t\\;\\Rightarrow\\;A_t=A_0(1+g)^t"
 },
 {
  "symbol": "K_{t+1}",
  "name": "Capital de la période suivante",
  "chapter": 3,
  "explanation": "Intervient dans : Accumulation du capital physique (point 3.1.7).",
  "formula": "K_{t+1}=(1-\\delta)K_t+sY_t"
 },
 {
  "symbol": "\\delta",
  "name": "Taux d'obsolescence / dépréciation (part de capital qui disparaît)",
  "chapter": 3,
  "explanation": "Selon le contexte : taux de dépréciation (la vitesse d'usure des machines) ; dépréciation du capital. Intervient dans : Accumulation du capital physique (point 3.1.7) ; Capital intensif d'état stationnaire (point 3.1.10) ; Revenu par tête de long terme avec système bancaire (point 3.2.1).",
  "formula": "K_{t+1}=(1-\\delta)K_t+sY_t"
 },
 {
  "symbol": "sY_t",
  "name": "Épargne = investissement I_t",
  "chapter": 3,
  "explanation": "Intervient dans : Accumulation du capital physique (point 3.1.7).",
  "formula": "K_{t+1}=(1-\\delta)K_t+sY_t"
 },
 {
  "symbol": "\\widetilde y_t, \\widetilde c_t, \\widetilde k_t",
  "name": "Production, consommation et capital par unité de travail efficace",
  "chapter": 3,
  "explanation": "Intervient dans : Variables en grandeur par unité de travail efficace (point 3.1.7).",
  "formula": "\\widetilde y_t\\equiv\\frac{Y_t}{A_tL_t}=\\frac{y_t}{A_t},\\qquad\\widetilde c_t\\equiv\\frac{C_t}{A_tL_t}=\\frac{c_t}{A_t},\\qquad\\widetilde k_t\\equiv\\frac{K_t}{A_tL_t}=\\frac{k_t}{A_t}"
 },
 {
  "symbol": "A_tL_t",
  "name": "Travail efficace (nombre de travailleurs × productivité)",
  "chapter": 3,
  "explanation": "Intervient dans : Variables en grandeur par unité de travail efficace (point 3.1.7).",
  "formula": "\\widetilde y_t\\equiv\\frac{Y_t}{A_tL_t}=\\frac{y_t}{A_t},\\qquad\\widetilde c_t\\equiv\\frac{C_t}{A_tL_t}=\\frac{c_t}{A_t},\\qquad\\widetilde k_t\\equiv\\frac{K_t}{A_tL_t}=\\frac{k_t}{A_t}"
 },
 {
  "symbol": "\\widetilde y_t",
  "name": "Production par unité de travail efficace",
  "chapter": 3,
  "explanation": "Selon le contexte : production par unité de capital humain. Intervient dans : Production en forme intensive (point 3.1.8) ; Variables intensives dans Lucas (point 3.3.5).",
  "formula": "\\widetilde y_t=\\widetilde k_t^{\\alpha}"
 },
 {
  "symbol": "\\widetilde k_t",
  "name": "Capital par unité de travail efficace",
  "chapter": 3,
  "explanation": "Selon le contexte : capital physique par unité de capital humain. Intervient dans : Production en forme intensive (point 3.1.8) ; Variables intensives dans Lucas (point 3.3.5).",
  "formula": "\\widetilde y_t=\\widetilde k_t^{\\alpha}"
 },
 {
  "symbol": "(1-\\delta)\\widetilde k_t",
  "name": "Capital qui reste après obsolescence",
  "chapter": 3,
  "explanation": "Intervient dans : Accumulation du capital par unité de travail efficace (point 3.1.8).",
  "formula": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\,\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}"
 },
 {
  "symbol": "s\\widetilde k_t^{\\alpha}",
  "name": "Épargne (investissement)",
  "chapter": 3,
  "explanation": "Selon le contexte : investissement (épargne). Intervient dans : Accumulation du capital par unité de travail efficace (point 3.1.8) ; Loi de mouvement du capital intensif (point 3.1.8).",
  "formula": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\,\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}"
 },
 {
  "symbol": "(1+g)(1+n)",
  "name": "Facteur de dilution : le travail efficace augmente à ce rythme",
  "chapter": 3,
  "explanation": "Intervient dans : Accumulation du capital par unité de travail efficace (point 3.1.8).",
  "formula": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\,\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}"
 },
 {
  "symbol": "\\Delta\\widetilde k_t=\\widetilde k_{t+1}-\\widetilde k_t",
  "name": "Variation du capital par unité de travail efficace",
  "chapter": 3,
  "explanation": "Intervient dans : Loi de mouvement du capital intensif (point 3.1.8).",
  "formula": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{n+g+\\delta}{(1+n)(1+g)}\\,\\widetilde k_t\\qquad\\text{(en posant }n\\times g\\approx0\\text{)}"
 },
 {
  "symbol": "(n+g+\\delta)\\widetilde k_t",
  "name": "Investissement « de remplacement » (usure δ + dilution par n et g)",
  "chapter": 3,
  "explanation": "Intervient dans : Loi de mouvement du capital intensif (point 3.1.8).",
  "formula": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{n+g+\\delta}{(1+n)(1+g)}\\,\\widetilde k_t\\qquad\\text{(en posant }n\\times g\\approx0\\text{)}"
 },
 {
  "symbol": "\\widetilde k^*",
  "name": "Capital par unité de travail efficace d'état stationnaire (le niveau où le capital ne bouge plus)",
  "chapter": 3,
  "explanation": "Selon le contexte : capital intensif d'état stationnaire. Intervient dans : Capital intensif d'état stationnaire (point 3.1.10) ; État stationnaire du modèle de Lucas (point 3.3.5).",
  "formula": "\\widetilde k^*=\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
 },
 {
  "symbol": "n, g",
  "name": "Croissances de la population et de la technologie",
  "chapter": 3,
  "explanation": "Intervient dans : Capital intensif d'état stationnaire (point 3.1.10).",
  "formula": "\\widetilde k^*=\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
 },
 {
  "symbol": "k_t^*",
  "name": "Capital par tête de LT (le capital de chaque personne, à long terme)",
  "chapter": 3,
  "explanation": "Intervient dans : Capital par tête de long terme (point 3.1.10).",
  "formula": "\\widetilde k_t=\\frac{k_t}{A_t}\\;\\Rightarrow\\;k_t^*=A_t\\,\\widetilde k^*=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
 },
 {
  "symbol": "y_t^*",
  "name": "Production par tête de LT (le revenu de chaque personne)",
  "chapter": 3,
  "explanation": "Selon le contexte : revenu par tête sur le SCE ; PIB par tête sur le SCE. Intervient dans : Production et consommation par tête de long terme (point 3.1.10) ; Trajectoire du PIB/tête : SCE × ajustement transitoire (point 3.1.13) ; État stationnaire du modèle de Lucas (point 3.3.5).",
  "formula": "y_t^*=A_t^{1-\\alpha}k_t^{*\\alpha}=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{et}\\qquad c_t^*=(1-s)\\,y_t^*"
 },
 {
  "symbol": "c_t^*",
  "name": "Consommation par tête de LT (ce que chacun dépense pour vivre)",
  "chapter": 3,
  "explanation": "Intervient dans : Production et consommation par tête de long terme (point 3.1.10).",
  "formula": "y_t^*=A_t^{1-\\alpha}k_t^{*\\alpha}=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{et}\\qquad c_t^*=(1-s)\\,y_t^*"
 },
 {
  "symbol": "g_y^*",
  "name": "Taux de croissance de LT du revenu par tête",
  "chapter": 3,
  "explanation": "Intervient dans : Taux de croissance de long terme (point 3.1.10).",
  "formula": "g_y^*=\\frac{d\\log y_t^*}{dt}=\\frac{d}{dt}\\left[\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}\\right]=\\frac{d}{dt}\\log A_t=g"
 },
 {
  "symbol": "g_y, g_k, g_c",
  "name": "Taux de croissance du revenu, du capital et de la consommation par tête",
  "chapter": 3,
  "explanation": "Intervient dans : Taux de croissance sur le SCE : variables par tête (point 3.1.11).",
  "formula": "g_y=g_k=g_c=g_A=g"
 },
 {
  "symbol": "g_A",
  "name": "Taux de croissance de la technologie",
  "chapter": 3,
  "explanation": "Intervient dans : Taux de croissance sur le SCE : variables par tête (point 3.1.11).",
  "formula": "g_y=g_k=g_c=g_A=g"
 },
 {
  "symbol": "g_Y, g_K, g_C",
  "name": "Taux de croissance de la production, du capital et de la consommation totales",
  "chapter": 3,
  "explanation": "Intervient dans : Taux de croissance sur le SCE : variables agrégées (point 3.1.11).",
  "formula": "g_Y=g_K=g_C=g_A+n=g+n"
 },
 {
  "symbol": "\\widetilde c^*",
  "name": "Consommation de LT par unité efficace",
  "chapter": 3,
  "explanation": "Intervient dans : Capital de la règle d'or (point 3.1.12).",
  "formula": "\\max\\widetilde c^*=\\widetilde k^{*\\alpha}-s\\widetilde k^{*\\alpha}=\\widetilde k^{*\\alpha}-(\\delta+n+g)\\widetilde k^*\\;\\longrightarrow\\;\\widetilde k^{*OR}=\\left(\\frac{\\alpha}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
 },
 {
  "symbol": "\\widetilde k^{*OR}",
  "name": "Capital intensif de la règle d'or",
  "chapter": 3,
  "explanation": "Intervient dans : Capital de la règle d'or (point 3.1.12).",
  "formula": "\\max\\widetilde c^*=\\widetilde k^{*\\alpha}-s\\widetilde k^{*\\alpha}=\\widetilde k^{*\\alpha}-(\\delta+n+g)\\widetilde k^*\\;\\longrightarrow\\;\\widetilde k^{*OR}=\\left(\\frac{\\alpha}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
 },
 {
  "symbol": "s^{OR}",
  "name": "Taux d'épargne de la règle d'or",
  "chapter": 3,
  "explanation": "Intervient dans : Taux d'épargne de la règle d'or (point 3.1.12).",
  "formula": "s^{OR}=\\alpha"
 },
 {
  "symbol": "\\widetilde k_t/\\widetilde k^*",
  "name": "Écart du capital intensif à son état stationnaire",
  "chapter": 3,
  "explanation": "Intervient dans : Trajectoire du PIB/tête : SCE × ajustement transitoire (point 3.1.13).",
  "formula": "y_t\\equiv A_t\\widetilde y_t=A_t\\widetilde k_t^{\\alpha}=\\underbrace{A_t\\widetilde k^{*\\alpha}}_{=y_t^*}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\;\\Rightarrow\\;y_t=y_t^*\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}"
 },
 {
  "symbol": "g_{\\widetilde k}",
  "name": "Croissance du capital intensif (transitoire, s'annule à l'état stationnaire)",
  "chapter": 3,
  "explanation": "Selon le contexte : taux de croissance du capital intensif ; composante transitoire de la croissance. Intervient dans : Taux de croissance hors SCE (point 3.1.13) ; Taux de croissance du capital intensif (point 3.1.14) ; Effet transitoire de s sur la croissance (point 3.1.19).",
  "formula": "g_y\\equiv\\frac{\\Delta y_t}{y_t}=\\Delta\\log y_t=\\frac{\\Delta y_t^*}{y_t^*}+\\alpha\\frac{\\Delta\\widetilde k_t}{\\widetilde k_t}=g+\\alpha\\,\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=g+\\alpha\\,g_{\\widetilde k}"
 },
 {
  "symbol": "s\\widetilde k_t^{\\alpha-1}",
  "name": "Productivité moyenne du capital × s (décroissante en k̃)",
  "chapter": 3,
  "explanation": "Intervient dans : Taux de croissance du capital intensif (point 3.1.14).",
  "formula": "g_{\\widetilde k}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=\\frac{s\\widetilde k_t^{\\alpha-1}-s\\widetilde k^{*\\alpha-1}}{(1+n)(1+g)}"
 },
 {
  "symbol": "s\\widetilde k^{*\\alpha-1}",
  "name": "La même grandeur à l'état stationnaire (= n+g+δ)",
  "chapter": 3,
  "explanation": "Intervient dans : Taux de croissance du capital intensif (point 3.1.14).",
  "formula": "g_{\\widetilde k}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=\\frac{s\\widetilde k_t^{\\alpha-1}-s\\widetilde k^{*\\alpha-1}}{(1+n)(1+g)}"
 },
 {
  "symbol": "\\log y_t^*",
  "name": "Droite du SCE, de pente g",
  "chapter": 3,
  "explanation": "Intervient dans : log du PIB/tête : SCE + ajustement (point 3.1.15).",
  "formula": "\\log y_t=\\log y_t^*+\\alpha\\log\\frac{\\widetilde k_t}{\\widetilde k^*}\\qquad\\text{avec}\\qquad\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)"
 },
 {
  "symbol": "\\alpha\\log(\\widetilde k_t/\\widetilde k^*)",
  "name": "Ajustement transitoire (disparaît)",
  "chapter": 3,
  "explanation": "Intervient dans : log du PIB/tête : SCE + ajustement (point 3.1.15).",
  "formula": "\\log y_t=\\log y_t^*+\\alpha\\log\\frac{\\widetilde k_t}{\\widetilde k^*}\\qquad\\text{avec}\\qquad\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)"
 },
 {
  "symbol": "\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}",
  "name": "Terme constant : il décale la droite vers le haut ou vers le bas",
  "chapter": 3,
  "explanation": "Intervient dans : log du PIB/tête : SCE + ajustement (point 3.1.15).",
  "formula": "\\log y_t=\\log y_t^*+\\alpha\\log\\frac{\\widetilde k_t}{\\widetilde k^*}\\qquad\\text{avec}\\qquad\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)"
 },
 {
  "symbol": "A_t(\\widetilde k^*)^{\\alpha}",
  "name": "Y_t^*, niveau du SCE (inchangé)",
  "chapter": 3,
  "explanation": "Intervient dans : Trajectoire après une destruction de capital (point 3.1.17).",
  "formula": "y_t=A_t(\\widetilde k^*)^{\\alpha}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\qquad\\text{avec}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k}"
 },
 {
  "symbol": "(\\widetilde k_t/\\widetilde k^*)^{\\alpha}",
  "name": "Terme hors SCE (< 1 après la destruction)",
  "chapter": 3,
  "explanation": "Intervient dans : Trajectoire après une destruction de capital (point 3.1.17).",
  "formula": "y_t=A_t(\\widetilde k^*)^{\\alpha}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\qquad\\text{avec}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k}"
 },
 {
  "symbol": "s'",
  "name": "Nouveau taux d'épargne (s' > s)",
  "chapter": 3,
  "explanation": "Intervient dans : Nouvel état stationnaire après une hausse de s (point 3.1.18).",
  "formula": "\\widetilde k^{*\\prime}=\\left(\\frac{s'}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}>\\widetilde k^*\\qquad\\text{et}\\qquad\\widetilde y^{*\\prime}=\\widetilde k^{*\\prime\\,\\alpha}>\\widetilde y^*"
 },
 {
  "symbol": "\\widetilde k^{*\\prime}, \\widetilde y^{*\\prime}",
  "name": "Nouveaux états stationnaires",
  "chapter": 3,
  "explanation": "Intervient dans : Nouvel état stationnaire après une hausse de s (point 3.1.18).",
  "formula": "\\widetilde k^{*\\prime}=\\left(\\frac{s'}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}>\\widetilde k^*\\qquad\\text{et}\\qquad\\widetilde y^{*\\prime}=\\widetilde k^{*\\prime\\,\\alpha}>\\widetilde y^*"
 },
 {
  "symbol": "\\widetilde\\imath_t",
  "name": "Investissement par unité de travail efficace",
  "chapter": 3,
  "explanation": "Intervient dans : Investissement et consommation intensifs (point 3.1.20).",
  "formula": "\\widetilde\\imath_t=s\\,\\widetilde y_t\\qquad\\text{et}\\qquad\\widetilde c_t=(1-s)\\,\\widetilde y_t"
 },
 {
  "symbol": "\\widetilde c_t",
  "name": "Consommation par unité de travail efficace",
  "chapter": 3,
  "explanation": "Intervient dans : Investissement et consommation intensifs (point 3.1.20).",
  "formula": "\\widetilde\\imath_t=s\\,\\widetilde y_t\\qquad\\text{et}\\qquad\\widetilde c_t=(1-s)\\,\\widetilde y_t"
 },
 {
  "symbol": "\\log y_0^*, \\log y_1^*",
  "name": "Log du revenu de SCE avant et après",
  "chapter": 3,
  "explanation": "Intervient dans : Écart de niveau en log après une hausse de s (point 3.1.21).",
  "formula": "\\log y_1^*-\\log y_0^*=\\frac{\\alpha}{1-\\alpha}\\left[\\log s'-\\log s\\right]"
 },
 {
  "symbol": "\\alpha/(1-\\alpha)",
  "name": "Coefficient (= 0,5 si α = 1/3)",
  "chapter": 3,
  "explanation": "Intervient dans : Écart de niveau en log après une hausse de s (point 3.1.21).",
  "formula": "\\log y_1^*-\\log y_0^*=\\frac{\\alpha}{1-\\alpha}\\left[\\log s'-\\log s\\right]"
 },
 {
  "symbol": "\\beta",
  "name": "Efficacité du système bancaire (part de l'épargne transformée en investissement)",
  "chapter": 3,
  "explanation": "Intervient dans : Revenu par tête de long terme avec système bancaire (point 3.2.1).",
  "formula": "y_t^*=A_t\\times\\left(\\frac{\\beta\\,s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad(0<\\beta<1)"
 },
 {
  "symbol": "H_t",
  "name": "Capital humain",
  "chapter": 3,
  "explanation": "Selon le contexte : capital humain (total) ; capital humain, qui croît au rythme g_H. Intervient dans : Accumulation du capital humain (point 3.3.2) ; Fonction de production de Lucas (point 3.3.3) ; État stationnaire du modèle de Lucas (point 3.3.5).",
  "formula": "H_{t+1}=(1-\\delta_H)\\,H_t+E_t\\qquad\\text{avec}\\qquad E_t=u\\times H_t"
 },
 {
  "symbol": "\\delta_H",
  "name": "Dépréciation du capital humain",
  "chapter": 3,
  "explanation": "Intervient dans : Accumulation du capital humain (point 3.3.2) ; Croissance du capital humain et SCE (point 3.3.4).",
  "formula": "H_{t+1}=(1-\\delta_H)\\,H_t+E_t\\qquad\\text{avec}\\qquad E_t=u\\times H_t"
 },
 {
  "symbol": "u",
  "name": "Part du temps passé à se former (0 < u < 1)",
  "chapter": 3,
  "explanation": "Selon le contexte : part du temps consacrée à la formation ; part du temps passé à se former. Intervient dans : Accumulation du capital humain (point 3.3.2) ; Fonction de production de Lucas (point 3.3.3) ; Croissance du capital humain et SCE (point 3.3.4).",
  "formula": "H_{t+1}=(1-\\delta_H)\\,H_t+E_t\\qquad\\text{avec}\\qquad E_t=u\\times H_t"
 },
 {
  "symbol": "E_t",
  "name": "Capital humain créé par la formation",
  "chapter": 3,
  "explanation": "Intervient dans : Accumulation du capital humain (point 3.3.2).",
  "formula": "H_{t+1}=(1-\\delta_H)\\,H_t+E_t\\qquad\\text{avec}\\qquad E_t=u\\times H_t"
 },
 {
  "symbol": "(1-u)H_t",
  "name": "Capital humain disponible pour produire",
  "chapter": 3,
  "explanation": "Intervient dans : Fonction de production de Lucas (point 3.3.3).",
  "formula": "Y_t=K_t^{\\alpha}\\big((1-u)\\times H_t\\big)^{1-\\alpha}"
 },
 {
  "symbol": "g_K, g_H",
  "name": "Taux de croissance du capital physique et du capital humain",
  "chapter": 3,
  "explanation": "Intervient dans : Croissance du PIB dans le modèle de Lucas (point 3.3.4).",
  "formula": "g_y=g_Y=\\alpha\\,g_K+(1-\\alpha)\\,g_H"
 },
 {
  "symbol": "s\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}",
  "name": "Investissement par unité de capital humain",
  "chapter": 3,
  "explanation": "Intervient dans : Loi de mouvement du capital dans Lucas (point 3.3.5).",
  "formula": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}}{1+u-\\delta_H}-\\frac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\,\\widetilde k_t"
 },
 {
  "symbol": "(\\delta+u-\\delta_H)\\widetilde k_t",
  "name": "Remplacement et dilution",
  "chapter": 3,
  "explanation": "Intervient dans : Loi de mouvement du capital dans Lucas (point 3.3.5).",
  "formula": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}}{1+u-\\delta_H}-\\frac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\,\\widetilde k_t"
 },
 {
  "symbol": "H_t \\approx (1+g_H)^t",
  "name": "Capital humain qui croît dans le temps",
  "chapter": 3,
  "explanation": "Intervient dans : PIB/tête sur le SCE dans le modèle de Lucas (point 3.3.6).",
  "formula": "y_t^*=H_t\\times(1-u)\\times\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{avec}\\quad g_H=u-\\delta_H"
 },
 {
  "symbol": "(1-u)",
  "name": "Part du temps consacrée à produire",
  "chapter": 3,
  "explanation": "Intervient dans : PIB/tête sur le SCE dans le modèle de Lucas (point 3.3.6).",
  "formula": "y_t^*=H_t\\times(1-u)\\times\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{avec}\\quad g_H=u-\\delta_H"
 },
 {
  "symbol": "\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\alpha/(1-\\alpha)}",
  "name": "Terme comme dans Solow",
  "chapter": 3,
  "explanation": "Intervient dans : PIB/tête sur le SCE dans le modèle de Lucas (point 3.3.6).",
  "formula": "y_t^*=H_t\\times(1-u)\\times\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{avec}\\quad g_H=u-\\delta_H"
 },
 {
  "symbol": "\\bar H_t",
  "name": "Capital humain moyen de la société (pris comme donné par chaque individu)",
  "chapter": 3,
  "explanation": "Intervient dans : Production avec externalité de capital humain (point 3.3.8).",
  "formula": "Y_t=K_t^{\\alpha}\\big((1-u)H_t\\big)^{1-\\alpha}\\,\\bar H_t^{\\,\\psi}"
 },
 {
  "symbol": "\\psi",
  "name": "Intensité de l'externalité",
  "chapter": 3,
  "explanation": "Intervient dans : Production avec externalité de capital humain (point 3.3.8).",
  "formula": "Y_t=K_t^{\\alpha}\\big((1-u)H_t\\big)^{1-\\alpha}\\,\\bar H_t^{\\,\\psi}"
 },
 {
  "symbol": "\\phi",
  "name": "Rendement de l'éducation (φ < 1 : décroissant ; φ = 1 : constant)",
  "chapter": 3,
  "explanation": "Intervient dans : Éducation à rendements décroissants (point 3.3.9).",
  "formula": "H_{t+1}=(1-\\delta_H)H_t+uH_t^{\\phi}\\;(\\phi<1)\\qquad\\Longrightarrow\\qquad g_{H,t}=uH_t^{\\phi-1}\\quad\\text{et}\\quad\\Delta\\log g_{H,t}=(\\phi-1)\\,g_{H,t}<0"
 },
 {
  "symbol": "g_{H,t}",
  "name": "Taux de croissance du capital humain",
  "chapter": 3,
  "explanation": "Intervient dans : Éducation à rendements décroissants (point 3.3.9).",
  "formula": "H_{t+1}=(1-\\delta_H)H_t+uH_t^{\\phi}\\;(\\phi<1)\\qquad\\Longrightarrow\\qquad g_{H,t}=uH_t^{\\phi-1}\\quad\\text{et}\\quad\\Delta\\log g_{H,t}=(\\phi-1)\\,g_{H,t}<0"
 },
 {
  "symbol": "\\text{SCE}",
  "name": "Sentier de croissance équilibrée ",
  "chapter": 3,
  "explanation": "trajectoire de long terme où les grandeurs par unité de travail efficace sont constantes et où y, k, c croissent au même taux g.",
  "formula": "\\text{SCE}"
 },
 {
  "symbol": "\\text{PTF}",
  "name": "Productivité totale des facteurs ",
  "chapter": 3,
  "explanation": "la part de la production non expliquée par l’accumulation de capital et de travail (technologie A).",
  "formula": "\\text{PTF}"
 },
 {
  "symbol": "c_M",
  "name": "Coût unitaire moyen",
  "chapter": 4,
  "explanation": "Intervient dans : Coût moyen d'une idée (point 4.1.3).",
  "formula": "c_M=\\frac{\\bar C}{Y}+c"
 },
 {
  "symbol": "\\bar C",
  "name": "Coût fixe de production de l'idée (R&D)",
  "chapter": 4,
  "explanation": "Selon le contexte : coût fixe. Intervient dans : Coût moyen d'une idée (point 4.1.3) ; Coût total d'une idée (point 4.1.3).",
  "formula": "c_M=\\frac{\\bar C}{Y}+c"
 },
 {
  "symbol": "Y",
  "name": "Nombre d'unités produites/vendues",
  "chapter": 4,
  "explanation": "Selon le contexte : quantité. Intervient dans : Coût moyen d'une idée (point 4.1.3) ; Coût total d'une idée (point 4.1.3).",
  "formula": "c_M=\\frac{\\bar C}{Y}+c"
 },
 {
  "symbol": "c",
  "name": "Coût marginal de production (faible mais > 0)",
  "chapter": 4,
  "explanation": "Selon le contexte : coût marginal. Intervient dans : Coût moyen d'une idée (point 4.1.3) ; Coût total d'une idée (point 4.1.3).",
  "formula": "c_M=\\frac{\\bar C}{Y}+c"
 },
 {
  "symbol": "CT",
  "name": "Coût total",
  "chapter": 4,
  "explanation": "Intervient dans : Coût total d'une idée (point 4.1.3).",
  "formula": "CT=\\bar C+c\\,Y"
 },
 {
  "symbol": "p^*",
  "name": "Prix minimal que doit pratiquer l'innovateur pour couvrir son coût fixe",
  "chapter": 4,
  "explanation": "Intervient dans : Conditions de prix de l'innovateur et de l'imitateur (point 4.1.4).",
  "formula": "c<C_M\\le p^*\\qquad\\text{(innovateur)}\\qquad\\qquad c\\le p<C_M\\le p^*\\qquad\\text{(imitateur, car }C_i\\approx0\\text{)}"
 },
 {
  "symbol": "p",
  "name": "Prix de l'imitateur (sans coût de R&D)",
  "chapter": 4,
  "explanation": "Intervient dans : Conditions de prix de l'innovateur et de l'imitateur (point 4.1.4).",
  "formula": "c<C_M\\le p^*\\qquad\\text{(innovateur)}\\qquad\\qquad c\\le p<C_M\\le p^*\\qquad\\text{(imitateur, car }C_i\\approx0\\text{)}"
 },
 {
  "symbol": "C_M",
  "name": "Coût moyen",
  "chapter": 4,
  "explanation": "Intervient dans : Conditions de prix de l'innovateur et de l'imitateur (point 4.1.4).",
  "formula": "c<C_M\\le p^*\\qquad\\text{(innovateur)}\\qquad\\qquad c\\le p<C_M\\le p^*\\qquad\\text{(imitateur, car }C_i\\approx0\\text{)}"
 },
 {
  "symbol": "C_i",
  "name": "Coût fixe d'imitation (≈ 0)",
  "chapter": 4,
  "explanation": "Intervient dans : Conditions de prix de l'innovateur et de l'imitateur (point 4.1.4).",
  "formula": "c<C_M\\le p^*\\qquad\\text{(innovateur)}\\qquad\\qquad c\\le p<C_M\\le p^*\\qquad\\text{(imitateur, car }C_i\\approx0\\text{)}"
 },
 {
  "symbol": "K_t",
  "name": "Capital physique",
  "chapter": 4,
  "explanation": "Intervient dans : Fonction de production de Romer (point 4.2).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_t\\,L_{y,t})^{1-\\alpha}\\qquad\\text{avec}\\qquad L_{y,t}=(1-s_R)\\,L_t"
 },
 {
  "symbol": "A_t",
  "name": "Stock d'idées (technologie)",
  "chapter": 4,
  "explanation": "Selon le contexte : stock d'idées existantes. Intervient dans : Fonction de production de Romer (point 4.2) ; Taux de découverte apparent avec externalités (point 4.2.2).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_t\\,L_{y,t})^{1-\\alpha}\\qquad\\text{avec}\\qquad L_{y,t}=(1-s_R)\\,L_t"
 },
 {
  "symbol": "L_{y,t}",
  "name": "Travailleurs du secteur productif",
  "chapter": 4,
  "explanation": "Intervient dans : Fonction de production de Romer (point 4.2).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_t\\,L_{y,t})^{1-\\alpha}\\qquad\\text{avec}\\qquad L_{y,t}=(1-s_R)\\,L_t"
 },
 {
  "symbol": "s_R",
  "name": "Part des travailleurs en R&D",
  "chapter": 4,
  "explanation": "Selon le contexte : part des chercheurs. Intervient dans : Fonction de production de Romer (point 4.2) ; Production intensive de Romer (point 4.2.7).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_t\\,L_{y,t})^{1-\\alpha}\\qquad\\text{avec}\\qquad L_{y,t}=(1-s_R)\\,L_t"
 },
 {
  "symbol": "\\delta",
  "name": "Dépréciation",
  "chapter": 4,
  "explanation": "Intervient dans : Accumulation du capital et de la population (point 4.2) ; Productivité marginale du capital et taux d'intérêt (point 4.3.2).",
  "formula": "K_{t+1}=(1-\\delta)K_t+sY_t\\qquad\\qquad L_{t+1}=(1+n)L_t"
 },
 {
  "symbol": "s",
  "name": "Taux d'épargne",
  "chapter": 4,
  "explanation": "Intervient dans : Accumulation du capital et de la population (point 4.2).",
  "formula": "K_{t+1}=(1-\\delta)K_t+sY_t\\qquad\\qquad L_{t+1}=(1+n)L_t"
 },
 {
  "symbol": "n",
  "name": "Croissance de la population",
  "chapter": 4,
  "explanation": "Intervient dans : Accumulation du capital et de la population (point 4.2) ; Croissance du progrès technique sur le SCE (point 4.2.5) ; Croissance du PT dans le cas simplifié (point 4.2.8).",
  "formula": "K_{t+1}=(1-\\delta)K_t+sY_t\\qquad\\qquad L_{t+1}=(1+n)L_t"
 },
 {
  "symbol": "\\Delta A_t",
  "name": "Nouvelles idées de la période",
  "chapter": 4,
  "explanation": "Intervient dans : Dynamique apparente de la technologie (point 4.2.1).",
  "formula": "A_{t+1}=A_t+\\Delta A_t\\qquad\\text{avec}\\qquad\\Delta A_t=\\tau\\,L_{a,t}\\qquad\\text{et}\\qquad L_{a,t}=s_R\\,L_t"
 },
 {
  "symbol": "\\tau",
  "name": "Taux apparent de découverte (idées par chercheur)",
  "chapter": 4,
  "explanation": "Intervient dans : Dynamique apparente de la technologie (point 4.2.1).",
  "formula": "A_{t+1}=A_t+\\Delta A_t\\qquad\\text{avec}\\qquad\\Delta A_t=\\tau\\,L_{a,t}\\qquad\\text{et}\\qquad L_{a,t}=s_R\\,L_t"
 },
 {
  "symbol": "L_{a,t}",
  "name": "Nombre de chercheurs",
  "chapter": 4,
  "explanation": "Intervient dans : Dynamique apparente de la technologie (point 4.2.1) ; Taux de découverte apparent avec externalités (point 4.2.2).",
  "formula": "A_{t+1}=A_t+\\Delta A_t\\qquad\\text{avec}\\qquad\\Delta A_t=\\tau\\,L_{a,t}\\qquad\\text{et}\\qquad L_{a,t}=s_R\\,L_t"
 },
 {
  "symbol": "\\rho",
  "name": "Productivité de base de la recherche (ρ > 0)",
  "chapter": 4,
  "explanation": "Selon le contexte : nombre d'idées par chercheur. Intervient dans : Taux de découverte apparent avec externalités (point 4.2.2) ; Dynamique du PT dans le cas simplifié (point 4.2.8).",
  "formula": "\\tau=\\frac{\\rho\\,A_t^{\\phi}}{L_{a,t}^{\\,1-\\lambda}}\\qquad(\\rho>0,\\;\\phi\\le1,\\;0<\\lambda<1)"
 },
 {
  "symbol": "\\phi",
  "name": "Intensité de l'externalité positive de connaissance (φ ≤ 1)",
  "chapter": 4,
  "explanation": "Selon le contexte : intensité de l'externalité de connaissance. Intervient dans : Taux de découverte apparent avec externalités (point 4.2.2) ; Croissance du progrès technique sur le SCE (point 4.2.5).",
  "formula": "\\tau=\\frac{\\rho\\,A_t^{\\phi}}{L_{a,t}^{\\,1-\\lambda}}\\qquad(\\rho>0,\\;\\phi\\le1,\\;0<\\lambda<1)"
 },
 {
  "symbol": "\\lambda",
  "name": "Intensité de l'externalité négative de duplication (0 < λ < 1)",
  "chapter": 4,
  "explanation": "Selon le contexte : absence de duplication (λ = 1 : aucune duplication). Intervient dans : Taux de découverte apparent avec externalités (point 4.2.2) ; Croissance du progrès technique sur le SCE (point 4.2.5).",
  "formula": "\\tau=\\frac{\\rho\\,A_t^{\\phi}}{L_{a,t}^{\\,1-\\lambda}}\\qquad(\\rho>0,\\;\\phi\\le1,\\;0<\\lambda<1)"
 },
 {
  "symbol": "\\rho A_t^{\\phi}L_{a,t}^{\\lambda}",
  "name": "Nombre effectif de nouvelles idées",
  "chapter": 4,
  "explanation": "Intervient dans : Dynamique effective de la technologie (point 4.2.3).",
  "formula": "\\Delta A_t=\\tau L_{a,t}=\\underbrace{\\rho A_t^{\\phi}L_{a,t}^{\\lambda-1}}_{=\\tau}L_{a,t}=\\rho\\,A_t^{\\phi}\\,L_{a,t}^{\\lambda}\\qquad\\Longleftrightarrow\\qquad A_{t+1}-A_t=\\rho A_t^{\\phi}L_{a,t}^{\\lambda}"
 },
 {
  "symbol": "g_y, g_k, g_A",
  "name": "Taux de croissance du revenu par tête, du capital par tête et de la technologie",
  "chapter": 4,
  "explanation": "Intervient dans : Sentier de croissance équilibrée de Romer (point 4.2.4).",
  "formula": "g_y=g_k=g_A\\qquad(s_R\\text{ constant})"
 },
 {
  "symbol": "g_A^*",
  "name": "Taux de croissance de la technologie sur le SCE",
  "chapter": 4,
  "explanation": "Selon le contexte : croissance de la technologie (= λn/(1−φ)) ; croissance de la technologie sur le SCE ; croissance du PT de long terme. Intervient dans : Croissance du progrès technique sur le SCE (point 4.2.5) ; Revenu par tête sur le SCE de Romer (équation (1)) (point 4.2.6) ; Niveau de la technologie sur le SCE (point 4.2.8).",
  "formula": "g_A^*=\\frac{\\lambda\\,n}{1-\\phi}"
 },
 {
  "symbol": "A_t^*",
  "name": "Niveau de technologie sur le SCE",
  "chapter": 4,
  "explanation": "Selon le contexte : stock d'idées sur le SCE. Intervient dans : Revenu par tête sur le SCE de Romer (équation (1)) (point 4.2.6) ; Niveau de la technologie sur le SCE (point 4.2.8).",
  "formula": "y_t^*=A_t^*\\times(1-s_R)\\times\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
 },
 {
  "symbol": "(1-s_R)",
  "name": "Part des travailleurs qui produisent des biens",
  "chapter": 4,
  "explanation": "Intervient dans : Revenu par tête sur le SCE de Romer (équation (1)) (point 4.2.6).",
  "formula": "y_t^*=A_t^*\\times(1-s_R)\\times\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
 },
 {
  "symbol": "\\widetilde y_t",
  "name": "Production par unité de travail efficace",
  "chapter": 4,
  "explanation": "Intervient dans : Production intensive de Romer (point 4.2.7).",
  "formula": "\\widetilde y_t=\\frac{Y_t}{A_tL_t}=\\left(\\frac{K_t}{A_tL_t}\\right)^{\\alpha}\\left(\\frac{A_tL_t(1-s_R)}{A_tL_t}\\right)^{1-\\alpha}=(1-s_R)^{1-\\alpha}\\,\\widetilde k_t^{\\alpha}"
 },
 {
  "symbol": "\\widetilde k_t",
  "name": "Capital par unité de travail efficace",
  "chapter": 4,
  "explanation": "Intervient dans : Production intensive de Romer (point 4.2.7).",
  "formula": "\\widetilde y_t=\\frac{Y_t}{A_tL_t}=\\left(\\frac{K_t}{A_tL_t}\\right)^{\\alpha}\\left(\\frac{A_tL_t(1-s_R)}{A_tL_t}\\right)^{1-\\alpha}=(1-s_R)^{1-\\alpha}\\,\\widetilde k_t^{\\alpha}"
 },
 {
  "symbol": "\\widetilde k_t^*, \\widetilde y_t^*",
  "name": "Capital et production intensifs d'état stationnaire",
  "chapter": 4,
  "explanation": "Intervient dans : Capital intensif d'état stationnaire (Romer) (point 4.2.7).",
  "formula": "\\widetilde k_t^*=(1-s_R)\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{1}{1-\\alpha}}\\qquad\\text{et}\\qquad\\widetilde y_t^*=\\frac{y_t^*}{A_t^*}=(1-s_R)\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
 },
 {
  "symbol": "s_RL_t",
  "name": "Nombre de chercheurs",
  "chapter": 4,
  "explanation": "Intervient dans : Dynamique du PT dans le cas simplifié (point 4.2.8).",
  "formula": "A_{t+1}=A_t+\\rho\\,s_R\\,L_t\\;\\Longrightarrow\\;g_{A,t}=\\frac{A_{t+1}-A_t}{A_t}=\\rho\\,\\frac{s_R\\,L_t}{A_t}"
 },
 {
  "symbol": "g_{A,t}",
  "name": "Taux de croissance de la technologie",
  "chapter": 4,
  "explanation": "Intervient dans : Dynamique du PT dans le cas simplifié (point 4.2.8).",
  "formula": "A_{t+1}=A_t+\\rho\\,s_R\\,L_t\\;\\Longrightarrow\\;g_{A,t}=\\frac{A_{t+1}-A_t}{A_t}=\\rho\\,\\frac{s_R\\,L_t}{A_t}"
 },
 {
  "symbol": "(1-s_R)\\rho\\,s_R/g_A^*",
  "name": "Effet R&D",
  "chapter": 4,
  "explanation": "Intervient dans : PIB par tête du cas simplifié : effet R&D, effet taille, effet Solow (point 4.2.8).",
  "formula": "y_t^*=(1-s_R)\\,\\rho\\,\\frac{s_R}{g_A^*}\\,L_t\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
 },
 {
  "symbol": "L_t",
  "name": "Effet taille (effet d'échelle)",
  "chapter": 4,
  "explanation": "Intervient dans : PIB par tête du cas simplifié : effet R&D, effet taille, effet Solow (point 4.2.8).",
  "formula": "y_t^*=(1-s_R)\\,\\rho\\,\\frac{s_R}{g_A^*}\\,L_t\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
 },
 {
  "symbol": "(s/(n+\\delta+g_A^*))^{\\alpha/(1-\\alpha)}",
  "name": "Effet Solow",
  "chapter": 4,
  "explanation": "Intervient dans : PIB par tête du cas simplifié : effet R&D, effet taille, effet Solow (point 4.2.8).",
  "formula": "y_t^*=(1-s_R)\\,\\rho\\,\\frac{s_R}{g_A^*}\\,L_t\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
 },
 {
  "symbol": "NX_t",
  "name": "Exportations nettes (exportations − importations)",
  "chapter": 4,
  "explanation": "Intervient dans : Contrainte de ressources en économie ouverte (point 4.3.1).",
  "formula": "Y_t=C_t+I_t+NX_t\\;\\Longleftrightarrow\\;\\underbrace{Y_t+r^w_tF_t}_{\\text{Revenu}}=C_t+I_t+\\underbrace{NX_t+r^w_tF_t}_{\\text{Compte courant }CC_t}"
 },
 {
  "symbol": "F_t",
  "name": "Position financière nette (stock d'actifs extérieurs nets)",
  "chapter": 4,
  "explanation": "Intervient dans : Contrainte de ressources en économie ouverte (point 4.3.1).",
  "formula": "Y_t=C_t+I_t+NX_t\\;\\Longleftrightarrow\\;\\underbrace{Y_t+r^w_tF_t}_{\\text{Revenu}}=C_t+I_t+\\underbrace{NX_t+r^w_tF_t}_{\\text{Compte courant }CC_t}"
 },
 {
  "symbol": "r^w_t",
  "name": "Rendement mondial des actifs",
  "chapter": 4,
  "explanation": "Selon le contexte : taux d'intérêt mondial. Intervient dans : Contrainte de ressources en économie ouverte (point 4.3.1) ; Écart de rendement entre l'autarcie et le monde (point 4.3.2).",
  "formula": "Y_t=C_t+I_t+NX_t\\;\\Longleftrightarrow\\;\\underbrace{Y_t+r^w_tF_t}_{\\text{Revenu}}=C_t+I_t+\\underbrace{NX_t+r^w_tF_t}_{\\text{Compte courant }CC_t}"
 },
 {
  "symbol": "CC_t",
  "name": "Compte courant (flux)",
  "chapter": 4,
  "explanation": "Selon le contexte : compte courant. Intervient dans : Contrainte de ressources en économie ouverte (point 4.3.1) ; Équilibre de la balance des paiements (point 4.3.1) ; Épargne, investissement et compte courant (point 4.3.1).",
  "formula": "Y_t=C_t+I_t+NX_t\\;\\Longleftrightarrow\\;\\underbrace{Y_t+r^w_tF_t}_{\\text{Revenu}}=C_t+I_t+\\underbrace{NX_t+r^w_tF_t}_{\\text{Compte courant }CC_t}"
 },
 {
  "symbol": "\\Delta F_{t+1}",
  "name": "Variation de la position financière nette (stock)",
  "chapter": 4,
  "explanation": "Intervient dans : Équilibre de la balance des paiements (point 4.3.1).",
  "formula": "\\Delta F_{t+1}=NX_t+r^w_tF_t\\equiv CC_t"
 },
 {
  "symbol": "S_t",
  "name": "Épargne domestique",
  "chapter": 4,
  "explanation": "Intervient dans : Épargne, investissement et compte courant (point 4.3.1).",
  "formula": "S_t=Y_t+r^w_tF_t-C_t\\qquad\\text{et}\\qquad S_t=I_t+CC_t\\;\\Longrightarrow\\;I_t=S_t-CC_t"
 },
 {
  "symbol": "I_t",
  "name": "Investissement domestique",
  "chapter": 4,
  "explanation": "Intervient dans : Épargne, investissement et compte courant (point 4.3.1).",
  "formula": "S_t=Y_t+r^w_tF_t-C_t\\qquad\\text{et}\\qquad S_t=I_t+CC_t\\;\\Longrightarrow\\;I_t=S_t-CC_t"
 },
 {
  "symbol": "S_t-CC_t",
  "name": "Investissement disponible",
  "chapter": 4,
  "explanation": "Intervient dans : Accumulation du capital en économie ouverte (point 4.3.1).",
  "formula": "K_{t+1}=(1-\\delta)K_t+I_t=(1-\\delta)K_t+S_t-CC_t\\qquad(\\text{Solow fermé : }sY_t)"
 },
 {
  "symbol": "\\widetilde{CC}_t=CC_t/(A_tL_t)",
  "name": "Compte courant par unité de travail efficace",
  "chapter": 4,
  "explanation": "Intervient dans : Loi d'accumulation du capital intensif (économie ouverte) et taux de croissance (point 4.3.1).",
  "formula": "g_{\\widetilde k_t}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\underbrace{\\frac{s\\widetilde k_t^{\\alpha-1}}{(1+n)(1+g)}-\\frac{n+\\delta+g}{(1+n)(1+g)}}_{\\text{effet Solow (éco fermée)}}-\\frac{\\widetilde{CC}_t}{\\widetilde k_t(1+n)(1+g)}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k_t}"
 },
 {
  "symbol": "\\widetilde I_t=\\widetilde S_t-\\widetilde{CC}_t=s\\widetilde k_t^{\\alpha}-\\widetilde{CC}_t",
  "name": "Investissement intensif",
  "chapter": 4,
  "explanation": "Intervient dans : Loi d'accumulation du capital intensif (économie ouverte) et taux de croissance (point 4.3.1).",
  "formula": "g_{\\widetilde k_t}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\underbrace{\\frac{s\\widetilde k_t^{\\alpha-1}}{(1+n)(1+g)}-\\frac{n+\\delta+g}{(1+n)(1+g)}}_{\\text{effet Solow (éco fermée)}}-\\frac{\\widetilde{CC}_t}{\\widetilde k_t(1+n)(1+g)}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k_t}"
 },
 {
  "symbol": "r_t",
  "name": "Taux d'intérêt réel",
  "chapter": 4,
  "explanation": "Intervient dans : Productivité marginale du capital et taux d'intérêt (point 4.3.2) ; Coût d'usage du capital et équation de Fisher (point 4.3.2).",
  "formula": "r_t+\\delta=\\alpha K_t^{\\alpha-1}(A_tL_t)^{1-\\alpha}=\\alpha A_t^{1-\\alpha}k_t^{\\alpha-1}\\equiv f_k(A_t,k_t)\\equiv PMK_t\\qquad(\\alpha-1<0)"
 },
 {
  "symbol": "PMK_t",
  "name": "Productivité marginale du capital",
  "chapter": 4,
  "explanation": "Intervient dans : Productivité marginale du capital et taux d'intérêt (point 4.3.2).",
  "formula": "r_t+\\delta=\\alpha K_t^{\\alpha-1}(A_tL_t)^{1-\\alpha}=\\alpha A_t^{1-\\alpha}k_t^{\\alpha-1}\\equiv f_k(A_t,k_t)\\equiv PMK_t\\qquad(\\alpha-1<0)"
 },
 {
  "symbol": "k_t",
  "name": "Capital par travailleur",
  "chapter": 4,
  "explanation": "Intervient dans : Productivité marginale du capital et taux d'intérêt (point 4.3.2).",
  "formula": "r_t+\\delta=\\alpha K_t^{\\alpha-1}(A_tL_t)^{1-\\alpha}=\\alpha A_t^{1-\\alpha}k_t^{\\alpha-1}\\equiv f_k(A_t,k_t)\\equiv PMK_t\\qquad(\\alpha-1<0)"
 },
 {
  "symbol": "r^{AUT}_t",
  "name": "Taux d'intérêt en autarcie financière",
  "chapter": 4,
  "explanation": "Intervient dans : Écart de rendement entre l'autarcie et le monde (point 4.3.2).",
  "formula": "\\frac{r^{AUT}_t+\\delta}{r^w_t+\\delta}=\\frac{PMK^{AUT}_t}{PMK^{W}_t}=\\left(\\frac{k^W_t}{k^{AUT}_t}\\right)^{1-\\alpha}"
 },
 {
  "symbol": "k^{AUT}_t, k^W_t",
  "name": "Capital par travailleur du pays et du monde",
  "chapter": 4,
  "explanation": "Intervient dans : Écart de rendement entre l'autarcie et le monde (point 4.3.2).",
  "formula": "\\frac{r^{AUT}_t+\\delta}{r^w_t+\\delta}=\\frac{PMK^{AUT}_t}{PMK^{W}_t}=\\left(\\frac{k^W_t}{k^{AUT}_t}\\right)^{1-\\alpha}"
 },
 {
  "symbol": "i_t",
  "name": "Taux d'intérêt nominal de long terme",
  "chapter": 4,
  "explanation": "Intervient dans : Coût d'usage du capital et équation de Fisher (point 4.3.2).",
  "formula": "cout_t=r_t+\\delta\\qquad\\text{et}\\qquad r_t=i_t-\\pi_t"
 },
 {
  "symbol": "\\pi_t",
  "name": "Taux d'inflation",
  "chapter": 4,
  "explanation": "Intervient dans : Coût d'usage du capital et équation de Fisher (point 4.3.2).",
  "formula": "cout_t=r_t+\\delta\\qquad\\text{et}\\qquad r_t=i_t-\\pi_t"
 },
 {
  "symbol": "p^k_{it}",
  "name": "Prix relatif des biens d'investissement",
  "chapter": 4,
  "explanation": "Intervient dans : Condition d'égalité des rendements (Lucas) vs réalité (point 4.3.2).",
  "formula": "f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\qquad\\text{vs}\\qquad\\frac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dots"
 },
 {
  "symbol": "\\tau_{it}",
  "name": "Fiscalité",
  "chapter": 4,
  "explanation": "Intervient dans : Condition d'égalité des rendements (Lucas) vs réalité (point 4.3.2).",
  "formula": "f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\qquad\\text{vs}\\qquad\\frac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dots"
 },
 {
  "symbol": "A_{it}, \\delta_{it}",
  "name": "Technologie et institutions",
  "chapter": 4,
  "explanation": "Intervient dans : Condition d'égalité des rendements (Lucas) vs réalité (point 4.3.2).",
  "formula": "f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\qquad\\text{vs}\\qquad\\frac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dots"
 },
 {
  "symbol": "z_{it}",
  "name": "Facteurs non observés (capital humain)",
  "chapter": 4,
  "explanation": "Intervient dans : Condition d'égalité des rendements (Lucas) vs réalité (point 4.3.2).",
  "formula": "f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\qquad\\text{vs}\\qquad\\frac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dots"
 },
 {
  "symbol": "r^i_t, r^w_t",
  "name": "Rendements financiers national et mondial",
  "chapter": 4,
  "explanation": "Intervient dans : Condition d'égalité des rendements (Lucas) vs réalité (point 4.3.2).",
  "formula": "f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\qquad\\text{vs}\\qquad\\frac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dots"
 },
 {
  "symbol": "\\text{PMK}",
  "name": "Productivité marginale du capital ",
  "chapter": 4,
  "explanation": "production supplémentaire obtenue avec une unité de capital en plus ; elle détermine le taux de rendement du capital.",
  "formula": "\\text{PMK}"
 },
 {
  "symbol": "U(C_t,E_t)",
  "name": "Bien-être collectif",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de bien-être collectif CES (point 5.2.1).",
  "formula": "U(C_t,E_t)=\\left(C_t^{\\frac{\\sigma-1}{\\sigma}}+E_t^{\\frac{\\sigma-1}{\\sigma}}\\right)^{\\frac{\\sigma}{\\sigma-1}}"
 },
 {
  "symbol": "C_t",
  "name": "Consommation matérielle",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de bien-être collectif CES (point 5.2.1).",
  "formula": "U(C_t,E_t)=\\left(C_t^{\\frac{\\sigma-1}{\\sigma}}+E_t^{\\frac{\\sigma-1}{\\sigma}}\\right)^{\\frac{\\sigma}{\\sigma-1}}"
 },
 {
  "symbol": "E_t",
  "name": "Qualité de l'environnement",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de bien-être collectif CES (point 5.2.1).",
  "formula": "U(C_t,E_t)=\\left(C_t^{\\frac{\\sigma-1}{\\sigma}}+E_t^{\\frac{\\sigma-1}{\\sigma}}\\right)^{\\frac{\\sigma}{\\sigma-1}}"
 },
 {
  "symbol": "\\sigma",
  "name": "Élasticité de substitution entre C_t et E_t",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de bien-être collectif CES (point 5.2.1).",
  "formula": "U(C_t,E_t)=\\left(C_t^{\\frac{\\sigma-1}{\\sigma}}+E_t^{\\frac{\\sigma-1}{\\sigma}}\\right)^{\\frac{\\sigma}{\\sigma-1}}"
 },
 {
  "symbol": "W_t",
  "name": "Bien-être intertemporel",
  "chapter": 5,
  "explanation": "Intervient dans : Bien-être intertemporel (point 5.2.2).",
  "formula": "\\max W_t=U(C_t,E_t)+\\frac{1}{1+\\rho}\\,U(C_{t+1},E_{t+1})+\\left(\\frac{1}{1+\\rho}\\right)^{2}U(C_{t+2},E_{t+2})+\\dots"
 },
 {
  "symbol": "\\rho",
  "name": "Taux d'actualisation social (préférence pour le présent)",
  "chapter": 5,
  "explanation": "Selon le contexte : taux d'actualisation social. Intervient dans : Bien-être intertemporel (point 5.2.2) ; Programme de l'entreprise (deux périodes) (point 5.3.2) ; Règle d'Hotelling (point 5.3.2).",
  "formula": "\\max W_t=U(C_t,E_t)+\\frac{1}{1+\\rho}\\,U(C_{t+1},E_{t+1})+\\left(\\frac{1}{1+\\rho}\\right)^{2}U(C_{t+2},E_{t+2})+\\dots"
 },
 {
  "symbol": "1/(1+\\rho)",
  "name": "Poids d'une génération de plus tard",
  "chapter": 5,
  "explanation": "Intervient dans : Bien-être intertemporel (point 5.2.2).",
  "formula": "\\max W_t=U(C_t,E_t)+\\frac{1}{1+\\rho}\\,U(C_{t+1},E_{t+1})+\\left(\\frac{1}{1+\\rho}\\right)^{2}U(C_{t+2},E_{t+2})+\\dots"
 },
 {
  "symbol": "r",
  "name": "Taux d'intérêt réel",
  "chapter": 5,
  "explanation": "Selon le contexte : taux de renouvellement de la ressource. Intervient dans : Lien entre taux d'actualisation et taux d'intérêt réel (point 5.2.2) ; Ressource renouvelable (point 5.3.4).",
  "formula": "\\rho\\approx r=i-\\pi\\qquad\\text{(Fisher)}\\qquad\\text{et}\\qquad r=PMK-\\delta"
 },
 {
  "symbol": "i",
  "name": "Taux d'intérêt nominal",
  "chapter": 5,
  "explanation": "Intervient dans : Lien entre taux d'actualisation et taux d'intérêt réel (point 5.2.2).",
  "formula": "\\rho\\approx r=i-\\pi\\qquad\\text{(Fisher)}\\qquad\\text{et}\\qquad r=PMK-\\delta"
 },
 {
  "symbol": "\\pi",
  "name": "Inflation",
  "chapter": 5,
  "explanation": "Intervient dans : Lien entre taux d'actualisation et taux d'intérêt réel (point 5.2.2).",
  "formula": "\\rho\\approx r=i-\\pi\\qquad\\text{(Fisher)}\\qquad\\text{et}\\qquad r=PMK-\\delta"
 },
 {
  "symbol": "K_t",
  "name": "Capital physique",
  "chapter": 5,
  "explanation": "Intervient dans : Production avec ressource naturelle (point 5.3.1).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_tL_t)^{\\beta}\\,R_t^{\\phi}\\qquad\\text{avec}\\qquad\\alpha+\\beta+\\phi=1"
 },
 {
  "symbol": "A_tL_t",
  "name": "Travail efficace",
  "chapter": 5,
  "explanation": "Intervient dans : Production avec ressource naturelle (point 5.3.1).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_tL_t)^{\\beta}\\,R_t^{\\phi}\\qquad\\text{avec}\\qquad\\alpha+\\beta+\\phi=1"
 },
 {
  "symbol": "R_t",
  "name": "Ressource extraite (ou utilisée)",
  "chapter": 5,
  "explanation": "Selon le contexte : stock de ressource. Intervient dans : Production avec ressource naturelle (point 5.3.1) ; Chemin d'épuisement de la ressource (point 5.3.2).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_tL_t)^{\\beta}\\,R_t^{\\phi}\\qquad\\text{avec}\\qquad\\alpha+\\beta+\\phi=1"
 },
 {
  "symbol": "\\alpha,\\beta,\\phi",
  "name": "Parts du capital, du travail et de la ressource (somme = 1)",
  "chapter": 5,
  "explanation": "Intervient dans : Production avec ressource naturelle (point 5.3.1).",
  "formula": "Y_t=K_t^{\\alpha}\\,(A_tL_t)^{\\beta}\\,R_t^{\\phi}\\qquad\\text{avec}\\qquad\\alpha+\\beta+\\phi=1"
 },
 {
  "symbol": "v_t(q_t)",
  "name": "Valeur de la ressource extraite en t (v' > 0)",
  "chapter": 5,
  "explanation": "Intervient dans : Programme de l'entreprise (deux périodes) (point 5.3.2).",
  "formula": "\\max_{q_1,q_2}\\;v_1(q_1)+\\left(\\frac{1}{1+\\rho}\\right)v_2(q_2)\\qquad\\text{s.c.}\\qquad q_1+q_2=R_0"
 },
 {
  "symbol": "q_1,q_2",
  "name": "Extractions des périodes 1 et 2",
  "chapter": 5,
  "explanation": "Intervient dans : Programme de l'entreprise (deux périodes) (point 5.3.2).",
  "formula": "\\max_{q_1,q_2}\\;v_1(q_1)+\\left(\\frac{1}{1+\\rho}\\right)v_2(q_2)\\qquad\\text{s.c.}\\qquad q_1+q_2=R_0"
 },
 {
  "symbol": "R_0",
  "name": "Stock initial (contrainte de ressource)",
  "chapter": 5,
  "explanation": "Intervient dans : Programme de l'entreprise (deux périodes) (point 5.3.2).",
  "formula": "\\max_{q_1,q_2}\\;v_1(q_1)+\\left(\\frac{1}{1+\\rho}\\right)v_2(q_2)\\qquad\\text{s.c.}\\qquad q_1+q_2=R_0"
 },
 {
  "symbol": "\\lambda",
  "name": "Multiplicateur de Lagrange (valeur d'une unité de ressource supplémentaire)",
  "chapter": 5,
  "explanation": "Intervient dans : Lagrangien et conditions du premier ordre (point 5.3.2).",
  "formula": "\\mathcal{L}=v_1(q_1)+\\frac{1}{1+\\rho}v_2(q_2)+\\lambda\\,(R_0-q_1-q_2)\\qquad\\frac{\\partial\\mathcal L}{\\partial q_1}=v_1'(q_1^*)-\\lambda=0\\qquad\\frac{\\partial\\mathcal L}{\\partial q_2}=\\frac{1}{1+\\rho}v_2'(q_2^*)-\\lambda=0"
 },
 {
  "symbol": "v_t'",
  "name": "Valeur marginale de la ressource en t",
  "chapter": 5,
  "explanation": "Intervient dans : Règle d'Hotelling (point 5.3.2).",
  "formula": "v_1'(q_1^*)=\\frac{1}{1+\\rho}\\,v_2'(q_2^*)\\quad\\Longrightarrow\\quad\\frac{v_2'(q_2^*)}{v_1'(q_1^*)}=1+\\rho"
 },
 {
  "symbol": "p_t",
  "name": "Prix de la ressource en t",
  "chapter": 5,
  "explanation": "Intervient dans : Règle d'Hotelling en termes de prix (point 5.3.2).",
  "formula": "v_t(q_t)=p_tq_t\\;\\Rightarrow\\;v_t'(q_t)=p_t\\qquad\\Longrightarrow\\qquad\\frac{p_2}{p_1}=1+\\rho\\iff\\frac{p_2-p_1}{p_1}=\\rho"
 },
 {
  "symbol": "q_t",
  "name": "Extraction de la période",
  "chapter": 5,
  "explanation": "Intervient dans : Chemin d'épuisement de la ressource (point 5.3.2).",
  "formula": "R_{t+1}=R_t-q_t\\qquad\\text{avec}\\qquad q_t=p\\times R_t\\quad\\Longrightarrow\\quad R_{t+1}=(1-p)\\,R_t"
 },
 {
  "symbol": "p",
  "name": "Taux de prélèvement (part du stock extraite par an)",
  "chapter": 5,
  "explanation": "Selon le contexte : taux de prélèvement de la ressource ; taux de prélèvement. Intervient dans : Chemin d'épuisement de la ressource (point 5.3.2) ; Croissance du revenu par tête sur le SCE avec ressource épuisable (point 5.3.3) ; Ressource renouvelable (point 5.3.4).",
  "formula": "R_{t+1}=R_t-q_t\\qquad\\text{avec}\\qquad q_t=p\\times R_t\\quad\\Longrightarrow\\quad R_{t+1}=(1-p)\\,R_t"
 },
 {
  "symbol": "k_t=K_t/L_t",
  "name": "Capital par tête",
  "chapter": 5,
  "explanation": "Intervient dans : Production par tête avec ressource (point 5.3.3).",
  "formula": "y_t=\\frac{Y_t}{L_t}=\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}(A_t)^{\\beta}\\left(\\frac{R_t}{L_t}\\right)^{\\phi}=k_t^{\\alpha}\\,A_t^{\\beta}\\,e_t^{\\phi}\\qquad\\text{avec}\\qquad e_t\\equiv\\frac{R_t}{L_t}"
 },
 {
  "symbol": "e_t=R_t/L_t",
  "name": "Ressource par tête",
  "chapter": 5,
  "explanation": "Intervient dans : Production par tête avec ressource (point 5.3.3).",
  "formula": "y_t=\\frac{Y_t}{L_t}=\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}(A_t)^{\\beta}\\left(\\frac{R_t}{L_t}\\right)^{\\phi}=k_t^{\\alpha}\\,A_t^{\\beta}\\,e_t^{\\phi}\\qquad\\text{avec}\\qquad e_t\\equiv\\frac{R_t}{L_t}"
 },
 {
  "symbol": "\\Delta\\log R_t=-p",
  "name": "Taux de variation de la ressource",
  "chapter": 5,
  "explanation": "Intervient dans : Taux de croissance du revenu par tête (point 5.3.3).",
  "formula": "\\Delta\\log y_t=\\alpha\\Delta\\log k_t+\\beta\\Delta\\log A_t+\\phi\\Delta\\log e_t\\quad\\Longrightarrow\\quad g_y=\\alpha g_k+\\beta g_A+\\phi\\big(\\underbrace{\\Delta\\log R_t-\\Delta\\log L_t}_{=-p-n}\\big)"
 },
 {
  "symbol": "\\Delta\\log L_t=n",
  "name": "Croissance de la population",
  "chapter": 5,
  "explanation": "Intervient dans : Taux de croissance du revenu par tête (point 5.3.3).",
  "formula": "\\Delta\\log y_t=\\alpha\\Delta\\log k_t+\\beta\\Delta\\log A_t+\\phi\\Delta\\log e_t\\quad\\Longrightarrow\\quad g_y=\\alpha g_k+\\beta g_A+\\phi\\big(\\underbrace{\\Delta\\log R_t-\\Delta\\log L_t}_{=-p-n}\\big)"
 },
 {
  "symbol": "\\log e_t=\\log R_t-\\log L_t",
  "name": "Logarithme de la ressource par tête",
  "chapter": 5,
  "explanation": "Intervient dans : Taux de croissance du revenu par tête (point 5.3.3).",
  "formula": "\\Delta\\log y_t=\\alpha\\Delta\\log k_t+\\beta\\Delta\\log A_t+\\phi\\Delta\\log e_t\\quad\\Longrightarrow\\quad g_y=\\alpha g_k+\\beta g_A+\\phi\\big(\\underbrace{\\Delta\\log R_t-\\Delta\\log L_t}_{=-p-n}\\big)"
 },
 {
  "symbol": "g_y",
  "name": "Croissance du revenu par tête sur le SCE",
  "chapter": 5,
  "explanation": "Intervient dans : Croissance du revenu par tête sur le SCE avec ressource épuisable (point 5.3.3).",
  "formula": "g_y=\\frac{\\beta g_A-\\phi\\,(p+n)}{1-\\alpha}\\qquad\\text{et}\\qquad g_y>0\\iff g_A>\\frac{\\phi\\,(p+n)}{\\beta}"
 },
 {
  "symbol": "g_A",
  "name": "Croissance du progrès technique",
  "chapter": 5,
  "explanation": "Selon le contexte : croissance du PT. Intervient dans : Croissance du revenu par tête sur le SCE avec ressource épuisable (point 5.3.3) ; Cas sans ressource (retour à Solow) (point 5.3.3).",
  "formula": "g_y=\\frac{\\beta g_A-\\phi\\,(p+n)}{1-\\alpha}\\qquad\\text{et}\\qquad g_y>0\\iff g_A>\\frac{\\phi\\,(p+n)}{\\beta}"
 },
 {
  "symbol": "n",
  "name": "Croissance de la population",
  "chapter": 5,
  "explanation": "Intervient dans : Croissance du revenu par tête sur le SCE avec ressource épuisable (point 5.3.3).",
  "formula": "g_y=\\frac{\\beta g_A-\\phi\\,(p+n)}{1-\\alpha}\\qquad\\text{et}\\qquad g_y>0\\iff g_A>\\frac{\\phi\\,(p+n)}{\\beta}"
 },
 {
  "symbol": "\\phi",
  "name": "Poids de la ressource dans la production",
  "chapter": 5,
  "explanation": "Intervient dans : Croissance du revenu par tête sur le SCE avec ressource épuisable (point 5.3.3).",
  "formula": "g_y=\\frac{\\beta g_A-\\phi\\,(p+n)}{1-\\alpha}\\qquad\\text{et}\\qquad g_y>0\\iff g_A>\\frac{\\phi\\,(p+n)}{\\beta}"
 },
 {
  "symbol": "p^*",
  "name": "Taux de prélèvement maximal pour que g_y ≥ 0",
  "chapter": 5,
  "explanation": "Intervient dans : Version numérique (α=0,25, φ=0,15, β=0,6, n=0,0112) (point 5.3.3).",
  "formula": "g_y=\\frac{0{,}6\\,g_A-0{,}15\\,(p+0{,}0112)}{0{,}75}=0{,}8\\,g_A-0{,}2\\,p-0{,}00224\\qquad p^*=4\\,g_A-0{,}0112"
 },
 {
  "symbol": "p-r",
  "name": "Prélèvement net du renouvellement",
  "chapter": 5,
  "explanation": "Intervient dans : Croissance avec ressource renouvelable (point 5.3.4).",
  "formula": "g_y=\\frac{\\beta g_A-\\phi\\,(p-r+n)}{1-\\alpha}"
 },
 {
  "symbol": "D_t",
  "name": "Fonction de dommage (D_t = 1 : pas de dommage ; D_t < 1 : dommages)",
  "chapter": 5,
  "explanation": "Intervient dans : Production avec fonction de dommage (point 5.4.1).",
  "formula": "y_t=D_t\\times A_t^{1-\\alpha}k_t^{\\alpha}\\qquad\\Longleftrightarrow\\qquad Y_t=D_t\\,(K_t)^{\\alpha}(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "A_t^{1-\\alpha}k_t^{\\alpha}",
  "name": "Production par tête de Solow sans dommage",
  "chapter": 5,
  "explanation": "Intervient dans : Production avec fonction de dommage (point 5.4.1).",
  "formula": "y_t=D_t\\times A_t^{1-\\alpha}k_t^{\\alpha}\\qquad\\Longleftrightarrow\\qquad Y_t=D_t\\,(K_t)^{\\alpha}(A_tL_t)^{1-\\alpha}"
 },
 {
  "symbol": "T_t",
  "name": "Anomalie de température mondiale",
  "chapter": 5,
  "explanation": "Selon le contexte : anomalie de température. Intervient dans : Fonction de dommage (Nordhaus 2008) (point 5.4.1) ; Température et carbone cumulé (point 5.4.3).",
  "formula": "D_t=\\frac{1}{1+\\theta_1\\,T_t^{\\theta_2}}"
 },
 {
  "symbol": "\\theta_1,\\theta_2",
  "name": "Paramètres estimés (dans la simulation : θ₁ = 0,002384 et θ₂ = 2)",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de dommage (Nordhaus 2008) (point 5.4.1).",
  "formula": "D_t=\\frac{1}{1+\\theta_1\\,T_t^{\\theta_2}}"
 },
 {
  "symbol": "\\mathcal{E}_t",
  "name": "Émissions totales de carbone",
  "chapter": 5,
  "explanation": "Intervient dans : Émissions totales de carbone (point 5.4.2).",
  "formula": "\\mathcal{E}_t=\\sigma_t\\,Y_t"
 },
 {
  "symbol": "\\sigma_t",
  "name": "Intensité en carbone de la production (tend à baisser)",
  "chapter": 5,
  "explanation": "Intervient dans : Émissions totales de carbone (point 5.4.2).",
  "formula": "\\mathcal{E}_t=\\sigma_t\\,Y_t"
 },
 {
  "symbol": "Y_t",
  "name": "Production totale (endogène)",
  "chapter": 5,
  "explanation": "Intervient dans : Émissions totales de carbone (point 5.4.2).",
  "formula": "\\mathcal{E}_t=\\sigma_t\\,Y_t"
 },
 {
  "symbol": "\\beta",
  "name": "Coefficient de conversion carbone → température (β = 0,0018)",
  "chapter": 5,
  "explanation": "Intervient dans : Température et carbone cumulé (point 5.4.3).",
  "formula": "T_t=\\beta\\left(C_0+\\sum_{i=0}^{t}\\mathcal{E}_i\\right)"
 },
 {
  "symbol": "C_0",
  "name": "Stock de carbone accumulé de l'ère préindustrielle à 2010",
  "chapter": 5,
  "explanation": "Intervient dans : Température et carbone cumulé (point 5.4.3).",
  "formula": "T_t=\\beta\\left(C_0+\\sum_{i=0}^{t}\\mathcal{E}_i\\right)"
 },
 {
  "symbol": "\\sum\\mathcal{E}_i",
  "name": "Émissions cumulées depuis le début des simulations",
  "chapter": 5,
  "explanation": "Intervient dans : Température et carbone cumulé (point 5.4.3).",
  "formula": "T_t=\\beta\\left(C_0+\\sum_{i=0}^{t}\\mathcal{E}_i\\right)"
 },
 {
  "symbol": "\\sigma_iY_i",
  "name": "Émissions de l'année i",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de dommage avec rétroaction (point 5.4.3).",
  "formula": "D_t=\\frac{1}{1+\\theta_1\\,\\beta^{\\theta_2}\\left(C_0+\\sum_{i=0}^{t}\\sigma_iY_i\\right)^{\\theta_2}}\\qquad\\text{et}\\qquad y_t=A_t^{1-\\alpha}k_t^{\\alpha}D_t"
 },
 {
  "symbol": "C_0+\\sum\\sigma_iY_i",
  "name": "Carbone total accumulé",
  "chapter": 5,
  "explanation": "Intervient dans : Fonction de dommage avec rétroaction (point 5.4.3).",
  "formula": "D_t=\\frac{1}{1+\\theta_1\\,\\beta^{\\theta_2}\\left(C_0+\\sum_{i=0}^{t}\\sigma_iY_i\\right)^{\\theta_2}}\\qquad\\text{et}\\qquad y_t=A_t^{1-\\alpha}k_t^{\\alpha}D_t"
 },
 {
  "symbol": "\\delta_t",
  "name": "Taux de dépréciation du capital à la date t",
  "chapter": 5,
  "explanation": "Intervient dans : Dépréciation du capital et climat (point 5.5.1).",
  "formula": "\\delta_t=\\delta_0+\\delta_1\\,T_t\\qquad(\\delta_1=0{,}01)"
 },
 {
  "symbol": "\\delta_0",
  "name": "Dépréciation « normale »",
  "chapter": 5,
  "explanation": "Intervient dans : Dépréciation du capital et climat (point 5.5.1).",
  "formula": "\\delta_t=\\delta_0+\\delta_1\\,T_t\\qquad(\\delta_1=0{,}01)"
 },
 {
  "symbol": "\\delta_1",
  "name": "Sensibilité de la dépréciation à la température (0,01)",
  "chapter": 5,
  "explanation": "Intervient dans : Dépréciation du capital et climat (point 5.5.1).",
  "formula": "\\delta_t=\\delta_0+\\delta_1\\,T_t\\qquad(\\delta_1=0{,}01)"
 },
 {
  "symbol": "g_{A,t}",
  "name": "Croissance du PT à la date t",
  "chapter": 5,
  "explanation": "Intervient dans : Productivité et climat (point 5.5.1).",
  "formula": "g_{A,t}=g_A-\\gamma\\,T_t\\qquad(\\gamma=0{,}001)"
 },
 {
  "symbol": "\\gamma",
  "name": "Sensibilité de la croissance du PT à l'anomalie de température (0,001)",
  "chapter": 5,
  "explanation": "Intervient dans : Productivité et climat (point 5.5.1).",
  "formula": "g_{A,t}=g_A-\\gamma\\,T_t\\qquad(\\gamma=0{,}001)"
 },
 {
  "symbol": "\\text{CPO}",
  "name": "Condition du premier ordre ",
  "chapter": 5,
  "explanation": "condition d’optimisation (dérivée nulle) utilisée pour trouver le choix optimal.",
  "formula": "\\text{CPO}"
 },
 {
  "symbol": "Y_T^{struc}",
  "name": "PIB structurel (tendance) de l'année T",
  "chapter": 6,
  "explanation": "Intervient dans : Tendance structurelle par moyenne mobile (point 6.1).",
  "formula": "Y_T^{struc}\\equiv\\sum_{t=T-5}^{T-1}\\frac{Y_t}{5}"
 },
 {
  "symbol": "Y_t",
  "name": "PIB observé de l'année t",
  "chapter": 6,
  "explanation": "Intervient dans : Tendance structurelle par moyenne mobile (point 6.1).",
  "formula": "Y_T^{struc}\\equiv\\sum_{t=T-5}^{T-1}\\frac{Y_t}{5}"
 },
 {
  "symbol": "f_T",
  "name": "Fluctuation conjoncturelle (écart conjoncturel)",
  "chapter": 6,
  "explanation": "Intervient dans : Fluctuation conjoncturelle (point 6.1).",
  "formula": "f_T\\equiv Y_T-Y_T^{struc}"
 },
 {
  "symbol": "Y_T",
  "name": "PIB observé",
  "chapter": 6,
  "explanation": "Intervient dans : Fluctuation conjoncturelle (point 6.1).",
  "formula": "f_T\\equiv Y_T-Y_T^{struc}"
 },
 {
  "symbol": "u_t",
  "name": "Taux de chômage",
  "chapter": 6,
  "explanation": "Intervient dans : Taux de chômage (point 6.1.1).",
  "formula": "u_t=\\frac{L-N_t}{L}=1-\\frac{\\text{nb travailleurs (en emploi)}}{\\text{nb actifs}}"
 },
 {
  "symbol": "L",
  "name": "Nombre d'actifs (population active)",
  "chapter": 6,
  "explanation": "Intervient dans : Taux de chômage (point 6.1.1).",
  "formula": "u_t=\\frac{L-N_t}{L}=1-\\frac{\\text{nb travailleurs (en emploi)}}{\\text{nb actifs}}"
 },
 {
  "symbol": "N_t",
  "name": "Nombre de personnes en emploi",
  "chapter": 6,
  "explanation": "Intervient dans : Taux de chômage (point 6.1.1).",
  "formula": "u_t=\\frac{L-N_t}{L}=1-\\frac{\\text{nb travailleurs (en emploi)}}{\\text{nb actifs}}"
 },
 {
  "symbol": "A_t",
  "name": "Productivité totale des facteurs",
  "chapter": 6,
  "explanation": "Intervient dans : PIB structurel déterminé par l'offre (point 6.1.3).",
  "formula": "Y_t^{struct}=A_t\\times F(K_t,L_t)"
 },
 {
  "symbol": "K_t",
  "name": "Capital physique",
  "chapter": 6,
  "explanation": "Intervient dans : PIB structurel déterminé par l'offre (point 6.1.3).",
  "formula": "Y_t^{struct}=A_t\\times F(K_t,L_t)"
 },
 {
  "symbol": "L_t",
  "name": "Travail (capital humain)",
  "chapter": 6,
  "explanation": "Intervient dans : PIB structurel déterminé par l'offre (point 6.1.3).",
  "formula": "Y_t^{struct}=A_t\\times F(K_t,L_t)"
 },
 {
  "symbol": "F(\\cdot)",
  "name": "Fonction de production",
  "chapter": 6,
  "explanation": "Intervient dans : PIB structurel déterminé par l'offre (point 6.1.3).",
  "formula": "Y_t^{struct}=A_t\\times F(K_t,L_t)"
 },
 {
  "symbol": "\\text{OA}",
  "name": "Offre agrégée ",
  "chapter": 6,
  "explanation": "production Y^s que les entreprises sont prêtes à offrir pour chaque niveau d’inflation.",
  "formula": "\\text{OA}"
 },
 {
  "symbol": "Y^d_t",
  "name": "Demande agrégée (= revenu agrégé à l'équilibre du marché des biens)",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS (économie fermée) (point 7.1.1).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "C(\\cdot)",
  "name": "Consommation",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS (économie fermée) (point 7.1.1).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "I(\\cdot)",
  "name": "Investissement",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS (économie fermée) (point 7.1.1).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "G",
  "name": "Dépenses publiques (exogènes)",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS (économie fermée) (point 7.1.1).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "T",
  "name": "Taxes",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS (économie fermée) (point 7.1.1).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "i_{LT}-\\pi^a_{LT}",
  "name": "Taux d'intérêt réel de long terme",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS (économie fermée) (point 7.1.1).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "Y-T",
  "name": "Revenu disponible",
  "chapter": 7,
  "explanation": "Intervient dans : Budget des ménages (point 7.1.2).",
  "formula": "(Y-T)=C+S^{privée}"
 },
 {
  "symbol": "C",
  "name": "Consommation",
  "chapter": 7,
  "explanation": "Intervient dans : Budget des ménages (point 7.1.2).",
  "formula": "(Y-T)=C+S^{privée}"
 },
 {
  "symbol": "S^{privée}",
  "name": "Épargne privée",
  "chapter": 7,
  "explanation": "Intervient dans : Budget des ménages (point 7.1.2).",
  "formula": "(Y-T)=C+S^{privée}"
 },
 {
  "symbol": "C'_Y",
  "name": "Propension marginale à consommer",
  "chapter": 7,
  "explanation": "Intervient dans : Propension marginale à consommer et multiplicateur (point 7.1.2).",
  "formula": "0<C'_Y<1\\qquad\\text{et}\\qquad\\text{multiplicateur keynésien}=\\frac{1}{1-C'_Y}"
 },
 {
  "symbol": "r_{LT}",
  "name": "Taux d'intérêt réel de long terme",
  "chapter": 7,
  "explanation": "Intervient dans : Taux réel de long terme (relation de Fisher) (point 7.1.2).",
  "formula": "r_{LT}=i_{LT}-\\pi^a_{LT}"
 },
 {
  "symbol": "i_{LT}",
  "name": "Taux nominal de long terme",
  "chapter": 7,
  "explanation": "Intervient dans : Taux réel de long terme (relation de Fisher) (point 7.1.2) ; Taux de long terme dans le modèle (point 7.2.4).",
  "formula": "r_{LT}=i_{LT}-\\pi^a_{LT}"
 },
 {
  "symbol": "\\pi^a_{LT}",
  "name": "Inflation anticipée de long terme",
  "chapter": 7,
  "explanation": "Intervient dans : Taux réel de long terme (relation de Fisher) (point 7.1.2) ; Règle de Taylor (simplifiée) (point 7.5.3).",
  "formula": "r_{LT}=i_{LT}-\\pi^a_{LT}"
 },
 {
  "symbol": "I'_Y",
  "name": "Sensibilité de l'investissement aux ventes",
  "chapter": 7,
  "explanation": "Intervient dans : Fonction d'investissement (point 7.1.4).",
  "formula": "I=I\\big(\\underset{(+)}{Y^d},\\;\\underset{(-)}{r_{LT}}\\big)\\qquad(I'_{Y}>0,\\;I'_{r}<0)"
 },
 {
  "symbol": "I'_r",
  "name": "Sensibilité de l'investissement au taux réel (négative)",
  "chapter": 7,
  "explanation": "Intervient dans : Fonction d'investissement (point 7.1.4).",
  "formula": "I=I\\big(\\underset{(+)}{Y^d},\\;\\underset{(-)}{r_{LT}}\\big)\\qquad(I'_{Y}>0,\\;I'_{r}<0)"
 },
 {
  "symbol": "C(Y^d-T)",
  "name": "Consommation (dépend du revenu)",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS simplifiée (point 7.1.5).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T}\\big)+I\\big(\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "I(r_{LT})",
  "name": "Investissement (dépend du taux réel)",
  "chapter": 7,
  "explanation": "Intervient dans : Relation IS simplifiée (point 7.1.5).",
  "formula": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T}\\big)+I\\big(\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G"
 },
 {
  "symbol": "M_t",
  "name": "Masse monétaire",
  "chapter": 7,
  "explanation": "Selon le contexte : masse monétaire (endogène). Intervient dans : Théorie quantitative de la monnaie (point 7.1.6) ; LM avec cible de taux (point 7.3.3).",
  "formula": "M_t\\cdot V_t=P_t\\cdot TR_t"
 },
 {
  "symbol": "V_t",
  "name": "Vitesse de circulation de la monnaie",
  "chapter": 7,
  "explanation": "Intervient dans : Théorie quantitative de la monnaie (point 7.1.6).",
  "formula": "M_t\\cdot V_t=P_t\\cdot TR_t"
 },
 {
  "symbol": "P_t",
  "name": "Niveau des prix",
  "chapter": 7,
  "explanation": "Intervient dans : Théorie quantitative de la monnaie (point 7.1.6).",
  "formula": "M_t\\cdot V_t=P_t\\cdot TR_t"
 },
 {
  "symbol": "TR_t",
  "name": "Nombre de transactions",
  "chapter": 7,
  "explanation": "Intervient dans : Théorie quantitative de la monnaie (point 7.1.6).",
  "formula": "M_t\\cdot V_t=P_t\\cdot TR_t"
 },
 {
  "symbol": "V(i_t)",
  "name": "Vitesse de circulation (croissante en i)",
  "chapter": 7,
  "explanation": "Intervient dans : Vitesse de circulation et taux d'intérêt (point 7.1.6).",
  "formula": "V_t=V(\\underset{(+)}{i_t})\\qquad\\text{et}\\qquad r_t-(-\\pi_t)=i_t"
 },
 {
  "symbol": "i_t",
  "name": "Taux nominal de court terme = coût d'opportunité de la monnaie",
  "chapter": 7,
  "explanation": "Selon le contexte : taux d'intérêt nominal ; taux sans risque de court terme (taux interbancaire) ; taux de court terme (contrôlé par la banque centrale). Intervient dans : Vitesse de circulation et taux d'intérêt (point 7.1.6) ; Rendement et taux d'intérêt (point 7.2.1) ; Arbitrage : rendement espéré = taux sans risque + prime de risque (point 7.2.3).",
  "formula": "V_t=V(\\underset{(+)}{i_t})\\qquad\\text{et}\\qquad r_t-(-\\pi_t)=i_t"
 },
 {
  "symbol": "M_t/P_t",
  "name": "Offre réelle de monnaie",
  "chapter": 7,
  "explanation": "Intervient dans : Relation LM (équilibre monétaire) (point 7.1.7).",
  "formula": "\\frac{M_t}{P_t}=L\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_t}\\big)\\qquad\\text{avec}\\qquad M_t=P_tY^d_t\\cdot\\frac{1}{V(i_t)}"
 },
 {
  "symbol": "L(Y,i)",
  "name": "Demande réelle de monnaie",
  "chapter": 7,
  "explanation": "Intervient dans : Relation LM (équilibre monétaire) (point 7.1.7).",
  "formula": "\\frac{M_t}{P_t}=L\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_t}\\big)\\qquad\\text{avec}\\qquad M_t=P_tY^d_t\\cdot\\frac{1}{V(i_t)}"
 },
 {
  "symbol": "L'_Y>0",
  "name": "Demande de monnaie pour les transactions",
  "chapter": 7,
  "explanation": "Intervient dans : Relation LM (équilibre monétaire) (point 7.1.7).",
  "formula": "\\frac{M_t}{P_t}=L\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_t}\\big)\\qquad\\text{avec}\\qquad M_t=P_tY^d_t\\cdot\\frac{1}{V(i_t)}"
 },
 {
  "symbol": "L'_i<0",
  "name": "Coût d'opportunité de la monnaie",
  "chapter": 7,
  "explanation": "Intervient dans : Relation LM (équilibre monétaire) (point 7.1.7).",
  "formula": "\\frac{M_t}{P_t}=L\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_t}\\big)\\qquad\\text{avec}\\qquad M_t=P_tY^d_t\\cdot\\frac{1}{V(i_t)}"
 },
 {
  "symbol": "L'_Y",
  "name": "Effet du revenu sur la demande de monnaie",
  "chapter": 7,
  "explanation": "Intervient dans : Dérivées de la demande de monnaie (point 7.1.7).",
  "formula": "L'_Y\\equiv\\frac{\\partial L}{\\partial Y}>0\\qquad\\qquad L'_i\\equiv\\frac{\\partial L}{\\partial i}<0"
 },
 {
  "symbol": "L'_i",
  "name": "Effet du taux sur la demande de monnaie",
  "chapter": 7,
  "explanation": "Selon le contexte : sensibilité de la demande de monnaie au taux. Intervient dans : Dérivées de la demande de monnaie (point 7.1.7) ; Intervention pour compenser un choc négatif de demande (−u) (point 7.5.2).",
  "formula": "L'_Y\\equiv\\frac{\\partial L}{\\partial Y}>0\\qquad\\qquad L'_i\\equiv\\frac{\\partial L}{\\partial i}<0"
 },
 {
  "symbol": "\\mathcal R_t",
  "name": "Rendement brut (nominal)",
  "chapter": 7,
  "explanation": "Intervient dans : Rendement et taux d'intérêt (point 7.2.1).",
  "formula": "\\mathcal{R}_t=1+i_t\\qquad\\text{(ex. : }i_t=4\\%\\Rightarrow\\mathcal{R}_t=1{,}04\\text{)}"
 },
 {
  "symbol": "dividende_{t+1}",
  "name": "Dividende versé",
  "chapter": 7,
  "explanation": "Intervient dans : Rendement d'une action (point 7.2.2).",
  "formula": "\\mathcal{R}(Action,t)=\\frac{dividende_{t+1}+prix_{t+1}}{prix_t}\\qquad prix_t=\\sum_{s=0}^{\\infty}\\frac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal{R}_{t+s}}"
 },
 {
  "symbol": "prix_{t+1}",
  "name": "Prix de revente anticipé",
  "chapter": 7,
  "explanation": "Selon le contexte : prix de l'obligation l'an prochain. Intervient dans : Rendement d'une action (point 7.2.2) ; Rendement d'une obligation (point 7.2.2).",
  "formula": "\\mathcal{R}(Action,t)=\\frac{dividende_{t+1}+prix_{t+1}}{prix_t}\\qquad prix_t=\\sum_{s=0}^{\\infty}\\frac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal{R}_{t+s}}"
 },
 {
  "symbol": "prix_t",
  "name": "Prix d'achat",
  "chapter": 7,
  "explanation": "Intervient dans : Rendement d'une action (point 7.2.2).",
  "formula": "\\mathcal{R}(Action,t)=\\frac{dividende_{t+1}+prix_{t+1}}{prix_t}\\qquad prix_t=\\sum_{s=0}^{\\infty}\\frac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal{R}_{t+s}}"
 },
 {
  "symbol": "coupon_{t+1}",
  "name": "Versement intérimaire",
  "chapter": 7,
  "explanation": "Intervient dans : Rendement d'une obligation (point 7.2.2).",
  "formula": "\\mathcal{R}(Obligataire,t)=\\frac{coupon_{t+1}+prix_{t+1}}{prix_t}"
 },
 {
  "symbol": "R(Monétaire,t)",
  "name": "Rendement nominal de la monnaie",
  "chapter": 7,
  "explanation": "Intervient dans : Rendement des produits monétaires (point 7.2.2).",
  "formula": "\\mathcal{R}(Monétaire,t)\\approx1"
 },
 {
  "symbol": "\\mathbb E[\\mathcal R_t]",
  "name": "Rendement espéré",
  "chapter": 7,
  "explanation": "Intervient dans : Attractivité d'un actif (point 7.2.3).",
  "formula": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)"
 },
 {
  "symbol": "\\gamma",
  "name": "Aversion au risque",
  "chapter": 7,
  "explanation": "Intervient dans : Attractivité d'un actif (point 7.2.3).",
  "formula": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)"
 },
 {
  "symbol": "Var[\\mathcal R_t]",
  "name": "Variance du rendement (volatilité)",
  "chapter": 7,
  "explanation": "Intervient dans : Attractivité d'un actif (point 7.2.3).",
  "formula": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)"
 },
 {
  "symbol": "\\beta",
  "name": "Sensibilité au hedge",
  "chapter": 7,
  "explanation": "Intervient dans : Attractivité d'un actif (point 7.2.3).",
  "formula": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)"
 },
 {
  "symbol": "Cov[\\mathcal R_t,Y_t]",
  "name": "Covariance entre rendement et revenu agrégé",
  "chapter": 7,
  "explanation": "Intervient dans : Attractivité d'un actif (point 7.2.3).",
  "formula": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)"
 },
 {
  "symbol": "PrimeRisk_t",
  "name": "Prime de risque",
  "chapter": 7,
  "explanation": "Intervient dans : Arbitrage : rendement espéré = taux sans risque + prime de risque (point 7.2.3).",
  "formula": "\\mathbb{E}[\\mathcal{R}_t(Actif)]\\overset{arbitrage}{\\approx}1+i_t+PrimeRisk_t\\qquad PrimeRisk_t=\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]"
 },
 {
  "symbol": "i_{t+m}",
  "name": "Taux à maturité m",
  "chapter": 7,
  "explanation": "Intervient dans : Courbe des taux (point 7.2.4).",
  "formula": "i_{t+m}=i_t+\\Delta(\\text{maturité}=m)\\qquad\\Delta(m)\\equiv\\gamma\\times Var[\\mathcal{R}]+\\beta\\times Cov[\\mathcal{R},Y]"
 },
 {
  "symbol": "\\Delta(m)",
  "name": "Prime de maturité (spread)",
  "chapter": 7,
  "explanation": "Intervient dans : Courbe des taux (point 7.2.4).",
  "formula": "i_{t+m}=i_t+\\Delta(\\text{maturité}=m)\\qquad\\Delta(m)\\equiv\\gamma\\times Var[\\mathcal{R}]+\\beta\\times Cov[\\mathcal{R},Y]"
 },
 {
  "symbol": "\\Delta",
  "name": "Prime de risque / maturité",
  "chapter": 7,
  "explanation": "Selon le contexte : prime entre taux court et taux long ; prime de maturité. Intervient dans : Taux de long terme dans le modèle (point 7.2.4) ; Système IS/LM (avec prime Δ) (point 7.4.1) ; Règle de Taylor (simplifiée) (point 7.5.3).",
  "formula": "i_{LT}=i_t+\\Delta"
 },
 {
  "symbol": "i^*",
  "name": "Taux directeur (cible)",
  "chapter": 7,
  "explanation": "Intervient dans : LM avec cible de taux (point 7.3.3).",
  "formula": "i_t=i^*\\ (\\text{exogène})\\qquad\\frac{M_t}{P_t}=L(Y^d_t,i^*)\\ (M_t\\text{ endogène})"
 },
 {
  "symbol": "M^*",
  "name": "Masse monétaire (cible)",
  "chapter": 7,
  "explanation": "Intervient dans : LM avec cible de masse (point 7.3.3).",
  "formula": "\\frac{M^*}{P_t}=L(Y^d_t,i_t)\\ (i_t\\text{ endogène})"
 },
 {
  "symbol": "Y^d_t, i_t (ou M_t)",
  "name": "Variables endogènes",
  "chapter": 7,
  "explanation": "Intervient dans : Système IS/LM (avec prime Δ) (point 7.4.1).",
  "formula": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\\\[2mm]\\dfrac{M_t}{P_t}=L\\big(Y^d_t,\\;i_t\\big)\\end{cases}"
 },
 {
  "symbol": "G, T, M^* ou i^*",
  "name": "Paramètres exogènes de politique",
  "chapter": 7,
  "explanation": "Intervient dans : Système IS/LM (avec prime Δ) (point 7.4.1).",
  "formula": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\\\[2mm]\\dfrac{M_t}{P_t}=L\\big(Y^d_t,\\;i_t\\big)\\end{cases}"
 },
 {
  "symbol": "P_t, \\pi^a_{LT}",
  "name": "Pris comme donnés",
  "chapter": 7,
  "explanation": "Intervient dans : Système IS/LM (avec prime Δ) (point 7.4.1).",
  "formula": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\\\[2mm]\\dfrac{M_t}{P_t}=L\\big(Y^d_t,\\;i_t\\big)\\end{cases}"
 },
 {
  "symbol": "u(\\cdot)",
  "name": "Équation du marché des biens (IS) mise sous la forme « = 0 »",
  "chapter": 7,
  "explanation": "Intervient dans : Système d'équilibre implicite (point 7.4.2).",
  "formula": "\\begin{cases}IS:\\;u(Y^d_t,i_t,Z)=0\\\\ LM:\\;v(Y^d_t,i_t,Z)=0\\end{cases}\\qquad Z\\in\\{G,\\,T,\\,M^*\\text{ ou }i^*\\}"
 },
 {
  "symbol": "v(\\cdot)",
  "name": "Équation du marché monétaire (LM) mise sous la forme « = 0 »",
  "chapter": 7,
  "explanation": "Intervient dans : Système d'équilibre implicite (point 7.4.2).",
  "formula": "\\begin{cases}IS:\\;u(Y^d_t,i_t,Z)=0\\\\ LM:\\;v(Y^d_t,i_t,Z)=0\\end{cases}\\qquad Z\\in\\{G,\\,T,\\,M^*\\text{ ou }i^*\\}"
 },
 {
  "symbol": "Z",
  "name": "Paramètre de politique manipulé",
  "chapter": 7,
  "explanation": "Intervient dans : Système d'équilibre implicite (point 7.4.2).",
  "formula": "\\begin{cases}IS:\\;u(Y^d_t,i_t,Z)=0\\\\ LM:\\;v(Y^d_t,i_t,Z)=0\\end{cases}\\qquad Z\\in\\{G,\\,T,\\,M^*\\text{ ou }i^*\\}"
 },
 {
  "symbol": "u'_Y,u'_i,u'_Z,v'_Y,v'_i,v'_Z",
  "name": "Dérivées partielles (données)",
  "chapter": 7,
  "explanation": "Intervient dans : Différentiation totale du système (point 7.4.2).",
  "formula": "\\begin{cases}u'_Y\\,\\Delta Y+u'_i\\,\\Delta i+u'_Z\\,\\Delta Z=0\\\\ v'_Y\\,\\Delta Y+v'_i\\,\\Delta i+v'_Z\\,\\Delta Z=0\\end{cases}\\;\\xrightarrow{\\text{résolution}}\\;\\begin{cases}\\Delta Y/\\Delta Z=\\dots\\\\ \\Delta i/\\Delta Z=\\dots\\end{cases}"
 },
 {
  "symbol": "\\Delta Y,\\Delta i",
  "name": "Variations des variables endogènes",
  "chapter": 7,
  "explanation": "Intervient dans : Différentiation totale du système (point 7.4.2).",
  "formula": "\\begin{cases}u'_Y\\,\\Delta Y+u'_i\\,\\Delta i+u'_Z\\,\\Delta Z=0\\\\ v'_Y\\,\\Delta Y+v'_i\\,\\Delta i+v'_Z\\,\\Delta Z=0\\end{cases}\\;\\xrightarrow{\\text{résolution}}\\;\\begin{cases}\\Delta Y/\\Delta Z=\\dots\\\\ \\Delta i/\\Delta Z=\\dots\\end{cases}"
 },
 {
  "symbol": "G-T",
  "name": "Déficit public",
  "chapter": 7,
  "explanation": "Intervient dans : Contrainte budgétaire de l'État (en niveau) (point 7.4.3).",
  "formula": "G-T=\\frac{M}{P}+\\frac{Dette}{P}"
 },
 {
  "symbol": "M/P",
  "name": "Monnaie créée (réelle)",
  "chapter": 7,
  "explanation": "Intervient dans : Contrainte budgétaire de l'État (en niveau) (point 7.4.3).",
  "formula": "G-T=\\frac{M}{P}+\\frac{Dette}{P}"
 },
 {
  "symbol": "Dette/P",
  "name": "Dette émise (réelle)",
  "chapter": 7,
  "explanation": "Intervient dans : Contrainte budgétaire de l'État (en niveau) (point 7.4.3).",
  "formula": "G-T=\\frac{M}{P}+\\frac{Dette}{P}"
 },
 {
  "symbol": "\\Delta G,\\Delta T,\\Delta M,\\Delta Dette",
  "name": "Variations des instruments",
  "chapter": 7,
  "explanation": "Intervient dans : Contrainte budgétaire en différences (point 7.4.3).",
  "formula": "\\Delta G-\\Delta T=\\frac{\\Delta M}{P}+\\frac{\\Delta Dette}{P}\\qquad\\text{ou}\\qquad dG-dT=\\frac{dM}{P}+\\frac{dDette}{P}"
 },
 {
  "symbol": "C'",
  "name": "Propension marginale à consommer",
  "chapter": 7,
  "explanation": "Intervient dans : Multiplicateur des dépenses publiques (cible de taux directeur) (point 7.4.4).",
  "formula": "\\begin{cases}dY=C'\\,dY+dG\\\\ dM/P=L'_Y\\,dY\\end{cases}\\;\\Longrightarrow\\;\\frac{dY}{dG}=\\frac{1}{1-C'}>0"
 },
 {
  "symbol": "dY/dG",
  "name": "Multiplicateur des dépenses publiques",
  "chapter": 7,
  "explanation": "Intervient dans : Multiplicateur des dépenses publiques (cible de taux directeur) (point 7.4.4).",
  "formula": "\\begin{cases}dY=C'\\,dY+dG\\\\ dM/P=L'_Y\\,dY\\end{cases}\\;\\Longrightarrow\\;\\frac{dY}{dG}=\\frac{1}{1-C'}>0"
 },
 {
  "symbol": "I'L'_Y/L'_i>0",
  "name": "Terme d'éviction financière",
  "chapter": 7,
  "explanation": "Intervient dans : Multiplicateur des dépenses publiques (cible de masse monétaire) (point 7.4.4).",
  "formula": "\\frac{dY}{dG}=\\frac{1}{1-C'+I'\\,L'_Y/L'_i}>0\\qquad\\text{avec}\\quad di=-\\frac{L'_Y}{L'_i}\\,dY>0"
 },
 {
  "symbol": "di",
  "name": "Hausse du taux d'intérêt",
  "chapter": 7,
  "explanation": "Intervient dans : Multiplicateur des dépenses publiques (cible de masse monétaire) (point 7.4.4).",
  "formula": "\\frac{dY}{dG}=\\frac{1}{1-C'+I'\\,L'_Y/L'_i}>0\\qquad\\text{avec}\\quad di=-\\frac{L'_Y}{L'_i}\\,dY>0"
 },
 {
  "symbol": "C'^n\\Delta G",
  "name": "Effet de la n-ième « vague » de dépenses",
  "chapter": 7,
  "explanation": "Intervient dans : Chaîne du multiplicateur keynésien (point 7.4.4).",
  "formula": "\\Delta Y^d=\\Delta G+C'\\Delta G+C'^2\\Delta G+\\dots=\\Delta G\\,(1+C'+C'^2+\\dots)=\\Delta G\\cdot\\frac{1}{1-C'}"
 },
 {
  "symbol": "I'",
  "name": "Sensibilité de l'investissement au taux (négative)",
  "chapter": 7,
  "explanation": "Selon le contexte : sensibilité de l'investissement au taux. Intervient dans : Multiplicateur monétaire (cible de taux directeur) (point 7.4.5) ; Intervention pour compenser un choc négatif de demande (−u) (point 7.5.2).",
  "formula": "\\begin{cases}dY=C'\\,dY+I'\\,di^*\\\\ dM/P=L'_Y\\,dY+L'_i\\,di^*\\end{cases}\\;\\Longrightarrow\\;(1-C')\\,dY=I'\\,di^*\\;\\Longrightarrow\\;\\frac{dY}{di^*}=\\frac{I'}{1-C'}<0"
 },
 {
  "symbol": "di^*",
  "name": "Variation du taux directeur",
  "chapter": 7,
  "explanation": "Intervient dans : Multiplicateur monétaire (cible de taux directeur) (point 7.4.5).",
  "formula": "\\begin{cases}dY=C'\\,dY+I'\\,di^*\\\\ dM/P=L'_Y\\,dY+L'_i\\,di^*\\end{cases}\\;\\Longrightarrow\\;(1-C')\\,dY=I'\\,di^*\\;\\Longrightarrow\\;\\frac{dY}{di^*}=\\frac{I'}{1-C'}<0"
 },
 {
  "symbol": "dM^*/P",
  "name": "Variation de la masse monétaire réelle",
  "chapter": 7,
  "explanation": "Intervient dans : Multiplicateur monétaire (cible de masse monétaire) (point 7.4.5).",
  "formula": "\\frac{dY}{dM^*/P}=\\frac{I'/L'_i}{1-C'+I'\\,L'_Y/L'_i}>0"
 },
 {
  "symbol": "\\tilde u",
  "name": "Choc sur la demande de biens et services (confiance, richesse…)",
  "chapter": 7,
  "explanation": "Intervient dans : IS/LM augmenté de chocs (point 7.5.1).",
  "formula": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G+\\tilde u\\\\[2mm]\\dfrac{M_t}{P_t}=L(Y^d_t,\\;i_t)+\\tilde v\\end{cases}"
 },
 {
  "symbol": "\\tilde v",
  "name": "Choc sur la demande de liquidité (portefeuilles)",
  "chapter": 7,
  "explanation": "Intervient dans : IS/LM augmenté de chocs (point 7.5.1).",
  "formula": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G+\\tilde u\\\\[2mm]\\dfrac{M_t}{P_t}=L(Y^d_t,\\;i_t)+\\tilde v\\end{cases}"
 },
 {
  "symbol": "Var(\\tilde v)>Var(\\tilde u)",
  "name": "LM plus volatile que IS",
  "chapter": 7,
  "explanation": "Intervient dans : IS/LM augmenté de chocs (point 7.5.1).",
  "formula": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G+\\tilde u\\\\[2mm]\\dfrac{M_t}{P_t}=L(Y^d_t,\\;i_t)+\\tilde v\\end{cases}"
 },
 {
  "symbol": "du",
  "name": "Taille du choc de demande −u (du > 0)",
  "chapter": 7,
  "explanation": "Intervient dans : Intervention pour compenser un choc négatif de demande (−u) (point 7.5.2).",
  "formula": "di=\\frac{du}{I'}\\qquad\\text{et}\\qquad\\frac{dM}{P}=L'_i\\,di"
 },
 {
  "symbol": "dv",
  "name": "Choc de demande de liquidité",
  "chapter": 7,
  "explanation": "Intervient dans : Choc de liquidité et politique de taux (point 7.5.2).",
  "formula": "\\text{Cible de taux : }\\frac{dM}{P}=dv\\ (\\text{endogène})\\;\\Rightarrow\\;dY=0\\qquad\\qquad\\text{Cible de masse : }\\frac{dM}{P}=dv\\ (\\text{injection})\\;\\Rightarrow\\;LM_2=LM_0"
 },
 {
  "symbol": "i^*_t",
  "name": "Taux directeur",
  "chapter": 7,
  "explanation": "Intervient dans : Règle de Taylor (simplifiée) (point 7.5.3) ; Chaîne causale de la DA (point 7.6.1).",
  "formula": "i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta\\,(\\pi_t-\\pi^*)\\qquad\\Longleftrightarrow\\qquad i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "r^*",
  "name": "Taux d'intérêt réel naturel (r* ≈ PMK)",
  "chapter": 7,
  "explanation": "Intervient dans : Règle de Taylor (simplifiée) (point 7.5.3).",
  "formula": "i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta\\,(\\pi_t-\\pi^*)\\qquad\\Longleftrightarrow\\qquad i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\theta",
  "name": "Réactivité de la BC à l'écart d'inflation",
  "chapter": 7,
  "explanation": "Intervient dans : Règle de Taylor (simplifiée) (point 7.5.3).",
  "formula": "i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta\\,(\\pi_t-\\pi^*)\\qquad\\Longleftrightarrow\\qquad i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\pi_t,\\pi^*",
  "name": "Inflation observée et cible (≈ 2 %)",
  "chapter": 7,
  "explanation": "Intervient dans : Règle de Taylor (simplifiée) (point 7.5.3).",
  "formula": "i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta\\,(\\pi_t-\\pi^*)\\qquad\\Longleftrightarrow\\qquad i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\pi_t",
  "name": "Inflation",
  "chapter": 7,
  "explanation": "Intervient dans : Chaîne causale de la DA (point 7.6.1).",
  "formula": "\\pi_t\\uparrow\\;\\Rightarrow\\;i^*_t\\uparrow\\;\\Rightarrow\\;I\\downarrow,\\,C\\downarrow\\;\\Rightarrow\\;Y^d_t\\downarrow"
 },
 {
  "symbol": "r^*+\\theta(\\pi_t-\\pi^*)",
  "name": "Taux réel de long terme fixé par la BC",
  "chapter": 7,
  "explanation": "Intervient dans : DA implicite (IS + règle de Taylor) (point 7.6.2).",
  "formula": "Y^d_t=C\\big(Y^d_t-T,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+I\\big(Y^d_t,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+G"
 },
 {
  "symbol": "C'_\\pi, I'_\\pi",
  "name": "Sensibilités de C et I au taux réel (négatives)",
  "chapter": 7,
  "explanation": "Intervient dans : Pente de la DA (point 7.6.2).",
  "formula": "dY=C'_YdY+\\theta C'_\\pi d\\pi+I'_ydY+\\theta I'_\\pi d\\pi\\;\\Longrightarrow\\;\\frac{dY}{d\\pi}=\\theta\\,\\frac{C'_\\pi+I'_\\pi}{1-C'_Y-I'_y}<0"
 },
 {
  "symbol": "1-C'_Y-I'_y",
  "name": "Positif (stabilité du multiplicateur)",
  "chapter": 7,
  "explanation": "Intervient dans : Pente de la DA (point 7.6.2).",
  "formula": "dY=C'_YdY+\\theta C'_\\pi d\\pi+I'_ydY+\\theta I'_\\pi d\\pi\\;\\Longrightarrow\\;\\frac{dY}{d\\pi}=\\theta\\,\\frac{C'_\\pi+I'_\\pi}{1-C'_Y-I'_y}<0"
 },
 {
  "symbol": "G,T",
  "name": "Politique budgétaire",
  "chapter": 7,
  "explanation": "Intervient dans : Fonction DA à plusieurs variables (point 7.6.2).",
  "formula": "Y^d_t=DA\\big(\\underset{(-)}{\\pi_t};\\;\\underset{(+)}{G},\\;\\underset{(-)}{T},\\;\\underset{(-)}{r^*},\\;\\underset{(+)}{\\pi^*}\\big)"
 },
 {
  "symbol": "r^*,\\pi^*",
  "name": "Paramètres de la règle de Taylor",
  "chapter": 7,
  "explanation": "Intervient dans : Fonction DA à plusieurs variables (point 7.6.2).",
  "formula": "Y^d_t=DA\\big(\\underset{(-)}{\\pi_t};\\;\\underset{(+)}{G},\\;\\underset{(-)}{T},\\;\\underset{(-)}{r^*},\\;\\underset{(+)}{\\pi^*}\\big)"
 },
 {
  "symbol": "\\text{DA}",
  "name": "Demande agrégée ",
  "chapter": 7,
  "explanation": "demande de biens et services Y^d pour chaque niveau d’inflation (IS + règle de politique monétaire).",
  "formula": "\\text{DA}"
 },
 {
  "symbol": "A\\,F'_L(N)",
  "name": "Productivité marginale du travail (ce que rapporte la dernière personne embauchée)",
  "chapter": 8,
  "explanation": "Intervient dans : Les entreprises embauchent tant que la productivité dépasse le salaire (point 8.2.1).",
  "formula": "\\text{embauche tant que } A\\,F'_L(N)\\;>\\;\\frac{W}{P}"
 },
 {
  "symbol": "W/P",
  "name": "Salaire réel (coût d'embauche en biens)",
  "chapter": 8,
  "explanation": "Intervient dans : Les entreprises embauchent tant que la productivité dépasse le salaire (point 8.2.1).",
  "formula": "\\text{embauche tant que } A\\,F'_L(N)\\;>\\;\\frac{W}{P}"
 },
 {
  "symbol": "N",
  "name": "Nombre de personnes employées",
  "chapter": 8,
  "explanation": "Intervient dans : Les entreprises embauchent tant que la productivité dépasse le salaire (point 8.2.1).",
  "formula": "\\text{embauche tant que } A\\,F'_L(N)\\;>\\;\\frac{W}{P}"
 },
 {
  "symbol": "F'_K,\\;F'_L",
  "name": "Productivités marginales du capital et du travail",
  "chapter": 8,
  "explanation": "Intervient dans : Productivités marginales décroissantes (point 8.2.1).",
  "formula": "F'_K>0,\\;F'_L>0\\qquad\\text{et}\\qquad F''_{KK}<0,\\;F''_{LL}<0"
 },
 {
  "symbol": "F''_{LL}",
  "name": "Variation de la productivité marginale quand on embauche (négative)",
  "chapter": 8,
  "explanation": "Intervient dans : Productivités marginales décroissantes (point 8.2.1).",
  "formula": "F'_K>0,\\;F'_L>0\\qquad\\text{et}\\qquad F''_{KK}<0,\\;F''_{LL}<0"
 },
 {
  "symbol": "L",
  "name": "Nombre d'actifs (offre de travail, fixe à court terme)",
  "chapter": 8,
  "explanation": "Selon le contexte : nombre d'actifs. Intervient dans : Répartition des actifs : emploi et chômage (point 8.2.1) ; Taux de chômage structurel (point 8.2.6) ; Loi d'Okun (point 8.3.3).",
  "formula": "L=N_t+U_t"
 },
 {
  "symbol": "N_t",
  "name": "Nombre de personnes en emploi",
  "chapter": 8,
  "explanation": "Selon le contexte : emploi. Intervient dans : Répartition des actifs : emploi et chômage (point 8.2.1) ; Le système WS-PS (point 8.2.5).",
  "formula": "L=N_t+U_t"
 },
 {
  "symbol": "U_t",
  "name": "Nombre de chômeurs",
  "chapter": 8,
  "explanation": "Intervient dans : Répartition des actifs : emploi et chômage (point 8.2.1).",
  "formula": "L=N_t+U_t"
 },
 {
  "symbol": "u_t",
  "name": "Taux de chômage",
  "chapter": 8,
  "explanation": "Intervient dans : Taux de chômage (point 8.2.1).",
  "formula": "u_t=\\frac{L-N_t}{L}=\\frac{U_t}{L}"
 },
 {
  "symbol": "L-N_t",
  "name": "Nombre de chômeurs",
  "chapter": 8,
  "explanation": "Intervient dans : Taux de chômage (point 8.2.1).",
  "formula": "u_t=\\frac{L-N_t}{L}=\\frac{U_t}{L}"
 },
 {
  "symbol": "K^d",
  "name": "Demande de capital physique",
  "chapter": 8,
  "explanation": "Intervient dans : Capital pleinement utilisé (point 8.2.1).",
  "formula": "K^d=K"
 },
 {
  "symbol": "K",
  "name": "Stock de capital physique",
  "chapter": 8,
  "explanation": "Intervient dans : Capital pleinement utilisé (point 8.2.1).",
  "formula": "K^d=K"
 },
 {
  "symbol": "u^{frictionnel}",
  "name": "Chômage dû au temps de recherche (2 à 4 %)",
  "chapter": 8,
  "explanation": "Intervient dans : Décomposition du chômage (point 8.2.2).",
  "formula": "u_t=u^{frictionnel}+u^{attente}\\quad\\text{avec}\\quad u^{attente}=u_n+(u_t-u_n)"
 },
 {
  "symbol": "u_n",
  "name": "Chômage structurel (déterminé par WS-PS)",
  "chapter": 8,
  "explanation": "Selon le contexte : taux de chômage structurel. Intervient dans : Décomposition du chômage (point 8.2.2) ; Taux de chômage structurel (point 8.2.6).",
  "formula": "u_t=u^{frictionnel}+u^{attente}\\quad\\text{avec}\\quad u^{attente}=u_n+(u_t-u_n)"
 },
 {
  "symbol": "u_t-u_n",
  "name": "Chômage conjoncturel",
  "chapter": 8,
  "explanation": "Selon le contexte : écart entre chômage réalisé et chômage structurel ; écart de chômage. Intervient dans : Décomposition du chômage (point 8.2.2) ; Courbe de Phillips (point 8.3.2) ; Loi d'Okun (point 8.3.3).",
  "formula": "u_t=u^{frictionnel}+u^{attente}\\quad\\text{avec}\\quad u^{attente}=u_n+(u_t-u_n)"
 },
 {
  "symbol": "W_t",
  "name": "Salaire nominal (prédéterminé, négocié en t−1)",
  "chapter": 8,
  "explanation": "Selon le contexte : salaire nominal (négocié en t−1, donc prédéterminé) ; salaire nominal ; salaire négocié en t−1 (prédéterminé). Intervient dans : Relation WS (Wage Setting) (point 8.2.3) ; Technologie : coût unitaire (point 8.2.4) ; Relation PS (Price Setting) (point 8.2.4).",
  "formula": "W_t=\\omega\\big(\\underset{(+)}{N^a_t},\\,z\\big)\\times P^a_t"
 },
 {
  "symbol": "\\omega(\\cdot)",
  "name": "Salaire réel cible (= pouvoir d'achat visé)",
  "chapter": 8,
  "explanation": "Intervient dans : Relation WS (Wage Setting) (point 8.2.3).",
  "formula": "W_t=\\omega\\big(\\underset{(+)}{N^a_t},\\,z\\big)\\times P^a_t"
 },
 {
  "symbol": "N^a_t",
  "name": "Emploi anticipé pour la période t (croissant ⇒ signe +)",
  "chapter": 8,
  "explanation": "Intervient dans : Relation WS (Wage Setting) (point 8.2.3).",
  "formula": "W_t=\\omega\\big(\\underset{(+)}{N^a_t},\\,z\\big)\\times P^a_t"
 },
 {
  "symbol": "z",
  "name": "Variable composite des facteurs exogènes (objectif des syndicats, cadre légal, etc.)",
  "chapter": 8,
  "explanation": "Intervient dans : Relation WS (Wage Setting) (point 8.2.3).",
  "formula": "W_t=\\omega\\big(\\underset{(+)}{N^a_t},\\,z\\big)\\times P^a_t"
 },
 {
  "symbol": "P^a_t",
  "name": "Niveau de prix anticipé en t−1 pour la période t",
  "chapter": 8,
  "explanation": "Selon le contexte : niveau de prix anticipé ; prix anticipé (fixé en t−1). Intervient dans : Relation WS (Wage Setting) (point 8.2.3) ; Relation WS simplifiée (point 8.2.3) ; Le système WS-PS (point 8.2.5).",
  "formula": "W_t=\\omega\\big(\\underset{(+)}{N^a_t},\\,z\\big)\\times P^a_t"
 },
 {
  "symbol": "\\omega^*",
  "name": "Salaire réel cible structurel (valeur fixe)",
  "chapter": 8,
  "explanation": "Selon le contexte : salaire réel cible. Intervient dans : Relation WS simplifiée (point 8.2.3) ; Emploi structurel Nₙ (point 8.2.6).",
  "formula": "W_t=\\omega^*\\times P^a_t"
 },
 {
  "symbol": "y_{it}",
  "name": "Quantité vendue par l'entreprise i à la date t",
  "chapter": 8,
  "explanation": "Selon le contexte : nombre d'unités vendues. Intervient dans : Demande adressée à une entreprise (concurrence monopolistique) (point 8.2.4) ; Maximisation du profit de l'entreprise (point 8.2.4).",
  "formula": "y_{it}=D\\times p_{it}^{-(1+\\epsilon)}"
 },
 {
  "symbol": "D",
  "name": "Dépense totale nominale consacrée à ce marché (« taille du marché » ; dépend de la DA, donc de l'équilibre)",
  "chapter": 8,
  "explanation": "Selon le contexte : dépense nominale totale (≈ DA). Intervient dans : Demande adressée à une entreprise (concurrence monopolistique) (point 8.2.4) ; Les trois équations de la boucle prix-salaire-ventes (point 8.2.6).",
  "formula": "y_{it}=D\\times p_{it}^{-(1+\\epsilon)}"
 },
 {
  "symbol": "p_{it}",
  "name": "Prix fixé par l'entreprise i",
  "chapter": 8,
  "explanation": "Intervient dans : Demande adressée à une entreprise (concurrence monopolistique) (point 8.2.4).",
  "formula": "y_{it}=D\\times p_{it}^{-(1+\\epsilon)}"
 },
 {
  "symbol": "1+\\epsilon",
  "name": "Élasticité-prix de la demande",
  "chapter": 8,
  "explanation": "Selon le contexte : élasticité-prix. Intervient dans : Demande adressée à une entreprise (concurrence monopolistique) (point 8.2.4) ; Élasticité-prix de la demande (point 8.2.4).",
  "formula": "y_{it}=D\\times p_{it}^{-(1+\\epsilon)}"
 },
 {
  "symbol": "dy/y",
  "name": "Variation relative de la quantité vendue",
  "chapter": 8,
  "explanation": "Intervient dans : Élasticité-prix de la demande (point 8.2.4).",
  "formula": "\\frac{dy}{y}=-(1+\\epsilon)\\frac{dp}{p}\\qquad\\Longleftrightarrow\\qquad \\Delta\\log y_{it}=-(1+\\epsilon)\\,\\Delta\\log p_{it}"
 },
 {
  "symbol": "dp/p",
  "name": "Variation relative du prix",
  "chapter": 8,
  "explanation": "Intervient dans : Élasticité-prix de la demande (point 8.2.4).",
  "formula": "\\frac{dy}{y}=-(1+\\epsilon)\\frac{dp}{p}\\qquad\\Longleftrightarrow\\qquad \\Delta\\log y_{it}=-(1+\\epsilon)\\,\\Delta\\log p_{it}"
 },
 {
  "symbol": "p^*_{it}",
  "name": "Prix optimal",
  "chapter": 8,
  "explanation": "Intervient dans : Maximisation du profit de l'entreprise (point 8.2.4) ; Prix optimal et taux de marge (point 8.2.4).",
  "formula": "p^*_{it}=\\underset{p_{it}}{\\arg\\max}\\;(p_{it}-c_t)\\times y_{it}"
 },
 {
  "symbol": "c_t",
  "name": "Coût unitaire de production",
  "chapter": 8,
  "explanation": "Selon le contexte : coût unitaire ; coût unitaire moyen. Intervient dans : Maximisation du profit de l'entreprise (point 8.2.4) ; Prix optimal et taux de marge (point 8.2.4) ; Prix agrégé (agrégation sur les entreprises) (point 8.2.4).",
  "formula": "p^*_{it}=\\underset{p_{it}}{\\arg\\max}\\;(p_{it}-c_t)\\times y_{it}"
 },
 {
  "symbol": "(p_{it}-c_t)",
  "name": "Marge sur chaque unité",
  "chapter": 8,
  "explanation": "Intervient dans : Maximisation du profit de l'entreprise (point 8.2.4).",
  "formula": "p^*_{it}=\\underset{p_{it}}{\\arg\\max}\\;(p_{it}-c_t)\\times y_{it}"
 },
 {
  "symbol": "m=1/\\epsilon",
  "name": "Taux de marge optimal",
  "chapter": 8,
  "explanation": "Intervient dans : Prix optimal et taux de marge (point 8.2.4).",
  "formula": "p^*_{it}=\\Big(1+\\frac{1}{\\epsilon}\\Big)\\times c_t\\qquad\\text{donc}\\quad m=\\frac{1}{\\epsilon}"
 },
 {
  "symbol": "P_t",
  "name": "Niveau général des prix",
  "chapter": 8,
  "explanation": "Selon le contexte : niveau des prix. Intervient dans : Prix agrégé (agrégation sur les entreprises) (point 8.2.4) ; Le système WS-PS (point 8.2.5).",
  "formula": "P_t=(1+m)\\times c_t"
 },
 {
  "symbol": "m",
  "name": "Marge moyenne",
  "chapter": 8,
  "explanation": "Selon le contexte : marge des entreprises. Intervient dans : Prix agrégé (agrégation sur les entreprises) (point 8.2.4) ; Emploi structurel Nₙ (point 8.2.6).",
  "formula": "P_t=(1+m)\\times c_t"
 },
 {
  "symbol": "A\\,F'_L(N_t,K)",
  "name": "Productivité marginale du travail (décroissante en N_t)",
  "chapter": 8,
  "explanation": "Selon le contexte : productivité marginale du travail (signe − en N) ; productivité marginale (baisse si N_t ↑). Intervient dans : Technologie : coût unitaire (point 8.2.4) ; Relation PS (Price Setting) (point 8.2.4) ; Le coût augmente par la productivité, pas par le salaire (point 8.3.2).",
  "formula": "c_t\\approx\\frac{W_t}{A\\,F'_L(N_t,K)}"
 },
 {
  "symbol": "1+m",
  "name": "Marge prise en moyenne par les entreprises",
  "chapter": 8,
  "explanation": "Intervient dans : Relation PS (Price Setting) (point 8.2.4).",
  "formula": "P_t=(1+m)\\times\\frac{W_t}{A\\,F'_L(N_t,K)}"
 },
 {
  "symbol": "W_t/P_t",
  "name": "Salaire réel",
  "chapter": 8,
  "explanation": "Intervient dans : Équilibre WS-PS : emploi Nₜ (point 8.2.5).",
  "formula": "\\underbrace{\\frac{W_t}{P_t}}_{\\text{WS}}=\\frac{\\omega^*}{P_t/P^a_t}\\;=\\;\\underbrace{\\frac{1}{1+m}\\,A\\,F'_L(N_t,K)}_{\\text{PS}}"
 },
 {
  "symbol": "\\omega^*/(P_t/P^a_t)",
  "name": "Salaire réel obtenu via WS (horizontal en N)",
  "chapter": 8,
  "explanation": "Intervient dans : Équilibre WS-PS : emploi Nₜ (point 8.2.5).",
  "formula": "\\underbrace{\\frac{W_t}{P_t}}_{\\text{WS}}=\\frac{\\omega^*}{P_t/P^a_t}\\;=\\;\\underbrace{\\frac{1}{1+m}\\,A\\,F'_L(N_t,K)}_{\\text{PS}}"
 },
 {
  "symbol": "\\frac{1}{1+m}AF'_L(N_t,K)",
  "name": "Salaire réel compatible avec la marge des firmes (décroissant en N)",
  "chapter": 8,
  "explanation": "Intervient dans : Équilibre WS-PS : emploi Nₜ (point 8.2.5).",
  "formula": "\\underbrace{\\frac{W_t}{P_t}}_{\\text{WS}}=\\frac{\\omega^*}{P_t/P^a_t}\\;=\\;\\underbrace{\\frac{1}{1+m}\\,A\\,F'_L(N_t,K)}_{\\text{PS}}"
 },
 {
  "symbol": "P_t/P^a_t",
  "name": "Erreur de prévision sur les prix",
  "chapter": 8,
  "explanation": "Intervient dans : Équilibre WS-PS : emploi Nₜ (point 8.2.5).",
  "formula": "\\underbrace{\\frac{W_t}{P_t}}_{\\text{WS}}=\\frac{\\omega^*}{P_t/P^a_t}\\;=\\;\\underbrace{\\frac{1}{1+m}\\,A\\,F'_L(N_t,K)}_{\\text{PS}}"
 },
 {
  "symbol": "N_n",
  "name": "Emploi structurel (« naturel »)",
  "chapter": 8,
  "explanation": "Selon le contexte : emploi structurel ; emploi structurel (du marché du travail). Intervient dans : Emploi structurel Nₙ (point 8.2.6) ; Taux de chômage structurel (point 8.2.6) ; OALT : emploi et PIB structurels (point 8.3.1).",
  "formula": "\\frac{W}{P}=\\omega^*=\\frac{1}{1+m}\\,A\\,F'_L(N_n,K)"
 },
 {
  "symbol": "A\\,F'_L(N_n,K)",
  "name": "Productivité marginale du travail",
  "chapter": 8,
  "explanation": "Intervient dans : Emploi structurel Nₙ (point 8.2.6).",
  "formula": "\\frac{W}{P}=\\omega^*=\\frac{1}{1+m}\\,A\\,F'_L(N_n,K)"
 },
 {
  "symbol": "\\epsilon",
  "name": "Paramètre d'élasticité-prix",
  "chapter": 8,
  "explanation": "Intervient dans : Les trois équations de la boucle prix-salaire-ventes (point 8.2.6).",
  "formula": "\\begin{cases}W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\\\P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}&\\text{(ventes)}\\end{cases}"
 },
 {
  "symbol": "A\\,F(N_t,K)",
  "name": "Production (offre)",
  "chapter": 8,
  "explanation": "Intervient dans : Les trois équations de la boucle prix-salaire-ventes (point 8.2.6).",
  "formula": "\\begin{cases}W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\\\P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}&\\text{(ventes)}\\end{cases}"
 },
 {
  "symbol": "Y_n",
  "name": "PIB structurel (PIB « naturel »)",
  "chapter": 8,
  "explanation": "Selon le contexte : PIB structurel. Intervient dans : OALT : emploi et PIB structurels (point 8.3.1) ; PIB maximal (irréaliste) (point 8.3.1) ; Output gap (point 8.3.1).",
  "formula": "N_n:\\;\\;\\omega^*=\\frac{A\\,F'_L(N_n,K)}{1+m}\\;\\;\\Longrightarrow\\;\\;Y_n=A\\,F(N_n,K)"
 },
 {
  "symbol": "A,\\;K",
  "name": "Technologie et capital (fondamentaux)",
  "chapter": 8,
  "explanation": "Intervient dans : OALT : emploi et PIB structurels (point 8.3.1).",
  "formula": "N_n:\\;\\;\\omega^*=\\frac{A\\,F'_L(N_n,K)}{1+m}\\;\\;\\Longrightarrow\\;\\;Y_n=A\\,F(N_n,K)"
 },
 {
  "symbol": "Y_{max}",
  "name": "PIB si tous les actifs étaient employés (situation irréaliste)",
  "chapter": 8,
  "explanation": "Intervient dans : PIB maximal (irréaliste) (point 8.3.1).",
  "formula": "Y_{max}=A\\,F(L,K)\\qquad\\text{et}\\qquad Y_n<Y_{max}"
 },
 {
  "symbol": "Y^s_t",
  "name": "Production courante",
  "chapter": 8,
  "explanation": "Intervient dans : Output gap (point 8.3.1).",
  "formula": "Y^s_t-Y_n\\gtrless0"
 },
 {
  "symbol": "\\pi_t",
  "name": "Inflation réalisée",
  "chapter": 8,
  "explanation": "Selon le contexte : inflation réalisée en t. Intervient dans : Courbe de Phillips (point 8.3.2) ; OACT (point 8.3.3) ; Les trois types d'anticipations (point 8.3.4).",
  "formula": "\\frac{\\omega^*}{P_t/P^a_t}=\\frac{1}{1+m}A\\,F'_L(N_t,K)\\;\\Longrightarrow\\;\\pi_t-\\pi^a_t=-\\alpha\\times(u_t-u_n)"
 },
 {
  "symbol": "\\pi^a_t",
  "name": "Inflation anticipée",
  "chapter": 8,
  "explanation": "Selon le contexte : part de l'inflation qui vient des salaires déjà négociés ; inflation anticipée (fixée en t−1) ; inflation anticipée pour t (faite en t−1). Intervient dans : Courbe de Phillips (point 8.3.2) ; Les deux composantes de l'inflation réalisée (point 8.3.2) ; OACT (point 8.3.3).",
  "formula": "\\frac{\\omega^*}{P_t/P^a_t}=\\frac{1}{1+m}A\\,F'_L(N_t,K)\\;\\Longrightarrow\\;\\pi_t-\\pi^a_t=-\\alpha\\times(u_t-u_n)"
 },
 {
  "symbol": "\\pi_t-\\pi^a_t",
  "name": "Inflation « surprise »",
  "chapter": 8,
  "explanation": "Intervient dans : Courbe de Phillips (point 8.3.2).",
  "formula": "\\frac{\\omega^*}{P_t/P^a_t}=\\frac{1}{1+m}A\\,F'_L(N_t,K)\\;\\Longrightarrow\\;\\pi_t-\\pi^a_t=-\\alpha\\times(u_t-u_n)"
 },
 {
  "symbol": "\\alpha",
  "name": "Sensibilité de l'inflation surprise au chômage (> 0)",
  "chapter": 8,
  "explanation": "Selon le contexte : pente de la courbe de Phillips. Intervient dans : Courbe de Phillips (point 8.3.2) ; Pente de l'OACT (point 8.3.3).",
  "formula": "\\frac{\\omega^*}{P_t/P^a_t}=\\frac{1}{1+m}A\\,F'_L(N_t,K)\\;\\Longrightarrow\\;\\pi_t-\\pi^a_t=-\\alpha\\times(u_t-u_n)"
 },
 {
  "symbol": "\\log(P_t/P^a_t)",
  "name": "Écart relatif entre prix réalisé et prix attendu",
  "chapter": 8,
  "explanation": "Intervient dans : Inflation surprise et écart d'emploi (approximations) (point 8.3.2).",
  "formula": "\\pi_t-\\pi^a_t=\\log\\Big(\\frac{P_t}{P^a_t}\\Big)\\qquad\\text{et}\\qquad u_t-u_n\\approx-(N_t-N_n)"
 },
 {
  "symbol": "N_t-N_n",
  "name": "Écart d'emploi",
  "chapter": 8,
  "explanation": "Intervient dans : Inflation surprise et écart d'emploi (approximations) (point 8.3.2).",
  "formula": "\\pi_t-\\pi^a_t=\\log\\Big(\\frac{P_t}{P^a_t}\\Big)\\qquad\\text{et}\\qquad u_t-u_n\\approx-(N_t-N_n)"
 },
 {
  "symbol": "\\alpha(u_t-u_n)",
  "name": "Effet conjoncturel du chômage via la productivité",
  "chapter": 8,
  "explanation": "Intervient dans : Les deux composantes de l'inflation réalisée (point 8.3.2).",
  "formula": "\\pi_t=\\underbrace{\\pi^a_t}_{\\text{hausse des coûts salariaux (prédéterminés)}}\\;-\\;\\underbrace{\\alpha\\times(u_t-u_n)}_{\\text{gains de productivité conjoncturels}}"
 },
 {
  "symbol": "\\lambda",
  "name": "Pente de l'OACT (λ > 0)",
  "chapter": 8,
  "explanation": "Selon le contexte : pente de l'OACT. Intervient dans : OACT (point 8.3.3) ; Pente de l'OACT (point 8.3.3).",
  "formula": "\\pi_t-\\pi^a_t=\\lambda\\times(Y^s_t-Y_n)"
 },
 {
  "symbol": "Y^s_t-Y_n",
  "name": "Output gap",
  "chapter": 8,
  "explanation": "Intervient dans : OACT (point 8.3.3) ; Loi d'Okun (point 8.3.3).",
  "formula": "\\pi_t-\\pi^a_t=\\lambda\\times(Y^s_t-Y_n)"
 },
 {
  "symbol": "\\pi_{t-1}",
  "name": "Inflation de la période précédente",
  "chapter": 8,
  "explanation": "Intervient dans : Les trois types d'anticipations (point 8.3.4).",
  "formula": "\\text{(1) }\\pi^a_t=\\pi_t\\qquad\\text{(2) }\\pi^a_t\\neq\\pi_t\\ (\\text{bon modèle, mauvaise information})\\qquad\\text{(3) }\\pi^a_t=\\pi_{t-1}"
 },
 {
  "symbol": "A_0,\\;A_1",
  "name": "Productivité avant et après le choc",
  "chapter": 8,
  "explanation": "Intervient dans : Choc de productivité A (A₁ > A₀) (point 8.3.5).",
  "formula": "A_1>A_0\\;\\Rightarrow\\;N_n\\uparrow\\;\\Rightarrow\\;Y_n=A_1F(N_n,K)\\uparrow,\\quad OALT\\text{ et }OACT\\to\\text{ droite}"
 },
 {
  "symbol": "\\text{WS}",
  "name": "Wage-setting (fixation des salaires) ",
  "chapter": 8,
  "explanation": "salaire réel visé par les salariés, ω* ; relation horizontale ou croissante avec l’emploi selon la version.",
  "formula": "\\text{WS}"
 },
 {
  "symbol": "\\text{PS}",
  "name": "Price-setting (fixation des prix) ",
  "chapter": 8,
  "explanation": "salaire réel que les entreprises peuvent verser compte tenu de leur marge m et de la productivité ; décroissante en N.",
  "formula": "\\text{PS}"
 },
 {
  "symbol": "\\text{OACT}",
  "name": "Offre agrégée de court terme ",
  "chapter": 8,
  "explanation": "relation croissante entre inflation π_t et production Y_t, qui dépend de l’inflation anticipée π^a_t.",
  "formula": "\\text{OACT}"
 },
 {
  "symbol": "\\text{OALT}",
  "name": "Offre agrégée de long terme ",
  "chapter": 8,
  "explanation": "droite verticale en Y_n (production naturelle, associée à N_n et u_n).",
  "formula": "\\text{OALT}"
 },
 {
  "symbol": "\\pi_t",
  "name": "Inflation qui se réalise",
  "chapter": 9,
  "explanation": "Selon le contexte : inflation réalisée. Intervient dans : OACT (offre agrégée de court terme) (point 9.1.2) ; Choc d'anticipations, BC inchangée (point 9.2.3).",
  "formula": "\\begin{cases}P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\[2mm]W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\end{cases}\\;\\Longrightarrow\\;\\pi_t=\\pi^a_t+\\lambda\\cdot(Y^s_t-Y_n)\\qquad(\\text{OACT}_t)"
 },
 {
  "symbol": "\\pi^a_t",
  "name": "Inflation anticipée (fixée en t−1)",
  "chapter": 9,
  "explanation": "Selon le contexte : inflation anticipée (= π_∞) ; anticipation des agents. Intervient dans : OACT (offre agrégée de court terme) (point 9.1.2) ; Cas 1 : OACT ancrée sur π∞ (point 9.2.1.1) ; Incohérence temporelle de la politique monétaire (point 9.3.3).",
  "formula": "\\begin{cases}P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\[2mm]W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\end{cases}\\;\\Longrightarrow\\;\\pi_t=\\pi^a_t+\\lambda\\cdot(Y^s_t-Y_n)\\qquad(\\text{OACT}_t)"
 },
 {
  "symbol": "\\lambda",
  "name": "Pente de l'OACT (λ > 0)",
  "chapter": 9,
  "explanation": "Selon le contexte : pente de l'OACT. Intervient dans : OACT (offre agrégée de court terme) (point 9.1.2) ; Modèle de prévision (anticipations rationnelles) (point 9.1.4).",
  "formula": "\\begin{cases}P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\[2mm]W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\end{cases}\\;\\Longrightarrow\\;\\pi_t=\\pi^a_t+\\lambda\\cdot(Y^s_t-Y_n)\\qquad(\\text{OACT}_t)"
 },
 {
  "symbol": "Y^s_t-Y_n",
  "name": "Output gap",
  "chapter": 9,
  "explanation": "Intervient dans : OACT (offre agrégée de court terme) (point 9.1.2).",
  "formula": "\\begin{cases}P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\[2mm]W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\end{cases}\\;\\Longrightarrow\\;\\pi_t=\\pi^a_t+\\lambda\\cdot(Y^s_t-Y_n)\\qquad(\\text{OACT}_t)"
 },
 {
  "symbol": "N_n",
  "name": "Emploi structurel",
  "chapter": 9,
  "explanation": "Intervient dans : OALT (offre agrégée de long terme) (point 9.1.2).",
  "formula": "\\frac{1}{1+m}\\cdot A\\,F'_L(N_n,K)=\\omega^*\\;\\;(\\text{WS-PS})\\;\\Longrightarrow\\;Y_n=A\\,F(N_n,K)\\qquad(\\text{OALT})"
 },
 {
  "symbol": "Y_n",
  "name": "PIB structurel",
  "chapter": 9,
  "explanation": "Selon le contexte : PIB structurel (donné par WS-PS). Intervient dans : OALT (offre agrégée de long terme) (point 9.1.2) ; Équilibre conjoncturel : point fixe de π_t (point 9.1.3) ; Modèle de prévision (anticipations rationnelles) (point 9.1.4).",
  "formula": "\\frac{1}{1+m}\\cdot A\\,F'_L(N_n,K)=\\omega^*\\;\\;(\\text{WS-PS})\\;\\Longrightarrow\\;Y_n=A\\,F(N_n,K)\\qquad(\\text{OALT})"
 },
 {
  "symbol": "i^*",
  "name": "Taux directeur",
  "chapter": 9,
  "explanation": "Selon le contexte : taux directeur (≥ 0). Intervient dans : Règle monétaire (taux réel de long terme) (point 9.1.2) ; Zero lower bound : taux réel de long terme (point 9.3.1).",
  "formula": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\Delta",
  "name": "Prime (écart entre taux de long terme et taux directeur)",
  "chapter": 9,
  "explanation": "Selon le contexte : prime. Intervient dans : Règle monétaire (taux réel de long terme) (point 9.1.2) ; Zero lower bound : taux réel de long terme (point 9.3.1).",
  "formula": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\pi^a_{LT}",
  "name": "Inflation anticipée de long terme",
  "chapter": 9,
  "explanation": "Selon le contexte : inflation anticipée de LT (ici < 0). Intervient dans : Règle monétaire (taux réel de long terme) (point 9.1.2) ; Zero lower bound : taux réel de long terme (point 9.3.1).",
  "formula": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "r^*",
  "name": "Cible de taux réel de long terme",
  "chapter": 9,
  "explanation": "Intervient dans : Règle monétaire (taux réel de long terme) (point 9.1.2).",
  "formula": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\theta",
  "name": "Réactivité de la BC à l'écart d'inflation",
  "chapter": 9,
  "explanation": "Intervient dans : Règle monétaire (taux réel de long terme) (point 9.1.2).",
  "formula": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "\\pi^*",
  "name": "Cible d'inflation",
  "chapter": 9,
  "explanation": "Intervient dans : Règle monétaire (taux réel de long terme) (point 9.1.2).",
  "formula": "r_{LT}=i^*+\\Delta-\\pi^a_{LT}\\qquad\\xrightarrow{\\;\\text{R.M.}\\;}\\qquad r_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)"
 },
 {
  "symbol": "Y^d_t",
  "name": "Demande agrégée",
  "chapter": 9,
  "explanation": "Intervient dans : DA : équation IS-RM (point 9.1.2) ; Équilibre macroéconomique (point 9.1.2).",
  "formula": "Y^d_t=C\\Big(\\underset{(+)}{Y^d_t-T},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+I\\Big(\\underset{(+)}{Y^d_t},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+G\\;\\Longrightarrow\\;Y^d_t=DA(\\underset{(-)}{\\pi_t})"
 },
 {
  "symbol": "C(\\cdot),\\;I(\\cdot)",
  "name": "Consommation et investissement",
  "chapter": 9,
  "explanation": "Intervient dans : DA : équation IS-RM (point 9.1.2).",
  "formula": "Y^d_t=C\\Big(\\underset{(+)}{Y^d_t-T},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+I\\Big(\\underset{(+)}{Y^d_t},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+G\\;\\Longrightarrow\\;Y^d_t=DA(\\underset{(-)}{\\pi_t})"
 },
 {
  "symbol": "G,\\;T",
  "name": "Dépenses publiques et taxes",
  "chapter": 9,
  "explanation": "Intervient dans : DA : équation IS-RM (point 9.1.2).",
  "formula": "Y^d_t=C\\Big(\\underset{(+)}{Y^d_t-T},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+I\\Big(\\underset{(+)}{Y^d_t},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+G\\;\\Longrightarrow\\;Y^d_t=DA(\\underset{(-)}{\\pi_t})"
 },
 {
  "symbol": "DA(\\pi_t)",
  "name": "Relation décroissante",
  "chapter": 9,
  "explanation": "Selon le contexte : demande, égale à l'offre à l'équilibre. Intervient dans : DA : équation IS-RM (point 9.1.2) ; Équilibre conjoncturel : point fixe de π_t (point 9.1.3).",
  "formula": "Y^d_t=C\\Big(\\underset{(+)}{Y^d_t-T},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+I\\Big(\\underset{(+)}{Y^d_t},\\;r^*+\\theta(\\pi_t-\\pi^*)\\Big)+G\\;\\Longrightarrow\\;Y^d_t=DA(\\underset{(-)}{\\pi_t})"
 },
 {
  "symbol": "G-T",
  "name": "Déficit public",
  "chapter": 9,
  "explanation": "Intervient dans : Contrainte budgétaire de l'État (point 9.1.2).",
  "formula": "G-T=\\frac{M}{P}+\\frac{Dette}{P}"
 },
 {
  "symbol": "M/P",
  "name": "Monnaie réelle",
  "chapter": 9,
  "explanation": "Intervient dans : Contrainte budgétaire de l'État (point 9.1.2).",
  "formula": "G-T=\\frac{M}{P}+\\frac{Dette}{P}"
 },
 {
  "symbol": "Dette/P",
  "name": "Dette publique réelle",
  "chapter": 9,
  "explanation": "Intervient dans : Contrainte budgétaire de l'État (point 9.1.2).",
  "formula": "G-T=\\frac{M}{P}+\\frac{Dette}{P}"
 },
 {
  "symbol": "Y^s_t",
  "name": "Offre agrégée",
  "chapter": 9,
  "explanation": "Intervient dans : Équilibre macroéconomique (point 9.1.2).",
  "formula": "Y^s_t=Y^d_t"
 },
 {
  "symbol": "N_n,\\;Y_n,\\;\\pi_n",
  "name": "Emploi, PIB et inflation structurels",
  "chapter": 9,
  "explanation": "Intervient dans : Équilibre structurel (les 3 étapes) (point 9.1.3).",
  "formula": "\\underbrace{\\tfrac{1}{1+m}A\\,F'_L(N_n,K)=\\omega^*}_{1.\\ N_n}\\;\\Longrightarrow\\;\\underbrace{Y_n=A\\,F(N_n,K)}_{2.\\ Y_n}\\;\\Longrightarrow\\;\\underbrace{DA(\\pi_n)=Y_n}_{3.\\ \\pi_n}"
 },
 {
  "symbol": "\\bar\\pi",
  "name": "Inflation anticipée (donnée)",
  "chapter": 9,
  "explanation": "Selon le contexte : inflation annoncée (unique prophétie auto-réalisatrice) ; inflation anticipée par les marchés. Intervient dans : Équilibre conjoncturel : point fixe de π_t (point 9.1.3) ; Modèle de prévision (anticipations rationnelles) (point 9.1.4) ; Choc d'anticipations, BC inchangée (point 9.2.3).",
  "formula": "\\pi_t=\\bar\\pi+\\lambda\\cdot\\Big(\\underbrace{DA(\\underset{(-)}{\\pi_t})}_{=\\,Y^s_t}-Y_n\\Big),\\qquad\\pi^a_t=\\bar\\pi"
 },
 {
  "symbol": "DA(\\cdot)",
  "name": "Demande agrégée",
  "chapter": 9,
  "explanation": "Intervient dans : Modèle de prévision (anticipations rationnelles) (point 9.1.4).",
  "formula": "DA(\\bar\\pi)=Y_n\\qquad\\Longleftrightarrow\\qquad DA(\\pi_t)=Y_n+\\frac{1}{\\lambda}\\,(\\pi_t-\\pi^a_t)\\ \\text{ avec }\\pi_t=\\pi^a_t=\\bar\\pi"
 },
 {
  "symbol": "OALT_\\infty=OALT_0",
  "name": "Offre de LT inchangée (verticale en Y_n)",
  "chapter": 9,
  "explanation": "Intervient dans : Équilibre de long terme après un choc de demande (point 9.2.1).",
  "formula": "E_\\infty=OALT_\\infty\\cap DA_\\infty\\;\\;\\Rightarrow\\;\\;\\text{on trouve }\\pi_\\infty\\qquad\\text{(avec }Y_n\\text{ inchangé)}"
 },
 {
  "symbol": "DA_\\infty",
  "name": "Nouvelle demande",
  "chapter": 9,
  "explanation": "Selon le contexte : demande après le choc. Intervient dans : Équilibre de long terme après un choc de demande (point 9.2.1) ; Équilibre de court terme après un choc de demande (point 9.2.1).",
  "formula": "E_\\infty=OALT_\\infty\\cap DA_\\infty\\;\\;\\Rightarrow\\;\\;\\text{on trouve }\\pi_\\infty\\qquad\\text{(avec }Y_n\\text{ inchangé)}"
 },
 {
  "symbol": "\\pi_\\infty",
  "name": "Nouvelle inflation structurelle",
  "chapter": 9,
  "explanation": "Selon le contexte : inflation finale (objectif). Intervient dans : Équilibre de long terme après un choc de demande (point 9.2.1) ; Ratio de sacrifice (point 9.3.2).",
  "formula": "E_\\infty=OALT_\\infty\\cap DA_\\infty\\;\\;\\Rightarrow\\;\\;\\text{on trouve }\\pi_\\infty\\qquad\\text{(avec }Y_n\\text{ inchangé)}"
 },
 {
  "symbol": "OACT_t",
  "name": "Offre de CT ancrée en π^a_t",
  "chapter": 9,
  "explanation": "Intervient dans : Équilibre de court terme après un choc de demande (point 9.2.1).",
  "formula": "E_t=OACT_t\\cap DA_\\infty\\qquad\\text{avec}\\quad OACT_t:\\;\\pi_t=\\pi^a_t+\\lambda\\,(Y^s_t-Y_n)"
 },
 {
  "symbol": "E_t,\\;E_\\infty",
  "name": "Équilibres de CT et de LT",
  "chapter": 9,
  "explanation": "Intervient dans : Cas 1 : OACT ancrée sur π∞ (point 9.2.1.1).",
  "formula": "\\pi^a_t=\\pi_\\infty\\ \\ (\\text{car }DA_\\infty(\\pi^a_t)=Y_n)\\quad\\Longrightarrow\\quad OACT_t:\\;\\pi_t=\\pi_\\infty+\\lambda\\,(Y^s_t-Y_n)\\quad\\Longrightarrow\\quad E_t=E_\\infty"
 },
 {
  "symbol": "\\pi^a_t=\\pi_0",
  "name": "Prévision erronée (« il se sont trompés »)",
  "chapter": 9,
  "explanation": "Intervient dans : Cas 2 : en t, puis en t+1 (point 9.2.1.2).",
  "formula": "\\underbrace{DA_0(\\pi^a_t)=Y_n\\Rightarrow\\pi^a_t=\\pi_0}_{\\text{en }t}\\ \\Rightarrow\\ OACT_t:\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n)\\ \\Rightarrow\\ E_t\\neq E_\\infty;\\qquad \\underbrace{DA_\\infty(\\pi^a_{t+1})=Y_n\\Rightarrow\\pi^a_{t+1}=\\pi_\\infty}_{\\text{en }t+1}\\ \\Rightarrow\\ E_{t+1}=E_\\infty"
 },
 {
  "symbol": "\\pi^a_{t+1}=\\pi_\\infty",
  "name": "Prévision corrigée",
  "chapter": 9,
  "explanation": "Intervient dans : Cas 2 : en t, puis en t+1 (point 9.2.1.2).",
  "formula": "\\underbrace{DA_0(\\pi^a_t)=Y_n\\Rightarrow\\pi^a_t=\\pi_0}_{\\text{en }t}\\ \\Rightarrow\\ OACT_t:\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n)\\ \\Rightarrow\\ E_t\\neq E_\\infty;\\qquad \\underbrace{DA_\\infty(\\pi^a_{t+1})=Y_n\\Rightarrow\\pi^a_{t+1}=\\pi_\\infty}_{\\text{en }t+1}\\ \\Rightarrow\\ E_{t+1}=E_\\infty"
 },
 {
  "symbol": "E_t,\\;E_{t+1},\\;E_\\infty",
  "name": "Équilibres",
  "chapter": 9,
  "explanation": "Intervient dans : Cas 2 : en t, puis en t+1 (point 9.2.1.2).",
  "formula": "\\underbrace{DA_0(\\pi^a_t)=Y_n\\Rightarrow\\pi^a_t=\\pi_0}_{\\text{en }t}\\ \\Rightarrow\\ OACT_t:\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n)\\ \\Rightarrow\\ E_t\\neq E_\\infty;\\qquad \\underbrace{DA_\\infty(\\pi^a_{t+1})=Y_n\\Rightarrow\\pi^a_{t+1}=\\pi_\\infty}_{\\text{en }t+1}\\ \\Rightarrow\\ E_{t+1}=E_\\infty"
 },
 {
  "symbol": "\\pi^a_t=\\pi_{t-1}",
  "name": "Anticipation adaptative",
  "chapter": 9,
  "explanation": "Intervient dans : Cas 3 : anticipations adaptatives (point 9.2.1.3).",
  "formula": "\\pi^a_t=\\pi_{t-1}=\\pi_0\\;\\Rightarrow\\;OACT_t:\\;\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n);\\qquad\\pi^a_{t+1}=\\pi_t\\;\\Rightarrow\\;OACT_{t+1}:\\;\\pi_{t+1}=\\pi_t+\\lambda(Y^s_{t+1}-Y_n);\\ \\dots"
 },
 {
  "symbol": "OACT_t,\\;OACT_{t+1},\\dots",
  "name": "OACT successives",
  "chapter": 9,
  "explanation": "Intervient dans : Cas 3 : anticipations adaptatives (point 9.2.1.3).",
  "formula": "\\pi^a_t=\\pi_{t-1}=\\pi_0\\;\\Rightarrow\\;OACT_t:\\;\\pi_t=\\pi_0+\\lambda(Y^s_t-Y_n);\\qquad\\pi^a_{t+1}=\\pi_t\\;\\Rightarrow\\;OACT_{t+1}:\\;\\pi_{t+1}=\\pi_t+\\lambda(Y^s_{t+1}-Y_n);\\ \\dots"
 },
 {
  "symbol": "D",
  "name": "Dépense nominale (≈ DA)",
  "chapter": 9,
  "explanation": "Intervient dans : Les 3 équations de l'ajustement d'OA (point 9.2.1.5).",
  "formula": "W_t=\\omega^*\\times P^a_t\\ \\ (\\text{WS})\\qquad P_t=(1+m)\\times\\frac{W_t}{A\\,F'_L(N_t,K)}\\ \\ (\\text{PS})\\qquad A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}\\ \\ (\\text{Vente})"
 },
 {
  "symbol": "\\epsilon",
  "name": "Élasticité de la demande",
  "chapter": 9,
  "explanation": "Intervient dans : Les 3 équations de l'ajustement d'OA (point 9.2.1.5).",
  "formula": "W_t=\\omega^*\\times P^a_t\\ \\ (\\text{WS})\\qquad P_t=(1+m)\\times\\frac{W_t}{A\\,F'_L(N_t,K)}\\ \\ (\\text{PS})\\qquad A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}\\ \\ (\\text{Vente})"
 },
 {
  "symbol": "\\Delta M/M",
  "name": "Taux de croissance de la masse monétaire",
  "chapter": 9,
  "explanation": "Intervient dans : Neutralité monétaire de long terme (point 9.2.1.6).",
  "formula": "\\frac{\\Delta M}{M}\\approx\\pi\\;\\;(\\text{LT})\\qquad\\text{et}\\qquad\\text{aucun effet de }\\Delta M\\text{ sur }Y_n\\;\\;(\\text{LT})"
 },
 {
  "symbol": "\\pi",
  "name": "Inflation",
  "chapter": 9,
  "explanation": "Intervient dans : Neutralité monétaire de long terme (point 9.2.1.6) ; Relation de Fisher (point 9.3.1) ; Les quatre coûts de l'inflation (point 9.3.1).",
  "formula": "\\frac{\\Delta M}{M}\\approx\\pi\\;\\;(\\text{LT})\\qquad\\text{et}\\qquad\\text{aucun effet de }\\Delta M\\text{ sur }Y_n\\;\\;(\\text{LT})"
 },
 {
  "symbol": "A_\\infty",
  "name": "Nouvelle productivité",
  "chapter": 9,
  "explanation": "Intervient dans : Nouvel équilibre structurel après une hausse de TFP (point 9.2.2).",
  "formula": "\\omega^*=\\frac{A_\\infty F'_L(N_{n,\\infty},K)}{1+m}\\;\\Longrightarrow\\;Y_{n,\\infty}=A_\\infty F(N_{n,\\infty},K)\\;\\Longrightarrow\\;E_\\infty=DA_\\infty\\cap OACT_\\infty"
 },
 {
  "symbol": "N_{n,\\infty}",
  "name": "Nouvel emploi structurel",
  "chapter": 9,
  "explanation": "Intervient dans : Nouvel équilibre structurel après une hausse de TFP (point 9.2.2).",
  "formula": "\\omega^*=\\frac{A_\\infty F'_L(N_{n,\\infty},K)}{1+m}\\;\\Longrightarrow\\;Y_{n,\\infty}=A_\\infty F(N_{n,\\infty},K)\\;\\Longrightarrow\\;E_\\infty=DA_\\infty\\cap OACT_\\infty"
 },
 {
  "symbol": "Y_{n,\\infty}",
  "name": "Nouveau PIB structurel",
  "chapter": 9,
  "explanation": "Selon le contexte : nouveau PIB structurel (output gap mesuré par rapport à lui). Intervient dans : Nouvel équilibre structurel après une hausse de TFP (point 9.2.2) ; Choc de TFP : en t puis en t+1 (point 9.2.2).",
  "formula": "\\omega^*=\\frac{A_\\infty F'_L(N_{n,\\infty},K)}{1+m}\\;\\Longrightarrow\\;Y_{n,\\infty}=A_\\infty F(N_{n,\\infty},K)\\;\\Longrightarrow\\;E_\\infty=DA_\\infty\\cap OACT_\\infty"
 },
 {
  "symbol": "\\pi_0,\\;\\pi_\\infty",
  "name": "Inflations initiale et finale",
  "chapter": 9,
  "explanation": "Intervient dans : Choc de TFP : en t puis en t+1 (point 9.2.2).",
  "formula": "\\underbrace{OACT_t:\\ \\pi_t=\\pi_0+\\lambda(Y_t-Y_{n,\\infty})}_{\\text{en }t\\text{ (juste après le choc)}}\\qquad\\underbrace{OACT_{t+1}:\\ \\pi_{t+1}=\\pi_\\infty+\\lambda(Y_{t+1}-Y_{n,\\infty})}_{\\text{en }t+1\\text{ : ils ont appris !}}\\ \\Rightarrow\\ E_{t+1}=E_\\infty"
 },
 {
  "symbol": "Y_t-Y_n",
  "name": "Output gap (négatif)",
  "chapter": 9,
  "explanation": "Intervient dans : Choc d'anticipations, BC inchangée (point 9.2.3).",
  "formula": "\\pi_t<\\bar\\pi=\\pi^a_t\\qquad\\text{et}\\qquad Y_t<Y_n\\ (\\text{output gap négatif})"
 },
 {
  "symbol": "DA_1,\\;DA_2",
  "name": "Demandes avant et après la baisse de i*",
  "chapter": 9,
  "explanation": "Intervient dans : Choc d'anticipations, la BC accommode (point 9.2.3).",
  "formula": "DA_1\\to DA_2\\;\\Longrightarrow\\;Y_t=Y_n\\quad\\text{et}\\quad\\pi_t=\\bar\\pi=\\pi^a_t"
 },
 {
  "symbol": "r",
  "name": "Taux d'intérêt réel",
  "chapter": 9,
  "explanation": "Intervient dans : Relation de Fisher (point 9.3.1).",
  "formula": "r=i-\\pi"
 },
 {
  "symbol": "i",
  "name": "Taux nominal",
  "chapter": 9,
  "explanation": "Intervient dans : Relation de Fisher (point 9.3.1).",
  "formula": "r=i-\\pi"
 },
 {
  "symbol": "r=i-\\pi",
  "name": "Taux réel",
  "chapter": 9,
  "explanation": "Intervient dans : Les quatre coûts de l'inflation (point 9.3.1).",
  "formula": "\\text{(1) rendement réel de la monnaie}=-\\pi\\quad\\text{(2) pouvoir d'achat}\\downarrow\\quad\\text{(3) redistribution via }r=i-\\pi\\quad\\text{(4) volatilité de }\\pi\\uparrow\\Rightarrow I\\downarrow"
 },
 {
  "symbol": "u_t-u_n",
  "name": "Excès de chômage en t",
  "chapter": 9,
  "explanation": "Intervient dans : Ratio de sacrifice (point 9.3.2).",
  "formula": "SR=\\frac{\\text{Cumul des excès de chômage par rapport à }u_n}{\\text{réduction d'inflation}}=\\frac{(u_1-u_n)+(u_2-u_n)+\\dots}{\\pi_0-\\pi_\\infty}"
 },
 {
  "symbol": "\\pi_0",
  "name": "Inflation de départ",
  "chapter": 9,
  "explanation": "Selon le contexte : cible annoncée. Intervient dans : Ratio de sacrifice (point 9.3.2) ; Incohérence temporelle de la politique monétaire (point 9.3.3).",
  "formula": "SR=\\frac{\\text{Cumul des excès de chômage par rapport à }u_n}{\\text{réduction d'inflation}}=\\frac{(u_1-u_n)+(u_2-u_n)+\\dots}{\\pi_0-\\pi_\\infty}"
 },
 {
  "symbol": "\\text{SR}",
  "name": "Ratio de sacrifice ",
  "chapter": 9,
  "explanation": "points de chômage (ou de production) perdus cumulés pour faire baisser l’inflation d’un point.",
  "formula": "\\text{SR}"
 },
 {
  "symbol": "\\text{ZLB}",
  "name": "Zero lower bound ",
  "chapter": 9,
  "explanation": "le taux directeur ne peut pas descendre (beaucoup) sous 0 %, ce qui limite la politique monétaire.",
  "formula": "\\text{ZLB}"
 },
 {
  "symbol": "\\text{QE}",
  "name": "Quantitative easing ",
  "chapter": 9,
  "explanation": "achats massifs d’actifs par la banque centrale lorsque le taux directeur est proche de 0 %.",
  "formula": "\\text{QE}"
 },
 {
  "symbol": "\\Delta T",
  "name": "Nombre d’années d’avance au décollage",
  "chapter": 2,
  "explanation": "Plus un pays a décollé tôt, plus il est riche aujourd’hui. Intervient dans : La grande divergence (point 2.3.7).",
  "formula": "\\dfrac{y^A_t}{y^B_t}=(1+g)^{\\Delta T}"
 },
 {
  "symbol": "DA^a_t",
  "name": "Demande agrégée prévue en t−1 pour l’année t",
  "chapter": 9,
  "explanation": "Le petit « a » veut dire « anticipée ». Elle peut être différente de la vraie demande si un choc surprend. Intervient dans : Le modèle de prévision (point 9.1.5) ; L’EAR en deux équations (point 9.1.9).",
  "formula": "DA^a_t(\\pi^a_t)=Y^a_n"
 },
 {
  "symbol": "Y^a_n",
  "name": "PIB structurel prévu en t−1 pour l’année t",
  "chapter": 9,
  "explanation": "Il peut être différent du vrai PIB structurel (par exemple si la productivité déçoit). Intervient dans : Le modèle de prévision (point 9.1.5) ; Quand l’offre surprend (point 9.1.8).",
  "formula": "DA^a_t(\\pi^a_t)=Y^a_n"
 },
 {
  "symbol": "y_t",
  "name": "Output gap dans le modèle de Barro-Gordon",
  "chapter": 9,
  "explanation": "Attention : dans les chapitres 1 à 5, y_t est le PIB par tête. Ici, c’est l’écart entre la production et son niveau structurel. Intervient dans : Barro-Gordon (points 9.3.4 et 9.3.5).",
  "formula": "y_t\\equiv Y_t-Y_n=\\pi_t-\\pi^a_t"
 },
 {
  "symbol": "\\tilde y",
  "name": "Output gap visé par la banque centrale",
  "chapter": 9,
  "explanation": "Proche de 0 pour une BC « conservatrice », grand pour une BC « keynésienne » ou contrôlée par le pouvoir politique. À l’équilibre, c’est aussi le biais inflationniste. Intervient dans : Barro-Gordon (point 9.3.5).",
  "formula": "\\pi^a_t=\\pi_t=\\tilde y"
 },
 {
  "symbol": "L_t",
  "name": "Fonction de perte de la banque centrale",
  "chapter": 9,
  "explanation": "Mesure le mécontentement de la BC (à ne pas confondre avec L, le nombre d’actifs). Intervient dans : Barro-Gordon (point 9.3.5).",
  "formula": "L_t=\\tfrac12\\,\\pi_t^2+\\tfrac12\\,(y_t-\\tilde y)^2"
 },
 {
  "symbol": "\\pi^*_t",
  "name": "Inflation choisie par la banque centrale (Barro-Gordon)",
  "chapter": 9,
  "explanation": "Moyenne entre l’output gap visé et l’inflation prévue par les marchés. (Dans la règle de Taylor, π* sans indice t désigne la cible d’inflation.) Intervient dans : point 9.3.5.",
  "formula": "\\pi^*_t=\\frac{\\tilde y+\\pi^a_t}{2}"
 },
 {
  "symbol": "B_t",
  "name": "Dette publique nominale à la fin de l’année t (en francs)",
  "chapter": 10,
  "explanation": "C’est un stock : tout ce que l’État doit. Intervient dans : Déficit, solde primaire et dette (point 10.1.1).",
  "formula": "B_t-B_{t-1}=i^b_t\\,B_{t-1}-SP_t"
 },
 {
  "symbol": "SP_t",
  "name": "Solde primaire (recettes moins dépenses, sans les intérêts)",
  "chapter": 10,
  "explanation": "Positif = excédent, négatif = déficit. Intervient dans : point 10.1.1.",
  "formula": "SP_t=T_t-G_t"
 },
 {
  "symbol": "i^b_t",
  "name": "Taux d’intérêt apparent de la dette",
  "chapter": 10,
  "explanation": "Coût moyen de toute la dette héritée. Il réagit lentement aux taux du marché. Intervient dans : points 10.1.1, 10.2.1 et 10.3.4.",
  "formula": "B_t-B_{t-1}=i^b_t\\,B_{t-1}-SP_t"
 },
 {
  "symbol": "b_t",
  "name": "Ratio de dette = dette / PIB nominal",
  "chapter": 10,
  "explanation": "Attention : au chapitre 2, b_t est le taux de natalité. Intervient dans : tout le chapitre 10.",
  "formula": "b_t=\\frac{B_t}{P_tY_t}"
 },
 {
  "symbol": "sp_t",
  "name": "Solde primaire en part de PIB",
  "chapter": 10,
  "explanation": "Intervient dans : points 10.1.2, 10.2.1 et 10.4.1.",
  "formula": "sp_t=\\frac{SP_t}{P_tY_t}"
 },
 {
  "symbol": "g^n_t",
  "name": "Croissance du PIB nominal",
  "chapter": 10,
  "explanation": "Croissance réelle + inflation (à peu près). Plus elle est forte, plus la dette pèse légèrement. Intervient dans : points 10.1.2 et 10.2.1.",
  "formula": "1+g^n_t=(1+\\pi_t)(1+\\gamma^y_t)"
 },
 {
  "symbol": "\\gamma^y_t",
  "name": "Croissance du PIB réel",
  "chapter": 10,
  "explanation": "Croissance des quantités produites, sans l’inflation. Intervient dans : points 10.1.2 et 10.2.1.",
  "formula": "\\gamma^y_t\\approx g^n_t-\\pi_t"
 },
 {
  "symbol": "r^b_t",
  "name": "Taux d’intérêt réel apparent de la dette",
  "chapter": 10,
  "explanation": "Taux apparent moins inflation (Fisher). Intervient dans : point 10.2.1.",
  "formula": "\\tau_t=i^b_t-g^n_t=r^b_t-\\gamma^y_t"
 },
 {
  "symbol": "\\tau_t",
  "name": "Tension sur la dette (taux d’intérêt moins croissance)",
  "chapter": 10,
  "explanation": "Positif = la dette fait boule de neige. Négatif = elle fond. (Au chapitre 4, τ est le taux de découverte des chercheurs.) Intervient dans : points 10.2.1 à 10.4.2.",
  "formula": "\\Delta b_t=\\tau_t\\,b_{t-1}-sp_t"
 },
 {
  "symbol": "sp^{stab}_t",
  "name": "Solde primaire qui stabilise la dette",
  "chapter": 10,
  "explanation": "L’effort exact pour annuler la boule de neige. Intervient dans : point 10.2.2.",
  "formula": "sp^{stab}_t=\\tau_t\\,b_{t-1}"
 },
 {
  "symbol": "b^*",
  "name": "Ratio de dette stationnaire, ou cible de dette",
  "chapter": 10,
  "explanation": "Niveau où la dette ne bouge plus. Stable si τ < 0, instable si τ > 0. Dans une règle budgétaire, c’est la cible choisie. Intervient dans : points 10.3.1, 10.3.2, 10.4.1 et 10.4.2.",
  "formula": "b^*=\\frac{sp}{\\tau}"
 },
 {
  "symbol": "sp^*",
  "name": "Surplus primaire structurel",
  "chapter": 10,
  "explanation": "Celui qui garde la dette à sa cible. Intervient dans : point 10.4.1.",
  "formula": "sp^*=\\tau\\,b^*"
 },
 {
  "symbol": "\\phi",
  "name": "Frein à la dette (vitesse d’ajustement de la règle budgétaire)",
  "chapter": 10,
  "explanation": "Plus il est grand, plus la règle est stricte. Il doit être plus grand que τ. (Aux chapitres 4 et 5, φ a un autre sens.) Intervient dans : points 10.4.1 et 10.4.2.",
  "formula": "b_t=(1+\\tau-\\phi)\\,b_{t-1}-(\\tau-\\phi)\\,b^*"
 }
];
