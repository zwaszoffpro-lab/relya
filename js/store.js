/* COMPTES ET SAUVEGARDE
   Chaque compte (élève) a ses propres données, enregistrées sur l'appareil. Un compte peut être protégé par un code.
   Un « code de transfert » permet de déplacer un compte vers un autre appareil (copier / coller). */
REV.Comptes = (() => {
  const LISTE = 'revisio.comptes', ACTIF = 'revisio.actif', OUVERT = 'revisio.ouvert';
  const lire = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage indisponible */ } };
  const COULEURS = ['#24489C', '#C2412F', '#2C7A4B', '#8A5A12', '#6A4FA0', '#1F7A8C', '#A23A6A'];
  /* empreinte du code (protège contre un regard indiscret, pas contre un expert : les données restent sur l'appareil) */
  const empreinte = async (code) => {
    const txt = 'revisio:' + code;
    if (window.crypto && crypto.subtle) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
    let h = 5381; for (const c of txt) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return 'h' + h.toString(16);
  };
  /* migration : les données d'avant les comptes deviennent un premier compte */
  if (!lire(LISTE, null)) {
    const ancien = localStorage.getItem('revisio.v1');
    if (ancien) {
      const id = 'c' + Date.now().toString(36);
      ecrire(LISTE, [{ id, nom: 'Mon compte', couleur: COULEURS[0], pin: null, cree: new Date().toISOString() }]);
      try { localStorage.setItem('revisio.v1.' + id, ancien); localStorage.removeItem('revisio.v1'); } catch { /* rien */ }
      for (const k of ['classe', 'cahier']) { const v = localStorage.getItem('revisio.' + k); if (v) { try { localStorage.setItem(`revisio.${id}.${k}`, v); localStorage.removeItem('revisio.' + k); } catch { /* rien */ } } }
      ecrire(ACTIF, id); try { sessionStorage.setItem(OUVERT, id); } catch { /* rien */ }
    } else ecrire(LISTE, []);
  }
  const liste = () => lire(LISTE, []);
  const actif = () => { const id = lire(ACTIF, null); return liste().find((c) => c.id === id) || null; };
  const ouvert = () => { const c = actif(); if (!c) return false; if (!c.pin) return true; try { return sessionStorage.getItem(OUVERT) === c.id; } catch { return true; } };
  const majListe = (f) => { const l = liste(); f(l); ecrire(LISTE, l); };
  return {
    liste, actif, ouvert, COULEURS,
    async creer(nom, code) {
      const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      const pin = code ? await empreinte(code) : null;
      majListe((l) => l.push({ id, nom: nom.trim() || 'Élève', couleur: COULEURS[l.length % COULEURS.length], pin, cree: new Date().toISOString() }));
      return id;
    },
    async verifier(id, code) { const c = liste().find((x) => x.id === id); return !!c && (!c.pin || c.pin === (await empreinte(code))); },
    /* ouvre un compte : on recharge l'appli pour repartir de ses données */
    ouvrir(id) { ecrire(ACTIF, id); try { sessionStorage.setItem(OUVERT, id); } catch { /* rien */ } location.hash = ''; location.reload(); },
    fermer() { try { sessionStorage.removeItem(OUVERT); } catch { /* rien */ } ecrire(ACTIF, null); location.hash = ''; location.reload(); },
    renommer(id, nom) { majListe((l) => { const c = l.find((x) => x.id === id); if (c) c.nom = nom; }); },
    async changerCode(id, code) { const h = code ? await empreinte(code) : null; majListe((l) => { const c = l.find((x) => x.id === id); if (c) c.pin = h; }); },
    supprimer(id) {
      majListe((l) => l.splice(l.findIndex((x) => x.id === id), 1));
      for (const k of Object.keys(localStorage)) if (k === 'revisio.v1.' + id || k.startsWith(`revisio.${id}.`)) localStorage.removeItem(k);
      if (lire(ACTIF, null) === id) ecrire(ACTIF, null);
    },
    /* code de transfert : données du compte compressées puis encodées en texte */
    async codeTransfert(id) {
      const c = liste().find((x) => x.id === id); const donnees = {};
      for (const k of Object.keys(localStorage)) if (k === 'revisio.v1.' + id || k.startsWith(`revisio.${id}.`)) donnees[k.replace(id, '@')] = localStorage.getItem(k);
      const brut = new TextEncoder().encode(JSON.stringify({ v: 1, compte: { nom: c.nom, couleur: c.couleur }, donnees }));
      let octets = brut;
      if (window.CompressionStream) octets = new Uint8Array(await new Response(new Blob([brut]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
      let s = ''; for (const b of octets) s += String.fromCharCode(b);
      return (window.CompressionStream ? 'RVZ1' : 'RVT1') + btoa(s);
    },
    async importerCode(code) {
      code = code.trim(); const gz = code.startsWith('RVZ1'); if (!gz && !code.startsWith('RVT1')) throw new Error('Ce n\'est pas un code de transfert Révisio.');
      const bin = atob(code.slice(4)); let octets = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      if (gz) octets = new Uint8Array(await new Response(new Blob([octets]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      const obj = JSON.parse(new TextDecoder().decode(octets));
      const id = await this.creer(obj.compte.nom + ' (importé)', '');
      for (const [k, v] of Object.entries(obj.donnees)) localStorage.setItem(k.replace('@', id), v);
      return id;
    },
  };
})();

REV.Store = (() => {
  const compte = REV.Comptes.actif();
  const KEY = 'revisio.v1.' + (compte ? compte.id : 'invite');
  const defaults = () => ({
    profil: null, // {niveau, specialites:[], options:[], domaines:[], lvb, facultatives:[] }
    progres: {},  // chapKey -> {essais, bonnes, dernier, recents:[...]}
    historique: [], // {date, type, titre, note, sur}
    pads: [],     // {nom, url}
    annalesPerso: [], // {examen, annee, lieu, exos:[[themes]]}
    reglages: { theme: 'auto', iaKey: '', iaModel: 'claude-opus-5-5', objectif: 20 },
    jours: [],    // dates de révision (série)
    srs: {},      // flashcards : id -> {e, i, n, due}
    nouvellesJour: {}, // date -> nouvelles cartes vues
    examensDates: [], // {nom, date}
    pomodoro: {},  // date -> sessions terminées
    erreurs: [],   // carnet d'erreurs
    notes: {},     // notes personnelles : chapId -> texte
    defis: {},     // date -> note du défi du jour
    compteJour: {}, // date -> questions faites
    cartesJour: {}, // date -> flashcards revues
    suivi: {},     // chapId -> 'pasvu' | 'encours' | 'vu' (où en est le cours)
    niveauFait: false, // quiz de niveau passé
    objectifs: [], // objectifs personnels
    jeux: [],      // parties jouées {jeu, score, date}
    records: {},   // jeu -> meilleur score
    xp: 0,         // points d'expérience
    badges: [],    // badges obtenus
  });
  let data;
  try { data = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch { data = defaults(); }
  data.reglages = Object.assign(defaults().reglages, data.reglages);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.warn('Sauvegarde impossible', e); } };

  return {
    get d() { return data; },
    compte,
    save,
    setProfil(p) { data.profil = p; save(); },
    gagnerXp(n) { data.xp = (data.xp || 0) + n; save(); },
    niveauXp() { const xp = data.xp || 0; const n = Math.floor(Math.sqrt(xp / 60)) + 1; const bas = 60 * (n - 1) ** 2, haut = 60 * n ** 2; return { n, xp, pct: Math.round((100 * (xp - bas)) / (haut - bas)), reste: haut - xp }; },
    /* enregistre le résultat d'une question pour un chapitre */
    noter(chapKey, ok) {
      const p = (data.progres[chapKey] ||= { essais: 0, bonnes: 0, dernier: null, recents: [] });
      p.essais++; if (ok) p.bonnes++;
      p.recents.push(ok ? 1 : 0); if (p.recents.length > 20) p.recents.shift();
      p.dernier = U.today();
      data.compteJour[U.today()] = (data.compteJour[U.today()] || 0) + 1;
      data.xp = (data.xp || 0) + (ok ? 2 : 1);
      if (!data.jours.includes(U.today())) data.jours.push(U.today());
      save();
    },
    /* maîtrise d'un chapitre en % (sur les 20 dernières réponses) */
    maitrise(chapKey) {
      const p = data.progres[chapKey]; if (!p || !p.recents.length) return null;
      return Math.round((100 * p.recents.reduce((a, b) => a + b, 0)) / p.recents.length);
    },
    histo(e) { data.historique.unshift({ date: new Date().toISOString(), ...e }); data.historique = data.historique.slice(0, 300); save(); },
    serie() {
      let n = 0; let d = U.today();
      while (data.jours.includes(d)) { n++; d = U.ajouterJours(d, -1); }
      return n;
    },
    exporter() { return JSON.stringify(data, null, 2); },
    importer(txt) { data = Object.assign(defaults(), JSON.parse(txt)); save(); },
    reset() { data = defaults(); save(); },
  };
})();
