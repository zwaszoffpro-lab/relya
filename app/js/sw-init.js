/* Hors connexion : service worker (site web / mobile). Ignoré dans l'appli de bureau et en file://. */
if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'appassets.local') navigator.serviceWorker.register('sw.js').catch(() => {});
