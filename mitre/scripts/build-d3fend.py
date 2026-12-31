"""D3FEND の一覧（data/d3fend.json）と、手口から守りを引く盤面（d3fend.html の中）を作る。

使い方（リポジトリの mitre/ で実行する）:
  python -X utf8 -I scripts/build-d3fend.py <公式データのフォルダー> <対応づけのフォルダー> [--fetch]

公式データのフォルダーに置くもの:
  d3matrix.json  https://d3fend.mitre.org/api/matrix.json
  d3onto.json    https://d3fend.mitre.org/ontologies/d3fend.json
  d3ver.json     https://d3fend.mitre.org/api/version.json
対応づけのフォルダーに置くもの（ATT&CK Enterprise の全 ID の分。--fetch を付けると、足りない分を取る）:
  T1486.json など  https://d3fend.mitre.org/api/offensive-technique/attack/<ATT&CK の ID>.json

ほかに scripts/ja/d3fend.json（訳文）と data/attack_v20_data.json（ATT&CK の日本語名）を読む。
対応づけは上の API の内容を正とする。attack_v20_data.json の d3 と差があれば最後に表示する。差は scripts/sync-d3fend.py で直す。
件数・ID・親子・対応づけが公式と合わないときは、何も書かずに止まる。
"""
import html
import json
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

VERSION = '1.7.0'
RELEASED = '2026-12-21'
CHECKED = '2026-12-31'
COUNT = 272
SHOWN = 12  # 手口の数がこれを超える技術は、戦術ごとに代表を選んで並べる

here = Path(__file__).resolve().parent.parent
raw, api = Path(sys.argv[1]), Path(sys.argv[2])
load = lambda p: json.loads(Path(p).read_text(encoding='utf-8'))
esc = html.escape

# 働き: 日本語名、ひとこと、灯らないときの主語
TACTICS = {
    'Model': ('モデル化', '守る対象を把握する', 'モデル化'),
    'Harden': ('堅牢化', '突かれにくくする', '堅牢化'),
    'Detect': ('検知', '気づく', '検知'),
    'Isolate': ('隔離', '届かなくする', '隔離'),
    'Deceive': ('欺瞞', 'おとりで誘う', 'おとり'),
    'Evict': ('排除', '追い出す', '排除'),
    'Restore': ('復旧', '元に戻す', '復旧'),
}

