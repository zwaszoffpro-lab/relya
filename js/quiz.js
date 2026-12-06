/* Moteur de questions : construction (chapitres, générateurs) et passage (entraînement ou contrôle chronométré) */
REV.Quiz = (() => {
  const { esc, shuffle, pick, parseNum, fr } = U;

  /* --- fabrication --- */
  const depuisGen = (gid, cle) => {
    const g = REV.G[gid]; if (!g) return null;
    try { const q = g.f(); return { ...q, gid, cle: cle || 'gen:' + gid, origine: g.nom }; } catch (e) { console.error(gid, e); return null; }
  };
  const depuisQcm = ([q, choix, bonne, sol], cle, origine) => {
    const ordre = shuffle(choix.map((_, i) => i));
    return { type: 'choix', q, choix: ordre.map((i) => choix[i]), bonne: ordre.indexOf(bonne), sol, cle, origine };
  };
  /* n questions d'un chapitre (mélange QCM du cours + exercices générés) */
  const chapitre = (c, n = 8) => {
    if (!(c.q || []).length && !(c.g || []).length && (c.n || []).length >= 4 && REV.qcmNotions) return REV.qcmNotions(c, n);
    const out = []; const qs = shuffle(c.q || []); const gens = c.g || [];
    let i = 0;
    while (out.length < n && (qs.length || gens.length)) {
      const useGen = gens.length && (!qs.length || i % 2 === 1 || out.length >= (c.q || []).length);
      if (useGen) { const q = depuisGen(pick(gens), c.id); if (q) out.push({ ...q, origine: c.t }); }
      else { out.push(depuisQcm(qs.shift(), c.id, c.t)); }
      i++;
      if (!gens.length && !qs.length) break;
    }
    return out;
  };
  const gens = (liste, n) => Array.from({ length: n }, () => depuisGen(pick(liste))).filter(Boolean);
  /* questions tirées de plusieurs chapitres (contrôle multi-chapitres) */
  const chapitres = (liste, n) => {
    const out = []; const pool = liste.filter((c) => (c.q && c.q.length) || (c.g && c.g.length) || (c.n && c.n.length >= 4));
    if (!pool.length) return out;
    let guard = 0;
    while (out.length < n && guard++ < n * 6) { const c = pick(pool); const q = chapitre(c, 1)[0]; if (q && !out.some((o) => o.q === q.q)) out.push(q); }
    return out;
  };

  /* --- correction --- */
  const juste = (q, rep) => {
    if (rep == null || rep === '') return null;
    if (q.type === 'choix') return rep === q.bonne;
    if (q.type === 'texte') {
      const n = (x) => String(x).trim().toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ');
      return [].concat(q.a).some((a) => n(a) === n(rep) || n(a).replace(/\s/g, '') === n(rep).replace(/\s/g, ''));
    }
    const x = parseNum(rep); if (Number.isNaN(x)) return false;
    return Math.abs(x - q.a) <= (q.tol || 0) + 1e-9;
  };
  const bonneReponse = (q) => q.type === 'choix' ? q.choix[q.bonne] : q.type === 'texte' ? [].concat(q.a)[0] : `${fr(q.a, 4)}${q.unite ? ' ' + q.unite : ''}`;

  /* énoncé : la partie code (après une ligne vide) en bloc monospace */
  const enonceHtml = (q) => {
    const parts = q.q.split('\n\n');
    if (parts.length > 1 && /print|for |while |def /.test(parts.slice(1).join('\n'))) return `${esc(parts[0])}<pre>${esc(parts.slice(1).join('\n\n'))}</pre>`;
    return esc(q.q);
  };

  /* --- passage ---
     opts : { titre, sections:[{titre, pts, questions}], duree (s) | 0, mode:'entrainement'|'controle', negatif, manuscrit, onFin(res) }
     Mode manuscrit : chaque question a une feuille à carreaux (stylet / tablette graphique). Si l'élève tape aussi son
     résultat final, la correction est automatique ; sinon la feuille est corrigée par l'IA ou par l'élève (auto-correction). */
  function lancer(el, opts) {
    const qs = []; opts.sections.forEach((s, si) => s.questions.forEach((q) => qs.push({ ...q, si, pts: s.pts / Math.max(1, s.questions.length) })));
    const n = qs.length;
    const reps = new Array(n).fill(null); const corrige = new Array(n).fill(false);
    const credit = new Array(n).fill(null); // part des points obtenue (0..1), null = pas encore évaluée
    const feuilles = new Array(n).fill(null); const avis = new Array(n).fill('');
    let fini = false, t0 = Date.now(), timerId = null, res = null;
    let manuscrit = opts.manuscrit ?? !!REV.Store.d.reglages.manuscrit;
    const ctrl = opts.mode === 'controle';

    el.innerHTML = `
      <div class="row noprint qz-head">
        <h2 style="margin:0">${esc(opts.titre)}</h2><span class="spacer"></span>
        ${opts.duree ? `<span class="timer" id="qz-timer">${U.fmtTime(opts.duree)}</span>` : ''}
        <span class="tag" id="qz-count"></span>
        <button class="btn ghost small" id="qz-manus" title="Répondre à la main sur une feuille à carreaux (tablette graphique, stylet)">Feuilles : <b></b></button>
        ${ctrl ? '<button class="btn" id="qz-rendre">Rendre la copie</button>' : '<button class="btn ghost" id="qz-rendre">Terminer</button>'}
      </div>
      ${opts.negatif ? '<div class="notice">Barème à points négatifs : une mauvaise réponse retire 25 % de la valeur de la question. Tu peux laisser une question sans réponse.</div>' : ''}
      <div id="qz-body"></div>`;
    const body = U.$('#qz-body', el);
    let html = ''; let lastS = -1;
    qs.forEach((q, i) => {
      if (q.si !== lastS) { lastS = q.si; const s = opts.sections[q.si]; if (s.titre) html += `<h3>${esc(s.titre)} <span class="tag">${fr(s.pts)} pts</span></h3>`; }
      html += `<div class="question" data-i="${i}">
        <div class="qnum">Question ${i + 1} · ${esc(q.origine || '')}</div>
        <div class="enonce">${enonceHtml(q)}</div>
        ${q.type === 'choix'
          ? `<div class="choices">${q.choix.map((c, j) => `<button class="choice" data-j="${j}">${esc(c)}</button>`).join('')}</div><button class="btn ghost small brouillon noprint" style="margin-top:8px">Brouillon</button>`
          : `<div class="row"><input type="text" class="rep" style="width:240px"><span class="note u">${q.unite ? esc(q.unite) : ''}</span>${ctrl ? '' : '<button class="btn small verif">Vérifier</button>'}</div>`}
        ${!ctrl && REV.Explique && REV.Explique.indices(q).length ? '<div class="ind noprint"><button class="btn ghost small b-ind">Un indice</button></div>' : ''}
        <div class="f-slot"></div><div class="fb"></div></div>`;
    });
    body.innerHTML = html;
    const box = (i) => body.querySelector(`.question[data-i="${i}"]`);

    const creerFeuille = (i) => {
      if (feuilles[i]) return feuilles[i];
      const slot = box(i).querySelector('.f-slot'); const d = document.createElement('div'); slot.appendChild(d);
      feuilles[i] = REV.Feuille.creer(d, { hauteur: qs[i].type === 'choix' ? 320 : 520, onChange: majCompteur });
      return feuilles[i];
    };
    const appliquerManus = () => {
      U.$('#qz-manus b', el).textContent = manuscrit ? 'oui' : 'non';
      qs.forEach((q, i) => {
        if (q.type === 'choix') return;
        const inp = box(i).querySelector('.rep');
        inp.placeholder = manuscrit ? 'Résultat final (facultatif)' : q.type === 'texte' ? 'Ta réponse' : 'Ta réponse (ex : 3,5 ou 7/4)';
        if (manuscrit) creerFeuille(i);
        const slot = box(i).querySelector('.f-slot'); slot.style.display = manuscrit || (feuilles[i] && !feuilles[i].vide()) ? '' : 'none';
      });
    };
    U.$('#qz-manus', el).onclick = () => { manuscrit = !manuscrit; REV.Store.d.reglages.manuscrit = manuscrit; REV.Store.save(); appliquerManus(); };

    const aEcrit = (i) => feuilles[i] && !feuilles[i].vide();
    const repondu = (i) => (reps[i] !== null && reps[i] !== '') || aEcrit(i);
    function majCompteur() { U.$('#qz-count', el).textContent = `${qs.filter((_, i) => repondu(i)).length}/${n} répondues`; }
    appliquerManus(); majCompteur();

    const fixer = (i, c, origine) => {
      const premier = credit[i] === null; credit[i] = c;
      if (premier) REV.Store.noter(qs[i].cle, c >= 0.5);
      /* carnet d'erreurs : une question ratée y est copiée ; réussie deux fois depuis le carnet, elle en sort */
      if (REV.Erreurs) { if (c < 0.5 && premier) REV.Erreurs.ajouter(qs[i]); else if (c >= 0.5 && qs[i].erreurId) REV.Erreurs.reussie(qs[i].erreurId); }
      if (fini && bilan) majBilan();
    };
    /* affiche la correction ; pour une feuille sans résultat tapé : boutons d'évaluation */
    const montrer = (i) => {
      const q = qs[i], b = box(i); corrige[i] = true; const premier = credit[i] === null;
      const ind = b.querySelector('.ind'); if (ind) ind.querySelectorAll('button').forEach((x) => x.remove());
      const manus = !(reps[i] !== null && reps[i] !== '') && aEcrit(i) && q.type !== 'choix';
      const ok = manus ? null : juste(q, reps[i]);
      if (q.type === 'choix') b.querySelectorAll('.choice').forEach((x, j) => { x.disabled = true; if (j === q.bonne) x.classList.add('good'); else if (j === reps[i]) x.classList.add('bad'); });
      else { b.querySelector('.rep').disabled = true; const v = b.querySelector('.verif'); if (v) v.remove(); }
      const fb = b.querySelector('.fb');
      if (manus) {
        fb.innerHTML = `<div class="feedback">Réponse rédigée sur la feuille. Réponse attendue : <b>${esc(bonneReponse(q))}</b>\n\n${esc(q.sol || '')}</div>
          <div class="manus-eval noprint"><span class="note">Évalue ta feuille :</span>
            <button class="btn small ok" data-ev="1">Juste</button><button class="btn small ghost" data-ev="0.5">½ En partie</button><button class="btn small ko" data-ev="0">Faux</button>
            ${REV.IA.dispo() ? '<button class="btn small ghost" data-ev="ia">Faire corriger par l\'IA</button>' : ''}<span class="note ev-res"></span></div>`;
        if (REV.Explique) REV.Explique.ajouter(fb, q, null, null, false);
      } else {
        fb.innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}">${ok ? 'Juste !' : ok === null ? 'Sans réponse.' : 'Faux.'} Réponse attendue : <b>${esc(bonneReponse(q))}</b>\n\n${esc(q.sol || '')}</div>`;
        if (REV.Explique) REV.Explique.ajouter(fb, q, reps[i], ok, premier);
        if (ok !== null || ctrl) fixer(i, ok ? 1 : 0, 'auto');
      }
    };
    const evaluerIA = async (i) => {
      const r = box(i).querySelector('.ev-res'); if (r) r.textContent = 'Lecture de ta copie…';
      try {
        const q = qs[i]; const out = await REV.IA.corrigerManuscrit({ enonce: q.q, attendu: bonneReponse(q), correction: q.sol || '', image: feuilles[i].png() });
        avis[i] = out.commentaire;
        box(i).querySelector('.manus-eval').innerHTML = `<div class="feedback ${out.score >= 0.5 ? 'good' : 'bad'}">Correction IA : ${Math.round(out.score * 100)} % des points${out.lu ? `\nJ'ai lu : « ${esc(out.lu)} »` : ''}\n${esc(out.commentaire)}</div>`;
        fixer(i, out.score, 'ia');
      } catch (e) { if (r) r.textContent = 'Erreur IA : ' + e.message; }
    };

    body.addEventListener('click', (e) => {
      const b = e.target.closest('.choice'); const bx = e.target.closest('.question'); if (!bx || bx.dataset.i === undefined) return; const i = +bx.dataset.i;
      if (e.target.closest('.b-ind')) {
        const L = REV.Explique.indices(qs[i]); const zi = bx.querySelector('.ind'); const k = zi.querySelectorAll('.expl-ind').length;
        e.target.closest('.b-ind').insertAdjacentHTML('beforebegin', `<div class="expl-ind"><b>Indice ${k + 1}${L.length > 1 ? '/' + L.length : ''} :</b> ${esc(L[k])}</div>`);
        if (k + 1 >= L.length) e.target.closest('.b-ind').remove(); else e.target.closest('.b-ind').textContent = 'Un autre indice';
        return;
      }
      if (e.target.closest('.brouillon')) { creerFeuille(i); e.target.closest('.brouillon').remove(); return; }
      const ev = e.target.closest('[data-ev]');
      if (ev) { if (ev.dataset.ev === 'ia') evaluerIA(i); else { const c = +ev.dataset.ev; fixer(i, c, 'eleve'); bx.querySelector('.ev-res').textContent = `Noté : ${c === 1 ? 'juste' : c === 0 ? 'faux' : 'à moitié'} (tu peux changer)`; } return; }
      if (fini && ctrl) return;
      if (b && !b.disabled) {
        reps[i] = +b.dataset.j;
        bx.querySelectorAll('.choice').forEach((x) => x.classList.toggle('sel', x === b));
        majCompteur();
        if (!ctrl) montrer(i);
      }
      if (e.target.classList.contains('verif')) { reps[i] = bx.querySelector('.rep').value; majCompteur(); montrer(i); }
    });
    body.addEventListener('input', (e) => { if (e.target.classList.contains('rep') && e.target.closest('.question[data-i]')) { reps[+e.target.closest('.question').dataset.i] = e.target.value; majCompteur(); } });
    body.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList.contains('rep') && e.target.closest('.question[data-i]') && !ctrl) { const i = +e.target.closest('.question').dataset.i; reps[i] = e.target.value; montrer(i); } });

    /* note : points des réponses justes (ou part évaluée des feuilles), pénalité éventuelle sur les mauvaises réponses saisies */
    const calcul = () => {
      let note = 0, max = 0, bonnes = 0, attente = 0;
      qs.forEach((q, i) => {
        max += q.pts; const c = credit[i];
        if (c === null) { if (aEcrit(i) && !(reps[i] !== null && reps[i] !== '')) attente++; return; }
        note += q.pts * c; if (c >= 0.5) bonnes++;
        const saisi = reps[i] !== null && reps[i] !== '';
        if (c === 0 && saisi && opts.negatif) note -= q.pts * 0.25;
      });
      note = Math.max(0, note); return { note: Math.round((max ? (20 * note) / max : 0) * 10) / 10, bonnes, attente };
    };
    let bilan = null;
    function majBilan() {
      const c = calcul(); Object.assign(res, c);
      res.detail = qs.map((q, i) => ({ q: q.q, ok: credit[i] === null ? null : credit[i] >= 0.5, cle: q.cle, origine: q.origine }));
      const parOrig = {}; res.detail.forEach((d) => { const o = (parOrig[d.origine] ||= [0, 0]); o[1]++; if (d.ok) o[0]++; });
      const faibles = Object.entries(parOrig).filter(([, [b, t]]) => b / t < 0.5).map(([o]) => o);
      bilan.innerHTML = `<div class="row"><div class="big-score">${fr(res.note, 1)}/20</div><div><b>${res.bonnes}/${n}</b> bonnes réponses · durée ${U.fmtTime(res.duree)}<br>
        ${c.attente ? `<span class="tag warn">${c.attente} feuille(s) à évaluer</span> ` : ''}${faibles.length ? `À retravailler : ${faibles.map((f) => `<span class="tag ko">${esc(f)}</span>`).join('')}` : '<span class="tag ok">Aucun point faible repéré</span>'}</div>
        <span class="spacer"></span>${c.attente && REV.IA.dispo() ? '<button class="btn small" id="qz-ia-all">Corriger toutes mes feuilles par l\'IA</button>' : ''}
        <button class="btn ghost small" id="qz-pad">Copier le bilan pour Digipad</button><button class="btn ghost small" onclick="window.print()">Imprimer / PDF</button></div>
        ${c.attente && !REV.IA.dispo() ? '<p class="note">Compare chaque feuille à la correction et clique sur Juste / En partie / Faux : la note se met à jour.</p>' : ''}`;
      U.$('#qz-pad', el).onclick = () => U.copy(REV.Digipad.texteBilan(res));
      const all = U.$('#qz-ia-all', el);
      if (all) all.onclick = async () => { all.disabled = true; for (let i = 0; i < n; i++) if (credit[i] === null && aEcrit(i) && !(reps[i] !== null && reps[i] !== '')) await evaluerIA(i); };
      if (opts.onFin) opts.onFin({ ...res, maj: !!res._envoye }); res._envoye = true;
    }
    const finir = () => {
      if (fini) return; fini = true; clearInterval(timerId);
      qs.forEach((q, i) => { if (!corrige[i]) montrer(i); else if (credit[i] === null && !aEcrit(i) && ctrl) fixer(i, 0, 'auto'); });
      res = { titre: opts.titre, total: n, duree: Math.round((Date.now() - t0) / 1000) };
      const btn = U.$('#qz-rendre', el); btn.disabled = true; btn.textContent = 'Copie rendue';
      bilan = document.createElement('div'); bilan.className = 'card'; bilan.style.margin = '16px 0'; body.prepend(bilan);
      majBilan();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    U.$('#qz-rendre', el).onclick = async () => { if (ctrl && qs.some((_, i) => !repondu(i)) && !(await U.confirmer('Certaines questions sont sans réponse. Rendre la copie quand même ?', { ok: 'Rendre la copie' }))) return; finir(); };
    if (opts.duree) {
      let rest = opts.duree;
      timerId = setInterval(() => {
        rest--; const t = U.$('#qz-timer', el); if (!t) return clearInterval(timerId);
        t.textContent = U.fmtTime(Math.max(0, rest)); if (rest <= 60) t.style.color = 'var(--ko)';
        if (rest <= 0) { U.toast('Temps écoulé : copie ramassée !'); finir(); }
      }, 1000);
    }
    return { finir };
  }

  return { chapitre, chapitres, gens, depuisGen, lancer, juste, bonneReponse, enonceHtml };
})();
