/* INTERFACE : routeur + écrans */
(() => {
  const { $, $$, esc, fr } = U; const S = REV.Store;
  const main = $('#main');
  const nomNiv = (id) => (REV.niveaux.find((n) => n.id === id) || { nom: id }).nom;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const icMat = (m) => REV.mono(m);
  const go = (r) => { location.hash = r; };
  const barre = (p) => `<div class="bar"><i style="width:${p ?? 0}%"></i></div>`;
  const pill = (p) => p === null ? '<span class="tag">jamais fait</span>' : `<span class="tag ${p >= 75 ? 'ok' : p >= 50 ? 'warn' : 'ko'}">${p} %</span>`;
  /* niveaux à afficher pour une matière : le niveau courant puis les niveaux précédents (révisions des bases) */
  const niveauxPour = (m, niv) => {
    const ordre = REV.ORDRE_NIV; const b = REV.base(niv);
    const dispo = Object.keys(REV.data[m] || {});
    const l = [b, ...ordre.slice(0, ordre.indexOf(b)).reverse()].filter((n) => dispo.includes(n));
    return l.length ? l : dispo.slice(0, 1);
  };
  const appliquerTheme = () => { const t = S.d.reglages.theme; if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t); };

  /* ---------- PROFIL / ONBOARDING ---------- */
  function ecranProfil(edition) {
    const p = S.d.profil || { niveau: '', specialites: [], options: [], domaines: [], lvb: 'espagnol', facultatives: [] };
    let etat = JSON.parse(JSON.stringify(p)); etat.lvb ||= 'espagnol'; etat.facultatives ||= []; etat.specialites ||= []; etat.options ||= []; etat.domaines ||= [];
    let recherche = '';
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const rendu = () => {
      const niv = etat.niveau; const N = REV.niv(niv) || {}; const sup = REV.estSup(niv);
      const ch = niv === '1re' || niv === 'tle' ? REV.choix[niv] : null;
      const FL = N.fil ? REV.filieres[N.fil] : null;
      const supLike = sup || ['bts1', 'bts2', 'but1', 'but2', 'but3', 'lpro', 'sante1', 'sante2', 'ecole1', 'ecole2', 'cpge', 'cpge2'].includes(niv);
      const cycles = [...new Set(REV.niveaux.map((n) => n.cycle))];
      const filtre = (f) => !recherche || norm(f.nom + ' ' + (f.groupe || '')).includes(norm(recherche));
      const groupes = FL ? [...new Set(FL.liste.map((f) => f.groupe || ''))] : [];
      main.innerHTML = `
        <h1>${edition ? 'Mon profil' : 'Relya'}</h1>
        <p class="sub">${edition ? 'Modifie ton niveau, ta filière et tes matières.' : 'Indique ton niveau, ta filière et tes matières. Tu pourras tout changer plus tard dans les réglages.'}</p>
        <h2>Ton niveau</h2>
        ${cycles.map((cy) => `<h3 class="cycle-t">${esc(cy)}</h3><div class="chk-grid">${REV.niveaux.filter((n) => n.cycle === cy).map((n) => `<label class="chk"><input type="radio" name="niv" value="${n.id}" ${niv === n.id ? 'checked' : ''}>${esc(n.nom)}</label>`).join('')}</div>`).join('')}
        ${ch ? `<h2>${esc(ch.label)}</h2>
          <div class="chk-grid">${ch.liste.map((m) => `<label class="chk"><input type="checkbox" class="spe" value="${m}" ${etat.specialites.includes(m) ? 'checked' : ''}>${icMat(m)} ${esc(nomMat(m))}</label>`).join('')}</div>
          <p class="note">Sélection : <b id="nb-spe">${etat.specialites.length}</b>/${ch.n}</p>
          ${ch.options ? `<h3>${esc(ch.options.label)}</h3><div class="chk-grid">${ch.options.liste.map((m) => `<label class="chk"><input type="checkbox" class="opt" value="${m}" ${etat.options.includes(m) ? 'checked' : ''}>${icMat(m)} ${esc(nomMat(m))}</label>`).join('')}</div>` : ''}` : ''}
        ${FL ? `<h2>${esc(FL.label)}</h2>
          <input id="fil-q" type="search" placeholder="Rechercher (ex : SIO, MCO, GEA, infirmier…)" value="${esc(recherche)}" style="max-width:420px;margin-bottom:10px" autocomplete="off">
          <div id="fil-liste">${groupes.map((g) => { const l = FL.liste.filter((f) => (f.groupe || '') === g && filtre(f)); return l.length ? `${g ? `<h3 class="cycle-t">${esc(g)}</h3>` : ''}<div class="chk-grid">${l.map((f) => `<label class="chk"><input type="radio" name="fil" value="${f.id}" ${etat.filiere === f.id ? 'checked' : ''}>${esc(f.nom)}</label>`).join('')}</div>` : ''; }).join('') || '<p class="note">Aucune formation ne correspond : choisis « Autre » ou un domaine ci-dessous.</p>'}</div>
          ${etat.filiere && REV.filiere(etat) ? `<p class="note">Matières ajoutées : ${REV.filiere(etat).mats.filter((m) => REV.matieres[m]).map((m) => esc(nomMat(m))).join(', ')}</p>` : ''}` : ''}
        ${supLike ? `<h2>${sup ? 'Tes domaines d\'études' : 'Domaines à ajouter (facultatif)'}</h2>${sup ? '<p class="note">Choisis une mention ci-dessus ou au moins un domaine.</p>' : ''}
          <div class="chk-grid">${REV.choix.sup.liste.map((m) => `<label class="chk"><input type="checkbox" class="dom" value="${m}" ${etat.domaines.includes(m) ? 'checked' : ''}>${icMat(m)} ${esc(nomMat(m))}</label>`).join('')}</div>` : ''}
        ${REV.avecLvb(niv) ? `<h2>${esc(REV.choix.lvb.label)}</h2><div class="chk-grid">${REV.choix.lvb.liste.map((m) => `<label class="chk"><input type="radio" name="lvb" value="${m}" ${etat.lvb === m ? 'checked' : ''}>${icMat(m)} ${esc(nomMat(m))}</label>`).join('')}</div>
          <h3>${esc(REV.choix.facultatives.label)}</h3><div class="chk-grid">${REV.choix.facultatives.liste.map((m) => `<label class="chk"><input type="checkbox" class="fac" value="${m}" ${etat.facultatives.includes(m) ? 'checked' : ''}>${icMat(m)} ${esc(nomMat(m))}</label>`).join('')}</div>` : ''}
        <div class="row" style="margin-top:22px"><button class="btn" id="valider">Enregistrer</button>${edition ? '<button class="btn ghost" id="annuler">Annuler</button>' : ''}<span class="note" id="msg"></span></div>`;
      $$('input[name=niv]').forEach((r) => (r.onchange = () => {
        const ancien = REV.niv(etat.niveau) || {}; etat.niveau = r.value; const nv = REV.niv(r.value) || {};
        etat.specialites = etat.specialites.filter((m) => (REV.choix[r.value] || {}).liste?.includes(m));
        if (ancien.fil !== nv.fil) { etat.filiere = null; recherche = ''; }
        rendu();
      }));
      $$('.spe').forEach((c) => (c.onchange = () => {
        const arr = etat.specialites;
        if (c.checked) { if (ch.n && arr.length >= ch.n) { c.checked = false; U.toast(`${ch.n} spécialités maximum`); return; } arr.push(c.value); } else arr.splice(arr.indexOf(c.value), 1);
        const nb = $('#nb-spe'); if (nb) nb.textContent = arr.length;
      }));
      $$('.opt').forEach((c) => (c.onchange = () => { if (c.checked) etat.options.push(c.value); else etat.options.splice(etat.options.indexOf(c.value), 1); }));
      $$('.dom').forEach((c) => (c.onchange = () => { if (c.checked) etat.domaines.push(c.value); else etat.domaines.splice(etat.domaines.indexOf(c.value), 1); }));
      $$('input[name=fil]').forEach((r) => (r.onchange = () => { etat.filiere = r.value; rendu(); }));
      const fq = $('#fil-q'); if (fq) fq.oninput = () => { recherche = fq.value; const pos = fq.selectionStart; rendu(); const n = $('#fil-q'); n.focus(); n.setSelectionRange(pos, pos); };
      $$('input[name=lvb]').forEach((r) => (r.onchange = () => { etat.lvb = r.value; }));
      $$('.fac').forEach((c) => (c.onchange = () => { if (c.checked) etat.facultatives.push(c.value); else etat.facultatives.splice(etat.facultatives.indexOf(c.value), 1); }));
      if ($('#annuler')) $('#annuler').onclick = () => go('dashboard');
      $('#valider').onclick = () => {
        if (!etat.niveau || !REV.niv(etat.niveau)) return ($('#msg').textContent = 'Choisis un niveau.');
        if (ch && ch.n && etat.specialites.length !== ch.n) return ($('#msg').textContent = `Choisis exactement ${ch.n} spécialités.`);
        if (sup && !etat.filiere && !etat.domaines.length) return ($('#msg').textContent = 'Choisis une mention ou au moins un domaine.');
        if (FL && !sup && !etat.filiere && !['cpge', 'cpge2'].includes(etat.niveau)) return ($('#msg').textContent = 'Choisis ta filière dans la liste (ou « Autre »).');
        if (!FL) etat.filiere = null;
        if (etat.niveau !== 'tle') etat.options = [];
        if (!ch) etat.specialites = [];
        S.setProfil(etat); majProfilMini(); go(S.d.niveauFait ? 'dashboard' : 'niveau'); router();
      };
    };
    rendu();
  }
  function majProfilMini() {
    const p = S.d.profil; const el = $('#profil-mini');
    const lv = S.niveauXp(); el.innerHTML = p ? `<b>${esc(S.compte ? S.compte.nom : '')}</b>${esc(nomNiv(p.niveau))} · niveau ${lv.n}<br>${REV.filiere(p) ? esc(REV.filiere(p).nom.split(' — ')[0]) : [...(p.specialites || []), ...(p.domaines || [])].map((m) => esc(nomMat(m))).join(' · ') || 'Tronc commun'} · série de ${S.serie()} j` : '';
  }
  const carteChap = (m, c, extra = '') => { const x = S.maitrise(c.id); return `<div class="chap" data-c="${c.id}"><span class="ico">${icMat(m)}</span><div style="flex:1"><b>${esc(c.t)}</b><span class="note">${extra || esc(nomMat(m))}</span></div><div class="m noprint">${barre(x)}</div>${pill(x)}</div>`; };

  /* ---------- TABLEAU DE BORD ---------- */
  function ecranDashboard() {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p);
    const chaps = mats.flatMap((m) => REV.chapitres(m, p.niveau).map((c) => ({ m, c, x: S.maitrise(c.id) })));
    const faits = chaps.filter((c) => c.x !== null);
    const moy = faits.length ? Math.round(faits.reduce((a, b) => a + b.x, 0) / faits.length) : null;
    /* révisions conseillées (une matière par ligne d'abord) */
    const tri = REV.Outils.priorites(); const prio = []; const vues = new Set();
    for (const c of tri) if (prio.length < 4 && !vues.has(c.m)) { prio.push(c); vues.add(c.m); }
    const fc = REV.Outils.aReviser(); const pro = REV.Outils.prochainExamen();
    const exams = REV.examensDuProfil(p);
    const heure = new Date().getHours(); const salut = heure < 6 ? 'Bonne nuit' : heure < 18 ? 'Bonjour' : 'Bonsoir';
    const notes = S.d.historique.slice(0, 20).reverse().map((h) => h.note);
    const obj = S.d.reglages.objectif || 20; const fait = S.d.compteJour[U.today()] || 0; const defi = S.d.defis[U.today()];
    const dateLongue = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    main.innerHTML = `
      <div class="row page-head" style="align-items:flex-end"><div style="flex:1"><span class="overline">${esc(dateLongue)}</span><h1>${salut}</h1>
        <p class="sub" style="margin:0">${pro ? `${esc(pro.nom)} dans ${REV.Outils.joursAvant(pro.date)} jours. ` : ''}${fait >= obj ? 'Objectif du jour atteint.' : `Encore ${obj - fait} question${obj - fait > 1 ? 's' : ''} pour atteindre ton objectif du jour.`}</p></div>
        <button class="search-btn" id="d-search"><svg class="ic"><use href="#i-search"/></svg> Rechercher une notion <kbd>Ctrl K</kbd></button></div>
      ${REV.Aventure ? REV.Aventure.encart() : ''}
      ${REV.Soutien ? REV.Soutien.encart() : ''}
      <div class="grid stats">
        <div class="card stat"><span class="overline">Maîtrise moyenne</span><div class="val">${moy === null ? '—' : moy + ' %'}</div><span class="det">${faits.length}/${chaps.length} chapitres travaillés</span></div>
        <div class="card stat"><span class="overline">Objectif du jour</span><div class="val">${fait} / ${obj}</div><div class="bar" style="margin:6px 0 4px"><i style="width:${Math.min(100, (100 * fait) / obj)}%"></i></div><span class="det">questions · série de ${S.serie()} jour${S.serie() > 1 ? 's' : ''}</span></div>
        <div class="card stat click" id="d-fc"><span class="overline">Flashcards à revoir</span><div class="val">${fc.dues.length + fc.nouv.length}</div><span class="det">≈ ${Math.max(1, Math.round((fc.dues.length + fc.nouv.length) / 2))} minutes</span></div>
        <div class="card stat click" id="d-ex"><span class="overline">Prochain examen</span><div class="val ${pro && pro.nom.length > 12 ? 'long' : ''}">${pro ? esc(pro.nom) : '—'}</div><span class="det" style="color:var(--corail)">${pro ? 'dans ' + REV.Outils.joursAvant(pro.date) + ' jours' : 'Ajoute une date dans Planning'}</span></div>
      </div>
      <div class="grid cols-2" style="margin-top:20px">
        <div class="card big"><div class="row"><h3 style="flex:1;margin:0">À réviser aujourd'hui</h3><a class="btn ghost small" href="#planning">Voir le planning</a></div>
          <p class="note">Chapitres jamais faits, mal maîtrisés ou pas revus depuis longtemps.</p>
          ${prio.map((c) => carteChap(c.m, c.c)).join('')}
          <h3 style="margin-top:22px">Mes dernières notes</h3>${REV.Outils.graphique(notes)}</div>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="card big"><h3 style="margin:0 0 6px">Défi du jour</h3><p class="note" style="margin:0 0 12px">${defi !== undefined ? `Fait aujourd'hui : ${fr(defi, 1)}/20.` : 'Dix questions sur tes points faibles, environ cinq minutes.'}</p>
            <div class="row"><a class="btn" href="#defi">${defi !== undefined ? 'Refaire' : 'Commencer'}</a>${S.d.erreurs.length ? `<a class="btn ghost" href="#erreurs">Carnet d'erreurs (${S.d.erreurs.length})</a>` : ''}</div></div>
          ${REV.Objectifs.blocAccueil()}
          ${!Object.keys(S.d.suivi || {}).length ? `<div class="card big"><h3 style="margin:0 0 6px">Où en est ton cours ?</h3><p class="note" style="margin:0 0 12px">Indique les chapitres déjà vus en classe, ou importe le Digipad de ta classe : les révisions s'adapteront.</p><a class="btn ghost" href="#suivi">Indiquer où j'en suis</a></div>` : ''}
          <div class="card big dark"><h3 style="margin:0 0 6px">Cours particulier</h3>
            <p style="margin:0 0 14px" class="note">Un point de cours ne passe pas ? Demande une autre explication : plus simple, avec un exemple, un schéma, étape par étape.</p><a class="btn" href="#classe">Poser une question</a></div>
          <div class="card big">${REV.Outils.blocPomodoro()}</div>
        </div></div>
      <h2>Tes examens et concours</h2>
      <div class="grid wide">${exams.map((e) => `<div class="card click" data-e="${e.id}"><span class="tag acc">${e.type}</span><h3>${esc(e.nom)}</h3><div class="note">${e.duree ? Math.floor(e.duree / 60) + ' h' + (e.duree % 60 ? String(e.duree % 60).padStart(2, '0') : '') : ''}${e.calc === false ? ' · sans calculatrice' : ''}${e.negatif ? ' · points négatifs' : ''}</div></div>`).join('') || '<p class="note">Aucun examen associé à ton profil.</p>'}</div>`;
    $$('[data-c]').forEach((el) => (el.onclick = () => go('chap/' + el.dataset.c)));
    $$('[data-e]').forEach((el) => (el.onclick = () => go('examen/' + el.dataset.e)));
    $('#d-search').onclick = () => REV.Outils.ouvrirRecherche();
    $('#d-fc').onclick = () => go('flashcards'); $('#d-ex').onclick = () => go('planning');
    REV.Outils.brancherPomodoro(main);
  }

  /* ---------- MATIÈRES ---------- */
  function ecranMatieres() {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p);
    main.innerHTML = `<h1>Matières</h1><p class="sub">Tronc commun${p.niveau === '1re' || p.niveau === 'tle' ? ' + spécialités' : REV.filiere(p) ? ' + ' + esc(REV.filiere(p).nom) : REV.estSup(p.niveau) ? ' + domaines' : ''} de ${esc(nomNiv(p.niveau))}. Les niveaux précédents restent accessibles dans chaque matière.</p>
      <div class="grid">${mats.map((m) => {
        const ch = REV.chapitres(m, p.niveau); const xs = ch.map((c) => S.maitrise(c.id)).filter((x) => x !== null);
        const nbN = ch.reduce((a, c) => a + (c.n || []).length, 0);
        const moy = xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null;
        return `<div class="card click" data-m="${m}"><div class="row"><span class="chap" style="border:0;padding:0;margin:0;background:none"><span class="ico" style="background:${REV.matieres[m].c}22">${icMat(m)}</span></span><h3 style="margin:0;flex:1">${esc(nomMat(m))}</h3></div>
          <div class="note" style="margin:10px 0 8px">${ch.length} chapitres · ${nbN} notions · maîtrise ${moy === null ? '—' : moy + ' %'}</div>${barre(moy)}</div>`;
      }).join('')}</div>
      <h2>Autres matières</h2><p class="note">Tu peux aussi réviser une matière hors de ton profil :</p>
      <div class="chips">${Object.keys(REV.data).filter((m) => !mats.includes(m)).map((m) => `<button class="chip" data-m="${m}">${icMat(m)} ${esc(nomMat(m))}</button>`).join('')}</div>`;
    $$('[data-m]').forEach((el) => (el.onclick = () => go('mat/' + el.dataset.m)));
  }
  function ecranMatiere(m, nivChoisi) {
    const p = S.d.profil; const nivs = niveauxPour(m, p.niveau); const all = Object.keys(REV.data[m] || {});
    const niv = nivChoisi || nivs[0] || all[0];
    const ch = REV.chapitres(m, niv);
    main.innerHTML = `<p><a href="#matieres">← Matières</a></p><h1>${icMat(m)} ${esc(nomMat(m))}</h1>
      <div class="tabs">${[...new Set([...nivs, ...all])].map((n) => `<button data-n="${n}" class="${n === niv ? 'on' : ''}">${esc(nomNiv(n))}</button>`).join('')}</div>
      <div class="row" style="margin-bottom:10px"><button class="btn" id="ctrl-mat">Contrôle sur toute la matière</button><a class="btn ghost" href="#classe/chap/${ch[0] ? ch[0].id : ''}">Cours particulier</a><button class="btn sec" id="pad-mat">Copier les fiches pour Digipad</button></div>
      ${ch.map((c) => carteChap(m, c, `${(c.n || []).length} notions · ${(c.q || []).length} QCM · ${(c.g || []).length ? (c.g || []).length + ' type(s) d\'exercices infinis' : 'pas encore d\'exercices'}`)).join('')}`;
    $$('[data-n]').forEach((b) => (b.onclick = () => go(`mat/${m}/${b.dataset.n}`)));
    $$('[data-c]').forEach((el) => (el.onclick = () => go('chap/' + el.dataset.c)));
    $('#ctrl-mat').onclick = () => lancerControle({ titre: `Contrôle — ${nomMat(m)} (${nomNiv(niv)})`, chapitres: ch, n: 10, duree: 20 * 60 });
    $('#pad-mat').onclick = () => U.copy(ch.map((c) => REV.Digipad.texteFiche(c, m, niv)).join('\n\n———\n\n'));
  }

  /* ---------- CHAPITRE ---------- */
  function ecranChapitre(id) {
    const x = REV.trouverChap(id); if (!x) return go('matieres');
    const { m, n, c } = x; const mi = S.maitrise(c.id); const notions = c.n || [];
    main.innerHTML = `<p><a href="#mat/${m}/${n}">← ${esc(nomMat(m))} (${esc(nomNiv(n))})</a></p>
      <h1>${esc(c.t)}</h1><p class="sub">${icMat(m)} ${esc(nomMat(m))} · ${esc(nomNiv(n))} · maîtrise ${mi === null ? 'non évaluée' : mi + ' %'}</p>
      <div class="row noprint" style="margin-bottom:16px">
        <button class="btn" id="b-train">S'entraîner</button>
        <button class="btn sec" id="b-ctrl">Contrôle chronométré (10 q · 15 min)</button>
        <a class="btn ghost" href="#classe/chap/${c.id}">Je n'ai pas compris</a>
        <button class="btn ghost" id="b-recite">Je récite de mémoire</button>
        <button class="btn ghost" id="b-carte">Carte mentale</button>
        ${(c.g || []).length ? '<button class="btn ghost" id="b-expl">Exercice expliqué</button>' : ''}
        <button class="btn ghost" id="b-trous">Texte à trous</button>
        <button class="btn ghost" id="b-oral">Interrogation orale</button>
        ${REV.IA.dispo() ? '<button class="btn ghost" id="b-ia">QCM inédit (IA)</button>' : ''}
      </div>
      ${REV.Cours.bloc(c)}
      <div class="grid cols-2"><div class="card big fiche"><h3>L'essentiel</h3>${(c.k || []).length ? `<ul>${(c.k || []).map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` : '<p class="note">Voir les notions ci-contre.</p>'}
        <div class="row noprint"><button class="btn sec small" id="b-pad">Copier pour Digipad</button><button class="btn sec small" id="b-dl">Télécharger (.txt)</button><button class="btn sec small" data-print>Imprimer</button>${REV.IA.dispo() ? '<button class="btn sec small" id="b-fiche-ia">Fiche détaillée (IA)</button>' : ''}</div>
        <div id="fiche-ia"></div></div>
        <div class="card big"><h3>Notions (${notions.length})</h3>${notions.length ? `<div style="max-height:460px;overflow:auto">${notions.map(([t, d]) => `<div class="jour"><b>${esc(t)}</b><br><span>${esc(d)}</span><br><a class="note" href="#classe/notion/${encodeURIComponent(c.id)}/${encodeURIComponent(t)}">Me l'expliquer autrement</a></div>`).join('')}</div>
          <a class="btn ghost small" href="#flashcards/${m}" style="margin-top:10px">Réviser en flashcards</a>` : '<p class="note">Pas encore de notions détaillées pour ce chapitre : tu peux les demander en cours particulier.</p>'}</div></div>
      <div id="zone"></div>${REV.Notes.bloc(c.id)}`;
    REV.Notes.brancher(c.id); REV.Cours.brancher(main); REV.Outils2.brancherEcoute(main);
    $('#b-recite').onclick = () => REV.Outils2.recite($('#zone'), c);
    $('#b-carte').onclick = () => REV.Outils2.carte($('#zone'), c, m);
    if ($('#b-expl')) $('#b-expl').onclick = () => REV.Explique.exempleCorrige($('#zone'), c);
    $('#b-trous').onclick = () => REV.Outils3.trous($('#zone'), c);
    $('#b-oral').onclick = () => REV.Outils3.oral($('#zone'), c);
    $('#b-pad').onclick = () => U.copy(REV.Digipad.texteFiche(c, m, n));
    $('#b-dl').onclick = () => U.download(`fiche-${c.t.replace(/[^\w]+/g, '-')}.txt`, REV.Digipad.texteFiche(c, m, n));
    const zone = $('#zone');
    $('#b-train').onclick = () => {
      let qs = REV.Quiz.chapitre(c, 8);
      if (!qs.length && notions.length >= 4) qs = qcmNotions(c, 8);
      if (!qs.length) { zone.innerHTML = '<div class="notice">Pas encore de questions intégrées pour ce chapitre : le cours particulier peut t\'en poser.</div>'; return; }
      REV.Quiz.lancer(zone, { titre: 'Entraînement — ' + c.t, sections: [{ pts: 20, questions: qs }], mode: 'entrainement' });
      zone.scrollIntoView({ behavior: 'smooth' });
    };
    $('#b-ctrl').onclick = () => lancerControle({ titre: 'Contrôle — ' + c.t, chapitres: [c], n: 10, duree: 15 * 60, zone });
    if ($('#b-ia')) $('#b-ia').onclick = async () => {
      zone.innerHTML = '<div class="card">Génération des questions en cours… (quelques secondes à une minute)</div>';
      try {
        const qs = await REV.IA.genererQcm({ matiere: nomMat(m), niveau: nomNiv(n), chapitre: c.t, points: [...(c.k || []), ...notions.map(([a, b]) => a + ' : ' + b)].slice(0, 30), n: 8 });
        REV.Quiz.lancer(zone, { titre: 'QCM IA — ' + c.t, sections: [{ pts: 20, questions: qs.map((q) => ({ ...q, cle: c.id })) }], mode: 'entrainement' });
      } catch (e) { zone.innerHTML = `<div class="notice">Erreur IA : ${esc(e.message)}</div>`; }
    };
    if ($('#b-fiche-ia')) $('#b-fiche-ia').onclick = async () => {
      const el = $('#fiche-ia'); el.innerHTML = '<p class="note">Rédaction de la fiche…</p>';
      try { const t = await REV.IA.fiche({ matiere: nomMat(m), niveau: nomNiv(n), chapitre: c.t }); el.innerHTML = `<div class="feedback">${esc(t)}</div><button class="btn ghost small" id="b-pad2">Copier pour Digipad</button>`; $('#b-pad2').onclick = () => U.copy(t); }
      catch (e) { el.innerHTML = `<div class="notice">Erreur IA : ${esc(e.message)}</div>`; }
    };
  }
  /* QCM « définition → notion » construits à partir du glossaire du chapitre */
  function qcmNotions(c, n) {
    const ns = c.n || []; return U.sample(ns, Math.min(n, ns.length)).map(([t, d]) => {
      const autres = U.sample(ns.filter((x) => x[0] !== t), 3).map((x) => x[0]);
      const choix = U.shuffle([t, ...autres]);
      return { type: 'choix', q: `Quelle notion correspond à cette définition ?\n« ${d} »`, choix, bonne: choix.indexOf(t), sol: `${t} : ${d}`, cle: c.id, origine: c.t };
    });
  }
  REV.qcmNotions = qcmNotions;

  /* ---------- CONTRÔLES ---------- */
  /* historique : 1re fin = nouvelle ligne ; ensuite (feuilles évaluées après coup) = mise à jour de la note */
  const enregistrer = (type, titre) => (r) => {
    if (r.maj && S.d.historique[0] && S.d.historique[0].titre === titre) { S.d.historique[0].note = r.note; S.save(); }
    else if (!r.maj) S.histo({ type, titre, note: r.note, sur: 20 });
    majProfilMini();
  };
  function lancerControle({ titre, chapitres, n, duree, zone, feuille }) {
    const qs = REV.Quiz.chapitres(chapitres, n);
    if (!qs.length) return U.toast('Pas assez de questions intégrées : utilise le mode IA.');
    if (feuille) return REV.Copie.lancer(main, { titre, questions: qs, duree, onFin: enregistrer('controle', titre) });
    const el = zone || main;
    REV.Quiz.lancer(el, { titre, sections: [{ pts: 20, questions: qs }], mode: 'controle', duree, onFin: enregistrer('controle', titre) });
    el.scrollIntoView({ behavior: 'smooth' });
  }
  function ecranControle() {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p);
    let m = mats[0];
    const rendu = () => {
      const nivs = niveauxPour(m, p.niveau);
      main.innerHTML = `<h1>Créer un contrôle</h1><p class="sub">Choisis les chapitres : questions mélangées, chronomètre, note sur 20, correction détaillée à la fin.</p>
        <div class="row"><select id="sel-m">${[...new Set([...mats, ...Object.keys(REV.data)])].map((x) => `<option value="${x}" ${x === m ? 'selected' : ''}>${esc(nomMat(x))}</option>`).join('')}</select>
          <label>Questions <input type="number" id="nq" value="10" min="3" max="40" style="width:70px"></label>
          <label>Durée (min) <input type="number" id="dur" value="15" min="0" max="240" style="width:70px"></label>
          <label class="chk"><input type="checkbox" id="manus" ${S.d.reglages.manuscrit ? 'checked' : ''}>Répondre sur feuille à carreaux (tablette graphique)</label></div>
        <div class="row" style="margin-top:8px"><label class="chk"><input type="checkbox" id="feuille" ${S.d.reglages.ctrlFeuille ? 'checked' : ''}><span><b>Format papier</b> : sujet sur une feuille à part et copie à remplir (cases, lignes ou écriture à la main)</span></label></div>
        ${nivs.map((n) => `<h3>${esc(nomNiv(n))}</h3><div class="chk-grid">${REV.chapitres(m, n).map((c) => `<label class="chk"><input type="checkbox" class="cc" value="${c.id}" ${n === nivs[0] ? 'checked' : ''}>${esc(c.t)}</label>`).join('')}</div>`).join('')}
        <div class="row" style="margin-top:16px"><button class="btn" id="go">Lancer le contrôle</button></div>`;
      $('#sel-m').onchange = (e) => { m = e.target.value; rendu(); };
      $('#go').onclick = () => {
        const ids = $$('.cc:checked').map((c) => c.value); if (!ids.length) return U.toast('Coche au moins un chapitre');
        const chs = ids.map((id) => REV.trouverChap(id).c); S.d.reglages.manuscrit = $('#manus').checked; S.d.reglages.ctrlFeuille = $('#feuille').checked; S.save();
        lancerControle({ titre: `Contrôle — ${nomMat(m)}`, chapitres: chs, n: +$('#nq').value || 10, duree: (+$('#dur').value || 0) * 60, feuille: $('#feuille').checked });
      };
    };
    if (!m) { main.innerHTML = '<p>Configure ton profil.</p>'; return; }
    rendu();
  }

  /* ---------- ENTRAÎNEMENT LIBRE (générateurs) ---------- */
  function ecranEntrainement(gid) {
    const parNiv = {}; Object.values(REV.G).forEach((g) => (parNiv[g.niveau] ||= []).push(g));
    main.innerHTML = `<h1>Entraînement libre</h1><p class="sub">Exercices générés à l'infini (nombres tirés au hasard, correction détaillée). Idéal pour les automatismes de calcul.</p>
      ${Object.entries(parNiv).map(([n, gs]) => `<h3>${esc(n)}</h3><div class="row">${gs.map((g) => `<button class="chip" data-g="${g.id}">${esc(g.nom)}</button>`).join('')}</div>`).join('')}
      <div id="zone" style="margin-top:20px"></div>`;
    $$('[data-g]').forEach((b) => (b.onclick = () => {
      const g = b.dataset.g; REV.Quiz.lancer($('#zone'), { titre: REV.G[g].nom, sections: [{ pts: 20, questions: REV.Quiz.gens([g], 8) }], mode: 'entrainement' });
      $('#zone').scrollIntoView({ behavior: 'smooth' });
    }));
    if (gid && REV.G[gid]) { const b = main.querySelector(`[data-g="${gid}"]`); if (b) b.click(); }
  }

  /* ---------- EXAMENS ---------- */
  function ecranExamens(tous) {
    const p = S.d.profil; const liste = tous ? REV.examens : REV.examensDuProfil(p);
    main.innerHTML = `<h1>Bac &amp; concours</h1><p class="sub">Épreuves blanches au format officiel, notées sur 20, avec correction. ${tous ? '' : `Filtrées pour ton profil (${esc(nomNiv(p.niveau))}).`} <a href="#${tous ? 'examens' : 'examens/tous'}">${tous ? 'Voir seulement les miens' : 'Voir tous les examens'}</a></p>
      <div class="grid wide">${liste.map((e) => `<div class="card click" data-e="${e.id}"><span class="tag acc">${e.type}</span>${e.verifie ? '<span class="tag ok">format vérifié 2026</span>' : ''}<h3>${esc(e.nom)}</h3><div class="note">${esc(e.infos[0])}</div></div>`).join('')}</div>`;
    $$('[data-e]').forEach((el) => (el.onclick = () => go('examen/' + el.dataset.e)));
  }
  function construireSections(e) {
    const p = S.d.profil; const out = [];
    for (const s of e.sections) {
      if (s.pronostic) {
        const id = s.pronostic === true ? 'bac_maths' : s.pronostic; const B = REV.annales.bases[id];
        const pro = REV.annales.pronostic(id);
        pro.forEach((f, i) => {
          /* tirage des questions pondéré par la fréquence de chaque thème dans cette famille d'exercices */
          const sac = f.themes.flatMap((t) => (B.gens[t.t] || []).length ? Array(Math.max(1, Math.round(t.poids * 10))).fill(t.t) : []);
          const questions = Array.from({ length: s.nq || 4 }, () => REV.Quiz.depuisGen(U.pick(B.gens[U.pick(sac.length ? sac : Object.keys(B.gens).filter((t) => B.gens[t].length))]))).filter(Boolean);
          out.push({ titre: `Exercice ${i + 1} — ${f.nom} (tombé dans ${f.proba} % des sujets)`, pts: Math.round((20 / pro.length) * 100) / 100, questions });
        });
      } else if (s.gens) out.push({ titre: s.titre, pts: s.pts, questions: REV.Quiz.gens(s.gens, s.n) });
      else if (s.mat) {
        const chs = [...REV.chapitres(s.mat, s.niv), ...(s.avec || []).flatMap(([mm, nn]) => REV.chapitres(mm, nn))];
        out.push({ titre: s.titre, pts: s.pts, questions: REV.Quiz.chapitres(chs, s.n) });
      } else if (s.domaines) {
        const chs = (p.domaines || []).flatMap((d) => REV.chapitres(d, p.niveau));
        out.push({ titre: s.titre, pts: s.pts, questions: REV.Quiz.chapitres(chs, s.n) });
      }
    }
    return out.filter((s) => s.questions.length);
  }
  function ecranExamen(id) {
    const e = REV.examens.find((x) => x.id === id); if (!e) return go('examens');
    const sPro = e.sections.find((s) => s.pronostic); const idPro = sPro && (sPro.pronostic === true ? 'bac_maths' : sPro.pronostic); const BP = idPro && REV.annales.bases[idPro];
    const nbQ = e.sections.reduce((a, s) => a + (s.pronostic ? BP.nbExos * (s.nq || 4) : s.n || 0), 0);
    const pro = sPro ? REV.annales.pronostic(idPro) : null;
    main.innerHTML = `<p><a href="#examens">← Bac &amp; concours</a></p><h1>${esc(e.nom)}</h1>
      <div class="card"><h3>Format de l'épreuve</h3><ul>${e.infos.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        ${e.sources ? `<p class="note">Sources : ${e.sources.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>` : ''}
        ${e.verifie ? '' : '<p class="note">Format résumé à titre indicatif : vérifie toujours la notice officielle de l\'année.</p>'}</div>
      ${pro ? `<div class="card" style="margin-top:12px"><h3>Ce qui a le plus de chances de tomber</h3><p class="note">D'après ${REV.annales.stats(idPro).n} sujets réels (2023-2026). Détails dans <a href="#annales/${idPro}">Annales &amp; pronostics</a>.</p>
        <p class="note">Les 4 grands blocs (${pro.map((f) => esc(f.nom)).join(', ')}) apparaissent dans ${Math.min(...pro.map((f) => f.proba))} à ${Math.max(...pro.map((f) => f.proba))} % des sujets. Thèmes précis les plus fréquents :</p>
        ${Object.entries(REV.annales.stats(idPro).theme).filter(([t]) => !BP.multi.includes(t)).slice(0, 10).map(([t, v]) => `<div class="hbar"><span class="lbl">${esc(BP.themes[t] || t)}</span>${barre(v)}<span class="val">${v} %</span></div>`).join('')}</div>` : ''}
      <div class="row" style="margin:16px 0">
        <button class="btn" id="go-court">Épreuve blanche (≈ ${Math.round(nbQ * 3)} min)</button>
        <button class="btn ghost" id="go-reel">Durée officielle (${Math.floor(e.duree / 60)} h${e.duree % 60 ? String(e.duree % 60).padStart(2, '0') : ''})</button>
        <button class="btn ghost" id="go-train">Sans chrono, correction immédiate</button></div>
      <div id="zone"></div>`;
    const lancer = (duree, mode) => {
      const sections = construireSections(e);
      REV.Quiz.lancer($('#zone'), { titre: e.nom, sections, duree, mode, negatif: e.negatif, onFin: mode === 'controle' ? enregistrer('examen', e.nom) : null });
      $('#zone').scrollIntoView({ behavior: 'smooth' });
    };
    $('#go-court').onclick = () => lancer(Math.round(nbQ * 3) * 60, 'controle');
    $('#go-reel').onclick = () => lancer(e.duree * 60, 'controle');
    $('#go-train').onclick = () => lancer(0, 'entrainement');
  }

  /* ---------- ANNALES & PRONOSTICS ---------- */
  function ecranAnnales(examen = 'bac_maths') {
    const A = REV.annales; const B = A.bases[examen]; const st = A.stats(examen); const pro = A.pronostic(examen);
    const nomT = (t) => (B && B.themes[t]) || t;
    const examensPerso = [...new Set((S.d.annalesPerso || []).map((s) => s.examen))].filter((x) => !A.bases[x]);
    const exLie = REV.examens.find((e) => e.sections.some((s) => s.pronostic === examen));
    main.innerHTML = `<h1>Annales &amp; pronostics</h1>
      <p class="sub">On analyse les sujets des années précédentes pour calculer ce qui tombe le plus souvent, puis on compose des bacs blancs avec ces fréquences.</p>
      <div class="tabs">${[...Object.keys(A.bases), ...examensPerso].map((x) => `<button data-x="${esc(x)}" class="${x === examen ? 'on' : ''}">${A.bases[x] ? esc(A.bases[x].nom) : esc(x)}</button>`).join('')}<button data-x="__new">+ Autre examen</button><button data-x="__sujets">Sujets du bac (philo, SES, SVT, français)</button></div>
      ${B ? `<div class="notice">Base intégrée : <b>${st.sujets.filter((s) => s.source !== 'perso').length} sujets réels</b> du ${esc(B.nom.toLowerCase())} (sessions 2023 à 2026, juin, septembre et novembre), source ${esc(B.source === 'APMEP' ? 'APMEP (énoncés lus et classés par thème)' : 'labolycee.org (titre et notions de chaque exercice)')}. Ajoute d'autres sujets ci-dessous pour affiner la moyenne.</div>` : ''}
      ${st.n ? `
      <div class="grid wide" style="margin-top:12px">
        <div class="card"><h3>Types d'exercices (% des sujets)</h3>${Object.entries(st.famille).map(([f, v]) => `<div class="hbar"><span class="lbl">${esc((A.familles[f] || { nom: f }).nom)}</span>${barre(v)}<span class="val">${v} %</span></div>`).join('')}</div>
        <div class="card"><h3>Pronostic : sujet type</h3>${pro.map((f, i) => `<p><b>Exercice ${i + 1} · ${esc(f.nom)}</b> <span class="tag acc">${f.proba} %</span><br><span class="note">${f.themes.map((t) => `${esc(nomT(t.t))} (${Math.round(t.poids * 100)} %)`).join(' · ')}</span></p>`).join('')}
          ${exLie ? '<button class="btn" id="bb">Lancer un bac blanc pronostic</button>' : ''}</div>
      </div>
      <div class="card" style="margin-top:14px"><h3>Fréquence de chaque thème (% des sujets où il apparaît)</h3>${Object.entries(st.theme).map(([t, v]) => `<div class="hbar"><span class="lbl">${esc(nomT(t))}</span>${barre(v)}<span class="val">${v} %</span></div>`).join('')}
        <p class="note">Lecture : un thème à 90 % est présent dans 9 sujets sur 10 → révision prioritaire.</p></div>
      <h2>Sujets analysés (${st.n})</h2>
      <div style="overflow-x:auto"><table><tr><th>Année</th><th>Session</th>${[1, 2, 3, 4, 5].map((i) => `<th>Ex. ${i}</th>`).join('')}<th></th></tr>
      ${st.sujets.map((s, i) => `<tr><td>${esc(s.annee)}</td><td>${esc(s.lieu)}</td>${[0, 1, 2, 3, 4].map((k) => `<td class="note">${s.exos[k] ? s.exos[k].map((t) => esc(nomT(t))).join(', ') : ''}</td>`).join('')}<td>${s.source === 'perso' ? `<button class="btn ghost small" data-del="${i}">✕</button>` : '<span class="tag">${esc(s.source)}</span>'}</td></tr>`).join('')}</table></div>` : '<p class="note">Aucun sujet pour cet examen : ajoute-en ci-dessous.</p>'}
      <h2>Ajouter un sujet d'annales</h2>
      <div class="card"><div class="row"><input id="an-annee" placeholder="Année" style="width:90px"><input id="an-lieu" placeholder="Session (ex : Métropole J1)" style="flex:1"></div>
        <p class="note">${B ? 'Pour chaque exercice, tape les codes des thèmes séparés par « + » (thème principal en premier). Codes : ' + Object.keys(B.themes).join(', ') : 'Pour chaque exercice, tape ses thèmes séparés par « + » (ex : « dissertation+mondialisation »).'}</p>
        ${[1, 2, 3, 4, 5].map((i) => `<input class="an-ex" placeholder="Exercice ${i}${i === 5 ? ' (facultatif)' : ''}" style="width:100%;margin:3px 0">`).join('')}
        <div class="row" style="margin-top:8px"><button class="btn" id="an-add">Ajouter</button>
        ${REV.IA.dispo() && B ? '<button class="btn ghost" id="an-ia">Coller le texte d\'un sujet et laisser l\'IA classer les exercices</button>' : ''}</div>
        <div id="an-ia-zone"></div></div>
      <h2>Où trouver les sujets</h2><ul>${A.liens.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>`;
    $$('[data-x]').forEach((b) => (b.onclick = () => {
      if (b.dataset.x === '__sujets') return go('sujets');
      if (b.dataset.x === '__new') { U.demander('Nom de l\'examen ou concours (ex : Bac SES, Geipi Polytech, CCINP maths) :').then((n) => { if (n && n.trim()) { S.d.annalesPerso.push({ examen: n.trim(), annee: '', lieu: '(exemple à supprimer)', exos: [] }); S.save(); go('annales/' + encodeURIComponent(n.trim())); } }); return; }
      go('annales/' + encodeURIComponent(b.dataset.x));
    }));
    if ($('#bb')) $('#bb').onclick = () => go('examen/' + exLie.id);
    $$('[data-del]').forEach((b) => (b.onclick = () => {
      const s = st.sujets[+b.dataset.del]; const idx = S.d.annalesPerso.findIndex((x) => x.examen === examen && x.annee === s.annee && x.lieu === s.lieu);
      if (idx >= 0) { S.d.annalesPerso.splice(idx, 1); S.save(); ecranAnnales(examen); }
    }));
    $('#an-add').onclick = () => {
      const exos = $$('.an-ex').map((i) => i.value.trim()).filter(Boolean).map((v) => v.split('+').map((t) => t.trim()).filter(Boolean));
      if (!exos.length) return U.toast('Renseigne au moins un exercice');
      if (B) { const bad = exos.flat().filter((t) => !B.themes[t]); if (bad.length) return U.toast('Codes inconnus : ' + bad.join(', ')); }
      S.d.annalesPerso = S.d.annalesPerso.filter((x) => !(x.examen === examen && x.lieu === '(exemple à supprimer)'));
      S.d.annalesPerso.push({ examen, annee: $('#an-annee').value.trim(), lieu: $('#an-lieu').value.trim() || 'Sujet ajouté', exos }); S.save();
      U.toast('Sujet ajouté : statistiques mises à jour'); ecranAnnales(examen);
    };
    if ($('#an-ia')) $('#an-ia').onclick = () => {
      const z = $('#an-ia-zone');
      z.innerHTML = '<textarea id="an-txt" placeholder="Colle ici tout le texte du sujet (copié depuis le PDF)"></textarea><button class="btn small" id="an-go">Classer</button>';
      $('#an-go').onclick = async () => {
        z.insertAdjacentHTML('beforeend', '<p class="note" id="an-wait">Analyse…</p>');
        try { const ex = await REV.IA.classerSujet({ texte: $('#an-txt').value, themes: B.themes }); $$('.an-ex').forEach((inp, i) => (inp.value = (ex[i] || []).join('+'))); U.toast('Thèmes remplis : vérifie puis clique sur Ajouter'); }
        catch (e) { U.toast('Erreur IA : ' + e.message); }
        const w = $('#an-wait'); if (w) w.remove();
      };
    };
  }

  /* ---------- DIGIPAD ---------- */
  function ecranDigipad() {
    const pads = S.d.pads;
    main.innerHTML = `<h1>Digipad</h1>
      <p class="sub">Connecte tes pads Digipad (ceux de ta classe ou les tiens) pour les ouvrir dans l'appli, à côté de tes révisions, et y envoyer tes fiches et résultats.</p>
      <div class="card"><h3>Ajouter un pad</h3>
        <ol class="note"><li>Sur digipad.app, ouvre ton pad → menu de partage.</li><li>Copie le <b>lien du pad</b> ou le <b>code d'intégration (iframe)</b>.</li><li>Colle-le ici. Le pad doit être accessible (public ou protégé par code) pour s'afficher.</li></ol>
        <div class="row"><input id="pad-nom" placeholder="Nom (ex : Pad de maths de Mme X)" style="flex:1"><input id="pad-url" placeholder="Lien ou code <iframe>" style="flex:2"><button class="btn" id="pad-add">Connecter</button></div></div>
      <div class="card" style="margin-top:14px"><h3 style="margin-top:0">Se mettre à jour avec le cours</h3><p class="note">Relya peut lire l'export d'un pad (ou son contenu copié) et repérer les chapitres déjà traités en classe.</p><a class="btn ghost" href="#suivi">Importer le contenu d'un pad</a></div>
      <h2>Mes pads (${pads.length})</h2>
      ${pads.map((p, i) => `<div class="chap"><b style="flex:1">${esc(p.nom)}</b><span class="note" style="max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.url)}</span>
        <button class="btn small" data-open="${i}">Afficher</button><button class="btn ghost small" data-side="${i}">À côté</button><a class="btn ghost small" href="${esc(p.url)}" target="_blank" rel="noopener">↗</a><button class="btn ghost small" data-del="${i}">✕</button></div>`).join('') || '<p class="note">Aucun pad connecté.</p>'}
      <div id="pad-view"></div>
      <h2>Envoyer vers un pad</h2>
      <p class="note">Digipad ne permet pas l'écriture automatique depuis une autre appli : Relya prépare le texte, tu le colles dans une nouvelle capsule du pad (Ctrl+V).</p>
      <div class="row"><button class="btn ghost" id="exp-prog">Copier ma progression</button><button class="btn ghost" id="exp-last">Copier mon dernier résultat</button><button class="btn ghost" id="exp-dl">⬇Exporter mes fiches (.txt)</button></div>`;
    $('#pad-add').onclick = () => { try { REV.Digipad.ajouter($('#pad-nom').value.trim(), $('#pad-url').value); U.toast('Pad connecté'); ecranDigipad(); majSidepad(); } catch (e) { U.toast(e.message); } };
    $$('[data-open]').forEach((b) => (b.onclick = () => { $('#pad-view').innerHTML = `<iframe class="pad-frame" src="${/^https:/i.test(pads[+b.dataset.open].url) ? esc(pads[+b.dataset.open].url) : 'about:blank'}" allow="fullscreen; clipboard-write" sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads" referrerpolicy="no-referrer"></iframe>`; }));
    $$('[data-side]').forEach((b) => (b.onclick = () => ouvrirSidepad(+b.dataset.side)));
    $$('[data-del]').forEach((b) => (b.onclick = async () => { if (await U.confirmer('Déconnecter ce pad de Relya ? Le pad lui-même n\'est pas supprimé.', { ok: 'Déconnecter' })) { REV.Digipad.supprimer(+b.dataset.del); ecranDigipad(); majSidepad(); } }));
    $('#exp-prog').onclick = () => U.copy(REV.Digipad.texteProgression());
    $('#exp-last').onclick = () => { const h = S.d.historique[0]; if (!h) return U.toast('Aucun résultat'); U.copy(`${h.titre}\nNote : ${fr(h.note, 1)}/20 — ${new Date(h.date).toLocaleDateString('fr-FR')}\n(Relya)`); };
    $('#exp-dl').onclick = () => {
      const p = S.d.profil; const txt = REV.matieresDuProfil(p).flatMap((m) => REV.chapitres(m, p.niveau).map((c) => REV.Digipad.texteFiche(c, m, p.niveau))).join('\n\n———\n\n');
      U.download('fiches-revisio.txt', txt);
    };
  }
  /* panneau latéral : le pad reste ouvert pendant qu'on révise */
  function majSidepad() {
    const sel = $('#sidepad-select'); sel.innerHTML = S.d.pads.map((p, i) => `<option value="${i}">${esc(p.nom)}</option>`).join('');
  }
  function ouvrirSidepad(i = 0) {
    if (!S.d.pads.length) { U.toast('Connecte d\'abord un pad'); go('digipad'); return; }
    majSidepad(); $('#sidepad-select').value = i; $('#sidepad-frame').src = /^https:/i.test(S.d.pads[i].url) ? S.d.pads[i].url : 'about:blank'; $('#sidepad').classList.remove('hidden');
  }
  $('#toggle-pad').onclick = () => ($('#sidepad').classList.contains('hidden') ? ouvrirSidepad(0) : $('#sidepad').classList.add('hidden'));
  $('#sidepad-close').onclick = () => $('#sidepad').classList.add('hidden');
  $('#sidepad-select').onchange = (e) => ($('#sidepad-frame').src = /^https:/i.test(S.d.pads[+e.target.value].url) ? S.d.pads[+e.target.value].url : 'about:blank');

  /* ---------- CAHIER (feuille libre au stylet) ---------- */
  let cahier = null;
  function ecranCahier() {
    let pages = []; try { pages = JSON.parse(localStorage.getItem(U.cle('cahier')) || '[]'); } catch { pages = []; }
    if (!pages.length) pages = [{ nom: 'Page 1', d: null }];
    let cur = 0;
    const sauver = () => { try { pages[cur].d = cahier.exporter(); localStorage.setItem(U.cle('cahier'), JSON.stringify(pages)); } catch { U.toast('Cahier trop volumineux pour être sauvegardé : exporte en PNG'); } };
    const rendu = () => {
      main.innerHTML = `<h1>Cahier</h1>
        <p class="sub">Feuille libre pour écrire au stylet : brouillon, exercices de tes livres, fiches manuscrites. Enregistrée automatiquement dans ce navigateur.</p>
        <div class="tabs">${pages.map((p, i) => `<button data-p="${i}" class="${i === cur ? 'on' : ''}">${esc(p.nom)}</button>`).join('')}<button data-p="new">+ Page</button></div>
        <div id="cahier"></div>
        <div class="row" style="margin-top:10px"><button class="btn ghost small" id="c-ren">Renommer</button><button class="btn ghost small" id="c-dl">⬇PNG (à ajouter dans une capsule Digipad)</button>
          ${pages.length > 1 ? '<button class="btn ghost small" id="c-del">Supprimer la page</button>' : ''}</div>`;
      cahier = REV.Feuille.creer($('#cahier'), { hauteur: 1300, onChange: sauver });
      cahier.importer(pages[cur].d);
      $$('[data-p]').forEach((b) => (b.onclick = () => { sauver(); if (b.dataset.p === 'new') { pages.push({ nom: 'Page ' + (pages.length + 1), d: null }); cur = pages.length - 1; } else cur = +b.dataset.p; rendu(); }));
      $('#c-ren').onclick = async () => { const n = await U.demander('Nom de la page :', pages[cur].nom); if (n) { pages[cur].nom = n; sauver(); rendu(); } };
      $('#c-dl').onclick = () => U.downloadUrl(`${pages[cur].nom.replace(/[^\w]+/g, '-')}.png`, cahier.png(2000));
      if ($('#c-del')) $('#c-del').onclick = async () => { if (await U.confirmer('Supprimer définitivement cette page du cahier ?', { ok: 'Supprimer', danger: true })) { pages.splice(cur, 1); cur = 0; localStorage.setItem(U.cle('cahier'), JSON.stringify(pages)); rendu(); } };
    };
    rendu();
  }

  /* ---------- MODE IA ---------- */
  function ecranIA() {
    const r = S.d.reglages; const p = S.d.profil;
    main.innerHTML = `<h1>Mode IA (facultatif)</h1>
      <p class="sub">Avec une clé API Claude <b>ou ChatGPT</b>, Relya peut générer des QCM inédits sur <b>n'importe quel chapitre de n'importe quelle matière</b>, rédiger des fiches détaillées, corriger tes rédactions et tes copies manuscrites, <b>analyser la photo d'un texte</b>, évaluer tes oraux et classer automatiquement les exercices des annales.</p>
      <div class="card"><h3>Clé API</h3>
        <p class="note">Colle une clé Claude (« sk-ant-… », console.anthropic.com) ou ChatGPT (« sk-… », platform.openai.com) : Relya reconnaît le fournisseur tout seul. La clé est enregistrée uniquement dans ce navigateur et envoyée seulement à api.anthropic.com ou api.openai.com. L'usage est facturé sur ton compte. Si tu ne veux pas de clé, tout le reste de l'appli fonctionne sans.</p>${r.iaKey ? `<p class="note">Fournisseur actuel : <b>${REV.IA.nomFournisseur()}</b>.</p>` : ''}
        <div class="row"><input type="password" id="k" value="${esc(r.iaKey)}" placeholder="sk-ant-… ou sk-…" style="flex:1"><select id="mdl">${['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'].map((x) => `<option ${x === r.iaModel ? 'selected' : ''}>${x}</option>`).join('')}</select><button class="btn" id="save">Enregistrer</button><button class="btn ghost" id="del">Effacer</button></div>
        <p class="note">Modèle Claude par défaut : Claude Opus 5.5 (le plus fiable pour des corrections exactes). Sonnet et Haiku sont moins chers.</p>
        <div class="row"><label>Modèle ChatGPT <input id="mdl-gpt" value="${esc(r.iaModelGpt || 'gpt-4o-mini')}" style="width:180px"></label><span class="note">Il doit savoir lire les images (ex. gpt-4o-mini). S'il n'existe plus, mets le nom indiqué sur platform.openai.com.</span></div></div>
      <div class="card" style="margin-top:14px"><h3>QCM sur un sujet libre</h3>
        <div class="row"><input id="q-mat" placeholder="Matière" value="${esc(nomMat(REV.matieresDuProfil(p)[0] || 'maths'))}"><input id="q-chap" placeholder="Chapitre / notion (ex : la guerre froide, les intégrales, le droit des contrats)" style="flex:1"><input type="number" id="q-n" value="8" min="3" max="20" style="width:70px"><button class="btn" id="q-go">Générer</button></div></div>
      <div class="card" style="margin-top:14px"><h3>Correction de copie</h3>
        <input id="c-cons" placeholder="Sujet / consigne" style="width:100%;margin-bottom:6px"><textarea id="c-copie" placeholder="Colle ta copie (dissertation, commentaire, exercice rédigé, réponse de cours…)"></textarea>
        <div class="row" style="margin-top:6px"><input id="c-mat" placeholder="Matière" value="${esc(nomMat(REV.matieresDuProfil(p)[0] || 'philo'))}"><button class="btn" id="c-go">Corriger</button></div><div id="c-res"></div></div>
      <div id="zone" style="margin-top:14px"></div>`;
    $('#save').onclick = () => { r.iaKey = $('#k').value.trim(); r.iaModel = $('#mdl').value; const g = $('#mdl-gpt').value.trim(); if (/^[a-z0-9.:-]{3,60}$/.test(g)) r.iaModelGpt = g; S.save(); U.toast('Enregistré'); ecranIA(); };
    $('#del').onclick = () => { r.iaKey = ''; S.save(); ecranIA(); };
    $('#q-go').onclick = async () => {
      const z = $('#zone'); z.innerHTML = '<div class="card">Génération…</div>';
      try { const qs = await REV.IA.genererQcm({ matiere: $('#q-mat').value, niveau: nomNiv(p.niveau), chapitre: $('#q-chap').value || 'révision générale', n: +$('#q-n').value || 8 });
        REV.Quiz.lancer(z, { titre: `QCM IA — ${$('#q-chap').value}`, sections: [{ pts: 20, questions: qs }], mode: 'entrainement' }); }
      catch (e) { z.innerHTML = `<div class="notice">Erreur : ${esc(e.message)}</div>`; }
    };
    $('#c-go').onclick = async () => {
      const z = $('#c-res'); z.innerHTML = '<p class="note">Correction…</p>';
      try { const t = await REV.IA.corriger({ matiere: $('#c-mat').value, niveau: nomNiv(p.niveau), consigne: $('#c-cons').value, copie: $('#c-copie').value });
        z.innerHTML = `<div class="feedback">${esc(t)}</div><button class="btn ghost small" id="c-pad">Copier pour Digipad</button>`; $('#c-pad').onclick = () => U.copy(t); }
      catch (e) { z.innerHTML = `<div class="notice">Erreur : ${esc(e.message)}</div>`; }
    };
  }

  /* ---------- RÉGLAGES ---------- */
  function ecranReglages() {
    const r = S.d.reglages;
    main.innerHTML = `<h1>Profil &amp; réglages</h1>
      <div class="card"><h3>Profil</h3><p>${esc(nomNiv(S.d.profil.niveau))} — ${REV.matieresDuProfil(S.d.profil).map((m) => icMat(m) + ' ' + esc(nomMat(m))).join(', ')}</p><button class="btn" id="edit">Changer de niveau / spécialités</button></div>
      ${REV.Parcours.blocCompte()}
      <div class="card" style="margin-top:14px"><h3>Objectif quotidien</h3><label class="row">Nombre de questions par jour <input type="number" id="r-obj" min="5" max="200" value="${r.objectif || 20}" style="width:90px"></label></div>
      <div class="card" style="margin-top:14px"><h3>Apparence</h3><div class="row">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<label class="chk"><input type="radio" name="th" value="${v}" ${r.theme === v ? 'checked' : ''}>${l}</label>`).join('')}</div><label class="chk" style="margin-top:8px"><input type="checkbox" id="rg-sym" ${REV.Sym.actif() ? 'checked' : ''}>Symboles mathématiques tracés à la main <span class="note">(√, ∫, ℝ, vecteurs, indices… s'affichent pareil sur tous les appareils)</span></label></div>
      <div class="card" style="margin-top:14px"><h3>Tablette graphique / stylet</h3>
        <label class="chk"><input type="checkbox" id="r-manus" ${r.manuscrit ? 'checked' : ''}>Répondre aux contrôles sur feuille à carreaux par défaut</label>
        <ul class="note"><li>Wacom : dans « Propriétés de la tablette Wacom » (ou Wacom Center → Paramètres du stylet), laisse <b>« Utiliser Windows Ink »</b> coché : c'est ce qui transmet la pression au navigateur.</li>
          <li>Pour une tablette sans écran, associe-la à l'écran où est ouverte l'appli (réglage « Mappage »).</li>
          <li>Bout gomme du stylet = gomme ; bouton latéral = gomme tant qu'il est appuyé. « Stylet seul » ignore la paume et les doigts sur les écrans tactiles.</li>
          <li>Teste ton stylet dans le <a href="#cahier">Cahier</a> : la pression s'affiche en haut à droite de la feuille.</li></ul></div>
      <div class="card" style="margin-top:14px"><h3>Mes données</h3><p class="note">Tout est enregistré dans ce navigateur. Exporte pour sauvegarder ou passer sur un autre ordinateur (la clé IA n'est pas exportée).</p>
        <div class="row"><button class="btn ghost" id="exp">⬇Exporter</button><label class="btn ghost">Importer<input type="file" id="imp" accept=".json" hidden></label><button class="btn ko" id="rst">Tout effacer</button></div>
        ${REV.Stats && REV.Stats.disponible() ? `<label class="chk" style="margin-top:12px"><input type="checkbox" id="rg-stats" ${REV.Stats.refuse() ? '' : 'checked'}>Aider à améliorer Relya avec des statistiques anonymes <span class="note">(nombre d'appareils, plateforme, niveau, nombre de questions du jour ; jamais ton nom, ton e-mail ni tes réponses)</span></label>` : ''}</div>`;
    $('#edit').onclick = () => go('profil');
    $('#r-manus').onchange = (e) => { r.manuscrit = e.target.checked; S.save(); };
    REV.Parcours.brancherCompte();
    $('#r-obj').onchange = (e) => { r.objectif = Math.max(5, +e.target.value || 20); S.save(); };
    $$('input[name=th]').forEach((x) => (x.onchange = () => { r.theme = x.value; S.save(); appliquerTheme(); }));
    $('#rg-sym').onchange = (e) => { REV.Sym.regler(e.target.checked); location.reload(); };
    if ($('#rg-stats')) $('#rg-stats').onchange = (e) => { if (e.target.checked) REV.Stats.accepter(); else REV.Stats.refuser(); U.toast(e.target.checked ? 'Merci !' : 'Statistiques désactivées et effacées'); };
    $('#exp').onclick = () => { const d = JSON.parse(S.exporter()); d.reglages.iaKey = ''; U.download('relya-sauvegarde.json', JSON.stringify(d, null, 2), 'application/json'); };
    $('#imp').onchange = (e) => { const f = e.target.files[0]; if (!f) return; f.text().then((t) => { try { const cle = r.iaKey; S.importer(t); if (!S.d.reglages.iaKey) S.d.reglages.iaKey = cle; S.save(); U.toast('Données importées'); majProfilMini(); router(); } catch { U.toast('Fichier invalide'); } }); };
    $('#rst').onclick = async () => { if (await U.confirmer('Effacer définitivement profil, progression, historique et pads connectés ? Cette action est irréversible.', { ok: 'Tout effacer', danger: true })) { S.reset(); location.hash = ''; router(); } };
  }

  /* ---------- ROUTEUR ---------- */
  /* version en ligne affichée dans un cadre protégé (page claude.ai) : pas d'IA, pas de Digipad intégré, pas de téléchargement */
  REV.restreint = window.top !== window.self;
  function router() {
    routerEcran();
    if (REV.Comptes.ouvert() && S.d.profil) REV.Objectifs.verifier();
    const r = location.hash.slice(1).split('/')[0];
    if (REV.restreint && ['classe', 'ia', 'digipad', 'cahier'].includes(r)) main.insertAdjacentHTML('afterbegin', '<div class="notice">Dans la version en ligne, le cours particulier (IA), l\'affichage des pads Digipad et les téléchargements ne sont pas disponibles. Ils fonctionnent dans l\'application Windows et Android.</div>');
  }
  /* sections repliables du menu (« S'évaluer », « Outils ») : choix gardé sur l'appareil ; une section
     qui contient la page ouverte reste toujours dépliée */
  const NAV_FERME = 'revisio.navferme';
  const navFermes = () => { try { const v = JSON.parse(localStorage.getItem(NAV_FERME)); return Array.isArray(v) ? v : ['outils']; } catch { return ['outils']; } };
  function majGroupesNav() {
    const f = navFermes();
    $$('.groupe-nav').forEach((g) => { const ferme = f.includes(g.dataset.groupe) && !$('a.active', g); g.classList.toggle('ferme', ferme); $('.titre-nav', g).setAttribute('aria-expanded', String(!ferme)); });
  }
  $$('.groupe-nav .titre-nav').forEach((b) => (b.onclick = () => {
    const id = b.parentNode.dataset.groupe; const f = navFermes();
    const ouvrir = b.parentNode.classList.contains('ferme');
    const n = ouvrir ? f.filter((x) => x !== id) : [...new Set([...f, id])];
    try { localStorage.setItem(NAV_FERME, JSON.stringify(n)); } catch { /* rien */ }
    if (!ouvrir && $('a.active', b.parentNode)) { b.parentNode.classList.add('ferme'); b.setAttribute('aria-expanded', 'false'); } else majGroupesNav();
  }));
  function routerEcran() {
    const brut = location.hash.slice(1); const parts = brut.split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
    const h = parts.join('/'); const [r, a, b] = parts;
    $('#sidebar').classList.remove('open');
    document.body.classList.toggle('connexion', !REV.Comptes.ouvert());
    if (!REV.Comptes.ouvert()) return REV.Parcours.ecranConnexion(main);
    if (REV.Comptes.aCompleter()) { document.body.classList.add('connexion'); return REV.Parcours.ecranCompleter(main); }
    if (!S.d.profil) { $$('#nav a').forEach((x) => x.classList.remove('active')); return ecranProfil(false); }
    $$('#nav a, #tabbar a[data-route]').forEach((x) => x.classList.toggle('active', x.dataset.route === (r || 'dashboard') || (r === 'mat' && x.dataset.route === 'matieres') || (r === 'chap' && x.dataset.route === 'matieres') || (r === 'examen' && x.dataset.route === 'examens')));
    majGroupesNav();
    window.scrollTo(0, 0);
    switch (r) {
      case 'matieres': return ecranMatieres();
      case 'mat': return ecranMatiere(a, b);
      case 'chap': return ecranChapitre(h.slice(5));
      case 'controle': return ecranControle();
      case 'qcm': return REV.Qcm.ecran(main);
      case 'oral': return REV.Oral.ecran(main, a);
      case 'analyse': return REV.Analyse.ecran(main);
      case 'entrainement': return ecranEntrainement(a);
      case 'classe': return REV.Classe.ecran(main, parts.slice(1));
      case 'flashcards': return REV.Outils.ecranFlashcards(main, a);
      case 'planning': return REV.Outils.ecranPlanning(main);
      case 'defi': return REV.Apprendre.ecranDefi(main);
      case 'niveau': return REV.Parcours.ecranNiveau(main);
      case 'suivi': return REV.Parcours.ecranSuivi(main, a);
      case 'jeux': return REV.Jeux.ecran(main);
      case 'aventure': return REV.Aventure.ecran(main, a);
      case 'soutenir': return REV.Soutien.ecran(main);
      case 'objectifs': return REV.Objectifs.ecran(main);
      case 'erreurs': return REV.Apprendre.ecranErreurs(main);
      case 'notes': return REV.Apprendre.ecranNotes(main);
      case 'formulaires': return REV.Apprendre.ecranFormulaires(main);
      case 'methode': return REV.Apprendre.ecranMethode(main);
      case 'sujets': return REV.Apprendre.ecranSujets(main);
      case 'glossaire': return REV.Outils2.ecranGlossaire(main, a || '');
      case 'examens': return ecranExamens(a === 'tous');
      case 'examen': return ecranExamen(a);
      case 'annales': return ecranAnnales(a || 'bac_maths');
      case 'digipad': return ecranDigipad();
      case 'ia': return ecranIA();
      case 'cahier': return ecranCahier();
      case 'reglages': return ecranReglages();
      case 'profil': return ecranProfil(true);
      default: return ecranDashboard();
    }
  }
  $$('#nav a, #tabbar a[data-route]').forEach((a) => (a.onclick = () => go(a.dataset.route)));
  $('#tab-plus').onclick = () => $('#sidebar').classList.toggle('open');
  document.addEventListener('click', (e) => { const sb = $('#sidebar'); if (sb.classList.contains('open') && !sb.contains(e.target) && !e.target.closest('#tab-plus')) sb.classList.remove('open'); });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-print]')) window.print(); });
  window.addEventListener('hashchange', router);
  appliquerTheme(); if (REV.Aventure) REV.Aventure.appliquer(); if (REV.Cloud && REV.Comptes.ouvert()) REV.Cloud.brancher(); if (REV.Stats) REV.Stats.demarrer(); majProfilMini(); majSidepad(); router();
})();
