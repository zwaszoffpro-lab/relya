/* FILIÈRES ET NIVEAUX : bac technologique, voie professionnelle, CAP, prépas, BTS, BUT, licences, masters,
   études de santé, écoles. Chaque niveau a un « niveau de contenu » (base) : un BTS 1re année révise le contenu
   de L1, un bac pro de Première celui de Première, etc. Chaque filière ajoute ses matières au profil.
   Nouvelles matières : gestion, droit-économie, sanitaire et social, PSE, design, hôtellerie-restauration, agronomie. */
(() => {
  /* ---------- niveaux ---------- */
  REV.niveaux = [
    { id: '2nde', nom: 'Seconde', cycle: 'Lycée général et technologique' },
    { id: '1re', nom: 'Première générale', cycle: 'Lycée général et technologique' },
    { id: 'tle', nom: 'Terminale générale', cycle: 'Lycée général et technologique' },
    { id: '1re_t', nom: 'Première technologique', cycle: 'Lycée général et technologique', base: '1re', fil: 'techno' },
    { id: 'tle_t', nom: 'Terminale technologique', cycle: 'Lycée général et technologique', base: 'tle', fil: 'techno' },
    { id: 'cap', nom: 'CAP (1re ou 2e année)', cycle: 'Voie professionnelle', base: '2nde', fil: 'cap' },
    { id: 'bp2', nom: 'Seconde professionnelle', cycle: 'Voie professionnelle', base: '2nde', fil: 'familles' },
    { id: 'bp1', nom: 'Première professionnelle', cycle: 'Voie professionnelle', base: '1re', fil: 'bacpro' },
    { id: 'bpt', nom: 'Terminale professionnelle', cycle: 'Voie professionnelle', base: 'tle', fil: 'bacpro' },
    { id: 'cpge', nom: 'Prépa (CPGE) 1re année', cycle: 'Classes préparatoires', fil: 'cpge' },
    { id: 'cpge2', nom: 'Prépa (CPGE) 2e année', cycle: 'Classes préparatoires', base: 'cpge', fil: 'cpge' },
    { id: 'bts1', nom: 'BTS 1re année', cycle: 'BTS', base: 'L1', fil: 'bts' },
    { id: 'bts2', nom: 'BTS 2e année', cycle: 'BTS', base: 'L2', fil: 'bts' },
    { id: 'but1', nom: 'BUT 1re année', cycle: 'BUT (IUT)', base: 'L1', fil: 'but' },
    { id: 'but2', nom: 'BUT 2e année', cycle: 'BUT (IUT)', base: 'L2', fil: 'but' },
    { id: 'but3', nom: 'BUT 3e année', cycle: 'BUT (IUT)', base: 'L3', fil: 'but' },
    { id: 'L1', nom: 'Licence 1', cycle: 'Université', fil: 'licence' },
    { id: 'L2', nom: 'Licence 2', cycle: 'Université', fil: 'licence' },
    { id: 'L3', nom: 'Licence 3', cycle: 'Université', fil: 'licence' },
    { id: 'lpro', nom: 'Licence professionnelle', cycle: 'Université', base: 'L3', fil: 'licence' },
    { id: 'M1', nom: 'Master 1', cycle: 'Université', fil: 'master' },
    { id: 'M2', nom: 'Master 2', cycle: 'Université', fil: 'master' },
    { id: 'sante1', nom: 'PASS / LAS (1re année)', cycle: 'Études de santé', base: 'L1', fil: 'sante' },
    { id: 'sante2', nom: 'Santé et paramédical (années suivantes)', cycle: 'Études de santé', base: 'L2', fil: 'sante' },
    { id: 'ecole1', nom: 'École post-bac (années 1 à 3)', cycle: 'Écoles', base: 'L2', fil: 'ecole' },
    { id: 'ecole2', nom: 'École (années 4 et 5, grade master)', cycle: 'Écoles', base: 'M1', fil: 'ecole' },
  ];
  REV.ORDRE_NIV = ['2nde', '1re', 'tle', 'cpge', 'L1', 'L2', 'L3', 'M1', 'M2'];
  REV.niv = (id) => REV.niveaux.find((n) => n.id === id) || null;
  REV.base = (id) => { const n = REV.niv(id); return (n && n.base) || id; };
  REV.estSup = (id) => ['L1', 'L2', 'L3', 'M1', 'M2'].includes(id);
  REV.avecLvb = (id) => ['2nde', '1re', 'tle', '1re_t', 'tle_t'].includes(id);

  /* chapitres d'une matière : niveau demandé, sinon son niveau de contenu, sinon le plus proche en dessous */
  REV.chapitres = (mat, niv) => {
    const D = REV.data[mat]; if (!D) return [];
    if (D[niv]) return D[niv];
    const b = REV.base(niv); if (D[b]) return D[b];
    const i = REV.ORDRE_NIV.indexOf(b);
    for (let k = i; k >= 0; k--) if (D[REV.ORDRE_NIV[k]]) return D[REV.ORDRE_NIV[k]];
    for (const n of REV.ORDRE_NIV) if (D[n]) return D[n];
    return [];
  };

  /* ---------- nouvelles matières ---------- */
  Object.assign(REV.matieres, {
    gestion: { nom: 'Management, gestion et commerce', ab: 'Ge', c: '#b5651d' },
    droiteco: { nom: 'Droit et économie', ab: 'DE', c: '#7b241c' },
    sante_soc: { nom: 'Sanitaire et social', ab: 'SS', c: '#b03a5b' },
    pse: { nom: 'Prévention santé environnement', ab: 'PSE', c: '#2e7d6b' },
    design: { nom: 'Design et arts appliqués', ab: 'Dn', c: '#9b3f8f' },
    hotellerie: { nom: 'Hôtellerie-restauration', ab: 'HR', c: '#a0522d' },
    agro: { nom: 'Agronomie et environnement', ab: 'Ag', c: '#3d7a2a' },
  });

  /* ---------- tronc commun des nouveaux niveaux ---------- */
  Object.assign(REV.tronc, {
    '1re_t': ['francais', 'hg', 'mathstc', 'anglais', 'espagnol', 'emc'],
    tle_t: ['philo', 'hg', 'mathstc', 'anglais', 'espagnol', 'emc'],
    cap: ['francais', 'maths', 'hg', 'anglais', 'pse', 'emc'],
    bp2: ['francais', 'maths', 'hg', 'anglais', 'pse', 'emc'],
    bp1: ['francais', 'maths', 'hg', 'anglais', 'pse', 'emc'],
    bpt: ['francais', 'maths', 'hg', 'anglais', 'pse', 'emc'],
    cpge2: ['sup_methodo'],
    bts1: ['francais', 'anglais', 'sup_methodo'], bts2: ['francais', 'anglais', 'sup_methodo'],
    but1: ['anglais', 'sup_methodo'], but2: ['anglais', 'sup_methodo'], but3: ['anglais', 'sup_methodo'],
    lpro: ['sup_methodo'],
    sante1: ['sup_methodo'], sante2: ['sup_methodo'],
    ecole1: ['anglais', 'sup_methodo'], ecole2: ['anglais', 'sup_methodo'],
  });
  REV.tronc.cpge = ['sup_methodo'];

  /* ---------- filières ---------- */
  const F = (id, nom, mats, groupe) => ({ id, nom, mats, groupe });
  const TER = ['gestion', 'droiteco'], IND = ['si', 'pc'], SAN = ['sante_soc', 'svt'];
  REV.filieres = {
    techno: { label: 'Ta série de bac technologique', liste: [
      F('stmg', 'STMG — Sciences et technologies du management et de la gestion', ['gestion', 'droiteco']),
      F('sti2d', 'STI2D — Sciences et technologies de l\'industrie et du développement durable', ['si', 'pc', 'maths']),
      F('stl', 'STL — Sciences et technologies de laboratoire', ['pc', 'svt', 'maths']),
      F('st2s', 'ST2S — Sciences et technologies de la santé et du social', ['sante_soc', 'svt', 'pc']),
      F('std2a', 'STD2A — Sciences et technologies du design et des arts appliqués', ['design', 'arts', 'pc']),
      F('sthr', 'STHR — Sciences et technologies de l\'hôtellerie et de la restauration', ['hotellerie', 'gestion']),
      F('stav', 'STAV — Sciences et technologies de l\'agronomie et du vivant', ['agro', 'svt', 'pc']),
      F('s2tmd', 'S2TMD — Sciences et techniques du théâtre, de la musique et de la danse', ['musique', 'arts', 'droiteco']),
    ] },
    familles: { label: 'Ta famille de métiers (Seconde pro)', liste: [
      F('f_relation', 'Métiers de la relation client', TER),
      F('f_gatl', 'Métiers de la gestion administrative, du transport et de la logistique', TER),
      F('f_btp', 'Métiers de la construction durable, du bâtiment et des travaux publics', IND),
      F('f_etudes_bat', 'Métiers des études et de la modélisation numérique du bâtiment', IND),
      F('f_meca', 'Métiers de la réalisation d\'ensembles mécaniques et industriels', IND),
      F('f_tne', 'Métiers des transitions numérique et énergétique', [...IND, 'nsi']),
      F('f_maint', 'Métiers de la maintenance des matériels et des véhicules', IND),
      F('f_pilotage', 'Métiers du pilotage et de la maintenance d\'installations automatisées', IND),
      F('f_alim', 'Métiers de l\'alimentation', ['hotellerie', 'svt']),
      F('f_hr', 'Métiers de l\'hôtellerie-restauration', ['hotellerie', 'gestion']),
      F('f_beaute', 'Métiers de la beauté et du bien-être', ['sante_soc', 'gestion']),
      F('f_graph', 'Métiers des industries graphiques et de la communication', ['design', 'gestion']),
      F('f_aero', 'Métiers de l\'aéronautique', IND),
      F('f_bois', 'Métiers de l\'agencement, de la menuiserie et de l\'ameublement', [...IND, 'design']),
      F('f_mer', 'Métiers de la mer', IND),
      F('f_autre', 'Autre spécialité (seconde non regroupée en famille)', TER),
    ] },
    bacpro: { label: 'Ta spécialité de bac professionnel', liste: [
      F('mcv', 'Métiers du commerce et de la vente', TER, 'Commerce, gestion, logistique'),
      F('accueil', 'Métiers de l\'accueil', TER, 'Commerce, gestion, logistique'),
      F('agora', 'AGOrA — Assistance à la gestion des organisations et de leurs activités', TER, 'Commerce, gestion, logistique'),
      F('logistique', 'Logistique', TER, 'Commerce, gestion, logistique'),
      F('otm', 'Organisation de transport de marchandises', TER, 'Commerce, gestion, logistique'),
      F('securite', 'Métiers de la sécurité', ['droiteco', 'pse'], 'Commerce, gestion, logistique'),
      F('assp', 'ASSP — Accompagnement, soins et services à la personne', SAN, 'Santé, social, beauté'),
      F('aepa', 'AEPA — Animation, enfance et personnes âgées', SAN, 'Santé, social, beauté'),
      F('esthetique', 'Esthétique cosmétique parfumerie', ['sante_soc', 'gestion'], 'Santé, social, beauté'),
      F('coiffure', 'Métiers de la coiffure', ['sante_soc', 'gestion'], 'Santé, social, beauté'),
      F('optique', 'Optique lunetterie', ['pc', 'gestion'], 'Santé, social, beauté'),
      F('melec', 'MELEC — Métiers de l\'électricité et de ses environnements connectés', IND, 'Industrie, énergie, numérique'),
      F('ciel', 'CIEL — Cybersécurité, informatique et réseaux, électronique', [...IND, 'nsi'], 'Industrie, énergie, numérique'),
      F('mspc', 'Maintenance des systèmes de production connectés', IND, 'Industrie, énergie, numérique'),
      F('usinage', 'Technicien en réalisation de produits mécaniques (usinage)', IND, 'Industrie, énergie, numérique'),
      F('chaudronnerie', 'Technicien en chaudronnerie industrielle', IND, 'Industrie, énergie, numérique'),
      F('froid', 'Technicien du froid et du conditionnement d\'air', IND, 'Industrie, énergie, numérique'),
      F('icca', 'Installateur en chauffage, climatisation et énergies renouvelables', IND, 'Industrie, énergie, numérique'),
      F('aeronautique', 'Aéronautique', IND, 'Industrie, énergie, numérique'),
      F('mv', 'Maintenance des véhicules', IND, 'Industrie, énergie, numérique'),
      F('mmec', 'Maintenance des matériels (agricoles, travaux publics, espaces verts)', IND, 'Industrie, énergie, numérique'),
      F('pilotage', 'Pilote de ligne de production', IND, 'Industrie, énergie, numérique'),
      F('teb', 'Technicien d\'études du bâtiment', IND, 'Bâtiment et travaux publics'),
      F('gros_oeuvre', 'Technicien du bâtiment : organisation et réalisation du gros œuvre', IND, 'Bâtiment et travaux publics'),
      F('tp', 'Travaux publics', IND, 'Bâtiment et travaux publics'),
      F('afb', 'Aménagement et finition du bâtiment', IND, 'Bâtiment et travaux publics'),
      F('menuisier', 'Technicien menuisier agenceur', [...IND, 'design'], 'Bâtiment et travaux publics'),
      F('menuiserie_alu', 'Menuiserie aluminium-verre', IND, 'Bâtiment et travaux publics'),
      F('cuisine', 'Cuisine', ['hotellerie', 'gestion'], 'Hôtellerie, restauration, alimentation'),
      F('csr', 'Commercialisation et services en restauration', ['hotellerie', 'gestion'], 'Hôtellerie, restauration, alimentation'),
      F('boulanger', 'Boulanger-pâtissier', ['hotellerie', 'gestion'], 'Hôtellerie, restauration, alimentation'),
      F('boucher', 'Boucher charcutier traiteur', ['hotellerie', 'gestion'], 'Hôtellerie, restauration, alimentation'),
      F('rppi', 'Réalisation de produits imprimés et plurimédia', ['design', 'gestion'], 'Arts, communication, mode'),
      F('photo', 'Photographie', ['design', 'pc'], 'Arts, communication, mode'),
      F('mode', 'Métiers de la mode — vêtements', ['design', 'gestion'], 'Arts, communication, mode'),
      F('ama', 'Artisanat et métiers d\'art', ['design', 'arts'], 'Arts, communication, mode'),
      F('cgea', 'CGEA — Conduite et gestion de l\'entreprise agricole', ['agro', 'gestion'], 'Agriculture, nature, animaux'),
      F('sapat', 'SAPAT — Services aux personnes et animation dans les territoires', SAN, 'Agriculture, nature, animaux'),
      F('amenagements', 'Aménagements paysagers', ['agro', 'svt'], 'Agriculture, nature, animaux'),
      F('gmnf', 'Gestion des milieux naturels et de la faune', ['agro', 'svt'], 'Agriculture, nature, animaux'),
      F('tcva', 'Technicien conseil vente en animalerie', ['agro', 'gestion'], 'Agriculture, nature, animaux'),
    ] },
    cap: { label: 'Ton CAP', liste: [
      F('cap_cuisine', 'CAP Cuisine', ['hotellerie']), F('cap_patissier', 'CAP Pâtissier', ['hotellerie']), F('cap_boulanger', 'CAP Boulanger', ['hotellerie']),
      F('cap_boucher', 'CAP Boucher', ['hotellerie']), F('cap_psr', 'CAP Production et service en restaurations', ['hotellerie']), F('cap_cs_hcr', 'CAP Commercialisation et services en hôtel-café-restaurant', ['hotellerie', 'gestion']),
      F('cap_epc', 'CAP Équipier polyvalent du commerce', ['gestion']), F('cap_logistique', 'CAP Opérateur/opératrice logistique', ['gestion']), F('cap_fleuriste', 'CAP Fleuriste', ['gestion', 'agro']),
      F('cap_aepe', 'CAP Accompagnant éducatif petite enfance', ['sante_soc']), F('cap_coiffure', 'CAP Métiers de la coiffure', ['sante_soc', 'gestion']), F('cap_esthetique', 'CAP Esthétique cosmétique parfumerie', ['sante_soc', 'gestion']),
      F('cap_securite', 'CAP Agent de sécurité', ['droiteco']), F('cap_electricien', 'CAP Électricien', IND), F('cap_mv', 'CAP Maintenance des véhicules', IND),
      F('cap_macon', 'CAP Maçon', IND), F('cap_plombier', 'CAP Monteur en installations sanitaires', IND), F('cap_thermique', 'CAP Monteur en installations thermiques', IND),
      F('cap_menuisier', 'CAP Menuisier fabricant', IND), F('cap_peintre', 'CAP Peintre applicateur de revêtements', IND), F('cap_carreleur', 'CAP Carreleur mosaïste', IND),
      F('cap_couvreur', 'CAP Couvreur', IND), F('cap_ebeniste', 'CAP Ébéniste', ['si', 'design']), F('cap_jardinier', 'CAP agricole Jardinier paysagiste', ['agro']),
      F('cap_autre', 'Autre CAP', ['gestion']),
    ] },
    cpge: { label: 'Ta filière de prépa', liste: [
      F('mpsi', 'MPSI / MP — maths, physique', ['cpge_maths', 'cpge_phys', 'sup_info'], 'Scientifiques'),
      F('mp2i', 'MP2I / MPI — maths, physique, informatique', ['cpge_maths', 'cpge_phys', 'sup_info'], 'Scientifiques'),
      F('pcsi', 'PCSI / PC — physique, chimie', ['cpge_maths', 'cpge_phys'], 'Scientifiques'),
      F('psi', 'PCSI / PSI — physique, sciences de l\'ingénieur', ['cpge_maths', 'cpge_phys', 'si'], 'Scientifiques'),
      F('ptsi', 'PTSI / PT — physique, technologie', ['cpge_maths', 'cpge_phys', 'si'], 'Scientifiques'),
      F('tsi', 'TSI — technologie et sciences industrielles (après bac STI2D/STL)', ['cpge_maths', 'cpge_phys', 'si'], 'Scientifiques'),
      F('bcpst', 'BCPST — biologie, chimie, physique, sciences de la Terre', ['cpge_maths', 'cpge_phys', 'sup_bio'], 'Scientifiques'),
      F('tb', 'TB — technologie et biologie (après bac STL)', ['cpge_maths', 'cpge_phys', 'sup_bio'], 'Scientifiques'),
      F('ats', 'ATS — prépa adaptation technicien supérieur (après BTS/BUT)', ['cpge_maths', 'cpge_phys', 'si'], 'Scientifiques'),
      F('ecg', 'ECG — économique et commerciale générale', ['sup_maths', 'sup_eco', 'philo', 'hggsp'], 'Économiques et commerciales'),
      F('ect', 'ECT — économique et commerciale technologique (après STMG)', ['sup_eco', 'gestion', 'droiteco', 'mathstc'], 'Économiques et commerciales'),
      F('d1', 'D1 — droit, économie (ENS Rennes)', ['sup_droit', 'sup_eco'], 'Économiques et commerciales'),
      F('d2', 'D2 — économie, gestion (ENS Paris-Saclay)', ['sup_eco', 'sup_maths', 'gestion'], 'Économiques et commerciales'),
      F('al', 'Lettres A/L — hypokhâgne, khâgne', ['philo', 'francais', 'hg', 'sup_lettres'], 'Littéraires'),
      F('bl', 'Lettres et sciences sociales B/L', ['philo', 'francais', 'ses', 'sup_maths'], 'Littéraires'),
      F('chartes', 'Chartes', ['hg', 'latin', 'francais'], 'Littéraires'),
      F('saint_cyr', 'Prépa Saint-Cyr (lettres)', ['hg', 'philo', 'anglais'], 'Littéraires'),
    ] },
    bts: { label: 'Ton BTS', liste: [
      F('bts_mco', 'MCO — Management commercial opérationnel', TER, 'Commerce et gestion'),
      F('bts_ndrc', 'NDRC — Négociation et digitalisation de la relation client', TER, 'Commerce et gestion'),
      F('bts_gpme', 'GPME — Gestion de la PME', TER, 'Commerce et gestion'),
      F('bts_sam', 'SAM — Support à l\'action managériale', TER, 'Commerce et gestion'),
      F('bts_cg', 'CG — Comptabilité et gestion', TER, 'Commerce et gestion'),
      F('bts_ci', 'Commerce international', [...TER, 'espagnol'], 'Commerce et gestion'),
      F('bts_ccst', 'CCST — Conseil et commercialisation de solutions techniques', [...TER, 'si'], 'Commerce et gestion'),
      F('bts_com', 'Communication', ['gestion', 'design'], 'Commerce et gestion'),
      F('bts_tourisme', 'Tourisme', [...TER, 'espagnol'], 'Commerce et gestion'),
      F('bts_gtla', 'GTLA — Gestion des transports et logistique associée', TER, 'Commerce et gestion'),
      F('bts_mos', 'MOS — Management opérationnel de la sécurité', ['droiteco', 'gestion'], 'Commerce et gestion'),
      F('bts_banque', 'Banque — conseiller de clientèle (particuliers)', [...TER, 'sup_eco'], 'Banque, assurance, immobilier, droit'),
      F('bts_assurance', 'Assurance', [...TER, 'sup_droit'], 'Banque, assurance, immobilier, droit'),
      F('bts_immo', 'Professions immobilières', [...TER, 'sup_droit'], 'Banque, assurance, immobilier, droit'),
      F('bts_cjn', 'Collaborateur juriste notarial', ['droiteco', 'sup_droit'], 'Banque, assurance, immobilier, droit'),
      F('bts_sio', 'SIO — Services informatiques aux organisations (SISR ou SLAM)', ['sup_info', 'gestion', 'droiteco'], 'Informatique, électronique, numérique'),
      F('bts_ciel', 'CIEL — Cybersécurité, informatique et réseaux, électronique', ['sup_info', 'si', 'sup_phys'], 'Informatique, électronique, numérique'),
      F('bts_photonique', 'Systèmes photoniques', ['sup_phys', 'si'], 'Informatique, électronique, numérique'),
      F('bts_audiovisuel', 'Métiers de l\'audiovisuel', ['design', 'sup_phys'], 'Informatique, électronique, numérique'),
      F('bts_photo', 'Photographie', ['design', 'sup_phys'], 'Informatique, électronique, numérique'),
      F('bts_electrotech', 'Électrotechnique', ['si', 'sup_phys', 'sup_maths'], 'Industrie et énergie'),
      F('bts_crsa', 'CRSA — Conception et réalisation de systèmes automatiques', ['si', 'sup_phys', 'sup_maths'], 'Industrie et énergie'),
      F('bts_cpi', 'CPI — Conception des produits industriels', ['si', 'sup_phys', 'sup_maths'], 'Industrie et énergie'),
      F('bts_cprp', 'CPRP — Conception des processus de réalisation de produits', ['si', 'sup_maths'], 'Industrie et énergie'),
      F('bts_cim', 'Conception et industrialisation en microtechniques', ['si', 'sup_maths'], 'Industrie et énergie'),
      F('bts_crci', 'Conception et réalisation en chaudronnerie industrielle', ['si', 'sup_maths'], 'Industrie et énergie'),
      F('bts_ms', 'MS — Maintenance des systèmes (production, énergétiques et fluidiques, éoliens)', ['si', 'sup_phys'], 'Industrie et énergie'),
      F('bts_mv', 'Maintenance des véhicules', ['si', 'sup_phys'], 'Industrie et énergie'),
      F('bts_mmcm', 'Maintenance des matériels de construction et de manutention', ['si', 'sup_phys'], 'Industrie et énergie'),
      F('bts_aero', 'Aéronautique', ['si', 'sup_phys', 'sup_maths'], 'Industrie et énergie'),
      F('bts_mci', 'Moteurs à combustion interne', ['si', 'sup_phys'], 'Industrie et énergie'),
      F('bts_fed', 'FED — Fluides, énergies, domotique', ['si', 'sup_phys'], 'Industrie et énergie'),
      F('bts_pilotage', 'Pilotage de procédés', ['si', 'pc'], 'Industrie et énergie'),
      F('bts_europlastics', 'Europlastics et composites', ['si', 'pc'], 'Industrie et énergie'),
      F('bts_materiaux', 'Traitement des matériaux', ['si', 'pc'], 'Industrie et énergie'),
      F('bts_nucleaire', 'Environnement nucléaire', ['sup_phys', 'si'], 'Industrie et énergie'),
      F('bts_batiment', 'Bâtiment', ['si', 'sup_maths'], 'Bâtiment et travaux publics'),
      F('bts_tp', 'Travaux publics', ['si', 'sup_maths'], 'Bâtiment et travaux publics'),
      F('bts_mec', 'Management économique de la construction', ['si', 'gestion'], 'Bâtiment et travaux publics'),
      F('bts_geometre', 'Géomètre topographe et modélisation numérique', ['si', 'sup_maths'], 'Bâtiment et travaux publics'),
      F('bts_enveloppe', 'Enveloppe des bâtiments : conception et réalisation', ['si', 'sup_phys'], 'Bâtiment et travaux publics'),
      F('bts_scbh', 'Systèmes constructifs bois et habitat', ['si', 'design'], 'Bâtiment et travaux publics'),
      F('bts_era', 'Étude et réalisation d\'agencement', ['si', 'design'], 'Bâtiment et travaux publics'),
      F('bts_abm', 'Analyses de biologie médicale', ['sup_bio', 'pc'], 'Santé, social, biologie, chimie'),
      F('bts_bioanalyses', 'Bioanalyses et contrôles', ['sup_bio', 'pc'], 'Santé, social, biologie, chimie'),
      F('bts_biotech', 'Biotechnologies en recherche et en production', ['sup_bio', 'pc'], 'Santé, social, biologie, chimie'),
      F('bts_bioqualite', 'Bioqualité', ['sup_bio', 'pc', 'hotellerie'], 'Santé, social, biologie, chimie'),
      F('bts_chimie', 'Métiers de la chimie', ['pc', 'sup_phys'], 'Santé, social, biologie, chimie'),
      F('bts_dietetique', 'Diététique et nutrition', ['sante_soc', 'sup_bio'], 'Santé, social, biologie, chimie'),
      F('bts_opticien', 'Opticien-lunetier', ['sup_phys', 'gestion'], 'Santé, social, biologie, chimie'),
      F('bts_prothesiste', 'Prothésiste dentaire', ['sante_soc', 'si'], 'Santé, social, biologie, chimie'),
      F('bts_sp3s', 'SP3S — Services et prestations des secteurs sanitaire et social', ['sante_soc', 'droiteco'], 'Santé, social, biologie, chimie'),
      F('bts_esf', 'ESF — Économie sociale familiale', ['sante_soc', 'gestion'], 'Santé, social, biologie, chimie'),
      F('bts_mecp', 'Métiers de l\'esthétique-cosmétique-parfumerie', ['sante_soc', 'gestion'], 'Santé, social, biologie, chimie'),
      F('bts_coiffure', 'Métiers de la coiffure', ['sante_soc', 'gestion'], 'Santé, social, biologie, chimie'),
      F('bts_eau', 'Métiers de l\'eau', ['pc', 'agro'], 'Environnement, agriculture'),
      F('bts_mse', 'Métiers des services à l\'environnement', ['agro', 'gestion'], 'Environnement, agriculture'),
      F('btsa_acse', 'BTSA ACSE — Analyse, conduite et stratégie de l\'entreprise agricole', ['agro', 'gestion'], 'Environnement, agriculture'),
      F('btsa_acd', 'BTSA Agronomie et cultures durables', ['agro', 'sup_bio'], 'Environnement, agriculture'),
      F('btsa_pa', 'BTSA Productions animales', ['agro', 'sup_bio'], 'Environnement, agriculture'),
      F('btsa_ph', 'BTSA Production horticole', ['agro', 'sup_bio'], 'Environnement, agriculture'),
      F('btsa_ap', 'BTSA Aménagements paysagers', ['agro', 'design'], 'Environnement, agriculture'),
      F('btsa_viti', 'BTSA Viticulture-œnologie', ['agro', 'pc'], 'Environnement, agriculture'),
      F('btsa_gpn', 'BTSA Gestion et protection de la nature', ['agro', 'sup_bio'], 'Environnement, agriculture'),
      F('btsa_gf', 'BTSA Gestion forestière', ['agro', 'sup_bio'], 'Environnement, agriculture'),
      F('btsa_gemeau', 'BTSA Gestion et maîtrise de l\'eau', ['agro', 'pc'], 'Environnement, agriculture'),
      F('btsa_sta', 'BTSA Sciences et technologies des aliments', ['agro', 'hotellerie', 'sup_bio'], 'Environnement, agriculture'),
      F('btsa_anabiotec', 'BTSA Bioanalyses en laboratoire', ['sup_bio', 'pc'], 'Environnement, agriculture'),
      F('btsa_tc', 'BTSA Technico-commercial', ['agro', 'gestion'], 'Environnement, agriculture'),
      F('btsa_datr', 'BTSA Développement, animation des territoires ruraux', ['agro', 'gestion'], 'Environnement, agriculture'),
      F('btsa_aqua', 'BTSA Aquaculture', ['agro', 'sup_bio'], 'Environnement, agriculture'),
      F('bts_mhr', 'MHR — Management en hôtellerie-restauration', ['hotellerie', 'gestion'], 'Hôtellerie, mode, arts'),
      F('bts_mode', 'Métiers de la mode — vêtements', ['design', 'gestion'], 'Hôtellerie, mode, arts'),
      F('bts_mode_chaussure', 'Métiers de la mode — chaussure et maroquinerie', ['design', 'gestion'], 'Hôtellerie, mode, arts'),
      F('bts_textile', 'Innovation textile', ['design', 'pc'], 'Hôtellerie, mode, arts'),
      F('bts_erpc', 'Études de réalisation d\'un projet de communication', ['design', 'gestion'], 'Hôtellerie, mode, arts'),
      F('bts_edition', 'Édition', ['design', 'sup_lettres'], 'Hôtellerie, mode, arts'),
      F('bts_autre', 'Autre BTS', TER, 'Hôtellerie, mode, arts'),
    ] },
    but: { label: 'Ta spécialité de BUT', liste: [
      F('but_cj', 'Carrières juridiques', ['sup_droit', 'droiteco']),
      F('but_cs', 'Carrières sociales', ['sante_soc', 'sup_psycho']),
      F('but_chimie', 'Chimie', ['pc', 'sup_phys', 'sup_maths']),
      F('but_gb', 'Génie biologique', ['sup_bio', 'pc']),
      F('but_gcgp', 'Génie chimique, génie des procédés', ['pc', 'sup_phys', 'sup_maths']),
      F('but_gccd', 'Génie civil — construction durable', ['si', 'sup_maths', 'sup_phys']),
      F('but_geii', 'Génie électrique et informatique industrielle (GEII)', ['si', 'sup_phys', 'sup_info', 'sup_maths']),
      F('but_gim', 'Génie industriel et maintenance (GIM)', ['si', 'sup_phys']),
      F('but_gmp', 'Génie mécanique et productique (GMP)', ['si', 'sup_maths', 'sup_phys']),
      F('but_gaco', 'Gestion administrative et commerciale des organisations (GACO)', ['gestion', 'droiteco']),
      F('but_gea', 'Gestion des entreprises et des administrations (GEA)', ['gestion', 'droiteco', 'sup_eco']),
      F('but_glt', 'Gestion logistique et transport (GLT)', ['gestion', 'droiteco']),
      F('but_hse', 'Hygiène, sécurité, environnement (HSE)', ['pse', 'pc', 'droiteco']),
      F('but_info', 'Informatique', ['sup_info', 'sup_maths']),
      F('but_infocom', 'Information-communication', ['gestion', 'sup_lettres', 'design']),
      F('but_mp', 'Mesures physiques', ['sup_phys', 'pc', 'sup_maths']),
      F('but_mmi', 'Métiers du multimédia et de l\'internet (MMI)', ['sup_info', 'design', 'gestion']),
      F('but_mt2e', 'Métiers de la transition et de l\'efficacité énergétiques (MT2E)', ['sup_phys', 'si']),
      F('but_pec', 'Packaging, emballage et conditionnement', ['si', 'design', 'pc']),
      F('but_qlio', 'Qualité, logistique industrielle et organisation (QLIO)', ['gestion', 'si', 'sup_maths']),
      F('but_rt', 'Réseaux et télécommunications (R&T)', ['sup_info', 'sup_phys']),
      F('but_sgm', 'Science et génie des matériaux', ['pc', 'sup_phys']),
      F('but_sd', 'Science des données', ['sup_maths', 'sup_info', 'sup_eco']),
      F('but_tc', 'Techniques de commercialisation (TC)', ['gestion', 'droiteco', 'sup_eco']),
    ] },
    licence: { label: 'Ta mention de licence (ou ton domaine)', liste: [
      F('l_maths', 'Mathématiques', ['sup_maths', 'sup_info'], 'Sciences, technologies'),
      F('l_info', 'Informatique', ['sup_info', 'sup_maths'], 'Sciences, technologies'),
      F('l_miashs', 'MIASHS — maths et informatique appliquées aux sciences humaines', ['sup_maths', 'sup_info', 'sup_eco'], 'Sciences, technologies'),
      F('l_physique', 'Physique', ['sup_phys', 'sup_maths'], 'Sciences, technologies'),
      F('l_chimie', 'Chimie', ['sup_phys', 'pc', 'sup_maths'], 'Sciences, technologies'),
      F('l_pc', 'Physique, chimie', ['sup_phys', 'pc', 'sup_maths'], 'Sciences, technologies'),
      F('l_spi', 'Sciences pour l\'ingénieur', ['sup_phys', 'si', 'sup_maths'], 'Sciences, technologies'),
      F('l_meca', 'Mécanique', ['sup_phys', 'sup_maths', 'si'], 'Sciences, technologies'),
      F('l_eeea', 'Électronique, énergie électrique, automatique', ['sup_phys', 'si', 'sup_maths'], 'Sciences, technologies'),
      F('l_sv', 'Sciences de la vie', ['sup_bio', 'pc'], 'Sciences, technologies'),
      F('l_st', 'Sciences de la Terre', ['sup_bio', 'sup_phys'], 'Sciences, technologies'),
      F('l_svt', 'Sciences de la vie et de la Terre', ['sup_bio', 'sup_phys'], 'Sciences, technologies'),
      F('l_staps', 'STAPS', ['sup_staps', 'sup_bio'], 'Sciences, technologies'),
      F('l_las', 'Licence accès santé (LAS)', ['sup_sante', 'sup_bio'], 'Sciences, technologies'),
      F('l_droit', 'Droit', ['sup_droit'], 'Droit, économie, gestion'),
      F('l_eco', 'Économie', ['sup_eco', 'sup_maths'], 'Droit, économie, gestion'),
      F('l_ecogestion', 'Économie et gestion', ['sup_eco', 'gestion'], 'Droit, économie, gestion'),
      F('l_gestion', 'Gestion', ['gestion', 'sup_eco', 'sup_droit'], 'Droit, économie, gestion'),
      F('l_aes', 'AES — Administration économique et sociale', ['sup_eco', 'sup_droit', 'gestion'], 'Droit, économie, gestion'),
      F('l_sciencepo', 'Science politique', ['sup_droit', 'hggsp'], 'Droit, économie, gestion'),
      F('l_adminpub', 'Administration publique', ['sup_droit', 'sup_eco'], 'Droit, économie, gestion'),
      F('l_psycho', 'Psychologie', ['sup_psycho', 'sup_bio'], 'Sciences humaines et sociales'),
      F('l_socio', 'Sociologie', ['ses', 'sup_psycho'], 'Sciences humaines et sociales'),
      F('l_educ', 'Sciences de l\'éducation', ['sup_psycho', 'ses'], 'Sciences humaines et sociales'),
      F('l_histoire', 'Histoire', ['hg', 'hggsp', 'sup_lettres'], 'Sciences humaines et sociales'),
      F('l_geo', 'Géographie et aménagement', ['hg', 'hggsp'], 'Sciences humaines et sociales'),
      F('l_hda', 'Histoire de l\'art et archéologie', ['arts', 'hg'], 'Sciences humaines et sociales'),
      F('l_philo', 'Philosophie', ['philo', 'sup_lettres'], 'Sciences humaines et sociales'),
      F('l_sss', 'Sciences sanitaires et sociales', ['sante_soc', 'sup_psycho'], 'Sciences humaines et sociales'),
      F('l_lettres', 'Lettres', ['sup_lettres', 'francais', 'latin'], 'Lettres, langues, arts'),
      F('l_llcer', 'LLCER — langues, littératures et civilisations étrangères', ['llcer', 'anglais', 'espagnol'], 'Lettres, langues, arts'),
      F('l_lea', 'LEA — langues étrangères appliquées', ['anglais', 'espagnol', 'gestion'], 'Lettres, langues, arts'),
      F('l_sdl', 'Sciences du langage', ['sup_lettres', 'anglais'], 'Lettres, langues, arts'),
      F('l_infocom', 'Information et communication', ['gestion', 'sup_lettres'], 'Lettres, langues, arts'),
      F('l_arts', 'Arts plastiques', ['arts', 'design'], 'Lettres, langues, arts'),
      F('l_spectacle', 'Arts du spectacle (cinéma, théâtre, danse)', ['arts', 'musique'], 'Lettres, langues, arts'),
      F('l_musicologie', 'Musicologie', ['musique'], 'Lettres, langues, arts'),
    ] },
    master: { label: 'Ta mention de master (ou ton domaine)', liste: [
      F('m_meef', 'MEEF — métiers de l\'enseignement, de l\'éducation et de la formation', ['sup_psycho', 'sup_methodo'], 'Enseignement, recherche'),
      F('m_maths', 'Mathématiques et applications', ['sup_maths', 'sup_info'], 'Sciences, technologies'),
      F('m_info', 'Informatique', ['sup_info', 'sup_maths'], 'Sciences, technologies'),
      F('m_data', 'Science des données / intelligence artificielle', ['sup_maths', 'sup_info'], 'Sciences, technologies'),
      F('m_physique', 'Physique', ['sup_phys', 'sup_maths'], 'Sciences, technologies'),
      F('m_chimie', 'Chimie', ['sup_phys', 'pc'], 'Sciences, technologies'),
      F('m_bio', 'Biologie / biotechnologies', ['sup_bio'], 'Sciences, technologies'),
      F('m_env', 'Sciences de l\'environnement', ['sup_bio', 'agro'], 'Sciences, technologies'),
      F('m_droit_affaires', 'Droit des affaires', ['sup_droit', 'gestion'], 'Droit, économie, gestion'),
      F('m_droit_public', 'Droit public', ['sup_droit'], 'Droit, économie, gestion'),
      F('m_droit_penal', 'Droit pénal et sciences criminelles', ['sup_droit'], 'Droit, économie, gestion'),
      F('m_eco', 'Économie', ['sup_eco', 'sup_maths'], 'Droit, économie, gestion'),
      F('m_finance', 'Finance', ['sup_eco', 'gestion', 'sup_maths'], 'Droit, économie, gestion'),
      F('m_cca', 'Comptabilité, contrôle, audit', ['gestion', 'sup_droit'], 'Droit, économie, gestion'),
      F('m_management', 'Management / administration des entreprises', ['gestion', 'sup_eco'], 'Droit, économie, gestion'),
      F('m_marketing', 'Marketing, vente', ['gestion', 'sup_eco'], 'Droit, économie, gestion'),
      F('m_grh', 'Gestion des ressources humaines', ['gestion', 'droiteco'], 'Droit, économie, gestion'),
      F('m_psycho', 'Psychologie', ['sup_psycho'], 'Sciences humaines et sociales'),
      F('m_sante_pub', 'Santé publique', ['sante_soc', 'sup_sante'], 'Sciences humaines et sociales'),
      F('m_sciencepo', 'Science politique / relations internationales', ['sup_droit', 'hggsp'], 'Sciences humaines et sociales'),
      F('m_histoire', 'Histoire', ['hg', 'sup_lettres'], 'Sciences humaines et sociales'),
      F('m_lettres', 'Lettres', ['sup_lettres'], 'Lettres, langues, arts'),
      F('m_langues', 'Langues (LLCER, LEA, traduction)', ['anglais', 'espagnol', 'llcer'], 'Lettres, langues, arts'),
      F('m_com', 'Information, communication, journalisme', ['gestion', 'sup_lettres'], 'Lettres, langues, arts'),
      F('m_staps', 'STAPS', ['sup_staps', 'sup_bio'], 'Sciences, technologies'),
    ] },
    sante: { label: 'Ta formation de santé', liste: [
      F('pass', 'PASS — parcours d\'accès spécifique santé', ['sup_sante', 'sup_bio', 'sup_phys']),
      F('las', 'LAS — licence avec option accès santé', ['sup_sante', 'sup_bio']),
      F('medecine', 'Médecine', ['sup_sante', 'sup_bio']),
      F('pharma', 'Pharmacie', ['sup_sante', 'sup_bio', 'pc']),
      F('odonto', 'Odontologie (dentaire)', ['sup_sante', 'sup_bio']),
      F('maieutique', 'Maïeutique (sage-femme)', ['sup_sante', 'sup_bio', 'sante_soc']),
      F('kine', 'Kinésithérapie (IFMK)', ['sup_sante', 'sup_bio', 'sup_staps']),
      F('ifsi', 'Infirmier (IFSI)', ['sante_soc', 'sup_sante', 'sup_bio']),
      F('ergo', 'Ergothérapie', ['sante_soc', 'sup_bio']),
      F('psychomot', 'Psychomotricité', ['sante_soc', 'sup_psycho']),
      F('ortho', 'Orthophonie', ['sup_psycho', 'sup_lettres']),
      F('manip', 'Manipulateur en électroradiologie médicale', ['sup_phys', 'sup_bio']),
      F('as', 'Aide-soignant (DEAS)', ['sante_soc']),
      F('ap', 'Auxiliaire de puériculture', ['sante_soc']),
    ] },
    ecole: { label: 'Ton école ou ta formation', liste: [
      F('inge_prepa', 'École d\'ingénieurs — cycle préparatoire intégré', ['sup_maths', 'sup_phys', 'sup_info']),
      F('inge_gen', 'École d\'ingénieurs — généraliste', ['sup_maths', 'sup_phys', 'gestion']),
      F('inge_info', 'École d\'ingénieurs — informatique, numérique', ['sup_info', 'sup_maths']),
      F('inge_meca', 'École d\'ingénieurs — mécanique, aéronautique', ['sup_phys', 'si', 'sup_maths']),
      F('inge_elec', 'École d\'ingénieurs — électronique, énergie', ['sup_phys', 'si', 'sup_maths']),
      F('inge_chimie', 'École d\'ingénieurs — chimie, procédés', ['pc', 'sup_phys']),
      F('inge_agro', 'École d\'ingénieurs — agronomie, agroalimentaire', ['agro', 'sup_bio']),
      F('inge_btp', 'École d\'ingénieurs — BTP, génie civil', ['si', 'sup_maths']),
      F('commerce_bachelor', 'École de commerce — Bachelor', ['gestion', 'sup_eco', 'droiteco']),
      F('commerce_pge', 'École de commerce — Programme grande école', ['gestion', 'sup_eco', 'sup_droit']),
      F('iep', 'Sciences Po / IEP', ['hggsp', 'sup_droit', 'sup_eco']),
      F('dcg', 'DCG — diplôme de comptabilité et de gestion', ['gestion', 'sup_droit', 'sup_eco']),
      F('dscg', 'DSCG / expertise comptable', ['gestion', 'sup_droit']),
      F('archi', 'École d\'architecture', ['design', 'si', 'arts']),
      F('dnmade', 'DN MADE — métiers d\'art et du design', ['design', 'arts']),
      F('art', 'École d\'art (beaux-arts)', ['arts', 'design']),
      F('journalisme', 'École de journalisme', ['sup_lettres', 'hggsp']),
      F('social', 'École du travail social (éducateur, assistant de service social)', ['sante_soc', 'sup_psycho', 'sup_droit']),
      F('veto', 'École vétérinaire', ['sup_bio', 'agro']),
      F('ens', 'École normale supérieure', ['sup_methodo']),
    ] },
  };
  REV.filiere = (p) => {
    const n = p && REV.niv(p.niveau); const L = n && REV.filieres[n.fil];
    return (L && p.filiere && L.liste.find((f) => f.id === p.filiere)) || null;
  };

  /* matières du profil : tronc + filière + domaines choisis en plus */
  const _mdp = REV.matieresDuProfil;
  REV.matieresDuProfil = (p) => {
    let l = _mdp(p); if (!p) return l;
    if (REV.niv(p.niveau) && REV.niv(p.niveau).fil && !['1re', 'tle', '2nde'].includes(p.niveau)) {
      if (p.lvb && p.lvb !== 'espagnol' && REV.avecLvb(p.niveau)) l = l.map((m) => (m === 'espagnol' ? p.lvb : m));
      const f = REV.filiere(p); if (f) l.push(...f.mats);
      else if (['cpge', 'cpge2'].includes(p.niveau)) l.push('cpge_maths', 'cpge_phys', 'sup_info');
      if (!REV.estSup(p.niveau)) l.push(...(p.domaines || []));
    }
    return [...new Set(l)].filter((m) => REV.matieres[m]);
  };
  /* épreuves proposées : celles du niveau ou de son niveau de contenu */
  const _edp = () => REV.examensDuProfil;
  REV.examensPourNiveau = (p) => {
    if (!p) return REV.examens;
    const nivs = [p.niveau, REV.base(p.niveau)];
    return REV.examens.filter((e) => e.niveaux.some((n) => nivs.includes(n)) && (!e.mat || REV.matieresDuProfil(p).includes(e.mat)));
  };
  void _edp;
  REV.examensDuProfil = REV.examensPourNiveau;

  /* ---------- contenus des nouvelles matières ---------- */
  const C = REV.chap;
  C('gestion', '1re', [
    { t: 'Les organisations et leur management', k: ["Trois grands types d'organisations : les entreprises (but lucratif), les organisations publiques (intérêt général) et les associations (but non lucratif, loi de 1901).", "Manager, c'est fixer des objectifs, organiser les moyens, diriger les personnes et contrôler les résultats (fonctions décrites par Henri Fayol : prévoir, organiser, commander, coordonner, contrôler).", "Décisions stratégiques (long terme, engagent toute l'organisation), tactiques (moyen terme, déclinent la stratégie) et opérationnelles (court terme, quotidiennes).", "Les parties prenantes sont les acteurs concernés par l'activité : salariés, clients, fournisseurs, actionnaires, État, riverains…", "Styles de management : directif, persuasif, participatif, délégatif."],
      n: [['Organisation', "Groupe de personnes qui coordonnent leurs actions et leurs ressources pour atteindre un but commun."], ['Finalité', "But profond d'une organisation : lucratif (faire des bénéfices) ou non lucratif (servir l'intérêt général, une cause)."], ['Partie prenante', "Personne ou groupe qui influence l'organisation ou qui est concerné par ses décisions."], ['Décision stratégique', "Décision de long terme qui engage l'avenir de toute l'organisation (s'implanter à l'étranger, lancer une gamme)."], ['Ressources', "Moyens dont dispose l'organisation : humains, financiers, matériels, immatériels (marque, savoir-faire)."]],
      q: [["Une association loi 1901 a une finalité :", ['non lucrative', 'lucrative', 'uniquement publique', 'commerciale'], 0, "Elle ne partage pas de bénéfices entre ses membres."], ["« Ouvrir une filiale au Canada dans trois ans » est une décision :", ['stratégique', 'opérationnelle', 'tactique', 'administrative'], 0, "Long terme et engageant toute l'entreprise."]] },
    { t: 'Gestion comptable et financière', g: ['calc_commerce', 'seuil_rentabilite'], k: ["Le bilan est une photographie du patrimoine à une date : à l'actif ce que l'entreprise possède (immobilisations, stocks, créances, trésorerie), au passif d'où viennent les ressources (capitaux propres, dettes).", "Le compte de résultat récapitule l'activité d'un exercice : Résultat = Produits − Charges (bénéfice si positif, perte si négatif).", "TVA : taux normal 20 %, intermédiaire 10 % (restauration sur place…), réduit 5,5 % (produits alimentaires de base…). Prix TTC = Prix HT × (1 + taux).", "Taux de marge = (prix de vente HT − coût d'achat HT) / coût d'achat HT ; taux de marque = (prix de vente HT − coût d'achat HT) / prix de vente HT.", "Seuil de rentabilité = charges fixes / taux de marge sur coût variable : chiffre d'affaires à partir duquel l'entreprise fait un bénéfice."],
      n: [['Bilan', "Document qui décrit le patrimoine de l'entreprise à une date donnée : actif (emplois) et passif (ressources)."], ['Compte de résultat', "Document qui récapitule les produits et les charges d'un exercice et en déduit le résultat."], ['Charges fixes', "Charges qui ne varient pas avec l'activité à court terme (loyer, assurances, salaires fixes)."], ['Marge sur coût variable', "Chiffre d'affaires moins les charges variables : ce qui reste pour couvrir les charges fixes."], ['TVA', "Taxe sur la valeur ajoutée, payée par le consommateur final et collectée par l'entreprise pour l'État."]],
      q: [["Le bilan présente :", ["le patrimoine de l'entreprise à une date donnée", "les charges et produits de l'année", 'le seul chiffre d\'affaires', 'la trésorerie du jour uniquement'], 0, "Actif et passif à la date de clôture."], ["Un prix HT de 50 € avec une TVA à 20 % donne un prix TTC de :", ['60 €', '70 €', '50,20 €', '40 €'], 0, "50 × 1,2 = 60."]] },
    { t: 'Mercatique (marketing)', k: ["Démarche : étudier le marché, segmenter (découper la clientèle en groupes homogènes), cibler, se positionner (place dans l'esprit du client par rapport aux concurrents).", "Le marchéage (mix marketing, les 4 P) : produit, prix, distribution (place), communication (promotion).", "Cycle de vie d'un produit : lancement, croissance, maturité, déclin.", "Études de marché : documentaires, quantitatives (questionnaires, gros échantillons), qualitatives (entretiens, petits groupes).", "Fidéliser coûte moins cher qu'acquérir un nouveau client ; les données personnelles des clients sont protégées par le RGPD."],
      n: [['Segmentation', "Découpage d'un marché en groupes de clients aux attentes homogènes."], ['Cible', "Segment(s) de clientèle que l'entreprise choisit de viser."], ['Positionnement', "Image que l'entreprise veut donner à son produit dans l'esprit des clients par rapport à la concurrence."], ['Mix marketing (4 P)', "Produit, prix, distribution (place), communication (promotion) : les quatre leviers d'action commerciale."], ['RGPD', "Règlement général sur la protection des données (UE, 2018) : encadre la collecte et l'usage des données personnelles."]],
      q: [["Les 4 P du marchéage sont :", ['produit, prix, place (distribution), promotion (communication)', 'personnel, produit, prix, profit', 'plan, prix, public, publicité', 'produit, public, partenaire, prix'], 0, "Les quatre leviers du mix."], ["Un produit dont les ventes stagnent à un niveau élevé est en phase de :", ['maturité', 'lancement', 'croissance', 'déclin'], 0, "Ventes stables et fortes."]] },
    { t: 'Ressources humaines et communication', k: ["Le contrat de travail repose sur un lien de subordination : le salarié travaille sous l'autorité de l'employeur contre une rémunération.", "CDI : contrat de droit commun, sans date de fin ; CDD : durée limitée, uniquement pour des cas prévus par la loi (remplacement, surcroît d'activité…).", "Salaire net = salaire brut − cotisations salariales ; le coût pour l'employeur = brut + cotisations patronales.", "Motivation : pyramide des besoins de Maslow ; Herzberg distingue facteurs d'hygiène (évitent l'insatisfaction) et facteurs moteurs (reconnaissance, responsabilité).", "Communication interne (vers les salariés) et externe (vers clients, partenaires, grand public)."],
      n: [['Lien de subordination', "Pouvoir de l'employeur de donner des ordres, d'en contrôler l'exécution et de sanctionner : il caractérise le contrat de travail."], ['CDI', "Contrat à durée indéterminée : forme normale et générale de la relation de travail."], ['Salaire brut', "Rémunération avant déduction des cotisations sociales salariales."], ['Facteurs d\'hygiène', "Selon Herzberg, éléments (salaire, conditions de travail) qui évitent l'insatisfaction sans vraiment motiver."]],
      q: [["Le salaire net est égal :", ['au brut moins les cotisations salariales', 'au brut plus les cotisations patronales', 'au coût total pour l\'employeur', 'au SMIC'], 0, "Net = brut − cotisations salariales."], ["Un CDD peut être conclu notamment pour :", ['remplacer un salarié absent', 'pourvoir durablement un emploi permanent', 'éviter de payer les cotisations', 'tester un salarié sans contrat'], 0, "Cas de recours prévus par le Code du travail."]] },
  ]);
  C('gestion', 'L1', [
    { t: 'Analyse financière', g: ['seuil_rentabilite', 'calc_commerce'], k: ["Soldes intermédiaires de gestion : marge commerciale (ventes de marchandises − coût d'achat des marchandises vendues), valeur ajoutée, excédent brut d'exploitation (EBE), résultat d'exploitation.", "CAF (capacité d'autofinancement) : ressources internes dégagées par l'activité, disponibles pour investir, rembourser ou distribuer.", "Seuil de rentabilité (SR) = charges fixes / taux de marge sur coût variable ; point mort (en jours) = SR / CA × 360.", "Fonds de roulement = ressources stables − emplois stables ; BFR = stocks + créances clients − dettes fournisseurs (exploitation) ; trésorerie nette = FR − BFR.", "Ratios : rentabilité économique (résultat / capitaux investis), rentabilité financière (résultat net / capitaux propres), taux d'endettement."],
      n: [['EBE', "Excédent brut d'exploitation : ressource dégagée par l'exploitation avant amortissements, frais financiers et impôts."], ['CAF', "Capacité d'autofinancement : flux de ressources internes généré par l'activité de l'exercice."], ['BFR', "Besoin en fonds de roulement : argent immobilisé par le cycle d'exploitation (stocks, crédits clients) non financé par les fournisseurs."], ['Point mort', "Date de l'année à laquelle le seuil de rentabilité est atteint."]],
      q: [["Trésorerie nette =", ['fonds de roulement − BFR', 'BFR − fonds de roulement', 'capitaux propres − dettes', 'CA − charges'], 0, "Relation fondamentale de l'équilibre financier."], ["Si le taux de marge sur coût variable est de 40 % et les charges fixes de 80 000 €, le seuil de rentabilité est :", ['200 000 €', '32 000 €', '120 000 €', '80 000 €'], 0, "80 000 / 0,4."]] },
    { t: "Stratégie d'entreprise", k: ["Diagnostic externe : PESTEL (politique, économique, socioculturel, technologique, écologique, légal) et les cinq forces de Porter (rivalité, nouveaux entrants, substituts, pouvoir des clients, des fournisseurs).", "Diagnostic interne : forces et faiblesses ; synthèse SWOT (forces, faiblesses, opportunités, menaces).", "Stratégies génériques de Porter : domination par les coûts, différenciation, focalisation (concentration sur un segment).", "Matrice BCG : vedettes, vaches à lait, dilemmes, poids morts selon la croissance du marché et la part de marché relative.", "Croissance interne (par ses propres moyens) ou externe (fusions, acquisitions, alliances)."],
      n: [['SWOT', "Outil de synthèse du diagnostic : forces et faiblesses (interne), opportunités et menaces (externe)."], ['PESTEL', "Grille d'analyse de l'environnement général : politique, économique, socioculturel, technologique, écologique, légal."], ['Différenciation', "Stratégie qui consiste à proposer une offre perçue comme unique pour échapper à la concurrence par les prix."], ['Vache à lait', "Dans la matrice BCG, activité à forte part de marché sur un marché mûr, qui dégage beaucoup de liquidités."]],
      q: [["Dans un SWOT, une nouvelle réglementation favorable est :", ['une opportunité', 'une force', 'une faiblesse', 'une menace'], 0, "Élément externe favorable."], ["Une marque qui vend moins cher que tous ses concurrents grâce à des volumes énormes suit une stratégie de :", ['domination par les coûts', 'différenciation', 'focalisation', 'diversification'], 0, "Porter."]] },
    { t: 'Négociation et relation client', g: ['calc_commerce'], k: ["Étapes d'un entretien de vente : prise de contact, découverte des besoins (questions ouvertes, écoute active), argumentation, traitement des objections, conclusion, prise de congé.", "Méthode CAP : caractéristique → avantage → preuve ; mobiles d'achat SONCAS (sécurité, orgueil, nouveauté, confort, argent, sympathie).", "Indicateurs commerciaux : chiffre d'affaires, panier moyen = CA / nombre de clients, taux de transformation = acheteurs / visiteurs.", "Le CRM (gestion de la relation client) centralise l'historique des clients pour personnaliser les offres.", "Omnicanal : le client passe d'un canal à l'autre (magasin, site, application, réseaux sociaux) sans rupture."],
      n: [['Panier moyen', "Montant moyen dépensé par client : chiffre d'affaires divisé par le nombre de clients (ou de tickets)."], ['Taux de transformation', "Part des visiteurs qui achètent effectivement."], ['SONCAS', "Grille des mobiles d'achat : sécurité, orgueil, nouveauté, confort, argent, sympathie."], ['Objection', "Frein exprimé par le client, à traiter (reformuler, répondre, vérifier) plutôt qu'à contourner."]],
      q: [["Un magasin réalise 12 000 € de CA avec 400 clients. Le panier moyen est :", ['30 €', '48 €', '300 €', '3 €'], 0, "12 000 / 400."], ["« Ce matelas a des ressorts ensachés (C), il épouse votre corps (A), voici l'essai de 100 nuits (P) » illustre :", ['la méthode CAP', 'la méthode SONCAS', 'la méthode AIDA', 'un traitement d\'objection'], 0, "Caractéristique, avantage, preuve."]] },
  ]);
  C('droiteco', '1re', [
    { t: 'Les sources du droit et la justice', k: ["Hiérarchie des normes : Constitution (et bloc de constitutionnalité) > traités internationaux et droit de l'Union européenne > lois > règlements (décrets, arrêtés).", "Deux ordres de juridictions : judiciaire (litiges entre personnes privées, infractions ; sommet : Cour de cassation) et administratif (litiges avec l'administration ; sommet : Conseil d'État).", "La jurisprudence est l'ensemble des décisions des juges, qui interprètent la loi.", "Personnes juridiques : personnes physiques (êtres humains) et personnes morales (sociétés, associations, État), titulaires de droits et d'obligations.", "Le Conseil constitutionnel contrôle la conformité des lois à la Constitution."],
      n: [['Hiérarchie des normes', "Classement des règles de droit : une norme doit respecter celles qui lui sont supérieures."], ['Jurisprudence', "Ensemble des décisions rendues par les juridictions, qui précisent l'interprétation du droit."], ['Personne morale', "Groupement doté de la personnalité juridique (société, association, collectivité)."], ['Cour de cassation', "Juridiction la plus élevée de l'ordre judiciaire : elle juge le respect du droit, pas les faits."]],
      q: [["Un litige entre un particulier et une mairie relève en principe :", ["de l'ordre administratif", "de l'ordre judiciaire", 'du Conseil constitutionnel', 'des prud\'hommes'], 0, "Litige avec une personne publique."], ["Dans la hiérarchie des normes, la loi est :", ['inférieure à la Constitution et supérieure aux règlements', 'supérieure à la Constitution', 'au même niveau que les décrets', 'inférieure aux arrêtés'], 0, "Constitution > traités > lois > règlements."]] },
    { t: 'Le contrat', k: ["Conditions de validité (article 1128 du Code civil) : le consentement des parties, leur capacité de contracter, un contenu licite et certain.", "Vices du consentement : l'erreur, le dol (tromperie) et la violence ; ils permettent de demander la nullité du contrat.", "Force obligatoire (article 1103) : les contrats légalement formés tiennent lieu de loi à ceux qui les ont faits.", "En cas d'inexécution : exception d'inexécution, exécution forcée, réduction du prix, résolution, dommages et intérêts.", "Contrats particuliers : vente, bail, contrat de travail, contrats conclus à distance (droit de rétractation de 14 jours pour le consommateur)."],
      n: [['Dol', "Manœuvre ou mensonge d'une partie pour obtenir le consentement de l'autre ; vice du consentement."], ['Nullité', "Sanction qui anéantit un contrat qui ne remplissait pas une condition de validité."], ['Force obligatoire', "Principe selon lequel les parties doivent exécuter le contrat qu'elles ont conclu."], ['Droit de rétractation', "Possibilité pour le consommateur de revenir sur un achat à distance dans un délai de 14 jours."]],
      q: [["Un vendeur ment volontairement sur le kilométrage d'une voiture : c'est", ['un dol', 'une erreur', 'une violence', 'une lésion'], 0, "Tromperie intentionnelle."], ["Pour un achat en ligne, le consommateur dispose en principe d'un délai de rétractation de :", ['14 jours', '7 jours', '30 jours', '48 heures'], 0, "Code de la consommation."]] },
    { t: 'La responsabilité civile', k: ["Responsabilité contractuelle (mauvaise exécution d'un contrat) ou extracontractuelle (dommage causé hors contrat).", "Trois conditions : un fait générateur, un dommage (matériel, corporel, moral) et un lien de causalité entre les deux.", "Article 1240 du Code civil : « Tout fait quelconque de l'homme, qui cause à autrui un dommage, oblige celui par la faute duquel il est arrivé à le réparer. »", "Responsabilité du fait d'autrui (parents pour leurs enfants mineurs, employeur pour ses salariés) et du fait des choses (gardien d'une chose).", "La réparation prend la forme de dommages et intérêts ; l'assurance responsabilité civile couvre souvent ces sommes."],
      n: [['Fait générateur', "Événement à l'origine du dommage : faute, fait d'une chose, fait d'autrui."], ['Lien de causalité', "Relation de cause à effet entre le fait générateur et le dommage."], ['Préjudice moral', "Atteinte aux sentiments, à l'honneur ou à la réputation, indemnisable."], ['Dommages et intérêts', "Somme d'argent versée pour réparer un préjudice."]],
      q: [["Les trois conditions de la responsabilité civile sont :", ['un fait générateur, un dommage, un lien de causalité', 'une faute, un contrat, un juge', 'un dommage, une plainte, un témoin', 'une infraction, une peine, une victime'], 0, "Conditions cumulatives."], ["Les parents sont responsables des dommages causés par leur enfant mineur : c'est une responsabilité", ["du fait d'autrui", 'du fait des choses', 'contractuelle', 'pénale'], 0, "Article 1242 du Code civil."]] },
    { t: "Notions d'économie", k: ["Agents économiques : ménages (consomment, épargnent), entreprises (produisent), administrations publiques, institutions financières, reste du monde.", "Sur un marché, le prix d'équilibre égalise l'offre et la demande ; si le prix monte, la demande baisse en général.", "Le PIB mesure la richesse produite sur un territoire en un an ; la croissance est sa variation en volume.", "Inflation : hausse générale et durable des prix, mesurée par l'indice des prix à la consommation (IPC).", "Rôles de l'État (Musgrave) : allocation des ressources, redistribution des revenus, régulation (stabilisation) de l'économie."],
      n: [['PIB', "Produit intérieur brut : somme des valeurs ajoutées produites sur le territoire pendant une année."], ['Inflation', "Hausse générale et durable du niveau des prix, qui réduit le pouvoir d'achat de la monnaie."], ["Prix d'équilibre", "Prix pour lequel la quantité offerte est égale à la quantité demandée."], ['Redistribution', "Prélèvements et prestations par lesquels l'État réduit les inégalités de revenus."]],
      q: [["L'inflation désigne :", ['une hausse générale et durable des prix', 'une baisse du chômage', 'une hausse du PIB', 'une baisse des impôts'], 0, "Mesurée par l'IPC."], ["Quand le prix d'un bien augmente, en général la quantité demandée :", ['diminue', 'augmente', 'reste identique', 'double'], 0, "Loi de la demande."]] },
  ]);
  C('droiteco', 'L1', [
    { t: 'Droit du travail', k: ["Le contrat de travail se caractérise par une prestation de travail, une rémunération et un lien de subordination.", "Durée légale : 35 heures par semaine ; au-delà, heures supplémentaires majorées (25 % pour les 8 premières, 50 % ensuite, sauf accord).", "Rupture du CDI : démission (salarié), licenciement pour motif personnel ou économique (employeur, avec cause réelle et sérieuse), rupture conventionnelle (accord des deux).", "Le comité social et économique (CSE) représente les salariés dans les entreprises d'au moins 11 salariés.", "Litiges individuels : conseil de prud'hommes ; contrôle : inspection du travail."],
      n: [['Rupture conventionnelle', "Mode de rupture du CDI d'un commun accord, homologué par l'administration."], ['CSE', "Comité social et économique : instance de représentation du personnel."], ["Conseil de prud'hommes", "Juridiction qui règle les litiges individuels entre employeurs et salariés."], ['Cause réelle et sérieuse', "Motif objectif, exact et suffisamment important, exigé pour licencier."]],
      q: [["La durée légale du travail en France est de :", ['35 heures par semaine', '39 heures par semaine', '40 heures par semaine', '32 heures par semaine'], 0, "Depuis les lois Aubry."], ["Les litiges individuels entre un salarié et son employeur relèvent :", ["du conseil de prud'hommes", 'du tribunal administratif', 'du tribunal de commerce', 'du Conseil d\'État'], 0, "Juridiction paritaire."]] },
    { t: 'Formes juridiques des entreprises', k: ["Entreprise individuelle (EI) : un seul entrepreneur ; depuis 2022, son patrimoine personnel est séparé de son patrimoine professionnel par défaut.", "Sociétés : SARL (2 à 100 associés, gérant), EURL (SARL à associé unique), SAS et SASU (grande liberté statutaire, président), SA (conseil d'administration ou directoire).", "Dans les SARL, SAS et SA, la responsabilité des associés est limitée à leurs apports.", "Une société acquiert la personnalité morale à son immatriculation au registre du commerce et des sociétés (RCS).", "Les statuts fixent la dénomination, l'objet, le siège, le capital et les règles de fonctionnement."],
      n: [['SAS', "Société par actions simplifiée : statuts très libres, dirigée par un président, responsabilité limitée aux apports."], ['Apport', "Bien (argent, bien en nature, savoir-faire) mis à disposition de la société par un associé en échange de parts ou d'actions."], ['Statuts', "Acte écrit qui crée la société et fixe ses règles de fonctionnement."], ['RCS', "Registre du commerce et des sociétés : immatriculation qui donne la personnalité morale à la société."]],
      q: [["Une SASU est :", ['une SAS à associé unique', 'une SA unipersonnelle', 'une entreprise individuelle', 'une association'], 0, "Société par actions simplifiée unipersonnelle."], ["Dans une SARL, les associés sont responsables des dettes :", ['dans la limite de leurs apports', 'sur tout leur patrimoine personnel', 'jamais', 'seulement le gérant'], 0, "Responsabilité limitée."]] },
  ]);
  C('sante_soc', '1re', [
    { t: 'Santé et bien-être', k: ["Définition de l'OMS (1946) : la santé est un état de complet bien-être physique, mental et social, et ne consiste pas seulement en une absence de maladie ou d'infirmité.", "Déterminants de santé : facteurs biologiques, comportements (alimentation, activité physique, tabac), environnement, conditions sociales et économiques, système de soins.", "Indicateurs : espérance de vie, mortalité, morbidité, prévalence (nombre de cas à un moment donné) et incidence (nouveaux cas sur une période).", "Prévention primaire (éviter l'apparition : vaccination), secondaire (dépister tôt), tertiaire (limiter les complications et les rechutes).", "Les inégalités sociales de santé : l'état de santé varie selon la catégorie sociale, le revenu, le territoire."],
      n: [['Prévalence', "Nombre de cas d'une maladie dans une population à un moment donné."], ['Incidence', "Nombre de nouveaux cas d'une maladie apparus pendant une période donnée."], ['Déterminant de santé', "Facteur qui influence l'état de santé d'une personne ou d'une population."], ['Prévention secondaire', "Actions de dépistage pour détecter une maladie à un stade précoce."]],
      q: [["Le dépistage du cancer du sein par mammographie relève de la prévention :", ['secondaire', 'primaire', 'tertiaire', 'quaternaire'], 0, "Détecter tôt une maladie déjà présente."], ["Le nombre de nouveaux cas de grippe en janvier mesure :", ["l'incidence", 'la prévalence', 'la mortalité', "l'espérance de vie"], 0, "Nouveaux cas sur une période."]] },
    { t: 'Protection sociale', k: ["La Sécurité sociale est créée en 1945 : elle protège contre les risques sociaux (maladie, maternité, vieillesse, famille, accidents du travail, perte d'autonomie).", "Branches du régime général : maladie, accidents du travail et maladies professionnelles, vieillesse, famille, recouvrement, et autonomie (5e branche, créée en 2020).", "Logique d'assurance (prestations en contrepartie de cotisations) et logique d'assistance (aide aux personnes sans ressources, financée par l'impôt : RSA, minimum vieillesse).", "Financement : cotisations sociales, CSG (contribution sociale généralisée), impôts et taxes affectés.", "Les complémentaires santé (mutuelles, assurances) remboursent une partie de ce que la Sécurité sociale ne prend pas en charge."],
      n: [['Risque social', "Événement qui diminue les ressources ou augmente les dépenses d'une personne (maladie, chômage, vieillesse…)."], ['CSG', "Contribution sociale généralisée : impôt prélevé sur presque tous les revenus pour financer la protection sociale."], ["Logique d'assistance", "Protection accordée selon le besoin, sans cotisation préalable, financée par l'impôt."], ['Mutuelle', "Organisme à but non lucratif qui complète les remboursements de l'Assurance maladie."]],
      q: [["Le RSA relève d'une logique :", ["d'assistance", "d'assurance", 'de capitalisation', 'de mutualité'], 0, "Versé sous conditions de ressources, sans cotisation."], ["La Sécurité sociale a été créée en :", ['1945', '1905', '1968', '1981'], 0, "Ordonnances d'octobre 1945."]] },
    { t: 'Biologie humaine et physiopathologie', k: ["Le cœur propulse le sang : circulation pulmonaire (cœur droit → poumons) et circulation systémique (cœur gauche → organes).", "Glycémie normale à jeun : environ 0,70 à 1,10 g/L ; régulée par l'insuline (hypoglycémiante) et le glucagon (hyperglycémiant), hormones du pancréas.", "Diabète de type 1 : destruction des cellules productrices d'insuline (auto-immun) ; type 2 : résistance à l'insuline, favorisé par la sédentarité et le surpoids.", "Immunité innée (rapide, non spécifique) et adaptative (lymphocytes B et T, spécifique, avec mémoire : principe de la vaccination).", "L'hygiène des mains (friction hydroalcoolique) est la mesure la plus efficace contre les infections associées aux soins."],
      n: [['Insuline', "Hormone sécrétée par le pancréas qui fait baisser la glycémie."], ['Glycémie', "Concentration de glucose dans le sang."], ['Lymphocyte', "Globule blanc de l'immunité adaptative (B : anticorps ; T : destruction des cellules infectées)."], ['Infection nosocomiale', "Infection contractée au cours d'un séjour dans un établissement de santé."]],
      q: [["L'insuline :", ['fait baisser la glycémie', 'fait monter la glycémie', 'est produite par le foie', 'est un globule blanc'], 0, "Hormone hypoglycémiante du pancréas."], ["Le sang du cœur gauche part vers :", ["l'ensemble des organes (circulation systémique)", 'les poumons uniquement', 'le cœur droit directement', 'le foie uniquement'], 0, "Par l'aorte."]] },
    { t: 'Calculs de doses et de débits', g: ['calc_doses'], k: ["Conversions : 1 g = 1 000 mg ; 1 mg = 1 000 µg ; 1 L = 1 000 mL.", "Produit en croix : volume à prélever = dose prescrite × volume du flacon / quantité de produit dans le flacon.", "Concentration en % : 1 % correspond à 1 g pour 100 mL (un soluté glucosé à 5 % contient 5 g de glucose pour 100 mL).", "Débit en mL/h = volume (mL) / durée (h).", "Perfuseur standard : 1 mL = 20 gouttes ; débit en gouttes/min = volume (mL) × 20 / durée (min). Toujours arrondir au plus près et faire vérifier le calcul."],
      n: [['Débit de perfusion', "Volume administré par unité de temps (mL/h ou gouttes/min)."], ['Soluté', "Solution injectable (par exemple glucosé 5 % ou chlorure de sodium 0,9 %)."], ['Concentration massique', "Masse de produit par volume de solution (par exemple mg/mL)."]],
      q: [["Un soluté glucosé à 10 % contient, pour 500 mL :", ['50 g de glucose', '10 g de glucose', '5 g de glucose', '100 g de glucose'], 0, "10 g pour 100 mL, donc 50 g pour 500 mL."], ["1 000 mL à passer en 8 h correspondent à un débit de :", ['125 mL/h', '80 mL/h', '8 mL/h', '250 mL/h'], 0, "1 000 / 8."]] },
  ]);
  C('sante_soc', 'L1', [
    { t: 'Santé publique et politiques sociales', k: ["Acteurs : ministère de la Santé, agences régionales de santé (ARS), Haute Autorité de santé (HAS), Santé publique France, collectivités, associations.", "Démarche de projet en santé publique : diagnostic des besoins, objectifs, actions, évaluation.", "Épidémiologie : descriptive (qui, où, quand), analytique (rechercher les causes), évaluative.", "Politiques sociales : lutte contre la pauvreté, handicap (loi de 2005 sur l'égalité des droits et des chances), dépendance, logement.", "Les départements sont chefs de file de l'action sociale (RSA, aide sociale à l'enfance, APA)."],
      n: [['ARS', "Agence régionale de santé : pilote la politique de santé dans chaque région."], ['Épidémiologie', "Étude de la fréquence et de la répartition des problèmes de santé et de leurs déterminants."], ['APA', "Allocation personnalisée d'autonomie, versée par le département aux personnes âgées dépendantes."]],
      q: [["L'aide sociale à l'enfance est principalement gérée par :", ['le département', 'la commune', 'la région', 'l\'Union européenne'], 0, "Chef de file de l'action sociale."], ["Rechercher les causes d'une maladie relève de l'épidémiologie :", ['analytique', 'descriptive', 'évaluative', 'clinique'], 0, "Liens entre exposition et maladie."]] },
  ]);
  C('pse', '2nde', [
    { t: 'Risques professionnels et prévention', k: ["Danger : propriété capable de causer un dommage ; risque : rencontre entre un danger et une personne exposée ; dommage : conséquence (lésion, maladie).", "L'employeur évalue les risques dans le document unique d'évaluation des risques professionnels (DUERP).", "Principes généraux de prévention : éviter les risques, évaluer ceux qui ne peuvent être évités, les combattre à la source, adapter le travail à l'homme, privilégier la protection collective.", "Protections collectives (garde-corps, ventilation) prioritaires sur les équipements de protection individuelle (casque, gants, lunettes, bouchons d'oreilles).", "Troubles musculosquelettiques (TMS) : première cause de maladie professionnelle, liés aux gestes répétitifs et aux postures."],
      n: [['Danger', "Propriété d'un produit, d'une machine ou d'une situation capable de causer un dommage."], ['Risque', "Probabilité qu'un danger cause un dommage à une personne exposée."], ['EPI', "Équipement de protection individuelle : casque, gants, lunettes, chaussures de sécurité…"], ['DUERP', "Document unique où l'employeur recense et évalue les risques professionnels."]],
      q: [["Une machine bruyante est :", ['un danger', 'un dommage', 'une protection', 'un risque nul'], 0, "Elle peut causer une surdité : c'est un danger."], ["Il faut privilégier :", ['les protections collectives', 'les protections individuelles', 'les consignes orales seulement', 'aucune protection'], 0, "Principe général de prévention."]] },
    { t: 'Secourisme : protéger, alerter, secourir', k: ["Numéros d'urgence : 15 (SAMU), 18 (pompiers), 17 (police), 112 (numéro d'urgence européen), 114 (par SMS pour les personnes sourdes ou malentendantes).", "Protéger d'abord : supprimer le danger ou baliser la zone, sans se mettre en danger.", "Alerter : dire qui appelle, où, ce qui s'est passé, le nombre de victimes et leur état, et ne raccrocher que lorsque l'interlocuteur le dit.", "Victime inconsciente qui respire : position latérale de sécurité (PLS).", "Victime qui ne respire pas : alerter, masser (compressions thoraciques à un rythme de 100 à 120 par minute) et utiliser un défibrillateur dès que possible."],
      n: [['PLS', "Position latérale de sécurité : pour une victime inconsciente qui respire, afin de libérer ses voies aériennes."], ['DAE', "Défibrillateur automatisé externe : appareil qui analyse le rythme cardiaque et délivre un choc si nécessaire."], ['112', "Numéro d'appel d'urgence européen, valable dans toute l'Union européenne."]],
      q: [["Une victime inconsciente qui respire doit être placée :", ['en position latérale de sécurité', 'assise', 'debout', 'sur le ventre'], 0, "PLS."], ["Le numéro du SAMU est le :", ['15', '17', '18', '114'], 0, "Urgences médicales."]] },
    { t: "Santé, consommation et environnement", k: ["Sommeil : 8 à 10 heures recommandées pour un adolescent ; les écrans le soir retardent l'endormissement.", "Alimentation équilibrée : variée, au moins 5 fruits et légumes par jour, limiter les produits gras, sucrés, salés.", "Addictions : dépendance à une substance (tabac, alcool, cannabis) ou à un comportement (jeux, écrans) ; aide possible auprès de professionnels.", "Développement durable : répondre aux besoins du présent sans compromettre ceux des générations futures (rapport Brundtland, 1987).", "Réduire, réutiliser, recycler les déchets ; lire les étiquettes (composition, origine, labels)."],
      n: [['Addiction', "Dépendance qui pousse à répéter une consommation ou un comportement malgré ses conséquences négatives."], ['Développement durable', "Développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs."]],
      q: [["Le développement durable a été défini en 1987 dans :", ['le rapport Brundtland', 'le protocole de Kyoto', "l'accord de Paris", 'le Grenelle de l\'environnement'], 0, "Commission mondiale sur l'environnement."], ["Pour un adolescent, il est recommandé de dormir environ :", ['8 à 10 heures', '5 heures', '6 heures', '12 à 14 heures'], 0, "Recommandation de santé publique."]] },
    { t: 'Droits et devoirs du salarié', k: ["Le contrat de travail fixe le poste, la rémunération, la durée du travail ; le bulletin de paie détaille brut, cotisations et net.", "La convention collective complète le Code du travail pour une branche (salaires minimaux, congés…).", "Congés payés : 2,5 jours ouvrables par mois de travail effectif, soit 5 semaines par an.", "L'inspection du travail contrôle le respect du droit ; les litiges individuels vont devant le conseil de prud'hommes.", "Le salarié doit exécuter son travail loyalement et respecter les consignes de sécurité."],
      n: [['Convention collective', "Accord négocié entre employeurs et syndicats d'une branche, qui complète le Code du travail."], ['Bulletin de paie', "Document remis au salarié détaillant sa rémunération brute, les cotisations et le net à payer."]],
      q: [["Un salarié à temps plein acquiert par an :", ['5 semaines de congés payés', '3 semaines', '4 semaines', '6 semaines'], 0, "2,5 jours ouvrables par mois."], ["Qui contrôle l'application du droit du travail dans les entreprises ?", ["l'inspection du travail", 'le maire', 'la police municipale', 'le syndicat'], 0, "Agents de contrôle de l'État."]] },
  ]);
  C('design', '1re', [
    { t: 'Couleur et composition', k: ["Synthèse additive (lumière, écrans) : rouge, vert, bleu (RVB) ; synthèse soustractive (impression) : cyan, magenta, jaune + noir (CMJN).", "Couleurs complémentaires : opposées sur le cercle chromatique (rouge / vert, bleu / orange, jaune / violet) ; juxtaposées, elles se renforcent.", "Contrastes : de teinte, de valeur (clair / foncé), chaud / froid, de quantité.", "Composition : règle des tiers, lignes de force, hiérarchie visuelle (ce que l'œil voit en premier), équilibre, espace négatif.", "Une charte graphique fixe couleurs, typographies et règles d'usage d'une identité visuelle."],
      n: [['CMJN', "Cyan, magenta, jaune, noir : couleurs de l'impression (synthèse soustractive)."], ['RVB', "Rouge, vert, bleu : couleurs de la lumière et des écrans (synthèse additive)."], ['Charte graphique', "Document qui fixe les règles visuelles d'une identité : logo, couleurs, typographies."], ['Hiérarchie visuelle', "Organisation des éléments pour guider l'ordre de lecture."]],
      q: [["Pour un document destiné à l'impression, on travaille en :", ['CMJN', 'RVB', 'HTML', 'MP4'], 0, "Encres de l'imprimeur."], ["La complémentaire du bleu est :", ["l'orange", 'le vert', 'le violet', 'le rouge'], 0, "Opposée sur le cercle chromatique."]] },
    { t: 'Typographie', k: ["Caractères à empattements (sérif, ex. Garamond, Times) et sans empattements (linéales, ex. Helvetica, Futura).", "Le corps se mesure en points ; l'interlignage est l'espace entre les lignes ; l'approche est l'espace entre les lettres.", "Lisibilité : longueur de ligne raisonnable (environ 45 à 75 caractères), contraste suffisant, hiérarchie claire (titres, intertitres, texte courant).", "Une famille regroupe plusieurs graisses (light, regular, bold) et styles (romain, italique).", "Classification Vox-Atypi : humanes, garaldes, réales, didones, mécanes, linéales…"],
      n: [['Empattement', "Petit trait terminal qui prolonge les extrémités d'un caractère (sérif)."], ['Graisse', "Épaisseur des traits d'un caractère (maigre, normal, gras)."], ['Interlignage', "Espace vertical entre deux lignes de texte."]],
      q: [["Helvetica est une police :", ['sans empattements (linéale)', 'à empattements', 'manuscrite', 'gothique'], 0, "Linéale suisse de 1957."], ["Le corps d'un caractère se mesure en :", ['points', 'pixels uniquement', 'pourcentages', 'degrés'], 0, "Unité typographique."]] },
    { t: 'Repères en histoire du design', k: ["Arts & Crafts (fin XIXe, William Morris) : retour à l'artisanat face à l'industrie.", "Art nouveau (vers 1900 : Hector Guimard, Alfons Mucha) : formes inspirées du végétal, courbes.", "Bauhaus (1919, Walter Gropius) : union de l'art et de l'industrie, formes simples et fonctionnelles.", "« La forme suit la fonction » (Louis Sullivan) résume le fonctionnalisme.", "Groupe Memphis (1981, Ettore Sottsass) : couleurs vives, humour ; aujourd'hui, écoconception et design de services."],
      n: [['Bauhaus', "École allemande fondée en 1919 par Walter Gropius, qui associe art, artisanat et industrie."], ['Fonctionnalisme', "Courant selon lequel la forme d'un objet doit découler de sa fonction."], ['Écoconception', "Conception qui réduit les impacts environnementaux d'un produit sur tout son cycle de vie."]],
      q: [["Le Bauhaus est fondé en 1919 par :", ['Walter Gropius', 'William Morris', 'Philippe Starck', 'Le Corbusier'], 0, "À Weimar."], ["« La forme suit la fonction » est une formule de :", ['Louis Sullivan', 'Ettore Sottsass', 'Alfons Mucha', 'Hector Guimard'], 0, "Architecte américain."]] },
  ]);
  C('hotellerie', '1re', [
    { t: 'Hygiène et sécurité alimentaire', k: ["La méthode HACCP repose sur 7 principes : analyser les dangers, déterminer les points critiques, fixer des limites, les surveiller, prévoir des actions correctives, vérifier, documenter.", "Marche en avant : les denrées progressent du secteur sale vers le secteur propre sans retour en arrière ni croisement.", "Chaîne du froid : produits réfrigérés en général entre 0 et +4 °C ; surgelés à −18 °C ou moins ; maintien au chaud des plats au-dessus de +63 °C.", "DLC (« à consommer jusqu'au ») : date impérative ; DDM (« à consommer de préférence avant ») : au-delà, le produit peut perdre en qualité sans être dangereux.", "14 allergènes majeurs doivent être signalés au client (gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, sésame, sulfites, lupin, mollusques)."],
      n: [['HACCP', "Méthode d'analyse des dangers et de maîtrise des points critiques pour la sécurité des aliments."], ['Marche en avant', "Principe d'organisation : les produits vont du sale vers le propre sans jamais revenir en arrière."], ['DLC', "Date limite de consommation, impérative pour les produits très périssables."], ['TIAC', "Toxi-infection alimentaire collective : au moins deux cas d'une même maladie liée à un même repas."]],
      q: [["Un yaourt porte la mention « à consommer jusqu'au » : c'est", ['une DLC, impérative', 'une DDM, indicative', 'une date de fabrication', 'une date d\'emballage'], 0, "Date limite de consommation."], ["Un plat maintenu au chaud doit rester au-dessus de :", ['+63 °C', '+40 °C', '+20 °C', '+4 °C'], 0, "Limite réglementaire."]] },
    { t: 'Gestion en restauration et hébergement', g: ['calc_commerce'], k: ["Coût matière : coût des denrées utilisées pour un plat ; ratio matière = coût matière / chiffre d'affaires HT (souvent visé autour de 25 à 35 %).", "Coefficient multiplicateur = prix de vente TTC / coût matière.", "TVA : 10 % sur la restauration sur place et à emporter (hors boissons alcoolisées à 20 %).", "Hôtellerie : taux d'occupation = chambres vendues / chambres disponibles ; prix moyen = CA hébergement / chambres vendues ; RevPAR = CA hébergement / chambres disponibles.", "Fiche technique : liste des ingrédients, quantités, coût, progression de la recette."],
      n: [['Ratio matière', "Part du chiffre d'affaires HT consacrée à l'achat des denrées."], ["Taux d'occupation", "Rapport entre le nombre de chambres vendues et le nombre de chambres disponibles."], ['RevPAR', "Revenu par chambre disponible : CA hébergement divisé par le nombre de chambres disponibles."], ['Fiche technique', "Document qui décrit une recette : ingrédients, quantités, coûts, étapes."]],
      q: [["Un hôtel de 40 chambres en vend 30 une nuit. Le taux d'occupation est :", ['75 %', '30 %', '40 %', '133 %'], 0, "30 / 40."], ["Un plat a un coût matière de 4 € et un coefficient multiplicateur de 4. Son prix de vente TTC est :", ['16 €', '8 €', '1 €', '20 €'], 0, "4 × 4."]] },
    { t: 'Service et relation client', k: ["Types de service : à l'assiette, au plat (à la française : le client se sert ; à l'anglaise : le serveur sert), au guéridon (finition devant le client), au buffet.", "Accueil : saluer, sourire, accompagner, présenter la carte ; prendre la commande dans l'ordre et vérifier les allergies.", "Accords mets et vins, présentation des boissons, débarrassage discret.", "Traitement d'une réclamation : écouter sans interrompre, s'excuser, reformuler, proposer une solution, vérifier la satisfaction.", "La qualité perçue repose sur la rapidité, la courtoisie, la propreté et la personnalisation."],
      n: [['Service au guéridon', "Service où le plat est découpé, flambé ou dressé devant le client sur une petite table roulante."], ['Service à l\'anglaise', "Le serveur présente le plat puis sert lui-même le client avec une pince."]],
      q: [["Dans le service à la française :", ['le client se sert lui-même au plat présenté', 'le serveur sert à la pince', 'le plat est dressé en cuisine', 'le client se sert au buffet'], 0, "Le serveur présente, le client se sert."], ["Face à une réclamation, la première étape est :", ['écouter sans interrompre', 'proposer une réduction immédiatement', 'appeler le chef', 'contredire le client'], 0, "Écoute active."]] },
  ]);
  C('agro', '1re', [
    { t: 'Sols et agronomie', k: ["Le sol comprend une fraction minérale (sables, limons, argiles), de la matière organique (humus), de l'eau, de l'air et des êtres vivants.", "L'humus et les argiles forment le complexe argilo-humique, qui retient les éléments nutritifs.", "Les plantes ont besoin d'azote (N), de phosphore (P) et de potassium (K) : fertilisation organique (fumier, compost) ou minérale.", "Rotation des cultures : alterner les espèces (par exemple céréale puis légumineuse) limite maladies et ravageurs et améliore la fertilité.", "Érosion, tassement, perte de matière organique : couverts végétaux et travail du sol réduit les limitent."],
      n: [['Humus', "Matière organique stabilisée issue de la décomposition des débris végétaux et animaux."], ['Rotation des cultures', "Succession planifiée de cultures différentes sur une même parcelle."], ['Légumineuse', "Plante (pois, luzerne, trèfle) capable de fixer l'azote de l'air grâce à des bactéries de ses racines."]],
      q: [["Les légumineuses enrichissent le sol en :", ['azote', 'phosphore', 'calcium', 'sel'], 0, "Fixation symbiotique de l'azote de l'air."], ["N, P et K désignent :", ['azote, phosphore, potassium', 'nickel, plomb, krypton', 'néon, potassium, calcium', 'nitrate, pétrole, kaolin'], 0, "Éléments majeurs de fertilisation."]] },
    { t: 'Agroécologie et biodiversité', k: ["L'agroécologie s'appuie sur les fonctionnements naturels des écosystèmes pour produire en réduisant les intrants (engrais et pesticides de synthèse).", "Les auxiliaires de culture (coccinelles contre les pucerons, carabes, oiseaux) régulent les ravageurs : c'est la lutte biologique.", "Haies, bandes enherbées et mares servent d'abri à la biodiversité et limitent l'érosion.", "Cycle de l'azote : fixation, minéralisation, nitrification ; les excès de nitrates polluent les eaux (eutrophisation).", "Labels : agriculture biologique (AB), haute valeur environnementale (HVE)."],
      n: [['Auxiliaire de culture', "Organisme vivant qui aide l'agriculteur en luttant contre les ravageurs ou en pollinisant."], ['Eutrophisation', "Enrichissement excessif d'un milieu aquatique en nutriments, qui provoque la prolifération d'algues et le manque d'oxygène."], ['Intrant', "Produit apporté à une culture : engrais, produits phytosanitaires, semences…"]],
      q: [["La coccinelle est utilisée comme auxiliaire contre :", ['les pucerons', 'les vaches', 'les mauvaises herbes', 'les champignons du sol'], 0, "Prédatrice des pucerons."], ["Un excès de nitrates dans une rivière peut provoquer :", ["l'eutrophisation", 'la désertification', 'une éruption', 'la salinisation des glaciers'], 0, "Prolifération d'algues."]] },
  ]);

  /* ---------- générateurs des nouvelles matières ---------- */
  const { rnd, pick, fr, round } = U;
  const num = (q, a, sol, tol = 0.01, unite = '') => ({ type: 'num', q, a, sol, tol, unite });
  const mil = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  REV.G.calc_commerce = { id: 'calc_commerce', nom: 'Calculs commerciaux (TVA, marge, coefficient)', niveau: 'Bac pro-BTS', f: () => {
    const t = pick([20, 10, 5.5]); const ht = rnd(8, 400) + pick([0, 0.5, 0.9]); const pa = rnd(5, 200); const pv = round(pa * (1 + rnd(15, 120) / 100), 2);
    const prod = pick(['un casque audio', 'une chaise de bureau', 'un sac à dos', 'une lampe', 'un lot de cahiers', 'une paire de chaussures']);
    return pick([
      num(`Un magasin vend ${prod} au prix de ${fr(ht)} € HT. Le taux de TVA applicable est de ${fr(t)} %.\nCalculer le prix de vente TTC, en euros, arrondi au centime.`, round(ht * (1 + t / 100), 2), `Prix TTC = prix HT × (1 + taux de TVA) = ${fr(ht)} × ${fr(1 + t / 100)} ≈ ${fr(round(ht * (1 + t / 100), 2))} €.`, 0.011, '€'),
      num(`Le prix affiché de ${prod} est de ${fr(round(ht * (1 + t / 100), 2))} € TTC. Le taux de TVA est de ${fr(t)} %.\nCalculer le prix hors taxes, en euros, arrondi au centime.`, round(round(ht * (1 + t / 100), 2) / (1 + t / 100), 2), `Prix HT = prix TTC / (1 + taux) = ${fr(round(ht * (1 + t / 100), 2))} / ${fr(1 + t / 100)} ≈ ${fr(round(round(ht * (1 + t / 100), 2) / (1 + t / 100), 2))} €.`, 0.011, '€'),
      num(`Un commerçant achète ${prod} ${fr(pa)} € HT et le revend ${fr(pv)} € HT.\nCalculer le taux de marge, en %, arrondi au dixième. (Taux de marge = marge / coût d'achat HT.)`, round(((pv - pa) / pa) * 100, 1), `Marge = ${fr(pv)} − ${fr(pa)} = ${fr(round(pv - pa, 2))} €. Taux de marge = ${fr(round(pv - pa, 2))} / ${fr(pa)} × 100 ≈ ${fr(((pv - pa) / pa) * 100, 1)} %.`, 0.06, '%'),
      num(`Un commerçant achète ${prod} ${fr(pa)} € HT et le revend ${fr(pv)} € HT.\nCalculer le taux de marque, en %, arrondi au dixième. (Taux de marque = marge / prix de vente HT.)`, round(((pv - pa) / pv) * 100, 1), `Marge = ${fr(pv)} − ${fr(pa)} = ${fr(round(pv - pa, 2))} €. Taux de marque = ${fr(round(pv - pa, 2))} / ${fr(pv)} × 100 ≈ ${fr(((pv - pa) / pv) * 100, 1)} %.`, 0.06, '%'),
      num(`Un commerçant achète ${prod} ${fr(pa)} € HT et le vend ${fr(round(pv * 1.2, 2))} € TTC (TVA à 20 %).\nCalculer le coefficient multiplicateur (prix de vente TTC / coût d'achat HT), arrondi au centième.`, round(round(pv * 1.2, 2) / pa, 2), `Coefficient = PV TTC / PA HT = ${fr(round(pv * 1.2, 2))} / ${fr(pa)} ≈ ${fr(round(pv * 1.2, 2) / pa, 2)}.`, 0.011),
    ]);
  } };
  REV.G.seuil_rentabilite = { id: 'seuil_rentabilite', nom: 'Seuil de rentabilité', niveau: 'STMG-BTS', f: () => {
    const CF = rnd(3, 40) * 5000, tm = pick([20, 25, 30, 35, 40, 50, 60]), CA = round((CF / (tm / 100)) * (1 + rnd(10, 80) / 100), -3);
    const sr = CF / (tm / 100);
    const intro = `Une entreprise (données fictives) supporte ${mil(CF)} € de charges fixes par an. Son taux de marge sur coût variable est de ${tm} %.`;
    return pick([
      num(`${intro}\nCalculer son seuil de rentabilité, en euros, arrondi à l'euro.`, Math.round(sr), `SR = charges fixes / taux de marge sur coût variable = ${mil(CF)} / ${fr(tm / 100)} = ${mil(Math.round(sr))} €. En dessous de ce chiffre d'affaires, l'entreprise est en perte.`, 1.01, '€'),
      num(`${intro} Son chiffre d'affaires annuel est de ${mil(CA)} €, réalisé régulièrement sur l'année (année commerciale de 360 jours).\nCalculer son point mort, en jours, arrondi à l'unité supérieure.`, Math.ceil((sr / CA) * 360 - 1e-9), `SR = ${mil(CF)} / ${fr(tm / 100)} = ${mil(Math.round(sr))} €. Point mort = SR / CA × 360 = ${mil(Math.round(sr))} / ${mil(CA)} × 360 ≈ ${fr((sr / CA) * 360, 1)}, soit le ${Math.ceil((sr / CA) * 360 - 1e-9)}e jour.`, 0.5, 'jours'),
      num(`${intro} Son chiffre d'affaires annuel est de ${mil(CA)} €.\nCalculer son résultat, en euros, arrondi à l'euro.`, Math.round(CA * (tm / 100) - CF), `Marge sur coût variable = ${mil(CA)} × ${fr(tm / 100)} = ${mil(Math.round(CA * tm / 100))} €. Résultat = MCV − charges fixes = ${mil(Math.round(CA * tm / 100))} − ${mil(CF)} = ${mil(Math.round(CA * (tm / 100) - CF))} €.`, 1.01, '€'),
    ]);
  } };
  REV.G.calc_doses = { id: 'calc_doses', nom: 'Calculs de doses et de débits (soins)', niveau: 'IFSI-Bac pro', f: () => {
    const V = pick([250, 500, 1000, 1500]), h = pick([2, 4, 6, 8, 12, 24]);
    const [prod, Q, Vf] = pick([['de paracétamol', 1000, 100], ["d'amoxicilline", 1000, 20], ['de morphine', 10, 1], ['de furosémide', 20, 2], ['de céfazoline', 2000, 10]]);
    const D = round(Q * pick([0.25, 0.5, 0.75, 1, 1.5]), 2) || Q; const C = pick([5, 10]);
    const ex = 'Exercice d\'entraînement : en situation réelle, un calcul de dose est toujours vérifié par un second professionnel.';
    return pick([
      num(`Une perfusion de ${V} mL de soluté glucosé à ${C} % doit passer en ${h} heures, au pousse-seringue électrique ou à la pompe.\nCalculer le débit, en mL/h, arrondi au dixième.\n${ex}`, round(V / h, 1), `Débit = volume / durée = ${V} / ${h} ≈ ${fr(V / h, 1)} mL/h.`, 0.06, 'mL/h'),
      num(`Une perfusion de ${V} mL doit passer en ${h} heures avec un perfuseur standard (1 mL = 20 gouttes).\nCalculer le débit, en gouttes/min, arrondi à l'unité.\n${ex}`, Math.round((V * 20) / (h * 60)), `Nombre de gouttes = ${V} × 20 = ${mil(V * 20)} ; durée = ${h} × 60 = ${h * 60} min ; débit = ${mil(V * 20)} / ${h * 60} ≈ ${fr((V * 20) / (h * 60), 1)}, soit ${Math.round((V * 20) / (h * 60))} gouttes/min.`, 0.51, 'gouttes/min'),
      num(`La prescription est de ${fr(D)} mg ${prod}. Le flacon disponible contient ${mil(Q)} mg dans ${Vf} mL.\nCalculer le volume à prélever, en mL, arrondi au centième.\n${ex}`, round((D * Vf) / Q, 2), `Produit en croix : ${mil(Q)} mg → ${Vf} mL, donc ${fr(D)} mg → ${fr(D)} × ${Vf} / ${mil(Q)} = ${fr((D * Vf) / Q, 2)} mL.`, 0.011, 'mL'),
      num(`Quelle masse de glucose, en grammes, contient une poche de ${V} mL de soluté glucosé à ${C} % ?\n${ex}`, (C * V) / 100, `${C} % signifie ${C} g pour 100 mL : ${C} × ${V} / 100 = ${fr((C * V) / 100)} g.`, 0.01, 'g'),
    ]);
  } };
  Object.assign(REV.methodesEx || (REV.methodesEx = {}), {
    calc_commerce: { m: ["Repérer si les prix donnés sont HT ou TTC, et lequel sert de base au taux demandé.", "TTC = HT × (1 + t) ; HT = TTC / (1 + t) ; taux de marge = marge / coût d'achat ; taux de marque = marge / prix de vente HT.", "Arrondir seulement à la fin, au centime ou au dixième de pour cent."], p: "Confondre taux de marge (divisé par le coût d'achat) et taux de marque (divisé par le prix de vente), ou retirer la TVA en soustrayant 20 % du TTC." },
    seuil_rentabilite: { m: ["Calculer la marge sur coût variable : CA × taux de marge sur coût variable.", "Seuil de rentabilité = charges fixes / taux de MCV ; point mort = SR / CA × 360 jours.", "Résultat = MCV − charges fixes : positif si le CA dépasse le seuil."], p: "Diviser les charges fixes par le taux en pourcentage (30) au lieu du taux décimal (0,30)." },
    calc_doses: { m: ["Écrire les données avec leurs unités et convertir si besoin (g → mg, h → min).", "Débit mL/h = volume / heures ; gouttes/min = volume × 20 / minutes ; volume à prélever = dose × volume du flacon / quantité du flacon.", "Vérifier l'ordre de grandeur (un débit de 2 000 gouttes/min est absurde) et faire contrôler."], p: "Oublier de convertir les heures en minutes pour le débit en gouttes." },
  });
})();
