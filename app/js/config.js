/* CONFIGURATION DE RELYA — le seul fichier à modifier pour brancher les comptes en ligne, les liens et l'argent.
   Après une modification : reconstruire et republier (voir GUIDE_RELYA.txt, partie 8).
   Un champ vide = la fonction est cachée (rien de cassé ne s'affiche). */
REV.CONFIG = {
  /* ---------- COMPTES EN LIGNE (facultatif, Supabase gratuit — GUIDE partie 2) ----------
     La clé « anon » / « publishable » est faite pour être publique. JAMAIS la clé « service_role » ni le mot de passe de la base. */
  supabaseUrl: '',   // ex. 'https://abcdefghijkl.supabase.co'
  supabaseKey: '',   // clé publique « anon » (eyJ…) ou « publishable » (sb_publishable_…)

  /* ---------- STATISTIQUES ANONYMES (tableau de bord https://relya-app.pages.dev/admin/) ----------
     L'appli signale seulement « appareil utilisé aujourd'hui » + plateforme, niveau, version et nombre de questions.
     Aucun nom, pseudo ni e-mail. Chaque élève peut refuser dans Réglages. Vide = désactivé. */
  stats: 'https://relya-app.pages.dev/api/ping',
  version: '1.1.0',

  /* ---------- OÙ TROUVER L'APPLI (affiché sur le site vitrine et dans « Soutenir ») ---------- */
  liens: {
    site: 'https://relya-app.pages.dev/',
    web: 'https://relya-app.pages.dev/app/',
    windows: 'https://github.com/zwaszoffpro-lab/relya/releases/latest/download/Relya-Windows.zip',
    android: 'https://relya-app.pages.dev/telecharger/Relya-Android.apk',
    microsoftStore: '',  // à remplir quand l'appli est acceptée sur le Microsoft Store
    playStore: '',       // ex. 'https://play.google.com/store/apps/details?id=fr.relya.app'
    appStore: '',        // à remplir si un jour l'appli est sur l'App Store (99 $/an + Mac)
    contact: '',         // ex. 'mailto:contact.revisio@exemple.fr' (adresse dédiée conseillée, pas ton adresse perso)
  },

  /* ---------- SOUTIEN ET REVENUS (GUIDE partie 5) ----------
     Mets l'adresse de ta page une fois le compte créé. */
  soutien: {
    kofi: '',        // ex. 'https://ko-fi.com/revisio'           (dons ponctuels ou mensuels, 0 % de commission sur les dons)
    tipeee: '',      // ex. 'https://fr.tipeee.com/revisio'        (plateforme française de soutien)
    paypal: '',      // ex. 'https://www.paypal.com/donate/?hosted_button_id=XXXX'
    githubSponsors: '', // ex. 'https://github.com/sponsors/zwaszoffpro-lab'
  },

  /* ---------- PARTENAIRES / PUBLICITÉS « MAISON » ----------
     Encarts discrets marqués « Partenaire », jamais pendant un exercice, sans pistage (aucun script publicitaire,
     donc rien à déclarer et compatible avec un public mineur). Mets ici : liens d'affiliation (livres d'annales,
     calculatrices…), sponsors, tes autres activités (ex. création d'intros vidéo), etc.
     Champs : titre (court), texte (une phrase), url (https), bouton (facultatif). */
  partenaires: [
    // { titre: 'Une intro vidéo pour ta chaîne ?', texte: 'Intros animées sur mesure, livrées en 48 h.', url: 'https://www.fiverr.com/…', bouton: 'Voir' },
  ],
};
