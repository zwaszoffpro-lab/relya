/* Tableau de bord de Relya : lit /api/stats (clé obligatoire) et les téléchargements GitHub, puis dessine
   les chiffres. Aucune bibliothèque, aucun style en ligne (la CSP l'interdit) : positions via el.style (CSSOM). */
(() => {
  'use strict';
  const CLE = 'relya.admin.cle';
  const API = '/api/stats';
  const DEPOT = 'https://api.github.com/repos/zwaszoffpro-lab/relya/releases?per_page=100';
  const $ = (s) => document.querySelector(s);
  const SVG = 'http://www.w3.org/2000/svg';
  const nf = new Intl.NumberFormat('fr-FR');
  const NIVEAUX = {
    '2nde': 'Seconde', '1re': 'Première générale', tle: 'Terminale générale', '1re_t': 'Première techno', tle_t: 'Terminale techno',
    cap: 'CAP', bp2: 'Seconde pro', bp1: 'Première pro', bpt: 'Terminale pro', cpge: 'Prépa 1re année', cpge2: 'Prépa 2e année',
    bts1: 'BTS 1re année', bts2: 'BTS 2e année', but1: 'BUT 1', but2: 'BUT 2', but3: 'BUT 3', l1: 'Licence 1', l2: 'Licence 2',
    l3: 'Licence 3', lpro: 'Licence pro', m1: 'Master 1', m2: 'Master 2', sante1: 'PASS / LAS', sante2: 'Santé (années suivantes)',
    ecole1: 'École post-bac (1 à 3)', ecole2: 'École (4 et 5)', inconnu: 'Pas encore choisi',
  };
  const PLATEFORMES = { web: 'Site web', windows: 'Windows', android: 'Android', ios: 'iPhone / iPad (web)' };

  const lireCle = () => sessionStorage.getItem(CLE) || localStorage.getItem(CLE) || '';
  function oublier() { sessionStorage.removeItem(CLE); localStorage.removeItem(CLE); }

  function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svg(tag, attrs) { const e = document.createElementNS(SVG, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }

  /* ---------- bulle d'info au survol ---------- */
  const bulle = $('#tb-bulle');
  function montrer(ev, titre, valeur) {
    bulle.replaceChildren(el('b', null, valeur), el('span', null, titre));
    bulle.hidden = false;
    const r = bulle.getBoundingClientRect();
    let x = ev.clientX + 14, y = ev.clientY - r.height - 10;
    if (x + r.width > innerWidth - 8) x = ev.clientX - r.width - 14;
    if (y < 8) y = ev.clientY + 16;
    bulle.style.left = x + 'px'; bulle.style.top = y + 'px';
  }
  const cacher = () => { bulle.hidden = true; };

  /* ---------- 30 derniers jours (dates UTC, comme la base) ---------- */
  function jours30() {
    const t = []; const d = new Date();
    for (let i = 29; i >= 0; i--) { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - i)); t.push(x.toISOString().slice(0, 10)); }
    return t;
  }
  const court = (j) => { const [, m, d] = j.split('-'); return `${+d}/${+m}`; };
  const long = (j) => new Date(j + 'T12:00:00Z').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' });

  /* les graphiques sont dessinés à la taille réelle de leur carte (texte lisible) : on redessine si elle change */
  const graphes = new Map();
  let attente = 0;
  addEventListener('resize', () => { clearTimeout(attente); attente = setTimeout(() => graphes.forEach((a, b) => barres(b, ...a)), 150); });

  /* ---------- graphique en barres verticales, une seule série ---------- */
  function barres(boite, jours, valeurs, unite) {
    boite.replaceChildren();
    graphes.set(boite, [jours, valeurs, unite]);
    const W = Math.max(260, Math.round(boite.clientWidth || 600)), H = 190, G = 34, B = 22, T = 10; // marge gauche, bas, haut
    const max = Math.max(1, ...valeurs);
    const brut = max / 4, p10 = Math.pow(10, Math.floor(Math.log10(brut))), m = brut / p10;
    const pas = Math.max(1, (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p10); // graduation « ronde », 4 lignes environ
    const haut = Math.ceil(max / pas) * pas;
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${unite} par jour, 30 derniers jours` });
    const y = (v) => T + (H - T - B) * (1 - v / haut);
    for (let v = 0; v <= haut; v += pas) {
      s.append(svg('line', { x1: G, x2: W, y1: y(v), y2: y(v), class: v ? 'grille' : 'base' }));
      const t = svg('text', { x: G - 6, y: y(v) + 4, class: 'axe', 'text-anchor': 'end' }); t.textContent = nf.format(v); s.append(t);
    }
    const larg = (W - G) / jours.length;
    jours.forEach((j, i) => {
      const v = valeurs[i] || 0; const x = G + i * larg;
      if (v > 0) {
        const h = y(0) - y(v), bw = Math.max(3, larg - 4), r = Math.min(4, bw / 2, h);
        const x0 = x + 2, y0 = y(v), x1 = x0 + bw, yb = y(0);
        s.append(svg('path', { class: 'barre', d: `M${x0},${yb}V${y0 + r}Q${x0},${y0} ${x0 + r},${y0}H${x1 - r}Q${x1},${y0} ${x1},${y0 + r}V${yb}Z` }));
      }
      if ((jours.length - 1 - i) % (W < 400 ? 7 : 5) === 0) {
        const t = svg('text', { x: x + larg / 2, y: H - 6, class: 'axe', 'text-anchor': 'middle' }); t.textContent = court(j); s.append(t);
      }
      const zone = svg('rect', { x, y: T, width: larg, height: H - T - B, class: 'zone', tabindex: '0', 'aria-label': `${long(j)} : ${nf.format(v)} ${unite}` });
      const voir = (ev) => { zone.classList.add('survol'); montrer(ev, long(j), `${nf.format(v)} ${unite}`); };
      zone.addEventListener('mousemove', voir);
      zone.addEventListener('mouseleave', () => { zone.classList.remove('survol'); cacher(); });
      zone.addEventListener('focus', () => { const r = zone.getBoundingClientRect(); voir({ clientX: r.left + r.width / 2, clientY: r.top + 40 }); });
      zone.addEventListener('blur', () => { zone.classList.remove('survol'); cacher(); });
      s.append(zone);
    });
    boite.append(s);
  }

  /* ---------- répartition en barres horizontales ---------- */
  function repartition(boite, lignes, nom) {
    boite.replaceChildren();
    if (!lignes.length) { boite.append(el('p', 'tb-sous', 'Rien pour l\'instant.')); return; }
    const total = lignes.reduce((a, l) => a + l.n, 0) || 1;
    const max = Math.max(...lignes.map((l) => l.n), 1);
    const liste = el('ul', 'tb-repart');
    for (const l of lignes) {
      const li = el('li');
      const tete = el('div', 'tb-rl');
      tete.append(el('span', null, nom(l.cle)), el('b', null, `${nf.format(l.n)} · ${Math.round((l.n / total) * 100)} %`));
      const piste = el('div', 'tb-piste'); const b = el('i'); b.style.width = Math.max(2, (l.n / max) * 100) + '%'; piste.append(b);
      li.append(tete, piste); liste.append(li);
    }
    boite.append(liste);
  }

  /* ---------- tuiles de chiffres clés ---------- */
  function tuiles(d, windows) {
    const t = $('#tb-tuiles'); t.replaceChildren();
    const ret = d.retention && d.retention.cohorte ? Math.round((d.retention.revenus / d.retention.cohorte) * 100) + ' %' : '—';
    const apk = (d.apk || []).reduce((a, x) => a + (x.n || 0), 0);
    const L = [
      ['Actifs aujourd\'hui', d.actifs.j1, 'appareils ouverts depuis minuit (UTC)'],
      ['Actifs 7 jours', d.actifs.j7, 'appareils différents'],
      ['Actifs 30 jours', d.actifs.j30, 'appareils différents'],
      ['Nouveaux 7 jours', d.nouveaux.j7, `${nf.format(d.nouveaux.j30 || 0)} sur 30 jours`],
      ['Appareils au total', d.total.appareils, `${nf.format(d.total.comptes || 0)} comptes créés`],
      ['Questions 30 jours', d.actifs.questions30, 'réponses données dans l\'appli'],
      ['Revenus après 7 jours', ret, d.retention && d.retention.cohorte ? `sur ${nf.format(d.retention.cohorte)} nouveaux appareils` : 'il faut 7 jours de recul'],
      ['Téléchargements', windows == null ? apk : apk + windows, windows == null ? 'Android (GitHub indisponible)' : `${nf.format(windows)} Windows · ${nf.format(apk)} Android`],
    ];
    for (const [titre, v, note] of L) {
      const c = el('div', 'tb-tuile');
      c.append(el('span', 'tb-t', titre), el('b', null, typeof v === 'number' ? nf.format(v) : String(v ?? 0)), el('small', null, note));
      t.append(c);
    }
  }

  async function telechargementsWindows() {
    try {
      const r = await fetch(DEPOT, { headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!r.ok) return null;
      const rel = await r.json();
      let n = 0;
      for (const x of rel) for (const a of x.assets || []) if (/\.zip$/i.test(a.name)) n += a.download_count || 0;
      return n;
    } catch { return null; }
  }

  async function charger() {
    const cle = lireCle();
    if (!cle) return afficherConnexion();
    $('#tb-rafraichir').disabled = true;
    let r;
    try { r = await fetch(API, { headers: { Authorization: 'Bearer ' + cle }, cache: 'no-store', credentials: 'omit' }); }
    catch { return afficherConnexion('Impossible de joindre le serveur. Vérifie ta connexion.'); }
    finally { $('#tb-rafraichir').disabled = false; }
    if (r.status === 401) { oublier(); return afficherConnexion('Clé incorrecte.'); }
    if (!r.ok) return afficherConnexion(`Le serveur a répondu ${r.status}. Réessaie dans un instant.`);
    const d = await r.json();
    const windows = await telechargementsWindows();
    $('#tb-connexion').hidden = true; $('#tb-contenu').hidden = false; $('#tb-sortir').hidden = false;
    $('#tb-maj').textContent = 'Mis à jour le ' + new Date(d.maj).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' });
    $('#tb-vide').hidden = !!d.total.appareils;
    tuiles(d, windows);

    const J = jours30();
    const parJour = (liste, cle) => { const m = new Map(liste.map((x) => [x.jour, x[cle] || 0])); return J.map((j) => m.get(j) || 0); };
    const actifs = parJour(d.serie, 'actifs'), questions = parJour(d.serie, 'questions'), nouveaux = parJour(d.nouveauxJour, 'nouveaux');
    barres($('#g-actifs'), J, actifs, 'appareils');
    barres($('#g-nouveaux'), J, nouveaux, 'nouveaux');
    barres($('#g-questions'), J, questions, 'questions');

    repartition($('#r-plateformes'), d.plateformes, (c) => PLATEFORMES[c] || c);
    repartition($('#r-niveaux'), d.niveaux, (c) => NIVEAUX[String(c).toLowerCase()] || c);
    repartition($('#r-versions'), d.versions, (c) => (c === 'inconnue' ? 'Inconnue' : 'Version ' + c));
    const tel = [];
    if (windows != null) tel.push({ cle: 'Windows (GitHub)', n: windows });
    for (const a of d.apk || []) tel.push({ cle: /\.apk$/i.test(a.cle) ? 'Android (APK)' : a.cle, n: a.n || 0 });
    repartition($('#r-telech'), tel.filter((x) => x.n > 0), (c) => c);

    const corps = $('#tb-table tbody'); corps.replaceChildren();
    for (let i = J.length - 1; i >= 0; i--) {
      const tr = el('tr');
      tr.append(el('th', null, long(J[i])), el('td', null, nf.format(actifs[i])), el('td', null, nf.format(nouveaux[i])), el('td', null, nf.format(questions[i])));
      tr.firstChild.setAttribute('scope', 'row');
      corps.append(tr);
    }
  }

  function afficherConnexion(msg) {
    $('#tb-contenu').hidden = true; $('#tb-connexion').hidden = false; $('#tb-sortir').hidden = true;
    const e = $('#tb-erreur'); e.hidden = !msg; e.textContent = msg || '';
    $('#tb-cle').focus();
  }

  $('#tb-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = $('#tb-cle').value.trim();
    if (!v) return;
    oublier();
    ($('#tb-souvenir').checked ? localStorage : sessionStorage).setItem(CLE, v);
    $('#tb-cle').value = '';
    charger();
  });
  $('#tb-sortir').addEventListener('click', () => { oublier(); afficherConnexion(); });
  $('#tb-rafraichir').addEventListener('click', charger);

  if (!/(^|\.)relya-app\.pages\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)) {
    afficherConnexion('Le tableau de bord ne marche que sur https://relya-app.pages.dev/admin/');
    $('#tb-form').hidden = true;
  } else charger();
})();
