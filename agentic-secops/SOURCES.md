# 出典台帳 — Agentic SecOps

- 確認日は、備考に別の日付があるものを除き 2026-12-31。
- 区分「一次」は公的機関・標準化団体・業界団体の文書、「製品」は提供する会社の公式文書。二次情報（個人の記事など）は事実の根拠に使っていない。
- 「Agentic SecOps」を定めた公的な規格は、確認日に調べた範囲では見つからなかった。画面で「本教材の案」と付けた内容は、下の文書をもとにこの教材で組み立てたもの。

| ID | 区分 | 文書 | 読んだ箇所 | URL | 備考 | 使った内容 |
|---|---|---|---|---|---|---|
| careful | 一次 | Careful adoption of agentic AI services（豪 ASD’s ACSC・米 CISA・米 NSA・カナダ Cyber Centre・NCSC-NZ・NCSC-UK、2026年5月） | カナダ Cyber Centre の HTML 版。Privilege risks、Best practices、Conclusion、Appendix A | https://www.cyber.gc.ca/en/guidance/careful-adoption-agentic-ai | 版の更新日 2026-09-10 | 低リスクの作業から始める、役割の分離、承認の要否を人が決める、ログへの書き込みを与えない |
| keyprac | 一次 | Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation（NIST CAISSI・NSA SISC・CISA、2026年10月、Ver 1.0） | 実践1〜10、Definitions（PDF p.2〜11） | https://www.nist.gov/system/files/documents/2026/10/16/Key_Practices_for_Incident_Readiness_and_Response_in_Super_Intelligence%20_Training_and_Evaluation.pdf | 版 1.0 | 逸脱の定義、記録、停止、認証情報の取り消し、再開前の検証 |
| ir8621 | 一次 | NIST IR 8621 NIST Workshop on SI Incident Management（2026年11月） | 4.1節、7章、8章（PDF p.15〜36） | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8621.pdf | 2026年5月14日の研究会の報告 | 登壇者と参加者の意見のまとめ。NIST の要求事項ではない |
| ir8596 | 一次 | NIST IR 8596 Cybersecurity Framework Profile for Artificial Intelligence（Initial Preliminary Draft、2025年12月） | 2.1.2節（PDF p.19〜21）、GV.RR-02（p.33）、PR.AA（p.60〜62）、PR.AT-01（p.64）、RS.MA-02（p.84）、RS.MI-01（p.90） | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8596.iprd.pdf | 草案。確定版は公表ページで見つからなかった | AI を防御に使う機会と、責任者・ID・教育の考慮事項 |
| sp61 | 一次 | NIST SP 800-61 Rev. 3 Incident Response Recommendations and Considerations for Cybersecurity Risk Management（2025年4月） | 2.1節、2.2節、表1、RS.MI-01、RC.RP（PDF p.12〜17 ほか） | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf | 最終版 | 対応の流れ、役割、委託先の権限、自動の封じ込め |
| x1060 | 一次 | Recommendation ITU-T X.1060 Framework for the creation and operation of a cyber defence centre/cyber security centre（2026年3月） | 8〜12節、表2、表4、図5（PDF p.9〜18） | https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-X.1060-202603-I!!PDF-E&type=items | 2026年3月の版 | サービスの一覧、割り当て、短い周期と長い周期 |
| isog | 一次 | ISOG-J セキュリティ対応組織の教科書 第3.2.2版 | 6.2〜6.4節（PDF p.41〜46）、8.3節 | https://isog-j.org/output/2023/Textbook_soc-csirt_v3.2.2.pdf | 第3.2.2版 | 組織の4つのパターン、内製と外注の考え方 |
| siem | 一次 | Implementing SIEM and SOAR platforms: Practitioner guidance（ASD’s ACSC・CISA ほか、2025年5月） | The risks of automating responses、附属書 A | https://www.cyber.gov.au/business-government/detecting-responding-to-threats/event-logging/implementing-siem-soar-platforms/implementing-siem-and-soar-platforms-practitioner-guidance | 本文を読んだ記録は 2026-12-19（クラウド教材の作成時）。2026-12-31 は本文を開けず、CISA の紹介ページだけを確認 | 自動対応を入れる時期、保管の場所を先にする構成 |
| ds222 | 一次 | DS-222 政府情報システムにおける脅威の検知・対応のためのログ取得・分析導入ガイドブック（2026年3月31日） | 5.1 3) ウ ログアナリストの不正監視（PDF p.39） | https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/444f02f0/20260331_resources_standard_guidelines_technical_report_01.pdf | ― | 分析者の検索と閲覧の履歴を残し、定期に調べる |
| owasp | 一次 | OWASP Top 10 for Agentic Applications for 2026（2025年12月9日） | 公式の一覧ページ（10項目の名前） | https://genai.owasp.org/top-10-for-agentic-applications-2026/ | 項目名だけを確認。本文の PDF は読んでいない | ASI01〜ASI10 の名前 |
| ncsc | 一次 | Prompt injection is not SQL injection (it may be worse)（NCSC-UK、2025年12月8日） | 全文 | https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection | 公的機関のブログ記事 | 完全には防げない前提、モデル以外の仕組みで行動を縛る |
| mcp | 一次 | Model Context Protocol: Security Best Practices（2026-07-28 版） | Confused Deputy Problem、Token Passthrough、Scope Minimization | https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices | 2026-07-28 版 | トークンの素通しの禁止、範囲の最小化 |
| cosis | 一次 | NIST SP 800-53 Control Overlays for Super Intelligence Systems（COSIS、旧 COSAiS） | Recent Updates（2026-12-11、2026-10-20） | https://csrc.nist.gov/projects/cosis | ページ更新 2026-12-14。草案は https://csrc.nist.gov/pubs/ir/8605/ipd でも確認（意見募集は2027-02-12まで） | IR 8605・8605A の草案、エージェント向けの巻は2027年に出す予定 |
| eo | 一次 | Inaugurating the Era of Super Intelligence（米国大統領令、2026年9月29日。91 FR 63129） | 第1〜3条 | https://www.federalregister.gov/documents/2026/10/02/2026-20321/inaugurating-the-era-of-super-intelligence | ― | SI と書く対象と、過去の文書の扱い |
| nccoe | 一次 | Accelerating the Adoption of Software and AI Agent Identity and Authorization（NIST NCCoE、2026年2月） | 1章、Note to Reviewers（PDF p.4〜6） | https://www.nccoe.nist.gov/sites/default/files/2026-02/accelerating-the-adoption-of-software-and-ai-agent-identity-and-authorization-concept-paper.pdf | 意見募集は2026年4月2日まで。その後は資料サイト https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html （2026-09-29 公開）で確認 | 意見の件数、次に計画書の草案を出す予定 |
| bod | 一次 | Binding Operational Directive 26-04: Prioritizing Security Updates Based on Risk（CISA、2026年6月10日） | Background、Appendix A | https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk | 米国の連邦政府機関への指令 | 修正の期限を決める4つの変数 |
| cisa | 一次 | Defending Against Malicious Use of Agentic Offensive Frameworks（CISA、2026年11月30日） | Purpose、Actions to Take | https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks | 最終改訂 2026-12-15 | 攻撃側の速さと規模、事前に承認し試した封じ込め |
| attack | 一次 | MITRE ATT&CK Version History | Current Version | https://attack.mitre.org/resources/versions/ | v20 の系列は2026年10月13日から。確認日の版は v20.2 | 対応づけに使う版 |
| scoping | 製品 | The Agentic AI Security Scoping Matrix（AWS Security Blog、2025年11月21日） | Scope 1〜4、agency と autonomy の説明 | https://aws.amazon.com/blogs/security/the-agentic-ai-security-scoping-matrix-a-framework-for-securing-autonomous-ai-systems/ | ― | できることの範囲と、人に頼らず動く度合いを分ける |
| sra | 製品 | AWS Security Reference Architecture – AI security: Agent execution and actions | Validate actions outside the model、Design for containment and recovery、Correlate actions and security findings | https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/agent-execution-and-actions.html | 「承認を付けても読み取り専用にならない」は上位のページ https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/agentic-ai-and-actions-ai-that-acts.html の記述 | 承認の作り方、モデルの外の認可、停止と復旧 |
| sraro | 製品 | AWS Security Reference Architecture – AI security: Read-only tool access | Security considerations、Preserve user authority across tool calls | https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/read-only-tool-access.html | ― | 読むだけのツールにも残るリスク |
| acpol | 製品 | Policy in Amazon Bedrock AgentCore: Control Agent Interactions（Developer Guide） | 冒頭、Key benefits | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html | ― | エージェントのコードの外での判定、前の操作を条件にする規則 |
| awsir | 製品 | AWS Security Incident Response User Guide: AI Investigative Agent | How it works、Data access and permissions、Important | https://docs.aws.amazon.com/security-ir/latest/userguide/ai-investigative-agent.html | ― | 調査のエージェントの範囲と権限 |
| gd | 製品 | Introducing the Amazon GuardDuty investigation agent: on-demand AI-powered threat assessment（AWS Security Blog、2026年7月20日） | Key features、Authorization model | https://aws.amazon.com/blogs/security/introducing-the-amazon-guardduty-investigation-agent-on-demand-ai-powered-threat-assessment/ | 利用者ガイド https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-investigation.html で、2026-12-31 も Preview であることを確認 | 返す内容、作れるアカウント |
| msplan | 製品 | Plan and operationalize Perception（Microsoft Learn） | Operating-model checklist、Set up access, approvals, and spend、Work with a managed security service provider | https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model | ― | 権利の分け方、委託先との分担、入れる順序 |
| mssup | 製品 | Maintain control and measure impact with Microsoft Perception（Microsoft Learn） | Keep people in control at scale、Know when an agent changes state、Measure operational outcomes | https://learn.microsoft.com/en-us/security/agentic-security/operations/supervise-measure-agents | ― | 抜き取り、覆した割合、種類ごとの引き戻し、指標 |
| msmodel | 製品 | Understand the agentic security operating model（Microsoft Learn） | Who works with which agent、Operating rules | https://learn.microsoft.com/en-us/security/agentic-security/operations/agentic-operating-model | ― | 役割とエージェントの組、引き継ぎの規則 |
| mstriage | 製品 | Triage Agent（Microsoft Learn） | Agent trigger and flow、Assign an identity、FAQ | https://learn.microsoft.com/en-us/security/agentic-security/triage-agent | ― | 誤検知を自分で解決する動き、専用の ID、SOAR との違い |
| msdet | 製品 | Detection Authoring Agent（Microsoft Learn） | 冒頭の Important、Agent identity permissions | https://learn.microsoft.com/en-us/security/agentic-security/detection-authoring-agent | ― | 案だけを出し、保存は人が行う |
| msappr | 製品 | Approve, reject, or stop agentic work（Microsoft Learn） | Respond to an approval request、Stop a session | https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work | ― | 承認・却下・別の案・停止 |
| msauto | 製品 | Automate and integrate Perception（Microsoft Learn） | Automate your own rules and responses | https://learn.microsoft.com/en-us/security/agentic-security/operations/automate-integrate | ― | 観察→調整→自動化の順 |
| disrupt | 製品 | Automatic attack disruption in Microsoft Defender（Microsoft Learn） | How Defender establishes confidence for automatic action、Automated response actions | https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption | ― | 自動の封じ込め、除外、取り消し |
| smcp | 製品 | What is Microsoft Sentinel’s support for Model Context Protocol (MCP)?（Microsoft Learn） | Key features、Introduction to MCP | https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-overview | ― | ホスト型の MCP server、Entra の認証 |
| msshare | 製品 | AI agent shared responsibility model（Microsoft Learn） | Responsibility matrix、Responsibilities you always retain | https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility-ai-agent | ― | 提供の形ごとの分担、操作のたびの認可 |
| tin | 製品 | Triage alerts with the Triage Agent（Google Security Operations） | Trigger TIN、Hourly investigation quotas、Summary、Suggested next steps | https://docs.cloud.google.com/chronicle/docs/secops/triage-investigation-agent | ページ更新 2026-12-21 | 返す内容、1時間あたりの上限、上限を超えたときの動き |
| gmcp | 製品 | Configure MCP（Google Security Operations） | Model Armor、Control MCP use with IAM policies | https://docs.cloud.google.com/chronicle/docs/secops/use-google-secops-mcp | ページ更新 2026-12-21 | ツールの性質での許可と拒否、記録に残る内容への注意 |

## 確かめられなかったこと

- `siem`：2026-12-31 は本文を開けなかった（cyber.gov.au は応答なし、media.defense.gov は 403）。`cloud-security/` 第12章の確認記録（2026-12-19）による。CISA の紹介ページは 2026-12-31 に確認： https://www.cisa.gov/resources-tools/resources/guidance-siem-and-soar-implementation
- `owasp`：一覧ページの項目名だけを確認。本文の PDF は未読。
- `nccoe`：プロジェクトのページは 403。資料サイト（pages.nist.gov）では、次に計画書の草案を出すとしている。草案が出たかは未確認。
- `bod`：期限の表は図で掲載されており、日数の細かな区分は教材に書いていない。

## 見直しの時期

- 製品の文書は3か月ごとに読み直す。
- NIST IR 8596 の確定版、COSIS のエージェント向けの巻（2027年予定）、SP 800-61 の更新が出たら、対応する節を直す。
- ATT&CK の版（いまは v20.2）が上がったら、第3部の脅威情報の節を直す。
