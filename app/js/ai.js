/* MODE IA (facultatif) : appel direct à l'API Claude depuis le navigateur avec TA clé API.
   La clé reste dans ton navigateur (localStorage) et n'est envoyée qu'à api.anthropic.com.
   Sert à : générer des QCM sur n'importe quel chapitre, corriger une rédaction, classer les exercices d'un sujet d'annales. */
REV.IA = (() => {
  const URL_API = 'https://api.anthropic.com/v1/messages';
  const dispo = () => !!REV.Store.d.reglages.iaKey;

  async function appel({ system, user, schema, maxTokens = 16000 }) {
    const r = REV.Store.d.reglages;
    if (!r.iaKey) throw new Error('Aucune clé API : ajoute-la dans « Mode IA ».');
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
     à renvoyer tels quels dans l'historique de la conversation. */
  async function stream({ system, messages, maxTokens = 16000, onText, signal }) {
    const r = REV.Store.d.reglages;
    if (!r.iaKey) throw new Error('Aucune clé API : ajoute-la dans « Clé IA ».');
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

  async function fiche({ matiere, niveau, chapitre }) {
    return appel({ system: SYS, maxTokens: 6000,
      user: `Rédige une fiche de révision complète mais concise pour : ${matiere}, ${niveau}, chapitre « ${chapitre} ». Structure : définitions et propriétés clés, méthodes types (étapes), erreurs fréquentes, un exemple corrigé, 3 questions d'auto-évaluation avec réponses. Texte simple avec titres en MAJUSCULES et puces « • ».` });
  }

  return { dispo, appel, stream, genererQcm, corriger, corrigerManuscrit, classerSujet, fiche };
})();
