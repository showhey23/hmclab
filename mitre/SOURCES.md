# 出典の台帳（MITRE の6教材）

確認日は、書いてあるもののほかは 2026-12-31。説明文は、公式の英語を AI が日本語に訳した、または要約したもの。公式の翻訳ではない。

| 教材 | 版と公開日 | 公式データ | 件数 |
|---|---|---|---|
| ATT&CK Enterprise | v20.2（2026-12-23） | https://github.com/mitre-attack/attack-stix-data | 戦術15、技術706、緩和策44 |
| ATLAS | 2026.12（2026-12-23） | https://github.com/mitre-atlas/atlas-data （dist/v6/ATLAS-2026.12.yaml） | 戦術17、技術240、緩和策44、事例85 |
| D3FEND | 1.7.0（2026-12-21） | https://d3fend.mitre.org/api/matrix.json 、https://d3fend.mitre.org/ontologies/d3fend.json | 技術272 |
| CWE | 5.1（2026-12-16） | https://cwe.mitre.org/data/xml/cwec_latest.xml.zip | 957件のうち、選んだ97件 |
| CAPEC | 3.9（2023-01-24） | https://capec.mitre.org/data/xml/capec_latest.xml | 559件のうち、選んだ110件 |
| CWE Top 25 | 2026年版 | https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html | 25件 |
| ATT&CK for ICS / Mobile | v20.2（2026-12-23） | https://github.com/mitre-attack/attack-stix-data | ICS 187件、Mobile 150件 |
| EMB3D | 2.1（2026-12-07） | https://github.com/mitre/emb3d | 脅威81、対策89、特性59 |

## 教材どうしの対応

| 対応 | 根拠 |
|---|---|
| ATT&CK の技術 → D3FEND | https://d3fend.mitre.org/api/offensive-technique/attack/&lt;ID&gt;.json 。706件をすべて取得。対応があるのは445技術、5,359組 |
| CWE → CAPEC → ATT&CK | CAPEC 3.9 の Related_Weaknesses と Taxonomy_Mappings。v20.2 にない技術への対応7件は載せていない |
| ATLAS → ATT&CK | ATLAS の YAML の ATT&CK-reference |
| EMB3D → CWE | EMB3D の STIX |
| EMB3D → EU サイバーレジリエンス法 | https://emb3d.mitre.org/cra/ 。適合の判定ではない |

## 利用条件

| 対象 | 条件 | 場所 |
|---|---|---|
| ATT&CK | 著作権表示と許諾文を載せる | https://attack.mitre.org/resources/legal-and-branding/terms-of-use/ |
| ATLAS | Apache License 2.0 | https://github.com/mitre-atlas/atlas-data |
| D3FEND | 著作権表示と許諾文を載せる | https://d3fend.mitre.org/tou/ |
| CWE・CAPEC | 著作権表示を載せる | https://cwe.mitre.org/about/termsofuse.html 、https://capec.mitre.org/about/termsofuse.html |
| EMB3D | 著作権表示と許諾文を載せ、**利用を MITRE（EMB3D@mitre.org）へ知らせる**。許可の範囲は「社内業務または商用の利用」。ほかの使い方は techtransfer@mitre.org へ問い合わせる。利用の連絡は 2026-12-31 までにメールで済ませた | https://emb3d.mitre.org/subtabs/terms-of-use.html |

## 公式データの側で気づいた点

- D3FEND は、手口の側と守りの側で対応の数え方が違う。教材は手口の側の対応を使う。
- D3FEND の「パスワードのローテーション」は、NIST SP 800-63B が定期の変更を勧めると書く。現行の SP 800-63B-4 は、定期の変更を求めないと定める。教材に注を付けた。
- EMB3D の TID-110、TID-212、TID-213、TID-327、PID-123 には、番号や表記の誤りと見られる所がある。教材はリンク先の番号などに合わせた。
- CAPEC は 2023年1月から更新がない。ATT&CK への対応は、その時点の版に対するもの。
