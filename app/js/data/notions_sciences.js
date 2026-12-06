/* NOTIONS — Mathématiques, physique-chimie, SVT, enseignement scientifique, SI, SNT, NSI
   Format : REV.notions(matière, niveau, titre du chapitre, [[terme, définition], …], [points clés si nouveau chapitre]) */
const N = REV.notions;

/* ===== MATHS SECONDE ===== */
N('maths', '2nde', 'Nombres, ensembles', [
  ['Nombre rationnel', 'Nombre qui peut s\'écrire a/b avec a entier relatif et b entier non nul (ensemble ℚ).'],
  ['Nombre irrationnel', 'Réel qui n\'est pas rationnel, comme √2 ou π : son écriture décimale est infinie et non périodique.'],
  ['Nombre décimal', 'Nombre qui s\'écrit a/10ⁿ avec a entier : son écriture décimale est finie (ensemble 𝔻).'],
  ['Intervalle', 'Ensemble des réels compris entre deux bornes, ex. [a ; b] (bornes incluses) ou ]a ; b[ (exclues).'],
  ['Valeur absolue', '|x| est la distance entre x et 0 ; |a − b| est la distance entre a et b sur la droite numérique.'],
  ['Notation scientifique', 'Écriture a × 10ⁿ avec 1 ≤ a < 10 et n entier relatif.'],
  ['Nombre premier', 'Entier naturel qui a exactement deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11…).'],
  ['Multiple et diviseur', 'a est un multiple de b (et b un diviseur de a) s\'il existe un entier k tel que a = k × b.'],
  ['Fraction irréductible', 'Fraction dont le numérateur et le dénominateur n\'ont pas d\'autre diviseur commun que 1.'],
]);
N('maths', '2nde', 'Calcul littéral', [
  ['Développer', 'Transformer un produit en somme : k(a + b) = ka + kb.'],
  ['Factoriser', 'Transformer une somme en produit, en mettant en évidence un facteur commun ou une identité remarquable.'],
  ['Identités remarquables', '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².'],
  ['Équation produit nul', 'Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul.'],
  ['Inéquation', 'Inégalité contenant une inconnue ; multiplier ou diviser par un nombre négatif change le sens de l\'inégalité.'],
  ['Tableau de signes', 'Tableau qui donne le signe d\'une expression (produit ou quotient) selon les valeurs de x.'],
  ['Équation quotient', 'A/B = 0 équivaut à A = 0 et B ≠ 0.'],
]);
N('maths', '2nde', 'Fonctions', [
  ['Fonction', 'Processus qui à chaque nombre x d\'un ensemble D associe un unique nombre f(x).'],
  ['Image', 'f(x) est l\'image de x par la fonction f (unique).'],
  ['Antécédent', 'x est un antécédent de y si f(x) = y ; un nombre peut avoir 0, 1 ou plusieurs antécédents.'],
  ['Ensemble de définition', 'Ensemble des valeurs de x pour lesquelles f(x) existe.'],
  ['Fonction croissante', 'f est croissante sur I si pour a < b dans I, f(a) ≤ f(b) : elle conserve l\'ordre.'],
  ['Maximum', 'M est le maximum de f sur I si f(x) ≤ M pour tout x de I et M est atteint.'],
  ['Fonction affine', 'f(x) = mx + p ; sa courbe est une droite de coefficient directeur m et d\'ordonnée à l\'origine p.'],
  ['Fonction paire', 'f(−x) = f(x) : la courbe est symétrique par rapport à l\'axe des ordonnées (ex. x²).'],
  ['Fonction impaire', 'f(−x) = −f(x) : la courbe est symétrique par rapport à l\'origine (ex. x³, 1/x).'],
]);
N('maths', '2nde', 'Vecteurs', [
  ['Vecteur', 'Objet défini par une direction, un sens et une norme (longueur) ; représente une translation.'],
  ['Vecteurs colinéaires', 'Vecteurs de même direction : u⃗ = k·v⃗ ; le déterminant xy′ − x′y est nul.'],
  ['Relation de Chasles', 'AB⃗ + BC⃗ = AC⃗.'],
  ['Norme', 'Longueur du vecteur : ‖u⃗‖ = √(x² + y²) dans un repère orthonormé.'],
  ['Milieu', 'Le milieu de [AB] a pour coordonnées ((x_A + x_B)/2 ; (y_A + y_B)/2).'],
  ['Vecteur directeur', 'Vecteur non nul qui donne la direction d\'une droite.'],
  ['Équation réduite', 'Écriture y = mx + p d\'une droite non verticale (une droite verticale s\'écrit x = c).'],
]);
N('maths', '2nde', 'Statistiques et probabilités', [
  ['Moyenne', 'Somme des valeurs divisée par l\'effectif total (pondérée par les effectifs si besoin).'],
  ['Médiane', 'Valeur qui partage la série ordonnée en deux groupes de même effectif.'],
  ['Quartiles', 'Q1 et Q3 : au moins 25 % (resp. 75 %) des valeurs leur sont inférieures ou égales.'],
  ['Écart-type', 'Mesure de dispersion autour de la moyenne : racine carrée de la variance.'],
  ['Expérience aléatoire', 'Expérience dont on connaît les issues possibles mais pas le résultat à l\'avance.'],
  ['Événement contraire', 'Ā se réalise quand A ne se réalise pas : P(Ā) = 1 − P(A).'],
  ['Équiprobabilité', 'Toutes les issues ont la même probabilité : P(A) = nombre d\'issues favorables / nombre d\'issues.'],
  ['Fluctuation d\'échantillonnage', 'La fréquence observée varie d\'un échantillon à l\'autre autour de la proportion réelle.'],
]);
N('maths', '2nde', 'Algorithmique', [
  ['Variable', 'Nom qui désigne une valeur stockée en mémoire, modifiable par affectation (x = 3).'],
  ['Boucle for', 'Répète un bloc un nombre de fois connu : for i in range(n) fait n tours.'],
  ['Boucle while', 'Répète un bloc tant qu\'une condition est vraie (nombre de tours inconnu à l\'avance).'],
  ['Instruction conditionnelle', 'if / elif / else : exécute un bloc seulement si une condition est vraie.'],
  ['Fonction (Python)', 'Bloc nommé, défini par def, qui reçoit des paramètres et renvoie une valeur avec return.'],
  ['Liste', 'Suite ordonnée de valeurs : L = [3, 5, 8] ; L[0] vaut 3.'],
]);

