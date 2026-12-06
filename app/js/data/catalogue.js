/* Catalogue : niveaux, matières, tronc commun, spécialités, domaines du supérieur.
   Les chapitres sont ajoutés par les fichiers de données via REV.chap(matiere, niveau, [...]).
   Format d'un chapitre : { id, t: titre, k: [points clés], g: [générateurs], q: [[question, [choix], indexBonne, explication]] } */
REV.niveaux = [
  { id: '2nde', nom: 'Seconde', cycle: 'Lycée' },
  { id: '1re', nom: 'Première générale', cycle: 'Lycée' },
  { id: 'tle', nom: 'Terminale générale', cycle: 'Lycée' },
  { id: 'cpge', nom: 'Prépa scientifique (CPGE)', cycle: 'Supérieur' },
  { id: 'L1', nom: 'Licence 1', cycle: 'Supérieur' },
  { id: 'L2', nom: 'Licence 2', cycle: 'Supérieur' },
  { id: 'L3', nom: 'Licence 3', cycle: 'Supérieur' },
  { id: 'M1', nom: 'Master 1', cycle: 'Supérieur' },
  { id: 'M2', nom: 'Master 2', cycle: 'Supérieur' },
];

REV.matieres = {
  maths: { nom: 'Mathématiques', ic: '📐', c: '#4b5bdc' },
  mathstc: { nom: 'Mathématiques (tronc commun 1re)', ic: '📏', c: '#5a6be0' },
  mathsexp: { nom: 'Maths expertes (option)', ic: '♾️', c: '#3949c8' },
  mathscomp: { nom: 'Maths complémentaires (option)', ic: '📊', c: '#6a78e6' },
  pc: { nom: 'Physique-Chimie', ic: '⚗️', c: '#0b8fb3' },
  svt: { nom: 'SVT', ic: '🧬', c: '#1d9b63' },
  ses: { nom: 'SES', ic: '💶', c: '#c9741a' },
  hg: { nom: 'Histoire-Géographie', ic: '🌍', c: '#a0522d' },
  hggsp: { nom: 'HGGSP', ic: '🗺️', c: '#8b4a2b' },
  francais: { nom: 'Français', ic: '📖', c: '#b0306a' },
  philo: { nom: 'Philosophie', ic: '🦉', c: '#6c3fb5' },
  hlp: { nom: 'HLP (Humanités, littérature, philo)', ic: '🏛️', c: '#7d4bc2' },
  anglais: { nom: 'Anglais', ic: '🇬🇧', c: '#c0392b' },
  llcer: { nom: 'LLCER Anglais', ic: '🗽', c: '#a93226' },
  espagnol: { nom: 'Espagnol', ic: '🇪🇸', c: '#d35400' },
  nsi: { nom: 'NSI (Informatique)', ic: '💻', c: '#2c3e50' },
  snt: { nom: 'SNT', ic: '🌐', c: '#34495e' },
  si: { nom: 'Sciences de l\'ingénieur', ic: '⚙️', c: '#566573' },
  es: { nom: 'Enseignement scientifique', ic: '🔭', c: '#138d75' },
  emc: { nom: 'EMC', ic: '⚖️', c: '#7f8c8d' },
  grandoral: { nom: 'Grand oral', ic: '🎤', c: '#9b59b6' },
  cpge_maths: { nom: 'Maths (prépa MP/PC/PSI)', ic: '∑', c: '#3442b8' },
  cpge_phys: { nom: 'Physique-chimie (prépa)', ic: '🧲', c: '#0a7894' },
  sup_maths: { nom: 'Mathématiques (université)', ic: '∫', c: '#4b5bdc' },
  sup_phys: { nom: 'Physique (université)', ic: '⚛️', c: '#0b8fb3' },
  sup_info: { nom: 'Informatique', ic: '🖥️', c: '#2c3e50' },
  sup_eco: { nom: 'Économie-Gestion', ic: '📈', c: '#c9741a' },
  sup_droit: { nom: 'Droit', ic: '⚖️', c: '#7b241c' },
  sup_bio: { nom: 'Biologie', ic: '🔬', c: '#1d9b63' },
  sup_methodo: { nom: 'Méthodologie (mémoire, oraux, anglais)', ic: '🧭', c: '#7f8c8d' },
};

