/* ANALYSER UN TEXTE : photo (ou texte collé) d'un extrait littéraire → synthèse d'analyse.
   - Avec une clé IA (Claude ou ChatGPT) : lecture de la photo + synthèse complète (procédés, mouvements, problématique…).
   - Sans clé : repérages automatiques sur le texte tapé (versification, rimes, champs lexicaux, figures probables)
     et trame de synthèse à compléter. Tout reste dans l'appareil. */
REV.Analyse = (() => {
  const { $, $$, esc } = U;
  const S = REV.Store;
  const VOY = 'aeiouyàâäéèêëîïôöùûüœæ';
  const reVoy = new RegExp(`[${VOY}]+`, 'g');
  const sansAcc = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const OUTILS = new Set('alors aussi avec avoir cette celle celui cela comme dans depuis donc elle elles encore entre être leurs leur lorsque mais même moins notre nous pendant plus pour quand quelle quelque sans sont sous tout toute toutes tous très votre vous était avait étaient faire fait plus point quoi dont sera sont ainsi après avant chez contre puis toujours jamais rien'.split(' '));

  /* ---------- repérages automatiques ---------- */
  const mots = (t) => (t.toLowerCase().replace(/[’']/g, "' ").match(/[a-zàâäéèêëîïôöùûüœæç-]+'?/g) || []);
  const debutVoyelle = (m) => !!m && new RegExp(`^[${VOY}h]`).test(m);
  const nasalEnt = (w) => /ment$/.test(w) || ['souvent', 'vent', 'dent', 'lent', 'cent', 'gent', 'sent', 'argent', 'présent', 'absent', 'moment', 'serpent', 'parent', 'torrent', 'content', 'différent', 'violent', 'innocent', 'ardent', 'accent', 'orient', 'ent'].includes(w);
  function syllabes(vers) {
    const ms = mots(vers); let n = 0;
    ms.forEach((m, i) => {
      if (m.endsWith("'")) return; // l', d', qu' : élidé
      const w = m.replace(/qu/g, 'q').replace(/gu([eéèêi])/g, 'g$1').replace(/([aeiouàâéèêîôû])y(?=[aeiouéèêàâ])/g, '$1 y').replace(/([aeouéè])ï/g, '$1 ï').replace(/([aeo])ü/g, '$1 ü');
      const g = w.match(reVoy) || []; let c = g.length; if (!c) return;
      const suiv = ms[i + 1];
      const finMuette = /[^aeiouyàâäéèêëîïôöùûüœæ](e|es)$/.test(w) || (/[^aeiouyàâäéèêëîïôöùûüœæ]ent$/.test(w) && !nasalEnt(w));
      if (finMuette && c > 1) {
        const es = /s$|nt$/.test(w);
        if (!suiv || (!es && debutVoyelle(suiv))) c -= 1; // fin de vers ou élision
      } else if (c === 1 && /e$/.test(w) && w.length <= 3 && suiv && debutVoyelle(suiv)) c = 0; // que, le, de… élidés
      n += c;
    });
    return n;
  }
  const finMot = (l) => { const ms = mots(l); return ms.length ? ms[ms.length - 1].replace(/'$/, '') : ''; };
  const feminine = (w) => /[^aeiouyàâäéèêëîïôöùûüœæ](e|es)$/.test(w) || /[aiuo]es?$/.test(w) || (/ent$/.test(w) && !nasalEnt(w));
  function cleRime(w) {
    let x = w.toLowerCase();
    if (/ent$/.test(x) && !nasalEnt(x)) x = x.slice(0, -2);
    x = x.replace(/(er|ez|ées?|és?|ai)$/, 'É').replace(/[stxdp]$/, '').replace(/[stxdp]$/, '');
    x = x.replace(/eau|au|ô/g, 'o').replace(/[êè]|ai(?=.)/g, 'È').replace(/[îï]/g, 'i').replace(/[ûü]/g, 'u').replace(/â/g, 'a');
    if (/e$/.test(x) && x.length > 2) { const m = x.slice(0, -1).match(/[aeiouÉÈ]+[^aeiouÉÈ]*$/); return (m ? m[0] : x) + 'e'; }
    const m = x.match(/[aeiouÉÈ]+[^aeiouÉÈ]*$/); return m ? m[0] : x;
  }
  const NOM_METRE = { 12: 'alexandrins', 10: 'décasyllabes', 8: 'octosyllabes', 7: 'heptasyllabes', 6: 'hexasyllabes', 5: 'pentasyllabes', 4: 'tétrasyllabes' };
  const NOM_STROPHE = { 1: 'monostiche', 2: 'distique', 3: 'tercet', 4: 'quatrain', 5: 'quintil', 6: 'sizain', 7: 'septain', 8: 'huitain', 10: 'dizain' };
  const CHAMPS = {
    'la nature': ['arbre', 'fleur', 'herbe', 'forêt', 'bois', 'feuill', 'champ', 'prairie', 'montagne', 'vallon', 'val', 'oiseau', 'nid', 'branche', 'cresson', 'mousse', 'jardin', 'rose', 'terre', 'printemps', 'été', 'automne', 'hiver'],
    "l'eau": ['eau', 'mer', 'onde', 'flot', 'vague', 'rivière', 'fleuve', 'source', 'pluie', 'larme', 'océan', 'lac', 'ruisseau', 'marée', 'nage', 'bain', 'humide'],
    'la lumière': ['lumi', 'soleil', 'clart', 'brill', 'éclat', 'rayon', 'jour', 'aube', 'aurore', 'or', 'doré', 'flamme', 'feu', 'étoile', 'astre', 'lueur', 'luit', 'blanc'],
    "l'obscurité et la nuit": ['nuit', 'nocturne', 'ombre', 'sombre', 'noir', 'ténèbre', 'obscur', 'lune', 'soir', 'crépuscule'],
    'la mort': ['mort', 'mourir', 'meurt', 'tombe', 'tombeau', 'cadavre', 'sang', 'trou', 'pâle', 'froid', 'linceul', 'deuil', 'funèbre', 'cercueil', 'tué', 'blessure', 'agonie', 'dort', 'sommeil'],
    "l'amour": ['amour', 'aim', 'baiser', 'cœur', 'tendre', 'passion', 'amant', 'désir', 'caresse', 'belle', 'chéri', 'charme'],
    'le corps': ['main', 'tête', 'œil', 'yeux', 'bouche', 'lèvre', 'pied', 'bras', 'corps', 'front', 'nuque', 'poitrine', 'cheveu', 'visage', 'narine', 'peau', 'flanc', 'côté'],
    'la souffrance': ['douleur', 'souffr', 'pleur', 'larme', 'triste', 'peine', 'mal', 'blessé', 'cri', 'malheur', 'angoisse', 'misère', 'mélancolie', 'spleen', 'ennui'],
    'la joie et le bonheur': ['joie', 'heureu', 'bonheur', 'rire', 'sourit', 'sourire', 'gai', 'fête', 'plaisir', 'chant', 'danse'],
    'la guerre et la violence': ['guerre', 'soldat', 'arme', 'combat', 'bataille', 'canon', 'fusil', 'ennemi', 'sang', 'tué', 'massacre', 'violence', 'feu', 'mitraille'],
    'le temps qui passe': ['temps', 'heure', 'jour', 'année', 'âge', 'vieil', 'jeune', 'passé', 'souvenir', 'autrefois', 'jadis', 'demain', 'toujours', 'jamais', 'éternel', 'instant'],
    'le voyage et le mouvement': ['route', 'chemin', 'voyage', 'partir', 'marche', 'courir', 'vole', 'navire', 'bateau', 'voile', 'horizon', 'ailleurs', 'errer', 'fuite', 'bohème'],
    'la religion et le sacré': ['dieu', 'ciel', 'ange', 'âme', 'prière', 'église', 'saint', 'divin', 'péché', 'enfer', 'paradis', 'sacré', 'christ', 'autel'],
    'la ville': ['ville', 'rue', 'paris', 'maison', 'pavé', 'foule', 'boulevard', 'quartier', 'faubourg', 'usine', 'fenêtre', 'toit'],
  };
  const ANTONYMES = [['jour', 'nuit'], ['vie', 'mort'], ['ciel', 'terre'], ['lumière', 'ombre'], ['amour', 'haine'], ['joie', 'douleur'], ['blanc', 'noir'], ['chaud', 'froid'], ['bien', 'mal'], ['grand', 'petit'], ['haut', 'bas'], ['jeune', 'vieux'], ['rire', 'pleurer'], ['paix', 'guerre'], ['enfer', 'paradis'], ['vivant', 'mort'], ['beau', 'laid'], ['toujours', 'jamais']];

  function reperer(texte) {
    const lignes = texte.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, ''));
    const nonVides = lignes.filter((l) => l.trim());
    const longMoy = nonVides.reduce((a, l) => a + l.length, 0) / Math.max(1, nonVides.length);
    const poeme = nonVides.length >= 4 && longMoy < 75;
    const R = { poeme, nbLignes: nonVides.length, remarques: [], procedes: [] };
    const tous = mots(texte).map((m) => m.replace(/'$/, ''));
    R.nbMots = tous.length;
    if (poeme) {
      const strophes = []; let cur = [];
      lignes.forEach((l) => { if (l.trim()) cur.push(l.trim()); else if (cur.length) { strophes.push(cur); cur = []; } });
      if (cur.length) strophes.push(cur);
      R.strophes = strophes.map((s) => s.length);
      const counts = nonVides.map((l) => syllabes(l));
      R.syllabes = counts;
      const freq = {}; counts.forEach((c) => (freq[c] = (freq[c] || 0) + 1));
      const [mode, nb] = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
      R.metre = nb / counts.length >= 0.6 ? (NOM_METRE[mode] ? `${NOM_METRE[mode]} (${mode} syllabes)` : `vers de ${mode} syllabes`) : 'vers de longueurs variées (vers libres ou mètres mêlés)';
      const sonnet = R.strophes.join(',') === '4,4,3,3';
      const types = [...new Set(R.strophes)].map((n) => NOM_STROPHE[n] || `strophe de ${n} vers`);
      R.forme = sonnet ? 'un sonnet (deux quatrains et deux tercets)' : `${strophes.length} strophe${strophes.length > 1 ? 's' : ''} (${types.join(', ')})`;
      const lettres = {}; let next = 0; const fins = nonVides.map(finMot);
      R.rimes = fins.map((w) => { const k = cleRime(w); if (!(k in lettres)) lettres[k] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[next++ % 26]; return lettres[k]; });
      R.genres = fins.map((w) => (feminine(w) ? 'f' : 'm'));
      let i = 0; const schemas = [];
      R.strophes.forEach((n) => {
        const s = R.rimes.slice(i, i + n).join(''); i += n;
        if (n === 4) { const [a, b, c, d] = s; schemas.push(a === c && b === d && a !== b ? 'croisées (ABAB)' : a === d && b === c && a !== b ? 'embrassées (ABBA)' : a === b && c === d && a !== c ? 'plates (AABB)' : 'irrégulières'); }
      });
      if (schemas.length) { const f = {}; schemas.forEach((x) => (f[x] = (f[x] || 0) + 1)); R.schemaRimes = Object.entries(f).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}${v > 1 ? ` ×${v}` : ''}`).join(', '); }
      /* enjambements probables : vers sans ponctuation finale suivi d'un vers commençant en minuscule */
      const enj = []; nonVides.forEach((l, k) => { const s = nonVides[k + 1]; if (s && !/[.,;:!?…»)-]$/.test(l) && /^[a-zàâéèêëîïôûüç]/.test(s.trim())) enj.push(k + 1); });
      if (enj.length) R.procedes.push({ p: 'Enjambements ou rejets (à vérifier)', ou: enj.slice(0, 6).map((k) => `v. ${k}-${k + 1}`).join(', '), effet: 'la phrase déborde le vers : mise en relief du mot rejeté, effet de mouvement ou de surprise.' });
    }
    /* anaphores : débuts de vers / de phrases identiques */
    const unites = poeme ? nonVides : texte.split(/(?<=[.!?…])\s+/).filter((x) => x.trim());
    const debuts = unites.map((u) => (mots(u)[0] || '').replace(/'$/, ''));
    const vus = {}; debuts.forEach((d, k) => { if (d.length >= 2) (vus[d] = vus[d] || []).push(k + 1); });
    Object.entries(vus).filter(([d, ks]) => !['le', 'la', 'les', 'l', 'un', 'une', 'de', 'des', 'd', 'du', 'il', 'on', 'c', 'qu'].includes(d) && (ks.length >= 3 || (ks.length >= 2 && ks.some((k, j) => j && k - ks[j - 1] <= 2))))
      .forEach(([d, ks]) => R.procedes.push({ p: `Anaphore probable de « ${d} »`, ou: `${poeme ? 'vers' : 'phrases'} ${ks.slice(0, 6).join(', ')}`, effet: 'insistance, rythme, effet d’incantation ou d’obsession.' }));
    /* répétitions */
    const f = {}; tous.forEach((m) => { if (m.length >= 5 && !OUTILS.has(m)) f[m] = (f[m] || 0) + 1; });
    const rep = Object.entries(f).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (rep.length) R.procedes.push({ p: 'Répétitions', ou: rep.map(([m, n]) => `« ${m} » ×${n}`).join(', '), effet: 'mots clés du texte : insistance sur une idée ou une obsession.' });
    /* comparaisons */
    const comp = unites.map((u, k) => [k + 1, u]).filter(([, u]) => /\b(comme|tel|telle|tels|telles|pareils?|pareilles?|semblables?|ainsi que|on dirait)\b/i.test(u));
    if (comp.length) R.procedes.push({ p: 'Comparaisons', ou: comp.slice(0, 4).map(([k, u]) => `${poeme ? 'v.' : 'phr.'} ${k} : « ${u.trim().slice(0, 70)}${u.trim().length > 70 ? '…' : ''} »`).join(' ; '), effet: 'rapprochement de deux réalités par un outil de comparaison : rend l’image concrète, révèle le regard du poète ou du narrateur.' });
    /* exclamations / interrogations / apostrophes */
    const nE = (texte.match(/!/g) || []).length, nQ = (texte.match(/\?/g) || []).length;
    if (nE >= 2) R.procedes.push({ p: `Phrases exclamatives (${nE})`, ou: 'ponctuation forte', effet: 'expression des émotions, registre lyrique ou pathétique, implication du locuteur.' });
    if (nQ >= 1) R.procedes.push({ p: `Interrogations (${nQ})`, ou: 'questions', effet: 'questions rhétoriques ou délibératives : interpellent le lecteur, traduisent un doute ou une révolte.' });
    if (/(^|[\s«,;:!?(])(ô|hélas|oh|ah|eh)(?=[\s,!?.…;:»]|$)/im.test(texte)) R.procedes.push({ p: 'Apostrophe ou interjection (ô, hélas, ah…)', ou: 'à repérer dans le texte', effet: 'adresse directe, forte charge émotionnelle (registre lyrique).' });
    /* antithèses probables */
    const set = new Set(tous); const anti = ANTONYMES.filter(([a, b]) => [...set].some((m) => m.startsWith(a)) && [...set].some((m) => m.startsWith(b)));
    if (anti.length) R.procedes.push({ p: 'Antithèses ou oppositions probables', ou: anti.map(([a, b]) => `${a} / ${b}`).join(', '), effet: 'opposition de deux idées : met en valeur un contraste, une tension au cœur du texte.' });
    /* accumulations */
    const accu = unites.filter((u) => (u.match(/,/g) || []).length >= 3);
    if (accu.length) R.procedes.push({ p: 'Énumérations / accumulations probables', ou: `${accu.length} ${poeme ? 'vers' : 'phrase(s)'} avec au moins 3 virgules`, effet: 'effet d’abondance, de rythme ou de saturation.' });
    /* allitérations */
    const allit = [];
    nonVides.forEach((l, k) => { const t = sansAcc(l.toLowerCase()).replace(/ch/g, '§'); for (const c of ['s', 'r', 'l', 'm', 'f', 'p', 't', 'b', 'v', 'd', '§', 'g']) { const n = (t.match(new RegExp(c, 'g')) || []).length; if (n >= 5 && n / t.replace(/\W/g, '').length > 0.15) allit.push(`${poeme ? 'v.' : 'l.'} ${k + 1} en [${c === '§' ? 'ch' : c}]`); } });
    if (allit.length) R.procedes.push({ p: 'Allitérations possibles', ou: allit.slice(0, 5).join(', '), effet: 'répétition d’un son consonantique : harmonie imitative (douceur, violence, bruit…) à interpréter selon le sens.' });
    /* énonciation */
    const comp1 = (l) => tous.filter((m) => l.includes(m)).length;
    const pers = { 'je (1re personne)': comp1(['je', 'j', 'me', 'm', 'moi', 'mon', 'ma', 'mes']), 'tu (2e personne)': comp1(['tu', 'te', 't', 'toi', 'ton', 'ta', 'tes']), nous: comp1(['nous', 'notre', 'nos']), vous: comp1(['vous', 'votre', 'vos']), 'il / elle (3e personne)': comp1(['il', 'elle', 'ils', 'elles']) };
    const dom = Object.entries(pers).sort((a, b) => b[1] - a[1]);
    R.enonciation = dom[0][1] ? `pronoms dominants : ${dom.filter(([, n]) => n).slice(0, 2).map(([k, n]) => `${k} (${n})`).join(', ')}` : 'peu de pronoms personnels';
    /* champs lexicaux */
    R.champs = Object.entries(CHAMPS).map(([nom, racines]) => {
      const trouves = [...new Set(tous.filter((m) => racines.some((r) => m.startsWith(r) && (m.length <= r.length + 4 || r.length >= 5))))];
      return [nom, trouves];
    }).filter(([, t]) => t.length >= 2).sort((a, b) => b[1].length - a[1].length).slice(0, 5);
    const neg = (texte.match(/\b(ne|n')\s*\S+\s+(pas|plus|jamais|rien|personne|point|guère)\b/gi) || []).length;
    if (neg >= 2) R.procedes.push({ p: `Négations (${neg})`, ou: 'tournures négatives', effet: 'refus, manque, sentiment d’absence ou de privation.' });
    return R;
  }

  function trame(R, infos) {
    const champs = R.champs.map(([n]) => n);
    const forme = R.poeme ? `un poème de ${R.nbLignes} vers en ${R.metre || 'vers'}, composé de ${R.forme}${R.schemaRimes ? `, aux rimes ${R.schemaRimes}` : ''}` : `un texte en prose d’environ ${R.nbMots} mots`;
    return `PRÉSENTATION
${infos || '[Auteur], « [titre] », [œuvre], [date] — [mouvement littéraire, contexte].'}
Ce texte est ${forme}.
${champs.length ? `Il s’organise autour des champs lexicaux de ${champs.slice(0, 3).join(', ')}.` : 'Repère les champs lexicaux dominants.'} (${R.enonciation}.)

PROBLÉMATIQUE (à adapter)
En quoi ce texte ${champs.length ? `mêle-t-il ${champs.slice(0, 2).join(' et ')} pour [effet / message de l’auteur]` : '[question sur l’intention de l’auteur]'} ?

PROCÉDÉS À EXPLOITER
${R.procedes.map((p) => `• ${p.p} — ${p.ou} → ${p.effet}`).join('\n') || '• (aucun repérage automatique : relis le texte crayon en main)'}

MOUVEMENTS DU TEXTE
1) [vers / lignes …] : …
2) [vers / lignes …] : …
3) [vers / lignes …] : …

CONCLUSION
Bilan : réponds à la problématique en 3 ou 4 phrases.
Ouverture : rapproche le texte d’une autre œuvre (même thème, même auteur, même mouvement).`;
  }

  /* ---------- image : réduite avant l'envoi ---------- */
  const lireImage = (file) => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => rej(new Error('Image illisible'));
      img.src = fr.result;
    };
    fr.onerror = () => rej(new Error('Fichier illisible'));
    fr.readAsDataURL(file);
  });

  /* ---------- rendu d'une analyse IA ---------- */
  function texteAnalyse(a) {
    return `PRÉSENTATION\n${a.presentation}\n\nGENRE ET FORME\n${a.genre_forme}\n\nTHÈMES\n${a.themes.map((t) => '• ' + t).join('\n')}\n\nPROBLÉMATIQUE\n${a.problematique}\n\nPROCÉDÉS\n${a.procedes.map((p) => `• ${p.procede} : « ${p.citation} » → ${p.effet}`).join('\n')}\n\nMOUVEMENTS\n${a.mouvements.map((m, i) => `${i + 1}) ${m.titre} (${m.lignes})\n${m.analyse}`).join('\n\n')}\n\nSYNTHÈSE\n${a.synthese}\n\nOUVERTURE\n${a.ouverture}\n\nQUESTIONS POSSIBLES À L'ORAL\n${a.questions_jury.map((q) => '• ' + q).join('\n')}\n\nTEXTE\n${a.transcription}`;
  }
  function afficherIA(el, a, titre) {
    el.innerHTML = `<div class="card analyse-res">
      <h2>${esc(titre || 'Synthèse d’analyse')}</h2>
      <h3>Présentation</h3><p>${esc(a.presentation)}</p>
      <h3>Genre, forme, registre</h3><p>${esc(a.genre_forme)}</p>
      <h3>Thèmes</h3><ul>${a.themes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <h3>Problématique</h3><p class="hl-q">${esc(a.problematique)}</p>
      <h3>Procédés</h3><div class="table-wrap"><table class="tbl"><thead><tr><th>Procédé</th><th>Citation</th><th>Effet</th></tr></thead><tbody>${a.procedes.map((p) => `<tr><td>${esc(p.procede)}</td><td><i>« ${esc(p.citation)} »</i></td><td>${esc(p.effet)}</td></tr>`).join('')}</tbody></table></div>
      <h3>Mouvements (explication linéaire)</h3>${a.mouvements.map((m, i) => `<p><b>${i + 1}. ${esc(m.titre)}</b> <span class="note">(${esc(m.lignes)})</span><br>${esc(m.analyse)}</p>`).join('')}
      <h3>Synthèse rédigée</h3><div class="feedback">${esc(a.synthese)}</div>
      <h3>Ouverture</h3><p>${esc(a.ouverture)}</p>
      <h3>Questions possibles à l’oral</h3><ul>${a.questions_jury.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
      <details><summary>Texte lu sur la photo</summary><pre class="an-texte">${esc(a.transcription)}</pre></details>
      <div class="row" style="margin-top:12px"><button class="btn" id="an-oral">S’entraîner à l’oral sur ce texte</button><button class="btn ghost" id="an-copier">Copier</button>${REV.restreint ? '' : '<button class="btn ghost" id="an-dl">Télécharger (.txt)</button>'}<button class="btn ghost" id="an-impr">Imprimer</button></div></div>`;
    $('#an-copier', el).onclick = () => U.copy(texteAnalyse(a));
    if ($('#an-dl', el)) $('#an-dl', el).onclick = () => U.download('analyse.txt', texteAnalyse(a));
    $('#an-impr', el).onclick = () => window.print();
    $('#an-oral', el).onclick = () => { S.d.oral.texte = a.transcription; S.save(); location.hash = 'oral/francais'; };
  }

  function afficherLocal(el, R, texte, infos) {
    const t = trame(R, infos);
    el.innerHTML = `<div class="card analyse-res">
      <h2>Repérages automatiques</h2>
      <p class="note">Calculés sur ton appareil, sans IA : ce sont des <b>pistes à vérifier</b> (le décompte des syllabes ne gère pas tous les e muets ni les diérèses).</p>
      ${R.poeme ? `<h3>Versification</h3><ul>
        <li>Forme : ${esc(R.forme)}</li><li>Mètre dominant : ${esc(R.metre)}</li>
        ${R.schemaRimes ? `<li>Rimes : ${esc(R.schemaRimes)}</li>` : ''}
        <li>Alternance : ${R.genres.filter((g) => g === 'f').length} rimes féminines, ${R.genres.filter((g) => g === 'm').length} masculines</li></ul>
        <details><summary>Détail vers par vers</summary><div class="table-wrap"><table class="tbl"><thead><tr><th>v.</th><th>Vers</th><th>Syll. ≈</th><th>Rime</th></tr></thead><tbody>${texte.split('\n').filter((l) => l.trim()).map((l, i) => `<tr><td>${i + 1}</td><td>${esc(l.trim())}</td><td>${R.syllabes[i]}</td><td>${R.rimes[i]} (${R.genres[i]})</td></tr>`).join('')}</tbody></table></div></details>` : `<h3>Texte en prose</h3><p>${R.nbLignes} lignes, environ ${R.nbMots} mots.</p>`}
      <h3>Énonciation</h3><p>${esc(R.enonciation)}</p>
      <h3>Champs lexicaux</h3>${R.champs.length ? `<ul>${R.champs.map(([n, ms]) => `<li><b>${esc(n)}</b> : ${ms.slice(0, 10).map(esc).join(', ')}</li>`).join('')}</ul>` : '<p class="note">Aucun champ lexical net trouvé automatiquement.</p>'}
      <h3>Procédés probables</h3>${R.procedes.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Procédé</th><th>Où</th><th>Effet possible</th></tr></thead><tbody>${R.procedes.map((p) => `<tr><td>${esc(p.p)}</td><td>${esc(p.ou)}</td><td>${esc(p.effet)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Rien de net : cherche métaphores, personnifications, oxymores… en relisant.</p>'}
      <h3>Trame de synthèse à compléter</h3>
      <textarea id="an-trame" rows="18" style="width:100%">${esc(t)}</textarea>
      <div class="row" style="margin-top:10px"><button class="btn" id="an-oral">S’entraîner à l’oral sur ce texte</button><button class="btn ghost" id="an-copier">Copier la trame</button><button class="btn ghost" id="an-garder">Enregistrer</button></div></div>`;
    $('#an-copier', el).onclick = () => U.copy($('#an-trame', el).value);
    $('#an-oral', el).onclick = () => { S.d.oral.texte = texte; S.save(); location.hash = 'oral/francais'; };
    $('#an-garder', el).onclick = () => { garder(infos || texte.split('\n')[0].slice(0, 60), { local: true, trame: $('#an-trame', el).value, texte }); U.toast('Analyse enregistrée'); };
  }
  function garder(titre, a) {
    S.d.analyses.unshift({ date: new Date().toISOString(), titre: String(titre || 'Texte').slice(0, 90), a });
    S.d.analyses = S.d.analyses.slice(0, 30); S.save();
  }

  /* ---------- écran ---------- */
  function ecran(main) {
    if (!S.d.oral || typeof S.d.oral !== 'object') S.d.oral = {};
    if (!Array.isArray(S.d.analyses)) S.d.analyses = [];
    const ia = REV.IA.dispo() && !REV.restreint;
    let image = null;
    main.innerHTML = `<h1>Analyser un texte</h1>
      <p class="sub">Prends en photo un texte (un poème de Rimbaud, un extrait de roman, une scène de théâtre…) ou colle-le : Relya en fait une <b>synthèse d’analyse</b> pour ton commentaire ou ton oral de français.</p>
      <div class="card">
        <div class="row"><label class="btn sec" for="an-photo"><svg class="ic"><use href="#i-clip"/></svg>Prendre / choisir une photo</label>
          <input type="file" id="an-photo" accept="image/*" capture="environment" hidden><span class="note" id="an-photo-info">Aucune photo</span></div>
        <img id="an-apercu" class="an-apercu hidden" alt="Photo du texte">
        <textarea id="an-texte" rows="10" placeholder="… ou colle / tape le texte ici (un vers par ligne pour un poème)" style="width:100%;margin-top:10px">${esc(S.d.oral.texte || '')}</textarea>
        <input id="an-infos" placeholder="Auteur, titre, date (facultatif) — ex. Rimbaud, « Le Dormeur du val », Poésies, 1870" style="width:100%;margin-top:6px">
        <div class="row" style="margin-top:10px">
          <button class="btn" id="an-ia">${ia ? `Synthèse complète avec l’IA (${REV.IA.nomFournisseur()})` : 'Synthèse complète avec l’IA'}</button>
          <button class="btn ghost" id="an-local">Repérages automatiques (sans IA)</button></div>
        <p class="note">${REV.restreint ? 'Dans la version en ligne, la synthèse par l’IA n’est pas disponible : utilise l’application Windows ou Android, ou les repérages automatiques.' : ia ? 'La photo est réduite puis envoyée uniquement à ton fournisseur d’IA.' : 'Pour lire une photo et rédiger la synthèse, ajoute une clé Claude ou ChatGPT dans <a href="#ia">Clé IA</a>. Sans clé, tape le texte et utilise les repérages automatiques.'}</p>
      </div>
      <div id="an-res" style="margin-top:14px"></div>
      ${S.d.analyses.length ? `<div class="card" style="margin-top:14px"><h3>Analyses enregistrées</h3><ul class="liste-an">${S.d.analyses.map((x, i) => `<li><button class="lien" data-an="${i}">${esc(x.titre)}</button> <span class="note">${new Date(x.date).toLocaleDateString('fr-FR')}</span> <button class="btn ghost small" data-sup="${i}">Supprimer</button></li>`).join('')}</ul></div>` : ''}`;
    const res = $('#an-res', main);
    $('#an-photo', main).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { image = await lireImage(f); const ap = $('#an-apercu', main); ap.src = image; ap.classList.remove('hidden'); $('#an-photo-info', main).textContent = f.name; } catch (err) { U.toast(err.message); }
    };
    $('#an-ia', main).onclick = async () => {
      if (REV.restreint) return U.toast('Non disponible dans la version en ligne');
      if (!REV.IA.dispo()) { U.toast('Ajoute d’abord une clé IA'); location.hash = 'ia'; return; }
      const texte = $('#an-texte', main).value.trim(); const infos = $('#an-infos', main).value.trim();
      if (!image && texte.length < 20) return U.toast('Ajoute une photo ou colle le texte');
      res.innerHTML = '<div class="card"><p class="note">Lecture et analyse du texte… (20 à 60 secondes)</p></div>';
      try {
        const a = await REV.IA.analyseTexte({ image, texte, infos, niveau: REV.niv(S.d.profil.niveau) ? REV.niv(S.d.profil.niveau).nom : '' });
        const titre = infos || (a.presentation || '').split(/[.,]/)[0].slice(0, 70);
        garder(titre, a); afficherIA(res, a, titre);
      } catch (err) { res.innerHTML = `<div class="card notice">Erreur : ${esc(err.message)}</div>`; }
    };
    $('#an-local', main).onclick = () => {
      const texte = $('#an-texte', main).value.trim();
      if (texte.length < 20) return U.toast(image ? 'Sans IA, la photo ne peut pas être lue : tape ou colle le texte.' : 'Colle d’abord le texte');
      afficherLocal(res, reperer(texte), texte, $('#an-infos', main).value.trim());
    };
    $$('[data-an]', main).forEach((b) => (b.onclick = () => {
      const x = S.d.analyses[+b.dataset.an];
      if (x.a.local) { afficherLocal(res, reperer(x.a.texte), x.a.texte, x.titre); $('#an-trame', res).value = x.a.trame; } else afficherIA(res, x.a, x.titre);
      res.scrollIntoView({ behavior: 'smooth' });
    }));
    $$('[data-sup]', main).forEach((b) => (b.onclick = () => { S.d.analyses.splice(+b.dataset.sup, 1); S.save(); ecran(main); }));
  }
  return { ecran, reperer, syllabes };
})();
