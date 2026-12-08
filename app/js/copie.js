/* CONTRÔLE SUR FEUILLE : le sujet est une feuille à part (côte à côte, flottante et déplaçable, ou imprimée),
   et l'élève remplit une copie :
   - copie à remplir : cases A/B/C/D pour les QCM, ligne de réponse pour les autres questions (corrigée automatiquement) ;
   - copie manuscrite : grande feuille à carreaux / Seyès (stylet, souris, doigt), corrigée par l'IA si une clé est
     enregistrée, sinon auto-correction guidée avec le corrigé. */
REV.Copie = (() => {
  const { $, $$, esc, fmtTime } = U;
  const S = REV.Store;
  const L = 'ABCDEFGH';

  function lancer(main, { titre, questions, duree, onFin }) {
    const pts = 20 / questions.length;
    const prof = S.d.profil || {};
    const compte = REV.Comptes && REV.Comptes.actif ? REV.Comptes.actif() : null;
    const nom = compte ? [compte.prenom, compte.nomFamille].filter(Boolean).join(' ') : '';
    let mode = S.d.reglages.copieMode === 'main' ? 'main' : 'grille';
    let dispo = S.d.reglages.copieDispo || 'cote';
    let feuille = null; let fin = null; let timer = null; let rendue = false;
    const reps = questions.map(() => null);
    const t0 = Date.now();

    const sujetHtml = () => `
      <div class="ps-tete"><div><b>${esc(titre)}</b><br><span>${esc(REV.niv(prof.niveau) ? REV.niv(prof.niveau).nom : '')}</span></div>
        <div class="ps-droite">Durée : ${duree ? Math.round(duree / 60) + ' min' : 'libre'}<br>Barème : 20 points (${U.fr(pts, 2)} pt par question)</div></div>
      <p class="ps-consigne">Réponds sur ta copie en indiquant le numéro de chaque question. Pour les QCM, une seule réponse est juste.</p>
      <ol class="ps-qs">${questions.map((q) => `<li><div class="ps-enonce">${REV.Quiz.enonceHtml(q).replace(/\n/g, '<br>')}</div>${q.type === 'choix' ? `<ul class="ps-choix">${q.choix.map((c, j) => `<li><b>${L[j]}.</b> ${esc(c)}</li>`).join('')}</ul>` : q.unite ? `<p class="note">Résultat en ${esc(q.unite)}.</p>` : ''}</li>`).join('')}</ol>
      <p class="ps-fin">— Fin du sujet —</p>`;
    const grilleHtml = () => `<ol class="pc-grille">${questions.map((q, i) => `<li data-i="${i}"><span class="pc-num">${i + 1}.</span>${q.type === 'choix'
      ? `<span class="pc-cases">${q.choix.map((_, j) => `<label class="pc-case"><input type="radio" name="pc${i}" value="${j}" ${reps[i] === j ? 'checked' : ''}><span>${L[j]}</span></label>`).join('')}</span>`
      : `<input class="pc-ligne" data-i="${i}" value="${esc(reps[i] ?? '')}" placeholder="${q.type === 'texte' ? 'Ta réponse' : 'Résultat (ex : 3,5)'}" autocomplete="off">`}</li>`).join('')}</ol>`;

    main.innerHTML = `<div class="copie-scene">
      <div class="copie-barre"><b>${esc(titre)}</b><span class="copie-chrono" id="pc-chrono">${duree ? fmtTime(duree) : '00:00'}</span>
        <span class="copie-opts"><label>Sujet <select id="pc-dispo"><option value="cote">à côté de la copie</option><option value="flottant">sur une feuille flottante</option><option value="onglets">en onglets</option></select></label>
        <label>Copie <select id="pc-mode"><option value="grille">à remplir (cases et lignes)</option><option value="main">manuscrite (feuille à carreaux)</option></select></label>
        <button class="btn ghost small" id="pc-impr"><svg class="ic"><use href="#i-print"/></svg>Imprimer le sujet</button>
        <button class="btn small" id="pc-rendre">Rendre ma copie</button></span></div>
      <div class="copie-onglets hidden"><button class="btn small" data-vue="sujet">Sujet</button><button class="btn small ghost" data-vue="copie">Copie</button></div>
      <div class="copie-wrap" id="pc-wrap">
        <section class="papier papier-sujet" id="pc-sujet"><div class="ps-poignee" title="Déplacer la feuille">Sujet — glisse ici pour déplacer</div><div class="ps-corps">${sujetHtml()}</div></section>
        <section class="papier papier-copie" id="pc-copie">
          <div class="pc-tete"><label>Nom et prénom <input id="pc-nom" value="${esc(nom)}"></label><label>Date <input value="${new Date().toLocaleDateString('fr-FR')}" readonly></label></div>
          <div class="pc-titre">${esc(titre)}</div>
          <div id="pc-zone"></div>
        </section>
      </div>
      <div id="pc-res"></div></div>`;
    const wrap = $('#pc-wrap', main); const sujet = $('#pc-sujet', main);
    $('#pc-dispo', main).value = dispo; $('#pc-mode', main).value = mode;

    function majDispo() {
      wrap.className = 'copie-wrap ' + dispo + (mode === 'main' ? ' manuscrite' : '');
      $('.copie-onglets', main).classList.toggle('hidden', dispo !== 'onglets');
      sujet.style.left = sujet.style.top = '';
      if (dispo === 'onglets') vue('sujet'); else { sujet.classList.remove('hidden'); $('#pc-copie', main).classList.remove('hidden'); }
    }
    function vue(v) {
      sujet.classList.toggle('hidden', v !== 'sujet'); $('#pc-copie', main).classList.toggle('hidden', v !== 'copie');
      $$('[data-vue]', main).forEach((b) => b.classList.toggle('ghost', b.dataset.vue !== v));
    }
    function majMode() {
      const z = $('#pc-zone', main);
      if (feuille) { S.d.reglages.copieBrouillon = feuille.exporter(); feuille.detruire(); feuille = null; }
      if (mode === 'grille') {
        z.innerHTML = grilleHtml();
        $$('input[type=radio]', z).forEach((r) => (r.onchange = () => { reps[+r.name.slice(2)] = +r.value; }));
        $$('.pc-ligne', z).forEach((x) => (x.oninput = () => { reps[+x.dataset.i] = x.value.trim() || null; }));
      } else {
        z.innerHTML = '<p class="note">Écris tes réponses en notant le numéro de chaque question (1, 2, 3…). Tu peux agrandir la feuille en bas.</p><div id="pc-feuille"></div>';
        feuille = REV.Feuille.creer($('#pc-feuille', z), { hauteur: Math.max(1100, questions.length * 140), papier: 'seyes' });
      }
    }
    $('#pc-dispo', main).onchange = (e) => { dispo = e.target.value; S.d.reglages.copieDispo = dispo; S.save(); majDispo(); };
    $('#pc-mode', main).onchange = (e) => { mode = e.target.value; S.d.reglages.copieMode = mode; S.save(); majMode(); majDispo(); };
    $$('[data-vue]', main).forEach((b) => (b.onclick = () => vue(b.dataset.vue)));
    $('#pc-impr', main).onclick = () => { document.body.classList.add('impr-sujet'); window.print(); setTimeout(() => document.body.classList.remove('impr-sujet'), 500); };

    /* feuille de sujet flottante : on la déplace par sa poignée */
    const poignee = $('.ps-poignee', sujet);
    poignee.onpointerdown = (e) => {
      if (dispo !== 'flottant') return;
      const r = sujet.getBoundingClientRect(); const dx = e.clientX - r.left, dy = e.clientY - r.top;
      poignee.setPointerCapture(e.pointerId);
      poignee.onpointermove = (m) => { sujet.style.left = Math.max(0, Math.min(innerWidth - 80, m.clientX - dx)) + 'px'; sujet.style.top = Math.max(0, Math.min(innerHeight - 40, m.clientY - dy)) + 'px'; };
      poignee.onpointerup = () => { poignee.onpointermove = null; };
    };

    /* chronomètre (compte à rebours si une durée est fixée) */
    timer = setInterval(() => {
      const el = $('#pc-chrono', main); if (!el) return clearInterval(timer);
      const s = Math.floor((Date.now() - t0) / 1000);
      if (duree) { const r = duree - s; el.textContent = fmtTime(Math.max(0, r)); el.classList.toggle('bientot', r < 60); if (r <= 0 && !rendue) { U.toast('Temps écoulé : copie ramassée'); rendre(); } }
      else el.textContent = fmtTime(s);
    }, 500);
    window.addEventListener('hashchange', function stop() { clearInterval(timer); window.removeEventListener('hashchange', stop); });

    majDispo(); majMode();
    $('#pc-rendre', main).onclick = async () => {
      if (!rendue && mode === 'grille' && reps.some((r) => r == null) && !(await U.confirmer('Certaines questions n’ont pas de réponse. Rendre quand même ?', { ok: 'Rendre' }))) return;
      rendre();
    };

    async function rendre() {
      if (rendue) return; rendue = true; clearInterval(timer);
      const temps = Math.round((Date.now() - t0) / 1000);
      /* le corrigé s'affiche sous la copie : on range la feuille flottante et on remet la copie visible */
      if (dispo === 'flottant') { dispo = 'cote'; majDispo(); }
      if (dispo === 'onglets') vue('copie');
      $$('.copie-opts select, #pc-rendre', main).forEach((x) => (x.disabled = true));
      $$('#pc-zone input', main).forEach((x) => (x.disabled = true));
      const res = $('#pc-res', main);
      if (mode === 'grille') {
        const scores = questions.map((q, i) => (REV.Quiz.juste(q, reps[i]) ? 1 : 0));
        return bilan(scores, temps, questions.map((q, i) => ({ lu: reps[i] == null ? '' : q.type === 'choix' ? L[reps[i]] : String(reps[i]) })));
      }
      if (feuille.vide()) { res.innerHTML = '<div class="card notice">Ta copie est vide.</div>'; return bilan(questions.map(() => 0), temps, []); }
      if (REV.IA.dispo() && !REV.restreint) {
        res.innerHTML = '<div class="card"><p class="note">Correction de ta copie par l’IA…</p></div>';
        try {
          const r = await REV.IA.corrigerCopie({ image: feuille.png(1400), questions: questions.map((q) => ({ enonce: q.q + (q.type === 'choix' ? '\n' + q.choix.map((c, j) => `${L[j]}. ${c}`).join('\n') : ''), attendu: (q.type === 'choix' ? L[q.bonne] + '. ' : '') + REV.Quiz.bonneReponse(q) })) });
          return bilan(r.resultats.map((x) => x.score), temps, r.resultats, r.commentaire);
        } catch (err) { U.toast('IA indisponible : ' + err.message); }
      }
      autoCorrection(temps);
    }
    /* sans IA : l'élève compare sa copie au corrigé et coche juste / à moitié / faux */
    function autoCorrection(temps) {
      const res = $('#pc-res', main); const sc = questions.map(() => null);
      res.innerHTML = `<div class="card"><h2>Corrige ta copie</h2><p class="note">Compare chaque réponse de ta feuille au corrigé, puis indique ton résultat. La note est calculée à la fin.</p>
        <ol class="pc-corr">${questions.map((q, i) => `<li><div>${REV.Quiz.enonceHtml(q).replace(/\n/g, '<br>')}</div><p class="ok">Réponse : ${q.type === 'choix' ? L[q.bonne] + '. ' : ''}${esc(REV.Quiz.bonneReponse(q))}</p>${q.sol ? `<details><summary>Explication</summary><p class="note">${esc(q.sol).replace(/\n/g, '<br>')}</p></details>` : ''}
          <div class="row"><button class="btn small ghost" data-s="${i}:1">Juste</button><button class="btn small ghost" data-s="${i}:0.5">À moitié</button><button class="btn small ghost" data-s="${i}:0">Faux</button></div></li>`).join('')}</ol>
        <button class="btn" id="pc-calc">Calculer ma note</button></div>`;
      $$('[data-s]', res).forEach((b) => (b.onclick = () => { const [i, v] = b.dataset.s.split(':'); sc[+i] = +v; $$(`[data-s^="${i}:"]`, res).forEach((x) => x.classList.toggle('ghost', x !== b)); }));
      $('#pc-calc', res).onclick = () => { if (sc.some((x) => x == null)) return U.toast('Indique un résultat pour chaque question'); bilan(sc, temps, [], '', true); };
      res.scrollIntoView({ behavior: 'smooth' });
    }
    function bilan(scores, temps, lus, commentaire = '', auto = false) {
      const note = Math.round(scores.reduce((a, x) => a + x, 0) * pts * 10) / 10;
      const res = $('#pc-res', main);
      res.innerHTML = `<div class="card resultat-copie"><h2>Note : ${U.fr(note, 1)}/20</h2><p class="note">Temps : ${fmtTime(temps)}${auto ? ' · auto-correction' : ''}</p>${commentaire ? `<div class="feedback">${esc(commentaire)}</div>` : ''}
        <h3>Corrigé</h3><ol class="pc-corr">${questions.map((q, i) => `<li class="${scores[i] >= 1 ? 'bon' : scores[i] > 0 ? 'moyen' : 'faux'}"><div>${REV.Quiz.enonceHtml(q).replace(/\n/g, '<br>')}</div>
          ${lus[i] ? `<p>Ta réponse : <b>${esc(lus[i].lu || '—')}</b>${lus[i].remarque ? ` — ${esc(lus[i].remarque)}` : ''}</p>` : ''}
          <p class="ok">Réponse : ${q.type === 'choix' ? L[q.bonne] + '. ' : ''}${esc(REV.Quiz.bonneReponse(q))}</p>${q.sol ? `<details><summary>Explication</summary><p class="note">${esc(q.sol).replace(/\n/g, '<br>')}</p></details>` : ''}</li>`).join('')}</ol>
        <div class="row"><button class="btn ghost" id="pc-impr2"><svg class="ic"><use href="#i-print"/></svg>Imprimer le corrigé</button></div></div>`;
      $('#pc-impr2', res).onclick = () => { document.body.classList.add('impr-corrige'); window.print(); setTimeout(() => document.body.classList.remove('impr-corrige'), 500); };
      if (onFin && !fin) { fin = true; onFin({ note, maj: false }); }
      questions.forEach((q, i) => { if (q.cle && !String(q.cle).startsWith('gen:')) try { S.noter(q.cle, scores[i] >= 1); } catch { /* rien */ } });
      res.scrollIntoView({ behavior: 'smooth' });
    }
  }
  return { lancer };
})();
