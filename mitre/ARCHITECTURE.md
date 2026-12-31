  # mitre/ 構成と保守ガイド（ATT&CK Enterprise v20.2 ビューア）

本番（GitHub Pages・HTTP配信）向けに、**データ／コード／スタイルを分離**した構成。
旧版は HTML にデータ(8MB)を埋め込み、`viewer.html` で3重（25MB）に重複していた。現構成は共有データを `fetch()` で1回だけ取得し、ブラウザにキャッシュさせる。

## ファイル構成

```
mitre/
├─ index.html              ポータル
├─ viewer.html             統合ビューア。3ページを iframe src= で表示（約3KB）
├─ map.html                A 全体マップ(2D)
├─ topology-3d.html        B 攻撃ストーリー（2.5D俯瞰）= 主表示
├─ topology-3d-free.html   B-副次 3D自由視点（Three.js r128・WebGL）
├─ scenes.html             C 全テクニック アーキ攻撃モデル図
├─ css/
│  ├─ index.css            ポータル用
│  ├─ map.css / scenes.css / viewer.css
│  ├─ story.css            攻撃ストーリー(2.5D)用
│  ├─ richtext.css         richtext.js の出力の見た目
│  └─ topology.css         3D自由視点(副次)用
├─ js/
│  ├─ richtext.js               文章表示（リンク・コード・引用）と集計の共通部品。4画面が使う
│  ├─ xlink.js                  画面間の移動
│  ├─ attack_app.js              2Dロジック
│  ├─ attack_story_app.js        攻撃ストーリー2.5D（レイヤー/攻撃パス/防御ゲート/フェーズ/最短路）
│  ├─ attack3d_app.js            3D自由視点(副次)ロジック
│  └─ attack_scene_full_app.js   全テクニックの図のロジック
├─ scripts/
│  └─ verify-data.py       データと公式 STIX の照合
└─ data/
   └─ attack_v20_data.json  正規化データ（唯一の真実・全ページ共有）
```

## 攻撃ストーリービュー（topology-3d.html）

「外部圏→境界→エンドポイント→内部NW→認証基盤(AD/DC/IdP)→クラウンジュエル」の6レイヤーを2.5D俯瞰で固定表示。
15戦術ピンを各レイヤー上に配置し、赤い攻撃パス（侵害済み/現在地/未到達で色・透明度を変化）で接続。
レイヤー間のゲートは、次の層の技術のうち公式の緩和策があるものの割合を示す。防御の強さではないため、色で良し悪しを付けない。右ペインは選択戦術の「何が起きているか／攻撃者の狙い／見えるログ・テレメトリ／対応する緩和策」。
下部タイムラインは6フェーズ（準備/侵入/端末支配/ID侵害/内部探索・横展開/目的達成）でグルーピング。
「クラウンジュエルへの最短路」で攻撃経路の一例と、緩和策の対応づけが最も少ない層を提示。3D自由視点・階層ツリー・技術詳細は副次（上部ボタン／右ペイン折りたたみ）。

## 3ビューの独立＋相互連関（xlink）

`map.html`／`scenes.html`／`topology-3d.html` は**それぞれ単体で動作する独立ページ**。共有の `js/xlink.js`＋`css/xlink.css` が相互連関を担う。

- **ビュー切替バー**：各ページ上部の `.xswitch`（全体マップ／攻撃モデル図／攻撃ストーリー＋ポータル）。`js/xlink.js` が描画。
- **文脈付きディープリンク**：
  - マップの技術カード → 「🖼 攻撃モデル図」「🛰 ストーリー」
  - モデル図カード → 「🗺 マップで詳細」「🛰 ストーリー」
  - ストーリー右ペイン → 「🗺 マップ」「🖼 モデル図」、技術行クリックで該当モデル図へ
