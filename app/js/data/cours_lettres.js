/* COURS RÉDIGÉS (sans IA) — SVT, SES, philosophie, histoire, français, anglais */
const KL = REV.cours;

/* ===================== SVT ===================== */
KL('svt', 'tle', 'Génétique', {
  s: `Chaque parent ne transmet que la moitié de ses chromosomes. La **méiose** fabrique des gamètes tous différents grâce à deux « mélanges » : les chromosomes sont répartis au hasard, et des morceaux sont échangés entre chromosomes d'une même paire. C'est pour cela que deux frères et sœurs ne se ressemblent jamais tout à fait.`,
  c: `- Méiose : deux divisions successives à partir d'une cellule diploïde (2n) ⇒ 4 cellules haploïdes (n).
- **Brassage intrachromosomique** : crossing-over entre chromatides de chromosomes homologues en prophase I ⇒ nouvelles combinaisons d'allèles sur un même chromosome.
- **Brassage interchromosomique** : répartition aléatoire des chromosomes homologues en anaphase I ⇒ 2ⁿ combinaisons possibles.
- La fécondation réunit au hasard deux gamètes et amplifie la diversité.
- **Croisement test** (avec un homozygote récessif) : révèle les gamètes du parent testé. Gènes indépendants ⇒ 4 phénotypes à 25 % ; gènes liés ⇒ 2 phénotypes parentaux majoritaires et 2 recombinés minoritaires.`,
  m: `**Lire un croisement test** : 1) compter les phénotypes ; 2) s'ils sont équiprobables ⇒ gènes sur des chromosomes différents (brassage interchromosomique) ; 3) si deux sont majoritaires ⇒ gènes liés, les minoritaires viennent de crossing-over.`,
  p: ['Confondre anaphase I (séparation des homologues) et anaphase II (séparation des chromatides).', 'Oublier de justifier avec les proportions observées.'],
});
KL('svt', 'tle', 'Comportements', {
  s: `Quand on tape sous le genou, la jambe se lève toute seule : c'est un réflexe. Le message part du muscle étiré, va à la moelle épinière par un neurone et revient au muscle par un autre neurone, sans passer par le cerveau. Les neurones communiquent par des messagers chimiques au niveau des synapses.`,
  c: `- **Réflexe myotatique** : contraction d'un muscle en réponse à son propre étirement. Arc réflexe : récepteur (fuseau neuromusculaire) → neurone sensoriel → centre nerveux (moelle épinière) → motoneurone → effecteur (muscle).
- **Message nerveux** : potentiels d'action, tous de même amplitude ; l'intensité est codée par leur **fréquence**.
- **Synapse chimique** : arrivée des potentiels d'action ⇒ libération de neurotransmetteur ⇒ fixation sur des récepteurs ⇒ nouveau message (codé en concentration de neurotransmetteur).
- Motricité volontaire : cortex moteur ; **plasticité cérébrale** : les connexions se modifient avec l'apprentissage.`,
  m: `**Analyser un enregistrement** : comparer la fréquence des potentiels d'action avant et après stimulation ; plus l'étirement est fort, plus la fréquence augmente.`,
  p: ['Dire que l\'amplitude du potentiel d\'action augmente avec le stimulus : c\'est la fréquence.', 'Oublier que le réflexe ne passe pas par le cerveau.'],
});
KL('svt', 'tle', 'Le corps humain', {
  s: `Le sucre dans le sang (glycémie) doit rester autour de 1 g/L. Après un repas, le pancréas libère de l'**insuline**, qui fait entrer le glucose dans les cellules et le stocke. À jeun, il libère du **glucagon**, qui fait libérer le glucose stocké par le foie.`,
  c: `- Glycémie normale : environ 0,8 à 1,2 g/L.
- **Insuline** (cellules β des îlots de Langerhans) : hypoglycémiante ; stockage du glucose en glycogène (foie, muscles), entrée du glucose dans les cellules.
- **Glucagon** (cellules α) : hyperglycémiant ; glycogénolyse dans le foie.
- **Diabète de type 1** : destruction auto-immune des cellules β ⇒ plus d'insuline ⇒ traitement par injections.
- **Diabète de type 2** : insulinorésistance des cellules cibles ; facteurs génétiques et mode de vie.
- **Stress** : axe hypothalamus → hypophyse → glandes surrénales ; adrénaline (rapide) puis cortisol (plus lent).`,
  m: `**Interpréter un test d'hyperglycémie provoquée** : comparer la courbe d'un patient à celle d'une personne saine ; une glycémie qui reste élevée plusieurs heures oriente vers un diabète ; doser l'insuline pour distinguer type 1 (insuline basse) et type 2 (insuline normale ou élevée).`,
  p: ['Confondre glycogène (réserve) et glucagon (hormone).', 'Dire que le diabète de type 2 est dû à l\'absence d\'insuline.'],
});

