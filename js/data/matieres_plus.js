/* MATIÈRES SUPPLÉMENTAIRES : langues vivantes B, langues anciennes, arts, musique, et domaines du supérieur
   (santé PASS/LAS, psychologie, lettres, STAPS). Choix de la LVB et des options dans le profil. */
Object.assign(REV.matieres, {
  allemand: { nom: 'Allemand', ab: 'De', c: '#8a6d1d' },
  italien: { nom: 'Italien', ab: 'It', c: '#2f7d4f' },
  latin: { nom: 'Latin (LCA)', ab: 'La', c: '#7b4a2e' },
  grec: { nom: 'Grec ancien (LCA)', ab: 'Gr', c: '#2d5f8a' },
  arts: { nom: 'Arts plastiques', ab: 'Ap', c: '#a23a6a' },
  musique: { nom: 'Musique', ab: 'Mu', c: '#5a4bb0' },
  sup_sante: { nom: 'Santé (PASS / LAS)', ab: 'Sa', c: '#b03a3a' },
  sup_psycho: { nom: 'Psychologie', ab: 'Ps', c: '#6a4fa0' },
  sup_lettres: { nom: 'Lettres', ab: 'Le', c: '#9a3b5c' },
  sup_staps: { nom: 'STAPS', ab: 'St', c: '#2f7d4f' },
});
REV.choix.lvb = { label: 'Langue vivante B', liste: ['espagnol', 'allemand', 'italien'] };
REV.choix.facultatives = { label: 'Options (facultatif)', liste: ['latin', 'grec', 'arts', 'musique'] };
REV.choix.sup.liste.push('sup_sante', 'sup_psycho', 'sup_lettres', 'sup_staps');
/* le profil choisit la LVB et les options ; on remplace « espagnol » du tronc commun par la LVB choisie */
const _mdp = REV.matieresDuProfil;
REV.matieresDuProfil = (p) => {
  let l = _mdp(p); if (!p) return l;
  if (['2nde', '1re', 'tle'].includes(p.niveau)) {
    if (p.lvb && p.lvb !== 'espagnol') l = l.map((m) => (m === 'espagnol' ? p.lvb : m));
    l.push(...(p.facultatives || []));
  }
  return [...new Set(l)];
};

const C = REV.chap, Nn = REV.notions;
/* ----- Allemand ----- */
C('allemand', '2nde', [{ t: 'Bases : cas, articles, verbe en 2e position', k: ['Quatre cas : nominatif (sujet), accusatif (COD), datif (COI), génitif (complément du nom).', 'Le verbe conjugué est en 2e position dans la phrase déclarative.', 'Genres : der (masculin), die (féminin), das (neutre).'],
  q: [['Ich ___ Schüler.', ['bin', 'ist', 'bist', 'sind'], 0, 'sein : ich bin, du bist, er ist.'], ['Article défini neutre :', ['das', 'der', 'die', 'den'], 0, 'das Kind, das Haus.'], ['Le COD se met à l\'… ', ['accusatif', 'datif', 'génitif', 'nominatif'], 0, 'Ich sehe den Mann.']] }]);
C('allemand', '1re', [{ t: 'Subordonnées et prétérit', k: ['Dans la subordonnée (dass, weil, wenn…), le verbe conjugué est rejeté à la fin.', 'Prétérit des verbes faibles : radical + -te (ich machte) ; forts : changement de voyelle (ich ging).', 'Parfait : haben/sein + participe II (ich habe gemacht, ich bin gegangen).'],
  q: [['Ich bleibe zu Hause, weil ich krank ___.', ['bin', 'sein', 'ist', 'war bin'], 0, 'weil rejette le verbe en fin de proposition.'], ['Participe II de « gehen » :', ['gegangen', 'gegeht', 'ging', 'gangen'], 0, 'Verbe fort, auxiliaire sein.']] }]);
C('allemand', 'tle', [{ t: 'Subjonctif II et passif', k: ['Subjonctif II : würde + infinitif, ou formes propres (wäre, hätte, könnte).', 'Passif : werden + participe II (das Haus wird gebaut).', 'Axes culturels communs aux LV : identités, espace public, art et pouvoir, citoyenneté…'] }]);
/* ----- Italien ----- */
C('italien', '2nde', [{ t: 'Bases : articles, essere / avere, présent', k: ['Articles : il, lo (devant s+consonne, z, gn…), l\', la, i, gli, le.', 'essere : sono, sei, è, siamo, siete, sono ; avere : ho, hai, ha, abbiamo, avete, hanno.', 'Présent régulier : -are (parlo), -ere (credo), -ire (dormo / finisco).'],
  q: [['Io ___ italiano.', ['sono', 'ho', 'è', 'sei'], 0, 'essere : io sono.'], ['Article devant « studente » :', ['lo', 'il', 'la', 'l\''], 0, 's + consonne → lo studente.']] }]);
