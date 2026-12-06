/* Révisio — outils de révision valables pour toutes les matières, sans IA ni connexion :
   - « Je récite » : écrire de mémoire tout ce qu'on sait d'un chapitre, puis voir ce qu'on a retrouvé ou oublié ;
   - carte mentale du chapitre (dessinée en SVG, imprimable) ;
   - lecture du cours à voix haute ;
   - glossaire de toutes les notions, toutes matières. */
REV.Outils2 = (() => {
  const { esc } = U;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const nomNiv = (id) => (REV.niveaux.find((n) => n.id === id) || { nom: id }).nom;
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ');
  const VIDES = new Set('avec dans pour sans sous entre leur leurs elle elles ils nous vous mais donc aussi plus moins tres tout tous toute toutes cette celle celui ceux sont etre avoir fait faire peut peuvent comme quand lorsque ainsi alors selon autre autres meme memes encore deux trois quelque chaque dont entre apres avant depuis lors cela ceci notre votre leur une des les par sur aux est ont qui que quoi ou'.split(' '));
  /* racines des mots importants d'un texte (6 premières lettres, sans accents) */
  const racines = (s) => [...new Set(norm(s).split(' ').filter((w) => w.length >= 4 && !VIDES.has(w)).map((w) => w.slice(0, 6)))];

  /* ===== JE RÉCITE ===== */
  function recite(zone, c) {
    const cle = U.cle('recite:' + c.id);
    let hist = []; try { hist = JSON.parse(localStorage.getItem(cle) || '[]'); } catch { /* rien */ }
    const elements = [...(c.k || []).map((k) => ({ type: 'Point clé', t: k, d: '' })), ...(c.n || []).map(([t, d]) => ({ type: 'Notion', t, d }))];
    if (!elements.length) { zone.innerHTML = '<div class="notice">Ce chapitre n\'a pas encore de points clés à réciter.</div>'; return; }
    zone.innerHTML = `<div class="card big" style="margin-top:16px"><h3 style="margin-top:0">Je récite : ${esc(c.t)}</h3>
      <p class="note">Sans regarder le cours, écris tout ce dont tu te souviens : définitions, formules, auteurs, dates, exemples. Le fait de chercher dans sa mémoire fixe bien mieux que relire. Ensuite, Révisio te montre ce que tu as retrouvé et ce qui t'a échappé.</p>
      ${hist.length ? `<p class="note">Tes essais précédents : ${hist.slice(-5).map((h) => `${h.s} %`).join(' → ')}</p>` : ''}
      <textarea id="rc-txt" style="min-height:200px" placeholder="Tout ce que je sais sur ce chapitre…"></textarea>
      <div class="row" style="margin-top:8px"><button class="btn" id="rc-ok">J'ai fini, comparer</button><button class="btn sec" id="rc-chrono">Chrono 5 min</button><span class="timer" id="rc-t" hidden></span></div><div id="rc-res"></div></div>`;
    $('#rc-chrono', zone).onclick = () => {
      let r = 300; const t = $('#rc-t', zone); t.hidden = false; clearInterval(zone._rc);
      zone._rc = setInterval(() => { r--; if (!document.body.contains(t)) return clearInterval(zone._rc); t.textContent = U.fmtTime(Math.max(0, r)); if (r <= 0) { clearInterval(zone._rc); U.toast('5 minutes : compare maintenant avec le cours.'); } }, 1000);
    };
    $('#rc-ok', zone).onclick = () => {
      const txt = $('#rc-txt', zone).value;
      if (txt.trim().length < 15) return U.toast('Écris d\'abord ce dont tu te souviens.');
      clearInterval(zone._rc);
      const mots = new Set(racines(txt));
      const res = elements.map((e) => {
        const cles = e.type === 'Notion' ? racines(e.t) : racines(e.t).slice(0, 8);
        const trouves = cles.filter((r) => mots.has(r));
        const part = cles.length ? trouves.length / cles.length : 0;
        return { ...e, ok: e.type === 'Notion' ? part >= 0.6 : part >= 0.5 };
      });
      const s = Math.round((100 * res.filter((r) => r.ok).length) / res.length);
      hist.push({ s, j: U.today() }); try { localStorage.setItem(cle, JSON.stringify(hist.slice(-20))); } catch { /* rien */ }
      REV.Store.gagnerXp(10);
      const oublis = res.filter((r) => !r.ok);
      $('#rc-res', zone).innerHTML = `<div class="feedback" style="margin-top:14px"><p><b>Tu as retrouvé ${res.length - oublis.length} élément${res.length - oublis.length > 1 ? 's' : ''} sur ${res.length} (${s} %).</b> ${s >= 80 ? 'Très bien : reviens dans quelques jours pour vérifier que ça tient.' : s >= 50 ? 'Bonne base. Relis ce qui manque, puis recommence demain.' : 'Normal au début : relis les éléments oubliés, puis recommence dans une heure.'}</p>
        <div class="grid cols-2"><div><h4>Retrouvé</h4><ul>${res.filter((r) => r.ok).map((r) => `<li>${esc(r.t)}</li>`).join('') || '<li class="note">Rien pour l\'instant.</li>'}</ul></div>
        <div><h4>À revoir</h4><ul>${oublis.map((r) => `<li><b>${esc(r.t)}</b>${r.d ? `<br><span class="note">${esc(r.d)}</span>` : ''}</li>`).join('') || '<li class="note">Rien : tout y est !</li>'}</ul></div></div>
        <p class="note">La comparaison repère les mots importants du cours dans ton texte : elle ne juge pas la justesse de ce que tu as écrit. Vérifie aussi tes formules.</p>
        <div class="row"><button class="btn sec" id="rc-again">Recommencer</button>${oublis.some((o) => o.d) && REV.Erreurs ? '<button class="btn ghost" id="rc-carnet">Mettre les notions oubliées dans mon carnet d\'erreurs</button>' : ''}</div></div>`;
      $('#rc-again', zone).onclick = () => recite(zone, c);
      if ($('#rc-carnet', zone)) $('#rc-carnet', zone).onclick = (e) => {
        oublis.filter((o) => o.d).forEach((o) => REV.Erreurs.ajouter({ q: `${c.t} — quel terme correspond à : « ${o.d} » ?`, cle: c.id, origine: 'Récitation', type: 'texte', a: o.t, sol: `${o.t} : ${o.d}` }));
        U.toast('Ajouté au carnet d\'erreurs'); e.target.disabled = true;
      };
    };
    zone.scrollIntoView({ behavior: 'smooth' });
  }

  /* ===== CARTE MENTALE ===== */
  function couper(t, n) {
    const mots = String(t).replace(/[\u20D7\u0304]/g, '').split(/\s+/); const l = []; let cur = '';
    mots.forEach((w) => { if ((cur + ' ' + w).trim().length > n && cur) { l.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
    if (cur) l.push(cur);
    return l.length > 3 ? [...l.slice(0, 2), l[2] + '…'] : l;
  }
  function carte(zone, c, m) {
    const coul = (REV.matieres[m] || {}).c || '#24489C';
    const notions = (c.n || []).map(([t, d]) => ({ t, d }));
    const points = (c.k || []).map((k) => ({ t: k.replace(/\s*[:(].*$/, '').slice(0, 60) || k, d: k }));
    let feuilles = [...notions, ...points.filter((p) => !notions.some((n) => norm(p.t).includes(norm(n.t))))].slice(0, 16);
    if (!feuilles.length) { zone.innerHTML = '<div class="notice">Pas assez de contenu pour dessiner une carte.</div>'; return; }
    const W = 1000, Hh = 640, cx = W / 2, cy = Hh / 2, n = feuilles.length;
    const rx = 360, ry = 230;
    const noeuds = feuilles.map((f, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return { ...f, i, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), l: couper(f.t, 20) };
    });
    const branche = (o) => { const mx = (cx + o.x) / 2 + (o.y - cy) * 0.12, my = (cy + o.y) / 2 - (o.x - cx) * 0.12; return `M${cx} ${cy}Q${mx.toFixed(1)} ${my.toFixed(1)} ${o.x.toFixed(1)} ${o.y.toFixed(1)}`; };
    const titre = couper(c.t, 18);
    const svg = `<svg class="carte" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carte mentale : ${esc(c.t)}">
      <style>.cb{fill:none;stroke:${coul};stroke-width:2.4;stroke-linecap:round;opacity:.55}.cn rect{fill:var(--panel,#fff);stroke:${coul};stroke-width:1.6}.cn text{font:600 15px Atkinson Hyperlegible,Arial,sans-serif;fill:var(--text,#222)}.cn{cursor:pointer}.cn:hover rect,.cn.on rect{fill:${coul}22}.cc rect{fill:${coul}}.cc text{fill:#fff;font:700 19px "Source Serif 4",Georgia,serif}</style>
      ${noeuds.map((o) => `<path class="cb" d="${branche(o)}"/>`).join('')}
      ${noeuds.map((o) => { const w = Math.max(...o.l.map((x) => x.length)) * 8.2 + 22, h = o.l.length * 19 + 14; return `<g class="cn" data-i="${o.i}" tabindex="0"><rect x="${(o.x - w / 2).toFixed(1)}" y="${(o.y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="10"/>${o.l.map((x, j) => `<text x="${o.x.toFixed(1)}" y="${(o.y - h / 2 + 22 + j * 19).toFixed(1)}" text-anchor="middle">${esc(x)}</text>`).join('')}</g>`; }).join('')}
      <g class="cc"><rect x="${cx - 120}" y="${cy - titre.length * 13 - 12}" width="240" height="${titre.length * 26 + 24}" rx="14"/>${titre.map((x, j) => `<text x="${cx}" y="${cy - titre.length * 13 + 14 + j * 26}" text-anchor="middle">${esc(x)}</text>`).join('')}</g></svg>`;
    zone.innerHTML = `<div class="card big" style="margin-top:16px"><div class="row"><h3 style="margin:0;flex:1">Carte mentale</h3><button class="btn sec small noprint" id="cm-dl">Télécharger (SVG)</button><button class="btn sec small noprint" onclick="window.print()">Imprimer</button></div>
      <p class="note noprint">Clique sur une bulle pour voir sa définition. Astuce : recopie la carte à la main de mémoire, puis compare.</p>
      <div class="carte-box">${svg}</div><div id="cm-def" class="feedback" hidden></div></div>`;
    $$('.cn', zone).forEach((g) => {
      const voir = () => { $$('.cn', zone).forEach((x) => x.classList.toggle('on', x === g)); const o = noeuds[+g.dataset.i]; const d = $('#cm-def', zone); d.hidden = false; d.innerHTML = `<b>${esc(o.t)}</b>${o.d && o.d !== o.t ? ' : ' + esc(o.d) : ''}`; };
      g.onclick = voir; g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); voir(); } };
    });
    $('#cm-dl', zone).onclick = () => U.download(`carte-${c.t.replace(/[^\w]+/g, '-')}.svg`, $('.carte', zone).outerHTML.replace(/var\(--panel,#fff\)/g, '#fff').replace(/var\(--text,#222\)/g, '#222'));
    zone.scrollIntoView({ behavior: 'smooth' });
  }

  /* ===== LECTURE À VOIX HAUTE ===== */
  const DIRE = [[/√/g, ' racine de '], [/∫/g, ' intégrale '], [/≤/g, ' inférieur ou égal à '], [/≥/g, ' supérieur ou égal à '], [/≠/g, ' différent de '], [/≈/g, ' environ '], [/⇔/g, ' équivaut à '], [/⇒/g, ' donc '],
    [/→/g, ' vers '], [/∞/g, ' l\'infini '], [/∈/g, ' appartient à '], [/ℝ/g, ' R '], [/ℕ/g, ' N '], [/ℤ/g, ' Z '], [/π/g, ' pi '], [/Δ/g, ' delta '], [/λ/g, ' lambda '], [/²/g, ' au carré '], [/³/g, ' au cube '], [/−/g, ' moins '],
    [/([A-Za-z]{1,3})⃗/g, ' vecteur $1 '], [/[ₙⁿ]/g, ' n '], [/[₀⁰]/g, ' 0 '], [/[₁¹]/g, ' 1 '], [/[₂]/g, ' 2 '], [/⃗|̄/g, ''], [/[#*_|]/g, ' ']];
  const pretPourVoix = (t) => DIRE.reduce((s, [re, r]) => s.replace(re, r), t).replace(/\s+/g, ' ').trim();
  const voixDispo = () => 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
  function lire(texte, bouton) {
    const sy = window.speechSynthesis;
    if (sy.speaking) { sy.cancel(); if (bouton) bouton.textContent = 'Écouter'; return; }
    const voix = sy.getVoices().find((v) => /^fr/i.test(v.lang));
    // découpage en phrases : certaines plateformes coupent les textes longs
    const phrases = pretPourVoix(texte).match(/[^.!?;:]+[.!?;:]?/g) || [];
    phrases.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p); u.lang = 'fr-FR'; if (voix) u.voice = voix; u.rate = 0.95;
      if (i === phrases.length - 1) u.onend = () => { if (bouton) bouton.textContent = 'Écouter'; };
      sy.speak(u);
    });
    if (bouton) bouton.textContent = 'Arrêter la lecture';
  }
  /* ajoute un bouton « Écouter » dans chaque bloc de cours affiché */
  function brancherEcoute(el) {
    if (!voixDispo()) return;
    $$('.cours-bloc', el).forEach((b) => {
      if ($('[data-ecoute]', b)) return;
      const btn = document.createElement('button'); btn.className = 'btn ghost small noprint'; btn.dataset.ecoute = '1'; btn.textContent = 'Écouter';
      btn.title = 'Lire à voix haute l\'onglet affiché';
      $('.row', b).insertBefore(btn, $('.row .note', b));
      btn.onclick = () => { const p = $$('[data-cop]', b).find((x) => !x.hidden); if (p) lire(p.textContent, btn); };
    });
  }
  window.addEventListener('hashchange', () => { if (voixDispo()) window.speechSynthesis.cancel(); });

  /* ===== GLOSSAIRE ===== */
  function ecranGlossaire(main, q0 = '') {
    const tout = [];
    REV.toutesLesCles().forEach(({ m, n, c }) => (c.n || []).forEach(([t, d]) => tout.push({ m, n, c, t, d })));
    tout.sort((a, b) => a.t.localeCompare(b.t, 'fr', { sensitivity: 'base' }));
    const p = REV.Store.d.profil || {}; const miennes = new Set([...(REV.matieresDuProfil ? REV.matieresDuProfil(p) : []), ...(p.specialites || []), ...(p.domaines || [])]);
    const mats = [...new Set(tout.map((x) => x.m))].sort((a, b) => nomMat(a).localeCompare(nomMat(b), 'fr'));
    main.innerHTML = `<div class="page-head"><h1>Glossaire</h1><p class="sub" style="margin:0">Toutes les définitions de Révisio (${tout.length}), toutes matières et tous niveaux. Tape un mot pour le retrouver.</p></div>
      <div class="row" style="margin-bottom:12px"><input id="gl-q" type="search" placeholder="Chercher un mot ou une définition" value="${esc(q0)}" style="flex:2;min-width:200px">
      <select id="gl-m" style="flex:1;min-width:160px"><option value="">Toutes les matières</option>${mats.map((m) => `<option value="${m}">${esc(nomMat(m))}${miennes.has(m) ? ' ★' : ''}</option>`).join('')}</select></div>
      <div id="gl-lettres" class="chips"></div><div id="gl-res"></div>`;
    const afficher = () => {
      const q = norm($('#gl-q', main).value).trim(), m = $('#gl-m', main).value;
      const l = tout.filter((x) => (!m || x.m === m) && (!q || norm(x.t + ' ' + x.d).includes(q)));
      const lettres = [...new Set(l.map((x) => norm(x.t).trim()[0] || '#'))];
      $('#gl-lettres', main).innerHTML = l.length > 40 ? lettres.map((a) => `<button class="chip" data-l="${a}">${a.toUpperCase()}</button>`).join('') : '';
      let der = '';
      $('#gl-res', main).innerHTML = l.length ? l.slice(0, 400).map((x) => { const a = norm(x.t).trim()[0] || '#'; const tete = a !== der ? `<h2 id="gl-${a}" style="margin:22px 0 8px">${a.toUpperCase()}</h2>` : ''; der = a;
        return `${tete}<div class="jour"><b>${esc(x.t)}</b> <span class="note">${esc(nomMat(x.m))} · ${esc(nomNiv(x.n))} · <a href="#chap/${x.c.id}">${esc(x.c.t)}</a></span><br><span>${esc(x.d)}</span></div>`; }).join('') + (l.length > 400 ? `<p class="note">${l.length - 400} autres résultats : précise ta recherche.</p>` : '') : '<p class="note">Aucune définition ne correspond.</p>';
      $$('[data-l]', main).forEach((b) => (b.onclick = () => { const h = $('#gl-' + b.dataset.l, main); if (h) h.scrollIntoView({ behavior: 'smooth' }); }));
    };
    $('#gl-q', main).oninput = afficher; $('#gl-m', main).onchange = afficher;
    afficher();
  }

  return { recite, carte, lire, brancherEcoute, voixDispo, ecranGlossaire };
})();
