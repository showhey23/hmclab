"""weakness.json（CWE と CAPEC の一覧）を作り、weakness.html の Top 25 の表を書き直す。

使い方（mitre/ で実行）:
  python -X utf8 -I scripts/build-weakness.py <cwec_v5.1.xml> <capec.xml> <top25.html> <emb3d-stix-2.1.json>
  --check を付けると、照合だけして何も書かない。

入手元:
  CWE 5.1      https://cwe.mitre.org/data/xml/cwec_latest.xml.zip（展開して渡す）
  CAPEC 3.9    https://capec.mitre.org/data/xml/capec_latest.xml
  2026 Top 25  https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html
  EMB3D 2.1    emb3d-stix-2.1.json（https://emb3d.mitre.org/ の STIX 形式。脅威が参照する CWE を調べる）

訳文は scripts/ja/weakness.json の {id: {name, desc, mit}}。mit は公式の対策の要約で、公式に対策がない項目には付けない。
件数・ID・対応関係が公式と合わない、訳文が過不足、weakness.html の図に書いた「公式」の対応づけが
公式のデータにない、のどれかがあれば、何も書き出さずに止まる。
"""
import html
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from collections import Counter

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = '{http://cwe.mitre.org/cwe-8}'
C = '{http://capec.mitre.org/capec-3}'

# 公式の版と件数。版を上げるときは、公式ページの件数と見比べて直す
EXPECT = {'cwe': '5.1', 'capec': '3.9', 'cweTotal': 957, 'capecTotal': 559, 'meta': 61,
          'cweItems': 97, 'capecItems': 110, 'attackDropped': 7}
# CWE-307 は入口の例、CAPEC-66・600 は入口の例、88・126・664 は設計レビューの机と Top 25 の代表的な突き方
EXTRA_CWE = {'307'}
EXTRA_CAPEC = {'66', '600', '88', '126', '664'}

PILLAR = {'284': 'アクセス制御', '435': '部品どうしの相互作用', '664': 'リソースの管理', '682': '計算',
          '691': '処理の流れの制御', '693': '防御の仕組み', '697': '比較', '703': '例外的な条件の扱い',
          '707': '無害化と入力検証', '710': '開発の規約と文書'}
MECHANISM = {'156': '人やシステムをだます', '210': '既存の機能を悪用する', '255': 'データ構造を操作する',
             '262': 'システムのリソースを操作する', '152': '想定外のものを差し込む', '223': '確率的な手法を使う',
             '172': 'タイミングと状態を操作する', '118': '情報を集めて分析する', '225': 'アクセス制御を破る'}
LEVEL = {'Pillar': '最上位の分類（Pillar）', 'Class': '広い分類（Class）', 'Base': '基本の弱点（Base）',
         'Variant': '特定の技術や条件での弱点（Variant）', 'Compound': '複数の弱点の組み合わせ（Compound）',
         'Meta': '最上位の型（Meta）', 'Standard': '標準の型（Standard）', 'Detailed': '詳しい型（Detailed）'}
USAGE = {'Allowed': '使ってよい', 'Allowed-with-Review': '使えるが、より具体的なものがないか確かめる',
         'Discouraged': '勧められていない（より具体的な CWE を選ぶ）', 'Prohibited': '使えない'}
PHASE = {'Requirements': '要件定義', 'Architecture and Design': '設計', 'Implementation': '実装',
         'Build and Compilation': 'ビルド', 'Documentation': '文書化', 'Testing': '試験', 'Integration': '統合',
         'Manufacturing': '製造', 'Distribution': '配布', 'Installation': '導入', 'System Configuration': 'システムの設定',
         'Operation': '運用', 'Policy': '方針', 'Patching and Maintenance': '保守', 'Bundling': '同梱', 'Porting': '移植'}
