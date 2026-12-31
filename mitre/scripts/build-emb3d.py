"""MITRE EMB3D の公式データと訳文から、data/emb3d.json と emb3d.html の「JS なしの表示」を作る。

使い方（リポジトリの mitre/ で）:
  python -X utf8 -I scripts/build-emb3d.py <公式データのフォルダ>
    フォルダに置くもの（公式リポジトリの名前 → ここでの名前）:
      assets/emb3d-stix-2.1.json                              → emb3d-stix-2.1.json
      _data/threats_properties_mitigations_mappings.json      → emb3d-map.json
      assets/cra/cra_clause_mitigation_relevance.csv          → emb3d-cra.csv
  入手元: https://github.com/mitre/emb3d （EMB3D 2.1、2026-12-07 公開）
  訳文:   scripts/ja/emb3d.json  {id: {name, desc}}

件数・ID・対応関係が公式と合わなければ、何も書かずに止まる。
"""
import collections, csv, html, json, pathlib, re, sys

SITE = 'https://emb3d.mitre.org/'
HERE = pathlib.Path(__file__).resolve().parent
RAW = pathlib.Path(sys.argv[1])
EXPECT = {'threats': 81, 'mitigations': 89, 'properties': 59, 'relationships': 343, 'cra_rows': 89 * 22, 'cra_support': 606}

LAYERS = [('networking', '通信'), ('application software', 'アプリケーション'),
          ('system software', 'システムソフトウェア'), ('hardware', 'ハードウェア')]
LEVELS = [('foundational', '基礎', 'Foundational'), ('intermediate', '中級', 'Intermediate'), ('leading', '先進', 'Leading')]
MATURITY = {
    'observed adversarial technique': '攻撃者による使用が観測されている（Observed Adversarial Technique）',
    'observed adversarial behavior': '攻撃者による使用が観測されている（Observed Adversarial Behavior）',
    'known exploitable weakness': '悪用できることが知られた弱点（Known Exploitable Weakness）',
    'proof of concept': '概念実証がある（Proof of Concept）',
}
# 公式の対応表の JSON にだけあり、特性の一覧にも STIX にもない番号。名前がないため収録しない。
ORPHAN = {('PID-4114', 'TID-330')}
# CWE の「カテゴリ」。弱点そのものではないので、公式の CWE のページへ送る。
CWE_CATEGORY = {'CWE-1218', 'CWE-1371'}

# CRA 附属書 I の要約。規則 (EU) 2024/2847 の英語の条文を読んで書いたもの。
CRA = {
    'CRA.I.1': ('第I部(1)', 'リスクに見合う安全の水準を確保する設計・開発・製造'),
    'CRA.I.2a': ('第I部(2)(a)', '悪用可能な既知の脆弱性がない状態での提供'),
    'CRA.I.2b': ('第I部(2)(b)', '安全な既定の設定での提供と、元の状態への復帰'),
    'CRA.I.2c': ('第I部(2)(c)', 'セキュリティ更新による脆弱性への対処'),
    'CRA.I.2d': ('第I部(2)(d)', '不正なアクセスからの保護と、その報告'),
    'CRA.I.2e': ('第I部(2)(e)', 'データの機密性の保護'),
    'CRA.I.2f': ('第I部(2)(f)', 'データ・命令・プログラム・設定の完全性の保護'),
    'CRA.I.2g': ('第I部(2)(g)', '必要なデータだけの処理（データの最小化）'),
    'CRA.I.2h': ('第I部(2)(h)', '主要な機能の可用性の保護'),
    'CRA.I.2i': ('第I部(2)(i)', 'ほかの機器やネットワークへの悪影響の最小化'),
    'CRA.I.2j': ('第I部(2)(j)', '外部インターフェイスを含む攻撃対象領域の限定'),
    'CRA.I.2k': ('第I部(2)(k)', 'インシデントの影響を小さくする仕組み'),
    'CRA.I.2l': ('第I部(2)(l)', '内部の動きの記録と監視'),
    'CRA.I.2m': ('第I部(2)(m)', 'データと設定の安全な消去と移行'),
    'CRA.II.1': ('第II部(1)', '脆弱性と構成部品の特定と文書化（SBOM を含む）'),
    'CRA.II.2': ('第II部(2)', '脆弱性への遅滞のない対処'),
    'CRA.II.3': ('第II部(3)', 'セキュリティの効果的で定期的な試験とレビュー'),
    'CRA.II.4': ('第II部(4)', '修正した脆弱性の情報の公開'),
    'CRA.II.5': ('第II部(5)', '協調的な脆弱性開示の方針'),
    'CRA.II.6': ('第II部(6)', '脆弱性の情報を共有しやすくする措置（連絡先を含む）'),
    'CRA.II.7': ('第II部(7)', '更新を安全に配布する仕組み'),
    'CRA.II.8': ('第II部(8)', '更新の速やかで原則無償の配布と、ユーザーへの案内'),
}
CONTRIB = {'Direct support': '直接', 'Enabling support': '前提', 'Assurance support': '確認'}
APPLY = {'Inherent': '', 'Conditional': '・条件つき'}

