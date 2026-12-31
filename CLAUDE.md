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
- CISSP と SP 800-53 は載せない。AAISM は最新シラバスで作り直すまで準備中のページだけを置く。
