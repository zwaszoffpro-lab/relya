/* EXAMENS ET CONCOURS : format + composition des épreuves blanches.
   Une section tire ses questions soit de générateurs (gens), soit des chapitres d'une matière (mat/niv),
   soit du pronostic calculé sur les annales (pronostic:true). */
REV.examens = [
  { id: 'eam', nom: 'Épreuve anticipée de maths (Première)', niveaux: ['1re'], type: 'Bac', duree: 120, calc: false, verifie: true,
    infos: ['Nouvelle épreuve : 1re session le 12 juin 2026. Durée 2 h, coefficient 2, SANS calculatrice.', 'Partie 1 (6 points) : QCM d\'automatismes, sans justification.', 'Partie 2 (14 points) : 2 à 3 exercices indépendants.', 'Trois sujets différents : avec spécialité maths, sans spécialité, voie technologique.'],
    sections: [
      { titre: 'Partie 1 — Automatismes (QCM)', pts: 6, n: 12, gens: ['calc_frac', 'puissances', 'pourcent', 'coef_dir', 'proba_simple', 'stats_moy', 'trigo', 'limite_qcm'].slice(0, 7) },
      { titre: 'Exercice 1 — Fonctions et dérivation', pts: 5, n: 4, gens: ['second_degre', 'derivee_poly', 'tangente', 'derivee_qcm'] },
      { titre: 'Exercice 2 — Suites', pts: 4, n: 3, gens: ['suite_arith', 'suite_geo'] },
      { titre: 'Exercice 3 — Probabilités', pts: 5, n: 3, gens: ['proba_cond', 'va_esperance'] },
    ], sources: [['education.gouv.fr – épreuve anticipée', 'https://www.education.gouv.fr/reussir-au-lycee/epreuve-anticipee-de-mathematiques-en-classe-de-premiere-450607']] },
  { id: 'bac_maths', nom: 'Bac — Spécialité mathématiques', niveaux: ['tle'], mat: 'maths', type: 'Bac', duree: 240, calc: true, verifie: true,
    infos: ['4 h, coefficient 16, calculatrice en mode examen.', 'Généralement 4 exercices indépendants (parfois un Vrai/Faux ou QCM multi-thèmes).', 'Le bac blanc ci-dessous est composé à partir des fréquences réelles observées dans les annales (onglet « Annales & pronostics »).'],
    sections: [{ pronostic: 'bac_maths', nq: 4 }], sources: [['APMEP – annales', 'https://www.apmep.fr/Annales-Terminale-Generale']] },
  { id: 'bac_pc', nom: 'Bac — Spécialité physique-chimie', niveaux: ['tle'], mat: 'pc', type: 'Bac', duree: 210, calc: true,
    infos: ['Épreuve écrite de 3 h 30 (+ épreuve pratique ECE), calculatrice en mode examen.', 'Généralement 3 exercices indépendants mêlant chimie et physique (barème variable selon les exercices).', 'Le bac blanc ci-dessous est composé à partir des fréquences réelles des sujets 2023-2026 (onglet « Annales & pronostics »).'],
    sections: [{ pronostic: 'bac_pc', nq: 5 }], sources: [['Labolycee – sujets et corrigés', 'https://labolycee.org/sujets']], verifie: true },
  { id: 'bac_svt', nom: 'Bac — Spécialité SVT', niveaux: ['tle'], mat: 'svt', type: 'Bac', duree: 210, calc: false,
    infos: ['3 h 30 : un exercice de restitution de connaissances et un exercice d\'analyse de documents (+ ECE).', 'Ici : entraînement aux connaissances ; l\'exercice sur documents se travaille avec le mode IA ou les annales.'],
    sections: [{ titre: 'Connaissances', pts: 20, n: 10, mat: 'svt', niv: 'tle' }] },
  { id: 'bac_ses', nom: 'Bac — Spécialité SES', niveaux: ['tle'], mat: 'ses', type: 'Bac', duree: 240, calc: true,
    infos: ['4 h : dissertation OU épreuve composée (mobilisation de connaissances, étude de document, raisonnement).'],
    sections: [{ titre: 'Mobilisation des connaissances', pts: 12, n: 8, mat: 'ses', niv: 'tle' }, { titre: 'Étude de document (calculs)', pts: 8, n: 4, gens: ['ses_calculs'] }] },
  { id: 'bac_nsi', nom: 'Bac — Spécialité NSI', niveaux: ['tle'], mat: 'nsi', type: 'Bac', duree: 210, calc: false,
    infos: ['Écrit de 3 h 30 (3 exercices) + épreuve pratique d\'1 h sur machine.'],
    sections: [{ titre: 'Structures de données et algorithmique', pts: 10, n: 6, gens: ['complexite_qcm', 'python_suite'] }, { titre: 'Cours', pts: 10, n: 6, mat: 'nsi', niv: 'tle' }] },
  { id: 'bac_philo', nom: 'Bac — Philosophie', niveaux: ['tle'], mat: 'philo', type: 'Bac', duree: 240, calc: false,
    infos: ['4 h : au choix une dissertation (2 sujets) ou une explication de texte.', 'Ici : QCM de connaissances (auteurs, notions). La rédaction se travaille avec le mode IA (correction de plan).'],
    sections: [{ titre: 'Notions et auteurs', pts: 20, n: 10, mat: 'philo', niv: 'tle' }] },
  { id: 'bac_fr', nom: 'Bac de français (Première)', niveaux: ['1re'], mat: 'francais', type: 'Bac', duree: 240, calc: false,
    infos: ['Écrit 4 h : commentaire OU dissertation sur une œuvre au programme.', 'Oral 20 min : explication linéaire + grammaire, puis présentation d\'une œuvre et entretien.'],
    sections: [{ titre: 'Outils d\'analyse et grammaire', pts: 20, n: 10, mat: 'francais', niv: '1re', avec: [['francais', '2nde']] }] },
  { id: 'geipi', nom: 'Concours Geipi Polytech (post-bac)', niveaux: ['tle'], type: 'Concours', duree: 180, calc: false, verifie: true,
    infos: ['Bac général : épreuve écrite de 3 h (session 2026 : mardi 28 avril).', 'QCM de mathématiques (1 h) + deux sujets scientifiques (2 h), SANS calculatrice depuis 2024.', 'Inscription sur Parcoursup ; bac techno (STI2D/STL) : dossier + entretien.', 'Vérifie toujours le règlement de l\'année sur geipi-polytech.org.'],
    sections: [
      { titre: 'QCM de mathématiques (1 h)', pts: 8, n: 12, gens: ['limite_qcm', 'derivee_qcm', 'ln_eq', 'suite_geo', 'binomiale', 'geo3d_scal', 'integrale_poly', 'second_degre', 'trigo'] },
      { titre: 'Sujet scientifique 1 — Maths', pts: 6, n: 5, gens: ['suite_rec', 'equa_diff', 'convexite', 'proba_cond'] },
      { titre: 'Sujet scientifique 2 — Physique-chimie', pts: 6, n: 5, gens: ['phys_meca', 'phys_elec', 'phys_ph', 'phys_ondes'] },
    ], sources: [['Règlement Geipi Polytech 2026 (bac général)', 'https://www.geipi-polytech.org/wp-content/uploads/2026/01/Reglement-Concours-GP-General-2026.pdf']] },
  { id: 'alpha', nom: 'Concours Puissance Alpha (post-bac)', niveaux: ['tle'], type: 'Concours', duree: 150, calc: false, negatif: true, verifie: true,
    infos: ['QCM à points NÉGATIFS, sans calculatrice.', 'Maths 1 h 30 : 8 exercices dont 4 obligatoires sur les fondamentaux (programme de 2nde-1re possible).', 'Sciences 1 h (selon la spécialité : PC, SVT, NSI ou SI) + anglais.', 'Écrits = 50 % de la note ; les maths ont le plus gros coefficient. Dates à vérifier sur puissance-alpha.fr.'],
    sections: [
      { titre: 'Maths — fondamentaux (2nde/1re)', pts: 8, n: 8, gens: ['calc_frac', 'second_degre', 'derivee_poly', 'suite_arith', 'suite_geo', 'produit_scalaire', 'proba_cond', 'pourcent'] },
      { titre: 'Maths — Terminale', pts: 6, n: 6, gens: ['limite_qcm', 'ln_eq', 'binomiale', 'integrale_poly', 'geo3d_plan', 'suite_rec'] },
      { titre: 'Sciences (physique-chimie)', pts: 6, n: 6, gens: ['phys_meca', 'phys_elec', 'phys_ph', 'phys_mole', 'phys_ondes'] },
    ], sources: [['Puissance Alpha', 'https://www.puissance-alpha.fr/']] },
  { id: 'cpge_ecrits', nom: 'Concours des grandes écoles (CCINP, Mines-Ponts, Centrale, X)', niveaux: ['cpge'], type: 'Concours', duree: 240, calc: false,
    infos: ['Épreuves écrites longues (3 à 4 h) de maths, physique, chimie, informatique, français, langues, puis oraux.', 'Les formats exacts varient selon la banque d\'épreuves : consulte la notice officielle de chaque concours.', 'Ici : entraînement rapide aux calculs-types qui reviennent dans les problèmes.'],
    sections: [{ titre: 'Mathématiques', pts: 10, n: 8, gens: ['dl_lim', 'serie_geo', 'matrices', 'ipp', 'equa_diff', 'binomiale'] }, { titre: 'Physique-chimie', pts: 10, n: 6, gens: ['phys_meca', 'phys_elec', 'phys_thermo', 'phys_ph'] }] },
  { id: 'partiel', nom: 'Partiel blanc (Licence / Master)', niveaux: ['L1', 'L2', 'L3', 'M1', 'M2'], type: 'Université', duree: 120, calc: true,
    infos: ['Composé à partir des chapitres de tes domaines d\'études.'], sections: [{ titre: 'Questions de cours et exercices', pts: 20, n: 12, domaines: true }] },
  { id: 'capes', nom: 'Concours enseignant (CAPES / CRPE) — maths', niveaux: ['L3', 'M1', 'M2'], type: 'Concours', duree: 180, calc: true,
    infos: ['Les concours de l\'enseignement ont été réformés (recrutement avancé à bac+3 à partir de 2026). Vérifie les modalités sur devenirenseignant.gouv.fr.', 'Entraînement ici : maîtrise des contenus mathématiques du lycée et de licence.'],
    sections: [{ titre: 'Contenus lycée', pts: 10, n: 8, gens: ['suite_rec', 'binomiale', 'integrale_poly', 'geo3d_plan', 'ln_eq', 'denombrement'] }, { titre: 'Contenus licence', pts: 10, n: 6, gens: ['matrices', 'dl_lim', 'serie_geo', 'ipp', 'stats_var'] }] },
];
REV.examensDuProfil = (p) => {
  if (!p) return REV.examens;
  return REV.examens.filter((e) => e.niveaux.includes(p.niveau) && (!e.mat || REV.matieresDuProfil(p).includes(e.mat)));
};
/* Certification d'anglais */
REV.examens.push(
  { id: 'toeic', nom: 'TOEIC Listening & Reading (anglais)', niveaux: ['tle', 'L1', 'L2', 'L3', 'M1', 'M2'], type: 'Certification', duree: 120, calc: false,
    infos: ['Environ 2 h : 100 questions de compréhension orale et 100 de compréhension écrite, score de 10 à 990.', 'Ici : entraînement grammaire et vocabulaire écrits (partie Reading). Vérifie le format sur le site officiel d\'ETS.'],
    sections: [{ titre: 'Grammaire', pts: 12, n: 10, mat: 'anglais', niv: 'tle' }, { titre: 'Verbes irréguliers', pts: 8, n: 8, gens: ['verbes_irr_en'] }] },
);
