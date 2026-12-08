/* ENTRAÎNEMENT À L'ORAL : oral du bac de français, Grand oral, prise de parole éclair.
   Minuteur par phase (comme à l'examen), questions du jury, question de grammaire tirée du texte,
   enregistrement de la voix (pour se réécouter), transcription en direct (Chrome / Edge) avec comptage des tics de langage,
   grille d'auto-évaluation et, si une clé IA est enregistrée, évaluation par l'IA. */
REV.Oral = (() => {
  const { $, $$, esc, shuffle, pick, fmtTime } = U;
  const S = REV.Store;
  const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
  const TICS = ['euh', 'heu', 'du coup', 'en fait', 'genre', 'voilà', 'bah', 'ben', 'bref', 'tu vois', 'en gros', 'quoi'];

  const EPREUVES = {
    francais: {
      nom: 'Oral du bac de français', court: 'Bac de français',
      desc: '30 min de préparation, puis 12 min sur le texte (lecture, explication linéaire, grammaire) et 8 min sur l’œuvre de ton choix (présentation et entretien).',
      prep: 30,
      phases: [
        { id: 'lecture', nom: 'Lecture expressive', min: 2, aide: 'Lis le texte à voix haute, distinctement, en respectant la ponctuation et le rythme (liaisons, e muets en poésie).' },
        { id: 'explication', nom: 'Explication linéaire', min: 8, aide: 'Introduction (situation, projet de lecture, mouvements) → explication mouvement par mouvement en citant le texte → conclusion (bilan + ouverture).' },
        { id: 'grammaire', nom: 'Question de grammaire', min: 2, aide: 'Identifie, analyse avec le vocabulaire grammatical précis, puis dis en une phrase ce que cela apporte au sens.' },
        { id: 'oeuvre', nom: 'Présentation de l’œuvre choisie', min: 3, aide: 'Présente l’œuvre (auteur, contexte, enjeux), dis pourquoi tu l’as choisie et ce qu’elle t’a apporté. Sois personnel et précis.' },
        { id: 'entretien', nom: 'Entretien avec l’examinateur', min: 5, aide: 'Réponds en développant, avec des exemples tirés de l’œuvre. Clique sur « Question suivante » pour une nouvelle question.' },
      ],
      grille: [['Lecture', 2], ['Explication linéaire (compréhension, analyse précise)', 8], ['Grammaire', 2], ['Présentation de l’œuvre', 3], ['Entretien (réactivité, argumentation)', 3], ['Expression orale (voix, débit, regard)', 2]],
    },
    grandoral: {
      nom: 'Grand oral', court: 'Grand oral',
      desc: '20 min de préparation, puis 5 min de présentation sans notes, 10 min d’échange avec le jury et 5 min sur ton projet d’orientation.',
      prep: 20,
      phases: [
        { id: 'expose', nom: 'Présentation de la question', min: 5, aide: 'Debout, sans notes : accroche, question et pourquoi tu l’as choisie, annonce du plan, développement, réponse claire.' },
        { id: 'echange', nom: 'Échange avec le jury', min: 10, aide: 'Le jury approfondit : réponds précisément, appuie-toi sur tes connaissances de spécialité. « Question suivante » pour en tirer une autre.' },
        { id: 'projet', nom: 'Projet d’orientation', min: 5, aide: 'Relie ta question à ton parcours et à ton projet : étapes franchies, ce que tu en as appris, la suite.' },
      ],
      grille: [['Qualité orale (voix, débit, posture)', 4], ['Prise de parole en continu (exposé)', 4], ['Qualité des connaissances', 4], ['Interaction avec le jury', 4], ['Argumentation et construction', 4]],
    },
    eclair: {
      nom: 'Prise de parole éclair', court: 'Parole éclair',
      desc: 'Un sujet au hasard, 1 minute pour réfléchir, 2 minutes pour parler sans t’arrêter. Idéal pour s’échauffer et réduire les « euh ».',
      prep: 1,
      phases: [{ id: 'parole', nom: 'Parle sans t’arrêter', min: 2, aide: 'Annonce ton idée principale, donne deux arguments avec un exemple chacun, conclus. Si tu bloques, reformule au lieu de dire « euh ».' }],
      grille: [['Clarté de l’idée principale', 5], ['Arguments et exemples', 5], ['Fluidité (peu d’hésitations)', 5], ['Voix et débit', 5]],
    },
  };
  const QUESTIONS = {
    francais: ['Pourquoi avez-vous choisi cette œuvre ?', 'Quel passage vous a le plus marqué, et pourquoi ?', 'Quel personnage vous semble le plus intéressant ?', 'Quel lien faites-vous avec le parcours associé étudié en classe ?', 'Cette œuvre vous paraît-elle encore actuelle ? Pourquoi ?', 'Comment comprenez-vous le titre de l’œuvre ?', 'Si vous deviez convaincre un ami de la lire, que lui diriez-vous ?', 'Quelle est la place de cette œuvre dans le mouvement littéraire de son époque ?', 'Avez-vous lu d’autres œuvres de cet auteur ou sur le même thème ?', 'Qu’est-ce qui vous a surpris ou dérangé dans cette œuvre ?', 'Comment l’auteur construit-il la tension ou l’émotion ?', 'Quelle scène adapteriez-vous au cinéma, et comment ?', 'La fin de l’œuvre vous a-t-elle satisfait ?', 'En quoi le style de l’auteur est-il reconnaissable ?'],
    echange: ['Pouvez-vous définir précisément la notion centrale de votre question ?', 'Pouvez-vous donner un exemple concret à l’appui de votre réponse ?', 'Quelle est la principale limite de votre raisonnement ?', 'Quelles sources avez-vous utilisées ? Sont-elles fiables ?', 'Quel lien faites-vous avec votre seconde spécialité ?', 'Comment nuanceriez-vous votre conclusion ?', 'Qu’est-ce qui vous a le plus surpris pendant vos recherches ?', 'Comment expliqueriez-vous cela à un élève de seconde ?', 'Quel chiffre ou quelle donnée retenez-vous en priorité ?', 'Votre réponse serait-elle la même dans vingt ans ?', 'Quel débat existe autour de ce sujet ?', 'Pourquoi avoir formulé la question ainsi ?'],
    projet: ['Pourquoi cette orientation ?', 'Quelles démarches avez-vous déjà faites (salons, stages, immersions) ?', 'Quel lien entre votre question et votre projet ?', 'Que ferez-vous si votre premier vœu n’est pas retenu ?', 'Quelles qualités ce métier ou ces études demandent-ils ?', 'Comment voyez-vous votre parcours dans cinq ans ?'],
  };
  const SUJETS_ECLAIR = ['Faut-il interdire le téléphone portable au lycée ?', 'Un livre, un film ou une série qui t’a marqué', 'Les réseaux sociaux rendent-ils plus seul ?', 'Faut-il rendre les transports en commun gratuits ?', 'Le meilleur conseil qu’on t’ait donné', 'Peut-on apprendre seul grâce à Internet ?', 'Le sport doit-il avoir plus de place à l’école ?', 'L’intelligence artificielle va-t-elle changer les études ?', 'Faut-il voyager loin pour découvrir le monde ?', 'Un métier que tu aimerais découvrir et pourquoi', 'La semaine de quatre jours au lycée : bonne idée ?', 'Faut-il manger moins de viande ?', 'Lire est-il encore utile à l’heure des vidéos ?', 'Le droit de vote à 16 ans ?', 'Ce que tu changerais dans ton lycée', 'La mode est-elle une forme d’expression ?', 'Doit-on tout pardonner à un ami ?', 'Le jeu vidéo est-il une forme d’art ?', 'Vaut-il mieux être doué ou travailleur ?', 'Faut-il avoir peur de l’avenir ?'];

  /* question de grammaire tirée d'une phrase du texte */
  function questionGrammaire(texte) {
    const phrases = (texte || '').replace(/\n+/g, ' ').split(/(?<=[.!?…])\s+/).map((p) => p.trim()).filter((p) => p.split(/\s+/).length >= 5 && p.length < 260);
    if (!phrases.length) return { q: 'Ajoute ton texte pour obtenir une question de grammaire tirée du passage.', aide: '' };
    const avec = (re) => phrases.filter((p) => re.test(p));
    const types = [];
    const inter = avec(/\?/); if (inter.length) types.push(['interrogation', pick(inter), 'Analysez l’interrogation dans la phrase suivante', 'Interrogation totale (réponse oui/non) ou partielle (mot interrogatif) ; directe ou indirecte ; marques : inversion du sujet, « est-ce que », intonation, point d’interrogation.']);
    const neg = avec(/\b(ne|n['’])\s*\S+\s+(pas|plus|jamais|rien|personne|point|guère|aucun)/i); if (neg.length) types.push(['négation', pick(neg), 'Analysez la négation dans la phrase suivante', 'Négation totale (ne… pas) ou partielle (ne… jamais, rien, personne, plus) ; restrictive (ne… que, qui n’est pas une négation) ; place des deux éléments ; effet de sens.']);
    const rel = avec(/\b(qui|que|qu['’]|dont|où|lequel|laquelle|lesquels)\b/i); if (rel.length) types.push(['subordonnées', pick(rel), 'Relevez et analysez les propositions subordonnées de la phrase suivante', 'Subordonnée relative (pronom relatif + antécédent, fonction : complément de l’antécédent) ou conjonctive (complétive : COD du verbe ; circonstancielle : cause, temps, but…). Donne la fonction de chaque proposition.']);
    types.push(['phrase complexe', pick(phrases), 'Analysez la construction de la phrase suivante (propositions, juxtaposition, coordination, subordination)', 'Compte les verbes conjugués = nombre de propositions ; repère les liens : ponctuation (juxtaposition), conjonction de coordination (mais, ou, et, donc, or, ni, car), mot subordonnant ; identifie la principale.']);
    const [type, phrase, consigne, aide] = pick(types);
    return { q: `${consigne} :\n« ${phrase} »`, aide, type };
  }

  /* ---------- écran d'accueil ---------- */
  function ecran(main, mode) {
    if (!S.d.oral || typeof S.d.oral !== 'object' || Array.isArray(S.d.oral)) S.d.oral = {};
    if (mode && EPREUVES[mode]) return preparer(main, mode);
    const hist = S.d.historique.filter((h) => h.type === 'oral').slice(0, 5);
    main.innerHTML = `<h1>S’entraîner à l’oral</h1>
      <p class="sub">Minuteur réglé comme à l’examen, questions du jury, enregistrement de ta voix pour te réécouter${Reco ? ', transcription en direct et compteur de « euh »' : ''}.</p>
      <div class="grid cards-oral">${Object.entries(EPREUVES).map(([k, e]) => `<div class="card"><h3>${esc(e.nom)}</h3><p class="note">${esc(e.desc)}</p><button class="btn" data-ep="${k}">Commencer</button></div>`).join('')}</div>
      <div class="card" style="margin-top:14px"><h3>Conseils</h3><ul>
        <li>Mets-toi debout, regarde un point fixe comme si c’était le jury.</li>
        <li>Enregistre-toi puis réécoute-toi : c’est le moyen le plus rapide de progresser (débit, « euh », voix monotone).</li>
        <li>Pour l’oral de français, prépare d’abord ton analyse dans <a href="#analyse">Analyser un texte</a>.</li></ul></div>
      ${hist.length ? `<div class="card" style="margin-top:14px"><h3>Tes derniers oraux</h3><ul>${hist.map((h) => `<li>${esc(h.titre)} — <b>${U.fr(h.note, 1)}/20</b> <span class="note">${new Date(h.date).toLocaleDateString('fr-FR')}</span></li>`).join('')}</ul></div>` : ''}`;
    $$('[data-ep]', main).forEach((b) => (b.onclick = () => { location.hash = 'oral/' + b.dataset.ep; }));
  }

  /* ---------- préparation (choix du texte / des questions) ---------- */
  function preparer(main, mode) {
    const E = EPREUVES[mode]; const O = S.d.oral;
    const sujetEclair = pick(SUJETS_ECLAIR);
    main.innerHTML = `<p><a href="#oral">← S’entraîner à l’oral</a></p><h1>${esc(E.nom)}</h1><p class="sub">${esc(E.desc)}</p>
      <div class="card">
        ${mode === 'francais' ? `<label>Ton texte (extrait de ton récapitulatif)</label><textarea id="or-texte" rows="9" style="width:100%" placeholder="Colle ici le texte à expliquer (ou prépare-le dans « Analyser un texte »)">${esc(O.texte || '')}</textarea>
          <label style="margin-top:8px;display:block">Œuvre que tu présenteras en 2e partie</label><input id="or-oeuvre" style="width:100%" value="${esc(O.oeuvre || '')}" placeholder="ex. Hugo, Les Contemplations">` : ''}
        ${mode === 'grandoral' ? `<label>Question 1</label><input id="or-q1" style="width:100%" value="${esc(O.q1 || '')}" placeholder="ex. En quoi l’intelligence artificielle transforme-t-elle le diagnostic médical ?">
          <label style="margin-top:8px;display:block">Question 2</label><input id="or-q2" style="width:100%" value="${esc(O.q2 || '')}" placeholder="Ta deuxième question">
          <label style="margin-top:8px;display:block">Projet d’orientation (facultatif)</label><input id="or-projet" style="width:100%" value="${esc(O.projet || '')}" placeholder="ex. licence de biologie puis master en santé publique">
          <p class="note">Comme à l’examen, le jury choisira au hasard une des deux questions.</p>` : ''}
        ${mode === 'eclair' ? `<p>Sujet tiré au sort :</p><p class="hl-q" id="or-sujet">${esc(sujetEclair)}</p><button class="btn ghost small" id="or-autre">Un autre sujet</button>` : ''}
        <div class="row" style="margin-top:12px">
          <label>Préparation <select id="or-prep">${[...new Set([E.prep, 10, 5, 0])].map((m) => `<option value="${m}">${m ? m + ' min' : 'aucune'}</option>`).join('')}</select></label>
          <label class="chk"><input type="checkbox" id="or-rec" checked> Enregistrer ma voix</label>
          ${Reco ? '<label class="chk"><input type="checkbox" id="or-tr" checked> Transcription en direct</label>' : '<span class="note">Transcription en direct : disponible dans Chrome ou Edge.</span>'}
        </div>
        <div class="row" style="margin-top:12px"><button class="btn" id="or-go">Lancer l’épreuve</button></div>
      </div>`;
    if ($('#or-autre', main)) $('#or-autre', main).onclick = () => ($('#or-sujet', main).textContent = pick(SUJETS_ECLAIR));
    $('#or-go', main).onclick = () => {
      const cfg = { mode, prep: +$('#or-prep', main).value, rec: $('#or-rec', main).checked, tr: !!(Reco && $('#or-tr', main) && $('#or-tr', main).checked) };
      if (mode === 'francais') { O.texte = $('#or-texte', main).value.trim(); O.oeuvre = $('#or-oeuvre', main).value.trim(); if (O.texte.length < 30) return U.toast('Colle d’abord ton texte'); cfg.sujet = O.texte; cfg.gram = questionGrammaire(O.texte); }
      if (mode === 'grandoral') { O.q1 = $('#or-q1', main).value.trim(); O.q2 = $('#or-q2', main).value.trim(); O.projet = $('#or-projet', main).value.trim(); const qs = [O.q1, O.q2].filter(Boolean); if (!qs.length) return U.toast('Écris au moins une question'); cfg.sujet = pick(qs); }
      if (mode === 'eclair') cfg.sujet = $('#or-sujet', main).textContent;
      S.save(); epreuve(main, cfg);
    };
  }

  /* ---------- déroulé de l'épreuve ---------- */
  function epreuve(main, cfg) {
    const E = EPREUVES[cfg.mode];
    const phases = [...(cfg.prep ? [{ id: 'prep', nom: 'Préparation', min: cfg.prep, aide: cfg.mode === 'francais' ? 'Relis le texte, repère les mouvements, prépare ton introduction et la question de grammaire. Note seulement des mots clés.' : 'Prépare ton plan au brouillon : accroche, problématique, 2 ou 3 parties, conclusion. Tu peux préparer un support pour le jury.' }] : []), ...E.phases];
    const temps = {}; let k = 0; let t0 = Date.now(); let pause = false; let pauseDebut = 0; let timer = null;
    let transcription = ''; let interim = ''; let reco = null; let recoActif = false;
    let recorder = null; let morceaux = []; let flux = null; let audioUrl = null; let debutParole = null;
    const qPool = { entretien: shuffle(QUESTIONS.francais), echange: shuffle(QUESTIONS.echange), projet: shuffle(QUESTIONS.projet) };
    let qCourante = '';

    main.innerHTML = `<div class="oral-scene">
      <div class="oral-haut"><span class="note">${esc(E.court)}</span><div class="oral-etapes">${phases.map((p, i) => `<span class="oral-etape" data-i="${i}">${esc(p.nom)}</span>`).join('')}</div></div>
      <div class="oral-centre">
        <h2 id="or-nom"></h2>
        <div class="oral-chrono" id="or-chrono">00:00</div>
        <div class="oral-barre"><div id="or-barre"></div></div>
        <p class="note" id="or-aide"></p>
        <div id="or-bloc"></div>
        <div class="row oral-btns"><button class="btn" id="or-suiv">Phase suivante</button><button class="btn ghost" id="or-pause">Pause</button><button class="btn ghost" id="or-stop">Terminer</button></div>
        <div class="oral-live ${cfg.tr ? '' : 'hidden'}"><div class="row"><span class="badge" id="or-mic">Micro</span><span class="note" id="or-stats"></span></div><div id="or-trans" class="oral-trans"></div></div>
      </div></div>`;

    const parle = () => phases[k] && phases[k].id !== 'prep';
    async function demarrerMicro() {
      if (cfg.rec && !recorder && navigator.mediaDevices && window.MediaRecorder) {
        try {
          flux = await navigator.mediaDevices.getUserMedia({ audio: true });
          recorder = new MediaRecorder(flux); morceaux = [];
          recorder.ondataavailable = (e) => { if (e.data.size) morceaux.push(e.data); };
          recorder.start(1000);
        } catch { U.toast('Micro refusé : l’épreuve continue sans enregistrement.'); cfg.rec = false; }
      }
      if (cfg.tr && !recoActif) {
        recoActif = true;
        const lancer = () => {
          if (!recoActif) return;
          reco = new Reco(); reco.lang = 'fr-FR'; reco.continuous = true; reco.interimResults = true;
          reco.onresult = (e) => { interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) transcription += r[0].transcript.trim() + ' '; else interim += r[0].transcript; } majLive(); };
          reco.onerror = (e) => { if (e.error === 'not-allowed') { recoActif = false; U.toast('Transcription refusée par le navigateur'); } };
          reco.onend = () => { if (recoActif && !pause) setTimeout(lancer, 250); };
          try { reco.start(); $('#or-mic', main).classList.add('on'); } catch { /* déjà lancé */ }
        };
        lancer();
      }
      if (!debutParole) debutParole = Date.now();
    }
    function arreterMicro() {
      recoActif = false; if (reco) try { reco.stop(); } catch { /* rien */ }
      const el = $('#or-mic', main); if (el) el.classList.remove('on');
      return new Promise((res) => {
        if (!recorder) return res();
        recorder.onstop = () => { if (morceaux.length) audioUrl = URL.createObjectURL(new Blob(morceaux, { type: recorder.mimeType || 'audio/webm' })); flux.getTracks().forEach((t) => t.stop()); res(); };
        try { recorder.stop(); } catch { res(); }
      });
    }
    const compteTics = (txt) => { const t = ' ' + txt.toLowerCase().replace(/[.,!?;:]/g, ' ') + ' '; return TICS.map((x) => [x, (t.match(new RegExp(` ${x} `, 'g')) || []).length]).filter(([, n]) => n); };
    function majLive() {
      const tout = transcription + interim; const nbMots = tout.split(/\s+/).filter(Boolean).length;
      const min = debutParole ? (Date.now() - debutParole) / 60000 : 0; const tics = compteTics(tout);
      $('#or-trans', main).textContent = tout.slice(-600);
      $('#or-stats', main).textContent = `${nbMots} mots${min > 0.3 ? ` · ${Math.round(nbMots / min)} mots/min` : ''}${tics.length ? ' · tics : ' + tics.map(([x, n]) => `« ${x} » ×${n}`).join(', ') : ''}`;
    }
    function bloc() {
      const p = phases[k]; const b = $('#or-bloc', main);
      if (cfg.mode === 'francais' && ['prep', 'lecture', 'explication'].includes(p.id)) b.innerHTML = `<pre class="an-texte oral-texte">${esc(cfg.sujet)}</pre>${p.id === 'prep' ? `<details><summary>Question de grammaire (tu peux la préparer)</summary><p>${esc(cfg.gram.q)}</p></details>` : ''}`;
      else if (p.id === 'grammaire') b.innerHTML = `<p class="hl-q">${esc(cfg.gram.q).replace(/\n/g, '<br>')}</p><details><summary>Méthode</summary><p class="note">${esc(cfg.gram.aide)}</p></details>`;
      else if (['entretien', 'echange', 'projet'].includes(p.id)) { qCourante = qPool[p.id].shift() || pick(QUESTIONS.echange); b.innerHTML = `<p class="note">Le jury te demande :</p><p class="hl-q" id="or-q">${esc(qCourante)}</p><button class="btn ghost small" id="or-qs">Question suivante</button>`; $('#or-qs', main).onclick = () => { qCourante = qPool[p.id].shift() || pick([...QUESTIONS.echange, ...QUESTIONS.francais]); $('#or-q', main).textContent = qCourante; }; }
      else if (cfg.mode === 'grandoral') b.innerHTML = `<p class="note">Le jury a choisi ta question :</p><p class="hl-q">${esc(cfg.sujet)}</p>`;
      else if (cfg.mode === 'eclair') b.innerHTML = `<p class="hl-q">${esc(cfg.sujet)}</p>`;
      else if (cfg.mode === 'francais' && p.id === 'oeuvre') b.innerHTML = `<p class="hl-q">${esc(S.d.oral.oeuvre || 'L’œuvre que tu as choisie')}</p>`;
      else b.innerHTML = '';
    }
    function allerA(i) {
      if (phases[k]) temps[phases[k].id] = (temps[phases[k].id] || 0) + (Date.now() - t0) / 1000;
      k = i; t0 = Date.now();
      if (k >= phases.length) return finir();
      const p = phases[k];
      $('#or-nom', main).textContent = p.nom; $('#or-aide', main).textContent = p.aide;
      $$('.oral-etape', main).forEach((e) => { const j = +e.dataset.i; e.classList.toggle('on', j === k); e.classList.toggle('fait', j < k); });
      $('#or-suiv', main).textContent = k === phases.length - 1 ? 'Terminer' : p.id === 'prep' ? 'Je suis prêt(e)' : 'Phase suivante';
      bloc();
      if (parle()) demarrerMicro();
    }
    function tic() {
      if (pause) return;
      const p = phases[k]; if (!p) return;
      const ecoule = (Date.now() - t0) / 1000; const reste = p.min * 60 - ecoule;
      const ch = $('#or-chrono', main); if (!ch) return clearInterval(timer);
      ch.textContent = reste >= 0 ? fmtTime(Math.ceil(reste)) : '+' + fmtTime(Math.floor(-reste));
      ch.classList.toggle('depasse', reste < 0); ch.classList.toggle('bientot', reste >= 0 && reste < 30);
      $('#or-barre', main).style.width = Math.min(100, (100 * ecoule) / (p.min * 60)) + '%';
      if (p.id === 'prep' && reste <= 0) allerA(k + 1); // la préparation s'arrête toute seule
    }
    $('#or-suiv', main).onclick = () => allerA(k + 1);
    $('#or-pause', main).onclick = (e) => {
      pause = !pause; e.target.textContent = pause ? 'Reprendre' : 'Pause';
      if (pause) { pauseDebut = Date.now(); if (recorder && recorder.state === 'recording') recorder.pause(); if (reco) try { reco.stop(); } catch { /* rien */ } }
      else { t0 += Date.now() - pauseDebut; if (recorder && recorder.state === 'paused') recorder.resume(); if (recoActif && reco) try { reco.start(); } catch { /* rien */ } }
    };
    $('#or-stop', main).onclick = () => allerA(phases.length);
    window.addEventListener('hashchange', function nettoyer() { clearInterval(timer); arreterMicro(); window.removeEventListener('hashchange', nettoyer); });
    timer = setInterval(tic, 250);
    allerA(0);

    async function finir() {
      clearInterval(timer); await arreterMicro();
      const tout = transcription.trim(); const nbMots = tout.split(/\s+/).filter(Boolean).length;
      const dureeParole = Object.entries(temps).filter(([id]) => id !== 'prep').reduce((a, [, s]) => a + s, 0);
      const tics = compteTics(tout); const nbTics = tics.reduce((a, [, n]) => a + n, 0);
      const debit = dureeParole > 20 && nbMots ? Math.round(nbMots / (dureeParole / 60)) : 0;
      const titre = `${E.court}${cfg.mode === 'eclair' ? ' — ' + cfg.sujet : ''}`;
      main.innerHTML = `<p><a href="#oral">← S’entraîner à l’oral</a></p><h1>Bilan — ${esc(E.nom)}</h1>
        <div class="card"><h3>Ton temps</h3><div class="table-wrap"><table class="tbl"><thead><tr><th>Phase</th><th>Prévu</th><th>Ton temps</th></tr></thead><tbody>${phases.map((p) => { const s = Math.round(temps[p.id] || 0); const ecart = s - p.min * 60; return `<tr><td>${esc(p.nom)}</td><td>${p.min} min</td><td class="${p.id !== 'prep' && Math.abs(ecart) > Math.max(30, p.min * 12) ? 'ko' : ''}">${fmtTime(s)}${p.id !== 'prep' && ecart < -Math.max(30, p.min * 12) ? ' (trop court)' : p.id !== 'prep' && ecart > Math.max(30, p.min * 12) ? ' (trop long)' : ''}</td></tr>`; }).join('')}</tbody></table></div>
          ${cfg.tr ? `<p>${nbMots} mots${debit ? ` · débit ${debit} mots/min ${debit < 110 ? '(un peu lent)' : debit > 170 ? '(trop rapide : ralentis)' : '(bon débit)'}` : ''} · ${nbTics ? `${nbTics} tic${nbTics > 1 ? 's' : ''} de langage : ${tics.map(([x, n]) => `« ${x} » ×${n}`).join(', ')}` : 'aucun tic de langage repéré'}</p>` : ''}
          ${audioUrl ? `<h3>Réécoute-toi</h3><audio controls src="${audioUrl}" style="width:100%"></audio>${REV.restreint ? '' : `<a class="btn ghost small" href="${audioUrl}" download="oral-${cfg.mode}.webm">Télécharger l’enregistrement</a>`}` : ''}
          ${tout ? `<details><summary>Transcription automatique</summary><p class="note">${esc(tout)}</p></details>` : ''}</div>
        <div class="card" style="margin-top:14px"><h3>Auto-évaluation</h3><p class="note">Sois honnête : c’est la grille utilisée par les examinateurs, simplifiée.</p>
          ${E.grille.map(([c, max], i) => `<div class="row grille-l"><span style="flex:1">${esc(c)}</span><input type="range" min="0" max="${max}" step="0.5" value="${max / 2}" data-g="${i}"><b data-v="${i}">${max / 2}</b>/${max}</div>`).join('')}
          <p>Note : <b id="or-note"></b>/20</p><div class="row"><button class="btn" id="or-garder">Enregistrer ma note</button>${REV.IA.dispo() && !REV.restreint && tout ? `<button class="btn sec" id="or-ia">Évaluation par l’IA (${REV.IA.nomFournisseur()})</button>` : ''}<button class="btn ghost" id="or-encore">Recommencer</button></div>
          ${REV.IA.dispo() && !REV.restreint && !tout ? '<p class="note">L’évaluation par l’IA a besoin de la transcription en direct (Chrome ou Edge).</p>' : ''}
          <div id="or-ia-res"></div></div>`;
      const note = () => { const n = $$('[data-g]', main).reduce((a, r) => a + +r.value, 0); $('#or-note', main).textContent = U.fr(n, 1); return n; };
      $$('[data-g]', main).forEach((r) => (r.oninput = () => { $(`[data-v="${r.dataset.g}"]`, main).textContent = r.value; note(); }));
      note();
      $('#or-garder', main).onclick = (e) => { S.histo({ type: 'oral', titre, note: note(), sur: 20 }); e.target.disabled = true; U.toast('Note enregistrée'); };
      $('#or-encore', main).onclick = () => preparer(main, cfg.mode);
      if ($('#or-ia', main)) $('#or-ia', main).onclick = async () => {
        const z = $('#or-ia-res', main); z.innerHTML = '<p class="note">Évaluation en cours…</p>';
        try {
          const r = await REV.IA.evaluerOral({ epreuve: E.nom, sujet: cfg.sujet + (cfg.gram ? '\nQuestion de grammaire : ' + cfg.gram.q : ''), transcription: tout, duree: dureeParole, mots: nbMots });
          z.innerHTML = `<div class="feedback"><p><b>Note proposée : ${U.fr(r.note, 1)}/20</b></p><p><b>Points forts</b></p><ul>${r.points_forts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p><b>À améliorer</b></p><ul>${r.a_ameliorer.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p><b>Conseils</b></p><ul>${r.conseils.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p><b>Questions pour continuer</b></p><ul>${r.questions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
        } catch (err) { z.innerHTML = `<p class="notice">Erreur : ${esc(err.message)}</p>`; }
      };
    }
  }
  return { ecran, questionGrammaire };
})();
