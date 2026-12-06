/* Outils communs */
window.REV = window.REV || {};
const U = (REV.U = {
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => [...r.querySelectorAll(s)],
  esc: (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  rnd: (a, b) => Math.floor(Math.random() * (b - a + 1)) + a,
  rndNZ: (a, b) => { let x = 0; while (x === 0) x = U.rnd(a, b); return x; },
  pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
  shuffle: (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sample: (arr, n) => U.shuffle(arr).slice(0, n),
  gcd: (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; },
  round: (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d,
  /* nombre au format français */
  fr: (x, d = 3) => {
    if (typeof x !== 'number') return String(x);
    const r = U.round(x, d);
    return String(r).replace('.', ',').replace('-', '−');
  },
  frac: (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d); n /= g; d /= g;
    return d === 1 ? `${n}`.replace('-', '−') : `${n}/${d}`.replace('-', '−');
  },
  /* terme signé pour écrire un polynôme : coef, puissance */
  poly: (coefs) => { // coefs[i] = coefficient de x^i (du plus haut au plus bas : on passe un tableau [a_n ... a_0])
    const n = coefs.length - 1; let s = '';
    coefs.forEach((c, i) => {
      const p = n - i; if (c === 0) return;
      const sign = c < 0 ? ' − ' : (s ? ' + ' : '');
      const a = Math.abs(c);
      const coef = (a === 1 && p > 0) ? '' : String(a);
      const v = p === 0 ? '' : p === 1 ? 'x' : `x${U.sup(p)}`;
      s += (s === '' && c < 0 ? '−' : sign) + coef + v;
    });
    return s || '0';
  },
  sup: (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] ?? (c === '-' ? '⁻' : c)).join(''),
  binom: (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); },
  fact: (n) => (n <= 1 ? 1 : n * U.fact(n - 1)),
  /* lecture d'une réponse numérique tapée par l'élève : "3,5", "-2", "3/4", "1e-3", "50 %" */
  parseNum: (s) => {
    if (s == null) return NaN;
    let t = String(s).trim().replace(/\s/g, '').replace(/−/g, '-').replace(',', '.').replace('%', '');
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(t)) { const [a, b] = t.split('/').map(Number); return a / b; }
    if (t === '') return NaN;
    return Number(t);
  },
  /* dates locales (AAAA-MM-JJ), pas en UTC */
  jourLocal: (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
  today: () => U.jourLocal(new Date()),
  /* clé de stockage propre au compte ouvert */
  cle: (nom) => { let id = 'invite'; try { id = JSON.parse(localStorage.getItem('revisio.actif')) || 'invite'; } catch { /* rien */ } return `revisio.${id}.${nom}`; },
  daysBetween: (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000),
  toast: (msg) => { const t = U.$('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(U._tt); U._tt = setTimeout(() => t.classList.remove('show'), 2400); },
  copy: async (txt) => {
    try { await navigator.clipboard.writeText(txt); U.toast('Copié dans le presse-papiers'); }
    catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); U.toast('Copié'); }
  },
  download: (name, txt, type = 'text/plain') => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: type + ';charset=utf-8' })); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  downloadUrl: (name, url) => { const a = document.createElement('a'); a.href = url; a.download = name; a.click(); },
  /* mini-Markdown sûr (texte échappé d'abord) : titres ###, **gras**, *italique*, `code`, ```blocs```, listes */
  md: (src) => {
    const blocs = []; let s = String(src || '').replace(/```[\w-]*\n?([\s\S]*?)```/g, (_, c) => { blocs.push(c); return `\u0000${blocs.length - 1}\u0000`; });
    s = U.esc(s);
    const inline = (t) => t.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<i>$2</i>');
    const out = []; let liste = null;
    for (const ligne of s.split('\n')) {
      const m = ligne.match(/^\s*(?:[-•*]|(\d+)[.)])\s+(.*)/);
      if (m) { const tag = m[1] ? 'ol' : 'ul'; if (!liste || liste.tag !== tag) { if (liste) out.push(`</${liste.tag}>`); liste = { tag }; out.push(`<${tag}>`); } out.push(`<li>${inline(m[2])}</li>`); continue; }
      if (liste) { out.push(`</${liste.tag}>`); liste = null; }
      const h = ligne.match(/^#{1,4}\s+(.*)/);
      if (h) out.push(`<h4>${inline(h[1])}</h4>`); else if (ligne.trim()) out.push(`<p>${inline(ligne)}</p>`);
    }
    if (liste) out.push(`</${liste.tag}>`);
    return out.join('').replace(/\u0000(\d+)\u0000/g, (_, i) => `<pre>${U.esc(blocs[+i])}</pre>`);
  },
  /* boîtes de dialogue intégrées (remplacent confirm / prompt, bloqués dans certains contextes) */
  dialogue: (msg, { saisie = null, ok = 'Confirmer', danger = false, mdp = false } = {}) => new Promise((resolve) => {
    const f = document.createElement('div'); f.className = 'dlg-fond';
    f.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><p>${U.esc(msg)}</p>${saisie !== null ? `<input type="${mdp ? 'password' : 'text'}" ${mdp ? 'autocomplete="current-password"' : ''} value="${U.esc(saisie)}">` : ''}
      <div class="row" style="justify-content:flex-end"><button class="btn sec" data-r="0">Annuler</button><button class="btn ${danger ? 'ko' : ''}" data-r="1">${U.esc(ok)}</button></div></div>`;
    document.body.appendChild(f);
    const inp = f.querySelector('input'); (inp || f.querySelector('[data-r="1"]')).focus();
    const fin = (v) => { f.remove(); resolve(v); };
    f.addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (b) fin(b.dataset.r === '1' ? (inp ? inp.value : true) : (inp ? null : false)); else if (e.target === f) fin(inp ? null : false); });
    f.addEventListener('keydown', (e) => { if (e.key === 'Escape') fin(inp ? null : false); if (e.key === 'Enter') fin(inp ? inp.value : true); });
  }),
  confirmer: (msg, opts) => U.dialogue(msg, opts),
  demander: (msg, defaut = '', mdp = false) => U.dialogue(msg, { saisie: defaut, ok: 'OK', mdp }),
  ajouterJours: (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return U.jourLocal(x); },
  fmtTime: (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`,
});
