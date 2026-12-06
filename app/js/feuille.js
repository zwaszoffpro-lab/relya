/* FEUILLE À CARREAUX : écriture au stylet (tablette graphique Wacom, stylet de tablette, souris)
   - Pointer Events : pression du stylet (épaisseur variable), bout gomme du stylet, bouton latéral = gomme
   - Papier : petits carreaux 5 mm, grands carreaux Seyès, ou blanc
   - Annuler / rétablir, effacer, agrandir la feuille, export PNG (pour la correction IA ou Digipad) */
REV.Feuille = (() => {
  const W = 1000; // largeur logique : le dessin garde ses proportions quel que soit l'écran
  const COULEURS = [['#1d3fbf', 'Bleu'], ['#111111', 'Noir'], ['#d12a2a', 'Rouge'], ['#138a4b', 'Vert']];
  const PAPIERS = { carreaux: 'Petits carreaux', seyes: 'Grands carreaux (Seyès)', blanc: 'Blanc' };

  function dessinerPapier(ctx, papier, h, s) {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W * s, h * s);
    ctx.lineWidth = Math.max(1, s * 0.8);
    if (papier === 'carreaux') {
      const p = 25; ctx.strokeStyle = '#b9cbe6'; ctx.beginPath();
      for (let x = p; x < W; x += p) { ctx.moveTo(x * s, 0); ctx.lineTo(x * s, h * s); }
      for (let y = p; y < h; y += p) { ctx.moveTo(0, y * s); ctx.lineTo(W * s, y * s); }
      ctx.stroke();
    } else if (papier === 'seyes') {
      const g = 32, f = 8;
      ctx.strokeStyle = '#d7e3f4'; ctx.beginPath();
      for (let y = f; y < h; y += f) if (y % g) { ctx.moveTo(0, y * s); ctx.lineTo(W * s, y * s); }
      ctx.stroke();
      ctx.strokeStyle = '#9db7de'; ctx.beginPath();
      for (let y = g; y < h; y += g) { ctx.moveTo(0, y * s); ctx.lineTo(W * s, y * s); }
      for (let x = 120 + g; x < W; x += g) { ctx.moveTo(x * s, 0); ctx.lineTo(x * s, h * s); }
      ctx.stroke();
      ctx.strokeStyle = '#e88a9a'; ctx.beginPath(); ctx.moveTo(120 * s, 0); ctx.lineTo(120 * s, h * s); ctx.stroke();
    }
  }
  function dessinerTrait(ctx, t, s) {
    const pts = t.pts; if (!pts.length) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = t.c;
    if (t.outil === 'surligneur') {
      ctx.globalAlpha = 0.3; ctx.lineWidth = t.w * 6 * s; ctx.beginPath(); ctx.moveTo(pts[0][0] * s, pts[0][1] * s);
      for (const p of pts) ctx.lineTo(p[0] * s, p[1] * s); ctx.stroke();
    } else if (pts.length === 1) {
      ctx.fillStyle = t.c; ctx.beginPath(); ctx.arc(pts[0][0] * s, pts[0][1] * s, (largeur(t, pts[0][2]) * s) / 2, 0, 7); ctx.fill();
    } else {
      for (let i = 1; i < pts.length; i++) segment(ctx, t, pts[i - 1], pts[i], s, pts[i - 2]);
      const a = pts[pts.length - 2], b = pts[pts.length - 1]; // dernière demi-portion jusqu'au point final
      ctx.lineWidth = largeur(t, b[2]) * s; ctx.beginPath(); ctx.moveTo(((a[0] + b[0]) / 2) * s, ((a[1] + b[1]) / 2) * s); ctx.lineTo(b[0] * s, b[1] * s); ctx.stroke();
    }
    ctx.restore();
  }
  const largeur = (t, p) => t.w * (0.35 + 1.3 * p);
  /* segment lissé (courbe passant par les milieux) avec une épaisseur liée à la pression */
  function segment(ctx, t, a, b, s, avant) {
    ctx.lineWidth = largeur(t, (a[2] + b[2]) / 2) * s;
    ctx.beginPath();
    if (avant) { const m0 = [(avant[0] + a[0]) / 2, (avant[1] + a[1]) / 2]; const m1 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; ctx.moveTo(m0[0] * s, m0[1] * s); ctx.quadraticCurveTo(a[0] * s, a[1] * s, m1[0] * s, m1[1] * s); }
    else { ctx.moveTo(a[0] * s, a[1] * s); ctx.lineTo(((a[0] + b[0]) / 2) * s, ((a[1] + b[1]) / 2) * s); }
    ctx.stroke();
  }

  /* crée une feuille dans el. opts : { hauteur, papier, compact, onChange } */
  function creer(el, opts = {}) {
    const reg = REV.Store.d.reglages;
    const st = { traits: [], defaits: [], h: opts.hauteur || 520, papier: opts.papier || reg.papier || 'carreaux', outil: 'stylo', c: COULEURS[0][0], w: reg.epaisseur || 2.6, styletSeul: !!reg.styletSeul, en: null, gommeTemp: false };
    el.classList.add('feuille');
    el.innerHTML = `
      <div class="f-tools">
        <button data-o="stylo" class="on" title="Stylo (sensible à la pression)"><svg class="ic"><use href="#i-pen"/></svg></button><button data-o="surligneur" title="Surligneur"><svg class="ic"><use href="#i-marker"/></svg></button><button data-o="gomme" title="Gomme (ou bout gomme du stylet)"><svg class="ic"><use href="#i-eraser"/></svg></button>
        <span class="f-sep"></span>${COULEURS.map(([c, n], i) => `<button data-c="${c}" class="f-col ${i ? '' : 'on'}" title="${n}" style="--c:${c}"></button>`).join('')}
        <span class="f-sep"></span><input type="range" min="1" max="8" step="0.2" value="${st.w}" title="Épaisseur" class="f-w">
        <span class="f-sep"></span><button data-a="undo" title="Annuler (Ctrl+Z)"><svg class="ic"><use href="#i-undo"/></svg></button><button data-a="redo" title="Rétablir (Ctrl+Y)"><svg class="ic"><use href="#i-redo"/></svg></button><button data-a="clear" title="Tout effacer"><svg class="ic"><use href="#i-trash"/></svg></button>
        <select class="f-pap" title="Papier">${Object.entries(PAPIERS).map(([k, v]) => `<option value="${k}" ${k === st.papier ? 'selected' : ''}>${v}</option>`).join('')}</select>
        <label class="f-chk" title="Ignore les doigts et la paume : seul le stylet écrit"><input type="checkbox" class="f-ss" ${st.styletSeul ? 'checked' : ''}> stylet seul</label>
      </div>
      <div class="f-zone"><canvas></canvas></div>
      <div class="f-bas"><button data-a="plus" class="btn ghost small">Agrandir la feuille</button><button data-a="png" class="btn ghost small">⬇PNG</button><span class="f-info">Écris au stylet, à la souris ou au doigt</span></div>`;
    const cv = U.$('canvas', el), zone = U.$('.f-zone', el), info = U.$('.f-info', el); const ctx = cv.getContext('2d');
    let s = 1;
    const rendu = () => {
      const dpr = window.devicePixelRatio || 1; const cw = zone.clientWidth || 600; s = (cw / W) * dpr;
      cv.width = Math.round(W * s); cv.height = Math.round(st.h * s); cv.style.height = (st.h * cw) / W + 'px';
      dessinerPapier(ctx, st.papier, st.h, s); st.traits.forEach((t) => dessinerTrait(ctx, t, s));
    };
    const ro = new ResizeObserver(() => rendu()); ro.observe(zone);
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * st.h, e.pointerType === 'mouse' ? 0.5 : e.pressure || 0.5]; };
    const changer = () => opts.onChange && opts.onChange();
    const gommer = (p) => {
      const r = 14; const avant = st.traits.length;
      st.traits = st.traits.filter((t) => !t.pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < r + t.w));
      if (st.traits.length !== avant) { st.defaits = []; rendu(); changer(); }
    };
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      if (st.styletSeul && e.pointerType === 'touch') return;
      e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
      /* bout gomme du stylet Wacom (bouton 5) ou bouton latéral (bouton 2) = gomme temporaire */
      st.gommeTemp = e.pointerType === 'pen' && (e.button === 5 || e.button === 2 || (e.buttons & 32) || (e.buttons & 2));
      const p = pos(e);
      info.textContent = e.pointerType === 'pen' ? `Stylet · pression ${U.fr(e.pressure, 2)}` : e.pointerType === 'touch' ? 'Doigt' : 'Souris';
      if (st.outil === 'gomme' || st.gommeTemp) { st.en = { gomme: true }; gommer(p); return; }
      st.en = { outil: st.outil, c: st.c, w: st.w, pts: [p] }; st.traits.push(st.en); st.defaits = [];
      dessinerTrait(ctx, st.en, s);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!st.en) { if (e.pointerType === 'pen' && e.pressure > 0) info.textContent = `Stylet · pression ${U.fr(e.pressure, 2)}`; return; }
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of evs.length ? evs : [e]) {
        const p = pos(ev);
        if (st.en.gomme) { gommer(p); continue; }
        const pts = st.en.pts; const der = pts[pts.length - 1];
        if (Math.hypot(p[0] - der[0], p[1] - der[1]) < 0.6) continue;
        pts.push(p);
        if (st.en.outil !== 'surligneur') { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = st.en.c; segment(ctx, st.en, der, p, s, pts[pts.length - 3]); ctx.restore(); }
      }
      if (st.en.outil === 'surligneur') rendu();
      if (e.pointerType === 'pen') info.textContent = `Stylet · pression ${U.fr(e.pressure, 2)}`;
    });
    const fin = () => { if (st.en) { const g = st.en.gomme; st.en = null; if (!g) { rendu(); changer(); } } };
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin); cv.addEventListener('lostpointercapture', fin);

    const action = (a) => {
      if (a === 'undo' && st.traits.length) { st.defaits.push(st.traits.pop()); rendu(); changer(); }
      if (a === 'redo' && st.defaits.length) { st.traits.push(st.defaits.pop()); rendu(); changer(); }
      if (a === 'clear' && st.traits.length) U.confirmer('Effacer toute la feuille ?', { ok: 'Effacer', danger: true }).then((oui) => { if (oui) { st.defaits = []; st.traits = []; rendu(); changer(); } });
      if (a === 'plus') { st.h += 400; rendu(); }
      if (a === 'png') U.downloadUrl('feuille.png', api.png());
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.dataset.o) { st.outil = b.dataset.o; U.$$('[data-o]', el).forEach((x) => x.classList.toggle('on', x === b)); }
      if (b.dataset.c) { st.c = b.dataset.c; if (st.outil === 'gomme') { st.outil = 'stylo'; U.$$('[data-o]', el).forEach((x) => x.classList.toggle('on', x.dataset.o === 'stylo')); } U.$$('.f-col', el).forEach((x) => x.classList.toggle('on', x === b)); }
      if (b.dataset.a) action(b.dataset.a);
    });
    el.addEventListener('keydown', (e) => { if (e.ctrlKey && e.key === 'z') { e.preventDefault(); action('undo'); } if (e.ctrlKey && e.key === 'y') { e.preventDefault(); action('redo'); } });
    el.tabIndex = 0;
    U.$('.f-w', el).oninput = (e) => { st.w = +e.target.value; reg.epaisseur = st.w; REV.Store.save(); };
    U.$('.f-pap', el).onchange = (e) => { st.papier = e.target.value; reg.papier = st.papier; REV.Store.save(); rendu(); };
    U.$('.f-ss', el).onchange = (e) => { st.styletSeul = e.target.checked; reg.styletSeul = st.styletSeul; REV.Store.save(); };

    const api = {
      vide: () => !st.traits.length,
      /* image PNG de la feuille, recadrée sur la partie écrite (pour limiter la taille envoyée à l'IA) */
      png: (maxW = 1400) => {
        const bas = st.traits.length ? Math.min(st.h, Math.max(...st.traits.flatMap((t) => t.pts.map((p) => p[1]))) + 40) : st.h;
        const k = maxW / W; const c = document.createElement('canvas'); c.width = maxW; c.height = Math.round(bas * k);
        const x = c.getContext('2d'); dessinerPapier(x, st.papier, bas, k); st.traits.forEach((t) => dessinerTrait(x, t, k));
        return c.toDataURL('image/png');
      },
      exporter: () => ({ h: st.h, papier: st.papier, traits: st.traits }),
      importer: (d) => { if (!d) return; st.h = d.h || st.h; st.papier = d.papier || st.papier; st.traits = d.traits || []; U.$('.f-pap', el).value = st.papier; rendu(); },
      detruire: () => ro.disconnect(),
    };
    rendu();
    return api;
  }
  return { creer, PAPIERS };
})();
