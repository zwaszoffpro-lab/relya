/* COMPTES ET SAUVEGARDE
   Un compte = nom d'utilisateur, prénom, nom, adresse e-mail et mot de passe.
   - Le mot de passe n'est jamais enregistré : seule une empreinte PBKDF2-SHA-256 (210 000 tours, sel aléatoire) est gardée.
   - Après 5 essais ratés, le compte est bloqué un moment (30 s, puis de plus en plus longtemps).
   - Si un serveur est configuré (js/config.js, Supabase gratuit), le compte existe aussi en ligne et la progression
     est synchronisée entre les appareils (voir js/cloud.js). Sinon, tout reste sur l'appareil.
   - Un « code de transfert » permet aussi de déplacer un compte à la main (copier / coller). */
REV.Comptes = (() => {
  const LISTE = 'revisio.comptes', ACTIF = 'revisio.actif', OUVERT = 'revisio.ouvert', RESTER = 'revisio.session';
  const lire = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage indisponible */ } };
  const COULEURS = ['#24489C', '#C2412F', '#2C7A4B', '#8A5A12', '#6A4FA0', '#1F7A8C', '#A23A6A'];

  /* ---------- empreintes ---------- */
  const ITER = 210000;
  const b64 = (buf) => { let s = ''; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s); };
  const deb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const sub = () => { if (!(window.crypto && crypto.subtle)) throw new Error('Ce navigateur ne permet pas de protéger un mot de passe (contexte non sécurisé).'); return crypto.subtle; };
  const pbkdf2 = async (mdp, sel, iter) => {
    const k = await sub().importKey('raw', new TextEncoder().encode(String(mdp).normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
    return b64(await sub().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: iter }, k, 256));
  };
  const hacher = async (mdp) => { const sel = crypto.getRandomValues(new Uint8Array(16)); return { algo: 'pbkdf2-sha256', iter: ITER, sel: b64(sel), h: await pbkdf2(mdp, sel, ITER) }; };
  const egal = (a, b) => { a = String(a); b = String(b); let r = a.length ^ b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) r |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return r === 0; };
  /* ancien code à 4 chiffres (versions précédentes) : SHA-256 simple, remplacé dès la première connexion */
  const ancienne = async (code) => { const b = await sub().digest('SHA-256', new TextEncoder().encode('revisio:' + code)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); };
  const verifMdp = async (c, mdp) => {
    if (c.mdp) return egal(await pbkdf2(mdp, deb64(c.mdp.sel), c.mdp.iter || ITER), c.mdp.h);
    if (c.pin) return egal(await ancienne(mdp), c.pin);
    return false;
  };

  /* ---------- règles de saisie ---------- */
  const COURANTS = ['motdepasse', 'password', 'azerty', 'qwerty', '123456', '12345678', '123456789', 'azertyuiop', 'soleil', 'bonjour', 'doudou', 'loulou', 'revisio', 'iloveyou', 'football', 'chouchou', 'marseille', 'jetaime', 'motdepasse1', 'password1', '000000', '111111', 'abc123', 'admin'];
  const nettoie = (s) => String(s ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g, '').trim();
  const brut = (s) => String(s ?? '').normalize('NFC').trim();
  const valider = {
    email: (e) => { e = brut(e).toLowerCase(); return e.length <= 254 && /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(e) ? '' : 'Adresse e-mail invalide.'; },
    pseudo: (p) => /^[a-zA-Z0-9_.-]{3,20}$/.test(brut(p)) ? '' : 'Nom d\'utilisateur : 3 à 20 caractères (lettres sans accent, chiffres, « _ », « . » ou « - »).',
    nom: (n, quoi) => /^\p{L}[\p{L}\p{M} '’-]{0,39}$/u.test(brut(n)) ? '' : `${quoi} : lettres, espaces, tirets ou apostrophes (40 caractères au plus).`,
    mdp: (m, ctx = {}) => {
      m = String(m || '');
      if (m.length < 10) return 'Mot de passe : 10 caractères au moins.';
      if (m.length > 128) return 'Mot de passe trop long (128 caractères au plus).';
      if (!/[a-zA-Z\p{L}]/u.test(m) || !/[0-9]/.test(m)) return 'Mot de passe : mélange au moins des lettres et des chiffres.';
      const bas = m.toLowerCase();
      if (COURANTS.some((x) => bas.replace(/[0-9!?.]+$/, '') === x || bas === x)) return 'Ce mot de passe est trop courant : choisis-en un autre.';
      if (/^(.)\1+$/.test(m)) return 'Mot de passe trop simple.';
      const p = String(ctx.pseudo || '').toLowerCase(), e = String(ctx.email || '').toLowerCase().split('@')[0];
      if ((p.length >= 3 && bas.includes(p)) || (e.length >= 3 && bas.includes(e))) return 'Le mot de passe ne doit pas contenir ton nom d\'utilisateur ou ton adresse e-mail.';
      return '';
    },
  };
  /* force estimée de 0 à 4 (pour la jauge) */
  const force = (m) => {
    m = String(m || ''); if (!m) return 0;
    let n = 0; if (m.length >= 10) n++; if (m.length >= 14) n++;
    const kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((r) => r.test(m)).length; if (kinds >= 3) n++; if (kinds === 4 && m.length >= 12) n++;
    if (valider.mdp(m)) n = Math.min(n, 1);
    return n;
  };

  /* ---------- migration des très anciennes données (avant les comptes) ---------- */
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

  const liste = () => lire(LISTE, []).filter((c) => c && typeof c.id === 'string' && /^c[a-z0-9]{4,30}$/.test(c.id));
  const majListe = (f) => { const l = liste(); f(l); ecrire(LISTE, l); };
  const trouver = (id) => liste().find((c) => c.id === id) || null;
  const actif = () => trouver(lire(ACTIF, null));
  /* session : onglet en cours (sessionStorage) ou « rester connecté » 30 jours sur cet appareil */
  const ouvert = () => {
    const c = actif(); if (!c) return false;
    try { if (sessionStorage.getItem(OUVERT) === c.id) return true; } catch { /* rien */ }
    const r = lire(RESTER, null); if (r && r.id === c.id && r.exp > Date.now()) return true;
    if (!c.mdp && !c.pin) return true; /* ancien compte sans code : ouvert, puis on demande de le sécuriser */
    return false;
  };
  /* comptes des versions précédentes : il manque l'e-mail, le mot de passe… */
  const aCompleter = () => { const c = actif(); return !!c && !(c.mdp && c.email && c.pseudo && c.prenom && c.nomFamille); };

  /* ---------- blocage après des essais ratés ---------- */
  const bloqueJusqua = (c) => (c && c.essais && c.essais.jusqua > Date.now() ? c.essais.jusqua : 0);
  const rate = (id) => majListe((l) => {
    const c = l.find((x) => x.id === id); if (!c) return;
    const e = (c.essais ||= { n: 0, jusqua: 0 }); e.n++;
    if (e.n >= 5) e.jusqua = Date.now() + Math.min(15 * 60, 30 * 2 ** (e.n - 5)) * 1000;
  });
  const reussi = (id) => majListe((l) => { const c = l.find((x) => x.id === id); if (c) c.essais = { n: 0, jusqua: 0 }; });

  /* ---------- données d'un compte (pour le transfert et la synchronisation) ---------- */
  const CLE_OK = /^(revisio\.v1\.@|revisio\.@\.[a-z0-9_-]{1,40})$/;
  const donneesDe = (id) => {
    const d = {};
    for (const k of Object.keys(localStorage)) if (k === 'revisio.v1.' + id || k.startsWith(`revisio.${id}.`)) d[k.replace(id, '@')] = localStorage.getItem(k);
    return d;
  };
  const ecrireDonnees = (id, donnees) => {
    if (!donnees || typeof donnees !== 'object') throw new Error('Données illisibles.');
    let total = 0;
    for (const [k, v] of Object.entries(donnees)) {
      if (!CLE_OK.test(k) || typeof v !== 'string') throw new Error('Données refusées (clé inattendue).');
      total += v.length; if (total > 40e6) throw new Error('Données trop volumineuses.');
    }
    if (donnees['revisio.v1.@']) { const o = JSON.parse(donnees['revisio.v1.@']); if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('Données de progression illisibles.'); }
    for (const [k, v] of Object.entries(donnees)) localStorage.setItem(k.replace('@', id), v);
  };

  const infosPubliques = (c) => c && { id: c.id, nom: c.nom, pseudo: c.pseudo, prenom: c.prenom, nomFamille: c.nomFamille, email: c.email, couleur: c.couleur, cloud: c.cloud || null, cree: c.cree, pin: !!(c.pin || c.mdp) };

  return {
    liste: () => liste().map(infosPubliques), actif: () => infosPubliques(actif()), ouvert, aCompleter, COULEURS, valider, force, bloqueJusqua: (id) => bloqueJusqua(trouver(id)),
    /* vérifie tous les champs d'un nouveau compte ; renvoie un message d'erreur ou '' */
    verifierInfos(i, idCourant) {
      const e = valider.pseudo(i.pseudo) || valider.nom(i.prenom, 'Prénom') || valider.nom(i.nomFamille, 'Nom') || valider.email(i.email) || (i.mdp !== undefined ? valider.mdp(i.mdp, i) : '');
      if (e) return e;
      if (i.mdp !== undefined && i.mdp !== i.mdp2) return 'Les deux mots de passe ne sont pas identiques.';
      const l = liste().filter((c) => c.id !== idCourant);
      if (l.some((c) => (c.pseudo || '').toLowerCase() === nettoie(i.pseudo).toLowerCase())) return 'Ce nom d\'utilisateur est déjà pris sur cet appareil.';
      if (l.some((c) => (c.email || '') === nettoie(i.email).toLowerCase())) return 'Un compte existe déjà avec cette adresse sur cet appareil.';
      return '';
    },
    /* confiance = le serveur vient de vérifier ce compte (première connexion sur cet appareil) */
    async creer(i, confiance) {
      if (confiance) {
        let p = nettoie(i.pseudo).replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 17).padEnd(3, '0'); const base = p; let k = 1;
        while (liste().some((c) => (c.pseudo || '').toLowerCase() === p.toLowerCase())) p = base + k++;
        i = { ...i, pseudo: p, prenom: valider.nom(i.prenom, 'x') ? 'Élève' : i.prenom, nomFamille: valider.nom(i.nomFamille, 'x') ? 'Relya' : i.nomFamille };
        if (valider.email(i.email) || !i.mdp) throw new Error('Compte en ligne illisible.');
      } else { const err = this.verifierInfos(i); if (err) throw new Error(err); }
      const id = 'c' + Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(4))].map((x) => x.toString(36)).join('').slice(0, 6);
      const mdp = await hacher(i.mdp);
      majListe((l) => l.push({ id, nom: nettoie(i.pseudo), pseudo: nettoie(i.pseudo), prenom: nettoie(i.prenom), nomFamille: nettoie(i.nomFamille), email: nettoie(i.email).toLowerCase(), couleur: COULEURS[l.length % COULEURS.length], mdp, pin: null, cloud: i.cloud || null, cree: new Date().toISOString(), essais: { n: 0, jusqua: 0 } }));
      return id;
    },
    /* connexion par nom d'utilisateur ou e-mail ; message volontairement identique si le compte n'existe pas */
    async connecter(identifiant, mdp) {
      const x = nettoie(identifiant).toLowerCase();
      const c = liste().find((k) => (k.pseudo || '').toLowerCase() === x || (k.email || '') === x || (!k.pseudo && (k.nom || '').toLowerCase() === x));
      if (!c) { await pbkdf2(mdp || '-', new Uint8Array(16), ITER); return { ok: false, err: 'Identifiant ou mot de passe incorrect.' }; }
      const b = bloqueJusqua(c); if (b) return { ok: false, err: `Trop d'essais. Réessaie dans ${Math.ceil((b - Date.now()) / 1000)} s.` };
      if (!(await verifMdp(c, mdp))) { rate(c.id); const n = (trouver(c.id).essais || {}).n || 0; return { ok: false, err: 'Identifiant ou mot de passe incorrect.' + (n >= 3 && n < 5 ? ` Encore ${5 - n} essai(s) avant un blocage temporaire.` : '') }; }
      reussi(c.id);
      if (!c.mdp && c.pin) majListe((l) => { const k = l.find((y) => y.id === c.id); k.pinAncien = true; });
      return { ok: true, id: c.id };
    },
    async verifier(id, mdp) { const c = trouver(id); if (!c || bloqueJusqua(c)) return false; const ok = await verifMdp(c, mdp); if (ok) reussi(id); else rate(id); return ok; },
    /* compléter un compte d'une version précédente (ou importé) */
    async completer(id, i) {
      const err = this.verifierInfos(i, id); if (err) throw new Error(err);
      const mdp = await hacher(i.mdp);
      majListe((l) => { const c = l.find((x) => x.id === id); if (!c) return; Object.assign(c, { nom: nettoie(i.pseudo), pseudo: nettoie(i.pseudo), prenom: nettoie(i.prenom), nomFamille: nettoie(i.nomFamille), email: nettoie(i.email).toLowerCase(), mdp, pin: null, pinAncien: false }); if (i.cloud) c.cloud = i.cloud; });
    },
    modifier(id, i) {
      const c = trouver(id); const err = this.verifierInfos({ ...i, mdp: undefined }, id); if (err) throw new Error(err);
      majListe((l) => { const k = l.find((x) => x.id === id); Object.assign(k, { nom: nettoie(i.pseudo), pseudo: nettoie(i.pseudo), prenom: nettoie(i.prenom), nomFamille: nettoie(i.nomFamille), email: nettoie(i.email).toLowerCase() }); });
      return c;
    },
    async changerMdp(id, ancien, nouveau, nouveau2) {
      const c = trouver(id); if (!c) throw new Error('Compte introuvable.');
      if (bloqueJusqua(c)) throw new Error('Trop d\'essais : réessaie plus tard.');
      if (!(await verifMdp(c, ancien))) { rate(id); throw new Error('Mot de passe actuel incorrect.'); }
      const e = valider.mdp(nouveau, c); if (e) throw new Error(e);
      if (nouveau !== nouveau2) throw new Error('Les deux mots de passe ne sont pas identiques.');
      const mdp = await hacher(nouveau); majListe((l) => { const k = l.find((x) => x.id === id); k.mdp = mdp; k.pin = null; });
    },
    /* le serveur a validé un nouveau mot de passe (après « mot de passe oublié ») : on met l'appareil à jour */
    async remplacerMdp(id, mdp) { const h = await hacher(mdp); majListe((l) => { const k = l.find((x) => x.id === id); if (k) { k.mdp = h; k.pin = null; k.essais = { n: 0, jusqua: 0 }; } }); },
    lier(id, cloud) { majListe((l) => { const k = l.find((x) => x.id === id); if (k) k.cloud = cloud; }); },
    parCloud(uid) { const c = liste().find((k) => k.cloud && k.cloud.uid === uid); return c ? c.id : null; },
    /* ouvre un compte : on recharge l'appli pour repartir de ses données */
    ouvrir(id, rester) {
      ecrire(ACTIF, id); try { sessionStorage.setItem(OUVERT, id); } catch { /* rien */ }
      if (rester) ecrire(RESTER, { id, exp: Date.now() + 30 * 86400000 }); else localStorage.removeItem(RESTER);
      location.hash = ''; location.reload();
    },
    fermer() { try { sessionStorage.removeItem(OUVERT); } catch { /* rien */ } localStorage.removeItem(RESTER); if (REV.Cloud) REV.Cloud.oublierSession(); ecrire(ACTIF, null); location.hash = ''; location.reload(); },
    async supprimer(id, mdp) {
      const c = trouver(id); if (!c) return;
      if ((c.mdp || c.pin) && !(await verifMdp(c, mdp))) { rate(id); throw new Error('Mot de passe incorrect.'); }
      majListe((l) => l.splice(l.findIndex((x) => x.id === id), 1));
      for (const k of Object.keys(localStorage)) if (k === 'revisio.v1.' + id || k.startsWith(`revisio.${id}.`) || k === 'revisio.maj.' + id) localStorage.removeItem(k);
      if (lire(ACTIF, null) === id) ecrire(ACTIF, null);
    },
    donneesDe, ecrireDonnees,
    /* code de transfert : données du compte (et empreinte du mot de passe) compressées puis encodées en texte */
    async codeTransfert(id) {
      const c = trouver(id);
      const brut = new TextEncoder().encode(JSON.stringify({ v: 2, compte: { pseudo: c.pseudo, prenom: c.prenom, nomFamille: c.nomFamille, email: c.email, couleur: c.couleur, mdp: c.mdp || null }, donnees: donneesDe(id) }));
      let octets = brut;
      if (window.CompressionStream) octets = new Uint8Array(await new Response(new Blob([brut]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
      let s = ''; for (const b of octets) s += String.fromCharCode(b);
      return (window.CompressionStream ? 'RVZ1' : 'RVT1') + btoa(s);
    },
    /* import : il faut le mot de passe du compte d'origine ; le code est vérifié avant toute écriture */
    async importerCode(code, mdp) {
      code = String(code || '').replace(/\s+/g, ''); const gz = code.startsWith('RVZ1'); if (!gz && !code.startsWith('RVT1')) throw new Error('Ce n\'est pas un code de transfert Relya.');
      if (code.length > 60e6) throw new Error('Code trop long.');
      let obj;
      try {
        const bin = atob(code.slice(4)); let octets = Uint8Array.from(bin, (c) => c.charCodeAt(0));
        if (gz) octets = new Uint8Array(await new Response(new Blob([octets]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
        obj = JSON.parse(new TextDecoder().decode(octets));
      } catch { throw new Error('Code de transfert abîmé ou incomplet.'); }
      if (!obj || typeof obj !== 'object' || !obj.compte || typeof obj.donnees !== 'object') throw new Error('Code de transfert illisible.');
      const k = obj.compte; const m = k.mdp;
      if (m && !(m.algo === 'pbkdf2-sha256' && typeof m.sel === 'string' && typeof m.h === 'string' && Number.isInteger(m.iter) && m.iter >= 100000 && m.iter <= 2e6)) throw new Error('Code de transfert illisible.');
      if (m && !egal(await pbkdf2(mdp || '', deb64(m.sel), m.iter), m.h)) throw new Error('Mot de passe incorrect pour ce compte.');
      for (const [kk, v] of Object.entries(obj.donnees)) if (!CLE_OK.test(kk) || typeof v !== 'string') throw new Error('Code de transfert refusé (contenu inattendu).');
      if (m && liste().some((c) => c.email && c.email === String(k.email || '').toLowerCase())) throw new Error('Ce compte existe déjà sur cet appareil : connecte-toi avec.');
      const id = 'c' + Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(4))].map((x) => x.toString(36)).join('').slice(0, 6);
      const propre = (x) => nettoie(x).slice(0, 60);
      majListe((l) => l.push({ id, nom: propre(k.pseudo || k.nom || 'Élève importé'), pseudo: m ? propre(k.pseudo) : '', prenom: m ? propre(k.prenom) : '', nomFamille: m ? propre(k.nomFamille) : '', email: m ? propre(k.email).toLowerCase() : '', couleur: /^#[0-9a-fA-F]{6}$/.test(k.couleur) ? k.couleur : COULEURS[0], mdp: m || null, pin: null, cree: new Date().toISOString(), essais: { n: 0, jusqua: 0 } }));
      try { ecrireDonnees(id, obj.donnees); } catch (e) { majListe((l) => l.splice(l.findIndex((x) => x.id === id), 1)); throw e; }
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
    reglages: { theme: 'auto', iaKey: '', iaModel: 'claude-opus-5-5', iaModelGpt: 'gpt-4o-mini', objectif: 20 },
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
    oral: {},      // entraînement à l'oral : questions du Grand oral, textes, historique
    analyses: [],  // analyses de textes enregistrées {date, titre, a}
  });
  /* lecture prudente : les données peuvent venir d'un fichier importé ou d'un code de transfert (donc d'un inconnu).
     On refuse les clés dangereuses (__proto__…), on remet les bons types et on ne garde que des liens https. */
  const sansProto = (k, v) => (k === '__proto__' || k === 'constructor' || k === 'prototype' ? undefined : v);
  const assainir = (brut) => {
    const def = defaults(); const d = Object.assign(def, brut && typeof brut === 'object' && !Array.isArray(brut) ? brut : {});
    for (const [k, v] of Object.entries(defaults())) {
      if (v === null || typeof v !== 'object') continue;
      if (Array.isArray(v) !== Array.isArray(d[k]) || typeof d[k] !== 'object' || d[k] === null) d[k] = v;
    }
    d.reglages = Object.assign(defaults().reglages, d.reglages);
    if (!['auto', 'light', 'dark'].includes(d.reglages.theme)) d.reglages.theme = 'auto';
    if (typeof d.reglages.iaModel !== 'string' || !/^[a-z0-9.-]{3,60}$/.test(d.reglages.iaModel)) d.reglages.iaModel = defaults().reglages.iaModel;
    if (typeof d.reglages.iaKey !== 'string') d.reglages.iaKey = '';
    if (typeof d.reglages.iaModelGpt !== 'string' || !/^[a-z0-9.:-]{3,60}$/.test(d.reglages.iaModelGpt)) d.reglages.iaModelGpt = defaults().reglages.iaModelGpt;
    d.reglages.objectif = Math.max(1, Math.min(500, +d.reglages.objectif || 20));
    d.pads = d.pads.filter((x) => x && typeof x.url === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(x.url)).map((x) => ({ nom: String(x.nom || 'Pad').slice(0, 80), url: x.url }));
    d.xp = Math.max(0, +d.xp || 0);
    if (d.aventure && (typeof d.aventure !== 'object' || Array.isArray(d.aventure))) d.aventure = {};
    if (d.aventure && typeof d.aventure.couleur === 'string' && !/^[a-z]{2,20}$/.test(d.aventure.couleur)) d.aventure.couleur = '';
    return d;
  };
  let data;
  try { data = assainir(JSON.parse(localStorage.getItem(KEY) || '{}', sansProto)); }
  catch { data = defaults(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.warn('Sauvegarde impossible', e); } try { window.dispatchEvent(new Event('revisio-save')); } catch { /* rien */ } };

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
    importer(txt) { const o = JSON.parse(txt, sansProto); if (!o || typeof o !== 'object' || Array.isArray(o) || !('progres' in o || 'profil' in o)) throw new Error('Ce fichier n\'est pas une sauvegarde Relya.'); const cle = data.reglages.iaKey; data = assainir(o); if (!data.reglages.iaKey) data.reglages.iaKey = cle; save(); },
    reset() { data = defaults(); save(); },
  };
})();
