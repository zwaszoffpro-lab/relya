/* Sujets réels du bac général, recopiés depuis les PDF officiels publiés sur éduscol
   (page « Annales des épreuves du baccalauréat des voies générale et technologique »).
   Codes : ME Métropole, AN Amérique du Nord, AG Antilles-Guyane, JA Asie, PO Polynésie, G1 Centres étrangers, NC Nouvelle-Calédonie.
   Les entrées marquées presse:true n'ont pas été relues dans un PDF officiel (relevées dans la presse). */
(function () {
  const E = 'https://eduscol.education.gouv.fr/5199/annales-des-epreuves-du-baccalaureat-des-voies-generale-et-technologique';
  const philo = [
    [2026, 'Métropole', '26-PHGEME1', ['Avons-nous la maîtrise de nos paroles ?', 'Peut-on être heureux quand les autres ne le sont pas ?'], 'Nietzsche, Humain, trop humain (1878)'],
    [2026, 'Métropole (sujet 2)', '26-PHGEME2', ['La connaissance de la vérité exclut-elle le doute ?', 'Faire son devoir, est-ce lutter contre soi-même ?'], 'Nietzsche, Considérations inactuelles, II (1874)'],
    [2026, 'Amérique du Nord', '26-PHGEAN1', ['La science doit-elle être utile ?', 'L\'artiste sait-il ce qu\'il fait ?'], 'Freud, L\'Avenir d\'une illusion (1927)'],
    [2026, 'Asie', '26-PHGEJA1', ['Sommes-nous prisonniers du langage ?', 'Faut-il être inconscient pour être heureux ?'], 'Tocqueville, De la démocratie en Amérique (1840)'],
    [2026, 'Antilles-Guyane', '26-PHGEAG1', ['Revient-il principalement à l\'État de lutter contre l\'injustice ?', 'Peut-on concevoir une humanité sans religion ?'], 'Iris Murdoch, La Souveraineté du bien (1970)'],
    [2026, 'Polynésie', '26-PHGEPO1', ['Faut-il résister à l\'État ?', 'Apprend-on à faire usage de sa raison ?'], 'Iris Murdoch, La Souveraineté du bien (1970)'],
    [2026, 'Centres étrangers', '26-PHGEG11', ['Peut-on être certain d\'avoir bien agi ?', 'La nature a-t-elle besoin de nous ?'], 'Simone Weil, La Condition ouvrière'],
    [2025, 'Métropole', '25-PHGEME1', ['Notre avenir dépend-il de la technique ?', 'La vérité est-elle toujours convaincante ?'], 'John Rawls, Théorie de la justice (1971)'],
    [2025, 'Métropole (sujet 2)', '25-PHGEME2', ['Devons-nous lutter contre le temps ?', 'Faut-il suivre sa raison pour agir moralement ?'], 'John Stuart Mill, De la liberté (1859)'],
    [2025, 'Amérique du Nord', '25-PHGEAN1', ['Une œuvre d\'art doit-elle toujours plaire ?', 'Suffit-il de faire son devoir pour être juste ?'], 'Sartre, L\'Être et le Néant (1943)'],
    [2025, 'Asie', '25-PHGEJA1', ['La justice a-t-elle besoin de la force ?', 'La science nous éloigne-t-elle de la réalité ?'], 'Sartre, Qu\'est-ce que la littérature ? (1948)'],
    [2025, 'Antilles-Guyane', '25-PHGEAG1', ['La technique nous fait-elle gagner du temps ?', 'Existe-t-il des vérités inutiles ?'], 'Aristote, Éthique à Nicomaque'],
    [2025, 'Polynésie', '25-PHGEPO1', ['La fréquentation des œuvres d\'art est-elle une perte de temps ?', 'Peut-on combattre une croyance par le raisonnement ?'], 'Platon, Les Lois'],
    [2025, 'Centres étrangers', '25-PHGEG11', ['Peut-on douter des pouvoirs de la raison ?', 'L\'art peut-il nous apprendre à voir le monde autrement ?'], 'Bentham, Traités de législation civile et pénale (1802)'],
    [2025, 'Nouvelle-Calédonie', '25-PHGENC1', ['L\'art n\'est-il qu\'un loisir ?', 'A-t-on à se libérer du passé ?'], 'Platon, La République'],
    [2024, 'Métropole', '24-PHGEME1', ['La science peut-elle satisfaire notre besoin de vérité ?', 'L\'État nous doit-il quelque chose ?'], 'Simone Weil, La Condition ouvrière (1943)'],
    [2024, 'Amérique du Nord', '24-PHGEAN1', ['Comment être heureux, si rien ne dure ?', 'Peut-on parler sans savoir ?'], 'Épictète, Entretiens'],
    [2024, 'Asie', '24-PHGEJA1', ['Faut-il se battre pour la vérité ?', 'Doit-on se libérer de soi-même ?'], 'Alain, « Des Poètes », in Humanités (1946)'],
    [2024, 'Antilles-Guyane', '24-PHGEAG1', ['Puis-je savoir si j\'ai raison ?', 'L\'égalité garantit-elle la justice ?'], 'Simone de Beauvoir, Pour une morale de l\'ambiguïté (1947)'],
    [2023, 'Métropole', null, ['Le bonheur est-il affaire de raison ?'], null, true],
    [2022, 'Asie', '22-PHGEJA1', ['L\'homme est-il une exception dans la nature ?', 'Toute prise de conscience est-elle libératrice ?'], 'Tocqueville, De la démocratie en Amérique (1840)'],
    [2022, 'Métropole (remplacement)', '22-PHGEME3', ['Le droit est-il la mesure des actions justes et injustes ?', 'Les objets techniques satisfont-ils nos besoins ?'], 'Locke, Essai sur l\'entendement humain (1694)'],
    [2022, 'Métropole', null, ['Les pratiques artistiques transforment-elles le monde ?'], null, true],
  ];
  const ses = [
    [2026, 'Métropole, jour 1', '26-SESJ1ME1', 'Comment les questions environnementales peuvent-elles devenir un problème public ?', 'vous montrerez que la productivité des firmes sous-tend la compétitivité d\'un pays, c\'est-à-dire son aptitude à exporter.'],
    [2026, 'Métropole, jour 2', '26-SESJ2ME1', 'Dans quelle mesure la politique européenne de la concurrence atteint-elle ses objectifs ?', 'vous montrerez que le revenu et le diplôme ne sont pas les seuls facteurs qui structurent et hiérarchisent l\'espace social.'],
    [2026, 'Amérique du Nord, jour 1', '26-SESJ1AN1', 'Quelles sont les sources de la croissance économique ?', 'vous montrerez que le numérique brouille les frontières du travail et transforme l\'emploi ainsi que les relations d\'emploi.'],
    [2026, 'Amérique du Nord, jour 2', '26-SESJ2AN1', 'L\'action des pouvoirs publics pour lutter contre le changement climatique est-elle efficace ?', 'vous montrerez que les évolutions des formes d\'organisation du travail ont des effets positifs et négatifs sur les conditions de travail.'],
    [2026, 'Asie, jour 1', '26-SESJ1JA1', 'Les ressources et configurations familiales suffisent-elles à expliquer la mobilité sociale ?', 'vous montrerez que lorsque le chômage est conjoncturel, les politiques macroéconomiques de soutien de la demande globale permettent de lutter contre.'],
    [2026, 'Centres étrangers, jour 1', '26-SESJ1G11', 'L\'engagement politique des individus s\'explique-t-il seulement par les variables sociodémographiques ?', 'vous montrerez que la mise en œuvre dans la zone euro de la politique monétaire et des politiques budgétaires soulève des difficultés.'],
    [2025, 'Métropole, jour 1 (sujet 1)', '25-SESJ1ME1', 'Dans quelle mesure les politiques monétaire et budgétaires parviennent-elles à agir sur la conjoncture des pays membres de la zone euro ?', 'vous montrerez que la structure socioprofessionnelle en France s\'est transformée depuis la seconde moitié du vingtième siècle.'],
    [2025, 'Métropole, jour 1 (sujet 2)', '25-SESJ1ME2', 'Comment les pouvoirs publics peuvent-ils agir pour faire face au changement climatique ?', 'vous montrerez que la politique monétaire et les politiques budgétaires mises en œuvre dans la zone euro se heurtent à des difficultés.'],
    [2025, 'Métropole, jour 2', '25-SESJ2ME1', 'Une approche en termes de classes sociales suffit-elle à rendre compte de la structure de la société française actuelle ?', 'vous montrerez que le recours au protectionnisme peut présenter des avantages.'],
    [2025, 'Amérique du Nord, jour 1', '25-SESJ1AN1', 'Comment expliquer et réduire le chômage structurel ?', 'vous montrerez que l\'évolution des formes d\'organisation du travail a des effets positifs et négatifs sur les conditions de travail.'],
    [2025, 'Asie, jour 1', '25-SESJ1JA1', 'Les classes sociales sont-elles le seul élément de structuration de la société française actuelle ?', 'vous montrerez que la lutte contre le chômage nécessite la mise en œuvre de différentes politiques.'],
    [2025, 'Asie, jour 2', '25-SESJ2JA1', 'Quels sont les effets et limites des principaux instruments dont disposent les pouvoirs publics face aux externalités négatives sur l\'environnement ?', 'vous montrerez que la mobilité sociale peut s\'expliquer par différents facteurs.'],
  ];
  const svt = [
    [2026, 'Métropole, jour 1', '26-SVTJ1ME1', ['Stress et fuite', 'Effets d\'éruptions volcaniques majeures sur la température atmosphérique']],
    [2026, 'Métropole, jour 2', '26-SVTJ2ME1', ['L\'utilisation des isotopes en sciences de la Terre', 'L\'effet incrétine']],
    [2026, 'Amérique du Nord, jour 1', '26-SVTJ1AN1', ['La reproduction sexuée, une source de diversité', 'Conséquences du changement climatique et applications biotechnologiques']],
    [2026, 'Amérique du Nord, jour 2', '26-SVTJ2AN1', ['Mécanismes de diversification du vivant autres que les brassages génétiques', 'Histoire de l\'évolution des Angiospermes']],
    [2026, 'Asie, jour 1', '26-SVTJ1JA1', ['Métabolisme et évolution chez les Eucaryotes', 'Régénération des fibres musculaires']],
    [2026, 'Centres étrangers, jour 1', '26-SVTJ1G11', ['Génétique de la reproduction sexuée et sélection des plantes', 'Un médicament anti-diabétique pour traiter les symptômes de la maladie de Parkinson ?']],
    [2025, 'Métropole, jour 1', '25-SVTJ1ME1', ['Le végétal chlorophyllien et l\'eau', 'Le climat au Dryas récent']],
    [2025, 'Métropole, jour 2', '25-SVTJ2ME1', ['Production de substances organiques chez les plantes domestiquées', 'Génétique et robe claire d\'un poulain']],
    [2025, 'Amérique du Nord, jour 1', '25-SVTJ1AN1', ['Les conséquences d\'une lésion cérébrale', 'Le méliphage régent : une espèce en danger critique d\'extinction']],
    [2025, 'Asie, jour 1', '25-SVTJ1JA1', ['Âge d\'une ancienne chaîne de montagnes', 'Lutte biologique contre l\'oïdium du blé']],
    [2025, 'Asie, jour 2', '25-SVTJ2JA1', ['Histoire d\'un domaine océanique']],
    [2024, 'Métropole, jour 1', '24-SVTJ1ME1', ['Les pigments des plantes à fleurs', 'Stress et transit intestinal']],
    [2024, 'Métropole, jour 2', '24-SVTJ2ME1', ['Tumeur cérébrale et motricité', 'Température et germination des graines']],
    [2024, 'Amérique du Nord, jour 1', '24-SVTJ1AN1', ['Endosymbioses et métabolismes énergétiques', 'Le syndrome de Guillain-Barré']],
    [2024, 'Asie, jour 1', '24-SVTJ1JA1', ['Datation et climat', 'Thermogénèse chez la souris']],
  ];
  const francais = [
    [2026, 'Métropole (sujet 1)', '26-FRGEME1', ['La littérature d\'idées du XVIe au XVIIIe siècle', 'Louise d\'Épinay, Histoire de Madame de Montbrillant (1818)'], 'La poésie du XIXe au XXIe siècle', [
      ['Rimbaud, Cahier de Douai', 'Émancipations créatrices', 'Dans le Cahier de Douai, est-ce seulement par la révolte que Rimbaud s\'émancipe ?'],
      ['Ponge, La Rage de l\'expression', 'Dans l\'atelier du poète', 'Selon un critique, Francis Ponge est un « mécanicien » qui cherche à « réparer, articuler, faire fonctionner ». Cette citation éclaire-t-elle votre lecture de La Rage de l\'expression ?'],
      ['Hélène Dorion, Mes forêts', 'La poésie, la nature, l\'intime', 'Dans Les corridors du temps (1988), Hélène Dorion écrit : « L\'arbre grince sous la force du vent. Je marche vers cet arbre qui a quelque chose à dire de l\'humain. » Cette citation éclaire-t-elle votre lecture de Mes forêts ?']]],
    [2026, 'Métropole (sujet 2)', '26-FRGEME2', ['Le roman et le récit du Moyen Âge au XXIe siècle', 'Judith Gautier, Iskender – histoire persane (1886)'], 'Le théâtre du XVIIe au XXIe siècle', [
      ['Corneille, Le Menteur', 'Mensonge et comédie', 'Dans Le Menteur, ceux à qui l\'on ment sont-ils à plaindre ?'],
      ['Musset, On ne badine pas avec l\'amour', 'Les jeux du cœur et de la parole', 'Dans On ne badine pas avec l\'amour, les personnages ne sont-ils animés que par la peur de perdre ?'],
      ['Nathalie Sarraute, Pour un oui ou pour un non', 'Théâtre et dispute', 'Un critique écrit que « le théâtre de Sarraute n\'est pas, comme on l\'a souvent cru, un théâtre du “non-dit”, mais celui du “trop dit”. » Cette citation éclaire-t-elle votre lecture de Pour un oui ou pour un non ?']]],
    [2026, 'Antilles-Guyane', '26-FRGEAG1', ['La littérature d\'idées du XVIe au XVIIIe siècle', 'Madame d\'Aulnoy, Contes des fées, « L\'Oiseau bleu » (1697)'], 'La poésie du XIXe au XXIe siècle', [
      ['Rimbaud, Cahier de Douai', 'Émancipations créatrices', 'Selon vous, dans le Cahier de Douai, l\'émancipation du poète ne vient-elle que de ses refus ?'],
      ['Ponge, La Rage de l\'expression', 'Dans l\'atelier du poète', 'Selon vous, le livre La Rage de l\'expression est-il seulement le carnet d\'un observateur du monde qui l\'entoure ?'],
      ['Hélène Dorion, Mes forêts', 'La poésie, la nature, l\'intime', 'Selon vous, le livre Mes forêts propose-t-il l\'expérience d\'une relation heureuse à la nature ?']]],
    [2025, 'Métropole (sujet 1)', '25-FRGEME1', ['Le roman et le récit du Moyen Âge au XXIe siècle', 'Barbey d\'Aurevilly, L\'Ensorcelée, chapitre 1 (1854)'], 'Le théâtre du XVIIe au XXIe siècle', [
      ['Corneille, Le Menteur', 'Mensonge et comédie', 'Selon vous, dans la comédie Le Menteur, l\'art du mensonge est-il toujours maîtrisé ?'],
      ['Musset, On ne badine pas avec l\'amour', 'Les jeux du cœur et de la parole', 'Les personnages s\'affrontent-ils sérieusement dans On ne badine pas avec l\'amour ?'],
      ['Nathalie Sarraute, Pour un oui ou pour un non', 'Théâtre et dispute', 'Un critique remarque que, dans Pour un oui ou pour un non, « le dialogue est toujours, en fin de compte, un jeu dans lequel tous les coups sont permis. » Cette citation éclaire-t-elle votre lecture de la pièce ?']]],
    [2025, 'Métropole (sujet 2)', '25-FRGEME2', ['Le théâtre du XVIIe au XXIe siècle', 'Racine, Alexandre le Grand, acte I, scène 2 (1665)'], 'Le roman et le récit du Moyen Âge au XXIe siècle', [
      ['Abbé Prévost, Manon Lescaut', 'Personnages en marge, plaisirs du romanesque', 'Selon un critique, Manon Lescaut « incarne la revanche du plaisir et du désir sur le devoir et sur la loi. » Cette affirmation correspond-elle à votre lecture du roman ?'],
      ['Balzac, La Peau de chagrin', 'Les romans de l\'énergie : création et destruction', 'D\'après votre lecture, l\'excès est-il toujours destructeur dans La Peau de chagrin ?'],
      ['Colette, Sido suivi de Les Vrilles de la vigne', 'La célébration du monde', 'La célébration du monde s\'apparente-t-elle à un spectacle dans Sido et Les Vrilles de la vigne ?']]],
    [2024, 'Métropole', '24-FRGEME1', ['Le roman et le récit du Moyen Âge au XXIe siècle', 'Claire de Duras, Édouard (1825)'], 'La poésie du XIXe au XXIe siècle', [
      ['Rimbaud, Cahier de Douai', 'Émancipations créatrices', 'Dans le poème « Sensation », Arthur Rimbaud écrit : « j\'irai loin, bien loin ». Selon vous, le Cahier de Douai répond-il à ce projet ?'],
      ['Ponge, La Rage de l\'expression', 'Dans l\'atelier du poète', 'Selon un critique, La Rage de l\'expression donne à voir « l\'écriture en plein travail et se regardant travailler ». Cette citation éclaire-t-elle votre lecture de l\'œuvre ?'],
      ['Hélène Dorion, Mes forêts', 'La poésie, la nature, l\'intime', 'Dans Mes forêts, Hélène Dorion écrit : « mes forêts racontent une histoire ». En quoi cette citation éclaire-t-elle votre lecture de l\'œuvre ?']]],
    [2024, 'Asie', '24-FRGEJA1', ['La littérature d\'idées du XVIe au XVIIIe siècle', 'Madame de Lambert'], 'Le roman et le récit du Moyen Âge au XXIe siècle', [
      ['Abbé Prévost, Manon Lescaut', 'Personnages en marge, plaisirs du romanesque', 'Dans Manon Lescaut, le plaisir du romanesque tient-il à la manipulation ?'],
      ['Balzac, La Peau de chagrin', 'Les romans de l\'énergie : création et destruction', 'Tout est-il voué à la disparition dans La Peau de chagrin ?'],
      ['Colette, Sido suivi de Les Vrilles de la vigne', 'La célébration du monde', '« Colette ravale ses larmes pour mieux croquer la vie » écrit une critique. La célébration du monde dans Sido et dans Les Vrilles de la vigne suppose-t-elle d\'en nier la tristesse ?']]],
    [2023, 'Métropole', '23-FRGEME1', ['La littérature d\'idées du XVIe au XVIIIe siècle', 'Diderot, Salon de 1767'], 'Le roman et le récit du Moyen Âge au XXIe siècle', [
      ['Abbé Prévost, Manon Lescaut', 'Personnages en marge, plaisirs du romanesque', 'Le plaisir de lire Manon Lescaut ne tient-il qu\'au récit d\'une passion amoureuse ?'],
      ['Balzac, La Peau de chagrin', 'Les romans de l\'énergie : création et destruction', 'Peut-on lire La Peau de chagrin comme le tableau d\'un monde exténué ?'],
      ['Colette, Sido suivi de Les Vrilles de la vigne', 'La célébration du monde', 'Peut-on considérer Sido et Les Vrilles de la vigne comme des œuvres de l\'émerveillement ?']]],
  ];

  /* Une liste d'exercices d'entraînement : chaque élément = un énoncé qu'on peut préparer. */
  const L = [];
  philo.forEach(([annee, centre, code, sujets, texte, presse]) => {
    sujets.forEach((q) => L.push({ m: 'philo', annee, centre, code, presse: !!presse, type: 'Dissertation', q }));
    if (texte) L.push({ m: 'philo', annee, centre, code, type: 'Explication de texte', q: 'Expliquer un texte de ' + texte, texte });
  });
  ses.forEach(([annee, centre, code, dis, ec]) => {
    L.push({ m: 'ses', annee, centre, code, type: 'Dissertation', q: dis });
    L.push({ m: 'ses', annee, centre, code, type: 'Épreuve composée, partie 3', q: 'À l\'aide de vos connaissances et du dossier documentaire, ' + ec });
  });
  svt.forEach(([annee, centre, code, ex]) => ex.forEach((q, i) => L.push({ m: 'svt', annee, centre, code, type: i ? 'Exercice 2 (raisonnement sur documents)' : 'Exercice 1 (texte argumenté)', q })));
  francais.forEach(([annee, centre, code, com, objDis, dis]) => {
    L.push({ m: 'francais', annee, centre, code, type: 'Commentaire', q: 'Commenter un extrait de ' + com[1], objet: com[0] });
    dis.forEach(([oeuvre, parcours, q]) => L.push({ m: 'francais', annee, centre, code, type: 'Dissertation', q, oeuvre, parcours, objet: objDis }));
  });

  REV.sujetsBac = {
    source: E,
    liste: L,
    matieres: { philo: 'Philosophie', ses: 'SES', svt: 'SVT', francais: 'Français' },
    /* mots de l'énoncé → début du titre d'un chapitre de l'appli à relire */
    liens: {
      philo: [['bonheur|heureux', 'Le bonheur'], ['liberté|libre|libérer|devoir|moral|agir', 'La liberté'], ['vérité|convaincant|science|raison|doute|croyance|certain|savoir', 'La vérité'], ['conscience|inconscient', 'La conscience'],
        ['technique|avenir', 'L\'art, la technique'], ['art|artiste|œuvre', 'L\'art, la technique'], ['juste|justice|droit|état|égalité|injustice|force', 'L\'État'], ['langage|paroles|parler|religion|nature|temps|passé', 'Le langage']],
      ses: [['croissance|productivité|innovation', 'Croissance'], ['commerce|protectionnisme|compétitivité|exporter', 'Commerce'], ['chômage|emploi|travail', 'Chômage'],
        ['monétaire|budgétaire|zone euro|conjoncture|concurrence', 'Crises financières'], ['classe|mobilité|socioprofessionnelle|espace social|famil', 'Structure sociale'], ['engagement|politique des individus', 'Engagement'], ['climat|environnement|externalit', 'Action publique']],
      svt: [['génétique|reproduction|brassage|diversi|sélection|évolution|poulain|angiosperme|espèce', 'Génétique'], ['isotope|datation|montagne|océanique|âge', 'Géologie'], ['plante|végétal|pigment|germination|graine|oïdium|blé', 'De la plante'],
        ['cérébral|motricité|fuite|nerv|musculaire|parkinson|guillain|lésion|tumeur', 'Comportements'], ['stress|glycémie|diab|incrétine|transit|thermogénèse|métabolisme', 'Le corps humain'], ['climat|dryas|volcan|température', 'Climats']],
      francais: [],
    },
    niveau: { philo: 'tle', ses: 'tle', svt: 'tle', francais: '1re' },
  };
})();