# 架空の機器。特性の選び方は、この教材が考えた例。
DEVICES = [
    ('plc', '工場のコントローラー', '10年以上前に設計され、専用の IDE でラダー図を書き込む装置を想定。',
     '11 12 121 123 124 13 14 15 21 22 23 232 2321 27 271 273 274 275 28 31 311 312 3122 32 321 322 323 3231 324 33 331 332 3321 34 41 411 4111 4112'),
    ('pump', '医療用のポンプ', '病院のネットワークにつながり、看護師が画面で操作する装置を想定。更新は署名付きで、現場の担当者が行う。',
     '11 12 121 123 124 13 14 15 21 23 232 2322 23221 23222 27 272 2722 273 28 31 312 3122 33 332 3321 3322 34 41 411 4113'),
    ('sat', '衛星の搭載機器', '打上げのあとは誰も触れられない装置を想定。外部の端子は選ばず、地上からの遠隔更新と中継の機能を選んだ。',
     '11 12 121 122 123 124 13 21 23 232 2321 25 252 27 272 2721 275 28 31 312 3122 33 331 41 411 4112 4113 42'),
    ('cam', '家庭のカメラ', 'スマートフォンのアプリとブラウザから見られる、Linux で動く装置を想定。更新は自動で届く。',
     '11 12 121 123 124 1241 13 14 15 21 23 231 232 2322 23221 23222 27 272 2722 273 275 28 31 311 312 3121 3122 33 332 3321 3322 34 41 411 4113'),
]
DEFAULT_DEVICE = 'plc'


def check(ok, msg):
    if not ok:
        sys.exit('NG: ' + msg)


stix = json.loads((RAW / 'emb3d-stix-2.1.json').read_text('utf-8'))['objects']
official = json.loads((RAW / 'emb3d-map.json').read_text('utf-8'))['threats']
cra = list(csv.DictReader((RAW / 'emb3d-cra.csv').open(encoding='utf-8-sig', newline='')))
ja = json.loads((HERE / 'ja' / 'emb3d.json').read_text('utf-8'))

KEY = {'vulnerability': 'x_mitre_emb3d_threat_id', 'course-of-action': 'x_mitre_emb3d_mitigation_id',
       'x-mitre-emb3d-property': 'x_mitre_emb3d_property_id'}
eid = {o['id']: o[KEY[o['type']]] for o in stix if o['type'] in KEY}
by = {k: {o[f]: o for o in sorted((o for o in stix if o['type'] == k), key=lambda o: o[f])} for k, f in KEY.items()}
T, M, P = by['vulnerability'], by['course-of-action'], by['x-mitre-emb3d-property']
rels = [o for o in stix if o['type'] == 'relationship']
check(len(T) == EXPECT['threats'] and len(M) == EXPECT['mitigations'] and len(P) == EXPECT['properties'],
      f'件数 {len(T)} {len(M)} {len(P)}')
check(len(rels) == EXPECT['relationships'], f'関係 {len(rels)}')
check(all(re.fullmatch(r'[TMP]ID-\d+', i) for i in eid.values()) and len(set(eid.values())) == len(eid), 'ID の形・重複')
check(set(ja) == set(eid.values()), f'訳文の過不足 {sorted(set(ja) ^ set(eid.values()))}')
check(all(v['name'].strip() and v['desc'].strip() for v in ja.values()), '空の訳文')


def pairs(kind):
    return {(eid[r['source_ref']], eid[r['target_ref']]) for r in rels if r['relationship_type'] == kind}


mit, rel, sub = pairs('mitigates'), pairs('relates-to'), pairs('subproperty-of')
check(len(mit) + len(rel) + len(sub) == len(rels), '関係の種類・重複')
check({t['id'] for t in official} == set(T), '公式の対応表と脅威の ID')
check(all(T[t['id']]['name'] == t['text'] for t in official), '公式の対応表と脅威の名前')
check({(p['id'], t['id']) for t in official for p in t['properties']} == rel | ORPHAN, '特性と脅威の対応')
check({(m['id'], t['id']) for t in official for m in t['mitigations']} == mit, '対策と脅威の対応')
check(all(M[m['id']]['x_mitre_emb3d_mitigation_maturity'] == m['level'] for t in official for m in t['mitigations']), '対策の水準')
parent = dict(sub)
check(len(parent) == len(sub) and all(P[c]['is_subproperty'] for c in parent), '特性の親子')