GRADE = {'Very High': '非常に高い', 'High': '高い', 'Medium': '中くらい', 'Low': '低い', 'Very Low': '非常に低い'}
SHORT = {'79': 'クロスサイトスクリプティング', '78': 'OS コマンドインジェクション', '89': 'SQL インジェクション',
         '306': '重要な機能への認証の欠如', '284': 'アクセス制御の不備', '94': 'コードインジェクション',
         '22': 'パストラバーサル', '502': '信頼できないデータのデシリアライズ', '416': '解放済みメモリの使用',
         '862': '認可の欠如', '20': '入力検証の不備', '787': '範囲外の書き込み', '918': 'SSRF', '287': '認証の不備',
         '434': '危険なファイルのアップロード', '122': 'ヒープのオーバーフロー', '288': '別の経路による認証の回避',
         '269': '権限管理の不備', '121': 'スタックのオーバーフロー', '125': '範囲外の読み取り',
         '200': '機微な情報の露出', '863': '誤った認可', '693': '防御の仕組みの失敗', '77': 'コマンドインジェクション',
         '98': 'PHP のファイル読み込み'}

# 弱点ではなく見出し（Grouping）の項目を、どの分類の下に置くか
GROUPING = {'1218': '664', '1371': '710'}

errors = []


def need(ok, msg):
    if not ok:
        errors.append(msg)


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def num(ids):
    return sorted(ids, key=int)


args = [a for a in sys.argv[1:] if a != '--check']
if len(args) != 4:
    sys.exit(__doc__)
for path in args[:2]:
    # 公式の XML に実体の宣言はない。あれば、膨らむ罠かもしれないので読まない
    if '<!ENTITY' in read(path)[:20000]:
        sys.exit('XML に実体の宣言があるので、読まずに止めました: ' + path)
cweRoot = ET.parse(args[0]).getroot()
capRoot = ET.parse(args[1]).getroot()
top25Html = read(args[2])
emb = json.loads(read(args[3]))['objects']
ja = json.loads(read(os.path.join(HERE, 'scripts', 'ja', 'weakness.json')))
attack = json.loads(read(os.path.join(HERE, 'data', 'attack_v20_data.json')))

# —— ATT&CK v20 の名前（親技術：サブ技術）
T = {t['id']: (t['parentName'] + '：' if t.get('parentName') else '') + t['name']
     for tac in attack['tactics'] for t in tac['techs']}

# —— CWE
need(cweRoot.get('Version') == EXPECT['cwe'], 'CWE の版が違う: ' + str(cweRoot.get('Version')))
W = {w.get('ID'): w for w in cweRoot.iter(N + 'Weakness')}
G = {g.get('ID'): g for g in cweRoot.iter(N + 'Grouping')}
live = {k for k, w in W.items() if w.get('Status') != 'Deprecated'}
need(len(live) == EXPECT['cweTotal'], f'CWE の有効な件数が違う: {len(live)}')
parents = {k: list(dict.fromkeys(r.get('CWE_ID') for r in w.iter(N + 'Related_Weakness')
                                 if r.get('Nature') == 'ChildOf' and r.get('View_ID') == '1000')) for k, w in W.items()}


def ancestors(k):
    out = set()
    for p in parents[k]:
        out |= {p} | ancestors(p)
    return out


# —— Top 25
top = {}
for row in re.findall(r'<tr role="row">(.*?)</tr>', top25Html, re.S):
    cells = [html.unescape(re.sub(r'<span.*?</span>|<[^>]+>', '', c, flags=re.S)).strip()
             for c in re.findall(r'<td role="cell">(.*?)</td>', row, re.S)]
    if len(cells) == 8:
        top[cells[1][4:]] = dict(rank=int(cells[0]), en=cells[2], score=cells[3], cve=int(cells[4]),
                                 kev=int(cells[5]), cvss=cells[6], epss=cells[7])
