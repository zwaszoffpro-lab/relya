/* Générateurs d'exercices : chaque appel produit un énoncé NOUVEAU avec sa correction détaillée.
   Retour : { q, type:'num'|'choix'|'texte', a, tol, choix, bonne, sol, unite } */
REV.G = (() => {
  const { rnd, rndNZ, pick, shuffle, fr, frac, poly, binom, fact, round } = U;
  const G = {};
  const def = (id, nom, niveau, f) => (G[id] = { id, nom, niveau, f });
  const num = (q, a, sol, tol = 0.01, unite = '') => ({ type: 'num', q, a, sol, tol, unite });
  const qcm = (q, bonne, mauvaises, sol) => {
    const choix = shuffle([bonne, ...[...new Set(mauvaises)].filter((m) => m !== bonne).slice(0, 3)]);
    return { type: 'choix', q, choix, bonne: choix.indexOf(bonne), sol };
  };
  const txt = (q, a, sol) => ({ type: 'texte', q, a, sol });

  /* ---------------- SECONDE ---------------- */
  def('calc_frac', 'Calcul de fractions', '2nde', () => {
    const b = rnd(2, 9), d = rnd(2, 9), a = rndNZ(-9, 9), c = rndNZ(-9, 9);
    const n = a * d + c * b, den = b * d;
    return num(`Calculer A = ${frac(a, b)} + ${frac(c, d)}. (Réponse exacte : fraction « p/q » ou décimal)`, n / den,
      `On met au même dénominateur ${b}×${d} = ${den} :\nA = ${a * d}/${den} + ${c * b}/${den} = ${n}/${den} = ${frac(n, den)}.`, 0.001);
  });
  def('puissances', 'Puissances de 10', '2nde', () => {
    const a = rnd(-6, 9), b = rnd(-6, 9), c = rnd(-6, 9);
    return num(`Écrire 10${U.sup(a)} × 10${U.sup(b)} / 10${U.sup(c)} sous la forme 10ⁿ. Donner n.`, a + b - c,
      `10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ et 10ᵃ / 10ᶜ = 10ᵃ⁻ᶜ, donc n = ${a} + (${b}) − (${c}) = ${a + b - c}.`, 0);
  });
  def('eq1', 'Équation du 1er degré', '2nde', () => {
    let a = rndNZ(-6, 9), c = rndNZ(-6, 9); while (a === c) c = rndNZ(-6, 9);
    const b = rnd(-12, 12), d = rnd(-12, 12);
    const x = (d - b) / (a - c);
    return num(`Résoudre : ${poly([a, b])} = ${poly([c, d])}. Donner x (valeur exacte ou arrondie au centième).`, x,
      `On regroupe les x : (${a} − (${c}))x = ${d} − (${b}), soit ${a - c}x = ${d - b}, donc x = ${frac(d - b, a - c)}${Number.isInteger(x) ? '' : ' ≈ ' + fr(x, 2)}.`, 0.01);
  });
  def('pourcent', 'Évolutions successives', '2nde', () => {
    const t1 = rnd(5, 40), t2 = rnd(5, 40), up = pick([true, false]);
    const cm = (1 + t1 / 100) * (up ? 1 + t2 / 100 : 1 - t2 / 100); const t = (cm - 1) * 100;
    return num(`Un prix augmente de ${t1} % puis ${up ? 'augmente' : 'baisse'} de ${t2} %. Quel est le taux d'évolution global en % ? (arrondi à 0,01)`, round(t, 2),
      `Coefficients multiplicateurs : ${fr(1 + t1 / 100)} × ${fr(up ? 1 + t2 / 100 : 1 - t2 / 100)} = ${fr(cm, 4)}.\nTaux global = (${fr(cm, 4)} − 1) × 100 ≈ ${fr(t, 2)} %. Attention : on n'additionne JAMAIS les pourcentages.`, 0.02, '%');
  });
  def('distance', 'Distance dans un repère', '2nde', () => {
    const xa = rnd(-6, 6), ya = rnd(-6, 6), xb = rnd(-6, 6), yb = rnd(-6, 6);
    const d = Math.hypot(xb - xa, yb - ya);
    return num(`Dans un repère orthonormé, A(${xa} ; ${ya}) et B(${xb} ; ${yb}). Calculer AB (arrondi au centième).`, round(d, 2),
      `AB = √((x_B − x_A)² + (y_B − y_A)²) = √(${(xb - xa) ** 2} + ${(yb - ya) ** 2}) = √${(xb - xa) ** 2 + (yb - ya) ** 2} ≈ ${fr(d, 2)}.`, 0.011);
  });
  def('coef_dir', 'Coefficient directeur', '2nde', () => {
    const xa = rnd(-6, 6), ya = rnd(-6, 6); let xb = rnd(-6, 6); while (xb === xa) xb = rnd(-6, 6); const yb = rnd(-6, 6);
    return num(`Coefficient directeur de la droite (AB) avec A(${xa} ; ${ya}) et B(${xb} ; ${yb}) ?`, (yb - ya) / (xb - xa),
      `m = (y_B − y_A)/(x_B − x_A) = ${yb - ya}/${xb - xa} = ${frac(yb - ya, xb - xa)}.`, 0.01);
  });
  def('stats_moy', 'Moyenne et médiane', '2nde', () => {
    const v = Array.from({ length: pick([6, 7, 8]) }, () => rnd(2, 20));
    const s = [...v].sort((a, b) => a - b); const n = s.length;
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; const moy = v.reduce((a, b) => a + b) / n;
    return pick([
      num(`Série : ${v.join(' ; ')}. Calculer la moyenne (arrondie au centième).`, round(moy, 2), `Somme = ${v.reduce((a, b) => a + b)}, effectif = ${n}, moyenne = ${fr(moy, 2)}.`, 0.011),
      num(`Série : ${v.join(' ; ')}. Donner la médiane.`, med, `Série triée : ${s.join(' ; ')}. Effectif ${n} ${n % 2 ? 'impair : valeur centrale' : 'pair : moyenne des deux valeurs centrales'} → médiane = ${fr(med)}.`, 0.001),
    ]);
  });
  def('proba_simple', 'Probabilités (équiprobabilité)', '2nde', () => {
    const r = rnd(2, 8), b = rnd(2, 8), v = rnd(1, 6); const t = r + b + v;
    return num(`Une urne contient ${r} boules rouges, ${b} bleues et ${v} vertes. On tire une boule au hasard. P(« la boule n'est pas rouge ») ? (fraction ou décimal)`, (b + v) / t,
      `Événement contraire : P(non R) = 1 − P(R) = 1 − ${r}/${t} = ${frac(b + v, t)}.`, 0.001);
  });

  /* ---------------- PREMIÈRE ---------------- */
  def('second_degre', 'Second degré', '1re', () => {
    const a = rndNZ(-3, 3), r1 = rnd(-6, 6), r2 = rnd(-6, 6); const b = -a * (r1 + r2), c = a * r1 * r2; const D = b * b - 4 * a * c;
    return pick([
      num(`f(x) = ${poly([a, b, c])}. Calculer le discriminant Δ.`, D, `Δ = b² − 4ac = (${b})² − 4×(${a})×(${c}) = ${D}.`, 0),
      num(`Résoudre ${poly([a, b, c])} = 0. Donner la PLUS GRANDE solution.`, Math.max(r1, r2),
        `Δ = ${D}${D === 0 ? ' : une racine double x₀ = −b/(2a) = ' + r1 : ` > 0, √Δ = ${Math.sqrt(D)}.\nx₁ = (−b − √Δ)/(2a), x₂ = (−b + √Δ)/(2a) → solutions ${Math.min(r1, r2)} et ${Math.max(r1, r2)}`}.`, 0.001),
      num(`f(x) = ${poly([a, b, c])}. Abscisse du sommet de la parabole ?`, -b / (2 * a), `α = −b/(2a) = ${-b}/${2 * a} = ${frac(-b, 2 * a)}.`, 0.01),
    ]);
  });
  def('derivee_poly', 'Nombre dérivé d\'un polynôme', '1re', () => {
    const a = rnd(-3, 3), b = rnd(-5, 5), c = rnd(-6, 6), d = rnd(-9, 9), x0 = rnd(-3, 3);
    const v = 3 * a * x0 * x0 + 2 * b * x0 + c;
    return num(`f(x) = ${poly([a, b, c, d])}. Calculer f′(${x0}).`, v, `f′(x) = ${poly([3 * a, 2 * b, c])}, donc f′(${x0}) = ${v}.`, 0);
  });
  def('tangente', 'Équation de tangente', '1re', () => {
    const p = rnd(-5, 5), a = rndNZ(-4, 4);
    return num(`f(x) = ${poly([1, p, 0])}. La tangente en a = ${a} a pour équation y = mx + p. Donner p (ordonnée à l'origine).`, -a * a,
      `f′(x) = 2x ${p >= 0 ? '+' : '−'} ${Math.abs(p)}, f′(${a}) = ${2 * a + p}, f(${a}) = ${a * a + p * a}.\ny = f′(a)(x − a) + f(a) = ${2 * a + p}x + ${a * a + p * a - a * (2 * a + p)} → p = ${-a * a}.`, 0);
  });
  def('derivee_qcm', 'Dérivées usuelles', '1re', () => {
    const k = rndNZ(-5, 5), a = rnd(2, 5), b = rnd(1, 6), n = rnd(2, 5);
    return pick([
      () => qcm(`Dérivée de f(x) = e^(${k}x) ?`, `${k}e^(${k}x)`, [`e^(${k}x)`, `${k}x·e^(${k}x−1)`, `e^(${k})`], `(e^u)′ = u′e^u avec u = ${k}x, u′ = ${k}.`),
      () => qcm('Dérivée de f(x) = x·eˣ ?', '(x + 1)eˣ', ['eˣ', 'x·eˣ', '(x − 1)eˣ'], '(uv)′ = u′v + uv′ = 1·eˣ + x·eˣ = (x + 1)eˣ.'),
      () => qcm(`Dérivée de f(x) = ln(${a}x + ${b}) sur son domaine ?`, `${a}/(${a}x + ${b})`, [`1/(${a}x + ${b})`, `${a}·ln(${a}x + ${b})`, `1/${a}`], `(ln u)′ = u′/u avec u′ = ${a}.`),
      () => qcm('Dérivée de f(x) = x·ln x (x > 0) ?', 'ln x + 1', ['1/x', 'ln x', '1'], '(uv)′ = 1·ln x + x·(1/x) = ln x + 1.'),
      () => qcm('Dérivée de f(x) = √x (x > 0) ?', '1/(2√x)', ['2√x', '1/√x', '√x/2'], 'Formule du cours : (√x)′ = 1/(2√x).'),
      () => qcm('Dérivée de f(x) = 1/x ?', '−1/x²', ['1/x²', 'ln x', '−1/x'], '(1/x)′ = −1/x².'),
      () => qcm(`Dérivée de f(x) = (${a}x + ${b})${U.sup(n)} ?`, `${n * a}(${a}x + ${b})${U.sup(n - 1)}`, [`${n}(${a}x + ${b})${U.sup(n - 1)}`, `${a}(${a}x + ${b})${U.sup(n)}`, `${n * a}(${a}x + ${b})${U.sup(n)}`], `(uⁿ)′ = n·u′·uⁿ⁻¹ = ${n}×${a}×(${a}x + ${b})${U.sup(n - 1)}.`),
      () => qcm('Dérivée de f(x) = (2x + 1)/(x − 3) ?', '−7/(x − 3)²', ['7/(x − 3)²', '2', '(4x − 5)/(x − 3)²'], '(u/v)′ = (u′v − uv′)/v² = (2(x−3) − (2x+1))/(x−3)² = −7/(x−3)².'),
    ])();
  });
  def('suite_arith', 'Suites arithmétiques', '1re', () => {
    const u0 = rnd(-10, 20), r = rndNZ(-5, 7), n = rnd(10, 40);
    return pick([
      num(`(uₙ) arithmétique, u₀ = ${u0}, raison r = ${r}. Calculer u${n.toString().split('').map((c) => '₀₁₂₃₄₅₆₇₈₉'[c]).join('')}.`, u0 + n * r, `uₙ = u₀ + n·r = ${u0} + ${n}×(${r}) = ${u0 + n * r}.`, 0),
      num(`(uₙ) arithmétique, u₀ = ${u0}, r = ${r}. Calculer S = u₀ + u₁ + … + u_${n}.`, ((n + 1) * (2 * u0 + n * r)) / 2, `S = (nombre de termes) × (premier + dernier)/2 = ${n + 1} × (${u0} + ${u0 + n * r})/2 = ${((n + 1) * (2 * u0 + n * r)) / 2}.`, 0),
    ]);
  });
  def('suite_geo', 'Suites géométriques', '1re', () => {
    const u0 = rnd(1, 9), q = pick([2, 3, 0.5, -2, 1.5]), n = rnd(3, 8);
    const un = u0 * q ** n; const S = q === 1 ? u0 * (n + 1) : (u0 * (1 - q ** (n + 1))) / (1 - q);
    return pick([
      num(`(uₙ) géométrique, u₀ = ${u0}, q = ${fr(q)}. Calculer u_${n}.`, un, `uₙ = u₀ × qⁿ = ${u0} × ${fr(q)}^${n} = ${fr(un)}.`, 0.001),
      num(`(uₙ) géométrique, u₀ = ${u0}, q = ${fr(q)}. Calculer u₀ + u₁ + … + u_${n}.`, S, `S = u₀ × (1 − q^(n+1))/(1 − q) = ${u0} × (1 − ${fr(q)}^${n + 1})/(1 − ${fr(q)}) = ${fr(S)}.`, 0.01),
    ]);
  });
  def('produit_scalaire', 'Produit scalaire (plan)', '1re', () => {
    const a = rnd(-6, 6), b = rnd(-6, 6), c = rnd(-6, 6), d = rnd(-6, 6);
    return num(`u⃗(${a} ; ${b}) et v⃗(${c} ; ${d}) dans un repère orthonormé. Calculer u⃗·v⃗.`, a * c + b * d,
      `u⃗·v⃗ = xx′ + yy′ = ${a}×${c} + ${b}×${d} = ${a * c + b * d}${a * c + b * d === 0 ? ' : les vecteurs sont orthogonaux.' : '.'}`, 0);
  });
  def('trigo', 'Trigonométrie (valeurs remarquables)', '1re', () => {
    const T = [['π/6', '√3/2', '1/2'], ['π/4', '√2/2', '√2/2'], ['π/3', '1/2', '√3/2'], ['π/2', '0', '1'], ['2π/3', '−1/2', '√3/2'], ['3π/4', '−√2/2', '√2/2'], ['5π/6', '−√3/2', '1/2'], ['π', '−1', '0'], ['−π/3', '1/2', '−√3/2'], ['−π/6', '√3/2', '−1/2']];
    const [ang, c, s] = pick(T); const f = pick(['cos', 'sin']); const good = f === 'cos' ? c : s;
    return qcm(`Valeur exacte de ${f}(${ang}) ?`, good, U.shuffle(['0', '1', '−1', '1/2', '−1/2', '√2/2', '−√2/2', '√3/2', '−√3/2']).filter((x) => x !== good),
      `Sur le cercle trigonométrique, le point associé à ${ang} a pour coordonnées (cos ; sin) = (${c} ; ${s}).`);
  });
  def('proba_cond', 'Probabilités conditionnelles', '1re', () => {
    const p = pick([0.2, 0.3, 0.4, 0.45, 0.6, 0.7]), q1 = pick([0.05, 0.1, 0.15, 0.8, 0.9, 0.3]), q2 = pick([0.02, 0.2, 0.25, 0.6, 0.5]);
    const pb = p * q1 + (1 - p) * q2;
    return pick([
      num(`P(A) = ${fr(p)}, P_A(B) = ${fr(q1)}, P_Ā(B) = ${fr(q2)}. Calculer P(B) (arrondi à 10⁻⁴).`, round(pb, 4),
        `Formule des probabilités totales (A, Ā partition) :\nP(B) = P(A)·P_A(B) + P(Ā)·P_Ā(B) = ${fr(p)}×${fr(q1)} + ${fr(1 - p)}×${fr(q2)} = ${fr(pb, 4)}.`, 0.0002),
      num(`P(A) = ${fr(p)}, P_A(B) = ${fr(q1)}, P_Ā(B) = ${fr(q2)}. Calculer P_B(A) (arrondi à 10⁻³).`, round((p * q1) / pb, 3),
        `P(B) = ${fr(pb, 4)} (probabilités totales). P_B(A) = P(A∩B)/P(B) = ${fr(p * q1, 4)}/${fr(pb, 4)} ≈ ${fr((p * q1) / pb, 3)}.`, 0.002),
    ]);
  });
  def('va_esperance', 'Espérance d\'une variable aléatoire', '1re', () => {
    const vals = [rnd(-5, 0), rnd(1, 5), rnd(6, 12)]; const ps = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.25, 0.5, 0.25], [0.4, 0.4, 0.2]]);
    const E = vals.reduce((s, v, i) => s + v * ps[i], 0);
    return num(`Loi de X : P(X=${vals[0]}) = ${fr(ps[0])}, P(X=${vals[1]}) = ${fr(ps[1])}, P(X=${vals[2]}) = ${fr(ps[2])}. Calculer E(X).`, round(E, 3),
      `E(X) = Σ xᵢ·pᵢ = ${vals.map((v, i) => `${v}×${fr(ps[i])}`).join(' + ')} = ${fr(E)}.`, 0.001);
  });

  /* ---------------- TERMINALE ---------------- */
  def('suite_rec', 'Suites récurrentes uₙ₊₁ = a·uₙ + b', 'Tle', () => {
    const a = pick([0.5, 0.8, 0.6, 0.9, 0.25]), b = rnd(1, 12), u0 = rnd(0, 30); const l = b / (1 - a);
    return pick([
      num(`u₀ = ${u0} et uₙ₊₁ = ${fr(a)}uₙ + ${b}. Si (uₙ) converge, quelle est sa limite ℓ ?`, round(l, 3), `ℓ vérifie ℓ = ${fr(a)}ℓ + ${b} (point fixe), donc ℓ(1 − ${fr(a)}) = ${b} et ℓ = ${fr(l)}.\nOn pose vₙ = uₙ − ℓ : (vₙ) est géométrique de raison ${fr(a)}, |q| < 1 donc vₙ → 0.`, 0.01),
      num(`u₀ = ${u0} et uₙ₊₁ = ${fr(a)}uₙ + ${b}. Calculer u₂.`, a * (a * u0 + b) + b, `u₁ = ${fr(a)}×${u0} + ${b} = ${fr(a * u0 + b)} ; u₂ = ${fr(a)}×${fr(a * u0 + b)} + ${b} = ${fr(a * (a * u0 + b) + b)}.`, 0.001),
    ]);
  });
  def('python_suite', 'Programme Python (suites)', 'Tle', () => {
    if (Math.random() < 0.5) {
      const u0 = rnd(1, 10), a = pick([2, 3, 0.5]), b = rnd(-3, 5), n = rnd(3, 5);
      let u = u0; for (let i = 0; i < n; i++) u = a * u + b;
      return num(`Qu'affiche ce programme ?\n\nu = ${u0}\nfor i in range(${n}):\n    u = ${fr(a).replace(',', '.')}*u + ${b}\nprint(u)`, u,
        `range(${n}) fait ${n} tours : on calcule u₁ … u_${n}. Résultat : ${fr(u)}.`, 0.001);
    }
    const u0 = rnd(50, 200), q = pick([1.05, 1.1, 1.2, 0.9, 0.8]), up = q > 1; const S = up ? u0 * pick([2, 3]) : Math.round(u0 / pick([2, 4]));
    let u = u0, n = 0; while (up ? u < S : u > S) { u *= q; n++; }
    return num(`Qu'affiche ce programme ?\n\nu = ${u0}\nn = 0\nwhile u ${up ? '<' : '>'} ${S}:\n    u = ${String(q)}*u\n    n = n + 1\nprint(n)`, n,
      `C'est un algorithme de seuil : on cherche le premier n tel que ${u0}×${String(q).replace('.', ',')}ⁿ ${up ? '≥' : '≤'} ${S}.\nPar le calcul (ou ln) : n = ${n}.`, 0);
  });
  def('limite_qcm', 'Limites de fonctions', 'Tle', () => {
    const a = rndNZ(1, 6), c = rnd(1, 5);
    return pick([
      () => qcm('lim (x→+∞) eˣ / x = ?', '+∞', ['0', '1', '−∞'], 'Croissances comparées : l\'exponentielle l\'emporte sur toute puissance de x.'),
      () => qcm('lim (x→+∞) ln(x) / x = ?', '0', ['+∞', '1', '−∞'], 'Croissances comparées : x l\'emporte sur ln x.'),
      () => qcm('lim (x→0⁺) x·ln(x) = ?', '0', ['−∞', '+∞', '1'], 'Croissances comparées en 0 : lim x ln x = 0.'),
      () => qcm('lim (x→−∞) x·eˣ = ?', '0', ['−∞', '+∞', '1'], 'Croissances comparées : lim (x→−∞) x eˣ = 0.'),
      () => qcm(`lim (x→+∞) (${a}x² + 1)/(${c}x² + 3) = ?`, frac(a, c), ['0', '+∞', frac(1, 3), frac(c, a)], `On factorise par x² : (${a} + 1/x²)/(${c} + 3/x²) → ${frac(a, c)}.`),
      () => qcm('lim (x→0) (eˣ − 1)/x = ?', '1', ['0', '+∞', 'e'], 'C\'est le nombre dérivé de exp en 0 : exp′(0) = e⁰ = 1.'),
      () => qcm('lim (x→+∞) e^(−x) = ?', '0', ['+∞', '1', '−∞'], 'e^(−x) = 1/eˣ et eˣ → +∞.'),
      () => qcm('lim (x→0⁺) ln(x) = ?', '−∞', ['0', '+∞', '1'], 'Limite de référence du logarithme.'),
    ])();
  });
  def('tvi_qcm', 'Continuité et TVI', 'Tle', () => {
    const fa = rnd(-9, -1), fb = rnd(1, 9), k = pick([0, rnd(fa + 1, fb - 1)]);
    const mono = pick([true, false]);
    if (mono) return qcm(`f est continue et strictement croissante sur [0 ; 5], f(0) = ${fa}, f(5) = ${fb}. Combien de solutions a l'équation f(x) = ${k} sur [0 ; 5] ?`,
      'Exactement une', ['Aucune', 'Au moins deux', 'On ne peut pas conclure'],
      `${k} est compris entre f(0) et f(5) ; f est continue et strictement monotone : par le corollaire du TVI (théorème de la bijection), l'équation a une unique solution.`);
    return qcm(`f est continue sur [0 ; 5] (variations inconnues), f(0) = ${fa}, f(5) = ${fb}. Que peut-on dire de f(x) = ${k} sur [0 ; 5] ?`,
      'Au moins une solution', ['Exactement une solution', 'Aucune solution', 'Exactement deux solutions'],
      'TVI : f continue et k entre f(0) et f(5) ⇒ au moins une solution. Sans la stricte monotonie, on ne peut pas affirmer l\'unicité.');
  });
  def('ln_eq', 'Équations avec exp et ln', 'Tle', () => {
    const a = rndNZ(-4, 4), b = rnd(2, 30), N = pick([100, 1000, 500, 10000]), q = pick([2, 3, 1.5]);
    return pick([
      num(`Résoudre e^(${a}x) = ${b}. Donner x arrondi au centième.`, round(Math.log(b) / a, 2), `On applique ln : ${a}x = ln(${b}), x = ln(${b})/${a} ≈ ${fr(Math.log(b) / a, 2)}.`, 0.011),
      num(`Plus petit entier n tel que ${q}ⁿ ≥ ${N} ?`, Math.ceil(Math.log(N) / Math.log(q) - 1e-12), `${q}ⁿ ≥ ${N} ⇔ n·ln(${q}) ≥ ln(${N}) ⇔ n ≥ ln(${N})/ln(${q}) ≈ ${fr(Math.log(N) / Math.log(q), 3)} (ln(${q}) > 0). Donc n = ${Math.ceil(Math.log(N) / Math.log(q) - 1e-12)}.`, 0),
      num(`Résoudre ln(x) = ${a}. Donner x arrondi au millième.`, round(Math.exp(a), 3), `ln x = ${a} ⇔ x = e^${a} ≈ ${fr(Math.exp(a), 3)}.`, 0.002),
    ]);
  });
  def('convexite', 'Convexité et point d\'inflexion', 'Tle', () => {
    const a = rndNZ(-2, 2), k = rnd(-3, 3), c = rnd(-5, 5), d = rnd(-5, 5); const b = -3 * a * k;
    return num(`f(x) = ${poly([a, b, c, d])}. Abscisse du point d'inflexion de la courbe ?`, k,
      `f′(x) = ${poly([3 * a, 2 * b, c])}, f″(x) = ${poly([6 * a, 2 * b])}. f″ s'annule en changeant de signe en x = ${k} : c'est le point d'inflexion.`, 0);
  });
  def('integrale_poly', 'Intégrales', 'Tle', () => {
    const a = rnd(-3, 3), b = rnd(-4, 4), c = rnd(-5, 5), m = rnd(-2, 1), n = m + rnd(1, 3);
    const F = (x) => (a * x ** 3) / 3 + (b * x * x) / 2 + c * x; const I = F(n) - F(m);
    const k = pick([1, 2, -1, 0.5]);
    return pick([
      num(`Calculer ∫ de ${m} à ${n} de (${poly([a, b, c])}) dx (arrondi au centième).`, round(I, 2), `Une primitive : F(x) = ${fr(a / 3)}x³ + ${fr(b / 2)}x² + ${c}x.\nI = F(${n}) − F(${m}) = ${fr(F(n))} − (${fr(F(m))}) = ${fr(I, 3)}.`, 0.011),
      num(`Calculer ∫ de 0 à 1 de e^(${fr(k)}x) dx (arrondi au millième).`, round((Math.exp(k) - 1) / k, 3), `Primitive : (1/${fr(k)})e^(${fr(k)}x). I = (e^${fr(k)} − 1)/${fr(k)} ≈ ${fr((Math.exp(k) - 1) / k, 3)}.`, 0.002),
    ]);
  });
  def('equa_diff', 'Équations différentielles', 'Tle', () => {
    const a = pick([-2, -1, -0.5, 0.5, 1, 2]), b = rnd(-6, 6), y0 = rnd(-5, 8);
    const yc = -b / a; const y1 = (y0 - yc) * Math.exp(a) + yc;
    return pick([
      num(`y′ = ${fr(a)}y ${b < 0 ? '−' : '+'} ${Math.abs(b)}. Quelle est la solution constante ?`, yc, `Solution constante : y′ = 0 ⇒ ${fr(a)}y + ${b} = 0 ⇒ y = ${fr(yc)}.`, 0.001),
      num(`y′ = ${fr(a)}y ${b < 0 ? '−' : '+'} ${Math.abs(b)} avec y(0) = ${y0}. Calculer y(1) (arrondi au centième).`, round(y1, 2),
        `Solutions : y(t) = C·e^(${fr(a)}t) + ${fr(yc)}. y(0) = C + ${fr(yc)} = ${y0} ⇒ C = ${fr(y0 - yc)}.\ny(1) = ${fr(y0 - yc)}·e^${fr(a)} + ${fr(yc)} ≈ ${fr(y1, 2)}.`, 0.011),
    ]);
  });
  def('geo3d_scal', 'Géométrie dans l\'espace : produit scalaire', 'Tle', () => {
    const u = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)], v = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)];
    const s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    return pick([
      num(`u⃗(${u.join(' ; ')}) et v⃗(${v.join(' ; ')}). Calculer u⃗·v⃗.`, s, `u⃗·v⃗ = ${u.map((x, i) => `${x}×${v[i]}`).join(' + ')} = ${s}.`, 0),
      num(`Calculer la norme de u⃗(${u.join(' ; ')}) (arrondie au centième).`, round(Math.hypot(...u), 2), `‖u⃗‖ = √(${u.map((x) => x * x).join(' + ')}) = √${u.reduce((t, x) => t + x * x, 0)} ≈ ${fr(Math.hypot(...u), 2)}.`, 0.011),
    ]);
  });
  def('geo3d_plan', 'Géométrie dans l\'espace : plans', 'Tle', () => {
    const n = [rndNZ(-4, 4), rnd(-4, 4), rndNZ(-4, 4)], M = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
    const d = -(n[0] * M[0] + n[1] * M[1] + n[2] * M[2]);
    return num(`Le plan P a pour vecteur normal n⃗(${n.join(' ; ')}) et passe par M(${M.join(' ; ')}). Son équation est ${n[0]}x + ${n[1]}y + ${n[2]}z + d = 0. Donner d.`, d,
      `M ∈ P ⇒ ${n[0]}×${M[0]} + ${n[1]}×${M[1]} + ${n[2]}×${M[2]} + d = 0 ⇒ d = ${d}.`, 0);
  });
  def('binomiale', 'Loi binomiale', 'Tle', () => {
    const n = rnd(5, 12), p = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.7]), k = rnd(0, Math.min(n, 5));
    const pk = binom(n, k) * p ** k * (1 - p) ** (n - k); const p1 = 1 - (1 - p) ** n;
    return pick([
      num(`X ~ B(${n} ; ${fr(p)}). Calculer P(X = ${k}) (arrondi à 10⁻³).`, round(pk, 3), `P(X = k) = C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ = ${binom(n, k)} × ${fr(p)}^${k} × ${fr(1 - p)}^${n - k} ≈ ${fr(pk, 4)}.`, 0.0011),
      num(`X ~ B(${n} ; ${fr(p)}). Calculer P(X ≥ 1) (arrondi à 10⁻³).`, round(p1, 3), `Événement contraire : P(X ≥ 1) = 1 − P(X = 0) = 1 − ${fr(1 - p)}^${n} ≈ ${fr(p1, 4)}.`, 0.0011),
      num(`X ~ B(${n} ; ${fr(p)}). Calculer E(X).`, n * p, `E(X) = np = ${n} × ${fr(p)} = ${fr(n * p)}.`, 0.001),
      num(`X ~ B(${n} ; ${fr(p)}). Calculer V(X).`, round(n * p * (1 - p), 3), `V(X) = np(1 − p) = ${n} × ${fr(p)} × ${fr(1 - p)} = ${fr(n * p * (1 - p))}.`, 0.001),
    ]);
  });
  def('va_somme', 'Sommes de variables aléatoires, concentration', 'Tle', () => {
    const E = rnd(-5, 10), V = rnd(1, 9), a = rndNZ(-4, 4), b = rnd(-5, 5), n = rnd(10, 100), d = rnd(2, 6);
    return pick([
      num(`E(X) = ${E}, V(X) = ${V}. Calculer V(${a}X + ${b}).`, a * a * V, `V(aX + b) = a²V(X) = ${a * a} × ${V} = ${a * a * V} (b ne change pas la variance).`, 0),
      num(`E(X) = ${E}. Calculer E(${a}X + ${b}).`, a * E + b, `Linéarité : E(aX + b) = aE(X) + b = ${a * E + b}.`, 0),
      num(`X₁, …, X_${n} indépendantes, de même loi, d'espérance ${E} et de variance ${V}. S = X₁ + … + X_${n}. Calculer V(S).`, n * V, `Indépendance : V(S) = n·V(X) = ${n} × ${V} = ${n * V}.`, 0),
      num(`V(X) = ${V}. Majorant donné par Bienaymé-Tchebychev pour P(|X − E(X)| ≥ ${d}) ? (arrondi à 10⁻³)`, round(V / (d * d), 3), `P(|X − E(X)| ≥ δ) ≤ V(X)/δ² = ${V}/${d * d} ≈ ${fr(V / (d * d), 3)}.`, 0.0011),
    ]);
  });
  def('denombrement', 'Dénombrement', 'Tle', () => {
    const n = rnd(5, 12), k = rnd(2, 4);
    return pick([
      num(`Nombre de façons de choisir ${k} élèves parmi ${n} (sans ordre) ?`, binom(n, k), `Combinaisons : C(${n},${k}) = ${n}!/(${k}!·${n - k}!) = ${binom(n, k)}.`, 0),
      num(`Nombre de podiums (1er, 2e, 3e) possibles avec ${n} coureurs ?`, n * (n - 1) * (n - 2), `Arrangements (ordre important, sans répétition) : ${n}×${n - 1}×${n - 2} = ${n * (n - 1) * (n - 2)}.`, 0),
      num(`Nombre de codes de ${k} chiffres (0 à 9, répétitions autorisées) ?`, 10 ** k, `k-uplets : 10^${k} = ${10 ** k}.`, 0),
      num(`Nombre d'anagrammes du mot « ${pick(['MATHS', 'CHIEN', 'LUNDI', 'PRISME'])} » (lettres toutes distinctes) ?`, NaN, ''),
    ].map((x) => { if (Number.isNaN(x.a)) { const w = x.q.match(/« (.+) »/)[1]; x.a = fact(w.length); x.sol = `Permutations de ${w.length} lettres distinctes : ${w.length}! = ${fact(w.length)}.`; x.tol = 0; } return x; }));
  });
  def('complexes', 'Nombres complexes', 'Tle (expertes)', () => {
    const [a, b] = pick([[3, 4], [5, 12], [6, 8], [8, 15], [1, 1], [2, 3]]).map((x) => x * pick([1, -1]));
    const c = rnd(-4, 4), d = rnd(-4, 4);
    return pick([
      num(`Module de z = ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)}i (arrondi au centième) ?`, round(Math.hypot(a, b), 2), `|z| = √(a² + b²) = √(${a * a} + ${b * b}) ≈ ${fr(Math.hypot(a, b), 2)}.`, 0.011),
      num(`z = ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)}i et w = ${c} ${d < 0 ? '−' : '+'} ${Math.abs(d)}i. Partie réelle de z·w ?`, a * c - b * d, `Re(zw) = ac − bd = ${a}×${c} − (${b})×(${d}) = ${a * c - b * d}.`, 0),
      num(`z = ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)}i. Calculer z·z̄.`, a * a + b * b, `z·z̄ = |z|² = a² + b² = ${a * a + b * b}.`, 0),
    ]);
  });

  /* ---------------- SUPÉRIEUR ---------------- */
  def('matrices', 'Matrices 2×2', 'L1', () => {
    const [a, b, c, d] = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)]; const [e, f, g, h] = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
    return pick([
      num(`Déterminant de A = [[${a}, ${b}], [${c}, ${d}]] ?`, a * d - b * c, `det A = ad − bc = ${a}×${d} − ${b}×${c} = ${a * d - b * c}${a * d - b * c === 0 ? ' : A n\'est pas inversible.' : ' ≠ 0 : A est inversible.'}`, 0),
      num(`A = [[${a}, ${b}], [${c}, ${d}]], B = [[${e}, ${f}], [${g}, ${h}]]. Coefficient (1,1) de AB ?`, a * e + b * g, `(AB)₁₁ = ligne 1 de A · colonne 1 de B = ${a}×${e} + ${b}×${g} = ${a * e + b * g}.`, 0),
      num(`Trace de A = [[${a}, ${b}], [${c}, ${d}]] ?`, a + d, `tr A = somme des coefficients diagonaux = ${a + d}.`, 0),
    ]);
  });
  def('ipp', 'Intégration par parties', 'L1', () => {
    const a = rnd(1, 3);
    return num(`Calculer ∫ de 0 à ${a} de x·eˣ dx (arrondi au centième).`, round((a - 1) * Math.exp(a) + 1, 2),
      `IPP avec u = x, v′ = eˣ : ∫ x eˣ = [x eˣ] − ∫ eˣ = [(x − 1)eˣ].\nI = (${a} − 1)e^${a} − (−1) = ${fr((a - 1) * Math.exp(a) + 1, 3)}.`, 0.011);
  });
  def('dl_lim', 'Limites par équivalents / DL', 'L1', () => {
    const a = rndNZ(-5, 6), b = rnd(1, 5);
    return pick([
      num(`lim (x→0) (e^(${a}x) − 1)/x ?`, a, `e^u − 1 ~ u en 0, donc (e^(${a}x) − 1)/x ~ ${a}x/x = ${a}.`, 0),
      num(`lim (x→0) sin(${a}x)/(${b}x) ?`, a / b, `sin u ~ u : sin(${a}x)/(${b}x) ~ ${a}/${b} = ${frac(a, b)}.`, 0.001),
      num(`lim (x→0) ln(1 + ${a}x)/x ?`, a, `ln(1 + u) ~ u, donc la limite vaut ${a}.`, 0),
      num(`Coefficient de x² dans le DL à l'ordre 2 en 0 de e^(${a}x) ?`, (a * a) / 2, `e^u = 1 + u + u²/2 + o(u²) avec u = ${a}x : coefficient ${a * a}/2 = ${fr((a * a) / 2)}.`, 0.001),
    ]);
  });
  def('serie_geo', 'Séries', 'L2', () => {
    const k = rnd(2, 7), c = rnd(1, 5);
    return num(`Somme de la série Σ (n ≥ 0) ${c}·(1/${k})ⁿ ?`, c / (1 - 1 / k), `Série géométrique de raison 1/${k} (|q| < 1) : Σ qⁿ = 1/(1 − q). Somme = ${c} × ${k}/${k - 1} = ${frac(c * k, k - 1)}.`, 0.001);
  });
  def('stats_var', 'Statistiques : variance, écart-type', 'L1', () => {
    const v = Array.from({ length: 5 }, () => rnd(0, 12)); const m = v.reduce((a, b) => a + b) / 5; const V = v.reduce((s, x) => s + (x - m) ** 2, 0) / 5;
    return num(`Série : ${v.join(' ; ')}. Variance (population, divisée par n) arrondie au centième ?`, round(V, 2), `Moyenne = ${fr(m)}. V = (1/n)Σ(xᵢ − x̄)² = ${fr(V, 3)} (écart-type σ = √V ≈ ${fr(Math.sqrt(V), 2)}).`, 0.011);
  });
  def('finance', 'Mathématiques financières', 'L1', () => {
    const C = pick([1000, 2000, 5000, 10000]), r = pick([2, 3, 4, 5, 8]), n = rnd(2, 10);
    return pick([
      num(`Capital de ${C} € placé à ${r} % par an (intérêts composés) pendant ${n} ans. Valeur acquise (à l'euro près) ?`, Math.round(C * (1 + r / 100) ** n), `Cₙ = C₀(1 + r)ⁿ = ${C} × ${fr(1 + r / 100)}^${n} ≈ ${Math.round(C * (1 + r / 100) ** n)} €.`, 1.01, '€'),
      num(`Valeur actuelle de ${C} € reçus dans ${n} ans au taux d'actualisation ${r} % (à l'euro près) ?`, Math.round(C / (1 + r / 100) ** n), `VA = C/(1 + r)ⁿ = ${C}/${fr(1 + r / 100)}^${n} ≈ ${Math.round(C / (1 + r / 100) ** n)} €.`, 1.01, '€'),
    ]);
  });

  /* ---------------- SES / ÉCO ---------------- */
  def('ses_calculs', 'Calculs économiques (taux, indices, CM)', '2nde-Tle', () => {
    const v0 = rnd(80, 400), v1 = rnd(80, 400);
    return pick([
      num(`Le PIB d'un pays passe de ${v0} à ${v1} Md€. Taux de variation en % (arrondi au dixième) ?`, round(((v1 - v0) / v0) * 100, 1), `Taux = (V_arrivée − V_départ)/V_départ × 100 = (${v1} − ${v0})/${v0} × 100 ≈ ${fr(((v1 - v0) / v0) * 100, 1)} %.`, 0.06, '%'),
      num(`Une valeur passe de ${v0} (année de base, indice 100) à ${v1}. Indice de l'année d'arrivée (arrondi au dixième) ?`, round((v1 / v0) * 100, 1), `Indice = V_t / V_base × 100 = ${fr((v1 / v0) * 100, 1)}. Lecture : la valeur a été multipliée par ${fr(v1 / v0, 2)}.`, 0.06),
      num(`Le prix augmente de 10 % et la quantité demandée baisse de ${rnd(2, 25)} %. Élasticité-prix de la demande ?`, NaN, ''),
    ].map((x) => { if (Number.isNaN(x.a)) { const b = Number(x.q.match(/baisse de (\d+)/)[1]); x.a = -b / 10; x.sol = `e = variation % de la quantité / variation % du prix = −${b}/10 = ${fr(-b / 10)}. ${b > 10 ? 'Demande élastique (|e| > 1).' : 'Demande peu élastique (|e| < 1).'}`; x.tol = 0.01; } return x; }));
  });

  /* ---------------- NSI / INFO ---------------- */
  def('binaire', 'Bases (binaire, hexadécimal)', '1re NSI', () => {
    const n = rnd(5, 255);
    return pick([
      txt(`Écrire ${n} en binaire (sans préfixe).`, n.toString(2), `Divisions successives par 2 (on lit les restes de bas en haut) : ${n} = ${n.toString(2)}₂.`),
      num(`Convertir ${n.toString(2)}₂ en décimal.`, n, `On additionne les puissances de 2 des bits à 1 : ${n.toString(2).split('').reverse().map((b, i) => (b === '1' ? `2${U.sup(i)}` : null)).filter(Boolean).reverse().join(' + ')} = ${n}.`, 0),
      num(`Convertir ${n.toString(16).toUpperCase()}₁₆ en décimal.`, n, `Chiffres hexadécimaux : A=10 … F=15. ${n.toString(16).toUpperCase()}₁₆ = ${n}.`, 0),
      num(`Combien d'entiers naturels peut-on coder sur ${pick([4, 8, 10, 16])} bits ?`, NaN, ''),
    ].map((x) => { if (Number.isNaN(x.a)) { const k = Number(x.q.match(/sur (\d+)/)[1]); x.a = 2 ** k; x.sol = `2^${k} = ${2 ** k} valeurs (de 0 à ${2 ** k - 1}).`; x.tol = 0; } return x; }));
  });
  def('complexite_qcm', 'Complexité des algorithmes', 'Tle NSI / L1', () => pick([
    () => qcm('Complexité de la recherche dichotomique dans un tableau trié de taille n ?', 'O(log n)', ['O(n)', 'O(n²)', 'O(1)'], 'On divise l\'intervalle de recherche par 2 à chaque étape.'),
    () => qcm('Complexité du tri par insertion dans le pire cas ?', 'O(n²)', ['O(n log n)', 'O(n)', 'O(log n)'], 'Tableau trié à l\'envers : chaque élément remonte toute la partie triée.'),
    () => qcm('Complexité du tri fusion ?', 'O(n log n)', ['O(n²)', 'O(n)', 'O(2ⁿ)'], 'log n niveaux de division, fusion linéaire à chaque niveau.'),
    () => qcm('Parcours d\'un tableau pour trouver le maximum ?', 'O(n)', ['O(log n)', 'O(n²)', 'O(1)'], 'Chaque élément est examiné une seule fois.'),
    () => qcm('Accès à l\'élément d\'indice i d\'un tableau Python (liste) ?', 'O(1)', ['O(n)', 'O(log n)', 'O(i²)'], 'Accès direct par indice.'),
    () => qcm('Structure de données « dernier entré, premier sorti » ?', 'Pile', ['File', 'Arbre', 'Dictionnaire'], 'LIFO = pile ; FIFO = file.'),
  ])());

  /* ---------------- PHYSIQUE-CHIMIE ---------------- */
  def('phys_mole', 'Quantité de matière', '2nde-1re', () => {
    const [nom, M] = pick([['d\'eau H₂O', 18.0], ['de chlorure de sodium NaCl', 58.5], ['de glucose C₆H₁₂O₆', 180.0], ['de dioxyde de carbone CO₂', 44.0], ['d\'éthanol C₂H₆O', 46.0]]);
    const m = pick([5, 9, 12, 18, 25, 36, 50, 90]);
    return num(`Quantité de matière contenue dans ${m} g ${nom} (M = ${fr(M)} g/mol) ? Réponse en mol, 3 chiffres significatifs.`, m / M, `n = m/M = ${m}/${fr(M)} ≈ ${fr(m / M, 3)} mol.`, Math.max(0.005, (m / M) * 0.01), 'mol');
  });
  def('phys_conc', 'Concentrations et dilution', '2nde-1re', () => {
    const C1 = pick([0.1, 0.2, 0.5, 1.0]), F = pick([2, 5, 10, 20]), V2 = pick([50, 100, 200, 250]);
    const n = pick([0.01, 0.02, 0.05]), V = pick([0.1, 0.25, 0.5]);
    return pick([
      num(`On veut préparer V₂ = ${V2} mL d'une solution ${F} fois moins concentrée qu'une solution mère. Volume V₁ de solution mère à prélever (mL) ?`, V2 / F, `Facteur de dilution F = V₂/V₁ ⇒ V₁ = ${V2}/${F} = ${fr(V2 / F)} mL (pipette jaugée).`, 0.01, 'mL'),
      num(`On dissout ${fr(n)} mol de soluté dans ${fr(V)} L. Concentration en mol/L ?`, n / V, `c = n/V = ${fr(n)}/${fr(V)} = ${fr(n / V)} mol/L.`, 0.001, 'mol/L'),
      num(`Solution mère C₁ = ${fr(C1)} mol/L, on prélève V₁ = ${V2 / F} mL pour obtenir V₂ = ${V2} mL. Concentration C₂ (mol/L) ?`, (C1 * (V2 / F)) / V2, `Conservation de la matière : C₁V₁ = C₂V₂ ⇒ C₂ = ${fr(C1)}×${V2 / F}/${V2} = ${fr(C1 / F, 4)} mol/L.`, 0.0005, 'mol/L'),
    ]);
  });
  def('phys_meca', 'Mécanique (énergie, chute, Newton)', '1re-Tle', () => {
    const m = pick([0.5, 1, 2, 60, 70, 1200]), vk = pick([36, 50, 72, 90, 108, 130]), h = pick([2, 5, 10, 20, 45]), F = rnd(10, 500);
    const v = vk / 3.6;
    return pick([
      num(`Énergie cinétique d'un objet de ${fr(m)} kg à ${vk} km/h ? (en J, arrondie à l'unité)`, Math.round(0.5 * m * v * v), `v = ${vk}/3,6 = ${fr(v, 2)} m/s. Ec = ½mv² = 0,5 × ${fr(m)} × ${fr(v, 2)}² ≈ ${Math.round(0.5 * m * v * v)} J.`, Math.max(1, 0.005 * 0.5 * m * v * v), 'J'),
      num(`Un objet est lâché sans vitesse de ${h} m de haut (frottements négligés, g = 9,81 m/s²). Vitesse à l'arrivée au sol (m/s, au dixième) ?`, round(Math.sqrt(2 * 9.81 * h), 1), `Conservation de l'énergie mécanique : mgh = ½mv² ⇒ v = √(2gh) = √(2×9,81×${h}) ≈ ${fr(Math.sqrt(2 * 9.81 * h), 1)} m/s.`, 0.06, 'm/s'),
      num(`Force résultante de ${F} N sur un objet de ${fr(m)} kg. Accélération (m/s², 2 chiffres après la virgule) ?`, round(F / m, 2), `2e loi de Newton : ΣF = ma ⇒ a = ${F}/${fr(m)} ≈ ${fr(F / m, 2)} m/s².`, Math.max(0.01, (F / m) * 0.005), 'm/s²'),
    ]);
  });
  def('phys_elec', 'Électricité', '2nde-Tle', () => {
    const R = pick([10, 47, 100, 220, 470, 1000]), I = pick([0.01, 0.02, 0.05, 0.1, 0.2]), Rk = pick([1, 2.2, 4.7, 10]), Cu = pick([10, 47, 100, 220]);
    return pick([
      num(`Résistance R = ${R} Ω parcourue par I = ${fr(I)} A. Tension U (V) ?`, R * I, `Loi d'Ohm : U = RI = ${R} × ${fr(I)} = ${fr(R * I)} V.`, 0.01, 'V'),
      num(`Même situation : R = ${R} Ω, I = ${fr(I)} A. Puissance dissipée (W) ?`, round(R * I * I, 4), `P = UI = RI² = ${R} × ${fr(I)}² = ${fr(R * I * I, 4)} W (effet Joule).`, Math.max(0.0005, R * I * I * 0.01), 'W'),
      num(`Circuit RC : R = ${fr(Rk)} kΩ, C = ${Cu} µF. Constante de temps τ en ms ?`, Rk * Cu, `τ = RC = ${fr(Rk)}×10³ × ${Cu}×10⁻⁶ = ${fr(Rk * Cu)}×10⁻³ s = ${fr(Rk * Cu)} ms. À t = 5τ, le condensateur est chargé à plus de 99 %.`, 0.01, 'ms'),
    ]);
  });
  def('phys_ph', 'pH et acides-bases', 'Tle', () => {
    const a = pick([1, 2, 5]), k = rnd(1, 5); const c = a * 10 ** -k; const pH = -Math.log10(c);
    return pick([
      num(`[H₃O⁺] = ${a}×10⁻${k} mol/L. Calculer le pH (au centième).`, round(pH, 2), `pH = −log[H₃O⁺] = −log(${a}×10⁻${k}) ≈ ${fr(pH, 2)}.`, 0.011),
      num(`Une solution a un pH de ${k + 1}. [H₃O⁺] en mol/L ? (écrire par ex. 0,001)`, 10 ** -(k + 1), `[H₃O⁺] = 10^(−pH) = 10⁻${k + 1} mol/L.`, 10 ** -(k + 1) * 0.01, 'mol/L'),
    ]);
  });
  def('phys_ondes', 'Ondes', '1re-Tle', () => {
    const f = pick([50, 440, 1000, 2000, 20000]), v = pick([340, 1500]);
    return num(`Onde sonore de fréquence ${f} Hz se propageant à ${v} m/s. Longueur d'onde λ (m, 3 décimales) ?`, round(v / f, 3), `λ = v/f = ${v}/${f} ≈ ${fr(v / f, 3)} m.`, 0.0011, 'm');
  });
  def('phys_thermo', 'Énergie thermique', 'Tle', () => {
    const m = pick([0.5, 1, 2, 5]), dT = rnd(10, 80);
    return num(`Énergie pour chauffer ${fr(m)} kg d'eau de ${dT} °C (c = 4180 J·kg⁻¹·K⁻¹) ? En kJ, à l'unité.`, Math.round((m * 4180 * dT) / 1000), `Q = mcΔT = ${fr(m)} × 4180 × ${dT} = ${fr(m * 4180 * dT)} J ≈ ${Math.round((m * 4180 * dT) / 1000)} kJ.`, 1.01, 'kJ');
  });

  /* ---------- PHYSIQUE-CHIMIE TERMINALE : thèmes des annales ---------- */
  def('cinetique', 'Cinétique (ordre 1, temps de demi-réaction)', 'Tle', () => {
    const k = pick([0.02, 0.05, 0.1, 0.2, 0.35]), A0 = pick([0.1, 0.2, 0.5, 1.0]), t = rnd(2, 30);
    return pick([
      num(`Réaction d'ordre 1, constante k = ${fr(k)} min⁻¹. Temps de demi-réaction t½ en min (au dixième) ?`, round(Math.log(2) / k, 1), `Pour une loi d'ordre 1 : [A] = [A]₀e^(−kt), donc t½ = ln 2 / k = 0,693/${fr(k)} ≈ ${fr(Math.log(2) / k, 1)} min (indépendant de [A]₀).`, 0.06, 'min'),
      num(`Ordre 1 : [A]₀ = ${fr(A0)} mol/L, k = ${fr(k)} min⁻¹. [A] à t = ${t} min (mol/L, 3 chiffres significatifs) ?`, A0 * Math.exp(-k * t), `[A](t) = [A]₀e^(−kt) = ${fr(A0)} × e^(−${fr(k)}×${t}) ≈ ${fr(A0 * Math.exp(-k * t), 4)} mol/L.`, Math.max(0.0005, A0 * Math.exp(-k * t) * 0.01), 'mol/L'),
    ]);
  });
  def('quotient_reaction', 'Quotient de réaction et sens d\'évolution', 'Tle', () => {
    const K = pick([1e-3, 0.5, 4, 25, 1e5]); const cas = pick(['<', '>', '=']); const Q = cas === '<' ? K / pick([10, 100]) : cas === '>' ? K * pick([10, 100]) : K;
    const f = (x) => (x >= 1e4 || x < 1e-2 ? x.toExponential(0).replace('e', '×10^').replace('+', '') : fr(x));
    const bonne = cas === '<' ? 'Sens direct (formation des produits)' : cas === '>' ? 'Sens indirect (formation des réactifs)' : 'Le système est à l\'équilibre';
    return qcm(`À l'état initial, Qr,i = ${f(Q)} et la constante d'équilibre vaut K = ${f(K)}. Comment évolue le système ?`, bonne,
      ['Sens direct (formation des produits)', 'Sens indirect (formation des réactifs)', 'Le système est à l\'équilibre', 'On ne peut pas savoir sans la température'],
      'Critère d\'évolution spontanée : si Qr < K, évolution dans le sens direct ; si Qr > K, sens indirect ; si Qr = K, équilibre.');
  });
  def('redox', 'Oxydoréduction, piles et électrolyse', 'Tle', () => {
    const I = pick([0.2, 0.5, 1.5, 2, 5]), dt = pick([10, 20, 30, 60, 90]);
    const Q = I * dt * 60;
    return pick([
      num(`Une pile débite I = ${fr(I)} A pendant ${dt} min. Charge électrique Q échangée (C) ?`, Q, `Q = I·Δt = ${fr(I)} × ${dt}×60 = ${fr(Q)} C.`, 0.5, 'C'),
      num(`Une électrolyse fonctionne à I = ${fr(I)} A pendant ${dt} min. Quantité d'électrons échangés n(e⁻) en mol (3 chiffres significatifs) ? (F = 96 500 C/mol)`, Q / 96500, `Q = I·Δt = ${fr(Q)} C, puis n(e⁻) = Q/F = ${fr(Q)}/96500 ≈ ${fr(Q / 96500, 5)} mol.`, Math.max(0.00005, (Q / 96500) * 0.01), 'mol'),
      qcm('À l\'anode d\'une pile ou d\'un électrolyseur se produit :', 'une oxydation', ['une réduction', 'une neutralisation acide-base', 'une précipitation'], 'Anode = oxydation (moyen mnémotechnique : deux voyelles, Anode-Oxydation) ; cathode = réduction (deux consonnes).'),
    ]);
  });
  def('titrage_eq', 'Titrage : exploitation de l\'équivalence', 'Tle', () => {
    const CB = pick([0.05, 0.1, 0.2]), VA = pick([10, 20, 25]), VE = round(rnd(80, 240) / 10, 1);
    return num(`On titre VA = ${VA} mL d'un acide par une solution de soude à CB = ${fr(CB)} mol/L (réaction 1:1). Équivalence pour VE = ${fr(VE)} mL. Concentration CA (mol/L, 3 chiffres significatifs) ?`, (CB * VE) / VA,
      `À l'équivalence, les réactifs sont introduits dans les proportions stœchiométriques : CA·VA = CB·VE ⇒ CA = ${fr(CB)}×${fr(VE)}/${VA} ≈ ${fr((CB * VE) / VA, 4)} mol/L.`, Math.max(0.0005, ((CB * VE) / VA) * 0.01), 'mol/L');
  });
  def('beer_lambert', 'Spectrophotométrie (Beer-Lambert)', 'Tle', () => {
    const k = pick([120, 250, 480, 1500]), A = round(rnd(15, 180) / 100, 2);
    return num(`Loi de Beer-Lambert A = k·c avec k = ${k} L/mol. On mesure A = ${fr(A)}. Concentration c (mol/L, 3 chiffres significatifs) ?`, A / k, `c = A/k = ${fr(A)}/${k} ≈ ${(A / k).toExponential(2).replace('.', ',')} mol/L. (Valable pour des solutions diluées, à la longueur d'onde du maximum d'absorption.)`, (A / k) * 0.01, 'mol/L');
  });
  def('rendement', 'Rendement d\'une synthèse', 'Tle', () => {
    const nth = pick([0.05, 0.1, 0.2]), M = pick([88, 130, 150, 180]), r = rnd(40, 95) / 100; const mexp = round(nth * M * r, 2);
    return num(`Synthèse : quantité maximale de produit attendue n_max = ${fr(nth)} mol (M = ${M} g/mol). On obtient m = ${fr(mexp)} g. Rendement en % (à l'unité) ?`, Math.round((100 * mexp) / (nth * M)), `m_max = n_max × M = ${fr(nth * M)} g. η = m_exp / m_max = ${fr(mexp)}/${fr(nth * M)} ≈ ${Math.round((100 * mexp) / (nth * M))} %.`, 1.01, '%');
  });
  def('orga_qcm', 'Chimie organique (groupes, spectres)', 'Tle', () => pick([
    () => qcm('Le groupe –COOH caractérise la famille des :', 'acides carboxyliques', ['esters', 'aldéhydes', 'alcools'], '–COOH : groupe carboxyle.'),
    () => qcm('Le groupe –COO– (entre deux chaînes carbonées) caractérise les :', 'esters', ['acides carboxyliques', 'amides', 'cétones'], 'Ester R–COO–R′, obtenu par estérification acide + alcool.'),
    () => qcm('Le groupe –CO–NH– caractérise les :', 'amides', ['amines', 'esters', 'acides carboxyliques'], 'Groupe amide.'),
    () => qcm('En spectroscopie IR, une bande large vers 3200-3400 cm⁻¹ indique :', 'une liaison O–H (alcool)', ['une liaison C=O', 'une liaison C–H', 'une liaison C=C'], 'O–H alcool : bande forte et large ; C=O : bande fine et intense vers 1700 cm⁻¹.'),
    () => qcm('Une bande fine et intense vers 1700-1750 cm⁻¹ en IR correspond à :', 'une liaison C=O', ['une liaison O–H', 'une liaison N–H', 'une liaison C–O'], 'Groupe carbonyle C=O.'),
    () => qcm('En RMN, un signal dont les protons ont 3 voisins équivalents apparaît sous forme de :', 'quadruplet', ['triplet', 'doublet', 'singulet'], 'Règle des (n + 1)-uplets : n = 3 voisins → 4 pics.'),
    () => qcm('Un catalyseur :', 'accélère la réaction sans modifier l\'état final', ['augmente le rendement final', 'est consommé par la réaction', 'déplace l\'équilibre'], 'Il intervient dans le mécanisme mais est régénéré.'),
  ])());
  def('projectile', 'Mouvement d\'un projectile', 'Tle', () => {
    const h = pick([1.25, 2, 5, 10, 20]), v0 = pick([3, 5, 8, 12, 20]);
    const t = Math.sqrt((2 * h) / 9.81);
    return pick([
      num(`Une bille quitte une table de hauteur ${fr(h)} m avec une vitesse horizontale v₀ = ${v0} m/s (g = 9,81 m/s², frottements négligés). Durée de chute (s, au centième) ?`, round(t, 2), `Selon z : z(t) = h − ½gt². Au sol z = 0 ⇒ t = √(2h/g) = √(2×${fr(h)}/9,81) ≈ ${fr(t, 2)} s (indépendant de v₀).`, 0.011, 's'),
      num(`Même situation : h = ${fr(h)} m, v₀ = ${v0} m/s. Distance horizontale parcourue (m, au centième) ?`, round(v0 * t, 2), `x(t) = v₀t avec t = √(2h/g) ≈ ${fr(t, 3)} s ⇒ x = ${v0} × ${fr(t, 3)} ≈ ${fr(v0 * t, 2)} m.`, 0.02, 'm'),
    ]);
  });
  def('kepler', 'Satellites et lois de Kepler', 'Tle', () => {
    const hkm = pick([400, 800, 20200, 35786]); const r = 6.37e6 + hkm * 1e3; const GM = 6.67e-11 * 5.97e24;
    const v = Math.sqrt(GM / r), T = (2 * Math.PI * r) / v;
    return pick([
      num(`Satellite en orbite circulaire à ${hkm} km d'altitude (R_T = 6 370 km, G = 6,67×10⁻¹¹ SI, M_T = 5,97×10²⁴ kg). Vitesse en km/s (au centième) ?`, round(v / 1000, 2), `Mouvement circulaire uniforme : v = √(GM_T/r) avec r = R_T + h = ${fr(r / 1e3, 0)} km ⇒ v ≈ ${fr(v / 1000, 2)} km/s.`, 0.03, 'km/s'),
      num(`Même satellite (altitude ${hkm} km). Période de révolution en minutes (à l'unité) ?`, Math.round(T / 60), `T = 2πr/v ≈ ${fr(T, 0)} s ≈ ${Math.round(T / 60)} min. (3e loi de Kepler : T²/r³ = 4π²/(GM_T).)`, Math.max(1.01, (T / 60) * 0.01), 'min'),
    ]);
  });
  def('archimede', 'Fluides : poussée d\'Archimède, pression', 'Tle', () => {
    const V = pick([0.5, 1, 2, 5, 12]), [fl, rho] = pick([['de l\'eau douce', 1000], ['de l\'eau de mer', 1025], ['de l\'huile', 920]]), z = pick([2, 5, 10, 20]);
    return pick([
      num(`Un objet de volume ${fr(V)} L est totalement immergé dans ${fl} (ρ = ${rho} kg/m³, g = 9,81 N/kg). Valeur de la poussée d'Archimède (N, au centième) ?`, round(rho * V * 1e-3 * 9.81, 2), `Π = ρ_fluide × V_immergé × g = ${rho} × ${fr(V * 1e-3)} m³ × 9,81 ≈ ${fr(rho * V * 1e-3 * 9.81, 2)} N.`, 0.02, 'N'),
      num(`Différence de pression entre la surface et ${z} m de profondeur dans ${fl} (ρ = ${rho} kg/m³) ? En hPa (à l'unité).`, Math.round((rho * 9.81 * z) / 100), `Loi de la statique des fluides : Δp = ρgΔz = ${rho} × 9,81 × ${z} = ${fr(rho * 9.81 * z, 0)} Pa ≈ ${Math.round((rho * 9.81 * z) / 100)} hPa.`, 1.01, 'hPa'),
    ]);
  });
  def('flux_thermique', 'Transferts thermiques (flux, résistance)', 'Tle', () => {
    const T1 = rnd(18, 22), T2 = rnd(-5, 10), R = pick([0.02, 0.05, 0.1, 0.5]);
    return num(`Une paroi de résistance thermique R_th = ${fr(R)} K/W sépare une pièce à ${T1} °C de l'extérieur à ${T2} °C. Flux thermique Φ (W, à l'unité) ?`, Math.round((T1 - T2) / R), `Φ = (T_int − T_ext)/R_th = ${T1 - T2}/${fr(R)} = ${fr((T1 - T2) / R, 1)} W, du chaud vers le froid.`, 1.01, 'W');
  });
  def('decibels', 'Intensité sonore et décibels', 'Tle', () => {
    const k = rnd(-7, -2), a = pick([1, 2, 5]); const I = a * 10 ** k; const L = 10 * Math.log10(I / 1e-12); const n = pick([2, 10, 100]);
    return pick([
      num(`Intensité sonore I = ${a}×10${U.sup(k)} W/m² (I₀ = 10⁻¹² W/m²). Niveau d'intensité sonore L en dB (au dixième) ?`, round(L, 1), `L = 10 log(I/I₀) = 10 log(${a}×10${U.sup(k)}/10⁻¹²) ≈ ${fr(L, 1)} dB.`, 0.06, 'dB'),
      num(`Une source produit ${Math.round(L)} dB. Quel niveau (dB, au dixième) pour ${n} sources identiques ?`, round(Math.round(L) + 10 * Math.log10(n), 1), `Les intensités s'ajoutent : I_tot = ${n}I ⇒ L = L₁ + 10 log(${n}) = ${Math.round(L)} + ${fr(10 * Math.log10(n), 1)} = ${fr(Math.round(L) + 10 * Math.log10(n), 1)} dB.`, 0.06, 'dB'),
    ]);
  });
  def('diffraction', 'Diffraction et interférences', 'Tle', () => {
    const lam = pick([450, 532, 633, 650]), a = pick([50, 100, 200]), D = pick([1, 1.5, 2]);
    const L = (2 * lam * 1e-9 * D) / (a * 1e-6);
    return num(`Laser λ = ${lam} nm, fente de largeur a = ${a} µm, écran à D = ${fr(D)} m. Largeur de la tache centrale L (cm, au centième) ? (θ = λ/a, petits angles)`, round(L * 100, 2),
      `θ = λ/a et tan θ ≈ θ = (L/2)/D ⇒ L = 2λD/a = 2 × ${lam}×10⁻⁹ × ${fr(D)} / ${a}×10⁻⁶ ≈ ${fr(L * 100, 2)} cm.`, 0.02, 'cm');
  });
  def('doppler', 'Effet Doppler', 'Tle', () => pick([
    () => qcm('Une ambulance s\'approche d\'un observateur immobile. La fréquence perçue est :', 'plus grande que la fréquence émise', ['plus petite que la fréquence émise', 'égale à la fréquence émise', 'nulle'], 'Source qui se rapproche : les fronts d\'onde sont « tassés », f_perçue > f_émise.'),
    () => qcm('Le décalage vers le rouge (redshift) de la lumière d\'une galaxie indique qu\'elle :', 's\'éloigne de nous', ['se rapproche de nous', 'est immobile', 'est plus chaude'], 'Longueur d\'onde perçue plus grande ⇒ éloignement.'),
    () => { const f = pick([440, 500, 1000]), v = pick([10, 20, 30]); const fp = (f * 340) / (340 - v);
      return num(`Une source émettant f = ${f} Hz s'approche à ${v} m/s d'un observateur immobile (c_son = 340 m/s). Fréquence perçue f′ = f·c/(c − v) en Hz (à l'unité) ?`, Math.round(fp), `f′ = ${f} × 340/(340 − ${v}) ≈ ${Math.round(fp)} Hz.`, 1.01, 'Hz'); },
  ])());
  def('lunette', 'Lunette astronomique', 'Tle', () => {
    const f1 = pick([500, 800, 900, 1000, 1200]), f2 = pick([10, 20, 25, 40]);
    return pick([
      num(`Lunette afocale : objectif f′₁ = ${f1} mm, oculaire f′₂ = ${f2} mm. Grossissement G ?`, f1 / f2, `G = θ′/θ = f′₁/f′₂ = ${f1}/${f2} = ${fr(f1 / f2)}.`, 0.01),
      qcm('Dans une lunette afocale, le foyer image de l\'objectif est confondu avec :', 'le foyer objet de l\'oculaire', ['le foyer image de l\'oculaire', 'le centre optique de l\'oculaire', 'l\'œil de l\'observateur'], 'Système afocal : un objet à l\'infini donne une image à l\'infini.'),
    ]);
  });
  def('photon', 'Photon et effet photoélectrique', 'Tle', () => {
    const lam = pick([254, 400, 532, 650, 800]), W = pick([2.1, 2.3, 4.3]);
    const E = (6.63e-34 * 3.0e8) / (lam * 1e-9) / 1.6e-19;
    return pick([
      num(`Énergie d'un photon de longueur d'onde ${lam} nm, en eV (au centième) ? (h = 6,63×10⁻³⁴ J·s, c = 3,00×10⁸ m/s, 1 eV = 1,60×10⁻¹⁹ J)`, round(E, 2), `E = hc/λ = 6,63×10⁻³⁴ × 3,00×10⁸ / ${lam}×10⁻⁹ ≈ ${(E * 1.6e-19).toExponential(2).replace('.', ',')} J ≈ ${fr(E, 2)} eV.`, Math.max(0.02, E * 0.01), 'eV'),
      qcm(`Un métal a un travail d'extraction W = ${fr(W)} eV. Une lumière de ${lam} nm (photons de ${fr(E, 2)} eV) l'éclaire. Y a-t-il effet photoélectrique ?`, E > W ? 'Oui, car E_photon > W' : 'Non, car E_photon < W',
        ['Oui, car E_photon > W', 'Non, car E_photon < W', 'Oui, si on augmente l\'intensité lumineuse', 'Non, quel que soit le métal'], `Il faut E_photon ≥ W ; ${fr(E, 2)} eV ${E > W ? '>' : '<'} ${fr(W)} eV. Augmenter l'intensité ne change pas l'énergie de chaque photon.`),
    ]);
  });
  def('decroissance', 'Décroissance radioactive', 'Tle', () => {
    const [nuc, th, u] = pick([['carbone 14', 5730, 'ans'], ['iode 131', 8.0, 'jours'], ['césium 137', 30.2, 'ans'], ['technétium 99m', 6.0, 'heures']]);
    const n = rnd(1, 5); const t = round(th * rnd(5, 40) / 10, 1);
    return pick([
      num(`Demi-vie du ${nuc} : ${fr(th)} ${u}. Quel pourcentage des noyaux initiaux reste-t-il après ${fr(n * th)} ${u} ?`, 100 / 2 ** n, `${fr(n * th)} ${u} = ${n} demi-vies ⇒ N/N₀ = (1/2)^${n} = ${fr(100 / 2 ** n, 3)} %.`, 0.01, '%'),
      num(`Demi-vie du ${nuc} : ${fr(th)} ${u}. Pourcentage de noyaux restants après ${fr(t)} ${u} (au dixième) ?`, round(100 * Math.exp((-Math.log(2) * t) / th), 1), `N(t) = N₀e^(−λt) avec λ = ln2/t½ ⇒ N/N₀ = e^(−ln2 × ${fr(t)}/${fr(th)}) ≈ ${fr(100 * Math.exp((-Math.log(2) * t) / th), 1)} %.`, 0.06, '%'),
    ]);
  });

  return G;
})();
