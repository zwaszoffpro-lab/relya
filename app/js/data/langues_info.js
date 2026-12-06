/* LANGUES ET INFORMATIQUE */
const ANG_GRAM = [
  ['She ___ in Paris since 2019.', ['has lived', 'lives', 'lived', 'is living'], 0, 'Present perfect avec « since » (action commencée dans le passé qui dure).'],
  ['If I ___ rich, I would travel.', ['were', 'am', 'will be', 'had been'], 0, 'Conditionnel 2e type : if + prétérit (were) + would.'],
  ['The letter ___ by Tom yesterday.', ['was written', 'has been written', 'wrote', 'is written'], 0, 'Passif au prétérit (marqueur « yesterday »).'],
  ['I ___ TV when the phone rang.', ['was watching', 'watched', 'have watched', 'watch'], 0, 'Be + -ing au passé : action en cours interrompue.'],
  ['You ___ smoke here, it\'s forbidden.', ['mustn\'t', 'don\'t have to', 'needn\'t', 'shouldn\'t have'], 0, 'Mustn\'t = interdiction ; don\'t have to = absence d\'obligation.'],
  ['He said he ___ tired.', ['was', 'is', 'will be', 'has been'], 0, 'Discours indirect : concordance des temps.'],
  ['This is the man ___ car was stolen.', ['whose', 'who', 'which', 'whom'], 0, 'Relatif possessif.'],
  ['I\'m looking forward to ___ you.', ['seeing', 'see', 'saw', 'have seen'], 0, '« to » est ici une préposition : + V-ing.'],
];
REV.chap('anglais', '2nde', [
  { t: 'Grammaire : temps et aspects', k: ['Présent simple (habitude) / be + -ing (action en cours).', 'Prétérit (action passée datée) / present perfect (lien avec le présent).', 'Futur : will, be going to, présent progressif pour un projet.'], q: ANG_GRAM.slice(0, 4) },
  { t: 'Vocabulaire et axes : l\'art de vivre ensemble', k: ['Axes du programme : vivre entre générations, le village/le quartier/la ville, représentation de soi, sauver la planète, le passé dans le présent, les univers professionnels.', 'Connecteurs : however, moreover, therefore, whereas, although.'] },
]);
REV.chap('anglais', '1re', [{ t: 'Grammaire : modaux, passif, conditionnel', k: ['Modaux : can/could, may/might, must/have to, should.', 'Passif : be + participe passé.', 'Conditionnels : if + présent → will ; if + prétérit → would ; if + past perfect → would have.'], q: ANG_GRAM.slice(1, 6) }]);
REV.chap('anglais', 'tle', [
  { t: 'Grammaire avancée et expression écrite', k: ['Discours indirect, relatives (who, which, whose, whom), gérondif/infinitif.', 'Essai argumenté : introduction avec problématique, 2-3 paragraphes, conclusion.', 'Évaluation : niveau visé B2 en LVA.'], q: ANG_GRAM },
  { t: 'Compréhension écrite et orale', k: ['Repérer : qui, quoi, où, quand, pourquoi ; ton et point de vue.', 'Compte rendu en français ou en anglais selon la consigne.'] },
]);
REV.chap('llcer', '1re', [{ t: 'Imaginaires et rencontres', k: ['Œuvres anglophones, littérature, presse, cinéma ; analyse en anglais.'] }]);
REV.chap('llcer', 'tle', [{ t: 'Arts et débats d\'idées, expression et construction de soi', k: ['Thématiques : « Arts et débats d\'idées », « Expression et construction de soi », « Voyages, territoires, frontières ».', 'Épreuve écrite : synthèse de documents + traduction ou production écrite.'] }]);
const ESP_GRAM = [
  ['Yo ___ estudiante.', ['soy', 'estoy', 'es', 'está'], 0, 'Ser : identité, profession.'],
  ['La puerta ___ abierta.', ['está', 'es', 'son', 'estás'], 0, 'Estar : état résultant d\'une action.'],
  ['Quiero que tú ___ conmigo.', ['vengas', 'vienes', 'vendrás', 'venir'], 0, 'Querer que + subjonctif.'],
  ['Ayer ___ al cine.', ['fui', 'iba', 'he ido', 'voy'], 0, 'Passé simple (pretérito indefinido) avec « ayer ».'],
];
REV.chap('espagnol', '2nde', [{ t: 'Ser / estar, présent, gustar', k: ['Ser : essence, identité ; estar : état, lieu.', 'Gustar : me gusta + singulier / me gustan + pluriel.'], q: ESP_GRAM.slice(0, 2) }]);
REV.chap('espagnol', '1re', [{ t: 'Passé simple, imparfait, subjonctif présent', k: ['Indefinido : action ponctuelle achevée ; imperfecto : description, habitude.', 'Subjonctif après verbes de volonté, ordre, souhait.'], q: ESP_GRAM }]);
REV.chap('espagnol', 'tle', [{ t: 'Concordance des temps et expression', k: ['Si + subjonctif imparfait + conditionnel : Si tuviera dinero, viajaría.', 'Axes culturels : identités, espace privé/public, art et pouvoir, citoyenneté…'], q: ESP_GRAM }]);

