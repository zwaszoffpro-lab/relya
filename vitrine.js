/* Site vitrine : remplit les liens depuis app/js/config.js ; un lien vide devient « bientôt » ou disparaît. */
(() => {
  const C = (window.REV && window.REV.CONFIG) || {};
  const L = C.liens || {}, S = C.soutien || {};
  const ok = (u) => typeof u === 'string' && /^(https:\/\/|mailto:)[^\s"'<>]+$/i.test(u);
  const txt = (s) => document.createTextNode(String(s == null ? '' : s));
  document.querySelectorAll('[data-lien]').forEach((a) => {
    const k = a.dataset.lien;
    if (k === 'web' && !ok(L.web)) return; // garde le lien relatif app/
    if (ok(L[k])) { a.href = L[k]; if (!/^app\//.test(L[k]) && k !== 'web') { a.target = '_blank'; a.rel = 'noopener noreferrer'; } }
    else if (a.dataset.bientot) { a.removeAttribute('href'); a.classList.add('bientot'); a.setAttribute('aria-disabled', 'true'); a.textContent = a.dataset.bientot; }
    else a.remove();
  });
  document.querySelectorAll('[data-texte]').forEach((b) => { const u = L[b.dataset.texte]; if (ok(u)) b.textContent = u.replace(/^https:\/\//, '').replace(/\/$/, ''); });
  /* dons */
  const DONS = [['kofi', 'Ko-fi', 'Un café ou un soutien mensuel'], ['tipeee', 'Tipeee', 'Plateforme française'], ['paypal', 'PayPal', 'Don ponctuel'], ['githubSponsors', 'GitHub Sponsors', 'Soutien mensuel']].filter(([k]) => ok(S[k]));
  const zd = document.getElementById('dons');
  DONS.forEach(([k, nom, sous]) => { const a = document.createElement('a'); a.className = 'don'; a.href = S[k]; a.target = '_blank'; a.rel = 'noopener noreferrer'; const b = document.createElement('b'); b.appendChild(txt(nom)); const s = document.createElement('span'); s.appendChild(txt(sous)); a.append(b, s); zd.appendChild(a); });
  /* partenaires */
  const P = (C.partenaires || []).filter((p) => p && ok(p.url) && p.titre);
  const zp = document.getElementById('partenaires');
  P.forEach((p) => {
    const art = document.createElement('article'); const t = document.createElement('span'); t.className = 'etiquette'; t.appendChild(txt('Partenaire'));
    const h = document.createElement('h3'); h.appendChild(txt(p.titre)); const para = document.createElement('p'); para.appendChild(txt(p.texte || ''));
    const a = document.createElement('a'); a.className = 'btn sec petit'; a.href = p.url; a.target = '_blank'; a.rel = 'sponsored noopener noreferrer'; a.appendChild(txt(p.bouton || 'Découvrir'));
    art.append(t, h, para, a); zp.appendChild(art);
  });
  const montrer = { dons: DONS.length > 0, partenaires: P.length > 0 };
  document.querySelectorAll('[data-si]').forEach((el) => { if (!montrer[el.dataset.si]) el.remove(); });
})();
