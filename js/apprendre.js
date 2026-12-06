/* APPRENDRE : carnet d'erreurs, notes personnelles, défi du jour, formulaires, méthodes, calculatrice */
(() => {
  const { $, $$, esc, fr } = U; const S = REV.Store;
  const icon = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;

  /* ===== CARNET D'ERREURS ===== */
  REV.Erreurs = {
    ajouter(q) {
      if (!q || !q.q) return; const L = S.d.erreurs;
      const id = 'e' + Math.abs([...q.q].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)).toString(36);
      if (L.some((x) => x.id === id)) return;
      const { cle, origine, type, choix, bonne, a, tol, unite, sol, gid } = q;
      L.unshift({ id, date: U.today(), reussites: 0, q: { q: q.q, cle, origine, type, choix, bonne, a, tol, unite, sol, gid } });
      if (L.length > 300) L.length = 300; S.save();
    },
    reussie(id) {
      const e = S.d.erreurs.find((x) => x.id === id); if (!e) return;
      e.reussites++; if (e.reussites >= 2) { S.d.erreurs.splice(S.d.erreurs.indexOf(e), 1); S.d.erreursCorrigees = (S.d.erreursCorrigees || 0) + 1; } S.save();
    },
  };
  const matiereDe = (cle) => { const t = cle && REV.trouverChap(String(cle).split('#')[0]); return t ? t.m : null; };
  function ecranErreurs(main) {
    const L = S.d.erreurs; const parMat = {};
    L.forEach((e) => { const m = matiereDe(e.q.cle) || 'autre'; (parMat[m] ||= []).push(e); });
    main.innerHTML = `<div class="page-head"><h1>Carnet d'erreurs</h1><p class="sub" style="margin:0">Chaque question ratée est notée ici. Quand tu la réussis deux fois, elle sort du carnet. Refaire ses erreurs est l'une des façons les plus efficaces de progresser.</p></div>
      ${REV.Explique ? REV.Explique.bilanErreurs() : ''}
      ${L.length ? `<div class="row" style="margin-bottom:16px"><button class="btn" data-go="">${icon('refresh')}Refaire 10 erreurs</button>${Object.keys(parMat).map((m) => `<button class="btn sec small" data-go="${m}">${esc(m === 'autre' ? 'Exercices' : nomMat(m))} (${parMat[m].length})</button>`).join('')}</div>
        <div id="zone"></div>
        <table><tr><th>Question</th><th>Matière</th><th>Ratée le</th><th></th></tr>${L.slice(0, 80).map((e, i) => `<tr><td>${esc(e.q.q.split('\n')[0].slice(0, 110))}</td><td class="note">${esc(matiereDe(e.q.cle) ? nomMat(matiereDe(e.q.cle)) : (e.q.origine || ''))}</td><td class="note">${e.date}</td><td><button class="btn small sec" data-del="${i}" aria-label="Retirer">${icon('x')}</button></td></tr>`).join('')}</table>`
        : '<div class="card"><p style="margin:0">Le carnet est vide. Les questions que tu rates en exercice ou en contrôle apparaîtront ici.</p></div>'}`;
    $$('[data-go]', main).forEach((b) => (b.onclick = () => {
      const pool = (b.dataset.go ? parMat[b.dataset.go] : L).slice(0, 10).map((e) => ({ ...e.q, erreurId: e.id }));
      REV.Quiz.lancer($('#zone', main), { titre: 'Refaire mes erreurs', sections: [{ pts: 20, questions: U.shuffle(pool) }], mode: 'entrainement' });
      $('#zone', main).scrollIntoView({ behavior: 'smooth' });
    }));
    $$('[data-del]', main).forEach((b) => (b.onclick = () => { L.splice(+b.dataset.del, 1); S.save(); ecranErreurs(main); }));
    if (REV.Explique) REV.Explique.brancherBilan(main, () => ecranErreurs(main));
  }

  /* ===== NOTES PERSONNELLES ===== */
  REV.Notes = {
    bloc(chapId) {
      return `<div class="card big notes-zone noprint" style="margin-top:16px"><div class="row"><h3 style="margin:0;flex:1">${icon('note')} Mes notes sur ce chapitre</h3><span class="note" id="note-etat"></span></div>
        <textarea id="note-txt" placeholder="Écris ici avec tes mots : ce que tu as compris, tes exemples, tes questions pour le prof…">${esc(S.d.notes[chapId] || '')}</textarea></div>`;
    },
    brancher(chapId) {
      const t = $('#note-txt'); if (!t) return; let tm;
      t.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { if (t.value.trim()) S.d.notes[chapId] = t.value; else delete S.d.notes[chapId]; S.save(); $('#note-etat').textContent = 'Enregistré'; }, 500); };
    },
  };
  function ecranNotes(main) {
    const ids = Object.keys(S.d.notes);
    main.innerHTML = `<div class="page-head"><h1>Mes notes</h1><p class="sub" style="margin:0">Les notes que tu prends dans chaque chapitre. Reformuler avec ses mots aide à retenir.</p></div>
      ${ids.length ? `<div class="row" style="margin-bottom:14px"><button class="btn sec" id="n-dl">${icon('download')}Tout exporter (.txt)</button></div>
      ${ids.map((id) => { const t = REV.trouverChap(id); return t ? `<div class="card" style="margin-bottom:12px"><div class="row"><b style="flex:1"><a href="#chap/${id}">${esc(t.c.t)}</a></b><span class="note">${esc(nomMat(t.m))}</span></div><p style="white-space:pre-wrap;margin:8px 0 0">${esc(S.d.notes[id])}</p></div>` : ''; }).join('')}`
      : '<div class="card"><p style="margin:0">Aucune note pour l\'instant. Ouvre un chapitre : un cahier de notes se trouve en bas de la page.</p></div>'}`;
    const dl = $('#n-dl', main); if (dl) dl.onclick = () => U.download('mes-notes-revisio.txt', ids.map((id) => { const t = REV.trouverChap(id); return t ? `${t.c.t} (${nomMat(t.m)})\n${'-'.repeat(30)}\n${S.d.notes[id]}` : ''; }).join('\n\n'));
  }

  /* ===== DÉFI DU JOUR ===== */
  function ecranDefi(main) {
    const t = U.today(); const fait = S.d.defis[t];
    const serie = (() => { let n = 0; for (let d = t; S.d.defis[d] !== undefined; d = U.ajouterJours(d, -1)) n++; return n; })();
    main.innerHTML = `<div class="page-head"><h1>Défi du jour</h1><p class="sub" style="margin:0">Dix questions mélangées, choisies parmi tes points faibles, tes flashcards et ton carnet d'erreurs. Cinq minutes par jour suffisent pour garder le rythme.</p></div>
      <div class="grid" style="margin-bottom:18px"><div class="card stat"><span class="overline">Aujourd'hui</span><div class="val">${fait !== undefined ? fr(fait, 1) + '/20' : 'à faire'}</div></div>
      <div class="card stat"><span class="overline">Défis d'affilée</span><div class="val">${serie}</div></div></div>
      <button class="btn" id="d-go">${icon('play')}${fait !== undefined ? 'Refaire un défi' : 'Commencer'}</button><div id="zone" style="margin-top:16px"></div>`;
    $('#d-go', main).onclick = () => {
      const qs = [];
      const pr = REV.Outils.priorites().slice(0, 8);
      for (const it of U.sample(pr, 4)) { const q = REV.Quiz.chapitre(it.c, 1)[0]; if (q) qs.push(q); }
      const avecNotions = pr.filter((it) => (it.c.n || []).length >= 4);
      for (const it of U.sample(avecNotions, 3)) { const q = REV.qcmNotions(it.c, 1)[0]; if (q) qs.push(q); }
      for (const e of U.sample(S.d.erreurs, 3)) qs.push({ ...e.q, erreurId: e.id });
      while (qs.length < 10 && pr.length) { const q = REV.Quiz.chapitre(U.pick(pr).c, 1)[0]; if (q) qs.push(q); else break; }
      if (!qs.length) return U.toast('Choisis d\'abord ton niveau dans Réglages');
      REV.Quiz.lancer($('#zone', main), { titre: 'Défi du ' + new Date().toLocaleDateString('fr-FR'), sections: [{ pts: 20, questions: U.shuffle(qs).slice(0, 10) }], mode: 'controle', duree: 8 * 60,
        onFin: (r) => { if (!r.maj && S.d.defis[t] === undefined) S.gagnerXp(20); S.d.defis[t] = r.note; S.save(); } });
    };
  }

  /* ===== FORMULAIRES ===== */
  function ecranFormulaires(main) {
    const noms = Object.keys(REV.formulaires);
    main.innerHTML = `<div class="page-head"><h1>Formulaires</h1><p class="sub" style="margin:0">Les formules à connaître par cœur, regroupées. Imprime-les ou recopie-les : les écrire à la main aide à les retenir.</p></div>
      <div class="row noprint" style="margin-bottom:14px"><button class="btn sec" onclick="window.print()">${icon('print')}Imprimer</button></div>
      ${noms.map((n) => `<div class="card formulaire" style="margin-bottom:16px"><h2 style="margin-top:0">${esc(n)}</h2><table>${REV.formulaires[n].map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table></div>`).join('')}`;
  }

  /* ===== BIEN APPRENDRE ===== */
  const METHODES = [
    ['Se tester plutôt que relire', 'Relire donne l\'impression de savoir. Se poser des questions (flashcards, exercices, défi du jour) oblige le cerveau à retrouver l\'information : c\'est ce qui la fixe. Ferme ton cours et essaie de réciter.'],
    ['Espacer les révisions', 'Revoir une notion le lendemain, puis quelques jours après, puis une semaine plus tard est bien plus efficace que tout réviser la veille. Les flashcards de Révisio programment ces rappels pour toi.'],
    ['Mélanger les sujets', 'Alterner plusieurs types d\'exercices dans une même séance (dérivées, suites, probabilités…) apprend à reconnaître quelle méthode utiliser, comme le jour de l\'examen.'],
    ['Expliquer avec ses mots', 'Si tu sais expliquer une notion simplement à quelqu\'un d\'autre, tu l\'as comprise. Sinon, tu sais exactement ce qui te manque. Essaie « Je t\'explique à mon tour » dans le cours particulier.'],
    ['Travailler ses erreurs', 'Une erreur comprise vaut mieux que dix exercices réussis. Le carnet d\'erreurs garde chaque question ratée jusqu\'à ce que tu la réussisses deux fois.'],
    ['Des séances courtes et concentrées', '25 à 45 minutes sans téléphone, puis une vraie pause. Le minuteur Pomodoro est là pour ça.'],
    ['Dormir', 'Le sommeil consolide ce qui a été appris dans la journée. Une nuit blanche avant un examen fait perdre plus qu\'elle ne rapporte.'],
    ['Faire des fiches… à la main', 'Une bonne fiche tient sur une page : définitions, formules, un exemple type, les pièges. L\'écrire est déjà une révision.'],
    ['S\'entraîner en conditions réelles', 'Avant un examen, fais au moins un sujet complet chronométré, sans aide, sur papier (ou sur la feuille à carreaux). C\'est le meilleur moyen de gérer son temps le jour J.'],
  ];
  function ecranMethode(main) {
    main.innerHTML = `<div class="page-head"><h1>Bien apprendre</h1><p class="sub" style="margin:0">Quelques principes simples, confirmés par la recherche en sciences cognitives, pour retenir plus en travaillant moins longtemps.</p></div>
      <div class="methode">${METHODES.map(([t, d], i) => `<div class="card" style="margin-bottom:12px"><h3 style="margin:0 0 4px">${i + 1}. ${esc(t)}</h3><p style="margin:0">${esc(d)}</p></div>`).join('')}</div>`;
  }

  /* ===== CALCULATRICE (évaluation sûre, sans eval) ===== */
  function calculer(expr) {
    const s = expr.replace(/\s+/g, '').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/−/g, '-').replace(/√/g, 'sqrt');
    let i = 0; const peek = () => s[i];
    const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, exp: Math.exp, abs: Math.abs };
    const nombre = () => { const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i); if (!m) throw new Error('Expression invalide'); i += m[0].length; return parseFloat(m[0]); };
    const facteur = () => {
      if (peek() === '-') { i++; return -facteur(); } if (peek() === '+') { i++; return facteur(); }
      let v;
      if (peek() === '(') { i++; v = somme(); if (s[i++] !== ')') throw new Error('Parenthèse manquante'); }
      else { const m = s.slice(i).match(/^[a-z]+/i);
        if (m) { const n = m[0].toLowerCase(); i += m[0].length;
          if (n === 'pi') v = Math.PI; else if (n === 'e') v = Math.E;
          else if (FN[n]) { if (s[i++] !== '(') throw new Error('Parenthèse attendue après ' + n); const x = somme(); if (s[i++] !== ')') throw new Error('Parenthèse manquante'); v = FN[n](x); }
          else throw new Error('Fonction inconnue : ' + n);
        } else v = nombre(); }
      if (peek() === '!') { i++; let f = 1; for (let k = 2; k <= v; k++) f *= k; v = f; }
      if (peek() === '^') { i++; v = Math.pow(v, facteur()); }
      return v;
    };
    const produit = () => { let v = facteur(); while (peek() === '*' || peek() === '/' || (peek() && /[a-z(]/i.test(peek()))) { const o = /[a-z(]/i.test(peek()) ? '*' : s[i++]; const w = facteur(); v = o === '*' ? v * w : v / w; } return v; };
    const somme = () => { let v = produit(); while (peek() === '+' || peek() === '-') { const o = s[i++]; const w = produit(); v = o === '+' ? v + w : v - w; } return v; };
    const r = somme(); if (i < s.length) throw new Error('Expression invalide'); return r;
  }
  REV.calculer = calculer;
  function ouvrirCalc() {
    const c = $('#calc'); if (!c.hidden) { c.hidden = true; return; }
    const touches = ['7', '8', '9', '/', '(', '4', '5', '6', '*', ')', '1', '2', '3', '-', '^', '0', ',', 'π', '+', '√(', 'sin(', 'cos(', 'ln(', 'exp(', 'C'];
    c.innerHTML = `<div class="row" style="margin-bottom:6px"><b style="flex:1">Calculatrice</b><span class="note">angles en radians</span><button class="btn small sec" id="calc-x" aria-label="Fermer">${icon('x')}</button></div>
      <input id="calc-in" placeholder="ex : 2^10, sqrt(2), ln(3)/0,5" autocomplete="off"><div class="res" id="calc-res"></div>
      <div class="keys">${touches.map((t) => `<button data-k="${t}">${t === '*' ? '×' : t === '/' ? '÷' : t}</button>`).join('')}<button class="eq" data-k="=" style="grid-column:span 5">=</button></div>`;
    c.hidden = false; const inp = $('#calc-in'), res = $('#calc-res'); inp.focus();
    const go = () => { try { const v = calculer(inp.value); res.textContent = Number.isFinite(v) ? fr(v, 10) : 'Erreur'; } catch (e) { res.textContent = e.message; } };
    inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
    $$('[data-k]', c).forEach((b) => (b.onclick = () => { const k = b.dataset.k; if (k === '=') go(); else if (k === 'C') { inp.value = ''; res.textContent = ''; } else inp.value += k; inp.focus(); }));
    $('#calc-x').onclick = () => (c.hidden = true);
  }
  $('#calc-btn').onclick = ouvrirCalc;


  /* ===== SUJETS RÉELS DU BAC (philo, SES, SVT, français) : données dans js/data/sujets_bac.js ===== */
  const CONSEILS = {
    'Dissertation|philo': { duree: 45, plan: 'Accroche…\nDéfinitions…\nProblématique…\nI. …\nII. …\nIII. …', etapes: ['Définis chaque mot important du sujet et repère ce que la question présuppose.', 'Formule le problème : pourquoi deux réponses opposées sont-elles défendables ?', 'Construis un plan en 2 ou 3 parties qui progresse, avec un argument, un exemple et une référence par sous-partie.'] },
    'Explication de texte|philo': { duree: 45, plan: 'Thèse du texte…\nProblème…\nMouvements du texte (lignes)…\n1. …\n2. …\n3. …\nIntérêt philosophique…', etapes: ['Lis le texte trois fois et formule sa thèse en une phrase.', 'Découpe-le en mouvements (avec les numéros de lignes) et dis ce que fait chacun.', 'Explique chaque idée avec des exemples et confronte-la à un autre auteur.'] },
    'Dissertation|ses': { duree: 60, plan: 'Accroche et définitions…\nProblématique…\nI. … (documents mobilisés : …)\nII. …\nConclusion…', etapes: ['Définis les notions du sujet avec le vocabulaire du programme.', 'Repère dans chaque document une ou deux informations chiffrées utiles.', 'Construis 2 ou 3 parties ; chaque paragraphe suit le schéma : idée, explication, illustration (document ou connaissance).'] },
    'Épreuve composée, partie 3|ses': { duree: 40, plan: 'Introduction (définitions, annonce)…\nParagraphe 1 : idée / explication / document…\nParagraphe 2 : …\nParagraphe 3 : …\nConclusion…', etapes: ['Définis les termes de la consigne.', 'Trouve 2 ou 3 idées, une par paragraphe.', 'Chaque paragraphe : affirmation, explication (mécanisme), illustration chiffrée tirée d\'un document.'] },
    'Exercice 1 (texte argumenté)|svt': { duree: 40, plan: 'Introduction (problème posé)…\nI. … (expérience / observation)…\nII. …\nSchéma bilan…\nConclusion…', etapes: ['Reformule la question en problème scientifique.', 'Liste les connaissances du cours à mobiliser, avec une expérience ou un exemple pour chacune.', 'Rédige un texte structuré et termine par un schéma bilan.'] },
    'Exercice 2 (raisonnement sur documents)|svt': { duree: 50, plan: 'Problème…\nDoc 1 : je vois… or je sais… donc…\nDoc 2 : …\nSynthèse…', etapes: ['Pour chaque document : « je vois que… or je sais que… donc… ».', 'Relie les déductions entre elles pour répondre au problème.', 'Fais une synthèse courte, éventuellement un schéma.'] },
    'Commentaire|francais': { duree: 60, plan: 'Accroche, présentation (auteur, œuvre, contexte)…\nProjet de lecture…\nI. … (procédés + citations)\nII. …\nConclusion…', etapes: ['Situe le texte dans l\'objet d\'étude et trouve un projet de lecture.', 'Repère les procédés (énonciation, images, rythme, registres) et ce qu\'ils produisent.', 'Construis 2 ou 3 axes avec citations analysées, pas paraphrasées.'] },
    'Dissertation|francais': { duree: 60, plan: 'Accroche…\nAnalyse du sujet et de la citation…\nProblématique…\nI. … (exemples précis de l\'œuvre)\nII. …\nIII. …\nConclusion…', etapes: ['Analyse les mots-clés et la citation éventuelle : que présuppose le sujet ?', 'Cherche dans l\'œuvre et le parcours des exemples précis (scènes, vers, passages).', 'Plan dialectique ou thématique ; chaque sous-partie s\'appuie sur un exemple analysé.'] },
  };
  function ecranSujets(main, filtre) {
    const D = REV.sujetsBac; const m = filtre && D.matieres[filtre] ? filtre : (main._m || 'philo'); main._m = m;
    const liste = D.liste.filter((x) => x.m === m);
    const annees = [...new Set(liste.map((x) => x.annee))].sort((a, b) => b - a);
    main.innerHTML = `<div class="page-head"><h1>Sujets du bac</h1><p class="sub" style="margin:0">De vrais sujets tombés au bac général, recopiés depuis les PDF officiels du ministère. Choisis-en un et prépare-le comme le jour J.</p></div>
      <div class="tabs" id="sj-tabs">${Object.entries(D.matieres).map(([k, v]) => `<button data-m="${k}" class="${k === m ? 'on' : ''}">${v} <span class="note">${D.liste.filter((x) => x.m === k).length}</span></button>`).join('')}</div>
      ${annees.map((a) => `<h2>${a}</h2><div class="grid wide">${liste.map((x, i) => x.annee === a ? `<div class="card click" data-s="${i}"><span class="tag">${esc(x.centre)} · ${esc(x.type)}</span>${x.oeuvre ? `<p class="note" style="margin:6px 0 0">${esc(x.oeuvre)}</p>` : ''}<h3 style="margin:8px 0 0;font-family:var(--serif);font-size:1.05rem">${esc(x.q)}</h3></div>` : '').join('')}</div>`).join('')}
      <p class="note">Source : <a href="${D.source}" target="_blank" rel="noopener">annales officielles sur éduscol</a> (codes ${esc([...new Set(liste.map((x) => x.code).filter(Boolean))].slice(0, 3).join(', '))}…). ${liste.some((x) => x.presse) ? 'Les sujets sans code ont été relevés dans la presse.' : ''}</p><div id="zone"></div>`;
    $$('#sj-tabs button', main).forEach((b) => (b.onclick = () => ecranSujets(main, b.dataset.m)));
    $$('[data-s]', main).forEach((c) => (c.onclick = () => entrainer($('#zone', main), liste[+c.dataset.s])));
  }
  function entrainer(z, x) {
    const D = REV.sujetsBac;
    const n = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const chs = REV.chapitres(x.m, D.niveau[x.m]);
    const titres = [...new Set((D.liens[x.m] || []).filter(([re]) => new RegExp(n(re)).test(n(x.q))).map(([, t]) => t))];
    const methode = chs.find((c) => c.t.startsWith('Méthode') && (x.m !== 'francais' || c.t.includes(x.type === 'Commentaire' ? 'commentaire' : 'dissertation')));
    const liens = titres.map((t) => chs.find((c) => c.t.startsWith(t))).concat(methode ? [methode] : []).filter((c, i, a) => c && a.indexOf(c) === i);
    const C = CONSEILS[x.type + '|' + x.m] || CONSEILS['Dissertation|philo'];
    z.innerHTML = `<div class="card big" style="margin-top:18px"><span class="tag">${x.annee} · ${esc(x.centre)} · ${esc(x.type)}</span>
      ${x.objet ? `<p class="note" style="margin:6px 0 0">Objet d'étude : ${esc(x.objet)}${x.parcours ? ' · Parcours : ' + esc(x.parcours) : ''}</p>` : ''}
      <h2 style="margin:8px 0;font-family:var(--serif)">${esc(x.q)}</h2>
      <ol class="note">${C.etapes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol>
      ${liens.length ? `<p>À relire : ${liens.map((c) => `<a href="#chap/${c.id}">${esc(c.t)}</a>`).join(' · ')}</p>` : ''}
      ${x.code ? `<p class="note">Le sujet complet (avec ${(x.m === 'philo' && x.texte) || x.type === 'Commentaire' ? 'le texte' : x.m === 'francais' ? 'les consignes' : 'les documents'}) est dans le PDF officiel ${esc(x.code)} sur <a href="${D.source}" target="_blank" rel="noopener">éduscol</a>.</p>` : ''}
      <label class="note">Ta préparation</label><textarea id="sj-txt" style="min-height:220px" placeholder="${esc(C.plan).replace(/\n/g, '&#10;')}"></textarea>
      <div class="row" style="margin-top:8px"><button class="btn sec" id="sj-chrono">Lancer ${C.duree} min de préparation</button>${REV.IA.dispo() ? '<button class="btn" id="sj-ia">Faire corriger ma préparation</button>' : '<a class="note" href="#ia">Ajoute une clé IA pour faire corriger ta préparation</a>'}<span class="timer" id="sj-t" hidden></span></div><div id="sj-res"></div></div>`;
    const cle = 'sujet:' + x.q; try { $('#sj-txt', z).value = localStorage.getItem(U.cle(cle)) || ''; } catch { /* rien */ }
    $('#sj-txt', z).oninput = (e) => { try { localStorage.setItem(U.cle(cle), e.target.value); } catch { /* rien */ } };
    $('#sj-chrono', z).onclick = () => { let r = C.duree * 60; const t = $('#sj-t', z); t.hidden = false; clearInterval(z._t); z._t = setInterval(() => { r--; if (!document.body.contains(t)) return clearInterval(z._t); t.textContent = U.fmtTime(Math.max(0, r)); if (r <= 0) { clearInterval(z._t); U.toast(`${C.duree} minutes : le temps de préparation est écoulé.`); } }, 1000); };
    if ($('#sj-ia', z)) $('#sj-ia', z).onclick = async () => {
      const r = $('#sj-res', z); r.innerHTML = '<p class="note">Correction en cours…</p>';
      try { const t = await REV.IA.corriger({ matiere: D.matieres[x.m], niveau: D.niveau[x.m] === '1re' ? 'Première' : 'Terminale', consigne: `${x.type} : ${x.q}${x.oeuvre ? ' (œuvre : ' + x.oeuvre + ')' : ''} — évalue la préparation (problématique, plan, arguments, exemples) selon les attentes du bac`, copie: $('#sj-txt', z).value });
        r.innerHTML = `<div class="feedback md">${U.md(t)}</div>`; } catch (e) { r.innerHTML = `<div class="notice">Erreur : ${esc(e.message)}</div>`; }
    };
    z.scrollIntoView({ behavior: 'smooth' });
  }

  REV.Apprendre = { ecranSujets, ecranErreurs, ecranNotes, ecranDefi, ecranFormulaires, ecranMethode, ouvrirCalc };
})();