- **動作の二系統**：単体表示時は `location`（`#<ID>` でジャンプ）、統合ビューア内では `postMessage`（`goView{view,id}` / `gotoId`）で**タブ切替＋対象へジャンプ**。各ページは `window.__gotoId(id)` を実装し、`XLINK.ready()` で初期ハッシュ/保留ジャンプを適用。
- 後方互換：3D自由視点(`topology-3d-free.html`)→モデル図の `goModel` も従来どおり動作。

## 読み込みフロー

各ページは `<script>` ブートストラップで `data/attack_v20_data.json` を `fetch`し、`window.__ATTACK_DATA__` に格納してから対応する `js/*.js` を動的読込。失敗時は `#dataerr` オーバーレイで案内。
`viewer.html` は3ページを iframe `src=` で遅延ロードし、同一オリジンの `postMessage`（`goModel`／`scrollTo`）で「3D→攻撃モデル図」へ横断ジャンプ。

## 攻撃モデル図の描画方式（scenes.html）

`attack_scene_full_app.js` はテクニックカードを3段階の優先順位で描画する。

```
1. BESPOKE[id]   … 手動で差し込んだ完全なHTMLブロック（最優先）
2. CURATED[id]   … 精緻な静的SVGシーン（scene2() で生成）
3. autoScene()   … 戦術別汎用レイアウト（フォールバック）
```

### インタラクティブ図解（lateral-movement テンプレート）

横展開系テクニック（T1021・T1021.002・T1550.002・T1570）は `BESPOKE` に
インタラクティブHTMLを注入している。静的なSVGとの最大の違いは以下。

| 機能 | 静的SVG（CURATED） | インタラクティブ（BESPOKE） |
|---|---|---|
| ノード構成 | 2〜4ノード | ホスト/プロセス/認証素材/ネットワーク/検知の多層 |
| アニメーション | ダッシュ流 | ステップ毎に dim/active を切替 |
| レイヤー制御 | なし | 攻撃フロー/プロセス/認証素材/ネットワーク/検知を個別ON/OFF |
| ステップ再生 | なし | 7ステップを2.2秒間隔で自動再生（▶/⏮/⏭/⟲） |
| 詳細パネル | note 1行 | 各ステップの説明文＋検知EVT番号＋緩和策ID |

**実装の場所**：`attack_scene_full_app.js` 末尾の IIFE ブロック（`LATERAL_DATA` → `buildLateralHTML()` → `BESPOKE` 注入 → `MutationObserver`）。

**新テクニックを追加する手順**：
1. `LATERAL_DATA` に `modelType:'lateral-movement'` のエントリを追加（nodes / edges / steps / lay を定義）
2. 末尾の `['T1021', ...]` 配列にIDを追加するだけで自動的に `BESPOKE` へ注入される

### modelType 分類（今後の拡張方針）

| modelType | 対象テクニック例 | 実装状態 |
|---|---|---|
| `lateral-movement` | T1021系・T1550系・T1570 | ✅ 実装済み |
| `credential-material` | T1003・T1558・T1539 | 未実装（CURATED で対応中） |
| `process-memory` | T1055・T1134・T1574 | 未実装 |
| `persistence-autostart` | T1053・T1543・T1547 | 未実装 |
| `stealth` | T1070・T1036 | 未実装 |
| `discovery-enumeration` | T1018・T1087・T1069 | 未実装 |
| `collection-exfiltration` | T1005・T1041・T1048 | 未実装 |
| `cloud-identity` | T1078・T1136・T1530 | 未実装 |

## データの内容（v20.2）