check(len(cra) == EXPECT['cra_rows'] and {r['mitigation_id'] for r in cra} == set(M) and {r['clause'] for r in cra} == set(CRA), 'CRA の行')
support = [r for r in cra if r['relevance'] == 'TRUE']
check(len(support) == EXPECT['cra_support'], f'CRA の支援の件数 {len(support)}')
check(all((r['relevance'] == 'TRUE') == (r['contribution'] in CONTRIB) == (r['applicability'] in APPLY) for r in cra), 'CRA の列の食い違い')
check(all(r['emb3d_mitigation_level'].lower() == M[r['mitigation_id']]['x_mitre_emb3d_mitigation_maturity'] for r in cra), 'CRA の水準')

num = lambda i: int(i.split('-')[1])
depthkey = lambda i: i.split('-')[1]            # PID は桁が階層なので、文字列の順に並べる
ref = lambda ids, key=num: [{'t': f"{i} {ja[i]['name']}", 'h': '#' + i} for i in sorted(ids, key=key)]
lname = {k: j for k, j, _ in LEVELS}
layer_name = dict(LAYERS)


def weaknesses(o):
    # 番号はリンク先の URL から取る（公式データの表示名に、番号の打ち間違いがあるため）
    ids = sorted({'CWE-' + n for n in re.findall(r'cwe\.mitre\.org/data/definitions/(\d+)', o['x_mitre_emb3d_threat_CWEs'])}, key=num)
    check(ids, o['name'] + ' に CWE がない')
    return [{'t': i + '（カテゴリ）', 'h': f'https://cwe.mitre.org/data/definitions/{num(i)}.html'} if i in CWE_CATEGORY
            else {'t': i, 'h': f'weakness.html#{i}'} for i in ids]


def cves(o):
    s = o['x_mitre_emb3d_threat_CVEs']
    ids = {i.upper() for i in re.findall(r'\((?:https?://)[^)]*?(CVE-\d{4}-\d{4,})\)', s, re.I)}
    left = re.findall(r'CVE-\d{4}-\d{4,}', re.sub(r'\[[^\]]*\]\([^)]*\)', '', s), re.I)
    ids |= {i.upper() for i in left}
    return [{'t': i, 'h': 'https://www.cve.org/CVERecord?id=' + i} for i in sorted(ids)]


def iec(o):
    rows = [x.strip('- \u00a0').replace('\u00a0', ' ') for x in o['x_mitre_emb3d_mitigation_IEC_62443_mappings'].split('\n')]
    return [{'t': re.sub(r'\s+', ' ', x)} for x in rows if x and x.lower() != 'none']


items = []
for t, o in T.items():
    ms = {m for m, x in mit if x == t}
    ps = {p for p, x in rel if x == t}
    check(ms and ps, t + ' に対策か特性がない')
    items.append({'id': t, 'name': ja[t]['name'], 'en': o['name'], 'group': 'T-' + o['x_mitre_emb3d_threat_category'], 'desc': ja[t]['desc'],
                  'facts': [['証拠の段階', MATURITY[o['x_mitre_emb3d_threat_maturity']]], ['この脅威が生じる特性', ref(ps, depthkey)]]
                  + [[f'{j}の対策（{e}）', ref({m for m in ms if M[m]['x_mitre_emb3d_mitigation_maturity'] == k})] for k, j, e in LEVELS]
                  + [['弱点（CWE）', weaknesses(o)], ['関連する CVE の例', cves(o)]],
                  'url': f'{SITE}threats/{t}.html',
                  'layer': o['x_mitre_emb3d_threat_category'], 'pids': sorted(ps, key=depthkey), 'mids': sorted(ms, key=num)})
for m, o in M.items():
    k = o['x_mitre_emb3d_mitigation_maturity']
    rows = [r for r in support if r['mitigation_id'] == m]
    link = lambda r: {'t': f"{CRA[r['clause']][0]} {CRA[r['clause']][1]}〔{CONTRIB[r['contribution']]}{APPLY[r['applicability']]}〕",
                      'h': f"{SITE}cra/clauses/{r['clause'].lower().replace('.', '-')}.html"}
    items.append({'id': m, 'name': ja[m]['name'], 'en': o['name'], 'group': 'M-' + k, 'desc': ja[m]['desc'],
                  'facts': [['水準', f"{lname[k]}（{k.capitalize()}）"], ['効く脅威', ref({t for x, t in mit if x == m})],
                            ['ISA/IEC 62443-4-2 の要件（公式の対応づけ）', iec(o)],
                            ['CRA 附属書 I の要件のうち、支えるもの（公式の対応表。印の意味は「CRA との対応」の節）', [link(r) for r in rows if r['clause'] != 'CRA.I.1']],
                            ['CRA の全体の方針との対応', [link(r) for r in rows if r['clause'] == 'CRA.I.1']]],
                  'url': f'{SITE}mitigations/{m}.html', 'level': k})