/* Pastille de matière (initiales colorées) à la place des emojis */
REV.ABBR = { maths: 'Ma', mathstc: 'Ma', mathsexp: 'Mx', mathscomp: 'Mc', pc: 'PC', svt: 'SVT', ses: 'SES', hg: 'HG', hggsp: 'Gé', francais: 'Fr', philo: 'Ph', hlp: 'Hu', anglais: 'En', llcer: 'Ll', espagnol: 'Es', nsi: 'Inf', snt: 'SNT', si: 'SI', es: 'ES', emc: 'EMC', grandoral: 'GO', cpge_maths: 'Ma', cpge_phys: 'Ph', sup_maths: 'Ma', sup_phys: 'Ph', sup_info: 'Inf', sup_eco: 'Éco', sup_droit: 'Dr', sup_bio: 'Bio', sup_methodo: 'Mé' };
REV.mono = (m) => { const x = REV.matieres[m] || {}; return `<span class="mono" style="--c:${x.c || '#24489C'}">${x.ab || REV.ABBR[m] || (x.nom || m).slice(0, 2)}</span>`; };
/* Tronc commun par niveau */
REV.tronc = {
  '2nde': ['francais', 'maths', 'pc', 'svt', 'hg', 'ses', 'anglais', 'espagnol', 'snt', 'emc'],
  '1re': ['francais', 'hg', 'anglais', 'espagnol', 'es', 'emc'],
  tle: ['philo', 'hg', 'anglais', 'espagnol', 'es', 'emc', 'grandoral'],
  cpge: ['cpge_maths', 'cpge_phys', 'sup_info'],
  L1: ['sup_methodo'], L2: ['sup_methodo'], L3: ['sup_methodo'], M1: ['sup_methodo'], M2: ['sup_methodo'],
};
/* Choix à faire selon le niveau */
REV.choix = {
  '1re': { label: 'Choisis tes 3 spécialités', n: 3, liste: ['maths', 'pc', 'svt', 'ses', 'hggsp', 'hlp', 'llcer', 'nsi', 'si'] },
  tle: { label: 'Choisis tes 2 spécialités (celles gardées en Terminale)', n: 2, liste: ['maths', 'pc', 'svt', 'ses', 'hggsp', 'hlp', 'llcer', 'nsi', 'si'],
    options: { label: 'Options mathématiques (facultatif)', liste: ['mathsexp', 'mathscomp'] } },
  sup: { label: 'Choisis ton ou tes domaines d\'études', n: 0, liste: ['sup_maths', 'sup_phys', 'sup_info', 'sup_eco', 'sup_droit', 'sup_bio'] },
};
REV.estSup = (niv) => ['L1', 'L2', 'L3', 'M1', 'M2'].includes(niv);

/* Données des chapitres : REV.data[matiere][niveau] = [chapitres] */
REV.data = {};
REV.chap = (mat, niv, liste) => {
  REV.data[mat] ||= {};
  (REV.data[mat][niv] ||= []).push(...liste.map((c, i) => ({ ...c, id: c.id || `${mat}.${niv}.${i}` })));
};
/* Notions (glossaire) d'un chapitre : [[terme, définition], …]. S'ajoute au chapitre dont le titre commence pareil,
   sinon crée le chapitre. Les notions servent aux fiches, aux flashcards, à la recherche et à la classe virtuelle. */
REV.notions = (mat, niv, titre, liste, k) => {
  const ch = (REV.data[mat] && REV.data[mat][niv]) || [];
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  let c = ch.find((x) => norm(x.t).startsWith(norm(titre)) || norm(titre).startsWith(norm(x.t)));
  if (!c) { REV.chap(mat, niv, [{ t: titre, k: k || [] }]); c = REV.data[mat][niv][REV.data[mat][niv].length - 1]; }
  (c.n ||= []).push(...liste);
};
/* Matières du profil courant */
REV.matieresDuProfil = (p) => {
  if (!p) return [];
  const niv = p.niveau;
  let l = [...(REV.tronc[niv] || [])];
  if (niv === '1re' || niv === 'tle') {
    l.push(...(p.specialites || []));
    if (niv === '1re' && !(p.specialites || []).includes('maths')) l.push('mathstc');
    if (niv === 'tle') l.push(...(p.options || []));
  }
  if (REV.estSup(niv)) l.push(...(p.domaines || []));
  return [...new Set(l)];
};
/* Chapitres d'une matière pour un niveau (le supérieur peut réviser aussi les bases du niveau inférieur) */
REV.chapitres = (mat, niv) => (REV.data[mat] && REV.data[mat][niv]) || [];
REV.toutesLesCles = () => {
  const out = [];
  for (const m in REV.data) for (const n in REV.data[m]) for (const c of REV.data[m][n]) out.push({ m, n, c });
  return out;
};
REV.trouverChap = (id) => REV.toutesLesCles().find((x) => x.c.id === id);
