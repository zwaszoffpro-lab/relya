/* PARCOURS : connexion aux comptes, quiz de niveau, « où j'en suis en cours », import du Digipad de la classe */
(() => {
  const { $, $$, esc, fr } = U; const S = REV.Store; const C = REV.Comptes;
  const icon = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  const nomMat = (m) => (REV.matieres[m] || { nom: m }).nom;
  const nomNiv = (n) => (REV.niveaux.find((x) => x.id === n) || { nom: n }).nom;
  const ORDRE = ['2nde', '1re', 'tle', 'cpge', 'L1', 'L2', 'L3', 'M1', 'M2'];

  /* ================= CONNEXION ================= */
  const CL = () => REV.Cloud && REV.Cloud.dispo();
  const champ = (id, label, type = 'text', ac = 'off', extra = '') => `<label>${label}<input id="${id}" type="${type}" autocomplete="${ac}" style="width:100%" ${extra}></label>`;
  const jauge = () => '<div class="mdp-jauge" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="note" id="mdp-force"></span>';
  const brancherJauge = (racine, sel) => {
    const inp = $(sel, racine); if (!inp) return;
    inp.addEventListener('input', () => {
      const f = C.force(inp.value); racine.querySelectorAll('.mdp-jauge i').forEach((x, k) => x.classList.toggle('on', k < f));
      racine.querySelector('.mdp-jauge').dataset.f = f;
      $('#mdp-force', racine).textContent = inp.value ? ['Très faible', 'Faible', 'Moyen', 'Bon', 'Excellent'][f] : '';
    });
  };
  const oeil = (racine) => racine.querySelectorAll('.voir-mdp').forEach((b) => (b.onclick = () => { const i = $('#' + b.dataset.for, racine); i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'Afficher' : 'Masquer'; }));
  const infosForm = (r) => ({ pseudo: $('#f-pseudo', r).value, prenom: $('#f-prenom', r).value, nomFamille: $('#f-nom', r).value, email: $('#f-email', r).value.trim().toLowerCase(), mdp: $('#f-mdp', r).value, mdp2: $('#f-mdp2', r).value });
  const formInfos = (valeurs = {}) => `
    <div class="form-2">${champ('f-prenom', 'Prénom', 'text', 'given-name', `maxlength="40" value="${esc(valeurs.prenom || '')}"`)}${champ('f-nom', 'Nom', 'text', 'family-name', `maxlength="40" value="${esc(valeurs.nomFamille || '')}"`)}</div>
    ${champ('f-pseudo', 'Nom d\'utilisateur', 'text', 'username', `maxlength="20" value="${esc(valeurs.pseudo || '')}" spellcheck="false"`)}
    ${champ('f-email', 'Adresse e-mail', 'email', 'email', `maxlength="254" value="${esc(valeurs.email || '')}" spellcheck="false"`)}
    <label>Mot de passe <span class="row" style="flex-wrap:nowrap"><input id="f-mdp" type="password" autocomplete="new-password" maxlength="128" style="flex:1"><button type="button" class="btn small ghost voir-mdp" data-for="f-mdp">Afficher</button></span></label>
    ${jauge()}
    ${champ('f-mdp2', 'Confirme le mot de passe', 'password', 'new-password', 'maxlength="128"')}
    <p class="note" style="margin:0">10 caractères au moins, avec des lettres et des chiffres. Astuce : une phrase courte, comme « 3 chats mangent du riz ! ».</p>`;

  function ecranConnexion(main) {
    const l = C.liste();
    main.innerHTML = `<div class="cx">
      <div class="cx-marque"><img src="icons/icon.svg" alt="" width="56" height="56"><div><h1>Relya</h1><span class="note">Réviser sans s'ennuyer, de la Seconde au Master</span></div></div><p class="sub">${CL() ? 'Connecte-toi pour retrouver ta progression sur tous tes appareils.' : 'Connecte-toi à ton compte. Il est enregistré sur cet appareil.'}</p>
      <div class="tabs" role="tablist"><button data-t="in" class="on" role="tab">Se connecter</button><button data-t="up" role="tab">Créer un compte</button><button data-t="tr" role="tab">Transférer un compte</button></div>
      <form class="card" id="cx-in" autocomplete="on">
        ${l.length ? `<p class="note" style="margin:0 0 6px">Comptes de cet appareil :</p><div class="chips" style="margin-bottom:10px">${l.map((c) => `<button type="button" class="chip" data-id="${esc(c.id)}"><span class="avatar mini" style="background:${/^#[0-9a-fA-F]{6}$/.test(c.couleur) ? c.couleur : '#24489C'}">${esc((c.pseudo || c.nom || '?')[0])}</span>${esc(c.pseudo || c.nom)}</button>`).join('')}</div>` : ''}
        ${champ('cx-id', CL() ? 'Adresse e-mail (ou nom d\'utilisateur sur cet appareil)' : 'Nom d\'utilisateur ou adresse e-mail', 'text', 'username', 'maxlength="254" spellcheck="false"')}
        <label>Mot de passe <span class="row" style="flex-wrap:nowrap"><input id="cx-mdp" type="password" autocomplete="current-password" maxlength="128" style="flex:1"><button type="button" class="btn small ghost voir-mdp" data-for="cx-mdp">Afficher</button></span></label>
        <label class="chk"><input type="checkbox" id="cx-rester">Rester connecté(e) 30 jours (seulement sur un appareil personnel)</label>
        <div class="row"><button class="btn" id="cx-go" type="submit">Se connecter</button>${CL() ? '<button type="button" class="btn ghost small" id="cx-oubli">Mot de passe oublié ?</button>' : ''}</div>
        <p class="note" id="cx-err" role="alert"></p></form>
      <form class="card" id="cx-up" hidden autocomplete="on">
        ${formInfos()}
        <label class="chk"><input type="checkbox" id="f-cgu">J'ai lu la <a href="#" id="lien-conf">politique de confidentialité</a> et j'accepte que mes données de révision soient enregistrées${CL() ? ' sur le serveur de Relya' : ' sur cet appareil'}.</label>
        <p class="note" style="margin:0">Moins de 15 ans : demande l'accord d'un parent avant de créer un compte.</p>
        <button class="btn" type="submit">Créer mon compte</button><p class="note" id="up-err" role="alert"></p></form>
      <div class="card" id="cx-tr" hidden>
        <p class="note">Sur l'autre appareil : Réglages → Mon compte → « Copier le code de transfert ». Colle-le ici, puis tape le mot de passe de ce compte.</p>
        <textarea id="cx-transfert" placeholder="RVZ1…" style="min-height:80px;width:100%"></textarea>
        <label>Mot de passe du compte <input id="cx-trmdp" type="password" autocomplete="current-password" style="width:100%"></label>
        <button class="btn sec" id="cx-import" style="margin-top:8px">Importer le compte</button><p class="note" id="tr-err" role="alert"></p></div>
      <div id="cx-conf" class="card" hidden></div></div>`;
    const montre = (t) => { $$('.tabs [data-t]', main).forEach((b) => b.classList.toggle('on', b.dataset.t === t)); $('#cx-in', main).hidden = t !== 'in'; $('#cx-up', main).hidden = t !== 'up'; $('#cx-tr', main).hidden = t !== 'tr'; };
    $$('.tabs [data-t]', main).forEach((b) => (b.onclick = () => montre(b.dataset.t)));
    if (!l.length) montre('up');
    oeil(main); brancherJauge($('#cx-up', main), '#f-mdp');
    $('#lien-conf', main).onclick = (e) => { e.preventDefault(); const z = $('#cx-conf', main); z.hidden = !z.hidden; z.innerHTML = confidentialite(); };
    $$('[data-id]', main).forEach((b) => (b.onclick = () => { const c = l.find((x) => x.id === b.dataset.id); $('#cx-id', main).value = c.pseudo || c.email || c.nom; $('#cx-mdp', main).focus(); }));
    const occupe = (form, oui) => form.querySelectorAll('button,input').forEach((x) => (x.disabled = oui));

    /* --- connexion --- */
    $('#cx-in', main).onsubmit = async (e) => {
      e.preventDefault(); const f = e.target; const err = $('#cx-err', main); err.textContent = '';
      const ident = $('#cx-id', main).value.trim(), mdp = $('#cx-mdp', main).value, rester = $('#cx-rester', main).checked;
      if (!ident || !mdp) { err.textContent = 'Remplis l\'identifiant et le mot de passe.'; return; }
      occupe(f, true); err.textContent = 'Vérification…';
      try {
        let id = null;
        if (CL()) {
          const loc = l.find((c) => c.pseudo && c.pseudo.toLowerCase() === ident.toLowerCase());
          const email = ident.includes('@') ? ident.toLowerCase() : loc && loc.email;
          if (email) {
            try {
              const s = await REV.Cloud.connexion(email, mdp, rester);
              id = C.parCloud(s.uid);
              if (!id) { /* premier passage sur cet appareil : on crée le compte local à partir du profil en ligne */
                const meta = (await fetchProfil(s)) || {};
                const r = await C.connecter(email, mdp);
                if (r.ok) { id = r.id; C.lier(id, { uid: s.uid }); }
                else id = await C.creer({ pseudo: meta.pseudo || email.split('@')[0].replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 20).padEnd(3, '0'), prenom: meta.prenom || 'Élève', nomFamille: meta.nom || 'Relya', email, mdp, mdp2: mdp, cloud: { uid: s.uid } }, true).catch(() => null);
                if (!id) throw new Error('Impossible de créer le compte sur cet appareil.');
              } else { const r = await C.connecter(email, mdp); if (!r.ok) await C.remplacerMdp(id, mdp); }
              err.textContent = 'Récupération de ta progression…';
              await REV.Cloud.recuperer(id, s).catch(() => {});
            } catch (x) { if (!x.reseau) throw x; /* hors ligne : on essaie le compte de l'appareil */ }
          }
        }
        if (!id) { const r = await C.connecter(ident, mdp); if (!r.ok) throw new Error(r.err); id = r.id; }
        C.ouvrir(id, rester);
      } catch (x) { err.textContent = x.message || 'Connexion impossible.'; occupe(f, false); $('#cx-mdp', main).value = ''; $('#cx-mdp', main).focus(); }
    };
    if (CL()) $('#cx-oubli', main).onclick = async () => {
      const email = (await U.demander('Ton adresse e-mail : tu vas recevoir un lien pour choisir un nouveau mot de passe.', $('#cx-id', main).value.includes('@') ? $('#cx-id', main).value : '')) || '';
      if (!email) return; if (C.valider.email(email)) return U.toast('Adresse e-mail invalide.');
      try { await REV.Cloud.oubli(email.trim().toLowerCase()); } catch { /* même message dans tous les cas */ }
      U.toast('Si un compte existe avec cette adresse, un e-mail vient d\'être envoyé.');
    };

    /* --- création --- */
    $('#cx-up', main).onsubmit = async (e) => {
      e.preventDefault(); const f = e.target; const err = $('#up-err', main); err.textContent = '';
      const i = infosForm(f);
      const pb = C.verifierInfos(i); if (pb) { err.textContent = pb; return; }
      if (!$('#f-cgu', main).checked) { err.textContent = 'Coche la case pour accepter l\'enregistrement de tes données.'; return; }
      occupe(f, true); err.textContent = 'Création du compte…';
      try {
        if (CL()) {
          const r = await REV.Cloud.inscrire(i);
          i.cloud = { uid: r.uid };
          const id = await C.creer(i);
          if (r.aConfirmer) { f.innerHTML = `<h3>Plus qu'une étape</h3><p>Un e-mail de confirmation vient d'être envoyé à <b>${esc(i.email)}</b>. Clique sur le lien qu'il contient, puis reviens te connecter.</p><p class="note">Tu peux déjà utiliser l'appli sur cet appareil ; la synchronisation démarrera après la confirmation.</p><button class="btn" type="button" id="up-go">Commencer sur cet appareil</button>`; $('#up-go', main).onclick = () => C.ouvrir(id, false); return; }
          sessionStorage.setItem('revisio.cloudsess', JSON.stringify(r.session));
          C.ouvrir(id, false);
        } else C.ouvrir(await C.creer(i), false);
      } catch (x) { err.textContent = x.message || 'Création impossible.'; occupe(f, false); }
    };

    /* --- transfert --- */
    $('#cx-import', main).onclick = async () => {
      const err = $('#tr-err', main); err.textContent = 'Import…';
      try { C.ouvrir(await C.importerCode($('#cx-transfert', main).value, $('#cx-trmdp', main).value), false); } catch (x) { err.textContent = x.message || 'Code invalide.'; }
    };
  }
  async function fetchProfil(s) {
    try { const r = await fetch(REV.CONFIG.supabaseUrl + '/rest/v1/profils?select=pseudo,prenom,nom&id=eq.' + encodeURIComponent(s.uid), { headers: { apikey: REV.CONFIG.supabaseKey, Authorization: 'Bearer ' + s.access }, credentials: 'omit' }); const l = await r.json(); return Array.isArray(l) ? l[0] : null; } catch { return null; }
  }
  const confidentialite = () => `<h3 style="margin-top:0">Confidentialité</h3>
    <p>Relya enregistre : ton nom d'utilisateur, ton prénom, ton nom, ton adresse e-mail et ta progression (réponses, notes, réglages). Ton mot de passe n'est jamais enregistré en clair : seule une empreinte impossible à inverser est gardée.</p>
    <p>${CL() ? 'Ces données sont stockées sur l\'appareil et sur le serveur de Relya (Supabase, hébergé dans l\'Union européenne si le projet est créé en région UE), uniquement pour faire fonctionner ton compte et synchroniser tes appareils.' : 'Ces données restent sur cet appareil : rien de personnel n\'est envoyé sur Internet (sauf si tu utilises toi-même le cours particulier IA avec ta propre clé).'} Elles ne sont ni vendues ni utilisées pour de la publicité.</p>
    <p>Statistiques anonymes : l'appli indique seulement qu'un appareil l'a utilisée aujourd'hui (plateforme, niveau scolaire, version, nombre de questions du jour), avec un numéro tiré au hasard qui n'est pas lié à ton compte. Jamais ton nom, ton e-mail ni tes réponses. Tu peux les refuser dans Réglages : l'appareil est alors effacé du serveur.</p>
    <p>Tu peux à tout moment exporter tes données (Réglages) ou supprimer ton compte et toutes ses données (Réglages → Mon compte).</p>`;

  /* comptes des versions précédentes : on demande les informations manquantes et un vrai mot de passe */
  function ecranCompleter(main) {
    const c = C.actif();
    main.innerHTML = `<div class="cx"><h1>Sécurise ton compte</h1>
      <p class="sub">Relya demande maintenant un nom d'utilisateur, ton prénom, ton nom, ton adresse e-mail et un mot de passe. Ta progression est conservée.</p>
      <form class="card" id="cp-form">${formInfos({ pseudo: c.pseudo || (/^[A-Za-z0-9_.-]{3,20}$/.test(c.nom) ? c.nom : ''), prenom: c.prenom || '', nomFamille: c.nomFamille || '', email: c.email || '' })}
        <button class="btn" type="submit">Enregistrer</button><button class="btn ghost" type="button" id="cp-sortir">Changer de compte</button><p class="note" id="cp-err" role="alert"></p></form></div>`;
    oeil(main); brancherJauge($('#cp-form', main), '#f-mdp');
    $('#cp-sortir', main).onclick = () => C.fermer();
    $('#cp-form', main).onsubmit = async (e) => {
      e.preventDefault(); const err = $('#cp-err', main); const i = infosForm(e.target);
      try {
        err.textContent = 'Enregistrement…';
        if (CL()) { try { const r = await REV.Cloud.inscrire(i); i.cloud = { uid: r.uid }; if (r.session) sessionStorage.setItem('revisio.cloudsess', JSON.stringify(r.session)); } catch (x) { if (!x.reseau) throw x; } }
        await C.completer(c.id, i); location.reload();
      } catch (x) { err.textContent = x.message; }
    };
  }

  /* bloc « Mon compte » des réglages */
  function blocCompte() {
    const c = S.compte; if (!c) return '';
    return `<div class="card" style="margin-top:14px" id="mon-compte"><h3>Mon compte</h3>
      <div class="row"><span class="avatar" style="background:${/^#[0-9a-fA-F]{6}$/.test(c.couleur) ? c.couleur : '#24489C'};color:#fff">${esc((c.pseudo || c.nom || '?')[0])}</span>
        <div style="flex:1"><b>${esc(c.prenom || '')} ${esc(c.nomFamille || '')}</b> <span class="note">@${esc(c.pseudo || c.nom)}</span><br><span class="note">${esc(c.email || '')}</span></div></div>
      <p class="note">${c.cloud ? `Compte en ligne : progression synchronisée entre tes appareils. État : <b id="cloud-etat">${esc(REV.Cloud.statut() || '…')}</b>` : CL() ? 'Compte enregistré seulement sur cet appareil.' : 'Compte enregistré sur cet appareil (mot de passe protégé). Pour le retrouver ailleurs, utilise le code de transfert.'}</p>
      <div class="row"><button class="btn small sec" id="cp-infos">Modifier mes informations</button><button class="btn small sec" id="cp-mdp">Changer le mot de passe</button><button class="btn small sec" id="cp-out">Se déconnecter</button>${c.cloud && CL() ? '<button class="btn small sec" id="cp-sync">Synchroniser maintenant</button>' : ''}</div>
      <div id="cp-zone"></div>
      <p class="note">Pour retrouver ce compte sur un autre appareil sans Internet, copie son code de transfert puis colle-le sur l'autre appareil (le mot de passe sera demandé).</p>
      <div class="row"><button class="btn small" id="cp-code">Copier le code de transfert</button><button class="btn small ko" id="cp-del">Supprimer mon compte</button></div></div>`;
  }
  function brancherCompte() {
    const c = S.compte; if (!c || !$('#mon-compte')) return;
    const zone = $('#cp-zone');
    $('#cp-infos').onclick = () => {
      zone.innerHTML = `<form class="cx-mini" id="cp-f"><div class="form-2">${champ('f-prenom', 'Prénom', 'text', 'given-name', `maxlength="40" value="${esc(c.prenom || '')}"`)}${champ('f-nom', 'Nom', 'text', 'family-name', `maxlength="40" value="${esc(c.nomFamille || '')}"`)}</div>
        ${champ('f-pseudo', 'Nom d\'utilisateur', 'text', 'username', `maxlength="20" value="${esc(c.pseudo || '')}"`)}${champ('f-email', 'Adresse e-mail', 'email', 'email', `maxlength="254" value="${esc(c.email || '')}" ${c.cloud && CL() ? 'readonly title="Adresse du compte en ligne"' : ''}`)}
        <div class="row"><button class="btn small" type="submit">Enregistrer</button><span class="note" id="cp-ferr"></span></div></form>`;
      $('#cp-f').onsubmit = (e) => { e.preventDefault(); try { C.modifier(c.id, { pseudo: $('#f-pseudo').value, prenom: $('#f-prenom').value, nomFamille: $('#f-nom').value, email: $('#f-email').value }); location.reload(); } catch (x) { $('#cp-ferr').textContent = x.message; } };
    };
    $('#cp-mdp').onclick = () => {
      zone.innerHTML = `<form class="cx-mini" id="cp-m">${champ('m-a', 'Mot de passe actuel', 'password', 'current-password')}${champ('f-mdp', 'Nouveau mot de passe', 'password', 'new-password', 'maxlength="128"')}${jauge()}${champ('m-b', 'Confirme le nouveau mot de passe', 'password', 'new-password')}
        <div class="row"><button class="btn small" type="submit">Changer</button><span class="note" id="cp-merr"></span></div>${c.cloud && CL() ? '<p class="note">Pour le compte en ligne, utilise aussi « Mot de passe oublié » sur l\'écran de connexion pour changer le mot de passe du serveur.</p>' : ''}</form>`;
      brancherJauge(zone, '#f-mdp');
      $('#cp-m').onsubmit = async (e) => { e.preventDefault(); try { await C.changerMdp(c.id, $('#m-a').value, $('#f-mdp').value, $('#m-b').value); U.toast('Mot de passe changé'); zone.innerHTML = ''; } catch (x) { $('#cp-merr').textContent = x.message; } };
    };
    $('#cp-out').onclick = async () => { if (REV.Cloud && c.cloud) { try { await REV.Cloud.envoyer(); } catch { /* rien */ } await REV.Cloud.deconnexion(); } C.fermer(); };
    if ($('#cp-sync')) $('#cp-sync').onclick = async () => { try { await REV.Cloud.envoyer(); U.toast('Progression envoyée'); } catch (x) { U.toast(x.message); } };
    $('#cp-code').onclick = async () => U.copy(await C.codeTransfert(c.id));
    $('#cp-del').onclick = async () => {
      const mdp = await U.demander(`Supprimer définitivement le compte « ${c.pseudo || c.nom} » et toute sa progression${c.cloud && CL() ? ' (sur cet appareil ET sur le serveur)' : ' sur cet appareil'} ? Tape ton mot de passe pour confirmer.`, '', true);
      if (mdp === null) return;
      try {
        if (c.cloud && CL()) { const r = await C.verifier(c.id, mdp); if (!r) throw new Error('Mot de passe incorrect.'); await REV.Cloud.supprimerCompte(); }
        await C.supprimer(c.id, mdp); C.fermer();
      } catch (x) { U.toast(x.message); }
    };
  }

  /* ================= QUIZ DE NIVEAU ================= */
  function ecranNiveau(main) {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p).filter((m) => !['grandoral', 'emc'].includes(m));
    main.innerHTML = `<div class="page-head"><h1>Quiz de niveau</h1><p class="sub" style="margin:0">Quelques questions par matière pour savoir d'où tu pars : les bases des années précédentes et le début de ton année. Pas de chrono, pas de stress : réponds « au feeling », tu peux laisser une question si tu ne sais pas.</p></div>
      <div class="row" style="margin-bottom:16px"><button class="btn" id="nv-go">${icon('play')}Commencer (${Math.min(30, mats.length * 3)} questions environ)</button><a class="btn ghost" href="#suivi">Passer et indiquer où j'en suis</a></div><div id="zone"></div>`;
    $('#nv-go', main).onclick = () => {
      const sections = [];
      for (const m of mats) {
        const bn = REV.base(p.niveau);
        const nivs = Object.keys(REV.data[m] || {}).filter((n) => ORDRE.indexOf(n) <= ORDRE.indexOf(bn)).sort((a, b) => ORDRE.indexOf(a) - ORDRE.indexOf(b));
        const avant = nivs.filter((n) => n !== bn).slice(-1)[0];
        const pool = [...(avant ? U.sample(REV.chapitres(m, avant), 1) : []), ...U.sample(REV.chapitres(m, p.niveau), avant ? 2 : 3)];
        const qs = pool.map((c) => REV.Quiz.chapitre(c, 1)[0]).filter(Boolean);
        if (qs.length) sections.push({ titre: nomMat(m), pts: qs.length, questions: qs, m });
      }
      if (!sections.length) return U.toast('Pas encore de questions pour ce niveau.');
      const zone = $('#zone', main);
      REV.Quiz.lancer(zone, { titre: 'Quiz de niveau', sections, mode: 'controle', onFin: (r) => {
        if (r.maj) return;
        S.d.niveauFait = true; S.gagnerXp(30); S.save();
        const parMat = {}; r.detail.forEach((d) => { const t = REV.trouverChap(String(d.cle || '').split('#')[0]); if (!t) return; const o = (parMat[t.m] ||= [0, 0]); o[1]++; if (d.ok) o[0]++; });
        const bilan = document.createElement('div'); bilan.className = 'card big'; bilan.style.margin = '16px 0';
        bilan.innerHTML = `<h2 style="margin-top:0">Ton point de départ</h2>${Object.entries(parMat).map(([m, [b, t]]) => `<div class="hbar"><span class="lbl">${esc(nomMat(m))}</span><div class="bar"><i style="width:${(100 * b) / t}%"></i></div><span class="val">${b}/${t}</span></div>`).join('')}
          <p>Les matières les moins réussies passent en priorité dans « À réviser aujourd'hui ». Indique maintenant où en est ton cours, pour que l'appli ne te fasse pas réviser ce que tu n'as pas encore vu.</p><a class="btn" href="#suivi">Indiquer où j'en suis en cours</a>`;
        zone.prepend(bilan);
      } });
      zone.scrollIntoView({ behavior: 'smooth' });
    };
  }

  /* ================= OÙ J'EN SUIS ================= */
  const STATUTS = [['pasvu', 'Pas encore vu'], ['encours', 'En cours'], ['vu', 'Vu en classe']];
  function ecranSuivi(main, matChoisie) {
    const p = S.d.profil; const mats = REV.matieresDuProfil(p).filter((m) => REV.chapitres(m, p.niveau).length);
    const m = matChoisie && mats.includes(matChoisie) ? matChoisie : mats[0];
    const ch = REV.chapitres(m, p.niveau);
    const nbVus = (mm) => REV.chapitres(mm, p.niveau).filter((c) => S.d.suivi[c.id] === 'vu').length;
    main.innerHTML = `<div class="page-head"><h1>Où j'en suis en cours</h1><p class="sub" style="margin:0">Indique ce que ton professeur a déjà traité. Les révisions conseillées, le défi du jour et le planning en tiennent compte : pas de chapitre « à réviser » que tu n'as pas encore vu.</p></div>
      <div class="card" style="margin-bottom:18px"><div class="row"><h3 style="margin:0;flex:1">${icon('pin')} Se mettre à jour avec le Digipad de la classe</h3><button class="btn small" id="sv-dp">Importer le contenu du pad</button></div>
        <p class="note" style="margin:6px 0 0">Relya lit les capsules du pad (titres, textes, documents) et repère les chapitres qui ont été traités. Tu valides ensuite la liste.</p><div id="sv-dp-zone"></div></div>
      <div class="tabs">${mats.map((x) => `<button data-m="${x}" class="${x === m ? 'on' : ''}">${esc(nomMat(x))} <span class="note">${nbVus(x)}/${REV.chapitres(x, p.niveau).length}</span></button>`).join('')}</div>
      ${ch.map((c) => { const st = S.d.suivi[c.id] || ''; const x = S.maitrise(c.id); return `<div class="chap" style="cursor:default;flex-wrap:wrap" data-c="${c.id}"><div style="flex:1;min-width:200px"><b>${esc(c.t)}</b><span class="note">${x === null ? 'pas encore testé' : 'maîtrise ' + x + ' %'}</span></div>
        <div class="chips">${STATUTS.map(([k, l]) => `<button class="chip ${st === k ? 'on' : ''}" data-st="${k}">${l}</button>`).join('')}<button class="chip" data-test>Me tester (3 questions)</button></div><div class="sv-test" style="width:100%"></div></div>`; }).join('')}`;
    $$('[data-m]', main).forEach((b) => (b.onclick = () => ecranSuivi(main, b.dataset.m)));
    $$('[data-st]', main).forEach((b) => (b.onclick = () => {
      const id = b.closest('[data-c]').dataset.c; const k = b.dataset.st;
      if (S.d.suivi[id] === k) delete S.d.suivi[id]; else S.d.suivi[id] = k; S.save();
      b.parentElement.querySelectorAll('[data-st]').forEach((x) => x.classList.toggle('on', S.d.suivi[id] === x.dataset.st));
    }));
    $$('[data-test]', main).forEach((b) => (b.onclick = () => {
      const box = b.closest('[data-c]'); const c = REV.trouverChap(box.dataset.c).c; const z = box.querySelector('.sv-test');
      const qs = REV.Quiz.chapitre(c, 3); if (!qs.length) return U.toast('Pas encore de questions pour ce chapitre');
      REV.Quiz.lancer(z, { titre: 'Test rapide — ' + c.t, sections: [{ pts: 20, questions: qs }], mode: 'controle', onFin: (r) => {
        if (r.maj) return;
        const ok = r.bonnes >= 2; if (ok && S.d.suivi[c.id] !== 'vu') { S.d.suivi[c.id] = 'vu'; S.save(); }
        U.toast(ok ? 'Chapitre marqué comme vu : tu le connais déjà bien.' : 'À travailler : il passe dans tes révisions conseillées.');
      } });
    }));
    $('#sv-dp', main).onclick = () => panneauDigipad($('#sv-dp-zone', main), () => ecranSuivi(main, m));
  }

  /* ================= DIGIPAD : lire le contenu du pad ================= */
  /* lecture d'un .zip (export de pad) sans bibliothèque : répertoire central + décompression « deflate-raw » */
  async function lireZip(buf) {
    const v = new DataView(buf); const u8 = new Uint8Array(buf); let fin = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 70000); i--) if (v.getUint32(i, true) === 0x06054b50) { fin = i; break; }
    if (fin < 0) throw new Error('Fichier .zip illisible');
    const n = v.getUint16(fin + 10, true); let o = v.getUint32(fin + 16, true); const fichiers = [];
    for (let k = 0; k < n; k++) {
      const meth = v.getUint16(o + 10, true), taille = v.getUint32(o + 20, true), ln = v.getUint16(o + 28, true), le = v.getUint16(o + 30, true), lc = v.getUint16(o + 32, true), loc = v.getUint32(o + 42, true);
      const nom = new TextDecoder().decode(u8.subarray(o + 46, o + 46 + ln)); o += 46 + ln + le + lc;
      if (!/\.(json|html?|txt|md|csv)$/i.test(nom) || taille > 8e6) continue;
      const debut = loc + 30 + v.getUint16(loc + 26, true) + v.getUint16(loc + 28, true);
      let donnees = u8.subarray(debut, debut + taille);
      if (meth === 8) donnees = new Uint8Array(await new Response(new Blob([donnees]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      else if (meth !== 0) continue;
      fichiers.push({ nom, texte: new TextDecoder().decode(donnees) });
    }
    return fichiers;
  }
  /* toutes les chaînes de texte utiles d'un JSON (titres, textes de capsules…), sans les liens ni les identifiants */
  const textesJson = (o, out = []) => {
    if (typeof o === 'string') { const t = o.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&[a-z]+;/g, ' ').trim(); if (t.length > 3 && !/^(https?:|data:|[0-9a-f-]{16,}$|\d{4}-\d\d-\d\d)/i.test(t)) out.push(t); }
    else if (Array.isArray(o)) o.forEach((x) => textesJson(x, out));
    else if (o && typeof o === 'object') Object.values(o).forEach((x) => textesJson(x, out));
    return out;
  };
  const versTexte = (f) => {
    if (/\.json$/i.test(f.nom)) { try { return textesJson(JSON.parse(f.texte)).join('\n'); } catch { return ''; } }
    if (/\.html?$/i.test(f.nom)) return f.texte.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
    return f.texte;
  };
  /* rapprochement texte du pad ↔ chapitres (titres, points clés et notions) */
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
  const VIDES = new Set('dans pour avec sans entre leurs cette elles ainsi comme plus moins tres tout toute toutes tous chaque autre autres depuis apres avant faire etre avoir donc alors mais aussi encore leur dont celui celle exemple partie chapitre exercice exercices cours seance correction corrige document fiche lien video page pages'.split(' '));
  function rapprocher(texte) {
    const p = S.d.profil; const t = ' ' + norm(texte) + ' '; const mots = new Set(t.split(/\s+/).filter((w) => w.length >= 5 && !VIDES.has(w)));
    const res = [];
    for (const m of REV.matieresDuProfil(p)) for (const c of REV.chapitres(m, p.niveau)) {
      let score = 0; const indices = [];
      for (const [terme] of c.n || []) { const nt = norm(terme).trim(); if (nt.length >= 4 && t.includes(' ' + nt + ' ')) { score += 3; indices.push(terme); } }
      for (const w of new Set(norm(c.t).split(/\s+/))) if (w.length >= 5 && !VIDES.has(w) && mots.has(w)) score += 2;
      const kw = new Set(norm((c.k || []).join(' ')).split(/\s+/).filter((w) => w.length >= 6 && !VIDES.has(w)));
      let k = 0; for (const w of kw) if (mots.has(w)) k++; score += Math.min(4, k * 0.5);
      if (score >= 3) res.push({ m, c, score, indices });
    }
    return res.sort((a, b) => b.score - a.score).slice(0, 25);
  }
  async function rapprocherIA(texte) {
    const p = S.d.profil; const chs = REV.matieresDuProfil(p).flatMap((m) => REV.chapitres(m, p.niveau).map((c) => ({ id: c.id, m, t: c.t })));
    const schema = { type: 'object', additionalProperties: false, required: ['chapitres', 'resume'], properties: { resume: { type: 'string' },
      chapitres: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id', 'statut'], properties: { id: { type: 'string', enum: chs.map((c) => c.id) }, statut: { type: 'string', enum: ['vu', 'encours'] } } } } } };
    return REV.IA.appel({ schema, maxTokens: 4000, system: 'Tu aides un élève français à faire le lien entre le contenu du Digipad de sa classe et les chapitres du programme.',
      user: `Voici le contenu du pad de la classe (titres et textes des capsules) :\n"""${texte.slice(0, 40000)}"""\n\nChapitres possibles (id — matière — titre) :\n${chs.map((c) => `${c.id} — ${nomMat(c.m)} — ${c.t}`).join('\n')}\n\nListe les chapitres réellement traités dans le pad (« vu ») et celui ou ceux qui semblent en cours (« encours », en général les plus récents). N'invente rien : si un chapitre n'apparaît pas, ne le cite pas. Dans « resume », résume en 2 phrases où en est la classe.` });
  }
  function panneauDigipad(z, apres) {
    z.innerHTML = `<div style="margin-top:12px;display:grid;gap:12px">
      <div><b>1. Récupère le contenu du pad</b><ul class="note" style="margin:4px 0">
        <li><b>Export du pad</b> : sur digipad.app, menu du pad → exporter / télécharger le pad, puis choisis le fichier .zip ci-dessous.</li>
        <li><b>Ou copier-coller</b> : sur le pad, sélectionne tout (Ctrl+A), copie (Ctrl+C) et colle dans la zone de texte.</li>
        <li>Les pads affichés dans Relya ne peuvent pas être lus automatiquement : le navigateur l'interdit pour un site extérieur.</li></ul>
        <div class="row"><input type="file" id="dp-zip" accept=".zip,.json,.txt,.html"></div>
        <textarea id="dp-txt" placeholder="…ou colle ici le contenu du pad" style="min-height:90px;margin-top:8px"></textarea></div>
      <div class="row"><button class="btn" id="dp-go">2. Analyser</button>${REV.IA.dispo() ? '<button class="btn ghost" id="dp-ia">Analyser avec l\'IA (plus précis)</button>' : ''}<span class="note" id="dp-etat"></span></div>
      <div id="dp-res"></div></div>`;
    let texte = '';
    $('#dp-zip', z).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return; $('#dp-etat', z).textContent = 'Lecture…';
      try {
        if (/\.zip$/i.test(f.name)) { const fs = await lireZip(await f.arrayBuffer()); texte = fs.map(versTexte).join('\n'); $('#dp-etat', z).textContent = `${fs.length} fichier(s) lu(s) dans l'export.`; }
        else { texte = versTexte({ nom: f.name, texte: await f.text() }); $('#dp-etat', z).textContent = 'Fichier lu.'; }
      } catch (err) { $('#dp-etat', z).textContent = 'Impossible de lire ce fichier : ' + err.message; }
    };
    const valider = (props, resume) => {
      const r = $('#dp-res', z);
      if (!props.length) { r.innerHTML = '<p class="notice">Aucun chapitre reconnu. Vérifie que le pad contient bien des titres ou des textes de cours, ou indique-les à la main ci-dessous.</p>'; return; }
      r.innerHTML = `${resume ? `<p>${esc(resume)}</p>` : ''}<b>3. Vérifie et valide</b><p class="note" style="margin:2px 0 8px">Coche les chapitres traités en classe.</p>
        ${props.map((x, i) => `<label class="chk" style="margin:4px 0"><input type="checkbox" data-i="${i}" ${x.forte ? 'checked' : ''}><span style="flex:1"><b>${esc(x.c.t)}</b> <span class="note">${esc(nomMat(x.m))}${x.indices && x.indices.length ? ' · repéré : ' + esc(x.indices.slice(0, 3).join(', ')) : ''}</span></span>
          <select data-s="${i}"><option value="vu" ${x.statut !== 'encours' ? 'selected' : ''}>Vu en classe</option><option value="encours" ${x.statut === 'encours' ? 'selected' : ''}>En cours</option></select></label>`).join('')}
        <button class="btn" id="dp-ok" style="margin-top:8px">Enregistrer</button>`;
      $('#dp-ok', z).onclick = () => {
        let n = 0; $$('[data-i]', z).forEach((cb) => { if (cb.checked) { const x = props[+cb.dataset.i]; S.d.suivi[x.c.id] = $(`[data-s="${cb.dataset.i}"]`, z).value; n++; } });
        S.d.digipadSync = U.today(); S.save(); U.toast(`${n} chapitre(s) mis à jour d'après le pad`); apres && apres();
      };
    };
    const lireSaisie = () => { const t = ($('#dp-txt', z).value || '').trim(); return [texte, t].filter(Boolean).join('\n'); };
    $('#dp-go', z).onclick = () => {
      const t = lireSaisie(); if (t.length < 20) return U.toast('Importe l\'export du pad ou colle son contenu');
      const props = rapprocher(t); const max = props[0] ? props[0].score : 0;
      valider(props.map((x) => ({ ...x, forte: x.score >= Math.max(5, max * 0.5) })));
    };
    if ($('#dp-ia', z)) $('#dp-ia', z).onclick = async () => {
      const t = lireSaisie(); if (t.length < 20) return U.toast('Importe l\'export du pad ou colle son contenu');
      $('#dp-etat', z).textContent = 'Analyse par l\'IA…';
      try { const r = await rapprocherIA(t); valider(r.chapitres.map((x) => { const tr = REV.trouverChap(x.id); return tr && { m: tr.m, c: tr.c, statut: x.statut, forte: true }; }).filter(Boolean), r.resume); $('#dp-etat', z).textContent = ''; }
      catch (e) { $('#dp-etat', z).textContent = 'Erreur IA : ' + e.message; }
    };
  }

  REV.Parcours = { ecranConnexion, ecranCompleter, ecranNiveau, ecranSuivi, blocCompte, brancherCompte, panneauDigipad, rapprocher, lireZip };
})();
