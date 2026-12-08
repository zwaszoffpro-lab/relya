/* QCM SIMPLES : séries rapides de questions faciles, fabriquées à partir de tout le contenu de l'appli
   (QCM du cours, glossaire des notions, points clés des chapitres). Quatre types :
   - cours : les QCM rédigés dans les chapitres ;
   - définitions : « Que signifie… ? » / « Quelle notion correspond… ? » ;
   - vrai ou faux : une notion et une définition (la bonne ou celle d'une autre notion) ;
   - points clés : « X : … » → retrouver la bonne fin parmi celles d'autres points du cours. */
REV.Qcm = (() => {
  const { $, $$, esc, shuffle, pick, sample } = U;
  const S = REV.Store;
  const TYPES = { cours: 'Questions du cours', def: 'Définitions', vf: 'Vrai ou faux', cles: 'Points clés à compléter' };
  const court = (s, n = 160) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  function depuisCours(c) {
    return (c.q || []).map(([q, choix, bonne, sol]) => () => {
      const ordre = shuffle(choix.map((_, i) => i));
      return { type: 'choix', q, choix: ordre.map((i) => choix[i]), bonne: ordre.indexOf(bonne), sol, cle: c.id, origine: c.t };
    });
  }
  function depuisNotions(c, toutes) {
    const ns = (c.n || []).filter(([t, d]) => t && d && d.length < 220);
    return ns.flatMap(([t, d]) => {
      const autres = toutes.filter((x) => x[0] !== t && x[1] !== d);
      if (autres.length < 3) return [];
      return [() => {
        if (Math.random() < 0.5) {
          const choix = shuffle([d, ...sample(autres, 3).map((x) => x[1])].map((x) => court(x)));
          return { type: 'choix', q: `Que signifie « ${t} » ?`, choix, bonne: choix.indexOf(court(d)), sol: `${t} : ${d}`, cle: c.id, origine: c.t, qcmType: 'def' };
        }
        const choix = shuffle([t, ...sample(autres, 3).map((x) => x[0])]);
        return { type: 'choix', q: `Quelle notion correspond à cette définition ?\n« ${d} »`, choix, bonne: choix.indexOf(t), sol: `${t} : ${d}`, cle: c.id, origine: c.t, qcmType: 'def' };
      }];
    });
  }
  function depuisVF(c, toutes) {
    const ns = (c.n || []).filter(([t, d]) => t && d && d.length < 220);
    return ns.map(([t, d]) => () => {
      const vrai = Math.random() < 0.5 || toutes.length < 2;
      const autre = vrai ? null : pick(toutes.filter((x) => x[0] !== t && x[1] !== d)) || [t, d];
      const choix = ['Vrai', 'Faux'];
      return { type: 'choix', q: `Vrai ou faux ?\n« ${t} » : ${vrai ? d : autre[1]}`, choix, bonne: vrai ? 0 : 1, sol: vrai ? `Vrai. ${t} : ${d}` : `Faux. Cette définition est celle de « ${autre[0]} ». ${t} : ${d}`, cle: c.id, origine: c.t, qcmType: 'vf' };
    });
  }
  /* « Gauche : droite » dans les points clés → retrouver la droite */
  const equilibre = (s) => (s.match(/[(«[]/g) || []).length === (s.match(/[)»\]]/g) || []).length;
  const coupe = (k) => {
    const i = k.indexOf(' : '); if (i < 3 || i > 70) return null;
    const g = k.slice(0, i).trim(), d = k.slice(i + 3).trim().replace(/\.$/, '');
    return d.length >= 3 && d.length <= 150 && equilibre(g) && equilibre(d) && !/^\d/.test(g) ? [g, d] : null;
  };
  function depuisCles(c, poolDroites) {
    return (c.k || []).map(coupe).filter(Boolean).map(([g, d]) => () => {
      const autres = sample(poolDroites.filter((x) => x !== d), 3);
      if (autres.length < 3) return null;
      const choix = shuffle([d, ...autres]);
      return { type: 'choix', q: `Complète ce point du cours :\n« ${g} : … »`, choix, bonne: choix.indexOf(d), sol: `${g} : ${d}`, cle: c.id, origine: c.t, qcmType: 'cles' };
    });
  }

  /* toutes les fabriques de questions pour une liste de chapitres */
  function fabriques(chapitres, types) {
    const toutesNotions = chapitres.flatMap((c) => c.n || []);
    const droites = chapitres.flatMap((c) => (c.k || []).map(coupe).filter(Boolean).map((x) => x[1]));
    const f = {};
    if (types.includes('cours')) f.cours = chapitres.flatMap(depuisCours);
    if (types.includes('def')) f.def = chapitres.flatMap((c) => depuisNotions(c, toutesNotions));
    if (types.includes('vf')) f.vf = chapitres.flatMap((c) => depuisVF(c, toutesNotions));
    if (types.includes('cles')) f.cles = chapitres.flatMap((c) => depuisCles(c, droites));
    return f;
  }
  function tirer(chapitres, types, n) {
    const f = fabriques(chapitres, types); const cles = Object.keys(f).filter((k) => f[k].length);
    const out = []; const vus = new Set(); let garde = 0;
    while (out.length < n && cles.length && garde++ < n * 10) {
      const k = cles[out.length % cles.length]; const q = pick(f[k])();
      if (q && !vus.has(q.q)) { vus.add(q.q); out.push(q); }
    }
    return shuffle(out);
  }
  const compter = (chapitres, types) => Object.values(fabriques(chapitres, types)).reduce((a, l) => a + l.length, 0);

  function ecran(main) {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p);
    let m = mats[0] || Object.keys(REV.data)[0];
    const types = Array.isArray(S.d.reglages.qcmTypes) && S.d.reglages.qcmTypes.length ? S.d.reglages.qcmTypes : Object.keys(TYPES);
    const rendu = () => {
      const chs = REV.chapitres(m, p.niveau);
      main.innerHTML = `<h1>QCM simples</h1>
        <p class="sub">Des séries rapides de questions faciles, pour réviser les bases en quelques minutes. Les questions sont fabriquées à partir de tes cours : il y en a toujours de nouvelles.</p>
        <div class="card">
          <div class="row"><label>Matière <select id="qc-m">${[...new Set([...mats, ...Object.keys(REV.data)])].map((x) => `<option value="${x}" ${x === m ? 'selected' : ''}>${esc(REV.matieres[x] ? REV.matieres[x].nom : x)}</option>`).join('')}</select></label>
            <label>Questions <select id="qc-n">${[10, 20, 30].map((x) => `<option>${x}</option>`).join('')}</select></label></div>
          <div class="row" style="margin-top:8px">${Object.entries(TYPES).map(([k, v]) => `<label class="chk"><input type="checkbox" class="qc-t" value="${k}" ${types.includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div>
          <details style="margin-top:8px"><summary>Chapitres (${chs.length})</summary><div class="chk-grid">${chs.map((c) => `<label class="chk"><input type="checkbox" class="qc-c" value="${c.id}" checked>${esc(c.t)}</label>`).join('')}</div></details>
          <p class="note" id="qc-info"></p>
          <div class="row"><button class="btn" id="qc-go">Lancer le QCM</button><button class="btn ghost" id="qc-tout">QCM express toutes matières</button></div>
        </div>
        <div id="zone" style="margin-top:14px"></div>`;
      const choisis = () => ({ t: $$('.qc-t:checked', main).map((x) => x.value), c: $$('.qc-c:checked', main).map((x) => REV.trouverChap(x.value).c) });
      const info = () => { const { t, c } = choisis(); const n = compter(c, t); $('#qc-info', main).textContent = n ? `${n} questions possibles avec ces réglages.` : 'Aucune question avec ces réglages : coche d’autres types ou chapitres.'; };
      $$('.qc-t, .qc-c', main).forEach((x) => (x.onchange = () => { S.d.reglages.qcmTypes = choisis().t; S.save(); info(); }));
      info();
      $('#qc-m', main).onchange = (e) => { m = e.target.value; rendu(); };
      const lancer = (titre, chapitres, t) => {
        const qs = tirer(chapitres, t, +$('#qc-n', main).value);
        if (!qs.length) return U.toast('Pas de question disponible avec ces réglages');
        REV.Quiz.lancer($('#zone', main), { titre, sections: [{ pts: 20, questions: qs }], mode: 'entrainement', onFin: (r) => { if (!r.maj) S.histo({ type: 'qcm', titre, note: r.note, sur: 20 }); } });
        $('#zone', main).scrollIntoView({ behavior: 'smooth' });
      };
      $('#qc-go', main).onclick = () => { const { t, c } = choisis(); if (!t.length) return U.toast('Coche au moins un type de question'); lancer(`QCM simple — ${REV.matieres[m] ? REV.matieres[m].nom : m}`, c, t); };
      $('#qc-tout', main).onclick = () => { const { t } = choisis(); lancer('QCM express — toutes mes matières', mats.flatMap((x) => REV.chapitres(x, p.niveau)), t.length ? t : Object.keys(TYPES)); };
    };
    rendu();
  }
  return { ecran, tirer, compter, TYPES };
})();