/* ===== MATHS PREMIÈRE ===== */
N('maths', '1re', 'Second degré', [
  ['Trinôme du second degré', 'Expression ax² + bx + c avec a ≠ 0.'],
  ['Discriminant', 'Δ = b² − 4ac ; son signe donne le nombre de racines réelles.'],
  ['Racine', 'Valeur de x qui annule le trinôme.'],
  ['Forme canonique', 'a(x − α)² + β avec α = −b/(2a) et β = f(α) : fait apparaître le sommet (α ; β).'],
  ['Forme factorisée', 'a(x − x₁)(x − x₂) quand le trinôme a deux racines x₁ et x₂.'],
  ['Parabole', 'Courbe d\'une fonction du second degré, tournée vers le haut si a > 0, vers le bas si a < 0.'],
  ['Somme et produit des racines', 'x₁ + x₂ = −b/a et x₁·x₂ = c/a.'],
]);
N('maths', '1re', 'Suites numériques', [
  ['Suite', 'Fonction de ℕ dans ℝ : à chaque entier n on associe un réel uₙ.'],
  ['Relation de récurrence', 'Définition d\'un terme à partir du précédent : uₙ₊₁ = f(uₙ).'],
  ['Suite arithmétique', 'On passe d\'un terme au suivant en ajoutant la raison r : uₙ = u₀ + nr.'],
  ['Suite géométrique', 'On passe d\'un terme au suivant en multipliant par la raison q : uₙ = u₀·qⁿ.'],
  ['Suite croissante', 'uₙ₊₁ ≥ uₙ pour tout n (on étudie le signe de uₙ₊₁ − uₙ).'],
  ['Somme des termes arithmétiques', 'Nombre de termes × (premier terme + dernier terme) / 2.'],
  ['Somme des termes géométriques', '1 + q + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q) pour q ≠ 1.'],
]);
N('maths', '1re', 'Dérivation', [
  ['Taux de variation', '(f(a + h) − f(a))/h : pente de la sécante entre les points d\'abscisses a et a + h.'],
  ['Nombre dérivé', 'f′(a) = limite du taux de variation quand h tend vers 0 : pente de la tangente en a.'],
  ['Tangente', 'Droite d\'équation y = f′(a)(x − a) + f(a) qui « touche » la courbe au point d\'abscisse a.'],
  ['Fonction dérivée', 'Fonction f′ qui à x associe le nombre dérivé f′(x).'],
  ['Dérivée d\'un produit', '(uv)′ = u′v + uv′.'],
  ['Dérivée d\'un quotient', '(u/v)′ = (u′v − uv′)/v².'],
  ['Lien dérivée-variations', 'Si f′ > 0 sur un intervalle, f y est strictement croissante ; si f′ < 0, décroissante.'],
  ['Extremum local', 'Si f′ s\'annule en changeant de signe en a, f admet un extremum local en a.'],
]);
N('maths', '1re', 'Fonction exponentielle', [
  ['Fonction exponentielle', 'Unique fonction f dérivable sur ℝ telle que f′ = f et f(0) = 1 ; notée eˣ.'],
  ['Nombre e', 'e = exp(1) ≈ 2,718.'],
  ['Propriété algébrique', 'eᵃ⁺ᵇ = eᵃ × eᵇ ; e⁻ᵃ = 1/eᵃ ; (eᵃ)ⁿ = eⁿᵃ.'],
  ['Signe de l\'exponentielle', 'eˣ > 0 pour tout réel x.'],
  ['Dérivée de e^(ax+b)', '(e^(ax+b))′ = a·e^(ax+b).'],
]);
N('maths', '1re', 'Trigonométrie', [
  ['Radian', 'Unité d\'angle : un tour complet vaut 2π rad, donc π rad = 180°.'],
  ['Cercle trigonométrique', 'Cercle de centre O et de rayon 1, orienté dans le sens inverse des aiguilles d\'une montre.'],
  ['Cosinus et sinus', 'Coordonnées (cos x ; sin x) du point du cercle trigonométrique associé au réel x.'],
  ['Relation fondamentale', 'cos²x + sin²x = 1.'],
  ['Fonction périodique', 'f(x + T) = f(x) ; cos et sin sont 2π-périodiques.'],
]);
N('maths', '1re', 'Produit scalaire', [
  ['Produit scalaire', 'u⃗·v⃗ = ‖u⃗‖·‖v⃗‖·cos(u⃗, v⃗) = xx′ + yy′ en repère orthonormé.'],
  ['Vecteurs orthogonaux', 'Vecteurs dont le produit scalaire est nul.'],
  ['Formule d\'Al-Kashi', 'a² = b² + c² − 2bc·cos Â : généralise Pythagore à tout triangle.'],
  ['Vecteur normal', 'Vecteur orthogonal à une droite ; si n⃗(a ; b), la droite s\'écrit ax + by + c = 0.'],
  ['Équation de cercle', '(x − a)² + (y − b)² = r² pour le cercle de centre (a ; b) et de rayon r.'],
]);
N('maths', '1re', 'Probabilités conditionnelles', [
  ['Probabilité conditionnelle', 'P_A(B) = P(A∩B)/P(A) : probabilité de B sachant que A est réalisé.'],
  ['Arbre pondéré', 'Schéma où l\'on multiplie les probabilités le long d\'un chemin ; la somme des branches issues d\'un nœud vaut 1.'],
  ['Partition', 'Événements deux à deux incompatibles dont la réunion est l\'univers.'],
  ['Formule des probabilités totales', 'P(B) = P(A)·P_A(B) + P(Ā)·P_Ā(B).'],
  ['Indépendance', 'A et B sont indépendants si P(A∩B) = P(A)·P(B), c\'est-à-dire P_A(B) = P(B).'],
]);
N('maths', '1re', 'Variables aléatoires', [
  ['Variable aléatoire', 'Fonction qui associe un nombre réel à chaque issue d\'une expérience aléatoire.'],
  ['Loi de probabilité', 'Tableau donnant les valeurs prises par X et leurs probabilités (somme = 1).'],
  ['Espérance', 'E(X) = Σ xᵢ·P(X = xᵢ) : valeur moyenne obtenue sur un grand nombre de répétitions.'],
  ['Variance', 'V(X) = Σ P(X = xᵢ)(xᵢ − E(X))² : mesure de la dispersion de X.'],
  ['Écart-type', 'σ(X) = √V(X).'],
  ['Jeu équitable', 'Jeu dont l\'espérance de gain est nulle.'],
]);

