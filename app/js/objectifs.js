/* OBJECTIFS PERSONNELS, NIVEAU (XP) ET BADGES */
(() => {
  const { $, $$, esc, fr } = U; const S = REV.Store;
  const icon = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  const TYPES = {
    questions: { nom: 'Répondre à des questions', unite: 'questions', periodes: ['jour', 'semaine'] },
    flashcards: { nom: 'Réviser des flashcards', unite: 'cartes', periodes: ['jour', 'semaine'] },
    pomodoro: { nom: 'Faire des séances Pomodoro', unite: 'séances', periodes: ['jour', 'semaine'] },
    jeux: { nom: 'Jouer à des mini-jeux', unite: 'parties', periodes: ['jour', 'semaine'] },
    defis: { nom: 'Faire le défi du jour', unite: 'défis', periodes: ['semaine'] },
    chapitre: { nom: 'Maîtriser un chapitre', unite: '% de maîtrise', periodes: ['date'] },
    note: { nom: 'Obtenir une note à un contrôle', unite: '/20', periodes: ['date'] },
  };
  /* jours de la période en cours : aujourd'hui, ou la semaine du lundi au dimanche */
  const joursPeriode = (per) => { const t = U.today(); if (per !== 'semaine') return [t]; const d = new Date(t + 'T12:00:00'); const dec = (d.getDay() + 6) % 7; return Array.from({ length: dec + 1 }, (_, i) => U.ajouterJours(t, -i)); };
  const cleePeriode = (o) => (o.periode === 'semaine' ? 's' + joursPeriode('semaine').slice(-1)[0] : o.periode === 'jour' ? 'j' + U.today() : 'fin');
  function valeur(o) {
    const d = S.d; const jours = joursPeriode(o.periode); const somme = (obj) => jours.reduce((a, j) => a + (obj[j] || 0), 0);
    switch (o.type) {
      case 'questions': return somme(d.compteJour);
      case 'flashcards': return somme(d.cartesJour);
      case 'pomodoro': return somme(d.pomodoro);
      case 'jeux': return d.jeux.filter((x) => jours.includes(x.date)).length;
      case 'defis': return jours.filter((j) => d.defis[j] !== undefined).length;
      case 'chapitre': return S.maitrise(o.chap) || 0;
      case 'note': return d.historique.filter((h) => h.date >= o.cree).reduce((a, h) => Math.max(a, h.note), 0);
      default: return 0;
    }
  }
  const BADGES = [
    ['premier', 'Premier pas', 'Répondre à sa première question', (d) => Object.values(d.compteJour).reduce((a, b) => a + b, 0) >= 1],
    ['cent', 'Centurion', '100 questions au total', (d) => Object.values(d.compteJour).reduce((a, b) => a + b, 0) >= 100],
    ['mille', 'Infatigable', '1 000 questions au total', (d) => Object.values(d.compteJour).reduce((a, b) => a + b, 0) >= 1000],
    ['serie7', 'Une semaine d\'affilée', 'Réviser 7 jours de suite', () => S.serie() >= 7],
    ['serie30', 'Un mois d\'affilée', 'Réviser 30 jours de suite', () => S.serie() >= 30],
    ['niveau', 'Point de départ', 'Passer le quiz de niveau', (d) => d.niveauFait],
    ['suivi', 'À jour', 'Indiquer où en est son cours ou importer le Digipad', (d) => Object.keys(d.suivi || {}).length >= 3 || !!d.digipadSync],
    ['defi5', 'Régulier', 'Faire 5 défis du jour', (d) => Object.keys(d.defis).length >= 5],
    ['joueur', 'Joueur', 'Jouer 10 parties de mini-jeux', (d) => d.jeux.length >= 10],
    ['erreurs', 'Rien ne m\'échappe', 'Corriger 10 erreurs du carnet', (d) => (d.erreursCorrigees || 0) >= 10],
    ['maitre', 'Maître d\'un chapitre', 'Atteindre 90 % de maîtrise sur un chapitre (10 réponses ou plus)', (d) => Object.values(d.progres).some((p) => p.recents.length >= 10 && p.recents.reduce((a, b) => a + b, 0) / p.recents.length >= 0.9)],
    ['seize', 'Mention très bien', 'Obtenir au moins 16/20 à un contrôle', (d) => d.historique.some((h) => h.note >= 16)],
    ['aventure', 'Aventurier(e)', 'Terminer une leçon du mode Aventure', (d) => ((d.aventure || {}).lecons || 0) >= 1],
    ['boss', 'Tueur de boss', 'Battre un boss en Aventure', (d) => ((d.aventure || {}).boss || 0) >= 1],
    ['etoiles30', 'Ciel étoilé', 'Réunir 30 étoiles en Aventure', (d) => Object.values((d.aventure || {}).etoiles || {}).reduce((a, b) => a + b, 0) >= 30],
    ['objectif', 'Objectif atteint', 'Atteindre un de ses objectifs', (d) => d.objectifs.some((o) => Object.keys(o.atteints || {}).length)],
  ];
  /* vérifie objectifs et badges ; récompense une seule fois chaque réussite */
  function verifier(silence) {
    const d = S.d; let change = false;
    for (const o of d.objectifs) { const k = cleePeriode(o); o.atteints ||= {}; if (!o.atteints[k] && valeur(o) >= o.cible) { o.atteints[k] = U.today(); d.xp += 40; change = true; if (!silence) U.toast(`Objectif atteint : ${TYPES[o.type].nom.toLowerCase()} (+40 XP)`); } }
    for (const [id, nom, , test] of BADGES) if (!d.badges.includes(id) && test(d)) { d.badges.push(id); d.xp += 25; change = true; if (!silence) U.toast(`Badge obtenu : ${nom} (+25 XP)`); }
    if (change) S.save();
  }
  const barre = (p) => `<div class="bar"><i style="width:${Math.min(100, Math.max(0, p))}%"></i></div>`;
  const ligne = (o) => {
    const v = valeur(o), T = TYPES[o.type]; const ok = v >= o.cible; const pct = (100 * v) / o.cible;
    const per = o.periode === 'jour' ? 'aujourd\'hui' : o.periode === 'semaine' ? 'cette semaine' : `avant le ${new Date(o.echeance + 'T12:00:00').toLocaleDateString('fr-FR')}`;
    const titre = o.type === 'chapitre' ? `Maîtriser « ${(REV.trouverChap(o.chap) || { c: { t: '?' } }).c.t} » à ${o.cible} %` : o.type === 'note' ? `Avoir au moins ${o.cible}/20 à un contrôle` : `${o.cible} ${T.unite} ${o.periode === 'jour' ? 'par jour' : 'par semaine'}`;
    const retard = o.periode === 'date' && !ok && o.echeance < U.today();
    return { v, ok, html: `<div class="jour"><div class="row"><b style="flex:1">${esc(titre)}</b>${ok ? '<span class="tag ok">atteint</span>' : retard ? '<span class="tag ko">échéance passée</span>' : ''}</div>
      <div class="row"><div style="flex:1">${barre(pct)}</div><span class="note">${o.type === 'note' ? fr(v, 1) : v} / ${o.cible} · ${per}</span></div></div>` };
  };
  function blocAccueil() {
    const lv = S.niveauXp(); const os = S.d.objectifs.slice(0, 3);
    return `<div class="card big"><div class="row"><h3 style="margin:0;flex:1">Mes objectifs</h3><a class="btn ghost small" href="#objectifs">Gérer</a></div>
      <div class="row" style="margin:8px 0"><span class="tag acc">Niveau ${lv.n}</span><div style="flex:1">${barre(lv.pct)}</div><span class="note">${lv.reste} XP avant le niveau ${lv.n + 1}</span></div>
      ${os.length ? os.map((o) => ligne(o).html).join('') : '<p class="note" style="margin:0">Fixe-toi un objectif : un nombre de questions par jour, un chapitre à maîtriser avant une date, une note à atteindre…</p>'}</div>`;
  }
  function ecran(main) {
    verifier(true);
    const lv = S.niveauXp(); const p = S.d.profil;
    const chs = REV.matieresDuProfil(p).flatMap((m) => REV.chapitres(m, p.niveau).map((c) => [c.id, `${(REV.matieres[m] || {}).nom} — ${c.t}`]));
    main.innerHTML = `<div class="page-head"><h1>Objectifs</h1><p class="sub" style="margin:0">Des objectifs précis et réalistes aident à tenir dans la durée. Chaque objectif atteint rapporte 40 XP, chaque badge 25 XP.</p></div>
      <div class="grid" style="margin-bottom:18px"><div class="card stat"><span class="overline">Niveau</span><div class="val">${lv.n}</div>${barre(lv.pct)}<span class="det">${lv.xp} XP · encore ${lv.reste} XP</span></div>
        <div class="card stat"><span class="overline">Badges</span><div class="val">${S.d.badges.length} / ${BADGES.length}</div></div>
        <div class="card stat"><span class="overline">Série</span><div class="val">${S.serie()} j</div></div></div>
      <div class="grid cols-2"><div class="card big"><h3 style="margin-top:0">Mes objectifs</h3>
        ${S.d.objectifs.length ? S.d.objectifs.map((o, i) => `<div style="position:relative">${ligne(o).html}<button class="btn small sec" data-del="${i}" style="position:absolute;right:0;top:6px" aria-label="Supprimer">${icon('x')}</button></div>`).join('') : '<p class="note">Aucun objectif pour l\'instant.</p>'}</div>
        <div class="card big"><h3 style="margin-top:0">Nouvel objectif</h3><div style="display:grid;gap:10px">
          <label>Type <select id="ob-type" style="width:100%">${Object.entries(TYPES).map(([k, t]) => `<option value="${k}">${esc(t.nom)}</option>`).join('')}</select></label>
          <label id="ob-chap-l" hidden>Chapitre <select id="ob-chap" style="width:100%">${chs.map(([id, t]) => `<option value="${id}">${esc(t)}</option>`).join('')}</select></label>
          <div class="row"><label>Valeur <input type="number" id="ob-cible" min="1" value="20" style="width:100px"></label><span class="note" id="ob-unite">questions</span></div>
          <label id="ob-per-l">Période <select id="ob-per"><option value="jour">par jour</option><option value="semaine">par semaine</option></select></label>
          <label id="ob-date-l" hidden>Échéance <input type="date" id="ob-date"></label>
          <button class="btn" id="ob-add">${icon('plus')}Ajouter</button></div></div></div>
      <h2>Badges</h2><div class="grid">${BADGES.map(([id, nom, desc]) => { const a = S.d.badges.includes(id); return `<div class="card" style="${a ? 'border-left:4px solid var(--ok)' : 'opacity:.6'}"><b>${esc(nom)}</b><p class="note" style="margin:4px 0 0">${esc(desc)}</p>${a ? '<span class="tag ok">obtenu</span>' : ''}</div>`; }).join('')}</div>`;
    const maj = () => { const t = $('#ob-type').value; const T = TYPES[t]; $('#ob-unite').textContent = T.unite; $('#ob-chap-l').hidden = t !== 'chapitre';
      const date = T.periodes.includes('date'); $('#ob-per-l').hidden = date; $('#ob-date-l').hidden = !date;
      $('#ob-per').innerHTML = T.periodes.filter((x) => x !== 'date').map((x) => `<option value="${x}">par ${x}</option>`).join('');
      $('#ob-cible').value = { questions: 20, flashcards: 20, pomodoro: 3, jeux: 3, defis: 5, chapitre: 80, note: 14 }[t]; };
    $('#ob-type').onchange = maj; maj();
    $('#ob-add').onclick = () => {
      const type = $('#ob-type').value; const T = TYPES[type]; const cible = Math.max(1, +$('#ob-cible').value || 1);
      const o = { id: 'o' + Date.now().toString(36), type, cible, cree: new Date().toISOString(), periode: T.periodes.includes('date') ? 'date' : $('#ob-per').value };
      if (o.periode === 'date') { o.echeance = $('#ob-date').value; if (!o.echeance) return U.toast('Choisis une échéance'); }
      if (type === 'chapitre') o.chap = $('#ob-chap').value;
      if ((type === 'chapitre' && cible > 100) || (type === 'note' && cible > 20)) return U.toast('Valeur trop grande');
      S.d.objectifs.push(o); S.save(); ecran(main);
    };
    $$('[data-del]', main).forEach((b) => (b.onclick = () => { S.d.objectifs.splice(+b.dataset.del, 1); S.save(); ecran(main); }));
  }
  REV.Objectifs = { ecran, verifier, blocAccueil, BADGES };
})();
