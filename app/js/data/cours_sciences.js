/* COURS RÉDIGÉS (sans IA) — mathématiques et physique-chimie.
   REV.cours(matière, niveau, titre du chapitre, { s: explication simple, c: cours, m: méthode et exemple corrigé, p: [pièges] }) */
REV.cours = (mat, niv, titre, obj) => {
  const ch = (REV.data[mat] && REV.data[mat][niv]) || [];
  const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const c = ch.find((x) => norm(x.t).startsWith(norm(titre)));
  if (c) c.cours = obj;
};
const K = REV.cours;

/* ===================== MATHS SECONDE ===================== */
K('maths', '2nde', 'Calcul littéral', {
  s: `Le calcul littéral, c'est calculer avec des lettres comme avec des nombres. **Développer**, c'est « ouvrir les parenthèses » ; **factoriser**, c'est l'inverse : retrouver un produit. Pour résoudre une équation, on garde l'égalité équilibrée comme une balance : ce qu'on fait d'un côté, on le fait de l'autre.`,
  c: `### Développer
- k(a + b) = ka + kb ; (a + b)(c + d) = ac + ad + bc + bd.
- Identités remarquables : (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².
### Factoriser
- Repérer un **facteur commun** : 3x² − 6x = 3x(x − 2).
- Reconnaître une identité : x² − 9 = (x − 3)(x + 3).
### Équations et inéquations
- ax + b = 0 ⇔ x = −b/a (a ≠ 0).
- **Produit nul** : A × B = 0 ⇔ A = 0 ou B = 0.
- Multiplier ou diviser une inéquation par un nombre **négatif** change le sens de l'inégalité.`,
  m: `**Exemple** : résoudre (2x − 1)(x + 3) = 0.
1. C'est un produit égal à 0 : on applique la règle du produit nul.
2. 2x − 1 = 0 ⇔ x = 1/2 ; x + 3 = 0 ⇔ x = −3.
3. Solutions : S = {−3 ; 1/2}.`,
  p: ['(a + b)² n\'est pas a² + b² : il manque le double produit 2ab.', 'Oublier de changer le sens de l\'inégalité en divisant par un négatif.', 'Développer une expression qu\'il fallait factoriser pour résoudre.'],
});
K('maths', '2nde', 'Fonctions', {
  s: `Une fonction est une « machine » : on y met un nombre x, elle rend un seul nombre f(x). Sa courbe montre toutes les paires (x ; f(x)). Lire une courbe, c'est savoir passer de x à f(x) (image) ou de f(x) à x (antécédents).`,
  c: `- **Image** de a : f(a), unique. **Antécédents** de b : les x tels que f(x) = b (zéro, un ou plusieurs).
- **Sens de variation** : f est croissante sur I si a < b ⇒ f(a) ≤ f(b).
- **Fonctions de référence** : carré (parabole, minimum 0 en 0), inverse (définie sur ℝ*, décroissante sur chaque intervalle), racine carrée (définie sur [0 ; +∞[, croissante), cube (croissante sur ℝ).
- **Fonction affine** f(x) = mx + p : droite ; croissante si m > 0, décroissante si m < 0, constante si m = 0.
- **Parité** : paire si f(−x) = f(x) (symétrie par rapport à l'axe des ordonnées), impaire si f(−x) = −f(x).`,
  m: `**Exemple** : f(x) = 3x − 5. Antécédent de 7 ?
On résout 3x − 5 = 7 ⇔ 3x = 12 ⇔ x = 4. L'antécédent de 7 est 4.
**Résolution graphique** de f(x) = k : on trace la droite horizontale y = k et on lit les abscisses des points d'intersection.`,
  p: ['Confondre image (sur l\'axe des ordonnées) et antécédent (sur l\'axe des abscisses).', 'Dire que la fonction inverse est décroissante « sur ℝ* » : elle l\'est sur chacun des deux intervalles séparément.'],
});
K('maths', '2nde', 'Vecteurs', {
  s: `Un vecteur, c'est un déplacement : une direction, un sens et une longueur. Deux flèches de même direction, même sens et même longueur représentent le même vecteur. Additionner deux vecteurs, c'est enchaîner les deux déplacements.`,
  c: `- Coordonnées : AB⃗ (x_B − x_A ; y_B − y_A).
- **Relation de Chasles** : AB⃗ + BC⃗ = AC⃗.
- **Colinéarité** : u⃗(x ; y) et v⃗(x′ ; y′) sont colinéaires ⇔ det(u⃗, v⃗) = xy′ − x′y = 0. Utile pour montrer que des droites sont **parallèles** ou des points **alignés**.
- Milieu de [AB] : ((x_A + x_B)/2 ; (y_A + y_B)/2) ; distance AB = √((x_B − x_A)² + (y_B − y_A)²) en repère orthonormé.
- Équation cartésienne de droite ax + by + c = 0 ; vecteur directeur (−b ; a).`,
  m: `**Exemple** : A(1 ; 2), B(3 ; 6), C(4 ; 8) sont-ils alignés ?
AB⃗(2 ; 4), AC⃗(3 ; 6). det = 2×6 − 3×4 = 0 : les vecteurs sont colinéaires, donc A, B, C sont alignés.`,
  p: ['Inverser l\'ordre dans AB⃗ : c\'est « arrivée moins départ ».', 'La formule de distance n\'est valable qu\'en repère orthonormé.'],
});

