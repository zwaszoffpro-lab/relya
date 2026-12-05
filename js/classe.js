/* CLASSE VIRTUELLE : une prof IA qui explique ce que l'élève ne comprend pas, de plusieurs façons différentes,
   vérifie la compréhension, lit les feuilles manuscrites, parle (synthèse vocale) et écoute (micro). */
REV.Classe = (() => {
  const { $, $$, esc } = U; const S = REV.Store;
  const CLE = U.cle('classe');
  const PROFS = { maths: 'Claire', mathstc: 'Claire', mathsexp: 'Claire', mathscomp: 'Claire', cpge_maths: 'Claire', sup_maths: 'Claire', pc: 'Marie', cpge_phys: 'Marie', sup_phys: 'Marie', es: 'Marie', si: 'Marie', svt: 'Hugo', sup_bio: 'Hugo', ses: 'Inès', sup_eco: 'Inès', hg: 'Paul', hggsp: 'Paul', emc: 'Paul', sup_droit: 'Paul', philo: 'Simone', hlp: 'Simone', francais: 'Victor', anglais: 'Emma', llcer: 'Emma', espagnol: 'Lucía', nsi: 'Ada', snt: 'Ada', sup_info: 'Ada' };
  const STYLES = [
    ['pascompris', 'Je n\'ai pas compris', 'Je n\'ai pas compris ton explication. Réexplique avec une approche COMPLÈTEMENT différente de la précédente (autre angle, autre exemple, plus simple), puis vérifie avec une mini-question.'],
    ['simple', 'Plus simple', 'Explique-moi comme à un enfant de 10 ans : phrases très courtes, mots de tous les jours, aucun jargon (ou chaque mot technique expliqué).'],
    ['analogie', 'Une analogie', 'Explique avec une analogie tirée de la vie quotidienne (sport, cuisine, jeux vidéo, argent de poche, réseaux sociaux…), puis fais le lien précis avec la notion.'],
    ['etapes', 'Étape par étape', 'Découpe en petites étapes numérotées, une seule idée par étape, et dis-moi à chaque étape pourquoi on la fait.'],
    ['schema', 'Un schéma', 'Fais-moi un schéma en texte (dans un bloc ``` : flèches, cases, axes, tableau) pour visualiser la notion, puis commente-le.'],
    ['exemple', 'Exemple concret', 'Donne un exemple concret et réaliste, résolu pas à pas avec des valeurs, puis un deuxième exemple que je dois essayer moi-même.'],
    ['histoire', 'En histoire', 'Raconte la notion sous forme d\'une courte histoire mémorable avec des personnages.'],
    ['scientifique', 'Version scientifique', 'Donne la version rigoureuse : définitions formelles, notations officielles, hypothèses, justification ou démonstration, comme dans un manuel.'],
    ['mnemo', 'Astuce pour retenir', 'Donne-moi un moyen mnémotechnique et les 3 erreurs classiques à éviter sur cette notion.'],
    ['verifier', 'Vérifie que j\'ai compris', 'Vérifie que j\'ai compris : pose-moi UNE question courte à la fois (3 au total, de plus en plus difficiles), attends ma réponse avant la suivante, corrige avec bienveillance et termine par un bilan avec <score>x/3</score>.'],
    ['exercice', 'Un exercice type bac', 'Donne-moi un exercice du niveau de l\'examen sur cette notion. Ne donne PAS la correction : attends ma réponse puis corrige-la en détail.'],
    ['feynman', 'Je t\'explique à mon tour', 'Voici mon explication de la notion avec mes propres mots (méthode Feynman). Dis-moi ce qui est juste, ce qui est faux ou imprécis et ce qui manque, puis pose-moi une question pour combler le manque.'],
    ['resume', 'Résumé', 'Fais un résumé en 5 lignes maximum de ce qu\'on a vu, à recopier dans mes fiches.'],
  ];
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const nomNiv = (n) => (REV.niveaux.find((x) => x.id === n) || { nom: n }).nom;
  const charger = () => { try { return JSON.parse(localStorage.getItem(CLE) || '{}'); } catch { return {}; } };
  const sauver = (tout) => { try { localStorage.setItem(CLE, JSON.stringify(tout)); } catch { U.toast('Mémoire du navigateur pleine : la leçon ne sera pas conservée.'); } };

  function systemPrompt(ctx) {
    const p = S.d.profil;
    return `Tu es ${ctx.prof}, professeur(e) particulier(ère) de ${ctx.matiere} dans une classe virtuelle française. Ton élève est en ${nomNiv(p.niveau)}.
Leçon du jour : « ${ctx.titre} » (${ctx.matiere}, niveau ${ctx.niveau}).${ctx.notion ? `\nNotion précise que l'élève veut comprendre : « ${ctx.notion} ».` : ''}
${ctx.points.length ? `Points du programme à faire comprendre :\n- ${ctx.points.join('\n- ')}` : ''}

TA PÉDAGOGIE
- Ton but : que l'élève COMPRENNE vraiment, même s'il a du mal, ne comprend pas vite ou n'a pas l'esprit scientifique. Sois chaleureux(se), patient(e), jamais condescendant(e) ; valorise les efforts.
- Commence par une question simple pour savoir ce que l'élève sait déjà, puis explique progressivement.
- Varie les façons d'expliquer : analogie de la vie courante, histoire, schéma en texte, étapes numérotées, exemple chiffré, version rigoureuse. Si l'élève ne comprend pas, change complètement d'approche au lieu de répéter.
- Messages courts (8 à 15 lignes max), une idée à la fois, termine souvent par une petite question pour faire participer l'élève.
- Quand l'élève répond, dis précisément ce qui est juste et ce qui ne l'est pas, sans donner tout de suite la réponse complète si un indice suffit.
- Respecte le programme officiel français et le niveau de l'élève ; sois exact (formules, dates, définitions). Si l'élève envoie une photo de sa feuille, lis-la attentivement et commente sa démarche.

FORMAT
- Français, Markdown simple (**gras**, listes, blocs \`\`\` pour les schémas et le code). Formules en texte lisible (x², √, e^x, ∫, Δ), pas de LaTeX.
- À la fin de chaque message où tu introduis une formule, une définition ou une règle importante, ajoute un bloc <tableau>…</tableau> (3 à 6 lignes) : c'est ce que tu écris au tableau et que l'élève recopiera. Ne répète pas ce bloc s'il n'y a rien de nouveau.
- Quand tu évalues des réponses de l'élève, ajoute <score>réussies/total</score>.`;
  }

  function ecran(main, arg) {
    const p = S.d.profil; const tout = charger();
    const mats = [...new Set([...REV.matieresDuProfil(p), ...Object.keys(REV.data)])];
    /* contexte de départ : chapitre ou notion passés dans l'adresse, sinon dernière leçon */
    let chapId = null, notion = null;
    if (arg && arg[0] === 'chap') chapId = arg[1];
    if (arg && arg[0] === 'notion') { chapId = arg[1]; notion = arg[2]; }
    if (!chapId && tout._derniere) ({ chapId, notion } = tout._derniere);
    let trouve = chapId && REV.trouverChap(chapId);
    if (!trouve) { const m0 = REV.matieresDuProfil(p)[0]; const c0 = REV.chapitres(m0, p.niveau)[0]; trouve = c0 ? { m: m0, n: p.niveau, c: c0 } : null; notion = null; }
    let ctx = null, conv = null, enCours = false, ctrl = null, voix = !!S.d.reglages.voixProf, imageJointe = null, feuille = null;

    const definir = (t, nt) => {
      trouve = t; notion = nt || null;
      const { m, n, c } = t;
      ctx = { cle: c.id + (notion ? '::' + notion : ''), prof: PROFS[m] || 'Martin', matiere: nomMat(m), niveau: nomNiv(n), titre: c.t, notion,
        points: [...(c.k || []), ...(c.n || []).slice(0, 25).map(([a, b]) => `${a} : ${b}`)] };
      conv = tout[ctx.cle] || { api: [], vue: [], tableau: '', score: '' };
      tout._derniere = { chapId: c.id, notion }; sauver(tout);
    };
    if (trouve) definir(trouve, notion);

    const sansCle = !REV.IA.dispo();
    main.innerHTML = `
      <h1 style="margin:0">Cours particulier</h1><p class="sub" style="margin:0 0 12px">Pose tes questions sur un chapitre. Si l'explication ne passe pas, demande-la autrement.</p>
      <div class="row" style="margin-bottom:14px">
        <select id="cl-mat">${mats.map((m) => `<option value="${m}" ${trouve && m === trouve.m ? 'selected' : ''}>${esc(nomMat(m))}</option>`).join('')}</select>
        <select id="cl-chap" style="flex:1;min-width:200px"></select><button class="btn sec" id="cl-new" title="Effacer la conversation et recommencer">Nouvelle leçon</button></div>
      ${sansCle ? `<div class="card big dark"><h2 style="margin-top:0">Une clé API est nécessaire</h2>
        <p>Le cours particulier passe par Claude, l'assistant d'Anthropic. Enregistre ta clé dans <b>Clé IA</b> : elle reste sur cet appareil. Tout le reste de Révisio fonctionne sans.</p>
        <a class="btn" href="#ia">Ajouter une clé</a></div>` : `
      <div class="classe">
        <div class="classe-top"><div class="avatar" id="cl-av"></div><div style="flex:1"><b id="cl-nom"></b><div class="note" id="cl-sous"></div></div>
          <button class="btn small sec" id="cl-voix">${voix ? 'Voix activée' : 'Voix coupée'}</button><button class="btn small sec" id="cl-pad">Copier pour Digipad</button></div>
        <div class="classe-chat"><div class="messages" id="cl-msgs"></div>
          <div class="classe-input">
            <div class="chips" id="cl-styles">${STYLES.map(([k, l]) => `<button class="chip" data-s="${k}">${l}</button>`).join('')}</div>
            <div id="cl-feuille" style="display:none"></div>
            <div class="row"><textarea id="cl-txt" placeholder="Pose ta question, réponds à la prof, ou dis ce qui te bloque…  (Entrée pour envoyer, Maj+Entrée pour aller à la ligne)"></textarea>
              <button class="btn sec mic" id="cl-mic" title="Dicter au lieu d'écrire" aria-label="Micro"><svg class="ic"><use href="#i-mic"/></svg></button><button class="btn sec" id="cl-f" title="Écrire sur une feuille et la montrer" aria-label="Feuille"><svg class="ic"><use href="#i-pen"/></svg></button><button class="btn" id="cl-send">Envoyer</button></div>
            <div class="note" id="cl-joint"></div>
          </div></div>
        <div class="tableau"><span class="overline">Tableau de la prof</span><div id="cl-tab" class="md"></div>
          <div class="comprehension" id="cl-score" style="display:none"></div>
          <div id="cl-points"></div></div>
      </div>`}`;

    const selMat = $('#cl-mat', main), selChap = $('#cl-chap', main);
    const remplirChap = () => {
      const m = selMat.value; const opts = [];
      for (const n of Object.keys(REV.data[m] || {})) for (const c of REV.data[m][n]) opts.push(`<option value="${c.id}" ${trouve && c.id === trouve.c.id ? 'selected' : ''}>${esc(nomNiv(n))} — ${esc(c.t)}</option>`);
      selChap.innerHTML = opts.join('');
    };
    remplirChap();
    selMat.onchange = () => { remplirChap(); changerChap(); };
    selChap.onchange = () => changerChap();
    const changerChap = () => { const t = REV.trouverChap(selChap.value); if (!t) return; definir(t, null); if (!sansCle) { rendu(); if (!conv.api.length) demarrer(); } };
    $('#cl-new', main).onclick = async () => { if (!ctx) return; if (conv.api.length && !(await U.confirmer('Effacer cette conversation et recommencer la leçon ?', { ok: 'Recommencer' }))) return; delete tout[ctx.cle]; sauver(tout); definir(trouve, notion); if (!sansCle) { rendu(); demarrer(); } };
    if (sansCle || !ctx) return;

    const msgs = $('#cl-msgs', main), txt = $('#cl-txt', main);
    const nettoyer = (t) => String(t).replace(/<tableau>[\s\S]*?(<\/tableau>|$)/g, '').replace(/<score>[\s\S]*?(<\/score>|$)/g, '').trim();
    const bulle = (v) => {
      const d = document.createElement('div'); d.className = 'bulle ' + (v.role === 'eleve' ? 'eleve' : 'prof');
      d.innerHTML = (v.style ? `<span class="style-tag">${esc(v.style)}</span>` : '') + `<div class="md">${v.role === 'eleve' ? `<p>${esc(v.texte).replace(/\n/g, '<br>')}</p>` : U.md(nettoyer(v.texte))}</div>` + (v.img ? `<img src="${v.img}" alt="Feuille de l'élève">` : '');
      return d;
    };
    function rendu() {
      $('#cl-av', main).textContent = ctx.prof[0]; $('#cl-nom', main).textContent = `${ctx.prof} · ta prof de ${ctx.matiere.toLowerCase()}`;
      $('#cl-sous', main).textContent = `${ctx.titre}${ctx.notion ? ' → ' + ctx.notion : ''} · ${ctx.niveau}`;
      msgs.innerHTML = ''; conv.vue.forEach((v) => msgs.appendChild(bulle(v)));
      $('#cl-tab', main).innerHTML = conv.tableau ? U.md(conv.tableau) : '<p class="note">La prof écrira ici les formules et définitions à retenir.</p>';
      const sc = $('#cl-score', main); sc.style.display = conv.score ? '' : 'none'; sc.textContent = conv.score ? `Ta compréhension : ${conv.score} questions réussies` : '';
      const pts = (trouve.c.n || []).slice(0, 12);
      $('#cl-points', main).innerHTML = pts.length ? `<span class="overline">Notions du chapitre</span><div class="chips" style="margin-top:6px">${pts.map(([t]) => `<button class="chip" data-n="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : '';
      $$('[data-n]', main).forEach((b) => (b.onclick = () => envoyer(`Explique-moi la notion « ${b.dataset.n} ».`, null)));
      msgs.scrollTop = msgs.scrollHeight;
    }
    const parler = (t) => {
      if (!voix || !window.speechSynthesis) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(nettoyer(t).replace(/```[\s\S]*?```/g, ' (voir le schéma) ').replace(/[*#`_>]/g, '').slice(0, 2500));
      u.lang = 'fr-FR'; const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.startsWith('fr')); if (v) u.voice = v; u.rate = 1.02; speechSynthesis.speak(u);
    };

    async function envoyer(texte, style) {
      if (enCours || !texte.trim()) return;
      enCours = true; $('#cl-send', main).textContent = '■ Stop';
      const contenu = [];
      if (imageJointe) contenu.push({ type: 'image', source: { type: 'base64', media_type: 'image/png', data: imageJointe.split(',')[1] } });
      const st = style && STYLES.find((s) => s[0] === style);
      contenu.push({ type: 'text', text: st ? `[Façon d'expliquer demandée : ${st[1]}] ${st[2]}${texte && texte !== st[2] ? '\n' + texte : ''}` : texte });
      const vueEleve = { role: 'eleve', texte: st ? (texte === st[2] ? st[1] : texte) : texte, style: st ? 'Façon d\'expliquer' : '', img: imageJointe };
      conv.vue.push(vueEleve); msgs.appendChild(bulle(vueEleve));
      conv.api.push({ role: 'user', content: contenu });
      imageJointe = null; $('#cl-joint', main).textContent = '';
      const enAttente = document.createElement('div'); enAttente.className = 'bulle prof'; enAttente.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; msgs.appendChild(enAttente); msgs.scrollTop = msgs.scrollHeight;
      ctrl = new AbortController();
      try {
        const r = await REV.IA.stream({ system: systemPrompt(ctx), messages: conv.api, signal: ctrl.signal,
          onText: (t) => { enAttente.innerHTML = `<div class="md">${U.md(nettoyer(t))}</div>`; msgs.scrollTop = msgs.scrollHeight; } });
        conv.api.push({ role: 'assistant', content: r.blocs });
        conv.vue.push({ role: 'prof', texte: r.texte });
        const tab = [...r.texte.matchAll(/<tableau>([\s\S]*?)<\/tableau>/g)].map((x) => x[1].trim());
        if (tab.length) conv.tableau = (conv.tableau ? conv.tableau + '\n\n' : '') + tab.join('\n\n');
        const sc = r.texte.match(/<score>\s*(\d+\s*\/\s*\d+)\s*<\/score>/); if (sc) conv.score = sc[1].replace(/\s/g, '');
        /* l'historique est conservé tel quel (jamais réécrit) : au-delà de 80 messages, on conseille une nouvelle leçon */
        if (conv.api.length > 80) U.toast('Longue conversation : pense à démarrer une « Nouvelle leçon » pour garder la prof réactive.');
        tout[ctx.cle] = conv; sauver(tout); S.noter(trouve.c.id, true);
        rendu(); parler(r.texte);
      } catch (e) {
        conv.api.pop(); conv.vue.pop();
        enAttente.innerHTML = `<p>${e.name === 'AbortError' ? 'Réponse interrompue.' : '' + esc(e.message)}</p>${/thinking|signature|history/i.test(e.message) ? '<p class="note">Cette conversation ne peut plus être reprise : clique sur « Nouvelle leçon ».</p>' : ''}`;
      }
      enCours = false; ctrl = null; $('#cl-send', main).textContent = 'Envoyer';
    }
    function demarrer() {
      envoyer(ctx.notion ? `Bonjour ! Je n'arrive pas à comprendre la notion « ${ctx.notion} » (chapitre « ${ctx.titre} »). Aide-moi à la comprendre.`
        : `Bonjour ! Je voudrais comprendre le chapitre « ${ctx.titre} ». Commence par voir ce que je sais déjà.`, null);
    }

    $('#cl-send', main).onclick = () => { if (enCours) { ctrl && ctrl.abort(); return; } const t = txt.value; txt.value = ''; envoyer(t || (imageJointe ? 'Voici ma feuille, peux-tu la corriger ?' : ''), null); };
    txt.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#cl-send', main).click(); } });
    $$('[data-s]', main).forEach((b) => (b.onclick = () => { const st = STYLES.find((s) => s[0] === b.dataset.s); const t = txt.value.trim(); if (st[0] === 'feynman' && !t) { txt.focus(); txt.placeholder = 'Écris ici ton explication de la notion, avec tes mots, puis clique de nouveau sur « Je t\'explique à mon tour ».'; return U.toast('Écris d\'abord ton explication'); } txt.value = ''; envoyer(t || st[2], st[0]); }));
    $('#cl-voix', main).onclick = (e) => { voix = !voix; S.d.reglages.voixProf = voix; S.save(); e.target.textContent = voix ? 'Voix activée' : 'Voix coupée'; if (!voix && window.speechSynthesis) speechSynthesis.cancel(); };
    $('#cl-pad', main).onclick = () => U.copy(`${ctx.titre} (${ctx.matiere})\n\n${conv.tableau || ''}\n\n${conv.vue.filter((v) => v.role === 'prof').slice(-1).map((v) => nettoyer(v.texte)).join('')}\n(Révisio — cours particulier)`);
    /* feuille manuscrite à montrer à la prof */
    $('#cl-f', main).onclick = () => {
      const z = $('#cl-feuille', main); const ouvert = z.style.display !== 'none';
      if (ouvert) { z.style.display = 'none'; return; }
      z.style.display = ''; if (!feuille) { const d = document.createElement('div'); z.appendChild(d); feuille = REV.Feuille.creer(d, { hauteur: 380 });
        const b = document.createElement('button'); b.className = 'btn small'; b.style.marginTop = '6px'; b.textContent = 'Joindre cette feuille à mon message'; z.appendChild(b);
        b.onclick = () => { if (feuille.vide()) return U.toast('La feuille est vide'); imageJointe = feuille.png(1200); $('#cl-joint', main).textContent = 'Feuille jointe : elle partira avec ton prochain message.'; z.style.display = 'none'; }; }
    };
    /* micro : reconnaissance vocale du navigateur (Chrome / Edge) */
    const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
    const mic = $('#cl-mic', main);
    if (!Reco) mic.title = 'Reconnaissance vocale non disponible dans ce navigateur';
    let reco = null;
    mic.onclick = () => {
      if (!Reco) return U.toast('Micro non disponible dans ce navigateur (essaie Chrome ou Edge).');
      if (reco) { reco.stop(); return; }
      reco = new Reco(); reco.lang = 'fr-FR'; reco.interimResults = true; const base = txt.value;
      reco.onresult = (e) => { txt.value = base + (base ? ' ' : '') + [...e.results].map((r) => r[0].transcript).join(''); };
      reco.onend = () => { reco = null; mic.classList.remove('on'); };
      reco.onerror = (e) => U.toast('Micro : ' + e.error);
      mic.classList.add('on'); reco.start();
    };
    rendu();
    if (!conv.api.length) demarrer();
  }
  return { ecran };
})();
