"""ics-mobile.json を作る（ATT&CK for ICS / Mobile v20.2）。

使い方（mitre/ で実行）:
  python -X utf8 -I scripts/build-ics-mobile.py <ics.json> <mobile.json> [enterprise.json]

入手元: https://github.com/mitre-attack/attack-stix-data
  ics-attack/ics-attack-20.2.json、mobile-attack/mobile-attack-20.2.json
  enterprise-attack/enterprise-attack-20.2.json（任意。渡すと、同じ英語名の日本語名が
  data/attack_v20_data.json とそろっているかも調べる）

訳文は scripts/ja/ics-mobile.json の {id: {name, desc}}。
件数・ID・関係が公式と合わない、訳文が欠けている、ics-mobile.html の図に書いた名前や
対策が公式の対応づけと違う、のどれかがあれば、何も書き出さずに止まる。
"""
import html
import json
import os
import re
import sys
from collections import defaultdict

here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERSION = '20.2'
# 戦術、親技術、サブ技術、緩和策、資産、技術と緩和策の対応、技術と資産の対応
EXPECT = {'ics': (12, 78, 26, 53, 18, 424, 933), 'mobile': (12, 78, 47, 13, 0, 167, 0)}
LABEL = {'ics': 'ICS', 'mobile': 'Mobile'}
SECTOR = {'General': '共通', 'Electric': '電力', 'Water and Wastewater': '上下水道'}
errors = []


def need(ok, msg):
    if not ok:
        errors.append(msg)


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def active(o):
    return not o.get('revoked') and not o.get('x_mitre_deprecated')


def ext(o):
    return next(r for r in o['external_references'] if r['source_name'].startswith('mitre'))


def enterpriseIds(o, out):
    if isinstance(o, dict):
        if 'id' in o and 'name' in o:
            out.setdefault(o['id'], o['name'])
        for v in o.values():
            enterpriseIds(v, out)
    elif isinstance(o, list):
        for v in o:
            enterpriseIds(v, out)
    return out


ja = load(os.path.join(here, 'scripts', 'ja', 'ics-mobile.json'))
entJa = enterpriseIds(load(os.path.join(here, 'data', 'attack_v20_data.json')), {})
groups, items, names, mitsOf, allNames = [], [], {}, defaultdict(list), {}


def link(i):
    return {'t': f"{i} {ja[i]['name']}", 'h': '#' + i}


for dom, path in (('ics', sys.argv[1]), ('mobile', sys.argv[2])):
    raw = load(path)['objects']
    col = next(o for o in raw if o['type'] == 'x-mitre-collection')
    need(col['x_mitre_version'] == VERSION, f"{dom}: 版が {col['x_mitre_version']}")
    ob = [o for o in raw if active(o)]
    by = {o['id']: o for o in ob}
    kind = defaultdict(list)
    for o in ob:
        kind[o['type']].append(o)
    rel = defaultdict(list)
    for r in kind['relationship']:
        if r['source_ref'] in by and r['target_ref'] in by:
            rel[r['relationship_type']].append((by[r['source_ref']], by[r['target_ref']]))
    xid = {o['id']: ext(o)['external_id'] for t in ('x-mitre-tactic', 'attack-pattern', 'course-of-action', 'x-mitre-asset') for o in kind[t]}
    mit = [(xid[a['id']], xid[b['id']]) for a, b in rel['mitigates']]
    tgt = [(xid[a['id']], xid[b['id']]) for a, b in rel['targets']]
    parent = {xid[a['id']]: xid[b['id']] for a, b in rel['subtechnique-of']}
    sub = [o for o in kind['attack-pattern'] if o.get('x_mitre_is_subtechnique')]
    got = (len(kind['x-mitre-tactic']), len(kind['attack-pattern']) - len(sub), len(sub),
           len(kind['course-of-action']), len(kind['x-mitre-asset']), len(mit), len(tgt))
    need(got == EXPECT[dom], f'{dom}: 件数 {got} が想定 {EXPECT[dom]} と違う')
    need(set(parent) == {xid[o['id']] for o in sub}, f'{dom}: サブ技術と親の関係が合わない')
    missing = [i for i in xid.values() if not (ja.get(i, {}).get('name') and ja[i].get('desc'))]
    need(not missing, f'{dom}: 訳文がない {missing}')
    if missing:
        continue
    for o in (o for t in ('x-mitre-tactic', 'attack-pattern', 'course-of-action', 'x-mitre-asset') for o in kind[t]):
        i = xid[o['id']]
        need(i not in names, f'ID が重なる {i}')
        names[i] = o['name']
    ms, ts, am, at = (defaultdict(list) for _ in range(4))
    for m, t in sorted(mit):
        ms[t].append(m)
        ts[m].append(t)
        mitsOf[t].append(m)
    for t, a in sorted(tgt):
        am[t].append(a)
        at[a].append(t)

    order = [by[r] for r in kind['x-mitre-matrix'][0]['tactic_refs']]
    short = {o['x_mitre_shortname']: xid[o['id']] for o in order}
    need(len(short) == EXPECT[dom][0], f'{dom}: マトリクスの戦術の数が違う')
    G = [(dom + '-tactics', '戦術の説明')] + [(xid[o['id']], ja[xid[o['id']]]['name']) for o in order] + [(dom + '-mits', '緩和策')]
    if dom == 'ics':
        G.append(('ics-assets', '資産（対象の機器）'))
    groups += [{'id': g, 'name': n, 'dom': dom} for g, n in G]

    tacs = {}
    for o in kind['attack-pattern']:
        ph = [p['phase_name'] for p in o['kill_chain_phases']]
        need(ph and all(p in short for p in ph), f"{xid[o['id']]}: 戦術が分からない {ph}")
        tacs[xid[o['id']]] = [t for t in short.values() if t in {short[p] for p in ph if p in short}]

    def add(o, group, facts, **more):
        i = xid[o['id']]
        need(ext(o)['url'].startswith('https://attack.mitre.org/'), f'{i}: URL')
        items.append({'id': i, 'name': ja[i]['name'], 'en': o['name'], 'dom': dom, 'group': group, **more,
                      'desc': ja[i]['desc'], 'facts': [f for f in facts if f[1]], 'url': ext(o)['url']})

    byId = lambda o: xid[o['id']]
    for o in order:
        i = xid[o['id']]
        add(o, dom + '-tactics', [['この戦術の技術（サブ技術は除く）', [link(t) for t in sorted(tacs) if i in tacs[t] and t not in parent]]])
    for o in sorted(kind['attack-pattern'], key=byId):
        i = xid[o['id']]
        f = [['戦術', [link(t) for t in tacs[i]]], ['サブ技術', [link(s) for s in sorted(parent) if parent[s] == i]]]
        if dom == 'ics':
            f.append(['対象の資産', [link(a) for a in am[i]] or '公式の対応づけはありません'])
        else:
            f.append(['対象の OS', '、'.join(sorted(o['x_mitre_platforms']))])
        f.append(['緩和策', [link(m) for m in ms[i]] or '公式の緩和策はありません。検知で補います。'])
        add(o, tacs[i], f, **({'parent': parent[i]} if i in parent else {}))
    for o in sorted(kind['course-of-action'], key=byId):
        i = xid[o['id']]
        add(o, dom + '-mits', [['対応する技術', [link(t) for t in ts[i]] or '公式の対応づけはありません']])
    for o in sorted(kind['x-mitre-asset'], key=byId):
        i = xid[o['id']]
        add(o, 'ics-assets', [['使われる分野', '、'.join(SECTOR[s] for s in o['x_mitre_sectors'])],
                              ['関連する機器の呼び名（公式の英語）', '、'.join(re.sub(r'\s+', ' ', r['name']) for r in o.get('x_mitre_related_assets', []))],
                              ['対象にする技術', [link(t) for t in at[i]]]])

