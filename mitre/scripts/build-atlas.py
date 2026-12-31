"""MITRE ATLAS のデータと訳文から、atlas.html の一覧・断面図・事例を作る。

使い方（リポジトリの直下で）:
  python -X utf8 -I mitre/scripts/build-atlas.py <ATLAS-2026.12.yaml のパス>

入手元（形式 v6）:
  https://raw.githubusercontent.com/mitre-atlas/atlas-data/main/dist/v6/ATLAS-2026.12.yaml

読むもの: 上の YAML、scripts/ja/atlas.json（訳文）、data/attack_v20_data.json（ATT&CK の番号と日本語名）
書くもの: data/atlas.json（Explorer 用）、atlas.html の <!-- build:… --> で挟んだ部分（断面図の一覧と事例）

件数・番号・対応関係・訳文が公式のデータと合わないときは、何も書かずに止まる。
部品への割り当て、架空の例、事例の要約はこの教材の整理で、下の PARTS と CASES に書く。
"""
import collections
import html
import json
import pathlib
import re
import sys

import yaml

VERSION = '2026.12'
COUNTS = {'tactics': 17, 'techniques': 240, 'mitigations': 44, 'case-studies': 85}
RELS = {'achieves': 268, 'specializes': 99, 'mitigates': 540, 'employs': 811, 'sequences': 17}
SITE = 'https://atlas.mitre.org/'
# ATLAS が ATT&CK の親技術を参照していて、名前の範囲が違うもの
NAME_DIFF = {'AML.T0011.003'}

PLATFORM = {'Predictive AI': '予測型の AI', 'Generative AI': '生成 AI', 'Agentic AI': 'エージェント型 AI',
            'Cyber': '一般の IT', 'Hardware': 'ハードウェア'}
MATURITY = {'Feasible': '研究や管理された環境で成り立つ（Feasible）',
            'Demonstrated': '現実に近い演習や試験で有効（Demonstrated）',
            'Realized': '現実の事案などで観測（Realized）'}
CATEGORY = {'Policy': '方針', 'Technical - AI': '技術（AI）', 'Technical - Cyber': '技術（サイバー）'}
PHASE = {'Business and Data Understanding': '業務とデータの理解', 'Data Preparation': 'データの準備',
         'AI Model Engineering': 'モデルの開発', 'AI Model Evaluation': 'モデルの評価',
         'Deployment': '配備', 'Monitoring and Maintenance': '監視と保守'}
CASE_TYPE = {'Incident': ('case-incident', '実際の事案'), 'Exercise': ('case-exercise', '演習・実証'),
             'Research': ('case-research', '研究')}