/* ===================== SES ===================== */
KL('ses', 'tle', 'Croissance', {
  s: `La croissance, c'est l'augmentation durable de la production d'un pays (PIB). Elle vient de plus de travail, de plus de capital… et surtout du **progrès technique**, qui permet de produire plus avec autant. Mais elle a des limites, notamment écologiques.`,
  c: `- Mesure : taux de croissance du PIB réel (en volume).
- Sources : quantités de facteurs (travail, capital) et **productivité globale des facteurs** (PGF), liée au progrès technique.
- **Croissance endogène** : l'innovation, le capital humain, la recherche et les infrastructures publiques s'auto-entretiennent (externalités positives).
- **Institutions** : droits de propriété, État de droit, incitations à innover (brevets).
- Innovation et **destruction créatrice** (Schumpeter).
- Limites écologiques : épuisement des ressources, pollution ; soutenabilité faible (capitaux substituables) vs forte (capital naturel à préserver).`,
  m: `**Mobiliser un document** : citer une donnée chiffrée, la lire correctement (« selon l'INSEE, en 2024… »), puis l'interpréter et la relier à un mécanisme.`,
  p: ['Confondre PIB nominal et PIB réel.', 'Dire que la croissance est toujours synonyme de développement.'],
});
KL('ses', 'tle', 'Chômage', {
  s: `Être chômeur au sens du BIT, c'est être sans emploi, disponible et chercher activement. Il y a plusieurs chômages : faute de demande (les entreprises n'embauchent pas car elles vendent peu), à cause d'un coût du travail trop élevé, ou parce que les compétences ne correspondent pas aux postes.`,
  c: `- Taux de chômage = chômeurs / population active.
- **Chômage keynésien** : insuffisance de la demande anticipée.
- **Chômage classique** : coût du travail supérieur à la productivité.
- **Chômage structurel** : inadéquations (qualifications, géographie), rigidités, salaire d'efficience, asymétries d'information.
- **Chômage frictionnel** : temps de recherche entre deux emplois.
- Politiques : relance de la demande ; baisse du coût du travail (allègements de cotisations) ; formation ; flexibilisation du marché du travail.`,
  m: `**Plan possible de dissertation** « Comment expliquer le chômage ? » : I. Un chômage lié à la demande et au coût du travail ; II. Un chômage lié au fonctionnement du marché du travail.`,
  p: ['Confondre inactifs et chômeurs.', 'Oublier qu\'une politique de l\'emploi peut avoir des effets opposés selon le type de chômage.'],
});
KL('ses', 'tle', 'Commerce international', {
  s: `Les pays échangent parce qu'ils n'ont pas les mêmes ressources ni les mêmes savoir-faire. Selon Ricardo, chaque pays a intérêt à se spécialiser dans ce qu'il fait **relativement** le mieux, même s'il n'est le meilleur en rien.`,
  c: `- **Avantage comparatif** (Ricardo) : spécialisation selon la productivité relative.
- **Dotations factorielles** (modèle HOS) : un pays exporte les biens qui utilisent intensivement le facteur abondant chez lui.
- Commerce **intra-branche** entre pays proches : différenciation des produits, recherche de variété.
- Firmes multinationales et **chaînes de valeur mondiales** : fragmentation de la production.
- Effets : gains de pouvoir d'achat et de variété, mais inégalités (perdants dans les secteurs concurrencés) ; protectionnisme (droits de douane, quotas, normes).`,
  m: `**Exemple chiffré** : si le Portugal produit du vin relativement mieux que du drap par rapport à l'Angleterre, les deux gagnent à ce que le Portugal fasse du vin et l'Angleterre du drap.`,
  p: ['Confondre avantage absolu et avantage comparatif.', 'Oublier les effets du commerce sur les inégalités internes.'],
});

