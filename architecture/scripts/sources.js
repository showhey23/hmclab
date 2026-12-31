/* SOURCES.md の表を、js/data/*.js から作り直す。印（<!-- 自動:名前 -->）の間だけを書き換え、ほかの文は残す。
   node scripts/sources.js（architecture/ のどこから動かしてもよい） */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const c = vm.createContext({ console: { warn() {}, log() {} } }); c.window = c;
for (const f of ['core.js', ...['docs', 'map', 'foundation', 'functions-a', 'functions-b', 'industries-a', 'industries-b'].map(x => `data/${x}.js`)]) vm.runInContext(read('js/' + f), c, { filename: f });
const A = c.ARCH, cell = s => String(s ?? '').replace(/\|/g, '／').replace(/\s*\n\s*/g, ' ').trim() || '—';
const AREAS = ['全体図', '共通', '機能', '事業'], use = {}, open = [], total = { doc: 0, own: 0, open: 0 };

const seen = new Set();  // 全体図のデータは、枠と部品が互いを指している
const walk = (o, area, no) => {
  if (!o || typeof o !== 'object' || seen.has(o)) return;
  seen.add(o);
  if (Array.isArray(o)) return o.forEach(x => walk(x, area, no));
  if (Array.isArray(o.basis)) o.basis.forEach(b => {
    total[b.doc ? 'doc' : b.own ? 'own' : 'open']++;
    if (b.doc) (use[b.doc] ??= AREAS.map(() => 0))[AREAS.indexOf(area)]++;
    else if (b.open) open.push([no, b.open]);
  });
  Object.entries(o).forEach(([k, v]) => k !== 'basis' && walk(v, area, no));
};
walk(A.map, '全体図', '全体図');
A.sheets.forEach(s => walk(s, { foundation: '共通', functions: '機能', industries: '事業' }[s.page], s.no));
A.industries.forEach(x => walk(x, '事業', x.no));

const STATE = { final: '確定', draft: '草案', living: '更新が続く' }, sum = u => u.reduce((a, b) => a + b, 0);
const row = ([id, u]) => {
  const d = A.docList[id];
  return `| ${cell(d.name)} (\`${id}\`) | ${cell(d.ver)}${d.note ? '。' + cell(d.note) : ''} | ${STATE[d.state] || cell(d.state)} | ${cell(d.scope)} | ${u.map(n => n || '').join(' | ')} | ${cell(d.checked)} | ${d.url}${d.pdf ? ' ／ 本文 ' + d.pdf : ''} |`;
};
const all = Object.entries(use).sort((a, b) => sum(b[1]) - sum(a[1]) || (a[0] < b[0] ? -1 : 1));
const table = l => ['| 文書 | 版 | 状態 | 向き先と強さ | ' + AREAS.join(' | ') + ' | 確認日 | URL |', '|---|---|---|---|---|---|---|---|---|---|', ...l.map(row)].join('\n');
const shared = all.filter(x => x[1].filter(Boolean).length > 1), only = i => all.filter(x => x[1].filter(Boolean).length === 1 && x[1][i]);
const unused = Object.keys(A.docList).filter(id => !use[id]);

const byOpen = {}; open.forEach(([no, t]) => (byOpen[t] ??= new Set()).add(no));
const blocks = {
  数: `図面 ${A.sheets.length} 枚と、事業の概要 ${A.industries.length} 件。根拠の行は ${total.doc + total.own + total.open} 件で、一次文書が ${total.doc} 件、本教材の設計が ${total.own} 件、未確認が ${total.open} 件。引いた文書は ${all.length} 件。`,
  文書: [['複数の場所で使う文書', shared], ['共通の構成だけで使う文書', only(1)], ['機能だけで使う文書', only(2)], ['事業特性別だけで使う文書', only(3)], ['全体の論理構成図だけで使う文書', only(0)]].filter(x => x[1].length).map(([t, l]) => `### ${t}（${l.length}件）\n\n${table(l)}`).join('\n\n'),
  通信: ['| 名前 | 仕様 | 版と状態 | 注意 | URL |', '|---|---|---|---|---|', ...Object.entries(A.protos).map(([k, p]) => `| ${cell(k)} | ${p.spec ? cell(p.spec) + '：' : ''}${cell(p.name)} | ${cell(p.ver)} | ${cell(p.note)} | ${cell(p.url)} |`)].join('\n'),
  未確認: ['| 図 | 画面の文 |', '|---|---|', ...Object.entries(byOpen).map(([t, s]) => `| ${[...s].join('、')} | ${cell(t)} |`)].join('\n')
};
let md = read('SOURCES.md').replace(/\r\n/g, '\n');
for (const [k, v] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- 自動:${k} -->)[^]*?(<!-- /自動 -->)`);
  if (!re.test(md)) throw new Error(`SOURCES.md に印がない：${k}`);
  md = md.replace(re, (_, a, b) => `${a}\n${v}\n${b}`);
}
fs.writeFileSync(path.join(root, 'SOURCES.md'), md);
console.log(blocks.数, unused.length ? '使っていない文書: ' + unused.join('、') : '');