C('italien', '1re', [{ t: 'Passé composé, imparfait, futur', k: ['Passato prossimo : essere/avere + participe (sono andato, ho mangiato).', 'Imperfetto : description, habitude (parlavo, credevo, dormivo).', 'Futuro : parlerò, crederò, dormirò.'] }]);
C('italien', 'tle', [{ t: 'Subjonctif et concordance', k: ['Congiuntivo après penso che, credo che, bisogna che.', 'Periodo ipotetico : se + congiuntivo imperfetto, condizionale (se avessi tempo, viaggerei).'] }]);
/* ----- Langues anciennes ----- */
C('latin', '2nde', [{ t: 'Déclinaisons et cas', k: ['Six cas : nominatif, vocatif, accusatif, génitif, datif, ablatif.', '1re déclinaison : rosa, rosae (féminin surtout) ; 2e : dominus, domini / templum, templi.', 'L\'ordre des mots est libre : c\'est la terminaison qui donne la fonction.'],
  q: [['Le cas du sujet en latin est le :', ['nominatif', 'accusatif', 'génitif', 'ablatif'], 0, 'Nominatif = sujet et attribut du sujet.'], ['« rosam » est à l\'…', ['accusatif singulier', 'ablatif singulier', 'génitif pluriel', 'nominatif singulier'], 0, 'rosa, rosae : accusatif rosam.']] }]);
C('latin', '1re', [{ t: 'Verbes et propositions', k: ['Quatre conjugaisons + mixte ; esse (sum, es, est, sumus, estis, sunt).', 'Proposition infinitive : sujet à l\'accusatif + infinitif après un verbe de parole ou de pensée.', 'Ablatif absolu : participe + nom à l\'ablatif, équivaut à une subordonnée circonstancielle.'] }]);
C('latin', 'tle', [{ t: 'Textes et civilisation', k: ['Auteurs : Cicéron, Virgile, Ovide, Sénèque, Tacite.', 'Thèmes : l\'homme et le divin, la cité, le pouvoir, l\'amour, la mort.'] }]);
C('grec', '2nde', [{ t: 'Alphabet et déclinaisons', k: ['24 lettres : α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ/ς τ υ φ χ ψ ω.', 'Cinq cas : nominatif, vocatif, accusatif, génitif, datif.', 'Article : ὁ, ἡ, τό.'],
  q: [['La lettre « φ » se transcrit :', ['ph', 'f', 'ps', 'th'], 0, 'φιλοσοφία → philosophia.'], ['Nombre de lettres de l\'alphabet grec :', ['24', '26', '22', '28'], 0, 'De alpha à oméga.']] }]);