REV.chap('nsi', '1re', [
  { t: 'Représentation des données', g: ['binaire'], k: ['Binaire, hexadécimal, entiers relatifs en complément à 2.', 'Flottants (approximations : 0.1 + 0.2 ≠ 0.3), booléens, ASCII/Unicode.'],
    q: [['En complément à 2 sur 8 bits, −1 s\'écrit :', ['11111111', '10000001', '00000001', '01111111'], 0, '256 − 1 = 255.'], ['0.1 + 0.2 == 0.3 en Python renvoie :', ['False', 'True', 'une erreur', 'None'], 0, 'Erreurs d\'arrondi des flottants.']] },
  { t: 'Programmation Python', g: ['python_suite'], k: ['Listes, tuples, dictionnaires ; compréhension de listes.', 'Fonctions, spécification, assertions, tests.'],
    q: [['[x*x for x in range(4)] vaut :', ['[0, 1, 4, 9]', '[1, 4, 9, 16]', '[0, 1, 2, 3]', '[0, 2, 4, 6]'], 0, 'range(4) = 0, 1, 2, 3.'], ['d = {"a": 1}; d["b"] = 2; len(d) = ?', ['2', '1', '3', 'erreur'], 0, 'On a ajouté une clé.']] },
  { t: 'Algorithmique : tris, recherche, glouton, kNN', g: ['complexite_qcm'], k: ['Tri par sélection et par insertion : O(n²).', 'Recherche dichotomique : O(log n), tableau trié.', 'Algorithmes gloutons (rendu de monnaie), k plus proches voisins.'] },
  { t: 'Web, réseaux, architecture', k: ['HTML/CSS/JS, requêtes GET/POST, formulaires.', 'Modèle de Von Neumann, système d\'exploitation, commandes Linux.', 'Protocole TCP/IP, bit alterné.'] },
]);
REV.chap('nsi', 'tle', [
  { t: 'Structures de données', g: ['complexite_qcm'], k: ['Pile (LIFO), file (FIFO), listes chaînées.', 'Arbres binaires : taille, hauteur, parcours préfixe/infixe/suffixe/largeur.', 'Arbre binaire de recherche : recherche en O(h).', 'Graphes : listes d\'adjacence, parcours en profondeur (pile) et en largeur (file).'] },
  { t: 'Programmation : récursivité, POO, paradigmes', k: ['Récursivité : cas de base + appel récursif.', 'POO : classe, attributs, méthodes, __init__.', 'Diviser pour régner (tri fusion), programmation dynamique.'],
    q: [['def f(n): return 1 if n == 0 else n * f(n-1). f(4) = ?', ['24', '10', '4', '16'], 0, 'Factorielle.']] },
  { t: 'Bases de données (SQL)', k: ['Modèle relationnel : relations, attributs, clé primaire, clé étrangère.', 'SELECT … FROM … WHERE … ; JOIN … ON ; ORDER BY ; INSERT, UPDATE, DELETE.'],
    q: [['Pour trier le résultat d\'une requête SQL :', ['ORDER BY', 'SORT BY', 'GROUP BY', 'WHERE'], 0, 'ORDER BY colonne [ASC|DESC].']] },
  { t: 'Architecture, OS, réseaux, sécurité', k: ['Processus, ordonnancement, interblocage.', 'Routage : protocoles RIP (nombre de sauts) et OSPF (coût).', 'Chiffrement symétrique / asymétrique, HTTPS.'] },
]);