need(len(top) == 25 and sorted(v['rank'] for v in top.values()) == list(range(1, 26)), f'Top 25 が読めない: {len(top)}')
need(sum(v['cve'] for v in top.values()) == 51426, 'Top 25 の CVE の合計が、公式の Key Insights の 51,426 と違う')
need(set(SHORT) == set(top), '短い名前の過不足')

# —— EMB3D の脅威が参照する CWE（リンク先の番号を正とする。表示の番号に誤記があるため）
embRef = {}
for o in emb:
    if o['type'] == 'vulnerability':
        for k in re.findall(r'cwe\.mitre\.org/data/definitions/(\d+)', o.get('x_mitre_emb3d_threat_CWEs') or ''):
            embRef.setdefault(k, set()).add(o['x_mitre_emb3d_threat_id'])
need(all(k in live or k in G for k in embRef), 'EMB3D が参照する CWE が CWE にない: '
     + str([k for k in embRef if k not in live and k not in G]))

upper = {a for k in top if k in W for a in ancestors(k) if W[a].get('Abstraction') in ('Pillar', 'Class')}
cweIds = set(top) | EXTRA_CWE | upper | set(embRef)

# —— CAPEC
need(capRoot.get('Version') == EXPECT['capec'], 'CAPEC の版が違う')
A = {a.get('ID'): a for a in capRoot.iter(C + 'Attack_Pattern')}
# 公式ページの件数（559）は Obsolete の1件を含む。一覧には、使われていない Obsolete は入れない
need(sum(a.get('Status') != 'Deprecated' for a in A.values()) == EXPECT['capecTotal'], 'CAPEC の件数が違う')
active = {k for k, a in A.items() if a.get('Status') not in ('Deprecated', 'Obsolete')}
capAttack, dropped = {}, []
for k in active:
    ids = ['T' + m.findtext(C + 'Entry_ID') for m in A[k].iter(C + 'Taxonomy_Mapping') if m.get('Taxonomy_Name') == 'ATTACK']
    capAttack[k] = [t for t in ids if t in T]
    dropped += [(k, t) for t in ids if t not in T]
# CWE と CAPEC は、片方のデータにだけ書かれた対応があるので、両方を合わせる
link = {(r.get('CWE_ID'), k) for k in active for r in A[k].iter(C + 'Related_Weakness') if r.get('CWE_ID') in live}
link |= {(k, r.get('CAPEC_ID')) for k in live for r in W[k].iter(N + 'Related_Attack_Pattern') if r.get('CAPEC_ID') in active}
capOf, cweOf = {}, {}
for w, c in link:
    capOf.setdefault(w, set()).add(c)
    cweOf.setdefault(c, set()).add(w)
capParent = {k: [r.get('CAPEC_ID') for r in A[k].iter(C + 'Related_Attack_Pattern')
                 if r.get('Nature') == 'ChildOf' and r.get('CAPEC_ID') in active] for k in active}
meta = {k for k in active if A[k].get('Abstraction') == 'Meta'}
need(len(meta) == EXPECT['meta'], f'Meta の件数が違う: {len(meta)}')
capIds = meta | EXTRA_CAPEC | {k for k in active if capAttack[k] and any(r.get('CWE_ID') in top for r in A[k].iter(C + 'Related_Weakness'))}
gone = [(k, t) for k, t in dropped if k in capIds]
need(len(gone) == EXPECT['attackDropped'], f'外した ATT&CK の対応の件数が違う: {gone}')
members = {m.get('CAPEC_ID'): c.get('ID') for c in capRoot.iter(C + 'Category') if c.get('ID') in MECHANISM for m in c.iter(C + 'Has_Member')}


def mechanisms(k):
    if k in members:
        return {members[k]}
    return set().union(*(mechanisms(p) for p in capParent[k])) if capParent[k] else set()


