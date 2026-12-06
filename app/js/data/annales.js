/* ANNALES : thèmes réels des exercices de sujets du bac (spécialité maths, Terminale).
   Source : sujets publiés par l'APMEP (fichiers LaTeX des sujets), lus le 05/12/2026.
   Classement des exercices par thème fait à la lecture des énoncés (vocabulaire ci-dessous).
   L'utilisateur peut ajouter ses propres sujets (pour n'importe quel examen) dans l'appli. */
REV.annales = {
  themes: {
    probas_cond: 'Probabilités conditionnelles', binomiale: 'Loi binomiale', va_somme_esperance: 'Sommes de v.a., espérance, concentration',
    denombrement: 'Dénombrement', suites: 'Suites', recurrence: 'Raisonnement par récurrence', python: 'Algorithme / Python',
    exp: 'Fonction exponentielle', ln: 'Logarithme', convexite: 'Convexité', limites_fonctions: 'Limites de fonctions',
    continuite_TVI: 'Continuité / TVI', integrales: 'Intégrales', equa_diff: 'Équations différentielles', trigo: 'Trigonométrie',
    geometrie_espace: 'Géométrie dans l\'espace', vrai_faux: 'Format Vrai/Faux', qcm: 'Format QCM',
  },
  /* générateurs d'exercices associés à chaque thème */
  gens: {
    probas_cond: ['proba_cond'], binomiale: ['binomiale'], va_somme_esperance: ['va_somme', 'va_esperance'], denombrement: ['denombrement'],
    suites: ['suite_rec', 'suite_geo'], recurrence: ['suite_rec'], python: ['python_suite'], exp: ['derivee_qcm', 'ln_eq'], ln: ['ln_eq', 'derivee_qcm'],
    convexite: ['convexite'], limites_fonctions: ['limite_qcm'], continuite_TVI: ['tvi_qcm'], integrales: ['integrale_poly'], equa_diff: ['equa_diff'],
    trigo: ['trigo'], geometrie_espace: ['geo3d_scal', 'geo3d_plan'], vrai_faux: [], qcm: [],
  },
  familles: {
    probas: { nom: 'Probabilités', themes: ['probas_cond', 'binomiale', 'va_somme_esperance', 'denombrement'] },
    geo: { nom: 'Géométrie dans l\'espace', themes: ['geometrie_espace'] },
    suites: { nom: 'Suites (+ Python)', themes: ['suites', 'recurrence', 'python'] },
    fonctions: { nom: 'Fonctions (exp, ln, intégrales, équa. diff.)', themes: ['exp', 'ln', 'convexite', 'limites_fonctions', 'continuite_TVI', 'integrales', 'equa_diff', 'trigo'] },
    multi: { nom: 'Vrai/Faux ou QCM multi-thèmes', themes: ['vrai_faux', 'qcm'] },
  },
  bacMaths: `2026;Amérique du Nord J1;probas_cond+binomiale+suites+va_somme_esperance;suites+recurrence+python+equa_diff;geometrie_espace;ln+convexite+limites_fonctions
2026;Métropole J1;probas_cond+va_somme_esperance;vrai_faux+geometrie_espace+denombrement;equa_diff+suites+recurrence+python;ln+limites_fonctions+convexite+continuite_TVI+integrales
2026;Asie J1;probas_cond+suites+python;vrai_faux+limites_fonctions+suites+binomiale+integrales+denombrement;geometrie_espace;trigo+continuite_TVI+limites_fonctions
2026;Centres étrangers J1;probas_cond+binomiale+va_somme_esperance;vrai_faux+equa_diff+trigo+suites+exp;geometrie_espace;ln+limites_fonctions+convexite+integrales+suites+python
2026;Polynésie J1;probas_cond+denombrement;vrai_faux+limites_fonctions+exp+convexite+integrales+equa_diff+python;ln+suites+recurrence+continuite_TVI;geometrie_espace
2026;Amérique du Nord J2;probas_cond+binomiale+va_somme_esperance;limites_fonctions+suites+recurrence+python;geometrie_espace;ln+limites_fonctions+continuite_TVI+integrales
2026;Asie J2;suites+recurrence+python+limites_fonctions;binomiale+limites_fonctions+continuite_TVI;geometrie_espace;vrai_faux+convexite+denombrement+probas_cond+equa_diff+trigo+exp
2026;Centres étrangers J2;geometrie_espace;probas_cond+binomiale+va_somme_esperance;ln+suites+recurrence+python+continuite_TVI;exp+equa_diff+limites_fonctions+integrales
2026;Polynésie J2;probas_cond+binomiale+va_somme_esperance;ln+suites+recurrence+python+continuite_TVI;geometrie_espace;vrai_faux+convexite+exp+denombrement+equa_diff+suites+integrales
2026;Métropole J2;geometrie_espace;suites+recurrence+python+exp+equa_diff;vrai_faux+probas_cond+binomiale+va_somme_esperance+denombrement;exp+limites_fonctions+integrales+continuite_TVI
2025;Amérique du Nord J1;probas_cond+binomiale+va_somme_esperance;suites+recurrence+python;vrai_faux+geometrie_espace;equa_diff+exp+limites_fonctions+integrales
2025;Asie J1;vrai_faux+geometrie_espace;probas_cond+binomiale+va_somme_esperance;suites+recurrence+python;exp+limites_fonctions+convexite+integrales
2025;Centres étrangers J1;probas_cond+binomiale+va_somme_esperance;qcm+geometrie_espace;ln+limites_fonctions+continuite_TVI+python;equa_diff+exp+limites_fonctions
2025;Polynésie J1;probas_cond+binomiale+va_somme_esperance;geometrie_espace;exp+integrales+suites+limites_fonctions+python;vrai_faux+equa_diff+denombrement+suites+geometrie_espace+convexite
2025;Métropole J1;probas_cond+binomiale+va_somme_esperance;ln+convexite+limites_fonctions+integrales;vrai_faux+geometrie_espace;suites+recurrence+python+equa_diff+exp
2025;Amérique du Nord J2;binomiale+va_somme_esperance;suites+recurrence+ln+python;vrai_faux+geometrie_espace;exp+trigo+convexite+integrales
2025;Asie J2;probas_cond+binomiale;suites+recurrence+python;geometrie_espace;exp+equa_diff+continuite_TVI+integrales
2025;Centres étrangers J2;suites+recurrence+python;exp+limites_fonctions+integrales;denombrement+binomiale+va_somme_esperance;geometrie_espace
2025;Métropole J2;probas_cond+binomiale+va_somme_esperance;geometrie_espace;vrai_faux+suites+recurrence+convexite+ln;equa_diff+exp+limites_fonctions+continuite_TVI+integrales
2025;Polynésie J2;probas_cond+suites+recurrence+python;ln+limites_fonctions+convexite;geometrie_espace;vrai_faux+denombrement+integrales+equa_diff+suites+exp
2024;Métropole J1;vrai_faux+exp+equa_diff+limites_fonctions+suites;probas_cond+binomiale+va_somme_esperance;geometrie_espace;ln+convexite+limites_fonctions+continuite_TVI+integrales
2024;Métropole J2;probas_cond+binomiale+va_somme_esperance;suites+recurrence+python+equa_diff+exp;ln+convexite+limites_fonctions+continuite_TVI;vrai_faux+geometrie_espace
2024;Polynésie J2;probas_cond+binomiale;qcm+equa_diff+integrales+ln+denombrement;suites+recurrence+ln+python;geometrie_espace
2024;Amérique du Nord J1;probas_cond+binomiale;geometrie_espace+qcm;ln+convexite+limites_fonctions+continuite_TVI;integrales+suites+python
2024;Amérique du Nord J2;probas_cond+binomiale;geometrie_espace;suites+recurrence+python+ln;ln+integrales
2024;Asie J1;exp+convexite+integrales;geometrie_espace;probas_cond+binomiale;vrai_faux+suites+python+integrales
2024;Asie J2;ln+convexite+suites+recurrence;probas_cond+suites+python;vrai_faux+suites+convexite+denombrement+equa_diff;geometrie_espace
2024;Centres étrangers J1;probas_cond;exp+suites+recurrence+python+ln;equa_diff+exp+trigo+integrales;geometrie_espace
2024;Centres étrangers J2;denombrement+va_somme_esperance;exp+limites_fonctions+convexite+continuite_TVI;geometrie_espace;suites+recurrence+python
2024;Polynésie J1;vrai_faux+geometrie_espace;equa_diff+exp+integrales;binomiale+probas_cond;suites+recurrence+python
2024;Polynésie septembre;probas_cond+binomiale+va_somme_esperance;vrai_faux+exp+limites_fonctions+equa_diff+integrales;suites+recurrence+python;geometrie_espace
2024;Métropole septembre J1;geometrie_espace;integrales+ln+continuite_TVI;vrai_faux+suites
2024;Amérique du Sud J1 (novembre);equa_diff+exp+continuite_TVI+python;probas_cond+binomiale;vrai_faux+suites+integrales+ln;geometrie_espace
2024;Amérique du Sud J2 (novembre);probas_cond+binomiale+python;vrai_faux+suites+equa_diff;exp+integrales+limites_fonctions;geometrie_espace
2025;Métropole septembre J1;equa_diff+exp+integrales;geometrie_espace;suites+recurrence+python+limites_fonctions;vrai_faux+denombrement+probas_cond+binomiale+va_somme_esperance
2025;Métropole septembre J2;probas_cond+binomiale+suites+recurrence;vrai_faux+denombrement+trigo+ln+equa_diff+convexite;ln+python;geometrie_espace
2025;Asie septembre J1;vrai_faux+exp+equa_diff+convexite+continuite_TVI+integrales;geometrie_espace;binomiale+va_somme_esperance;probas_cond+suites+recurrence
2025;Polynésie septembre J1;probas_cond+binomiale+va_somme_esperance;equa_diff+convexite+limites_fonctions;suites+recurrence+python+ln;vrai_faux+integrales+ln+denombrement+geometrie_espace
2026;Métropole septembre J1;probas_cond+binomiale+va_somme_esperance;suites+recurrence+python;vrai_faux+geometrie_espace;equa_diff+exp+continuite_TVI+integrales
2026;Métropole septembre J2 (date à vérifier);binomiale+probas_cond+suites+recurrence+python;exp+limites_fonctions+continuite_TVI+integrales;vrai_faux+equa_diff+integrales+trigo+ln+suites+binomiale;geometrie_espace
2026;Amérique du Sud J1 (novembre);probas_cond+binomiale+va_somme_esperance;geometrie_espace;qcm+convexite+denombrement+suites+python+equa_diff;ln+integrales+suites+recurrence+continuite_TVI
2026;Amérique du Sud J2 (novembre);denombrement+probas_cond+binomiale+va_somme_esperance;suites+recurrence+ln+python;exp+ln+limites_fonctions+integrales+convexite;qcm+geometrie_espace
2023;Métropole J1 (mars);qcm+probas_cond+binomiale;ln+limites_fonctions+continuite_TVI;suites+recurrence+python+exp;geometrie_espace
2023;Métropole septembre J1;qcm+exp+suites+python;geometrie_espace;probas_cond+binomiale;exp+ln+convexite+continuite_TVI+limites_fonctions`,
  liens: [
    ['APMEP – annales Terminale spécialité (sujets + corrigés)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Éduscol / education.gouv – épreuve anticipée de maths', 'https://www.education.gouv.fr/reussir-au-lycee/epreuve-anticipee-de-mathematiques-en-classe-de-premiere-450607'],
    ['Geipi Polytech – règlement et annales', 'https://www.geipi-polytech.org/'],
    ['Puissance Alpha – site officiel', 'https://www.puissance-alpha.fr/'],
  ],
};

