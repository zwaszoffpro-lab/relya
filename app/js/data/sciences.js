/* PHYSIQUE-CHIMIE, SVT, ENSEIGNEMENT SCIENTIFIQUE, SI, SNT */
REV.chap('pc', '2nde', [
  { t: 'Constitution de la matière', g: ['phys_mole'], k: ['Corps pur / mélange ; espèce chimique ; masse volumique ρ = m/V.', 'Atome : noyau (Z protons, A nucléons) + électrons ; configuration électronique.', 'Mole : 6,02×10²³ entités (constante d\'Avogadro) ; n = m/M.', 'Solution : soluté, solvant, concentration en masse Cm = m/V.'],
    q: [['Un atome de ²³Na (Z = 11) possède :', ['11 protons, 12 neutrons', '23 protons, 11 neutrons', '11 protons, 23 neutrons', '12 protons, 11 neutrons'], 0, 'N = A − Z = 12.'], ['La masse volumique de l\'eau vaut environ :', ['1,0 g/mL', '1,0 kg/mL', '10 g/L', '0,1 g/mL'], 0, '1 kg/L = 1 g/mL.']] },
  { t: 'Transformations physiques, chimiques et nucléaires', g: ['phys_conc'], k: ['Changements d\'état (fusion, vaporisation…), transferts thermiques.', 'Équation de réaction équilibrée (conservation des éléments et des charges).', 'Réactif limitant, avancement.', 'Transformation nucléaire : conservation de A et Z.'] },
  { t: 'Mouvement et interactions', g: ['phys_meca'], k: ['Référentiel, trajectoire, vecteur vitesse.', 'Principe d\'inertie : ΣF = 0 ⇔ mouvement rectiligne uniforme (ou repos).', 'Poids P = mg (g ≈ 9,81 N/kg) ; interaction gravitationnelle F = G mm′/d².'] },
  { t: 'Ondes et signaux', g: ['phys_ondes', 'phys_elec'], k: ['Son : onde mécanique, f = 1/T, v ≈ 340 m/s dans l\'air.', 'Lumière : réfraction n₁ sin i₁ = n₂ sin i₂ ; lentilles minces, relation de conjugaison.', 'Circuits : loi des nœuds, loi des mailles, loi d\'Ohm U = RI.'] },
]);
REV.chap('pc', '1re', [
  { t: 'Suivi d\'une transformation, tableau d\'avancement', g: ['phys_mole', 'phys_conc'], k: ['Avancement x, x_max, réactif limitant.', 'Dosage par étalonnage (loi de Beer-Lambert A = kc).', 'Titrage : à l\'équivalence les réactifs sont dans les proportions stœchiométriques.'] },
  { t: 'Oxydo-réduction', k: ['Oxydant : capte des électrons ; réducteur : en cède.', 'Couple Ox/Red, demi-équations, équation bilan.'], q: [['Dans Cu²⁺ + 2e⁻ = Cu, Cu²⁺ est :', ['l\'oxydant', 'le réducteur', 'un catalyseur', 'un ion spectateur'], 0, 'Il capte des électrons.']] },
  { t: 'Chimie organique (structure)', k: ['Formules brute, développée, semi-développée, topologique.', 'Groupes caractéristiques : alcool, aldéhyde, cétone, acide carboxylique.', 'Polarité, électronégativité, cohésion des solides.'] },
  { t: 'Énergie mécanique et travail', g: ['phys_meca'], k: ['Ec = ½mv² ; Epp = mgz ; Em = Ec + Epp.', 'Théorème de l\'énergie cinétique : ΔEc = ΣW(F).', 'Travail d\'une force constante : W = F⃗·AB⃗.'] },
  { t: 'Ondes mécaniques et lumière', g: ['phys_ondes'], k: ['Onde progressive périodique : λ = vT = v/f.', 'Couleurs : synthèse additive (RVB) et soustractive.', 'Modèle du photon : E = hν.'] },
]);
REV.chap('pc', 'tle', [
  { t: 'Acides et bases, pH, titrages', g: ['phys_ph', 'titrage_eq', 'phys_conc'], k: ['pH = −log[H₃O⁺] ; Ke = 10⁻¹⁴ à 25 °C.', 'Couple acide/base, Ka, pKa ; diagramme de prédominance.', 'Titrage pH-métrique : équivalence au saut de pH, méthode des tangentes.'] },
  { t: 'Cinétique chimique', g: ['cinetique'], k: ['Vitesse volumique de disparition v = −d[A]/dt.', 'Loi de vitesse d\'ordre 1 : [A] = [A]₀e^(−kt), temps de demi-réaction t½ = ln2/k.', 'Facteurs cinétiques : température, concentration, catalyseur.'] },
  { t: 'Mécanique de Newton, mouvement dans un champ', g: ['phys_meca', 'projectile', 'kepler'], k: ['2e loi de Newton : ΣF⃗ = ma⃗.', 'Chute libre : a⃗ = g⃗ ; équations horaires par intégration.', 'Mouvement circulaire uniforme, lois de Kepler (T²/a³ = constante).'] },
  { t: 'Ondes : son, diffraction, interférences, Doppler', g: ['phys_ondes', 'decibels', 'diffraction', 'doppler'], k: ['Diffraction : θ = λ/a.', 'Interférences : constructives si différence de marche = kλ.', 'Effet Doppler : décalage de fréquence d\'une source en mouvement.'] },
  { t: 'Électricité : condensateur et circuit RC', g: ['phys_elec'], k: ['q = Cu ; i = dq/dt = C du/dt.', 'Charge : u(t) = E(1 − e^(−t/τ)) avec τ = RC.', 'À t = τ : 63 % de la charge ; à 5τ : charge quasi complète.'] },
  { t: 'Thermodynamique', g: ['phys_thermo', 'flux_thermique'], k: ['1er principe : ΔU = W + Q.', 'Q = mcΔT ; transferts : conduction, convection, rayonnement.', 'Loi de Newton du refroidissement (équation différentielle).'] },
  { t: 'Équilibres chimiques et sens d\'évolution', g: ['quotient_reaction'], k: ['Quotient de réaction Qr ; constante d\'équilibre K (ne dépend que de la température).', 'Qr < K : sens direct ; Qr > K : sens indirect ; Qr = K : équilibre.', 'Transformation non totale : taux d\'avancement final τ = x_f/x_max < 1.'] },
  { t: 'Oxydoréduction : piles et électrolyse', g: ['redox'], k: ['Pile : énergie chimique → électrique ; anode = oxydation (pôle −), cathode = réduction (pôle +).', 'Charge Q = I·Δt = n(e⁻)·F (F = 96 500 C/mol).', 'Électrolyse : transformation forcée par un générateur.'] },
  { t: 'Chimie organique, synthèse et spectroscopie', g: ['orga_qcm', 'rendement', 'beer_lambert'], k: ['Groupes : alcool, aldéhyde, cétone, acide carboxylique, ester, amine, amide.', 'IR : O–H large vers 3300 cm⁻¹, C=O fine vers 1700 cm⁻¹ ; RMN : règle des (n+1)-uplets.', 'Rendement η = n_obtenu / n_max ; optimisation (réactif en excès, élimination d\'un produit, catalyseur).', 'Absorbance : A = k·c (Beer-Lambert).'] },
  { t: 'Mécanique des fluides', g: ['archimede'], k: ['Poussée d\'Archimède : Π = ρ_fluide·V_immergé·g, verticale vers le haut.', 'Statique des fluides : p_B − p_A = ρg(z_A − z_B).', 'Débit volumique D = S·v ; relation de Bernoulli (écoulement parfait).'] },
  { t: 'Lunette astronomique, photon', g: ['lunette', 'photon'], k: ['Lunette afocale : G = f′₁/f′₂.', 'Énergie d\'un photon : E = hν = hc/λ.', 'Effet photoélectrique si E_photon ≥ W (travail d\'extraction) ; E_c,max = E − W.'] },
  { t: 'Radioactivité et décroissance', g: ['decroissance'], k: ['N(t) = N₀e^(−λt) ; t½ = ln2/λ ; activité A = λN (Bq).', 'Désintégrations α, β⁻, β⁺ : conservation du nombre de masse et du numéro atomique.', 'Datation (carbone 14), applications médicales (scintigraphie).'] },
]);