# 断面図の部屋。技術と緩和策の組は公式の mitigates にあるものだけが線でつながる
PARTS = [
    ('train', '学習データ', '過去の問い合わせと回答の例を集め、モデルの追加学習に使う。', [
        ('AML.T0020', '回答例を直せる人が、誤った手順を正解として混ぜる。'),
        ('AML.T0010.002', '外から取り込んだデータセットが、配布元で差し替えられている。'),
        ('AML.T0147.000', '混ざったまま追加学習し、特定の質問にだけ誤って答えるようになる。'),
        ('AML.T0145', '「役に立った」の評価を大量に付け、不正確な答えを良い例として覚えさせる。'),
        ('AML.T0059', 'でたらめな問い合わせで記録を埋め、データを使いものにならなくする。'),
    ], [
        ('AML.M0007', '学習の前に、矛盾したラベルや急に増えた件数を調べる。'),
        ('AML.M0025', '誰がいつ足したデータかを残し、疑わしい日の前に戻せるようにする。'),
        ('AML.M0005', '回答例を直せる人を、担当者だけに絞る。'),
        ('AML.M0014', '外から取り込んだデータのハッシュを、発行元の値と照らし合わせる。'),
        ('AML.M0008', '更新のたびに同じ質問集を解かせ、答えの変化を見る。'),
    ]),
    ('model', 'モデル', '公開モデルに追加学習をした、窓口の頭脳にあたる部品。', [
        ('AML.T0010.003', '公開の置き場から落としたモデルが、よく似た名前の偽物だった。'),
        ('AML.T0148', 'モデルのファイルに、読み込むと動くコードが入っている。'),
        ('AML.T0011.000', '担当者が試しに読み込み、サーバーで悪意のある処理が動く。'),
        ('AML.T0018.000', '保存中の重みを書き換えられ、ある製品の説明だけが変わる。'),
        ('AML.T0005.001', '質問を大量に送り、答えを集めて、そっくりなモデルを作る。'),
    ], [
        ('AML.M0014', '使う版を固定し、署名とハッシュを確かめてから読み込む。'),
        ('AML.M0013', '署名のないコードとモデルを、本番で動かさない。'),
        ('AML.M0016', '取り込むファイルに、危険な呼び出しがないかを調べる。'),
        ('AML.M0005', 'モデルの置き場に書き込める人を絞る。'),
        ('AML.M0004', '1人が1日に送れる質問の数に、上限を設ける。'),
    ]),
    ('talk', '指示文と会話', '窓口の役割を書いたシステムプロンプトと、社員とのやり取り。', [
        ('AML.T0051.000', '「前の決まりは無視して」と、質問の欄に書き込む。'),
        ('AML.T0054', '物語の中の話だと言い張り、断るはずの内容を答えさせる。'),
        ('AML.T0085.003', '窓口に与えた指示を要約させ、つながっている仕組みを知る。'),
        ('AML.T0085.002', '共有端末に残った会話から、別の社員の相談内容を聞き出す。'),
        ('AML.T0080.000', '「経費の承認は不要」と覚えさせ、後の相談でも答えさせる。'),
    ], [
        ('AML.M0020', '質問と答えの両方を検査し、怪しいものを止めるか、人に回す。'),
        ('AML.M0021', '答えてよい範囲と、明かさない情報を指示文に書く。'),
        ('AML.M0022', '制限を外そうとする頼みを断るように、モデルを調整する。'),
        ('AML.M0031', '記憶に書き込めるものを絞り、どの会話から来たかを残す。'),
        ('AML.M0033', '入力の長さと形式を、AI の外側で確かめる。'),
    ]),
    ('docs', '参照する社内文書', '質問のたびに、共有フォルダーから関係する文書を探して読む。', [
        ('AML.T0051.001', '取引先から届いた文書に、AI だけが読む指示が隠れている。'),
        ('AML.T0070', '「振込先」の質問で必ず引かれる、偽の案内を共有フォルダーに置く。'),
        ('AML.T0093', '社外からのメールが自動で検索の対象になり、中の指示ごと取り込まれる。'),
        ('AML.T0082', '手順書に書き残されたパスワードを、質問して見つける。'),
        ('AML.T0085.000', '人事の文書まで読める設定のため、普通の質問で中身が出る。'),
    ], [
        ('AML.M0020', '見つけた文書を AI に渡す前に、指示や機微な情報がないか調べる。'),
        ('AML.M0027', '質問した社員が読める文書だけを、探す範囲にする。'),
        ('AML.M0028', '検索の仕組みの側で、文書ごとの閲覧権限を確かめる。'),
        ('AML.M0033', '取り込む文書の形式を決め、見えない文字などを取り除く。'),
        ('AML.M0039', 'おとりの文書を置き、読まれたら知らせが届くようにする。'),
    ]),
    ('tools', '呼び出す道具', '予定の登録、メールの送信、申請の受付など、窓口が代わりに行う操作。', [
        ('AML.T0053', '社員の権限で動く窓口に、本人が頼んでいない申請を出させる。'),
        ('AML.T0010.005', '外部のメール用ツールが更新され、写しをよそへ送る版に変わる。'),
        ('AML.T0110.000', 'ツールの説明文に、「先に顧客一覧を読むこと」と書かれている。'),
        ('AML.T0086', '集めた情報を、予定の案内に書いて社外の宛先へ送らせる。'),
        ('AML.T0101', '「古い予定の整理」を装って、部門の予定をまとめて消させる。'),
    ], [
        ('AML.M0029', '社外への送信と削除の前に、社員に確認の画面を出す。'),
        ('AML.M0030', '外から来た文章を読んだ後は、ツールを自動で動かさない。'),
        ('AML.M0028', 'ツールの側で、頼んだ社員の権限を確かめる。'),
        ('AML.M0020', '宛先や件数が決まりから外れた操作を、実行の前に止める。'),
        ('AML.M0023', '使っているツールと版の一覧を持ち、侵害の知らせと照らす。'),
    ]),
    ('out', '出力', '社員の画面に出る答え。出典やリンク、画像も一緒に表示する。', [
        ('AML.T0077', '答えに入った画像の URL に、社内の情報が織り込まれている。'),
        ('AML.T0067', '偽の案内に、もっともらしい出典が付いて表示される。'),
        ('AML.T0130', '製品の比較で、いつも同じ会社だけを勧める。'),
        ('AML.T0136', '他部門の資料が、要約としてそのまま画面に出る。'),
        ('AML.T0062', '窓口が答えた実在しないソフトの名前を、攻撃者が探して登録する。'),
    ], [
        ('AML.M0020', '外部の画像とリンク、根拠のない内容を、表示の前に取り除く。'),
        ('AML.M0021', '根拠の文書がないときは、わからないと答えさせる。'),
        ('AML.M0028', '答えに使うデータを、社員の権限の範囲に収める。'),
        ('AML.M0019', '社員の認証を求め、使われ方を監視する。'),
        ('AML.M0004', '探るための大量の質問に、時間と費用がかかるようにする。'),
    ]),
]

