/* NOTIONS — Prépa, licence, master */
const NS = REV.notions;

NS('cpge_maths', 'cpge', 'Analyse', [
  ['Développement limité', 'Approximation polynomiale d\'une fonction au voisinage d\'un point avec un reste o(xⁿ).'],
  ['Équivalence', 'f ~ g en a si f/g → 1 ; permet de calculer des limites.'],
  ['Série numérique', 'Suite des sommes partielles Sₙ = u₀ + … + uₙ ; elle converge si Sₙ a une limite finie.'],
  ['Règle de d\'Alembert', 'Si |uₙ₊₁/uₙ| → ℓ < 1, la série converge absolument ; si ℓ > 1, elle diverge.'],
  ['Série entière', 'Σ aₙxⁿ ; converge pour |x| < R (rayon de convergence).'],
  ['Critère des séries alternées', 'Σ(−1)ⁿaₙ converge si aₙ décroît vers 0.'],
]);
NS('cpge_maths', 'cpge', 'Algèbre linéaire', [
  ['Espace vectoriel', 'Ensemble muni d\'une addition et d\'une multiplication par un scalaire vérifiant 8 axiomes.'],
  ['Base', 'Famille libre et génératrice ; son cardinal est la dimension.'],
  ['Théorème du rang', 'dim E = rg f + dim Ker f pour f linéaire de E (dimension finie) vers F.'],
  ['Valeur propre', 'λ tel qu\'il existe x ≠ 0 avec f(x) = λx.'],
  ['Diagonalisable', 'Il existe une base de vecteurs propres ; la matrice est semblable à une matrice diagonale.'],
  ['Polynôme caractéristique', 'χ(X) = det(X·I − A) ; ses racines sont les valeurs propres.'],
  ['Théorème spectral', 'Toute matrice symétrique réelle est diagonalisable dans une base orthonormée.'],
]);
NS('cpge_maths', 'cpge', 'Probabilités', [
  ['Loi géométrique', 'Rang du premier succès : P(X = k) = (1 − p)ᵏ⁻¹p ; E = 1/p.'],
  ['Loi de Poisson', 'P(X = k) = e^(−λ)λᵏ/k! ; E = V = λ.'],
  ['Covariance', 'Cov(X, Y) = E(XY) − E(X)E(Y).'],
  ['Inégalité de Markov', 'P(X ≥ a) ≤ E(X)/a pour X positive.'],
]);
NS('cpge_phys', 'cpge', 'Mécanique', [
  ['Moment cinétique', 'L⃗ = OM⃗ ∧ mv⃗ ; sa dérivée égale le moment des forces.'],
  ['Oscillateur harmonique', 'ẍ + ω₀²x = 0 : oscillations sinusoïdales de pulsation ω₀.'],
  ['Facteur de qualité', 'Q : mesure de l\'amortissement d\'un oscillateur.'],
]);
NS('cpge_phys', 'cpge', 'Électrocinétique', [
  ['Filtre passe-bas', 'Laisse passer les basses fréquences et atténue les hautes.'],
  ['Fonction de transfert', 'H(jω) = s/e en régime sinusoïdal.'],
  ['Équations de Maxwell', 'Quatre équations qui régissent les champs électrique et magnétique.'],
  ['Loi de Faraday', 'e = −dΦ/dt : une variation de flux magnétique induit une force électromotrice.'],
]);
NS('cpge_phys', 'cpge', 'Thermodynamique', [
  ['Entropie', 'Grandeur d\'état S mesurant le désordre ; elle augmente pour un système isolé (2nd principe).'],
  ['Cycle de Carnot', 'Cycle réversible de rendement maximal η = 1 − T_f/T_c.'],
  ['Enthalpie', 'H = U + pV ; ΔH = Q à pression constante.'],
]);
NS('sup_maths', 'L1', 'Analyse réelle', [
  ['Limite (ε-δ)', 'lim(x→a) f(x) = ℓ si pour tout ε > 0, il existe δ > 0 tel que |x − a| < δ ⇒ |f(x) − ℓ| < ε.'],
  ['Théorème de Rolle', 'f continue sur [a, b], dérivable sur ]a, b[, f(a) = f(b) ⇒ il existe c avec f′(c) = 0.'],
  ['Accroissements finis', 'Il existe c ∈ ]a, b[ tel que f(b) − f(a) = f′(c)(b − a).'],
  ['Formule de Taylor', 'f(x) = Σ f⁽ᵏ⁾(a)(x − a)ᵏ/k! + reste.'],
  ['Borne supérieure', 'Plus petit des majorants d\'une partie de ℝ.'],
]);
NS('sup_maths', 'L1', 'Algèbre linéaire', [
  ['Application linéaire', 'f(λx + y) = λf(x) + f(y).'],
  ['Noyau', 'Ker f = {x : f(x) = 0} ; f injective ⇔ Ker f = {0}.'],
  ['Déterminant', 'Nombre associé à une matrice carrée, non nul ⇔ matrice inversible.'],
  ['Pivot de Gauss', 'Méthode de résolution des systèmes linéaires par opérations sur les lignes.'],
]);
NS('sup_maths', 'L1', 'Logique', [
  ['Contraposée', '« A ⇒ B » équivaut à « non B ⇒ non A ».'],
  ['Raisonnement par l\'absurde', 'Supposer le contraire et aboutir à une contradiction.'],
  ['Injection', 'Deux éléments distincts ont des images distinctes.'],
  ['Surjection', 'Tout élément de l\'ensemble d\'arrivée a au moins un antécédent.'],
  ['Bijection', 'Injective et surjective : chaque élément d\'arrivée a exactement un antécédent.'],
]);
NS('sup_maths', 'L2', 'Probabilités', [
  ['Loi normale', 'Loi à densité en cloche N(μ, σ²) ; 95 % des valeurs dans [μ − 1,96σ ; μ + 1,96σ].'],
  ['Théorème central limite', 'La moyenne de n variables i.i.d. suit approximativement une loi normale pour n grand.'],
  ['Intervalle de confiance', 'Intervalle qui contient le paramètre inconnu avec une probabilité donnée (ex. 95 %).'],
  ['Estimateur sans biais', 'Estimateur dont l\'espérance égale le paramètre estimé.'],
]);
NS('sup_maths', 'L3', 'Topologie', [
  ['Espace métrique', 'Ensemble muni d\'une distance.'],
  ['Compact', 'Toute suite admet une sous-suite convergente (dans ℝⁿ : fermé et borné).'],
  ['Espace complet', 'Toute suite de Cauchy converge.'],
  ['Différentielle', 'Application linéaire qui approche f au voisinage d\'un point.'],
]);
NS('sup_maths', 'L3', 'Intégration de Lebesgue', [
  ['Mesure', 'Fonction qui attribue une « taille » aux parties mesurables (σ-additive).'],
  ['Convergence dominée', 'Si fₙ → f et |fₙ| ≤ g intégrable, alors ∫fₙ → ∫f.'],
  ['Théorème de Fubini', 'Permet d\'intervertir l\'ordre d\'intégration sous hypothèse d\'intégrabilité.'],
]);
NS('sup_phys', 'L3', 'Mécanique quantique', [
  ['Fonction d\'onde', 'ψ décrit l\'état d\'une particule ; |ψ|² est une densité de probabilité.'],
  ['Équation de Schrödinger', 'iħ ∂ψ/∂t = Ĥψ : évolution de la fonction d\'onde.'],
  ['Principe d\'incertitude', 'Δx·Δp ≥ ħ/2 : position et quantité de mouvement ne peuvent être connues exactement ensemble.'],
  ['Effet tunnel', 'Une particule peut franchir une barrière de potentiel supérieure à son énergie.'],
]);
NS('sup_phys', 'L3', 'Physique statistique', [
  ['Distribution de Boltzmann', 'P(E) ∝ e^(−E/kT) à l\'équilibre thermique.'],
  ['Fonction de partition', 'Z = Σ e^(−Eᵢ/kT) ; on en déduit les grandeurs thermodynamiques.'],
]);
NS('sup_info', 'L1', 'Algorithmique', [
  ['Complexité', 'Nombre d\'opérations en fonction de la taille n des données, noté O(…).'],
  ['Algorithme', 'Suite finie d\'instructions qui résout un problème.'],
  ['Récursivité', 'Fonction qui s\'appelle elle-même avec un cas de base.'],
]);
NS('sup_info', 'L2', 'Bases de données', [
  ['Normalisation', 'Découpage des tables pour éviter les redondances (1NF, 2NF, 3NF).'],
  ['Transaction', 'Suite d\'opérations exécutée entièrement ou pas du tout (propriétés ACID).'],
  ['Index', 'Structure qui accélère les recherches dans une table.'],
]);
NS('sup_info', 'L3', 'Algorithmique des graphes', [
  ['Algorithme de Dijkstra', 'Plus courts chemins depuis une source avec des poids positifs.'],
  ['Bellman-Ford', 'Plus courts chemins acceptant des poids négatifs (détecte les cycles absorbants).'],
  ['Arbre couvrant minimal', 'Arbre reliant tous les sommets à coût total minimal (Kruskal, Prim).'],
  ['Tri topologique', 'Ordonnancement des sommets d\'un graphe orienté sans cycle.'],
]);
NS('sup_info', 'M1', 'Apprentissage automatique', [
  ['Apprentissage supervisé', 'Le modèle apprend à partir d\'exemples étiquetés.'],
  ['Surapprentissage', 'Le modèle colle trop aux données d\'entraînement et généralise mal.'],
  ['Validation croisée', 'Évaluation sur plusieurs découpages entraînement / test.'],
  ['Descente de gradient', 'Optimisation qui ajuste les paramètres dans le sens opposé au gradient de l\'erreur.'],
  ['Réseau de neurones', 'Modèle formé de couches de neurones artificiels reliés par des poids.'],
]);
NS('sup_eco', 'L1', 'Microéconomie', [
  ['Utilité marginale', 'Satisfaction apportée par une unité supplémentaire d\'un bien (décroissante).'],
  ['Contrainte budgétaire', 'Ensemble des paniers que le revenu permet d\'acheter.'],
  ['Taux marginal de substitution', 'Quantité d\'un bien qu\'on accepte de céder pour une unité de l\'autre ; à l\'optimum, TMS = rapport des prix.'],
  ['Coût moyen', 'Coût total / quantité produite.'],
  ['Équilibre en CPP', 'L\'entreprise produit jusqu\'à ce que le prix égale le coût marginal.'],
]);
NS('sup_eco', 'L1', 'Macroéconomie', [
  ['Multiplicateur keynésien', 'k = 1/(1 − c) : une hausse de la dépense augmente le revenu d\'un montant multiplié.'],
  ['Propension marginale à consommer', 'c : part d\'un revenu supplémentaire consacrée à la consommation.'],
  ['Modèle IS-LM', 'Équilibre simultané du marché des biens (IS) et de la monnaie (LM).'],
  ['Politique budgétaire', 'Action de l\'État par les dépenses publiques et les impôts.'],
]);
NS('sup_eco', 'L1', 'Comptabilité', [
  ['Bilan', 'Photographie du patrimoine : actif (emplois) = passif (ressources).'],
  ['Compte de résultat', 'Produits − charges de l\'exercice = résultat.'],
  ['Amortissement', 'Constatation de la dépréciation d\'une immobilisation.'],
  ['Actualisation', 'Calcul de la valeur aujourd\'hui d\'une somme future : C/(1 + r)ⁿ.'],
]);
NS('sup_eco', 'L3', 'Économétrie', [
  ['Moindres carrés ordinaires', 'Estimation qui minimise la somme des carrés des résidus.'],
  ['Coefficient de détermination R²', 'Part de la variance expliquée par le modèle.'],
  ['Test de Student', 'Teste la significativité d\'un coefficient.'],
  ['Hétéroscédasticité', 'Variance des erreurs non constante.'],
]);
NS('sup_eco', 'L3', 'Finance', [
  ['VAN', 'Valeur actuelle nette : somme des flux actualisés − investissement ; projet rentable si VAN > 0.'],
  ['TRI', 'Taux de rentabilité interne : taux qui annule la VAN.'],
  ['Coût moyen pondéré du capital', 'Rendement exigé par les actionnaires et prêteurs, pondéré par leurs apports.'],
  ['Mix marketing', 'Les 4P : produit, prix, place (distribution), promotion.'],
]);
NS('sup_droit', 'L1', 'Droit constitutionnel', [
  ['Constitution', 'Norme suprême qui organise les pouvoirs et garantit les droits.'],
  ['Bloc de constitutionnalité', 'Constitution de 1958, DDHC, préambule de 1946, Charte de l\'environnement.'],
  ['QPC', 'Question prioritaire de constitutionnalité : un justiciable conteste une loi déjà en vigueur.'],
  ['Motion de censure', 'Vote de l\'Assemblée nationale qui peut renverser le gouvernement.'],
  ['Article 49 alinéa 3', 'Le gouvernement engage sa responsabilité sur un texte, adopté sauf motion de censure.'],
]);
NS('sup_droit', 'L1', 'Introduction au droit', [
  ['Hiérarchie des normes', 'Constitution > traités > lois > règlements (Kelsen).'],
  ['Personnalité juridique', 'Aptitude à être titulaire de droits et d\'obligations.'],
  ['Jurisprudence', 'Ensemble des décisions de justice qui interprètent le droit.'],
  ['Prescription', 'Délai au-delà duquel une action en justice n\'est plus possible.'],
]);
NS('sup_droit', 'L2', 'Droit des obligations', [
  ['Contrat', 'Accord de volontés destiné à créer des obligations.'],
  ['Vice du consentement', 'Erreur, dol ou violence, qui permet d\'annuler le contrat.'],
  ['Responsabilité civile délictuelle', 'Art. 1240 C. civ. : obligation de réparer le dommage causé par sa faute.'],
  ['Force majeure', 'Événement imprévisible, irrésistible et extérieur qui exonère de responsabilité.'],
]);
NS('sup_droit', 'L2', 'Droit administratif', [
  ['Service public', 'Activité d\'intérêt général assurée ou contrôlée par une personne publique.'],
  ['Police administrative', 'Activité de prévention des troubles à l\'ordre public.'],
  ['Recours pour excès de pouvoir', 'Recours visant l\'annulation d\'un acte administratif illégal.'],
  ['Arrêt Blanco', '1873 : la responsabilité de l\'État relève de règles spéciales et du juge administratif.'],
]);
NS('sup_bio', 'L1', 'Biologie cellulaire', [
  ['Mitochondrie', 'Organite de la respiration cellulaire et de la production d\'ATP.'],
  ['ATP', 'Molécule qui stocke et fournit l\'énergie dans la cellule.'],
  ['Michaelis-Menten', 'v = Vmax[S]/(Km + [S]) : cinétique d\'une enzyme.'],
  ['Protéine', 'Chaîne d\'acides aminés repliée en structure 3D fonctionnelle.'],
]);
NS('sup_bio', 'L3', 'Biologie moléculaire', [
  ['PCR', 'Amplification d\'un fragment d\'ADN par cycles de dénaturation, hybridation, élongation.'],
  ['Séquençage', 'Détermination de l\'ordre des nucléotides d\'un ADN.'],
  ['CRISPR-Cas9', 'Outil d\'édition ciblée du génome.'],
]);
for (const niv of ['L1', 'L2', 'L3', 'M1', 'M2']) NS('sup_methodo', niv, 'Méthodo', [
  ['Révision espacée', 'Revoir une notion à intervalles croissants (J+1, J+7, J+30) pour la mémoriser durablement.'],
  ['Rappel actif', 'Se tester (flashcards, questions) plutôt que relire : c\'est ce qui ancre le mieux en mémoire.'],
  ['Méthode Cornell', 'Prise de notes en trois zones : notes, mots-clés/questions, résumé.'],
  ['Plagiat', 'Reprendre le travail d\'autrui sans le citer ; toujours indiquer ses sources.'],
]);
