/* SOUTENIR RÉVISIO : dons, partage, encarts « Partenaire » (publicité maison sans pistage), liens de téléchargement.
   Tout vient de js/config.js : un lien vide = bouton caché. */
REV.Soutien = (() => {
  const { $, esc } = U; const S = REV.Store;
  const C = () => REV.CONFIG || {};
  const ok = (u) => typeof u === 'string' && /^(https:\/\/|mailto:)[^\s"'<>]+$/i.test(u);
  const DONS = [['kofi', 'Ko-fi', 'Un café ou un soutien mensuel'], ['tipeee', 'Tipeee', 'Soutien en euros, plateforme française'], ['paypal', 'PayPal', 'Don ponctuel'], ['githubSponsors', 'GitHub Sponsors', 'Soutien mensuel']];
  const dons = () => DONS.filter(([k]) => ok((C().soutien || {})[k])).map(([k, nom, txt]) => ({ url: C().soutien[k], nom, txt }));
  const partenaires = () => (C().partenaires || []).filter((p) => p && ok(p.url) && p.titre);
  const lien = (url, txt, cls = 'btn') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>`;

  /* encart « Partenaire » : un seul, choisi au hasard, toujours signalé comme tel */
  function encart() {
    const l = partenaires(); if (!l.length) return '';
    const p = l[Math.floor(Math.random() * l.length)];
    return `<aside class="partenaire" aria-label="Partenaire"><span class="tag">Partenaire</span><div><b>${esc(p.titre)}</b>${p.texte ? `<br><span class="note">${esc(p.texte)}</span>` : ''}</div>
      <a class="btn small sec" href="${esc(p.url)}" target="_blank" rel="sponsored noopener noreferrer">${esc(p.bouton || 'Découvrir')}</a></aside>`;
  }

  /* petit rappel après une leçon d'Aventure, au plus une fois tous les 10 leçons et jamais deux fois le même jour */
  function rappel() {
    const d = dons(); if (!d.length) return '';
    const a = S.d.aventure || {}; const n = a.lecons || 0;
    if (n < 5 || n % 10 !== 5 || S.d.soutienVu === U.today()) return '';
    S.d.soutienVu = U.today(); S.save();
    return `<p class="note soutien-rappel">Révisio est gratuit et sans pub intrusive. Si l'appli t'aide, tu peux <a href="#soutenir">soutenir son développement</a>.</p>`;
  }

  function ecran(main) {
    const d = dons(); const L = C().liens || {};
    const tel = [['web', 'Version web'], ['windows', 'Windows (.zip)'], ['microsoftStore', 'Microsoft Store'], ['playStore', 'Google Play'], ['android', 'Android (.apk)'], ['appStore', 'App Store']].filter(([k]) => ok(L[k]));
    main.innerHTML = `<div class="page-head"><h1>Soutenir Révisio</h1><p class="sub" style="margin:0">Révisio est gratuit, sans abonnement obligatoire et sans publicité qui piste. Il est développé par un passionné : chaque coup de pouce aide à ajouter des cours, des exercices et des fonctions.</p></div>
      <div class="grid">
        <div class="card"><h3 style="margin-top:0">Faire un don</h3>
          ${d.length ? `<p class="note">Même 1 € compte. Le paiement se fait sur le site de la plateforme, Révisio ne voit jamais tes coordonnées bancaires.</p><div class="dons">${d.map((x) => `<a class="don" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(x.nom)}</b><span class="note">${esc(x.txt)}</span></a>`).join('')}</div>`
            : '<p class="note">Les dons ouvriront bientôt. En attendant, le meilleur soutien est de partager l\'appli !</p>'}
          <p class="note" style="margin-bottom:0">Moins de 18 ans : demande l'accord d'un parent avant tout paiement.</p></div>
        <div class="card"><h3 style="margin-top:0">Partager (gratuit et très utile)</h3>
          <p class="note">Envoie Révisio à ta classe, ton groupe de révision ou ton prof.</p>
          <div class="row"><button class="btn" id="so-partager">Partager le lien</button>${ok(L.site) ? `<button class="btn sec" id="so-copier">Copier le lien</button>` : ''}</div></div>
        <div class="card"><h3 style="margin-top:0">Laisser un avis</h3><p class="note">Une note sur le store fait connaître l'appli à d'autres élèves.</p>
          <div class="row">${ok(L.playStore) ? lien(L.playStore, 'Noter sur Google Play', 'btn sec') : ''}${ok(L.microsoftStore) ? lien(L.microsoftStore, 'Noter sur le Microsoft Store', 'btn sec') : ''}${!ok(L.playStore) && !ok(L.microsoftStore) ? '<span class="note">Bientôt sur les stores.</span>' : ''}</div>
          ${ok(L.contact) ? `<p class="note">Une idée, un bug ? ${lien(L.contact, 'Écris-nous', '')}</p>` : ''}</div>
      </div>
      ${tel.length ? `<h2>Révisio sur tous tes appareils</h2><div class="chips">${tel.map(([k, t]) => lien(L[k], t, 'chip')).join('')}</div>` : ''}
      ${partenaires().length ? `<h2>Nos partenaires</h2><div class="grid">${partenaires().map((p) => `<div class="card"><span class="tag">Partenaire</span><h3>${esc(p.titre)}</h3><p class="note">${esc(p.texte || '')}</p><a class="btn small sec" href="${esc(p.url)}" target="_blank" rel="sponsored noopener noreferrer">${esc(p.bouton || 'Découvrir')}</a></div>`).join('')}</div><p class="note">Les partenaires financent Révisio. Aucun d'eux ne reçoit tes données.</p>` : ''}`;
    const url = ok(L.site) ? L.site : location.href.split('#')[0];
    $('#so-partager').onclick = async () => {
      const txt = 'Révisio : appli gratuite pour réviser de la Seconde au Master (cours, exercices, bac, BTS, BUT…)';
      if (navigator.share) { try { await navigator.share({ title: 'Révisio', text: txt, url }); } catch { /* annulé */ } } else U.copy(txt + ' ' + url);
    };
    if ($('#so-copier')) $('#so-copier').onclick = () => U.copy(url);
  }

  return { ecran, encart, rappel, dons, partenaires };
})();