/* ===================== PHILOSOPHIE ===================== */
KL('philo', 'tle', 'Méthode', {
  s: `Une dissertation de philo n'est pas une récitation de cours : c'est une réflexion qui part d'une question difficile, montre pourquoi elle pose problème, et avance pas à pas vers une réponse argumentée, en s'appuyant sur des exemples et des auteurs.`,
  c: `### Dissertation
1. **Analyser le sujet** : définir chaque mot, repérer les présupposés (« peut-on… » : possibilité ? légitimité ?).
2. **Problématiser** : montrer la tension entre deux réponses également défendables.
3. **Plan progressif** (souvent en 3 parties) : chaque partie répond aux limites de la précédente.
4. **Argumenter** : une idée par paragraphe, un exemple précis, une référence expliquée (pas seulement citée).
5. **Introduction** : accroche, définitions, problème, annonce du plan. **Conclusion** : réponse claire à la question.
### Explication de texte
- Thèse de l'auteur, problème auquel il répond, structure du texte (mouvements), explication ligne à ligne des concepts et arguments, enjeux.`,
  m: `**Exemple d'analyse** : « Peut-on être heureux quand les autres ne le sont pas ? » (bac 2026). Tension : le bonheur paraît personnel (je peux être satisfait de ma vie) mais l'homme est un être social (le malheur d'autrui peut troubler, voire rendre indécent mon bonheur). Pistes : Épicure (bonheur intérieur), Aristote (l'homme, animal politique), Rousseau (pitié).`,
  p: ['Faire un catalogue d\'auteurs sans argumenter.', 'Répondre dès l\'introduction sans poser de problème.', 'Hors-sujet : traiter la notion au lieu de la question.'],
});
KL('philo', 'tle', 'La conscience', {
  s: `La conscience, c'est le fait de savoir ce que l'on fait et ce que l'on pense. Mais sommes-nous vraiment transparents à nous-mêmes ? Descartes pense que la conscience est la première certitude ; Freud montre qu'une part de nous nous échappe : l'inconscient.`,
  c: `- **Descartes** : le doute méthodique aboutit au cogito, « je pense, donc je suis » ; la conscience de soi est certaine.
- **Locke** : l'identité personnelle repose sur la mémoire et la conscience.
- **Freud** : l'inconscient psychique se manifeste par les rêves, les lapsus, les actes manqués ; « le moi n'est pas maître dans sa propre maison ».
- **Sartre** : critique de l'inconscient ; la **mauvaise foi** est un mensonge à soi-même pour fuir sa liberté.
- **Leibniz** : petites perceptions dont nous n'avons pas conscience.`,
  m: `**Sujet type** : « Suis-je ce que j'ai conscience d'être ? » I. La conscience semble me faire connaître ce que je suis (Descartes) ; II. Mais une part de moi m'échappe (Freud, Leibniz) ; III. Je suis aussi ce que je fais de moi (Sartre).`,
  p: ['Réduire l\'inconscient à « ce qu\'on oublie ».', 'Citer « je pense donc je suis » sans expliquer le doute qui y mène.'],
});
KL('philo', 'tle', 'La liberté', {
  s: `Être libre, est-ce faire tout ce qu'on veut ? Pas forcément : on peut faire ce qu'on veut en étant poussé par des causes qu'on ignore (envies, habitudes, société). Pour beaucoup de philosophes, la vraie liberté, c'est de se donner à soi-même des règles raisonnables.`,
  c: `- Liberté comme absence de contrainte vs liberté comme **autonomie**.
- **Spinoza** : les hommes se croient libres parce qu'ils sont conscients de leurs désirs mais ignorent les causes qui les déterminent.
- **Kant** : être libre, c'est obéir à la loi morale que la raison se donne ; **impératif catégorique**.
- **Rousseau** : « l'obéissance à la loi qu'on s'est prescrite est liberté ».
- **Sartre** : l'homme est « condamné à être libre » : il est responsable de ce qu'il fait de lui.
- Devoir : obligation morale ; conflit entre devoir et désir.`,
  m: `**Sujet type** : « Être libre, est-ce n'obéir à personne ? » I. La liberté semble s'opposer à toute obéissance ; II. Mais n'obéir à personne peut me livrer à mes passions (Spinoza) ; III. La liberté consiste à obéir à la loi que l'on se donne (Rousseau, Kant).`,
  p: ['Confondre liberté et licence (faire n\'importe quoi).', 'Oublier de distinguer libre arbitre et liberté politique.'],
});

