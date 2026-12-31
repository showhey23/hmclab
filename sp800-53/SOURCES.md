# SP 800-53 教材の出典とデータの作り方

確認日は、すべて 2026-12-31。事実の根拠には、発行元の文書とデータだけを使う。

## 1. 統制データ（controls.json）

`scripts/build-controls.py` が、次の公式データから作る。日本語名と要点は `scripts/ja-*.txt` にある自作の要約で、NIST の公式の翻訳ではない。

| データ | 使ったところ | URL |
|---|---|---|
| NIST OSCAL の SP 800-53 Rev. 5 カタログ（Release 5.2.0）とベースライン4種 | 番号、英語名、要求文、廃止、ベースライン | https://github.com/usnistgov/oscal-content/tree/main/nist.gov/SP800-53/rev5 |
| CSF 2.0 と SP 800-53 の対応表 | CSF の欄 | https://csrc.nist.gov/projects/olir |
| ISO/IEC 27001:2022 との対応表（対象は Rev. 5.1.1） | ISO の欄 | https://csrc.nist.gov/projects/olir/informative-reference-catalog/details?referenceId=155 |

`scripts/verify-controls.py` は、CPRT（NIST の別の公式データ）の SP 800-53 Release 5.2.0 と比べる。
https://csrc.nist.gov/projects/cprt/catalog

## 2. OSCAL の本文を直した統制

OSCAL の本文と、CPRT や NIST の変更の要約が食い違う統制は、後者に合わせた。直す内容は `build-controls.py` の `OVERRIDES` にある。

| 統制 | 直した内容 | 根拠 |
|---|---|---|
| SI-7(12) | 対象を「user-installed software」から「software」に直した | CPRT、5.2.0 の変更の要約 |
| SA-24 | 「Implement」を「Implement and review」に直した | 同上 |
| SI-2(7) | 「underlying causes」の前に「the」を補った | 同上 |
| AU-2 | c の角かっこの位置を直した | SP 800-53 Rev. 5 本文の AU-2 |
| SC-30(3) | 余分な角かっこを除き、「at random time intervals」に直した | CPRT |

## 3. 主な文書

| 文書 | 確認したこと | URL |
|---|---|---|
| SP 800-53 Rev. 5（Release 5.2.0） | 構成、統制の数、ファミリー | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final |
| Release 5.2.0 の変更の要約 | 新設と変更の一覧、日付 | https://csrc.nist.gov/files/projects/Risk-Management/800-53%20Comment%20Site/SP800-53-r5.2.0-changes.pdf |
| SP 800-53B | ベースライン、調整、オーバーレイ | https://csrc.nist.gov/pubs/sp/800/53/b/upd1/final |
| SP 800-53A Rev. 5 | 評価の方法と判定 | https://csrc.nist.gov/pubs/sp/800/53/a/r5/final |
| 44 USC 3554 | 連邦機関の責任の範囲 | https://www.law.cornell.edu/uscode/text/44/3554 |
| 32 CFR Part 170 | CMMC の各レベルの要求の元 | https://www.ecfr.gov/current/title-32/part-170 |
| FedRAMP の統制の一覧 | Rev. 5 の統制の数 | https://www.fedramp.gov/2026/reference/controls/ |

ほかの出典は、`index.html` の「出典」の節にある。

## 4. 見直すとき

NIST が新しい Release を出したら、`build-controls.py` を `--fetch` 付きで実行し、続けて `verify-controls.py` を実行する。
`OVERRIDES` の対象の文が公式データで直っていると、`build-controls.py` は止まるか、何も置き換えない。止まったら、その行を消す。