- 出典は公式の STIX（`enterprise-attack-20.2.json`、https://github.com/mitre-attack/attack-stix-data 、2026-12-31 取得）。
- 15戦術、706技術（テクニック227・サブテクニック479）、緩和策44、技術と緩和策の対応1,477件。
- `meta` に `version` `released` `checked` `source` を持つ。JS が作る画面の版と件数は、`meta` と配列から求める。HTML に直接書いた版は、更新時に手で直す（`index.html` は件数も）。
- `tactics` の並びは公式マトリクスの順（13 = コマンド＆コントロール、14 = 持ち出し）。`LAYER_OF` などの表はこの順を前提にしている。
- 複数の戦術に属する技術は、戦術ごとに同じ内容で入っている。`mitigations[].techs` も戦術ごとに1件ずつある。数えるときは技術 ID でまとめる。
- `d3` は1件に複数の D3FEND 技術が「; 」区切りで入る。`RT.d3list()` で分ける。
- 戦術名は TA0005 =「ステルス」、TA0112 =「防御機能の妨害」。前者は紛れ込みと隠蔽、後者は防御の仕組みへの直接の干渉で、公式の定義が分かれている。

### 緩和策がない技術

111技術には公式の緩和策がない。`mits` は空配列にし、画面では `RT.noMitigation()` の文（予防策は公式に示されていない。検知で補う）と公式ページへのリンクを出す。
空にしないで推測の対策を書き足さないこと。

### 緩和策の対応づけ率

「公式の緩和策が1つ以上ある技術の数 ÷ 技術の数」。防御の強さや実装の進み具合ではない。`RT.mapping()` だけで計算する。
偵察とリソース開発は M1056「侵害前の対策」だけに対応する技術が多く、100% でも予防しやすいわけではない。画面にもこの説明を出している。

### 次の版に上げるとき

1. 新旧の STIX を比べ、追加・変更・廃止（`revoked-by`）を確かめる。
2. データを作り、ID・戦術・親子・プラットフォーム・URL・緩和策の関係が STIX と一致することを `scripts/verify-data.py` で検査する。説明文のリンク先と引用も英語と比べる。
3. ファイル名を変えて置き、4つの HTML の `fetch` 先と版の表記を直す。旧ファイルを消す。
4. 追加された技術の図を `CURATED` に書く。`index.html` の「v20 で変わったこと」を書き換える。

## ATT&CK 以外の5教材

| ページ | データ | 訳文 | 作り直すスクリプト |
|---|---|---|---|
| `atlas.html` | `data/atlas.json` | `scripts/ja/atlas.json` | `scripts/build-atlas.py` |
| `d3fend.html` | `data/d3fend.json` | `scripts/ja/d3fend.json` | `scripts/build-d3fend.py` |
| `weakness.html` | `data/weakness.json` | `scripts/ja/weakness.json` | `scripts/build-weakness.py` |
| `ics-mobile.html` | `data/ics-mobile.json` | `scripts/ja/ics-mobile.json` | `scripts/build-ics-mobile.py` |
| `emb3d.html` | `data/emb3d.json` | `scripts/ja/emb3d.json` | `scripts/build-emb3d.py` |

- 訳文は `scripts/ja/*.json` だけを直し、スクリプトで `data/` を作り直す。`data/` を直接直さない。件数や対応が公式と合わないときは、スクリプトが止まる。
- タブ、一覧、明るい地（`.on-paper` 生成り、`.on-stone` 石色）は `css/family.css`、一覧の動きは `js/explorer.js` にある。`atlas.html#AML.T0051` のように、番号で項目を直接開ける。
- 見せ方は教材ごとに変える。ATLAS は機械の断面、D3FEND は点灯盤、CWE・CAPEC は机の上の紙、ICS は地上から現場へ下りる断面、EMB3D は組立図と部品表。
- `attack_v20_data.json` の `d3` は、`scripts/sync-d3fend.py` で D3FEND の公式の対応に合わせる。
- 出典、版、利用条件は `SOURCES.md` に書く。

## 6教材でそろえる訳語