# —— 訳文の過不足
want = {'CWE-' + k for k in cweIds} | {'CAPEC-' + k for k in capIds}
need(len(cweIds) == EXPECT['cweItems'], f'CWE の収録件数が違う: {len(cweIds)}')
need(len(capIds) == EXPECT['capecItems'], f'CAPEC の収録件数が違う: {len(capIds)}')
need(want == set(ja), f'訳文の過不足: 足りない {sorted(want - set(ja))[:9]} 余り {sorted(set(ja) - want)[:9]}')
for i, v in ja.items():
    need(v.get('name') and v.get('desc'), i + ' の訳文が空')
    e = W.get(i[4:]) if i[:4] == 'CWE-' else A.get(i[6:])
    has = e is not None and any(''.join(m.itertext()).strip() for m in e.iter((N if i[:4] == 'CWE-' else C) + 'Mitigation'))
    need(bool(v.get('mit')) == has, i + ' の対策の要約が、公式の対策の有無と合わない')
usedPhase = Counter(p.text for k in cweIds if k in W for p in W[k].iter(N + 'Phase'))
need(set(usedPhase) <= set(PHASE), f'知らない工程: {set(usedPhase) - set(PHASE)}')
if errors:
    sys.exit('\n'.join(['止めました。'] + errors))


def refs(prefix, ids, known):
    """収録した項目へのリンク。収録していないものは件数だけを書く。"""
    inside = num(k for k in ids if k in known)
    out = [{'t': f'{prefix}{k} {ja[prefix + k]["name"]}', 'h': f'#{prefix}{k}'} for k in inside]
    rest = len(ids) - len(inside)
    if rest:
        out.append({'t': f'ほか{rest}件は公式ページで見られます' if out else f'{rest}件あります（この一覧の外。公式ページで見られます）'})
    return out


def official(prefix, ids, known):
    """直接の親。収録していないものは、公式ページへのリンクにする。"""
    base = 'https://cwe.mitre.org/data/definitions/' if prefix == 'CWE-' else 'https://capec.mitre.org/data/definitions/'
    return [{'t': f'{prefix}{k} {ja[prefix + k]["name"]}', 'h': f'#{prefix}{k}'} if k in known
            else {'t': f'{prefix}{k}（公式ページ）', 'h': f'{base}{k}.html'} for k in ids]


NOMIT = '公式の項目には、対策の記載がありません。'
items = []
childOf = {}
for k in cweIds:
    for p in parents.get(k, []):
        childOf.setdefault(p, set()).add(k)
order = sorted(top, key=lambda k: top[k]['rank']) + num(cweIds - set(top))
for k in order:
    i = 'CWE-' + k
    if k in G:
        kids = [m.get('CWE_ID') for m in G[k].iter(N + 'Has_Member')]
        items.append(dict(id=i, name=ja[i]['name'], en=G[k].get('Name'), group=['p' + GROUPING[k]], desc=ja[i]['desc'], facts=[
            ['粒度', '弱点を束ねる見出し（Grouping）'],
            ['CVE の原因の番号として', USAGE[G[k].findtext('.//' + N + 'Usage')]],
            ['まとめている弱点', official('CWE-', kids, cweIds)],
            ['EMB3D で参照する脅威', [{'t': t, 'h': 'emb3d.html#' + t} for t in sorted(embRef.get(k, ()))]],
        ], url=f'https://cwe.mitre.org/data/definitions/{k}.html'))
        continue
    w = W[k]
    roots = [p for p in {k} | ancestors(k) if W[p].get('Abstraction') == 'Pillar']
    need(roots, i + ' の最上位の分類がない')
    facts = [['粒度', LEVEL[w.get('Abstraction')]], ['CVE の原因の番号として', USAGE[w.findtext('.//' + N + 'Usage')]]]
    if k in top:
        t = top[k]
        need(t['en'] == w.get('Name'), i + ' の名前が Top 25 と違う')
        facts.append(['2026年の Top 25', f'{t["rank"]}位（スコア {t["score"]}）。CVE {t["cve"]:,}件、うち KEV に載ったもの {t["kev"]}件。平均 CVSS {t["cvss"]}、平均 EPSS {t["epss"]}'])
    phases = list(dict.fromkeys(PHASE[p.text] for p in w.iter(N + 'Phase')))
    facts += [['入り込みやすい工程', '、'.join(sorted(phases, key=list(PHASE.values()).index))],
              ['対策の要点（公式の対策の要約）', ja[i].get('mit') or NOMIT],
              ['この弱点の突き方（CAPEC）', refs('CAPEC-', capOf.get(k, set()), capIds)],
              ['上の分類', official('CWE-', parents[k], cweIds)],
              ['下の弱点（収録分）', refs('CWE-', childOf.get(k, set()), cweIds)],
              ['EMB3D で参照する脅威', [{'t': t, 'h': 'emb3d.html#' + t} for t in sorted(embRef.get(k, ()))]]]
    items.append(dict(id=i, name=ja[i]['name'], en=w.get('Name'), group=(['top'] if k in top else []) + ['p' + p for p in num(roots)],
                      desc=ja[i]['desc'], facts=[f for f in facts if f[1]], url=f'https://cwe.mitre.org/data/definitions/{k}.html'))


