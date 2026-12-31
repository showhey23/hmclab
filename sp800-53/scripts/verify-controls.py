"""controls.json を、OSCAL とは別の公式データ（NIST CPRT の Release 5.2.0）と全件照合する。

使い方: python -X utf8 -I scripts/verify-controls.py <CPRT の JSON> <controls.json>
CPRT の取得元:
  https://csrc.nist.gov/extensions/nudp/services/json/nudp/framework/version/SP_800_53_5_2_0/export/json?element=all
"""
import json, re, sys
from collections import defaultdict

data = json.load(open(sys.argv[1], encoding='utf-8'))['response']['elements']
ours = json.load(open(sys.argv[2], encoding='utf-8'))
unpad = lambda s: re.sub(r'(?<=[-(])0(\d)', r'\1', s)
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

reasons = {unpad(e['element_identifier'][3:]): e['text'] for e in data['elements'] if e['element_type'] == 'withdraw_reason'}
listed = {unpad(e['element_identifier']): e for e in data['elements'] if e['element_type'] in ('control', 'control_enhancement')}
mine = {c['id']: c for f in ours['families'] for c in f['controls']}
mineGone = {w['id'] for w in ours['gone']}

print('CPRT の番号の数:', len(listed), '/ 有効 + 廃止:', len(mine) + len(mineGone))
print('番号の差:', sorted(set(listed) ^ (set(mine) | mineGone)))
print('英語名の差:', [(i, listed[i]['title'], c['title']) for i, c in mine.items() if norm(listed[i]['title']) != norm(c['title'])])

print('廃止の番号の差:', sorted(set(reasons) ^ mineGone))
print('廃止先が空のもの:', [(w['id'], reasons.get(w['id'])) for w in ours['gone'] if not w['to']])

marks = {'SB-Low': 'L', 'SB-Moderate': 'M', 'SB-High': 'H', 'PB-Yes': 'P'}
levels = defaultdict(set)
for r in data['relationships']:
    if r['dest_element_identifier'] in marks:
        levels[unpad(r['source_element_identifier'])].add(marks[r['dest_element_identifier']])
print('ベースラインの差:', [(i, sorted(levels[i]), c['bl']) for i, c in mine.items() if levels[i] != set(c['bl'])])

statements = defaultdict(str)
for e in data['elements']:
    if e['element_type'] == 'control_statement':
        root = re.search(r'[A-Z]{2}-\d\d(\(\d\d\))?', e['element_identifier'])[0]
        statements[unpad(root)] += ' ' + e['text']
def words(s):
    s = s.lower()
    for _ in range(3):
        s = re.sub(r'\[[^\[\]]*\]', ' ', s)
    return sorted(w for w in re.findall(r'[a-z]{3,}', s))
diff = [i for i, c in mine.items() if words(statements[i]) != words(c['en'])]
print('要求文の単語の差（角かっこの中を除く）:', len(diff))
for i in diff:
    a, b = words(statements[i]), words(mine[i]['en'])
    print('  ', i, 'CPRT だけ:', sorted(set(a) - set(b)), 'OSCAL だけ:', sorted(set(b) - set(a)))