/* ===== MATHS TERMINALE ===== */
N('maths', 'tle', 'Suites', [
  ['Raisonnement par récurrence', 'On montre P(n₀) (initialisation), puis que P(n) ⇒ P(n + 1) (hérédité) : P(n) est vraie pour tout n ≥ n₀.'],
  ['Suite convergente', 'Suite qui admet une limite finie ℓ quand n tend vers +∞.'],
  ['Suite majorée', 'Il existe M tel que uₙ ≤ M pour tout n.'],
  ['Théorème de convergence monotone', 'Toute suite croissante et majorée converge ; toute suite décroissante et minorée converge.'],
  ['Théorème des gendarmes', 'Si vₙ ≤ uₙ ≤ wₙ et que vₙ et wₙ tendent vers ℓ, alors uₙ tend vers ℓ.'],
  ['Limite de qⁿ', 'qⁿ → 0 si −1 < q < 1 ; qⁿ → +∞ si q > 1 ; pas de limite si q ≤ −1.'],
  ['Algorithme de seuil', 'Boucle while qui cherche le premier rang n à partir duquel uₙ dépasse (ou passe sous) une valeur.'],
]);
N('maths', 'tle', 'Limites de fonctions', [
  ['Asymptote horizontale', 'Si lim f(x) = ℓ en ±∞, la droite y = ℓ est asymptote à la courbe.'],
  ['Asymptote verticale', 'Si f(x) tend vers ±∞ quand x tend vers a, la droite x = a est asymptote.'],
  ['Forme indéterminée', 'Situation (∞ − ∞, 0 × ∞, ∞/∞, 0/0) où les règles opératoires ne permettent pas de conclure.'],
  ['Croissances comparées', 'En +∞ : eˣ/xⁿ → +∞ et ln x / x → 0 ; en 0⁺ : x ln x → 0.'],
  ['Limite d\'une composée', 'Si u(x) → b quand x → a et f(X) → c quand X → b, alors f(u(x)) → c.'],
]);
N('maths', 'tle', 'Continuité', [
  ['Fonction continue', 'Fonction dont la courbe se trace « sans lever le crayon » ; lim (x→a) f(x) = f(a).'],
  ['Théorème des valeurs intermédiaires', 'Si f est continue sur [a ; b], tout réel k compris entre f(a) et f(b) a au moins un antécédent dans [a ; b].'],
  ['Corollaire (bijection)', 'Si de plus f est strictement monotone, l\'équation f(x) = k a une unique solution.'],
  ['Méthode par dichotomie', 'Algorithme qui encadre une solution en coupant l\'intervalle en deux à chaque étape.'],
]);
N('maths', 'tle', 'Dérivation, convexité', [
  ['Dérivée d\'une composée', '(f∘g)′ = g′ × (f′∘g) ; ex. (eᵘ)′ = u′eᵘ, (√u)′ = u′/(2√u).'],
  ['Fonction convexe', 'Courbe au-dessus de ses tangentes (« en forme de bol ») ; f″ ≥ 0.'],
  ['Fonction concave', 'Courbe en dessous de ses tangentes ; f″ ≤ 0.'],
  ['Point d\'inflexion', 'Point où la courbe traverse sa tangente : f″ s\'annule en changeant de signe.'],
  ['Dérivée seconde', 'Dérivée de la dérivée, notée f″ : elle indique la convexité.'],
]);
N('maths', 'tle', 'Fonction logarithme', [
  ['Logarithme népérien', 'Fonction ln définie sur ]0 ; +∞[, réciproque de l\'exponentielle : y = ln x ⇔ x = eʸ.'],
  ['Propriétés algébriques du ln', 'ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a.'],
  ['Dérivée du logarithme', '(ln x)′ = 1/x et (ln u)′ = u′/u.'],
  ['Valeurs remarquables', 'ln 1 = 0 ; ln e = 1.'],
  ['Logarithme décimal', 'log x = ln x / ln 10 ; utilisé pour le pH et les décibels.'],
]);
N('maths', 'tle', 'Primitives', [
  ['Primitive', 'F est une primitive de f sur I si F′ = f ; deux primitives diffèrent d\'une constante.'],
  ['Équation différentielle', 'Équation dont l\'inconnue est une fonction et qui relie cette fonction à ses dérivées.'],
  ['Solutions de y′ = ay', 'Les fonctions x ↦ Ceᵃˣ, C réel.'],
  ['Solutions de y′ = ay + b', 'x ↦ Ceᵃˣ − b/a ; la solution constante est −b/a.'],
  ['Condition initiale', 'Valeur imposée (ex. y(0) = 2) qui détermine la constante C.'],
]);
N('maths', 'tle', 'Calcul intégral', [
  ['Intégrale', '∫ₐᵇ f(x)dx = F(b) − F(a) où F est une primitive de f.'],
  ['Aire sous la courbe', 'Si f ≥ 0 sur [a ; b], ∫ₐᵇ f est l\'aire entre la courbe, l\'axe des abscisses et les droites x = a et x = b.'],
  ['Relation de Chasles (intégrale)', '∫ₐᶜ f = ∫ₐᵇ f + ∫ᵦᶜ f.'],
  ['Valeur moyenne', 'μ = (1/(b − a))·∫ₐᵇ f(x)dx.'],
  ['Intégration par parties', '∫ₐᵇ u v′ = [uv]ₐᵇ − ∫ₐᵇ u′v.'],
  ['Linéarité', '∫(αf + βg) = α∫f + β∫g.'],
]);
N('maths', 'tle', 'Dénombrement', [
  ['k-uplet', 'Liste ordonnée de k éléments, répétitions permises : nᵏ possibilités.'],
  ['Arrangement', 'k-uplet d\'éléments distincts : n!/(n − k)! possibilités.'],
  ['Permutation', 'Rangement de n éléments distincts : n! possibilités.'],
  ['Combinaison', 'Partie de k éléments (sans ordre) : C(n, k) = n!/(k!(n − k)!).'],
  ['Factorielle', 'n! = 1 × 2 × … × n ; 0! = 1.'],
  ['Triangle de Pascal', 'C(n, k) + C(n, k + 1) = C(n + 1, k + 1).'],
]);
N('maths', 'tle', 'Loi binomiale', [
  ['Épreuve de Bernoulli', 'Expérience à deux issues : succès (probabilité p) ou échec (1 − p).'],
  ['Schéma de Bernoulli', 'Répétition de n épreuves de Bernoulli identiques et indépendantes.'],
  ['Loi binomiale B(n ; p)', 'Loi du nombre X de succès : P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ.'],
  ['Espérance binomiale', 'E(X) = np ; variance V(X) = np(1 − p).'],
]);
N('maths', 'tle', 'Sommes de variables', [
  ['Linéarité de l\'espérance', 'E(X + Y) = E(X) + E(Y) et E(aX + b) = aE(X) + b.'],
  ['Variance d\'une somme', 'Si X et Y sont indépendantes, V(X + Y) = V(X) + V(Y).'],
  ['Inégalité de Bienaymé-Tchebychev', 'P(|X − E(X)| ≥ δ) ≤ V(X)/δ².'],
  ['Inégalité de concentration', 'Pour la moyenne Mₙ de n variables : P(|Mₙ − μ| ≥ δ) ≤ V(X)/(nδ²).'],
  ['Loi des grands nombres', 'La moyenne d\'un échantillon se rapproche de l\'espérance quand la taille de l\'échantillon augmente.'],
]);
N('maths', 'tle', 'Géométrie dans l\'espace', [
  ['Représentation paramétrique', 'Droite passant par A(x_A ; y_A ; z_A) de vecteur directeur u⃗(a ; b ; c) : x = x_A + ta, y = y_A + tb, z = z_A + tc.'],
  ['Équation cartésienne de plan', 'ax + by + cz + d = 0, avec n⃗(a ; b ; c) vecteur normal.'],
  ['Vecteurs coplanaires', 'Vecteurs qu\'on peut représenter dans un même plan : l\'un est combinaison linéaire des deux autres.'],
  ['Projeté orthogonal', 'Point H du plan (ou de la droite) tel que MH⃗ est orthogonal au plan : c\'est le point le plus proche de M.'],
  ['Droites non coplanaires', 'Droites ni parallèles ni sécantes.'],
  ['Volume d\'un tétraèdre', 'V = (aire de la base × hauteur)/3.'],
]);
N('mathsexp', 'tle', 'Nombres complexes', [
  ['Nombre complexe', 'z = a + ib avec i² = −1 ; a est la partie réelle, b la partie imaginaire.'],
  ['Conjugué', 'z̄ = a − ib ; z·z̄ = a² + b².'],
  ['Module', '|z| = √(a² + b²) : distance de l\'origine au point d\'affixe z.'],
  ['Argument', 'Angle (mesuré en radians) entre l\'axe des réels et le vecteur d\'affixe z.'],
  ['Forme exponentielle', 'z = r·e^(iθ) avec r = |z| et θ un argument.'],
  ['Formule de Moivre', '(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).'],
  ['Racines n-ièmes de l\'unité', 'Solutions de zⁿ = 1 : e^(2ikπ/n), k = 0…n − 1.'],
]);
N('mathsexp', 'tle', 'Arithmétique', [
  ['Congruence', 'a ≡ b [n] si n divise a − b (même reste dans la division par n).'],
  ['PGCD', 'Plus grand diviseur commun de deux entiers, obtenu par l\'algorithme d\'Euclide.'],
  ['Théorème de Bézout', 'a et b sont premiers entre eux ⇔ il existe u, v entiers tels que au + bv = 1.'],
  ['Théorème de Gauss', 'Si a divise bc et a est premier avec b, alors a divise c.'],
  ['Petit théorème de Fermat', 'Si p est premier et ne divise pas a, alors aᵖ⁻¹ ≡ 1 [p].'],
]);
N('mathsexp', 'tle', 'Graphes', [
  ['Graphe', 'Ensemble de sommets reliés par des arêtes (orientées ou non).'],
  ['Matrice d\'adjacence', 'Matrice dont le coefficient (i, j) vaut 1 si les sommets i et j sont reliés.'],
  ['Chaîne de Markov', 'Processus aléatoire où l\'état suivant ne dépend que de l\'état présent.'],
  ['Matrice de transition', 'Matrice dont le coefficient (i, j) est la probabilité de passer de l\'état i à l\'état j.'],
  ['Distribution invariante', 'Distribution π telle que πP = π (état stable).'],
]);

