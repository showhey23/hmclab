"""data/attack_v20_data.json が公式の STIX と一致するかを検査する。

使い方:
  python -X utf8 -I scripts/verify-data.py <enterprise-attack-20.2.json> data/attack_v20_data.json
STIX は https://github.com/mitre-attack/attack-stix-data から取得する。
"""
import json,sys,re
d=json.load(open(sys.argv[2],encoding='utf8')); ob=json.load(open(sys.argv[1],encoding='utf8'))['objects']
ext=lambda x:next((r['external_id'] for r in x.get('external_references',[]) if r['source_name']=='mitre-attack'),None)
url=lambda x:next(r['url'] for r in x['external_references'] if r['source_name']=='mitre-attack')
ok=lambda x:not x.get('revoked') and not x.get('x_mitre_deprecated')
by={x['id']:x for x in ob}
A={ext(x):x for x in ob if x['type']=='attack-pattern' and ok(x)}; TA={x['x_mitre_shortname']:ext(x) for x in ob if x['type']=='x-mitre-tactic' and ok(x)}
M={ext(x) for x in ob if x['type']=='course-of-action' and ok(x)}
R={(ext(by[r['source_ref']]),ext(by[r['target_ref']])) for r in ob if r['type']=='relationship' and r['relationship_type']=='mitigates' and ok(r) and ok(by[r['source_ref']]) and ok(by[r['target_ref']])}
P={ext(by[r['source_ref']]):ext(by[r['target_ref']]) for r in ob if r['type']=='relationship' and r['relationship_type']=='subtechnique-of' and ok(r)}
T={}
for t in d['tactics']:
    for x in t['techs']: T.setdefault(x['id'],x); assert T[x['id']]==x
def eq(n,a,b): print('OK ' if a==b else 'NG ',n,len(a),'' if a==b else (list(a^b)[:5] if isinstance(a,set) else ''))
eq('技術 ID',set(T),set(A))
eq('技術×戦術',{(x['id'],t['id']) for t in d['tactics'] for x in t['techs']},{(k,TA[p['phase_name']]) for k,x in A.items() for p in x['kill_chain_phases']})
eq('親子',{(k,x['parent']) for k,x in T.items() if x['parent']},{(k,v) for k,v in P.items() if k in A})
eq('種別',{(k,x['type']=='Sub-Technique') for k,x in T.items()},{(k,bool(x.get('x_mitre_is_subtechnique'))) for k,x in A.items()})
eq('プラットフォーム',{(k,x['platforms']) for k,x in T.items()},{(k,', '.join(x['x_mitre_platforms'])) for k,x in A.items()})
eq('URL',{(k,x['url']) for k,x in T.items()},{(k,url(x)) for k,x in A.items()})
eq('緩和策 ID',{m['id'] for m in d['mitigations']},M)
eq('緩和の関係（技術側）',{(m['id'],k) for k,x in T.items() for m in x['mits']},R)
eq('緩和の関係（緩和策側）',{(m['id'],x['id']) for m in d['mitigations'] for x in m['techs']},R)
eq('緩和策側×戦術',{(m['id'],x['id'],x['tac']) for m in d['mitigations'] for x in m['techs']},{(m['id'],x['id'],t['name']) for t in d['tactics'] for x in t['techs'] for m in x['mits']})
raw=json.dumps(d,ensure_ascii=False)
for w in ['攻撃.mitre','アタック.mitre','要翻訳','敵対者','事前の妥協','Citation:']: print('残り',w,raw.count(w))
u=set(re.findall(r'https?://[^\s)<"`\\]+',raw)); print('非ASCII URL',[x for x in u if not x.isascii()])
print('空の項目',[k for k,x in T.items() if not x['desc'] or not x['name'] or any(not m['usage'] for m in x['mits'])])
print('緩和策なし',sum(not x['mits'] for x in T.values()),'親/サブ',sum(not x['parent'] for x in T.values()),sum(bool(x['parent']) for x in T.values()),'d3あり',sum(bool(x['d3']) for x in T.values()))
det={ext(by[r['target_ref']]) for r in ob if r['type']=='relationship' and r['relationship_type']=='detects' and ok(r) and r['target_ref'] in by}
print('緩和策なしで検知方法もない',[k for k,x in T.items() if not x['mits'] and k not in det])
for t in d['tactics']:
    n=len(t['techs']); c=sum(bool(x['mits']) for x in t['techs']); o=sum([m['id'] for m in x['mits']]==['M1056'] for x in t['techs']); print(t['order'],t['id'],t['name'],n,c,round(100*c/n),'M1056のみ',o)
# 説明文のリンク先と引用が、英語の原文と同じかを調べる
from collections import Counter
cite=lambda t:Counter(m.strip() for m in re.findall(r'\((?:引用|Citation): ((?:[^()]|\([^()]*\))*)\)',t))
link=lambda t:set(re.findall(r'\]\((https?://[^)\s]*?)/?\)',t))
print('引用の違い',[k for k,x in T.items() if cite(x['desc'])!=cite(A[k]['description'])])
print('リンクの違い',[k for k,x in T.items() if link(x['desc'])!=link(A[k]['description'])])