for p in sorted(P, key=depthkey):
    o = P[p]
    x = {'id': p, 'name': ja[p]['name'], 'en': o['name'], 'group': 'P-' + o['category'].lower(), 'desc': ja[p]['desc'],
         'facts': [['生じる脅威', ref({t for q, t in rel if q == p})], ['下位の特性', ref({c for c, q in sub if q == p}, depthkey)],
                   ['この説明について', '公式の特性には、名前だけがあり説明がありません。上の説明は、この教材が書いたものです。']],
         'url': SITE + 'properties-list/', 'layer': o['category'].lower()}
    if p in parent:
        x['parent'] = parent[p]
    items.append(x)

groups = ([{'id': 'T-' + k, 'name': '脅威：' + j} for k, j in reversed(LAYERS)]
          + [{'id': 'M-' + k, 'name': f'対策：{j}（{e}）'} for k, j, e in LEVELS]
          + [{'id': 'P-' + k, 'name': '特性：' + j} for k, j in reversed(LAYERS)])
check(all(any(i['group'] == g['id'] for i in items) for g in groups) and {i['group'] for i in items} == {g['id'] for g in groups}, '分類')
ids = {i['id'] for i in items}
for i in items:
    for _, v in i['facts']:
        for r in v if isinstance(v, list) else []:
            check(not r.get('h', '').startswith('#') or r['h'][1:] in ids, f"{i['id']} の行き先 {r}")

devices = []
for d, name, note, s in DEVICES:
    ps = ['PID-' + n for n in s.split()]
    check(set(ps) <= set(P) and all(parent.get(p, p) in ps for p in ps), f'{name} の特性（親の抜け・番号）')
    devices.append({'id': d, 'name': name, 'note': note, 'pids': ps})

# —— JS が動かないときの表示：既定の機器の、層ごとの一覧 ——
item = {i['id']: i for i in items}
esc = html.escape


def static(dev):
    out = []
    for k, j in LAYERS:
        ps = [p for p in dev['pids'] if item[p]['layer'] == k]
        ts = [i for i in items if i['id'][0] == 'T' and i['layer'] == k and set(i['pids']) & set(dev['pids'])]
        ms = {m for t in ts for m in t['mids']}
        out.append(f'<section><h3>{j}</h3><p>選んだ特性：{esc("、".join(item[p]["name"] for p in ps))}</p>')
        out.append('<h4>当てはまる脅威</h4><ul>' + ''.join(f'<li>{t["id"]} {esc(t["name"])}</li>' for t in ts) + '</ul>')
        out.append('<h4>対策の候補</h4><dl>' + ''.join(
            f'<dt>{lj}</dt><dd>{esc("、".join(m + " " + item[m]["name"] for m in sorted(ms, key=num) if item[m]["level"] == lk)) or "なし"}</dd>'
            for lk, lj, _ in LEVELS) + '</dl></section>')
    return '\n'.join(out)


def cra_table():
    n = collections.Counter(r['clause'] for r in support)
    return '\n'.join(f'<tr{"" if n[c] else " class=none"}><th scope="row">{a}</th><td>{b}</td><td>{n[c] or "なし"}</td></tr>' for c, (a, b) in CRA.items())


page = HERE.parent / 'emb3d.html'
src = page.read_text('utf-8')
for mark, body in (('stage', static(next(d for d in devices if d['id'] == DEFAULT_DEVICE))), ('cra', cra_table())):
    src, n = re.subn(rf'(<!-- {mark}:start -->).*?(<!-- {mark}:end -->)', lambda m: f'{m[1]}\n{body}\n{m[2]}', src, flags=re.S)
    check(n == 1, f'emb3d.html に {mark} の目印がない')

data = {'groups': groups, 'items': items, 'devices': devices,
        'layers': [{'id': k, 'name': j} for k, j in LAYERS], 'levels': [{'id': k, 'name': j, 'en': e} for k, j, e in LEVELS]}
(HERE.parent / 'data' / 'emb3d.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), 'utf-8', newline='\n')
page.write_text(src, 'utf-8', newline='\n')

print(f'OK: 脅威{len(T)} 対策{len(M)} 特性{len(P)} 関係{len(rels)}（緩和{len(mit)} 特性→脅威{len(rel)} 親子{len(sub)}） CRA 支援{len(support)}')
for d in devices:
    ts = [i for i in items if i['id'][0] == 'T' and set(i['pids']) & set(d['pids'])]
    ms = {m for t in ts for m in t['mids']}
    f = [t for t in ts if any(item[m]['level'] == 'foundational' for m in t['mids'])]
    print(d['name'], f"特性{len(d['pids'])} 脅威{len(ts)} 対策{len(ms)} 基礎で候補あり{len(f)} 基礎なし:", [t['id'] for t in ts if t not in f],
          {j: sum(t['layer'] == k for t in ts) for k, j in LAYERS})
