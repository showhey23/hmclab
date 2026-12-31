"""NIST の公式データから controls.json を作り直す。

使い方:
  python -X utf8 -I scripts/build-controls.py <ダウンロード先> <出力先 controls.json>
  --fetch を付けると、先に公式データをダウンロードする。

必要: openpyxl（対応表の Excel を読むため）
日本語名と要点は scripts/ja-*.txt（自作の要約）から読む。形式は「番号|日本語名|要点」。
"""
import json, pathlib, re, sys, urllib.request, warnings
import openpyxl
warnings.filterwarnings('ignore')

OSCAL = 'https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_'
SOURCES = {
    'catalog.json': OSCAL + 'catalog.json',
    'LOW-baseline_profile.json': OSCAL + 'LOW-baseline_profile.json',
    'MODERATE-baseline_profile.json': OSCAL + 'MODERATE-baseline_profile.json',
    'HIGH-baseline_profile.json': OSCAL + 'HIGH-baseline_profile.json',
    'PRIVACY-baseline_profile.json': OSCAL + 'PRIVACY-baseline_profile.json',
    'csfxlsx.xlsx': 'https://csrc.nist.gov/extensions/nudp/services/json/csf/download?olirids=all',
    'iso.xlsx': 'https://csrc.nist.gov/CSRC/media/Projects/olir/documents/submissions/sp800-53r5-to-iso-27001-mapping-2022-OLIR-2023-10-12-UPDATED.xlsx',
}
FAMILIES = {
    'AC': 'アクセス制御', 'AT': '意識向上と訓練', 'AU': '監査と説明責任', 'CA': '評価・認可・監視',
    'CM': '構成管理', 'CP': '緊急時対応計画', 'IA': '識別と認証', 'IR': 'インシデント対応',
    'MA': '保守', 'MP': '媒体の保護', 'PE': '物理的・環境的保護', 'PL': '計画',
    'PM': 'プログラム管理', 'PS': '要員のセキュリティ', 'PT': 'PII の処理と透明性', 'RA': 'リスク評価',
    'SA': 'システムとサービスの調達', 'SC': 'システムと通信の保護', 'SI': 'システムと情報の完全性',
    'SR': 'サプライチェーンリスク管理',
}
# OSCAL の本文が NIST の正式な変更の要約・CPRT と食い違う統制は、CPRT の本文に合わせる（SOURCES.md に記録）。
OVERRIDES = [
    ('SI-7(12)', '[Assignment: organization-defined user-installed software]', '[Assignment: organization-defined software]'),
    ('SI-7(12)', 'the following user-installed software', 'the following software'),
    ('SA-24', 'Implement the selected', 'Implement and review the selected'),
    ('SI-2(7)', 'identify underlying causes', 'identify the underlying causes'),
    ('AU-2', 'Assignment: organization-defined event types (subset of the event types defined in [AU-2a.)', '[Assignment: organization-defined event types (subset of the event types defined in AU-2a.)'),
    ('SC-30(3)', 'time frequency]; random time intervals]].', 'time frequency]; at random time intervals].'),
]
# 廃止のうち、公式データに移動先がないもの。理由はカタログ本文の廃止の注記による。
GONE_NOTES = {
    'CP-10(3)': '独立した統制をやめ、ベースラインの調整の手続きで扱う。',
    'SC-19': '特定の技術に向けた統制だったため、ほかの技術やプロトコルと同じ扱いになった。',
}
BASELINES = {'L': 'LOW', 'M': 'MODERATE', 'H': 'HIGH', 'P': 'PRIVACY'}

args = [a for a in sys.argv[1:] if a != '--fetch']
src, out = pathlib.Path(args[0]), pathlib.Path(args[1])
here = pathlib.Path(__file__).resolve().parent

if '--fetch' in sys.argv:
    src.mkdir(parents=True, exist_ok=True)
    for name, url in SOURCES.items():
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        (src / name).write_bytes(urllib.request.urlopen(req, timeout=120).read())