# 守りが対象物にすること
VERBS = {
    'evaluates': '評価する', 'identifies': '見つけ出す', 'maps': '図にする', 'may-map': '図にすることがある',
    'queries': '問い合わせる', 'may-query': '問い合わせることがある', 'inventories': '棚卸しする', 'analyzes': '分析する',
    'hardens': '堅牢にする', 'validates': '妥当か確かめる', 'authenticates': '本物か確かめる', 'restricts': '制限する',
    'encrypts': '暗号化する', 'updates': '更新する', 'strengthens': '強くする', 'reads': '読み取る', 'uses': '使う',
    'regenerates': '作り直す', 'use-limits': '使える回数を限る', 'enforces': '守らせる', 'monitors': '監視する',
    'configures': '設定する', 'neutralizes': '無力にする', 'obfuscates': 'わかりにくくする', 'verifies': '検証する',
    'may-contain': '含むことがある', 'detects': '検知する', 'blocks': '止める', 'filters': '選別する',
    'isolates': '切り離す', 'limits': '制限する', 'mediates-access-to': 'アクセスを仲介する', 'quarantines': '隔離する',
    'modifies': '変更する', 'spoofs': '偽物を置く', 'manages': '管理する', 'deletes': '削除する',
    'may-access': 'アクセスすることがある', 'creates': '作る', 'erases': '消去する', 'disables': '無効にする',
    'terminates': '終了させる', 'suspends': '一時停止する', 'restores': '復元する',
}
# 攻めが対象物にすること
MOVES = {
    'produces': '生み出す', 'modifies': '変える', 'injects': '差し込む', 'may-create': '生み出すことがある',
    'accesses': '触れる', 'creates': '作る', 'encrypts': '暗号化する', 'uses': '使う',
}
# digital artifact（対象物）の名前
ARTIFACTS = {
    'Access Control Configuration': 'アクセス制御の設定', 'Access Token': 'アクセストークン', 'Agent': 'エージェント（人やプログラム）',
    'Administrative Network Traffic': '管理用の通信', 'Application Configuration': 'アプリケーションの設定',
    'Application Failure Count Variable': 'アプリケーションの失敗回数の変数', 'Application Scan Time': 'アプリケーションの1周の時間',
    'Authentication': '認証', 'Authentication Log': '認証のログ', 'Authentication Service': '認証サービス', 'Authorization': '認可',
    'Boot Loader': 'ブートローダー', 'Bus Message': 'バスメッセージ', 'Call Stack': 'コールスタック', 'Certificate': '証明書',
    'Certificate File': '証明書ファイル', 'Computer Enclosure': 'コンピューターの筐体', 'Configuration Resource': '設定の情報',
    'Container Image': 'コンテナイメージ', 'Content Policy': 'コンテンツの方針', 'Control Flow Graph': '制御フローグラフ',
    'Control Flow Policy': '制御フローの方針', 'Create File': 'ファイルの作成', 'Create Process': 'プロセスの作成',
    'Credential': '資格情報', 'Cryptographic Key': '暗号鍵', 'DNS Lookup': 'DNS の問い合わせ', 'DNS Network Traffic': 'DNS の通信',
    'DNS Record': 'DNS レコード', 'Data Dependency': 'データの依存関係', 'Database': 'データベース',
    'Database Query': 'データベースへの問い合わせ', 'Database Record': 'データベースのレコード', 'Decoy Artifact': 'おとりの対象物',
    'Dependency': '依存関係', 'Digital Camera': 'デジタルカメラ', 'Digital Identity': 'デジタル ID', 'Digital Media': 'デジタルメディア',
    'Digital Message': 'デジタルメッセージ', 'Digital System': 'デジタルシステム', 'Directory': 'フォルダー',
    'Directory Service': 'ディレクトリサービス', 'Document File': '文書ファイル', 'Domain Account': 'ドメインアカウント',
    'Domain Name': 'ドメイン名', 'Domain Registration': 'ドメインの登録', 'Domain User Account': 'ドメインのユーザーアカウント',
    'Electronic Combination Lock': '電子錠', 'Email': 'メール', 'Event Log': 'イベントログ', 'Executable File': '実行ファイル',
    'File': 'ファイル', 'File Content Block': 'ファイル内容のブロック', 'File Content Block Data': 'ファイル内容のブロックのデータ',
    'File Footer Block': 'ファイル末尾のブロック', 'File Hash': 'ファイルのハッシュ値', 'File Header Block': 'ファイル先頭のブロック',
    'File Magic Bytes': 'マジックバイト', 'File Metadata': 'ファイルのメタデータ', 'File Section': 'ファイルの区画',
    'File Transfer Network Traffic': 'ファイル転送の通信', 'Firmware': 'ファームウェア', 'Hardware Device': 'ハードウェア機器',
    'Hardware Driver': 'ハードウェアのドライバー', 'Host': 'ホスト', 'I/O Module': '入出力モジュール', 'IP Address': 'IP アドレス',
    'Identifier': '識別子', 'Inbound Internet DNS Response Traffic': '社外から来る DNS の応答',
    'Inbound Internet Mail Traffic': '社外から来るメールの通信', 'Inbound Internet Network Traffic': 'インターネットから入る通信',
    'Inbound Network Traffic': '入ってくる通信', 'Input Device': '入力デバイス',
    'Intranet Administrative Network Traffic': '社内の管理用の通信', 'Intranet IPC Network Traffic': '社内のプロセス間の通信',
    'Intranet Network': '社内ネットワーク', 'Intranet Network Traffic': '社内の通信', 'Job Schedule': 'ジョブのスケジュール',
    'Local Area Network': 'LAN', 'Local Area Network Traffic': 'LAN の通信', 'Local Resource Access': 'ローカルのリソースへのアクセス',
    'Local User Account': 'ローカルのユーザーアカウント', 'Log': 'ログ', 'Logical Link': '論理リンク', 'Mail Server': 'メールサーバー',
    'Mathematical Function': '計算の関数', 'Memory Address': 'メモリアドレス', 'Memory Free Function': 'メモリ解放の関数',
    'Motion Detector': '動体センサー', 'Network': 'ネットワーク', 'Network Agent': 'ネットワークエージェント',
    'Network Node': 'ネットワークノード', 'Network Resource': 'ネットワークリソース', 'Network Traffic': 'ネットワークの通信',
    'OT Control Function': 'OT の制御機能', 'OT Controller': 'OT コントローラー',
    'OT Controller Operating Mode': 'OT コントローラーの運転モード', 'OT Device Firmware Command': 'OT 機器のファームウェア命令',
    'OT Logic Variable': 'OT ロジックの変数', 'OT Network Traffic': 'OT の通信',
    'OT Process Data Historian': 'OT プロセスデータの履歴', 'OT Protocol Message': 'OT プロトコルのメッセージ',
    'OT Write Command': 'OT の書き込み命令', 'Open File': 'ファイルを開く操作', 'Operating System File': 'OS のファイル',
    'Operating System Process': 'OS のプロセス', 'Operational Activity Plan': '業務活動の計画', 'Organization': '組織',
    'Outbound Internet DNS Lookup Traffic': '社外への DNS の問い合わせ',
    'Outbound Internet Encrypted Web Traffic': '社外への暗号化された Web 通信',
    'Outbound Internet Network Traffic': 'インターネットへ出る通信', 'Outbound Internet Web Traffic': '社外への Web 通信',
    'Outbound Network Traffic': '出ていく通信', 'Partition Table': 'パーティションテーブル', 'Password': 'パスワード',
    'Peripheral Firmware': '周辺機器のファームウェア', 'Person': '人', 'Physical Artifact': '物理的な物',
    'Physical Data Diode': 'データダイオード', 'Physical Link': '物理リンク', 'Platform Uptime': '稼働時間', 'Pointer': 'ポインター',
    'Pointer Dereferencing Function': 'ポインターの参照先を読む関数', 'Process': 'プロセス', 'Process Code Segment': 'プロセスのコード領域',
    'Process Segment': 'プロセスのメモリ領域', 'Process Tree': 'プロセスの系譜', 'Proximity Sensor': '近接センサー',
    'Public Key': '公開鍵', 'RDP Session': 'RDP セッション', 'RPC Network Traffic': 'RPC の通信', 'Remote Command': 'リモートの命令',
    'Removable Media Device': '取り外せる記憶装置', 'Resource Access': 'リソースへのアクセス',
    'Script Application Process': 'スクリプトを動かすプロセス', 'Secondary Storage': '補助記憶装置',
    'Service Application': 'サービスのアプリケーション', 'Service Application Process': 'サービスのプロセス',
    'Service Dependency': 'サービスの依存関係', 'Session': 'セッション', 'Session Token': 'セッショントークン',
    'Shadow Stack': 'シャドウスタック', 'Software': 'ソフトウェア', 'Stack Frame': 'スタックフレーム', 'Storage': '記憶装置',
    'Subroutine': 'サブルーチン', 'System Application Cycle Count': 'システムアプリケーションの周回数', 'System Call': 'システムコール',
    'System Configuration Database': 'システム設定のデータベース', 'System Dependency': 'システムの依存関係',
    'System Firmware': 'システムファームウェア', 'System Init Configuration': 'システムの初期設定', 'URL': 'URL', 'User': 'ユーザー',
    'User Account': 'ユーザーアカウント', 'User Group': 'ユーザーグループ',
    'User Init Configuration File': 'ユーザーの初期設定ファイル', 'Vulnerability': '脆弱性', 'Web Resource Access': 'Web のリソースへのアクセス',
    'Windows Registry Key': 'Windows のレジストリキー',
}
# 関係のうち、対象物への働きかけではないもの
NOT_RELATION = {
    'd3f:d3fend-id', 'd3f:definition', 'd3f:kb-reference', 'd3f:kb-article', 'd3f:synonym', 'd3f:display-order',
    'd3f:display-priority', 'd3f:created', 'd3f:enables', 'd3f:description',
}

