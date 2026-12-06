/* COMPTES EN LIGNE (Supabase, offre gratuite) — facultatif, activé seulement si js/config.js est rempli.
   - Inscription / connexion par e-mail + mot de passe (le mot de passe est vérifié par Supabase, jamais stocké en clair) ;
   - « mot de passe oublié » par e-mail ;
   - la progression est enregistrée dans la table « sauvegardes » : une ligne par élève, lisible et modifiable
     UNIQUEMENT par son propriétaire (règles RLS de supabase/schema.sql) ;
   - synchronisation : envoi quelques secondes après chaque changement et à la fermeture, récupération à la connexion. */
REV.Cloud = (() => {
  const CFG = REV.CONFIG || {};
  const URL_OK = /^https:\/\/[a-z0-9-]+\.supabase\.co$/;
  const dispo = () => !!(CFG.supabaseUrl && CFG.supabaseKey && URL_OK.test(CFG.supabaseUrl));
  const CLE = 'revisio.cloudsess';
  const lireSess = () => { try { return JSON.parse(sessionStorage.getItem(CLE) || localStorage.getItem(CLE) || 'null'); } catch { return null; } };
  const ecrireSess = (s, rester) => {
    try { sessionStorage.setItem(CLE, JSON.stringify(s)); if (rester) localStorage.setItem(CLE, JSON.stringify(s)); else if (rester === false) localStorage.removeItem(CLE); } catch { /* rien */ }
  };
  const oublierSession = () => { try { sessionStorage.removeItem(CLE); localStorage.removeItem(CLE); } catch { /* rien */ } };

  const MESSAGES = [
    [/invalid login credentials/i, 'Adresse e-mail ou mot de passe incorrect.'],
    [/email not confirmed/i, 'Confirme d\'abord ton adresse e-mail (clique sur le lien reçu par mail), puis reconnecte-toi.'],
    [/already registered|already exists/i, 'Un compte existe déjà avec cette adresse e-mail.'],
    [/database error saving new user|duplicate key|pseudo/i, 'Ce nom d\'utilisateur est déjà pris.'],
    [/rate limit|too many/i, 'Trop de tentatives : réessaie dans quelques minutes.'],
    [/weak|password should/i, 'Mot de passe trop faible pour le serveur.'],
    [/jwt expired|invalid jwt|session/i, 'Session expirée : reconnecte-toi.'],
  ];
  const traduire = (j, status) => {
    const brut = (j && (j.msg || j.message || j.error_description || j.error)) || '';
    for (const [re, m] of MESSAGES) if (re.test(brut)) return m;
    if (status === 429) return 'Trop de tentatives : réessaie dans quelques minutes.';
    if (status >= 500) return 'Le serveur ne répond pas correctement. Réessaie plus tard.';
    return 'Erreur du serveur (' + status + ').';
  };
  const req = async (chemin, { method = 'GET', body, token, prefer, keepalive } = {}) => {
    if (!dispo()) throw new Error('Serveur non configuré.');
    const h = { apikey: CFG.supabaseKey, 'Content-Type': 'application/json' };
    if (token) h.Authorization = 'Bearer ' + token; if (prefer) h.Prefer = prefer;
    let r;
    try { r = await fetch(CFG.supabaseUrl + chemin, { method, headers: h, body: body ? JSON.stringify(body) : undefined, keepalive, credentials: 'omit', referrerPolicy: 'no-referrer' }); }
    catch { const e = new Error('Pas de connexion Internet (ou serveur injoignable).'); e.reseau = true; throw e; }
    const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch { /* rien */ }
    if (!r.ok) throw new Error(traduire(j, r.status));
    return j;
  };
  const session = (j) => ({ uid: j.user.id, email: j.user.email, access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 });

  async function inscrire({ email, mdp, pseudo, prenom, nomFamille }) {
    const j = await req('/auth/v1/signup', { method: 'POST', body: { email, password: mdp, data: { pseudo, prenom, nom: nomFamille } } });
    const user = j.user || j; /* sans confirmation d'e-mail, Supabase renvoie directement une session */
    return { uid: user.id, session: j.access_token ? session(j) : null, aConfirmer: !j.access_token };
  }
  async function connexion(email, mdp, rester) {
    const j = await req('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password: mdp } });
    const s = session(j); ecrireSess(s, !!rester); return s;
  }
  async function jeton() {
    let s = lireSess(); if (!s) return null;
    if (s.exp - Date.now() < 60000) {
      try { const j = await req('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh } }); const rester = !!localStorage.getItem(CLE); s = session(j); ecrireSess(s, rester); }
      catch (e) { if (!e.reseau) oublierSession(); return null; }
    }
    return s;
  }
  const oubli = (email) => req('/auth/v1/recover', { method: 'POST', body: { email } });
  async function deconnexion() { const s = lireSess(); oublierSession(); if (s) try { await req('/auth/v1/logout', { method: 'POST', token: s.access }); } catch { /* rien */ } }

  /* ---------- sauvegarde ---------- */
  async function lire(s) {
    const l = await req(`/rest/v1/sauvegardes?select=donnees,maj&user_id=eq.${encodeURIComponent(s.uid)}`, { token: s.access });
    return l && l[0] ? l[0] : null;
  }
  async function envoyer(keepalive) {
    const c = REV.Comptes.actif(); if (!dispo() || !c || !c.cloud) return;
    const s = await jeton(); if (!s || s.uid !== c.cloud.uid) return;
    const donnees = REV.Comptes.donneesDe(c.id);
    /* les pages du cahier (dessins) peuvent être lourdes : on les garde sur l'appareil au-delà de 3 Mo */
    let taille = Object.values(donnees).reduce((a, v) => a + v.length, 0);
    for (const k of Object.keys(donnees).sort((a, b) => donnees[b].length - donnees[a].length)) { if (taille <= 3e6 || k === 'revisio.v1.@') break; taille -= donnees[k].length; delete donnees[k]; }
    const maj = new Date().toISOString();
    await req('/rest/v1/sauvegardes', { method: 'POST', token: s.access, prefer: 'resolution=merge-duplicates,return=minimal', body: { user_id: s.uid, donnees, maj }, keepalive });
    localStorage.setItem('revisio.envoi.' + c.id, maj); etat('à jour');
  }
  /* à la connexion : on prend la version la plus récente (serveur ou appareil) */
  async function recuperer(id, s) {
    const r = await lire(s); if (!r) return 'vide';
    const local = localStorage.getItem('revisio.maj.' + id) || '';
    if (!local || r.maj > local) { REV.Comptes.ecrireDonnees(id, r.donnees || {}); localStorage.setItem('revisio.maj.' + id, r.maj); return 'serveur'; }
    return 'appareil';
  }

  /* ---------- synchronisation automatique ---------- */
  let minuteur = null, statut = '';
  const etat = (t) => { statut = t; const el = document.getElementById('cloud-etat'); if (el) el.textContent = t; };
  function brancher() {
    const c = REV.Comptes.actif(); if (!dispo() || !c || !c.cloud) return;
    window.addEventListener('revisio-save', () => {
      localStorage.setItem('revisio.maj.' + c.id, new Date().toISOString());
      clearTimeout(minuteur); etat('modifications à envoyer');
      minuteur = setTimeout(() => envoyer().catch((e) => etat(e.reseau ? 'hors ligne : envoi plus tard' : e.message)), 6000);
    });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && minuteur) { clearTimeout(minuteur); minuteur = null; envoyer(true).catch(() => {}); } });
    jeton().then((s) => etat(s ? 'connecté' : 'reconnecte-toi pour synchroniser'));
  }

  async function supprimerCompte() { const s = await jeton(); if (!s) throw new Error('Reconnecte-toi pour supprimer le compte en ligne.'); await req('/rest/v1/rpc/supprimer_mon_compte', { method: 'POST', token: s.access, body: {} }); oublierSession(); }

  return { dispo, inscrire, supprimerCompte, connexion, jeton, oubli, deconnexion, oublierSession, recuperer, envoyer, brancher, statut: () => statut, session: lireSess };
})();