/* ===================== MATHS PREMIÈRE ===================== */
K('maths', '1re', 'Second degré', {
  s: `Un trinôme ax² + bx + c se dessine comme une parabole (un « U » si a > 0, un « ∩ » si a < 0). Le **discriminant** Δ dit combien de fois la parabole touche l'axe des abscisses : deux fois (Δ > 0), une fois (Δ = 0) ou jamais (Δ < 0).`,
  c: `- Δ = b² − 4ac.
- Δ > 0 : deux racines x₁ = (−b − √Δ)/(2a), x₂ = (−b + √Δ)/(2a) ; forme factorisée a(x − x₁)(x − x₂).
- Δ = 0 : une racine double x₀ = −b/(2a) ; a(x − x₀)².
- Δ < 0 : pas de racine réelle, pas de factorisation.
- **Forme canonique** : a(x − α)² + β avec α = −b/(2a), β = f(α) ; le sommet est S(α ; β).
- **Signe** : le trinôme est du signe de a, sauf entre les racines.`,
  m: `**Exemple** : résoudre 2x² − 3x − 2 ≥ 0.
1. Δ = 9 + 16 = 25 > 0, √Δ = 5.
2. x₁ = (3 − 5)/4 = −1/2 ; x₂ = (3 + 5)/4 = 2.
3. a = 2 > 0 : positif à l'extérieur des racines. S = ]−∞ ; −1/2] ∪ [2 ; +∞[.`,
  p: ['Oublier les parenthèses dans b² quand b est négatif : (−3)² = 9.', 'Dire « pas de solution » quand Δ < 0 pour une inéquation : le trinôme est alors toujours du signe de a.'],
});
K('maths', '1re', 'Suites numériques', {
  s: `Une suite, c'est une liste de nombres numérotés : u₀, u₁, u₂… **Arithmétique** : on ajoute toujours la même chose (comme une tirelire où l'on met 5 € par semaine). **Géométrique** : on multiplie toujours par le même nombre (comme un placement à 3 % par an).`,
  c: `- Arithmétique de raison r : uₙ₊₁ = uₙ + r ; uₙ = u₀ + nr = u_p + (n − p)r.
- Géométrique de raison q : uₙ₊₁ = q·uₙ ; uₙ = u₀·qⁿ.
- Sommes : 1 + 2 + … + n = n(n + 1)/2 ; 1 + q + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q) (q ≠ 1).
- **Variations** : étudier le signe de uₙ₊₁ − uₙ (ou comparer uₙ₊₁/uₙ à 1 si les termes sont positifs).
- Une évolution de t % correspond à une suite géométrique de raison 1 + t/100.`,
  m: `**Exemple** : un abonnement coûte 20 € en 2026 et augmente de 4 % par an. Prix en 2031 ?
C'est une suite géométrique : u₀ = 20, q = 1,04. u₅ = 20 × 1,04⁵ ≈ 24,33 €.`,
  p: ['Confondre uₙ = u₀ + nr et uₙ = u₁ + nr (décalage d\'indice).', 'Compter le nombre de termes d\'une somme de u₀ à uₙ : il y en a n + 1.'],
});
K('maths', '1re', 'Dérivation', {
  s: `Le nombre dérivé f′(a) mesure la **pente** de la courbe au point d'abscisse a : si on zoome très fort, la courbe ressemble à une droite, la tangente, et f′(a) est son coefficient directeur. Si la pente est positive, la fonction monte ; négative, elle descend.`,
  c: `- f′(a) = lim (h→0) [f(a + h) − f(a)]/h.
- Tangente en a : y = f′(a)(x − a) + f(a).
- Dérivées usuelles : (k)′ = 0 ; (xⁿ)′ = nxⁿ⁻¹ ; (1/x)′ = −1/x² ; (√x)′ = 1/(2√x).
- Opérations : (u + v)′ = u′ + v′ ; (ku)′ = ku′ ; (uv)′ = u′v + uv′ ; (u/v)′ = (u′v − uv′)/v².
- **Variations** : f′ ≥ 0 sur I ⇒ f croissante sur I ; f′ ≤ 0 ⇒ décroissante. Si f′ s'annule en changeant de signe en a, f a un extremum local en a.`,
  m: `**Méthode « étude de variations »** : 1) calculer f′(x) ; 2) étudier son signe (factoriser !) ; 3) dresser le tableau de variations ; 4) calculer les valeurs aux bornes et aux extremums.
**Exemple** : f(x) = x³ − 3x. f′(x) = 3x² − 3 = 3(x − 1)(x + 1). f′ < 0 sur ]−1 ; 1[ et > 0 ailleurs : f croît, décroît de f(−1) = 2 à f(1) = −2, puis croît.`,
  p: ['Dériver un produit en multipliant les dérivées : (uv)′ ≠ u′v′.', 'Oublier que le signe de f′ se lit sur le tableau de signes, pas sur f.'],
});
K('maths', '1re', 'Fonction exponentielle', {
  s: `L'exponentielle est la fonction qui « grandit proportionnellement à elle-même » : plus elle est grande, plus elle augmente vite (comme une population qui se reproduit). C'est la seule fonction égale à sa dérivée et valant 1 en 0.`,
  c: `- exp′ = exp, exp(0) = 1 ; on note eˣ = exp(x), e ≈ 2,718.
- eˣ > 0 pour tout x ; la fonction est strictement croissante sur ℝ.
- eᵃ⁺ᵇ = eᵃeᵇ ; e⁻ᵃ = 1/eᵃ ; eᵃ⁻ᵇ = eᵃ/eᵇ ; (eᵃ)ⁿ = eⁿᵃ.
- eᵃ = eᵇ ⇔ a = b ; eᵃ < eᵇ ⇔ a < b.
- (e^(ax + b))′ = a·e^(ax + b).`,
  m: `**Exemple** : résoudre e^(2x − 1) > e³. L'exponentielle est strictement croissante, donc 2x − 1 > 3 ⇔ x > 2.
**Exemple** : dériver f(x) = (x + 1)eˣ : produit, f′(x) = eˣ + (x + 1)eˣ = (x + 2)eˣ, du signe de x + 2.`,
  p: ['Écrire eᵃ + eᵇ = eᵃ⁺ᵇ : c\'est faux, la propriété concerne le produit.', 'Oublier que eˣ ne s\'annule jamais quand on étudie un signe.'],
});
K('maths', '1re', 'Produit scalaire', {
  s: `Le produit scalaire de deux vecteurs est un nombre qui dit s'ils « vont dans le même sens ». Positif : ils vont plutôt dans le même sens ; négatif : plutôt opposés ; nul : ils sont **perpendiculaires**. C'est l'outil n°1 pour prouver un angle droit.`,
  c: `- u⃗·v⃗ = ‖u⃗‖ × ‖v⃗‖ × cos(u⃗, v⃗).
- En repère orthonormé : u⃗·v⃗ = xx′ + yy′.
- Projection : AB⃗·AC⃗ = AB × AH où H est le projeté orthogonal de C sur (AB) (signe selon le sens).
- u⃗ ⊥ v⃗ ⇔ u⃗·v⃗ = 0.
- **Al-Kashi** : BC² = AB² + AC² − 2·AB·AC·cos Â.
- Vecteur normal n⃗(a ; b) ⇒ droite ax + by + c = 0 ; cercle de centre Ω(x₀ ; y₀) et rayon r : (x − x₀)² + (y − y₀)² = r².`,
  m: `**Exemple** : A(0 ; 0), B(4 ; 2), C(1 ; −2). Le triangle est-il rectangle en A ?
AB⃗(4 ; 2), AC⃗(1 ; −2) ; AB⃗·AC⃗ = 4 − 4 = 0 : oui, il est rectangle en A.`,
  p: ['Utiliser xx′ + yy′ dans un repère non orthonormé.', 'Oublier le cosinus de l\'angle et multiplier seulement les longueurs.'],
});
K('maths', '1re', 'Probabilités conditionnelles', {
  s: `Une probabilité conditionnelle répond à : « sachant qu'on sait déjà ceci, quelle est la chance de cela ? ». Exemple : la probabilité d'avoir un test positif sachant qu'on est malade n'est pas la même que d'être malade sachant que le test est positif. L'**arbre pondéré** est le meilleur outil.`,
  c: `- P_A(B) = P(A ∩ B)/P(A).
- P(A ∩ B) = P(A) × P_A(B) (on multiplie le long d'une branche).
- **Probabilités totales** : si A et Ā forment une partition, P(B) = P(A)P_A(B) + P(Ā)P_Ā(B).
- Les branches issues d'un même nœud ont une somme égale à 1.
- **Indépendance** : P(A ∩ B) = P(A)P(B), ou P_A(B) = P(B).`,
  m: `**Exemple** : 2 % d'une population est malade. Le test est positif pour 95 % des malades et 3 % des non-malades. P(malade | positif) ?
P(T) = 0,02×0,95 + 0,98×0,03 = 0,019 + 0,0294 = 0,0484.
P_T(M) = 0,019/0,0484 ≈ 0,39 : seulement 39 % des positifs sont malades !`,
  p: ['Confondre P_A(B) et P_B(A).', 'Oublier une branche dans la formule des probabilités totales.'],
});
K('maths', '1re', 'Variables aléatoires', {
  s: `Une variable aléatoire transforme le résultat d'une expérience en nombre (un gain, un nombre de piles…). Son **espérance** est la valeur moyenne qu'on obtiendrait en répétant l'expérience un très grand nombre de fois.`,
  c: `- Loi de X : tableau des valeurs xᵢ et des probabilités pᵢ (somme = 1).
- E(X) = Σ xᵢpᵢ.
- V(X) = Σ pᵢ(xᵢ − E(X))² = E(X²) − E(X)² ; σ(X) = √V(X).
- E(aX + b) = aE(X) + b ; V(aX + b) = a²V(X).
- Jeu **équitable** : espérance de gain nulle.`,
  m: `**Exemple** : on mise 2 € ; on gagne 10 € avec probabilité 0,1, rien sinon. Gain algébrique X : 8 (p = 0,1) ou −2 (p = 0,9).
E(X) = 0,8 − 1,8 = −1 : en moyenne, on perd 1 € par partie.`,
  p: ['Oublier de retirer la mise dans le gain.', 'Vérifier que la somme des probabilités vaut 1 avant de calculer.'],
});

