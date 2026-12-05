/* PARCOURS : connexion aux comptes, quiz de niveau, « où j'en suis en cours », import du Digipad de la classe */
(() => {
  const { $, $$, esc, fr } = U; const S = REV.Store; const C = REV.Comptes;
  const icon = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const nomNiv = (n) => (REV.niveaux.find((x) => x.id === n) || { nom: n }).nom;
  const ORDRE = ['2nde', '1re', 'tle', 'cpge', 'L1', 'L2', 'L3', 'M1', 'M2'];

  /* ================= CONNEXION ================= */
  function ecranConnexion(main) {
    const l = C.liste(); const verrou = C.actif() && !C.ouvert() ? C.actif() : null;
    main.innerHTML = `<div style="max-width:560px;margin:4vh auto 0">
      <h1>Révisio</h1><p class="sub">${l.length ? 'Choisis ton compte.' : 'Crée ton compte pour commencer. Il est enregistré sur cet appareil.'}</p>
      <div id="cx-liste">${l.map((c) => `<button class="chap" style="width:100%;text-align:left;font:inherit" data-id="${c.id}"><span class="avatar" style="background:${c.couleur};color:#fff">${esc(c.nom[0] || '?')}</span><span style="flex:1"><b>${esc(c.nom)}</b><span class="note">${c.pin ? 'Protégé par un code' : 'Sans code'}</span></span></button>`).join('')}</div>
      <div id="cx-code" class="card" style="display:none;margin:12px 0"></div>
      <details ${l.length ? '' : 'open'} class="card" style="margin-top:16px"><summary style="cursor:pointer;font-weight:700">Créer un compte</summary>
        <div style="display:grid;gap:10px;margin-top:12px"><label>Prénom ou pseudo <input id="cx-nom" maxlength="30" style="width:100%" autocomplete="off"></label>
        <label>Code (facultatif, 4 chiffres ou plus) <input id="cx-pin" type="password" inputmode="numeric" maxlength="12" style="width:100%" autocomplete="new-password"></label>
        <p class="note" style="margin:0">Le code évite qu'un autre utilisateur de l'appareil ouvre ton compte. Les données restent sur cet appareil.</p>
        <button class="btn" id="cx-creer">Créer et commencer</button></div></details>
      <details class="card" style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">Récupérer un compte d'un autre appareil</summary>
        <p class="note">Sur l'autre appareil : Réglages → Mon compte → « Copier le code de transfert ». Colle-le ici.</p>
        <textarea id="cx-transfert" placeholder="RVZ1…" style="min-height:80px"></textarea><button class="btn sec" id="cx-import" style="margin-top:8px">Importer le compte</button></details></div>`;
    const demanderCode = (c) => {
      const z = $('#cx-code', main); z.style.display = '';
      z.innerHTML = `<p style="margin:0 0 8px">Code de <b>${esc(c.nom)}</b></p><div class="row"><input id="cx-saisie" type="password" inputmode="numeric" autocomplete="current-password" style="flex:1"><button class="btn" id="cx-ok">Ouvrir</button></div><p class="note" id="cx-err"></p>`;
      const ok = async () => { if (await C.verifier(c.id, $('#cx-saisie').value)) C.ouvrir(c.id); else $('#cx-err').textContent = 'Code incorrect.'; };
      $('#cx-ok').onclick = ok; $('#cx-saisie').onkeydown = (e) => { if (e.key === 'Enter') ok(); }; $('#cx-saisie').focus();
    };
    $$('[data-id]', main).forEach((b) => (b.onclick = () => { const c = l.find((x) => x.id === b.dataset.id); if (c.pin) demanderCode(c); else C.ouvrir(c.id); }));
    if (verrou) demanderCode(verrou);
    $('#cx-creer', main).onclick = async () => {
      const nom = $('#cx-nom').value.trim(), pin = $('#cx-pin').value.trim();
      if (!nom) return U.toast('Indique un prénom ou un pseudo');
      if (pin && pin.length < 4) return U.toast('Le code doit faire au moins 4 caractères');
      C.ouvrir(await C.creer(nom, pin));
    };
    $('#cx-import', main).onclick = async () => { try { C.ouvrir(await C.importerCode($('#cx-transfert').value)); } catch (e) { U.toast(e.message || 'Code invalide'); } };
  }

  /* bloc « Mon compte » des réglages */
  function blocCompte() {
    const c = S.compte; if (!c) return '';
    return `<div class="card" style="margin-top:14px" id="mon-compte"><h3>Mon compte</h3>
      <div class="row"><span class="avatar" style="background:${c.couleur};color:#fff">${esc(c.nom[0] || '?')}</span><b style="flex:1">${esc(c.nom)}</b>
        <button class="btn small sec" id="cp-nom">Renommer</button><button class="btn small sec" id="cp-pin">${c.pin ? 'Changer le code' : 'Ajouter un code'}</button><button class="btn small sec" id="cp-out">Changer de compte</button></div>
      <p class="note">Pour retrouver ce compte sur un autre appareil (ordinateur, téléphone), copie son code de transfert puis colle-le sur l'autre appareil, à l'écran de connexion.</p>
      <div class="row"><button class="btn small" id="cp-code">Copier le code de transfert</button><button class="btn small ko" id="cp-del">Supprimer ce compte</button></div></div>`;
  }
  function brancherCompte() {
    const c = S.compte; if (!c || !$('#mon-compte')) return;
    $('#cp-nom').onclick = async () => { const n = await U.demander('Nouveau nom du compte :', c.nom); if (n && n.trim()) { C.renommer(c.id, n.trim()); location.reload(); } };
    $('#cp-pin').onclick = async () => { const n = await U.demander('Nouveau code (laisser vide pour retirer le code) :', ''); if (n === null) return; if (n && n.length < 4) return U.toast('Au moins 4 caractères'); await C.changerCode(c.id, n); U.toast(n ? 'Code enregistré' : 'Code retiré'); location.reload(); };
    $('#cp-out').onclick = () => C.fermer();
    $('#cp-code').onclick = async () => U.copy(await C.codeTransfert(c.id));
    $('#cp-del').onclick = async () => { if (await U.confirmer(`Supprimer définitivement le compte « ${c.nom} » et toute sa progression sur cet appareil ?`, { ok: 'Supprimer', danger: true })) { C.supprimer(c.id); C.fermer(); } };
  }

  /* ================= QUIZ DE NIVEAU ================= */
  function ecranNiveau(main) {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p).filter((m) => !['grandoral', 'emc'].includes(m));
    main.innerHTML = `<div class="page-head"><h1>Quiz de niveau</h1><p class="sub" style="margin:0">Quelques questions par matière pour savoir d'où tu pars : les bases des années précédentes et le début de ton année. Pas de chrono, pas de stress : réponds « au feeling », tu peux laisser une question si tu ne sais pas.</p></div>
      <div class="row" style="margin-bottom:16px"><button class="btn" id="nv-go">${icon('play')}Commencer (${Math.min(30, mats.length * 3)} questions environ)</button><a class="btn ghost" href="#suivi">Passer et indiquer où j'en suis</a></div><div id="zone"></div>`;
    $('#nv-go', main).onclick = () => {
      const sections = [];
      for (const m of mats) {
        const nivs = Object.keys(REV.data[m] || {}).filter((n) => ORDRE.indexOf(n) <= ORDRE.indexOf(p.niveau)).sort((a, b) => ORDRE.indexOf(a) - ORDRE.indexOf(b));
        const avant = nivs.filter((n) => n !== p.niveau).slice(-1)[0];
        const pool = [...(avant ? U.sample(REV.chapitres(m, avant), 1) : []), ...U.sample(REV.chapitres(m, p.niveau), avant ? 2 : 3)];
        const qs = pool.map((c) => REV.Quiz.chapitre(c, 1)[0]).filter(Boolean);
        if (qs.length) sections.push({ titre: nomMat(m), pts: qs.length, questions: qs, m });
      }
      if (!sections.length) return U.toast('Pas encore de questions pour ce niveau.');
      const zone = $('#zone', main);
      REV.Quiz.lancer(zone, { titre: 'Quiz de niveau', sections, mode: 'controle', onFin: (r) => {
        if (r.maj) return;
        S.d.niveauFait = true; S.gagnerXp(30); S.save();
        const parMat = {}; r.detail.forEach((d) => { const t = REV.trouverChap(String(d.cle || '').split('#')[0]); if (!t) return; const o = (parMat[t.m] ||= [0, 0]); o[1]++; if (d.ok) o[0]++; });
        const bilan = document.createElement('div'); bilan.className = 'card big'; bilan.style.margin = '16px 0';
        bilan.innerHTML = `<h2 style="margin-top:0">Ton point de départ</h2>${Object.entries(parMat).map(([m, [b, t]]) => `<div class="hbar"><span class="lbl">${esc(nomMat(m))}</span><div class="bar"><i style="width:${(100 * b) / t}%"></i></div><span class="val">${b}/${t}</span></div>`).join('')}
          <p>Les matières les moins réussies passent en priorité dans « À réviser aujourd'hui ». Indique maintenant où en est ton cours, pour que l'appli ne te fasse pas réviser ce que tu n'as pas encore vu.</p><a class="btn" href="#suivi">Indiquer où j'en suis en cours</a>`;
        zone.prepend(bilan);
      } });
      zone.scrollIntoView({ behavior: 'smooth' });
    };
  }

  /* ================= OÙ J'EN SUIS ================= */
  const STATUTS = [['pasvu', 'Pas encore vu'], ['encours', 'En cours'], ['vu', 'Vu en classe']];
  function ecranSuivi(main, matChoisie) {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p).filter((m) => REV.chapitres(m, p.niveau).length);
    const m = matChoisie && mats.includes(matChoisie) ? matChoisie : mats[0];
    const ch = REV.chapitres(m, p.niveau);
    const nbVus = (mm) => REV.chapitres(mm, p.niveau).filter((c) => S.d.suivi[c.id] === 'vu').length;
    main.innerHTML = `<div class="page-head"><h1>Où j'en suis en cours</h1><p class="sub" style="margin:0">Indique ce que ton professeur a déjà traité. Les révisions conseillées, le défi du jour et le planning en tiennent compte : pas de chapitre « à réviser » que tu n'as pas encore vu.</p></div>
      <div class="card" style="margin-bottom:18px"><div class="row"><h3 style="margin:0;flex:1">${icon('pin')} Se mettre à jour avec le Digipad de la classe</h3><button class="btn small" id="sv-dp">Importer le contenu du pad</button></div>
        <p class="note" style="margin:6px 0 0">Révisio lit les capsules du pad (titres, textes, documents) et repère les chapitres qui ont été traités. Tu valides ensuite la liste.</p><div id="sv-dp-zone"></div></div>
      <div class="tabs">${mats.map((x) => `<button data-m="${x}" class="${x === m ? 'on' : ''}">${esc(nomMat(x))} <span class="note">${nbVus(x)}/${REV.chapitres(x, p.niveau).length}</span></button>`).join('')}</div>
      ${ch.map((c) => { const st = S.d.suivi[c.id] || ''; const x = S.maitrise(c.id); return `<div class="chap" style="cursor:default;flex-wrap:wrap" data-c="${c.id}"><div style="flex:1;min-width:200px"><b>${esc(c.t)}</b><span class="note">${x === null ? 'pas encore testé' : 'maîtrise ' + x + ' %'}</span></div>
        <div class="chips">${STATUTS.map(([k, l]) => `<button class="chip ${st === k ? 'on' : ''}" data-st="${k}">${l}</button>`).join('')}<button class="chip" data-test>Me tester (3 questions)</button></div><div class="sv-test" style="width:100%"></div></div>`; }).join('')}`;
    $$('[data-m]', main).forEach((b) => (b.onclick = () => ecranSuivi(main, b.dataset.m)));
    $$('[data-st]', main).forEach((b) => (b.onclick = () => {
      const id = b.closest('[data-c]').dataset.c; const k = b.dataset.st;
      if (S.d.suivi[id] === k) delete S.d.suivi[id]; else S.d.suivi[id] = k; S.save();
      b.parentElement.querySelectorAll('[data-st]').forEach((x) => x.classList.toggle('on', S.d.suivi[id] === x.dataset.st));
    }));
    $$('[data-test]', main).forEach((b) => (b.onclick = () => {
      const box = b.closest('[data-c]'); const c = REV.trouverChap(box.dataset.c).c; const z = box.querySelector('.sv-test');
      const qs = REV.Quiz.chapitre(c, 3); if (!qs.length) return U.toast('Pas encore de questions pour ce chapitre');
      REV.Quiz.lancer(z, { titre: 'Test rapide — ' + c.t, sections: [{ pts: 20, questions: qs }], mode: 'controle', onFin: (r) => {
        if (r.maj) return;
        const ok = r.bonnes >= 2; if (ok && S.d.suivi[c.id] !== 'vu') { S.d.suivi[c.id] = 'vu'; S.save(); }
        U.toast(ok ? 'Chapitre marqué comme vu : tu le connais déjà bien.' : 'À travailler : il passe dans tes révisions conseillées.');
      } });
    }));
    $('#sv-dp', main).onclick = () => panneauDigipad($('#sv-dp-zone', main), () => ecranSuivi(main, m));
  }

  /* ================= DIGIPAD : lire le contenu du pad ================= */
  /* lecture d'un .zip (export de pad) sans bibliothèque : répertoire central + décompression « deflate-raw » */
  async function lireZip(buf) {
    const v = new DataView(buf); const u8 = new Uint8Array(buf); let fin = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 70000); i--) if (v.getUint32(i, true) === 0x06054b50) { fin = i; break; }
    if (fin < 0) throw new Error('Fichier .zip illisible');
    const n = v.getUint16(fin + 10, true); let o = v.getUint32(fin + 16, true); const fichiers = [];
    for (let k = 0; k < n; k++) {
      const meth = v.getUint16(o + 10, true), taille = v.getUint32(o + 20, true), ln = v.getUint16(o + 28, true), le = v.getUint16(o + 30, true), lc = v.getUint16(o + 32, true), loc = v.getUint32(o + 42, true);
      const nom = new TextDecoder().decode(u8.subarray(o + 46, o + 46 + ln)); o += 46 + ln + le + lc;
      if (!/\.(json|html?|txt|md|csv)$/i.test(nom) || taille > 8e6) continue;
      const debut = loc + 30 + v.getUint16(loc + 26, true) + v.getUint16(loc + 28, true);
      let donnees = u8.subarray(debut, debut + taille);
      if (meth === 8) donnees = new Uint8Array(await new Response(new Blob([donnees]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      else if (meth !== 0) continue;
      fichiers.push({ nom, texte: new TextDecoder().decode(donnees) });
    }
    return fichiers;
  }
  /* toutes les chaînes de texte utiles d'un JSON (titres, textes de capsules…), sans les liens ni les identifiants */
  const textesJson = (o, out = []) => {
    if (typeof o === 'string') { const t = o.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&[a-z]+;/g, ' ').trim(); if (t.length > 3 && !/^(https?:|data:|[0-9a-f-]{16,}$|\d{4}-\d\d-\d\d)/i.test(t)) out.push(t); }
    else if (Array.isArray(o)) o.forEach((x) => textesJson(x, out));
    else if (o && typeof o === 'object') Object.values(o).forEach((x) => textesJson(x, out));
    return out;
  };
  const versTexte = (f) => {
    if (/\.json$/i.test(f.nom)) { try { return textesJson(JSON.parse(f.texte)).join('\n'); } catch { return ''; } }
    if (/\.html?$/i.test(f.nom)) return f.texte.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
    return f.texte;
  };
  /* rapprochement texte du pad ↔ chapitres (titres, points clés et notions) */
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
  const VIDES = new Set('dans pour avec sans entre leurs cette elles ainsi comme plus moins tres tout toute toutes tous chaque autre autres depuis apres avant faire etre avoir donc alors mais aussi encore leur dont celui celle exemple partie chapitre exercice exercices cours seance correction corrige document fiche lien video page pages'.split(' '));
  function rapprocher(texte) {
    const p = S.d.profil; const t = ' ' + norm(texte) + ' '; const mots = new Set(t.split(/\s+/).filter((w) => w.length >= 5 && !VIDES.has(w)));
    const res = [];
    for (const m of REV.matieresDuProfil(p)) for (const c of REV.chapitres(m, p.niveau)) {
      let score = 0; const indices = [];
      for (const [terme] of c.n || []) { const nt = norm(terme).trim(); if (nt.length >= 4 && t.includes(' ' + nt + ' ')) { score += 3; indices.push(terme); } }
      for (const w of new Set(norm(c.t).split(/\s+/))) if (w.length >= 5 && !VIDES.has(w) && mots.has(w)) score += 2;
      const kw = new Set(norm((c.k || []).join(' ')).split(/\s+/).filter((w) => w.length >= 6 && !VIDES.has(w)));
      let k = 0; for (const w of kw) if (mots.has(w)) k++; score += Math.min(4, k * 0.5);
      if (score >= 3) res.push({ m, c, score, indices });
    }
    return res.sort((a, b) => b.score - a.score).slice(0, 25);
  }
  async function rapprocherIA(texte) {
    const p = S.d.profil; const chs = REV.matieresDuProfil(p).flatMap((m) => REV.chapitres(m, p.niveau).map((c) => ({ id: c.id, m, t: c.t })));
    const schema = { type: 'object', additionalProperties: false, required: ['chapitres', 'resume'], properties: { resume: { type: 'string' },
      chapitres: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id', 'statut'], properties: { id: { type: 'string', enum: chs.map((c) => c.id) }, statut: { type: 'string', enum: ['vu', 'encours'] } } } } } };
    return REV.IA.appel({ schema, maxTokens: 4000, system: 'Tu aides un élève français à faire le lien entre le contenu du Digipad de sa classe et les chapitres du programme.',
      user: `Voici le contenu du pad de la classe (titres et textes des capsules) :\n"""${texte.slice(0, 40000)}"""\n\nChapitres possibles (id — matière — titre) :\n${chs.map((c) => `${c.id} — ${nomMat(c.m)} — ${c.t}`).join('\n')}\n\nListe les chapitres réellement traités dans le pad (« vu ») et celui ou ceux qui semblent en cours (« encours », en général les plus récents). N'invente rien : si un chapitre n'apparaît pas, ne le cite pas. Dans « resume », résume en 2 phrases où en est la classe.` });
  }
  function panneauDigipad(z, apres) {
    z.innerHTML = `<div style="margin-top:12px;display:grid;gap:12px">
      <div><b>1. Récupère le contenu du pad</b><ul class="note" style="margin:4px 0">
        <li><b>Export du pad</b> : sur digipad.app, menu du pad → exporter / télécharger le pad, puis choisis le fichier .zip ci-dessous.</li>
        <li><b>Ou copier-coller</b> : sur le pad, sélectionne tout (Ctrl+A), copie (Ctrl+C) et colle dans la zone de texte.</li>
        <li>Les pads affichés dans Révisio ne peuvent pas être lus automatiquement : le navigateur l'interdit pour un site extérieur.</li></ul>
        <div class="row"><input type="file" id="dp-zip" accept=".zip,.json,.txt,.html"></div>
        <textarea id="dp-txt" placeholder="…ou colle ici le contenu du pad" style="min-height:90px;margin-top:8px"></textarea></div>
      <div class="row"><button class="btn" id="dp-go">2. Analyser</button>${REV.IA.dispo() ? '<button class="btn ghost" id="dp-ia">Analyser avec l\'IA (plus précis)</button>' : ''}<span class="note" id="dp-etat"></span></div>
      <div id="dp-res"></div></div>`;
    let texte = '';
    $('#dp-zip', z).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return; $('#dp-etat', z).textContent = 'Lecture…';
      try {
        if (/\.zip$/i.test(f.name)) { const fs = await lireZip(await f.arrayBuffer()); texte = fs.map(versTexte).join('\n'); $('#dp-etat', z).textContent = `${fs.length} fichier(s) lu(s) dans l'export.`; }
        else { texte = versTexte({ nom: f.name, texte: await f.text() }); $('#dp-etat', z).textContent = 'Fichier lu.'; }
      } catch (err) { $('#dp-etat', z).textContent = 'Impossible de lire ce fichier : ' + err.message; }
    };
    const valider = (props, resume) => {
      const r = $('#dp-res', z);
      if (!props.length) { r.innerHTML = '<p class="notice">Aucun chapitre reconnu. Vérifie que le pad contient bien des titres ou des textes de cours, ou indique-les à la main ci-dessous.</p>'; return; }
      r.innerHTML = `${resume ? `<p>${esc(resume)}</p>` : ''}<b>3. Vérifie et valide</b><p class="note" style="margin:2px 0 8px">Coche les chapitres traités en classe.</p>
        ${props.map((x, i) => `<label class="chk" style="margin:4px 0"><input type="checkbox" data-i="${i}" ${x.forte ? 'checked' : ''}><span style="flex:1"><b>${esc(x.c.t)}</b> <span class="note">${esc(nomMat(x.m))}${x.indices && x.indices.length ? ' · repéré : ' + esc(x.indices.slice(0, 3).join(', ')) : ''}</span></span>
          <select data-s="${i}"><option value="vu" ${x.statut !== 'encours' ? 'selected' : ''}>Vu en classe</option><option value="encours" ${x.statut === 'encours' ? 'selected' : ''}>En cours</option></select></label>`).join('')}
        <button class="btn" id="dp-ok" style="margin-top:8px">Enregistrer</button>`;
      $('#dp-ok', z).onclick = () => {
        let n = 0; $$('[data-i]', z).forEach((cb) => { if (cb.checked) { const x = props[+cb.dataset.i]; S.d.suivi[x.c.id] = $(`[data-s="${cb.dataset.i}"]`, z).value; n++; } });
        S.d.digipadSync = U.today(); S.save(); U.toast(`${n} chapitre(s) mis à jour d'après le pad`); apres && apres();
      };
    };
    const lireSaisie = () => { const t = ($('#dp-txt', z).value || '').trim(); return [texte, t].filter(Boolean).join('\n'); };
    $('#dp-go', z).onclick = () => {
      const t = lireSaisie(); if (t.length < 20) return U.toast('Importe l\'export du pad ou colle son contenu');
      const props = rapprocher(t); const max = props[0] ? props[0].score : 0;
      valider(props.map((x) => ({ ...x, forte: x.score >= Math.max(5, max * 0.5) })));
    };
    if ($('#dp-ia', z)) $('#dp-ia', z).onclick = async () => {
      const t = lireSaisie(); if (t.length < 20) return U.toast('Importe l\'export du pad ou colle son contenu');
      $('#dp-etat', z).textContent = 'Analyse par l\'IA…';
      try { const r = await rapprocherIA(t); valider(r.chapitres.map((x) => { const tr = REV.trouverChap(x.id); return tr && { m: tr.m, c: tr.c, statut: x.statut, forte: true }; }).filter(Boolean), r.resume); $('#dp-etat', z).textContent = ''; }
      catch (e) { $('#dp-etat', z).textContent = 'Erreur IA : ' + e.message; }
    };
  }

  REV.Parcours = { ecranConnexion, ecranNiveau, ecranSuivi, blocCompte, brancherCompte, panneauDigipad, rapprocher, lireZip };
})();