/* ===================== HISTOIRE ===================== */
KL('hg', 'tle', 'La Seconde Guerre mondiale', {
  s: `De 1939 à 1945, la Seconde Guerre mondiale oppose les Alliés à l'Axe (Allemagne, Italie, Japon). C'est une guerre d'anéantissement : les civils sont visés, et les nazis organisent l'extermination des Juifs d'Europe, la Shoah. La France est vaincue en 1940 ; le régime de Vichy collabore, tandis que la Résistance s'organise.`,
  c: `- 1939 : invasion de la Pologne ; 1940 : défaite française, armistice, régime de Vichy (Pétain) ; appel du 18 juin (de Gaulle).
- 1941 : invasion de l'URSS ; Pearl Harbor ⇒ entrée en guerre des États-Unis.
- **Shoah** : ghettos, Einsatzgruppen, centres de mise à mort (Auschwitz-Birkenau) ; environ 6 millions de Juifs assassinés ; génocide des Tsiganes.
- Tournants : Stalingrad (1942-1943), débarquement de Normandie (6 juin 1944).
- 1945 : capitulation allemande (8 mai), bombes atomiques sur Hiroshima et Nagasaki, capitulation du Japon ; création de l'ONU ; procès de Nuremberg.`,
  m: `**Analyse de document** : présenter (nature, auteur, date, contexte), dégager les idées, les confronter à ses connaissances, identifier les limites (propagande, point de vue).`,
  p: ['Confondre camps de concentration et centres de mise à mort.', 'Oublier la dimension mondiale (Pacifique).'],
});
KL('hg', 'tle', 'Guerre froide', {
  s: `Après 1945, les États-Unis et l'URSS deviennent rivaux sans s'affronter directement : c'est la guerre froide. Deux modèles s'opposent (libéralisme et communisme). Les crises se multiplient (Berlin, Cuba) sous la menace nucléaire, jusqu'à l'effondrement de l'URSS en 1991.`,
  c: `- 1947 : doctrine Truman (endiguement) et plan Marshall ; doctrine Jdanov.
- Berlin : blocus (1948-1949), mur (1961-1989).
- Crise de Cuba (1962) : point culminant puis détente.
- Conflits périphériques : Corée, Viêt Nam, Afghanistan.
- **Décolonisation** : Inde (1947), Indochine (1954), Algérie (1962) ; conférence de Bandung (1955), non-alignement.
- Construction européenne : traité de Rome (1957, CEE).
- Fin : chute du mur (9 novembre 1989), disparition de l'URSS (décembre 1991).`,
  m: `**Réaliser une frise** : placer les crises et les phases (tensions, détente, reprise des tensions, fin) pour montrer l'évolution.`,
  p: ['Parler de guerre « froide » sans évoquer les conflits armés indirects.', 'Confondre la chute du mur (1989) et la fin de l\'URSS (1991).'],
});