C('grec', '1re', [{ t: 'Verbes et syntaxe', k: ['Verbe λύω (délier) : modèle de conjugaison.', 'Aoriste : temps de l\'action ponctuelle.'] }]);
C('grec', 'tle', [{ t: 'Textes et civilisation', k: ['Auteurs : Homère, Sophocle, Platon, Hérodote, Thucydide.', 'Thèmes : la cité, le héros, le théâtre, la philosophie.'] }]);
/* ----- Arts, musique ----- */
C('arts', '1re', [{ t: 'La représentation et l\'œuvre', k: ['Représentation, figuration, abstraction.', 'Matérialité de l\'œuvre : support, médium, geste, outil.', 'Présentation de l\'œuvre : espace, lieu, dispositif, spectateur.'] }]);
C('arts', 'tle', [{ t: 'Pratique et culture artistiques', k: ['Projet artistique : intention, démarche, réalisation, présentation orale.', 'Repères : Renaissance, impressionnisme, cubisme, ready-made (Duchamp), art contemporain.'] }]);
C('musique', '1re', [{ t: 'Écoute et culture musicale', k: ['Paramètres du son : hauteur, durée, intensité, timbre.', 'Formes : sonate, fugue, rondo, thème et variations, couplet-refrain.', 'Périodes : baroque, classique, romantique, XXe siècle, musiques actuelles.'] }]);
/* ----- Santé : PASS / LAS ----- */
C('sup_sante', 'L1', [
  { t: 'Chimie générale et organique (santé)', g: ['phys_mole', 'phys_ph'], k: ['Atomistique, liaisons, géométrie VSEPR.', 'Acides-bases, pH, tampons ; oxydoréduction.', 'Chimie organique : nomenclature, isomérie, stéréochimie (R/S, Z/E), mécanismes SN1/SN2.'] },
  { t: 'Biochimie', k: ['Acides aminés, protéines, enzymes (Michaelis-Menten).', 'Glucides, lipides, métabolisme énergétique (glycolyse, cycle de Krebs, chaîne respiratoire).'] },
  { t: 'Biologie cellulaire et histologie', k: ['Membrane, organites, cytosquelette, cycle cellulaire.', 'Tissus : épithélial, conjonctif, musculaire, nerveux.', 'Embryologie : fécondation, gastrulation, neurulation.'] },
  { t: 'Physiologie et anatomie', k: ['Physiologie cardiaque, respiratoire, rénale.', 'Anatomie générale : appareils locomoteur, cardiovasculaire, digestif.'] },
  { t: 'Biophysique et biostatistiques', g: ['stats_var', 'binomiale'], k: ['Optique, radioactivité, imagerie médicale, fluides et pressions.', 'Tests statistiques, intervalles de confiance, sensibilité, spécificité, valeurs prédictives.'] },
  { t: 'Sciences humaines et sociales (SSH)', k: ['Éthique médicale, santé publique, épidémiologie, histoire de la médecine.'] },
]);
Nn('sup_sante', 'L1', 'Chimie générale', [
  ['Carbone asymétrique', 'Carbone lié à quatre substituants différents : il rend la molécule chirale.'],
  ['Énantiomères', 'Stéréoisomères images l\'un de l\'autre dans un miroir, non superposables.'],
  ['SN2', 'Substitution nucléophile en une étape, avec inversion de configuration (Walden).'],
  ['SN1', 'Substitution en deux étapes via un carbocation, favorisée sur un carbone tertiaire.'],
  ['Solution tampon', 'Mélange acide faible / base conjuguée dont le pH varie peu.'],
]);
Nn('sup_sante', 'L1', 'Biochimie', [
  ['Km', 'Concentration en substrat pour laquelle la vitesse vaut Vmax/2 ; plus il est faible, plus l\'affinité est forte.'],
  ['Glycolyse', 'Dégradation du glucose en 2 pyruvates dans le cytoplasme, avec production nette de 2 ATP.'],
  ['Cycle de Krebs', 'Oxydation de l\'acétyl-CoA dans la mitochondrie, produisant NADH, FADH₂ et CO₂.'],
  ['Inhibition compétitive', 'L\'inhibiteur occupe le site actif : Km apparent augmente, Vmax inchangée.'],
]);
Nn('sup_sante', 'L1', 'Biophysique', [
  ['Sensibilité', 'Proportion de malades ayant un test positif : VP/(VP + FN).'],
  ['Spécificité', 'Proportion de non-malades ayant un test négatif : VN/(VN + FP).'],
  ['Valeur prédictive positive', 'Probabilité d\'être malade quand le test est positif ; dépend de la prévalence.'],
  ['Prévalence', 'Proportion de malades dans une population à un moment donné.'],
  ['Incidence', 'Nombre de nouveaux cas sur une période.'],
]);
/* ----- Psychologie ----- */
C('sup_psycho', 'L1', [
  { t: 'Psychologie cognitive', k: ['Perception, attention, mémoire (modèle de Baddeley), langage.', 'Méthode expérimentale : variables indépendantes et dépendantes.'] },
  { t: 'Psychologie du développement', k: ['Piaget : stades sensori-moteur, préopératoire, opératoire concret, formel.', 'Vygotski : zone proximale de développement.', 'Attachement (Bowlby).'] },
  { t: 'Psychologie sociale', k: ['Conformisme (Asch), soumission à l\'autorité (Milgram), dissonance cognitive (Festinger).', 'Attitudes, stéréotypes, préjugés.'] },
  { t: 'Statistiques en psychologie', g: ['stats_var', 'stats_moy'], k: ['Statistiques descriptives, corrélation, test du khi², test t de Student.'] },
]);
Nn('sup_psycho', 'L1', 'Psychologie cognitive', [
  ['Mémoire de travail', 'Système à capacité limitée qui maintient et manipule l\'information pendant une tâche (Baddeley).'],
  ['Effet de récence', 'On retient mieux les derniers éléments d\'une liste.'],
  ['Attention sélective', 'Capacité à traiter une information en ignorant les autres (effet cocktail party).'],
]);
Nn('sup_psycho', 'L1', 'Psychologie sociale', [
  ['Dissonance cognitive', 'Inconfort ressenti quand nos actes contredisent nos croyances, qu\'on réduit en modifiant l\'une ou l\'autre.'],
  ['Conformisme', 'Modification d\'un comportement pour s\'aligner sur le groupe (expériences d\'Asch).'],
  ['Biais de confirmation', 'Tendance à privilégier les informations qui confirment ce que l\'on pense déjà.'],
]);
/* ----- Lettres ----- */
C('sup_lettres', 'L1', [
  { t: 'Littérature française : histoire et genres', k: ['Du Moyen Âge au XXIe siècle : grands mouvements et œuvres.', 'Analyse de texte, commentaire composé, dissertation littéraire.'] },
  { t: 'Langue française : grammaire et stylistique', k: ['Grammaire de la phrase, énonciation, figures de style, versification.'] },
  { t: 'Littérature comparée', k: ['Mythes, réécritures, traductions, circulation des œuvres.'] },
]);
Nn('sup_lettres', 'L1', 'Langue française', [
  ['Énonciation', 'Acte de produire un énoncé dans une situation donnée (qui parle, à qui, où, quand).'],
  ['Discours indirect libre', 'Paroles ou pensées d\'un personnage rapportées sans verbe introducteur ni subordination.'],
  ['Diérèse', 'Prononciation en deux syllabes de deux voyelles habituellement prononcées en une (li-on).'],
]);
/* ----- STAPS ----- */
C('sup_staps', 'L1', [
  { t: 'Anatomie et physiologie de l\'exercice', k: ['Système musculaire : types de fibres, contraction.', 'Filières énergétiques : anaérobie alactique, anaérobie lactique, aérobie.', 'VO₂max, fréquence cardiaque, seuils.'] },
  { t: 'Sciences humaines du sport', k: ['Histoire du sport, sociologie des pratiques, psychologie de la motivation.'] },
]);
Nn('sup_staps', 'L1', 'Anatomie', [
  ['VO₂max', 'Débit maximal d\'oxygène que l\'organisme peut consommer : indicateur de l\'endurance.'],
  ['Filière anaérobie alactique', 'Effort très bref (moins de 10 s) utilisant l\'ATP et la phosphocréatine.'],
  ['Fibres de type I', 'Fibres lentes, résistantes à la fatigue, adaptées à l\'endurance.'],
]);