/* ===== PHYSIQUE-CHIMIE ===== */
N('pc', '2nde', 'Constitution', [
  ['Espèce chimique', 'Ensemble d\'entités chimiques identiques (atomes, molécules ou ions).'],
  ['Corps pur', 'Échantillon constitué d\'une seule espèce chimique.'],
  ['Mélange homogène', 'Mélange dont on ne distingue pas les constituants à l\'œil nu.'],
  ['Masse volumique', 'ρ = m/V (en kg/m³ ou g/mL).'],
  ['Numéro atomique Z', 'Nombre de protons du noyau ; il caractérise l\'élément chimique.'],
  ['Isotopes', 'Atomes de même Z mais de nombres de neutrons différents.'],
  ['Mole', 'Quantité de matière contenant 6,02 × 10²³ entités (constante d\'Avogadro).'],
  ['Masse molaire', 'Masse d\'une mole d\'entités, en g/mol.'],
  ['Concentration en masse', 'Cm = m(soluté)/V(solution), en g/L.'],
]);
N('pc', '2nde', 'Transformations', [
  ['Transformation physique', 'Changement d\'état sans modification des espèces chimiques (fusion, vaporisation…).'],
  ['Transformation chimique', 'Des réactifs disparaissent et des produits apparaissent.'],
  ['Réactif limitant', 'Réactif entièrement consommé qui arrête la transformation.'],
  ['Stœchiométrie', 'Proportions dans lesquelles les réactifs réagissent, données par l\'équation équilibrée.'],
  ['Transformation exothermique', 'Transformation qui libère de l\'énergie thermique vers l\'extérieur.'],
  ['Transformation nucléaire', 'Modification des noyaux (fission, fusion, radioactivité) avec conservation de A et Z.'],
]);
N('pc', '2nde', 'Mouvement', [
  ['Référentiel', 'Objet de référence par rapport auquel on étudie un mouvement.'],
  ['Trajectoire', 'Ensemble des positions successives occupées par un point au cours du mouvement.'],
  ['Vecteur vitesse', 'Vecteur tangent à la trajectoire, dans le sens du mouvement, de valeur v = d/Δt.'],
  ['Principe d\'inertie', 'Un corps soumis à des forces qui se compensent est immobile ou en mouvement rectiligne uniforme.'],
  ['Poids', 'Force d\'attraction de la Terre : P = m·g (g ≈ 9,81 N/kg).'],
  ['Interaction gravitationnelle', 'F = G·m·m′/d² entre deux masses séparées de la distance d.'],
]);
N('pc', '2nde', 'Ondes et signaux', [
  ['Période', 'Durée T d\'un motif qui se répète ; fréquence f = 1/T (en Hz).'],
  ['Onde sonore', 'Onde mécanique qui a besoin d\'un milieu matériel pour se propager (≈ 340 m/s dans l\'air).'],
  ['Réfraction', 'Changement de direction de la lumière à la traversée d\'un milieu : n₁ sin i₁ = n₂ sin i₂.'],
  ['Lentille convergente', 'Lentille qui fait converger les rayons parallèles en son foyer image.'],
  ['Loi d\'Ohm', 'U = R·I pour un conducteur ohmique.'],
  ['Loi des nœuds', 'La somme des intensités qui arrivent à un nœud égale la somme de celles qui en partent.'],
  ['Spectre', 'Décomposition d\'une lumière en ses radiations ; spectre continu (corps chaud) ou de raies (gaz).'],
]);
N('pc', '1re', 'Suivi d', [
  ['Avancement', 'Quantité x (en mol) qui décrit l\'évolution d\'une transformation dans le tableau d\'avancement.'],
  ['Avancement maximal', 'x_max : valeur pour laquelle un réactif (le limitant) est entièrement consommé.'],
  ['Mélange stœchiométrique', 'Réactifs introduits dans les proportions de l\'équation : ils disparaissent tous.'],
  ['Absorbance', 'Grandeur A mesurée au spectrophotomètre, proportionnelle à la concentration (Beer-Lambert).'],
  ['Équivalence d\'un titrage', 'Moment où les réactifs ont été introduits dans les proportions stœchiométriques.'],
  ['Conductimétrie', 'Mesure de la conductivité σ d\'une solution, liée aux ions présents.'],
]);
N('pc', '1re', 'Oxydo', [
  ['Oxydant', 'Espèce capable de capter un ou plusieurs électrons.'],
  ['Réducteur', 'Espèce capable de céder un ou plusieurs électrons.'],
  ['Oxydation', 'Perte d\'électrons par un réducteur.'],
  ['Réduction', 'Gain d\'électrons par un oxydant.'],
  ['Couple oxydant/réducteur', 'Ox/Red liés par la demi-équation Ox + ne⁻ = Red.'],
]);
N('pc', '1re', 'Chimie organique', [
  ['Formule topologique', 'Représentation où la chaîne carbonée est un zigzag ; les C et H liés aux C ne sont pas écrits.'],
  ['Groupe caractéristique', 'Groupe d\'atomes qui donne ses propriétés à une famille (hydroxyle –OH, carbonyle C=O, carboxyle –COOH).'],
  ['Électronégativité', 'Aptitude d\'un atome à attirer les électrons d\'une liaison.'],
  ['Molécule polaire', 'Molécule dont les centres des charges partielles + et − ne coïncident pas.'],
  ['Liaison hydrogène', 'Interaction entre un H lié à un atome très électronégatif (O, N) et un autre atome électronégatif.'],
  ['Schéma de Lewis', 'Représentation des doublets liants et non liants d\'une molécule.'],
]);
N('pc', '1re', 'Énergie mécanique', [
  ['Énergie cinétique', 'Ec = ½mv² (en joules).'],
  ['Énergie potentielle de pesanteur', 'Epp = mgz (z altitude).'],
  ['Énergie mécanique', 'Em = Ec + Epp ; elle se conserve en l\'absence de frottements.'],
  ['Travail d\'une force', 'W = F⃗·AB⃗ = F·AB·cos α.'],
  ['Théorème de l\'énergie cinétique', 'ΔEc = somme des travaux des forces appliquées.'],
  ['Force conservative', 'Force dont le travail ne dépend pas du chemin suivi (ex. le poids).'],
]);
N('pc', '1re', 'Ondes mécaniques', [
  ['Onde mécanique progressive', 'Propagation d\'une perturbation dans un milieu matériel, sans transport de matière.'],
  ['Longueur d\'onde', 'λ = v·T = v/f : distance parcourue par l\'onde en une période.'],
  ['Célérité', 'Vitesse de propagation d\'une onde.'],
  ['Synthèse additive', 'Rouge + vert + bleu = blanc (écrans).'],
  ['Synthèse soustractive', 'Filtres ou pigments cyan, magenta, jaune qui absorbent des couleurs.'],
  ['Photon', 'Particule de lumière d\'énergie E = hν = hc/λ.'],
]);
N('pc', 'tle', 'Acides et bases', [
  ['Acide de Brønsted', 'Espèce capable de céder un ion H⁺.'],
  ['Base de Brønsted', 'Espèce capable de capter un ion H⁺.'],
  ['pH', 'pH = −log[H₃O⁺] ; acide si pH < 7, basique si pH > 7 à 25 °C.'],
  ['Constante d\'acidité Ka', 'Constante d\'équilibre de la réaction de l\'acide avec l\'eau ; pKa = −log Ka.'],
  ['Diagramme de prédominance', 'Si pH < pKa l\'acide prédomine, si pH > pKa la base prédomine.'],
  ['Solution tampon', 'Solution dont le pH varie peu par ajout modéré d\'acide, de base ou par dilution.'],
  ['Acide fort', 'Acide dont la réaction avec l\'eau est totale.'],
  ['Produit ionique de l\'eau', 'Ke = [H₃O⁺][HO⁻] = 10⁻¹⁴ à 25 °C.'],
]);
N('pc', 'tle', 'Cinétique', [
  ['Vitesse volumique de disparition', 'v = −d[A]/dt.'],
  ['Temps de demi-réaction', 't½ : durée pour que l\'avancement atteigne la moitié de sa valeur finale.'],
  ['Facteur cinétique', 'Paramètre qui modifie la vitesse : température, concentration, catalyseur, surface de contact.'],
  ['Catalyseur', 'Espèce qui accélère une réaction sans être consommée ni modifier l\'état final.'],
  ['Loi de vitesse d\'ordre 1', 'v = k[A] ; alors [A] = [A]₀e^(−kt).'],
  ['Mécanisme réactionnel', 'Suite d\'actes élémentaires qui décrit la réaction à l\'échelle microscopique.'],
  ['Intermédiaire réactionnel', 'Espèce formée puis consommée au cours du mécanisme.'],
]);
N('pc', 'tle', 'Mécanique de Newton', [
  ['Deuxième loi de Newton', 'Somme des forces = m·a⃗ (dans un référentiel galiléen).'],
  ['Troisième loi de Newton', 'Si A exerce une force sur B, B exerce sur A une force opposée de même valeur.'],
  ['Chute libre', 'Mouvement sous la seule action du poids : a⃗ = g⃗.'],
  ['Équations horaires', 'Expressions de x(t), y(t), z(t) obtenues en intégrant l\'accélération puis la vitesse.'],
  ['Mouvement circulaire uniforme', 'Vitesse de valeur constante sur un cercle ; accélération centripète a = v²/R.'],
  ['Troisième loi de Kepler', 'T²/a³ = 4π²/(GM) : identique pour toutes les planètes d\'une même étoile.'],
  ['Champ électrique', 'Une charge q dans un champ E⃗ subit la force F⃗ = qE⃗.'],
]);
N('pc', 'tle', 'Ondes :', [
  ['Niveau d\'intensité sonore', 'L = 10 log(I/I₀) en décibels, avec I₀ = 10⁻¹² W/m².'],
  ['Atténuation', 'Diminution du niveau sonore : A = L₁ − L₂.'],
  ['Diffraction', 'Étalement d\'une onde qui passe par une ouverture de taille proche de λ : θ = λ/a.'],
  ['Interférences', 'Superposition de deux ondes cohérentes : constructives si δ = kλ, destructives si δ = (k + ½)λ.'],
  ['Effet Doppler', 'Décalage de fréquence perçue quand la source et le récepteur se déplacent l\'un par rapport à l\'autre.'],
  ['Ondes cohérentes', 'Ondes de même fréquence et de déphasage constant.'],
]);
N('pc', 'tle', 'Électricité', [
  ['Condensateur', 'Deux armatures conductrices séparées par un isolant ; il stocke des charges : q = C·u.'],
  ['Capacité', 'C, en farads (F) : rapport entre la charge stockée et la tension.'],
  ['Constante de temps', 'τ = RC : à t = τ, le condensateur est chargé à 63 %.'],
  ['Intensité et charge', 'i = dq/dt = C·du/dt.'],
  ['Capteur capacitif', 'Capteur dont la capacité varie avec la grandeur mesurée (écran tactile, niveau de liquide).'],
]);
N('pc', 'tle', 'Thermodynamique', [
  ['Énergie interne', 'U : énergie microscopique d\'un système (agitation et interactions des particules).'],
  ['Premier principe', 'ΔU = W + Q pour un système fermé.'],
  ['Capacité thermique massique', 'c : énergie pour élever de 1 K la température de 1 kg ; Q = mcΔT.'],
  ['Conduction', 'Transfert thermique de proche en proche sans déplacement de matière.'],
  ['Convection', 'Transfert thermique par déplacement de matière (fluides).'],
  ['Rayonnement', 'Transfert thermique par ondes électromagnétiques (même dans le vide).'],
  ['Résistance thermique', 'R_th : Φ = ΔT/R_th, d\'autant plus grande que la paroi isole.'],
  ['Loi de Newton (refroidissement)', 'Le flux est proportionnel à l\'écart de température : la température tend exponentiellement vers celle du milieu.'],
  ['Gaz parfait', 'Modèle : pV = nRT.'],
]);
N('pc', 'tle', 'Équilibres', [
  ['Quotient de réaction', 'Qr = produit des activités des produits / produit des activités des réactifs (avec exposants).'],
  ['Constante d\'équilibre', 'K : valeur de Qr à l\'équilibre, ne dépend que de la température.'],
  ['Taux d\'avancement final', 'τ = x_f/x_max ; τ < 1 pour une transformation non totale.'],
  ['État d\'équilibre', 'État où les réactions directe et inverse ont la même vitesse : les quantités ne varient plus.'],
]);
N('pc', 'tle', 'Oxydoréduction : piles', [
  ['Pile', 'Générateur qui convertit de l\'énergie chimique en énergie électrique grâce à une réaction d\'oxydoréduction spontanée.'],
  ['Anode', 'Électrode où a lieu l\'oxydation (pôle − d\'une pile).'],
  ['Cathode', 'Électrode où a lieu la réduction (pôle + d\'une pile).'],
  ['Pont salin', 'Relie les deux demi-piles et assure la circulation des ions.'],
  ['Capacité d\'une pile', 'Charge maximale qu\'elle peut débiter : Q = n(e⁻)·F.'],
  ['Électrolyse', 'Transformation forcée par un générateur, dans le sens inverse de l\'évolution spontanée.'],
]);
N('pc', 'tle', 'Chimie organique, synthèse', [
  ['Ester', 'Composé R–COO–R′ obtenu par estérification d\'un acide carboxylique et d\'un alcool.'],
  ['Amide', 'Composé contenant le groupe –CO–N–.'],
  ['Rendement', 'η = n(produit obtenu)/n(produit maximal).'],
  ['Spectroscopie IR', 'Identifie les liaisons : O–H large vers 3300 cm⁻¹, C=O vers 1700 cm⁻¹.'],
  ['RMN du proton', 'Donne le nombre de groupes de protons équivalents et leurs voisins (règle des n + 1).'],
  ['Polymère', 'Macromolécule formée par la répétition d\'un motif.'],
  ['Site donneur / accepteur', 'Atome riche (ou pauvre) en électrons ; une flèche courbe va du donneur vers l\'accepteur.'],
]);
N('pc', 'tle', 'Mécanique des fluides', [
  ['Pression', 'p = F/S, en pascals (Pa).'],
  ['Poussée d\'Archimède', 'Force verticale vers le haut égale au poids du fluide déplacé.'],
  ['Loi fondamentale de la statique des fluides', 'p_B − p_A = ρg(z_A − z_B).'],
  ['Débit volumique', 'D = S·v = volume écoulé par seconde.'],
  ['Relation de Bernoulli', 'p + ½ρv² + ρgz = constante le long d\'une ligne de courant (fluide parfait).'],
  ['Viscosité', 'Résistance d\'un fluide à l\'écoulement (frottements internes).'],
]);
N('pc', 'tle', 'Lunette', [
  ['Lunette afocale', 'Système de deux lentilles dont le foyer image de l\'objectif coïncide avec le foyer objet de l\'oculaire.'],
  ['Grossissement', 'G = θ′/θ = f′₁/f′₂.'],
  ['Diamètre apparent', 'Angle sous lequel on voit un objet.'],
  ['Effet photoélectrique', 'Émission d\'électrons par un métal éclairé par une lumière de fréquence suffisante.'],
  ['Travail d\'extraction', 'Énergie minimale W pour arracher un électron du métal.'],
  ['Cellule photovoltaïque', 'Composant qui convertit l\'énergie lumineuse en énergie électrique.'],
]);
N('pc', 'tle', 'Radioactivité', [
  ['Radioactivité', 'Désintégration spontanée d\'un noyau instable en un autre noyau avec émission de particules.'],
  ['Demi-vie', 't½ : durée au bout de laquelle la moitié des noyaux initiaux s\'est désintégrée.'],
  ['Activité', 'A = λN : nombre de désintégrations par seconde, en becquerels (Bq).'],
  ['Désintégration α', 'Émission d\'un noyau d\'hélium ⁴₂He.'],
  ['Désintégration β⁻', 'Émission d\'un électron : un neutron se transforme en proton.'],
  ['Datation au carbone 14', 'Estimation de l\'âge d\'un organisme mort à partir de la proportion de ¹⁴C restante.'],
]);