# 盤面に並べる手口（攻撃の進む順）と、この教材の説明
HANDS = [
    ('T1566.001', 'フィッシング', 'メールは文書ファイルの一種として扱われるので、メールの守りに加えて、ファイルの守りも灯ります。届く前に選別し、届いた後は探して消す。7つの働きのすべてに候補があります。'),
    ('T1195.002', 'サプライチェーンの侵害', '正規のソフトウェアそのものが書き換えられる手口です。ここでは検知が灯りません。まず、どこに何が入っているかの棚卸しが問われます。'),
    ('T1190', '公開サーバーの悪用', '入ってくる通信、データベースへの問い合わせ、プロセスのメモリの3か所で候補が見つかります。ソフトウェアの更新はここに出ませんが、ATT&CK の緩和策 M1051 には挙がっています。'),
    ('T1110.004', 'パスワードの使い回し', '灯るのは、ほとんどが検知です。多要素認証は D3FEND では登録がありませんが、ATT&CK の緩和策 M1032 には挙がっています。片方だけを見て、対策がないと決めないでください。'),
    ('T1003.001', '資格情報のダンプ', '攻撃者は、認証を受け持つプロセスのメモリを読みます。プロセスを見張る、切り離す、止める守りが灯ります。盗まれた後に資格情報を無効にする守りは、別に考えます。'),
    ('T1021.001', '横展開（リモートデスクトップ）', '管理者も使う正規の接続なので、普段との違いに気づく検知が中心です。排除では、つながっているセッションを切る技術が1つだけ灯ります。'),
    ('T1567.002', 'クラウドへの持ち出し', '出ていく通信を見張るか、選別するか。灯るのは2つの働きだけで、持ち出された後に効く候補はありません。'),
    ('T1486', 'ランサムウェアの暗号化', '狙われるのはファイルです。モデル化を除く6つの働きに候補があります。業務の再開に直接つながるのは、復旧の「ファイルの復元」です。'),
]