load = lambda name: json.loads((src / name).read_text(encoding='utf-8'))
catalog = load('catalog.json')['catalog']
baseline = {
    key: {i for imp in load(f'{name}-baseline_profile.json')['profile']['imports']
          for inc in imp['include-controls'] for i in inc['with-ids']}
    for key, name in BASELINES.items()
}

ja = {}
for path in sorted(here.glob('ja-*.txt')):
    for line in path.read_text(encoding='utf-8').splitlines():
        if line.strip():
            cid, *rest = line.split('|')
            assert cid not in ja, f'日本語の重複: {cid}'
            ja[cid] = (rest[0], rest[1] if len(rest) > 1 else '')

params = {}
def collect(control):
    params.update({p['id']: p for p in control.get('params', [])})
    for child in control.get('controls', []):
        collect(child)

def fill(text):
    return re.sub(r'\{\{\s*insert:\s*param,\s*([^\s}]+)\s*\}\}', lambda m: placeholder(m[1]), text)

def placeholder(pid):
    p = params[pid]
    if 'select' in p:
        many = ' (one or more)' if p['select'].get('how-many') == 'one-or-more' else ''
        return f"[Selection{many}: " + '; '.join(fill(c) for c in p['select']['choice']) + ']'
    label = p.get('label', '')
    return f"[Assignment: {label if label.startswith('organization-defined') else 'organization-defined ' + label}]"

def statement(part, depth=0):
    label = next((x['value'] for x in part.get('props', []) if x['name'] == 'label'), '')
    text = '  ' * max(depth - 1, 0) + (label + ' ' if label else '') + fill(part.get('prose', ''))
    text = re.sub(r'\[([^\]]+)\]\(#[^)]+\)', r'\1', text)
    text = re.sub(r'\s+([;,.\]])', r'\1', text) if text.strip() else ''
    return '\n'.join([text] * bool(text.strip()) + [statement(q, depth + 1) for q in part.get('parts', []) if q['name'] == 'item'])

unpad = lambda s: re.sub(r'0(\d)', r'\1', s) if re.search(r'[-(]0\d', s) else s

csf, iso, isoBase = {}, {}, {}
for row in openpyxl.load_workbook(src / 'csfxlsx.xlsx', read_only=True)['CSF 2.0'].iter_rows(values_only=True):
    sub = re.match(r'([A-Z]{2}\.[A-Z]{2}-\d\d):', str(row[2] or ''))
    if sub:
        for cid in re.findall(r'SP 800-53 Rev 5\.2\.0:\s*(\S+)', str(row[4] or '')):
            csf.setdefault(unpad(cid), []).append(sub[1])
for sheet in openpyxl.load_workbook(src / 'iso.xlsx', read_only=True):
    for row in sheet.iter_rows(values_only=True):
        cid = str(row[0] or '').strip()
        if re.fullmatch(r'[A-Z]{2}-\d\d(\(\d\d\))?', cid):
            isoBase[unpad(cid)] = row[2]
            ref = str(row[3] or '').strip()
            if re.match(r'(A\.)?\d', ref):
                iso.setdefault(unpad(cid), []).append(ref.rstrip('*'))

label = lambda c: next(p['value'] for p in c['props'] if p['name'] == 'label' and 'class' not in p)
for group in catalog['groups']:
    for control in group['controls']:
        collect(control)
labels = {}
for group in catalog['groups']:
    for control in group['controls']:
        for c in [control] + control.get('controls', []):
            labels[c['id']] = label(c)