/* ===== SVT ===== */
N('svt', '2nde', 'La cellule', [
  ['Cellule eucaryote', 'Cellule possédant un noyau et des organites (animaux, végétaux, champignons).'],
  ['Cellule procaryote', 'Cellule sans noyau (bactéries).'],
  ['Membrane plasmique', 'Double couche de lipides qui délimite la cellule et contrôle les échanges.'],
  ['ADN', 'Molécule en double hélice, support de l\'information génétique.'],
  ['Métabolisme', 'Ensemble des réactions chimiques d\'une cellule ; il dépend du génome et de l\'environnement.'],
  ['Photosynthèse', 'Production de matière organique à partir de CO₂, d\'eau et d\'énergie lumineuse (chloroplastes).'],
  ['Respiration cellulaire', 'Oxydation complète du glucose en présence de dioxygène dans les mitochondries.'],
  ['Enzyme', 'Protéine qui catalyse une réaction biologique de façon spécifique.'],
]);
N('svt', '2nde', 'Biodiversité', [
  ['Biodiversité', 'Diversité du vivant à trois niveaux : écosystèmes, espèces, gènes.'],
  ['Espèce', 'Ensemble d\'individus capables de se reproduire entre eux et d\'avoir une descendance fertile.'],
  ['Allèle', 'Version d\'un gène.'],
  ['Sélection naturelle', 'Les individus porteurs de caractères avantageux dans un milieu survivent et se reproduisent davantage.'],
  ['Dérive génétique', 'Variation aléatoire des fréquences alléliques, forte dans les petites populations.'],
  ['Modèle de Hardy-Weinberg', 'Sans forces évolutives, les fréquences alléliques restent stables d\'une génération à l\'autre.'],
]);
N('svt', '2nde', 'Géosciences', [
  ['Sol', 'Couche superficielle formée par l\'altération des roches et la décomposition de la matière organique.'],
  ['Humus', 'Matière organique décomposée du sol.'],
  ['Agrosystème', 'Écosystème cultivé et géré par l\'humain pour produire.'],
  ['Érosion', 'Usure et transport des sols et des roches par l\'eau, le vent, la glace.'],
]);
N('svt', '2nde', 'Corps humain', [
  ['Puberté', 'Période de maturation des organes reproducteurs sous l\'effet des hormones.'],
  ['Hormone', 'Molécule produite par une glande, transportée par le sang, qui agit sur des cellules cibles.'],
  ['Microbiote', 'Ensemble des micro-organismes vivant dans ou sur le corps (intestin, peau).'],
  ['Contraception', 'Méthodes qui empêchent la grossesse (hormonales ou mécaniques).'],
]);
N('svt', '1re', 'Division cellulaire', [
  ['Mitose', 'Division d\'une cellule en deux cellules filles génétiquement identiques.'],
  ['Chromosome', 'Molécule d\'ADN associée à des protéines ; à 2 chromatides après réplication.'],
  ['Réplication semi-conservative', 'Chaque nouvelle molécule d\'ADN contient un brin ancien et un brin nouveau.'],
  ['Cycle cellulaire', 'Interphase (G1, S, G2) puis mitose.'],
  ['ADN polymérase', 'Enzyme qui synthétise le nouveau brin d\'ADN.'],
]);
N('svt', '1re', 'Expression du génome', [
  ['Transcription', 'Copie d\'un gène en ARN messager dans le noyau.'],
  ['Traduction', 'Synthèse d\'une protéine à partir de l\'ARNm par les ribosomes.'],
  ['Code génétique', 'Correspondance entre codons (3 nucléotides) et acides aminés ; il est universel et redondant.'],
  ['Mutation', 'Modification de la séquence de l\'ADN (substitution, délétion, insertion).'],
  ['Épigénétique', 'Modifications de l\'expression des gènes sans changement de la séquence d\'ADN.'],
]);
N('svt', '1re', 'Structure du globe', [
  ['Lithosphère', 'Enveloppe rigide (croûte + manteau supérieur) découpée en plaques.'],
  ['Asthénosphère', 'Partie du manteau plus ductile sur laquelle glissent les plaques.'],
  ['Dorsale', 'Zone de divergence où se forme la lithosphère océanique.'],
  ['Subduction', 'Plongée d\'une plaque océanique sous une autre plaque.'],
  ['Onde sismique', 'Onde (P, S) dont l\'étude renseigne sur la structure interne du globe.'],
  ['Moho', 'Limite entre la croûte et le manteau.'],
]);
N('svt', '1re', 'Écosystèmes', [
  ['Écosystème', 'Ensemble formé par un milieu (biotope) et les êtres vivants qui y vivent (biocénose).'],
  ['Réseau trophique', 'Ensemble des chaînes alimentaires d\'un écosystème.'],
  ['Symbiose', 'Association à bénéfices réciproques entre deux espèces.'],
  ['Service écosystémique', 'Bénéfice que l\'humain tire des écosystèmes (pollinisation, épuration de l\'eau…).'],
]);
N('svt', '1re', 'Immunité', [
  ['Immunité innée', 'Défense rapide et non spécifique (réaction inflammatoire, phagocytose).'],
  ['Immunité adaptative', 'Défense spécifique d\'un antigène par les lymphocytes B et T.'],
  ['Anticorps', 'Protéine produite par les plasmocytes qui se lie spécifiquement à un antigène.'],
  ['Antigène', 'Molécule reconnue comme étrangère par le système immunitaire.'],
  ['Mémoire immunitaire', 'Lymphocytes mémoire qui permettent une réponse plus rapide lors d\'un second contact.'],
  ['Vaccination', 'Introduction d\'un antigène inoffensif pour créer une mémoire immunitaire.'],
]);
N('svt', 'tle', 'Génétique', [
  ['Méiose', 'Deux divisions successives produisant 4 cellules haploïdes (gamètes).'],
  ['Brassage interchromosomique', 'Répartition aléatoire des chromosomes homologues en anaphase I.'],
  ['Brassage intrachromosomique', 'Échange de portions de chromatides (crossing-over) en prophase I.'],
  ['Croisement test', 'Croisement avec un individu homozygote récessif pour révéler les gamètes de l\'autre parent.'],
  ['Spéciation', 'Formation d\'une nouvelle espèce par isolement reproducteur.'],
  ['Transfert horizontal', 'Passage de gènes entre organismes sans reproduction (bactéries, virus).'],
]);
N('svt', 'tle', 'Géologie', [
  ['Datation relative', 'Ordonne les événements (principes de superposition, recoupement, inclusion).'],
  ['Datation absolue', 'Donne un âge chiffré grâce à la décroissance radioactive.'],
  ['Fossile stratigraphique', 'Fossile d\'une espèce répandue ayant vécu peu de temps : il date une couche.'],
  ['Orogenèse', 'Formation d\'une chaîne de montagnes.'],
]);
N('svt', 'tle', 'De la plante', [
  ['Domestication', 'Sélection par l\'humain de plantes sauvages pour obtenir des variétés cultivées.'],
  ['Pollinisation', 'Transport du pollen vers le pistil.'],
  ['Stomate', 'Pore de la feuille permettant les échanges gazeux.'],
  ['Sève élaborée', 'Sève transportant les produits de la photosynthèse dans le phloème.'],
]);
N('svt', 'tle', 'Comportements', [
  ['Réflexe myotatique', 'Contraction réflexe d\'un muscle en réponse à son propre étirement.'],
  ['Potentiel d\'action', 'Message nerveux élémentaire ; l\'information est codée en fréquence.'],
  ['Synapse', 'Zone de communication entre deux neurones par un neurotransmetteur.'],
  ['Motoneurone', 'Neurone qui commande la contraction d\'un muscle.'],
  ['Plasticité cérébrale', 'Capacité du cerveau à remodeler ses connexions (apprentissage, récupération).'],
]);
N('svt', 'tle', 'Le corps humain', [
  ['Glycémie', 'Concentration de glucose dans le sang (≈ 1 g/L à jeun).'],
  ['Insuline', 'Hormone hypoglycémiante sécrétée par le pancréas.'],
  ['Glucagon', 'Hormone hyperglycémiante sécrétée par le pancréas.'],
  ['Diabète de type 1', 'Maladie auto-immune : le pancréas ne produit plus d\'insuline.'],
  ['Diabète de type 2', 'Résistance des cellules à l\'insuline.'],
  ['Cortisol', 'Hormone du stress libérée par les glandes surrénales.'],
]);
N('svt', 'tle', 'Climats', [
  ['Effet de serre', 'Absorption par certains gaz de l\'infrarouge émis par la Terre, ce qui réchauffe l\'atmosphère.'],
  ['δ¹⁸O', 'Rapport isotopique de l\'oxygène qui renseigne sur les températures passées.'],
  ['Puits de carbone', 'Réservoir qui absorbe plus de CO₂ qu\'il n\'en émet (océans, forêts).'],
  ['Rétroaction positive', 'Mécanisme qui amplifie une variation (fonte des glaces → albédo plus faible → réchauffement).'],
]);

