/* MODE IA (facultatif) : appel direct depuis le navigateur avec TA clé API, au choix :
   - Claude (Anthropic) : clé « sk-ant-… », envoyée seulement à api.anthropic.com ;
   - ChatGPT (OpenAI) : clé « sk-… », envoyée seulement à api.openai.com.
   La clé reste dans ton navigateur (localStorage). Le fournisseur est déduit du début de la clé.
   Sert à : générer des QCM, corriger une rédaction ou une copie manuscrite, analyser la photo d'un texte, évaluer un oral. */
REV.IA = (() => {
  const URL_API = 'https://api.anthropic.com/v1/messages';
  const URL_OPENAI = 'https://api.openai.com/v1/chat/completions';
  const dispo = () => !!REV.Store.d.reglages.iaKey;
  const fournisseur = (cle) => (/^sk-ant-/.test(cle || REV.Store.d.reglages.iaKey) ? 'claude' : 'openai');
  const nomFournisseur = () => (fournisseur() === 'claude' ? 'Claude' : 'ChatGPT');

  /* contenu au format Claude (texte / image base64) → format OpenAI (texte / image_url) ; les blocs de réflexion sont ignorés */
  const versOpenai = (content) => {
    if (typeof content === 'string') return content;
    return content.map((b) => {
      if (b.type === 'text') return { type: 'text', text: b.text };
      if (b.type === 'image' && b.source) return { type: 'image_url', image_url: { url: `data:${b.source.media_type};base64,${b.source.data}` } };
      return null;
    }).filter(Boolean);
  };
  async function appelOpenai({ system, messages, schema, maxTokens }) {
    const r = REV.Store.d.reglages;
    const body = {
      model: r.iaModelGpt || 'gpt-4o-mini',
      max_completion_tokens: Math.min(maxTokens, 16000),
      messages: [{ role: 'system', content: system }, ...messages.map((m) => ({ role: m.role, content: versOpenai(m.content) }))],
    };
    if (schema) body.response_format = { type: 'json_schema', json_schema: { name: 'reponse', schema, strict: true } };
    const res = await fetch(URL_OPENAI, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + r.iaKey }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(((data.error && data.error.message) || `Erreur HTTP ${res.status}`) + (res.status === 404 ? ' (vérifie le nom du modèle ChatGPT dans « Clé IA »)' : ''));
    const ch = (data.choices || [])[0] || {};
    if (ch.message && ch.message.refusal) throw new Error('La demande a été refusée par le modèle. Reformule-la.');
    if (ch.finish_reason === 'length') throw new Error('Réponse trop longue (coupée). Demande moins de contenu.');
    return (ch.message && ch.message.content) || '';
  }

  async function appel({ system, user, schema, maxTokens = 16000 }) {
    const r = REV.Store.d.reglages;
    if (!r.iaKey) throw new Error('Aucune clé API : ajoute-la dans « Clé IA ».');
    if (fournisseur() === 'openai') { const txt = await appelOpenai({ system, messages: [{ role: 'user', content: user }], schema, maxTokens }); return schema ? JSON.parse(txt) : txt; }
    const body = {
      model: r.iaModel || 'claude-opus-5-5',
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
      fallbacks: 'default', // si le modèle décline, l'API relance sur un modèle de repli
    };
    if (schema) body.output_config = { format: { type: 'json_schema', schema } };
    const res = await fetch(URL_API, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': r.iaKey,
        'anthropic-version': '2026-10-21',
        'anthropic-beta': 'server-side-fallback-2026-07-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error((data.error && data.error.message) || `Erreur HTTP ${res.status}`);
    if (data.stop_reason === 'refusal') throw new Error('La demande a été refusée par le modèle. Reformule-la.');
    if (data.stop_reason === 'max_tokens') throw new Error('Réponse trop longue (coupée). Demande moins de questions.');
    const txt = (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
    return schema ? JSON.parse(txt) : txt;
  }

  /* Appel en streaming (Server-Sent Events) : le texte s'affiche au fur et à mesure.
     Renvoie les blocs de contenu COMPLETS de la réponse (y compris les blocs de réflexion et leur signature),
     à renvoyer tels quels dans l'historique de la conversation. Avec ChatGPT : réponse d'un seul bloc (sans streaming). */
  async function stream({ system, messages, maxTokens = 16000, onText, signal }) {
    const r = REV.Store.d.reglages;
    if (!r.iaKey) throw new Error('Aucune clé API : ajoute-la dans « Clé IA ».');
    if (fournisseur() === 'openai') {
      if (signal && signal.aborted) throw new DOMException('Annulé', 'AbortError');
      const texte = await appelOpenai({ system, messages, maxTokens });
      if (onText) onText(texte);
      return { blocs: [{ type: 'text', text: texte }], texte, stop: 'end_turn' };
    }
    const res = await fetch(URL_API, {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json', 'x-api-key': r.iaKey, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: r.iaModel || 'claude-opus-5-5', max_tokens: maxTokens, system, messages, stream: true, fallbacks: 'default' }),
    });
    if (!res.ok) { const d = await res.json().catch(() => ({})); throw new Error((d.error && d.error.message) || `Erreur HTTP ${res.status}`); }
    const blocs = []; let stop = null; let texte = '';
    const lecteur = res.body.getReader(); const dec = new TextDecoder(); let tampon = '';
    for (;;) {
      const { value, done } = await lecteur.read(); if (done) break;
      tampon += dec.decode(value, { stream: true });
      let k;
      while ((k = tampon.indexOf('\n\n')) >= 0) {
        const evt = tampon.slice(0, k); tampon = tampon.slice(k + 2);
        const ligne = evt.split('\n').find((l) => l.startsWith('data:')); if (!ligne) continue;
        let d; try { d = JSON.parse(ligne.slice(5).trim()); } catch { continue; }
        if (d.type === 'content_block_start') blocs[d.index] = JSON.parse(JSON.stringify(d.content_block));
        else if (d.type === 'content_block_delta') {
          const b = blocs[d.index]; const x = d.delta;
          if (x.type === 'text_delta') { b.text = (b.text || '') + x.text; texte += x.text; if (onText) onText(texte); }
          else if (x.type === 'thinking_delta') b.thinking = (b.thinking || '') + x.thinking;
          else if (x.type === 'signature_delta') b.signature = x.signature;
        } else if (d.type === 'message_delta' && d.delta) stop = d.delta.stop_reason || stop;
        else if (d.type === 'error') throw new Error((d.error && d.error.message) || 'Erreur de l\'API');
      }
    }
    if (stop === 'refusal') throw new Error('La demande a été refusée par le modèle. Reformule-la.');
    return { blocs: blocs.filter(Boolean), texte, stop };
  }

  const SYS = 'Tu es un professeur français expérimenté qui prépare des élèves et étudiants (de la Seconde au Master) aux contrôles, au baccalauréat et aux concours. Tu respectes les programmes officiels français en vigueur. Tes énoncés sont exacts, sans ambiguïté, et tes corrections sont détaillées et pédagogiques. Écris en français ; les formules en texte simple lisible (x², √, e^x, ∫), sans LaTeX.';

  const schemaQcm = {
    type: 'object', additionalProperties: false, required: ['questions'],
    properties: { questions: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['question', 'choix', 'bonne', 'explication'],
      properties: { question: { type: 'string' }, choix: { type: 'array', items: { type: 'string' } }, bonne: { type: 'integer' }, explication: { type: 'string' } } } } },
  };

  async function genererQcm({ matiere, niveau, chapitre, n = 8, difficulte = 'niveau bac', points = [] }) {
    const out = await appel({
      system: SYS, schema: schemaQcm,
      user: `Génère ${n} questions à choix multiples (4 choix, une seule bonne réponse, index "bonne" de 0 à 3) pour réviser :
- Matière : ${matiere}
- Niveau : ${niveau}
- Chapitre : ${chapitre}
- Difficulté : ${difficulte}
${points.length ? '- Points du cours à couvrir : ' + points.join(' | ') : ''}
Varie les types (cours, application, calcul, piège classique). Les mauvais choix doivent être des erreurs plausibles. L'explication justifie la bonne réponse en 2 à 4 phrases.`,
    });
    return out.questions.filter((q) => q.choix.length >= 2 && q.bonne >= 0 && q.bonne < q.choix.length)
      .map((q) => {
        const ordre = U.shuffle(q.choix.map((_, i) => i));
        return { type: 'choix', q: q.question, choix: ordre.map((i) => q.choix[i]), bonne: ordre.indexOf(q.bonne), sol: q.explication, cle: `ia:${matiere}:${chapitre}`, origine: chapitre };
      });
  }

  async function corriger({ matiere, niveau, consigne, copie }) {
    return appel({
      system: SYS, maxTokens: 8000,
      user: `Corrige cette copie comme un correcteur du bac ou de concours.
Matière : ${matiere} — niveau : ${niveau}
Consigne / sujet : ${consigne}

Copie de l'élève :
"""${copie}"""

Donne : 1) une note sur 20 justifiée, 2) les points forts, 3) les erreurs et manques (précis, avec la correction), 4) trois conseils concrets pour progresser. Sois bienveillant mais exigeant.`,
    });
  }

  async function classerSujet({ texte, themes }) {
    const schema = { type: 'object', additionalProperties: false, required: ['exercices'],
      properties: { exercices: { type: 'array', items: { type: 'array', items: { type: 'string', enum: Object.keys(themes) } } } } };
    const out = await appel({
      system: SYS, schema, maxTokens: 4000,
      user: `Voici le texte d'un sujet d'examen. Pour CHAQUE exercice, dans l'ordre, liste ses thèmes, le thème principal en premier. Utilise uniquement ces codes :
${Object.entries(themes).map(([k, v]) => `${k} = ${v}`).join('\n')}

Sujet :
"""${texte.slice(0, 60000)}"""`,
    });
    return out.exercices;
  }

  /* correction d'une feuille manuscrite (image PNG de la feuille à carreaux) */
  async function corrigerManuscrit({ enonce, attendu, correction, image }) {
    const schema = { type: 'object', additionalProperties: false, required: ['score', 'lu', 'commentaire'],
      properties: { score: { type: 'number' }, lu: { type: 'string' }, commentaire: { type: 'string' } } };
    const out = await appel({
      system: SYS, schema, maxTokens: 4000,
      user: [
        { type: 'image', source: { type: 'base64', media_type: 'image/png', data: image.split(',')[1] } },
        { type: 'text', text: `Voici la feuille manuscrite (papier à carreaux) d'un élève qui répond à cette question.
Question : ${enonce}
Réponse attendue : ${attendu}
Correction de référence : ${correction}

Lis la feuille, puis évalue-la comme un correcteur d'examen : score entre 0 et 1 (1 = réponse juste et démarche correcte ; une démarche juste avec une erreur de calcul vaut une partie des points ; une feuille illisible ou hors sujet vaut 0). Une valeur numérique équivalente (arrondi raisonnable, fraction égale, écriture scientifique) est juste. Dans « lu », recopie le résultat final que tu lis sur la feuille. Dans « commentaire », 2 à 4 phrases : ce qui est juste, l'erreur éventuelle et comment la corriger.` },
      ],
    });
    out.score = Math.max(0, Math.min(1, Number(out.score) || 0));
    return out;
  }

  /* analyse littéraire d'un texte (photo et/ou texte tapé) : synthèse structurée pour le commentaire ou l'oral */
  const schemaAnalyse = {
    type: 'object', additionalProperties: false,
    required: ['transcription', 'presentation', 'genre_forme', 'themes', 'procedes', 'problematique', 'mouvements', 'synthese', 'ouverture', 'questions_jury'],
    properties: {
      transcription: { type: 'string' }, presentation: { type: 'string' }, genre_forme: { type: 'string' },
      themes: { type: 'array', items: { type: 'string' } },
      procedes: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['procede', 'citation', 'effet'], properties: { procede: { type: 'string' }, citation: { type: 'string' }, effet: { type: 'string' } } } },
      problematique: { type: 'string' },
      mouvements: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['titre', 'lignes', 'analyse'], properties: { titre: { type: 'string' }, lignes: { type: 'string' }, analyse: { type: 'string' } } } },
      synthese: { type: 'string' }, ouverture: { type: 'string' },
      questions_jury: { type: 'array', items: { type: 'string' } },
    },
  };
  async function analyseTexte({ image, texte, infos, niveau }) {
    const contenu = [];
    if (image) contenu.push({ type: 'image', source: { type: 'base64', media_type: image.split(';')[0].slice(5), data: image.split(',')[1] } });
    contenu.push({ type: 'text', text: `${image ? 'La photo ci-jointe montre un texte littéraire (manuel, photocopie ou livre). Lis-le attentivement.' : 'Voici un texte littéraire.'}
${texte ? `Texte tapé par l'élève (prioritaire s'il y a une photo floue) :\n"""${texte.slice(0, 12000)}"""` : ''}
${infos ? `Informations données par l'élève : ${infos}` : ''}
Niveau : ${niveau || 'lycée (bac de français)'}.

Fais une synthèse d'analyse utile pour un commentaire ou une explication linéaire du bac de français :
- transcription : le texte recopié fidèlement (vers par vers si c'est un poème), numérote les vers ou les lignes toutes les 5 ;
- presentation : auteur, œuvre, date, mouvement littéraire et contexte, situation du passage (si tu n'es pas sûr, dis-le au lieu d'inventer) ;
- genre_forme : genre, forme (ex. sonnet en alexandrins, rimes…), registre(s), énonciation ;
- themes : 3 à 6 thèmes ;
- procedes : 6 à 12 procédés précis, chacun avec une citation exacte et son effet ;
- problematique : un projet de lecture sous forme de question ;
- mouvements : les mouvements du texte (explication linéaire) avec les lignes ou vers concernés et l'analyse ;
- synthese : une synthèse rédigée de 15 à 25 lignes, claire et réutilisable ;
- ouverture : un rapprochement avec une autre œuvre ;
- questions_jury : 4 questions qu'un examinateur pourrait poser à l'oral.
N'invente jamais de citation : cite uniquement ce qui est dans le texte.` });
    return appel({ system: SYS, schema: schemaAnalyse, maxTokens: 12000, user: contenu });
  }

  /* évaluation d'un oral à partir de la transcription automatique (micro) */
  async function evaluerOral({ epreuve, sujet, transcription, duree, mots }) {
    const schema = { type: 'object', additionalProperties: false, required: ['note', 'points_forts', 'a_ameliorer', 'conseils', 'questions'],
      properties: { note: { type: 'number' }, points_forts: { type: 'array', items: { type: 'string' } }, a_ameliorer: { type: 'array', items: { type: 'string' } }, conseils: { type: 'array', items: { type: 'string' } }, questions: { type: 'array', items: { type: 'string' } } } };
    const out = await appel({ system: SYS, schema, maxTokens: 6000,
      user: `Tu es examinateur pour l'épreuve suivante : ${epreuve}.
Sujet / texte / question préparée : """${(sujet || '').slice(0, 6000)}"""
Voici la transcription automatique de l'oral de l'élève (elle peut contenir des erreurs de reconnaissance vocale ; n'en tiens pas compte pour l'orthographe) :
"""${(transcription || '').slice(0, 15000)}"""
Durée : ${Math.round(duree / 60)} min ; environ ${mots} mots.
Évalue comme à l'examen : note sur 20, points forts, points à améliorer (précis), 3 conseils concrets, et 3 questions que tu poserais ensuite.` });
    out.note = Math.max(0, Math.min(20, Number(out.note) || 0));
    return out;
  }

  /* correction d'une copie entière (feuille manuscrite + réponses tapées) */
  async function corrigerCopie({ questions, image }) {
    const schema = { type: 'object', additionalProperties: false, required: ['resultats', 'commentaire'],
      properties: { resultats: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['score', 'lu', 'remarque'], properties: { score: { type: 'number' }, lu: { type: 'string' }, remarque: { type: 'string' } } } }, commentaire: { type: 'string' } } };
    const out = await appel({ system: SYS, schema, maxTokens: 8000, user: [
      { type: 'image', source: { type: 'base64', media_type: 'image/png', data: image.split(',')[1] } },
      { type: 'text', text: `Voici la copie manuscrite d'un élève pour un contrôle de ${questions.length} questions. Les réponses sont repérées par leur numéro (1, 2, 3…).
${questions.map((q, i) => `Question ${i + 1} : ${q.enonce}\nRéponse attendue : ${q.attendu}`).join('\n\n')}

Pour CHAQUE question, dans l'ordre (un résultat par question, même si elle n'est pas traitée) : score entre 0 et 1, « lu » = ce que tu lis comme réponse de l'élève (vide si rien), « remarque » = une phrase de correction. Puis un commentaire général de 2 à 3 phrases.` },
    ] });
    out.resultats = questions.map((_, i) => { const x = out.resultats[i] || { score: 0, lu: '', remarque: 'Non lue.' }; return { ...x, score: Math.max(0, Math.min(1, Number(x.score) || 0)) }; });
    return out;
  }

  async function fiche({ matiere, niveau, chapitre }) {
    return appel({ system: SYS, maxTokens: 6000,
      user: `Rédige une fiche de révision complète mais concise pour : ${matiere}, ${niveau}, chapitre « ${chapitre} ». Structure : définitions et propriétés clés, méthodes types (étapes), erreurs fréquentes, un exemple corrigé, 3 questions d'auto-évaluation avec réponses. Texte simple avec titres en MAJUSCULES et puces « • ».` });
  }

  return { dispo, fournisseur, nomFournisseur, appel, stream, genererQcm, corriger, corrigerManuscrit, classerSujet, fiche, analyseTexte, evaluerOral, corrigerCopie };
})();