families, withdrawn = [], []
for group in catalog['groups']:
    fam, controls = group['id'].upper(), []
    for control in group['controls']:
        for c in [control] + control.get('controls', []):
            cid = label(c)
            if any(p['name'] == 'status' and p['value'] == 'withdrawn' for p in c['props']):
                to = [labels.get(l['href'][1:].split('_')[0], l['href'][1:].upper()) for l in c.get('links', [])
                      if l['rel'] in ('moved-to', 'incorporated-into')]
                assert to or cid in GONE_NOTES, f'移動先も注記もない: {cid}'
                withdrawn.append({'id': cid, 'title': c['title'], 'to': list(dict.fromkeys(to)),
                                  **({'note': GONE_NOTES[cid]} if cid in GONE_NOTES else {})})
                continue
            if cid.endswith('-1') and cid not in ja:
                ja[cid] = ('ポリシーと手順', f'{FAMILIES[fam]}のポリシーと手順を作って周知し、管理する責任者を決め、決めた頻度と出来事のあとに見直す。')
            name, gist = ja[cid]
            enh = c is not control
            keys = ''.join(k for k in 'LMHP' if c['id'] in baseline[k])
            assert gist or (enh and not keys), f'要点がない: {cid}'
            item = {
                'id': cid, 'jp': name, 'title': c['title'].strip(), 'gist': gist, 'bl': keys,
                'by': '/'.join(sorted(p['value'][0].upper() for p in c['props'] if p['name'] == 'implementation-level')),
                'en': statement(next(p for p in c['parts'] if p['name'] == 'statement')).strip(),
            }
            for target, old, new in OVERRIDES:
                if target == cid and new not in item['en']:
                    assert old in item['en'], f'上書きの対象が見つからない: {cid}'
                    item['en'] = item['en'].replace(old, new)
            if enh:
                item['parent'] = label(control)
            if cid in csf:
                item['csf'] = sorted(set(csf[cid]))
            if cid in iso:
                item['iso'] = list(dict.fromkeys(iso[cid]))
            assert '{{' not in item['en'], cid
            controls.append(item)
    families.append({'id': fam, 'name': group['title'], 'jp': FAMILIES[fam], 'controls': controls})

everything = [c for f in families for c in f['controls']]
ids = {c['id'] for c in everything}
assert len(ids) == len(everything) and set(ja) == ids, f'日本語の過不足: {set(ja) ^ ids}'
for key, wanted in baseline.items():
    assert sum(key in c['bl'] for c in everything) == len(wanted), f'ベースライン {key} の件数が合わない'
assert all(set(c['bl']) >= {'M', 'H'} for c in everything if 'L' in c['bl'])

meta = catalog['metadata']
head = {'release': meta['version'], 'oscalModified': meta['last-modified'][:10], 'total': len(everything),
        'base': sum('parent' not in c for c in everything), 'enhancements': sum('parent' in c for c in everything),
        'withdrawn': len(withdrawn), 'baselines': {k: len(v) for k, v in baseline.items()}}
row = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
lines = [row(head)[:-1] + ',"families":[']
for n, f in enumerate(families):
    lines.append(row({k: f[k] for k in ('id', 'name', 'jp')})[:-1] + ',"controls":[')
    lines.append(',\n'.join(row(c) for c in f['controls']))
    lines.append(']}' + (',' if n < len(families) - 1 else ''))
lines += ['],"gone":[', ',\n'.join(row(w) for w in withdrawn), ']}']
out.write_text('\n'.join(lines) + '\n', encoding='utf-8', newline='\n')

print(row(head))
print('対応表: CSF 2.0', len(csf), '統制 / ISO', len(iso), '統制')
print('対応表にあるがカタログにない番号:', sorted((set(csf) | set(iso)) - ids))
word = {'Low': 'L', 'Moderate': 'M', 'High': 'H'}
print('ISO 対応表のベースライン表記:', sorted({str(v) for v in isoBase.values()}))
bad = [(c['id'], isoBase[c['id']], c['bl']) for c in everything if c['id'] in isoBase
       and word.get(isoBase[c['id']]) and (not c['bl'].replace('P', '') or c['bl'][0] != word[isoBase[c['id']]])]
print('ISO 対応表の最小ベースラインとの不一致:', bad)