REV.chap('svt', '2nde', [
  { t: 'La cellule, unité du vivant', k: ['Cellule procaryote / eucaryote ; membrane, cytoplasme, noyau.', 'ADN support de l\'information génétique.', 'Métabolisme : photosynthèse, respiration, fermentation.'],
    q: [['Les cellules procaryotes n\'ont pas :', ['de noyau', 'de membrane', 'd\'ADN', 'de cytoplasme'], 0, 'Leur ADN est libre dans le cytoplasme.']] },
  { t: 'Biodiversité et évolution', k: ['Trois niveaux : écosystèmes, espèces, génétique.', 'Sélection naturelle et dérive génétique.', 'Modèle de Hardy-Weinberg (fréquences alléliques stables sans forces évolutives).'] },
  { t: 'Géosciences et sols, agrosystèmes', k: ['Formation des sols (altération, humus).', 'Érosion, cycle du carbone, agrosystèmes.'] },
  { t: 'Corps humain et santé', k: ['Procréation, hormones sexuelles, contraception.', 'Microbiote, agents pathogènes.'] },
]);
REV.chap('svt', '1re', [
  { t: 'Division cellulaire et réplication de l\'ADN', k: ['Mitose (prophase, métaphase, anaphase, télophase) : 2 cellules identiques.', 'Réplication semi-conservative en phase S.'], q: [['La réplication de l\'ADN a lieu :', ['en phase S de l\'interphase', 'en métaphase', 'en anaphase', 'pendant la méiose uniquement'], 0, 'S = synthèse.']] },
  { t: 'Expression du génome', k: ['Transcription (noyau, ARNm) puis traduction (ribosome, code génétique).', 'Mutations : substitution, délétion, insertion ; origine des allèles.'] },
  { t: 'Structure du globe et tectonique', k: ['Croûte, manteau, noyau ; lithosphère / asthénosphère.', 'Divergence (dorsales), subduction, collision.', 'Données sismiques et paléomagnétisme.'] },
  { t: 'Écosystèmes et services écosystémiques', k: ['Réseaux trophiques, interactions entre espèces.', 'Services rendus par les écosystèmes.'] },
  { t: 'Immunité et santé', k: ['Immunité innée (inflammation) et adaptative (lymphocytes B et T).', 'Vaccination : mémoire immunitaire.'] },
]);
REV.chap('svt', 'tle', [
  { t: 'Génétique et évolution', k: ['Méiose : brassage interchromosomique (anaphase I) et intrachromosomique (crossing-over).', 'Croisements test : proportions 1/4 de chaque phénotype si gènes indépendants.', 'Mécanismes de l\'évolution, spéciation.'],
    q: [['On réalise un croisement test entre un individu F1 double hétérozygote et un individu homozygote double récessif. Les deux gènes sont indépendants (situés sur deux paires de chromosomes différentes). Quelles proportions de phénotypes attend-on dans la descendance ?', ['4 phénotypes à 25 %', '2 phénotypes à 50 %', '3/4 – 1/4', '9/16 – 3/16 – 3/16 – 1/16'], 0, 'Brassage interchromosomique.']] },
  { t: 'Géologie : temps et histoire de la Terre', k: ['Datation relative (superposition, recoupement) et absolue (radiochronologie, N = N₀e^(−λt)).', 'Domaines continentaux, chaînes de montagnes.'] },
  { t: 'De la plante sauvage à la plante domestiquée', k: ['Organisation de la plante, photosynthèse, reproduction.', 'Sélection et domestication.'] },
  { t: 'Comportements, mouvement et système nerveux', k: ['Réflexe myotatique : neurone sensoriel → moelle épinière → motoneurone.', 'Message nerveux : potentiels d\'action, synapse, neurotransmetteurs.', 'Cortex moteur, plasticité cérébrale.'] },
  { t: 'Le corps humain et le stress, glycémie', k: ['Régulation de la glycémie : insuline (hypoglycémiante), glucagon.', 'Diabète de type 1 et 2.', 'Réponse au stress (axe hypothalamo-hypophyso-surrénalien, cortisol).'] },
  { t: 'Climats de la Terre', k: ['Indicateurs paléoclimatiques (δ¹⁸O, pollens, carottes de glace).', 'Effet de serre, cycle du carbone, réchauffement actuel.'] },
]);

