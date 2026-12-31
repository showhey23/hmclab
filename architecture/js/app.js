/* app.js — 図面・根拠の欄・切り替え・URL・印刷。データファイルの後に読み込む。 */
(() => {
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PAGES = { foundation: 'foundation.html', functions: 'functions.html', industries: 'industries.html' };
  const narrow = matchMedia('(max-width: 760px)'), sheetMode = matchMedia('(max-width: 1080px)');
  const main = $('#main'), panel = $('#basis'), pbody = $('#basis-body');
  let cur = null, key = null, back = null; // cur: 表示中の図面。key: 選んでいる項目

  /* 文の中の記法：{{項目|文}} [文](リンク) **強調** */
  const rich = (s, items = {}) => (/\]\(/.test(s) ? esc(s) : esc(s).replace(/\b[A-Z]{2,3}-\d+(\(\d+\))?/g, '<span class="nb">$&</span>'))
    .replace(/\{\{([\w-]+)\|([^}]+)\}\}/g, (_, k, t) => items[k]
      ? `<button type="button" class="ref" data-item="${k}" aria-pressed="false">${t}${items[k].n ? `<sup>${items[k].n}</sup>` : ''}</button>`
      : (ARCH.problem(`本文の項目 ${k} がない`), t))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/(<button[^>]*class="ref"(?:(?!<\/button>)[^])*<\/button>)([、。・」）]+)/g, '<span class="nw">$1$2</span>') // 句読点が行の頭に来るのを防ぐ
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');

  const isDoc = i => i.basis?.some(b => b.doc), isOwn = i => !isDoc(i) || i.basis?.some(b => b.own), isOpen = i => i.basis?.some(b => b.open);
  const chips = i => (isDoc(i) ? '<span class="kind doc">一次文書の根拠</span>' : '') + (isOwn(i) ? '<span class="kind own">本教材の設計</span>' : '') + (isOpen(i) ? '<span class="kind open">未確認あり</span>' : '');

  /* 根拠の欄の中身。順番は、決めたこと→考察→根拠→解釈→ほかの選択肢→残るリスク→原文 */
  function basisHTML(it, items) {
    const R = s => rich(s, items), h = (t, b) => b ? `<section><h3>${t}</h3>${b}</section>` : '';
    const para = v => v ? (Array.isArray(v) ? v : [v]).map(x => `<p>${R(x)}</p>`).join('') : '';
    const bs = (it.basis || []).map(b => {
      if (b.own) return `<li class="own"><b>本教材の設計</b><p>${R(b.own)}</p></li>`;
      if (b.open) return `<li class="open"><b>未確認</b><p>${R(b.open)}</p>${b.url ? `<p class="go1"><a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.urlName || '掲載ページ')}</a><span class="u">${esc(b.url)}</span></p>` : ''}</li>`;
      const d = ARCH.docList[b.doc];
      if (!d) { ARCH.problem(`出典 ${b.doc} が登録されていない`); return ''; }
      if (b.q && b.q.trim().split(/\s+/).length > 14) ARCH.problem(`引用が14語を超える：${b.q}`);
      const u = ARCH.whereUrl(b), f = ARCH.forces[b.force || d.force], id = `「${it.title}」の ${b.doc} ${b.at}`;
      if (!u) ARCH.problem(`${id}：URL が案内のページ止まり（pdf・u・sec のどれかが要る）`);
      if (!f) ARCH.problem(`${id}：要求の強さ（force）がない`);
      if (!b.read && !it.read) ARCH.problem(`${id}：本教材の解釈（read）がない`);
      return `<li class="doc"><b>${esc(d.name)}</b><p class="at"><a href="${esc(u || d.url)}" target="_blank" rel="noopener">${esc(b.at)}</a><span class="u">${esc(u || d.url)}</span></p>
        <h4>原文の要旨</h4><p>${R(b.gist)}</p>${b.q ? `<p class="q" lang="en">“${esc(b.q)}”</p>` : ''}${b.read ? `<h4 class="r">本教材の解釈</h4><p>${R(b.read)}</p>` : ''}
        <dl class="cond"><div><dt>要求の強さ</dt><dd>${f ? `${f[0]}<small>${f[1]}</small>` : '－'}</dd></div><div><dt>文書の状態</dt><dd>${{ final: '確定版', draft: '草案', living: '更新が続く公開資料', withdrawn: '廃止' }[d.state] || '－'}<small>${esc(d.ver)}</small></dd></div>
        <div><dt>適用の範囲</dt><dd>${esc(b.scope || d.scope || '－')}${d.note ? `<small>${esc(d.note)}</small>` : ''}</dd></div><div><dt>本文の確認</dt><dd>${d.checked ? `本文を開いて確認（${d.checked}）` : '本文は未確認'}</dd></div></dl></li>`;
    }).join('');
    const alts = it.alts?.length ? `<dl class="alts">${it.alts.map(a => `<dt>${R(a.opt)}</dt><dd>${R(a.why)}</dd>`).join('')}</dl>` : '';
    return h('何を決めたか', para(it.decide)) + h('なぜそう考えたか', para(it.why)) + (it.extra ? it.extra : '') +
      h('根拠', bs && `<ul class="src">${bs}</ul>`) + h('根拠の全体をどう読んだか', para(it.read)) + h('ほかの選択肢と、選ばなかった理由', alts) + h('残るリスク', para(it.risk));
  }

  /* —— つなぎ方の定義（線ごとの、プロトコル・渡す情報・守り・頻度） —— */
  const protoHTML = p => {
    const l = String(p).split('・').map(x => [x, ARCH.protos[x]]).filter(([x, o]) => o || ARCH.problem(`プロトコル「${x}」が docs.js の addProtos にない`)).filter(([, o]) => o.url);
    return l.length ? `<ul class="protos">${l.map(([x, o]) => `<li><a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(x)}：${esc(o.name)}</a><small>${esc(o.spec)}、${esc(o.ver)}${o.note ? `。${esc(o.note)}` : ''}</small></li>`).join('')}</ul>` : '';
  };
  const ways = d => d.lines.map(([a, b, w]) => `${esc(a)} ${w === 'both' ? '⇄' : '→'} ${esc(b)}`);
  const typeOf = k => `<span class="ty dt-${k}">${ARCH.figure.glyphHTML(k)}${ARCH.kinds[k].name}</span>`;
  function lineHTML(d) {
    if (!d.w && !d.item) ARCH.problem(`つなぎ方「${d.lines[0].slice(0, 2).join('→')}」に、この方式にした理由（w）がない`);
    return `<section><dl class="ifd"><dt>送り元と宛先</dt><dd>${ways(d).join('<br>')}${d.dir ? `<small>${esc(d.dir)}</small>` : ''}</dd><dt>通信の決まり</dt><dd>${esc(d.p)}</dd><dt>渡す情報</dt><dd>${typeOf(d.dt)}<br>${esc(d.d)}</dd><dt>認証と保護</dt><dd>${esc(d.a)}</dd><dt>頻度</dt><dd>${esc(d.f)}</dd></dl></section>
      ${d.w ? `<section><h3>なぜこの方式か</h3><p>${rich(d.w)}</p></section>` : ''}<section><h3>根拠</h3><ul class="src"><li class="own"><b>本教材の設計</b><p>どの方式を使うかと、守り方は本教材が選びました。下の仕様は、方式の中身を定めたもので、この線に使うことを求めたものではありません。</p></li></ul>${protoHTML(d.p)}</section>`;
  }
  const defTable = (ds, items, print) => `<div class="tw"${print ? '' : ' tabindex="0" role="region" aria-label="つなぎ方の定義"'}><table class="mx ift"><thead><tr>${['送り元と宛先', '通信の決まり', '渡す情報', '認証と保護', '頻度'].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${ds.map(d => { const k = d.key.startsWith('#') ? d.key : 'if-' + d.key; return `<tr><th scope="row">${k[0] === '#' ? `<a href="${k}">${ways(d).join('<br>')}</a>` : `<button type="button" data-item="${d.item && items[d.item] ? d.item : k}" aria-pressed="false"><span>${ways(d).join('<br>')}</span></button>`}</th><td data-l="通信の決まり">${esc(d.p)}${d.dir ? `<small>${esc(d.dir)}</small>` : ''}</td><td data-l="渡す情報">${typeOf(d.dt)}<br>${esc(d.d)}</td><td data-l="認証と保護">${esc(d.a)}</td><td data-l="頻度">${esc(d.f)}</td></tr>`; }).join('')}</tbody></table></div>`;

  /* 図の中身。views（切り替えの図）は、図の配列として扱う */
  const figsOf = s => !s?.figure ? [] : s.figure.type === 'views' ? s.figure.views.map(v => v.figure) : [s.figure];
  const drawn = f => f.type !== 'matrix';
  /* 線だけの項目を自動で足す。番号の数や一覧には入れない */
  const all = s => s._all ||= (() => {
    const o = { ...(s.items || {}) };
    figsOf(s).filter(drawn).forEach(f => ARCH.figure.defs(f).forEach(d => o['if-' + d.key] = { auto: true, def: d, ids: d.ids, title: d.lines.length > 1 ? `${d.p} でつなぐ線` : `${d.lines[0][0]}と${d.lines[0][1]}をつなぐ線` }));
    return o;
  })();
  const nodesOf = s => figsOf(s).filter(drawn).flatMap(f => { const n = ARCH.figure.norm(f); return [...(n.nodes || []), ...(n.zones || [])]; });
  const pOf = n => n.p ? [].concat(n.p) : [];
  const plain = x => String(x || '').replace(/\n/g, '');
  /* 全体の論理構成図の部品を扱う図と根拠。図の箱に書いた p から集める */
  function usesOf(ids) {
    const out = new Map();
    const put = (href, no, name, title) => out.has(href) || out.set(href, { href, no, name, title });
    for (const s of ARCH.sheets) for (const n of nodesOf(s)) if (pOf(n).some(x => ids.includes(x))) { const it = s.items?.[n.item]; put(`${PAGES[s.page]}#${s.id}${it ? '/' + n.item : ''}`, s.no, s.short || s.title, it?.title || plain(n.t)); }
    for (const i of ARCH.industries) for (const d of i.add || []) if (pOf(d).some(x => ids.includes(x))) put(`industries.html#${i.id}/${d.key}`, i.no, i.name, d.title);
    return [...out.values()];
  }
  const mapLinks = (s, k) => {
    const ps = [...new Set(nodesOf(s).filter(n => n.item === k).flatMap(pOf))].filter(x => ARCH.map?.at[x]);
    return ps.length ? `<section><h3>全体の論理構成図での場所</h3><ul class="gos">${ps.map(x => { const o = ARCH.map.at[x]; return `<li><a href="index.html#${x}">${esc(plain(o.name))}</a><span>${o.frame.col.n ? `${o.frame.col.n}列目 ${o.frame.col.t}` : o.frame.col.t}</span></li>`; }).join('')}</ul></section>` : '';
  };
  const lineLinks = (s, k) => {
    const ids = new Set(nodesOf(s).filter(n => n.item === k).map(n => n.id));
    const ds = Object.entries(all(s)).filter(([x, i]) => i.auto && x !== k && (i.def.item === k || i.ids.some(n => ids.has(n))));
    return ds.length ? `<section><h3>つなぎ方</h3><ul class="iol">${ds.map(([x, i]) => `<li><button type="button" data-item="${x}" aria-pressed="false">${ARCH.figure.glyphHTML(i.def.dt)}<span>${i.def.lines.filter(l => i.def.item === k || i.def.lines.length < 3 || nodesOf(s).some(n => ids.has(n.id) && (plain(n.t) === l[0] || plain(n.t) === l[1]))).map(l => `${esc(l[0])} ${l[2] === 'both' ? '⇄' : '→'} ${esc(l[1])}`).join('<br>')}<small>${esc(i.def.p)}</small></span></button></li>`).join('')}</ul></section>` : '';
  };

  const order = s => Object.entries(s.items || {}).sort((a, b) => (a[1].n || 99) - (b[1].n || 99)).map(([k]) => k);

  function showBasis(s, k, opt = {}) {
    const items = s.items || {}, it = k ? all(s)[k] : s.overview;
    if (!it) return;
    const ks = order(s), i = ks.indexOf(k), p = s.pos?.[k];
    panel.dataset.kind = isDoc(it) ? 'doc' : 'own';
    const table = figsOf(s).every(f => f.type === 'matrix');
    pbody.innerHTML = `<header><p class="where">${k ? `${it.n ? `<i class="lgn${isDoc(it) ? '' : ' own'}">${it.n}</i>` : ''}${it.auto ? '線のつなぎ方' : p ? `図の位置 ${p}` : table ? '表の行' : '本文の項目'}` : 'この図の全体の考え方'}</p><h2 id="basis-t" tabindex="-1">${esc(it.title)}</h2><p>${chips(it)}</p></header>${it.auto ? lineHTML(it.def) : basisHTML(it, items) + (k ? lineLinks(s, k) + mapLinks(s, k) : '')}
      ${ks.length ? `<nav class="pn" aria-label="根拠の移動">${k ? `<button type="button" data-go="${ks[(i - 1 + ks.length) % ks.length]}">前の項目</button><button type="button" data-go="">全体の考え方</button>` : ''}<button type="button" data-go="${ks[(i + 1) % ks.length]}">${k ? '次の項目' : '1番から順に読む'}</button></nav>` : ''}`;
    pbody.scrollTop = 0;
    $('#basis-live').textContent = `根拠の欄：${it.title}`;
    if (opt.open && sheetMode.matches) { back = document.activeElement; panel.classList.add('open'); document.body.classList.add('sheet-open'); $('#basis-t').focus({ preventScroll: true }); }
  }
  function closePanel() {
    if (!panel.classList.contains('open')) return;
    panel.classList.remove('open'); document.body.classList.remove('sheet-open');
    if (back?.isConnected) back.focus({ preventScroll: true });
  }

  function mark() {
    $$('[data-item]', main).forEach(e => { const on = e.dataset.item === key; e.setAttribute('aria-pressed', on); e.classList.toggle('on', on); });
    const it = key && cur ? all(cur)[key] : null, parts = new Set(it?.parts || (it?.auto ? it.ids : []));
    $$('.fig', main).forEach(f => { f.classList.toggle('has', !!key); $$('[data-id]', f).forEach(e => e.classList.toggle('lit', parts.has(e.dataset.id))); });
  }
  const hash = (a, b) => '#' + a + (b ? '/' + b : '');
  function pick(k, opt = {}) {
    key = k && all(cur)[k] ? k : null;
    if (opt.url !== false) history.replaceState(null, '', hash(cur.hash ?? cur.id, key));
    $('.draw', main)?.reveal?.(key);
    showBasis(cur, key, { open: opt.open !== false });
    mark();
  }

  /* —— 図面 —— */
  const tableHTML = (t, items, print) => `<div class="tw" ${print ? '' : 'tabindex="0" role="region" aria-label="' + esc(t.caption || '表') + '"'}><table class="mx${t.rows.some(r => r.item) ? ' pickable' : ''}">${t.caption ? `<caption>${esc(t.caption)}</caption>` : ''}<thead><tr>${t.cols.map(c => `<th scope="col">${rich(c, items)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => {
    const cells = r.cells || r, it = r.item && items[r.item];
    return `<tr>${cells.map((c, i) => i ? `<td data-l="${esc(t.cols[i])}">${rich(c, items)}</td>` : `<th scope="row">${it ? `<button type="button" data-item="${r.item}" aria-pressed="false">${it.n ? `<i class="lgn${isDoc(it) ? '' : ' own'}">${it.n}</i>` : ''}${ARCH.figure.iconHTML(r.ic)}${esc(c)}</button>` : ARCH.figure.iconHTML(r.ic) + rich(c, items)}</th>`).join('')}</tr>`;
  }).join('')}</tbody></table></div>`;

  const block = (b, items, print) => {
    if (b.h) return `<h3>${esc(b.h)}</h3>`;
    if (b.p) return `<p>${rich(b.p, items)}</p>`;
    if (b.ul) return `<ul>${b.ul.map(x => `<li>${rich(x, items)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(x => `<li>${rich(x, items)}</li>`).join('')}</ol>`;
    if (b.note) return `<p class="note">${rich(b.note, items)}</p>`;
    if (b.table) return tableHTML(b.table, items, print);
    if (b.go) return `<ul class="gos">${b.go.map(g => `<li><a href="${esc(g.href)}">${esc(g.text)}</a>${g.sub ? `<span>${esc(g.sub)}</span>` : ''}</li>`).join('')}</ul>`;
    return '';
  };

  function drawInto(box, s, print) {
    const f = s.figure; if (!f) return;
    if (f.type !== 'views') return drawOne(box, s, f, print);
    if (print) { f.views.forEach(v => { const d = document.createElement('div'); d.innerHTML = `<h3>${esc(v.t)}</h3>`; box.append(d); drawOne(d, s, v.figure, print); }); return; }
    box.innerHTML = `<div class="seg views" role="group" aria-label="図の切り替え">${f.views.map((v, i) => `<button type="button" data-view-i="${i}">${esc(v.t)}</button>`).join('')}</div>${f.views.map(() => '<div class="draw one"></div>').join('')}`;
    const ones = $$('.one', box); ones.forEach((d, i) => drawOne(d, s, f.views[i].figure));
    const show = i => { ones.forEach((d, j) => d.hidden = j !== i); $$('[data-view-i]', box).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); ones[i].size?.(); };
    $$('[data-view-i]', box).forEach((b, i) => b.onclick = () => show(i));
    /* 選んだ項目が、いま見えていない図にだけあるときは、その図へ切り替える */
    box.reveal = k => { const has = d => $(`[data-item="${k}"]`, d); if (k && !ones.some(d => !d.hidden && has(d))) { const i = ones.findIndex(has); if (i >= 0) show(i); } };
    box.sync = () => ones.forEach(d => d.sync?.());
    show(0);
  }
  function drawOne(box, s, f, print) {
    const items = all(s);
    const note = f.note ? `<p class="fnote">${rich(f.note, items)}</p>` : '';
    if (f.type === 'matrix') { box.insertAdjacentHTML('beforeend', tableHTML(f, items, print) + note); return; }
    const { node, pos } = ARCH.figure.svg(f, { items, title: s.title, strict: !!s.page && !s._ind, lineKey: e => ARCH.figure.defKey(ARCH.figure.norm(f), e) });
    s.pos = { ...s.pos, ...pos };
    const ds = ARCH.figure.defs(f);
    if (print) { box.append(node); box.insertAdjacentHTML('beforeend', ARCH.figure.legend(f, items) + (ds.length ? `<h3>つなぎ方の定義</h3>${defTable(ds, items, true)}` : '')); return; }
    box.innerHTML = `<div class="tools${ds.length ? ' has' : ''}"><div class="seg" role="group" aria-label="図の見せ方"><button type="button" data-v="stack">縦に積む</button><button type="button" data-v="plan"><span class="w">図</span><span class="n">図面</span></button>${ds.length ? '<button type="button" data-v="defs">つなぎ方<span class="w">の定義</span></button>' : ''}</div><div class="zoom" role="group" aria-label="図面の大きさ"><button type="button" data-z="-1" aria-label="縮小">−</button><output>100%</output><button type="button" data-z="1" aria-label="拡大">＋</button></div></div><div class="canvas" tabindex="-1"></div><div class="stackbox">${ARCH.figure.stack(f, items, esc)}</div>${f.type === 'flow' ? '<div class="stepper" role="group" aria-label="手順を1つずつ追う"></div>' : ''}${ds.length ? `<div class="defbox">${defTable(ds, items)}</div>` : ''}${ARCH.figure.legend(f, items)}${note}`;
    const cv = $('.canvas', box), nat = +node.dataset.w; cv.append(node);
    let z = 1;
    const size = box.size = () => {
      const fit = cv.clientWidth; if (!fit) return;
      const base = Math.min(Math.max(fit, nat * (narrow.matches ? 1 : .93)), nat * 1.3);
      node.style.width = base * z + 'px'; $('output', box).textContent = Math.round(z * 100) + '%';
    };
    const view = v => { box.dataset.view = v; $$('[data-v]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); size(); };
    $$('[data-v]', box).forEach(b => b.onclick = () => view(b.dataset.v));
    $$('[data-z]', box).forEach(b => b.onclick = () => { z = Math.min(2, Math.max(.5, z + .25 * b.dataset.z)); size(); });
    if (f.type === 'flow') stepper(box, s, f);
    view(narrow.matches ? 'stack' : 'plan');
    box.sync = () => view(narrow.matches ? 'stack' : 'plan');
    new ResizeObserver(size).observe(cv);
  }

  /* 手順の図を、1つずつ進める。まだ来ていない手順は、消さずに弱く見せる */
  function stepper(box, s, f) {
    const bar = $('.stepper', box), n = f.steps.length, fig = $('.fig', box), lane = l => typeof l === 'string' ? l : l.t;
    const ids = f.steps.map((t, i) => t.id || 's' + i), cards = $$('.stack>li', box);
    let at = -1;
    bar.innerHTML = '<button type="button">前へ</button><p aria-live="polite"></p><button type="button">1つずつ追う</button><button type="button">全部を見る</button>';
    const [prev, next, whole] = $$('button', bar), say = $('p', bar);
    const paint = i => {
      at = i;
      const on = i >= 0, t = f.steps[i];
      [fig, $('.stack', box)].forEach(e => e.classList.toggle('stepping', on));
      const tint = (e, k) => { e.classList.toggle('todo', on && k > i); e.classList.toggle('now', on && k === i); };
      $$('.node', fig).forEach(e => tint(e, ids.indexOf(e.dataset.id)));
      $$('.edge', fig).forEach(e => e.classList.toggle('todo', on && ids.indexOf(e.dataset.to) > i));
      cards.forEach(tint);
      prev.hidden = whole.hidden = !on; prev.disabled = i === 0; next.disabled = i === n - 1;
      next.textContent = on ? '次へ' : '1つずつ追う';
      say.innerHTML = on ? `<b>${i + 1}／${n}</b>${t.time ? `<i>${esc(t.time)}</i>` : ''}${esc(lane(f.lanes[t.lane]))}：${esc(t.t)}` : `全部で${n}の手順`;
      if (!on) return;
      if (t.item) pick(t.item, { open: false });
      (box.dataset.view === 'stack' ? cards[i] : $(`.node[data-id="${ids[i]}"]`, fig))?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    const go = i => { paint(i); if (document.activeElement === document.body || document.activeElement?.disabled) (next.disabled ? prev : next).focus({ preventScroll: true }); };
    prev.onclick = () => go(at - 1);
    next.onclick = () => go(at + 1);
    whole.onclick = () => { paint(-1); next.focus({ preventScroll: true }); };
    bar.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && at >= 0 && at + d >= 0 && at + d < n) { e.preventDefault(); go(at + d); } };
    paint(-1);
  }

  function counts(s) {
    const a = Object.values(s.items || {}), d = a.filter(isDoc).length;
    return a.length ? `項目 ${a.length}：一次文書の根拠があるもの ${d}、本教材の設計だけのもの ${a.length - d}` : '';
  }
  const titleBlock = s => `<dl class="tb"><div><dt>図番</dt><dd>${esc(s.no)}</dd></div><div class="wide"><dt>図の題</dt><dd>${esc(s.short || s.title)}</dd></div><div class="wide"><dt>根拠の内訳</dt><dd>${counts(s)}</dd></div><div><dt>確認日</dt><dd>${esc(s.checked || '2026-12-31')}</dd></div></dl>`;

  function numbered(s) {
    const ks = order(s).filter(k => s.items[k].n);
    if (!ks.length || figsOf(s).every(f => f.type === 'matrix')) return '';
    return `<section class="list"><h2>図の番号</h2><ol>${ks.map(k => { const i = s.items[k]; return `<li><button type="button" data-item="${k}" aria-pressed="false"><i class="lgn${isDoc(i) ? '' : ' own'}">${i.n}</i><span><b>${esc(i.title)}</b>${i.sum ? `<small>${esc(i.sum)}</small>` : ''}</span></button></li>`; }).join('')}</ol></section>`;
  }

  function openSheet(s, k, opt = {}) {
    const same = cur === s;
    cur = s;
    if (!same) {
      main.innerHTML = `<article class="sheet"><header class="sh"><h1 tabindex="-1">${esc(s.title)}</h1><p>${rich(s.lead, s.items)}</p></header><div class="draw"></div>${titleBlock(s)}${numbered(s)}${s.body?.length ? `<div class="prose">${s.body.map(b => block(b, s.items)).join('')}</div>` : ''}${pager(s)}</article>`;
      drawInto($('.draw', main), s);
      strip(s);
      document.title = `${s.short || s.title}｜セキュリティ参照アーキテクチャ`;
      if (opt.nav) { scrollTo(0, 0); $('h1', main).focus({ preventScroll: true }); }
    }
    pick(k, { url: false, open: !!k });
    if (key) reveal();
  }
  /* URL で項目を直接開いたとき、選んだ部品が見える所まで動かす */
  const reveal = () => { const e = $('.fig .on', main) || $('[data-item].on', main); if (e && !sheetMode.matches) { const r = e.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) scrollTo(0, scrollY + r.top - innerHeight * .4); } };
  const mine = () => ARCH.sheets.filter(s => s.page === page);
  function pager(s) {
    const l = page === 'index' ? [] : mine().filter(x => page !== 'industries' || x.industry === s.industry), i = l.indexOf(s);
    if (l.length < 2) return '';
    const a = (x, t) => x ? `<a href="#${x.id}"><small>${t}　${esc(x.no)}</small>${esc(x.short || x.title)}</a>` : '<span></span>';
    return `<nav class="pager" aria-label="前後の図面">${a(l[i - 1], '前の図面')}${a(l[i + 1], '次の図面')}</nav>`;
  }

  /* 図面の束：章と図面の2段の切り替え */
  function strip(s) {
    const nav = $('#strip'); if (!nav || !ARCH.chapters[page]) return;
    const chs = ARCH.chapters[page].map(c => [c, mine().filter(x => x.chapter === c.id)]);
    const c0 = s?.chapter;
    nav.innerHTML = `<ul class="chs">${chs.map(([c, l]) => `<li><a href="#${l[0]?.id || 'ch-' + c.id}"${c.id === c0 ? ' aria-current="true"' : ''}>${esc(c.name)}</a></li>`).join('')}</ul>
      <ul class="shs">${(chs.find(([c]) => c.id === c0)?.[1] || []).map(x => `<li><a href="#${x.id}"${x === s ? ' aria-current="page"' : ''}><b>${esc(x.no)}</b> ${esc(x.short || x.title)}</a></li>`).join('')}</ul>
      <label class="pick1"><span>図面を選ぶ</span><select>${chs.map(([c, l]) => `<optgroup label="${esc(c.name)}">${l.map(x => `<option value="${x.id}"${x === s ? ' selected' : ''}>${esc(x.no)}　${esc(x.short || x.title)}</option>`).join('') || '<option disabled>まだありません</option>'}</optgroup>`).join('')}</select></label>`;
    $('select', nav).onchange = e => location.hash = e.target.value;
    $$('[aria-current]', nav).forEach(e => { const u = e.closest('ul'); u.scrollLeft = e.offsetLeft - u.clientWidth / 2 + e.offsetWidth / 2; });
  }
  function emptyChapter(id) {
    const c = ARCH.chapters[page].find(x => x.id === id) || ARCH.chapters[page][0];
    cur = { id: 'ch-' + c.id, title: c.name, items: {}, overview: null, chapter: c.id };
    main.innerHTML = `<article class="sheet"><header class="sh"><h1 tabindex="-1">${esc(c.name)}</h1><p>${esc(c.about)}。この章の図面はまだありません。</p></header></article>`;
    pbody.innerHTML = '<p class="none">図面を開くと、ここに根拠が出ます。</p>'; strip(cur);
  }

  /* —— 事業の特性 —— */
  const lvl = n => `<span class="lv l${n}">${ARCH.levels[n] === '当てはまらない' ? '－<span class="vh">当てはまらない</span>' : ARCH.levels[n]}</span>`;
  const axisItem = (i, a) => { const v = i.axes[a.id]; return { title: `${i.name}の${a.name}：${ARCH.levels[v.lv]}`, decide: v.lv ? `${a.name}を「${ARCH.levels[v.lv]}」と置きました。` : `${a.name}は、設計を決める材料にしません。`, why: v.why, basis: v.basis || [{ own: '優先度は、止まる・漏れる・書き換わる・人に届く、それぞれの影響の大きさと、取り返しのつきやすさから本教材が判断したものです。規格が決めた値ではありません。' }], read: v.read, risk: v.risk }; };
  const axisOverview = a => ({ title: `${a.name}：${a.q}`, decide: a.what, why: a.design, basis: [{ own: '軸の選び方と、段階の分け方は本教材の設計です。機密性・完全性・可用性に、安全・即応・接続・規制と、資産の置かれ方の軸を足しました。3要素だけでは、工場と宇宙機と銀行の設計の違いを説明できないためです。' }], risk: '同じ事業の中でも、システムごとに優先度は変わります。自社では、システムの単位で付け直してください。' });

  function openMatrix(ax, cell) {
    const list = [...ARCH.industries], a = ARCH.axes.find(x => x.id === ax);
    if (a) list.sort((x, y) => y.axes[ax].lv - x.axes[ax].lv);
    const items = {}; ARCH.axes.forEach(x => items['axis-' + x.id] = axisOverview(x));
    list.forEach(i => ARCH.axes.forEach(x => items[i.id + '-' + x.id] = axisItem(i, x)));
    cur = { id: 'compare', hash: a ? 'axis-' + a.id : 'compare', title: '特性で比べる', items, overview: a ? items['axis-' + a.id] : {
      title: '事業の名前ではなく、特性で比べる', decide: '事業ごとの設計の違いを、10の特性の優先度で表しました。表の見出しで軸を、マスで判断の理由を、事業の名前でその事業の図を開けます。',
      why: '同じ業界でも会社によって守るものは違います。業界の名前で対策を選ぶと、自社に合わない部品まで入ります。何が起きると一番困るかを軸で決めれば、ほかの業界の設計からも、必要な部品だけを借りられます。',
      basis: [{ own: '軸も優先度も本教材の設計です。各マスに、そう置いた考えを書きました。' }], risk: '優先度は、その事業の代表的なシステムを思い浮かべて付けたものです。自社のシステムに当てるときは、マスの理由が成り立つかを先に確かめてください。' } };
    main.innerHTML = `<article class="sheet"><header class="sh"><h1 tabindex="-1">${a ? esc(a.name) + 'が重い事業' : '事業の特性から選ぶ'}</h1><p>${a ? esc(a.q) + '。優先度の高い順に並べました。' : '軸を選ぶと、優先度の高い順に事業が並びます。事業を選ぶと、共通の構成に何を足し、何を変えるかを図で見られます。'}</p></header>
      <div class="axes" role="group" aria-label="特性の軸">${ARCH.axes.map(x => `<a href="#axis-${x.id}"${x.id === ax ? ' aria-current="true"' : ''}>${esc(x.name)}</a>`).join('')}${a ? '<a class="clr" href="#compare">並べ替えをやめる</a>' : ''}</div>
      <div class="tw cmpw" tabindex="0" role="region" aria-label="事業と特性の比較表"><table class="cmp"><thead><tr><th scope="col">事業</th>${ARCH.axes.map(x => `<th scope="col" class="${x.id === ax ? 'sel' : ''}"><a href="#axis-${x.id}">${esc(x.name)}</a></th>`).join('')}</tr></thead><tbody>${list.map(i => `<tr><th scope="row"><a href="#${i.id}">${esc(i.name)}</a></th>${ARCH.axes.map(x => `<td class="${x.id === ax ? 'sel' : ''}"><button type="button" data-item="${i.id}-${x.id}" aria-pressed="false" aria-label="${esc(i.name)}の${x.name}、${ARCH.levels[i.axes[x.id].lv]}">${lvl(i.axes[x.id].lv)}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <ul class="cmpl">${list.map(i => { const xs = a ? [a] : ARCH.axes.filter(x => i.axes[x.id].lv === 3); return `<li><a href="#${i.id}">${esc(i.name)}</a><p>${esc(i.sum)}</p><div>${xs.map(x => `<button type="button" data-item="${i.id}-${x.id}" aria-pressed="false">${esc(x.name)} ${lvl(i.axes[x.id].lv)}</button>`).join('')}</div></li>`; }).join('')}</ul></article>`;
    istrip(); document.title = 'セキュリティ参照アーキテクチャ｜事業の特性から選ぶ';
    pick(cell, { url: false, open: !!cell });
  }

  /* 共通の構成（全体の図）に、事業の差分を重ねる */
  function industrySheet(i) {
    if (i._sheet) return i._sheet;
    const base = ARCH.sheets.find(s => s.id === 'overall');
    const items = {}; let n = 0;
    const put = (list, kind) => (list || []).forEach(d => { items[d.key] = { ...d, n: ++n, parts: d.at ? [].concat(d.at) : undefined, kind }; });
    put(i.add, 'add'); put(i.change, 'change'); put(i.keep, 'keep');
    ARCH.axes.forEach(a => items['ax-' + a.id] = axisItem(i, a));
    let figure = null;
    if (base) {
      const z = base.figure.zones.find(z => z.id === 'z-env'), slots = i.add || [], gap = 13, top = z.y + 32;
      const h = Math.min(92, (z.h - 32 - 10 - gap * (slots.length - 1)) / slots.length);
      const old = new Set(base.figure.nodes.filter(x => x.id.startsWith('e-')).map(x => x.id));
      const nodes = base.figure.nodes.filter(x => !old.has(x.id)).map(x => {
        const c = [...(i.change || []), ...(i.keep || [])].filter(d => [].concat(d.at).includes(x.id));
        const k = c.find(d => (i.keep || []).includes(d)), ch = c.find(d => (i.change || []).includes(d));
        return { ...x, item: (ch || k)?.key, tone: ch ? 'change' : k ? 'keep' : 'base', flag: ch && k ? '変える・動かす' : ch ? '変える' : k ? '切れても動かす' : undefined };
      });
      const top2 = slots.map((d, j) => ({ id: d.key, x: z.x + 9, w: z.w - 18, y: top + j * (h + gap), h, t: d.t || d.title, s: d.s, tags: d.tags, tone: 'add', item: d.key, ic: d.ic, flag: (d.keep || (i.keep || []).some(k => [].concat(k.at).includes(d.key))) ? '切れても動かす' : undefined }));
      const src = {}; slots.forEach(d => { const f = d.from === undefined ? 'onprem' : d.from; if (f && !d.after) (src[f] ??= []).push(d); });
      const edges = base.figure.edges.filter(e => !old.has(e.to)).map(e => ({ ...e, item: undefined }));
      for (const [f, l] of Object.entries(src)) {
        const b = base.figure.nodes.find(x => x.id === f); if (!b) { ARCH.problem(`${i.id}：from ${f} がない`); continue; }
        const x0 = b.x + b.w, x1 = z.x + 9, T = d => { const s = top2.find(x => x.id === d.key); return s.y + s.h / 2; };
        const ups = l.filter((d, j) => T(d) < b.y + b.h * (j + 1) / (l.length + 1)), dns = l.filter(d => !ups.includes(d));
        l.forEach((d, j) => {
          const u = ups.indexOf(d), w = dns.indexOf(d), k = u >= 0 ? (u + 1) / (ups.length + 1) : 1 - (w + 1) / (dns.length + 1);
          edges.push({ from: f, to: d.key, fs: 'r', ts: 'l', fp: (j + 1) / (l.length + 1), tp: .5, mid: x0 + 8 + (x1 - x0 - 26) * k, kind: d.kind || 'data', if: d.if });
        });
      }
      slots.forEach(d => d.after && edges.push({ from: d.after, to: d.key, fs: 'b', ts: 't', fp: .23, tp: .23, kind: d.kind || 'data', if: d.if }));
      slots.forEach(d => d.from !== null && !d.if && ARCH.problem(`${i.id}：足す部品 ${d.key} の線に、つなぎ方の定義（if）がない`));
      figure = { ...base.figure, zones: base.figure.zones.map(x => x.id === 'z-env' ? { ...x, t: 'この事業で足す部品', item: undefined } : { ...x, item: undefined }), nodes: [...nodes, ...top2], edges, note: i.note, legend: { ...base.figure.legend, add: 'この事業で足す部品', change: '設計を変える部品', keep: '基盤が切れても動かす部分' } };
    }
    return i._sheet = { id: i.id, page: 'industries', industry: i.id, no: i.no, title: i.title, short: i.name, lead: i.lead, figure, items, overview: i.overview, body: i.body, _ind: i };
  }
  function openIndustry(i, k) {
    const s = industrySheet(i); 
    if (cur === s) return pick(k, { url: false });
    cur = s;
    const kinds = [['add', '足す部品'], ['change', '変える設計'], ['keep', '切れても動かす部分']];
    const rel = ARCH.sheets.filter(x => x.industry === i.id);
    main.innerHTML = `<article class="sheet"><header class="sh"><h1 tabindex="-1">${esc(s.title)}</h1><p>${rich(s.lead, s.items)}</p></header>
      <div class="prof" role="group" aria-label="${esc(i.name)}の特性">${ARCH.axes.map(a => `<button type="button" data-item="ax-${a.id}" aria-pressed="false" class="p${i.axes[a.id].lv}">${esc(a.name)}<span>${lvl(i.axes[a.id].lv)}</span></button>`).join('')}</div>
      <div class="draw"></div>${titleBlock({ ...s, items: Object.fromEntries(Object.entries(s.items).filter(([k]) => !k.startsWith('ax-'))) })}
      <div class="diffs">${kinds.map(([c, t]) => `<section class="${c}"><h2>${t}</h2><ol>${(i[c] || []).map(d => `<li><button type="button" data-item="${d.key}" aria-pressed="false"><i class="lgn${isDoc(d) ? '' : ' own'}">${s.items[d.key].n}</i><span><b>${esc(d.title)}</b>${d.sum ? `<small>${esc(d.sum)}</small>` : ''}</span></button></li>`).join('')}</ol></section>`).join('')}</div>
      ${rel.length ? `<div class="prose"><h3>この事業の詳しい図面</h3><ul class="gos">${rel.map(r => `<li><a href="#${r.id}">${esc(r.no)}　${esc(r.short || r.title)}</a></li>`).join('')}</ul></div>` : ''}
      ${s.body?.length ? `<div class="prose">${s.body.map(b => block(b, s.items)).join('')}</div>` : ''}</article>`;
    if (s.figure) drawInto($('.draw', main), s);
    istrip(i, s); document.title = `${i.name}｜セキュリティ参照アーキテクチャ`;
    pick(k, { url: false, open: !!k });
  }
  function istrip(i, s) {
    const cross = ARCH.sheets.filter(x => x.industry === 'cross'), rel = i ? ARCH.sheets.filter(x => x.industry === i.id) : cross; // 事業をまたぐ図面は「特性で比べる」の下に並べる
    $('#strip').innerHTML = `<ul class="chs"><li><a href="#compare"${i ? '' : ' aria-current="true"'}>特性で比べる</a></li>${ARCH.industries.map(x => `<li><a href="#${x.id}"${x === i ? ' aria-current="true"' : ''}>${esc(x.name)}</a></li>`).join('')}</ul>
      ${rel.length ? `<ul class="shs"><li>${i ? `<a href="#${i.id}"${s?._ind ? ' aria-current="page"' : ''}><b>${esc(i.no)}</b> 共通の構成との違い</a>` : `<a href="#compare"${s ? '' : ' aria-current="page"'}>優先度の一覧</a>`}</li>${rel.map(x => `<li><a href="#${x.id}"${x === s ? ' aria-current="page"' : ''}><b>${esc(x.no)}</b> ${esc(x.short || x.title)}</a></li>`).join('')}</ul>` : ''}
      <label class="pick1"><span>事業と図面を選ぶ</span><select><option value="compare">特性で比べる</option>${cross.map(y => `<option value="${y.id}"${y === s ? ' selected' : ''}>${esc(y.no)}　${esc(y.short || y.title)}</option>`).join('')}${ARCH.industries.map(x => `<optgroup label="${esc(x.name)}"><option value="${x.id}"${s?.id === x.id ? ' selected' : ''}>${esc(x.no)}　共通の構成との違い</option>${ARCH.sheets.filter(y => y.industry === x.id).map(y => `<option value="${y.id}"${y === s ? ' selected' : ''}>${esc(y.no)}　${esc(y.short || y.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
    $('#strip select').onchange = e => location.hash = e.target.value;
    $$('#strip [aria-current]').forEach(e => { const u = e.closest('ul'); u.scrollLeft = e.offsetLeft - u.clientWidth / 2 + e.offsetWidth / 2; });
  }

  /* —— URL —— */
  function go(first) {
    const [a, b] = decodeURIComponent(location.hash.slice(1)).split('/');
    if (page === 'index') return ARCH.mapView.go(a, first);
    if (page === 'industries') {
      const i = ARCH.industries.find(x => x.id === a), s = ARCH.sheets.find(x => x.id === a && x.page === 'industries');
      if (!i && !s) closeIf(b); 
      if (i) openIndustry(i, b);
      else if (s) { const same = cur === s; openSheet(s, b, { nav: !first && !same }); istrip(ARCH.industries.find(x => x.id === s.industry), s); return; }
      else openMatrix(a.startsWith('axis-') ? a.slice(5) : null, b);
      if (!first && !b) { closePanel(); scrollTo(0, 0); $('h1', main)?.focus({ preventScroll: true }); }
      return;
    }
    const s = mine().find(x => x.id === a);
    if (s) { if (!b) closePanel(); return openSheet(s, b, { nav: !first && cur !== s }); }
    if (a.startsWith('ch-')) { const l = mine().filter(x => 'ch-' + x.chapter === a); return l[0] ? openSheet(l[0]) : emptyChapter(a.slice(3)); }
    mine()[0] ? openSheet(mine()[0]) : emptyChapter();
  }
  const closeIf = b => { if (!b) closePanel(); };

  document.addEventListener('click', e => {
    const g = e.target.closest?.('[data-go]'); if (g) { pick(g.dataset.go || null, { open: true }); $('#basis-t').focus({ preventScroll: true }); return; }
    const t = e.target.closest?.('[data-item]'); if (!t || !cur) return; // 入口の地図は map.js が受け持つ
    if (!getSelection().isCollapsed && t.closest('svg')) return; // 図の文字を選択しているときは切り替えない
    pick(t.dataset.item === key && !sheetMode.matches ? null : t.dataset.item);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (panel.classList.contains('open')) closePanel(); else if (key && cur) pick(null, { open: false }); return; }
    const t = e.target; if (!t.closest?.('.fig .pick')) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(t.dataset.item); }
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d) { e.preventDefault(); const l = $$('.fig .pick', main).filter(e => e.getClientRects().length).sort((a, b) => (all(cur)[a.dataset.item].n || 99) - (all(cur)[b.dataset.item].n || 99)); const n = l[(l.indexOf(t) + d + l.length) % l.length]; n.focus(); if (!sheetMode.matches) pick(n.dataset.item); }
  });
  $('#basis-close').onclick = closePanel;
  $('#scrim').onclick = closePanel;
  sheetMode.addEventListener('change', closePanel);
  narrow.addEventListener('change', () => $('.draw', main)?.sync?.());

  /* —— 印刷：この画面の図面と根拠を全部出す —— */
  function preparePrint() {
    if ($('#print')) return;
    const r = document.createElement('div'); r.id = 'print'; document.body.append(r);
    if (page === 'index') { r.append(ARCH.mapView.print()); return; }
    const list = page === 'industries' ? ARCH.industries.flatMap(i => [industrySheet(i), ...ARCH.sheets.filter(s => s.industry === i.id)]).concat(ARCH.sheets.filter(s => s.industry === 'cross')) : mine();
    for (const s of list) {
      const a = document.createElement('article');
      a.innerHTML = `<h2>${esc(s.no)}　${esc(s.title)}</h2><p>${rich(s.lead, s.items)}</p><div class="draw"></div>${(s.body || []).map(b => block(b, s.items, true)).join('')}<div class="pi"><h3>この図の全体の考え方：${esc(s.overview?.title)}</h3>${s.overview ? basisHTML(s.overview, s.items) : ''}</div>${order(s).map(k => `<div class="pi"><h3>${s.items[k].n ? s.items[k].n + '　' : ''}${esc(s.items[k].title)}</h3><p>${chips(s.items[k])}</p>${basisHTML(s.items[k], s.items)}</div>`).join('')}`;
      drawInto($('.draw', a), s, true); r.append(a);
    }
    if (page === 'industries' && ARCH.industries.length) r.insertAdjacentHTML('afterbegin', `<article><h2>特性で比べる</h2><table class="mx"><thead><tr><th>事業</th>${ARCH.axes.map(a => `<th>${esc(a.name)}</th>`).join('')}</tr></thead><tbody>${ARCH.industries.map(i => `<tr><th>${esc(i.name)}</th>${ARCH.axes.map(a => `<td>${ARCH.levels[i.axes[a.id].lv]}</td>`).join('')}</tr>`).join('')}</tbody></table></article>`);
  }
  addEventListener('beforeprint', preparePrint);
  matchMedia('print').addEventListener('change', e => e.matches && preparePrint());
  addEventListener('hashchange', () => go(false));

  /* 点検用：全部の図面と根拠を一度組み立てて、データの誤りを集める */
  ARCH.audit = () => {
    preparePrint(); $('#print').remove();
    ARCH.sheets.forEach(s => {
      Object.values(all(s)).forEach(i => i.auto && lineHTML(i.def));
      for (const n of nodesOf(s)) {
        const ps = pOf(n), nm = plain(n.t); if (!ps.length) continue;
        ps.forEach(x => ARCH.map.at[x] || ARCH.problem(`${s.no}：箱「${nm}」の p ${x} が、全体の論理構成図にない`));
        const o = typeof n.p === 'string' && ARCH.map.at[n.p]; // 1つの名前で書いた箱は、同じ部品。配列は「その一部」か「まとめ」
        if (o && nm !== plain(o.name) && !(o.part?.aka || o.aka || '').split(' ').includes(nm)) ARCH.problem(`${s.no}：箱「${nm}」の名前が、全体の論理構成図の「${plain(o.name)}」と違う`);
      }
      for (const f of figsOf(s).filter(drawn)) {
        const n = ARCH.figure.norm(f).nodes || [], c = n.filter(x => x.ic?.includes(':')).length, l = n.filter(x => x.ic && !x.ic.includes(':')).length, no = n.filter(x => !x.ic).length;
        if (c && l) ARCH.problem(`${s.no}：公式アイコンと Fluent のアイコンが、1枚の図に混ざっている`);
        if (no) ARCH.problem(`${s.no}：アイコン（ic）のない箱が ${no} 個ある`);
      }
      figsOf(s).filter(f => f.type === 'matrix').forEach(f => { const no = f.rows.filter(r => !r.ic).length; if (no) ARCH.problem(`${s.no}：アイコン（ic）のない行が ${no} 個ある`); });
    });
    /* 見せ方の偏り。ページの中で、表は4割以下。同じ型を3枚続けない */
    const kindOf = s => s.figure?.type || (s.figure ? 'diagram' : 'none');
    for (const p of Object.keys(PAGES)) {
      const l = ARCH.sheets.filter(s => s.page === p), m = l.filter(s => kindOf(s) === 'matrix').length;
      if (l.length > 4 && m / l.length > .4) ARCH.problem(`${p}：表が ${l.length} 枚中 ${m} 枚で、4割を超える`);
      l.forEach((s, i) => { if (i > 1 && ['none', 'views'].includes(kindOf(s)) === false && kindOf(s) === kindOf(l[i - 1]) && kindOf(s) === kindOf(l[i - 2])) ARCH.problem(`${l[i - 2].no}〜${s.no}：同じ型（${kindOf(s)}）の図が3枚続く`); });
    }
    return [...new Set(ARCH.problems)];
  };

  if (page === 'index') {
    ARCH.mapView.init({ esc, rich, plain, basisHTML, chips, defTable, lineHTML, usesOf, typeOf, panel, pbody, main, narrow, sheetMode, closePanel, titleBlock,
      show(html, kind, title, open) { panel.dataset.kind = kind; pbody.innerHTML = html; pbody.scrollTop = 0; $('#basis-live').textContent = `根拠の欄：${title}`; if (open && sheetMode.matches) { back = document.activeElement; panel.classList.add('open'); document.body.classList.add('sheet-open'); $('#basis-t')?.focus({ preventScroll: true }); } } });
    $('#fns').innerHTML = ARCH.chapters.functions.filter(c => c.parts.length).map(c => `<li><a href="#fn-${c.id}">${esc(c.name)}</a></li>`).join('');
    $('#axs').innerHTML = ARCH.axes.map(a => `<li><a href="#axis-${a.id}">${esc(a.name)}</a></li>`).join('');
  }
  (document.fonts?.ready || Promise.resolve()).then(() => go(true));
})();