| 英語 | そろえる訳 | 使わない訳 |
|---|---|---|
| user | ユーザー | 利用者（「利用者」は一般の人を指す説明文だけ） |
| resource | リソース | 資源 |
| browser | ブラウザ | ブラウザー |
| behavior | 振る舞い | 挙動、ビヘイビア |
| interface | インターフェイス | インターフェース |
| default | 既定 | デフォルト |
| credential | 資格情報 | 認証情報 |
| malicious | 悪意のある（攻撃者が作ったもの） | 「不正な」は unauthorized / rogue に使う |
| unauthorized | 無許可の、許可されていない | |
| detect | 検知（攻撃や異常に気づく） | 「検出」は、欠陥や値を見つける機能の名前だけ |
| exfiltration | 持ち出し | 流出（結果として漏れたときは「漏えい」） |
| vulnerability / weakness | 脆弱性（製品にある個々の穴）／弱点（CWE の型） | 混ぜない |
| technique / sub-technique | 技術／サブ技術 | テクニック |
| lateral movement | 横展開 | ラテラルムーブメント |
| persistence | 永続化 | 居座り（説明の言いかえだけ） |
| steganography | ステガノグラフィー | ステガノグラフィ |
| hard-coded credentials | ハードコードされた資格情報 | 埋め込まれた資格情報 |
| encrypt network traffic | ネットワークトラフィックの暗号化 | ネットワーク通信の暗号化 |
| pointer authentication | ポインター認証 | |
| poisoning | ポイズニング（技術名）／汚染（説明文） | |
| role / device / smartphone | ロール／デバイス（端末・機器は、説明で具体を指すとき）／スマートフォン | |

- 同じ英語名には、教材が違っても同じ日本語名を付ける。違う意味のときだけ分け、理由を残す。
- 説明は原文にある内容だけで書く。原文にない理由・例・助言を足さない。要約で省いてよいのは、例の細部と引用だけ。条件（〜の場合、〜できることがある）と否定は省かない。

## 改修の入口（どこを直すか）

- データ更新（テクニック追加・記述変更）→ `data/attack_v20_data.json` を差し替える。手順は「次の版に上げるとき」。
- 図のレイアウト／注記ロジック → `js/attack_scene_full_app.js`（戦術別レイアウト・note生成）。
- インタラクティブ図解のステップ・ノード・検知情報 → 同ファイル末尾の `LATERAL_DATA[id]` を編集。
- インタラクティブ図解のスタイル → `css/scenes.css` 末尾の `.lm-*` セレクタ群。
- 2Dの構成・文言 → `js/attack_app.js`。3Dゾーン・ナレーション → `js/attack3d_app.js`。
- 配色・タイポ（Deep Aurora）→ 各 `css/*.css` の `:root` ／ 該当セレクタ。

## 注意

- `file://` 直開きでは `fetch` がCORSで失敗する。**HTTP配信（GitHub Pages 等）で利用**すること（リポジトリ直下に `.nojekyll` あり）。
- `data/attack_v20_data.json` は約8.7MB（日本語のためgzipで大幅圧縮される）。GitHub Pages は自動gzipに対応。
- 完全自己完結のオフライン単体版（データ埋め込みHTML）は別途 `MITRE ATT&CK - D3FEND` 作業フォルダに保管。

> 出典：MITRE ATT&CK（attack.mitre.org・v20.2）／ MITRE D3FEND。ATT&CK® は The MITRE Corporation の商標。

## 訳文の決まり（データを作り直すときも守る）

- 技術と緩和策の説明は、英語の原文を AI が訳したもの。リンク・引用・コードは原文のまま残す。
- credential は「資格情報」、behavior は「振る舞い」、role は「ロール」、Web・Cookie は英字で書く。技術名は「〜の取得」のように名詞で終える。
- 本文中のリンクの表示名は、リンク先の技術名と同じにする。
- 緩和策 M1018・M1024・M1027・M1038 の説明の末尾に「教材の注」がある。原文のとおりに実行すると誤りになる点を、NIST と製品の公式文書で確かめて足したもの。版を上げるときに消さない。
