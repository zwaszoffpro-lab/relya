/* COURS : affichage du cours d'un chapitre, sans IA.
   Cours rédigé (c.cours) quand il existe, sinon cours composé automatiquement à partir des points clés,
   des notions, d'un exercice corrigé généré et des QCM du chapitre. */
REV.Cours = (() => {
  const { esc } = U;
  /* cours composé automatiquement */
  function auto(c) {
    const k = c.k || [], n = c.n || [];
    const s = k.length ? `En bref : ${k.slice(0, 2).join(' ')}` : n.length ? `Ce chapitre tourne autour de quelques notions : ${n.slice(0, 4).map(([t]) => t.toLowerCase()).join(', ')}.` : '';
    const cours = [k.length ? `### À retenir\n${k.map((x) => '- ' + x).join('\n')}` : '', n.length ? `### Les notions\n${n.map(([t, d]) => `- **${t}** : ${d}`).join('\n')}` : ''].filter(Boolean).join('\n\n');
    let m = '';
    if ((c.g || []).length && REV.G[c.g[0]]) {
      try { const q = REV.G[c.g[0]].f(); const rep = q.type === 'choix' ? q.choix[q.bonne] : q.type === 'texte' ? [].concat(q.a)[0] : U.fr(q.a, 4); m = `**Exemple corrigé**\n\n${q.q}\n\n**Réponse** : ${rep}${q.unite ? ' ' + q.unite : ''}\n\n**Correction** : ${q.sol}`; } catch { m = ''; }
    } else if ((c.q || []).length) { const [q, ch, b, e] = c.q[0]; m = `**Exemple**\n\n${q}\n\n**Réponse** : ${ch[b]}\n\n${e}`; }
    return { s, c: cours, m, p: [] };
  }
  /* bloc HTML du cours, avec onglets */
  function bloc(c) {
    const ecrit = !!c.cours; const d = c.cours || auto(c);
    const onglets = [['s', 'Explication simple', d.s], ['c', 'Cours', d.c], ['m', 'Méthode et exemple', d.m], ['p', 'Pièges à éviter', (d.p || []).length ? d.p.map((x) => '- ' + x).join('\n') : '']].filter((o) => o[2]);
    if (!onglets.length) return '';
    return `<div class="card big cours-bloc" style="margin-bottom:16px"><div class="row"><h3 style="margin:0;flex:1">Cours</h3><span class="note">${ecrit ? 'Cours rédigé' : 'Résumé construit à partir des fiches et notions du chapitre'}</span></div>
      <div class="tabs" style="margin:8px 0 12px">${onglets.map(([k, l], i) => `<button data-co="${k}" class="${i === 0 ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>
      ${onglets.map(([k, , txt], i) => `<div class="md" data-cop="${k}" ${i ? 'hidden' : ''}>${U.md(txt)}</div>`).join('')}
      <p class="note" style="margin:12px 0 0">Toujours pas clair ? Le cours particulier peut l'expliquer d'une autre façon.</p></div>`;
  }
  function brancher(el) {
    el.querySelectorAll('[data-co]').forEach((b) => (b.onclick = () => {
      el.querySelectorAll('[data-co]').forEach((x) => x.classList.toggle('on', x === b));
      el.querySelectorAll('[data-cop]').forEach((p) => (p.hidden = p.dataset.cop !== b.dataset.co));
    }));
  }
  const nbRediges = () => REV.toutesLesCles().filter((x) => x.c.cours).length;
  return { bloc, brancher, auto, nbRediges };
})();