/* ===== ENSEIGNEMENT SCIENTIFIQUE, SI, SNT ===== */
N('es', '1re', 'Une longue histoire', [
  ['Demi-vie', 'Durée au bout de laquelle la moitié des noyaux radioactifs s\'est désintégrée.'],
  ['Maille cristalline', 'Plus petit motif qui se répète pour former un cristal.'],
  ['Compacité', 'Rapport entre le volume occupé par les atomes et le volume de la maille.'],
]);
N('es', '1re', 'Le Soleil', [
  ['Fusion nucléaire', 'Réunion de noyaux légers (hydrogène) en noyaux plus lourds, source d\'énergie du Soleil.'],
  ['Loi de Wien', 'λ_max × T = 2,9 × 10⁻³ m·K : un corps plus chaud émet à plus courte longueur d\'onde.'],
  ['Albédo', 'Fraction du rayonnement solaire réfléchie par une surface (≈ 0,3 pour la Terre).'],
  ['Bilan radiatif', 'Équilibre entre l\'énergie reçue du Soleil et l\'énergie émise par la Terre.'],
]);
N('es', '1re', 'La Terre', [
  ['Méthode d\'Ératosthène', 'Mesure de la circonférence terrestre à partir de l\'ombre du Soleil dans deux villes.'],
  ['Triangulation', 'Méthode de mesure de distances par les angles d\'un triangle.'],
]);
N('es', '1re', 'Son et musique', [
  ['Fréquence fondamentale', 'Plus petite fréquence d\'un son périodique ; elle fixe la hauteur de la note.'],
  ['Harmonique', 'Composante de fréquence multiple de la fondamentale ; elle donne le timbre.'],
  ['Octave', 'Intervalle entre deux notes dont les fréquences sont dans un rapport 2.'],
]);
N('es', 'tle', 'Science, climat', [
  ['Modèle climatique', 'Simulation numérique du climat à partir des lois physiques.'],
  ['GIEC', 'Groupe d\'experts intergouvernemental sur l\'évolution du climat, qui synthétise les connaissances.'],
  ['Mix énergétique', 'Répartition des sources d\'énergie utilisées par un pays.'],
]);
N('es', 'tle', 'Le futur des énergies', [
  ['Effet Joule', 'Dissipation d\'énergie sous forme thermique dans un conducteur : P = RI².'],
  ['Rendement', 'η = énergie utile / énergie reçue.'],
  ['Transport sous haute tension', 'Élever la tension réduit l\'intensité, donc les pertes par effet Joule.'],
]);
N('es', 'tle', 'Une histoire du vivant', [
  ['Modèle exponentiel', 'Croissance proportionnelle à l\'effectif : Nₙ₊₁ = (1 + r)Nₙ.'],
  ['Modèle logistique', 'Croissance freinée par une capacité limite du milieu.'],
  ['Intelligence artificielle', 'Programmes qui apprennent des régularités à partir de données pour faire des prédictions.'],
]);
N('si', '1re', 'Analyse fonctionnelle', [
  ['SysML', 'Langage de modélisation des systèmes (diagrammes d\'exigences, de blocs, de séquence).'],
  ['Chaîne de puissance', 'Alimenter, distribuer, convertir, transmettre l\'énergie jusqu\'à l\'effecteur.'],
  ['Chaîne d\'information', 'Acquérir, traiter, communiquer l\'information.'],
]);
N('si', 'tle', 'Énergie', [
  ['Couple moteur', 'C, en N·m : P = C·ω en rotation.'],
  ['Asservissement', 'Système en boucle fermée qui corrige l\'écart entre consigne et mesure.'],
  ['Précision', 'Écart final entre la consigne et la sortie.'],
]);
N('snt', '2nde', 'Internet', [
  ['Adresse IP', 'Numéro qui identifie une machine sur un réseau.'],
  ['DNS', 'Annuaire qui traduit un nom de domaine en adresse IP.'],
  ['Protocole TCP/IP', 'Règles de découpage en paquets et d\'acheminement des données sur Internet.'],
  ['HTTP', 'Protocole d\'échange des pages web entre navigateur et serveur.'],
  ['Graphe social', 'Modélisation d\'un réseau social : sommets = personnes, arêtes = relations.'],
]);
N('snt', '2nde', 'Données', [
  ['Métadonnée', 'Donnée qui décrit une autre donnée (date et lieu d\'une photo…).'],
  ['GPS', 'Système de localisation par satellites (trilatération).'],
  ['Pixel', 'Plus petit élément d\'une image numérique, codé en RVB.'],
]);

