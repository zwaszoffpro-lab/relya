/* SUPÉRIEUR : prépa, licence, master */
REV.chap('cpge_maths', 'cpge', [
  { t: 'Analyse : suites, séries, DL', g: ['dl_lim', 'serie_geo'], k: ['Développements limités usuels (eˣ, ln(1+x), sin, cos, (1+x)^α).', 'Séries numériques : comparaison, équivalents, règle de d\'Alembert, séries alternées.', 'Séries entières, rayon de convergence.'] },
  { t: 'Algèbre linéaire, réduction', g: ['matrices'], k: ['Espaces vectoriels, bases, dimension, rang (théorème du rang).', 'Valeurs propres, diagonalisation : polynôme caractéristique, sous-espaces propres.', 'Espaces euclidiens, matrices symétriques réelles diagonalisables en BON.'] },
  { t: 'Intégration, équations différentielles', g: ['ipp', 'equa_diff'], k: ['Intégrales généralisées, convergence dominée.', 'Équations linéaires d\'ordre 1 et 2, systèmes différentiels.'] },
  { t: 'Probabilités', g: ['binomiale', 'va_somme'], k: ['Variables discrètes, lois usuelles (géométrique, Poisson).', 'Espérance, variance, covariance, inégalités de Markov et Bienaymé-Tchebychev.'] },
]);
REV.chap('cpge_phys', 'cpge', [
  { t: 'Mécanique du point et du solide', g: ['phys_meca'], k: ['PFD, théorème du moment cinétique, énergie.', 'Oscillateurs harmonique et amorti.'] },
  { t: 'Électrocinétique et électromagnétisme', g: ['phys_elec'], k: ['Régimes transitoires, filtres du 1er et 2e ordre.', 'Équations de Maxwell, induction.'] },
  { t: 'Thermodynamique et chimie', g: ['phys_thermo', 'phys_ph'], k: ['Premier et second principe, machines thermiques, rendement de Carnot 1 − T_f/T_c.', 'Équilibres chimiques, cinétique, oxydoréduction.'] },
]);

REV.chap('sup_maths', 'L1', [
  { t: 'Analyse réelle : limites, continuité, dérivabilité', g: ['dl_lim', 'limite_qcm'], k: ['Définition ε-δ de la limite.', 'Théorèmes de Rolle et des accroissements finis.', 'Formules de Taylor, développements limités.'] },
  { t: 'Intégration', g: ['ipp', 'integrale_poly'], k: ['Intégrale de Riemann, primitives, IPP, changement de variable.'] },
  { t: 'Algèbre linéaire', g: ['matrices'], k: ['Systèmes linéaires, pivot de Gauss.', 'Espaces vectoriels, applications linéaires, matrices, déterminant.'] },
  { t: 'Logique, ensembles, arithmétique', k: ['Quantificateurs, raisonnement par contraposée, absurde, récurrence.', 'Injection, surjection, bijection.'] },
]);
REV.chap('sup_maths', 'L2', [
  { t: 'Séries numériques et séries entières', g: ['serie_geo'], k: ['Critères de convergence, convergence absolue.', 'Rayon de convergence, développements en série entière.'] },
  { t: 'Réduction des endomorphismes', g: ['matrices'], k: ['Diagonalisation, trigonalisation, Cayley-Hamilton.'] },
  { t: 'Probabilités et statistiques', g: ['stats_var', 'binomiale'], k: ['Variables aléatoires à densité, loi normale, théorème central limite.'] },
]);
REV.chap('sup_maths', 'L3', [
  { t: 'Topologie et calcul différentiel', k: ['Espaces métriques, compacité, complétude.', 'Différentielle, jacobienne, extrema.'] },
  { t: 'Intégration de Lebesgue et probabilités', k: ['Mesure, convergence monotone et dominée, Fubini.', 'Espérance conditionnelle (introduction).'] },
]);
REV.chap('sup_maths', 'M1', [
  { t: 'Analyse fonctionnelle', k: ['Espaces de Banach et de Hilbert, Hahn-Banach, projection orthogonale.'] },
  { t: 'Probabilités avancées', k: ['Martingales, convergences (p.s., Lᵖ, en loi).'] },
  { t: 'Préparation CAPES / agrégation', k: ['Leçons d\'oral, plan, développements ; épreuves écrites.'] },
]);
REV.chap('sup_maths', 'M2', [{ t: 'Spécialisation et recherche', k: ['Mémoire, lecture d\'articles, présentation en séminaire.'] }]);