/* ---------- Physique-chimie (spécialité, Terminale) ----------
   Source : pages « Épreuves » de labolycee.org (titre + notions de chaque exercice), lues le 05/12/2026.
   30 sujets de juin 2024-2026 ; Polynésie 2026 J2 écarté (titres seuls, thèmes non identifiables). */
REV.annales.pc = {
  themes: {
    acide_base: 'Acide-base, pH, pKa', titrage: 'Titrage / dosage / étalonnage', cinetique: 'Cinétique chimique', equilibre: 'Équilibre, quotient de réaction',
    oxydoreduction: 'Oxydoréduction, piles, électrolyse', chimie_orga: 'Chimie organique, synthèse', spectro: 'Spectroscopie (IR, RMN, absorbance)',
    mecanique: 'Mécanique (Newton, chute, projectile)', satellites: 'Satellites, Kepler, gravitation', fluides: 'Fluides (Archimède, pression, viscosité)',
    thermo: 'Thermodynamique, transferts thermiques', electricite: 'Électricité (condensateur, RC, capteurs)', ondes: 'Ondes (son, dB, diffraction, interférences, Doppler)',
    optique: 'Optique (lunette, lentilles)', photon: 'Photon, effet photoélectrique', nucleaire: 'Radioactivité, nucléaire', python: 'Programme Python',
  },
  gens: {
    acide_base: ['phys_ph'], titrage: ['phys_conc', 'titrage_eq'], cinetique: ['cinetique'], equilibre: ['quotient_reaction'], oxydoreduction: ['redox'],
    chimie_orga: ['orga_qcm', 'rendement'], spectro: ['beer_lambert', 'orga_qcm'], mecanique: ['phys_meca', 'projectile'], satellites: ['kepler'],
    fluides: ['archimede'], thermo: ['phys_thermo', 'flux_thermique'], electricite: ['phys_elec'], ondes: ['phys_ondes', 'decibels', 'diffraction', 'doppler'],
    optique: ['lunette'], photon: ['photon'], nucleaire: ['decroissance'], python: [],
  },
  familles: {
    solutions: { nom: 'Chimie des solutions (acide-base, titrage, redox)', themes: ['acide_base', 'titrage', 'equilibre', 'oxydoreduction'] },
    orga: { nom: 'Chimie organique, cinétique, spectro', themes: ['chimie_orga', 'cinetique', 'spectro'] },
    meca: { nom: 'Mécanique, satellites, fluides', themes: ['mecanique', 'satellites', 'fluides'] },
    ondes: { nom: 'Ondes, optique, photon', themes: ['ondes', 'optique', 'photon'] },
    energie: { nom: 'Énergie : thermo, électricité, nucléaire', themes: ['thermo', 'electricite', 'nucleaire'] },
  },
  data: `2026;Métropole J1;electricite;chimie_orga+cinetique+python;chimie_orga+titrage
2026;Métropole J2;cinetique;thermo;satellites
2026;Amérique du Nord J1;acide_base+titrage+chimie_orga;photon;mecanique
2026;Amérique du Nord J2;thermo;oxydoreduction;acide_base+titrage
2026;Asie J1;acide_base;satellites;ondes
2026;Asie J2;mecanique+electricite+ondes;nucleaire;titrage
2026;Centres étrangers J1;ondes+electricite;oxydoreduction;chimie_orga+spectro+titrage
2026;Centres étrangers J2;mecanique+nucleaire+photon;cinetique+equilibre;chimie_orga+equilibre
2026;Polynésie J1;chimie_orga+acide_base+spectro;nucleaire+photon;satellites
2025;Amérique du Nord J1;chimie_orga+spectro+acide_base;mecanique+python;fluides
2025;Amérique du Nord J2;acide_base+spectro+titrage;nucleaire;ondes+fluides
2025;Asie J1;thermo+fluides;acide_base+titrage;chimie_orga+spectro+equilibre
2025;Asie J2;acide_base+titrage+oxydoreduction;ondes+mecanique;electricite
2025;Métropole J1;acide_base+titrage+spectro+chimie_orga;nucleaire;mecanique+fluides
2025;Métropole J2;electricite+ondes;titrage+python;chimie_orga+cinetique+spectro+titrage
2025;Centres étrangers J1;chimie_orga+spectro+titrage;ondes+mecanique;satellites+nucleaire
2025;Centres étrangers J2;cinetique+titrage+chimie_orga+spectro;ondes+python;mecanique+fluides
2025;Polynésie J1;nucleaire+equilibre+spectro;mecanique+python;thermo
2025;Polynésie J2;satellites+ondes;acide_base;chimie_orga+spectro+titrage
2024;Amérique du Nord J1;satellites+ondes+python;oxydoreduction;chimie_orga
2024;Amérique du Nord J2;mecanique+ondes+python;oxydoreduction;acide_base+titrage
2024;Asie J1;acide_base+oxydoreduction+titrage+cinetique;optique;thermo
2024;Asie J2;ondes+optique;chimie_orga+spectro+titrage;spectro
2024;Centres étrangers J1;acide_base+titrage+spectro+oxydoreduction;ondes;mecanique
2024;Centres étrangers J2;acide_base+titrage+oxydoreduction;satellites;thermo
2024;Métropole J1;acide_base+chimie_orga;optique+ondes;mecanique
2024;Métropole J2;mecanique+ondes+python;chimie_orga+acide_base;oxydoreduction
2024;Polynésie J1;acide_base+titrage+spectro+cinetique+python;mecanique;optique
2024;Polynésie J2;cinetique+titrage;satellites;ondes
2023;Amérique du Nord J1;mecanique+electricite+python;spectro+titrage;acide_base
2023;Amérique du Nord J2;mecanique+thermo+ondes;chimie_orga+cinetique+titrage;spectro+acide_base
2023;Asie J1;satellites+optique+ondes;cinetique+titrage;equilibre+spectro
2023;Asie J2;acide_base+titrage+oxydoreduction+cinetique;mecanique;mecanique+electricite
2023;Métropole J1 (mars);satellites+optique+ondes;chimie_orga+spectro;acide_base+spectro
2023;Métropole J2 (mars);acide_base+titrage+spectro+oxydoreduction+cinetique;mecanique;electricite+python
2023;Polynésie J1;oxydoreduction+chimie_orga+titrage;ondes+electricite+mecanique;thermo+ondes
2023;Polynésie J2;acide_base+cinetique+spectro;electricite+ondes;mecanique+electricite
2023;Polynésie septembre;electricite+mecanique;equilibre+acide_base;titrage+acide_base
2023;Métropole septembre J1;optique+ondes;titrage;chimie_orga
2023;Métropole septembre J2;acide_base+titrage;satellites+optique+python;mecanique+electricite
2023;Centres étrangers J1;acide_base+titrage+spectro+cinetique;satellites;thermo
2023;Centres étrangers J2;mecanique+python;spectro+cinetique;chimie_orga+spectro+equilibre`,
};
REV.annales.liens.push(['Labolycee – sujets et corrigés de physique-chimie', 'https://labolycee.org/sujets']);

