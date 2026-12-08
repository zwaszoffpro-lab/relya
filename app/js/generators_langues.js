/* Générateurs de langues : conjugaison française, verbes irréguliers anglais, présent espagnol.
   Réponse tapée ; plusieurs réponses peuvent être acceptées (tableau). */
(() => {
  const { pick } = U;
  const add = (id, nom, niveau, f) => (REV.G[id] = { id, nom, niveau, f });
  const PRON = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
  const TEMPS = ['présent', 'imparfait', 'futur simple', 'passé composé'];
  const REG = {
    parler: 'er', aimer: 'er', chanter: 'er', jouer: 'er', travailler: 'er', regarder: 'er', écouter: 'er', danser: 'er',
    finir: 'ir', choisir: 'ir', réussir: 'ir', grandir: 'ir', réfléchir: 'ir', remplir: 'ir',
  };
  /* verbes irréguliers : présent, radical de l'imparfait, radical du futur, participe passé, auxiliaire */
  const IRR = {
    être: [['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], 'ét', 'ser', 'été', 'avoir'],
    avoir: [['ai', 'as', 'a', 'avons', 'avez', 'ont'], 'av', 'aur', 'eu', 'avoir'],
    aller: [['vais', 'vas', 'va', 'allons', 'allez', 'vont'], 'all', 'ir', 'allé', 'être'],
    faire: [['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], 'fais', 'fer', 'fait', 'avoir'],
    pouvoir: [['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], 'pouv', 'pourr', 'pu', 'avoir'],
    vouloir: [['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], 'voul', 'voudr', 'voulu', 'avoir'],
    venir: [['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], 'ven', 'viendr', 'venu', 'être'],
    prendre: [['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], 'pren', 'prendr', 'pris', 'avoir'],
    dire: [['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], 'dis', 'dir', 'dit', 'avoir'],
    voir: [['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], 'voy', 'verr', 'vu', 'avoir'],
    savoir: [['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], 'sav', 'saur', 'su', 'avoir'],
    devoir: [['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], 'dev', 'devr', 'dû', 'avoir'],
    partir: [['pars', 'pars', 'part', 'partons', 'partez', 'partent'], 'part', 'partir', 'parti', 'être'],
    mettre: [['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], 'mett', 'mettr', 'mis', 'avoir'],
  };
  const IMP = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
  const formes = (v) => {
    if (IRR[v]) { const [pr, ri, rf, pp, aux] = IRR[v]; return { pr, imp: IMP.map((e) => ri + e), fut: FUT.map((e) => rf + e), pp, aux }; }
    const g = REG[v]; const rad = v.slice(0, -2);
    if (g === 'er') return { pr: ['e', 'es', 'e', 'ons', 'ez', 'ent'].map((e) => rad + e), imp: IMP.map((e) => rad + e), fut: FUT.map((e) => v + e), pp: rad + 'é', aux: 'avoir' };
    return { pr: ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((e) => rad + e), imp: IMP.map((e) => rad + 'iss' + e), fut: FUT.map((e) => v + e), pp: rad + 'i', aux: 'avoir' };
  };
  add('conjugaison', 'Conjugaison française', '2nde-1re', () => {
    const v = pick([...Object.keys(IRR), ...Object.keys(REG)]); const p = Math.floor(Math.random() * 6); const t = pick(TEMPS);
    const f = formes(v); let rep, expl;
    if (t === 'présent') { rep = f.pr[p]; expl = IRR[v] ? `« ${v} » est irrégulier au présent : ${f.pr.join(', ')}.` : `Verbe du ${REG[v] === 'er' ? '1er' : '2e'} groupe : radical + ${REG[v] === 'er' ? '-e, -es, -e, -ons, -ez, -ent' : '-is, -is, -it, -issons, -issez, -issent'}.`; }
    else if (t === 'imparfait') { rep = f.imp[p]; expl = 'Imparfait : radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient.'; }
    else if (t === 'futur simple') { rep = f.fut[p]; expl = `Futur : ${IRR[v] ? 'radical irrégulier « ' + IRR[v][2] + '- »' : 'infinitif'} + -ai, -as, -a, -ons, -ez, -ont.`; }
    else {
      const auxF = formes(f.aux).pr[p]; let pp = f.pp;
      if (f.aux === 'être' && p >= 3) pp += 's';
      rep = `${auxF} ${pp}`; expl = `Passé composé : auxiliaire « ${f.aux} » au présent + participe passé « ${f.pp} »${f.aux === 'être' ? ' (accordé avec le sujet ; ici au masculin)' : ''}.`;
    }
    const etre = t === 'passé composé' && f.aux === 'être';
    const acc = [rep];
    if (etre) { const auxF = formes('être').pr[p]; acc.push(`${auxF} ${f.pp}${p >= 3 ? 'es' : 'e'}`); if (p === 4) acc.push(`${auxF} ${f.pp}`, `${auxF} ${f.pp}e`); }
    const genre = etre ? `\nLe sujet est au masculin${p >= 3 ? ' pluriel' : ''} (l'accord au féminin est aussi accepté).` : '';
    return { type: 'texte', q: `Conjugue le verbe « ${v} » au ${t} de l'indicatif, à la personne « ${PRON[p]} ».${genre}\nÉcris seulement la forme verbale (sans le pronom).`, a: acc, sol: `${PRON[p].split(' ')[0]} ${rep}\n${expl}` };
  });

  const EN = [['be', ['was', 'were'], 'been'], ['begin', 'began', 'begun'], ['break', 'broke', 'broken'], ['bring', 'brought', 'brought'], ['buy', 'bought', 'bought'],
    ['catch', 'caught', 'caught'], ['choose', 'chose', 'chosen'], ['come', 'came', 'come'], ['do', 'did', 'done'], ['drink', 'drank', 'drunk'], ['drive', 'drove', 'driven'],
    ['eat', 'ate', 'eaten'], ['fall', 'fell', 'fallen'], ['feel', 'felt', 'felt'], ['find', 'found', 'found'], ['fly', 'flew', 'flown'], ['forget', 'forgot', 'forgotten'],
    ['get', 'got', ['got', 'gotten']], ['give', 'gave', 'given'], ['go', 'went', 'gone'], ['have', 'had', 'had'], ['know', 'knew', 'known'], ['leave', 'left', 'left'],
    ['lose', 'lost', 'lost'], ['make', 'made', 'made'], ['meet', 'met', 'met'], ['pay', 'paid', 'paid'], ['put', 'put', 'put'], ['read', 'read', 'read'], ['run', 'ran', 'run'],
    ['say', 'said', 'said'], ['see', 'saw', 'seen'], ['sell', 'sold', 'sold'], ['send', 'sent', 'sent'], ['sing', 'sang', 'sung'], ['speak', 'spoke', 'spoken'],
    ['take', 'took', 'taken'], ['teach', 'taught', 'taught'], ['tell', 'told', 'told'], ['think', 'thought', 'thought'], ['understand', 'understood', 'understood'],
    ['write', 'wrote', 'written'], ['wear', 'wore', 'worn'], ['win', 'won', 'won'], ['grow', 'grew', 'grown'], ['hold', 'held', 'held'], ['keep', 'kept', 'kept']];
  add('verbes_irr_en', 'Verbes irréguliers anglais', '2nde-Tle', () => {
    const [b, pret, pp] = pick(EN); const quoi = pick(['prétérit', 'participe passé']);
    const a = [].concat(quoi === 'prétérit' ? pret : pp);
    return { type: 'texte', q: `Anglais : donne le ${quoi} de « ${b} ».`, a, sol: `${b} – ${[].concat(pret).join(' / ')} – ${[].concat(pp).join(' / ')}` };
  });

  const ES = { hablar: 'ar', cantar: 'ar', trabajar: 'ar', comer: 'er', beber: 'er', aprender: 'er', vivir: 'ir', escribir: 'ir', abrir: 'ir' };
  const ESI = { ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'], ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'] };
  const PES = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];
  const TERM = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
  add('presente_es', 'Présent espagnol', '2nde-1re', () => {
    const v = pick([...Object.keys(ES), ...Object.keys(ESI)]); const p = Math.floor(Math.random() * 6);
    const rep = ESI[v] ? ESI[v][p] : v.slice(0, -2) + TERM[ES[v]][p];
    return { type: 'texte', q: `Espagnol : conjugue « ${v} » au présent avec « ${PES[p]} ».`, a: [rep, rep.normalize('NFD').replace(/[̀-ͯ]/g, '')], sol: ESI[v] ? `« ${v} » est irrégulier : ${ESI[v].join(', ')}.` : `Verbe en -${ES[v]} : radical « ${v.slice(0, -2)}- » + ${TERM[ES[v]].join(', ')}. Réponse : ${rep}.` };
  });

  /* ---------- Présent italien ---------- */
  const PIT = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
  const TIT = { are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'], ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'], ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'],
    isc: ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'] };
  const ITR = { parlare: 'are', abitare: 'are', lavorare: 'are', cantare: 'are', guardare: 'are', ascoltare: 'are', credere: 'ere', vedere: 'ere',
    scrivere: 'ere', leggere: 'ere', prendere: 'ere', vendere: 'ere', dormire: 'ire', partire: 'ire', aprire: 'ire', sentire: 'ire',
    finire: 'isc', capire: 'isc', preferire: 'isc', pulire: 'isc' };
  const ITI = {
    essere: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], avere: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'],
    andare: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], fare: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'],
    stare: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], venire: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'],
    volere: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], potere: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'],
    dovere: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], dire: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'],
    uscire: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], bere: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'],
  };
  const sansAccent = (x) => x.normalize('NFD').replace(/[̀-ͯ]/g, '');
  add('presente_it', 'Présent italien', '2nde-1re', () => {
    const v = pick([...Object.keys(ITR), ...Object.keys(ITI)]); const p = Math.floor(Math.random() * 6);
    const g = ITR[v]; const rep = ITI[v] ? ITI[v][p] : v.slice(0, -3) + TIT[g][p];
    const expl = ITI[v] ? `« ${v} » est irrégulier : ${ITI[v].join(', ')}.`
      : g === 'isc' ? `Verbe en -ire du type « finire » : on ajoute -isc- sauf avec noi et voi : ${TIT.isc.map((e) => v.slice(0, -3) + e).join(', ')}.`
        : `Verbe en -${g} : radical « ${v.slice(0, -3)}- » + ${TIT[g].join(', ')}.`;
    return { type: 'texte', q: `Italien : conjugue « ${v} » au présent avec « ${PIT[p]} ».\nÉcris seulement la forme verbale.`, a: [...new Set([rep, sansAccent(rep)])], sol: `${PIT[p].split(' ')[0]} ${rep}\n${expl}` };
  });

  /* ---------- Présent allemand ---------- */
  const PDE = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];
  const DEF = ['machen', 'spielen', 'wohnen', 'lernen', 'kaufen', 'hören', 'sagen', 'fragen', 'kochen', 'suchen'];
  const DEI = {
    arbeiten: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'],
    fahren: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'], schlafen: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'],
    sprechen: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'], sehen: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
    lesen: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'], essen: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'],
    geben: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'], nehmen: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'],
    sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], wissen: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
  };
  const ascii = (x) => x.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  add('praesens_de', 'Présent allemand', '2nde-1re', () => {
    const v = pick([...DEF, ...Object.keys(DEI)]); const p = Math.floor(Math.random() * 6);
    const formes = DEI[v] || ['e', 'st', 't', 'en', 't', 'en'].map((e) => v.slice(0, -2) + e);
    const rep = formes[p];
    const expl = DEI[v] ? `« ${v} » : ${formes.join(', ')}.${['fahren', 'schlafen', 'sprechen', 'sehen', 'lesen', 'essen', 'geben', 'nehmen'].includes(v) ? ' Verbe fort : la voyelle change avec du et er/sie/es.' : ''}`
      : `Verbe faible : radical « ${v.slice(0, -2)}- » + e, st, t, en, t, en.`;
    return { type: 'texte', q: `Allemand : conjugue « ${v} » au présent avec « ${PDE[p]} ».\nÉcris seulement la forme verbale.`, a: [...new Set([rep, ascii(rep)])], sol: `${PDE[p].split(' ')[0]} ${rep}\n${expl}` };
  });

  /* ---------- Vocabulaire (QCM) : [français, langue étrangère] ---------- */
  REV.VOCAB = {
    en: [['réussir, accomplir', 'to achieve'], ['en fait', 'actually'], ['finalement, à la longue', 'eventually'], ['la bibliothèque', 'library'],
      ['la librairie', 'bookshop'], ['raisonnable', 'sensible'], ['sensible, émotif', 'sensitive'], ['faire semblant', 'to pretend'],
      ["l'environnement", 'environment'], ['le gouvernement', 'government'], ['le chômage', 'unemployment'], ['la croissance', 'growth'],
      ['les inégalités', 'inequality'], ['le réchauffement climatique', 'global warming'], ['un défi', 'a challenge'], ["s'inquiéter", 'to worry'],
      ['emprunter', 'to borrow'], ['prêter', 'to lend'], ['se souvenir', 'to remember'], ['rappeler (quelque chose à quelqu\'un)', 'to remind'],
      ['le quartier', 'neighbourhood'], ['un voisin', 'a neighbour'], ['un emploi', 'a job'], ['un salaire', 'a salary'],
      ['le permis de conduire', 'driving licence'], ['une compétence', 'a skill'], ['un sondage', 'a survey'], ['la vie privée', 'privacy'],
      ['un réseau social', 'a social network'], ['un écran', 'a screen'], ["la liberté d'expression", 'freedom of speech'], ['les droits civiques', 'civil rights'],
      ["l'esclavage", 'slavery'], ['un réfugié', 'a refugee'], ['une élection', 'an election'], ['la santé', 'health'],
      ['la recherche (scientifique)', 'research'], ['une découverte', 'a discovery'], ['cher, coûteux', 'expensive'], ['bon marché', 'cheap'],
      ['donc, par conséquent', 'therefore'], ['tandis que', 'whereas'], ['bien que', 'although'], ['de plus', 'moreover'], ['cependant', 'however'],
      ['les loisirs', 'leisure'], ['un ordinateur', 'a computer'], ['une entreprise', 'a company'], ['le pouvoir', 'power'], ['la paix', 'peace']],
    es: [['la maison', 'la casa'], ['la famille', 'la familia'], ['le travail', 'el trabajo'], ['la ville', 'la ciudad'], ['le village', 'el pueblo'],
      ['les vacances', 'las vacaciones'], ['la plage', 'la playa'], ["l'école", 'la escuela'], ['un ami', 'un amigo'], ['les parents', 'los padres'],
      ['le frère', 'el hermano'], ['la nourriture, le repas', 'la comida'], ['le petit déjeuner', 'el desayuno'], ["aujourd'hui", 'hoy'], ['demain', 'mañana'],
      ['hier', 'ayer'], ['toujours', 'siempre'], ['jamais', 'nunca'], ['beaucoup', 'mucho'], ['peu', 'poco'], ['vivre', 'vivir'], ['apprendre', 'aprender'],
      ['chercher', 'buscar'], ['trouver', 'encontrar'], ['acheter', 'comprar'], ['vendre', 'vender'], ['attendre, espérer', 'esperar'], ['se lever', 'levantarse'],
      ['le chômage', 'el paro'], ["l'emploi", 'el empleo'], ['le pouvoir', 'el poder'], ['la loi', 'la ley'], ['le citoyen', 'el ciudadano'],
      ['la frontière', 'la frontera'], ["l'émigration", 'la emigración'], ['la mémoire', 'la memoria'], ['la guerre', 'la guerra'], ['la paix', 'la paz'],
      ['la liberté', 'la libertad'], ['le monde', 'el mundo'], ['la terre', 'la tierra'], ['le droit', 'el derecho'], ['un défi', 'un reto'],
      ["l'avenir", 'el futuro'], ['la santé', 'la salud'], ["l'entreprise", 'la empresa'], ['le quartier', 'el barrio'], ['la rue', 'la calle'],
      ['rouge', 'rojo'], ['la fête', 'la fiesta']],
    it: [['la maison', 'la casa'], ['la famille', 'la famiglia'], ['le travail', 'il lavoro'], ['la ville', 'la città'], ["l'école", 'la scuola'],
      ['un ami', 'un amico'], ['les parents (père et mère)', 'i genitori'], ['les proches, la famille élargie', 'i parenti'], ['le frère', 'il fratello'],
      ['la sœur', 'la sorella'], ['la chambre', 'la camera'], ['le beurre', 'il burro'], ['la voiture', 'la macchina'], ['la ferme (exploitation agricole)', 'la fattoria'],
      ['la signature', 'la firma'], ['chaud', 'caldo'], ['froid', 'freddo'], ['monter', 'salire'], ['descendre', 'scendere'], ['arrêter', 'fermare'],
      ['fermer', 'chiudere'], ["aujourd'hui", 'oggi'], ['demain', 'domani'], ['hier', 'ieri'], ['toujours', 'sempre'], ['jamais', 'mai'], ['beaucoup', 'molto'],
      ['peu', 'poco'], ['manger', 'mangiare'], ['boire', 'bere'], ['acheter', 'comprare'], ['chercher', 'cercare'], ['trouver', 'trovare'],
      ['comprendre', 'capire'], ['le petit déjeuner', 'la colazione'], ['le dîner', 'la cena'], ['la gare', 'la stazione'], ['la rue', 'la strada'],
      ['le chômage', 'la disoccupazione'], ['la liberté', 'la libertà'], ['le pouvoir', 'il potere'], ['la guerre', 'la guerra'], ['la paix', 'la pace'],
      ['le monde', 'il mondo'], ["l'avenir", 'il futuro'], ['la santé', 'la salute'], ['la loi', 'la legge'], ["l'entreprise", "l'azienda"],
      ['le pays', 'il paese'], ['la fête', 'la festa']],
    de: [['la maison', 'das Haus'], ['la famille', 'die Familie'], ['le travail', 'die Arbeit'], ['la ville', 'die Stadt'], ["l'école", 'die Schule'],
      ['un ami', 'der Freund'], ['les parents', 'die Eltern'], ['le frère', 'der Bruder'], ['la sœur', 'die Schwester'], ["l'enfant", 'das Kind'],
      ['le livre', 'das Buch'], ['la voiture', 'das Auto'], ['la gare', 'der Bahnhof'], ['la rue', 'die Straße'], ["aujourd'hui", 'heute'], ['demain', 'morgen'],
      ['hier', 'gestern'], ['toujours', 'immer'], ['jamais', 'nie'], ['beaucoup', 'viel'], ['peu', 'wenig'], ['manger', 'essen'], ['boire', 'trinken'],
      ['dormir', 'schlafen'], ['acheter', 'kaufen'], ['chercher', 'suchen'], ['trouver', 'finden'], ['comprendre', 'verstehen'], ['apprendre', 'lernen'],
      ['travailler', 'arbeiten'], ['le petit déjeuner', 'das Frühstück'], ['le pays', 'das Land'], ['le monde', 'die Welt'], ['la liberté', 'die Freiheit'],
      ['la paix', 'der Frieden'], ['la guerre', 'der Krieg'], ['le pouvoir', 'die Macht'], ['la frontière', 'die Grenze'], ['le mur', 'die Mauer'],
      ["l'avenir", 'die Zukunft'], ['la santé', 'die Gesundheit'], ["l'environnement", 'die Umwelt'], ["l'entreprise", 'das Unternehmen'],
      ['le chômage', 'die Arbeitslosigkeit'], ['le citoyen', 'der Bürger'], ['la société', 'die Gesellschaft'], ['le souvenir', 'die Erinnerung'],
      ['grand', 'groß'], ['petit', 'klein'], ['heureux', 'glücklich']],
  };
  const LANGUES = { en: 'anglais', es: 'espagnol', it: 'italien', de: 'allemand' };
  const melange = (t) => { for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
  for (const [code, nomL] of Object.entries(LANGUES)) {
    add('vocab_' + code, 'Vocabulaire ' + nomL, '2nde-Tle', () => {
      const L = REV.VOCAB[code]; const i = Math.floor(Math.random() * L.length); const versL = Math.random() < 0.6;
      const d = versL ? 1 : 0;
      const choix = melange([L[i], ...melange(L.filter((_, k) => k !== i)).slice(0, 3)]).map((e) => e[d]);
      return { type: 'choix', q: versL ? `Comment dit-on « ${L[i][0]} » en ${nomL} ?` : `Que veut dire « ${L[i][1]} » (${nomL}) ?`, choix, bonne: choix.indexOf(L[i][d]),
        sol: `${L[i][1]} = ${L[i][0]}` };
    });
  }
})();
