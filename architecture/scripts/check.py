"""図面台の点検。使い方は ../README.md。
  python -I -X utf8 scripts/check.py --port 8131 --out <撮影先> [--page industries.html] [--only id,id]
JS エラー、データの誤り、横はみ出し、図の文字の重なり、文字の大きさ、コントラスト、id のリンクを調べ、画像を撮る。
"""
import argparse, os, re, sys
from playwright.sync_api import sync_playwright

JS_CHECK = r'''() => {
  const out = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push('横はみ出し ' + document.documentElement.scrollWidth + '>' + innerWidth);
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 };
  // 線の交差。同じ箱から出る線どうしは数えない
  const cross = (sel, limit) => {
    const L = [...document.querySelectorAll(sel)].map(e => { const n = [...e.querySelector('.ln').getAttribute('d').matchAll(/([MLHV])([^MLHV]+)/g)]; let x = 0, y = 0; const p = []; for (const [, c, v] of n) { const q = v.trim().split(/[ ,]+/).map(Number); if (c === 'H') x = q[0]; else if (c === 'V') y = q[0]; else [x, y] = q; p.push([x, y]); } return [e, p]; });
    const o = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); let k = 0; const who = [];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const [e, p] = L[i], [f, q] = L[j];
      if (e.dataset.from && (e.dataset.from === f.dataset.from || e.dataset.to === f.dataset.to)) continue;
      for (let a = 1; a < p.length; a++) for (let b = 1; b < q.length; b++) if (o(p[a - 1], p[a], q[b - 1]) * o(p[a - 1], p[a], q[b]) < 0 && o(q[b - 1], q[b], p[a - 1]) * o(q[b - 1], q[b], p[a]) < 0) { k++; who.push((e.dataset.id || e.dataset.from + '→' + e.dataset.to) + ' × ' + (f.dataset.id || f.dataset.from + '→' + f.dataset.to)); } }
    if (k > limit) out.push('線の交差 ' + k + '：' + who.slice(0, 6).join('、'));
  };
  const map = document.querySelector('#main .map');
  if (map && vis(map)) {
    cross('.map .ml', 6);
    const t = [...map.querySelectorAll('text')].filter(vis).map(e => [e, e.getBoundingClientRect()]), z = map.querySelector('.cam').getCTM().a;
    const small = Math.min(...t.map(([e]) => parseFloat(getComputedStyle(e).fontSize) * z)); if (small < 8.8) out.push('全体図の最小の文字 ' + small.toFixed(1) + 'px');
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { const a = t[i][1], b = t[j][1], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 2 && h > 5 && t[i][0].parentNode !== t[j][0].parentNode) out.push('全体図の文字の重なり「' + t[i][0].textContent + '」「' + t[j][0].textContent + '」'); }
  }
  const svg = [...document.querySelectorAll('#main .fig')].find(vis);
  if (svg) {
    cross('#main .fig .edge', 3);
    const t = [...svg.querySelectorAll('text')].map(e => [e, e.getBoundingClientRect()]);
    const small = Math.min(...t.filter(([e]) => !e.closest('.frame')).map(([e]) => parseFloat(getComputedStyle(e).fontSize) * svg.getBoundingClientRect().width / svg.viewBox.baseVal.width));
    if (small < 10.8) out.push('図の最小の文字 ' + small.toFixed(1) + 'px');
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
      const a = t[i][1], b = t[j][1], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 2 && h > 4) out.push('文字の重なり「' + t[i][0].textContent + '」「' + t[j][0].textContent + '」');
    }
    const nodes = [...svg.querySelectorAll('.node .nr')].map(e => [e.parentNode.dataset.id, e.getBBox()]);
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) { const a = nodes[i][1], b = nodes[j][1]; if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) out.push('箱の重なり ' + nodes[i][0] + '/' + nodes[j][0]); }
    for (const e of svg.querySelectorAll('.edge')) { const p = e.querySelector('.ln'), L = p.getTotalLength();
      for (const [id, b] of nodes) { if (id === e.dataset.from || id === e.dataset.to) continue;
        for (let s = 0; s <= L; s += 4) { const q = p.getPointAtLength(s); if (q.x > b.x + 1 && q.x < b.x + b.width - 1 && q.y > b.y + 1 && q.y < b.y + b.height - 1) { out.push('線が箱を横切る ' + e.dataset.from + '→' + e.dataset.to + ' / ' + id); break; } } } }
    for (const l of svg.querySelectorAll('.lab')) { const r = l.getBBox(); for (const [id, b] of nodes) { const w = Math.min(r.x + r.width, b.x + b.width) - Math.max(r.x, b.x), h = Math.min(r.y + r.height, b.y + b.height) - Math.max(r.y, b.y); if (w > 4 && h > 3) out.push('線の文字が箱に重なる「' + l.textContent + '」/' + id); } }
  }
  // コントラスト
  const lum = c => { const f = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2] };
  const parse = s => { const m = s.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0] };
  const over = (a, b) => { const k = a[3] ?? 1; return [0, 1, 2].map(i => a[i] * k + b[i] * (1 - k)) };
  const bg = e => { const st = []; for (; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); st.push(c); if ((c[3] ?? 1) === 1) break; } let r = [31, 30, 29]; for (const c of st.reverse()) r = over(c, r); return r };
  const seen = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.textContent.trim() || !e || e.closest('svg,script,noscript,.vh,#print') || !vis(e)) continue;
    const cs = getComputedStyle(e), b = bg(e), f = over(parse(cs.color), b), a = lum(f), c = lum(b), r = (Math.max(a, c) + .05) / (Math.min(a, c) + .05);
    if (r < 4.5) { const k = e.className + cs.color; if (!seen.has(k)) { seen.add(k); out.push('コントラスト ' + r.toFixed(2) + '「' + n.textContent.trim().slice(0, 20) + '」'); } }
    if (parseFloat(cs.fontSize) < 11.5 && !e.closest('sup')) { const k = 's' + e.className; if (!seen.has(k)) { seen.add(k); out.push('小さい文字 ' + cs.fontSize + '「' + n.textContent.trim().slice(0, 20) + '」'); } } }
  // ページ内のリンク
  for (const a of document.querySelectorAll('a[href^="#"]')) { const id = decodeURIComponent(a.hash.slice(1)).split('/')[0]; if (id && !(document.body.dataset.page === 'index' && (ARCH.map.at[id] || /^line-/.test(id))) && !/^(ch-|fn-|axis-|compare|main)/.test(id) && !ARCH.sheets.some(s => s.id === id) && !ARCH.industries.some(s => s.id === id)) out.push('リンク先がない ' + a.hash); }
  return out;
}'''

