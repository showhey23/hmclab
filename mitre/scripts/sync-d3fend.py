"""attack_v20_data.json の D3FEND 対応を、公式 API（1.7.0）の内容に合わせる。日本語名は d3fend.json のものを使う。

使い方（リポジトリの mitre/ で実行する）:
  python -X utf8 -I scripts/sync-d3fend.py . <対応づけのフォルダー> [--write]
対応づけのフォルダーは build-d3fend.py と同じもの。--write を付けないと、違いの数だけを表示する。
"""
import json,sys
from pathlib import Path
root,api=Path(sys.argv[1]),Path(sys.argv[2]); p=root/'data/attack_v20_data.json'; src=p.read_text(encoding='utf-8')
d=json.loads(src); d3={x['id']:x for x in json.loads((root/'data/d3fend.json').read_text(encoding='utf-8'))['items']}
order=list(d3); EN={'Model','Harden','Detect','Isolate','Deceive','Evict','Restore'}
ch=set(); allp={}
for t in d['tactics']:
    for x in t['techs']:
        a=x['id']; rows=json.loads((api/f'{a}.json').read_text(encoding='utf-8'))['off_to_def']['results']['bindings']
        got={}
        for r in rows:
            i=r.get('def_tech_id',{}).get('value')
            if i: got[i]=r['def_tactic_label']['value']; assert i in d3 and r['off_tech_id']['value']==a
        old={i for r in x['d3'] for i in r['id'].split('; ')}
        if old!=set(got): ch.add(a)
        ids=sorted(got,key=order.index); assert set(got.values())<=EN
        x['d3']=[{'id':'; '.join(ids),'name':'; '.join(d3[i]['name'] for i in ids),'tactic':'; '.join(sorted(set(got.values()))),'url':f'https://d3fend.mitre.org/offensive-technique/attack/{a}/'}] if ids else []
        allp[a]=set(ids)
assert not any(';' in v['name'] for v in d3.values())
print('変わった技術',len(ch),'対応あり',sum(1 for v in allp.values() if v),'組',sum(map(len,allp.values())))
if '--write' in sys.argv:
    one=src.count('\n')<5
    out=json.dumps(d,ensure_ascii=False,separators=(',',':')) if ',"' in src[:400] and one else json.dumps(d,ensure_ascii=False,indent=None if one else 1)
    p.write_text(out+('\n' if src.endswith('\n') else ''),encoding='utf-8',newline='\n'); print('書いた',len(src),len(out))