/* ===================== FRANÇAIS ===================== */
KL('francais', '1re', 'Méthode : commentaire', {
  s: `Commenter un texte, c'est expliquer **comment** il produit un effet sur le lecteur. On ne résume pas : on repère des procédés (images, rythme, vocabulaire…) et on dit ce qu'ils signifient. Chaque remarque suit le trio : citation, procédé, interprétation.`,
  c: `1. Lire plusieurs fois ; noter le genre, le registre, la situation d'énonciation, le mouvement du texte.
2. Formuler une **problématique** : quelle est la visée ou la singularité du texte ?
3. Construire 2 ou 3 **axes** qui répondent à la problématique.
4. Rédiger chaque paragraphe : idée directrice → citations analysées → mini-conclusion.
5. **Introduction** : amorce, présentation de l'auteur et du texte, problématique, annonce du plan. **Conclusion** : bilan et ouverture.`,
  m: `**Exemple de micro-analyse** : « Je vis, je meurs ; je me brûle et me noie » (Louise Labé). L'**antithèse** et le **rythme binaire** traduisent les contradictions de la passion amoureuse : l'amour fait vivre et mourir à la fois.`,
  p: ['Paraphraser le texte.', 'Lister des figures de style sans les interpréter.'],
});
KL('francais', '2nde', 'Figures de style', {
  s: `Une figure de style est une façon d'écrire qui crée un effet : rapprocher deux choses (comparaison, métaphore), exagérer (hyperbole), atténuer (euphémisme), opposer (antithèse)… Au bac, il ne suffit pas de les nommer : il faut dire ce qu'elles apportent au texte.`,
  c: `- **Analogie** : comparaison (avec outil), métaphore (sans outil), personnification, allégorie.
- **Substitution** : métonymie, périphrase.
- **Insistance** : hyperbole, anaphore, gradation, accumulation.
- **Atténuation** : litote, euphémisme.
- **Opposition** : antithèse, oxymore, chiasme, paradoxe.
- **Sonorités** : allitération (consonnes), assonance (voyelles).`,
  m: `**Repérer puis interpréter** : « Cette obscure clarté qui tombe des étoiles » (Corneille) : oxymore ⇒ beauté paradoxale et mystérieuse de la nuit.`,
  p: ['Confondre comparaison et métaphore.', 'Confondre litote (dire moins pour suggérer plus) et euphémisme (adoucir).'],
});

/* ===================== ANGLAIS ===================== */
KL('anglais', '2nde', 'Grammaire : temps', {
  s: `En anglais, le choix du temps dépend de la façon dont on voit l'action. Le **prétérit** parle d'un passé terminé et daté (yesterday). Le **present perfect** fait le lien entre le passé et maintenant (I have lived here since 2020 : j'y vis encore). « be + -ing » montre une action en cours.`,
  c: `- Présent simple : habitude, vérité générale (She works every day).
- Présent be + -ing : action en cours (She is working now).
- Prétérit : action passée terminée, datée (I visited London in 2023).
- Present perfect (have + participe passé) : bilan présent d'une action passée ; avec since (point de départ) et for (durée) : I have known him for ten years.
- Past be + -ing : action en cours dans le passé, souvent interrompue (I was reading when he called).
- Futur : will (décision, prédiction), be going to (intention, indice présent).`,
  m: `**Choisir** : y a-t-il une date passée précise ? ⇒ prétérit. L'action continue-t-elle jusqu'à maintenant ou compte-t-elle pour maintenant ? ⇒ present perfect.`,
  p: ['Traduire « je vis ici depuis 2020 » par un présent simple : il faut I have lived here since 2020.', 'Utiliser le present perfect avec une date passée (yesterday, in 2010).'],
});