/* exercices de langue générés ajoutés aux chapitres existants */
C('francais', '2nde', [{ t: 'Conjugaison', g: ['conjugaison'], k: ['Présent : 1er groupe -e, -es, -e, -ons, -ez, -ent ; 2e groupe -is, -is, -it, -issons, -issez, -issent.', 'Imparfait : radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient.', 'Futur : infinitif (ou radical irrégulier) + -ai, -as, -a, -ons, -ez, -ont.', 'Passé composé : avoir ou être au présent + participe passé ; avec être, le participe s\'accorde avec le sujet.'] }]);
C('francais', '1re', [{ t: 'Conjugaison (révisions)', g: ['conjugaison'], k: ['Les verbes irréguliers les plus fréquents : être, avoir, aller, faire, pouvoir, vouloir, venir, prendre, dire, voir, savoir, devoir.'] }]);
C('anglais', '2nde', [{ t: 'Verbes irréguliers', g: ['verbes_irr_en'], k: ['Base verbale – prétérit – participe passé : go – went – gone, take – took – taken…', 'Le prétérit sert au récit au passé ; le participe passé au present perfect et au passif.'] }]);
C('espagnol', '2nde', [{ t: 'Conjugaison au présent', g: ['presente_es'], k: ['-ar : o, as, a, amos, áis, an ; -er : o, es, e, emos, éis, en ; -ir : o, es, e, imos, ís, en.', 'Irréguliers fréquents : ser, estar, tener, ir, hacer.'] }]);