/* ===================== MATHS TERMINALE ===================== */
K('maths', 'tle', 'Suites', {
  s: `La **récurrence**, c'est l'effet domino : si le premier domino tombe (initialisation) et si chaque domino fait tomber le suivant (hérédité), alors tous tombent. Pour les limites, on se demande vers quoi « s'approchent » les termes quand n devient immense.`,
  c: `### Raisonnement par récurrence
1. **Initialisation** : vérifier P(n₀).
2. **Hérédité** : supposer P(n) vraie pour un n ≥ n₀ et démontrer P(n + 1).
3. **Conclusion** : P(n) est vraie pour tout n ≥ n₀.
### Limites
- qⁿ → 0 si |q| < 1 ; → +∞ si q > 1.
- Comparaison : uₙ ≥ vₙ et vₙ → +∞ ⇒ uₙ → +∞.
- **Gendarmes** : vₙ ≤ uₙ ≤ wₙ avec vₙ, wₙ → ℓ ⇒ uₙ → ℓ.
- **Convergence monotone** : croissante et majorée ⇒ convergente.
- Si uₙ₊₁ = f(uₙ) converge vers ℓ et f est continue, alors ℓ = f(ℓ).`,
  m: `**Exemple** : u₀ = 0, uₙ₊₁ = 0,5uₙ + 2. Montrer que uₙ ≤ 4.
Init : u₀ = 0 ≤ 4. Hérédité : si uₙ ≤ 4, alors 0,5uₙ ≤ 2 donc uₙ₊₁ ≤ 4. Conclusion : uₙ ≤ 4 pour tout n.
La suite est croissante (à montrer de même) et majorée : elle converge vers ℓ avec ℓ = 0,5ℓ + 2, soit ℓ = 4.
**Seuil en Python** : \`while u < 3.99: u = 0.5*u + 2; n = n + 1\`.`,
  p: ['Écrire l\'hérédité en supposant ce qu\'on veut démontrer pour tout n.', 'Conclure qu\'une suite majorée converge : il faut aussi qu\'elle soit croissante.'],
});
K('maths', 'tle', 'Limites de fonctions', {
  s: `Chercher une limite, c'est regarder ce que devient f(x) quand x s'approche d'une valeur ou part à l'infini. Les cas difficiles (formes indéterminées) se règlent en « mettant en évidence » le terme qui l'emporte.`,
  c: `- Limites de référence : 1/x → 0 en ±∞ ; eˣ → +∞ en +∞ et → 0 en −∞ ; ln x → +∞ en +∞ et → −∞ en 0⁺.
- Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0.
- Polynôme ou fraction rationnelle en ±∞ : limite du terme de plus haut degré (ou du quotient des termes dominants).
- **Croissances comparées** : eˣ/xⁿ → +∞, xⁿe⁻ˣ → 0 en +∞ ; ln x/x → 0 en +∞ ; x ln x → 0 en 0⁺.
- Asymptote horizontale y = ℓ si f → ℓ en ±∞ ; verticale x = a si f → ±∞ en a.`,
  m: `**Exemple** : lim (x→+∞) (eˣ − x). Forme ∞ − ∞. On factorise : eˣ(1 − x/eˣ). Or x/eˣ → 0 (croissances comparées), donc la parenthèse → 1 et la limite vaut +∞.`,
  p: ['Écrire « ∞ − ∞ = 0 ».', 'Oublier de préciser 0⁺ ou 0⁻ pour une limite en un point.'],
});
K('maths', 'tle', 'Continuité', {
  s: `Une fonction continue se trace sans lever le crayon. Le **théorème des valeurs intermédiaires** dit alors : si la courbe part en dessous d'une hauteur k et arrive au-dessus, elle traverse forcément la hauteur k.`,
  c: `- TVI : f continue sur [a ; b], k entre f(a) et f(b) ⇒ l'équation f(x) = k a au moins une solution dans [a ; b].
- **Corollaire** : si de plus f est strictement monotone, la solution est unique.
- Les fonctions usuelles (polynômes, exp, ln, quotients) sont continues sur leur ensemble de définition.
- On encadre la solution α par **balayage** (calculatrice) ou par **dichotomie**.`,
  m: `**Rédaction type bac** : « f est continue et strictement croissante sur [0 ; 2] ; f(0) = −1 < 0 et f(2) = 3 > 0. D'après le corollaire du TVI, l'équation f(x) = 0 admet une unique solution α dans [0 ; 2]. » Puis encadrer : f(0,6) < 0 < f(0,7) ⇒ 0,6 < α < 0,7.`,
  p: ['Oublier d\'écrire « continue » ou « strictement monotone » : chaque hypothèse est notée.', 'Conclure à l\'unicité avec le TVI seul.'],
});
K('maths', 'tle', 'Dérivation, convexité', {
  s: `La dérivée dit si la courbe monte ou descend ; la **dérivée seconde** dit comment elle tourne. Convexe : la courbe a la forme d'un bol (elle « sourit »), elle est au-dessus de ses tangentes. Concave : elle a la forme d'une colline.`,
  c: `- Composée : (f∘g)′ = g′ × f′∘g ; (eᵘ)′ = u′eᵘ ; (ln u)′ = u′/u ; (uⁿ)′ = nu′uⁿ⁻¹ ; (√u)′ = u′/(2√u).
- f convexe sur I ⇔ f′ croissante ⇔ f″ ≥ 0 ⇔ courbe au-dessus de ses tangentes.
- f concave ⇔ f″ ≤ 0 ⇔ courbe en dessous de ses tangentes.
- **Point d'inflexion** : la courbe traverse sa tangente ; f″ s'annule en changeant de signe.
- Inégalité de convexité classique : eˣ ≥ x + 1 ; ln x ≤ x − 1.`,
  m: `**Exemple** : f(x) = xeˣ. f′(x) = (x + 1)eˣ ; f″(x) = (x + 2)eˣ. f″ < 0 sur ]−∞ ; −2[ et > 0 après : f est concave puis convexe, avec un point d'inflexion d'abscisse −2.`,
  p: ['Confondre le signe de f′ (variations) et celui de f″ (convexité).', 'Oublier le facteur u′ en dérivant une composée.'],
});
K('maths', 'tle', 'Fonction logarithme', {
  s: `Le logarithme « défait » l'exponentielle : si eʸ = x, alors y = ln x. Il transforme les multiplications en additions, c'est pour ça qu'il sert à résoudre les équations où l'inconnue est en exposant (« au bout de combien d'années… »).`,
  c: `- Défini sur ]0 ; +∞[ ; ln 1 = 0 ; ln e = 1.
- y = ln x ⇔ x = eʸ ; ln(eˣ) = x ; e^(ln x) = x.
- ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a ; ln √a = ½ ln a.
- (ln x)′ = 1/x : ln est strictement croissante, concave.
- ln a < ln b ⇔ a < b (a, b > 0).`,
  m: `**Exemple (seuil)** : plus petit n tel que 0,8ⁿ < 0,01.
n ln 0,8 < ln 0,01 ⇔ n > ln 0,01 / ln 0,8 (on divise par ln 0,8 < 0 : le sens change) ≈ 20,6. Donc n = 21.`,
  p: ['Oublier de changer le sens de l\'inégalité en divisant par un logarithme négatif.', 'Écrire ln(a + b) = ln a + ln b.', 'Oublier l\'ensemble de définition (ce qui est dans le ln doit être > 0).'],
});
K('maths', 'tle', 'Primitives', {
  s: `Chercher une primitive, c'est faire « la dérivée à l'envers ». Une **équation différentielle** relie une fonction à sa dérivée : par exemple « la vitesse de refroidissement est proportionnelle à l'écart de température ». Sa solution est une famille de fonctions ; une condition initiale choisit la bonne.`,
  c: `- F primitive de f ⇔ F′ = f. Les primitives de f sont les F + C.
- Primitives usuelles : xⁿ → xⁿ⁺¹/(n + 1) ; 1/x → ln x ; eˣ → eˣ ; u′eᵘ → eᵘ ; u′/u → ln|u| ; u′uⁿ → uⁿ⁺¹/(n + 1).
- y′ = ay : y(x) = Ceᵃˣ.
- y′ = ay + b (a ≠ 0) : y(x) = Ceᵃˣ − b/a.
- y′ = ay + f : solution générale = solution particulière + Ceᵃˣ.`,
  m: `**Exemple** : y′ = −2y + 6, y(0) = 1.
Solutions : y = Ce^(−2x) + 3. y(0) = C + 3 = 1 ⇒ C = −2. Donc y(x) = −2e^(−2x) + 3, qui tend vers 3 (solution constante).`,
  p: ['Oublier la constante C.', 'Écrire −b/a avec le mauvais signe : on vérifie avec y′ = 0.'],
});
K('maths', 'tle', 'Calcul intégral', {
  s: `Pour une fonction positive, l'intégrale de a à b est l'**aire** sous la courbe. On la calcule grâce à une primitive : ∫ₐᵇ f = F(b) − F(a). Elle sert aussi à calculer des moyennes (température moyenne d'une journée…).`,
  c: `- ∫ₐᵇ f(x)dx = F(b) − F(a).
- Linéarité : ∫(αf + βg) = α∫f + β∫g ; Chasles : ∫ₐᶜ = ∫ₐᵇ + ∫ᵦᶜ.
- Positivité : f ≥ 0 sur [a ; b] ⇒ ∫ₐᵇ f ≥ 0 ; f ≤ g ⇒ ∫f ≤ ∫g.
- Valeur moyenne : μ = 1/(b − a) × ∫ₐᵇ f.
- Aire entre deux courbes (f ≥ g) : ∫ₐᵇ (f − g).
- **Intégration par parties** : ∫ₐᵇ u v′ = [uv]ₐᵇ − ∫ₐᵇ u′v.`,
  m: `**Exemple (IPP)** : I = ∫₀¹ x eˣ dx. u = x, v′ = eˣ ⇒ u′ = 1, v = eˣ.
I = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1.`,
  p: ['Oublier que l\'aire est en unités d\'aire (à convertir si les unités des axes sont données).', 'Inverser F(b) − F(a).'],
});
K('maths', 'tle', 'Dénombrement', {
  s: `Dénombrer, c'est compter sans tout écrire. La question clé : **l'ordre compte-t-il ?** (un podium : oui ; une équipe : non) et **les répétitions sont-elles permises ?** (un code : oui ; un tirage sans remise : non).`,
  c: `- k-uplets (ordre, répétitions) : nᵏ.
- Arrangements (ordre, sans répétition) : n!/(n − k)! = n(n − 1)…(n − k + 1).
- Permutations : n!.
- Combinaisons (sans ordre, sans répétition) : C(n, k) = n!/(k!(n − k)!).
- C(n, k) = C(n, n − k) ; Pascal : C(n, k) + C(n, k + 1) = C(n + 1, k + 1).
- Nombre de parties d'un ensemble à n éléments : 2ⁿ.`,
  m: `**Exemple** : 10 élèves. Nombre de façons d'élire un délégué et un suppléant : 10 × 9 = 90 (ordre). Nombre de groupes de 3 : C(10, 3) = 120 (sans ordre).`,
  p: ['Utiliser une combinaison quand l\'ordre compte (ou l\'inverse).', 'Oublier que 0! = 1.'],
});
K('maths', 'tle', 'Loi binomiale', {
  s: `On répète n fois la même expérience à deux issues (succès / échec), de façon indépendante. X compte les succès. La loi binomiale donne la probabilité d'avoir exactement k succès : on compte les façons de placer les k succès (C(n, k)) et on multiplie par la probabilité d'une telle suite.`,
  c: `- Schéma de Bernoulli : n épreuves identiques et indépendantes, P(succès) = p.
- X ~ B(n ; p) : P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.
- E(X) = np ; V(X) = np(1 − p) ; σ = √(np(1 − p)).
- P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)ⁿ.
- Calculatrice : binomFdp (P(X = k)) et binomFRép (P(X ≤ k)).`,
  m: `**Rédaction** : « On répète 20 fois, de façon identique et indépendante, une épreuve à deux issues dont le succès a pour probabilité 0,3. X compte les succès : X suit B(20 ; 0,3). »
P(X ≥ 1) = 1 − 0,7²⁰ ≈ 0,9992.`,
  p: ['Oublier de justifier l\'indépendance et le caractère identique des épreuves.', 'Calculer P(X > 3) comme 1 − P(X ≤ 2) au lieu de 1 − P(X ≤ 3).'],
});
K('maths', 'tle', 'Sommes de variables', {
  s: `Quand on additionne des résultats aléatoires (les gains de plusieurs parties, les notes de plusieurs élèves), les espérances s'additionnent toujours. Si les variables sont indépendantes, les variances aussi. Plus on fait la moyenne de nombreux résultats, moins elle s'écarte de l'espérance : c'est la loi des grands nombres.`,
  c: `- E(X + Y) = E(X) + E(Y) ; E(aX + b) = aE(X) + b.
- X, Y indépendantes : V(X + Y) = V(X) + V(Y) ; V(aX + b) = a²V(X).
- Échantillon de taille n : Sₙ = X₁ + … + Xₙ, E(Sₙ) = nE(X), V(Sₙ) = nV(X) ; moyenne Mₙ = Sₙ/n, E(Mₙ) = E(X), V(Mₙ) = V(X)/n.
- **Bienaymé-Tchebychev** : P(|X − E(X)| ≥ δ) ≤ V(X)/δ².
- **Concentration** : P(|Mₙ − E(X)| ≥ δ) ≤ V(X)/(nδ²).`,
  m: `**Exemple** : V(X) = 4. Taille n pour que P(|Mₙ − μ| ≥ 0,5) ≤ 0,05 ?
4/(n × 0,25) ≤ 0,05 ⇔ n ≥ 320.`,
  p: ['Additionner les variances de variables non indépendantes.', 'Oublier le carré dans V(aX) = a²V(X).'],
});
K('maths', 'tle', 'Géométrie dans l\'espace', {
  s: `En 3D, on repère un point par trois coordonnées. Une droite se décrit par un point et une direction (on « avance » de t fois la direction) ; un plan par un point et un vecteur **normal**, perpendiculaire au plan, comme un mât planté dans le sol.`,
  c: `- Droite (A ; u⃗) : x = x_A + ta, y = y_A + tb, z = z_A + tc (t ∈ ℝ).
- Plan de vecteur normal n⃗(a ; b ; c) : ax + by + cz + d = 0.
- Produit scalaire : u⃗·v⃗ = xx′ + yy′ + zz′ ; orthogonalité ⇔ u⃗·v⃗ = 0.
- n⃗ est normal au plan P s'il est orthogonal à deux vecteurs non colinéaires de P.
- Intersection droite / plan : on remplace x, y, z de la représentation paramétrique dans l'équation du plan, on trouve t.
- Projeté orthogonal H de M sur P : H = intersection de P et de la droite (M ; n⃗) ; distance = MH.
- Volume du tétraèdre : (aire de la base × hauteur)/3.`,
  m: `**Exemple** : P : 2x − y + z − 3 = 0, M(1 ; 2 ; 3). Projeté de M sur P ?
Droite (M ; n⃗(2 ; −1 ; 1)) : x = 1 + 2t, y = 2 − t, z = 3 + t. Dans P : 2(1 + 2t) − (2 − t) + (3 + t) − 3 = 0 ⇔ 6t = 0 ⇔ t = 0. M est déjà dans P !`,
  p: ['Prendre un vecteur directeur du plan pour vecteur normal.', 'Oublier qu\'un vecteur normal doit être orthogonal à DEUX vecteurs non colinéaires du plan.'],
});

