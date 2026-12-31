/* map.js — 全体の論理構成図（入口のページ）。配置、拡大と移動、検索、根拠の欄への橋渡し。
   部品と線の中身は data/map.js。画面の共通の部品は、app.js が init で渡す。 */
ARCH.mapView = (() => {
  const { el, wrap, width, iconEl, iconHTML, glyphHTML, GLYPH } = ARCH.figure, M = ARCH.map;
  const CW = 214, GAP = 138, BAR = 118, PAD = 26, HEAD = 82, PH = 25, FH = 40, VG = 26, NEAR = .72;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const frames = [...M.cols, M.band].flatMap(c => c.frames), isLine = id => id.startsWith('line-');
  const lines = [...M.edges, ...M.back], partCount = frames.reduce((a, f) => a + f.parts.length, 0);
  const pl = x => x.replace(/\n/g, '');
  let A, box, svg, cam, W, H, k = .3, x = 0, y = 0, sel = null, type = null, near = null;

  /* —— 配置。行の高さを全部の列でそろえ、同じ段どうしの線をまっすぐにする —— */
  const pos = (() => {
    const p = {}, rows = 7, hs = Array.from({ length: rows }, (_, r) => Math.max(...M.cols.filter(c => !c.rows).map(c => c.frames.filter(f => !f.bar)[r].parts.length)) * PH + FH + 10);
    const top = hs.map((_, r) => PAD + HEAD + hs.slice(0, r).reduce((a, h) => a + h + VG, 0)), bottom = top[rows - 1] + hs[rows - 1];
    let cx = PAD;
    M.cols.forEach((c, i) => {
      c.n = i + 1; c.x = cx; c.w = CW;
      const bar = c.frames.find(f => f.bar);
      if (bar) { p[bar.id] = { x: cx, y: top[0], w: BAR, h: bottom - top[0] }; cx += BAR + GAP; c.w = BAR + GAP + CW; }
      c.frames.filter(f => !f.bar).forEach((f, r) => { const [a, b] = c.rows?.[r] || [r, r]; p[f.id] = { x: cx, y: top[a], w: CW, h: top[b] + hs[b] - top[a] }; });
      cx += CW + GAP;
    });
    W = cx - GAP + PAD;
    const lane = bottom + 44, band = lane + M.back.length * 36 + 44, n = M.band.frames.length, bw = (W - PAD * 2 - 22 * (n - 1)) / n;
    const bh = FH + 10 + PH * Math.max(...M.band.frames.map(f => Math.ceil(f.parts.length / 2)));
    M.band.frames.forEach((f, i) => p[f.id] = { x: PAD + i * (bw + 22), y: band, w: bw, h: bh });
    H = band + bh + PAD;
    return Object.assign(p, { $: { bottom, lane, band } });
  })();

  /* 線の出入口。重なる高さがあればまっすぐ、なければ上寄りか下寄りの口から直角に2回曲げる */
  const paths = (() => {
    const out = {}, side = {};
    const over = (a, b) => [Math.max(a.y, b.y), Math.min(a.y + a.h, b.y + b.h)];
    for (const e of M.edges) {
      const a = pos[e.from], b = pos[e.to], [lo, hi] = over(a, b);
      if (hi > lo) { const py = (lo + hi) / 2; out[e.id] = { d: `M${a.x + a.w} ${py}H${b.x}`, lx: (a.x + a.w + b.x) / 2, ly: py }; continue; }
      const down = b.y > a.y; (side[e.from + (down ? 'd' : 'u') + 'o'] ??= []).push(e); (side[e.to + (down ? 'u' : 'd') + 'i'] ??= []).push(e); e.down = down;
    }
    const at = (f, list, e, lower) => { const o = pos[f], t = (list.indexOf(e) + 1) / (list.length + 1) * .32; return o.y + o.h * (lower ? 1 - .02 - t : .02 + t); };
    for (const e of M.edges.filter(e => 'down' in e)) {
      const a = pos[e.from], b = pos[e.to], d = e.down;
      const y0 = at(e.from, side[e.from + (d ? 'd' : 'u') + 'o'], e, d), y1 = at(e.to, side[e.to + (d ? 'u' : 'd') + 'i'], e, !d), mx = (a.x + a.w + b.x) / 2;
      out[e.id] = { d: `M${a.x + a.w} ${y0}H${mx}V${y1}H${b.x}`, lx: mx, ly: (y0 + y1) / 2 };
    }
    const col = Object.fromEntries(M.cols.map(c => [c.id, c])), n6 = M.back.filter(b => b.from === 'c6').length; let i6 = 0;
    M.back.forEach((b, i) => {
      const s = col[b.from], t = col[b.to], ly = pos.$.lane + (M.back.length - 1 - i) * 36, sx = s.x + s.w - CW + CW * (b.from === 'c6' ? (n6 - i6++) / (n6 + 1) : .5), tx = t.x + t.w * .3;
      out[b.id] = { d: `M${sx} ${pos.$.bottom + 12}V${ly}H${tx}V${pos.$.bottom + 14}`, lx: tx, ly, back: true };
    });
    return out;
  })();

  const nameOf = id => M.at[id] ? pl(M.at[id].name) : id;
  const colName = id => { const c = M.cols.find(c => c.id === id); return `${c.n}列目 ${c.t}`; };
  const lineNames = e => e.fromName ? [e.fromName, colName(e.to)] : [nameOf(e.from), nameOf(e.to)];
  const defOf = e => ({ key: '#' + e.id, p: e.lab, dt: e.dt || e.kind, d: e.d, a: e.a, f: e.f, w: e.w, dir: e.dir, lines: [lineNames(e)], ids: [e.from, e.to] });

  function draw() {
    const root = el('svg', { class: 'map', role: 'group', tabindex: 0, 'aria-label': '全体の論理構成図。矢印キーで枠を移り、Enter で根拠を開きます。プラスとマイナスで拡大と縮小ができます' });
    root.append(el('defs', {}, el('marker', { id: 'mapmk', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto' }, el('path', { d: 'M1 1 9 5 1 9', fill: 'none' }))));
    const g = el('g', { class: 'cam' }); root.append(g);
    const text = (t, x, y, cls, a) => el('text', { x, y, class: cls, 'text-anchor': a }, t);
    for (const c of M.cols) {
      g.append(el('rect', { class: 'mcol', x: c.x - 12, y: PAD - 14, width: c.w + 24, height: pos.$.bottom - PAD + 26 }));
      g.append(text(`${c.n} ${c.t}`, c.x, PAD + 26, 'mch fo'), text(`${c.n}　${c.t}`, c.x, PAD + 16, 'mct no'), text(c.q, c.x, PAD + 42, 'mcq no'));
    }
    g.append(text('戻りの流れ', PAD, pos.$.lane + 50, 'mch fo'), text('戻りの流れ', PAD, pos.$.lane + 12, 'mct no'), text('判断した結果を、入口と現場へ返す', PAD, pos.$.lane + 36, 'mcq no'));
    g.append(text(M.band.t, PAD, pos.$.band - 14, 'mch fo'), text(M.band.t, PAD, pos.$.band - 16, 'mct no'), text(M.band.q, PAD + 170, pos.$.band - 16, 'mcq no'));

    for (const e of lines) {
      const p = paths[e.id], n = el('g', { class: `ml dt-${e.dt || e.kind}`, 'data-id': e.id, 'data-from': e.fromName ? '' : e.from, 'data-to': e.fromName ? '' : e.to });
      n.append(el('path', { d: p.d, class: 'hit' }), el('path', { d: p.d, class: 'ln', 'marker-end': 'url(#mapmk)' }));
      g.append(n);
    }
    for (const e of lines) { // 札は線より後に描き、線で消えないようにする
      const p = paths[e.id], t = e.fromName ? `${e.lab}　${e.d}` : e.lab, w = width(t, 13.5, 700) + 22, x0 = p.back ? p.lx + 26 : p.lx - w / 2;
      const n = el('g', { class: `mlab dt-${e.dt || e.kind}`, 'data-id': e.id });
      n.append(el('rect', { class: 'no', x: x0, y: p.ly - 11, width: w, height: 22 }), el('path', { class: 'gp no', d: GLYPH[e.dt || e.kind], transform: `translate(${x0 + 4} ${p.ly - 5})` }), text(t, x0 + 18, p.ly + 4.8, 'mlt no'));
      const gx = p.back ? p.lx + 60 : p.lx; n.append(el('path', { class: 'gp fo', d: GLYPH[e.dt || e.kind], transform: `translate(${gx - 14} ${p.ly - 14}) scale(2.8)` }));
      if (!p.back && w > GAP - 4) ARCH.problem(`全体図の札「${e.lab}」が、列の間に入らない`);
      g.append(n);
    }
    for (const f of frames) {
      const o = pos[f.id], n = el('g', { class: 'mf' + (f.bar ? ' bar' : ''), 'data-id': f.id, role: 'button', 'aria-label': `${pl(f.t)}。部品 ${f.parts.length}。根拠を開く` });
      n.append(el('rect', { class: 'mr', x: o.x, y: o.y, width: o.w, height: o.h }));
      const big = wrap(f.t, o.w - 12, 38, 700), bh = 46 + big.length * 42, by = o.y + (o.h - bh) / 2;
      if (big.some(s => width(s, 38, 700) > o.w - 4)) ARCH.problem(`全体図の枠「${pl(f.t)}」の大きな名前がはみ出す`);
      const far = el('g', { class: 'fo' }); far.append(iconEl(f.ic, o.x + o.w / 2 - 25, by - 8, 50) || '', ...big.map((s, i) => text(s, o.x + o.w / 2, by + 78 + i * 42, 'mfar', 'middle')));
      const nr = el('g', { class: 'no' }); nr.append(iconEl(f.ic, o.x + 9, o.y + 10, 21) || '');
      const ft = f.bar ? f.t.split('\n') : [pl(f.t)]; nr.append(...ft.map((s, i) => text(s, o.x + 36, o.y + 26.5 + i * 20, 'mft')));
      if (ft.some(s => width(s, 16.5, 700) > o.w - 40)) ARCH.problem(`全体図の枠「${ft}」の名前がはみ出す`);
      const two = o.w > CW * 2, half = Math.ceil(f.parts.length / 2);
      f.parts.forEach((p, i) => {
        const px = o.x + (two && i >= half ? o.w / 2 : 0), py = o.y + FH + (two ? i % half : i) * PH, pw = (two ? o.w / 2 : o.w);
        const T = f.bar ? wrap(p.t, o.w - 18, 14.5) : [p.t], q = el('g', { class: 'mp', 'data-id': p.id });
        const yy = f.bar ? o.y + 60 + i * 74 : py;
        q.append(el('rect', { x: px + 5, y: yy, width: pw - 10, height: f.bar ? 60 : PH - 2 }), ...T.map((s, j) => text(s, px + (f.bar ? 9 : 14), yy + 17 + j * 18, 'mpt')));
        if (T.some(s => width(s, 14.5) > pw - (f.bar ? 14 : 22)) || T.length > 3) ARCH.problem(`全体図の部品「${p.t}」がはみ出す`);
        nr.append(q);
      });
      n.append(far, nr); g.append(n);
    }
    return root;
  }

  /* —— 見え方 —— */
  const vw = () => svg.clientWidth || 1, vh = () => svg.clientHeight || 1;
  const fitK = () => Math.min(vw() / W, vh() / H);
  function apply() {
    const f = fitK(); k = Math.min(2.2, Math.max(f, k));
    const lim = (p, v, s) => s * k <= v ? (v - s * k) / 2 : Math.min(30, Math.max(v - s * k - 30, p));
    x = lim(x, vw(), W); y = lim(y, vh(), H);
    cam.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(4)})`);
    const n = k >= NEAR; if (n !== near) { near = n; svg.classList.toggle('near', n); svg.classList.toggle('far', !n); }
    $('.mz output', box).textContent = Math.round(k * 100) + '%';
    const mini = $('.mini', box); mini.hidden = k < f * 1.15;
    const r = $('.vr', mini); r.setAttribute('x', -x / k); r.setAttribute('y', -y / k); r.setAttribute('width', vw() / k); r.setAttribute('height', vh() / k);
  }
  function zoom(f, cx = vw() / 2, cy = vh() / 2) { const k2 = Math.min(2.2, Math.max(fitK(), k * f)); x = cx - (cx - x) * k2 / k; y = cy - (cy - y) * k2 / k; k = k2; apply(); }
  const fit = () => { k = 0; apply(); };
  function centre(cx, cy, k2) { k = k2; x = vw() / 2 - cx * k; y = vh() / 2 - cy * k; apply(); }
  function bring(id) { // 選んだものが遠いか、画面の外にあるときだけ動かす
    if (box.dataset.view !== 'plan') return;
    const line = isLine(id), o = line ? null : pos[M.at[id].frame.id], p = line ? paths[id] : null;
    const cx = line ? p.lx + (p.back ? 160 : 0) : o.x + o.w / 2, cy = line ? p.ly : M.at[id].frame.bar ? Math.max(o.y + 280, Math.min(o.y + o.h - 280, (vh() / 2 - y) / k)) : o.y + Math.min(o.h, 200) / 2;
    const sx = cx * k + x, sy = cy * k + y;
    if (!near || sx < 90 || sy < 60 || sx > vw() - 90 || sy > vh() - 60) centre(cx, cy, Math.max(k, 1));
  }

  /* —— 選んだ状態と絞り込みを、図と一覧に反映する —— */
  function paint(keep) {
    const fr = sel && !isLine(sel) ? M.at[sel].frame.id : null;
    const hot = new Set(sel ? isLine(sel) ? [sel] : lines.filter(e => !e.fromName && (e.from === fr || e.to === fr)).map(e => e.id) : []);
    const ends = sel && isLine(sel) ? lines.filter(e => e.id === sel && !e.fromName).flatMap(e => [e.from, e.to]) : [];
    const typed = new Set(type ? lines.filter(e => (e.dt || e.kind) === type && !e.fromName).flatMap(e => [e.from, e.to]) : []);
    const words = ($('#mapq')?.value || '').trim().toLowerCase().split(/\s+/).filter(Boolean), found = words.length ? new Set(search(words).flatMap(r => [r.id, M.at[r.id]?.frame.id])) : null;
    for (const g of $$('.mf', svg)) { const id = g.dataset.id; g.classList.toggle('on', id === fr || ends.includes(id)); g.classList.toggle('dim', !!(found ? !found.has(id) : keep ? !keep.has(id) : type && !typed.has(id))); g.classList.toggle('found', !!found?.has(id) || !!keep?.has(id)); g.setAttribute('aria-pressed', id === fr); }
    for (const g of $$('.mp', svg)) { g.classList.toggle('on', g.dataset.id === sel); g.classList.toggle('found', !!found?.has(g.dataset.id)); }
    for (const g of $$('.ml,.mlab', svg)) { const id = g.dataset.id, e = lines.find(l => l.id === id); g.classList.toggle('on', hot.has(id)); g.classList.toggle('dim', !!(found ? !found.has(id) : keep || type && (e.dt || e.kind) !== type)); }
    $$('.mt button', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.t === type));
    $$('.lcol details', box).forEach(d => { const id = d.dataset.id, hit = found ? found.has(id) : keep ? keep.has(id) : true; d.hidden = !hit; if (found && hit) d.open = true; });
    $$('.lcol', box).forEach(c => c.hidden = !$('details:not([hidden])', c));
    $$('.lcol [data-pid]', box).forEach(a => a.classList.toggle('found', !!found?.has(a.dataset.pid)));
    if (box.dataset.view === 'defs') $('.mdefs', box).innerHTML = defsHTML();
  }

  /* —— 検索 —— */
  const index = [...frames.flatMap(f => [{ id: f.id, t: pl(f.t), sub: f.col.n ? `枠・${f.col.n}列目` : '枠・共通の土台', s: pl(f.t) }, ...f.parts.map(p => ({ id: p.id, t: p.t, sub: `部品・${pl(f.t)}`, s: `${p.t} ${p.aka} ${p.s}` }))]),
    ...lines.map(e => ({ id: e.id, t: lineNames(e).join(' → '), sub: `線・${e.lab}`, s: `${e.lab} ${e.d}`, line: true }))].map(o => ({ ...o, s: o.s.toLowerCase(), lt: o.t.toLowerCase() }));
  const search = words => index.filter(o => words.every(w => o.s.includes(w))).sort((a, b) => (b.lt.startsWith(words[0]) - a.lt.startsWith(words[0])) || (!!a.line - !!b.line));

  /* —— 根拠の欄 —— */
  const link = (id, extra = '') => `<li><a href="#${id}">${extra}${A.esc(nameOf(id))}</a>`;
  const label = href => { // 「foundation.html#overall/idp」を、図番と題に直す
    const [pg, h = ''] = href.split('#'), [a, b] = h.split('/'), s = ARCH.sheets.find(s => s.id === a), i = ARCH.industries.find(i => i.id === a), ax = ARCH.axes.find(x => 'axis-' + x.id === a);
    if (s) return { no: s.no, name: s.short || s.title, title: s.items?.[b]?.title || '図の全体' };
    if (i) return { no: i.no, name: i.name, title: [...(i.add || []), ...(i.change || []), ...(i.keep || [])].find(d => d.key === b)?.title || '共通の構成との違い' };
    if (ax) return { no: '比較', name: '事業の特性', title: `${ax.name}で事業を比べる` };
    return ARCH.problem(`全体図のリンク ${href} の先がない`), null;
  };
  function usesHTML(ids, see = []) {
    const l = A.usesOf(ids); see.forEach(h => { if (!l.some(u => u.href === h)) { const o = label(h); if (o) l.push({ href: h, ...o }); } });
    return `<section><h3>${ids.length > 1 ? 'この枠' : 'この部品'}を扱う図と根拠</h3>${l.length ? `<ul class="gos">${l.map(u => `<li><a href="${u.href}">${A.esc(u.title)}</a><span>${A.esc(u.no)}　${A.esc(u.name)}</span></li>`).join('')}</ul>` : '<p>この部品だけを拡大した図は、まだありません。考え方は、下の枠の説明を見てください。</p>'}</section>`;
  }
  const lineLi = e => `<li><a href="#${e.id}">${glyphHTML(e.dt || e.kind)}<span>${lineNames(e).map(A.esc).join(' → ')}<small>${A.esc(e.lab)}</small></span></a></li>`;
  const linesHTML = f => { const l = f.col.n ? lines.filter(e => e.from === f.id || e.to === f.id || e.fromName && e.to === f.col.id) : []; return l.length ? `<section><h3>つなぎ方</h3><ul class="iol">${l.map(lineLi).join('')}</ul></section>` : ''; };
  const where = f => f.col.n ? `${f.col.n}列目　${f.col.t}（${f.col.q}）` : `${f.col.t}（${f.col.q}）`;
  const frameHTML = f => `<section><h3>この枠の部品（${f.parts.length}）</h3><ul class="pl">${f.parts.map(p => `<li><a href="#${p.id}">${A.esc(p.t)}</a><span>${A.esc(p.s)}</span></li>`).join('')}</ul></section>`;
  function show(open) {
    const h2 = t => `<h2 id="basis-t" tabindex="-1">${t}</h2>`;
    if (!sel) return A.show(`<header><p class="where">この図の全体の考え方</p>${h2(A.esc(M.overview.title))}<p>${A.chips(M.overview)}</p></header>${A.basisHTML(M.overview, {})}<section><h3>省いた線</h3><ul class="om">${M.omitted.map(([a, b]) => `<li><b>${A.esc(a)}</b>${A.esc(b)}</li>`).join('')}</ul></section>`, 'doc', M.overview.title, open);
    if (isLine(sel)) {
      const e = lines.find(l => l.id === sel), t = lineNames(e).map(A.esc).join(' → ');
      return A.show(`<header><p class="where">${e.fromName ? '戻りの線' : '線のつなぎ方'}</p>${h2(t)}</header>${A.lineHTML(defOf(e))}${e.fromName ? '' : `<section><h3>両端の枠</h3><ul class="gos">${[e.from, e.to].map(id => link(id) + '</li>').join('')}</ul></section>`}`, 'own', t, open);
    }
    const { frame: f, part: p } = M.at[sel], doc = f.basis.some(b => b.doc) ? 'doc' : 'own';
    if (p) return A.show(`<header><p class="where">${A.esc(where(f))}</p>${h2(iconHTML(f.ic) + A.esc(p.t))}<p class="ps">${A.esc(p.s)}。${p.aka ? `<small>ほかの呼び方・関わる言葉：${A.esc(p.aka.split(' ').join('、'))}</small>` : ''}</p></header>${usesHTML([p.id], f.see)}
      <section><h3>同じ枠の部品</h3><ul class="gos">${link(f.id)}<span>枠の全体</span></li>${f.parts.filter(q => q !== p).map(q => link(q.id) + '</li>').join('')}</ul></section>${linesHTML(f)}<div class="fof"><p class="where">枠「${A.esc(pl(f.t))}」の考え方</p>${A.basisHTML(f, {})}</div>`, doc, p.t, open);
    A.show(`<header><p class="where">${A.esc(where(f))}</p>${h2(iconHTML(f.ic) + A.esc(pl(f.t)))}<p>${A.chips(f)}</p></header>${frameHTML(f)}${usesHTML([f.id, ...f.parts.map(q => q.id)], f.see)}${A.basisHTML({ ...f, title: pl(f.t) }, {})}${linesHTML(f)}`, doc, pl(f.t), open);
  }
  /* 機能・特性から選んだとき */
  function showEntry(id, open) {
    const fn = ARCH.chapters.functions.find(c => 'fn-' + c.id === id), ax = ARCH.axes.find(a => 'axis-' + a.id === id), o = fn || ax, keep = new Set(o.parts);
    o.parts.forEach(p => M.at[p] || ARCH.problem(`core.js の ${o.name}：枠 ${p} が全体図にない`));
    const l = fn ? ARCH.sheets.filter(s => s.page === 'functions' && s.chapter === fn.id) : [];
    const gos = a => `<ul class="gos">${a.join('')}</ul>`;
    A.show(`<header><p class="where">${fn ? '機能から選ぶ' : '事業の特性から選ぶ'}</p><h2 id="basis-t" tabindex="-1">${A.esc(o.name)}</h2></header>
      <section>${fn ? `<p>${A.esc(fn.about)}。${keep.size ? '図で明るく残っているのが、関わる枠です。' : '図の全体に関わります。'}</p>` : `<p>${A.esc(ax.q)}。${A.esc(ax.what)}</p><p>${A.esc(ax.design)}</p>`}</section>
      ${keep.size ? `<section><h3>関わる枠</h3>${gos([...keep].map(p => link(p) + '</li>'))}</section>` : ''}
      ${fn ? `<section><h3>この機能の図面</h3>${l.length ? gos(l.map(s => `<li><a href="functions.html#${s.id}">${A.esc(s.no)}　${A.esc(s.short || s.title)}</a></li>`)) : '<p>図面はまだありません。</p>'}</section>`
        : [3, 2].map(n => [n, ARCH.industries.filter(i => i.axes[ax.id].lv === n)]).map(([n, a]) => a.length ? `<section><h3>${ARCH.levels[n]}の事業</h3>${gos(a.map(i => `<li><a href="industries.html#${i.id}">${A.esc(i.name)}</a></li>`))}</section>` : '').join('') + `<section>${gos([`<li><a href="industries.html#axis-${ax.id}">${A.esc(ax.name)}で事業を比べる</a></li>`])}</section>`}`, 'nav', o.name, open);
    return keep.size ? keep : null;
  }

  /* —— 列ごとの一覧（スマホの既定）と、定義の表 —— */
  const listHTML = (print) => [...M.cols, M.band].map(c => `<section class="lcol" id="lc-${c.id}"><h2>${c.n ? `${c.n}　` : ''}${A.esc(c.t)}<small>${A.esc(c.q)}</small></h2>${c.frames.map(f => {
    const out = lines.filter(e => e.from === f.id);
    return `<details data-id="${f.id}"${print ? ' open' : ''}><summary>${iconHTML(f.ic, 20)}<b>${A.esc(pl(f.t))}</b><small>部品 ${f.parts.length}</small></summary><p class="ld">${A.esc(f.decide)} <a href="#${f.id}">考え方と根拠</a></p><ul class="pl">${f.parts.map(p => `<li><a href="#${p.id}" data-pid="${p.id}">${A.esc(p.t)}</a><span>${A.esc(p.s)}</span></li>`).join('')}</ul>${out.length ? `<ul class="iol">${out.map(lineLi).join('')}</ul>` : ''}</details>`;
  }).join('')}${c.n && c.n < 8 ? '<p class="nx" aria-hidden="true">↓</p>' : ''}</section>`).join('');
  function defsHTML(print) {
    const ok = e => print || !type || (e.dt || e.kind) === type;
    const groups = M.cols.map(c => [`${c.n}列目「${c.t}」から出る線`, M.edges.filter(e => M.at[e.from].frame.col === c && ok(e))]);
    groups.push(['右から左へ戻る線', M.back.filter(ok)]);
    return groups.filter(([, l]) => l.length).map(([t, l]) => `<h2>${t}</h2>${A.defTable(l.map(defOf), {}, print)}`).join('');
  }

  function init(api) {
    A = api; box = $('.draw', A.main); box.classList.add('mapbox');
    box.innerHTML = `<div class="mtools"><div class="seg" role="group" aria-label="見せ方"><button type="button" data-v="plan">図</button><button type="button" data-v="list">列ごと</button><button type="button" data-v="defs">つなぎ方</button></div>
      <div class="mq"><label class="vh" for="mapq">部品・別名・通信の決まりを探す</label><input id="mapq" type="search" placeholder="部品や通信の決まりを探す（例：MFA、SCIM）" autocomplete="off" aria-controls="mapr"><div id="mapr" hidden></div></div>
      <div class="mz" role="group" aria-label="図の大きさ"><button type="button" data-z="1.5" aria-label="拡大">＋</button><output>30%</output><button type="button" data-z=".667" aria-label="縮小">−</button><button type="button" data-z="0">全体</button><button type="button" class="mw" aria-pressed="false">広げる</button></div></div>
      <div class="mview"><div class="mini" hidden aria-hidden="true"></div></div><div class="mlist"></div><div class="mdefs"></div>
      <div class="mt" role="group" aria-label="渡すものの種類で絞る"><span>線の札</span>${Object.entries(ARCH.kinds).map(([t, o]) => `<button type="button" data-t="${t}" aria-pressed="false" title="${o.what}">${glyphHTML(t)}${o.name}</button>`).join('')}</div>
      <p class="fnote">枠は${frames.length}、部品は${partCount}、線は${lines.length}本です。枠を押すと近づき、部品の名前と通信の決まりが出ます。図はドラッグで動かせます。${matchMedia('(pointer: coarse)').matches ? '2本の指で広げると、大きくなります。' : 'Ctrl キーを押しながらホイールを回しても、大きさが変わります。'}</p>`;
    const view = $('.mview', box); svg = draw(); cam = $('.cam', svg); view.prepend(svg);
    $('.mini', box).append(el('svg', { viewBox: `0 0 ${W} ${H}` }, ...frames.map(f => el('rect', { x: pos[f.id].x, y: pos[f.id].y, width: pos[f.id].w, height: pos[f.id].h })), el('rect', { class: 'vr' })));
    $('.mlist', box).innerHTML = `<nav class="lnav" aria-label="列へ移る">${M.cols.map(c => `<button type="button" data-lc="${c.id}">${c.n} ${c.t}</button>`).join('')}</nav>${listHTML()}`;
    $$('[data-lc]', box).forEach(b => b.onclick = () => $('#lc-' + b.dataset.lc).scrollIntoView());
    const setView = v => { box.dataset.view = v; $$('[data-v]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); if (v === 'plan') apply(); if (v === 'defs') $('.mdefs', box).innerHTML = defsHTML(); };
    $$('[data-v]', box).forEach(b => b.onclick = () => setView(b.dataset.v));
    $$('[data-z]', box).forEach(b => b.onclick = () => +b.dataset.z ? zoom(+b.dataset.z) : fit());
    const wide = on => { document.body.classList.toggle('mapwide', on); $('.mw', box).setAttribute('aria-pressed', on); scrollTo(0, 0); requestAnimationFrame(fit); };
    $('.mw', box).onclick = () => wide(!document.body.classList.contains('mapwide'));
    $$('.mt button', box).forEach(b => b.onclick = () => { type = type === b.dataset.t ? null : b.dataset.t; paint(); });

    const q = $('#mapq'), res = $('#mapr');
    q.oninput = () => {
      const w = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), l = w.length ? search(w) : [];
      res.hidden = !w.length;
      res.innerHTML = !w.length ? '' : l.length ? `<p>${l.length}件</p><ul>${l.slice(0, 40).map(o => `<li><a href="#${o.id}">${A.esc(o.t)}<small>${A.esc(o.sub)}</small></a></li>`).join('')}</ul>` : '<p>見つかりません。別の呼び方で試してください。</p>';
      if (box.dataset.view === 'plan' && w.length) fit();
      paint();
    };
    q.onkeydown = e => { if (e.key === 'Escape') { q.value = ''; q.oninput(); e.stopPropagation(); } if (e.key === 'ArrowDown') { e.preventDefault(); $('a', res)?.focus(); } };
    res.onkeydown = e => { const l = $$('a', res), i = l.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); l[i + 1]?.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (l[i - 1] || q).focus(); } if (e.key === 'Escape') { res.hidden = true; q.focus(); e.stopPropagation(); } };
    res.onclick = e => { if (e.target.closest('a')) { q.value = ''; res.hidden = true; paint(); } };
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.mq')) res.hidden = true; });
    q.onfocus = () => { if (q.value) res.hidden = false; };

    /* 1本の指かマウスで移動、2本の指で拡大。4px 動くまでは「押した」とみなす */
    const pts = new Map(); let moved = false, gap = 0;
    svg.onpointerdown = e => { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = false; if (pts.size === 2) { const [a, b] = [...pts.values()]; gap = Math.hypot(a[0] - b[0], a[1] - b[1]); moved = true; } };
    svg.onpointermove = e => {
      const p = pts.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p[0], dy = e.clientY - p[1];
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) { moved = true; svg.setPointerCapture(e.pointerId); svg.classList.add('drag'); }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]), r = svg.getBoundingClientRect(); zoom(g / gap, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); gap = g; }
      else { x += dx; y += dy; apply(); }
    };
    svg.onpointerup = svg.onpointercancel = e => { pts.delete(e.pointerId); svg.classList.remove('drag'); };
    svg.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = svg.getBoundingClientRect(); zoom(Math.exp(-e.deltaY / 300), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    const open = id => { if (location.hash === '#' + id) go(id, false, true); else location.hash = id; };
    svg.addEventListener('click', e => {
      if (moved) { moved = false; return; }
      const t = near && e.target.closest('.mp') || e.target.closest('.mf') || e.target.closest('.ml,.mlab');
      if (t) open(t.dataset.id); else if (sel) open('');
    });
    svg.addEventListener('keydown', e => {
      if (e.key === '+' || e.key === ';') return zoom(1.4); if (e.key === '-') return zoom(1 / 1.4); if (e.key === '0') return fit();
      if (e.key === 'Enter' && focus) { e.preventDefault(); return open(focus); }
      const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (!d) return;
      e.preventDefault();
      const c = id => [pos[id].x + pos[id].w / 2, pos[id].y + pos[id].h / 2], [a, b] = c(focus ||= 'staff');
      const n = frames.map(f => [f.id, ...c(f.id)]).map(([id, u, v]) => [id, (u - a) * d[0] + (v - b) * d[1], Math.abs((u - a) * d[1]) + Math.abs((v - b) * d[0])]).filter(o => o[1] > 5).sort((p, r) => p[1] + p[2] * 2 - r[1] - r[2] * 2)[0];
      if (n) focus = n[0];
      $$('.mf', svg).forEach(g => g.classList.toggle('fc', g.dataset.id === focus)); $('#basis-live').textContent = nameOf(focus);
      if (near) bring(focus);
    });
    let focus = null;
    svg.onblur = () => $$('.mf.fc', svg).forEach(g => g.classList.remove('fc'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('mapwide') && !A.panel.classList.contains('open')) wide(false); });
    new ResizeObserver(() => box.dataset.view === 'plan' && apply()).observe(svg);
    const first = () => setView(A.narrow.matches ? 'list' : 'plan'); first(); k = 0; apply(); A.narrow.addEventListener('change', first);
    $('#tb').innerHTML = `<dl class="tb"><div><dt>図番</dt><dd>A-00</dd></div><div class="wide"><dt>図の題</dt><dd>全体の論理構成図</dd></div><div class="wide"><dt>根拠の内訳</dt><dd>枠 ${frames.length}：すべてに一次文書の根拠があります。部品の選び方と線の方式は、本教材の設計です</dd></div><div><dt>確認日</dt><dd>2026-12-31</dd></div></dl>`;
  }

  function go(id, first, force) {
    const entry = /^(fn|axis)-/.test(id);
    $$('#entry a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if (entry) { sel = null; type = null; const keep = showEntry(id, true); fit(); paint(keep); return; }
    sel = M.at[id] || lines.some(l => l.id === id) ? id : null;
    if (id && !sel) ARCH.problem(`全体図に ${id} がない`);
    paint(); show(!!sel); if (sel) bring(sel); else A.closePanel();
  }

  /* 印刷：全体の絵、枠ごとの考え方と部品、線の定義を全部出す */
  function print() {
    const a = document.createElement('article'), s = draw();
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.classList.add('far');
    a.innerHTML = `<h2>A-00　${A.esc(M.title)}</h2><p>${A.esc(M.lead)}</p><div class="draw"></div><div class="pi"><h3>${A.esc(M.overview.title)}</h3>${A.basisHTML(M.overview, {})}</div>${frames.map(f => `<div class="pi"><h3>${A.esc(pl(f.t))}</h3><p>${A.esc(where(f))}</p><ul>${f.parts.map(p => `<li>${A.esc(p.t)}：${A.esc(p.s)}</li>`).join('')}</ul>${A.basisHTML({ ...f, title: pl(f.t) }, {})}</div>`).join('')}<div class="pi"><h3>つなぎ方の定義</h3>${defsHTML(true)}</div>`;
    $('.draw', a).append(s);
    lines.forEach(e => A.lineHTML(defOf(e))); frames.forEach(f => usesHTML([f.id], f.see));
    if (partCount < 100) ARCH.problem('全体図の部品が100に足りない');
    lines.forEach(e => ['lab', 'd', 'a', 'f', 'w'].forEach(q => e[q] || ARCH.problem(`全体図の線 ${e.id} に ${q} がない`)));
    [...ARCH.chapters.functions, ...ARCH.axes].forEach(o => o.parts.forEach(p => M.at[p] || ARCH.problem(`core.js の ${o.name}：枠 ${p} が全体図にない`)));
    return a;
  }
  return { init, go, print };
})();