REV.chap('sup_phys', 'L1', [{ t: 'Mécanique newtonienne', g: ['phys_meca'], k: ['Cinématique, PFD, énergie, référentiels.'] }, { t: 'Électricité et optique géométrique', g: ['phys_elec'], k: ['Circuits RC/RL/RLC, lentilles.'] }]);
REV.chap('sup_phys', 'L2', [{ t: 'Thermodynamique et ondes', g: ['phys_thermo', 'phys_ondes'], k: ['Principes, entropie ; équation de d\'Alembert.'] }, { t: 'Électromagnétisme', k: ['Maxwell, ondes électromagnétiques.'] }]);
REV.chap('sup_phys', 'L3', [{ t: 'Mécanique quantique', k: ['Équation de Schrödinger, puits de potentiel, effet tunnel.'] }, { t: 'Physique statistique', k: ['Distribution de Boltzmann, fonction de partition.'] }]);
REV.chap('sup_phys', 'M1', [{ t: 'Physique avancée', k: ['Physique du solide, relativité, physique nucléaire.'] }]);
REV.chap('sup_phys', 'M2', [{ t: 'Spécialisation et stage', k: ['Stage de recherche, mémoire, soutenance.'] }]);

REV.chap('sup_info', 'cpge', [{ t: 'Informatique (prépa)', g: ['complexite_qcm', 'python_suite'], k: ['Python, complexité, récursivité, graphes (Dijkstra), SQL, programmation dynamique.'] }]);
REV.chap('sup_info', 'L1', [{ t: 'Algorithmique et programmation', g: ['complexite_qcm', 'binaire'], k: ['Variables, boucles, fonctions, tableaux ; complexité.'] }, { t: 'Architecture des ordinateurs', g: ['binaire'], k: ['Logique booléenne, portes, représentation des nombres.'] }]);
REV.chap('sup_info', 'L2', [{ t: 'Structures de données et POO', g: ['complexite_qcm'], k: ['Listes, piles, files, arbres, tables de hachage ; Java/C++ objet.'] }, { t: 'Bases de données', k: ['Modèle relationnel, SQL, normalisation (1NF, 2NF, 3NF).'] }]);
REV.chap('sup_info', 'L3', [{ t: 'Systèmes, réseaux, compilation', k: ['Processus, threads, mémoire virtuelle ; modèle OSI ; analyse lexicale/syntaxique.'] }, { t: 'Algorithmique des graphes', k: ['BFS, DFS, Dijkstra, Bellman-Ford, arbres couvrants (Kruskal, Prim).'] }]);
REV.chap('sup_info', 'M1', [{ t: 'Apprentissage automatique', g: ['stats_var'], k: ['Régression, classification, sur-apprentissage, validation croisée, réseaux de neurones.'] }, { t: 'Génie logiciel et sécurité', k: ['Tests, intégration continue, cryptographie.'] }]);
REV.chap('sup_info', 'M2', [{ t: 'Spécialisation (IA, sécurité, data…)', k: ['Projet de fin d\'études, stage, veille scientifique.'] }]);

REV.chap('sup_eco', 'L1', [
  { t: 'Microéconomie', g: ['ses_calculs'], k: ['Choix du consommateur : utilité, contrainte budgétaire, TMS = rapport des prix.', 'Producteur : coût marginal, équilibre en CPP (p = Cm).'] },
  { t: 'Macroéconomie', k: ['Comptabilité nationale, multiplicateur keynésien k = 1/(1 − c).', 'Modèle IS-LM (introduction).'] },
  { t: 'Comptabilité et maths financières', g: ['finance', 'stats_var'], k: ['Bilan (actif = passif), compte de résultat.', 'Intérêts simples et composés, actualisation.'] },
]);
REV.chap('sup_eco', 'L2', [{ t: 'Macroéconomie ouverte, monnaie', k: ['IS-LM-BP, Mundell-Fleming, politique monétaire.'] }, { t: 'Statistiques et probabilités', g: ['stats_var'], k: ['Estimation, intervalles de confiance, tests.'] }]);
REV.chap('sup_eco', 'L3', [{ t: 'Économétrie', g: ['stats_var'], k: ['MCO, hypothèses, R², tests de Student et Fisher.'] }, { t: 'Finance d\'entreprise et marketing', g: ['finance'], k: ['VAN, TRI, coût du capital ; mix marketing.'] }]);
REV.chap('sup_eco', 'M1', [{ t: 'Économie approfondie / management', g: ['finance'], k: ['Théorie des jeux, économie industrielle, stratégie, contrôle de gestion.'] }]);
REV.chap('sup_eco', 'M2', [{ t: 'Spécialisation, mémoire, stage', k: ['Mémoire de recherche ou professionnel.'] }]);

