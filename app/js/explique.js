/* EXPLICATION DES EXERCICES
   Sous chaque correction : d'où vient l'erreur (diagnostic), explication pas à pas, méthode et piège classique,
   un autre exercice du même type, « explique-moi autrement » (IA, si une clé est réglée), lien vers le cours.
   Avant de répondre : des indices progressifs. Sur la page d'un chapitre : un exercice expliqué puis « à toi ». */
REV.Explique = (() => {
  const { esc, parseNum } = U; const S = REV.Store;

  /* --- d'où vient une question --- */
  const gidDe = (q) => q.gid || (/^gen:/.test(q.cle || '') ? q.cle.slice(4) : null);
  let parGen = null;
  const chapDe = (q) => {
    const t = q.cle && REV.trouverChap(String(q.cle).split('#')[0]); if (t) return t.c;
    const gid = gidDe(q); if (!gid) return null;
    if (!parGen) { parGen = {}; REV.toutesLesCles().forEach(({ c }) => (c.g || []).forEach((g) => { if (!parGen[g]) parGen[g] = c; })); }
    return parGen[gid] || null;
  };
  const methode = (q) => (REV.methodesEx || {})[gidDe(q)] || null;

  /* --- la correction découpée en étapes --- */
  /* une chaîne de calculs « A = B = C ≈ D » devient une étape par signe = (hors parenthèses) */
  const chaine = (x) => {
    const morceaux = []; let prof = 0, debut = 0;
    for (let i = 0; i < x.length; i++) {
      const ch = x[i];
      if ('([{'.includes(ch)) prof++; else if (')]}'.includes(ch)) prof = Math.max(0, prof - 1);
      else if (prof === 0 && (ch === '=' || ch === '≈') && x[i - 1] === ' ' && x[i + 1] === ' ') { morceaux.push(x.slice(debut, i).trim()); debut = i; }
    }
    morceaux.push(x.slice(debut).trim());
    if (morceaux.length < 3 || morceaux.slice(1, -1).some((m) => /\s(et|ou|avec|pour)\s|\.\s/.test(m))) return [x];
    return [morceaux[0] + ' ' + morceaux[1], ...morceaux.slice(2)];
  };
  /* « a = 1, b = 2 ; c = 3 » : une proposition par égalité (une virgule décimale n'est jamais suivie d'une espace) */
  const propositions = (x) => {
    const p = x.split(/(,\s+|\s;\s+)/); const out = []; let cur = p[0];
    for (let i = 1; i < p.length; i += 2) {
      if (/[=≈]/.test(cur) && /[=≈]/.test(p[i + 1])) { out.push(cur); cur = p[i + 1]; } else cur += p[i] + p[i + 1];
    }
    out.push(cur); return out;
  };
  const etapes = (sol) => {
    const out = [];
    String(sol || '').split('\n').forEach((ligne) => ligne.split(/(?<=[.!?])(?<!\b(?:ex|p|cf|env|etc|resp)\.)\s+(?=\S)/).forEach((ph) =>
      ph.split(/\s+(?=⇒)|,\s+(?=(?:donc|soit|d'où|puis) )/).forEach((x) => propositions(x).forEach((y) => { y = y.trim(); if (y) out.push(...chaine(y)); }))));
    return out;
  };


  /* --- glossaire (pour expliquer un mauvais choix de QCM) --- */
  let glossaire = null;
  const definition = (terme) => {
    if (!glossaire) { glossaire = {}; REV.toutesLesCles().forEach(({ c }) => (c.n || []).forEach(([t, d]) => { glossaire[t.toLowerCase()] ||= [t, d]; })); }
    return glossaire[String(terme).trim().toLowerCase()] || null;
  };

  /* --- diagnostic de l'erreur --- */
  const TYPES = {
    signe: ['Erreurs de signe', 'Avant de rendre, relis chaque changement de membre et chaque soustraction d\'un nombre négatif.'],
    puissance: ['Puissances de 10 et unités', 'Convertis toutes les grandeurs en unités du système international avant de calculer, et écris les préfixes en puissances de 10.'],
    inverse: ['Rapport inversé', 'Écris la formule littérale avant de remplacer : tu verras ce qui est en haut et ce qui est en bas.'],
    facteur2: ['Facteur 2 oublié', 'Méfie-toi des ½ et des 2 dans les formules (½mv², 2a, demi-largeur…).'],
    carre: ['Carré ou racine oublié', 'Vérifie l\'unité du résultat : elle révèle souvent un carré ou une racine manquants.'],
    arrondi: ['Arrondis', 'Garde toutes les décimales pendant le calcul et n\'arrondis qu\'à la fin, à la précision demandée.'],
    calcul: ['Démarche ou calcul', 'Utilise « Explication pas à pas » et cache la suite : essaie de trouver chaque étape seul avant de la révéler.'],
    format: ['Format de réponse', 'Écris seulement le nombre (3,5 ou −2 ou 7/4), sans unité ni texte.'],
    accent: ['Accents', 'Les accents font partie de l\'orthographe : relis lettre par lettre.'],
    orthographe: ['Orthographe', 'Compare ta réponse lettre par lettre avec la bonne, puis recopie-la une fois.'],
    confusion: ['Confusion entre notions', 'Fais une fiche « ne pas confondre » avec les notions qui se ressemblent, et révise-les en flashcards.'],
    autre: ['Autres erreurs', 'Relis l\'énoncé en soulignant ce qui est demandé avant de répondre.'],
  };
  const sansAcc = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
  const leven = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  };
  function diagnostic(q, rep) {
    if (rep == null || rep === '') return null;
    if (q.type === 'num') {
      const x = parseNum(rep), a = q.a;
      if (Number.isNaN(x)) return { t: 'format', msg: 'Ta réponse n\'a pas pu être lue comme un nombre. Écris par exemple 3,5 ou −2 ou 7/4, sans unité.' };
      const proche = (u, v) => Math.abs(u - v) <= Math.max(Math.abs(v) * 0.005, 1e-9);
      if (a !== 0 && Math.abs(x + a) <= (q.tol || 0) + 1e-9) return { t: 'signe', msg: 'Tu as la bonne valeur mais le mauvais signe. Reprends les signes étape par étape : changement de membre, soustraction d\'un négatif, règle des signes.' };
      if (a !== 0) for (const k of [1, 2, 3, 6, 9, -1, -2, -3, -6, -9]) if (proche(x, a * 10 ** k)) return { t: 'puissance', msg: `Ta réponse est ${10 ** Math.abs(k) === 10 ? '10' : '10' + String(Math.abs(k)).replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])} fois trop ${k > 0 ? 'grande' : 'petite'}. C'est presque toujours une conversion d'unité (k, m, µ, n, L ↔ m³, min ↔ s), un pourcentage (× 100) ou une puissance de 10.` };
      if (Math.abs(x - a) <= Math.max(Math.abs(a) * 0.03, (q.tol || 0) * 3)) return { t: 'arrondi', msg: 'Tu es tout près : c\'est un problème d\'arrondi ou de précision. Garde toutes les décimales pendant le calcul et arrondis seulement à la fin.' };
      if (a !== 0 && x !== 0 && proche(x, 1 / a)) return { t: 'inverse', msg: 'Tu as trouvé l\'inverse du résultat : tu as divisé dans le mauvais sens (B/A au lieu de A/B).' };
      if (a !== 0 && (proche(x, 2 * a) || proche(x, a / 2))) return { t: 'facteur2', msg: `Ta réponse est ${proche(x, 2 * a) ? 'le double' : 'la moitié'} du résultat : un facteur 2 ou ½ a été oublié ou ajouté.` };
      if (a > 0 && a !== 1 && (proche(x, a * a) || proche(x, Math.sqrt(a)))) return { t: 'carre', msg: `Ta réponse correspond au résultat ${proche(x, a * a) ? 'élevé au carré' : 'passé à la racine carrée'} : une racine ou un carré est en trop ou manquant.` };
      return { t: 'calcul', msg: 'Ta réponse est éloignée du résultat : suis l\'explication pas à pas pour voir à quelle étape ta démarche s\'écarte.' };
    }
    if (q.type === 'texte') {
      const r = sansAcc(rep); const A = [].concat(q.a);
      if (A.some((a) => sansAcc(a) === r)) return { t: 'accent', msg: 'Presque : seul un accent diffère. Les accents comptent dans l\'orthographe.' };
      if (A.some((a) => leven(sansAcc(a), r) <= 2)) return { t: 'orthographe', msg: 'Une petite faute d\'orthographe : compare lettre par lettre avec la réponse attendue.' };
      if (A.some((a) => sansAcc(a).split(' ').length !== r.split(' ').length)) return { t: 'autre', msg: 'Il n\'y a pas le bon nombre de mots : un auxiliaire, un pronom ou un mot en trop ?' };
      return { t: 'autre', msg: 'Ce n\'est pas la forme attendue : revois la règle ci-dessous.' };
    }
    if (q.type === 'choix' && typeof rep === 'number' && rep !== q.bonne) {
      const choisi = q.choix[rep]; const def = definition(choisi);
      if (def) return { t: 'confusion', msg: `Tu as choisi « ${def[0]} ». Attention : ${def[0]}, c'est « ${def[1]} »` };
      return { t: 'autre', msg: `La réponse « ${choisi} » ne convient pas. Relis l'énoncé et la correction : qu'est-ce qui permet d'éliminer ce choix ?` };
    }
    return null;
  }
  const noterDiag = (t) => { const d = (S.d.diags ||= {}); d[t] = (d[t] || 0) + 1; S.save(); };

  /* --- bloc d'explication sous une correction --- */
  function ajouter(fb, q, rep, ok, premier, cibleSim) {
    if (!fb || !q) return;
    const M = methode(q), ch = chapDe(q), gid = gidDe(q), E = etapes(q.sol);
    const d = ok === false ? diagnostic(q, rep) : null;
    if (d && premier) noterDiag(d.t);
    const div = document.createElement('div'); div.className = 'expl';
    div.innerHTML = `${d ? `<div class="expl-diag"><b>D'où vient l'erreur ?</b> ${esc(d.msg)}</div>` : ''}
      <div class="row expl-btns noprint">
        ${E.length > 1 ? '<button class="btn small sec" data-x="pas">Explication pas à pas</button>' : ''}
        ${M ? '<button class="btn small sec" data-x="meth">Méthode et piège</button>' : ch && (ch.k || []).length ? '<button class="btn small sec" data-x="ess">L\'essentiel du chapitre</button>' : ''}
        ${gid && REV.G[gid] ? '<button class="btn small ghost" data-x="sim">Un autre du même type</button>' : ''}
        ${REV.IA && REV.IA.dispo() ? '<button class="btn small ghost" data-x="ia">Explique-moi autrement (IA)</button>' : ''}
        ${ch ? `<a class="btn small ghost" href="#chap/${esc(ch.id)}">Revoir le cours</a>` : ''}
      </div><div class="expl-zone"></div>`;
    fb.appendChild(div);
    const zone = div.querySelector('.expl-zone');
    let k = 1;
    const pas = () => {
      zone.innerHTML = `<ol class="expl-pas">${E.slice(0, k).map((e) => `<li>${esc(e)}</li>`).join('')}</ol>
        ${k < E.length ? '<div class="row noprint"><button class="btn small" data-x="suiv">Étape suivante</button><button class="btn small ghost" data-x="tout">Tout afficher</button><span class="note">Essaie de trouver l\'étape suivante avant de cliquer.</span></div>' : `<p class="note" style="margin:6px 0 0">Résultat : <b>${esc(REV.Quiz.bonneReponse(q))}</b></p>`}`;
    };
    div.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-x]'); if (!b || !div.contains(b) || b.closest('.expl') !== div) return;
      const x = b.dataset.x;
      if (x === 'pas') { k = 1; pas(); }
      else if (x === 'suiv') { k++; pas(); }
      else if (x === 'tout') { k = E.length; pas(); }
      else if (x === 'meth') zone.innerHTML = blocMethode(q);
      else if (x === 'ess') zone.innerHTML = `<div class="expl-meth"><b>L'essentiel — ${esc(ch.t)}</b><ul>${ch.k.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
      else if (x === 'sim') similaire(cibleSim || zone, gid, ch);
      else if (x === 'ia') {
        zone.innerHTML = '<p class="note">Je cherche une autre façon de l\'expliquer…</p>';
        try {
          const t = await REV.IA.appel({ maxTokens: 2500,
            system: 'Tu es un professeur particulier français, patient et bienveillant. Tu expliques simplement, étape par étape, avec des mots du quotidien et un exemple concret. Texte simple, formules lisibles (x², √, e^x), sans LaTeX ni markdown.',
            user: `Exercice : ${q.q}\nRéponse attendue : ${REV.Quiz.bonneReponse(q)}\nCorrection du manuel : ${q.sol || '(aucune)'}\nRéponse de l'élève : ${rep == null || rep === '' ? '(aucune)' : q.type === 'choix' ? q.choix[rep] : rep}\n\nL'élève n'a pas compris la correction. Explique-la AUTREMENT (autre angle, analogie ou schéma décrit en mots), en 6 à 12 lignes courtes. Si l'élève a répondu, dis d'où vient probablement son erreur. Termine par une petite question pour vérifier qu'il a compris (avec la réponse entre parenthèses à la fin).` });
          zone.innerHTML = `<div class="feedback">${esc(t)}</div>`;
        } catch (err) { zone.innerHTML = `<div class="notice">Erreur IA : ${esc(err.message)}</div>`; }
      }
    });
  }
  const blocMethode = (q) => {
    const M = methode(q); const g = REV.G[gidDe(q)];
    return `<div class="expl-meth"><b>Méthode${g ? ' — ' + esc(g.nom) : ''}</b><ol>${M.m.map((t) => `<li>${esc(t)}</li>`).join('')}</ol><p style="margin:6px 0 0"><b>Piège classique :</b> ${esc(M.p)}</p></div>`;
  };

  /* --- un exercice du même type, corrigé et expliqué sur place --- */
  function similaire(zone, gid, ch) {
    const q = REV.Quiz.depuisGen(gid, ch ? ch.id : undefined); if (!q) return;
    if (ch) q.origine = ch.t;
    zone.innerHTML = `<div class="question mini"><div class="qnum">À toi · ${esc(REV.G[gid].nom)}</div>
      <div class="enonce">${REV.Quiz.enonceHtml(q)}</div>
      ${q.type === 'choix' ? `<div class="choices">${q.choix.map((c, j) => `<button class="choice" data-j="${j}">${esc(c)}</button>`).join('')}</div>`
        : `<div class="row"><input type="text" class="m-rep" style="width:220px" placeholder="Ta réponse"><span class="note">${esc(q.unite || '')}</span><button class="btn small m-verif">Vérifier</button></div>`}
      <div class="fb"></div></div>`;
    const box = zone.querySelector('.question'); let fait = false;
    const corriger = (rep) => {
      if (fait) return; fait = true;
      const ok = REV.Quiz.juste(q, rep);
      if (q.type === 'choix') box.querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (j === q.bonne) b.classList.add('good'); else if (j === rep) b.classList.add('bad'); });
      else { box.querySelector('.m-rep').disabled = true; box.querySelector('.m-verif').remove(); }
      S.noter(q.cle, !!ok); if (ok) S.gagnerXp(3); else if (REV.Erreurs) REV.Erreurs.ajouter(q);
      const fb = box.querySelector('.fb');
      fb.innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}">${ok ? 'Juste !' : ok === null ? 'Sans réponse.' : 'Faux.'} Réponse attendue : <b>${esc(REV.Quiz.bonneReponse(q))}</b>\n\n${esc(q.sol || '')}</div>`;
      ajouter(fb, q, rep, ok === null ? null : ok, true, zone);
    };
    box.addEventListener('click', (e) => {
      const c = e.target.closest('.choice'); if (c && !c.disabled) corriger(+c.dataset.j);
      if (e.target.classList.contains('m-verif')) corriger(box.querySelector('.m-rep').value);
    });
    const inp = box.querySelector('.m-rep'); if (inp) { inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') corriger(inp.value); }); inp.focus(); }
    zone.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* --- indices progressifs avant de répondre (étapes de la méthode, sans la dernière) --- */
  const indices = (q) => { const M = methode(q); return M ? M.m.slice(0, Math.max(1, M.m.length - 1)) : []; };

  /* --- exercice expliqué (exemple résolu pas à pas), puis « à toi » --- */
  function exempleCorrige(zone, c, force) {
    const gens = (c.g || []).filter((g) => REV.G[g]);
    if (!gens.length) { zone.innerHTML = '<div class="notice">Ce chapitre n\'a pas encore d\'exercices générés : utilise « S\'entraîner » (QCM du cours).</div>'; return; }
    const gid = force && REV.G[force] ? force : U.pick(gens); const q = REV.Quiz.depuisGen(gid, c.id); if (!q) return;
    const M = methode(q); const E = etapes(q.sol); let k = 0;
    zone.innerHTML = `<div class="card big expl-ex"><div class="row"><h3 style="margin:0;flex:1">Exercice expliqué · ${esc(REV.G[gid].nom)}</h3>
        ${gens.length > 1 ? '<button class="btn small ghost" data-e="autre">Un autre type</button>' : ''}<button class="btn small ghost" data-e="nouveau">Un autre énoncé</button></div>
      <div class="enonce" style="margin:12px 0">${REV.Quiz.enonceHtml(q)}</div>
      ${M ? `<details class="expl-meth" open><summary><b>La méthode</b></summary><ol>${M.m.map((t) => `<li>${esc(t)}</li>`).join('')}</ol></details>` : ''}
      <h4 style="margin:14px 0 6px">La résolution</h4><ol class="expl-pas" id="ex-pas"></ol>
      <div class="row noprint" id="ex-ctrl"></div>
      <div id="ex-fin"></div></div>`;
    const ol = zone.querySelector('#ex-pas'), ctrl = zone.querySelector('#ex-ctrl'), fin = zone.querySelector('#ex-fin');
    const rendu = () => {
      ol.innerHTML = E.slice(0, k).map((e) => `<li>${esc(e)}</li>`).join('');
      if (k < E.length) ctrl.innerHTML = `<button class="btn small" data-e="suiv">${k ? 'Étape suivante' : 'Voir la 1re étape'}</button><button class="btn small ghost" data-e="tout">Tout afficher</button><span class="note">Cherche chaque étape sur ton brouillon avant de la révéler.</span>`;
      else {
        ctrl.innerHTML = '';
        fin.innerHTML = `<p style="margin:8px 0"><b>Résultat : ${esc(REV.Quiz.bonneReponse(q))}</b></p>${M ? `<p class="note" style="margin:0 0 10px"><b>Piège classique :</b> ${esc(M.p)}</p>` : ''}
          <button class="btn" data-e="atoi">À toi : un exercice du même type</button><div class="ex-atoi" style="margin-top:12px"></div>`;
      }
    };
    rendu();
    zone.querySelector('.expl-ex').addEventListener('click', (e) => {
      const b = e.target.closest('[data-e]'); if (!b) return;
      const x = b.dataset.e;
      if (x === 'suiv') { k++; rendu(); } else if (x === 'tout') { k = E.length; rendu(); }
      else if (x === 'nouveau') exempleCorrige(zone, c, gid);
      else if (x === 'autre') exempleCorrige(zone, c);
      else if (x === 'atoi') { b.remove(); similaire(zone.querySelector('.ex-atoi'), gid, c); }
    });
    zone.scrollIntoView({ behavior: 'smooth' });
  }

  /* --- carnet d'erreurs : les erreurs qui reviennent --- */
  function bilanErreurs() {
    const d = S.d.diags || {}; const L = Object.entries(d).filter(([t]) => TYPES[t]).sort((a, b) => b[1] - a[1]);
    if (!L.length) return '';
    const tot = L.reduce((s, [, n]) => s + n, 0);
    return `<div class="card big" style="margin-bottom:16px"><h3 style="margin-top:0">Mes erreurs qui reviennent</h3>
      <p class="note" style="margin-top:0">Repérées automatiquement en corrigeant tes réponses (${tot} erreur${tot > 1 ? 's' : ''} analysée${tot > 1 ? 's' : ''}).</p>
      ${L.slice(0, 6).map(([t, n]) => `<div class="diag-l"><div class="row"><b style="flex:1">${esc(TYPES[t][0])}</b><span class="tag">${n}</span></div>
        <div class="bar"><i style="width:${Math.round((100 * n) / L[0][1])}%"></i></div><div class="note">${esc(TYPES[t][1])}</div></div>`).join('')}
      <button class="btn small ghost" id="diag-raz" style="margin-top:8px">Remettre à zéro</button></div>`;
  }
  const brancherBilan = (el, refaire) => { const b = el.querySelector('#diag-raz'); if (b) b.onclick = () => { S.d.diags = {}; S.save(); refaire(); }; };

  return { ajouter, diagnostic, etapes, indices, similaire, exempleCorrige, bilanErreurs, brancherBilan, methode, chapDe };
})();
