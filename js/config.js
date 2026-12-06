/* CONFIGURATION DU SERVEUR DE COMPTES (facultatif)
   Laisse vide : les comptes restent sur l'appareil (mot de passe protégé, pas de synchronisation).
   Pour avoir de vrais comptes en ligne, gratuits, avec synchronisation entre ordinateur et téléphone :
   1. crée un projet gratuit sur https://supabase.com (voir GUIDE_REVISIO.txt, partie « Comptes en ligne ») ;
   2. exécute le fichier supabase/schema.sql dans l'éditeur SQL du projet ;
   3. copie ici l'« URL du projet » et la clé publique « anon » (Project Settings → API).
   La clé « anon » est faite pour être publique : la sécurité vient des règles RLS de schema.sql.
   Ne mets JAMAIS ici la clé « service_role » ni le mot de passe de la base. */
REV.CONFIG = {
  supabaseUrl: '',   // ex. 'https://abcdefghijkl.supabase.co'
  supabaseKey: '',   // clé publique « anon » (commence par eyJ…) ou « publishable » (sb_publishable_…)
};