/* ===================== PHYSIQUE-CHIMIE TERMINALE ===================== */
K('pc', 'tle', 'Acides et bases', {
  s: `Un acide donne un ion H⁺, une base le capte : c'est un échange, comme une balle qu'on se passe. Le pH mesure la quantité d'ions H₃O⁺ : petit pH = très acide. Un **titrage** sert à trouver une concentration inconnue en faisant réagir la solution avec une solution connue jusqu'à l'**équivalence**.`,
  c: `- Couple acide/base AH/A⁻ : AH = A⁻ + H⁺.
- pH = −log[H₃O⁺] ; [H₃O⁺] = 10⁻ᵖᴴ. Ke = [H₃O⁺][HO⁻] = 10⁻¹⁴ à 25 °C.
- Ka = [A⁻][H₃O⁺]/[AH] ; pKa = −log Ka ; pH = pKa + log([A⁻]/[AH]).
- Prédominance : pH < pKa ⇒ AH domine ; pH > pKa ⇒ A⁻ domine.
- **Équivalence** : réactifs introduits dans les proportions stœchiométriques ; pour une réaction 1:1, C_A·V_A = C_B·V_E.
- Repérage : saut de pH (méthode des tangentes, maximum de dpH/dV), indicateur coloré, rupture de pente en conductimétrie.`,
  m: `**Exemple** : 10,0 mL d'acide titrés par la soude à 0,100 mol/L ; V_E = 12,4 mL. C_A = 0,100 × 12,4/10,0 = 0,124 mol/L.
**Méthode** : 1) écrire l'équation de titrage ; 2) relation à l'équivalence ; 3) calcul ; 4) chiffres significatifs cohérents.`,
  p: ['Confondre le volume versé à l\'équivalence et le volume total.', 'Oublier les coefficients stœchiométriques si la réaction n\'est pas 1:1.'],
});
K('pc', 'tle', 'Cinétique', {
  s: `La cinétique étudie la **vitesse** d'une réaction : certaines sont instantanées, d'autres prennent des heures. On peut les accélérer en chauffant, en concentrant les réactifs ou avec un catalyseur.`,
  c: `- Vitesse volumique de disparition : v = −d[A]/dt (pente de la courbe [A](t)).
- **Facteurs cinétiques** : température, concentrations, catalyseur, surface de contact.
- **Temps de demi-réaction** t½ : durée pour que l'avancement atteigne la moitié de sa valeur finale.
- **Ordre 1** : v = k[A] ⇒ [A](t) = [A]₀e^(−kt) ; t½ = ln 2/k (indépendant de [A]₀) ; ln[A] est une fonction affine de t.
- Mécanisme réactionnel : actes élémentaires, intermédiaires réactionnels, flèches courbes du site donneur vers le site accepteur.`,
  m: `**Vérifier un ordre 1** : tracer ln[A] en fonction de t ; si c'est une droite de pente −k, la réaction est d'ordre 1.
**Exemple** : k = 0,05 min⁻¹ ⇒ t½ = 0,693/0,05 ≈ 14 min.`,
  p: ['Un catalyseur ne change pas l\'état final ni le rendement : il change la vitesse.', 'Lire t½ sur la courbe à la moitié de [A]₀ seulement si la réaction est totale.'],
});
K('pc', 'tle', 'Mécanique de Newton', {
  s: `Newton relie les forces au mouvement : un objet change de vitesse seulement si les forces ne se compensent pas, et d'autant plus qu'elles sont fortes et que l'objet est léger (ΣF = ma). Avec l'accélération, on remonte à la vitesse puis à la position en « intégrant ».`,
  c: `- **2e loi** (référentiel galiléen) : ΣF⃗ = m·a⃗.
- a⃗ = dv⃗/dt ; v⃗ = dOM⃗/dt.
- **Chute libre** (seul le poids) : a⃗ = g⃗. Lancer avec v₀ et angle α : x(t) = v₀cos α·t ; z(t) = −½gt² + v₀sin α·t + z₀ ; trajectoire parabolique.
- **Champ électrique** uniforme : F⃗ = qE⃗ ⇒ a⃗ = qE⃗/m.
- **Mouvement circulaire uniforme** : a = v²/r vers le centre. Satellite : v = √(GM/r) ; T = 2πr/v ; 3e loi de Kepler T²/r³ = 4π²/(GM).`,
  m: `**Méthode** : 1) système et référentiel ; 2) bilan des forces ; 3) 2e loi ⇒ a⃗ ; 4) primitives avec conditions initiales ⇒ v⃗(t), puis OM⃗(t) ; 5) équation de la trajectoire en éliminant t.
**Exemple** : chute depuis 20 m sans vitesse initiale : t = √(2h/g) = √(40/9,81) ≈ 2,0 s.`,
  p: ['Oublier les conditions initiales (constantes d\'intégration).', 'Confondre la masse m et le poids P = mg.'],
});
K('pc', 'tle', 'Ondes', {
  s: `Une onde transporte de l'énergie sans transporter de matière (comme la « ola » dans un stade). Le son, la lumière, les vagues sont des ondes. Quand elles passent par une petite ouverture, elles s'étalent (diffraction) ; quand deux ondes se rencontrent, elles peuvent s'additionner ou s'annuler (interférences).`,
  c: `- λ = v × T = v/f.
- Niveau sonore : L = 10 log(I/I₀), I₀ = 10⁻¹² W/m² ; doubler l'intensité ajoute 3 dB.
- **Diffraction** : θ = λ/a ; largeur de la tache centrale L = 2λD/a.
- **Interférences** : constructives si δ = kλ, destructives si δ = (k + ½)λ ; interfrange i = λD/b (fentes d'Young).
- **Effet Doppler** : une source qui se rapproche est perçue avec une fréquence plus grande ; f_R = f_E × v/(v − v_s) (source en approche).`,
  m: `**Exemple** : laser 650 nm, fente 0,1 mm, écran à 2 m : L = 2 × 650×10⁻⁹ × 2/(0,1×10⁻³) = 2,6 cm.
Toujours convertir en mètres avant de calculer.`,
  p: ['Oublier de convertir nm et µm en m.', 'Ajouter des décibels comme des intensités : on additionne les intensités, pas les niveaux.'],
});
K('pc', 'tle', 'Électricité', {
  s: `Un condensateur est un petit « réservoir » de charges électriques. Dans un circuit RC, il se charge progressivement : vite au début, puis de plus en plus lentement. La **constante de temps** τ = RC donne l'échelle de temps de la charge.`,
  c: `- q = C·u ; i = dq/dt = C·du/dt.
- Loi des mailles en charge : E = Ri + u ⇒ RC·du/dt + u = E.
- Solution : u(t) = E(1 − e^(−t/τ)) avec τ = RC ; décharge : u(t) = E·e^(−t/τ).
- À t = τ : 63 % de E ; à t = 5τ : charge quasi complète (99 %).
- Énergie stockée : ½Cu².`,
  m: `**Déterminer τ** : sur la courbe u(t), lire t quand u = 0,63E, ou tracer la tangente à l'origine : elle coupe u = E à t = τ.
**Exemple** : R = 10 kΩ, C = 100 µF ⇒ τ = 1 s.`,
  p: ['Oublier les puissances de 10 (kΩ, µF).', 'Confondre charge (vers E) et décharge (vers 0).'],
});
K('pc', 'tle', 'Thermodynamique', {
  s: `L'énergie thermique passe toujours spontanément du chaud vers le froid. Le premier principe est un bilan d'énergie : ce que le système reçoit (travail W, chaleur Q) modifie son énergie interne U.`,
  c: `- Premier principe (système fermé, au repos) : ΔU = W + Q.
- Solide ou liquide : ΔU = mcΔT ; changement d'état : Q = mL.
- Modes de transfert : conduction, convection, rayonnement.
- Flux thermique à travers une paroi : Φ = (T₁ − T₂)/R_th ; R_th = e/(λS).
- Loi de Newton : le flux échangé est proportionnel à l'écart de température ⇒ T(t) = T_ext + (T₀ − T_ext)e^(−t/τ).
- Gaz parfait : pV = nRT.`,
  m: `**Exemple** : chauffer 2 kg d'eau de 20 °C à 80 °C : Q = 2 × 4180 × 60 ≈ 5,0×10⁵ J.
Conventions : W et Q sont positifs s'ils sont reçus par le système.`,
  p: ['Oublier la convention de signe (reçu > 0).', 'Utiliser des °C dans pV = nRT : il faut des kelvins.'],
});
K('pc', 'tle', 'Radioactivité', {
  s: `Certains noyaux sont instables et se transforment spontanément en émettant un rayonnement. On ne peut pas prévoir quand un noyau précis se désintègre, mais sur un très grand nombre, la moitié a disparu au bout d'une durée fixe : la **demi-vie**.`,
  c: `- Lois de conservation : nombre de masse A et numéro atomique Z.
- α : émission de ⁴₂He ; β⁻ : émission d'un électron (n → p) ; β⁺ : émission d'un positon (p → n).
- N(t) = N₀e^(−λt) ; t½ = ln 2/λ ; activité A = λN (en Bq), qui décroît de la même façon.
- Après n demi-vies, il reste N₀/2ⁿ.
- Datation : t = ln(N₀/N)/λ.`,
  m: `**Exemple** : il reste 25 % du carbone 14 (t½ = 5 730 ans) : 2 demi-vies ⇒ environ 11 460 ans.`,
  p: ['Croire que tout a disparu après deux demi-vies : il en reste un quart.', 'Oublier de convertir la demi-vie dans la même unité que t.'],
});