need(set(ja) == set(names), f'訳文だけにある ID {sorted(set(ja) - set(names))}')
shared = sorted(i for i in names if i in entJa)
for i in shared:
    # Enterprise と同じ番号が許されるのは、同じ緩和策を指すときだけ
    need(ja[i]['name'] == entJa[i], f"{i}: Enterprise と番号が同じで名前が違う（{ja[i]['name']} / {entJa[i]}）")
if len(sys.argv) > 3:
    ent = defaultdict(set)
    for o in load(sys.argv[3])['objects']:
        if active(o) and o['type'] in ('attack-pattern', 'course-of-action'):
            ent[o['name'].lower()].add(ext(o)['external_id'])
    for i, en in names.items():
        for e in ent.get(en.lower(), ()):
            if e in entJa and entJa[e] != ja[i]['name']:
                print(f"  名前の違い {i} {ja[i]['name']} ← {e} {entJa[e]}（{en}）")

# 図に書いた技術・資産・対策の名前と組み合わせを、公式の対応づけと比べる
page = os.path.join(here, 'ics-mobile.html')
if os.path.exists(page):
    src = open(page, encoding='utf-8').read()
    for i, t in re.findall(r'<a href="#((?:T|TA|M|A)\d+(?:\.\d+)?)">(.*?)</a>', src):
        need(i in ja and html.unescape(re.sub(r'<[^>]+>', '', t)) == f"{i} {ja[i]['name']}", f'html: {i} の表記 {t}')
    steps = re.findall(r'<li id="[im]\d+" data-t="([^"]+)".*?</li><!--/step-->', src, re.S)
    for m in re.finditer(r'<li id="([im]\d+)" data-t="([^"]+)"(.*?)</li><!--/step-->', src, re.S):
        for x in re.findall(r'href="#(M\d+)"', m[3]):
            need(x in mitsOf[m[2]], f'html: {m[1]} {m[2]} に {x} の公式の対応づけはない')
        need(f'href="#{m[2]}"' in m[3], f'html: {m[1]} の技術のリンクがない')
    print('図の段', steps)

if errors:
    sys.exit('止めました:\n' + '\n'.join(errors))
known = {i['id'] for i in items}
dead = [v['h'] for i in items for f in i['facts'] if isinstance(f[1], list) for v in f[1] if v['h'][1:] not in known]
if dead:
    sys.exit(f'止めました: リンク先がない {dead}')
out = {'meta': {'version': VERSION, 'released': '2026-12-23', 'checked': '2026-12-31', 'source': 'https://github.com/mitre-attack/attack-stix-data'},
       'groups': groups, 'items': items}
dst = os.path.join(here, 'data', 'ics-mobile.json')
with open(dst, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print(f'{len(items)}件', {d: sum(i['dom'] == d for i in items) for d in LABEL}, f'{os.path.getsize(dst):,} バイト', 'Enterprise と共通の番号', shared)
print('緩和策のない技術', {d: sum(i['dom'] == d and i['id'][0] == 'T' and i['id'][1] != 'A' and not mitsOf[i['id']] for i in items) for d in LABEL})
