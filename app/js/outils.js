/* OUTILS : flashcards (répétition espacée), planning et compte à rebours, Pomodoro, recherche globale, graphique */
REV.Outils = (() => {
  const { $, $$, esc, fr } = U; const S = REV.Store;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const icMat = (m) => REV.mono(m);

  /* ================= FLASHCARDS ================= */
  /* cartes = notions [terme, définition] des chapitres du profil (+ niveaux précédents si demandé) */
  const toutesCartes = (filtreMat) => {
    const p = S.d.profil; const out = [];
    for (const m of REV.matieresDuProfil(p)) {
      if (filtreMat && filtreMat !== m) continue;
      for (const c of REV.chapitres(m, p.niveau)) (c.n || []).forEach(([t, d], i) => out.push({ id: `${c.id}#${i}`, terme: t, def: d, chap: c, m }));
    }
    return out;
  };
  /* planification simplifiée façon SM-2 */
  const noter = (id, q) => { // q : 0 à revoir, 1 difficile, 2 bien, 3 facile
    const s = (S.d.srs[id] ||= { e: 2.5, i: 0, n: 0, due: U.today() });
    if (q === 0) { s.n = 0; s.i = 0; s.e = Math.max(1.3, s.e - 0.2); }
    else if (q === 1) { s.i = Math.max(1, Math.round((s.i || 1) * 1.2)); s.e = Math.max(1.3, s.e - 0.15); s.n++; }
    else if (q === 2) { s.i = s.n === 0 ? 1 : s.n === 1 ? 3 : Math.round(s.i * s.e); s.n++; }
    else { s.i = s.n === 0 ? 4 : Math.round(Math.max(4, s.i * s.e * 1.3)); s.e += 0.15; s.n++; }
    s.due = U.ajouterJours(U.today(), s.i); S.save();
    return s.i;
  };
  const intervalles = (id) => { // aperçu des intervalles pour chaque bouton
    const s = S.d.srs[id] || { e: 2.5, i: 0, n: 0 };
    return [0, Math.max(1, Math.round((s.i || 1) * 1.2)), s.n === 0 ? 1 : s.n === 1 ? 3 : Math.round(s.i * s.e), s.n === 0 ? 4 : Math.round(Math.max(4, s.i * s.e * 1.3))];
  };
  const NOUV_MAX = 20;
  const aReviser = (filtreMat) => {
    const all = toutesCartes(filtreMat); const t = U.today();
    const dues = all.filter((c) => S.d.srs[c.id] && S.d.srs[c.id].due <= t);
    const dejaNouv = S.d.nouvellesJour[t] || 0;
    const nouv = U.shuffle(all.filter((c) => !S.d.srs[c.id])).slice(0, Math.max(0, NOUV_MAX - dejaNouv));
    return { dues, nouv, total: all.length };
  };
  function ecranFlashcards(main, filtre) {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p).filter((m) => toutesCartes(m).length);
    const { dues, nouv, total } = aReviser(filtre);
    let file = [...U.shuffle(dues), ...nouv]; const nbDepart = file.length; let faites = 0;
    main.innerHTML = `<h1>Flashcards</h1><p class="sub">Répétition espacée : chaque carte revient juste avant que tu l'oublies. ${total} notions disponibles pour ton profil.</p>
      <div class="tabs"><button data-f="" class="${!filtre ? 'on' : ''}">Toutes</button>${mats.map((m) => `<button data-f="${m}" class="${filtre === m ? 'on' : ''}">${icMat(m)} ${esc(nomMat(m))}</button>`).join('')}</div>
      <div class="grid cols-2"><div id="fc-zone"></div>
      <div class="card big"><h3>Ton paquet</h3>
        <div class="hbar"><span class="lbl">À revoir aujourd'hui</span><b>${dues.length}</b></div>
        <div class="hbar"><span class="lbl">Nouvelles cartes (max ${NOUV_MAX}/jour)</span><b>${nouv.length}</b></div>
        <div class="hbar"><span class="lbl">Cartes déjà apprises</span><b>${toutesCartes(filtre).filter((c) => S.d.srs[c.id]).length}</b></div>
        <p class="note">Astuce : réponds dans ta tête (ou sur une feuille) AVANT de retourner la carte. Espace ou clic = retourner ; touches 1 à 4 = noter.</p></div></div>`;
    $$('[data-f]', main).forEach((b) => (b.onclick = () => ecranFlashcards(main, b.dataset.f)));
    const zone = $('#fc-zone', main);
    const suivante = () => {
      if (!file.length) {
        zone.innerHTML = `<div class="card big" style="text-align:center"><div style="font-size:48px"></div><h2>Paquet terminé pour aujourd'hui</h2><p class="note">${faites} carte(s) révisée(s). Reviens demain : les cartes reviendront au bon moment.</p><a class="btn" href="#classe">Revoir une notion avec la prof</a></div>`;
        return;
      }
      const c = file[0]; const iv = intervalles(c.id); const nouvelle = !S.d.srs[c.id];
      const lbl = (j) => (j === 0 ? '< 1 min' : j === 1 ? '1 j' : `${j} j`);
      zone.innerHTML = `<div class="row" style="margin-bottom:10px"><div class="bar" style="flex:1"><i style="width:${(100 * faites) / Math.max(1, nbDepart)}%"></i></div><span class="note">${faites} / ${nbDepart} · ${icMat(c.m)} ${esc(nomMat(c.m))}${nouvelle ? ' · <span class="tag corail">nouvelle</span>' : ''}</span></div>
        <div class="flash" id="fc"><div class="flash-in">
          <div class="flash-face"><span class="overline">${esc(c.chap.t)}</span><div class="terme">${esc(c.terme)}</div><span class="note">Clique ou appuie sur Espace pour voir la réponse</span></div>
          <div class="flash-face back"><span class="overline">${esc(c.terme)}</span><div class="def">${esc(c.def)}</div></div>
        </div></div>
        <div class="row" style="justify-content:center;margin-top:14px" id="fc-notes">
          <button class="btn sec" data-q="0">À revoir · ${lbl(iv[0])}</button><button class="btn sec" data-q="1">Difficile · ${lbl(iv[1])}</button>
          <button class="btn ghost" data-q="2">Bien · ${lbl(iv[2])}</button><button class="btn" data-q="3">Facile · ${lbl(iv[3])}</button></div>
        <div class="row" style="justify-content:center;margin-top:8px"><a class="note" href="#classe/notion/${encodeURIComponent(c.chap.id)}/${encodeURIComponent(c.terme)}">Je ne comprends pas cette notion</a></div>`;
      $('#fc', zone).onclick = () => $('#fc', zone).classList.toggle('flip');
      $$('[data-q]', zone).forEach((b) => (b.onclick = () => repondre(+b.dataset.q)));
    };
    const repondre = (q) => {
      const c = file.shift(); if (!c) return;
      if (!S.d.srs[c.id]) { const t = U.today(); S.d.nouvellesJour[t] = (S.d.nouvellesJour[t] || 0) + 1; }
      noter(c.id, q); REV.Store.noter(c.chap.id, q >= 2); S.d.cartesJour[U.today()] = (S.d.cartesJour[U.today()] || 0) + 1; S.save();
      if (q === 0) file.splice(Math.min(file.length, 3), 0, c); else faites++;
      suivante();
    };
    const clavier = (e) => {
      if (!document.body.contains(zone)) return document.removeEventListener('keydown', clavier);
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); const f = $('#fc', zone); if (f) f.classList.toggle('flip'); }
      if (['1', '2', '3', '4'].includes(e.key) && $('#fc', zone)) repondre(+e.key - 1);
    };
    document.addEventListener('keydown', clavier);
    suivante();
  }

  /* ================= PLANNING ================= */
  const joursAvant = (d) => U.daysBetween(U.today(), d);
  const prochainExamen = () => (S.d.examensDates || []).filter((e) => joursAvant(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
  /* priorités : chapitres peu maîtrisés / jamais vus, pondérés par la fréquence dans les annales quand on la connaît */
  /* « où j'en suis » : un chapitre pas encore vu en classe n'est pas proposé ; celui en cours passe en premier.
     Si l'élève a renseigné le suivi d'une matière, ses chapitres sans statut sont considérés comme pas encore vus. */
  const priorites = () => {
    const p = S.d.profil; const out = []; const suivi = S.d.suivi || {};
    for (const m of REV.matieresDuProfil(p)) {
      const chs = REV.chapitres(m, p.niveau); const renseigne = chs.some((c) => suivi[c.id]);
      for (const c of chs) {
        const st = suivi[c.id] || (renseigne ? 'pasvu' : null);
        if (st === 'pasvu') continue;
        const x = S.maitrise(c.id); const d = (S.d.progres[c.id] || {}).dernier;
        let score = x === null ? 60 : 100 - x; if (d) score += Math.min(40, U.daysBetween(d, U.today()) * 4);
        if (st === 'encours') score += 35;
        out.push({ m, c, x, score, st });
      }
    }
    return out.sort((a, b) => b.score - a.score);
  };
  function planSemaine() {
    const pr = priorites(); const jours = []; const nbCartes = aReviser().dues.length;
    const vus = new Set(); let k = 0;
    for (let j = 0; j < 7; j++) {
      const date = U.ajouterJours(U.today(), j); const items = [];
      const parMat = new Set();
      while (items.length < 3 && k < pr.length * 2) { const it = pr[k % pr.length]; k++; if (vus.has(it.c.id) || parMat.has(it.m)) continue; vus.add(it.c.id); parMat.add(it.m); items.push(it); }
      jours.push({ date, items, cartes: j === 0 ? nbCartes : null });
    }
    return jours;
  }
  function ecranPlanning(main) {
    const ex = (S.d.examensDates || []).slice().sort((a, b) => a.date.localeCompare(b.date));
    const pro = prochainExamen(); const plan = planSemaine();
    const nomJour = (d) => { const j = U.daysBetween(U.today(), d); return j === 0 ? "Aujourd'hui" : j === 1 ? 'Demain' : new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' }); };
    main.innerHTML = `<h1>Planning</h1><p class="sub">Ton programme de la semaine, calculé à partir de tes résultats (chapitres faibles ou pas revus depuis longtemps), et le compte à rebours de tes examens.</p>
      <div class="grid cols-2"><div class="card big"><h3>Cette semaine</h3>
        ${plan.map((j) => `<div class="jour"><b>${esc(nomJour(j.date))}</b>${j.cartes ? ` <span class="tag acc">${j.cartes} flashcards</span>` : ''}
          <div>${j.items.map((it) => `<a class="tag" href="#chap/${it.c.id}">${icMat(it.m)} ${esc(it.c.t)}</a>`).join('') || '<span class="note">Rien de prévu</span>'}</div></div>`).join('')}</div>
      <div><div class="card big"><h3>Mes examens</h3>
        ${pro ? `<div class="countdown"><b>${joursAvant(pro.date)}</b><span>jours avant<br><b style="font-size:15px;color:#fff">${esc(pro.nom)}</b></span></div>` : '<p class="note">Ajoute la date de ton prochain examen pour voir le compte à rebours.</p>'}
        ${ex.map((e, i) => `<div class="jour row"><span style="flex:1"><b>${esc(e.nom)}</b><br><span class="note">${new Date(e.date + 'T12:00:00').toLocaleDateString('fr-FR', { dateStyle: 'long' })} · ${joursAvant(e.date) >= 0 ? 'dans ' + joursAvant(e.date) + ' j' : 'passé'}</span></span><button class="btn small sec" data-del="${i}">✕</button></div>`).join('')}
        <div class="row" style="margin-top:10px"><input id="ex-nom" placeholder="Ex : Bac de maths" list="ex-liste" style="flex:1"><datalist id="ex-liste">${REV.examens.map((e) => `<option value="${esc(e.nom)}">`).join('')}</datalist><input type="date" id="ex-date"><button class="btn" id="ex-add">Ajouter</button></div>
        <p class="note">Les dates officielles sont publiées par le ministère / les concours : vérifie-les avant de les saisir.</p></div>
        <div class="card big" style="margin-top:16px">${blocPomodoro()}</div></div></div>`;
    $('#ex-add', main).onclick = () => { const nom = $('#ex-nom', main).value.trim(), date = $('#ex-date', main).value; if (!nom || !date) return U.toast('Nom et date requis'); S.d.examensDates.push({ nom, date }); S.save(); ecranPlanning(main); };
    $$('[data-del]', main).forEach((b) => (b.onclick = () => { S.d.examensDates.splice(S.d.examensDates.indexOf(ex[+b.dataset.del]), 1); S.save(); ecranPlanning(main); }));
    brancherPomodoro(main);
  }

  /* ================= POMODORO ================= */
  const P = { mode: 'travail', fin: null, restant: 25 * 60, travail: 25, pause: 5, tick: null };
  try { Object.assign(P, JSON.parse(localStorage.getItem('revisio.pomo') || '{}'), { tick: null }); } catch { /* rien */ }
  const sauverP = () => { try { const { tick, ...x } = P; localStorage.setItem('revisio.pomo', JSON.stringify(x)); } catch { /* rien */ } };
  const restant = () => (P.fin ? Math.max(0, Math.round((P.fin - Date.now()) / 1000)) : P.restant);
  const bip = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.25, 0.5].forEach((t) => { const o = a.createOscillator(); const g = a.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + 0.15); }); } catch { /* son indisponible */ } };
  function tickP() {
    const r = restant();
    const mini = $('#mini-pomo'); if (mini) { mini.classList.toggle('on', !!P.fin); $('#mini-pomo-t').textContent = U.fmtTime(r); $('#mini-pomo-lbl').textContent = P.mode === 'travail' ? 'Travail' : 'Pause'; }
    $$('.pomo-time').forEach((x) => (x.textContent = U.fmtTime(r))); $$('.pomo-mode').forEach((x) => (x.textContent = P.mode === 'travail' ? 'Concentration' : 'Pause'));
    $$('.pomo-go').forEach((x) => (x.textContent = P.fin ? 'Pause' : '▶ Démarrer'));
    if (P.fin && r <= 0) {
      if (P.mode === 'travail') { const t = U.today(); S.d.pomodoro[t] = (S.d.pomodoro[t] || 0) + 1; if (!S.d.jours.includes(t)) S.d.jours.push(t); S.save(); }
      bip(); U.toast(P.mode === 'travail' ? 'Fin de la séance : pause de quelques minutes.' : 'Fin de la pause.');
      P.mode = P.mode === 'travail' ? 'pause' : 'travail'; P.restant = (P.mode === 'travail' ? P.travail : P.pause) * 60; P.fin = Date.now() + P.restant * 1000; sauverP();
    }
  }
  const demarrer = () => { if (P.fin) { P.restant = restant(); P.fin = null; } else P.fin = Date.now() + restant() * 1000; sauverP(); tickP(); };
  const reinit = () => { P.fin = null; P.mode = 'travail'; P.restant = P.travail * 60; sauverP(); tickP(); };
  setInterval(tickP, 1000);
  function blocPomodoro() {
    return `<h3>Minuteur Pomodoro</h3><div class="pomo-mode note"></div><div class="pomo-time">${U.fmtTime(restant())}</div>
      <div class="row"><button class="btn pomo-go">▶ Démarrer</button><button class="btn sec pomo-reset">↺</button>
      <select class="pomo-duree">${[[25, 5], [45, 10], [50, 10], [15, 3]].map(([a, b]) => `<option value="${a}-${b}" ${P.travail === a ? 'selected' : ''}>${a} / ${b} min</option>`).join('')}</select></div>
      <p class="note">${S.d.pomodoro[U.today()] || 0} session(s) terminée(s) aujourd'hui. Le minuteur continue dans la barre latérale.</p>`;
  }
  function brancherPomodoro(el) {
    $$('.pomo-go', el).forEach((b) => (b.onclick = demarrer)); $$('.pomo-reset', el).forEach((b) => (b.onclick = reinit));
    $$('.pomo-duree', el).forEach((s) => (s.onchange = () => { const [a, b] = s.value.split('-').map(Number); P.travail = a; P.pause = b; reinit(); }));
    tickP();
  }

  /* ================= RECHERCHE GLOBALE (Ctrl+K) ================= */
  let index = null;
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const construireIndex = () => {
    index = [];
    for (const { m, n, c } of REV.toutesLesCles()) {
      const lieu = `${nomMat(m)} · ${(REV.niveaux.find((x) => x.id === n) || { nom: n }).nom}`;
      index.push({ ic: icMat(m), t: c.t, s: lieu, h: '#chap/' + c.id, k: norm(c.t + ' ' + (c.k || []).join(' ')) });
      (c.n || []).forEach(([t, d]) => index.push({ notion: true, ic: '<span class="tag">notion</span>', t, s: `${d.slice(0, 90)}${d.length > 90 ? '…' : ''} — ${c.t}`, h: '#chap/' + c.id, k: norm(t + ' ' + d) }));
    }
    for (const g of Object.values(REV.G)) index.push({ ic: '<span class="tag">exercice</span>', t: g.nom, s: 'Exercices générés · ' + g.niveau, h: '#entrainement/' + g.id, k: norm(g.nom) });
    for (const e of REV.examens) index.push({ ic: '<span class="tag">examen</span>', t: e.nom, s: e.type, h: '#examen/' + e.id, k: norm(e.nom) });
  };
  function ouvrirRecherche() {
    if (!index) construireIndex();
    const modal = $('#search-modal'), inp = $('#search-input'), res = $('#search-res'); let sel = 0, items = [];
    modal.classList.add('on'); inp.value = ''; inp.focus();
    const rendu = () => {
      const q = norm(inp.value.trim());
      const mots = q.split(/\s+/).filter(Boolean);
      items = q ? index.filter((x) => mots.every((m) => x.k.includes(m))).sort((a, b) => (norm(b.t).startsWith(q) - norm(a.t).startsWith(q)) || (!!a.notion - !!b.notion)).slice(0, 40) : [];
      sel = 0;
      res.innerHTML = items.length ? items.map((x, i) => `<a href="${x.h}" class="${i === 0 ? 'sel' : ''}"><span>${x.ic}</span><span><b>${esc(x.t)}</b><br><span class="note">${esc(x.s)}</span></span></a>`).join('')
        : `<p class="note" style="padding:12px">${q ? 'Aucun résultat. Tu peux poser la question en cours particulier.' : 'Tape un mot : « dérivée », « Kepler », « subjonctif », « guerre froide »…'}</p>`;
    };
    inp.oninput = rendu; rendu();
    inp.onkeydown = (e) => {
      const as = $$('a', res);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(as.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); as.forEach((a, i) => a.classList.toggle('sel', i === sel)); as[sel] && as[sel].scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter' && as[sel]) { location.hash = as[sel].getAttribute('href'); fermer(); }
      if (e.key === 'Escape') fermer();
    };
    res.onclick = (e) => { if (e.target.closest('a')) fermer(); };
  }
  const fermer = () => $('#search-modal').classList.remove('on');
  $('#search-modal').addEventListener('click', (e) => { if (e.target.id === 'search-modal') fermer(); });
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ouvrirRecherche(); } });

  /* ================= GRAPHIQUE (notes des derniers contrôles) ================= */
  function graphique(notes) {
    if (notes.length < 2) return '<p class="note">Fais au moins deux contrôles pour voir ta courbe de progression.</p>';
    const W = 600, H = 160, p = 24; const n = notes.length;
    const x = (i) => p + (i * (W - 2 * p)) / (n - 1), y = (v) => H - p - (v / 20) * (H - 2 * p);
    const pts = notes.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Évolution des notes">
      ${[0, 10, 20].map((v) => `<line x1="${p}" x2="${W - p}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-dasharray="${v === 10 ? '4 4' : ''}"/><text x="2" y="${y(v) + 4}" font-size="11" fill="var(--muted)">${v}</text>`).join('')}
      <polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      ${notes.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--panel)" stroke="var(--accent)" stroke-width="2"><title>${fr(v, 1)}/20</title></circle>`).join('')}</svg>`;
  }

  return { ecranFlashcards, ecranPlanning, aReviser, prochainExamen, joursAvant, priorites, blocPomodoro, brancherPomodoro, ouvrirRecherche, graphique, toutesCartes };
})();