def capSort(k):
    """親のすぐ後ろに子を並べる鍵。"""
    chain, seen = [int(k)], {k}
    while capParent[k] and capParent[k][0] not in seen:
        k = capParent[k][0]
        seen.add(k)
        if k in capIds:
            chain.insert(0, int(k))
    return chain


for k in sorted(capIds, key=capSort):
    i, a = 'CAPEC-' + k, A[k]
    groups = mechanisms(k)
    need(groups, i + ' の分類がない')
    up = capParent[k]
    x = dict(id=i, name=ja[i]['name'], en=a.get('Name').strip(), group=['m' + g for g in MECHANISM if g in groups], desc=ja[i]['desc'])
    if up and up[0] in capIds:
        x['parent'] = 'CAPEC-' + up[0]
        up = up[1:]
    facts = [['粒度', LEVEL[a.get('Abstraction')]]]
    lk, sv = a.findtext(C + 'Likelihood_Of_Attack'), a.findtext(C + 'Typical_Severity')
    facts += [['起こりやすさ・深刻さ', '、'.join(([f'起こりやすさは{GRADE[lk]}'] if lk else []) + ([f'典型的な深刻さは{GRADE[sv]}'] if sv else []))],
              ['突かれる弱点（CWE）', refs('CWE-', cweOf.get(k, set()), cweIds)],
              ['ATT&CK で対応する技術', [{'t': f'{t} {T[t]}', 'h': 'map.html#' + t} for t in capAttack[k]]],
              ['対策の要点（公式の対策の要約）', ja[i].get('mit') or NOMIT],
              ['ほかの上の型' if 'parent' in x else '上の型', official('CAPEC-', up, capIds)]]
    x.update(facts=[f for f in facts if f[1]], url=f'https://capec.mitre.org/data/definitions/{k}.html')
    items.append(x)

usedGroups = {g for x in items for g in x['group']}
groups = [{'id': 'top', 'name': 'CWE：2026年の Top 25（順位の順）'}]
groups += [{'id': 'p' + k, 'name': 'CWE：' + v} for k, v in PILLAR.items() if 'p' + k in usedGroups]
groups += [{'id': 'm' + k, 'name': 'CAPEC：' + v} for k, v in MECHANISM.items() if 'm' + k in usedGroups]
need(usedGroups <= {g['id'] for g in groups}, '名前のない分類がある')

# —— 一覧の中のリンクがすべて届くこと
ids = {x['id'] for x in items}
need(len(ids) == len(items), 'ID が重なっている')
for x in items:
    for _, v in x['facts']:
        for r in v if isinstance(v, list) else []:
            h = r.get('h', '')
            need(not h.startswith('#') or h[1:] in ids, f'{x["id"]}: 届かないリンク {h}')
            need(not h.startswith('map.html#') or h[9:] in T, f'{x["id"]}: v20 にない技術 {h}')