/* ===== NSI ===== */
N('nsi', '1re', 'Représentation', [
  ['Bit', 'Unité élémentaire d\'information : 0 ou 1.'],
  ['Octet', 'Groupe de 8 bits (256 valeurs).'],
  ['Complément à 2', 'Codage des entiers relatifs : on inverse les bits et on ajoute 1.'],
  ['Virgule flottante', 'Codage approché des réels (norme IEEE 754) : signe, exposant, mantisse.'],
  ['Unicode / UTF-8', 'Codage universel des caractères ; UTF-8 utilise 1 à 4 octets.'],
  ['Table de vérité', 'Tableau donnant la valeur d\'une expression booléenne pour toutes les entrées.'],
]);
N('nsi', '1re', 'Programmation Python', [
  ['Tuple', 'Séquence non modifiable : t = (1, 2).'],
  ['Dictionnaire', 'Ensemble de paires clé : valeur ; d["clé"].'],
  ['Spécification', 'Description de ce que fait une fonction : préconditions, postconditions.'],
  ['Assertion', 'assert condition : arrête le programme si la condition est fausse (test).'],
  ['Compréhension de liste', '[x * 2 for x in L if x > 0] : construit une liste en une ligne.'],
]);
N('nsi', '1re', 'Algorithmique', [
  ['Tri par sélection', 'On cherche le minimum de la partie non triée et on le place au début : O(n²).'],
  ['Tri par insertion', 'On insère chaque élément à sa place dans la partie déjà triée : O(n²).'],
  ['Recherche dichotomique', 'Recherche dans un tableau trié en divisant l\'intervalle par deux : O(log n).'],
  ['Algorithme glouton', 'Fait à chaque étape le choix localement optimal (rendu de monnaie).'],
  ['k plus proches voisins', 'Classe une donnée selon la classe majoritaire de ses k voisins les plus proches.'],
  ['Invariant de boucle', 'Propriété vraie avant et après chaque tour de boucle, utilisée pour prouver un algorithme.'],
]);
N('nsi', '1re', 'Web', [
  ['HTML', 'Langage de structure des pages web (balises).'],
  ['CSS', 'Langage de mise en forme des pages web.'],
  ['Requête GET / POST', 'GET envoie les données dans l\'URL ; POST dans le corps de la requête.'],
  ['Modèle de Von Neumann', 'Architecture : processeur (UAL + unité de contrôle), mémoire unique, entrées-sorties.'],
  ['Système d\'exploitation', 'Logiciel qui gère les ressources de la machine (mémoire, processus, fichiers).'],
]);
N('nsi', 'tle', 'Structures de données', [
  ['Pile', 'Structure LIFO : dernier entré, premier sorti (empiler, dépiler).'],
  ['File', 'Structure FIFO : premier entré, premier sorti (enfiler, défiler).'],
  ['Liste chaînée', 'Suite de maillons contenant une valeur et un lien vers le suivant.'],
  ['Arbre binaire', 'Arbre dont chaque nœud a au plus deux fils.'],
  ['Arbre binaire de recherche', 'Clés du sous-arbre gauche < clé du nœud < clés du sous-arbre droit.'],
  ['Parcours en largeur', 'Visite d\'un graphe ou d\'un arbre niveau par niveau (avec une file).'],
  ['Parcours en profondeur', 'Visite en allant le plus loin possible avant de revenir (avec une pile ou récursivité).'],
]);
N('nsi', 'tle', 'Programmation : récursivité', [
  ['Fonction récursive', 'Fonction qui s\'appelle elle-même, avec un cas de base qui arrête les appels.'],
  ['Classe', 'Modèle d\'objets (POO) regroupant attributs et méthodes.'],
  ['Diviser pour régner', 'Découper un problème en sous-problèmes, les résoudre, puis combiner (tri fusion).'],
  ['Programmation dynamique', 'Mémoriser les résultats des sous-problèmes pour éviter de les recalculer.'],
  ['Paradigme fonctionnel', 'Style de programmation sans effets de bord, à base de fonctions.'],
]);
N('nsi', 'tle', 'Bases de données', [
  ['Relation', 'Table d\'une base de données relationnelle.'],
  ['Clé primaire', 'Attribut (ou groupe) qui identifie de façon unique chaque ligne.'],
  ['Clé étrangère', 'Attribut qui fait référence à la clé primaire d\'une autre table.'],
  ['Jointure', 'JOIN : combine les lignes de deux tables selon une condition.'],
  ['SGBD', 'Système de gestion de bases de données (gère l\'accès concurrent, la sécurité…).'],
]);
N('nsi', 'tle', 'Architecture', [
  ['Processus', 'Programme en cours d\'exécution.'],
  ['Ordonnancement', 'Choix par l\'OS du processus qui utilise le processeur.'],
  ['Interblocage', 'Situation où des processus s\'attendent mutuellement et sont bloqués.'],
  ['Protocole RIP', 'Routage qui minimise le nombre de sauts.'],
  ['Protocole OSPF', 'Routage qui minimise le coût (lié au débit des liaisons).'],
  ['Chiffrement asymétrique', 'Clé publique pour chiffrer, clé privée pour déchiffrer.'],
]);
