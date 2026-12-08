/* STATISTIQUES ANONYMES : permet au créateur de l'appli de savoir combien d'appareils l'utilisent.
   Envoyé : un identifiant tiré au hasard (propre à l'appareil, sans lien avec le compte), la plateforme,
   le niveau scolaire choisi, la version, le nombre de questions faites aujourd'hui et le nombre de comptes.
   JAMAIS : nom, pseudo, e-mail, réponses, notes. Refus possible dans Réglages (l'appareil est alors effacé du serveur). */
REV.Stats = (() => {
  const C = REV.CONFIG || {};
  const ID = 'revisio.stats.id', NON = 'revisio.stats.non', DERNIER = 'revisio.stats.envoi';
  const url = () => (typeof C.stats === 'string' && /^https:\/\/[^\s"'<>]+$/.test(C.stats) ? C.stats : '');
  const refuse = () => localStorage.getItem(NON) === '1';
  const actif = () => !!url() && !refuse() && !REV.restreint && navigator.onLine !== false && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); // jamais depuis un aperçu local
  const plateforme = () => {
    if (location.protocol === 'app:') return 'windows';
    if (location.hostname === 'appassets.local') return 'android';
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) return 'ios';
    return 'web';
  };
  function id() {
    let v = localStorage.getItem(ID);
    if (!v || !/^[A-Za-z0-9_-]{16,40}$/.test(v)) {
      const o = crypto.getRandomValues(new Uint8Array(16));
      v = btoa(String.fromCharCode(...o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      localStorage.setItem(ID, v);
    }
    return v;
  }
  function donnees() {
    const S = REV.Store; const d = S && S.d;
    const p = d && d.profil;
    return {
      id: id(), p: plateforme(), v: String(C.version || '').slice(0, 20),
      n: p && p.niveau ? String(p.niveau).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32) : undefined,
      q: d && d.compteJour ? d.compteJour[REV.U.today()] || 0 : 0,
      c: REV.Comptes ? REV.Comptes.liste().length : 0,
    };
  }
  let dernierQ = -1;
  function envoyer(force) {
    if (!actif()) return;
    const x = donnees();
    const dernier = +localStorage.getItem(DERNIER) || 0;
    if (!force && x.q === dernierQ && Date.now() - dernier < 6 * 3600e3) return; // rien de neuf
    if (!force && Date.now() - dernier < 10 * 60e3) return; // au plus une fois toutes les 10 minutes
    dernierQ = x.q; localStorage.setItem(DERNIER, String(Date.now()));
    try { fetch(url(), { method: 'POST', body: JSON.stringify(x), headers: { 'Content-Type': 'application/json' }, keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {}); } catch { /* hors ligne */ }
  }
  /* l'élève refuse : on efface l'appareil côté serveur puis on oublie l'identifiant */
  function refuser() {
    localStorage.setItem(NON, '1');
    const v = localStorage.getItem(ID);
    if (v && url()) fetch(url() + '?id=' + encodeURIComponent(v), { method: 'DELETE', keepalive: true, credentials: 'omit' }).catch(() => {});
    localStorage.removeItem(ID); localStorage.removeItem(DERNIER);
  }
  function accepter() { localStorage.removeItem(NON); envoyer(true); }
  function demarrer() {
    setTimeout(() => envoyer(false), 4000);
    window.addEventListener('revisio-save', () => envoyer(false));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') envoyer(false); });
  }
  return { demarrer, envoyer, refuser, accepter, refuse, disponible: () => !!url() && !REV.restreint };
})();
