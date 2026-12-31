/* figure.js — 図をデータから SVG で描く。座標の決まりは ../README.md。 */
ARCH.figure = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const M = 15; // 図面の枠（位置の目盛り）の幅
  const el = (n, a = {}, ...kids) => {
    const e = document.createElementNS(NS, n);
    for (const [k, v] of Object.entries(a)) if (v != null && v !== false) e.setAttribute(k, v);
    for (const k of kids) if (k != null) e.append(k);
    return e;
  };
  const ctx = document.createElement('canvas').getContext('2d');
  const FF = '"Noto Sans JP","Yu Gothic UI",Meiryo,sans-serif';
  const width = (s, size, w = 400) => { ctx.font = `${w} ${size}px ${FF}`; return ctx.measureText(s).width; };
  const seg = window.Intl?.Segmenter ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
  const NOHEAD = /^[、。・）」』】〉ー～〜っゃゅょァィゥェォッャュョ,.)\]:;!?！？]/;
  const NOTAIL = /[（「『【〈(\[]$/;

  function wrap(text, max, size, w) {
    const out = [];
    for (const para of String(text).split('\n')) {
      const units = [];
      for (const p of seg ? [...seg.segment(para)].map(x => x.segment) : [...para]) {
        const last = units[units.length - 1];
        if (last && (NOHEAD.test(p) || NOTAIL.test(last))) units[units.length - 1] += p; else units.push(p);
      }
      let line = '';
      for (const u of units) {
        if (line && width(line + u, size, w) > max) { out.push(line.trimEnd()); line = u.trimStart(); }
        else line += u;
      }
      if (line) out.push(line);
    }
    return out;
  }

  /* アイコン。Fluent は形を埋め込み、色は文字に合わせる。クラウドの公式アイコンは、変えずに画像として置く */
  const cloudSrc = ic => { const [k, n] = ic.split(':'); return `icons/${k}/${n.replace(/[^\w.-]/g, '-')}.svg`; };
  const known = ic => ic.includes(':') || ARCH.icons[ic] || (ARCH.problem(`アイコン ${ic} が js/icons.js にない（scripts/icons.py を動かす）`), false);
  const iconEl = (ic, x, y, size) => !known(ic) ? null : ic.includes(':')
    ? el('image', { href: cloudSrc(ic), x, y, width: size, height: size, class: 'cic' })
    : el('path', { d: ARCH.icons[ic][1], class: 'ic', transform: `translate(${x} ${y}) scale(${size / ARCH.icons[ic][0]})` });
  const iconHTML = (ic, size = 18) => !ic || !known(ic) ? '' : ic.includes(':')
    ? `<img class="cic" src="${cloudSrc(ic)}" width="${size + 10}" height="${size + 10}" alt="">`
    : `<svg class="ic" viewBox="0 0 ${ARCH.icons[ic][0]} ${ARCH.icons[ic][0]}" width="${size}" height="${size}" aria-hidden="true"><path d="${ARCH.icons[ic][1]}"/></svg>`;

  /* 渡すものの種類の印。色だけに頼らず、形でも見分ける */
  const GLYPH = { biz: 'M5 1.2a3.8 3.8 0 1 0 .01 0Z', id: 'M5 .8 9.4 9H.6Z', ctl: 'M1.2 1.2h7.6v7.6H1.2Z', log: 'M0 3h10v4H0Z', info: 'M5 0 10 5 5 10 0 5Z' };
  const glyphHTML = k => `<svg class="gl dt-${k}" viewBox="0 0 10 10" width="11" height="11" aria-hidden="true"><path d="${GLYPH[k]}"/></svg>`;
  const DT = { data: 'biz', auth: 'id', mgmt: 'ctl', oneway: 'log', radio: 'biz' };
  /* 線の定義。e.if は ifs の名前か、定義そのもの */
  const defOf = (f, e) => typeof e.if === 'string' ? f.ifs?.[e.if] || (ARCH.problem(`つなぎ方の定義 ${e.if} がない`), null) : e.if || null;
  const dtOf = (f, e) => e.dt || defOf(f, e)?.dt || DT[e.kind || 'data'];

  const KINDS = { auth: '認証', data: '業務の通信', mgmt: '管理と記録', radio: '無線の回線', oneway: '一方向の記録', step: '進む順' };

  /* flow（レーンを横に並べ、手順を上から下へ進める図）を diagram に直す */
  function fromFlow(f) {
    const W = 860, left = f.steps.some(s => s.time) ? 82 : 0, lw = (W - left) / f.lanes.length;
    const nw = Math.min(lw - 24, f.nw || 190), nh = f.nh || 62, gap = 26;
    const row = []; let r = -1;
    f.steps.forEach((s, i) => { if (!s.same || i === 0) r++; row[i] = r; });
    const H = 40 + (r + 1) * (nh + gap) + 4;
    const zones = f.lanes.map((l, i) => ({ id: 'lane' + i, x: left + i * lw + 4, y: 0, w: lw - 8, h: H, t: typeof l === 'string' ? l : l.t, tone: l.tone, ic: l.ic }));
    const nodes = f.steps.map((s, i) => ({ ...s, id: s.id || 's' + i, x: left + s.lane * lw + (lw - nw) / 2, y: 40 + row[i] * (nh + gap), w: nw, h: nh }));
    const edges = f.edges || nodes.slice(1).map((n, i) => ({ from: nodes[i].id, to: n.id, kind: 'step' }));
    const texts = f.steps.map((s, i) => s.time && !s.same && { x: left - 10, y: 40 + row[i] * (nh + gap) + nh / 2, t: s.time, anchor: 'end' }).filter(Boolean);
    return { w: W, h: H, zones, nodes, edges, texts, legend: f.legend, ifs: f.ifs, ordered: true };
  }

  const norm = f => f.type === 'flow' ? fromFlow(f) : f;

  function route(a, b, e) {
    const cx = o => o.x + o.w / 2, cy = o => o.y + o.h / 2;
    let fs = e.fs, ts = e.ts;
    const right = b.x >= a.x + a.w, left = a.x >= b.x + b.w, below = b.y >= a.y + a.h, above = a.y >= b.y + b.h;
    if (!fs && !ts && e.kind === 'step' && below && !(cx(a) === cx(b))) { fs = cx(b) > cx(a) ? 'r' : 'l'; ts = 't'; }
    if (!fs) fs = right ? 'r' : left ? 'l' : below ? 'b' : above ? 't' : 'r';
    if (!ts) ts = right ? 'l' : left ? 'r' : below ? 't' : above ? 'b' : 'l';
    const pt = (o, s, p, other) => {
      const v = s === 'l' || s === 'r';
      let t = p;
      if (t == null) { // 向かい合う辺が重なるなら、まっすぐ引ける位置を選ぶ
        const [o0, o1, q0, q1] = v ? [o.y, o.y + o.h, other.y, other.y + other.h] : [o.x, o.x + o.w, other.x, other.x + other.w];
        const lo = Math.max(o0, q0), hi = Math.min(o1, q1);
        t = hi - lo > 12 ? ((lo + hi) / 2 - o0) / (o1 - o0) : .5;
      }
      return s === 'l' ? [o.x, o.y + o.h * t] : s === 'r' ? [o.x + o.w, o.y + o.h * t]
        : s === 't' ? [o.x + o.w * t, o.y] : [o.x + o.w * t, o.y + o.h];
    };
    const p0 = pt(a, fs, e.fp, b), p1 = pt(b, ts, e.tp, a);
    if (e.fp != null && e.tp == null && !e.via) { // 出る位置を決めたら、受ける側も同じ高さに寄せる
      if ((fs === 'r' || fs === 'l') && p0[1] > b.y + 6 && p0[1] < b.y + b.h - 6) p1[1] = p0[1];
      if ((fs === 'b' || fs === 't') && p0[0] > b.x + 6 && p0[0] < b.x + b.w - 6) p1[0] = p0[0];
    }
    if (e.via) return [p0, ...e.via, p1];
    const H = s => s === 'l' || s === 'r';
    if (H(fs) && H(ts)) {
      if (Math.abs(p0[1] - p1[1]) < 1) return [p0, p1];
      const mx = e.mid != null ? e.mid : (p0[0] + p1[0]) / 2;
      return [p0, [mx, p0[1]], [mx, p1[1]], p1];
    }
    if (!H(fs) && !H(ts)) {
      if (Math.abs(p0[0] - p1[0]) < 1) return [p0, p1];
      const my = e.mid != null ? e.mid : (p0[1] + p1[1]) / 2;
      return [p0, [p0[0], my], [p1[0], my], p1];
    }
    return H(fs) ? [p0, [p1[0], p0[1]], p1] : [p0, [p0[0], p1[1]], p1];
  }

  let uid = 0;
  /* opt: { items, title, onpick } */
  function svg(fig, opt) {
    const f = norm(fig), id = 'f' + (++uid), items = opt.items || {};
    const W = f.w, H = f.h;
    const root = el('svg', { viewBox: `${-M} ${-M} ${W + 2 * M} ${H + 2 * M}`, class: 'fig', role: 'group', 'aria-label': opt.title + '（図）', 'data-w': W + 2 * M });
    const defs = el('defs');
    for (const k of Object.keys(KINDS)) defs.append(el('marker', { id: `${id}-${k}`, class: 'mk ' + k, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' }, el('path', { d: 'M1 1 9 5 1 9', fill: 'none' })));
    root.append(defs);

    // 図面の枠と位置の目盛り
    const cols = Math.max(4, Math.round(W / 145)), rows = Math.max(2, Math.round(H / 150));
    const fr = el('g', { class: 'frame', 'aria-hidden': 'true' });
    fr.append(el('rect', { x: -M + .5, y: -M + .5, width: W + 2 * M - 1, height: H + 2 * M - 1 }), el('rect', { x: .5, y: .5, width: W - 1, height: H - 1 }));
    for (let i = 0; i < cols; i++) {
      const x = (i + .5) * W / cols;
      fr.append(el('text', { x, y: -3.6 }, String(i + 1)));
      if (i) fr.append(el('path', { d: `M${i * W / cols} ${-M}V0M${i * W / cols} ${H}V${H + M}` }));
    }
    for (let i = 0; i < rows; i++) {
      fr.append(el('text', { x: -M / 2, y: (i + .5) * H / rows + 4 }, String.fromCharCode(65 + i)));
      if (i) fr.append(el('path', { d: `M${-M} ${i * H / rows}H0M${W} ${i * H / rows}H${W + M}` }));
    }
    root.append(fr);
    const at = o => String.fromCharCode(65 + Math.min(rows - 1, Math.max(0, Math.floor((o.y + o.h / 2) / H * rows)))) + '-' + (1 + Math.min(cols - 1, Math.max(0, Math.floor((o.x + o.w / 2) / W * cols))));

    const box = {}; const pos = {};
    [...(f.zones || []), ...(f.nodes || [])].forEach(o => { if (box[o.id]) ARCH.problem(`${opt.title}：図の id ${o.id} が重複`); box[o.id] = o; });
    const pickable = (g, key, label) => {
      if (!key) return g;
      if (!items[key]) { ARCH.problem(`${opt.title}：項目 ${key} がない`); return g; }
      g.dataset.item = key; g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-pressed', 'false');
      g.setAttribute('aria-label', `${items[key].n ? items[key].n + '番 ' : ''}${label}。${items[key].title}の根拠を開く`);
      g.classList.add('pick');
      return g;
    };
    const lines = (arr, x, y, lh, cls, anchor = 'middle') => {
      const t = el('text', { x, y, class: cls, 'text-anchor': anchor });
      arr.forEach((s, i) => t.append(el('tspan', { x, dy: i ? lh : 0 }, s)));
      return t;
    };
    const balloon = (x, y, key) => {
      const it = items[key]; if (!it?.n) return null;
      const own = !it.basis?.some(b => b.doc);
      const g = el('g', { class: 'bal' + (own ? ' own' : ''), 'aria-hidden': 'true' });
      g.append(own ? el('rect', { x: x - 9.5, y: y - 9.5, width: 19, height: 19, rx: 3 }) : el('circle', { cx: x, cy: y, r: 10.5 }), el('text', { x, y: y + 4.3, 'text-anchor': 'middle' }, String(it.n)));
      return g;
    };

    for (const z of f.zones || []) {
      const g = el('g', { class: 'zone ' + (z.tone || ''), 'data-id': z.id });
      g.append(el('rect', { x: z.x, y: z.y, width: z.w, height: z.h, class: 'zr' }));
      let zx = (z.tx ?? z.x + 10) + (z.item && items[z.item]?.n ? 20 : 0);
      if (z.ic) { const i = iconEl(z.ic, zx - 1, z.y + 7, 16); if (i) g.append(i); zx += 19; }
      if (z.t) g.append(el('text', { x: zx, y: z.y + 20, class: 'zt' }, z.t));
      if (z.t && width(z.t, 13, 700) + (z.ic ? 19 : 0) > z.w - 14) ARCH.problem(`${opt.title}：区画「${z.t}」の見出しがはみ出す`);
      const bb = z.item && balloon((z.tx ?? z.x + 10) + 6, z.y + 15.5, z.item); if (bb) g.append(bb);
      root.append(pickable(g, z.item, z.t || ''));
      if (z.item) pos[z.item] ??= at(z);
    }

    const labels = [];
    for (const e of f.edges || []) {
      const a = box[e.from], b = box[e.to];
      if (!a || !b) { ARCH.problem(`${opt.title}：線 ${e.from}→${e.to} の端がない`); continue; }
      const p = route(a, b, e), kind = e.kind || 'data', d = 'M' + p.map(q => q.map(n => Math.round(n * 10) / 10).join(' ')).join('L');
      const g = el('g', { class: 'edge ' + kind, 'data-from': e.from, 'data-to': e.to });
      const def = defOf(f, e), pick = e.item || opt.lineKey?.(e);
      if (opt.strict && kind !== 'step' && !def) ARCH.problem(`${opt.title}：線 ${e.from}→${e.to} に、つなぎ方の定義（if）がない`);
      const m = `url(#${id}-${kind})`;
      if (pick) g.append(el('path', { d, class: 'hit' }));
      g.append(el('path', { d, class: 'ln', 'marker-end': e.arrow === 'none' ? null : m, 'marker-start': e.arrow === 'both' ? m : null }));
      root.append(pickable(g, pick, `${a.t || ''}から${b.t || ''}への線${e.lab ? '（' + e.lab + '）' : ''}`));
      if (pick) pos[pick] ??= at({ x: p[0][0], y: p[0][1], w: p.at(-1)[0] - p[0][0], h: p.at(-1)[1] - p[0][1] });
      if (e.lab || e.mark) {
        let best = 0, L = -1;
        for (let i = 0; i < p.length - 1; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) + (p[i][1] === p[i + 1][1] ? 8 : 0); if (l > L) { L = l; best = i; } }
        const s = e.seg ?? best, t = e.lt ?? .5;
        const x = e.lp ? e.lp[0] : p[s][0] + (p[s + 1][0] - p[s][0]) * t, y = e.lp ? e.lp[1] : p[s][1] + (p[s + 1][1] - p[s][1]) * t;
        labels.push([e, x, y, p[s][1] === p[s + 1][1]]);
      }
    }

    for (const n of f.nodes || []) {
      const g = el('g', { class: 'node ' + (n.tone || ''), 'data-id': n.id });
      const pad = 9, w = n.w - pad * 2, big = n.ic?.includes(':') ? 30 : 18;
      let T = wrap(n.t, w, 13.5, 700);
      const S = n.s ? wrap(n.s, w, 12.3) : [];
      const tagRows = []; let row = [], rw = 0;
      for (const t of n.tags || []) { const tw = width(t, 11.8) + 12; if (row.length && rw + tw + 4 > w + 6) { tagRows.push(row); row = []; rw = 0; } row.push([t, tw]); rw += tw + 4; }
      if (row.length) tagRows.push(row);
      const base = T.length * 17.5 + (S.length ? 2 + S.length * 15.8 : 0) + (tagRows.length ? 5 + tagRows.length * 21 : 0);
      // アイコンは見出しの上。高さが足りなければ、見出しの左に小さく置く
      const top = n.ic && base + big + 4 <= n.h - (n.flag ? 12 : 6), side = n.ic && !top;
      if (side) { const t2 = wrap(n.t, n.w - 25, 13.5, 700); if (t2.length > T.length) ARCH.problem(`${opt.title}：箱「${n.t}」にアイコンが入らない`); else T = t2; }
      const h = (top ? big + 4 : 0) + T.length * 17.5 + (S.length ? 2 + S.length * 15.8 : 0) + (tagRows.length ? 5 + tagRows.length * 21 : 0);
      if (h > n.h - 6 || [...T].some(s => width(s, 13.5, 700) > n.w - 6)) ARCH.problem(`${opt.title}：箱「${n.t}」の文字がはみ出す（必要な高さ ${Math.ceil(h + 8)}）`);
      g.append(el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: n.round ? n.h / 2 : 2, class: 'nr' }));
      let y = n.y + (n.h - h) / 2 + 13.6; const cx = n.x + n.w / 2;
      if (top) { const i = iconEl(n.ic, cx - big / 2, y - 13.6, big); if (i) g.append(i); y += big + 4; }
      if (side) { const tw0 = Math.max(...T.map(s => width(s, 13.5, 700))), i = iconEl(n.ic, cx - (tw0 + 19) / 2, y - 13 + (T.length - 1) * 8.7, 16); if (i) g.append(i); }
      g.append(lines(T, cx + (side ? 9.5 : 0), y, 17.5, 'nt')); y += T.length * 17.5;
      if (S.length) { g.append(lines(S, cx, y + 1, 15.8, 'ns')); y += S.length * 15.8 + 2; }
      y += -13.6 + 5;
      for (const r of tagRows) {
        let x = cx - (r.reduce((a, [, tw]) => a + tw + 4, -4)) / 2;
        for (const [t, tw] of r) { g.append(el('rect', { x, y, width: tw, height: 18, class: 'tr' }), el('text', { x: x + tw / 2, y: y + 13, class: 'tt', 'text-anchor': 'middle' }, t)); x += tw + 4; }
        y += 21;
      }
      /* 区画の見出しに同じ番号があれば、箱には重ねて出さない（丸が重なって読めなくなる） */
      const said = n.item && (f.zones || []).some(z => z.item === n.item && n.x >= z.x && n.y >= z.y && n.x < z.x + z.w && n.y < z.y + z.h);
      const bb = n.item && !said && balloon(n.x + 1, n.y + 1, n.item); if (bb) g.append(bb);
      if (n.flag) { const fw = width(n.flag, 11.5, 700) + 10; g.append(el('rect', { x: n.x + n.w - fw - 5, y: n.y - 13, width: fw, height: 17, class: 'fr' }), el('text', { x: n.x + n.w - 5 - fw / 2, y: n.y - .4, class: 'ft', 'text-anchor': 'middle' }, n.flag)); }
      root.append(pickable(g, n.item, n.t));
      if (n.item) pos[n.item] ??= at(n);
    }

    for (const [e, x, y, flat] of labels) {
      const dt = dtOf(f, e), typed = !!defOf(f, e);
      const g = el('g', { class: 'lab ' + (e.kind || 'data') + (typed ? ' dt-' + dt : ''), 'data-from': e.from, 'data-to': e.to });
      let tx = x;
      if (e.mark && e.item && items[e.item]?.n) {
        const lw = e.lab ? width(e.lab, 11.8) + (typed ? 19 : 8) : 0;
        g.append(balloon(x - lw / 2, y, e.item)); tx = x - lw / 2 + 12 + lw / 2; g.dataset.of = e.item;
      }
      if (e.lab) {
        const gw = typed ? 11 : 0, lw = width(e.lab, 11.8) + 4 + gw, ly = flat && !e.on && !e.mark ? y - 11 : y;
        g.append(el('rect', { x: tx - lw / 2, y: ly - 8, width: lw, height: 16, class: 'lb' }), el('text', { x: tx + gw / 2, y: ly + 4.2, class: 'lt', 'text-anchor': 'middle' }, e.lab));
        if (typed) g.append(el('path', { d: GLYPH[dt], class: 'gp', transform: `translate(${tx - lw / 2 + 1.5} ${ly - 4.3}) scale(.86)` }));
      }
      root.append(g);
    }
    for (const t of f.texts || []) root.append(el('text', { x: t.x, y: t.y, class: 'free', 'text-anchor': t.anchor || 'start' }, t.t));
    return { node: root, pos };
  }

  /* 凡例。使った線の種類だけ出す。f.legend で名前を上書きできる */
  function legend(fig, items) {
    const f = norm(fig), used = [...new Set((f.edges || []).map(e => e.kind || 'data'))].filter(k => k !== 'step' || f.legend?.step);
    const name = k => f.legend?.[k] || KINDS[k];
    const out = used.map(k => `<li><svg viewBox="0 0 40 10" class="lgl" aria-hidden="true"><g class="edge ${k}"><path class="ln" d="M1 5H38"/></g></svg>${name(k)}</li>`);
    const dts = [...new Set((f.edges || []).filter(e => e.lab && defOf(f, e)).map(e => dtOf(f, e)))];
    out.push(...Object.keys(ARCH.kinds).filter(k => dts.includes(k)).map(k => `<li class="dt-${k}">${glyphHTML(k)}${ARCH.kinds[k].name}</li>`));
    const tones = new Set((f.nodes || []).map(n => n.tone));
    for (const [t, d] of [['add', 'この環境で足す部品'], ['change', '設計を変える部品'], ['keep', '切れても動かす部分']]) if (tones.has(t)) out.push(`<li><i class="lgb ${t}"></i>${f.legend?.[t] || d}</li>`);
    const all = Object.values(items || {}).filter(i => i.n && !i.auto);
    if (all.some(i => i.basis?.some(b => b.doc))) out.push('<li><i class="lgn">1</i>一次文書の根拠がある</li>');
    if (all.some(i => !i.basis?.some(b => b.doc))) out.push('<li><i class="lgn own">1</i>本教材の設計だけ</li>');
    return `<ul class="legend">${out.join('')}</ul>`;
  }

  /* 狭い画面：区画ごとに縦へ積み、線は「どこへ・何で」の行に直す */
  function stack(fig, items, esc) {
    const f = norm(fig), zs = f.zones || [], ns = f.nodes || [];
    const name = {}; [...zs, ...ns].forEach(o => name[o.id] = String(o.t || '').replace(/\n/g, ''));
    const inside = (n, z) => n.x + n.w / 2 > z.x && n.x + n.w / 2 < z.x + z.w && n.y + n.h / 2 > z.y && n.y + n.h / 2 < z.y + z.h;
    const home = n => zs.filter(z => inside(n, z)).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    const num = k => { const i = items[k]; return i?.n ? `<i class="lgn${i.basis?.some(b => b.doc) ? '' : ' own'}">${i.n}</i>` : ''; };
    const link = e => `<li>${e.arrow === 'both' ? '⇄' : '→'} ${esc(name[e.to])}${e.lab || f.ifs?.[e.if]?.p ? `<small>${esc(e.lab || f.ifs[e.if].p)}</small>` : ''}</li>`;
    const card = n => {
      const outs = (f.edges || []).filter(e => e.from === n.id);
      const tag = items[n.item] ? 'button' : 'div';
      return `<li><${tag} class="sn ${n.tone || ''}"${items[n.item] ? ` type="button" data-item="${n.item}" aria-pressed="false"` : ''}><b>${num(n.item)}${iconHTML(n.ic)}${esc(name[n.id])}${n.flag ? `<em>${esc(n.flag)}</em>` : ''}</b>${n.time ? `<span>${esc(n.time)}</span>` : ''}${n.s ? `<span>${esc(n.s.replace(/\n/g, ''))}</span>` : ''}${n.tags ? `<span class="stags">${n.tags.map(t => `<u>${esc(t)}</u>`).join('')}</span>` : ''}</${tag}>${outs.length && !f.ordered ? `<ul class="so">${outs.map(link).join('')}</ul>` : ''}</li>`;
    };
    if (f.ordered) return `<ol class="stack ordered">${ns.map(n => { const z = home(n); return card({ ...n, s: (z ? `【${name[z.id]}】` : '') + (n.s || '') }); }).join('')}</ol>`;
    const groups = zs.map(z => [z, ns.filter(n => home(n) === z)]).filter(([z, a]) => a.length || z.item || (f.edges || []).some(e => e.from === z.id));
    const free = ns.filter(n => !home(n)); if (free.length) groups.push([{ id: '', t: 'そのほか' }, free]);
    return `<div class="stack">${groups.map(([z, a]) => {
      const outs = (f.edges || []).filter(e => e.from === z.id);
      const h = items[z.item] ? `<button type="button" class="szt" data-item="${z.item}" aria-pressed="false">${num(z.item)}${iconHTML(z.ic)}${esc(name[z.id])}</button>` : `<p class="szt">${iconHTML(z.ic)}${esc(z.t)}</p>`;
      return `<section class="sz ${z.tone || ''}">${h}${a.length ? `<ul>${a.map(card).join('')}</ul>` : ''}${outs.length ? `<ul class="so">${outs.map(link).join('')}</ul>` : ''}</section>`;
    }).join('')}</div>`;
  }

  /* つなぎ方の定義の一覧。同じ定義の線は、送り元と宛先をまとめて1件にする */
  const flat = s => String(s || '').replace(/\n/g, '');
  function defs(fig) {
    const f = norm(fig), name = {}, by = new Map();
    [...(f.zones || []), ...(f.nodes || [])].forEach(o => name[o.id] = flat(o.t));
    (f.edges || []).forEach((e, i) => {
      const d = defOf(f, e); if (!d) return;
      const k = typeof e.if === 'string' ? e.if : 'e' + i;
      if (!by.has(k)) by.set(k, { key: k, ...d, dt: dtOf(f, e), lines: [], ids: [], item: null });
      const g = by.get(k); g.lines.push([name[e.from], name[e.to], e.arrow]); g.ids.push(e.from, e.to); g.item ??= e.item;
    });
    return [...by.values()];
  }
  const defKey = (f, e) => !e.if ? null : 'if-' + (typeof e.if === 'string' ? e.if : 'e' + f.edges.indexOf(e));

  return { svg, legend, stack, defs, defKey, norm, wrap, width, el, iconEl, iconHTML, glyphHTML, GLYPH };
})();