ap = argparse.ArgumentParser()
ap.add_argument('--port', type=int, required=True); ap.add_argument('--out', required=True)
ap.add_argument('--page', default=''); ap.add_argument('--only', default=''); ap.add_argument('--deny', default='', help='出してはいけない名前。カンマ区切り'); ap.add_argument('--noshot', action='store_true'); ap.add_argument('--urls', action='store_true', help='根拠の URL を一覧にして終わる')
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
base = f'http://127.0.0.1:{a.port}/architecture/'
bad = 0
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
data = ''.join(open(os.path.join(root, 'js/data', f), encoding='utf-8').read() for f in sorted(os.listdir(os.path.join(root, 'js/data'))))
for pg, sid, _, key in sorted(set(re.findall(r"[('](foundation|functions|industries)\.html#([\w-]+)(/([\w-]+))?[)']", data))):
    if not (re.match(r'(axis-|fn-|ch-|compare)', sid) or re.search(r"\bid: ?'" + sid + "'", data)): print(f'別ページのリンク先がない {pg}.html#{sid}'); bad += 1
    if key and not re.search(r"(^|[\s{,])'?" + key + r"'?: ?(\{|I\()|key: ?'" + key + "'", data): print(f'別ページの項目がない {pg}.html#{sid}/{key}'); bad += 1
for d, _, fs in os.walk(root):
    for f in fs:
        if f.endswith(('.js', '.html', '.css')):
            for n, line in enumerate(open(os.path.join(d, f), encoding='utf-8'), 1):
                for w in [*filter(None, a.deny.split(',')), '本書', '組織内', 'linear-gradient']:
                    if w in line: print(f'{f}:{n} 使わない語「{w}」'); bad += 1
