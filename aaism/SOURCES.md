# AAISM 教材の出典と対応表

確認日は、すべて 2026-12-31。対象は、2027-05-17 までの受験者が使う現行の試験要綱。
事実を書く前に、ここへ出典を登録する。二次情報は、事実の根拠に使わない。

## 1. 要綱の小項目と教科書の節

記号（1A〜3E）と Task 番号は、受験者ガイド Version 1.26 の付録にある公式の番号。Web 版の要綱には番号がなく、並び順は同じ。
小項目と Task の結び付けは公式に示されていないため、この教材の判断による。

| 小項目 | 公式の英語名 | 日本語訳（この教材） | 節の id | 関連する Task |
|---|---|---|---|---|
| 1A | Stakeholder Considerations, Industry Frameworks, and Regulatory Requirements | 利害関係者、業界の枠組み、規制要件 | `textbook.html#d1-1a` | 1, 3, 8 |
| 1B | AI-Related Strategies, Policies, and Procedures | AIに関する戦略・方針・手順 | `textbook.html#d1-1b` | 1, 2, 3, 21 |
| 1C | AI Asset and Data Life Cycle Management | AI資産とデータのライフサイクル管理 | `textbook.html#d1-1c` | 13, 14 |
| 1D | AI Security Program Development and Management | AIセキュリティプログラムの構築と管理 | `textbook.html#d1-1d` | 1, 18, 19, 21 |
| 1E | Business Continuity and Incident Response | 事業継続とインシデント対応 | `textbook.html#d1-1e` | 15, 16, 17 |
| 2A | AI Risk Assessment, Thresholds, and Treatment | AIリスクの評価・しきい値・対応 | `textbook.html#d2-2a` | 4, 6, 8 |
| 2B | AI Threat and Vulnerability Management | AIの脅威と脆弱性の管理 | `textbook.html#d2-2b` | 5, 6, 7 |
| 2C | AI Vendor and Supply Chain Management | AIベンダーとサプライチェーンの管理 | `textbook.html#d2-2c` | 6, 9 |
| 3A | AI Security Architecture and Design | AIセキュリティのアーキテクチャと設計 | `textbook.html#d3-3a` | 10, 11 |
| 3B | AI Life Cycle (e.g., Model Selection, Training, and Validation) | AIのライフサイクル（モデルの選定・学習・検証など） | `textbook.html#d3-3b` | 7, 14, 22 |
| 3C | Data Management Controls | データ管理の統制 | `textbook.html#d3-3c` | 12, 13, 14 |
| 3D | Privacy, Ethical, Trust and Safety Controls | プライバシー・倫理・信頼・安全の統制 | `textbook.html#d3-3d` | 3, 8, 20 |
| 3E | Security Controls and Monitoring | セキュリティ統制と監視 | `textbook.html#d3-3e` | 12, 18, 19, 20 |

配点は、ドメイン1が31%、ドメイン2が31%、ドメイン3が38%。
ドメイン2の名前は、Web 版が AI Risk Management、受験者ガイドの付録が AI Risk and Opportunity Management。

## 2. 改訂前の教科書との差（2026-12-31 の全面改訂）

| 小項目 | 改訂前 | 今回の対応 |
|---|---|---|
| 1A | 規制の時期と名称が古い。ISO/IEC 23894 の説明が誤り | EU の改正、日本、米国の現状に差し替え。標準の役割を正した |
| 1B | 役割と用途の分類が、確かめられる手順になっていなかった | 役割表・用途の分類・場面問題を加えた。旧版の憲章の10項目と運営委員会の説明は、短くして残した |
| 1C | AI資産の台帳と分類がほぼない（Task 13） | 新しく書いた |
| 1D | プログラムの構築、指標、ツール、教育が薄い（Task 18・19・21） | 新しく書いた |
| 1E | 事業継続と報告義務が薄い（Task 15・17） | 復旧の目標、代替、証拠、報告の期限を書いた |
| 2A | しきい値と行動、再評価の契機、影響評価が薄い（Task 6・8） | 新しく書いた |
| 2B | 旧版の脅威一覧。脆弱性管理が薄い（Task 7） | OWASP LLM 2026、エージェント版、NIST の分類に差し替えた |
| 2C | AIの部品表と契約の条項が薄い | SBOM for AI、契約、責任の分け方、監視を書いた |
| 3A | 全社アーキテクチャ、RAG、エージェントが薄い（Task 11） | 新しく書いた |
| 3B〜3D | 内容はあるが、出典と区別があいまい | 小項目の順に組み直し、出典を付けた |
| 3E | AIのツールの評価と、統制の見直しが薄い（Task 12・19） | 新しく書いた |
| 要綱にない所 | AIの処理の種類、ニューラルネットの細目、汎用AIなど | 基礎用語の節に縮めた。NIST AI RMF は「参考の章」とし、試験のドメインと区別した |