def stop(message):
    sys.exit('照合に失敗: ' + message)


def need(ok, message):
    if not ok:
        stop(message)


def many(v):
    return [] if v is None else v if isinstance(v, list) else [v]


# ---- 公式データ
matrix = load(raw / 'd3matrix.json')
graph = {x['@id']: x for x in load(raw / 'd3onto.json')['@graph']}
version = load(raw / 'd3ver.json')
need(version['ontology_version'] == VERSION and version['release_date'].startswith(RELEASED), 'オントロジーの版')
need([t['rdfs:label'] for t in matrix] == list(TACTICS), '7つの働きの名前と順')

rows, iri = [], {}


def walk(node, tactic, parent):
    tid = node.get('d3f:d3fend-id')
    need(tid or node in matrix, 'ID のない中間分類: ' + node['@id'])
    if tid:
        need(tid not in iri, 'ID の重複: ' + tid)
        official = graph.get(node['@id'], {})
        need(official.get('d3f:d3fend-id') == tid, 'オントロジーとの ID の違い: ' + tid)
        need(official.get('d3f:definition'), '定義がない: ' + tid)
        need(official.get('rdfs:label') == node['rdfs:label'], 'オントロジーとの名前の違い: ' + tid)
        if parent:
            above = {v['@id'] for v in many(official.get('rdfs:subClassOf'))}
            need(iri[parent] in above, 'オントロジーとの親の違い: ' + tid)
        iri[tid] = node['@id']
        rows.append({'id': tid, 'en': node['rdfs:label'], 'tactic': tactic, 'parent': parent, 'node': official})
    for child in node.get('children') or []:
        walk(child, tactic, tid)


for t in matrix:
    walk(t, t['rdfs:label'], None)
need(len(rows) == COUNT, f'技術の件数 {len(rows)}')
onto = {x['d3f:d3fend-id'] for x in graph.values() if str(x.get('d3f:d3fend-id', '')).startswith('D3-')}
# ARMA は分析の手法で、守りの技術の表には載っていない（公式の ID の付け方の揺れ）
need(onto - set(iri) == {'D3-ARMA'}, f'オントロジーにだけある ID {onto - set(iri)}')
by = {r['id']: r for r in rows}

# ---- 訳文
ja = load(here / 'scripts/ja/d3fend.json')
need(set(ja) == set(by), '訳文の過不足')
need(all(v['name'].strip() and v['desc'].strip().endswith('。') for v in ja.values()), '訳文の空欄')
need(len({v['name'] for v in ja.values()}) == COUNT, '日本語名の重複')

# ---- ATT&CK との対応（公式 API の逆引き）
attack = load(here / 'data/attack_v20_data.json')
tech, stage = {}, {}
for t in attack['tactics']:
    for x in t['techs']:
        tech[x['id']] = x
        stage.setdefault(x['id'], []).append(t['id'])
need(all(re.fullmatch(r'T\d{4}(\.\d{3})?', a) for a in tech), 'ATT&CK の ID の形')


def fetch(a):
    url = f'https://d3fend.mitre.org/api/offensive-technique/attack/{a}.json'
    ask = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    (api / (a + '.json')).write_bytes(urllib.request.urlopen(ask, timeout=30).read())


if '--fetch' in sys.argv:
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(fetch, [a for a in tech if not (api / (a + '.json')).exists()]))

