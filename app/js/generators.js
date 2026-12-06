/* Générateurs d'exercices : chaque appel produit un énoncé NOUVEAU avec sa correction détaillée.
   Retour : { q, type:'num'|'choix'|'texte', a, tol, choix, bonne, sol, unite }
   Les énoncés suivent la rédaction des devoirs surveillés et des sujets de bac : mise en situation, cadre posé
   (« On considère la fonction f définie sur ℝ par… », « Dans un repère orthonormé… »), bloc « Données » en
   physique-chimie (constantes et unités), hypothèses, et précision attendue écrite en toutes lettres.
   Règle : un énoncé contient TOUTES les données nécessaires ; il ne renvoie jamais à une autre question. */
REV.G = (() => {
  const { rnd, rndNZ, pick, shuffle, fr, frac, poly, binom, fact, round, gcd } = U;
  const G = {};
  /* signe moins typographique (−) devant les nombres, sauf dans le code Python */
  const moins = (t) => String(t).replace(/(^|[\s(=;:×/[,|{])-(?=\d)/gm, '$1−').replace(/([+×−] )−(\d[\d,]*)/g, '$1(−$2)');
  const propre = (q) => {
    const parts = q.q.split('\n\n');
    q.q = [moins(parts[0]), ...parts.slice(1)].join('\n\n');
    q.sol = moins(q.sol);
    if (q.choix) q.choix = q.choix.map(moins);
    return q;
  };
  const def = (id, nom, niveau, f) => (G[id] = { id, nom, niveau, f: () => propre(f()) });
  const num = (q, a, sol, tol = 0.01, unite = '') => ({ type: 'num', q, a, sol, tol, unite });
  const qcm = (q, bonne, mauvaises, sol) => {
    const choix = shuffle([bonne, ...[...new Set(mauvaises)].filter((m) => m !== bonne).slice(0, 3)]);
    return { type: 'choix', q, choix, bonne: choix.indexOf(bonne), sol };
  };
  const txt = (q, a, sol) => ({ type: 'texte', q, a, sol });
  /* mise en forme des énoncés */
  const L = (...x) => x.filter(Boolean).join('\n');
  const D = (...d) => 'Données :\n' + d.map((x) => '• ' + x).join('\n');
  const terme = (x) => (x === 0 ? '' : ` ${x < 0 ? '−' : '+'} ${fr(Math.abs(x))}`);
  const pt = (...c) => `(${c.map((x) => fr(x)).join(' ; ')})`;
  const ind = (n) => String(n).split('').map((c) => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
  const sup = U.sup;
  const pc = (p) => `${fr(p * 100)} %`;
  const cpx = (a, b) => { const im = b === 0 ? '' : `${Math.abs(b) === 1 ? '' : Math.abs(b)}i`; if (a === 0) return b === 0 ? '0' : (b < 0 ? '−' : '') + im; return b === 0 ? fr(a) : `${fr(a)} ${b < 0 ? '−' : '+'} ${im}`; };
  const lin3 = ([a, b, c]) => poly([a, 0]).replace(/x$/, 'x') + (b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y` : '') + (c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}z` : '');
  const fracTxt = (n, d) => `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`;
  const mono = (k, v = 'x') => (k === 1 ? v : k === -1 ? '−' + v : fr(k) + v);
  const somme = (termes) => termes.filter(([k]) => k !== 0).map(([k, v], i) => (i === 0 ? mono(k, v) : ` ${k < 0 ? '−' : '+'} ${mono(Math.abs(k), v)}`)).join('') || '0';
  const sci = (x, c = 3) => { const [m, e] = x.toExponential(c - 1).split('e'); return `${fr(Number(m), c - 1)}×10${sup(Number(e))}`; };
  const mil = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
  const que = (t) => (/^[aeiouyéèêh]/i.test(t) ? "qu'" : 'que ') + t;
  const egal = (n, d) => (fracTxt(n, d) === frac(n, d) ? frac(n, d) : `${fracTxt(n, d)} = ${frac(n, d)}`);

  /* ---------------- SECONDE ---------------- */
  def('calc_frac', 'Calcul de fractions', '2nde', () => {
    let b = rnd(2, 9), a = rndNZ(-9, 9); while (gcd(a, b) !== 1) a = rndNZ(-9, 9);
    let d = rnd(2, 9), c = rnd(1, 9); while (gcd(c, d) !== 1) c = rnd(1, 9);
    const op = pick(['+', '−', '×']); let n, den, sol;
    if (op === '×') { n = a * c; den = b * d; sol = `On multiplie les numérateurs entre eux et les dénominateurs entre eux :\nA = (${a} × ${c})/(${b} × ${d}) = ${fracTxt(n, den)} = ${frac(n, den)}.`; }
    else { const s = op === '+' ? 1 : -1; n = a * d + s * c * b; den = b * d; sol = `On réduit au même dénominateur ${b} × ${d} = ${den} :\nA = ${fracTxt(a * d, den)} ${op} ${c * b}/${den} = ${fracTxt(n, den)} = ${frac(n, den)}.`; }
    return num(L('Sans utiliser la calculatrice, calculer le nombre A suivant et donner le résultat sous la forme d\'une fraction irréductible :', `A = ${fracTxt(a, b)} ${op} ${c}/${d}`, '(Saisir la fraction sous la forme p/q, ou sa valeur décimale exacte.)'), n / den, sol, 0.001);
  });
  def('puissances', 'Puissances de 10', '2nde', () => {
    const a = rnd(-6, 9), b = rnd(-6, 9), c = rnd(-6, 9);
    return num(L('Sans utiliser la calculatrice, écrire le nombre B suivant sous la forme 10ⁿ, où n est un entier relatif :', `B = (10${sup(a)} × 10${sup(b)}) / 10${sup(c)}`, 'Donner la valeur de n.'), a + b - c,
      `10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ et 10ᵃ / 10ᶜ = 10ᵃ⁻ᶜ, donc n = ${a} + (${b}) − (${c}) = ${a + b - c}.`, 0);
  });
  def('eq1', 'Équation du 1er degré', '2nde', () => {
    let a = rndNZ(-6, 9), c = rndNZ(-6, 9); while (a === c) c = rndNZ(-6, 9);
    const b = rnd(-12, 12), d = rnd(-12, 12);
    const x = (d - b) / (a - c);
    return num(L(`Résoudre dans ℝ l'équation (E) : ${poly([a, b])} = ${poly([c, d])}.`, 'Donner la solution de (E) : valeur exacte (fraction p/q) ou valeur arrondie au centième.'), x,
      `On regroupe les x : (${a} − (${c}))x = ${d} − (${b}), soit ${a - c}x = ${d - b}, donc x = ${frac(d - b, a - c)}${Number.isInteger(x) ? '' : ' ≈ ' + fr(x, 2)}.`, 0.01);
  });
  def('pourcent', 'Évolutions successives', '2nde', () => {
    const t1 = rnd(5, 40), t2 = rnd(5, 40), up = pick([true, false]);
    const [sujet, de] = pick([['Le prix d\'un vélo', 'du prix'], ['Le nombre d\'habitants d\'une commune', 'du nombre d\'habitants'], ['Le loyer mensuel d\'un appartement', 'du loyer'], ['Le cours d\'une action en bourse', 'du cours de l\'action']]);
    const cm = (1 + t1 / 100) * (up ? 1 + t2 / 100 : 1 - t2 / 100); const t = (cm - 1) * 100;
    return num(L(`${sujet} augmente de ${t1} % la première année, puis ${up ? 'augmente' : 'diminue'} de ${t2} % la deuxième année.`, `Déterminer le taux d'évolution global ${de} sur ces deux années, en %, arrondi à 0,01 %.`, '(Un taux négatif correspond à une baisse : saisir par exemple −12,5.)'), round(t, 2),
      `Coefficients multiplicateurs : ${fr(1 + t1 / 100)} × ${fr(up ? 1 + t2 / 100 : 1 - t2 / 100)} = ${fr(cm, 4)}.\nTaux global = (${fr(cm, 4)} − 1) × 100 ≈ ${fr(t, 2)} %. Attention : on n'additionne JAMAIS les pourcentages.`, 0.02, '%');
  });
  def('distance', 'Distance dans un repère', '2nde', () => {
    const xa = rnd(-6, 6), ya = rnd(-6, 6), xb = rnd(-6, 6), yb = rnd(-6, 6);
    const d = Math.hypot(xb - xa, yb - ya);
    return num(L(`Dans un repère orthonormé (O ; I, J), on considère les points A${pt(xa, ya)} et B${pt(xb, yb)}.`, 'Calculer la distance AB. Donner la valeur arrondie au centième.'), round(d, 2),
      `Le repère est orthonormé, donc AB = √((x_B − x_A)² + (y_B − y_A)²) = √(${(xb - xa) ** 2} + ${(yb - ya) ** 2}) = √${(xb - xa) ** 2 + (yb - ya) ** 2} ≈ ${fr(d, 2)}.`, 0.011);
  });
  def('coef_dir', 'Coefficient directeur', '2nde', () => {
    const xa = rnd(-6, 6), ya = rnd(-6, 6); let xb = rnd(-6, 6); while (xb === xa) xb = rnd(-6, 6); const yb = rnd(-6, 6);
    const dy = yb - ya, dx = xb - xa; const intro = `Dans un repère (O ; I, J), on considère les points A${pt(xa, ya)} et B${pt(xb, yb)}.`;
    return pick([
      num(L(intro, 'Déterminer le coefficient directeur m de la droite (AB). (Valeur exacte : fraction p/q ou nombre décimal.)'), dy / dx,
        `x_A ≠ x_B, donc (AB) n'est pas parallèle à l'axe des ordonnées et m = (y_B − y_A)/(x_B − x_A) = ${dy}/${dx} = ${frac(dy, dx)}.`, 0.01),
      num(L(intro, 'La droite (AB) admet une équation de la forme y = mx + p.', 'Déterminer la valeur de p. (Valeur exacte : fraction p/q ou nombre décimal.)'), (ya * dx - dy * xa) / dx,
        `m = (y_B − y_A)/(x_B − x_A) = ${frac(dy, dx)}.\nA ∈ (AB), donc y_A = m·x_A + p, d'où p = y_A − m·x_A = ${ya} − (${frac(dy, dx)}) × (${xa}) = ${frac(ya * dx - dy * xa, dx)}.`, 0.01),
    ]);
  });
  def('stats_moy', 'Moyenne et médiane', '2nde', () => {
    const v = Array.from({ length: pick([6, 7, 8]) }, () => rnd(2, 20));
    const s = [...v].sort((a, b) => a - b); const n = s.length;
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; const moy = v.reduce((a, b) => a + b) / n;
    const intro = pick([`Voici les ${n} notes (sur 20) obtenues par Léa en mathématiques ce trimestre :`, `Voici la durée (en minutes) du trajet domicile-lycée de ${n} élèves d'une classe :`, `Voici le nombre de livres lus cette année par ${n} membres d'un club de lecture :`]);
    return pick([
      num(L(intro, v.join(' ; '), 'Calculer la moyenne de cette série, arrondie au centième.'), round(moy, 2), `Somme des valeurs = ${v.reduce((a, b) => a + b)}, effectif total = ${n}, moyenne = ${v.reduce((a, b) => a + b)}/${n} ≈ ${fr(moy, 2)}.`, 0.011),
      num(L(intro, v.join(' ; '), 'Déterminer la médiane de cette série.'), med, `Série rangée dans l'ordre croissant : ${s.join(' ; ')}. Effectif ${n} ${n % 2 ? `impair : la médiane est la ${(n + 1) / 2}e valeur` : `pair : la médiane est la moyenne des ${n / 2}e et ${n / 2 + 1}e valeurs`}, soit ${fr(med)}.`, 0.001),
    ]);
  });
  def('proba_simple', 'Probabilités (équiprobabilité)', '2nde', () => {
    const r = rnd(2, 8), b = rnd(2, 8), v = rnd(1, 6); const t = r + b + v;
    const intro = `Une urne opaque contient ${pl(r, 'boule')} ${r > 1 ? 'rouges' : 'rouge'}, ${pl(b, 'boule')} ${b > 1 ? 'bleues' : 'bleue'} et ${pl(v, 'boule')} ${v > 1 ? 'vertes' : 'verte'}, indiscernables au toucher. On tire une boule au hasard.`;
    const fin = 'Donner le résultat sous forme de fraction irréductible ou de nombre décimal.';
    return pick([
      num(L(intro, 'On note R l\'événement « la boule tirée est rouge ».', `Calculer la probabilité de l'événement contraire de R, noté R̄. ${fin}`), (b + v) / t, `Il y a ${t} boules, toutes ont la même probabilité d'être tirées. P(R) = ${r}/${t}, donc P(R̄) = 1 − P(R) = 1 − ${r}/${t} = ${egal(b + v, t)}.`, 0.001),
      num(L(intro, `Calculer la probabilité que la boule tirée soit bleue. ${fin}`), b / t, `Situation d'équiprobabilité : P = (nombre de boules bleues)/(nombre total de boules) = ${egal(b, t)}.`, 0.001),
      num(L(intro, `Calculer la probabilité que la boule tirée soit rouge ou verte. ${fin}`), (r + v) / t, `Les événements « rouge » et « verte » sont incompatibles : P = ${r}/${t} + ${v}/${t} = ${egal(r + v, t)}.`, 0.001),
    ]);
  });

  /* ---------------- PREMIÈRE ---------------- */
  def('second_degre', 'Second degré', '1re', () => {
    const a = rndNZ(-3, 3), r1 = rnd(-6, 6), r2 = rnd(-6, 6); const b = -a * (r1 + r2), c = a * r1 * r2; const D0 = b * b - 4 * a * c;
    const intro = `On considère la fonction f définie sur ℝ par f(x) = ${poly([a, b, c])}.`;
    return pick([
      num(L(intro, 'Calculer le discriminant Δ de ce trinôme du second degré.'), D0, `a = ${a}, b = ${b}, c = ${c}. Δ = b² − 4ac = (${b})² − 4 × (${a}) × (${c}) = ${D0}.`, 0),
      num(L(intro, `Résoudre dans ℝ l'équation f(x) = 0. Donner ${r1 === r2 ? 'la solution' : 'la plus grande des deux solutions'}.`), Math.max(r1, r2),
        `Δ = ${D0}${D0 === 0 ? ' : une racine double x₀ = −b/(2a) = ' + r1 : ` > 0, √Δ = ${Math.sqrt(D0)}.\nx₁ = (−b − √Δ)/(2a), x₂ = (−b + √Δ)/(2a) → solutions ${Math.min(r1, r2)} et ${Math.max(r1, r2)}`}.`, 0.001),
      num(L(intro, 'On note P la parabole représentant f dans un repère.', 'Déterminer l\'abscisse α du sommet S de P. (Valeur exacte : fraction p/q ou nombre décimal.)'), -b / (2 * a), `α = −b/(2a) = ${-b}/${2 * a} = ${frac(-b, 2 * a)}.`, 0.01),
    ]);
  });
  def('derivee_poly', 'Nombre dérivé d\'un polynôme', '1re', () => {
    const a = rndNZ(-3, 3), b = rnd(-5, 5), c = rnd(-6, 6), d = rnd(-9, 9), x0 = rnd(-3, 3);
    const v = 3 * a * x0 * x0 + 2 * b * x0 + c;
    return num(L(`On considère la fonction f définie sur ℝ par f(x) = ${poly([a, b, c, d])}.`, 'On admet que f est dérivable sur ℝ et on note f′ sa fonction dérivée.', `Calculer le nombre dérivé f′(${x0}).`), v, `f′(x) = ${poly([3 * a, 2 * b, c])}, donc f′(${x0}) = ${v}.`, 0);
  });
  def('tangente', 'Équation de tangente', '1re', () => {
    const k = rnd(-5, 5), a = rndNZ(-4, 4); const m = 2 * a + k;
    const intro = L(`On considère la fonction f définie sur ℝ par f(x) = ${poly([1, k, 0])}, et on note C_f sa courbe représentative dans un repère.`, `On note T la tangente à C_f au point d'abscisse ${a}. Une équation de T est de la forme y = mx + p.`);
    const sol = `f′(x) = ${poly([2, k])}, f′(${a}) = ${m}, f(${a}) = ${a * a + k * a}.\ny = f′(a)(x − a) + f(a), soit y = ${somme([[m, 'x'], [-a * a, '']])} → m = ${fr(m)} et p = ${fr(-a * a)}.`;
    return pick([num(L(intro, 'Déterminer la valeur de p.'), -a * a, sol, 0), num(L(intro, 'Déterminer la valeur de m.'), m, sol, 0)]);
  });
  def('derivee_qcm', 'Dérivées usuelles', '1re', () => {
    const k = rndNZ(-5, 5), a = rnd(2, 5), b = rnd(1, 6), n = rnd(2, 5);
    return pick([
      () => qcm(`Soit f la fonction définie sur ℝ par f(x) = e^(${k}x). Quelle est l'expression de f′(x) ?`, `${k}e^(${k}x)`, [`e^(${k}x)`, `${k}x·e^(${k}x−1)`, `e^(${k})`], `(e^u)′ = u′e^u avec u = ${k}x, u′ = ${k}.`),
      () => qcm('Soit f la fonction définie sur ℝ par f(x) = x·eˣ. Quelle est l\'expression de f′(x) ?', '(x + 1)eˣ', ['eˣ', 'x·eˣ', '(x − 1)eˣ'], '(uv)′ = u′v + uv′ = 1·eˣ + x·eˣ = (x + 1)eˣ.'),
      () => qcm(`Soit f la fonction définie sur ]−${b}/${a} ; +∞[ par f(x) = ln(${a}x + ${b}). Quelle est l'expression de f′(x) ?`, `${a}/(${a}x + ${b})`, [`1/(${a}x + ${b})`, `${a}·ln(${a}x + ${b})`, `1/${a}`], `(ln u)′ = u′/u avec u = ${a}x + ${b} et u′ = ${a}.`),
      () => qcm('Soit f la fonction définie sur ]0 ; +∞[ par f(x) = x·ln x. Quelle est l\'expression de f′(x) ?', 'ln x + 1', ['1/x', 'ln x', '1'], '(uv)′ = 1·ln x + x·(1/x) = ln x + 1.'),
      () => qcm('Soit f la fonction racine carrée, dérivable sur ]0 ; +∞[. Quelle est l\'expression de f′(x) ?', '1/(2√x)', ['2√x', '1/√x', '√x/2'], 'Formule du cours : (√x)′ = 1/(2√x) pour x > 0.'),
      () => qcm('Soit f la fonction inverse, définie sur ]0 ; +∞[ par f(x) = 1/x. Quelle est l\'expression de f′(x) ?', '−1/x²', ['1/x²', 'ln x', '−1/x'], '(1/x)′ = −1/x².'),
      () => qcm(`Soit f la fonction définie sur ℝ par f(x) = (${a}x + ${b})${sup(n)}. Quelle est l'expression de f′(x) ?`, `${n * a}(${a}x + ${b})${sup(n - 1)}`, [`${n}(${a}x + ${b})${sup(n - 1)}`, `${a}(${a}x + ${b})${sup(n)}`, `${n * a}(${a}x + ${b})${sup(n)}`], `(uⁿ)′ = n·u′·uⁿ⁻¹ = ${n} × ${a} × (${a}x + ${b})${sup(n - 1)}.`),
      () => qcm('Soit f la fonction définie sur ]3 ; +∞[ par f(x) = (2x + 1)/(x − 3). Quelle est l\'expression de f′(x) ?', '−7/(x − 3)²', ['7/(x − 3)²', '2', '(4x − 5)/(x − 3)²'], '(u/v)′ = (u′v − uv′)/v² = (2(x−3) − (2x+1))/(x−3)² = −7/(x−3)².'),
    ])();
  });
  def('suite_arith', 'Suites arithmétiques', '1re', () => {
    const u0 = rnd(-10, 20), r = rndNZ(-5, 7), n = rnd(10, 40);
    const intro = `On considère la suite arithmétique (uₙ) de premier terme u₀ = ${u0} et de raison r = ${r}.`;
    const U0 = rnd(80, 300), R = rnd(5, 30), N = rnd(3, 15);
    return pick([
      num(L(intro, `Calculer u${ind(n)}.`), u0 + n * r, `uₙ = u₀ + n·r = ${u0} + ${n} × (${r}) = ${u0 + n * r}.`, 0),
      num(L(intro, `Calculer la somme S = u₀ + u₁ + … + u${ind(n)}.`), ((n + 1) * (2 * u0 + n * r)) / 2, `u${ind(n)} = ${u0} + ${n} × (${r}) = ${u0 + n * r}. S = (nombre de termes) × (premier + dernier)/2 = ${n + 1} × (${u0} + ${u0 + n * r})/2 = ${((n + 1) * (2 * u0 + n * r)) / 2}.`, 0),
      num(L(`Un club de sport compte ${U0} adhérents en 2025. On suppose que chaque année, le club gagne ${R} adhérents (et n'en perd aucun).`, 'On note uₙ le nombre d\'adhérents l\'année 2025 + n, de sorte que u₀ = ' + U0 + '.', `Selon ce modèle, combien d'adhérents le club comptera-t-il en ${2025 + N} ?`), U0 + N * R,
        `(uₙ) est arithmétique de raison ${R} : uₙ = u₀ + ${R}n. L'année ${2025 + N} correspond à n = ${N} : u${ind(N)} = ${U0} + ${R} × ${N} = ${U0 + N * R}.`, 0),
    ]);
  });
  def('suite_geo', 'Suites géométriques', '1re', () => {
    const u0 = rnd(1, 9), q = pick([2, 3, 0.5, -2, 1.5]), n = rnd(3, 8);
    const un = u0 * q ** n; const S = (u0 * (1 - q ** (n + 1))) / (1 - q);
    const intro = `On considère la suite géométrique (uₙ) de premier terme u₀ = ${u0} et de raison q = ${fr(q)}.`;
    const N0 = pick([200, 500, 1000, 2500]), t = pick([10, 20, 25, 50]), h = rnd(3, 8); const Nh = N0 * (1 + t / 100) ** h;
    return pick([
      num(L(intro, `Calculer u${ind(n)} (valeur exacte ou arrondie au millième).`), un, `uₙ = u₀ × qⁿ = ${u0} × (${fr(q)})^${n} = ${fr(un)}.`, 0.001),
      num(L(intro, `Calculer la somme S = u₀ + u₁ + … + u${ind(n)} (valeur exacte ou arrondie au centième).`), S, `S = u₀ × (1 − q^(n+1))/(1 − q) = ${u0} × (1 − (${fr(q)})^${n + 1})/(1 − (${fr(q)})) = ${fr(S)}.`, 0.01),
      num(L(`Une culture contient ${N0} bactéries à 8 h. Le nombre de bactéries augmente de ${t} % toutes les heures.`, 'On note uₙ le nombre de bactéries n heures après 8 h ; ainsi u₀ = ' + N0 + '.', `Calculer u${ind(h)}, arrondi à l'unité.`), Math.round(Nh),
        `Augmenter de ${t} % revient à multiplier par ${fr(1 + t / 100)} : (uₙ) est géométrique de raison ${fr(1 + t / 100)}, donc uₙ = ${N0} × ${fr(1 + t / 100)}ⁿ et u${ind(h)} = ${N0} × ${fr(1 + t / 100)}^${h} ≈ ${Math.round(Nh)}.`, 1.01),
    ]);
  });
  def('produit_scalaire', 'Produit scalaire (plan)', '1re', () => {
    const a = rnd(-6, 6), b = rnd(-6, 6), c = rnd(-6, 6), d = rnd(-6, 6);
    return num(L('Le plan est muni d\'un repère orthonormé (O ; i⃗, j⃗).', `On considère les vecteurs u⃗${pt(a, b)} et v⃗${pt(c, d)}.`, 'Calculer le produit scalaire u⃗·v⃗.'), a * c + b * d,
      `Dans un repère orthonormé : u⃗·v⃗ = xx′ + yy′ = ${a} × ${c} + ${b} × ${d} = ${a * c + b * d}${a * c + b * d === 0 ? ' : les vecteurs sont orthogonaux.' : '.'}`, 0);
  });
  def('trigo', 'Trigonométrie (valeurs remarquables)', '1re', () => {
    const T = [['π/6', '√3/2', '1/2'], ['π/4', '√2/2', '√2/2'], ['π/3', '1/2', '√3/2'], ['π/2', '0', '1'], ['2π/3', '−1/2', '√3/2'], ['3π/4', '−√2/2', '√2/2'], ['5π/6', '−√3/2', '1/2'], ['π', '−1', '0'], ['−π/3', '1/2', '−√3/2'], ['−π/6', '√3/2', '−1/2']];
    const [ang, c, s] = pick(T); const f = pick(['cos', 'sin']); const good = f === 'cos' ? c : s;
    return qcm(`Donner la valeur exacte de ${f}(${ang}).`, good, U.shuffle(['0', '1', '−1', '1/2', '−1/2', '√2/2', '−√2/2', '√3/2', '−√3/2']).filter((x) => x !== good),
      `Sur le cercle trigonométrique, le point associé à ${ang} a pour coordonnées (cos ; sin) = (${c} ; ${s}).`);
  });
  def('proba_cond', 'Probabilités conditionnelles', '1re', () => {
    const p = pick([0.2, 0.3, 0.4, 0.45, 0.6, 0.7]), q1 = pick([0.05, 0.1, 0.15, 0.8, 0.9, 0.3]), q2 = pick([0.02, 0.2, 0.25, 0.6, 0.5]);
    const pb = p * q1 + (1 - p) * q2;
    const C = pick([
      { txt: `Dans un lycée, ${pc(p)} des élèves sont demi-pensionnaires. Parmi les demi-pensionnaires, ${pc(q1)} pratiquent un sport au lycée ; parmi les autres élèves, ${pc(q2)} pratiquent un sport au lycée.\nOn choisit un élève du lycée au hasard. On note D l'événement « l'élève est demi-pensionnaire » et S l'événement « l'élève pratique un sport au lycée ».`, A: 'D', B: 'S', bq: 'l\'élève choisi pratique un sport au lycée', ab: 'il soit demi-pensionnaire, sachant qu\'il pratique un sport au lycée' },
      { txt: `Une joueuse de tennis réussit sa première balle de service dans ${pc(p)} des cas. Lorsqu'elle réussit sa première balle, elle gagne le point dans ${pc(q1)} des cas ; sinon, elle gagne le point dans ${pc(q2)} des cas.\nOn choisit un point joué au service au hasard. On note F l'événement « la première balle est réussie » et G l'événement « la joueuse gagne le point ».`, A: 'F', B: 'G', bq: 'la joueuse gagne le point', ab: 'la première balle ait été réussie, sachant que la joueuse a gagné le point' },
      { txt: `Dans un magasin, ${pc(p)} des clients paient par carte bancaire. Parmi eux, ${pc(q1)} achètent au moins un article en promotion ; parmi les clients qui ne paient pas par carte, cette proportion est de ${pc(q2)}.\nOn choisit un client au hasard. On note C l'événement « le client paie par carte » et P l'événement « le client achète au moins un article en promotion ».`, A: 'C', B: 'P', bq: 'le client achète au moins un article en promotion', ab: 'le client paie par carte, sachant qu\'il a acheté au moins un article en promotion' },
    ]);
    const { A, B } = C; const nA = A + '̄';
    return pick([
      num(L(C.txt, `Calculer la probabilité ${que(C.bq)}, c'est-à-dire P(${B}), arrondie à 10⁻⁴.`), round(pb, 4),
        `Arbre pondéré : P(${A}) = ${fr(p)}, P_${A}(${B}) = ${fr(q1)}, P(${nA}) = ${fr(1 - p)}, P_${nA}(${B}) = ${fr(q2)}.\nFormule des probabilités totales (${A} et ${nA} forment une partition) : P(${B}) = P(${A})·P_${A}(${B}) + P(${nA})·P_${nA}(${B}) = ${fr(p)} × ${fr(q1)} + ${fr(1 - p)} × ${fr(q2)} = ${fr(pb, 4)}.`, 0.0002),
      num(L(C.txt, `Calculer la probabilité ${que(C.ab)}, c'est-à-dire P_${B}(${A}), arrondie à 10⁻³.`), round((p * q1) / pb, 3),
        `P(${A} ∩ ${B}) = P(${A}) × P_${A}(${B}) = ${fr(p)} × ${fr(q1)} = ${fr(p * q1, 4)}. P(${B}) = ${fr(pb, 4)} (probabilités totales).\nP_${B}(${A}) = P(${A} ∩ ${B})/P(${B}) = ${fr(p * q1, 4)}/${fr(pb, 4)} ≈ ${fr((p * q1) / pb, 3)}.`, 0.002),
    ]);
  });
  def('va_esperance', 'Espérance d\'une variable aléatoire', '1re', () => {
    const vals = [rnd(-5, 0), rnd(1, 5), rnd(6, 12)]; const ps = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.25, 0.5, 0.25], [0.4, 0.4, 0.2]]);
    const E = vals.reduce((s, v, i) => s + v * ps[i], 0);
    return num(L('Lors d\'une kermesse, un stand propose un jeu de hasard. On note X le gain algébrique (en euros) d\'un joueur pour une partie ; une valeur négative correspond à une perte.', 'La loi de probabilité de X est donnée ci-dessous :', `xᵢ : ${vals.map((v) => fr(v)).join(' | ')}`, `P(X = xᵢ) : ${ps.map((v) => fr(v)).join(' | ')}`, 'Calculer l\'espérance E(X), en euros.'), round(E, 3),
      `E(X) = Σ xᵢ·pᵢ = ${vals.map((v, i) => `${v} × ${fr(ps[i])}`).join(' + ')} = ${fr(E)} €. ${E > 0 ? 'En moyenne, le joueur gagne de l\'argent : le jeu lui est favorable.' : E < 0 ? 'En moyenne, le joueur perd de l\'argent : le jeu lui est défavorable.' : 'Le jeu est équitable.'}`, 0.001, '€');
  });

  /* ---------------- TERMINALE ---------------- */
  def('suite_rec', 'Suites récurrentes uₙ₊₁ = a·uₙ + b', 'Tle', () => {
    const a = pick([0.5, 0.8, 0.6, 0.9, 0.25]), b = rnd(1, 12), u0 = rnd(0, 30); const l = b / (1 - a);
    const intro = `On considère la suite (uₙ) définie par u₀ = ${u0} et, pour tout entier naturel n, uₙ₊₁ = ${fr(a)}uₙ + ${b}.`;
    const ac = pick([0.8, 0.85, 0.9, 0.75]), U0 = rnd(200, 900), B = rnd(20, 150);
    return pick([
      num(L(intro, 'On admet que la suite (uₙ) converge vers un réel ℓ. Déterminer ℓ (valeur exacte ou arrondie au centième).'), round(l, 3), `ℓ vérifie ℓ = ${fr(a)}ℓ + ${b} (passage à la limite dans la relation de récurrence), donc ℓ(1 − ${fr(a)}) = ${b} et ℓ = ${fr(l)}.\nOn peut le vérifier en posant vₙ = uₙ − ℓ : (vₙ) est géométrique de raison ${fr(a)}, avec |${fr(a)}| < 1, donc vₙ → 0.`, 0.01),
      num(L(intro, 'Calculer u₂ (valeur exacte).'), a * (a * u0 + b) + b, `u₁ = ${fr(a)} × ${u0} + ${b} = ${fr(a * u0 + b)} ; u₂ = ${fr(a)} × ${fr(a * u0 + b)} + ${b} = ${fr(a * (a * u0 + b) + b)}.`, 0.001),
      num(L(`Une association compte ${U0} adhérents au 1er janvier 2025. Chaque année, ${pc(1 - ac)} des adhérents ne renouvellent pas leur adhésion et ${B} nouvelles personnes adhèrent.`, `On note uₙ le nombre d'adhérents au 1er janvier de l'année 2025 + n. Ainsi u₀ = ${U0} et, pour tout entier naturel n, uₙ₊₁ = ${fr(ac)}uₙ + ${B}.`, 'On admet que la suite (uₙ) converge. Vers quelle valeur le nombre d\'adhérents se stabilise-t-il à long terme ? (Arrondir à l\'unité.)'), Math.round(B / (1 - ac)),
        `La limite ℓ vérifie ℓ = ${fr(ac)}ℓ + ${B}, soit ℓ(1 − ${fr(ac)}) = ${B} et ℓ = ${B}/${fr(1 - ac)} ≈ ${fr(B / (1 - ac), 1)}. À long terme, le nombre d'adhérents se stabilise vers environ ${Math.round(B / (1 - ac))}.`, 1.01),
    ]);
  });
  def('python_suite', 'Programme Python (suites)', 'Tle', () => {
    if (Math.random() < 0.5) {
      const u0 = rnd(1, 10), a = pick([2, 3, 0.5]), b = rnd(-3, 5), n = rnd(3, 5);
      let u = u0; for (let i = 0; i < n; i++) u = a * u + b;
      return num(`On considère le programme Python ci-dessous.\nQuelle valeur est affichée à la fin de son exécution ?\n\nu = ${u0}\nfor i in range(${n}):\n    u = ${String(a)}*u + ${b}\nprint(u)`, u,
        `range(${n}) fait ${n} tours de boucle : on calcule successivement u₁ … u${ind(n)} avec uₖ₊₁ = ${fr(a)}uₖ + ${b}. Valeur affichée : ${fr(u)}.`, 0.001);
    }
    const u0 = rnd(50, 200), q = pick([1.05, 1.1, 1.2, 0.9, 0.8]), up = q > 1; const S = up ? u0 * pick([2, 3]) : Math.round(u0 / pick([2, 4]));
    let u = u0, n = 0; while (up ? u < S : u > S) { u *= q; n++; }
    return num(`Une population compte ${u0} individus en 2025 et ${up ? 'augmente' : 'diminue'} de ${Math.round(Math.abs(q - 1) * 100)} % par an. Le programme Python ci-dessous permet de déterminer au bout de combien d'années elle ${up ? 'atteint ou dépasse' : 'devient inférieure ou égale à'} ${S} individus.\nQuelle valeur est affichée à la fin de son exécution ?\n\nu = ${u0}\nn = 0\nwhile u ${up ? '<' : '>'} ${S}:\n    u = ${String(q)}*u\n    n = n + 1\nprint(n)`, n,
      `C'est un algorithme de seuil : on cherche le plus petit entier n tel que ${u0} × ${String(q).replace('.', ',')}ⁿ ${up ? '≥' : '≤'} ${S}.\nPar le calcul (ou avec ln) : n = ${n}.`, 0);
  });
  def('limite_qcm', 'Limites de fonctions', 'Tle', () => {
    const a = rndNZ(1, 6), c = rnd(1, 5);
    return pick([
      () => qcm('Déterminer lim (x→+∞) eˣ / x.', '+∞', ['0', '1', '−∞'], 'Croissances comparées : l\'exponentielle l\'emporte sur toute puissance de x.'),
      () => qcm('Déterminer lim (x→+∞) ln(x) / x.', '0', ['+∞', '1', '−∞'], 'Croissances comparées : x l\'emporte sur ln x.'),
      () => qcm('Déterminer lim (x→0, x > 0) x·ln(x).', '0', ['−∞', '+∞', '1'], 'Croissances comparées en 0 : lim x ln x = 0.'),
      () => qcm('Déterminer lim (x→−∞) x·eˣ.', '0', ['−∞', '+∞', '1'], 'Croissances comparées : lim (x→−∞) x eˣ = 0.'),
      () => qcm(`Déterminer lim (x→+∞) (${a}x² + 1)/(${c}x² + 3).`, frac(a, c), ['0', '+∞', frac(1, 3), frac(c, a)], `On factorise par x² au numérateur et au dénominateur : (${a} + 1/x²)/(${c} + 3/x²) → ${frac(a, c)}.`),
      () => qcm('Déterminer lim (x→0) (eˣ − 1)/x.', '1', ['0', '+∞', 'e'], 'C\'est le taux d\'accroissement de exp en 0 : sa limite est exp′(0) = e⁰ = 1.'),
      () => qcm('Déterminer lim (x→+∞) e^(−x).', '0', ['+∞', '1', '−∞'], 'e^(−x) = 1/eˣ et eˣ → +∞.'),
      () => qcm('Déterminer lim (x→0, x > 0) ln(x).', '−∞', ['0', '+∞', '1'], 'Limite de référence du logarithme népérien.'),
    ])();
  });
  def('tvi_qcm', 'Continuité et TVI', 'Tle', () => {
    const fa = rnd(-9, -1), fb = rnd(1, 9), k = pick([0, rnd(fa + 1, fb - 1)]);
    if (pick([true, false])) return qcm(`On considère une fonction f continue et strictement croissante sur l'intervalle [0 ; 5], telle que f(0) = ${fa} et f(5) = ${fb}.\nCombien de solutions l'équation f(x) = ${k} admet-elle sur [0 ; 5] ?`,
      'Exactement une', ['Aucune', 'Au moins deux', 'On ne peut pas conclure'],
      `${k} est compris entre f(0) = ${fa} et f(5) = ${fb} ; f est continue et strictement monotone sur [0 ; 5] : d'après le corollaire du théorème des valeurs intermédiaires (théorème de la bijection), l'équation a une unique solution.`);
    return qcm(`On considère une fonction f continue sur l'intervalle [0 ; 5] (on ne connaît pas ses variations), telle que f(0) = ${fa} et f(5) = ${fb}.\nQue peut-on affirmer au sujet de l'équation f(x) = ${k} sur [0 ; 5] ?`,
      'Elle admet au moins une solution', ['Elle admet exactement une solution', 'Elle n\'admet aucune solution', 'Elle admet exactement deux solutions'],
      'TVI : f est continue et k est compris entre f(0) et f(5), donc l\'équation admet au moins une solution. Sans la stricte monotonie, on ne peut pas affirmer qu\'elle est unique.');
  });
  def('ln_eq', 'Équations avec exp et ln', 'Tle', () => {
    const a = rndNZ(-4, 4), b = rnd(2, 30), N = pick([100, 1000, 500, 10000]), q = pick([2, 3, 1.5]);
    return pick([
      num(L(`Résoudre dans ℝ l'équation e^(${a}x) = ${b}.`, 'Donner la solution arrondie au centième.'), round(Math.log(b) / a, 2), `${b} > 0 : on applique ln, ${a}x = ln(${b}), donc x = ln(${b})/${a} ≈ ${fr(Math.log(b) / a, 2)}.`, 0.011),
      num(`Déterminer le plus petit entier naturel n tel que ${fr(q)}ⁿ ≥ ${N}.`, Math.ceil(Math.log(N) / Math.log(q) - 1e-12), `${fr(q)}ⁿ ≥ ${N} ⇔ n·ln(${fr(q)}) ≥ ln(${N}) ⇔ n ≥ ln(${N})/ln(${fr(q)}) ≈ ${fr(Math.log(N) / Math.log(q), 3)} (car ln(${fr(q)}) > 0). Donc n = ${Math.ceil(Math.log(N) / Math.log(q) - 1e-12)}.`, 0),
      num(L(`Résoudre dans ]0 ; +∞[ l'équation ln(x) = ${a}.`, 'Donner la solution arrondie au millième.'), round(Math.exp(a), 3), `ln x = ${a} ⇔ x = e^${a} ≈ ${fr(Math.exp(a), 3)}.`, 0.002),
    ]);
  });
  def('convexite', 'Convexité et point d\'inflexion', 'Tle', () => {
    const a = rndNZ(-2, 2), k = rnd(-3, 3), c = rnd(-5, 5), d = rnd(-5, 5); const b = -3 * a * k;
    return num(L(`On considère la fonction f définie sur ℝ par f(x) = ${poly([a, b, c, d])}.`, 'On admet que f est deux fois dérivable sur ℝ ; on note f″ sa dérivée seconde.', 'Déterminer l\'abscisse du point d\'inflexion de la courbe représentative de f.'), k,
      `f′(x) = ${poly([3 * a, 2 * b, c])}, f″(x) = ${poly([6 * a, 2 * b])}. f″ s'annule en changeant de signe en x = ${k} : c'est l'abscisse du point d'inflexion.`, 0);
  });
  def('integrale_poly', 'Intégrales', 'Tle', () => {
    let a = rnd(-3, 3), b = rnd(-4, 4); const c = rnd(-5, 5), m = rnd(-2, 1), n = m + rnd(1, 3); if (!a && !b) a = 1;
    const F = (x) => (a * x ** 3) / 3 + (b * x * x) / 2 + c * x; const I = F(n) - F(m);
    const k = pick([1, 2, -1, 0.5]);
    return pick([
      num(L(`Calculer l'intégrale I = ∫ de ${m} à ${n} de (${poly([a, b, c])}) dx.`, 'Donner la valeur arrondie au centième.'), round(I, 2), `Une primitive : F(x) = ${somme([a % 3 ? [Math.sign(a), `(${frac(Math.abs(a), 3)})x³`] : [a / 3, 'x³'], [b / 2, 'x²'], [c, 'x']])}.\nI = F(${n}) − F(${m}) = ${fr(F(n))} − (${fr(F(m))}) = ${fr(I, 3)}.`, 0.011),
      num(L(`Calculer l'intégrale I = ∫ de 0 à 1 de e^(${mono(k)}) dx.`, 'Donner la valeur arrondie au millième.'), round((Math.exp(k) - 1) / k, 3), `Une primitive de x ↦ e^(${mono(k)}) est x ↦ ${somme([[1 / k, `e^(${mono(k)})`]])}. I = ${k === 1 ? 'e − 1' : `(e^(${fr(k)}) − 1)/${k < 0 ? '(' + fr(k) + ')' : fr(k)}`} ≈ ${fr((Math.exp(k) - 1) / k, 3)}.`, 0.002),
    ]);
  });
  def('equa_diff', 'Équations différentielles', 'Tle', () => {
    const a = pick([-2, -1, -0.5, 0.5, 1, 2]), b = rndNZ(-6, 6), y0 = rnd(-5, 8);
    const yc = -b / a; const y1 = (y0 - yc) * Math.exp(a) + yc;
    const intro = `On considère l'équation différentielle (E) : y′ = ${fr(a)}y${terme(b)}, où y est une fonction de la variable réelle t, définie et dérivable sur ℝ.`;
    return pick([
      num(L(intro, 'Déterminer la fonction constante solution de (E) : donner sa valeur.'), yc, `Une fonction constante a une dérivée nulle : 0 = ${fr(a)}y${terme(b)} ⇒ y = ${fr(yc)}.`, 0.001),
      num(L(intro, `On note g la solution de (E) vérifiant g(0) = ${y0}.`, 'Calculer g(1), arrondi au centième.'), round(y1, 2),
        `Les solutions de (E) sont les fonctions t ↦ C·e^(${fr(a)}t) + ${fr(yc)}. g(0) = C + ${fr(yc)} = ${y0} ⇒ C = ${fr(y0 - yc)}.\ng(1) = ${fr(y0 - yc)}·e^${fr(a)} + ${fr(yc)} ≈ ${fr(y1, 2)}.`, 0.011),
    ]);
  });
  def('geo3d_scal', 'Géométrie dans l\'espace : produit scalaire', 'Tle', () => {
    const u = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)], v = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)];
    const s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    const rep = 'L\'espace est muni d\'un repère orthonormé (O ; i⃗, j⃗, k⃗).';
    return pick([
      num(L(rep, `On considère les vecteurs u⃗${pt(...u)} et v⃗${pt(...v)}.`, 'Calculer le produit scalaire u⃗·v⃗.'), s, `Dans un repère orthonormé : u⃗·v⃗ = xx′ + yy′ + zz′ = ${u.map((x, i) => `${x} × ${v[i]}`).join(' + ')} = ${s}${s === 0 ? ' : les vecteurs sont orthogonaux.' : '.'}`, 0),
      num(L(rep, `On considère le vecteur u⃗${pt(...u)}.`, 'Calculer sa norme ‖u⃗‖, arrondie au centième.'), round(Math.hypot(...u), 2), `‖u⃗‖ = √(x² + y² + z²) = √(${u.map((x) => x * x).join(' + ')}) = √${u.reduce((t, x) => t + x * x, 0)} ≈ ${fr(Math.hypot(...u), 2)}.`, 0.011),
    ]);
  });
  def('geo3d_plan', 'Géométrie dans l\'espace : plans', 'Tle', () => {
    const n = [rndNZ(-4, 4), rnd(-4, 4), rndNZ(-4, 4)], M = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
    const d = -(n[0] * M[0] + n[1] * M[1] + n[2] * M[2]);
    return num(L('L\'espace est muni d\'un repère orthonormé (O ; i⃗, j⃗, k⃗).', `On considère le point M${pt(...M)} et le vecteur n⃗${pt(...n)}. Le plan P passe par M et admet n⃗ comme vecteur normal.`, `Une équation cartésienne de P est de la forme ${lin3(n)} + d = 0, où d est un réel.`, 'Déterminer la valeur de d.'), d,
      `M ∈ P, donc ses coordonnées vérifient l'équation : ${n[0]} × ${M[0]} + ${n[1]} × ${M[1]} + ${n[2]} × ${M[2]} + d = 0 ⇒ d = ${d}.`, 0);
  });
  def('binomiale', 'Loi binomiale', 'Tle', () => {
    const n = rnd(5, 12), p = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.7]), k = rnd(0, Math.min(n, 5));
    const pk = binom(n, k) * p ** k * (1 - p) ** (n - k); const p1 = 1 - (1 - p) ** n;
    const ctx = p <= 0.2
      ? `Une machine fabrique des pièces ; chaque pièce est défectueuse avec la probabilité ${fr(p)}. On prélève ${n} pièces au hasard dans la production, suffisamment importante pour assimiler ce prélèvement à un tirage avec remise. On note X le nombre de pièces défectueuses de l'échantillon.`
      : pick([`Un joueur de basket réussit chaque lancer franc avec la probabilité ${fr(p)}, indépendamment des autres lancers. Il effectue ${n} lancers francs. On note X le nombre de lancers réussis.`, `Une graine germe avec la probabilité ${fr(p)}, indépendamment des autres. On sème ${n} graines. On note X le nombre de graines qui germent.`]);
    const intro = L(ctx, `On admet que X suit la loi binomiale de paramètres n = ${n} et p = ${fr(p)}.`);
    return pick([
      num(L(intro, `Calculer P(X = ${k}), arrondie à 10⁻³.`), round(pk, 3), `P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ = ${binom(n, k)} × ${fr(p)}^${k} × ${fr(1 - p)}^${n - k} ≈ ${fr(pk, 4)}.`, 0.0011),
      num(L(intro, 'Calculer P(X ≥ 1), arrondie à 10⁻³.'), round(p1, 3), `Événement contraire : P(X ≥ 1) = 1 − P(X = 0) = 1 − ${fr(1 - p)}^${n} ≈ ${fr(p1, 4)}.`, 0.0011),
      num(L(intro, 'Calculer l\'espérance E(X).'), n * p, `E(X) = np = ${n} × ${fr(p)} = ${fr(n * p)} : en moyenne, sur un grand nombre de répétitions de l'expérience, X vaut ${fr(n * p)}.`, 0.001),
      num(L(intro, 'Calculer la variance V(X) (valeur exacte).'), round(n * p * (1 - p), 3), `V(X) = np(1 − p) = ${n} × ${fr(p)} × ${fr(1 - p)} = ${fr(n * p * (1 - p))}.`, 0.001),
    ]);
  });
  def('va_somme', 'Sommes de variables aléatoires, concentration', 'Tle', () => {
    const E = rnd(-5, 10), V = rnd(1, 9), a = rndNZ(-4, 4), b = rnd(-5, 5), n = rnd(10, 100), d = rnd(2, 6);
    const Y = `Y = ${a === 1 ? '' : a === -1 ? '−' : a}X${terme(b)}`;
    return pick([
      num(L(`Soit X une variable aléatoire d'espérance E(X) = ${E} et de variance V(X) = ${V}. On pose ${Y}.`, 'Calculer V(Y).'), a * a * V, `V(aX + b) = a²V(X) = ${a * a} × ${V} = ${a * a * V} (ajouter une constante ne change pas la variance).`, 0),
      num(L(`Soit X une variable aléatoire d'espérance E(X) = ${E}. On pose ${Y}.`, 'Calculer E(Y).'), a * E + b, `Linéarité de l'espérance : E(aX + b) = aE(X) + b = ${a} × ${E} + (${b}) = ${a * E + b}.`, 0),
      num(L(`On considère ${n} variables aléatoires X₁, X₂, …, X${ind(n)}, indépendantes et suivant toutes la même loi, d'espérance ${E} et de variance ${V}.`, `On pose S = X₁ + X₂ + … + X${ind(n)}. Calculer V(S).`), n * V, `Les variables sont indépendantes, donc la variance de la somme est la somme des variances : V(S) = ${n} × ${V} = ${n * V}.`, 0),
      num(L(`Soit X une variable aléatoire d'espérance E(X) = ${E} et de variance V(X) = ${V}.`, `À l'aide de l'inégalité de Bienaymé-Tchebychev, déterminer un majorant de P(|X${terme(-E)}| ≥ ${d}), arrondi à 10⁻³.`), round(V / (d * d), 3), `Bienaymé-Tchebychev : P(|X − E(X)| ≥ δ) ≤ V(X)/δ² = ${V}/${d * d} ≈ ${fr(V / (d * d), 3)}.`, 0.0011),
    ]);
  });
  def('denombrement', 'Dénombrement', 'Tle', () => {
    const n = rnd(5, 12), k = rnd(2, 4); const mot = pick(['MATHS', 'CHIEN', 'LUNDI', 'PRISME', 'JARDIN']);
    return pick([
      num(`Dans une classe de ${n} élèves, on doit désigner un groupe de ${k} élèves pour représenter la classe (l'ordre de désignation ne compte pas).\nCombien de groupes différents peut-on former ?`, binom(n, k), `On choisit ${k} élèves parmi ${n} sans ordre ni répétition : combinaisons, C(${n}, ${k}) = ${n}!/(${k}! × ${n - k}!) = ${binom(n, k)}.`, 0),
      num(`Une course réunit ${n} coureurs. On suppose qu'il n'y a pas d'ex aequo.\nCombien y a-t-il de podiums possibles (1er, 2e et 3e) ?`, n * (n - 1) * (n - 2), `L'ordre compte et un coureur ne peut pas occuper deux places : ${n} × ${n - 1} × ${n - 2} = ${n * (n - 1) * (n - 2)} (arrangements de 3 parmi ${n}).`, 0),
      num(`Un cadenas possède ${k} molettes, chacune portant les chiffres de 0 à 9.\nCombien de codes différents peut-on former ?`, 10 ** k, `Chaque molette offre 10 possibilités, indépendamment des autres (répétitions autorisées) : 10^${k} = ${10 ** k} codes (${k}-uplets).`, 0),
      num(`Combien de mots (ayant un sens ou non) peut-on écrire en utilisant une et une seule fois chacune des lettres du mot « ${mot} » ? (Toutes ses lettres sont distinctes.)`, fact(mot.length), `Ce sont les permutations de ${mot.length} lettres distinctes : ${mot.length}! = ${fact(mot.length)}.`, 0),
    ]);
  });
  def('complexes', 'Nombres complexes', 'Tle (expertes)', () => {
    const [a, b] = pick([[3, 4], [5, 12], [6, 8], [8, 15], [1, 1], [2, 3]]).map((x) => x * pick([1, -1]));
    const c = rnd(-4, 4), d = rndNZ(-4, 4);
    return pick([
      num(L(`On considère le nombre complexe z = ${cpx(a, b)}.`, 'Calculer son module |z| (valeur exacte si c\'est un entier, sinon arrondie au centième).'), round(Math.hypot(a, b), 2), `|z| = √(a² + b²) = √(${a * a} + ${b * b}) ${Number.isInteger(Math.hypot(a, b)) ? '=' : '≈'} ${fr(Math.hypot(a, b), 2)}.`, 0.011),
      num(L(`On considère les nombres complexes z = ${cpx(a, b)} et w = ${cpx(c, d)}.`, 'Déterminer la partie réelle du produit z × w.'), a * c - b * d, `Avec z = a + ib et w = c + id : zw = (ac − bd) + i(ad + bc) car i² = −1.\nRe(zw) = ac − bd = ${a} × ${c} − (${b}) × (${d}) = ${a * c - b * d}.`, 0),
      num(L(`On considère le nombre complexe z = ${cpx(a, b)} et son conjugué z̄.`, 'Calculer le produit z × z̄.'), a * a + b * b, `z·z̄ = |z|² = a² + b² = ${a * a} + ${b * b} = ${a * a + b * b} (c'est un réel positif).`, 0),
    ]);
  });

  /* ---------------- SUPÉRIEUR ---------------- */
  def('matrices', 'Matrices 2×2', 'L1', () => {
    const [a, b, c, d] = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)]; const [e, f, g, h] = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
    const A = `la matrice carrée A d'ordre 2 dont la première ligne est (${fr(a)}  ${fr(b)}) et la seconde ligne (${fr(c)}  ${fr(d)})`;
    return pick([
      num(L(`On considère ${A}.`, 'Calculer le déterminant de A.'), a * d - b * c, `det A = ad − bc = ${a} × ${d} − ${b} × ${c} = ${a * d - b * c}${a * d - b * c === 0 ? ' : A n\'est pas inversible.' : ' ≠ 0 : A est inversible.'}`, 0),
      num(L(`On considère ${A}, et la matrice B dont la première ligne est (${fr(e)}  ${fr(f)}) et la seconde ligne (${fr(g)}  ${fr(h)}).`, 'Calculer le coefficient situé à la ligne 1, colonne 1 du produit AB.'), a * e + b * g, `(AB)₁₁ = (ligne 1 de A) · (colonne 1 de B) = ${a} × ${e} + ${b} × ${g} = ${a * e + b * g}.`, 0),
      num(L(`On considère ${A}.`, 'Calculer la trace de A.'), a + d, `tr A = somme des coefficients diagonaux = ${a} + ${d} = ${a + d}.`, 0),
    ]);
  });
  def('ipp', 'Intégration par parties', 'L1', () => {
    const a = rnd(1, 3);
    return num(L(`À l'aide d'une intégration par parties, calculer I = ∫ de 0 à ${a} de x·eˣ dx.`, 'Donner la valeur arrondie au centième.'), round((a - 1) * Math.exp(a) + 1, 2),
      `IPP avec u(x) = x et v′(x) = eˣ, donc u′(x) = 1 et v(x) = eˣ : ∫ x eˣ dx = [x eˣ] − ∫ eˣ dx, et une primitive est (x − 1)eˣ.\nI = (${a} − 1)e^${a} − (0 − 1)e⁰ = ${fr((a - 1) * Math.exp(a) + 1, 3)}.`, 0.011);
  });
  def('dl_lim', 'Limites par équivalents / DL', 'L1', () => {
    const a = rndNZ(-5, 6), b = rnd(1, 5);
    return pick([
      num(`Déterminer lim (x→0) (e^(${mono(a)}) − 1)/x.`, a, `e^u − 1 ~ u quand u → 0, donc (e^(${mono(a)}) − 1)/x ~ ${mono(a)}/x = ${fr(a)}.`, 0),
      num(`Déterminer lim (x→0) sin(${mono(a)})/${b === 1 ? 'x' : `(${mono(b)})`}. (Valeur exacte : fraction p/q ou nombre décimal.)`, a / b, `sin u ~ u quand u → 0 : sin(${mono(a)})/${b === 1 ? 'x' : `(${mono(b)})`} ~ ${mono(a)}/${b === 1 ? 'x' : `(${mono(b)})`} = ${frac(a, b)}.`, 0.001),
      num(`Déterminer lim (x→0) ln(1${terme(a).replace(/(\d)$/, '$1x')})/x.`, a, `ln(1 + u) ~ u quand u → 0, donc la limite vaut ${a}.`, 0),
      num(`Donner le coefficient de x² dans le développement limité à l'ordre 2 en 0 de x ↦ e^(${mono(a)}).`, (a * a) / 2, `e^u = 1 + u + u²/2 + o(u²) avec u = ${mono(a)} : (${mono(a)})²/2 = ${a * a}x²/2, coefficient ${fr((a * a) / 2)}.`, 0.001),
    ]);
  });
  def('serie_geo', 'Séries', 'L2', () => {
    const k = rnd(2, 7), c = rnd(1, 5);
    return num(L(`On considère la série de terme général uₙ = ${c} × (1/${k})ⁿ, pour n ≥ 0.`, 'Cette série converge. Calculer sa somme Σ (n = 0 à +∞) uₙ. (Valeur exacte : fraction p/q ou nombre décimal.)'), c / (1 - 1 / k), `Série géométrique de raison q = 1/${k}, avec |q| < 1, donc convergente : Σ qⁿ = 1/(1 − q). Somme = ${c} × 1/(1 − 1/${k}) = ${c} × ${k}/${k - 1} = ${frac(c * k, k - 1)}.`, 0.001);
  });
  def('stats_var', 'Statistiques : variance, écart-type', 'L1', () => {
    const v = Array.from({ length: 5 }, () => rnd(0, 12)); const m = v.reduce((a, b) => a + b) / 5; const V = v.reduce((s, x) => s + (x - m) ** 2, 0) / 5;
    return num(L('On a relevé le nombre d\'heures de travail personnel hebdomadaire de cinq étudiants :', v.join(' ; '), 'Calculer la variance V de cette série (moyenne des carrés des écarts à la moyenne, en divisant par l\'effectif n = 5), arrondie au centième.'), round(V, 2), `Moyenne x̄ = ${v.reduce((a, b) => a + b)}/5 = ${fr(m)}. V = (1/n)Σ(xᵢ − x̄)² = ${fr(V, 3)} (écart-type σ = √V ≈ ${fr(Math.sqrt(V), 2)}).`, 0.011);
  });
  def('finance', 'Mathématiques financières', 'L1', () => {
    const C = pick([1000, 2000, 5000, 10000]), r = pick([2, 3, 4, 5, 8]), n = rnd(2, 10);
    return pick([
      num(L(`Un capital de ${mil(C)} € est placé au taux annuel de ${r} % à intérêts composés (les intérêts de chaque année s'ajoutent au capital).`, `Calculer la valeur acquise par ce capital au bout de ${n} ans, arrondie à l'euro.`), Math.round(C * (1 + r / 100) ** n), `Cₙ = C₀(1 + r)ⁿ = ${C} × ${fr(1 + r / 100)}^${n} ≈ ${Math.round(C * (1 + r / 100) ** n)} €.`, 1.01, '€'),
      num(L(`Une personne recevra la somme de ${mil(C)} € dans ${n} ans.`, `Au taux d'actualisation annuel de ${r} %, calculer la valeur actuelle de cette somme, arrondie à l'euro.`), Math.round(C / (1 + r / 100) ** n), `VA = C/(1 + r)ⁿ = ${C}/${fr(1 + r / 100)}^${n} ≈ ${Math.round(C / (1 + r / 100) ** n)} €.`, 1.01, '€'),
    ]);
  });

  /* ---------------- SES / ÉCO ---------------- */
  def('ses_calculs', 'Calculs économiques (taux, indices, CM)', '2nde-Tle', () => {
    const v0 = rnd(80, 400), v1 = rnd(80, 400), b = rnd(2, 25);
    return pick([
      num(L(`Dans un pays (données fictives), le produit intérieur brut (PIB) passe de ${v0} milliards d'euros en 2015 à ${v1} milliards d'euros en 2024.`, 'Calculer le taux de variation du PIB entre 2015 et 2024, en %, arrondi au dixième.'), round(((v1 - v0) / v0) * 100, 1), `Taux de variation = (valeur d'arrivée − valeur de départ)/valeur de départ × 100 = (${v1} − ${v0})/${v0} × 100 ≈ ${fr(((v1 - v0) / v0) * 100, 1)} %.`, 0.06, '%'),
      num(L(`La production d'une entreprise passe de ${v0} milliers d'unités en 2015 à ${v1} milliers d'unités en 2024.`, 'Calculer l\'indice de la production en 2024, base 100 en 2015, arrondi au dixième.'), round((v1 / v0) * 100, 1), `Indice = valeur 2024 / valeur 2015 × 100 = ${v1}/${v0} × 100 ≈ ${fr((v1 / v0) * 100, 1)}. Lecture : la production a été multipliée par ${fr(v1 / v0, 2)} entre 2015 et 2024.`, 0.06),
      num(L(`Le prix d'un bien augmente de 10 %. Dans le même temps, la quantité demandée de ce bien diminue de ${b} %.`, 'Calculer l\'élasticité-prix de la demande (variation en % de la quantité demandée divisée par la variation en % du prix).'), -b / 10, `e = variation % de la quantité / variation % du prix = −${b}/10 = ${fr(-b / 10)}. ${b > 10 ? 'Demande élastique (|e| > 1) : la quantité réagit plus que proportionnellement au prix.' : 'Demande peu élastique (|e| < 1) : la quantité réagit peu au prix.'}`, 0.01),
    ]);
  });

  /* ---------------- NSI / INFO ---------------- */
  def('binaire', 'Bases (binaire, hexadécimal)', '1re NSI', () => {
    const n = rnd(5, 255), k = pick([4, 8, 10, 16]);
    return pick([
      txt(`Donner l'écriture binaire (en base 2) de l'entier naturel ${n}, sans préfixe 0b.`, n.toString(2), `Divisions successives par 2 (on lit les restes de bas en haut) : ${n} = ${n.toString(2)}₂.`),
      num(`Donner l'écriture décimale (en base 10) de l'entier dont l'écriture binaire est ${n.toString(2)}₂.`, n, `On additionne les puissances de 2 correspondant aux bits égaux à 1 : ${n.toString(2).split('').reverse().map((b, i) => (b === '1' ? `2${sup(i)}` : null)).filter(Boolean).reverse().join(' + ')} = ${n}.`, 0),
      num(`Donner l'écriture décimale (en base 10) de l'entier dont l'écriture hexadécimale est ${n.toString(16).toUpperCase()}₁₆.`, n, `Chiffres hexadécimaux : A = 10, …, F = 15. ${n.toString(16).toUpperCase()}₁₆ = ${n.toString(16).toUpperCase().split('').map((h, i, t) => `${parseInt(h, 16)} × 16${sup(t.length - 1 - i)}`).join(' + ')} = ${n}.`, 0),
      num(`Combien d'entiers naturels différents peut-on coder sur ${k} bits ?`, 2 ** k, `Chaque bit vaut 0 ou 1 : 2^${k} = ${2 ** k} valeurs (de 0 à ${2 ** k - 1}).`, 0),
    ]);
  });
  def('complexite_qcm', 'Complexité des algorithmes', 'Tle NSI / L1', () => pick([
    () => qcm('Quelle est la complexité de la recherche dichotomique dans un tableau trié de taille n ?', 'O(log n)', ['O(n)', 'O(n²)', 'O(1)'], 'On divise l\'intervalle de recherche par 2 à chaque étape.'),
    () => qcm('Quelle est la complexité du tri par insertion d\'un tableau de taille n, dans le pire des cas ?', 'O(n²)', ['O(n log n)', 'O(n)', 'O(log n)'], 'Tableau trié à l\'envers : chaque élément remonte toute la partie déjà triée.'),
    () => qcm('Quelle est la complexité du tri fusion d\'un tableau de taille n ?', 'O(n log n)', ['O(n²)', 'O(n)', 'O(2ⁿ)'], 'log n niveaux de division, fusion linéaire à chaque niveau.'),
    () => qcm('Quelle est la complexité de la recherche du maximum dans un tableau non trié de taille n ?', 'O(n)', ['O(log n)', 'O(n²)', 'O(1)'], 'Chaque élément est examiné une seule fois.'),
    () => qcm('Quelle est la complexité de l\'accès à l\'élément d\'indice i d\'une liste Python ?', 'O(1)', ['O(n)', 'O(log n)', 'O(i²)'], 'Accès direct par indice.'),
    () => qcm('Quelle structure de données fonctionne selon le principe « dernier entré, premier sorti » (LIFO) ?', 'Pile', ['File', 'Arbre', 'Dictionnaire'], 'LIFO = pile ; FIFO = file.'),
  ])());

  /* ---------------- PHYSIQUE-CHIMIE ---------------- */
  def('phys_mole', 'Quantité de matière', '2nde-1re', () => {
    const [nom, gen, form, M] = pick([['d\'eau', 'de l\'eau', 'H₂O', 18.0], ['de chlorure de sodium', 'du chlorure de sodium', 'NaCl', 58.5], ['de glucose', 'du glucose', 'C₆H₁₂O₆', 180.0], ['de saccharose', 'du saccharose', 'C₁₂H₂₂O₁₁', 342.0], ['d\'éthanol', 'de l\'éthanol', 'C₂H₆O', 46.0]]);
    const m = pick([5, 9, 12, 18, 25, 36, 50, 90]);
    return num(L(`On pèse une masse m = ${m} g ${nom} (${form}).`, D(`masse molaire ${gen} : M(${form}) = ${fr(M)} g·mol⁻¹.`), 'Calculer la quantité de matière n correspondante, en mol, avec 3 chiffres significatifs.'), m / M, `n = m/M = ${m}/${fr(M)} ≈ ${fr(m / M, 3)} mol.`, Math.max(0.005, (m / M) * 0.01), 'mol');
  });
  def('phys_conc', 'Concentrations et dilution', '2nde-1re', () => {
    const C1 = pick([0.1, 0.2, 0.5, 1.0]), F = pick([2, 5, 10, 20]), V2 = pick([50, 100, 200, 250]);
    const n = pick([0.01, 0.02, 0.05]), V = pick([0.1, 0.25, 0.5]);
    return pick([
      num(L('Au laboratoire, on dispose d\'une solution mère S₀ de sulfate de cuivre.', `On souhaite préparer un volume V₁ = ${V2} mL d'une solution fille S₁, ${F} fois moins concentrée que la solution mère.`, 'Quel volume V₀ de solution mère faut-il prélever ? Donner le résultat en mL.'), V2 / F, `Lors d'une dilution, la quantité de soluté se conserve. Facteur de dilution F = C₀/C₁ = V₁/V₀ = ${F}, donc V₀ = V₁/F = ${V2}/${F} = ${fr(V2 / F)} mL (prélevés à la pipette jaugée).`, 0.01, 'mL'),
      num(L(`On prépare une solution aqueuse de glucose en dissolvant une quantité de matière n = ${fr(n)} mol de glucose dans de l'eau distillée, de façon à obtenir un volume V = ${fr(V)} L de solution.`, 'Calculer la concentration en quantité de matière c du glucose dans cette solution, en mol·L⁻¹.'), n / V, `c = n/V = ${fr(n)}/${fr(V)} = ${fr(n / V)} mol·L⁻¹.`, 0.001, 'mol/L'),
      num(L(`On prélève un volume V₀ = ${V2 / F} mL d'une solution mère de concentration C₀ = ${fr(C1)} mol·L⁻¹, que l'on verse dans une fiole jaugée de ${V2} mL. On complète avec de l'eau distillée jusqu'au trait de jauge.`, 'Calculer la concentration C₁ de la solution fille obtenue, en mol·L⁻¹.'), (C1 * (V2 / F)) / V2,
        `Conservation de la quantité de soluté : C₀V₀ = C₁V₁ ⇒ C₁ = C₀ × V₀/V₁ = ${fr(C1)} × ${V2 / F}/${V2} = ${fr(C1 / F, 4)} mol·L⁻¹.`, 0.0005, 'mol/L'),
    ]);
  });
  def('phys_meca', 'Mécanique (énergie, chute, Newton)', '1re-Tle', () => {
    const [obj, m, vit] = pick([['Un ballon de football, de masse m = 0,43 kg,', 0.43, [36, 54, 72, 90]], ['L\'ensemble {cycliste + vélo}, de masse totale m = 80 kg,', 80, [18, 25, 36, 45]], ['Une voiture, de masse m = 1 200 kg,', 1200, [50, 72, 90, 110, 130]]]);
    const vk = pick(vit); const v = vk / 3.6; const Ec = 0.5 * m * v * v;
    const h = pick([2, 5, 10, 20, 45]);
    const [obj2, m2, F] = pick([['Un chariot', pick([0.5, 1, 2]), rnd(1, 20)], ['Une voiture', 1200, rnd(10, 50) * 100]]);
    return pick([
      num(L(`${obj} se déplace en ligne droite à la vitesse v = ${vk} km·h⁻¹.`, 'Calculer son énergie cinétique, en J, arrondie à l\'unité.'), Math.round(Ec), `On convertit la vitesse : v = ${vk}/3,6 ≈ ${fr(v, 2)} m·s⁻¹. Ec = ½mv² = 0,5 × ${fr(m)} × ${fr(v, 2)}² ≈ ${Math.round(Ec)} J.`, Math.max(1, 0.005 * Ec), 'J'),
      num(L(`Une balle est lâchée sans vitesse initiale d'une hauteur h = ${h} m au-dessus du sol. On néglige les frottements de l'air : l'énergie mécanique de la balle se conserve.`, D('intensité de la pesanteur : g = 9,81 N·kg⁻¹.'), 'Calculer la vitesse de la balle juste avant qu\'elle touche le sol, en m·s⁻¹, arrondie au dixième.'), round(Math.sqrt(2 * 9.81 * h), 1),
        `Conservation de l'énergie mécanique entre le point de départ et le sol : mgh = ½mv² ⇒ v = √(2gh) = √(2 × 9,81 × ${h}) ≈ ${fr(Math.sqrt(2 * 9.81 * h), 1)} m·s⁻¹.`, 0.06, 'm/s'),
      num(L(`${obj2} de masse m = ${fr(m2)} kg se déplace sur un sol horizontal. On modélise les actions qui s'exercent sur lui par une force résultante horizontale constante de valeur F = ${F} N (les autres forces se compensent).`, 'On étudie le mouvement dans le référentiel terrestre, supposé galiléen.', 'Calculer la valeur de son accélération, en m·s⁻², arrondie au centième.'), round(F / m2, 2),
        `2e loi de Newton : ΣF⃗ = m·a⃗, donc a = F/m = ${F}/${fr(m2)} ≈ ${fr(F / m2, 2)} m·s⁻².`, Math.max(0.01, (F / m2) * 0.005), 'm/s²'),
    ]);
  });
  def('phys_elec', 'Électricité', '2nde-Tle', () => {
    const R = pick([10, 47, 100, 220, 470, 1000]), I = pick([0.01, 0.02, 0.05, 0.1, 0.2]), Rk = pick([1, 2.2, 4.7, 10]), Cu = pick([10, 47, 100, 220]);
    const dip = `Un conducteur ohmique de résistance R = ${R} Ω est traversé par un courant d'intensité I = ${fr(I)} A.`;
    return pick([
      num(L(dip, 'Calculer la tension U à ses bornes, en V.'), R * I, `Loi d'Ohm : U = R × I = ${R} × ${fr(I)} = ${fr(R * I)} V.`, 0.01, 'V'),
      num(L(dip, 'Calculer la puissance électrique P qu\'il reçoit (et qu\'il dissipe par effet Joule), en W, avec 3 chiffres significatifs.'), round(R * I * I, 4), `P = U × I = R × I² = ${R} × ${fr(I)}² = ${fr(R * I * I, 4)} W.`, Math.max(0.0005, R * I * I * 0.01), 'W'),
      num(L(`Un condensateur de capacité C = ${Cu} µF est chargé à travers un conducteur ohmique de résistance R = ${fr(Rk)} kΩ (circuit RC série alimenté par un générateur de tension constante).`, 'Calculer la constante de temps τ = RC du circuit, en ms.'), Rk * Cu, `τ = R × C = ${fr(Rk)}×10³ Ω × ${Cu}×10⁻⁶ F = ${fr(Rk * Cu)}×10⁻³ s = ${fr(Rk * Cu)} ms. Au bout de 5τ, le condensateur est chargé à plus de 99 %.`, 0.01, 'ms'),
    ]);
  });
  def('phys_ph', 'pH et acides-bases', 'Tle', () => {
    const a = pick([1, 2, 5]), k = rnd(1, 5); const c = a * 10 ** -k; const pH = -Math.log10(c);
    return pick([
      num(L(`Une solution aqueuse a une concentration en ions oxonium [H₃O⁺] = ${a}×10${sup(-k)} mol·L⁻¹.`, D('pH = −log([H₃O⁺]/c°), avec c° = 1 mol·L⁻¹.'), 'Calculer le pH de cette solution, arrondi au centième.'), round(pH, 2), `pH = −log(${a}×10${sup(-k)}) ≈ ${fr(pH, 2)}.`, 0.011),
      num(L(`Le pH d'une solution d'acide chlorhydrique vaut ${k + 1},0.`, D('[H₃O⁺] = c° × 10^(−pH), avec c° = 1 mol·L⁻¹.'), 'Calculer la concentration en ions oxonium [H₃O⁺], en mol·L⁻¹. (Écriture décimale, par exemple 0,001, ou scientifique, par exemple 1e-3.)'), 10 ** -(k + 1), `[H₃O⁺] = c° × 10^(−pH) = 10${sup(-(k + 1))} mol·L⁻¹.`, 10 ** -(k + 1) * 0.01, 'mol/L'),
    ]);
  });
  def('phys_ondes', 'Ondes', '1re-Tle', () => {
    const f = pick([50, 440, 1000, 2000, 20000]), [milieu, v] = pick([['dans l\'air', 340], ['dans l\'eau', 1500]]);
    return num(L(`Un émetteur produit une onde sonore sinusoïdale de fréquence f = ${mil(f)} Hz, qui se propage ${milieu}.`, D(`célérité du son ${milieu} : v = ${v} m·s⁻¹.`), 'Calculer la longueur d\'onde λ, en m, arrondie au millième.'), round(v / f, 3), `λ = v/f = ${v}/${f} ≈ ${fr(v / f, 3)} m.`, 0.0011, 'm');
  });
  def('phys_thermo', 'Énergie thermique', 'Tle', () => {
    const m = pick([0.5, 1, 2, 5]), dT = rnd(10, 80); const ti = 20;
    return num(L(`On souhaite élever la température d'une masse m = ${fr(m)} kg d'eau liquide de θᵢ = ${ti} °C à θf = ${ti + dT} °C.`, D('capacité thermique massique de l\'eau liquide : c = 4 180 J·kg⁻¹·°C⁻¹.'), 'Calculer l\'énergie thermique Q à fournir à l\'eau, en kJ, arrondie à l\'unité.'), Math.round((m * 4180 * dT) / 1000),
      `Q = m × c × (θf − θᵢ) = ${fr(m)} × 4180 × ${dT} = ${fr(m * 4180 * dT)} J ≈ ${Math.round((m * 4180 * dT) / 1000)} kJ.`, 1.01, 'kJ');
  });

  /* ---------- PHYSIQUE-CHIMIE TERMINALE : thèmes des annales ---------- */
  def('cinetique', 'Cinétique (ordre 1, temps de demi-réaction)', 'Tle', () => {
    const k = pick([0.02, 0.05, 0.1, 0.2, 0.35]), A0 = pick([0.1, 0.2, 0.5, 1.0]), t = rnd(2, 30);
    const ctx = pick(['la décomposition de l\'eau oxygénée (peroxyde d\'hydrogène)', 'la décoloration de l\'érythrosine B par l\'eau de Javel', 'l\'hydrolyse d\'un ester']);
    const intro = `On étudie ${ctx}. L'évolution de la concentration du réactif A suit une loi de vitesse d'ordre 1, de constante de vitesse k = ${fr(k)} min⁻¹.`;
    return pick([
      num(L(intro, D('pour une réaction d\'ordre 1 : [A](t) = [A]₀·e^(−k·t) ; ln 2 ≈ 0,693.'), 'Calculer le temps de demi-réaction t½, en min, arrondi au dixième.'), round(Math.log(2) / k, 1), `À t½, [A] = [A]₀/2 : e^(−k·t½) = 1/2 ⇒ t½ = ln 2 / k = 0,693/${fr(k)} ≈ ${fr(Math.log(2) / k, 1)} min (indépendant de [A]₀).`, 0.06, 'min'),
      num(L(intro, `La concentration initiale du réactif est [A]₀ = ${fr(A0)} mol·L⁻¹.`, D('pour une réaction d\'ordre 1 : [A](t) = [A]₀·e^(−k·t).'), `Calculer [A] à la date t = ${t} min, en mol·L⁻¹, avec 3 chiffres significatifs.`), A0 * Math.exp(-k * t), `[A](${t}) = ${fr(A0)} × e^(−${fr(k)} × ${t}) ≈ ${fr(A0 * Math.exp(-k * t), 4)} mol·L⁻¹.`, Math.max(0.0005, A0 * Math.exp(-k * t) * 0.01), 'mol/L'),
    ]);
  });
  def('quotient_reaction', 'Quotient de réaction et sens d\'évolution', 'Tle', () => {
    const K = pick([1e-3, 0.5, 4, 25, 1e5]); const cas = pick(['<', '>', '=']); const Q = cas === '<' ? K / pick([10, 100]) : cas === '>' ? K * pick([10, 100]) : K;
    const f = (x) => (x >= 1e4 || x < 1e-2 ? sci(x, 1) : fr(x));
    const bonne = cas === '<' ? 'Sens direct (formation des produits)' : cas === '>' ? 'Sens indirect (formation des réactifs)' : 'Le système est à l\'équilibre';
    return qcm(`Une transformation chimique est modélisée par une réaction de constante d'équilibre K = ${f(K)} à 25 °C. Dans l'état initial, à 25 °C, le quotient de réaction vaut Qr,i = ${f(Q)}.\nDans quel sens le système évolue-t-il spontanément ?`, bonne,
      ['Sens direct (formation des produits)', 'Sens indirect (formation des réactifs)', 'Le système est à l\'équilibre', 'On ne peut pas savoir sans la température'],
      'Critère d\'évolution spontanée : si Qr < K, évolution dans le sens direct ; si Qr > K, sens indirect ; si Qr = K, le système est à l\'équilibre.');
  });
  def('redox', 'Oxydoréduction, piles et électrolyse', 'Tle', () => {
    const I = pick([0.2, 0.5, 1.5, 2, 5]), dt = pick([10, 20, 30, 60, 90]);
    const Q = I * dt * 60;
    return pick([
      num(L(`Une pile alimente un circuit et débite un courant d'intensité constante I = ${fr(I)} A pendant une durée Δt = ${dt} min.`, 'Calculer la charge électrique Q délivrée par la pile, en C.'), Q, `Q = I × Δt, avec Δt en secondes : Δt = ${dt} × 60 = ${dt * 60} s. Q = ${fr(I)} × ${dt * 60} = ${fr(Q)} C.`, 0.5, 'C'),
      num(L(`Une électrolyse est réalisée avec un courant d'intensité constante I = ${fr(I)} A pendant une durée Δt = ${dt} min.`, D('Q = I × Δt ; constante de Faraday : F = 96 500 C·mol⁻¹.'), 'Calculer la quantité de matière d\'électrons n(e⁻) échangée, en mol, avec 3 chiffres significatifs.'), Q / 96500, `Δt = ${dt * 60} s, Q = I·Δt = ${fr(Q)} C, puis n(e⁻) = Q/F = ${fr(Q)}/96 500 ≈ ${fr(Q / 96500, 5)} mol.`, Math.max(0.00005, (Q / 96500) * 0.01), 'mol'),
      qcm('Dans une pile ou un électrolyseur, quelle transformation se produit à l\'anode ?', 'une oxydation', ['une réduction', 'une neutralisation acide-base', 'une précipitation'], 'Anode = oxydation (deux voyelles : Anode-Oxydation) ; cathode = réduction (deux consonnes).'),
    ]);
  });
  def('titrage_eq', 'Titrage : exploitation de l\'équivalence', 'Tle', () => {
    const CB = pick([0.05, 0.1, 0.2]), VA = pick([10, 20, 25]), VE = round(rnd(80, 240) / 10, 1);
    return num(L(`On souhaite déterminer la concentration C_A en acide éthanoïque d'un vinaigre dilué. On titre un volume V_A = ${VA},0 mL de ce vinaigre dilué par une solution d'hydroxyde de sodium (Na⁺(aq) + HO⁻(aq)) de concentration C_B = ${fr(CB)} mol·L⁻¹.`, 'Équation de la réaction support du titrage : CH₃COOH(aq) + HO⁻(aq) → CH₃COO⁻(aq) + H₂O(l).', `L'équivalence est obtenue pour un volume de solution titrante versé V_E = ${fr(VE)} mL.`, 'Calculer C_A, en mol·L⁻¹, avec 3 chiffres significatifs.'), (CB * VE) / VA,
      `À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques (ici 1 pour 1) : n(acide) = n(HO⁻ versés), soit C_A·V_A = C_B·V_E ⇒ C_A = ${fr(CB)} × ${fr(VE)}/${VA} ≈ ${fr((CB * VE) / VA, 4)} mol·L⁻¹.`, Math.max(0.0005, ((CB * VE) / VA) * 0.01), 'mol/L');
  });
  def('beer_lambert', 'Spectrophotométrie (Beer-Lambert)', 'Tle', () => {
    const k = pick([120, 250, 480, 1500]), A = round(rnd(15, 180) / 100, 2);
    const esp = pick(['de permanganate de potassium', 'de diiode', 'de bleu patenté (colorant alimentaire E131)', 'de sulfate de cuivre']);
    return num(L(`On mesure, à la longueur d'onde du maximum d'absorption, l'absorbance d'une solution ${esp} : A = ${fr(A)}.`, `Une courbe d'étalonnage réalisée dans les mêmes conditions a montré que l'absorbance est proportionnelle à la concentration : A = k × c, avec k = ${k} L·mol⁻¹.`, 'Déterminer la concentration c de la solution, en mol·L⁻¹, avec 3 chiffres significatifs. (Écriture décimale ou scientifique, par exemple 4,42e-3.)'), A / k,
      `c = A/k = ${fr(A)}/${k} ≈ ${sci(A / k)} mol·L⁻¹. (Loi de Beer-Lambert, valable pour des solutions suffisamment diluées.)`, (A / k) * 0.01, 'mol/L');
  });
  def('rendement', 'Rendement d\'une synthèse', 'Tle', () => {
    const nth = pick([0.05, 0.1, 0.2]), r = rnd(40, 95) / 100;
    const [prod, M] = pick([['de l\'aspirine (acide acétylsalicylique)', 180], ['de l\'acétate d\'isoamyle (arôme de banane)', 130], ['de l\'éthanoate d\'éthyle', 88], ['du benzoate d\'éthyle', 150]]);
    const mexp = round(nth * M * r, 2);
    return num(L(`Lors de la synthèse ${prod}, la quantité maximale de produit que l'on peut obtenir, calculée à partir du réactif limitant, est n_max = ${fr(nth)} mol.`, `Après purification et séchage, on obtient une masse m = ${fr(mexp)} g de produit.`, D(`masse molaire du produit : M = ${M} g·mol⁻¹.`), 'Calculer le rendement η de la synthèse, en %, arrondi à l\'unité.'), Math.round((100 * mexp) / (nth * M)),
      `m_max = n_max × M = ${fr(nth)} × ${M} = ${fr(nth * M)} g. η = m_obtenue/m_max = ${fr(mexp)}/${fr(nth * M)} ≈ ${Math.round((100 * mexp) / (nth * M))} %.`, 1.01, '%');
  });
  def('orga_qcm', 'Chimie organique (groupes, spectres)', 'Tle', () => pick([
    () => qcm('Le groupe caractéristique –COOH caractérise la famille des :', 'acides carboxyliques', ['esters', 'aldéhydes', 'alcools'], '–COOH : groupe carboxyle.'),
    () => qcm('Le groupe caractéristique –COO– placé entre deux chaînes carbonées caractérise la famille des :', 'esters', ['acides carboxyliques', 'amides', 'cétones'], 'Ester R–COO–R′, obtenu par estérification d\'un acide carboxylique et d\'un alcool.'),
    () => qcm('Le groupe caractéristique –CO–NH– caractérise la famille des :', 'amides', ['amines', 'esters', 'acides carboxyliques'], 'Groupe amide.'),
    () => qcm('Sur un spectre infrarouge, une bande forte et large entre 3200 et 3400 cm⁻¹ indique la présence :', 'd\'une liaison O–H (alcool)', ['d\'une liaison C=O', 'd\'une liaison C–H', 'd\'une liaison C=C'], 'O–H alcool : bande forte et large ; C=O : bande fine et intense vers 1700 cm⁻¹.'),
    () => qcm('Sur un spectre infrarouge, une bande fine et intense vers 1700-1750 cm⁻¹ correspond à :', 'une liaison C=O', ['une liaison O–H', 'une liaison N–H', 'une liaison C–O'], 'Groupe carbonyle C=O.'),
    () => qcm('En RMN du proton, un groupe de protons équivalents ayant 3 protons voisins donne un signal sous forme de :', 'quadruplet', ['triplet', 'doublet', 'singulet'], 'Règle des (n + 1)-uplets : n = 3 voisins → 4 pics.'),
    () => qcm('Dans une transformation chimique, l\'ajout d\'un catalyseur :', 'accélère la réaction sans modifier l\'état final', ['augmente le rendement final', 'est consommé par la réaction', 'déplace l\'équilibre'], 'Il intervient dans le mécanisme mais est régénéré en fin de réaction.'),
  ])());
  def('projectile', 'Mouvement d\'un projectile', 'Tle', () => {
    const h = pick([1.25, 2, 5, 10, 20]), v0 = pick([3, 5, 8, 12, 20]);
    const t = Math.sqrt((2 * h) / 9.81);
    const intro = L(`Une bille roule sur une table horizontale et la quitte avec une vitesse horizontale de valeur v₀ = ${v0} m·s⁻¹, à une hauteur h = ${fr(h)} m au-dessus du sol.`, 'On étudie son mouvement dans le référentiel terrestre, supposé galiléen. On néglige les frottements et la poussée d\'Archimède dans l\'air.', D('intensité de la pesanteur : g = 9,81 m·s⁻².'));
    return pick([
      num(L(intro, 'Calculer la durée de la chute, en s, arrondie au centième.'), round(t, 2), `Selon la verticale : z(t) = h − ½gt². Au sol, z = 0 ⇒ t = √(2h/g) = √(2 × ${fr(h)}/9,81) ≈ ${fr(t, 2)} s (indépendant de v₀).`, 0.011, 's'),
      num(L(intro, 'Calculer la distance horizontale entre le bord de la table et le point d\'impact au sol, en m, arrondie au centième.'), round(v0 * t, 2), `Durée de chute : t = √(2h/g) ≈ ${fr(t, 3)} s. Selon l'horizontale, le mouvement est uniforme : x(t) = v₀t ⇒ x = ${v0} × ${fr(t, 3)} ≈ ${fr(v0 * t, 2)} m.`, 0.02, 'm'),
    ]);
  });
  def('kepler', 'Satellites et lois de Kepler', 'Tle', () => {
    const [hkm, quoi] = pick([[400, 'La Station spatiale internationale (ISS)'], [800, 'Un satellite d\'observation de la Terre'], [20200, 'Un satellite du système de positionnement GPS'], [35786, 'Un satellite géostationnaire']]);
    const r = 6.37e6 + hkm * 1e3; const GM = 6.67e-11 * 5.97e24;
    const v = Math.sqrt(GM / r), T = (2 * Math.PI * r) / v;
    const intro = L(`${quoi} est en orbite circulaire autour de la Terre, à l'altitude h = ${mil(hkm)} km. On étudie son mouvement dans le référentiel géocentrique, supposé galiléen ; seule l'attraction gravitationnelle de la Terre est prise en compte.`, D('constante de gravitation universelle : G = 6,67×10⁻¹¹ N·m²·kg⁻² ;', 'masse de la Terre : M_T = 5,97×10²⁴ kg ;', 'rayon de la Terre : R_T = 6 370 km.'));
    return pick([
      num(L(intro, 'Calculer la valeur de sa vitesse, en km·s⁻¹, arrondie au centième.'), round(v / 1000, 2), `Mouvement circulaire uniforme : v = √(G·M_T/r) avec r = R_T + h = ${fr(r / 1e3, 0)} km = ${sci(r, 4)} m ⇒ v ≈ ${fr(v / 1000, 2)} km·s⁻¹.`, 0.03, 'km/s'),
      num(L(intro, 'Calculer sa période de révolution, en minutes, arrondie à l\'unité.'), Math.round(T / 60), `r = R_T + h = ${fr(r / 1e3, 0)} km ; v = √(G·M_T/r) ≈ ${fr(v / 1000, 2)} km·s⁻¹ ; T = 2πr/v ≈ ${fr(T, 0)} s ≈ ${Math.round(T / 60)} min. (3e loi de Kepler : T²/r³ = 4π²/(G·M_T).)`, Math.max(1.01, (T / 60) * 0.01), 'min'),
    ]);
  });
  def('archimede', 'Fluides : poussée d\'Archimède, pression', 'Tle', () => {
    const V = pick([0.5, 1, 2, 5, 12]), [fl, court, rho, ou] = pick([['de l\'eau douce', 'eau douce', 1000, 'dans un lac'], ['de l\'eau de mer', 'eau de mer', 1025, 'en mer'], ['de l\'huile', 'huile', 920, 'dans une cuve d\'huile']]), z = pick([2, 5, 10, 20]);
    return pick([
      num(L(`Un objet de volume V = ${fr(V)} L est totalement immergé dans ${fl}.`, D(`masse volumique ${fl} : ρ = ${rho} kg·m⁻³ ;`, 'intensité de la pesanteur : g = 9,81 N·kg⁻¹ ;', '1 L = 1×10⁻³ m³.'), 'Calculer la valeur de la poussée d\'Archimède qui s\'exerce sur l\'objet, en N, arrondie au centième.'), round(rho * V * 1e-3 * 9.81, 2),
        `Π = ρ_fluide × V_immergé × g = ${rho} × ${fr(V * 1e-3)} m³ × 9,81 ≈ ${fr(rho * V * 1e-3 * 9.81, 2)} N.`, 0.02, 'N'),
      num(L(`Un capteur de pression est placé ${ou}, à une profondeur de ${z} m sous la surface libre du liquide (${court}).`, D(`masse volumique du liquide : ρ = ${rho} kg·m⁻³ ;`, 'intensité de la pesanteur : g = 9,81 N·kg⁻¹ ;', '1 hPa = 100 Pa.'), 'Calculer la différence de pression entre ce point et la surface libre, en hPa, arrondie à l\'unité.'), Math.round((rho * 9.81 * z) / 100),
        `Loi fondamentale de la statique des fluides : Δp = ρ × g × Δz = ${rho} × 9,81 × ${z} = ${fr(rho * 9.81 * z, 0)} Pa ≈ ${Math.round((rho * 9.81 * z) / 100)} hPa.`, 1.01, 'hPa'),
    ]);
  });
  def('flux_thermique', 'Transferts thermiques (flux, résistance)', 'Tle', () => {
    const T1 = rnd(18, 22), T2 = rnd(-5, 10), R = pick([0.02, 0.05, 0.1, 0.5]);
    return num(L(`Le mur d'une pièce a une résistance thermique R_th = ${fr(R)} K·W⁻¹. La température intérieure est maintenue à θ_int = ${T1} °C, alors que la température extérieure est θ_ext = ${fr(T2)} °C.`, 'Calculer le flux thermique Φ à travers ce mur, en W, arrondi à l\'unité.'), Math.round((T1 - T2) / R),
      `Φ = (θ_int − θ_ext)/R_th = (${T1} − ${T2 < 0 ? '(' + fr(T2) + ')' : T2})/${fr(R)} = ${T1 - T2}/${fr(R)} = ${fr((T1 - T2) / R, 1)} W (un écart de 1 °C vaut un écart de 1 K). Le transfert se fait de l'intérieur (chaud) vers l'extérieur (froid).`, 1.01, 'W');
  });
  def('decibels', 'Intensité sonore et décibels', 'Tle', () => {
    const k = rnd(-7, -2), a = pick([1, 2, 5]); const I = a * 10 ** k; const L1 = 10 * Math.log10(I / 1e-12); const n = pick([2, 10, 100]);
    const don = D('intensité sonore de référence : I₀ = 1,0×10⁻¹² W·m⁻² ;', 'niveau d\'intensité sonore : L = 10 log(I/I₀).');
    return pick([
      num(L(`En un point, l'intensité sonore d'un son est I = ${a}×10${sup(k)} W·m⁻².`, don, 'Calculer le niveau d\'intensité sonore L en ce point, en dB, arrondi au dixième.'), round(L1, 1), `L = 10 log(I/I₀) = 10 log(${a}×10${sup(k)}/10⁻¹²) ≈ ${fr(L1, 1)} dB.`, 0.06, 'dB'),
      num(L(`Un musicien joue seul : le niveau d'intensité sonore mesuré en un point est L₁ = ${Math.round(L1)} dB. ${n} musiciens jouent ensemble au même endroit, chacun produisant au point de mesure la même intensité sonore que le premier. Les intensités sonores s'ajoutent.`, don, 'Calculer le niveau d\'intensité sonore mesuré au même point, en dB, arrondi au dixième.'), round(Math.round(L1) + 10 * Math.log10(n), 1),
        `I_tot = ${n} × I₁ ⇒ L = 10 log(${n}·I₁/I₀) = L₁ + 10 log(${n}) = ${Math.round(L1)} + ${fr(10 * Math.log10(n), 1)} = ${fr(Math.round(L1) + 10 * Math.log10(n), 1)} dB. Les décibels ne s'additionnent pas.`, 0.06, 'dB'),
    ]);
  });
  def('diffraction', 'Diffraction et interférences', 'Tle', () => {
    const lam = pick([450, 532, 633, 650]), a = pick([50, 100, 200]), D0 = pick([1, 1.5, 2]);
    const Lt = (2 * lam * 1e-9 * D0) / (a * 1e-6);
    return num(L(`On éclaire une fente fine de largeur a = ${a} µm avec un laser de longueur d'onde λ = ${lam} nm. On observe la figure de diffraction sur un écran placé à la distance D = ${fr(D0)} m de la fente.`, D('écart angulaire (demi-largeur angulaire de la tache centrale) : θ = λ/a, θ en radian ;', 'pour les petits angles : tan θ ≈ θ.'), 'Calculer la largeur L de la tache centrale, en cm, arrondie au centième.'), round(Lt * 100, 2),
      `tan θ = (L/2)/D ≈ θ = λ/a ⇒ L = 2λD/a = 2 × ${lam}×10⁻⁹ × ${fr(D0)} / (${a}×10⁻⁶) ≈ ${fr(Lt * 100, 2)} cm.`, 0.02, 'cm');
  });
  def('doppler', 'Effet Doppler', 'Tle', () => pick([
    () => qcm('Une ambulance, sirène allumée, s\'approche d\'un observateur immobile. Par rapport à la fréquence émise, la fréquence perçue par l\'observateur est :', 'plus grande que la fréquence émise', ['plus petite que la fréquence émise', 'égale à la fréquence émise', 'nulle'], 'Source qui se rapproche : les fronts d\'onde sont « tassés », f_perçue > f_émise.'),
    () => qcm('Le décalage vers le rouge (redshift) des raies du spectre de la lumière d\'une galaxie indique qu\'elle :', 's\'éloigne de nous', ['se rapproche de nous', 'est immobile', 'est plus chaude'], 'Longueur d\'onde perçue plus grande ⇒ éloignement.'),
    () => { const f = pick([440, 500, 1000]), v = pick([10, 20, 30]); const fp = (f * 340) / (340 - v);
      return num(L(`Une source sonore émettant un son de fréquence f = ${f} Hz s'approche, à la vitesse v = ${v} m·s⁻¹, d'un observateur immobile.`, D('célérité du son dans l\'air : c = 340 m·s⁻¹ ;', 'fréquence perçue par l\'observateur : f′ = f × c/(c − v).'), 'Calculer la fréquence perçue f′, en Hz, arrondie à l\'unité.'), Math.round(fp), `f′ = ${f} × 340/(340 − ${v}) ≈ ${Math.round(fp)} Hz > f : le son perçu est plus aigu.`, 1.01, 'Hz'); },
  ])());
  def('lunette', 'Lunette astronomique', 'Tle', () => {
    const f1 = pick([500, 800, 900, 1000, 1200]), f2 = pick([10, 20, 25, 40]);
    return pick([
      num(L(`Une lunette astronomique afocale est constituée d'un objectif de distance focale f′₁ = ${f1} mm et d'un oculaire de distance focale f′₂ = ${f2} mm.`, 'Calculer son grossissement G.'), f1 / f2, `G = θ′/θ = f′₁/f′₂ = ${f1}/${f2} = ${fr(f1 / f2)}.`, 0.01),
      qcm('Dans une lunette astronomique afocale, le foyer image de l\'objectif est confondu avec :', 'le foyer objet de l\'oculaire', ['le foyer image de l\'oculaire', 'le centre optique de l\'oculaire', 'l\'œil de l\'observateur'], 'Système afocal : un objet à l\'infini donne une image à l\'infini.'),
    ]);
  });
  def('photon', 'Photon et effet photoélectrique', 'Tle', () => {
    const lam = pick([254, 400, 532, 650, 800]), W = pick([2.1, 2.3, 4.3]);
    const E = (6.63e-34 * 3.0e8) / (lam * 1e-9) / 1.6e-19;
    const don = D('constante de Planck : h = 6,63×10⁻³⁴ J·s ;', 'célérité de la lumière dans le vide : c = 3,00×10⁸ m·s⁻¹ ;', '1 eV = 1,60×10⁻¹⁹ J.');
    return pick([
      num(L(`Une source émet une radiation lumineuse de longueur d'onde dans le vide λ = ${lam} nm.`, don, 'Calculer l\'énergie d\'un photon de cette radiation, en eV, arrondie au centième.'), round(E, 2), `E = hc/λ = 6,63×10⁻³⁴ × 3,00×10⁸ / (${lam}×10⁻⁹) ≈ ${sci(E * 1.6e-19)} J, soit E ≈ ${fr(E, 2)} eV.`, Math.max(0.02, E * 0.01), 'eV'),
      qcm(`Un métal a un travail d'extraction W = ${fr(W)} eV. On l'éclaire avec une lumière monochromatique de longueur d'onde ${lam} nm, dont chaque photon transporte une énergie de ${fr(E, 2)} eV.\nY a-t-il effet photoélectrique ?`, E > W ? 'Oui, car E_photon > W' : 'Non, car E_photon < W',
        ['Oui, car E_photon > W', 'Non, car E_photon < W', 'Oui, si on augmente l\'intensité lumineuse', 'Non, quel que soit le métal'], `Il faut E_photon ≥ W ; ici ${fr(E, 2)} eV ${E > W ? '>' : '<'} ${fr(W)} eV. Augmenter l'intensité ne change pas l'énergie de chaque photon.`),
    ]);
  });
  def('decroissance', 'Décroissance radioactive', 'Tle', () => {
    const [nuc, th, u] = pick([['carbone 14', 5730, 'ans'], ['iode 131', 8.0, 'jours'], ['césium 137', 30.2, 'ans'], ['technétium 99m', 6.0, 'heures']]);
    const n = rnd(1, 5); const t = round(th * rnd(5, 40) / 10, 1);
    const intro = `Le ${nuc} est un noyau radioactif de demi-vie t½ = ${fr(th)} ${u}. On considère un échantillon contenant initialement N₀ noyaux de ${nuc}.`;
    return pick([
      num(L(intro, `Quel pourcentage des noyaux initiaux reste-t-il au bout de ${fr(n * th)} ${u} ? (Valeur exacte ou arrondie au millième.)`), 100 / 2 ** n, `${fr(n * th)} ${u} = ${n} demi-vie${n > 1 ? 's' : ''} ⇒ N/N₀ = (1/2)^${n} = ${fr(100 / 2 ** n, 3)} %.`, 0.01, '%'),
      num(L(intro, D('N(t) = N₀·e^(−λt), avec λ = ln 2 / t½.'), `Quel pourcentage des noyaux initiaux reste-t-il au bout de ${fr(t)} ${u} ? (Arrondi au dixième.)`), round(100 * Math.exp((-Math.log(2) * t) / th), 1), `N/N₀ = e^(−ln 2 × ${fr(t)}/${fr(th)}) ≈ ${fr(100 * Math.exp((-Math.log(2) * t) / th), 1)} %.`, 0.06, '%'),
    ]);
  });

  return G;
})();
