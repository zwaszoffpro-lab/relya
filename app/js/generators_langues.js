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
})();
