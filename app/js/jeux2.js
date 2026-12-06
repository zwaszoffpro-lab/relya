/* MINI-JEUX (suite) : vrai ou faux, anagrammes, avant / après, survie, duel à deux, capitales, éléments chimiques */
(() => {
  const { $, $$, esc, pick, shuffle, sample } = U; const S = REV.Store; const J = REV.Jeux;
  J.JEUX.push(
    ['vraifaux', 'Vrai ou faux express', '60 secondes : la définition correspond-elle à la notion ?', 'check'],
    ['anagramme', 'Anagrammes', 'Remets les lettres dans l\'ordre pour retrouver la notion.', 'refresh'],
    ['avantapres', 'Avant ou après ?', 'Lequel de ces deux événements est arrivé en premier ?', 'cal'],
    ['survie', 'Survie', 'Trois vies : tiens le plus longtemps possible.', 'alert'],
    ['duel', 'Duel à deux', 'À deux sur le même appareil, chacun son tour : qui en sait le plus ?', 'user'],
    ['capitales', 'Capitales du monde', 'Dix pays, retrouve leur capitale.', 'map'],
    ['elements', 'Éléments chimiques', 'Symboles, noms et numéros atomiques.', 'sigma'],
  );
  const CAPITALES = [['France', 'Paris'], ['Allemagne', 'Berlin'], ['Espagne', 'Madrid'], ['Italie', 'Rome'], ['Portugal', 'Lisbonne'], ['Belgique', 'Bruxelles'], ['Pays-Bas', 'Amsterdam'],
    ['Suisse', 'Berne'], ['Autriche', 'Vienne'], ['Pologne', 'Varsovie'], ['Tchéquie', 'Prague'], ['Hongrie', 'Budapest'], ['Grèce', 'Athènes'], ['Suède', 'Stockholm'], ['Norvège', 'Oslo'],
    ['Danemark', 'Copenhague'], ['Finlande', 'Helsinki'], ['Irlande', 'Dublin'], ['Royaume-Uni', 'Londres'], ['Roumanie', 'Bucarest'], ['Bulgarie', 'Sofia'], ['Croatie', 'Zagreb'],
    ['Russie', 'Moscou'], ['Turquie', 'Ankara'], ['Maroc', 'Rabat'], ['Algérie', 'Alger'], ['Tunisie', 'Tunis'], ['Égypte', 'Le Caire'], ['Sénégal', 'Dakar'], ['Nigeria', 'Abuja'],
    ['Kenya', 'Nairobi'], ['Éthiopie', 'Addis-Abeba'], ['Mali', 'Bamako'], ['Cameroun', 'Yaoundé'], ['Madagascar', 'Antananarivo'], ['États-Unis', 'Washington'], ['Canada', 'Ottawa'],
    ['Mexique', 'Mexico'], ['Brésil', 'Brasilia'], ['Argentine', 'Buenos Aires'], ['Chili', 'Santiago'], ['Pérou', 'Lima'], ['Colombie', 'Bogota'], ['Cuba', 'La Havane'],
    ['Chine', 'Pékin'], ['Japon', 'Tokyo'], ['Corée du Sud', 'Séoul'], ['Inde', 'New Delhi'], ['Pakistan', 'Islamabad'], ['Iran', 'Téhéran'], ['Arabie saoudite', 'Riyad'],
    ['Viêt Nam', 'Hanoï'], ['Thaïlande', 'Bangkok'], ['Philippines', 'Manille'], ['Australie', 'Canberra'], ['Nouvelle-Zélande', 'Wellington']];
  const ELEMENTS = [[1, 'H', 'Hydrogène'], [2, 'He', 'Hélium'], [3, 'Li', 'Lithium'], [4, 'Be', 'Béryllium'], [5, 'B', 'Bore'], [6, 'C', 'Carbone'], [7, 'N', 'Azote'], [8, 'O', 'Oxygène'],
    [9, 'F', 'Fluor'], [10, 'Ne', 'Néon'], [11, 'Na', 'Sodium'], [12, 'Mg', 'Magnésium'], [13, 'Al', 'Aluminium'], [14, 'Si', 'Silicium'], [15, 'P', 'Phosphore'], [16, 'S', 'Soufre'],
    [17, 'Cl', 'Chlore'], [18, 'Ar', 'Argon'], [19, 'K', 'Potassium'], [20, 'Ca', 'Calcium'], [24, 'Cr', 'Chrome'], [25, 'Mn', 'Manganèse'], [26, 'Fe', 'Fer'], [27, 'Co', 'Cobalt'],
    [28, 'Ni', 'Nickel'], [29, 'Cu', 'Cuivre'], [30, 'Zn', 'Zinc'], [35, 'Br', 'Brome'], [47, 'Ag', 'Argent'], [50, 'Sn', 'Étain'], [53, 'I', 'Iode'], [78, 'Pt', 'Platine'],
    [79, 'Au', 'Or'], [80, 'Hg', 'Mercure'], [82, 'Pb', 'Plomb'], [92, 'U', 'Uranium']];
  const base = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const pasAssez = (z) => { z.innerHTML = '<p class="notice">Pas assez de contenu pour ce jeu dans cette matière. Choisis « Toutes mes matières ».</p>'; };
  /* QCM « définition → notion » ; pour le duel et la survie */
  const qNotion = (ns) => { const [t, d] = pick(ns); const choix = shuffle([t, ...sample(ns.filter((x) => x[0] !== t), 3).map((x) => x[0])]); return { q: d, choix, bonne: choix.indexOf(t) }; };
  const choixHtml = (q) => `<div class="enonce">${esc(q.q)}</div><div class="choices">${q.choix.map((c, i) => `<button class="choice" data-i="${i}">${esc(c)}</button>`).join('')}</div>`;
  /* série de QCM à questions fixes (capitales, éléments) */
  function serieQcm(z, jeu, questions) {
    let k = 0, score = 0;
    const rendu = () => {
      if (k >= questions.length) { z.onclick = null; z.innerHTML = ''; return J.fin(jeu, score * 10, z, `${score}/${questions.length} bonnes réponses`); }
      z.innerHTML = `<div class="question"><div class="qnum">Question ${k + 1} / ${questions.length} · score ${score}</div>${choixHtml(questions[k])}<div class="fb"></div></div>`;
    };
    z.onclick = (e) => {
      const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; const q = questions[k]; const ok = +b.dataset.i === q.bonne; if (ok) score++;
      $$('[data-i]', z).forEach((x, i) => { x.disabled = true; if (i === q.bonne) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
      if (q.sol) z.querySelector('.fb').innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}">${esc(q.sol)}</div>`;
      setTimeout(() => { k++; rendu(); }, ok ? 500 : 1300);
    };
    rendu();
  }

  J.IMPL.vraifaux = (z, m) => {
    const ns = J.notions(m); if (ns.length < 6) return pasAssez(z);
    let score = 0, faux = 0, reste = 60, q = null;
    const nouveau = () => { const [t, d] = pick(ns); const vrai = Math.random() < 0.5; q = { t, d: vrai ? d : pick(ns.filter((x) => x[0] !== t))[1], vrai };
      z.querySelector('.jx-q').innerHTML = `<p style="font-family:var(--serif);font-size:22px;font-weight:700;margin:0">${esc(q.t)}</p><p style="font-size:17px">${esc(q.d)}</p>`; };
    z.innerHTML = `<div class="question"><div class="row"><span class="timer" id="jx-t">01:00</span><span class="spacer"></span><b>Score : <span id="jx-s">0</span></b></div>
      <div class="jx-q" style="margin:14px 0"></div><div class="row"><button class="btn ok" data-r="1" style="flex:1;justify-content:center">Vrai (V)</button><button class="btn ko" data-r="0" style="flex:1;justify-content:center">Faux (F)</button></div></div>`;
    const rep = (v) => { if (reste <= 0) return; if (v === q.vrai) score++; else faux++; $('#jx-s').textContent = score; nouveau(); };
    z.onclick = (e) => { const b = e.target.closest('[data-r]'); if (b) rep(b.dataset.r === '1'); };
    const clav = (e) => { if (!document.body.contains(z) || reste <= 0) return document.removeEventListener('keydown', clav); if (e.key.toLowerCase() === 'v') rep(true); if (e.key.toLowerCase() === 'f') rep(false); };
    document.addEventListener('keydown', clav); nouveau();
    z._t = setInterval(() => { reste--; const t = $('#jx-t'); if (t) t.textContent = U.fmtTime(Math.max(0, reste)); if (reste <= 0) { clearInterval(z._t); z.onclick = null; z.innerHTML = ''; J.fin('vraifaux', score, z, `${score} justes, ${faux} erreurs`); } }, 1000);
  };

  J.IMPL.anagramme = (z, m) => {
    const ns = J.notions(m).filter(([t]) => /^[\p{L}]{4,12}$/u.test(t)); if (ns.length < 3) return pasAssez(z);
    const tours = sample(ns, Math.min(5, ns.length)); let k = 0, score = 0, aides = 0;
    const rendu = () => {
      if (k >= tours.length) { z.onclick = null; z.innerHTML = ''; return J.fin('anagramme', Math.max(0, score), z, `${tours.length} mots, ${aides} indice(s) utilisé(s)`); }
      const [t, d] = tours[k]; let mel = t.toUpperCase(); for (let e = 0; e < 5 && mel === t.toUpperCase(); e++) mel = shuffle([...t.toUpperCase()]).join('');
      z.innerHTML = `<div class="question"><div class="qnum">Mot ${k + 1} / ${tours.length}</div><div style="font-family:Consolas,monospace;font-size:30px;letter-spacing:6px;margin:10px 0">${esc(mel)}</div>
        <p class="note">${esc(d)}</p><div class="row"><input id="an-rep" autocomplete="off" style="flex:1;font-size:18px"><button class="btn" id="an-ok">Valider</button><button class="btn sec" id="an-aide">Première lettre</button><button class="btn sec" id="an-passe">Passer</button></div><p class="note" id="an-msg"></p></div>`;
      const inp = $('#an-rep', z); inp.focus();
      const valider = () => { if (base(inp.value) === base(t)) { score += 20; k++; rendu(); } else $('#an-msg', z).textContent = 'Pas encore…'; };
      $('#an-ok', z).onclick = valider; inp.onkeydown = (e) => { if (e.key === 'Enter') valider(); };
      $('#an-aide', z).onclick = () => { aides++; score -= 5; inp.value = t[0]; inp.focus(); };
      $('#an-passe', z).onclick = () => { $('#an-msg', z).textContent = `C'était « ${t} »`; setTimeout(() => { k++; rendu(); }, 1200); };
    };
    rendu();
  };

  J.IMPL.avantapres = (z) => {
    let score = 0, reste = 60, paire = null; const an = (y) => (y < 0 ? `${-y} av. J.-C.` : String(y));
    const nouveau = () => { let a, b; do { [a, b] = sample(J.FRISE, 2); } while (a[0] === b[0]); paire = [a, b];
      z.querySelector('.jx-q').innerHTML = `<p class="note">Lequel est arrivé en premier ?</p><div class="choices">${paire.map((e, i) => `<button class="choice" data-i="${i}">${esc(e[1])}</button>`).join('')}</div>`; };
    z.innerHTML = `<div class="question"><div class="row"><span class="timer" id="jx-t">01:00</span><span class="spacer"></span><b>Score : <span id="jx-s">0</span></b></div><div class="jx-q" style="margin-top:10px"></div><p class="note" id="jx-d"></p></div>`;
    z.onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b || reste <= 0) return; const i = +b.dataset.i; const ok = paire[i][0] < paire[1 - i][0]; if (ok) score++;
      $('#jx-s').textContent = score; $('#jx-d').textContent = `${paire[0][1]} : ${an(paire[0][0])} · ${paire[1][1]} : ${an(paire[1][0])}`; nouveau(); };
    nouveau();
    z._t = setInterval(() => { reste--; const t = $('#jx-t'); if (t) t.textContent = U.fmtTime(Math.max(0, reste)); if (reste <= 0) { clearInterval(z._t); z.onclick = null; z.innerHTML = ''; J.fin('avantapres', score, z, `${score} bonnes réponses`); } }, 1000);
  };

  J.IMPL.survie = (z, m) => {
    const ns = J.notions(m); if (ns.length < 6) return pasAssez(z);
    let vies = 3, score = 0, q = null;
    const rendu = () => { q = qNotion(ns); z.innerHTML = `<div class="question"><div class="row"><b>${'♥ '.repeat(vies)}${'♡ '.repeat(3 - vies)}</b><span class="spacer"></span><b>Score : ${score}</b></div>${choixHtml(q)}</div>`; };
    z.onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; const ok = +b.dataset.i === q.bonne;
      $$('[data-i]', z).forEach((x, i) => { x.disabled = true; if (i === q.bonne) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
      if (ok) score++; else vies--;
      setTimeout(() => { if (vies <= 0) { z.onclick = null; z.innerHTML = ''; J.fin('survie', score, z, `${score} bonnes réponses avant de perdre les trois vies`); } else rendu(); }, ok ? 350 : 1200); };
    rendu();
  };

  J.IMPL.duel = (z, m) => {
    const ns = J.notions(m); if (ns.length < 6) return pasAssez(z);
    z.innerHTML = `<div class="question"><p>Deux joueurs, un seul appareil : chacun répond à son tour. 10 questions chacun.</p><div class="row"><input id="du-1" value="Joueur 1" style="flex:1"><input id="du-2" value="Joueur 2" style="flex:1"><button class="btn" id="du-go">Commencer</button></div></div>`;
    $('#du-go', z).onclick = () => {
      const noms = [$('#du-1', z).value.trim() || 'Joueur 1', $('#du-2', z).value.trim() || 'Joueur 2']; const sc = [0, 0]; let tour = 0, q = null; const TOTAL = 20;
      const rendu = () => {
        if (tour >= TOTAL) { z.onclick = null; const g = sc[0] === sc[1] ? 'Égalité !' : `${noms[sc[0] > sc[1] ? 0 : 1]} gagne !`; z.innerHTML = ''; return J.fin('duel', Math.max(...sc) * 10, z, `${g} ${noms[0]} ${sc[0]} – ${sc[1]} ${noms[1]}`); }
        q = qNotion(ns); const j = tour % 2;
        z.innerHTML = `<div class="question" style="border-left-color:${j ? 'var(--accent)' : 'var(--corail)'}"><div class="row"><b>À ${esc(noms[j])} de jouer</b><span class="spacer"></span><span>${esc(noms[0])} ${sc[0]} – ${sc[1]} ${esc(noms[1])}</span></div><div class="qnum">Question ${Math.floor(tour / 2) + 1} / 10</div>${choixHtml(q)}</div>`;
      };
      z.onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; const ok = +b.dataset.i === q.bonne; if (ok) sc[tour % 2]++;
        $$('[data-i]', z).forEach((x, i) => { x.disabled = true; if (i === q.bonne) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
        setTimeout(() => { tour++; rendu(); }, ok ? 500 : 1300); };
      rendu();
    };
  };

  J.IMPL.capitales = (z) => serieQcm(z, 'capitales', sample(CAPITALES, 10).map(([pays, cap]) => {
    const choix = shuffle([cap, ...sample(CAPITALES.filter((x) => x[1] !== cap), 3).map((x) => x[1])]);
    return { q: `Quelle est la capitale : ${pays} ?`, choix, bonne: choix.indexOf(cap), sol: `${pays} : ${cap}` };
  }));

  J.IMPL.elements = (z) => serieQcm(z, 'elements', sample(ELEMENTS, 10).map(([n, sym, nom]) => {
    const autres = sample(ELEMENTS.filter((x) => x[1] !== sym), 3); const type = pick(['sym', 'nom', 'z']);
    let q, bon, faux;
    if (type === 'sym') { q = `Quel est le symbole de l'élément ${nom} ?`; bon = sym; faux = autres.map((x) => x[1]); }
    else if (type === 'nom') { q = `Quel élément a pour symbole ${sym} ?`; bon = nom; faux = autres.map((x) => x[2]); }
    else { q = `Quel est le numéro atomique Z de ${nom} (${sym}) ?`; bon = String(n); faux = autres.map((x) => String(x[0])); }
    const choix = shuffle([bon, ...faux]); return { q, choix, bonne: choix.indexOf(bon), sol: `${nom} : symbole ${sym}, Z = ${n}` };
  }));
})();
