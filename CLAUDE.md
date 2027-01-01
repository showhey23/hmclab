# CLAUDE.md — hmclab

`slab-workshop` の教材を、HMC の配色に合わせた新しいサイトへ移したもの（2026-12-31 に分岐）。旧サイト `slab` とは独立している。

## デザイン

- 色は `assets/base.css` のトークンを使う。ink `#1f1e1d` の地、cream `#faf9f5` の文字、アクセントは clay。
- `mitre/css/*.css` と `cloud-security/index.html` は独自の `:root` を持つ。色を変えるときは一緒に直す。
- 読み込み順は `base.css` → 各ページの CSS → `responsive.css` → `theme.css`。見出しの書体など全体の仕上げは `theme.css`。
- 色の意味：`--clay` 強調、`--ok` 正解・防御・試験の一次情報、`--ng` 不正解・攻撃・警告、`--sand` 二次情報・注意。出典バッジの `pe`・`pd`・`s2` は必ず別の色にする。
- 画面に HMC のロゴも「hmclab」の文字も出さない。サイトの表示名は「セキュリティとマネジメントの学習ノート」だけにする（hmclab はリポジトリ名と URL のみ）。

## 教材のルール

- `ccaf/` の事実には出典 ID を付け、`ccaf/SOURCES.md` に登録する。試験の正解は試験ガイドが決める。二次情報を事実の根拠にしない。
- 本試験の設問は載せない。
- リンクはすべて相対パスにする。
- CISSP は載せない。
- AAISM は現行の試験要綱（2027-05-17 まで有効）に対応している。ISACA が新しい要綱を公開したら `aaism/` を見直す。教科書の節の id（`d1-1a`〜`d3-3e`）はクイズの解説から参照しているので、変えるときは `aaism/js/quiz.js` も直す。
- MITRE は ATT&CK Enterprise v20.2。版を上げる手順は `mitre/ARCHITECTURE.md` と `mitre/scripts/`。
- MITRE の5教材（ATLAS、D3FEND、CWE・CAPEC、ICS・Mobile、EMB3D）の訳文は `mitre/scripts/ja/` を直し、`mitre/scripts/build-*.py` で作り直す。`mitre/data/` を直接書き換えない。訳語は `mitre/ARCHITECTURE.md` の表に合わせ、版と利用条件は `mitre/SOURCES.md` に書く。
- SP 800-53 の `controls.json` は `sp800-53/scripts/build-controls.py` で NIST の公式データから作る。手で編集しない。
- Agentic SecOps は「組織・アーキテクチャ・プロセス」の3部構成。公的な文書の内容と、教材独自の案を印で区別する。
- `cloud-security/index.html` は PC 幅（901px 以上）で全体を `zoom:.8` にしている。
- `architecture/` は、図・決めたこと・考察・原文の要旨と解釈・ほかの選択肢・残るリスクを必ず並べて見せる。書き方の規則は `architecture/README.md`、出典は `architecture/SOURCES.md`。データを変えたら `scripts/icons.py`、`scripts/sources.js`、`scripts/check.py` の順に動かす（`check.py` は1ページずつ。同時に動かすと時間切れになる）。
- 特定の企業名は書かない。事業は一般名（金融、宇宙など）で書く。
- 一次資料の原本は `tool-source-lake` に登録し、使う文書IDを `private/input/sources/sources.csv` に書く。原本も一覧も公開しない。
