/* DIGIPAD : connexion par intégration (iframe) + export de contenus prêts à coller dans un pad.
   Digipad (La Digitale) ne propose pas d'API publique d'écriture : on intègre le pad dans l'appli
   (lien de partage ou code d'intégration iframe fourni par Digipad) et on copie / exporte les contenus. */
REV.Digipad = (() => {
  /* accepte un lien https://digipad.app/p/... ou un code <iframe src="..."> collé tel quel */
  const extraireUrl = (s) => {
    s = String(s || '').trim();
    const m = s.match(/src=["']([^"']+)["']/i); if (m) s = m[1];
    try { const u = new URL(s); if (!/^https?:$/.test(u.protocol)) return null; return u.href; } catch { return null; }
  };
  const ajouter = (nom, brut) => {
    const url = extraireUrl(brut); if (!url) throw new Error('Lien invalide : colle le lien du pad (https://digipad.app/p/…) ou son code d\'intégration.');
    REV.Store.d.pads.push({ nom: nom || 'Mon pad', url }); REV.Store.save(); return url;
  };
  const supprimer = (i) => { REV.Store.d.pads.splice(i, 1); REV.Store.save(); };

  const texteFiche = (c, mat, niv) => {
    const M = REV.matieres[mat] || { nom: mat }; const N = (REV.niveaux.find((x) => x.id === niv) || { nom: niv }).nom;
    return `${c.t}\n${M.nom} — ${N}\n\n${(c.k || []).map((k) => '• ' + k).join('\n')}${c.q && c.q.length ? `\n\nAuto-test :\n${c.q.map((q, i) => `${i + 1}. ${q[0]} → ${q[1][q[2]]}`).join('\n')}` : ''}\n\n(Fiche Révisio)`;
  };
  const texteBilan = (r) => {
    const ko = r.detail.filter((d) => !d.ok).map((d) => d.origine);
    return `${r.titre}\nNote : ${String(r.note).replace('.', ',')}/20 (${r.bonnes}/${r.total} bonnes réponses) — ${new Date().toLocaleDateString('fr-FR')}\n${ko.length ? 'À retravailler : ' + [...new Set(ko)].join(', ') : 'Tout est maîtrisé'}\n(Révisio)`;
  };
  const texteProgression = () => {
    const p = REV.Store.d.profil; const lignes = [];
    for (const m of REV.matieresDuProfil(p)) {
      for (const c of REV.chapitres(m, p.niveau)) { const x = REV.Store.maitrise(c.id); if (x !== null) lignes.push(`• ${REV.matieres[m].nom} — ${c.t} : ${x} %`); }
    }
    return `Ma progression (${new Date().toLocaleDateString('fr-FR')})\n${lignes.join('\n') || 'Pas encore de résultats.'}\n(Révisio)`;
  };
  return { extraireUrl, ajouter, supprimer, texteFiche, texteBilan, texteProgression };
})();