# —— weakness.html の照合と、Top 25 の表
page = os.path.join(HERE, 'weakness.html')
src = read(page)
plain = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s)).strip()
nodes = re.findall(r'<div class="chain" data-map="(CWE-\d+) (公式|整理) (CAPEC-\d+) (公式|整理|なし) ?(T[\d.]*)?"', src)
need(len(nodes) >= 7, f'設計レビューのつながりが読めない: {len(nodes)}')
for w, r1, c, r2, t in nodes:
    need(((w[4:], c[6:]) in link) == (r1 == '公式'), f'{w}→{c} の「{r1}」が公式のデータと合わない')
    if r2 != 'なし':
        need((t in capAttack[c[6:]]) == (r2 == '公式'), f'{c}→{t} の「{r2}」が公式のデータと合わない')
for h, label in re.findall(r'<a href="(?:#|map\.html#)([A-Z]+-?[\d.]+)" data-name>(.*?)</a>', src):
    name = ja[h]['name'] if h in ja else T.get(h)
    need(name and plain(label) == f'{h} {name}', f'weakness.html の {h} の名前が違う: {plain(label)} ／ {name}')
for h in re.findall(r'href="#((?:CWE|CAPEC)-\d+)"', src):
    need(h in ids, f'weakness.html のリンク先 {h} が一覧にない')
need(f'CWE は{EXPECT["cweTotal"]}件のうち{len(cweIds) - len(GROUPING)}件' in src and f'CAPEC は{EXPECT["capecTotal"]}件のうち{len(capIds)}件' in src,
     'weakness.html の収録件数の文が合わない')
rows = '\n'.join(
    f'<tr data-id="CWE-{k}" data-cve="{t["cve"]}" data-kev="{t["kev"]}"><td>{t["rank"]}</td>'
    f'<th scope="row"><a href="#CWE-{k}">CWE-{k}</a> <span>{html.escape(SHORT[k])}</span></th>'
    f'<td>{t["cve"]:,}</td><td>{t["kev"]}</td><td>{t["kev"] / t["cve"] * 1000:.1f}</td><td>{t["cvss"]}</td><td>{t["epss"]}</td></tr>'
    for k, t in sorted(top.items(), key=lambda kv: kv[1]['rank']))
new, n = re.subn(r'(<!-- top25 -->\n).*?(<!-- /top25 -->)', lambda m: m.group(1) + rows + '\n' + m.group(2), src, flags=re.S)
need(n == 1, 'Top 25 の表を入れる場所がない')
if errors:
    sys.exit('\n'.join(['止めました。'] + errors))

print(f'CWE {len(cweIds)}（Top 25 {len(top)}・上の分類 {len(upper)}・EMB3D の参照 {len(embRef)}）／有効 {len(live)}')
print(f'CAPEC {len(capIds)}（Meta {len(meta)}）／公式の件数 {EXPECT["capecTotal"]}')
print(f'CWE と CAPEC の対応 {sum(1 for w, c in link if w in cweIds and c in capIds)}組（一覧の中）、CAPEC→ATT&CK {sum(len(capAttack[k]) for k in capIds)}組、外した対応 {gone}')
if '--check' in sys.argv:
    print('照合だけして終わりました。')
else:
    with open(os.path.join(HERE, 'data', 'weakness.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump({'meta': {'cwe': EXPECT['cwe'], 'capec': EXPECT['capec'], 'checked': '2026-12-31'}, 'groups': groups, 'items': items},
                  f, ensure_ascii=False, separators=(',', ':'))
    if new != src:
        with open(page, 'w', encoding='utf-8', newline='\n') as f:
            f.write(new)
    print('data/weakness.json を書きました。')
