/* COMPLÉMENTS — chapitres ajoutés aux matières qui en avaient moins de 5 (sciences, techno, voies pro, supérieur, arts).
   Chargé APRÈS les autres fichiers de chapitres : les nouveaux chapitres s'ajoutent à la fin des listes existantes,
   les identifiants (et la progression des élèves) ne changent donc pas.
   QCM : [question, [choix], 0 = indice de la bonne réponse (mélangés à l'affichage), explication]. */
(() => {
  const C = REV.chap;

  /* ===================== GRAND ORAL ===================== */
  C('grandoral', 'tle', [
    { t: 'Choisir et formuler ses deux questions',
      k: ['Le candidat prépare deux questions, liées à une de ses spécialités ou aux deux ; le jury en choisit une le jour de l’épreuve.', 'Une bonne question est ouverte et problématisée : « En quoi… ? », « Dans quelle mesure… ? », « Pourquoi… ? ».', 'Elle part d’un intérêt personnel, s’appuie sur le programme et permet un vrai raisonnement (pas une simple définition).'],
      q: [['Combien de questions le candidat présente-t-il au jury ?', ['Deux, le jury en choisit une', 'Une seule', 'Trois, le candidat en choisit une', 'Quatre'], 0, 'Deux questions sont proposées ; le jury choisit celle qui sera traitée.'],
        ['Quelle formulation est la mieux problématisée ?', ['Dans quelle mesure l’intelligence artificielle transforme-t-elle la médecine ?', 'L’intelligence artificielle', 'Définition de l’intelligence artificielle', 'Qui a inventé l’intelligence artificielle ?'], 0, 'Une vraie question ouvre un débat et appelle une argumentation.'],
        ['Sur quoi doivent porter les questions ?', ['Sur une ou deux spécialités de terminale', 'Sur n’importe quel sujet personnel', 'Uniquement sur le français', 'Sur le programme de seconde'], 0, 'Les questions s’appuient sur le programme des enseignements de spécialité.']] },
    { t: 'La présentation de 5 minutes',
      k: ['20 minutes de préparation (le candidat peut faire un support, remis au jury mais non évalué), puis 5 minutes d’exposé sans notes.', 'Plan type : accroche, question et raison de son choix, annonce du plan, 2 ou 3 parties, réponse claire à la question.', 'Parler sans lire, regarder le jury, varier le ton, gérer son temps : 5 minutes passent vite.'],
      q: [['Combien de temps dure la présentation de la question ?', ['5 minutes', '10 minutes', '20 minutes', '2 minutes'], 0, 'Épreuve : 5 min de présentation, 10 min d’échange, 5 min sur le projet d’orientation.'],
        ['Que fait le candidat du support préparé pendant les 20 minutes ?', ['Il peut le remettre au jury, qui ne le note pas', 'Il le lit pendant l’exposé', 'Il doit le rendre noté sur 20', 'Il est interdit d’en faire un'], 0, 'Le support aide le jury à suivre, mais l’exposé se fait sans notes.'],
        ['Comment terminer la présentation ?', ['Par une réponse nette à la question posée', 'En s’excusant d’avoir été trop long', 'Par une nouvelle question sans lien', 'En relisant l’introduction'], 0, 'La conclusion répond à la problématique.']] },
    { t: 'L’échange avec le jury',
      k: ['10 minutes de questions : le jury (deux professeurs) approfondit la présentation et teste les connaissances de spécialité.', 'Écouter la question jusqu’au bout, reformuler si besoin, prendre une seconde pour réfléchir avant de répondre.', 'Savoir dire « je ne sais pas » puis proposer une piste de raisonnement : c’est mieux que d’inventer.'],
      q: [['Combien de temps dure l’échange sur la question ?', ['10 minutes', '5 minutes', '15 minutes', '30 minutes'], 0, '5 + 10 + 5 = 20 minutes d’épreuve.'],
        ['Face à une question dont on ignore la réponse :', ['On le reconnaît et on propose une piste de réflexion', 'On invente une réponse avec assurance', 'On refuse de répondre', 'On change de sujet'], 0, 'Le jury évalue la capacité à raisonner, pas seulement la mémoire.'],
        ['Qu’évalue surtout le jury pendant l’échange ?', ['La solidité des connaissances et la qualité de l’argumentation', 'La tenue vestimentaire uniquement', 'La vitesse de parole', 'Le nombre de citations apprises'], 0, 'Connaissances, argumentation et qualité orale.']] },
    { t: 'Le projet d’orientation et la posture',
      k: ['5 dernières minutes : expliquer le lien entre la question choisie, son parcours et son projet d’études ou professionnel.', 'Montrer les étapes déjà franchies (stages, lectures, journées portes ouvertes) et ce que l’on a appris.', 'Posture : debout, ancré, mains visibles, voix posée et audible ; respirer lentement avant de commencer.'],
      q: [['Sur quoi portent les 5 dernières minutes ?', ['Le projet d’orientation du candidat', 'Une question de culture générale', 'Une seconde question de spécialité', 'Une épreuve écrite'], 0, 'Le candidat relie sa question à son projet.'],
        ['Que faut-il montrer dans le projet d’orientation ?', ['Le cheminement et les démarches réalisées', 'Uniquement le salaire espéré', 'Le nom de son futur employeur', 'Rien de personnel'], 0, 'Le jury attend une réflexion construite sur son parcours.'],
        ['Quel conseil aide à gérer le stress ?', ['Respirer lentement et s’entraîner à voix haute plusieurs fois', 'Apprendre un texte par cœur et le réciter vite', 'Éviter de regarder le jury', 'Parler le plus bas possible'], 0, 'L’entraînement oral et la respiration réduisent le stress.']] },
  ]);

  /* ===================== MUSIQUE ===================== */
  C('musique', '1re', [
    { t: 'Instruments et formations',
      k: ['Familles : cordes (frottées : violon, alto, violoncelle, contrebasse ; pincées : guitare, harpe ; frappées : piano), vents (bois : flûte, clarinette, hautbois, basson, saxophone ; cuivres : trompette, cor, trombone, tuba), percussions.', 'Quatuor à cordes : deux violons, un alto, un violoncelle.', 'Formations : orchestre symphonique, orchestre de chambre, big band (jazz), trio jazz (piano, contrebasse, batterie), groupe rock.'],
      q: [['Composition d’un quatuor à cordes :', ['2 violons, 1 alto, 1 violoncelle', '4 violons', 'Violon, guitare, piano, contrebasse', '2 violoncelles et 2 altos'], 0, 'C’est la formation de chambre la plus célèbre (Haydn, Beethoven).'],
        ['La flûte traversière, même en métal, appartient aux :', ['bois', 'cuivres', 'cordes', 'percussions'], 0, 'La famille dépend de la manière de produire le son, pas du matériau.'],
        ['Le saxophone est un instrument :', ['de la famille des bois (anche)', 'de la famille des cuivres', 'à cordes pincées', 'à percussion'], 0, 'Le son est produit par une anche simple, comme la clarinette.']] },
    { t: 'Rythme, mesure et tempo',
      k: ['Valeurs : ronde = 4 temps, blanche = 2, noire = 1, croche = 1/2, double croche = 1/4 (en mesure à 4/4).', 'Mesures : 2/4 et 4/4 (binaires), 3/4 (valse), 6/8 (ternaire : 2 temps divisés en 3).', 'Tempo : en battements par minute (BPM) ; lento/adagio (lent), andante (allant), allegro (rapide), presto (très rapide).'],
      q: [['Combien de temps vaut une blanche en 4/4 ?', ['2 temps', '1 temps', '4 temps', '1/2 temps'], 0, 'Une blanche vaut deux noires.'],
        ['La valse est le plus souvent à :', ['3/4', '4/4', '2/4', '6/8'], 0, 'Trois temps par mesure : boum-tchac-tchac.'],
        ['« Allegro » indique un tempo :', ['rapide et joyeux', 'très lent', 'modéré, en marchant', 'libre'], 0, 'Allegro : vif ; adagio : lent.']] },
    { t: 'Gammes, intervalles et accords',
      k: ['Gamme majeure : ton, ton, demi-ton, ton, ton, ton, demi-ton (do ré mi fa sol la si do).', 'Intervalles : seconde, tierce, quarte, quinte, sixte, septième, octave (do–sol = quinte).', 'Accord parfait : fondamentale + tierce + quinte (do majeur : do–mi–sol) ; majeur = plutôt lumineux, mineur = plutôt sombre.'],
      q: [['L’accord parfait de do majeur est :', ['do – mi – sol', 'do – ré – mi', 'do – fa – la', 'do – mi♭ – sol'], 0, 'Fondamentale, tierce majeure, quinte juste.'],
        ['L’intervalle do – sol est une :', ['quinte', 'tierce', 'quarte', 'octave'], 0, 'do, ré, mi, fa, sol : 5 notes, donc une quinte.'],
        ['Où se trouvent les demi-tons dans la gamme de do majeur ?', ['mi–fa et si–do', 'do–ré et sol–la', 'ré–mi et la–si', 'fa–sol et do–ré'], 0, 'Schéma T T ½ T T T ½.']] },
    { t: 'Repères d’histoire de la musique',
      k: ['Moyen Âge : chant grégorien, troubadours ; Renaissance : polyphonie (Josquin des Prés).', 'Baroque (1600-1750) : basse continue, opéra naissant ; Monteverdi, Vivaldi (Les Quatre Saisons), Bach, Haendel. Classique (1750-1820) : Haydn, Mozart, Beethoven ; symphonie, sonate.', 'Romantisme (XIXe) : Chopin, Schubert, Wagner, Verdi. XXe : Debussy, Stravinsky (Le Sacre du printemps, 1913), Schoenberg (dodécaphonisme) ; jazz, rock, rap, musiques électroniques.'],
      q: [['Les Quatre Saisons sont l’œuvre de :', ['Vivaldi', 'Mozart', 'Chopin', 'Debussy'], 0, 'Concertos pour violon de la période baroque (vers 1720).'],
        ['Le dodécaphonisme (12 sons) est associé à :', ['Schoenberg', 'Bach', 'Verdi', 'Haydn'], 0, 'Début du XXe siècle, seconde école de Vienne.'],
        ['La période classique se situe environ entre :', ['1750 et 1820', '1450 et 1600', '1600 et 1750', '1900 et 1950'], 0, 'Haydn, Mozart et les débuts de Beethoven.']] },
  ]);

  /* ===================== SNT ===================== */
  C('snt', '2nde', [
    { t: 'La photographie numérique',
      k: ['Un capteur transforme la lumière en pixels ; chaque pixel est codé en rouge, vert, bleu (RVB), souvent 1 octet par couleur.', 'Définition = nombre de pixels (ex. 4000 × 3000 = 12 mégapixels) ; image non compressée ≈ largeur × hauteur × 3 octets.', 'Métadonnées EXIF : date, appareil, réglages, parfois position GPS. Formats : JPEG (compression avec perte), PNG (sans perte).'],
      q: [['Une image de 1920 × 1080 pixels contient environ :', ['2 millions de pixels', '20 000 pixels', '200 millions de pixels', '3 000 pixels'], 0, '1920 × 1080 = 2 073 600.'],
        ['Les données EXIF d’une photo peuvent contenir :', ['la position GPS de la prise de vue', 'le mot de passe du téléphone', 'la liste des contacts', 'l’historique de navigation'], 0, 'Attention à la vie privée avant de publier une photo.'],
        ['Le format JPEG utilise une compression :', ['avec perte', 'sans perte', 'nulle', 'uniquement pour le texte'], 0, 'JPEG supprime des détails peu visibles ; PNG est sans perte.']] },
    { t: 'Programmer en Python : les bases',
      k: ['Variables et types : int (entier), float (décimal), str (texte), bool (True / False).', 'Conditions : if / elif / else ; boucles : for i in range(n) (i va de 0 à n − 1), while condition.', 'Fonctions : def nom(paramètres): … return résultat. Opérateurs : // (division entière), % (reste), ** (puissance).'],
      q: [['Quelles valeurs prend i dans « for i in range(5) » ?', ['0, 1, 2, 3, 4', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4, 5', '5 seulement'], 0, 'range(5) commence à 0 et s’arrête avant 5.'],
        ['Que vaut 17 % 5 en Python ?', ['2', '3', '3.4', '85'], 0, '% donne le reste : 17 = 3 × 5 + 2.'],
        ['Quel est le type de "12" (avec guillemets) ?', ['str', 'int', 'float', 'bool'], 0, 'Entre guillemets, c’est une chaîne de caractères.']] },
    { t: 'Informatique embarquée et objets connectés',
      k: ['Système embarqué : un microcontrôleur intégré à un objet (voiture, électroménager, montre) qui fonctionne en autonomie.', 'Chaîne : capteurs (mesurent : température, lumière, mouvement) → programme (traite) → actionneurs (agissent : moteur, LED, haut-parleur).', 'Interface homme-machine (IHM) : boutons, écran tactile, voix ; les objets connectés communiquent par Wi-Fi, Bluetooth, réseau mobile.'],
      q: [['Dans un thermostat connecté, la sonde de température est :', ['un capteur', 'un actionneur', 'une IHM', 'un protocole'], 0, 'Un capteur mesure une grandeur physique.'],
        ['Un moteur qui ouvre un volet est :', ['un actionneur', 'un capteur', 'un microcontrôleur', 'une donnée'], 0, 'L’actionneur agit sur le monde physique.'],
        ['Que signifie IHM ?', ['Interface homme-machine', 'Internet haute mobilité', 'Information hors mémoire', 'Index des hôtes du maillage'], 0, 'Moyens par lesquels l’utilisateur commande le système.']] },
  ]);

  /* ===================== ARTS PLASTIQUES ===================== */
  C('arts', '1re', [
    { t: 'Les éléments plastiques',
      k: ['Point, ligne, forme, couleur, valeur (clair / foncé), matière, texture, lumière, espace, support, geste, outil.', 'Couleurs : primaires, secondaires, complémentaires (opposées sur le cercle chromatique), chaudes (rouge, orange) et froides (bleu, vert).', 'Composition : lignes de force, cadrage, plans, équilibre ou tension, point de fuite pour la perspective.'],
      q: [['Les couleurs complémentaires sont :', ['opposées sur le cercle chromatique', 'voisines sur le cercle chromatique', 'toujours chaudes', 'toujours des primaires'], 0, 'Juxtaposées, elles se renforcent mutuellement (contraste simultané).'],
        ['Le bleu est généralement considéré comme une couleur :', ['froide', 'chaude', 'neutre', 'primaire de la lumière uniquement'], 0, 'Couleurs froides : bleu, vert, violet.'],
        ['La perspective linéaire utilise :', ['un ou plusieurs points de fuite', 'uniquement des couleurs vives', 'l’absence de lignes', 'un cadrage circulaire'], 0, 'Mise au point à la Renaissance (Brunelleschi, Alberti).']] },
    { t: 'Repères d’histoire de l’art',
      k: ['Renaissance (XVe-XVIe) : perspective, Léonard de Vinci, Michel-Ange, Raphaël.', 'XIXe : romantisme (Delacroix), réalisme (Courbet), impressionnisme (Monet, « Impression, soleil levant », 1872).', 'XXe : cubisme (Picasso, « Les Demoiselles d’Avignon », 1907), abstraction (Kandinsky), dadaïsme (Duchamp, ready-made « Fontaine », 1917), surréalisme (Dalí, Magritte), pop art (Warhol).'],
      q: [['« Impression, soleil levant » a été peint par :', ['Claude Monet', 'Pablo Picasso', 'Eugène Delacroix', 'Andy Warhol'], 0, 'Le tableau a donné son nom à l’impressionnisme.'],
        ['Le ready-made « Fontaine » (1917) est de :', ['Marcel Duchamp', 'Salvador Dalí', 'Vassily Kandinsky', 'Gustave Courbet'], 0, 'Un objet manufacturé exposé comme œuvre d’art.'],
        ['Le cubisme est associé à :', ['Picasso et Braque', 'Monet et Renoir', 'Warhol et Lichtenstein', 'Delacroix et Géricault'], 0, 'Représentation simultanée de plusieurs points de vue.']] },
    { t: 'Art contemporain et nouvelles pratiques',
      k: ['Installation : œuvre qui occupe un espace et que le spectateur parcourt ; performance : l’action de l’artiste est l’œuvre.', 'Land art : œuvres réalisées dans la nature (Robert Smithson, « Spiral Jetty », 1970) ; street art (Banksy) ; art vidéo (Nam June Paik).', 'Art numérique et interactif : le spectateur participe ; l’œuvre peut être éphémère et connue par des photographies.'],
      q: [['Le land art consiste à :', ['créer dans et avec la nature', 'peindre uniquement des paysages sur toile', 'photographier des terrains à vendre', 'sculpter du marbre en atelier'], 0, 'Ex. Spiral Jetty de Robert Smithson.'],
        ['Une performance est :', ['une action réalisée par l’artiste devant un public', 'un tableau très réussi', 'une sculpture en bronze', 'une photographie retouchée'], 0, 'Le corps et le temps deviennent matériaux.'],
        ['Banksy est connu pour :', ['le street art', 'la peinture baroque', 'l’architecture gothique', 'l’impressionnisme'], 0, 'Pochoirs engagés dans l’espace urbain.']] },
    { t: 'Analyser une œuvre',
      k: ['Identifier : artiste, titre, date, technique, dimensions, lieu de conservation.', 'Décrire puis analyser : composition, couleurs, lumière, matière, point de vue, rapport au spectateur.', 'Interpréter : intention, contexte historique, références ; s’appuyer sur ce que l’on voit pour justifier chaque idée.'],
      q: [['Par quoi commence l’analyse d’une œuvre ?', ['L’identification (artiste, titre, date, technique)', 'L’avis personnel', 'Le prix de vente', 'La biographie complète de l’artiste'], 0, 'On identifie, on décrit, on analyse, puis on interprète.'],
        ['Une bonne interprétation :', ['s’appuie sur des éléments visibles de l’œuvre', 'ignore l’œuvre et parle de l’artiste', 'ne donne que des goûts personnels', 'recopie la notice du musée'], 0, 'Chaque idée doit être justifiée par l’observation.'],
        ['Les « dimensions » d’une œuvre renseignent sur :', ['son format et son rapport au corps du spectateur', 'sa valeur marchande', 'son auteur', 'son titre'], 0, 'Un très grand format n’a pas le même effet qu’une miniature.']] },
  ]);
  C('arts', 'tle', [
    { t: 'Projet personnel et démarche',
      k: ['Le projet relie une intention, une démarche (recherches, essais, choix), une réalisation et sa présentation.', 'Le carnet de travail garde la trace des recherches : croquis, photos, références, réflexions.', 'À l’oral, expliquer ses choix plastiques et citer des références d’artistes qui éclairent son travail.'],
      q: [['À quoi sert le carnet de travail ?', ['Garder la trace des recherches et de l’évolution du projet', 'Noter les dates des contrôles', 'Remplacer la réalisation finale', 'Copier des œuvres célèbres'], 0, 'Il montre la démarche, pas seulement le résultat.'],
        ['Pourquoi citer des références artistiques ?', ['Pour situer et éclairer ses propres choix', 'Pour copier une œuvre', 'Pour remplir le temps', 'Ce n’est pas utile'], 0, 'Elles montrent une culture et justifient la démarche.'],
        ['Une intention est :', ['ce que l’artiste veut faire ressentir ou signifier', 'le matériel utilisé', 'la note visée', 'le lieu d’exposition'], 0, 'Elle oriente les choix plastiques.']] },
    { t: 'L’œuvre, l’espace et le spectateur',
      k: ['Œuvre in situ : conçue pour un lieu précis (Daniel Buren, « Les Deux Plateaux », Palais-Royal, 1986).', 'Présentation : socle, cimaise, accrochage, éclairage, parcours du spectateur.', 'Le spectateur peut être sollicité : il marche, touche, participe (art interactif, installation immersive).'],
      q: [['Une œuvre in situ est :', ['conçue pour un lieu précis', 'transportable partout', 'toujours peinte', 'exposée uniquement en ligne'], 0, 'Le lieu fait partie de l’œuvre.'],
        ['Les colonnes rayées du Palais-Royal sont de :', ['Daniel Buren', 'Claude Monet', 'Jeff Koons', 'Pablo Picasso'], 0, '« Les Deux Plateaux », 1986.'],
        ['Dans une installation immersive, le spectateur :', ['est placé à l’intérieur de l’œuvre', 'regarde une œuvre derrière une vitre', 'ne voit qu’une photographie', 'n’est pas pris en compte'], 0, 'Il parcourt et vit l’œuvre.']] },
    { t: 'Photographie, cinéma et image animée',
      k: ['Cadrage et plans : plan d’ensemble, plan moyen, plan américain, gros plan, très gros plan.', 'Angles : plongée (vue d’en haut, écrase le sujet), contre-plongée (vue d’en bas, le grandit).', 'Montage : succession et rythme des plans ; hors-champ : ce qui existe mais n’est pas montré.'],
      q: [['Une contre-plongée :', ['filme le sujet d’en bas et le grandit', 'filme le sujet d’en haut', 'montre un plan très large', 'supprime le son'], 0, 'Elle donne souvent une impression de puissance.'],
        ['Le hors-champ désigne :', ['ce qui n’est pas montré à l’image', 'le décor principal', 'la musique du film', 'le générique'], 0, 'Il stimule l’imagination du spectateur.'],
        ['Un gros plan cadre :', ['un visage ou un détail', 'un paysage entier', 'une foule', 'une ville vue du ciel'], 0, 'Il crée de la proximité et de l’émotion.']] },
    { t: 'Architecture et design dans l’art',
      k: ['Le Corbusier : Villa Savoye (1931), cinq points de l’architecture moderne (pilotis, toit-terrasse, plan libre, façade libre, fenêtre en bandeau).', 'Gaudí (Sagrada Família, Barcelone), Zaha Hadid (formes fluides), Renzo Piano et Richard Rogers (Centre Pompidou, 1977).', 'Forme, fonction, matériaux et usage : « la forme suit la fonction » (Louis Sullivan).'],
      q: [['La Villa Savoye est l’œuvre de :', ['Le Corbusier', 'Gaudí', 'Zaha Hadid', 'Gustave Eiffel'], 0, 'Manifeste de l’architecture moderne.'],
        ['Le Centre Pompidou a été conçu par :', ['Renzo Piano et Richard Rogers', 'Le Corbusier', 'Jean Nouvel seul', 'Gaudí'], 0, 'Inauguré en 1977, tuyaux et structures à l’extérieur.'],
        ['« La forme suit la fonction » signifie :', ['la forme d’un objet découle de son usage', 'la décoration passe avant tout', 'la fonction est secondaire', 'il faut copier les formes anciennes'], 0, 'Principe du fonctionnalisme.']] },
  ]);

  /* ===================== STAPS ===================== */
  C('sup_staps', 'L1', [
    { t: 'Méthodologie de l’entraînement',
      k: ['Principes : surcharge progressive, surcompensation (récupération puis gain), spécificité, individualisation, réversibilité.', 'Filières énergétiques : anaérobie alactique (efforts très courts et intenses, < 10 s), anaérobie lactique (10 s à 2 min environ), aérobie (efforts longs).', 'Repères : FC max ≈ 220 − âge (estimation) ; VMA = vitesse atteinte à VO₂max ; VO₂max = consommation maximale d’oxygène.'],
      q: [['Filière dominante sur un 100 m :', ['anaérobie alactique', 'aérobie', 'anaérobie lactique', 'aucune'], 0, 'Effort maximal d’environ 10 s : phosphocréatine.'],
        ['FC max estimée d’un sportif de 20 ans :', ['environ 200 battements/min', 'environ 120 battements/min', 'environ 240 battements/min', 'environ 160 battements/min'], 0, '220 − 20 = 200 (formule approximative).'],
        ['La surcompensation, c’est :', ['un niveau de performance supérieur après récupération', 'un surentraînement dangereux', 'un régime alimentaire', 'une blessure'], 0, 'Charge → fatigue → récupération → gain.']] },
    { t: 'Biomécanique du mouvement',
      k: ['Lois de Newton : principe d’inertie, F = m·a, actions réciproques (appui au sol).', 'Leviers : inter-appui (1er genre), inter-résistant (2e genre, ex. montée sur pointe de pieds), inter-moteur (3e genre, ex. flexion du coude par le biceps).', 'Quantité de mouvement p = m·v ; sans frottements et au même niveau, angle d’envol optimal ≈ 45°.'],
      q: [['La flexion du coude par le biceps est un levier :', ['inter-moteur (3e genre)', 'inter-appui (1er genre)', 'inter-résistant (2e genre)', 'ce n’est pas un levier'], 0, 'La force musculaire s’applique entre l’articulation et la charge.'],
        ['Selon la 2e loi de Newton :', ['F = m · a', 'F = m / a', 'F = m · v', 'F = a / m'], 0, 'La résultante des forces égale la masse fois l’accélération.'],
        ['Sans frottements et au même niveau, l’angle d’envol qui maximise la distance est :', ['45°', '30°', '60°', '90°'], 0, 'En pratique un peu moins, car le lancer part au-dessus du sol.']] },
    { t: 'Histoire et institutions du sport',
      k: ['Pierre de Coubertin fonde le CIO (1894) ; premiers Jeux olympiques modernes à Athènes en 1896.', 'En France : ministère des Sports, fédérations délégataires, CNOSF (comité olympique), clubs associatifs (loi 1901).', 'Lutte antidopage : Agence mondiale antidopage (AMA, 1999) ; en France, AFLD.'],
      q: [['Premiers Jeux olympiques modernes :', ['Athènes, 1896', 'Paris, 1900', 'Londres, 1908', 'Olympie, 1850'], 0, 'À l’initiative de Pierre de Coubertin.'],
        ['L’Agence mondiale antidopage a été créée en :', ['1999', '1896', '1968', '2012'], 0, 'AMA (WADA en anglais).'],
        ['Les clubs sportifs français sont le plus souvent :', ['des associations loi 1901', 'des entreprises cotées en bourse', 'des services de l’État', 'des collectivités territoriales'], 0, 'Le modèle associatif domine le sport amateur.']] },
  ]);

  /* ===================== AGRONOMIE ===================== */
  C('agro', '1re', [
    { t: 'Cycles de l’eau, du carbone et de l’azote',
      k: ['Eau : évaporation et transpiration, précipitations, infiltration, ruissellement.', 'Carbone : la photosynthèse capte le CO₂, la respiration et la décomposition le libèrent ; les sols stockent du carbone (matière organique).', 'Azote : fixation par les légumineuses (bactéries Rhizobium des nodosités), nitrification, absorption ; les nitrates en excès sont lessivés et provoquent l’eutrophisation.'],
      q: [['Quelles plantes fixent l’azote de l’air ?', ['Les légumineuses (pois, luzerne, trèfle)', 'Les graminées (blé, maïs)', 'Les conifères', 'Toutes les plantes'], 0, 'Grâce à une symbiose avec des bactéries.'],
        ['L’eutrophisation est favorisée par :', ['un excès de nitrates et de phosphates dans l’eau', 'un manque de lumière', 'une baisse de température', 'la présence de haies'], 0, 'Prolifération d’algues puis manque d’oxygène.'],
        ['La photosynthèse :', ['capte du CO₂ et libère du O₂', 'libère du CO₂', 'consomme de l’azote atmosphérique', 'ne se produit que la nuit'], 0, 'Elle fabrique de la matière organique.']] },
    { t: 'Production végétale et itinéraire technique',
      k: ['Besoins de la plante : lumière, eau, CO₂, éléments minéraux (N azote, P phosphore, K potassium).', 'Itinéraire technique : suite raisonnée d’opérations (travail du sol, semis, fertilisation, protection, récolte).', 'Rotation des cultures : limite maladies et adventices, améliore le sol ; rendement exprimé en quintaux par hectare (q/ha).'],
      q: [['N, P, K désignent :', ['azote, phosphore, potassium', 'nickel, plomb, krypton', 'nitrate, protéine, kératine', 'néon, phosphate, calcium'], 0, 'Les trois éléments majeurs de la fertilisation.'],
        ['Intérêt principal d’une rotation des cultures :', ['rompre le cycle des maladies et ravageurs', 'cultiver toujours la même plante', 'supprimer toute fertilisation', 'augmenter le labour'], 0, 'Elle diversifie et protège les sols.'],
        ['Un rendement de 70 q/ha correspond à :', ['7 tonnes par hectare', '70 kg par hectare', '700 tonnes par hectare', '0,7 tonne par hectare'], 0, '1 quintal = 100 kg.']] },
    { t: 'Élevage et productions animales',
      k: ['Ruminants (bovins, ovins, caprins) : estomac à 4 compartiments (panse ou rumen, bonnet, feuillet, caillette).', 'Bien-être animal : cinq libertés (faim et soif, inconfort, douleur et maladie, peur, comportement naturel).', 'Lien sol-élevage : prairies, fumier et lisier comme fertilisants ; émissions de méthane par la rumination.'],
      q: [['Le rumen (panse) est :', ['le premier compartiment de l’estomac des ruminants', 'un organe des volailles', 'une maladie des bovins', 'un aliment pour porcs'], 0, 'Fermentation microbienne de la cellulose.'],
        ['Combien de libertés fondent le bien-être animal ?', ['5', '3', '7', '10'], 0, 'Définies par le Farm Animal Welfare Council.'],
        ['Le fumier est utile parce que :', ['il fertilise les sols', 'il remplace l’eau d’abreuvement', 'il élimine les nitrates', 'il empêche toute pollution'], 0, 'Mal géré, il peut toutefois polluer.']] },
  ]);

  /* ===================== MATHS TRONC COMMUN / EXPERTES / COMPLÉMENTAIRES ===================== */
  C('mathstc', '1re', [
    { t: 'Pourcentages et évolutions successives', g: ['pourcent'],
      k: ['Augmenter de t % : multiplier par 1 + t/100 ; diminuer de t % : multiplier par 1 − t/100.', 'Évolutions successives : on multiplie les coefficients (+20 % puis −20 % → 1,2 × 0,8 = 0,96, soit −4 %).', 'Évolution réciproque : coefficient 1 / CM ; taux d’évolution = (valeur finale − valeur initiale) / valeur initiale.'],
      q: [['Une hausse de 20 % suivie d’une baisse de 20 % donne :', ['une baisse de 4 %', 'aucune évolution', 'une hausse de 4 %', 'une baisse de 40 %'], 0, '1,2 × 0,8 = 0,96.'],
        ['Coefficient multiplicateur d’une baisse de 15 % :', ['0,85', '1,15', '0,15', '−15'], 0, '1 − 0,15 = 0,85.'],
        ['Un prix passe de 80 € à 100 €. Taux d’évolution :', ['+25 %', '+20 %', '+80 %', '+125 %'], 0, '(100 − 80) / 80 = 0,25.']] },
    { t: 'Fonctions de référence et lecture graphique', g: ['coef_dir'],
      k: ['Image de a : f(a), lue en ordonnée ; antécédent de b : abscisse(s) x telles que f(x) = b.', 'Fonction carré : minimum 0 en x = 0, décroissante puis croissante ; fonction inverse : décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[.', 'Fonction affine f(x) = mx + p : coefficient directeur m (pente), ordonnée à l’origine p.'],
      q: [['Si f(x) = 2x + 1, l’image de 3 est :', ['7', '5', '1', '3'], 0, '2 × 3 + 1 = 7.'],
        ['Les antécédents de 9 par la fonction carré sont :', ['−3 et 3', '3 seulement', '81', '−9 et 9'], 0, 'x² = 9 ⇔ x = 3 ou x = −3.'],
        ['La droite d’équation y = −2x + 5 est :', ['décroissante', 'croissante', 'horizontale', 'verticale'], 0, 'Coefficient directeur négatif.']] },
  ]);
  C('mathsexp', 'tle', [
    { t: 'Complexes et transformations du plan',
      k: ['Distance AB = |z_B − z_A| ; angle (u, AB) = arg(z_B − z_A).', 'Multiplier par e^{iθ} : rotation de centre O et d’angle θ ; multiplier par i : rotation d’un quart de tour.', 'Racines n-ièmes de l’unité : e^{2ikπ/n}, k = 0, …, n − 1 ; elles forment un polygone régulier à n sommets.'],
      q: [['La distance AB vaut :', ['|z_B − z_A|', 'z_B − z_A', '|z_A| + |z_B|', 'arg(z_B − z_A)'], 0, 'Module de la différence des affixes.'],
        ['Multiplier une affixe par i revient à :', ['faire une rotation de +90° autour de O', 'faire une symétrie par rapport à l’axe réel', 'doubler la distance à O', 'translater de 1'], 0, 'i = e^{iπ/2}.'],
        ['Combien y a-t-il de racines cubiques de l’unité dans ℂ ?', ['3', '1', '2', '6'], 0, '1, e^{2iπ/3}, e^{4iπ/3}.']] },
    { t: 'Équations diophantiennes et nombres premiers',
      k: ['ax + by = c admet des solutions entières ⇔ PGCD(a, b) divise c (théorème de Bézout).', 'Théorème de Gauss : si a divise bc et PGCD(a, b) = 1, alors a divise c.', 'Petit théorème de Fermat : si p est premier et ne divise pas a, alors a^{p−1} ≡ 1 [p].'],
      q: [['L’équation 6x + 9y = 4 a-t-elle des solutions entières ?', ['Non, car PGCD(6, 9) = 3 ne divise pas 4', 'Oui, une infinité', 'Oui, une seule', 'Non, car 6 et 9 sont premiers'], 0, 'Condition de Bézout.'],
        ['2⁶ modulo 7 vaut :', ['1', '0', '2', '6'], 0, 'Fermat : 7 premier, 7 ne divise pas 2, donc 2⁶ ≡ 1 [7] (64 = 9 × 7 + 1).'],
        ['Si 5 divise 3n et PGCD(5, 3) = 1, alors :', ['5 divise n', '3 divise n', 'n = 5', 'rien'], 0, 'Théorème de Gauss.']] },
  ]);
  C('mathscomp', 'tle', [
    { t: 'Statistiques à deux variables',
      k: ['Nuage de points (xᵢ ; yᵢ), point moyen G(x̄ ; ȳ).', 'Ajustement affine par les moindres carrés : y = ax + b, la droite passe par G ; coefficient de corrélation r ∈ [−1 ; 1].', 'Ajustement exponentiel : on pose z = ln(y) et on ajuste z en fonction de x.'],
      q: [['La droite des moindres carrés passe toujours par :', ['le point moyen G', 'l’origine', 'le premier point du nuage', 'le point le plus haut'], 0, 'G(x̄ ; ȳ).'],
        ['r = −0,98 indique :', ['une forte corrélation linéaire négative', 'aucune corrélation', 'une faible corrélation', 'une forte corrélation positive'], 0, '|r| proche de 1, signe négatif.'],
        ['Pour un nuage d’allure exponentielle, on ajuste plutôt :', ['ln(y) en fonction de x', 'y² en fonction de x', 'x en fonction de y²', '1/x en fonction de y'], 0, 'Le changement de variable rend le nuage linéaire.']] },
    { t: 'Dérivation, convexité et optimisation',
      k: ['Si f′ s’annule en changeant de signe en a, f admet un extremum local en a.', 'f convexe sur I ⇔ f″ ≥ 0 sur I (courbe au-dessus de ses tangentes) ; point d’inflexion où f″ change de signe.', 'Dérivées utiles : (e^{ax})′ = a·e^{ax} ; (ln x)′ = 1/x ; (u·v)′ = u′v + uv′.'],
      q: [['Si f″(x) > 0 sur un intervalle, f y est :', ['convexe', 'concave', 'constante', 'décroissante'], 0, 'Sa dérivée est croissante.'],
        ['Dérivée de e^{3x} :', ['3e^{3x}', 'e^{3x}', '3xe^{3x}', 'e^{3}'], 0, '(e^{u})′ = u′e^{u}.'],
        ['f′(x) = 2x − 4. f admet un minimum en :', ['x = 2', 'x = −2', 'x = 4', 'x = 0'], 0, 'f′ s’annule en 2 et passe de − à +.']] },
  ]);

  /* ===================== CPGE ===================== */
  C('cpge_phys', 'cpge', [
    { t: 'Optique géométrique et ondes',
      k: ['Snell-Descartes : n₁ sin i₁ = n₂ sin i₂ ; réflexion totale si n₁ > n₂ et i₁ > i_lim avec sin i_lim = n₂ / n₁.', 'Lentille mince : 1/OA′ − 1/OA = 1/f′ ; grandissement γ = OA′ / OA.', 'Ondes : c = λ·f ; interférences constructives si la différence de marche δ = kλ, destructives si δ = (k + ½)λ.'],
      q: [['La réflexion totale est possible quand la lumière passe :', ['d’un milieu plus réfringent vers un milieu moins réfringent', 'de l’air vers le verre', 'toujours, quel que soit le milieu', 'jamais dans une fibre optique'], 0, 'Principe de la fibre optique.'],
        ['Interférences constructives si la différence de marche vaut :', ['un multiple entier de λ', 'λ/2', '(k + ½)λ', 'zéro uniquement'], 0, 'Les ondes arrivent en phase.'],
        ['Relation de conjugaison d’une lentille mince :', ['1/OA′ − 1/OA = 1/f′', 'OA + OA′ = f′', 'OA × OA′ = f′', '1/OA + 1/OA′ = f′'], 0, 'Avec mesures algébriques.']] },
    { t: 'Introduction à la physique quantique',
      k: ['Photon : E = h·ν = hc/λ, avec h ≈ 6,63 × 10⁻³⁴ J·s ; effet photoélectrique (Einstein, 1905).', 'Dualité onde-corpuscule : longueur d’onde de de Broglie λ = h / p.', 'Niveaux d’énergie quantifiés (atome d’hydrogène : Eₙ = −13,6 / n² eV) ; inégalité de Heisenberg Δx·Δp ≥ ħ/2.'],
      q: [['Énergie d’un photon de fréquence ν :', ['E = hν', 'E = mc', 'E = h/ν', 'E = ν/h'], 0, 'Relation de Planck-Einstein.'],
        ['La longueur d’onde de de Broglie s’écrit :', ['λ = h / p', 'λ = p / h', 'λ = h·p', 'λ = c / h'], 0, 'p : quantité de mouvement.'],
        ['Énergie du niveau fondamental de l’atome d’hydrogène :', ['−13,6 eV', '0 eV', '+13,6 eV', '−3,4 eV'], 0, 'n = 1 ; −3,4 eV correspond à n = 2.']] },
  ]);
  C('cpge_maths', 'cpge', [
    { t: 'Polynômes et structures algébriques',
      k: ['Un polynôme non nul de degré n a au plus n racines ; a est racine ⇔ (X − a) divise P.', 'a est racine multiple ⇔ P(a) = P′(a) = 0 ; relations coefficients-racines (pour aX² + bX + c : somme −b/a, produit c/a).', 'Structures : groupe (loi associative, neutre, symétriques), anneau, corps (ℚ, ℝ, ℂ, ℤ/pℤ avec p premier).'],
      q: [['Un polynôme de degré 4 a au plus :', ['4 racines', '3 racines', '5 racines', 'une infinité de racines'], 0, 'Sauf le polynôme nul.'],
        ['a est racine double de P si :', ['P(a) = 0 et P′(a) = 0', 'P(a) = 1', 'P′(a) = 0 seulement', 'P(a) = 2'], 0, 'Et P″(a) ≠ 0 pour être exactement double.'],
        ['ℤ/6ℤ est-il un corps ?', ['Non, car 6 n’est pas premier', 'Oui', 'Oui, comme tout ℤ/nℤ', 'Non, car il est infini'], 0, '2 × 3 ≡ 0 : il y a des diviseurs de zéro.']] },
  ]);

  /* ===================== LETTRES (supérieur) ===================== */
  C('sup_lettres', 'L1', [
    { t: 'Versification et analyse du poème',
      k: ['Mètres : alexandrin (12 syllabes, césure à l’hémistiche), décasyllabe (10), octosyllabe (8). Le e muet compte devant consonne, s’élide devant voyelle et en fin de vers.', 'Rimes : plates (AABB), croisées (ABAB), embrassées (ABBA) ; pauvres, suffisantes, riches ; diérèse et synérèse.', 'Sonnet : deux quatrains et deux tercets ; enjambement, rejet, contre-rejet.'],
      q: [['Un alexandrin compte :', ['12 syllabes', '10 syllabes', '8 syllabes', '14 syllabes'], 0, 'Deux hémistiches de 6 syllabes.'],
        ['Des rimes ABBA sont :', ['embrassées', 'croisées', 'plates', 'suivies'], 0, 'ABAB : croisées ; AABB : plates.'],
        ['Un sonnet est composé de :', ['deux quatrains et deux tercets', 'quatre quatrains', 'trois tercets', 'un seul long paragraphe'], 0, 'Forme fixe : 14 vers.']] },
    { t: 'La dissertation littéraire',
      k: ['Analyser le sujet : mots clés, présupposés, enjeux ; en tirer une problématique.', 'Plan dialectique (thèse, antithèse, dépassement) ou thématique ; chaque partie : arguments + exemples précis tirés des œuvres.', 'Introduction : amorce, citation du sujet, problématique, annonce du plan ; conclusion : bilan et ouverture.'],
      q: [['La problématique, c’est :', ['la question que pose le sujet et à laquelle on répond', 'le résumé d’une œuvre', 'la première citation', 'le titre de la première partie'], 0, 'Elle guide tout le devoir.'],
        ['Un plan dialectique suit souvent :', ['thèse, antithèse, dépassement', 'introduction, conclusion', 'auteur, œuvre, date', 'description, narration'], 0, 'Il confronte des points de vue.'],
        ['Dans une dissertation, un exemple doit être :', ['précis et analysé', 'simplement cité sans commentaire', 'inventé', 'toujours tiré d’un film'], 0, 'L’exemple appuie et nuance l’argument.']] },
  ]);
  C('sup_psycho', 'L1', [
    { t: 'Psychologie clinique et psychopathologie',
      k: ['Classifications : DSM-5 (Association américaine de psychiatrie, 2013) et CIM-11 (OMS, en vigueur depuis 2022).', 'Entretien clinique : écoute, neutralité bienveillante, anamnèse (histoire du sujet), secret professionnel.', 'Grands ensembles : troubles anxieux, troubles de l’humeur (dépression, trouble bipolaire), troubles psychotiques (schizophrénie), troubles de la personnalité.'],
      q: [['Le DSM-5 est publié par :', ['l’Association américaine de psychiatrie', 'l’OMS', 'l’Inserm', 'l’Unesco'], 0, 'La CIM est publiée par l’OMS.'],
        ['L’anamnèse est :', ['le recueil de l’histoire du patient', 'un médicament', 'un test de mémoire', 'une phase du sommeil'], 0, 'Elle situe les troubles dans la trajectoire de vie.'],
        ['La schizophrénie fait partie des troubles :', ['psychotiques', 'anxieux', 'du sommeil', 'de l’apprentissage'], 0, 'Délires, hallucinations, désorganisation.']] },
  ]);

  /* ===================== VOIE TECHNO / PRO ===================== */
  C('design', '1re', [
    { t: 'Démarche de projet en design',
      k: ['Étapes : analyse de la demande et du cahier des charges, recherches (croquis, planche d’ambiance), choix d’une piste, maquette ou prototype, test, amélioration.', 'Design thinking : comprendre l’usager (empathie), définir le problème, imaginer, prototyper, tester.', 'Présenter un projet : intention, contraintes, réponses apportées, visuels lisibles.'],
      q: [['Le cahier des charges décrit :', ['les besoins et contraintes du projet', 'la facture finale', 'le CV du designer', 'les vacances de l’équipe'], 0, 'Il sert de référence tout au long du projet.'],
        ['Une planche d’ambiance (moodboard) sert à :', ['fixer une atmosphère visuelle', 'calculer un budget', 'écrire un contrat', 'tester un prototype'], 0, 'Couleurs, matières, images de référence.'],
        ['Le prototype permet de :', ['tester une solution avant de la produire', 'remplacer le cahier des charges', 'vendre directement le produit', 'éviter toute recherche'], 0, 'On l’évalue puis on l’améliore.']] },
    { t: 'Matériaux, procédés et écoconception',
      k: ['Familles : bois, métaux, verre, céramiques, textiles, plastiques (thermoplastiques refondables, thermodurcissables non refondables).', 'Procédés : moulage par injection, thermoformage, découpe laser, impression 3D par dépôt de fil fondu.', 'Écoconception : réduire l’impact sur tout le cycle de vie (analyse du cycle de vie), choisir des matériaux recyclables, faciliter la réparation.'],
      q: [['Un thermoplastique :', ['peut être refondu et remis en forme', 'ne peut jamais être recyclé', 'est un métal', 'durcit définitivement à la chaleur'], 0, 'Ex. PET, PLA, polypropylène.'],
        ['L’analyse du cycle de vie étudie :', ['l’impact d’un produit de sa fabrication à sa fin de vie', 'uniquement le prix', 'la durée d’un stage', 'la couleur du produit'], 0, 'Matières, fabrication, transport, usage, fin de vie.'],
        ['L’impression 3D par dépôt de fil fondu fonctionne :', ['couche par couche', 'en découpant un bloc', 'par soufflage de verre', 'par tissage'], 0, 'Fabrication additive.']] },
  ]);
  C('hotellerie', '1re', [
    { t: 'Techniques culinaires de base',
      k: ['Taillages : brunoise (très petits dés), julienne (fins bâtonnets), paysanne (fines tranches), mirepoix (gros dés pour fonds et sauces).', 'Fonds blanc et brun ; sauces mères : béchamel (roux blanc + lait), velouté (roux + fond blanc), espagnole, tomate, hollandaise (émulsion chaude).', 'Cuissons : pocher, sauter, griller, rôtir, braiser (cuisson lente, couverte, dans peu de liquide).'],
      q: [['La brunoise est une taille en :', ['très petits dés', 'longs bâtonnets', 'tranches fines', 'gros cubes'], 0, 'Environ 1 à 2 mm de côté.'],
        ['La béchamel est faite de :', ['roux blanc et lait', 'jaunes d’œufs et beurre', 'tomates et oignons', 'fond brun et vin'], 0, 'La hollandaise est une émulsion de jaunes et de beurre.'],
        ['Braiser, c’est cuire :', ['longuement, à couvert, avec peu de liquide', 'très vite à feu vif', 'dans beaucoup d’huile', 'à la vapeur sans liquide'], 0, 'Idéal pour les pièces de viande fermes.']] },
    { t: 'Réception et indicateurs de l’hébergement',
      k: ['Taux d’occupation (TO) = chambres occupées / chambres disponibles × 100.', 'Prix moyen chambre (PM) = CA hébergement / chambres occupées ; RevPAR = CA hébergement / chambres disponibles = TO × PM.', 'Réception : réservation, check-in, check-out, gestion des no-shows et du surbooking.'],
      q: [['Hôtel de 60 chambres, 45 occupées. Taux d’occupation :', ['75 %', '45 %', '60 %', '133 %'], 0, '45 / 60 = 0,75.'],
        ['CA hébergement 4 500 € pour 45 chambres occupées. Prix moyen :', ['100 €', '75 €', '4 500 €', '60 €'], 0, '4 500 / 45 = 100.'],
        ['Même hôtel (60 chambres). RevPAR :', ['75 €', '100 €', '45 €', '133 €'], 0, '4 500 / 60 = 75 € (ou 75 % × 100 €).']] },
  ]);
  C('pse', '2nde', [
    { t: 'Bruit et troubles musculo-squelettiques',
      k: ['Le bruit se mesure en décibels A, dB(A) ; doubler la source sonore ajoute 3 dB.', 'Au travail (sur 8 h) : 80 dB(A) → protections mises à disposition ; 85 dB(A) → port obligatoire ; 87 dB(A) = valeur limite à ne jamais dépasser (protections comprises).', 'TMS : douleurs des muscles, tendons et nerfs dues aux gestes répétitifs, efforts, mauvaises postures ; prévention par l’ergonomie, les pauses, l’aménagement du poste.'],
      q: [['À partir de quel niveau le port de protections auditives devient obligatoire ?', ['85 dB(A)', '60 dB(A)', '120 dB(A)', '40 dB(A)'], 0, '80 : mise à disposition ; 85 : port obligatoire ; 87 : limite.'],
        ['Deux machines identiques de 80 dB(A) fonctionnent ensemble. Niveau total :', ['83 dB(A)', '160 dB(A)', '80 dB(A)', '90 dB(A)'], 0, 'Les décibels ne s’additionnent pas : +3 dB quand on double la source.'],
        ['Une cause fréquente de TMS est :', ['la répétition des mêmes gestes', 'l’exposition au soleil', 'le manque de sommeil uniquement', 'le bruit'], 0, 'Ex. syndrome du canal carpien.']] },
  ]);
  C('si', '1re', [
    { t: 'Résistance des matériaux',
      k: ['Contrainte normale : σ = F / S (en Pa ou MPa, 1 MPa = 1 N/mm²).', 'Loi de Hooke (domaine élastique) : σ = E · ε, avec ε = ΔL / L₀ (allongement relatif) et E le module d’Young.', 'Condition de résistance : σ ≤ Re / s (Re : limite élastique, s : coefficient de sécurité).'],
      q: [['Une barre de section 100 mm² supporte 5 000 N. Contrainte :', ['50 MPa', '500 MPa', '0,02 MPa', '5 MPa'], 0, '5 000 / 100 = 50 N/mm².'],
        ['La loi de Hooke s’écrit :', ['σ = E · ε', 'σ = F · S', 'ε = E · σ', 'F = m · a'], 0, 'Valable dans le domaine élastique.'],
        ['Le coefficient de sécurité sert à :', ['garder une marge sous la limite élastique', 'augmenter la masse', 'mesurer la vitesse', 'calculer un prix'], 0, 'On dimensionne avec σ ≤ Re / s.']] },
    { t: 'Grandeurs électriques et énergie',
      k: ['Loi d’Ohm : U = R · I ; puissance P = U · I ; énergie E = P · t (J si t en s, Wh si t en h).', 'Loi des nœuds : somme des courants entrants = somme des courants sortants ; loi des mailles : somme des tensions = 0.', 'Rendement η = P_utile / P_absorbée (toujours < 1).'],
      q: [['R = 10 Ω, I = 2 A. Tension U :', ['20 V', '5 V', '0,2 V', '12 V'], 0, 'U = R · I.'],
        ['Un appareil de 2 000 W fonctionne 3 h. Énergie :', ['6 kWh', '600 Wh', '2 kWh', '6 000 kWh'], 0, '2 kW × 3 h.'],
        ['Un moteur absorbe 500 W et fournit 400 W. Rendement :', ['80 %', '125 %', '20 %', '90 %'], 0, '400 / 500.']] },
    { t: 'Acquisition et traitement de l’information',
      k: ['Capteurs TOR (tout ou rien : 0 ou 1) et analogiques (valeur continue).', 'Conversion analogique-numérique : un CAN de n bits donne 2ⁿ valeurs (10 bits → 1 024 valeurs).', 'Programme d’un microcontrôleur : initialisation puis boucle infinie (lire les entrées, décider, commander les sorties).'],
      q: [['Combien de valeurs différentes donne un CAN 10 bits ?', ['1 024', '10', '100', '512'], 0, '2¹⁰ = 1 024.'],
        ['Un fin de course (interrupteur de position) est un capteur :', ['TOR', 'analogique', 'actionneur', 'thermique'], 0, 'Il ne donne que deux états.'],
        ['La boucle principale d’un microcontrôleur :', ['se répète indéfiniment', 's’exécute une seule fois', 'ne lit jamais les capteurs', 'arrête le système'], 0, 'Ex. loop() sur Arduino.']] },
  ]);
  C('si', 'tle', [
    { t: 'Asservissements et systèmes bouclés',
      k: ['Boucle fermée : consigne, comparateur (écart = consigne − mesure), correcteur, actionneur, capteur en retour.', 'Performances : stabilité, précision (écart statique), rapidité (temps de réponse à 5 %), dépassement.', 'Correcteur proportionnel : plus rapide mais peut garder un écart ; une action intégrale annule l’écart statique.'],
      q: [['Le comparateur calcule :', ['l’écart entre la consigne et la mesure', 'la puissance du moteur', 'le rendement', 'la consigne'], 0, 'C’est l’entrée du correcteur.'],
        ['Quelle action annule l’écart statique ?', ['L’action intégrale', 'L’action proportionnelle seule', 'Supprimer le capteur', 'Augmenter la consigne'], 0, 'Elle accumule l’erreur dans le temps.'],
        ['Le temps de réponse à 5 % mesure :', ['la rapidité', 'la précision', 'la stabilité', 'le rendement'], 0, 'Temps pour rester dans ±5 % de la valeur finale.']] },
    { t: 'Transmission de puissance',
      k: ['Rapport de transmission : k = ω_sortie / ω_entrée ; pour deux engrenages : k = Z_menante / Z_menée.', 'Sans pertes, la puissance se conserve : P = C · ω ; un réducteur diminue la vitesse et augmente le couple.', 'Rendement global d’une chaîne = produit des rendements (0,9 × 0,95 ≈ 0,86).'],
      q: [['Pignon menant 20 dents, roue menée 60 dents. Rapport k :', ['1/3', '3', '1/2', '40'], 0, '20 / 60.'],
        ['Un réducteur de vitesse :', ['augmente le couple en sortie', 'augmente la vitesse et le couple', 'ne change rien', 'crée de l’énergie'], 0, 'P = Cω : si ω baisse, C augmente (aux pertes près).'],
        ['Deux étages de rendement 0,9 et 0,8. Rendement global :', ['0,72', '1,7', '0,85', '0,1'], 0, '0,9 × 0,8.']] },
    { t: 'Réseaux et communication des systèmes',
      k: ['Modèle en couches (TCP/IP) : chaque couche ajoute ses informations à la trame.', 'Adresse MAC (carte réseau, physique) et adresse IP (réseau, logique) ; masque de sous-réseau.', 'Bus et protocoles : I2C, bus CAN (automobile), Wi-Fi, Bluetooth ; débit en bit/s.'],
      q: [['L’adresse MAC identifie :', ['une carte réseau', 'un site web', 'un réseau entier', 'un logiciel'], 0, 'Adresse physique, en principe unique.'],
        ['Le bus CAN est très utilisé dans :', ['l’automobile', 'les montres mécaniques', 'les livres', 'la cuisine'], 0, 'Il relie les calculateurs d’un véhicule.'],
        ['Le débit se mesure en :', ['bits par seconde', 'volts', 'newtons', 'hertz par mètre'], 0, 'Ex. 100 Mbit/s.']] },
  ]);
})();
