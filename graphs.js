/* Macro Atlas · moteur de graphiques interactifs.
   Principe : les AXES SONT FIXES (déclarés dans chaque graphique, jamais recalculés quand on bouge un curseur).
   Seules les courbes, les points et les flèches bougent. Aucun service externe. */
(() => {
  'use strict';

  const defs = {};
  const H = {};
  const PAL = { blue: '#2443b8', teal: '#0f7f73', gold: '#b7791f', red: '#c42b2b', purple: '#6a4bc4', gray: '#7d8697', green: '#2f8a46', pink: '#c2457f', ink: '#1e2638', orange: '#d0661f' };
  const PAL_DARK = { blue: '#9db1ff', teal: '#5fd0c0', gold: '#e8b54f', red: '#ff8a80', purple: '#b59cff', gray: '#9aa3b4', green: '#6fd18a', pink: '#f28ab8', ink: '#e4e7ee', orange: '#f59a5a' };

  function esc(v) { return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* Indices et exposants : "K_{t+1}", "y_t", "k̃^α", "(1−α)^(1/2)" → <sub>/<sup> en HTML, texte réduit et décalé sur le canvas */
  function scriptParts(str) {
    const s = String(str ?? ''), out = [];
    let i = 0, run = '';
    const flush = () => { if (run) { out.push({ t: run, m: 0 }); run = ''; } };
    while (i < s.length) {
      const c = s[i];
      if ((c === '_' || c === '^') && i + 1 < s.length) {
        let j = i + 1, txt = null;
        if (s[j] === '{') { const k = s.indexOf('}', j); if (k > 0) { txt = s.slice(j + 1, k); i = k + 1; } }
        else if (s[j] === '(' && c === '^') { let d = 0, k = j; for (; k < s.length; k++) { if (s[k] === '(') d++; else if (s[k] === ')' && --d === 0) break; } if (k < s.length) { txt = s.slice(j + 1, k); i = k + 1; } }
        if (txt === null) {
          txt = s[j]; i = j + 1;
          while (i < s.length && /[̀-ͯ]/.test(s[i])) { txt += s[i]; i++; }
          if (/[A-Z]/.test(txt) && c === '_') while (i < s.length && /[A-Z]/.test(s[i])) { txt += s[i]; i++; }
          if (c === '^' && (txt === '-' || txt === '−')) while (i < s.length && /[0-9.,/]/.test(s[i])) { txt += s[i]; i++; }
        }
        flush(); out.push({ t: txt, m: c === '_' ? -1 : 1 });
      } else { run += c; i++; }
    }
    flush();
    return out;
  }
  const hasScript = str => /[_^]/.test(str);
  function rich(str) {
    return String(str ?? '').split(/(<[^>]+>)/).map((seg, k) => {
      if (k % 2) return seg;
      return hasScript(seg) ? scriptParts(seg).map(p => p.m === 0 ? p.t : `<${p.m < 0 ? 'sub' : 'sup'}>${p.t}</${p.m < 0 ? 'sub' : 'sup'}>`).join('') : seg;
    }).join('');
  }
  const escRich = v => rich(esc(v));
  function installRichText(ctx) {
    const rawFill = ctx.fillText.bind(ctx), rawMeasure = ctx.measureText.bind(ctx);
    const sizeOf = f => { const m = /(\d+(?:\.\d+)?)px/.exec(f); return m ? { size: +m[1], token: m[0] } : { size: 11, token: '11px' }; };
    const width = str => {
      if (!hasScript(str)) return rawMeasure(str).width;
      const f = ctx.font, { size, token } = sizeOf(f); let w = 0;
      for (const p of scriptParts(str)) { if (p.m) ctx.font = f.replace(token, (size * 0.72).toFixed(2) + 'px'); w += rawMeasure(p.t).width; ctx.font = f; }
      return w;
    };
    ctx.measureText = str => ({ width: width(str) });
    ctx.fillText = (str, x, y) => {
      if (!hasScript(str)) return rawFill(str, x, y);
      const f = ctx.font, al = ctx.textAlign, { size, token } = sizeOf(f), W = width(str);
      let x0 = al === 'center' ? x - W / 2 : al === 'right' ? x - W : x;
      ctx.textAlign = 'left';
      for (const p of scriptParts(str)) {
        if (p.m) ctx.font = f.replace(token, (size * 0.72).toFixed(2) + 'px');
        rawFill(p.t, x0, y + (p.m < 0 ? size * 0.24 : p.m > 0 ? -size * 0.36 : 0));
        x0 += rawMeasure(p.t).width; ctx.font = f;
      }
      ctx.textAlign = al;
    };
  }
  function fmt(n, d = 2) {
    if (!Number.isFinite(+n)) return '–';
    return Number(n).toLocaleString('fr-CH', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  H.fmt = fmt;
  H.clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  H.lin = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  /* Racine par bissection (f doit changer de signe sur [lo,hi]). */
  H.root = (f, lo, hi, it = 70) => {
    let a = lo, b = hi, fa = f(a);
    for (let i = 0; i < it; i++) {
      const m = (a + b) / 2, fm = f(m);
      if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  };
  /* Courbe y = f(x) : s = H.fn('Nom', f, x0, x1, 'blue', {d:true}) */
  H.fn = (n, f, x0, x1, c = 'blue', o = {}) => Object.assign({ n, f, x: [x0, x1], c }, o);
  H.pts = (n, pts, c = 'blue', o = {}) => Object.assign({ n, pts, c }, o);
  H.vl = (x, n, c = 'gray', o = {}) => Object.assign({ v: x, n, c, d: false }, o);
  H.hl = (y, n, c = 'gray', o = {}) => Object.assign({ h: y, n, c, d: true }, o);
  H.dot = (x, y, l, c = 'blue', o = {}) => Object.assign({ x, y, l, c }, o);
  H.arrow = (x1, y1, x2, y2, c = 'gray', o = {}) => Object.assign({ x1, y1, x2, y2, c }, o);

  function register(obj) { Object.assign(defs, obj); }

  /* ---------- graduations « jolies » sur des axes fixes ---------- */
  function niceTicks(a, b, target = 5) {
    const span = b - a;
    if (!(span > 0)) return [a];
    const raw = span / target, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / mag, step = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * mag;
    const out = [];
    for (let v = Math.ceil(a / step - 1e-9) * step; v <= b + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : +v.toFixed(10));
    return out;
  }
  function decimals(step) { return step >= 1 ? 0 : Math.min(3, Math.ceil(-Math.log10(step) - 1e-9)); }

  /* ---------- HTML ---------- */
  function controlHtml(c) {
    if (Array.isArray(c)) c = { k: c[0], l: c[1], min: c[2], max: c[3], v: c[4], s: c[5], u: c[6] || '' };
    if (c.o) {
      return `<label class="graph-control"><span class="control-label"><span>${escRich(c.l)}</span></span>
        <select class="graph-select" data-control="${c.k}" aria-label="${esc(c.l)}">${c.o.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(c.v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    }
    if (c.t) {
      return `<label class="graph-control graph-toggle"><input type="checkbox" data-control="${c.k}" ${c.v ? 'checked' : ''}><span>${escRich(c.l)}</span></label>`;
    }
    const dec = c.s < 1 ? (c.s < 0.1 ? (c.s < 0.01 ? 3 : 2) : 1) : 0;
    return `<label class="graph-control"><span class="control-label"><span>${escRich(c.l)}</span><output data-value="${c.k}">${isYear(c) ? c.v : fmt(c.v, dec)}${esc(c.u || '')}</output></span>
      <input type="range" min="${c.min}" max="${c.max}" value="${c.v}" step="${c.s}" data-control="${c.k}" aria-label="${esc(c.l)}"></label>`;
  }
  /* Une année s'écrit 1810 et pas 1 810 */
  const isYear = c => c.min >= 1700 && c.max <= 2300 && !c.u && c.s >= 1;
  function norm(c) { return Array.isArray(c) ? { k: c[0], l: c[1], min: c[2], max: c[3], v: c[4], s: c[5], u: c[6] || '' } : c; }

  function descHtml(t) {
    const lines = String(t ?? '').split('\n').map(x => x.trim()).filter(Boolean);
    if (lines.length < 2) return `<p>${escRich(lines[0] || '')}</p>`;
    return `<p class="graph-lead">${escRich(lines[0])}</p><ul class="graph-desc-list">${lines.slice(1).map(l => `<li>${escRich(l)}</li>`).join('')}</ul>`;
  }
  function html(id) {
    const d = defs[id];
    if (!d) return '';
    const n = d.axes.length;
    return `<div class="graph-card" data-graph="${id}">
      <div class="graph-top">
        <div><h3>${escRich(d.title)}</h3>${descHtml(d.desc)}</div>
      </div>
      <div class="graph-panels" data-n="${n}">${d.axes.map((a, i) => `<div class="graph-canvas-wrap">${a.t ? `<div class="gp-title">${escRich(a.t)}</div>` : ''}<canvas class="graph-canvas" data-panel="${i}" role="img" aria-label="Graphique interactif : ${esc(d.title)}${a.t ? ' — ' + esc(a.t) : ''}"></canvas><div class="graph-tooltip"></div></div>`).join('')}</div>
      <div class="graph-controls">${(d.controls || []).map(controlHtml).join('')}</div>
      <div class="graph-actions">${d.play ? '<button type="button" class="btn btn-outline graph-btn" data-act="play">Lancer l’animation</button>' : ''}<button type="button" class="btn btn-outline graph-btn" data-act="reset">Réinitialiser</button></div>
      <div class="graph-result" aria-live="polite"></div>
      <div class="graph-note">${d.note ? escRich(d.note) : 'Les axes restent fixes : seules les courbes et les points bougent. Les valeurs sont illustratives (elles servent à voir le sens des effets).'}</div>
    </div>`;
  }

  /* ---------- dessin d’un panneau ---------- */
  function draw(canvas, ax, P) {
    const rect = canvas.getBoundingClientRect();
    const cw = rect.width, ch = rect.height;
    if (cw < 20 || ch < 80) return null;
    const dp = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(cw * dp));
    canvas.height = Math.max(1, Math.round(ch * dp));
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    if (!ctx.__rich) { installRichText(ctx); ctx.__rich = true; }
    ctx.setTransform(dp, 0, 0, dp, 0, 0);
    const dark = document.body.classList.contains('dark');
    const col = k => (dark ? PAL_DARK : PAL)[k] || k || (dark ? PAL_DARK.blue : PAL.blue);
    const ink = dark ? '#b9c0cd' : '#586174';
    const gridc = dark ? '#2a303c' : '#eceef2';
    const strong = dark ? '#e4e7ee' : '#1e2638';
    ctx.fillStyle = dark ? '#1a1e27' : '#ffffff';
    ctx.fillRect(0, 0, cw, ch);

    const [xmin, xmax] = ax.x, [ymin, ymax] = ax.y;
    const narrow = cw < 420;
    const series = P.ser || [];
    /* légende : lignes nommées */
    const legendItems = series.filter(s => s.n && !s.nolegend);
    ctx.font = "10.5px 'Atkinson Hyperlegible', system-ui, sans-serif";
    const maxLegW = cw - 20;
    let rows = 1, cur = 0;
    const legW = legendItems.map(s => 22 + ctx.measureText(s.n).width + 10);
    legW.forEach(w => { if (cur + w > maxLegW && cur > 0) { rows++; cur = 0; } cur += w; });
    const legendH = legendItems.length ? rows * 15 + 4 : 0;
    const box = { l: narrow ? 44 : 56, r: cw - 16, t: 10 + legendH, b: ch - (ax.xl ? 38 : 24) };
    const sx = x => box.l + ((x - xmin) / (xmax - xmin)) * (box.r - box.l);
    const sy = y => box.b - ((y - ymin) / (ymax - ymin)) * (box.b - box.t);

    /* grille + graduations FIXES */
    const xt = ax.xticks || niceTicks(xmin, xmax, narrow ? 4 : 6), yt = ax.yticks || niceTicks(ymin, ymax, 5);
    const xd = ax.fx ?? decimals(xt.length > 1 ? xt[1] - xt[0] : 1), yd = ax.fy ?? decimals(yt.length > 1 ? yt[1] - yt[0] : 1);
    ctx.lineWidth = 1;
    ctx.font = "10px 'Atkinson Hyperlegible', system-ui, sans-serif";
    ctx.fillStyle = ink;
    ctx.textAlign = 'right';
    yt.forEach(y => {
      const py = sy(y);
      ctx.strokeStyle = gridc; ctx.beginPath(); ctx.moveTo(box.l, py); ctx.lineTo(box.r, py); ctx.stroke();
      if (!ax.noyl) ctx.fillText(ax.ylab ? ax.ylab(y) : fmt(y, yd), box.l - 6, py + 3.5);
    });
    ctx.textAlign = 'center';
    xt.forEach(x => {
      const px = sx(x);
      ctx.strokeStyle = gridc; ctx.beginPath(); ctx.moveTo(px, box.t); ctx.lineTo(px, box.b); ctx.stroke();
      if (!ax.noxl) ctx.fillText(ax.xlab ? ax.xlab(x) : fmt(x, xd), px, box.b + 14);
    });
    ctx.strokeStyle = dark ? '#7c8596' : '#8b93a3';
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(box.l, box.t); ctx.lineTo(box.l, box.b); ctx.lineTo(box.r, box.b); ctx.stroke();
    if (ymin < 0 && ymax > 0) { ctx.strokeStyle = dark ? '#5d6574' : '#c3c8d1'; ctx.beginPath(); ctx.moveTo(box.l, sy(0)); ctx.lineTo(box.r, sy(0)); ctx.stroke(); }
    if (xmin < 0 && xmax > 0) { ctx.strokeStyle = dark ? '#5d6574' : '#c3c8d1'; ctx.beginPath(); ctx.moveTo(sx(0), box.t); ctx.lineTo(sx(0), box.b); ctx.stroke(); }
    ctx.fillStyle = ink; ctx.font = '10.5px \'Atkinson Hyperlegible\', system-ui';
    if (ax.xl) { ctx.textAlign = 'center'; ctx.fillText(ax.xl, (box.l + box.r) / 2, ch - 6); }
    if (ax.yl) { ctx.save(); ctx.translate(11, (box.t + box.b) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(ax.yl, 0, 0); ctx.restore(); }

    /* contenu (découpé aux bords du cadre : jamais de changement d’échelle) */
    ctx.save();
    ctx.beginPath(); ctx.rect(box.l, box.t, box.r - box.l, box.b - box.t); ctx.clip();

    (P.shade || []).forEach(a => {
      const x1 = a.x1 ?? xmin, x2 = a.x2 ?? xmax, y1 = a.y1 ?? ymin, y2 = a.y2 ?? ymax;
      ctx.globalAlpha = a.a ?? 0.12; ctx.fillStyle = col(a.c || 'gray');
      ctx.fillRect(sx(Math.min(x1, x2)), sy(Math.max(y1, y2)), Math.abs(sx(x2) - sx(x1)), Math.abs(sy(y1) - sy(y2)));
      ctx.globalAlpha = 1;
      if (a.t) { ctx.fillStyle = col(a.c || 'gray'); ctx.font = 'bold 10px \'Atkinson Hyperlegible\', system-ui'; ctx.textAlign = 'center'; ctx.fillText(a.t, (sx(x1) + sx(x2)) / 2, (sy(y1) + sy(y2)) / 2 + 3); }
    });

    const sampled = [];
    series.forEach(s => {
      const color = col(s.c);
      if (s.bars) {
        const w = s.w || ((box.r - box.l) / (s.bars.length + 1)) * 0.62;
        s.bars.forEach(b => {
          const x0 = sx(b.x) - w / 2, y0 = sy(b.base ?? 0), y1 = sy(b.y);
          ctx.fillStyle = col(b.c || s.c); ctx.globalAlpha = s.a ?? 0.85;
          ctx.fillRect(x0, Math.min(y0, y1), w, Math.abs(y0 - y1));
          ctx.globalAlpha = 1;
          if (b.t) { ctx.fillStyle = strong; ctx.font = '9.5px \'Atkinson Hyperlegible\', system-ui'; ctx.textAlign = 'center'; ctx.fillText(b.t, sx(b.x), Math.min(y0, y1) - 3); }
        });
        sampled.push(s); return;
      }
      if (s.v !== undefined) {
        ctx.strokeStyle = color; ctx.lineWidth = s.w || 2.4; ctx.setLineDash(s.d ? [6, 5] : []);
        ctx.beginPath(); ctx.moveTo(sx(s.v), box.t); ctx.lineTo(sx(s.v), box.b); ctx.stroke(); ctx.setLineDash([]);
        return;
      }
      if (s.h !== undefined) {
        ctx.strokeStyle = color; ctx.lineWidth = s.w || 1.8; ctx.setLineDash(s.d === false ? [] : [6, 5]);
        ctx.beginPath(); ctx.moveTo(box.l, sy(s.h)); ctx.lineTo(box.r, sy(s.h)); ctx.stroke(); ctx.setLineDash([]);
        return;
      }
      let pts = s.pts;
      if (!pts && s.f) {
        const [a, b] = s.x || [xmin, xmax], n = 180;
        pts = [];
        for (let j = 0; j <= n; j++) { const x = a + ((b - a) * j) / n; pts.push([x, s.f(x)]); }
      }
      if (!pts) return;
      s._pts = pts; sampled.push(s);
      if (s.fill !== undefined) {
        const base = typeof s.fill === 'number' ? s.fill : ymin;
        ctx.globalAlpha = s.fa ?? 0.14; ctx.fillStyle = color;
        ctx.beginPath(); let open = false;
        pts.forEach(([x, y]) => { if (!Number.isFinite(y)) return; if (!open) { ctx.moveTo(sx(x), sy(base)); open = true; } ctx.lineTo(sx(x), sy(y)); });
        if (open) { ctx.lineTo(sx(pts[pts.length - 1][0]), sy(base)); ctx.closePath(); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = color; ctx.lineWidth = s.w || (s.d ? 2 : 2.8); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.setLineDash(s.d ? (s.d === 2 ? [2, 4] : [7, 5]) : []);
      ctx.beginPath(); let pen = false;
      pts.forEach(([x, y]) => {
        if (!Number.isFinite(y) || Math.abs(y) > 1e7) { pen = false; return; }
        if (!pen) { ctx.moveTo(sx(x), sy(y)); pen = true; } else ctx.lineTo(sx(x), sy(y));
      });
      ctx.stroke(); ctx.setLineDash([]);
      if (s.marks) pts.forEach(([x, y]) => { if (!Number.isFinite(y)) return; ctx.beginPath(); ctx.arc(sx(x), sy(y), 3.2, 0, 7); ctx.fillStyle = color; ctx.fill(); });
    });

    (P.arrows || []).forEach(a => {
      const x1 = sx(a.x1), y1 = sy(a.y1), x2 = sx(a.x2), y2 = sy(a.y2);
      const ang = Math.atan2(y2 - y1, x2 - x1), hl = 8;
      ctx.strokeStyle = col(a.c); ctx.fillStyle = col(a.c); ctx.lineWidth = a.w || 2.2; ctx.setLineDash(a.d ? [5, 4] : []);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(ang) * 4, y2 - Math.sin(ang) * 4); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hl * Math.cos(ang - 0.4), y2 - hl * Math.sin(ang - 0.4)); ctx.lineTo(x2 - hl * Math.cos(ang + 0.4), y2 - hl * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
      if (a.l) { ctx.font = 'bold 10px \'Atkinson Hyperlegible\', system-ui'; ctx.textAlign = 'left'; ctx.fillText(a.l, (x1 + x2) / 2 + 5, (y1 + y2) / 2 - 5); }
    });

    const usedLabels = [];
    (P.dots || []).forEach(p => {
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
      const px = sx(p.x), py = sy(p.y), color = col(p.c);
      if (p.g !== false) {
        ctx.save(); ctx.strokeStyle = color; ctx.globalAlpha = 0.55; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, box.b); ctx.moveTo(px, py); ctx.lineTo(box.l, py); ctx.stroke(); ctx.restore();
      }
      if (p.gx) { ctx.fillStyle = color; ctx.font = "bold 10.5px 'Atkinson Hyperlegible', system-ui"; ctx.textAlign = 'center'; ctx.fillText(p.gx, px, box.b - 5); }
      if (p.gy) { ctx.fillStyle = color; ctx.font = "bold 10.5px 'Atkinson Hyperlegible', system-ui"; ctx.textAlign = 'left'; ctx.fillText(p.gy, box.l + 4, py - 4); }
      ctx.beginPath(); ctx.arc(px, py, p.r || 5, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#1a1e27' : '#fff'; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = color; ctx.stroke();
      if (p.l) {
        ctx.font = "bold 10.5px 'Atkinson Hyperlegible', system-ui"; ctx.fillStyle = dark ? '#fff' : strong;
        const w = ctx.measureText(p.l).width;
        let dx = p.dx ?? (px + 10 + w > box.r ? -w - 10 : 9), dy = p.dy ?? (py - 9 < box.t + 10 ? 14 : -9);
        let lx = px + dx, ly = py + dy;
        for (let k = 0; k < 4; k++) { if (usedLabels.some(u => Math.abs(u[0] - lx) < w * 0.9 && Math.abs(u[1] - ly) < 12)) ly += 13; else break; }
        usedLabels.push([lx, ly]);
        ctx.textAlign = 'left'; ctx.fillText(p.l, lx, ly);
      }
    });

    (P.texts || []).forEach(t => {
      ctx.fillStyle = col(t.c || 'ink'); ctx.font = `${t.b === false ? '' : 'bold '}${t.s || 10.5}px 'Atkinson Hyperlegible', system-ui`; ctx.textAlign = t.al || 'left';
      ctx.fillText(t.t, sx(t.x), sy(t.y));
    });
    ctx.restore();

    /* légende */
    ctx.font = '10.5px \'Atkinson Hyperlegible\', system-ui';
    let lx = box.l, ly = 8 + 8;
    legendItems.forEach((s, i) => {
      if (lx + legW[i] > cw - 8 && lx > box.l) { lx = box.l; ly += 15; }
      ctx.strokeStyle = col(s.c); ctx.lineWidth = 3; ctx.setLineDash(s.d ? [4, 3] : []);
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 16, ly); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.fillText(s.n, lx + 20, ly + 3.5);
      lx += legW[i];
    });
    return { box, ax, series: sampled, xmin, xmax, ymin, ymax };
  }

  function valueAt(s, x) {
    if (s.f && !s._pts) return s.f(x);
    const pts = s._pts; if (!pts || !pts.length) return NaN;
    let best = pts[0];
    for (const q of pts) if (Math.abs(q[0] - x) < Math.abs(best[0] - x)) best = q;
    return best[1];
  }

  /* ---------- initialisation ---------- */
  function init(root = document) {
    root.querySelectorAll('[data-graph]').forEach(el => {
      const id = el.dataset.graph, d = defs[id];
      if (!d || el.dataset.ready === '1') return;
      const canvases = [...el.querySelectorAll('canvas')], tips = [...el.querySelectorAll('.graph-tooltip')];
      const result = el.querySelector('.graph-result');
      const controls = (d.controls || []).map(norm);
      const vals = {}; controls.forEach(c => { vals[c.k] = c.v; });
      let states = [];
      let raf = 0;

      const refresh = () => {
        const sized = canvases.every(c => { const r = c.getBoundingClientRect(); return r.width >= 20 && r.height >= 80; });
        if (!sized) return;
        try {
          const s = d.calc(vals, H);
          const panels = s.panels || [s];
          states = canvases.map((c, i) => draw(c, d.axes[i], panels[i] || {}));
          result.innerHTML = rich(s.result || '');
        } catch (e) {
          console.error(`Graphique « ${id} » :`, e);
          result.textContent = 'Ce graphique n’a pas pu être affiché. Recharge la page pour réessayer.';
        }
      };
      const setOutput = c => {
        const out = el.querySelector(`output[data-value="${c.k}"]`);
        if (out) out.textContent = isYear(c) ? String(Math.round(vals[c.k])) : fmt(vals[c.k], c.s < 1 ? (c.s < 0.1 ? (c.s < 0.01 ? 3 : 2) : 1) : 0) + (c.u || '');
      };
      el.addEventListener('input', e => {
        const t = e.target; if (!t.dataset || !t.dataset.control) return;
        const c = controls.find(q => q.k === t.dataset.control); if (!c) return;
        if (t.type === 'checkbox') vals[c.k] = t.checked ? 1 : 0;
        else if (t.tagName === 'SELECT') vals[c.k] = isNaN(+t.value) ? t.value : +t.value;
        else { vals[c.k] = +t.value; setOutput(c); }
        refresh();
      });
      el.addEventListener('change', e => {
        const t = e.target; if (t.tagName !== 'SELECT' || !t.dataset.control) return;
        vals[t.dataset.control] = isNaN(+t.value) ? t.value : +t.value; refresh();
      });
      const syncControls = () => controls.forEach(c => {
        const inp = el.querySelector(`[data-control="${c.k}"]`); if (!inp) return;
        if (inp.type === 'checkbox') inp.checked = !!vals[c.k]; else inp.value = vals[c.k];
        if (inp.type === 'range') setOutput(c);
      });
      el.addEventListener('click', e => {
        const b = e.target.closest('[data-act]'); if (!b || !el.contains(b)) return;
        if (b.dataset.act === 'reset') {
          cancelAnimationFrame(raf); raf = 0;
          const pb = el.querySelector('[data-act=play]'); if (pb) pb.textContent = 'Lancer l’animation';
          controls.forEach(c => { vals[c.k] = c.v; }); syncControls(); refresh();
        }
        if (b.dataset.act === 'play' && d.play) {
          if (raf) { cancelAnimationFrame(raf); raf = 0; b.textContent = 'Lancer l’animation'; return; }
          const p = d.play, c = controls.find(q => q.k === p.k); if (!c) return;
          const t0 = performance.now();
          b.textContent = '❚❚ Pause';
          const step = now => {
            const u = Math.min(1, (now - t0) / (p.ms || 6000));
            let v = p.a + (p.b - p.a) * u;
            v = Math.round(v / c.s) * c.s;
            vals[c.k] = v; syncControls(); refresh();
            if (u < 1) raf = requestAnimationFrame(step); else { raf = 0; b.textContent = '↻ Rejouer'; }
          };
          raf = requestAnimationFrame(step);
        }
      });

      canvases.forEach((canvas, i) => {
        const tip = tips[i];
        canvas.addEventListener('pointermove', e => {
          const st = states[i]; if (!st || !tip) return;
          const r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, b = st.box;
          if (px < b.l || px > b.r || py < b.t || py > b.b) { tip.style.display = 'none'; return; }
          const x = st.xmin + ((px - b.l) / (b.r - b.l)) * (st.xmax - st.xmin);
          const out = st.series.filter(s => s.n && !s.bars && !s.d).slice(0, 4).map(s => `${s.n} : ${fmt(valueAt(s, x), 2)}`);
          tip.style.display = 'block';
          tip.style.left = Math.min(px + 12, r.width - 200) + 'px';
          tip.style.top = Math.max(4, py - 40) + 'px';
          tip.textContent = `${st.ax.xn || 'x'} = ${fmt(x, 2)}${out.length ? ' · ' + out.join(' | ') : ''}`;
        });
        canvas.addEventListener('pointerleave', () => { if (tip) tip.style.display = 'none'; });
      });

      if (typeof ResizeObserver !== 'undefined') { const ob = new ResizeObserver(refresh); canvases.forEach(c => ob.observe(c)); el.__graphObserver = ob; }
      else { window.addEventListener('resize', refresh); el.__graphResizeHandler = refresh; }
      el.__graphStop = () => { cancelAnimationFrame(raf); raf = 0; };
      el.__graphRefresh = refresh;
      el.dataset.ready = '1';
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(refresh); else refresh();
    });
  }

  function dispose(root = document) {
    root.querySelectorAll('[data-graph]').forEach(el => {
      el.__graphObserver?.disconnect(); el.__graphObserver = null;
      if (el.__graphResizeHandler) { window.removeEventListener('resize', el.__graphResizeHandler); el.__graphResizeHandler = null; }
      el.__graphStop?.();
      delete el.dataset.ready;
    });
  }

  /* Pour les tests (Node) : calcule un graphique sans canvas. */
  function evaluate(id, vals) { const d = defs[id]; const v = {}; (d.controls || []).map(norm).forEach(c => { v[c.k] = c.v; }); return d.calc(Object.assign(v, vals || {}), H); }

  window.GraphLab = { defs, html, init, dispose, register, h: H, evaluate, PAL };
})();
