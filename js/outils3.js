/* OUTILS D'APPRENTISSAGE (3) : texte à trous et interrogation orale (colle, grand oral) — toutes matières */
REV.Outils3 = (() => {
  const { esc } = U; const S = REV.Store;
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'").trim();
  const STOP = new Set('alors aussi autre autres avant avec avoir cela celle celles celui ceux chaque comme comment dans depuis donc elle elles encore entre etre fait faire leur leurs lorsque mais meme moins notre nous parce pendant peut peuvent plus pour pourquoi quand quel quelle quelles quels sans selon sera seront sont sous tous tout toute toutes tres une unes vers votre vous ainsi apres cette ces dont lequel laquelle lesquels lesquelles auquel auxquels duquel desquels aucun certains certaines souvent toujours jamais etant sinon soit leurs plusieurs chez cest quil quils dun dune entre'.split(' '));

  /* ===== TEXTE À TROUS ===== */
  const phrases = (c) => {
    const L = [];
    (c.k || []).forEach((k) => L.push({ txt: k }));
    (c.n || []).forEach(([t, d]) => L.push({ txt: `${t} : ${d}`, terme: t }));
    return L.filter((x) => x.txt.length >= 25 && x.txt.length <= 260);
  };
  /* choisit le mot à cacher : un mot du vocabulaire du chapitre de préférence, sinon un mot long et porteur de sens */
  const trou = (p, vocab) => {
    if (p.terme && !/\s/.test(p.terme.trim()) && p.terme.length >= 3 && p.terme.length <= 24 && Math.random() < 0.4) {
      const i = p.txt.indexOf(p.terme); return { avant: p.txt.slice(0, i), mot: p.terme, apres: p.txt.slice(i + p.terme.length) };
    }
    const re = /[A-Za-zÀ-ÖØ-öø-ÿŒœ][A-Za-zÀ-ÖØ-öø-ÿŒœ'-]*[A-Za-zÀ-ÖØ-öø-ÿŒœ]/g; const cands = []; let m;
    const debutDef = p.terme ? p.terme.length + 3 : 0;
    while ((m = re.exec(p.txt))) {
      const w = m[0].replace(/^[a-z]'/i, ''); const off = m.index + (m[0].length - w.length);
      if (off < debutDef || w.length < 5 || STOP.has(norm(w).replace(/'/g, '')) || (p.terme && norm(p.terme).includes(norm(w).slice(0, 6)))) continue;
      const score = (vocab.has(norm(w)) ? 6 : 0) + Math.min(w.length, 12) / 2 + (/^[A-ZÀ-Ö]/.test(w) && off > 0 ? 1 : 0) + Math.random() * 2;
      cands.push({ w, off, score });
    }
    if (!cands.length) return null;
    cands.sort((a, b) => b.score - a.score); const c = cands[0];
    return { avant: p.txt.slice(0, c.off), mot: c.w, apres: p.txt.slice(c.off + c.w.length) };
  };
  function trous(zone, c) {
    const vocab = new Set(); (c.n || []).forEach(([t]) => t.split(/[\s'’-]+/).forEach((w) => { if (w.length >= 4) vocab.add(norm(w)); }));
    const items = U.shuffle(phrases(c)).map((p) => trou(p, vocab)).filter(Boolean).slice(0, 8);
    if (items.length < 3) { zone.innerHTML = '<div class="notice">Pas assez de texte dans ce chapitre pour un texte à trous.</div>'; return; }
    zone.innerHTML = `<div class="card big trous"><div class="row"><h3 style="margin:0;flex:1">Texte à trous — ${esc(c.t)}</h3><button class="btn small ghost" id="tr-new">D'autres phrases</button></div>
      <p class="note">Complète chaque phrase avec le mot manquant (les accents oubliés sont tolérés mais signalés). Retrouver un mot de mémoire le fixe bien mieux que relire.</p>
      <ol class="tr-liste">${items.map((it, i) => `<li data-i="${i}">${esc(it.avant)}<input type="text" class="tr-in" data-i="${i}" style="width:${Math.max(5, it.mot.length + 2)}ch" aria-label="Mot manquant ${i + 1}" autocomplete="off">${esc(it.apres)}
        <button class="btn ghost small tr-ind" data-i="${i}" title="Montrer la première lettre">1re lettre</button><span class="tr-res"></span></li>`).join('')}</ol>
      <div class="row"><button class="btn" id="tr-ok">Corriger</button><span class="note" id="tr-score"></span></div></div>`;
    const box = zone.querySelector('.trous'); let fait = false;
    box.querySelector('#tr-new').onclick = () => trous(zone, c);
    box.addEventListener('click', (e) => {
      const b = e.target.closest('.tr-ind'); if (!b) return;
      const inp = box.querySelector(`.tr-in[data-i="${b.dataset.i}"]`); const it = items[+b.dataset.i];
      if (!inp.value) inp.value = it.mot[0]; inp.placeholder = it.mot[0] + '…'; inp.focus(); b.remove();
    });
    box.querySelector('#tr-ok').onclick = () => {
      if (fait) return; fait = true; let bons = 0;
      items.forEach((it, i) => {
        const inp = box.querySelector(`.tr-in[data-i="${i}"]`); const li = inp.closest('li'); const v = inp.value.trim(); inp.disabled = true;
        const ind = li.querySelector('.tr-ind'); if (ind) ind.remove();
        const res = li.querySelector('.tr-res');
        if (v.toLowerCase() === it.mot.toLowerCase()) { bons++; inp.classList.add('ok'); res.innerHTML = ' <span class="tag ok">juste</span>'; }
        else if (norm(v) === norm(it.mot)) { bons++; inp.classList.add('ok'); res.innerHTML = ` <span class="tag warn">juste, mais l'orthographe exacte est « ${esc(it.mot)} »</span>`; }
        else {
          inp.classList.add('ko'); res.innerHTML = ` <span class="tag ko">${esc(it.mot)}</span>`;
          if (REV.Erreurs) REV.Erreurs.ajouter({ q: `Mot manquant : ${it.avant}____${it.apres}`, type: 'texte', a: it.mot, sol: it.avant + it.mot + it.apres, cle: c.id, origine: c.t });
        }
      });
      S.noter(c.id, bons / items.length >= 0.5); S.gagnerXp(bons);
      box.querySelector('#tr-score').innerHTML = `<b>${bons}/${items.length}</b> — ${bons === items.length ? 'parfait !' : bons / items.length >= 0.6 ? 'bien : refais-le demain pour ancrer.' : 'relis le cours puis recommence avec « D\'autres phrases ».'} Les mots ratés sont dans ton carnet d'erreurs.`;
      box.querySelector('#tr-ok').disabled = true;
    };
    box.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || !e.target.classList.contains('tr-in')) return;
      const nx = box.querySelector(`.tr-in[data-i="${+e.target.dataset.i + 1}"]`); if (nx) nx.focus(); else box.querySelector('#tr-ok').focus();
    });
    zone.scrollIntoView({ behavior: 'smooth' });
    const p = box.querySelector('.tr-in'); if (p) p.focus({ preventScroll: true });
  }

  /* ===== INTERROGATION ORALE ===== */
  const sujetsOraux = (c) => {
    const L = [{ q: `Présente le chapitre « ${c.t} » : les idées principales et un exemple.`, att: [...(c.k || []).slice(0, 6), "J'ai annoncé un plan et l'ai suivi."] }];
    (c.n || []).forEach(([t, d]) => {
      const lies = (c.k || []).filter((k) => norm(k).includes(norm(t))).slice(0, 2);
      L.push({ q: U.pick([`Qu'est-ce que « ${t} » ? Définis-le et donne un exemple.`, `Explique « ${t} » à quelqu'un qui n'a jamais fait ce chapitre.`, `« ${t} » : définition, exemple, et un piège à éviter.`]), att: [d, ...lies, "J'ai donné un exemple précis (un cas, un chiffre, une œuvre, une date…).", "J'ai relié la notion au reste du chapitre."] });
    });
    return L.filter((s) => s.att.length);
  };
  let rec = null, flux = null;
  const arreterMicro = () => { try { if (rec && rec.state !== 'inactive') rec.stop(); } catch { /* rien */ } if (flux) flux.getTracks().forEach((t) => t.stop()); rec = null; flux = null; };
  function oral(zone, c) {
    const L = sujetsOraux(c);
    if (!L.length) { zone.innerHTML = '<div class="notice">Pas encore assez de contenu pour une interrogation orale sur ce chapitre.</div>'; return; }
    const s = L.length > 1 && Math.random() < 0.8 ? U.pick(L.slice(1)) : L[0];
    const peutEnr = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    zone.innerHTML = `<div class="card big oral"><div class="row"><h3 style="margin:0;flex:1">Interrogation orale — ${esc(c.t)}</h3><button class="btn small ghost" id="or-new">Autre question</button></div>
      <p class="note">Comme en colle ou au grand oral : un temps de préparation au brouillon, puis tu réponds à voix haute, sans lire. Ensuite tu compares avec ce qui était attendu.</p>
      <div class="oral-q">${esc(s.q)}</div>
      <div class="row" id="or-reg"><label>Préparation <select id="or-prep"><option value="30">30 s</option><option value="60" selected>1 min</option><option value="180">3 min</option><option value="0">aucune</option></select></label>
        <label>Parole <select id="or-par"><option value="60">1 min</option><option value="120" selected>2 min</option><option value="300">5 min</option></select></label>
        ${peutEnr ? '<label><input type="checkbox" id="or-enr"> M\'enregistrer pour me réécouter</label>' : ''}
        <button class="btn" id="or-go">C'est parti</button></div>
      <div id="or-etape"></div></div>`;
    const box = zone.querySelector('.oral'); const et = box.querySelector('#or-etape'); let tm = null;
    const fin = () => { clearInterval(tm); arreterMicro(); };
    box.querySelector('#or-new').onclick = () => { fin(); oral(zone, c); };
    const compte = (sec, label, suite) => {
      let r = sec; clearInterval(tm);
      const maj = () => { const t = et.querySelector('.timer'); if (t) { t.textContent = U.fmtTime(Math.max(0, r)); if (r <= 10) t.style.color = 'var(--ko)'; } };
      et.innerHTML = `<div class="row" style="margin-top:12px"><b>${label}</b><span class="timer"></span><button class="btn small ghost" id="or-skip">J'ai fini</button></div>${label.startsWith('Parole') && rec ? '<p class="note">Enregistrement en cours…</p>' : ''}`;
      maj(); et.querySelector('#or-skip').onclick = () => { clearInterval(tm); suite(); };
      tm = setInterval(() => { r--; maj(); if (r <= 0) { clearInterval(tm); suite(); } }, 1000);
    };
    const bilan = (audio) => {
      et.innerHTML = `<h4 style="margin:14px 0 6px">Ce qui était attendu — coche ce que tu as dit</h4>
        <div class="or-att">${[...s.att, "J'ai parlé sans lire mes notes, en phrases complètes."].map((a, i) => `<label class="or-l"><input type="checkbox" data-i="${i}"> <span>${esc(a)}</span></label>`).join('')}</div>
        ${audio ? `<p class="note" style="margin:10px 0 4px">Ta réponse enregistrée (elle n'est pas conservée) :</p><audio controls src="${audio}"></audio>` : ''}
        <div class="row" style="margin-top:10px"><button class="btn" id="or-val">Valider mon auto-évaluation</button><a class="btn ghost" href="#classe/chap/${esc(c.id)}">Me faire réexpliquer</a></div><div id="or-res"></div>`;
      et.querySelector('#or-val').onclick = (e) => {
        const n = et.querySelectorAll('.or-att input:checked').length; const t = et.querySelectorAll('.or-att input').length; const r = n / t;
        S.noter(c.id, r >= 0.5); S.gagnerXp(5 + n * 2); e.target.disabled = true;
        const h = JSON.parse(localStorage.getItem(U.cle('oral:' + c.id)) || '[]'); h.unshift({ d: U.today(), r: Math.round(r * 100) }); localStorage.setItem(U.cle('oral:' + c.id), JSON.stringify(h.slice(0, 20)));
        et.querySelector('#or-res').innerHTML = `<div class="feedback ${r >= 0.6 ? 'good' : 'bad'}">${n}/${t} éléments attendus. ${r >= 0.8 ? 'Très complet.' : r >= 0.5 ? 'Correct, mais il manque des éléments : relis-les à voix haute puis recommence.' : 'Il manque l\'essentiel : relis la notion, puis réessaie sans regarder.'}${h.length > 1 ? `\nTes dernières fois : ${h.slice(0, 5).map((x) => x.r + ' %').join(' · ')}` : ''}</div>`;
      };
    };
    box.querySelector('#or-go').onclick = async () => {
      const prep = +box.querySelector('#or-prep').value, par = +box.querySelector('#or-par').value; const enr = box.querySelector('#or-enr');
      box.querySelector('#or-reg').style.display = 'none';
      const parole = async () => {
        let morceaux = [];
        if (enr && enr.checked) {
          try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); rec = new MediaRecorder(flux); rec.ondataavailable = (e) => morceaux.push(e.data); rec.start(); }
          catch { U.toast('Micro indisponible : on continue sans enregistrement'); rec = null; }
        }
        compte(par, 'Parole', () => {
          if (rec) { const r = rec; r.onstop = () => { const url = URL.createObjectURL(new Blob(morceaux, { type: r.mimeType || 'audio/webm' })); if (flux) flux.getTracks().forEach((t) => t.stop()); rec = null; flux = null; bilan(url); }; r.stop(); }
          else bilan(null);
        });
      };
      if (prep) compte(prep, 'Préparation (au brouillon)', parole); else parole();
    };
    window.addEventListener('hashchange', fin, { once: true });
    zone.scrollIntoView({ behavior: 'smooth' });
  }

  return { trous, oral };
})();