REV.chap('sup_droit', 'L1', [
  { t: 'Droit constitutionnel', k: ['Constitution de 1958 : président, gouvernement, Parlement.', 'Contrôle de constitutionnalité, QPC (2008).'], q: [['La QPC a été introduite par la révision constitutionnelle de :', ['2008', '1958', '1974', '2000'], 0, 'Entrée en vigueur en 2010.']] },
  { t: 'Introduction au droit, droit civil des personnes et de la famille', k: ['Sources du droit, hiérarchie des normes (Kelsen).', 'Personnalité juridique, capacité, filiation.'] },
]);
REV.chap('sup_droit', 'L2', [{ t: 'Droit des obligations', k: ['Contrat : formation (consentement, capacité, contenu licite et certain), effets, inexécution.', 'Responsabilité civile : faute, dommage, lien de causalité (art. 1240 C. civ.).'] }, { t: 'Droit administratif', k: ['Service public, police administrative, contentieux, responsabilité de l\'administration.'] }]);
REV.chap('sup_droit', 'L3', [{ t: 'Droit pénal, droit des affaires', k: ['Élément légal, matériel, moral de l\'infraction ; sociétés commerciales.'] }]);
REV.chap('sup_droit', 'M1', [{ t: 'Spécialisation et préparation CRFPA', k: ['Note de synthèse, cas pratiques, grand oral.'] }]);
REV.chap('sup_droit', 'M2', [{ t: 'Spécialisation, mémoire', k: ['Recherche juridique, stage.'] }]);

REV.chap('sup_bio', 'L1', [{ t: 'Biologie cellulaire et biochimie', k: ['Membranes, organites, ADN ; acides aminés, protéines, enzymes (Michaelis-Menten).'] }]);
REV.chap('sup_bio', 'L2', [{ t: 'Génétique et physiologie', k: ['Génétique mendélienne et moléculaire ; physiologie animale et végétale.'] }]);
REV.chap('sup_bio', 'L3', [{ t: 'Biologie moléculaire, écologie', k: ['PCR, séquençage, régulation de l\'expression ; dynamique des populations.'] }]);
REV.chap('sup_bio', 'M1', [{ t: 'Biologie approfondie', k: ['Immunologie, neurosciences, bio-informatique.'] }]);
REV.chap('sup_bio', 'M2', [{ t: 'Spécialisation et stage', k: ['Stage de recherche, mémoire.'] }]);

for (const niv of ['L1', 'L2', 'L3', 'M1', 'M2']) REV.chap('sup_methodo', niv, [
  { t: 'Méthodo : prise de notes, partiels, oraux', k: ['Fiches synthétiques après chaque CM, révision espacée (J+1, J+7, J+30).', 'Partiels : lire tout le sujet, gérer le temps, rédiger proprement.', 'Oraux : structure claire, support visuel sobre, anticiper les questions.'] },
  ...(niv.startsWith('M') ? [{ t: 'Mémoire et soutenance', k: ['Problématique, état de l\'art, méthodologie, résultats, discussion.', 'Normes bibliographiques (APA, ISO 690), éviter le plagiat.', 'Soutenance : 15-20 min de présentation puis questions.'] }] : []),
  { t: 'Anglais académique', k: ['Lire un article scientifique (abstract, method, results).', 'Certifications : TOEIC, IELTS, TOEFL.'], q: ANG_GRAM.slice(0, 5) },
]);