## 3. 出典台帳

| キー | 分類 | 文書 | 確認したこと・補足 | 使った節 |
|---|---|---|---|---|
| ECO | 試験（ISACA） | [ISACA「AAISM Exam Content Outline」](https://www.isaca.org/credentialing/aaism/aaism-exam-content-outline) | 小項目と Supporting Tasks の原文 | d0-exam, d0-map, d0-tasks, d1-1b, d1-1d |
| AAISM | 試験（ISACA） | [ISACA「AAISM」認定ページ](https://www.isaca.org/credentialing/aaism) | 配点、改訂の予告、受験料 | d0-exam |
| GUIDE | 試験（ISACA） | [ISACA「AAISM Exam Candidate Guide」Version 1.26（英語）](https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/aaism/aaism-exam-candidate-guide.pdf) | 記号 1A〜3E と Task 番号、採点、受験条件 | d0-exam, d0-map, d0-tasks |
| GUIDEJ | 試験（ISACA） | [ISACA「AAISM 受験者ガイド」日本語版](https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/aaism/aaism-exam-candidate-guide_jpn.pdf) | 小項目の日本語名 | d0-exam, d0-map |
| CERT | 試験（ISACA） | [ISACA「Get AAISM Certified」](https://www.isaca.org/credentialing/aaism/get-aaism-certified) | 認定の申請条件 | d0-exam |
| AIACT | 法令・政府の文書 | [EU AI法（規則 (EU) 2024/1689）](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202401689) | 条文 | d1-1a, d1-1e, d2-2a, d2-2c, d3-3b, d3-3c, d3-3d, d3-3e |
| OMNI | 法令・政府の文書 | [AI法の改正規則（規則 (EU) 2026/1744）](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744) | 適用日の延期などの改正 | d1-1a, d1-1d, d1-1e, d3-3d |
| ECAI | 法令・政府の文書 | [欧州委員会「AI Act」解説ページ](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | 4段階の整理 | d1-1a |
| GDPR | 法令・政府の文書 | [GDPR（規則 (EU) 2016/679）](https://eur-lex.europa.eu/eli/reg/2016/679/oj) | 第5条、第15〜22条、第33条、第35条 | d1-1e, d2-2a, d3-3c, d3-3d |
| JLAW | 法令・政府の文書 | [人工知能関連技術の研究開発及び活用の推進に関する法律（令和7年法律第53号）](https://laws.e-gov.go.jp/law/507AC0000000053) | 条文 | d1-1a |
| JCAO | 法令・政府の文書 | [内閣府「AI法」](https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html) | 公布・施行日、指針 | d1-1a |
| JPLAN | 法令・政府の文書 | [内閣府「人工知能基本計画」](https://www8.cao.go.jp/cstp/ai/ai_plan/ai_plan.html) | 2026年7月14日の改定 | d1-1a |
| JGL | 法令・政府の文書 | [総務省・経済産業省「AI事業者ガイドライン」第1.2版 概要](https://www.soumu.go.jp/main_content/001064299.pdf) | 主体の区分と共通の指針 | d1-1a, d3-3d |
| CO | 法令・政府の文書 | [コロラド州議会 SB26-189](https://leg.colorado.gov/bills/sb26-189) | SB 24-205 を廃止・再制定。署名済みの条文（2026-05-14）で、施行日と義務の要旨を照合（2026-12-31） | d1-1a |
| COX | 二次情報 | [Chambers「Artificial Intelligence 2026 – Colorado」](https://chambers.com/practice-guides/guides/artificial-intelligence-2026/usa-colorado/trends-and-developments) | xAI 対 Weiser の訴訟と執行の一時停止。状況の紹介だけに使い、二次情報と明示 | d1-1a |
| TX | 法令・政府の文書 | [テキサス州 HB 149](https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00149F.htm) | 成立した条文 | d1-1a |
| CPPA | 法令・政府の文書 | [カリフォルニア州プライバシー保護局 規則（リスク評価・監査・自動意思決定）](https://cppa.ca.gov/regulations/ccpa_updates.html) | 2026年1月1日発効。規則 § 7200 など | d1-1a |
| SB53 | 法令・政府の文書 | [カリフォルニア州知事室「SB 53 署名」発表](https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/) | 条文の本文は開けず、知事室の発表で確認 | d1-1a |
| EO14148 | 法令・政府の文書 | [米国 大統領令 14148（2025年1月20日）](https://www.federalregister.gov/documents/2025/01/28/2025-01901/initial-rescissions-of-harmful-executive-orders-and-actions) | 大統領令 14110 の取消し | d1-1a |
| EO14365 | 法令・政府の文書 | [米国 大統領令 14365（2025年12月11日）](https://www.federalregister.gov/executive-order/14365) | 州のAI法への対応 | d1-1a |
| EO14434 | 法令・政府の文書 | [米国 大統領令 14434（2026年9月29日）](https://www.federalregister.gov/documents/2026/10/02/2026-20321/inaugurating-the-era-of-super-intelligence) | 連邦機関の用語の変更 | d0-terms, d4-b11 |
| M2521 | 法令・政府の文書 | [米国 行政管理予算局 覚書 M-25-21](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf) | 第4節 高影響AIの最低限の実務 | d1-1a, d1-1b, d2-2a |
| RMF | NIST | [NIST AI 100-1「AI Risk Management Framework (AI RMF 1.0)」](https://doi.org/10.6028/NIST.AI.100-1) | 現行版 | d0-basics, d0-think, d1-1b, d1-1c, d1-1d, d1-1e, d2-2a, d2-2b, d2-2c, d3-3a, d3-3b, d3-3c, d3-3d, d3-3e, d4-b1, d4-b2, d4-b3, d4-b4, d4-b11 |
| SIRMF | NIST | [NIST SP 2400-101 ipd「SI RMF 2.0」初期公開草案](https://doi.org/10.6028/NIST.SP.2400-101.ipd) | 2026年12月9日公開、意見募集は2027年2月8日まで | d4-b11 |
| GENAI | NIST | [NIST AI 600-1「Generative AI Profile」](https://doi.org/10.6028/NIST.AI.600-1) | 12のリスク | d0-basics, d1-1b, d1-1c, d1-1e, d2-2a, d2-2c, d3-3b, d3-3d, d4-b8 |
| AML | NIST | [NIST AI 100-2e2025「Adversarial Machine Learning」](https://doi.org/10.6028/NIST.AI.100-2e2025) | 攻撃の分類と対策 | d0-basics, d2-2b, d3-3a, d3-3c |
| CYAI | NIST | [NIST IR 8596 初期準備草案「Cyber AI Profile」](https://csrc.nist.gov/pubs/ir/8596/iprd) | 2025年12月16日。確認日の時点で次の版は未公開 | d1-1d, d2-2b, d3-3e, d4-b8 |
| COSIS | NIST | [NIST「Control Overlays for SI Systems (COSIS)」](https://csrc.nist.gov/projects/cosais) | 旧称 COSAiS。IR 8605 の草案を2026年12月11日に公開 | d0-terms, d1-1d, d3-3a, d3-3e, d4-b8 |
| SP61 | NIST | [NIST SP 800-61 Rev. 3](https://doi.org/10.6028/NIST.SP.800-61r3) | 第2.1節、表1 | d1-1e |
| SP34 | NIST | [NIST SP 800-34 Rev. 1](https://doi.org/10.6028/NIST.SP.800-34r1) | 第3.2節 事業影響度分析 | d1-1e |
| SP218A | NIST | [NIST SP 800-218A](https://doi.org/10.6028/NIST.SP.800-218A) | AIモデル向けのセキュアな開発の実務 | d2-2b, d2-2c, d3-3b, d3-3c |
| I42001 | 国際標準・業界の枠組み | [ISO/IEC 42001:2023（IEC Webstore）](https://webstore.iec.ch/en/publication/90574) | 適用範囲の公開文 | d1-1a, d1-1b, d1-1d |
| I42005 | 国際標準・業界の枠組み | [ISO/IEC 42005:2025（IEC Webstore）](https://webstore.iec.ch/en/publication/107659) | 適用範囲の公開文 | d1-1a, d2-2a |
| I42006 | 国際標準・業界の枠組み | [ISO/IEC 42006:2025（IEC Webstore）](https://webstore.iec.ch/en/publication/108460) | 適用範囲の公開文 | d1-1a |
| I27090 | 国際標準・業界の枠組み | [ISO/IEC 27090:2026（IEC Webstore）](https://webstore.iec.ch/en/publication/117332) | 適用範囲の公開文 | d1-1a |
| I23894 | 国際標準・業界の枠組み | [NIST「AI RMF 1.0 と ISO/IEC FDIS 23894 の対応表」草案](https://www.nist.gov/system/files/documents/2023/01/26/crosswalk_AI_RMF_1_0_ISO_IEC_23894.pdf) | 題名「Guidance on risk management」と構成を確認。規格の本文は有料のため未確認 | d1-1a, d2-2a |
| IEEE | 国際標準・業界の枠組み | [IEEE 7000-2021](https://standards.ieee.org/ieee/7000/6781/) | 設計時に倫理的な懸念を扱う手順の標準 | d1-1a |
| OECD | 国際標準・業界の枠組み | [OECD「AI Principles」](https://oecd.ai/en/ai-principles) | 2019年採択、2024年5月更新 | d1-1a, d3-3d |
| AICM | 国際標準・業界の枠組み | [Cloud Security Alliance「AI Controls Matrix」](https://cloudsecurityalliance.org/artifacts/ai-controls-matrix) | 18領域の統制目標 | d1-1a, d2-2c, d3-3e |
| FAIR | 国際標準・業界の枠組み | [FAIR Institute「What is FAIR?」](https://www.fairinstitute.org/what-is-fair) | リスクを金額で表す手法 | d2-2a |
| LLM | 攻撃と脆弱性 | [OWASP「GenAI LLM Top 10 2026」](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) | 2026年8月3日公開 | d2-2b, d2-2c, d3-3a, d3-3e |
| ASI | 攻撃と脆弱性 | [OWASP「Top 10 for Agentic Applications for 2026」](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) | 2025年12月9日公開 | d2-2b, d2-2c, d3-3a, d3-3e |
| ATLAS | 攻撃と脆弱性 | [MITRE ATLAS データ v2026.12](https://github.com/mitre-atlas/atlas-data/releases) | 2026年12月23日公開 | d2-2b |
| SPLIT | 攻撃と脆弱性 | [Carlini ほか「Poisoning Web-Scale Training Datasets is Practical」](https://arxiv.org/abs/2302.10149) | 要旨。スプリットビュー汚染の説明 | d2-2b |
| GS | 攻撃と脆弱性 | [MIT News「Study finds gender and skin-type bias…」](https://news.mit.edu/2018/study-finds-gender-skin-type-bias-artificial-intelligence-systems-0212) | 顔分析ソフトの誤り率。大学の広報による研究の紹介 | d3-3d |
| SBOM | 供給網・インシデント・運用 | [G7サイバーセキュリティ作業部会「SBOM for AI – Minimum Elements」（CISA 掲載）](https://www.cisa.gov/resources-tools/resources/software-bill-materials-ai-minimum-elements) | 7つのまとまり | d1-1c, d2-2c |
| CDX | 供給網・インシデント・運用 | [OWASP CycloneDX「ML-BOM」](https://cyclonedx.org/capabilities/mlbom/) | 機械学習モデルの部品表 | d2-2c |
| NCSC | 供給網・インシデント・運用 | [英国NCSCほか「Guidelines for secure AI system development」](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) | 設計・開発・展開・運用の4領域 | d3-3a, d3-3b, d3-3e |
| AGENT | 供給網・インシデント・運用 | [CISA ほか「Careful Adoption of Agentic AI Services」（CISA 掲載ページ）](https://www.cisa.gov/resources-tools/resources/careful-adoption-agentic-ai-services) | 2026年12月11日改訂。本文のPDFは開けず、CISA の説明で確認 | d0-basics, d0-terms, d2-2c, d3-3a |
| AIDATA | 供給網・インシデント・運用 | [CISA ほか「AI Data Security」（CISA 掲載ページ）](https://www.cisa.gov/resources-tools/resources/ai-data-security-best-practices-securing-data-used-train-operate-ai-systems) | 2025年5月22日。本文のPDFは開けず、CISA の説明で確認 | d1-1c, d3-3c |
| IRS | 供給網・インシデント・運用 | [AIセーフティ・インスティテュート「AI-IRS Approach Book」（英語版）](https://aisi.go.jp/assets/pdf/ai-irs_v1.0_en.pdf) | 可観測性と制御性 | d1-1e |
| KP | 供給網・インシデント・運用 | [NIST・NSA・CISA「Key Practices for Incident Readiness and Response in SI Training and Evaluation」](https://www.nist.gov/news-events/news/2026/10/key-practices-incident-readiness-and-response-super-intelligence-training) | 2026年10月16日。10の任意の実務 | d1-1e, d3-3e |
| CARD | 供給網・インシデント・運用 | [Mitchell ほか「Model Cards for Model Reporting」](https://arxiv.org/abs/1810.03993) | モデルカードの提案論文 | d1-1c, d3-3b, d3-3d |
| SHEET | 供給網・インシデント・運用 | [Gebru ほか「Datasheets for Datasets」](https://arxiv.org/abs/1803.09010) | データシートの提案論文 | d1-1c, d3-3c |
| PB | NIST | [NIST「AI RMF Playbook」](https://airc.nist.gov/airmf-resources/playbook/) | サブカテゴリごとの行動の例 | d4-b8 |
| RMFP | NIST | [NIST「AI Risk Management Framework」ページ](https://www.nist.gov/itl/ai-risk-management-framework) | 現行版と草案の状況 | d4-b11 |

## 4. 確かめられなかったこと

- 2027-05-18 からの新しい要綱の中身。未公開のため、教材に書いていない。
- ISO/IEC の規格の本文。有料のため、公開されている適用範囲の文だけを使った。ISO/IEC 23894 は NIST の対応表（草案）で題名と構成を確認した。
- 「Careful Adoption of Agentic AI Services」と「AI Data Security」の本文 PDF。接続できず、CISA の掲載ページで確認した。
- カリフォルニア州 SB 53 の条文。接続できず、知事室の発表で確認した。
- コロラド州 SB26-189 の執行の状況。二次情報では、差止めの申立てに裁判所が判断するまで州は執行しない。裁判所の命令の本文は開けず、確認していない。
- 州法に一律に優先する米国の連邦法。成立は確認できなかった。
- 試験が NIST の 2.0 草案や、AI から SI への言い換えをどう扱うか。
- 試験の言語。認定ページ、英語版ガイド、日本語版ガイドで記載が違う。

## 5. 次に見直す時期

| 時期 | 見直すこと |
|---|---|
| 新要綱の公開時（適用は 2027-05-18） | 小項目、Task、配点、節の構成のすべて |
| 2027-02-08 より後 | SI RMF 2.0 草案の意見募集の終了。確定版の有無 |
| 2027-02-12 より後 | IR 8605・8605A 草案の意見募集の終了。生成AI・エージェント向けの公開 |
| 2027-12-02 | EU AI法 附属書IIIの高リスクの義務の適用 |
| 3か月ごと | OWASP、MITRE ATLAS、日本のガイドライン、米国の州法の版 |

## 6. 書き方の決まり

- 本試験の設問や、有料教材の文章・事例・図番号は使わない。場面問題は、すべて架空の例として独自に作る。
- 数値の例（しきい値など）には「この教材の例」と書く。
- 草案は、草案と書く。確定版が出たら差し替える。
