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
      const { cle, origine, type, choix, bonne, a, tol, unite, sol } = q;
      L.unshift({ id, date: U.today(), reussites: 0, q: { q: q.q, cle, origine, type, choix, bonne, a, tol, unite, sol } });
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


  /* ===== SUJETS DE PHILOSOPHIE TOMBÉS AU BAC (énoncés vérifiés dans la presse et sur des sites de révision) ===== */
  const SUJETS_PHILO = [
    { annee: 2026, session: 'Métropole, voie générale', sujets: ['Avons-nous la maîtrise de nos paroles ?', 'Peut-on être heureux quand les autres ne le sont pas ?'], texte: 'Nietzsche, Humain, trop humain (1878)' },
    { annee: 2026, session: 'Métropole, voie technologique', sujets: ['Débattre, est-ce chercher la vérité ?', 'La technique peut-elle être mauvaise ?'], texte: 'Paul Ricœur, Le Juste (1995)' },
    { annee: 2025, session: 'Voie générale (liste publiée par le SNES)', sujets: ['Notre avenir dépend-il de la technique ?', 'La vérité est-elle toujours convaincante ?'], texte: null },
    { annee: 2024, session: 'Métropole, voie générale', sujets: ['La science peut-elle satisfaire notre besoin de vérité ?'], texte: 'Simone Weil, La Condition ouvrière (1943)' },
    { annee: 2023, session: 'Métropole, voie générale', sujets: ['Le bonheur est-il affaire de raison ?'], texte: null },
    { annee: 2022, session: 'Métropole, voie générale', sujets: ['Les pratiques artistiques transforment-elles le monde ?'], texte: null },
    { annee: 2022, session: 'Voie technologique', sujets: ['La liberté consiste-t-elle à n\'obéir à personne ?', 'Est-il juste de défendre ses droits par tous les moyens ?'], texte: null },
  ];
  /* notions du programme reconnues dans l'énoncé → chapitre de philo à relire */
  const NOTIONS_PHILO = [['bonheur|heureux', 'Le bonheur'], ['liberté|libre|obéir', 'La liberté'], ['vérité|convaincant|science', 'La vérité'], ['conscience|paroles|langage|débattre', 'Le langage'],
    ['technique|avenir', 'L\'art, la technique'], ['art|artistique', 'L\'art, la technique'], ['juste|droits|justice|état', 'L\'État, la justice'], ['raison', 'La vérité, la raison']];
  function ecranSujets(main) {
    const tous = SUJETS_PHILO.flatMap((x) => x.sujets.map((q) => ({ ...x, q })));
    main.innerHTML = `<div class="page-head"><h1>Sujets de philosophie</h1><p class="sub" style="margin:0">De vrais sujets de dissertation tombés au bac. Choisis-en un, prépare-le comme le jour J (problématique, plan, exemples), puis compare avec la méthode ou fais corriger ton plan.</p></div>
      <div class="grid wide">${tous.map((x, i) => `<div class="card click" data-s="${i}"><span class="tag">${x.annee} · ${esc(x.session)}</span><h3 style="margin:8px 0 0;font-family:var(--serif)">${esc(x.q)}</h3></div>`).join('')}</div>
      <h2>Textes à expliquer</h2><ul>${SUJETS_PHILO.filter((x) => x.texte).map((x) => `<li>${x.annee}, ${esc(x.session)} : ${esc(x.texte)}</li>`).join('')}</ul>
      <p class="note">Sources : sujets relevés dans la presse et les sites de révision (L'Étudiant, Digischool, SNES). Les sujets officiels complets sont publiés par le ministère sur eduscol.education.fr.</p><div id="zone"></div>`;
    $$('[data-s]', main).forEach((c) => (c.onclick = () => entrainer($('#zone', main), tous[+c.dataset.s])));
  }
  function entrainer(z, x) {
    const n = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const liens = [...new Set(NOTIONS_PHILO.filter(([re]) => new RegExp(n(re)).test(n(x.q))).map(([, t]) => t))];
    const chs = REV.chapitres('philo', 'tle'); const methode = chs.find((c) => c.t.startsWith('Méthode'));
    z.innerHTML = `<div class="card big" style="margin-top:18px"><span class="tag">${x.annee} · ${esc(x.session)}</span><h2 style="margin:8px 0">${esc(x.q)}</h2>
      <ol class="note"><li>Définis chaque mot important du sujet et repère ce que la question présuppose.</li><li>Formule le problème : pourquoi deux réponses opposées sont-elles défendables ?</li><li>Construis un plan en 2 ou 3 parties qui progresse, avec un argument, un exemple et une référence par sous-partie.</li></ol>
      ${liens.length ? `<p>Chapitres à relire : ${liens.map((t) => { const c = chs.find((y) => y.t.startsWith(t)); return c ? `<a href="#chap/${c.id}">${esc(c.t)}</a>` : ''; }).filter(Boolean).join(' · ')}${methode ? ` · <a href="#chap/${methode.id}">Méthode de la dissertation</a>` : ''}</p>` : ''}
      <label class="note">Ton introduction et ton plan</label><textarea id="sj-txt" style="min-height:220px" placeholder="Accroche…&#10;Définitions…&#10;Problématique…&#10;I. …&#10;II. …&#10;III. …"></textarea>
      <div class="row" style="margin-top:8px"><button class="btn sec" id="sj-chrono">Lancer 45 min de préparation</button>${REV.IA.dispo() ? '<button class="btn" id="sj-ia">Faire corriger mon plan</button>' : '<a class="note" href="#ia">Ajoute une clé IA pour faire corriger ton plan</a>'}<span class="timer" id="sj-t" hidden></span></div><div id="sj-res"></div></div>`;
    const cle = 'sujet:' + x.q; try { $('#sj-txt', z).value = localStorage.getItem(U.cle(cle)) || ''; } catch { /* rien */ }
    $('#sj-txt', z).oninput = (e) => { try { localStorage.setItem(U.cle(cle), e.target.value); } catch { /* rien */ } };
    $('#sj-chrono', z).onclick = () => { let r = 45 * 60; const t = $('#sj-t', z); t.hidden = false; clearInterval(z._t); z._t = setInterval(() => { r--; if (!document.body.contains(t)) return clearInterval(z._t); t.textContent = U.fmtTime(Math.max(0, r)); if (r <= 0) { clearInterval(z._t); U.toast('45 minutes : le temps de préparation est écoulé.'); } }, 1000); };
    if ($('#sj-ia', z)) $('#sj-ia', z).onclick = async () => {
      const r = $('#sj-res', z); r.innerHTML = '<p class="note">Correction en cours…</p>';
      try { const t = await REV.IA.corriger({ matiere: 'Philosophie', niveau: 'Terminale', consigne: `Dissertation : ${x.q} (évalue l'introduction et le plan : problématique, progression, arguments, exemples)`, copie: $('#sj-txt', z).value });
        r.innerHTML = `<div class="feedback md">${U.md(t)}</div>`; } catch (e) { r.innerHTML = `<div class="notice">Erreur : ${esc(e.message)}</div>`; }
    };
    z.scrollIntoView({ behavior: 'smooth' });
  }

  REV.Apprendre = { ecranSujets, ecranErreurs, ecranNotes, ecranDefi, ecranFormulaires, ecranMethode, ouvrirCalc };
})();
