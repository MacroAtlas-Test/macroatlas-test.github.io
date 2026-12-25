/* LE POULS DES NATIONS · moteur économique
   Fonctions pures et testables : missions, graphiques, simulateurs et indicateurs lisent TOUS ces fonctions (aucun calcul recopié à la main).
   Chaque lettre du cours a un identifiant unique (α de Solow ≠ α de Phillips…). ECO.tests() rejoue les tests A à M du cahier des charges, plus un test par mission. */
(root => {
  'use strict';
  const ln = Math.log, pow = Math.pow, E = {};

  /* ================= chapitre 1 : croissance ================= */
  E.croissance = (income0, growth, years) => income0 * pow(1 + growth, years);
  E.doublement = growth => ln(2) / ln(1 + growth);            /* exact */
  E.regle70 = growthPct => 70 / growthPct;                     /* approchée, petits taux, G en % */
  E.tauxMoyen = (y0, yT, years) => pow(yT / y0, 1 / years) - 1;
  E.tauxLog = (y0, yT, years) => (ln(yT) - ln(y0)) / years;    /* approchée */
  E.parTete = (gdp, population) => gdp / population;
  E.auChange = (localValue, exchangeRate) => localValue / exchangeRate;
  E.ppa = (basketAbroad, basketHome) => basketAbroad / basketHome;
  E.tauxQuotient = (gx, gy) => gx - gy;                        /* approchée */
  E.tauxQuotientExact = (gx, gy) => (1 + gx) / (1 + gy) - 1;

  /* ================= chapitre 2 : Malthus ================= */
  E.malthus = {
    income: (d, pop, tech = d.farmTech) => d.subsistence * tech * Math.sqrt(d.land / pop),
    births: (d, y) => d.rate + d.birthSlope * (y - d.subsistence) - (d.preventive || 0),
    deaths: (d, y) => Math.max(0, d.rate - d.deathSlope * (y - d.subsistence) + (d.positive || 0)),
    growth: (d, y) => E.malthus.births(d, y) - E.malthus.deaths(d, y),
    yStar: d => d.subsistence + ((d.preventive || 0) + (d.positive || 0)) / (d.birthSlope + d.deathSlope),
    popStar: (d, tech = d.farmTech) => d.land * pow(d.subsistence * tech / E.malthus.yStar(d), 2),
    path(d, pop0, years, tech = d.farmTech) { const out = []; let p = pop0; for (let t = 0; t <= years; t++) { const y = E.malthus.income(d, p, tech); out.push({ t, pop: p, y, b: E.malthus.births(d, y), m: E.malthus.deaths(d, y) }); p *= 1 + E.malthus.growth(d, y); } return out; }
  };
  E.sortieTrappe = (gA, gK, gPop, capitalShare) => gA + capitalShare * (gK - gPop);   /* y = A(K/pop)^α, en taux */

  /* ================= chapitre 3 : Solow, règle d’or, Lucas ================= */
  const brk = d => d.popGrowth + d.techGrowth + d.depreciation;
  E.solow = {
    f: (d, k) => pow(k, d.capitalShare),
    kStar: d => pow(d.saving / brk(d), 1 / (1 - d.capitalShare)),
    yStar: d => pow(E.solow.kStar(d), d.capitalShare),
    cStar: d => (1 - d.saving) * E.solow.yStar(d),
    dk: (d, k) => (d.saving * pow(k, d.capitalShare) - brk(d) * k) / ((1 + d.popGrowth) * (1 + d.techGrowth)),
    gk: (d, k) => E.solow.dk(d, k) / k,
    gy: (d, k) => d.techGrowth + d.capitalShare * E.solow.gk(d, k),
    golden: d => d.capitalShare,
    path(d, k0, years) { const out = []; let k = k0; for (let t = 0; t <= years; t++) { const y = pow(k, d.capitalShare); out.push({ t, k, y, i: d.saving * y, c: (1 - d.saving) * y, yh: y * pow(1 + d.techGrowth, t) }); k += E.solow.dk(d, k); } return out; }
  };
  E.lucas = {
    gH: d => d.schooling - d.humanDepreciation,
    kStar: d => (1 - d.schooling) * pow(d.saving / (d.depreciation + d.schooling - d.humanDepreciation), 1 / (1 - d.capitalShare)),
    yStar: (d, H = 1) => H * (1 - d.schooling) * pow(d.saving / (d.depreciation + d.schooling - d.humanDepreciation), d.capitalShare / (1 - d.capitalShare)),
    gHreturns: (schooling, H, educationReturns) => schooling * pow(H, educationReturns - 1),
    pathReturns(schooling, educationReturns, H0, years) { const out = []; let H = H0; for (let t = 0; t <= years; t++) { const g = schooling * pow(H, educationReturns - 1); out.push({ t, H, g }); H *= 1 + g; } return out; }
  };
  E.etudes = o => { const cost = o.years * (o.wageNow - o.grant), gain = o.wageAfter - o.wageNow; return { cost, gain, payback: cost / gain }; };

  /* ================= chapitre 4 : idées, Romer, économie ouverte ================= */
  E.coutMoyen = (fixedCost, marginalCost, quantity) => fixedCost / quantity + marginalCost;
  E.romer = {
    discoveries: (d, A, researchers) => d.researchEfficiency * pow(A, d.knowledge) * pow(researchers, d.duplication),
    gStar: d => d.duplication * d.popGrowth / (1 - d.knowledge),
    aStarSimple: d => d.researchEfficiency * d.researchShare * d.population / d.popGrowth,   /* λ=1, φ=0 */
    levelFactor: d => (1 - d.researchShare) * d.researchShare,
    yStarSimple: d => (1 - d.researchShare) * E.romer.aStarSimple(d) * pow(d.saving / (d.popGrowth + d.depreciation + d.popGrowth), d.capitalShare / (1 - d.capitalShare)),
    path(d, years) { const out = []; let A = d.knowledge0, L = d.population; for (let t = 0; t <= years; t++) { const dA = E.romer.discoveries(d, A, d.researchShare * L); out.push({ t, A, g: dA / A, L }); A += dA; L *= 1 + d.popGrowth; } return out; }
  };
  E.ouverte = {
    compteCourant: (netExports, worldRate, netForeignAssets) => netExports + worldRate * netForeignAssets,
    investissement: (saving, currentAccount) => saving - currentAccount,
    pmk: (d, k) => d.capitalShare * pow(d.laborTech, 1 - d.capitalShare) * pow(k, d.capitalShare - 1),
    rAut: d => pow(d.kWorld / d.kHome, 1 - d.capitalShare) * (d.worldRate + d.depreciation) - d.depreciation
  };
  E.fisher = (nominal, inflation) => nominal - inflation;                    /* approchée */
  E.fisherExact = (nominal, inflation) => (1 + nominal) / (1 + inflation) - 1;

  /* ================= chapitre 5 : environnement ================= */
  E.ces = (consumption, environment, elasticity) => { const r = (elasticity - 1) / elasticity; return pow(pow(consumption, r) + pow(environment, r), 1 / r); };
  E.hotelling = (price0, discount, t) => price0 * pow(1 + discount, t);
  E.partageHotelling = (stock, discount) => { /* coût d’extraction nul, valeur v = ln(q) : q2 = q1/(1+ρ) */ const q1 = stock * (1 + discount) / (2 + discount); return { q1, q2: stock - q1 }; };
  E.ressource = {
    gy: (d, gA, extraction, renewal = 0) => (d.laborShare * gA - d.resourceShare * (extraction - renewal + d.popGrowth)) / (1 - d.capitalShare),
    gAmin: (d, extraction, renewal = 0) => d.resourceShare * (extraction - renewal + d.popGrowth) / d.laborShare,
    pMax: (d, gA) => d.laborShare * gA / d.resourceShare - d.popGrowth,
    stock: (R0, extraction, renewal, t) => R0 * pow(1 - extraction + renewal, t)
  };
  E.actualise = (value, discount, years) => value / pow(1 + discount, years);
  E.climat = {
    temperature: (d, cumulated) => d.carbonSensitivity * cumulated,
    damage: (d, T) => 1 / (1 + d.damage1 * pow(T, d.damage2)),
    damageSlide: (d, T) => 1 / (d.damage1 * pow(T, d.damage2)),
    depreciation: (d, T) => d.depreciation0 + d.depreciationHeat * T,
    techGrowth: (d, T, gA) => gA - d.tfpLoss * T,
    /* scénario : la croissance s’amortit (comme dans le cours), l’intensité carbone baisse régulièrement ; o.feedback ajoute les deux externalités de D5 p. 33 */
    path(d, years, o = {}) { const out = []; let Y = d.output0, C = d.carbon0, sg = o.intensity ?? d.carbonIntensity; const gs = o.decarbon ?? d.decarbon; for (let t = 0; t <= years; t++) { const T = E.climat.temperature(d, C), D = E.climat.damage(d, T), y = Y * D, em = sg * y; out.push({ t, T, D, y, gross: Y, em }); C += em; Y *= 1 + d.growthLong + (d.growthStart - d.growthLong) * Math.exp(-t / d.growthFade) - (o.feedback ? d.tfpLoss * T + d.depreciationHeat * T * 0.02 : 0); sg *= 1 - gs; } return out; }
  };
  E.pigou = o => ({ privateCost: o.cost, socialCost: o.cost + o.damage, tax: o.damage });
  E.clandestin = o => ({ alone: o.benefitEach - o.cost, together: o.benefitEach * o.regions - o.cost });

  /* ================= chapitre 6 : tendance, cycle, chômage ================= */
  E.tendance5 = previous => previous.slice(-5).reduce((a, b) => a + b, 0) / 5;
  E.fluctuation = (value, trend) => value - trend;
  E.chomage = (laborForce, employment) => (laborForce - employment) / laborForce;

  /* ================= chapitre 7 : IS/LM, finance, Taylor ================= */
  E.islm = {
    multRate: d => 1 / (1 - d.consume),
    multMoney: d => 1 / (1 - d.consume + d.investRate * d.moneyIncome / d.moneyRate),
    dYdi: d => d.investRate / (1 - d.consume),
    dYdM: d => (d.investRate / d.moneyRate) / (1 - d.consume + d.investRate * d.moneyIncome / d.moneyRate),
    diMoney: (d, dG) => -d.moneyIncome * E.islm.multMoney(d) * dG / d.moneyRate,
    rounds: (consume, dG, n) => Array.from({ length: n }, (_, i) => dG * pow(consume, i)),
    /* équilibre linéaire : IS : Y = m(Z − |I'|·i) ; LM : M = L_Y·Y + L_i·i */
    solve(d, o = {}) { const Z = (o.spending ?? d.spending) + (o.shockIS || 0), v = o.shockLM || 0; if (o.target === 'rate') { const i = o.rate ?? d.rate, Y = (Z + d.investRate * i) / (1 - d.consume); return { i, Y, M: d.moneyIncome * Y + d.moneyRate * i + v }; } const M = o.money ?? d.money; const Y = (Z + d.investRate * (M - v) / d.moneyRate) / (1 - d.consume + d.investRate * d.moneyIncome / d.moneyRate); return { Y, i: (M - v - d.moneyIncome * Y) / d.moneyRate, M }; },
    offsetIS: (d, shock) => { const di = -shock / d.investRate; return { di, dM: d.moneyRate * di }; }
  };
  E.quantite = { transactions: (money, velocity, price) => money * velocity / price };
  E.rendement = (payout, priceNext, priceNow) => (payout + priceNext) / priceNow;
  E.prixObligation = (payment, rate) => payment / (1 + rate);
  E.attractivite = o => o.expected - (o.riskAversion * o.variance + o.hedgeTaste * o.covariance);
  E.tauxLong = (shortNow, shortExpected, maturityPremium) => (shortNow + shortExpected) / 2 + maturityPremium;
  E.taylor = d => (d.neutralReal + d.longExpected - d.premium) + d.reaction * (d.inflation - d.target);
  E.plancher = rate => Math.max(0, rate);

  /* ================= chapitre 8 : WS-PS, Phillips ================= */
  E.travail = {
    productivity: (d, N) => d.tech * d.scale / Math.sqrt(N),           /* A·F'_L(N) */
    output: (d, N) => 2 * d.tech * d.scale * Math.sqrt(N),             /* A·F(N) */
    marge: demandElasticity => 1 / demandElasticity,
    prix: (demandElasticity, cost) => (1 + 1 / demandElasticity) * cost,
    ps: (d, N) => E.travail.productivity(d, N) / (1 + d.markup),       /* salaire réel offert par les prix */
    Nn: d => Math.min(d.laborForce, pow(d.tech * d.scale / ((1 + d.markup) * d.realWage), 2)),
    un: d => 1 - E.travail.Nn(d) / d.laborForce,
    Yn: d => E.travail.output(d, E.travail.Nn(d)),
    salaire: (realWage, expectedPrice) => realWage * expectedPrice
  };
  E.phillips = o => o.expected - o.phillipsSlope * (o.unemployment - o.natural);
  E.okun = (laborForce, u, un) => -laborForce * (u - un);

  /* ================= chapitre 9 : OA/DA, Barro-Gordon ================= */
  E.oada = {
    /* DA : Y = a − pente·π ; OACT : π = πa + λ(Y − Yn) */
    equilibre: (d, a, expected, Yn = d.potential, supply = 0) => { const pi = (expected + d.oactSlope * (a - Yn) + supply) / (1 + d.oactSlope * d.daSlope); return { pi, Y: a - d.daSlope * pi }; },
    piN: (d, a, Yn = d.potential) => (a - Yn) / d.daSlope,
    adaptatif(d, a, expected0, n, Yn = d.potential) { const out = []; let e = expected0; for (let t = 0; t < n; t++) { const q = E.oada.equilibre(d, a, e, Yn); out.push({ t, pi: q.pi, Y: q.Y, e }); e = q.pi; } return out; }
  };
  E.sacrifice = (excessUnemployment, inflationBefore, inflationAfter) => excessUnemployment / (inflationBefore - inflationAfter);
  E.barro = {
    loss: (pi, expected, gapTarget) => 0.5 * pi * pi + 0.5 * pow(pi - expected - gapTarget, 2),
    best: (expected, gapTarget) => (gapTarget + expected) / 2,
    equilibre: gapTarget => ({ pi: gapTarget, y: 0, loss: gapTarget * gapTarget })
  };
  E.reel = (nominal, inflation) => nominal / (1 + inflation);

  /* ================= chapitre 10 : dette publique ================= */
  E.dette = {
    soldePrimaire: (taxes, spending) => taxes - spending,
    deficit: (debt, apparentRate, primary) => apparentRate * debt - primary,
    stock: (debt, apparentRate, primary) => (1 + apparentRate) * debt - primary,
    tension: (apparentRate, nominalGrowth) => apparentRate - nominalGrowth,
    tensionExacte: (apparentRate, nominalGrowth) => (1 + apparentRate) / (1 + nominalGrowth) - 1,
    suivant: (ratio, tension, primary) => (1 + tension) * ratio - primary,
    suivantExact: (ratio, apparentRate, nominalGrowth, primary) => (1 + apparentRate) / (1 + nominalGrowth) * ratio - primary,
    boule: (ratio, tension) => tension * ratio,
    stabilisant: (ratio, tension) => tension * ratio,
    cible: (primary, tension) => primary / tension,
    regle: (ratio, tension, ruleSpeed, target) => (1 + tension - ruleSpeed) * ratio - (tension - ruleSpeed) * target,
    path(ratio0, tension, primary, years, rule) { const out = [{ t: 0, b: ratio0 }]; let b = ratio0; for (let t = 1; t <= years; t++) { const sp = rule ? tension * rule.target + rule.speed * (b - rule.target) : typeof primary === 'function' ? primary(t, b) : primary; b = (1 + tension) * b - sp; out.push({ t, b, sp }); } return out; }
  };

  /* ================= jeux de données figés (un par mission) ================= */
  E.D = {
    nations: { gdpLumina: 900e9, popLumina: 20e6, gdpNox: 3600e9, popNox: 30e6, exchange: 12, basketLumina: 1, basketNox: 6, gNominal: 0.06, gPrice: 0.04, gPop: 0.01 },
    nila: { income0: 1000, gA: 0.01, gB: 0.02, years: 35 },
    malthus: { land: 100, subsistence: 10, farmTech: 1, rate: 0.04, birthSlope: 0.002, deathSlope: 0.003 },
    invention: 1.2,
    solow: { capitalShare: 0.5, saving: 0.2, popGrowth: 0.01, techGrowth: 0.02, depreciation: 0.07 },
    lucas: { capitalShare: 0.5, saving: 0.2, depreciation: 0.08, schooling: 0.05, humanDepreciation: 0.03 },
    leo: { years: 4, wageNow: 30000, grant: 6000, wageAfter: 40000 },
    remede: { fixedCost: 900e6, marginalCost: 10, doses: 10e6, price: 120, copy: 40 },
    romer: { population: 1000, researchShare: 0.10, researchEfficiency: 0.02, popGrowth: 0.01, knowledge0: 100, knowledge: 0, duplication: 1, saving: 0.2, depreciation: 0.08, capitalShare: 0.5 },
    romer2: { population: 1000, researchShare: 0.10, researchEfficiency: 0.02, popGrowth: 0.01, knowledge0: 100, knowledge: 0.5, duplication: 0.5 },
    capitaux: { kWorld: 4, kHome: 1, capitalShare: 0.5, worldRate: 0.05, depreciation: 0.05, netExports: -30, netAssets: -200, saving: 100 },
    ressource: { capitalShare: 0.25, laborShare: 0.60, resourceShare: 0.15, popGrowth: 0.0112, extraction: 0.0288 },
    climat: { carbonSensitivity: 0.0018, damage1: 0.002384, damage2: 2, depreciation0: 0.07, depreciationHeat: 0.01, tfpLoss: 0.001, output0: 100, growthStart: 0.032, growthLong: 0.012, growthFade: 60, carbonIntensity: 0.2, decarbon: 0.0175, carbon0: 611 },
    pigou: { cost: 40, damage: 15 }, clandestin: { cost: 6, benefitEach: 2, regions: 10 },
    cycle: [100, 104, 98, 96, 102], cycleNow: 94,
    salim: { laborForce: 100000, before: 95000, after: 90500 },
    islm: { consume: 0.6, investRate: -10, moneyIncome: 0.5, moneyRate: -25, spending: 460, rate: 6, money: 350 },
    taylor: { neutralReal: 1, longExpected: 2, premium: 0.5, reaction: 1.5, inflation: 4, target: 2 },
    travail: { laborForce: 1000, tech: 1, scale: 750, markup: 0.25, realWage: 20 },
    phillips: { expected: 2, phillipsSlope: 0.5, natural: 5, unemployment: 3 },
    oada: { oactSlope: 0.5, daSlope: 2, potential: 100 },
    dette: { stock: 800, apparent: 0.04, taxes: 190, spending: 200, ratio: 0.80, nominal: 0.02, primary: -0.01 },
    regle: { tension: 0.025, speed: 0.075, gap: 10 }
  };

  /* ================= synthèse finale (mission 10.7) =================
     cinq choix → cohérence interne (jamais l’orientation politique) et simulation simplifiée, à visée pédagogique.
     f : { choc, levier, repart, long, regle } ; c : { ratio, tension, prime, gap, target, primary } */
  const PAIRE = { demande: 'relance', offre: 'offre', anticipations: 'ancrage', financier: 'liquidite' };
  E.synthese = {
    regles: { sans: { speed: 0 }, souple: { speed: 0.02 }, cycle: { speed: 0.075, cyclical: true }, stricte: { speed: 0.20 } },
    coherence(f, c) {
      const speed = (E.synthese.regles[f.regle] || {}).speed || 0;
      return [
        { k: 'choc', ok: PAIRE[f.choc] === f.levier },
        { k: 'repart', ok: f.repart === 'compense' || (f.levier === 'relance' ? f.repart === 'dettes' : f.repart === 'fixes') },
        { k: 'long', ok: f.long === 'credibilite' ? speed > c.tension : f.regle !== 'stricte' },
        { k: 'tension', ok: speed > c.tension || (f.regle === 'sans' && c.tension < 0) },
        { k: 'cycle', ok: !(f.levier === 'relance' && f.regle === 'stricte') }
      ];
    },
    simule(f, c, years = 10) {
      const ok = E.synthese.coherence(f, c).filter(x => x.ok).length, r = E.synthese.regles[f.regle];
      const dPrime = { sans: 1, souple: 0.4, cycle: -0.3, stricte: -0.5 }[f.regle] + (f.levier === 'ancrage' ? -0.2 : 0) + (f.long === 'credibilite' ? -0.1 : 0) + 0.15 * (5 - ok);
      const premium = Math.max(0.1, c.prime + dPrime), tension = c.tension + (premium - c.prime) / 100;
      const gap = c.gap + (PAIRE[f.choc] === f.levier ? 2 : 0.5) + (f.regle === 'stricte' ? -1.5 : f.regle === 'cycle' ? 0.3 : 0.3);
      const path = r.speed ? E.dette.path(c.ratio, tension, 0, years, { speed: r.speed, target: c.target }) : E.dette.path(c.ratio, tension, c.primary, years);
      return { ok, premium, tension, gap, path, ratio: path[years].b, converge: r.speed > tension };
    }
  };

  /* ================= tests ================= */
  E.tests = () => {
    const out = [], D = E.D, near = (a, b, e) => Math.abs(a - b) <= (e == null ? 1e-9 : e); const T = (n, got, want, e) => out.push({ n, ok: near(got, want, e), got, want });
    /* A */ T('A1', E.croissance(1000, .01, 35), 1416.60, .005); T('A2', E.croissance(1000, .02, 35), 1999.89, .005); T('A3', E.doublement(.01), 69.66, .005); T('A4', E.doublement(.02), 35.00, .005);
    /* B */ const s = D.solow, k0 = .64 * E.solow.kStar(s); T('B1', E.solow.kStar(s), 4); T('B2', E.solow.yStar(s), 2); T('B3', E.solow.cStar(s), 1.6); T('B4', k0, 2.56); T('B5', E.solow.dk(s, k0), .0621, .00005); T('B6', E.solow.gk(s, k0) * 100, 2.43, .005); T('B7', E.solow.gy(s, k0) * 100, 3.21, .005); const o = { ...s, saving: E.solow.golden(s) }; T('B8', E.solow.kStar(o), 25); T('B9', E.solow.cStar(o), 2.5);
    /* C */ const r = D.romer; T('C1', E.romer.path(r, 0)[0].g, .02); T('C2', E.romer.gStar(r), .01); T('C3', E.romer.aStarSimple(r), 200, 1e-6);
    /* D */ const l = D.salim; T('D1', E.chomage(l.laborForce, l.before) * 100, 5, 1e-6); T('D2', E.chomage(l.laborForce, l.after) * 100, 9.5, 1e-6);
    /* E, J */ const i = D.islm; T('E1', E.islm.multRate(i), 2.5); T('E2', E.islm.multMoney(i), 1.6667, .00005); T('E3', E.islm.multRate(i) * 100, 250, 1e-6); T('E4', E.islm.multMoney(i) * 100, 166.7, .05); T('J1', E.islm.dYdi(i), -25); T('J2', E.islm.dYdM(i), .6667, .00005);
    /* F */ T('F', E.sacrifice(10.4, 12.5, 3.9), 1.21, .005);
    /* G */ const c = D.climat; T('G1', E.climat.damage(c, 0), 1); T('G2', E.climat.damage(c, 1), .998, .0005); T('G3', E.climat.damageSlide(c, 1), 419, .5);
    /* H */ const h = D.ressource; T('H1', E.ressource.gy(h, .01, .0288), 0, 1e-12); T('H2', E.ressource.gy(h, .02, .0688), 0, 1e-12);
    /* I */ const S = Array.from({ length: 6 }, (_, t) => E.croissance(1, .02, t)), tr = E.tendance5(S.slice(0, 5)); T('I1', (S[5] - tr) / S[5] * 100, 5.7, .05); T('I2', (S[5] - tr) / tr * 100, 6.1, .05);
    /* K */ const a = D.oada, q = (x, e, pi, Y, n) => { const g = E.oada.equilibre(a, x, e); T('K' + n + 'π', g.pi, pi); T('K' + n + 'Y', g.Y, Y); }; q(110, 5, 5, 100, 1); q(110, 2, 3.5, 103, 2); q(110, 3.5, 4.25, 101.5, 3); q(110, 4.25, 4.625, 100.75, 4); q(104, 5, 3.5, 97, 5);
    /* L */ T('L1', E.barro.loss(0, 0, 4), 8); T('L2', E.barro.best(0, 4), 2); T('L3', E.barro.loss(2, 0, 4), 4); T('L4', E.barro.best(4, 4), 4); T('L5', E.barro.loss(4, 4, 4), 16);
    /* M */ const d = E.dette, b = D.dette; T('M1', d.soldePrimaire(190, 200), -10); T('M2', d.stock(800, .04, -10), 842); T('M3', d.suivant(.8, .02, -.01) - .8, .026); T('M4', d.stabilisant(.8, .02), .016); T('M5', d.suivant(.5, -.02, -.01), .5, 1e-12); T('M6', d.path(.9, -.02, -.01, 1000)[1000].b, .5, 1e-6); T('M7', d.suivant(.6, .02, .01), .602); T('M8', d.suivant(.4, .02, .01), .398); T('M9', d.stabilisant(.9, .02), .018); T('M10', (1 + .025 - .075) * 10, 9.5); T('M11', (d.suivantExact(.8, .04, .02, -.01) - .8) * 100, 2.57, .005); T('M12', .8 * d.tensionExacte(.04, .02) * 100, 1.57, .005); T('M13', d.regle(.5 + .10, .025, .075, .5) - .5, .095);
    /* jeux de données propres au jeu (chapitres 1 à 8) */
    const n = D.nations; T('1.1a', E.parTete(n.gdpLumina, n.popLumina), 45000); T('1.1b', E.auChange(E.parTete(n.gdpNox, n.popNox), n.exchange), 10000); T('1.1c', E.auChange(E.parTete(n.gdpNox, n.popNox), E.ppa(n.basketNox, n.basketLumina)), 20000);
    const m = D.malthus, M = E.malthus; T('2.1a', M.income(m, 100), 10); T('2.1b', M.income(m, 100, 1.2), 12); T('2.1c', M.growth(m, 12), .01); T('2.1d', M.popStar(m, 1.2), 144); T('2.1e', M.path(m, 100, 2000, 1.2)[2000].y, 10, 1e-6); T('2.5a', M.yStar({ ...m, preventive: .005 }), 11); T('2.5b', M.popStar({ ...m, preventive: .005 }, 1.2), 119.008, .001);
    const s3 = { ...s, saving: .3 }; T('3.2a', E.solow.kStar(s3), 9, 1e-9); T('3.2b', E.solow.cStar(s3), 2.1, 1e-9); T('3.4a', E.lucas.gH(D.lucas), .02, 1e-12); T('3.4b', E.etudes(D.leo).payback, 9.6); T('3.4c', E.lucas.gHreturns(.04, 4, .5) / E.lucas.gHreturns(.04, 1, .5), .5);
    const p = D.remede; T('4.3', E.coutMoyen(p.fixedCost, p.marginalCost, p.doses), 100); T('4.4', E.romer.gStar(D.romer2), .01); T('4.5a', E.ouverte.rAut(D.capitaux), .15); T('4.5b', E.ouverte.compteCourant(-30, .05, -200), -40); T('4.5c', E.ouverte.investissement(100, -40), 140);
    T('5.1a', E.ces(16, 4, 2), 36, 1e-9); T('5.1b', E.ces(25, 1, 2), 36, 1e-9); T('5.1c', E.ces(16, 4, .5), 3.2, 1e-9); T('5.3', E.actualise(100, .04, 50), 14.07, .005); T('5.5', E.clandestin(D.clandestin).together, 14);
    T('6.1', D.cycleNow - E.tendance5(D.cycle), -6); T('7.0', E.islm.solve(i, { target: 'rate' }).Y, 1000, 1e-6); T('7.0b', E.islm.solve(i).Y, 1000, 1e-6); T('7.6', E.taylor(D.taylor), 5.5);
    const w = D.travail; T('8.4a', E.travail.Nn(w), 900, 1e-9); T('8.4b', E.travail.un(w), .10, 1e-9); T('8.4c', E.travail.un({ ...w, realWage: 19.5 }), .0533, .0001); T('8.5', E.phillips(D.phillips), 3);
    T('9.4a', E.oada.equilibre(a, 104, 2, 96).pi, 3); T('9.4b', E.oada.equilibre(a, 104, 2, 96).Y, 98); T('9.4c', E.oada.piN(a, 104, 96), 4);
    const C7 = { ratio: .9, tension: .02, prime: 1, gap: -3, target: .6, primary: -.01 }, bon = { choc: 'anticipations', levier: 'ancrage', repart: 'fixes', long: 'credibilite', regle: 'cycle' }, S7 = E.synthese; T('10.7a', S7.simule(bon, C7).ok, 5); T('10.7b', S7.simule({ ...bon, regle: 'sans', levier: 'relance' }, C7).ok, 1); T('10.7c', S7.simule(bon, C7).ratio < .9 ? 1 : 0, 1); T('10.7d', S7.simule({ ...bon, regle: 'sans' }, C7).ratio > .9 ? 1 : 0, 1); T('10.7e', S7.simule({ choc: 'demande', levier: 'relance', repart: 'compense', long: 'climat', regle: 'stricte' }, C7).ok, 3);
    return out;
  };
  root.ECO = E; if (typeof module !== 'undefined') module.exports = E;
})(typeof window !== 'undefined' ? window : globalThis);