with sync_playwright() as p:
    br = p.chromium.launch(args=['--host-resolver-rules=MAP fonts.googleapis.com 127.0.0.1:9,MAP fonts.gstatic.com 127.0.0.1:9'])
    if a.urls:
        pg = br.new_page(); pg.goto(base + 'index.html', wait_until='domcontentloaded'); pg.wait_for_timeout(300)
        print('\n'.join(pg.evaluate('''() => { const u = new Set(Object.values(ARCH.docList).map(d => d.url)); Object.values(ARCH.protos).forEach(p => p.url && u.add(p.url));
          const see = o => { if (Array.isArray(o)) o.forEach(see); else if (o && typeof o === 'object') { if (o.doc) u.add(ARCH.whereUrl(o)); if (o.basis) see(o.basis); } };
          ARCH.sheets.forEach(s => { see(Object.values(s.items || {})); see(s.overview); }); ARCH.industries.forEach(i => { see([...(i.add || []), ...(i.change || []), ...(i.keep || [])]); see(Object.values(i.axes)); see(i.overview); });
          [...ARCH.map.cols, ARCH.map.band].forEach(c => see(c.frames)); see(ARCH.map.overview); return [...u].filter(Boolean).sort() }'''))); br.close(); sys.exit(0)
    for page in ([a.page] if a.page else ['index.html', 'foundation.html', 'functions.html', 'industries.html']):
        for w, h in ((1280, 800), (375, 780)):
            pg = br.new_page(viewport={'width': w, 'height': h}); errs = []
            pg.on('pageerror', lambda e: errs.append('JS エラー ' + str(e)))
            pg.on('console', lambda m: errs.append('console ' + m.text) if m.type in ('error', 'warning') and 'fonts.g' not in (m.location or {}).get('url', '') and '[ARCH]' not in m.text else None)
            pg.on('response', lambda r: errs.append(f'{r.status} {r.url}') if r.status >= 400 else None)
            pg.goto(base + page, wait_until='domcontentloaded'); pg.wait_for_function('window.ARCH && document.querySelector("#main h1")', timeout=15000); pg.wait_for_timeout(150)
            ids = pg.evaluate('''() => { const p = document.body.dataset.page; return p === 'index' ? ['', 'pam', 'p-gap', 'line-soar-d-out', 'line-back-c3', 'b-bcp', 'axis-avail', 'fn-authn'] : p === 'industries' ? ['compare', ...ARCH.industries.map(i => i.id), ...ARCH.sheets.filter(s => s.page === p).map(s => s.id)] : ARCH.sheets.filter(s => s.page === p).map(s => s.id) }''')
            if a.only: ids = [i for i in ids if i in a.only.split(',')]
            for i in ids:
                pg.evaluate('i => { location.hash = i }', i); pg.wait_for_timeout(120)
                r = pg.evaluate(JS_CHECK)
                if w < 760: pg.keyboard.press('Escape'); pg.wait_for_timeout(420)  # 下から出る欄が、切り替えのボタンを隠す
                if w < 760 and pg.query_selector('[data-v=plan]'):
                    v = pg.get_attribute('#main .draw[data-view]', 'data-view'); pg.click('[data-v=plan]'); pg.wait_for_timeout(60); r += ['（図面で見る）' + x for x in pg.evaluate(JS_CHECK) if page != 'index.html' or '最小の文字' not in x]; pg.click(f'[data-v={v}]')
                if i == '' and w > 760:
                    for n in range(6): pg.click('.mz [data-z="1.5"]')
                    r += ['（拡大）' + x for x in pg.evaluate(JS_CHECK)]; pg.click('.mz [data-z="0"]')
                if pg.query_selector('[data-v=defs]'):
                    v = pg.get_attribute('#main .draw[data-view]', 'data-view'); pg.click('[data-v=defs]'); pg.wait_for_timeout(60); r += ['（つなぎ方）' + x for x in pg.evaluate(JS_CHECK)]
                    if not a.noshot and i in ('', 'overall', 'space-segments'): pg.screenshot(path=os.path.join(a.out, f'{page[:-5]}-{i or "top"}-{w}-defs.png'))
                    pg.click(f'[data-v={v}]'); pg.wait_for_timeout(40)
                # 切り替えの図は、2枚目からも調べて撮る
                tabs = pg.eval_on_selector_all('#main [data-view-i]', 'l => l.map(b => b.textContent)') if w > 760 else []
                for n, t in list(enumerate(tabs))[1:]:
                    pg.click(f'#main [data-view-i="{n}"]'); pg.wait_for_timeout(60); r += [f'（切り替えの図「{t}」）' + x for x in pg.evaluate(JS_CHECK)]
                    if not a.noshot: pg.screenshot(path=os.path.join(a.out, f'{page[:-5]}-{i}-{w}-v{n + 1}.png'), full_page=True, clip={'x': 0, 'y': 240, 'width': 908, 'height': 720})
                if tabs: pg.click('#main [data-view-i="0"]'); pg.wait_for_timeout(40)
                for x in dict.fromkeys(r): print(f'[{page} {w}] #{i}: {x}'); bad += 1
                if not a.noshot: pg.screenshot(path=os.path.join(a.out, f'{page[:-5]}-{i or "top"}-{w}.png'), full_page=False); pg.screenshot(path=os.path.join(a.out, f'{page[:-5]}-{i or "top"}-{w}-full.png'), full_page=True)
            for x in dict.fromkeys(errs + (pg.evaluate('ARCH.audit()') if w == 1280 else [])): print(f'[{page} {w}] {x}'); bad += 1
            pg.close()
    br.close()
print('問題', bad, '件')  # 文書への URL が開くかは、--urls で別に調べる
sys.exit(1 if bad else 0)
