/* AVENTURE : apprendre en jouant.
   - une carte par matière : chaque chapitre est une étape (0 à 3 étoiles), un boss tous les 4 chapitres ;
   - leçon courte : cartes « à retenir », puis questions une par une avec 3 vies, combo, XP qui s'envole ;
   - les questions ratées reviennent en fin de leçon (on ne quitte pas sur une erreur) ;
   - « Je suis sûr(e) » : mesure si l'élève sait quand il sait (calibration) ;
   - quêtes du jour, coffres et récompenses (titres, couleurs de l'appli) ;
   - une étape réussie redevient « à réviser » après 3, 7 ou 14 jours selon les étoiles (répétition espacée). */
REV.Aventure = (() => {
  const { $, $$, esc } = U; const S = REV.Store;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const A = () => {
    const a = (S.d.aventure ||= {});
    a.etoiles ||= {}; a.faits ||= {}; a.titres ||= []; a.couleurs ||= []; a.q ||= {}; a.conf ||= { sur: 0, surJuste: 0, doute: 0, douteJuste: 0 };
    if (a.son === undefined) a.son = true; a.coffres ||= 0; a.boss ||= 0; a.lecons ||= 0;
    return a;
  };

  /* ---------- récompenses ---------- */
  const COULEURS = [
    ['bleu', 'Bleu Révisio', '#24489C'], ['emeraude', 'Émeraude', '#0F7A5C'], ['corail', 'Corail', '#C2453A'], ['violet', 'Violet', '#6B3FA0'],
    ['ocre', 'Ocre', '#A86A0F'], ['petrole', 'Bleu pétrole', '#1D6475'], ['framboise', 'Framboise', '#A3285A'], ['ardoise', 'Ardoise', '#3F4A5A'],
  ];
  const TITRES = ['Apprenti(e)', 'Curieux(se)', 'Explorateur(trice)', 'Stratège', 'Cerveau en feu', 'Infatigable', 'Maître des fiches', 'Chasseur(se) de boss', 'Légende du bac', 'Sage', 'Esprit vif', 'Mémoire d\'éléphant'];
  const appliquer = () => {
    const a = S.d.aventure; const c = a && a.couleur && COULEURS.find((x) => x[0] === a.couleur);
    const r = document.documentElement;
    if (c && c[0] !== 'bleu') { r.style.setProperty('--acc-perso', c[2]); r.setAttribute('data-accent', c[0]); } else { r.style.removeProperty('--acc-perso'); r.removeAttribute('data-accent'); }
  };
  const ouvrirCoffre = () => {
    const a = A(); a.coffres++;
    const c = COULEURS.filter((x) => x[0] !== 'bleu' && !a.couleurs.includes(x[0])); const t = TITRES.filter((x) => !a.titres.includes(x));
    const r = Math.random();
    if (c.length && (r < 0.4 || !t.length)) { const x = U.pick(c); a.couleurs.push(x[0]); S.save(); return { txt: `Nouvelle couleur : ${x[1]}`, c: x[2] }; }
    if (t.length && r < 0.85) { const x = U.pick(t); a.titres.push(x); S.save(); return { txt: `Nouveau titre : « ${x} »` }; }
    S.gagnerXp(40); return { txt: '+40 XP bonus' };
  };

  /* ---------- quêtes du jour ---------- */
  const QUETES = [
    ['lecons', 'Termine 2 leçons', 2], ['parfait', 'Obtiens 3 étoiles à une leçon', 1], ['combo', 'Enchaîne 5 bonnes réponses', 5],
    ['xp', 'Gagne 120 XP en aventure', 120], ['boss', 'Bats un boss', 1], ['revision', 'Révise une étape « à réviser »', 1], ['sur', '5 bonnes réponses « sûr(e) »', 5], ['cartes', 'Lis 6 cartes « à retenir »', 6],
  ];
  const quetesDuJour = () => {
    const j = U.today(); let h = [...j].reduce((x, c) => (x * 31 + c.charCodeAt(0)) >>> 0, 11);
    const l = QUETES.slice(); const out = [];
    while (out.length < 3) { h = (h * 1103515245 + 12345) >>> 0; out.push(l.splice(h % l.length, 1)[0]); }
    return out;
  };
  const etatJour = () => (A().q[U.today()] ||= { lecons: 0, parfait: 0, combo: 0, xp: 0, boss: 0, revision: 0, sur: 0, cartes: 0, bonus: false });
  const avancer = (k, v, max) => {
    const e = etatJour(); e[k] = max ? Math.max(e[k] || 0, v) : (e[k] || 0) + v;
    const Q = quetesDuJour();
    if (!e.bonus && Q.every(([id, , cible]) => (e[id] || 0) >= cible)) { e.bonus = true; S.save(); return true; }
    S.save(); return false;
  };
  /* nettoie les jours anciens */
  const menage = () => { const a = A(); const lim = U.ajouterJours(U.today(), -14); for (const d of Object.keys(a.q)) if (d < lim) delete a.q[d]; };

  /* ---------- sons (WebAudio, très courts) ---------- */
  let ac = null;
  const son = (type) => {
    if (!A().son) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      const notes = { ok: [660, 880], ko: [220, 160], fin: [523, 659, 784, 1047], coffre: [784, 988, 1175] }[type] || [440];
      notes.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type === 'ko' ? 'triangle' : 'sine'; o.frequency.value = f;
        const t = ac.currentTime + i * 0.09; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.2);
      });
    } catch { /* pas de son disponible */ }
  };
  const confettis = (el) => {
    const box = document.createElement('div'); box.className = 'confettis'; box.setAttribute('aria-hidden', 'true');
    const cols = ['var(--accent)', 'var(--ok)', 'var(--warn)', 'var(--ko)', '#6B3FA0'];
    for (let i = 0; i < 46; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = cols[i % cols.length]; s.style.animationDelay = Math.random() * 0.5 + 's'; s.style.transform = `rotate(${Math.random() * 360}deg)`; box.appendChild(s); }
    el.appendChild(box); setTimeout(() => box.remove(), 2600);
  };
  const flotter = (el, txt) => { const f = document.createElement('span'); f.className = 'xp-flot'; f.textContent = txt; el.appendChild(f); setTimeout(() => f.remove(), 1100); };

  /* ---------- carte d'une matière ---------- */
  const niveauDe = (m) => { const p = S.d.profil; const l = REV.chapitres(m, p.niveau); return l; };
  const DELAIS = [0, 3, 7, 14];
  const aReviser = (cle) => { const a = A(); const e = a.etoiles[cle] || 0; return e > 0 && a.faits[cle] && U.daysBetween(a.faits[cle], U.today()) >= DELAIS[e]; };
  const etapes = (m) => {
    const ch = niveauDe(m).filter((c) => (c.q || []).length || (c.g || []).length || (c.n || []).length >= 4);
    const out = [];
    ch.forEach((c, i) => {
      out.push({ type: 'chap', cle: c.id, c, titre: c.t });
      if ((i + 1) % 4 === 0 || (i === ch.length - 1 && ch.length >= 3 && (i + 1) % 4 >= 3)) {
        const groupe = ch.slice(i + 1 - (((i + 1) % 4) || 4), i + 1);
        out.push({ type: 'boss', cle: `boss:${m}:${i}`, groupe, titre: `Boss : ${groupe.length} chapitres` });
      }
    });
    const a = A();
    out.forEach((e, i) => {
      e.etoiles = a.etoiles[e.cle] || 0;
      e.ouvert = e.type === 'boss' ? e.groupe.every((c) => (a.etoiles[c.id] || 0) >= 1) : i < 2 || out.slice(0, i).filter((x) => x.type === 'chap').slice(-1).some((x) => (a.etoiles[x.cle] || 0) >= 1) || e.etoiles > 0;
      e.reviser = aReviser(e.cle);
    });
    return out;
  };
  const etoilesHtml = (n) => `<span class="etoiles" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${[1, 2, 3].map((k) => `<svg viewBox="0 0 24 24" class="${k <= n ? 'on' : ''}"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`).join('')}</span>`;

  function ecran(main, m) {
    menage(); appliquer();
    const p = S.d.profil; if (!p) return;
    if (m && REV.matieres[m]) return carte(main, m);
    const a = A(); const mats = REV.matieresDuProfil(p).filter((x) => REV.data[x]);
    const Q = quetesDuJour(); const e = etatJour();
    const tot = (x) => { const l = etapes(x); return { n: l.length * 3, e: l.reduce((s, y) => s + y.etoiles, 0), r: l.filter((y) => y.reviser).length }; };
    main.innerHTML = `<div class="page-head"><h1>Aventure</h1><p class="sub" style="margin:0">Avance de chapitre en chapitre : des leçons courtes, 3 vies, des combos, des boss tous les 4 chapitres et des coffres à ouvrir. Les étapes réussies reviennent « à réviser » au bon moment pour ne pas oublier.</p></div>
      <div class="av-haut">
        <div class="card"><h3 style="margin-top:0">Quêtes du jour</h3>${Q.map(([id, txt, cible]) => { const v = Math.min(cible, e[id] || 0); return `<div class="quete ${v >= cible ? 'ok' : ''}"><span>${esc(txt)}</span><b>${v}/${cible}</b><div class="bar"><i style="width:${(100 * v) / cible}%"></i></div></div>`; }).join('')}
          <p class="note" style="margin:8px 0 0">${e.bonus ? 'Les 3 quêtes sont faites : coffre bonus gagné.' : 'Les 3 quêtes faites = un coffre bonus.'}</p></div>
        <div class="card"><h3 style="margin-top:0">Ma collection</h3>
          <p class="note" style="margin:0 0 6px">Titre affiché</p>
          <select id="av-titre"><option value="">Aucun</option>${a.titres.map((t) => `<option ${a.titre === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
          <p class="note" style="margin:10px 0 6px">Couleur de l'appli</p>
          <div class="pastilles">${COULEURS.filter((c) => c[0] === 'bleu' || a.couleurs.includes(c[0])).map((c) => `<button class="pastille ${(a.couleur || 'bleu') === c[0] ? 'on' : ''}" data-col="${c[0]}" title="${esc(c[1])}" aria-label="${esc(c[1])}" style="background:${c[2]}"></button>`).join('')}</div>
          <p class="note" style="margin:10px 0 0">${a.coffres} coffre(s) ouvert(s) · ${a.boss} boss battu(s) · ${a.titres.length}/${TITRES.length} titres · ${a.couleurs.length + 1}/${COULEURS.length} couleurs</p>
          <label class="chk" style="margin-top:8px"><input type="checkbox" id="av-son" ${a.son ? 'checked' : ''}>Sons</label></div>
        <div class="card"><h3 style="margin-top:0">Est-ce que je sais quand je sais ?</h3>${calibration()}</div>
      </div>
      <h2>Choisis ta carte</h2>
      <div class="grid">${mats.map((x) => { const t = tot(x); return `<div class="card click av-mat" data-m="${x}"><div class="row"><span class="ico" style="background:${REV.matieres[x].c}22;border-radius:10px;padding:6px">${REV.mono(x)}</span><h3 style="margin:0;flex:1">${esc(nomMat(x))}</h3></div>
        <div class="note" style="margin:10px 0 8px">${t.e}/${t.n} étoiles${t.r ? ` · <b style="color:var(--warn)">${t.r} à réviser</b>` : ''}</div><div class="bar"><i style="width:${t.n ? (100 * t.e) / t.n : 0}%"></i></div></div>`; }).join('')}</div>`;
    $$('.av-mat').forEach((el) => (el.onclick = () => { location.hash = 'aventure/' + el.dataset.m; }));
    $('#av-titre').onchange = (ev) => { a.titre = ev.target.value; S.save(); };
    $('#av-son').onchange = (ev) => { a.son = ev.target.checked; S.save(); };
    $$('[data-col]').forEach((b) => (b.onclick = () => { a.couleur = b.dataset.col; S.save(); appliquer(); ecran(main); }));
  }
  function calibration() {
    const c = A().conf;
    if (c.sur + c.doute < 5) return '<p class="note" style="margin:0">Pendant les leçons, coche « Je suis sûr(e) » quand tu es certain(e) de ta réponse. Après quelques questions, tu verras ici si ton impression est fiable.</p>';
    const ps = c.sur ? Math.round((100 * c.surJuste) / c.sur) : null; const pd = c.doute ? Math.round((100 * c.douteJuste) / c.doute) : null;
    const avis = ps === null ? 'Ose cocher « Je suis sûr(e) » quand tu l\'es.' : ps >= 85 ? 'Quand tu es sûr(e), tu as presque toujours raison : ton ressenti est fiable.' : ps >= 65 ? 'Ton ressenti est plutôt fiable, mais vérifie avant de valider.' : 'Tu te sens souvent sûr(e) à tort : c\'est le piège de « l\'illusion de savoir ». Teste-toi plus souvent sans regarder le cours.';
    return `<p style="margin:0 0 6px">Sûr(e) : <b>${ps === null ? '—' : ps + ' %'}</b> de bonnes réponses (${c.sur})<br>Pas sûr(e) : <b>${pd === null ? '—' : pd + ' %'}</b> (${c.doute})</p><p class="note" style="margin:0">${esc(avis)}</p>`;
  }

  function carte(main, m) {
    const L = etapes(m); const a = A();
    main.innerHTML = `<p><a href="#aventure">← Aventure</a></p><h1>${REV.mono(m)} ${esc(nomMat(m))}</h1>
      <p class="sub">${L.reduce((s, e) => s + e.etoiles, 0)}/${L.length * 3} étoiles. Une étoile suffit pour ouvrir l'étape suivante ; 3 étoiles = coffre.${a.titre ? ` Titre : <b>${esc(a.titre)}</b>.` : ''}</p>
      ${L.length ? '' : '<p class="notice">Pas encore d\'exercices dans cette matière pour ton niveau.</p>'}
      <div class="av-chemin">${L.map((e, i) => `<div class="av-etape t-${e.type} ${e.ouvert ? '' : 'ferme'} ${e.reviser ? 'reviser' : ''} ${e.etoiles === 3 ? 'parfait' : ''}" style="--dx:${Math.round(Math.sin(i * 0.9) * 90)}px">
        <button class="av-noeud" data-i="${i}" ${e.ouvert ? '' : 'disabled'} aria-label="${esc(e.titre)}">${e.type === 'boss' ? '<svg class="ic"><use href="#i-trophy"/></svg>' : e.ouvert ? i + 1 - L.slice(0, i).filter((x) => x.type === 'boss').length : '<svg class="ic"><use href="#i-key"/></svg>'}</button>
        <div class="av-lbl"><b>${esc(e.titre)}</b>${etoilesHtml(e.etoiles)}${e.reviser ? '<span class="tag warn">à réviser</span>' : ''}${e.type === 'boss' && !e.ouvert ? '<span class="note">1 étoile à chaque chapitre du groupe pour l\'affronter</span>' : ''}</div></div>`).join('')}</div>
      <div id="av-zone"></div>`;
    $$('.av-noeud').forEach((b) => (b.onclick = () => {
      const e = L[+b.dataset.i]; const zone = $('#av-zone'); main.querySelector('.av-chemin').style.display = 'none';
      if (e.type === 'boss') lecon(zone, { titre: e.titre, cle: e.cle, boss: true, cartes: [], questions: REV.Quiz.chapitres(e.groupe, 10), retour: () => carte(main, m), reviser: e.reviser });
      else lecon(zone, { titre: e.c.t, cle: e.cle, cartes: U.sample(e.c.k || [], Math.min(3, (e.c.k || []).length)), questions: REV.Quiz.chapitre(e.c, 8), retour: () => carte(main, m), reviser: e.reviser });
      window.scrollTo(0, 0);
    }));
  }

  /* ---------- leçon ---------- */
  function lecon(zone, o) {
    const a = A();
    let vies = o.boss ? 2 : 3, combo = 0, comboMax = 0, xp = 0, iq = 0, bonnes = 0, premieres = 0, repris = new Set();
    const file = o.questions.slice(); const total = file.length;
    if (!total) { zone.innerHTML = '<p class="notice">Pas de questions pour cette étape.</p>'; return; }
    const tete = () => `<div class="av-tete"><button class="btn small ghost" id="av-quit" aria-label="Quitter la leçon">${'<svg class="ic"><use href="#i-x"/></svg>'}</button>
      <div class="bar av-prog"><i style="width:${(100 * Math.min(premieres, total)) / total}%"></i></div>
      <span class="vies" aria-label="${vies} vie(s)">${Array.from({ length: o.boss ? 2 : 3 }, (_, k) => `<svg viewBox="0 0 24 24" class="${k < vies ? 'on' : ''}"><path d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.3 3.4 5 6.8 5c2 0 3.6 1.2 5.2 3 1.6-1.8 3.2-3 5.2-3 3.4 0 5.7 3.3 4.3 6.7C19.5 16.4 12 21 12 21z"/></svg>`).join('')}</span>
      <span class="combo ${combo >= 3 ? 'chaud' : ''}">${combo >= 2 ? `${combo} de suite${mult() > 1 ? ` · XP ×${mult()}` : ''}` : ''}</span></div>`;
    const mult = () => Math.min(3, 1 + Math.floor(combo / 3));
    const lier = () => { $('#av-quit', zone).onclick = async () => { if (await U.confirmer('Quitter la leçon ? Ta progression dans cette leçon sera perdue (l\'XP gagnée est gardée).')) o.retour(); }; };

    /* 1. cartes à retenir */
    let ic = 0;
    const carteK = () => {
      if (ic >= o.cartes.length) return question();
      zone.innerHTML = `<div class="av-lecon">${tete()}<p class="note">À retenir ${ic + 1}/${o.cartes.length} · ${esc(o.titre)}</p>
        <div class="av-carte" tabindex="0"><div class="av-carte-in">${esc(o.cartes[ic])}</div></div>
        <div class="row" style="justify-content:center"><button class="btn" id="av-ok">${ic + 1 < o.cartes.length ? 'Compris, suivante' : 'C\'est parti pour les questions'}</button></div>
        <p class="note" style="text-align:center">Astuce : lis la carte, ferme les yeux et redis-la dans ta tête avant de continuer.</p></div>`;
      lier(); avancer('cartes', 1); $('#av-ok', zone).onclick = () => { ic++; carteK(); }; $('#av-ok', zone).focus();
    };

    /* 2. questions une par une */
    const question = () => {
      if (!file.length || vies <= 0) return fin();
      const q = file[0]; const reprise = repris.has(q);
      zone.innerHTML = `<div class="av-lecon">${tete()}<p class="note">${reprise ? 'Deuxième chance : cette question t\'avait échappé' : `Question ${Math.min(premieres + 1, total)}/${total}`} · ${esc(q.origine || o.titre)}</p>
        <div class="av-q"><div class="enonce">${REV.Quiz.enonceHtml(q)}</div>
        ${q.type === 'choix' ? `<div class="av-choix">${q.choix.map((c, k) => `<button class="btn sec" data-k="${k}"><span class="kbd">${k + 1}</span>${esc(c)}</button>`).join('')}</div>`
          : `<div class="row"><input id="av-rep" type="text" autocomplete="off" placeholder="Ta réponse${q.unite ? ' (en ' + esc(q.unite) + ')' : ''}" style="flex:1;min-width:160px"><button class="btn" id="av-val">Valider</button></div>`}
        <label class="chk av-sur"><input type="checkbox" id="av-sur">Je suis sûr(e)</label></div><div id="av-fb"></div></div>`;
      lier();
      const repondre = (rep) => {
        if (zone.querySelector('.av-q').classList.contains('fait')) return;
        const ok = REV.Quiz.juste(q, rep); if (ok === null) return U.toast('Écris une réponse.');
        zone.querySelector('.av-q').classList.add('fait');
        const sur = $('#av-sur', zone).checked;
        if (!reprise) { premieres++; if (sur) { a.conf.sur++; if (ok) a.conf.surJuste++; } else { a.conf.doute++; if (ok) a.conf.douteJuste++; } }
        S.noter(q.cle, !!ok);
        file.shift();
        const lec = zone.querySelector('.av-lecon');
        if (ok) {
          if (!reprise) bonnes++;
          combo++; comboMax = Math.max(comboMax, combo); const g = 4 * mult(); xp += g; S.gagnerXp(g); flotter(lec, `+${g} XP`); son('ok');
          avancer('combo', combo, true); if (sur) avancer('sur', 1);
          if (reprise && REV.Erreurs) { /* l'erreur vient d'être corrigée */ }
        } else {
          combo = 0; vies--; son('ko'); lec.classList.remove('secoue'); void lec.offsetWidth; lec.classList.add('secoue');
          if (REV.Erreurs) REV.Erreurs.ajouter(q);
          if (!reprise) { repris.add(q); file.splice(Math.min(file.length, 3), 0, q); }
        }
        if (q.type === 'choix') $$('[data-k]', zone).forEach((b) => { b.disabled = true; const k = +b.dataset.k; if (k === q.bonne) b.classList.add('bon'); else if (k === rep) b.classList.add('mauvais'); });
        const fb = $('#av-fb', zone);
        fb.innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}">${ok ? U.pick(['Juste !', 'Bien joué !', 'Exact !', 'Parfait !']) + (combo >= 3 ? ` Combo de ${combo} !` : '') : 'Pas tout à fait. Réponse attendue : <b>' + esc(REV.Quiz.bonneReponse(q)) + '</b>'}${q.sol ? '\n\n' + esc(q.sol) : ''}</div>
          <div class="row" style="margin-top:10px"><button class="btn" id="av-suiv">${vies <= 0 ? 'Voir le résultat' : 'Continuer'}</button><span class="note">Entrée pour continuer</span></div>`;
        if (REV.Explique) REV.Explique.ajouter(fb.querySelector('.feedback'), q, rep, ok, true);
        zone.querySelector('.av-tete').outerHTML = tete(); lier();
        S.save();
        const b = $('#av-suiv', zone); b.onclick = question; b.focus();
      };
      if (q.type === 'choix') $$('[data-k]', zone).forEach((b) => (b.onclick = () => repondre(+b.dataset.k)));
      else { const inp = $('#av-rep', zone); inp.focus(); $('#av-val', zone).onclick = () => repondre(inp.value); inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); repondre(inp.value); } }; }
      zone.onkeydown = (e) => { if (q.type === 'choix' && /^[1-9]$/.test(e.key) && !zone.querySelector('.av-q.fait')) { const b = zone.querySelector(`[data-k="${+e.key - 1}"]`); if (b) b.click(); } };
    };

    /* 3. fin */
    const fin = () => {
      zone.onkeydown = null;
      const taux = bonnes / total; const vivant = vies > 0;
      const et = !vivant ? 0 : taux >= 0.9 ? 3 : taux >= 0.7 ? 2 : taux >= 0.5 || o.boss ? 1 : 0;
      const avant = a.etoiles[o.cle] || 0;
      if (et > avant) a.etoiles[o.cle] = et;
      if (et > 0) a.faits[o.cle] = U.today();
      const bonus = et * 10 + (o.boss && et ? 30 : 0); if (bonus) { S.gagnerXp(bonus); xp += bonus; }
      a.lecons++; if (o.boss && et) a.boss++;
      let coffreBonus = avancer('lecons', 1); avancer('xp', xp);
      if (et === 3) coffreBonus = avancer('parfait', 1) || coffreBonus;
      if (o.boss && et) coffreBonus = avancer('boss', 1) || coffreBonus;
      if (o.reviser && et) coffreBonus = avancer('revision', 1) || coffreBonus;
      S.save();
      const coffres = (et === 3 && avant < 3 ? 1 : 0) + (o.boss && et && avant === 0 ? 1 : 0) + (coffreBonus ? 1 : 0);
      zone.innerHTML = `<div class="av-lecon av-fin"><h2 style="margin-top:0">${vivant ? (et === 3 ? 'Leçon parfaite !' : et ? 'Étape réussie' : 'Presque !') : 'Plus de vies'}</h2>
        <div class="av-grosses">${etoilesHtml(et)}</div>
        <p>${bonnes}/${total} justes du premier coup · meilleur combo ${comboMax} · <b>+${xp} XP</b></p>
        ${!vivant || !et ? '<p class="note">Pas grave : relis les cartes à retenir et retente. Les questions ratées sont dans ton carnet d\'erreurs.</p>' : ''}
        ${coffres ? `<div class="coffre" id="av-coffre" role="button" tabindex="0"><svg viewBox="0 0 64 56"><rect x="6" y="22" width="52" height="30" rx="4"/><path d="M6 24c0-10 8-18 26-18s26 8 26 18z"/><rect x="28" y="22" width="8" height="12" rx="2" class="serrure"/></svg><span>${coffres > 1 ? coffres + ' coffres à ouvrir' : 'Ouvrir le coffre'}</span></div><div id="av-gain"></div>` : ''}
        ${REV.Soutien ? REV.Soutien.rappel() : ''}
        <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="av-retour">Retour à la carte</button><button class="btn ghost" id="av-encore">Recommencer</button></div></div>`;
      if (et) { son('fin'); confettis(zone.querySelector('.av-fin')); }
      $('#av-retour', zone).onclick = o.retour;
      $('#av-encore', zone).onclick = () => lecon(zone, { ...o, questions: o.questions.map((x) => x.gid ? (REV.Quiz.depuisGen(x.gid, x.cle) || x) : x) });
      let reste = coffres; const cf = $('#av-coffre', zone);
      if (cf) cf.onclick = cf.onkeydown = (e) => {
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
        if (reste <= 0) return; reste--; const r = ouvrirCoffre(); son('coffre'); cf.classList.add('ouvert');
        $('#av-gain', zone).insertAdjacentHTML('beforeend', `<p class="gain">${r.c ? `<span class="pastille" style="background:${r.c}"></span>` : ''}${esc(r.txt)}</p>`);
        cf.querySelector('span').textContent = reste ? reste + ' coffre(s) restant(s)' : 'Coffre ouvert';
        if (REV.Objectifs) REV.Objectifs.verifier();
      };
      if (REV.Objectifs) REV.Objectifs.verifier();
    };
    o.cartes.length ? carteK() : question();
  }

  /* petit encart pour l'accueil */
  const encart = () => {
    if (!S.d.profil) return '';
    const Q = quetesDuJour(); const e = etatJour(); const n = Q.filter(([id, , c]) => (e[id] || 0) >= c).length;
    let rev = 0; try { for (const m of REV.matieresDuProfil(S.d.profil)) rev += etapes(m).filter((x) => x.reviser).length; } catch { /* rien */ }
    return `<a class="card av-encart" href="#aventure"><span><b>Aventure</b><br><span class="note">Apprends en jouant : leçons courtes, vies, combos, boss et coffres. Quêtes du jour ${n}/3${rev ? ` · ${rev} étape(s) à réviser` : ''}.</span></span><span class="btn small">${n === 3 ? 'Continuer' : 'Jouer'}</span></a>`;
  };

  return { ecran, appliquer, encart, quetesDuJour, etapes };
})();