/* Bases intégrées (une par examen) */
REV.annales.bases = {
  bac_maths: { nom: 'Bac maths (spé)', source: 'APMEP', themes: REV.annales.themes, gens: REV.annales.gens, familles: REV.annales.familles, multi: ['vrai_faux', 'qcm'], nbExos: 4, data: REV.annales.bacMaths },
  bac_pc: { nom: 'Bac physique-chimie (spé)', source: 'labolycee', ...REV.annales.pc, multi: [], nbExos: 3 },
};

/* Liste des sujets (intégrés + ajoutés par l'utilisateur) pour un examen */
REV.annales.sujets = (examen = 'bac_maths') => {
  const B = REV.annales.bases[examen];
  const base = B ? B.data.trim().split('\n').map((l) => { const [annee, lieu, ...ex] = l.split(';'); return { annee, lieu, exos: ex.map((e) => e.split('+')), source: B.source }; }) : [];
  const perso = (REV.Store.d.annalesPerso || []).filter((s) => s.examen === examen && s.exos.length).map((s) => ({ ...s, source: 'perso' }));
  return [...base, ...perso];
};
/* famille d'un exercice : « multi » s'il commence par un format multi-thèmes (Vrai/Faux, QCM), sinon la famille qui a
   le plus de thèmes dans l'exercice (égalité → famille du 1er thème cité). Examens perso : 1er thème de l'exercice. */
