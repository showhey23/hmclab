"""図で使うアイコンだけを取り込む。使い方は ../README.md。
  python -I -X utf8 scripts/icons.py --from <アイコン集のフォルダ>
js/ の中の ic: '名前' を集め、Fluent は js/icons.js に形だけを、AWS・Azure・Entra は icons/ に公式の SVG をそのまま写す。
"""
import argparse, glob, json, os, re, shutil, sys
ap = argparse.ArgumentParser(); ap.add_argument('--from', dest='src', required=True); a = ap.parse_args()
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
names = set()
for f in glob.glob(os.path.join(root, 'js', '**', '*.js'), recursive=True):
    if os.path.basename(f) == 'icons.js': continue
    s = open(f, encoding='utf-8').read()
    names |= set(re.findall(r"""\bic: ?['"]([\w:. -]+)['"]""", s)) | set(re.findall(r"\bF\('[\w-]+', '[^']*', '(\w+)'", s))  # F() は全体の論理構成図の枠
fl, bad, keep = {}, [], set()
cloud = {
    'aws': lambda n: glob.glob(os.path.join(a.src, 'cloud/aws/pkg/Architecture-Service-Icons_*/**/48/Arch_' + glob.escape(n) + '_48.svg'), recursive=True),
    'az': lambda n: glob.glob(os.path.join(a.src, 'cloud/azure/pkg/**/*-icon-service-' + glob.escape(n) + '.svg'), recursive=True),
    'entra': lambda n: glob.glob(os.path.join(a.src, 'cloud/entra/pkg/**/' + glob.escape(n) + '.svg'), recursive=True)}
for n in sorted(names):
    if ':' in n:
        k, m = n.split(':', 1); hit = sorted(cloud[k](m)) if k in cloud else []
        if not hit: bad.append(n); continue
        s = open(hit[-1], encoding='utf-8-sig').read()
        if re.search(r'<script|\son\w+=|https?://(?!www\.w3\.org)', s): bad.append(n + '（中身を確かめる）'); continue
        d = os.path.join(root, 'icons', k); os.makedirs(d, exist_ok=True); t = os.path.join(d, re.sub(r'[^\w.-]', '-', m) + '.svg')
        shutil.copyfile(hit[-1], t); keep.add(os.path.normcase(os.path.abspath(t))); continue
    for size in (24, 20):
        p = os.path.join(a.src, 'fluent', f'{n}_{size}_regular.svg')
        if os.path.exists(p):
            s = open(p, encoding='utf-8').read(); fl[n] = [size, ''.join(re.findall(r' d="([^"]+)"', s))]; break
    else: bad.append(n)
for f in glob.glob(os.path.join(root, 'icons', '*', '*.svg')):
    if os.path.normcase(os.path.abspath(f)) not in keep: os.remove(f)
out = os.path.join(root, 'js', 'icons.js'); tmp = out + f'.{os.getpid()}'
with open(tmp, 'w', encoding='utf-8', newline='\n') as w:
    w.write("/* icons.js — scripts/icons.py が作る。手で直さない。\n   形は Fluent UI System Icons（© Microsoft Corporation、MIT License）。条文は ../icons/LICENSE-fluent.txt。 */\nARCH.addIcons({\n")
    w.write(',\n'.join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in fl.items())); w.write('\n});\n')
os.replace(tmp, out); os.makedirs(os.path.join(root, 'icons'), exist_ok=True)
shutil.copyfile(os.path.join(a.src, 'fluent/LICENSE'), os.path.join(root, 'icons/LICENSE-fluent.txt'))
print(f'Fluent {len(fl)} 個、クラウド {len(keep)} 個、{os.path.getsize(out) // 1024} KB')
if bad: print('見つからない: ' + '、'.join(bad)); sys.exit(1)
