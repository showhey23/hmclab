"""入口（index.html）のファミリーの地図を controls.json から作り直す。

controls.json を更新したあとに実行する：python -X utf8 sp800-53/scripts/build-map.py
index.html の <!-- map:start --> と <!-- map:end --> の間だけを書き換える。
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAMES = {'L': 'Low', 'M': 'Moderate', 'H': 'High'}


def squarify(items, x, y, w, h):
    """面積の比を保ったまま、なるべく正方形に近い四角へ分ける。"""
    out, items = {}, list(items)
    while items:
        total, side, row = sum(n for _, n in items), min(w, h), []
        scale = w * h / total

        def worst(r):
            s = sum(n for _, n in r) * scale
            return max(max(side * side * n * scale / s / s, s * s / (side * side * n * scale)) for _, n in r)

        while items and (not row or worst(row + [items[0]]) <= worst(row)):
            row.append(items.pop(0))
        area = sum(n for _, n in row) * scale
        thick, pos = area / side, 0
        for key, n in row:
            length = n * scale / thick
            out[key] = (x, y + pos, thick, length) if w >= h else (x + pos, y, length, thick)
            pos += length
        if w >= h:
            x, w = x + thick, w - thick
        else:
            y, h = y + thick, h - thick
    return out


def main():
    data = json.loads((ROOT / 'controls.json').read_text(encoding='utf8'))
    count = lambda fam, key: sum(key in c['bl'] for c in fam['controls'])
    fams = sorted(data['families'], key=lambda f: -len(f['controls']))
    sizes = [(f['id'], len(f['controls'])) for f in fams]
    wide, tall = squarify(sizes, 0, 0, 1024, 520), squarify(sizes, 0, 0, 339, 860)
    assert sum(n for _, n in sizes) == data['total']
    for key in NAMES:
        assert sum(count(f, key) for f in fams) == data['baselines'][key]

    def tile(f):
        n = len(f['controls'])
        box = lambda r, W, H: ' '.join(f'{100 * v / t:.3f}%' for v, t in zip(r, (W, H, W, H))).split()
        a, b = box(wide[f['id']], 1024, 520), box(tall[f['id']], 339, 860)
        style = ';'.join(f'--{k}:{v}' for k, v in zip('xywh', a)) + ';' + ';'.join(f'--{k}2:{v}' for k, v in zip('xywh', b))
        style += ''.join(f';--{k}:{count(f, k) / n:.4f}' for k in NAMES)
        nums = ''.join(f'<em class="n{k}">{count(f, k)}</em>' for k in NAMES)
        return (f'<li style="{style}"><a href="textbook.html#{f["id"]}" title="{f["jp"]}">'
                f'<i aria-hidden="true"></i><b>{f["id"]}</b><span>{f["jp"]}</span><small>{nums} / {n}</small></a></li>')

    base = data['baselines']
    picks = ''.join(f'<label><input type="radio" name="bl" id="b{k}"{" checked" if k == "L" else ""}><span>{v}</span></label>' for k, v in NAMES.items())
    sums = ''.join(f'<p class="n{k}"><b>{base[k]}</b> 件。全体の{100 * base[k] / data["total"]:.0f}%です。</p>' for k in NAMES)
    block = (f'<fieldset><legend>影響度を選ぶ</legend>{picks}</fieldset>\n<div class="sum" aria-live="polite">{sums}</div>\n'
             f'<ul class="map">\n' + '\n'.join(tile(f) for f in fams) + '\n</ul>')
    page = ROOT / 'index.html'
    html = page.read_text(encoding='utf8')
    head, rest = html.split('<!-- map:start -->')
    _, tail = rest.split('<!-- map:end -->')
    page.write_text(f'{head}<!-- map:start -->\n{block}\n<!-- map:end -->{tail}', encoding='utf8', newline='\n')


if __name__ == '__main__':
    main()