REV.annales.famille = (exo, examen = 'bac_maths') => {
  const B = REV.annales.bases[examen]; if (!B) return exo[0];
  const F = B.familles;
  const famDe = (t) => Object.keys(F).find((f) => F[f].themes.includes(t)) || 'autre';
  if (B.multi.includes(exo[0])) return 'multi';
  const cpt = {}; exo.forEach((t) => { const f = famDe(t); if (f !== 'multi' && f !== 'autre') cpt[f] = (cpt[f] || 0) + 1; });
  const max = Math.max(...Object.values(cpt), 0); const f0 = famDe(exo[0]);
  return cpt[f0] === max ? f0 : Object.keys(cpt).find((f) => cpt[f] === max) || 'autre';
};
/* Statistiques : % de sujets où chaque thème apparaît, et % de sujets où chaque famille apparaît */
REV.annales.stats = (examen = 'bac_maths') => {
  const B = REV.annales.bases[examen];
  const sujets = REV.annales.sujets(examen); const n = sujets.length || 1;
  const parTheme = {}; const parFamille = {}; const coTheme = {};
  for (const s of sujets) {
    const vus = new Set(s.exos.flat());
    vus.forEach((t) => (parTheme[t] = (parTheme[t] || 0) + 1));
    const fams = new Set();
    if (B) {
      /* une famille « tombe » si l'un de ses thèmes apparaît dans le sujet (même au sein d'un Vrai/Faux) */
      Object.keys(B.familles).filter((f) => f !== 'multi' && B.familles[f].themes.some((t) => vus.has(t))).forEach((f) => fams.add(f));
      if (s.exos.some((e) => REV.annales.famille(e, examen) === 'multi')) fams.add('multi');
    } else s.exos.forEach((e) => fams.add(e[0]));
    fams.forEach((f) => (parFamille[f] = (parFamille[f] || 0) + 1));
    for (const e of s.exos) { const f = REV.annales.famille(e, examen); coTheme[f] ||= {}; e.forEach((t) => (coTheme[f][t] = (coTheme[f][t] || 0) + 1)); }
  }
  const pct = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round((100 * v) / n)]).sort((a, b) => b[1] - a[1]));
  return { n: sujets.length, theme: pct(parTheme), famille: pct(parFamille), coTheme, sujets };
};
/* Sujet « probable » : les familles d'exercices les plus fréquentes et, dans chacune, les thèmes qui y tombent le plus */
REV.annales.pronostic = (examen = 'bac_maths', nbExos) => {
  const B = REV.annales.bases[examen] || { familles: {}, multi: [], nbExos: 3 };
  const st = REV.annales.stats(examen);
  const fams = Object.entries(st.famille).filter(([f]) => f !== 'autre' && f !== 'multi').slice(0, nbExos || B.nbExos);
  return fams.map(([f, p]) => {
    const co = st.coTheme[f] || {}; const tot = Object.values(co).reduce((a, b) => a + b, 0) || 1;
    const themes = Object.entries(co).filter(([t]) => !B.multi.includes(t) && (!B.gens || (B.gens[t] || []).length)).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, v]) => ({ t, poids: v / tot }));
    return { famille: f, nom: (B.familles[f] || { nom: f }).nom, proba: p, themes };
  });
};