bind = {a: load(api / (a + '.json'))['off_to_def']['results']['bindings'] for a in tech}
val = lambda r, k: r.get(k, {}).get('value')
pairs = {}
for a in tech:
    pairs[a] = set()
    for r in bind[a]:
        d = val(r, 'def_tech_id')
        if d:
            need(val(r, 'off_tech_id') == a, f'対応づけの手口の違い: {a}')
            need(d in by and by[d]['en'] == val(r, 'def_tech_label') and by[d]['tactic'] == val(r, 'def_tactic_label'), f'対応づけの相手の違い: {a} {d}')
            pairs[a].add(d)
differ = [a for a, x in tech.items() if pairs[a] != {d for r in x['d3'] for d in r['id'].split('; ')}]
mapped = sum(1 for v in pairs.values() if v)
reverse = {d: sorted(a for a in pairs if d in pairs[a]) for d in by}


def typical(ids):
    """多いときは、戦術を順に回って親の技術から1つずつ選ぶ。"""
    if len(ids) <= SHOWN:
        return ids
    out = []
    order = [t['id'] for t in attack['tactics']]
    pool = {s: sorted((a for a in ids if s in stage[a]), key=lambda a: ('.' in a, a)) for s in order}
    while len(out) < SHOWN:
        for s in order:
            free = [a for a in pool[s] if a not in out]
            if free and len(out) < SHOWN:
                out.append(free[0])
    return sorted(out)


def relations(node):
    out = []
    for key, value in node.items():
        if not key.startswith('d3f:') or key in NOT_RELATION:
            continue
        verb = key[4:]
        for v in many(value):
            if isinstance(v, dict) and '@id' in v:
                label = graph[v['@id']]['rdfs:label']
                need(verb in VERBS and label in ARTIFACTS, f'訳のない関係: {verb} {label}')
                out.append(f'{ARTIFACTS[label]}（{VERBS[verb]}）')
    return out


page = lambda r: 'https://d3fend.mitre.org/technique/' + iri[r['id']] + '/'
items = []
for r in rows:
    j, facts = ja[r['id']], [['働き', f"{TACTICS[r['tactic']][0]}（{r['tactic']}）"]]
    rel = relations(r['node'])
    if rel:
        facts.append(['対象物と、それにすること', [{'t': t} for t in rel]])
    kids = [k for k in rows if k['parent'] == r['id']]
    if kids:
        facts.append(['下位の技術', [{'t': f"{k['id']} {ja[k['id']]['name']}", 'h': '#' + k['id']} for k in kids]])
    hits = reverse[r['id']]
    if hits:
        show = typical(hits)
        links = [{'t': f"{a} {tech[a]['name']}", 'h': 'map.html#' + a} for a in show]
        if len(show) < len(hits):
            # 公式ページは守りの側から数えるため、手口の側から逆引きしたこの件数とは一致しない
            links.append({'t': f'ほかに{len(hits) - len(show)}件。公式ページの対応一覧を見る（載る範囲は異なります）', 'h': page(r)})
            label = f'効く手口の候補（ATT&CK）　{len(hits)}件のうち代表の{len(show)}件'
        else:
            label = f'効く手口の候補（ATT&CK）　{len(hits)}件'
        facts.append([label, links])
    else:
        facts.append(['効く手口の候補（ATT&CK）', '登録されていません。' + ('下位の技術に登録がある場合があります。' if any(reverse[k['id']] for k in kids) else '')])
    alias = many(r['node'].get('d3f:synonym'))
    if alias:
        facts.append(['公式の別名', '、'.join(alias)])
    if not r['node'].get('d3f:kb-article'):
        facts.append(['説明の出どころ', '公式にあるのは短い定義だけで、詳しい解説はありません。定義にない実務上の意味は、この教材が補っています。'])
    x = {'id': r['id'], 'name': j['name'], 'en': r['en'], 'group': r['tactic'], 'desc': j['desc'], 'facts': facts, 'url': page(r)}
    if r['parent']:
        x['parent'] = r['parent']
    items.append(x)

data = {
    'meta': {'version': VERSION, 'released': RELEASED, 'checked': CHECKED, 'source': 'https://d3fend.mitre.org/'},
    'groups': [{'id': t, 'name': f'{v[0]}（{t}）'} for t, v in TACTICS.items()],
    'items': items,
}

# ---- 盤面
seat, size = {}, {}
for t in TACTICS:
    mine = [r['id'] for r in rows if r['tactic'] == t]
    size[t] = len(mine)
    seat.update({d: k for k, d in enumerate(mine)})