REV.chap('es', '1re', [
  { t: 'Une longue histoire de la matière', k: ['Éléments chimiques, radioactivité, demi-vie.', 'Organisation des solides cristallins (maille).', 'Cellule : unité structurale du vivant.'] },
  { t: 'Le Soleil, notre source d\'énergie', k: ['Fusion de l\'hydrogène, rayonnement du corps noir (loi de Wien).', 'Bilan radiatif terrestre, albédo.', 'Photosynthèse.'] },
  { t: 'La Terre, un astre singulier', k: ['Forme et dimensions de la Terre (Ératosthène).', 'Âge de la Terre, histoire de sa détermination.'] },
  { t: 'Son et musique', g: ['phys_ondes'], k: ['Son pur / composé, fréquence fondamentale, harmoniques.', 'Gammes, intensité sonore (dB).'] },
]);
REV.chap('es', 'tle', [
  { t: 'Science, climat et société', k: ['Évolution du climat, modèles climatiques.', 'Énergies : choix et transitions, optimisation du transport d\'électricité.'] },
  { t: 'Le futur des énergies', g: ['phys_elec'], k: ['Conversion d\'énergie, rendements, effet Joule (P = RI²).'] },
  { t: 'Une histoire du vivant', k: ['Biodiversité et évolution, modèles démographiques (exponentiel, logistique).', 'L\'Humain et l\'évolution, IA et données.'] },
]);

REV.chap('si', '1re', [
  { t: 'Analyse fonctionnelle et chaînes de puissance', k: ['Diagrammes SysML (exigences, blocs).', 'Chaîne d\'information / chaîne de puissance.', 'Rendement global = produit des rendements.'] },
  { t: 'Mécanique : statique et cinématique', g: ['phys_meca'], k: ['Principe fondamental de la statique.', 'Mouvements de translation et rotation : v = Rω.'] },
]);
REV.chap('si', 'tle', [
  { t: 'Énergie, puissance, commande', g: ['phys_elec'], k: ['P = Cω (rotation) ; P = Fv (translation).', 'Asservissement, boucle fermée, stabilité, précision.'] },
  { t: 'Information numérique', g: ['binaire'], k: ['Codage binaire, capteurs, conversion analogique-numérique.'] },
]);
REV.chap('snt', '2nde', [
  { t: 'Internet, Web et réseaux sociaux', k: ['Protocole TCP/IP, adresses IP, DNS.', 'HTTP, HTML/CSS, moteurs de recherche.', 'Graphes des réseaux sociaux.'] },
  { t: 'Données, localisation, objets connectés', g: ['binaire'], k: ['Données structurées, métadonnées.', 'GPS : trilatération.', 'Capteurs et actionneurs, photographie numérique (pixels, RVB).'] },
]);
