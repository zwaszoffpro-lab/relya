/* MINI-JEUX POUR APPRENDRE : contre la montre, memory, associations, pendu, frise chronologique, calcul mental.
   Les questions viennent des notions et des exercices des matières de l'élève. */
(() => {
  const { $, $$, esc, fr, pick, shuffle, sample, rnd } = U; const S = REV.Store;
  const icon = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const JEUX = [
    ['chrono', 'Contre la montre', '60 secondes pour répondre juste au plus de questions possible.', 'clock'],
    ['memory', 'Memory', 'Retrouve les paires notion – définition en retournant les cartes.', 'cards'],
    ['assoc', 'Associations', 'Relie chaque notion à sa définition.', 'target'],
    ['pendu', 'Pendu des notions', 'Devine le mot à partir de sa définition, lettre par lettre.', 'pen'],
    ['frise', 'Frise chronologique', 'Remets les événements historiques dans l\'ordre.', 'flag'],
    ['calcul', 'Calcul mental', '60 secondes de calculs rapides, sans calculatrice.', 'calc'],
  ];
  /* événements datés pour la frise (années négatives = avant J.-C.) */
  const FRISE = [[-508, 'Réformes de Clisthène : naissance de la démocratie athénienne'], [-27, 'Auguste devient le premier empereur romain'], [212, 'Édit de Caracalla : citoyenneté romaine pour les hommes libres'],
    [476, 'Fin de l\'Empire romain d\'Occident'], [800, 'Couronnement de Charlemagne'], [1453, 'Prise de Constantinople par les Ottomans'], [1492, 'Christophe Colomb atteint l\'Amérique'],
    [1517, 'Luther publie ses 95 thèses'], [1598, 'Édit de Nantes'], [1685, 'Révocation de l\'édit de Nantes'], [1776, 'Déclaration d\'indépendance des États-Unis'],
    [1789, 'Déclaration des droits de l\'homme et du citoyen'], [1792, 'Proclamation de la Première République'], [1804, 'Code civil ; Napoléon sacré empereur'], [1815, 'Bataille de Waterloo'],
    [1848, 'Abolition de l\'esclavage et suffrage universel masculin en France'], [1871, 'Proclamation de l\'Empire allemand'], [1882, 'Lois Ferry : école obligatoire, gratuite et laïque'],
    [1905, 'Loi de séparation des Églises et de l\'État'], [1914, 'Début de la Première Guerre mondiale'], [1916, 'Bataille de Verdun'], [1917, 'Révolution russe'],
    [1919, 'Traité de Versailles'], [1929, 'Krach de Wall Street'], [1933, 'Hitler devient chancelier'], [1936, 'Front populaire'], [1939, 'Début de la Seconde Guerre mondiale'],
    [1944, 'Droit de vote des femmes en France'], [1945, 'Création de l\'ONU'], [1947, 'Indépendance de l\'Inde'], [1957, 'Traité de Rome'], [1958, 'Constitution de la Ve République'],
    [1962, 'Indépendance de l\'Algérie ; crise des missiles de Cuba'], [1969, 'Premiers pas sur la Lune'], [1975, 'Loi Veil'], [1981, 'Abolition de la peine de mort en France'],
    [1989, 'Chute du mur de Berlin'], [1991, 'Disparition de l\'URSS'], [1992, 'Traité de Maastricht'], [2002, 'Mise en circulation de l\'euro'], [2015, 'Accord de Paris sur le climat']];

  /* notions des matières du profil (ou d'une matière) : [terme, définition, chapitre] */
  const notions = (m) => { const p = S.d.profil; const out = [];
    for (const mm of m ? [m] : REV.matieresDuProfil(p)) for (const n of Object.keys(REV.data[mm] || {})) for (const c of REV.data[mm][n]) for (const [t, d] of c.n || []) out.push([t, d, c]);
    return out; };
  const mats = () => REV.matieresDuProfil(S.d.profil).filter((m) => notions(m).length >= 6);
  const fin = (jeu, score, zone, detail = '') => {
    const rec = S.d.records[jeu] || 0; const record = score > rec; if (record) S.d.records[jeu] = score;
    S.d.jeux.push({ jeu, score, date: U.today() }); if (S.d.jeux.length > 500) S.d.jeux.shift();
    S.gagnerXp(Math.max(2, Math.round(score / 2))); S.save(); REV.Objectifs && REV.Objectifs.verifier();
    zone.insertAdjacentHTML('afterbegin', `<div class="card" style="margin-bottom:14px;border-left:4px solid var(--corail)"><div class="row"><div class="big-score">${score}</div><div style="flex:1"><b>${record ? 'Nouveau record !' : `Record : ${rec}`}</b><br><span class="note">${esc(detail)}</span></div><button class="btn" data-rejouer>${icon('refresh')}Rejouer</button></div></div>`);
    zone.querySelector('[data-rejouer]').onclick = () => lancer(jeu, zone.dataset.m);
  };

  function ecran(main) {
    const ms = mats();
    main.innerHTML = `<div class="page-head"><h1>Mini-jeux</h1><p class="sub" style="margin:0">Pour réviser autrement, quelques minutes. Les questions viennent de tes matières.</p></div>
      <div class="row" style="margin-bottom:14px"><label>Matière <select id="jx-m"><option value="">Toutes mes matières</option>${ms.map((m) => `<option value="${m}">${esc(nomMat(m))}</option>`).join('')}</select></label></div>
      <div class="grid wide">${JEUX.map(([id, nom, desc, ic]) => `<div class="card click" data-j="${id}"><div class="row"><h3 style="margin:0;flex:1">${icon(ic)} ${esc(nom)}</h3><span class="tag">record ${S.d.records[id] || 0}</span></div><p class="note" style="margin:6px 0 0">${esc(desc)}</p></div>`).join('')}</div>
      <div id="jx-zone" style="margin-top:20px"></div>`;
    $$('[data-j]', main).forEach((c) => (c.onclick = () => { const z = $('#jx-zone', main); z.dataset.m = $('#jx-m', main).value; lancer(c.dataset.j, z.dataset.m); z.scrollIntoView({ behavior: 'smooth' }); }));
  }
  function lancer(jeu, m) {
    const z = $('#jx-zone'); if (!z) return; z.dataset.m = m || ''; clearInterval(z._t);
    IMPL[jeu](z, m || '');
  }

  /* ----- contre la montre ----- */
  function chrono(z, m) {
    const ns = notions(m); const p = S.d.profil;
    const chs = (m ? [m] : REV.matieresDuProfil(p)).flatMap((mm) => REV.chapitres(mm, p.niveau)).filter((c) => (c.q || []).length || (c.g || []).length);
    const question = () => {
      if (ns.length >= 4 && Math.random() < 0.55) { const [t, d] = pick(ns); const choix = shuffle([t, ...sample(ns.filter((x) => x[0] !== t), 3).map((x) => x[0])]); return { q: d, choix, bonne: choix.indexOf(t) }; }
      for (let k = 0; k < 10 && chs.length; k++) { const q = REV.Quiz.chapitre(pick(chs), 1)[0]; if (q && q.type === 'choix') return q; }
      const [t, d] = pick(ns); const choix = shuffle([t, ...sample(ns.filter((x) => x[0] !== t), 3).map((x) => x[0])]); return { q: d, choix, bonne: choix.indexOf(t) };
    };
    if (ns.length < 4 && !chs.length) { z.innerHTML = '<p class="notice">Pas assez de contenu pour ce jeu dans cette matière.</p>'; return; }
    let score = 0, faux = 0, reste = 60, q = null;
    const rendu = () => { q = question(); z.querySelector('.jx-q').innerHTML = `<div class="enonce">${esc(q.q)}</div><div class="choices num">${q.choix.map((c, i) => `<button class="choice" data-i="${i}"><span class="note">${i + 1}</span> ${esc(c)}</button>`).join('')}</div>`; };
    z.innerHTML = `<div class="question"><div class="row"><span class="timer" id="jx-t">01:00</span><span class="spacer"></span><b>Score : <span id="jx-s">0</span></b></div><div class="jx-q" style="margin-top:10px"></div></div>`;
    const repondre = (i) => { if (reste <= 0) return; if (i === q.bonne) score++; else faux++; $('#jx-s').textContent = score; rendu(); };
    z.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) repondre(+b.dataset.i); };
    const clav = (e) => { if (!document.body.contains(z) || reste <= 0) return document.removeEventListener('keydown', clav); if (['1', '2', '3', '4'].includes(e.key)) repondre(+e.key - 1); };
    document.addEventListener('keydown', clav);
    rendu();
    z._t = setInterval(() => { reste--; const t = $('#jx-t'); if (t) t.textContent = U.fmtTime(Math.max(0, reste)); if (reste <= 0) { clearInterval(z._t); z.onclick = null; z.innerHTML = ''; fin('chrono', score, z, `${score} bonnes réponses, ${faux} erreurs`); } }, 1000);
  }
  /* ----- memory ----- */
  function memory(z, m) {
    const ns = sample(notions(m), 6); if (ns.length < 4) { z.innerHTML = '<p class="notice">Pas assez de notions pour ce jeu dans cette matière.</p>'; return; }
    const cartes = shuffle(ns.flatMap(([t, d], i) => [{ i, txt: t, type: 't' }, { i, txt: d.length > 110 ? d.slice(0, 107) + '…' : d, type: 'd' }]));
    let ouvertes = [], trouvees = 0, coups = 0; const t0 = Date.now();
    z.innerHTML = `<p class="note">Retourne deux cartes : une notion et sa définition. Coups : <b id="jx-c">0</b></p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${cartes.map((c, k) => `<button class="card" data-k="${k}" style="min-height:120px;font:inherit;cursor:pointer;text-align:center;display:grid;place-items:center;padding:10px;color:var(--text)"><span class="note">?</span></button>`).join('')}</div>`;
    z.onclick = (e) => {
      const b = e.target.closest('[data-k]'); if (!b || b.disabled || ouvertes.length === 2 || ouvertes.includes(b)) return;
      const c = cartes[+b.dataset.k]; b.innerHTML = `<span style="${c.type === 't' ? 'font-weight:700;font-family:var(--serif);font-size:17px' : 'font-size:13px'}">${esc(c.txt)}</span>`; b.style.borderColor = 'var(--accent)'; ouvertes.push(b);
      if (ouvertes.length === 2) {
        coups++; $('#jx-c').textContent = coups; const [a, bb] = ouvertes.map((x) => cartes[+x.dataset.k]);
        if (a.i === bb.i && a.type !== bb.type) { ouvertes.forEach((x) => { x.disabled = true; x.style.background = 'var(--ok-soft)'; x.style.borderColor = 'var(--ok)'; }); ouvertes = []; trouvees++;
          if (trouvees === ns.length) { const s = Math.max(10, 100 - (coups - ns.length) * 6); z.onclick = null; setTimeout(() => { z.innerHTML = ''; fin('memory', s, z, `${coups} coups en ${Math.round((Date.now() - t0) / 1000)} s`); }, 600); } }
        else setTimeout(() => { ouvertes.forEach((x) => { x.innerHTML = '<span class="note">?</span>'; x.style.borderColor = ''; }); ouvertes = []; }, 1100);
      }
    };
  }
  /* ----- associations ----- */
  function assoc(z, m) {
    const ns = sample(notions(m), 5); if (ns.length < 4) { z.innerHTML = '<p class="notice">Pas assez de notions pour ce jeu dans cette matière.</p>'; return; }
    const defs = shuffle(ns.map((x, i) => ({ i, d: x[1] }))); let choisi = null, ok = 0, erreurs = 0;
    z.innerHTML = `<p class="note">Clique une notion à gauche, puis sa définition à droite.</p><div class="grid cols-2" style="grid-template-columns:minmax(0,1fr) minmax(0,2fr)">
      <div style="display:grid;gap:8px;align-content:start">${ns.map(([t], i) => `<button class="choice" data-t="${i}"><b>${esc(t)}</b></button>`).join('')}</div>
      <div style="display:grid;gap:8px;align-content:start">${defs.map((x) => `<button class="choice" data-d="${x.i}">${esc(x.d)}</button>`).join('')}</div></div>`;
    z.onclick = (e) => {
      const t = e.target.closest('[data-t]'), d = e.target.closest('[data-d]');
      if (t && !t.disabled) { $$('[data-t]', z).forEach((x) => x.classList.remove('sel')); t.classList.add('sel'); choisi = +t.dataset.t; }
      if (d && !d.disabled && choisi !== null) {
        if (+d.dataset.d === choisi) { d.classList.add('good'); d.disabled = true; const tt = z.querySelector(`[data-t="${choisi}"]`); tt.classList.remove('sel'); tt.classList.add('good'); tt.disabled = true; choisi = null; ok++;
          if (ok === ns.length) { const s = Math.max(10, 100 - erreurs * 15); z.onclick = null; setTimeout(() => { z.innerHTML = ''; fin('assoc', s, z, `${erreurs} erreur(s)`); }, 500); } }
        else { erreurs++; d.classList.add('bad'); setTimeout(() => d.classList.remove('bad'), 600); }
      }
    };
  }
  /* ----- pendu ----- */
  function pendu(z, m) {
    const ns = notions(m).filter(([t]) => /^[\p{L}' -]{3,24}$/u.test(t) && t.split(' ').length <= 3);
    if (!ns.length) { z.innerHTML = '<p class="notice">Pas de notion adaptée au pendu dans cette matière.</p>'; return; }
    const [terme, def] = pick(ns); const base = (c) => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
    const lettres = new Set(); let erreurs = 0; const MAX = 7;
    const cache = () => [...terme].map((c) => (/[\p{L}]/u.test(c) ? (lettres.has(base(c)) ? c.toUpperCase() : '_') : c)).join(' ');
    const rendu = () => {
      const gagne = !cache().includes('_'), perdu = erreurs >= MAX;
      z.innerHTML = `<div class="question"><p class="note" style="margin:0">Définition</p><p style="font-size:17px">${esc(def)}</p>
        <div style="font-family:Consolas,monospace;font-size:28px;letter-spacing:2px;margin:14px 0">${esc(gagne || perdu ? terme.toUpperCase().split('').join(' ') : cache())}</div>
        <div class="row"><span class="note">Erreurs : ${erreurs} / ${MAX}</span><div class="bar" style="flex:1;max-width:200px"><i style="width:${(100 * erreurs) / MAX}%;background:var(--ko)"></i></div></div>
        <div class="chips" style="margin-top:12px">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l) => `<button class="chip ${lettres.has(l) ? 'on' : ''}" data-l="${l}" ${lettres.has(l) || gagne || perdu ? 'disabled' : ''}>${l}</button>`).join('')}</div></div>`;
      if (gagne || perdu) { const s = gagne ? Math.max(10, 100 - erreurs * 12) : 0; setTimeout(() => fin('pendu', s, z, gagne ? `Trouvé : ${terme}` : `C'était « ${terme} »`), 300); }
    };
    z.onclick = (e) => { const b = e.target.closest('[data-l]'); if (!b || b.disabled) return; const l = b.dataset.l; lettres.add(l); if (![...terme].some((c) => base(c) === l)) erreurs++; rendu(); };
    rendu();
  }
  /* ----- frise ----- */
  function frise(z) {
    const evts = sample(FRISE, 5); const ordre = []; const an = (y) => (y < 0 ? `${-y} av. J.-C.` : String(y));
    const rendu = () => {
      const fini = ordre.length === evts.length;
      z.innerHTML = `<p class="note">Clique les événements du plus ancien au plus récent.</p>
        <div style="display:grid;gap:8px">${evts.map((e, i) => { const pos = ordre.indexOf(i); return `<button class="choice ${fini ? (evts.slice().sort((a, b) => a[0] - b[0])[pos] === e ? 'good' : 'bad') : pos >= 0 ? 'sel' : ''}" data-e="${i}" ${pos >= 0 ? 'disabled' : ''}>${pos >= 0 ? `<b>${pos + 1}.</b> ` : ''}${esc(e[1])}${fini ? ` — <b>${an(e[0])}</b>` : ''}</button>`; }).join('')}</div>
        ${fini ? '' : '<button class="btn sec small" id="jx-annul" style="margin-top:10px">Annuler le dernier choix</button>'}`;
      if (fini) { const tri = evts.slice().sort((a, b) => a[0] - b[0]); const bons = ordre.filter((i, k) => tri[k] === evts[i]).length; setTimeout(() => fin('frise', bons * 20, z, `${bons}/5 à la bonne place`), 200); }
      else $('#jx-annul', z).onclick = () => { ordre.pop(); rendu(); };
    };
    z.onclick = (e) => { const b = e.target.closest('[data-e]'); if (b && !b.disabled) { ordre.push(+b.dataset.e); rendu(); } };
    rendu();
  }
  /* ----- calcul mental ----- */
  function calcul(z) {
    let score = 0, reste = 60, rep = 0;
    const nouveau = () => {
      const op = pick(['+', '−', '×', '÷']); let a, b;
      if (op === '+') { a = rnd(12, 99); b = rnd(12, 99); rep = a + b; } else if (op === '−') { a = rnd(20, 120); b = rnd(5, a); rep = a - b; }
      else if (op === '×') { a = rnd(3, 15); b = rnd(3, 12); rep = a * b; } else { b = rnd(2, 12); rep = rnd(2, 12); a = b * rep; }
      z.querySelector('.jx-calc').textContent = `${a} ${op} ${b} =`; const inp = z.querySelector('input'); inp.value = ''; inp.focus();
    };
    z.innerHTML = `<div class="question" style="text-align:center"><div class="row"><span class="timer" id="jx-t">01:00</span><span class="spacer"></span><b>Score : <span id="jx-s">0</span></b></div>
      <div class="jx-calc" style="font-family:var(--serif);font-size:40px;font-weight:700;margin:18px 0"></div><input inputmode="numeric" style="font-size:24px;width:160px;text-align:center" autocomplete="off"><p class="note">Tape le résultat : il est validé dès qu'il est juste.</p></div>`;
    const inp = z.querySelector('input');
    inp.oninput = () => { if (U.parseNum(inp.value) === rep) { score++; $('#jx-s').textContent = score; nouveau(); } };
    nouveau();
    z._t = setInterval(() => { reste--; const t = $('#jx-t'); if (t) t.textContent = U.fmtTime(Math.max(0, reste)); if (reste <= 0) { clearInterval(z._t); z.innerHTML = ''; fin('calcul', score, z, `${score} calculs justes`); } }, 1000);
  }

  const IMPL = { chrono, memory, assoc, pendu, frise, calcul };
  REV.Jeux = { ecran, JEUX, IMPL, fin, notions, FRISE };
})();