def board(a, title, say):
    link, touch = {}, {}
    for r in bind[a]:
        move, thing = val(r, 'off_artifact_rel_label'), val(r, 'off_artifact_label')
        need(move in MOVES and thing in ARTIFACTS, f'訳のない関係: {a} {move} {thing}')
        touch.setdefault(MOVES[move], [])
        if ARTIFACTS[thing] not in touch[MOVES[move]]:
            touch[MOVES[move]].append(ARTIFACTS[thing])
        d = val(r, 'def_tech_id')
        if d:
            link.setdefault(d, [])
            name = ARTIFACTS[val(r, 'def_artifact_label')]
            if name not in link[d]:
                link[d].append(name)
    out = [f'<section class="hand" id="hand-{a}" aria-labelledby="h-{a}">',
           f'<h3 id="h-{a}">{esc(title)}</h3>',
           f'<p class="tid"><a href="map.html#{a}">{a} {esc(tech[a]["name"])}</a></p>',
           f'<p class="say">{esc(say)}</p>',
           '<p class="touch"><span>攻撃者が触れる物</span>' + ''.join(
               f'<span><b>{esc(thing)}</b>（{esc(move)}）</span>' for move, things in touch.items() for thing in things) + '</p>',
           '<ol class="fns">']
    for t, (name, gloss, noun) in TACTICS.items():
        lit = [d for d in by if d in link and by[d]['tactic'] == t]
        out.append(f'<li class="fn{"" if lit else " dark"}" data-n="{size[t]}" data-on="{",".join(str(seat[d]) for d in lit)}"><h4>{name}<small>{gloss}</small></h4>')
        if lit:
            out.append('<ul>' + ''.join(
                f'<li><a href="{esc(page(by[d]))}" data-id="{d}">{esc(ja[d]["name"])}<small>{esc("、".join(link[d]))}</small></a></li>'
                for d in lit) + '</ul>')
        else:
            out.append(f'<p>この手口に、{noun}の対応は登録されていません。</p>')
        out.append('</li>')
    out.append('</ol></section>')
    return '\n'.join(out), len(link), sum(1 for t in TACTICS if any(by[d]['tactic'] == t for d in link))


panels, tabs = [], []
for a, title, say in HANDS:
    need(a in tech, 'ATT&CK にない ID: ' + a)
    for m in re.findall(r'M\d{4}', say):
        need(m in {q['id'] for q in tech[a]['mits']}, f'{a} の緩和策に {m} がない')
    body, n, lit = board(a, title, say)
    panels.append(body)
    tabs.append(f'<li><a href="#hand-{a}" data-hand="{a}" data-say="{esc(title)}：{n}の技術が、{'7つの働きすべて' if lit == 7 else f'7つのうち{lit}つの働き'}で灯りました">{esc(title)}<small>{a}</small></a></li>')

file = here / 'd3fend.html'
text = file.read_text(encoding='utf-8')
block = '<!-- 盤面ここから：scripts/build-d3fend.py が書く -->\n<ol class="pick">' + ''.join(tabs) + '</ol>\n<div class="panel"><p class="told" id="told" aria-live="polite"></p><div class="wall" id="wall" aria-hidden="true"></div></div>\n' + '\n'.join(panels) + '\n<!-- 盤面ここまで -->'
text, n = re.subn(r'(?s)<!-- 盤面ここから.*?<!-- 盤面ここまで -->', lambda _: block, text)
need(n == 1, 'd3fend.html に盤面の目印がない')
for words in (f'{COUNT}の技術', f'{len(tech)}技術のうち{mapped}', VERSION):
    need(words in text, 'd3fend.html の本文の数字が古い: ' + words)
# 対象物の図は手で書いているので、公式の関係と合うかをここで確かめる
for d, verb in re.findall(r'data-rel="(D3-[A-Z]+) ([a-z-]+)"', text):
    ends = {v['@id'] for v in many(by[d]['node'].get('d3f:' + verb))}
    need('d3f:File' in ends and d in pairs['T1486'], f'対象物の図の関係が公式と違う: {d} {verb}')

(here / 'data/d3fend.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
file.write_text(text, encoding='utf-8', newline='\n')
print(f'技術 {len(items)}（公式 {COUNT}）:', '、'.join(f'{TACTICS[t][0]}{size[t]}' for t in TACTICS))
print(f'ATT&CK {len(tech)}技術のうち{mapped}に対応あり。D3FEND の側で手口の登録があるのは{sum(1 for v in reverse.values() if v)}技術。対応の組 {sum(map(len, pairs.values()))}')
if differ:
    print(f'参考：attack_v20_data.json の d3 と違う技術 {len(differ)}:', ' '.join(sorted(differ)))
