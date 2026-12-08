/* Service worker généré par tools/build_web.py : met l'application en cache pour l'utiliser hors connexion. */
const VERSION = 'revisio-a3b4454a76';
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "css/style.css", "js/ai.js", "js/analyse.js", "js/app.js", "js/apprendre.js", "js/aventure.js", "js/classe.js", "js/cloud.js", "js/config.js", "js/copie.js", "js/cours.js", "js/data/annales.js", "js/data/catalogue.js", "js/data/complements.js", "js/data/complements_lettres.js", "js/data/cours_lettres.js", "js/data/cours_sciences.js", "js/data/examens.js", "js/data/filieres.js", "js/data/formulaires.js", "js/data/humanites.js", "js/data/langues_info.js", "js/data/langues_plus.js", "js/data/maths.js", "js/data/matieres_plus.js", "js/data/methodes_ex.js", "js/data/notions_humanites.js", "js/data/notions_sciences.js", "js/data/notions_sup.js", "js/data/sciences.js", "js/data/sujets_bac.js", "js/data/superieur.js", "js/digipad.js", "js/explique.js", "js/feuille.js", "js/generators.js", "js/generators_langues.js", "js/jeux.js", "js/jeux2.js", "js/objectifs.js", "js/oral.js", "js/outils.js", "js/outils2.js", "js/outils3.js", "js/parcours.js", "js/qcm.js", "js/quiz.js", "js/soutien.js", "js/stats.js", "js/store.js", "js/sw-init.js", "js/symboles.js", "js/util.js", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-192.png", "icons/icon-maskable-512.png", "icons/icon.svg"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname === 'api.anthropic.com' || url.hostname === 'api.openai.com') return; // jamais de cache pour l'IA
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((rep) => {
    if (rep.ok && (url.origin === location.origin || url.hostname.endsWith('gstatic.com') || url.hostname.endsWith('googleapis.com'))) {
      const copie = rep.clone(); caches.open(VERSION).then((c) => c.put(e.request, copie));
    }
    return rep;
  }).catch(() => caches.match('./index.html'))));
});