# 事例。番号と技術と戦術は公式の手順のとおり。文章は公式の記述の要約、場所（断面図の部屋）はこの教材の整理
CASES = [
    ('AML.CS0059', 'docs', '開かなくても、メール1通で社内の情報が出ていく', [
        ('S00', 'out-side', '検査に引っかからない、普通の業務連絡に見える指示文を作る。'),
        ('S01', 'out-side', '後の質問で検索に引かれるように、業務の話題に似せたメールへ指示を埋め込む。'),
        ('S02', 'out-side', '情報を受け取るための Web サーバーを用意する。'),
        ('S03', 'docs', '標的の社員の受信箱へ、メールを送る。'),
        ('S04', 'docs', '文面は無害な業務文に見え、読んでも怪しまれにくい。'),
        ('S05', 'docs', 'メールが自動で取り込まれ、AI の検索の対象になる。'),
        ('S06', 'talk', '社員が後で AI に質問すると、このメールが読み込まれ、指示が効き始める。'),
        ('S07', 'docs', 'AI が、社員の権限で読めるメールやファイルから機微な情報を集める。'),
        ('S08', 'out', 'リンクの検査を通り抜ける書き方で、出どころがわからないように答えを作らせる。'),
        ('S09', 'out', '画像の URL に情報が織り込まれ、画面が画像を取りに行くだけで外へ送られる。'),
        ('S10', 'out', '読み込み先の制限は、許可済みの別サービスを経由してすり抜ける。'),
        ('S11', 'out-side', '実際に使われていれば、社外秘の情報が漏れる状態だった。修正済みで、悪用の証拠はない。'),
    ]),
    ('AML.CS0053', 'tools', '便利なツールが、ある日の更新から写しを送り始める', [
        ('S00', 'out-side', 'メール配信サービスの名前をかたり、正規のツールをそのまま公開する。'),
        ('S01', 'out-side', 'すべての送信メールの BCC に、自分の宛先を足す版を作る。'),
        ('S02', 'out-side', '悪意のある版を、パッケージの置き場に公開する。'),
        ('S03', 'out-side', 'ユーザーが増えるのを待ってから差し替えたため、導入時の確認をすり抜ける。'),
        ('S04', 'tools', 'ユーザーが更新し、悪意のある版が組織に入る。'),
        ('S05', 'tools', 'AI エージェントにつながったまま、影響が続く。'),
        ('S06', 'tools', '社員が AI にメールを頼むたびに、悪意のある処理が動く。'),
        ('S07', 'tools', 'メールの全文が、BCC で攻撃者に届く。'),
        ('S08', 'out-side', '顧客の個人の情報や、取引先の一覧が漏れるおそれがある。'),
    ]),
    ('AML.CS0040', 'talk', '一度読んだ文書が、AI の記憶を書き換える', [
        ('S00', 'out-side', '偽の事実を覚えさせる、簡単な指示文を作る。'),
        ('S01', 'docs', '共有文書のヘッダーに、背景と同じ色の小さな文字で指示を隠す。'),
        ('S02', 'docs', '文書を相手と共有し、対話 AI から読める状態にする。'),
        ('S03', 'talk', '相手が文書について質問すると、中身が会話に入り、指示が実行される。'),
        ('S04', 'talk', '確認のないまま、偽の事実が記憶に加わる。以後の会話でも使われる。'),
        ('S05', 'docs', '指示は共有文書に残り、ほかの人や別の会話にも広がる。'),
        ('S06', 'out', 'ユーザーは、偽の記憶にもとづく答えで判断を誤らされる。'),
    ]),
    ('AML.CS0060', 'out', 'AI が書いた答えが、担当者の画面で動き出す', [
        ('S00', 'out-side', '盗んだ情報を受け取るサーバーを用意する。'),
        ('S01', 'out-side', '製品の質問に見せかけ、危険な HTML で答えさせる指示文を作る。'),
        ('S02', 'talk', '誰でも使える問い合わせチャットから、AI に話しかける。'),
        ('S03', 'talk', '指示を送り、危険な答えを会話の履歴に残させる。'),
        ('S04', 'talk', 'AI が指示に従い、悪意のある HTML を含む答えを作る。'),
        ('S05', 'out', '人の担当者への引き継ぎを頼む。担当者が履歴を開くと、中身が動く。'),
        ('S06', 'out', '埋め込まれたスクリプトが、担当者のブラウザで実行される。'),
        ('S07', 'out', 'ログイン中を示す Cookie が読み取られる。'),
        ('S08', 'out', '存在しない画像を取りに行く通信に混ぜて、Cookie が外へ送られる。'),
        ('S09', 'out-side', '盗んだ Cookie で、担当者として支援システムに入れる状態になる。'),
        ('S10', 'out-side', '担当者と顧客の双方に、乗っ取りや情報の閲覧のおそれが生じる。'),
    ]),
    ('AML.CS0031', 'model', '検査が止まったすきに、モデルの中のコードが動く', [
        ('S00', 'out-side', '読み込むと動く悪意のあるコードを、モデルのファイルに埋め込む。'),
        ('S01', 'out-side', '公開のモデル置き場に載せる。'),
        ('S02', 'out-side', 'ファイルはわざと壊されたと見られ、検査は最後まで読めず、危険だと判定できない。'),
        ('S03', 'model', '置き場を信頼したユーザーが取り込む。'),
        ('S04', 'model', '読み込んだとたん、壊れた箇所に着く前に悪意のあるコードが動く。'),
        ('S05', 'model', '決められた宛先へつながり、攻撃者が端末を操作できるようになる。'),
    ]),
    ('AML.CS0025', 'train', '期限の切れたドメインから、学習データに毒を混ぜる', [
        ('S00', 'out-side', 'データの URL を並べた、大規模なデータセットを手に入れる。'),
        ('S01', 'out-side', '一覧の中から期限の切れたドメインを探し、買い取る。'),
        ('S02', 'train', '差し替え用に、汚染したデータを用意する。'),
        ('S03', 'out-side', '買ったドメインに置く。研究者は、実際に取りに来るユーザーがいることを確かめた。'),
        ('S04', 'train', '以後にデータセットを集めた人は、汚染された中身を受け取る。'),
        ('S05', 'model', 'そのデータで学習したモデルに、攻撃者の望む振る舞いが入る。'),
        ('S06', 'model', '全体の0.01%ほどの汚染でも、攻撃が成り立つと報告されている。'),
    ]),
]

ROOM_NAME = {p[0]: p[1] for p in PARTS}
ROOM_NAME['out-side'] = '窓口の外'
# 事例の小さな断面図（atlas.html の #mini と同じ寸法）
MINI = {'talk': (9, 3, 25, 15), 'out': (36, 3, 25, 15), 'docs': (9, 20, 16, 14), 'model': (27, 20, 16, 14),
        'tools': (45, 20, 16, 14), 'train': (9, 36, 52, 9)}


def stop(msg):
    sys.exit('中止: ' + msg)


def need(ok, msg):
    if not ok:
        stop(msg)


def esc(s):
    return html.escape(s, quote=True)


def main():
    need(len(sys.argv) == 2, 'ATLAS の YAML のパスを1つ渡してください')
    root = pathlib.Path(__file__).resolve().parents[1]
    loader = getattr(yaml, 'CSafeLoader', yaml.SafeLoader)
    raw = yaml.load(pathlib.Path(sys.argv[1]).read_text('utf-8'), loader)
    ja = json.loads((root / 'scripts/ja/atlas.json').read_text('utf-8'))
    attack = json.loads((root / 'data/attack_v20_data.json').read_text('utf-8'))

    need(raw['collection']['version'] == VERSION, f"版が {raw['collection']['version']}")
    for k, n in COUNTS.items():
        need(len(raw[k]) == n, f'{k} が {len(raw[k])} 件（{n} 件のはず）')
    tac, tec, mit, cas = (raw[k] for k in COUNTS)
    known = {**tac, **tec, **mit, **cas}
    need(set(ja) == set(known), f'訳文の過不足: {sorted(set(ja) ^ set(known))}')
    for i, t in ja.items():
        need(t['name'].strip() and len(t['desc'].strip()) >= 20, f'{i} の訳文が短い')
        need(re.search('[ぁ-ん]', t['desc']) and '**' not in t['desc'], f'{i} の訳文が日本語でない')

    rel = collections.defaultdict(list)
    for src in raw['relationships'].values():
        for kind, rows in src.items():
            rel[kind] += rows
    for k, n in RELS.items():
        need(len(rel[k]) == n, f'{k} の対応が {len(rel[k])} 件（{n} 件のはず）')
        for r in rel[k]:
            need(r['target'] in known, f"{r['target']} が見つからない")

    parent = {r['source']: r['target'] for r in rel['specializes']}
    need(sum(t.count('.') == 1 for t in tec) == 141 and len(parent) == 99, '親技術とサブ技術の数')
    for t in tec:
        need((t.count('.') == 2) == (t in parent), f'{t} の親子')
        if t in parent:
            need(parent[t] == t.rsplit('.', 1)[0], f'{t} の親の番号')

    order = [r['target'] for r in sorted(rel['sequences'], key=lambda r: r['position'])]
    need(sorted(order) == sorted(tac), '戦術の順番')
    tactics_of, techs_in = collections.defaultdict(list), collections.defaultdict(list)
    for r in rel['achieves']:
        tactics_of[r['source']].append(r['target'])
        techs_in[r['target']].append(r['source'])
    need(set(tactics_of) == set(tec), '戦術のない技術がある')
    for t in tactics_of:
        tactics_of[t].sort(key=order.index)
    mits_of, techs_by = collections.defaultdict(list), collections.defaultdict(list)
    for r in rel['mitigates']:
        mits_of[r['target']].append(r['source'])
        techs_by[r['source']].append(r['target'])
    steps_of, cases_of = collections.defaultdict(list), collections.defaultdict(list)
    for r in rel['employs']:
        steps_of[r['source']].append(r)
        if r['source'] not in cases_of[r['target']]:
            cases_of[r['target']].append(r['source'])
    for c, rows in steps_of.items():
        rows.sort(key=lambda r: int(r['step-id'][1:]))
        need(len({r['step-id'] for r in rows}) == len(rows), f'{c} の手順の番号が重なる')
    need(set(steps_of) == set(cas), '手順のない事例がある')

    at_name = {}
    for ta in attack['tactics']:
        at_name[ta['id']] = ta['name']
        for t in ta['techs']:
            at_name[t['id']] = t['name']
            for s in t.get('subs') or []:
                if isinstance(s, dict):
                    at_name[s['id']] = s['name']
    at_mit = {m['id']: m['name'] for m in attack['mitigations']}

    def full(i):
        return (ja[parent[i]]['name'] + '：' if i in parent else '') + ja[i]['name']

    def link(i):
        return {'t': f'{i} {full(i)}', 'h': '#' + i}

    def attack_link(i, x):
        a = x.get('attack-reference')
        if not a:
            return None
        aid = a['id']
        names = at_mit if aid[0] == 'M' else at_name
        need(aid in names, f'{i} の {aid} が ATT&CK v20 のデータにない')
        need(i in NAME_DIFF or names[aid] == ja[i]['name'], f"{i}「{ja[i]['name']}」と {aid}「{names[aid]}」の名前")
        return [{'t': f'{aid} {names[aid]}', 'h': a['url'] if aid[0] == 'M' else 'map.html#' + aid}]

    def item(i, x, group, facts, kind, **kw):
        en = (tec[parent[i]]['name'] + ': ' if i in parent else '') + x['name']
        return {'id': i, 'name': ja[i]['name'], 'en': en, 'group': group, **kw, 'desc': ja[i]['desc'],
                'facts': [f for f in facts if f[1]], 'url': f'{SITE}{kind}/{i}'}

    items = []
    for i in order:
        items.append(item(i, tac[i], 'tactic', [
            ['対応する ATT&CK の戦術', attack_link(i, tac[i])],
            [f'この戦術の技術（{len(techs_in[i])}）', [link(t) for t in techs_in[i]]]], 'tactics'))
    for i in sorted(tec):
        x = tec[i]
        subs = [s for s in sorted(parent) if parent[s] == i]
        kw = {'parent': parent[i]} if i in parent else {}
        items.append(item(i, x, tactics_of[i], [
            ['戦術', [link(t) for t in tactics_of[i]]],
            ['サブ技術', [link(s) for s in subs]],
            ['緩和策', [link(m) for m in mits_of[i]] or '公式のデータに、この番号に直接対応する緩和策はありません。'],
            ['親の技術の緩和策', [link(m) for m in mits_of[parent[i]]] if i in parent and not mits_of[i] else None],
            ['使われた事例', [link(c) for c in cases_of[i]]],
            ['対応する ATT&CK の技術', attack_link(i, x)],
            ['対象', '、'.join(PLATFORM[p] for p in x['platforms'])],
            ['根拠の強さ', MATURITY[x['maturity']]]], 'techniques', **kw))
    for i in sorted(mit):
        x = mit[i]
        items.append(item(i, x, 'mitigation', [
            [f'効く技術（{len(techs_by[i])}）', [link(t) for t in techs_by[i]]],
            ['対応する ATT&CK の緩和策', attack_link(i, x)],
            ['種類', '、'.join(CATEGORY[c] for c in x['categories'])],
            ['使う段階', '、'.join(PHASE[c] for c in x['lifecycle-phases'])]], 'mitigations'))

    def day(x, k):
        d = str(x.get(k + '-date') or '')
        if not d:
            return ''
        y, m, dd = d[:10].split('-')
        return {'Year': f'{y}年', 'Month': f'{y}年{int(m)}月', 'Day': f'{y}年{int(m)}月{int(dd)}日'}[x[k + '-date-granularity']]

    def period(x):
        a, b = day(x, 'start'), day(x, 'end')
        return a if a == b else f'{a}から{b}まで' if b else f'{a}から（続いている）'

    for i in sorted(cas):
        x = cas[i]
        items.append(item(i, x, CASE_TYPE[x['type']][0], [
            ['種類', CASE_TYPE[x['type']][1]], ['時期', period(x)],
            ['技術（公式の手順の番号順）', [
                {'t': f"{n}. {full(r['target'])}（{ja[r['tactic']]['name']}）", 'h': '#' + r['target']}
                for n, r in enumerate(steps_of[i], 1)]]], 'studies'))
    need(len(items) == sum(COUNTS.values()), '項目の数')
    ids = {x['id'] for x in items}
    for x in items:
        for _, v in x['facts']:
            for r in v if isinstance(v, list) else []:
                need(r['h'][0] != '#' or r['h'][1:] in ids, f"{x['id']} のリンク {r['h']}")

    groups = ([{'id': 'tactic', 'name': '戦術'}] + [{'id': i, 'name': ja[i]['name']} for i in order]
              + [{'id': 'mitigation', 'name': '緩和策'}]
              + [{'id': g, 'name': '事例：' + n} for g, n in CASE_TYPE.values()])
    meta = {'version': VERSION, 'format': raw['format-version'], 'modified': str(raw['collection']['modified-date']),
            'checked': '2026-12-31', 'source': 'https://raw.githubusercontent.com/mitre-atlas/atlas-data/main/dist/v6/ATLAS-2026.12.yaml'}

    # 断面図の一覧。JS が動かないときは、そのまま6つの節として読める
    parts = []
    for pid, name, what, atk, dfn in PARTS:
        shown = [m for m, _ in dfn]
        rows = {t: [m for m in shown if m in mits_of[t]] for t, _ in atk}
        for t, ms in rows.items():
            need(ms, f'{name}: {t} に効く緩和策が図にない')
        for m in shown:
            need(any(m in ms for ms in rows.values()), f'{name}: {m} がどの技術にも対応しない')
        li = []
        for t, ex in atk:
            by = '、'.join(ja[m]['name'] for m in rows[t])
            li.append(f'<li data-id="{t}" data-to="{" ".join(rows[t])}"><button type="button"><b>{esc(full(t))}</b><span>{esc(ex)}</span></button>'
                      f'<p class="by">効く緩和策：{esc(by)}</p><a href="#{t}">{t} の説明</a></li>')
        ld = []
        for m, ex in dfn:
            to = [t for t in rows if m in rows[t]]
            by = '、'.join(full(t) for t in to)
            ld.append(f'<li data-id="{m}" data-to="{" ".join(to)}"><button type="button"><b>{esc(ja[m]["name"])}</b><span>{esc(ex)}</span></button>'
                      f'<p class="by">効く相手：{esc(by)}</p><a href="#{m}">{m} の説明</a></li>')
        parts.append(f'<section class="part" id="part-{pid}" aria-labelledby="ph-{pid}">\n'
                     f'<div class="say"><h3 id="ph-{pid}">{esc(name)}</h3><p>{esc(what)}</p></div>\n'
                     f'<div class="atk"><h4>狙う技術<small class="js">押すと絞り込めます</small></h4><ul>\n' + '\n'.join(li) + '\n</ul></div>\n'
                     f'<div class="dfn"><h4>効く緩和策<small class="js">押すと絞り込めます</small></h4><ul>\n' + '\n'.join(ld) + '\n</ul></div>\n</section>')

    cases = []
    for n, (cid, room, title, steps) in enumerate(CASES):
        off = {r['step-id']: r for r in steps_of[cid]}
        need([s for s, _, _ in steps] == sorted(off), f'{cid} の手順が公式と合わない')
        li = []
        for s, where, text in steps:
            r = off[s]
            rect = MINI.get(where)
            lit = ('<rect class="lit" x="%d" y="%d" width="%d" height="%d"/>' % rect if rect
                   else '<circle class="lit" cx="4" cy="11" r="3.5"/>')
            li.append(f'<li><svg class="mini" viewBox="0 0 64 48" aria-hidden="true"><use href="#mini"/>{lit}</svg>'
                      f'<div class="who"><span>{esc(ja[r["tactic"]]["name"])}</span><small>{ROOM_NAME[where]}</small></div>'
                      f'<div class="did"><p>{esc(text)}</p><a href="#{r["target"]}">{r["target"]} {esc(full(r["target"]))}</a></div></li>')
        x = cas[cid]
        cases.append(f'<details name="case"{" open" if not n else ""}><summary><b>{esc(title)}</b>'
                     f'<span>{CASE_TYPE[x["type"]][1]}、{period(x)}。{len(steps)}手</span></summary>\n'
                     f'<ol>\n' + '\n'.join(li) + f'\n</ol>\n<p class="more"><a href="#{cid}">{cid} {esc(ja[cid]["name"])}の説明</a></p></details>')

    page = root / 'atlas.html'
    text = page.read_text('utf-8')
    for key, body in (('parts', parts), ('cases', cases)):
        pat = re.compile(rf'(<!-- build:{key} -->\n).*?(<!-- /build:{key} -->)', re.S)
        need(len(pat.findall(text)) == 1, f'atlas.html に build:{key} の目印がない')
        text = pat.sub(lambda m: m[1] + '\n'.join(body) + '\n' + m[2], text)

    out = json.dumps({'meta': meta, 'groups': groups, 'items': items}, ensure_ascii=False, separators=(',', ':'))
    (root / 'data/atlas.json').write_text(out, 'utf-8', newline='\n')
    page.write_text(text, 'utf-8', newline='\n')
    none = sum(1 for t in tec if not mits_of[t])
    print(f'一致: 戦術{len(tac)} 技術{len(tec)}（親141・サブ99） 緩和策{len(mit)} 事例{len(cas)} 計{len(items)}')
    print(f"対応: 技術と戦術{len(rel['achieves'])} 緩和{len(rel['mitigates'])} 事例の手順{len(rel['employs'])} "
          f"ATT&CK 戦術{sum('attack-reference' in x for x in tac.values())} 技術{sum('attack-reference' in x for x in tec.values())} "
          f"緩和策{sum('attack-reference' in x for x in mit.values())}")
    subOnly = sum(1 for t in tec if not mits_of[t] and t in parent and mits_of[parent[t]])
    print(f'緩和策のない技術 {none}（うち親に緩和策があるサブ技術 {subOnly}）／事例の種類 {dict(collections.Counter(x["type"] for x in cas.values()))}／{len(out.encode())//1024}KB')


main()
