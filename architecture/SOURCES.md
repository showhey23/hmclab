# 出典の台帳

- 画面の「根拠」に出る文書は、**本文を開いて確かめたもの**だけ。二次情報は根拠にしていない。
- 引いた回数は、全体図（入口の論理構成図）、共通（A-）、機能（F-）、事業（I-）に分けて数えた。
- 表は `node architecture/scripts/sources.js` で、データから作り直す。印の間は手で直さない。ほかの文は手で書く。

<!-- 自動:数 -->
図面 145 枚と、事業の概要 14 件。根拠の行は 2398 件で、一次文書が 2064 件、本教材の設計が 312 件、未確認が 22 件。引いた文書は 278 件。
<!-- /自動 -->

## 1. 根拠にした文書

「状態」は、確定した版か、草案か、予告なく更新されるページか。「向き先と強さ」は、だれに向けた文書かと、守る義務があるか。
根拠ごとの記載箇所・要旨・要求の強さは、画面の根拠の欄にある。

- 米国の連邦機関に向けた文書を、日本の会社の義務として書かない。
- 草案は、草案と画面に書く。確定版と草案の両方がある文書は、確定版を使う。
- 更新が続くページは、使う日にもう一度開く。目安は3か月ごと。

<!-- 自動:文書 -->
### 複数の場所で使う文書（28件）

| 文書 | 版 | 状態 | 向き先と強さ | 全体図 | 共通 | 機能 | 事業 | 確認日 | URL |
|---|---|---|---|---|---|---|---|---|---|
| NIST SP 800-53 Rev. 5 の管理策 (`sp800-53`) | Release 5.2.0（2025年8月） | 確定 | 米国の連邦機関に向けた管理策の一覧です。対象のシステムに選んだ管理策だけが、要求になります。ほかの組織は任意で使えます。 | 43 | 160 | 220 | 255 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final |
| NIST SP 800-207 Zero Trust Architecture (`sp800-207`) | 2020年8月（現行版） | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 8 | 43 | 23 | 2 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/207/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf |
| NIST SP 800-82 Rev. 3 Guide to Operational Technology (OT) Security (`sp800-82`) | 2023年9月（現行版）。次の版（Rev. 4）の草案が2026年9月に出ています。本教材は確定版を使います。 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 5 | 5 |  | 51 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/82/r3/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf |
| NIST SP 800-61 Rev. 3 Incident Response Recommendations (`sp800-61`) | 2025年4月（現行版） | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 3 | 7 | 18 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/61/r3/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf |
| NIST SP 800-162 Guide to Attribute Based Access Control (`sp800-162`) | 2014年1月（2019年8月の更新を反映した版） | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 |  | 6 | 12 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/162/upd2/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-162.pdf |
| NIST SP 800-34 Rev. 1 Contingency Planning Guide (`sp800-34`) | 2010年5月 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 1 |  | 3 | 12 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf |
| CIS Amazon Web Services Foundations Benchmark (`cis-aws`) | v7.1.0（2026年10月2日）。リンク先は製品別の案内のページです。登録して PDF を入手し、書いてあるページを開きます。Level 1 は使い勝手への影響を抑えた基本、Level 2 は安全をより重く見る環境に向けた上乗せです。 | 確定 | AWS を使う組織に向けた、任意の設定の基準です。守る義務はありません。 |  | 8 | 7 |  | 2026-12-31 | https://www.cisecurity.org/benchmark/amazon_web_services |
| NIST SP 800-218 Secure Software Development Framework 1.1 (`sp800-218`) | 2022年2月。次の版（Rev. 1）の草案が2025年12月に出ています。本教材は確定版を使います。 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 5 |  | 6 | 1 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/218/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf |
| NIST SP 800-40 Rev. 4 Guide to Enterprise Patch Management Planning (`sp800-40`) | 2022年4月 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 2 | 4 | 6 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/40/r4/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf |
| AWS Organizations の SCP (`aws-scp`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  | 5 | 2 | 4 | 2026-12-31 | https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html |
| NIST Cybersecurity Framework 2.0（CSWP 29） (`csf2`) | 2024年2月 | 確定 | どの国・規模・業種の組織でも、任意で使える枠組みです。望ましい結果を示すもので、方法は決めていません。 | 5 | 4 |  | 2 | 2026-12-31 | https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf |
| NIST SP 800-63B-4 Authentication and Authenticator Management (`sp800-63b`) | 2025年7月 | 確定 | 米国の連邦機関が運用する、オンラインの認証に向けた要求です。ほかの組織は任意で使えます。 | 1 |  | 6 | 4 | 2026-12-31 | https://pages.nist.gov/800-63-4/sp800-63b.html |
| NIST SP 800-92 Guide to Computer Security Log Management (`sp800-92`) | 2006年9月（現行版）。次の版（Rev. 1）は2023年10月の草案のままです。本教材は確定版を使います。 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 1 | 5 | 3 | 2 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/92/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf |
| CAEP 1.0 (`caep`) | OpenID Foundation、2025年8月（最終の仕様） | 確定 | この方式で変化を知らせ合う製品とサービスに向けた技術仕様です。 |  | 3 | 6 |  | 2026-12-31 | https://openid.net/specs/openid-caep-1_0-final.html |
| 悪用が確かめられた脆弱性の一覧（KEV） (`kev`) | 米国 CISA、随時更新（2026年12月31日に確認） | 更新が続く | だれでも使える公開の一覧です。 |  | 3 | 3 |  | 2026-12-31 | https://www.cisa.gov/known-exploited-vulnerabilities-catalog |
| NIST SP 800-215 Guide to a Secure Enterprise Network Landscape (`sp800-215`) | 2022年11月 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 1 | 3 | 2 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/215/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-215.pdf |
| AWS S3 Object Lock (`aws-lock`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  | 1 |  | 4 | 2026-12-31 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html |
| OpenID Connect Core 1.0 (`oidc`) | OpenID Foundation（正誤表2を反映した版） | 確定 | この方式で認証をつなぐ製品とサービスに向けた技術仕様です。 |  | 2 | 3 |  | 2026-12-31 | https://openid.net/specs/openid-connect-core-1_0.html |
| NIST SP 800-37 Rev. 2 Risk Management Framework (`sp800-37`) | 2018年12月（現行版） | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 |  | 3 | 2 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/37/r2/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf |
| CIS Microsoft Azure Foundations Benchmark (`cis-az`) | v7.0.0（2026年10月30日）。リンク先は製品別の案内のページです。登録して PDF を入手し、書いてあるページを開きます。Level 1 は使い勝手への影響を抑えた基本、Level 2 は安全をより重く見る環境に向けた上乗せです。 | 確定 | Azure を使う組織に向けた、任意の設定の基準です。守る義務はありません。 |  | 3 | 1 |  | 2026-12-31 | https://www.cisecurity.org/benchmark/azure |
| RFC 7643 SCIM Core Schema (`scim-core`) | IETF、2015年9月 | 確定 | この方式で ID を配る製品とサービスに向けた技術仕様です。 |  | 2 | 2 |  | 2026-12-31 | https://www.rfc-editor.org/rfc/rfc7643.html |
| NIST SP 800-150 Guide to Cyber Threat Information Sharing (`sp800-150`) | 2016年10月 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 2 |  | 2 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/150/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf |
| NIST SP 800-207A A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Location Environments (`sp800-207a`) | 2023年9月 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 |  | 1 | 3 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/207/a/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207A.pdf |
| NIST SP 800-57 Part 1 Rev. 5 Recommendation for Key Management (`sp800-57`) | 2020年5月。次の版（Rev. 6）の草案が2025年12月に出ています。本教材は確定版を使います。 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 | 1 | 1 | 2 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf |
| Microsoft Learn アクティビティ ログ (`az-act`) | 2026年11月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  | 1 |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log |
| Microsoft Learn Privileged Identity Management (`az-pim`) | 2026年11月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  | 2 |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure |
| AWS CloudTrail「Logging data events」 (`aws-ct-data`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html |
| EPSS（悪用される確率の推定） (`epss`) | FIRST、毎日更新（2026年12月31日に確認） | 更新が続く | だれでも使える公開のデータです。 |  | 1 | 1 |  | 2026-12-31 | https://www.first.org/epss/ |

### 共通の構成だけで使う文書（47件）

| 文書 | 版 | 状態 | 向き先と強さ | 全体図 | 共通 | 機能 | 事業 | 確認日 | URL |
|---|---|---|---|---|---|---|---|---|---|
| 金融庁「金融分野におけるサイバーセキュリティに関するガイドライン」 (`fsa-cyber`) | 2024年10月4日 | 確定 | 日本の金融機関等に向けた文書です。ほかの業種には適用されません。 |  | 9 |  |  | 2026-12-31 | https://www.fsa.go.jp/news/r6/sonota/20241004/20241004.html ／ 本文 https://www.fsa.go.jp/news/r6/sonota/20241004/18.pdf |
| CIS Kubernetes Benchmark (`cis-k8s`) | v2.1.0（2026年9月30日）。リンク先は製品別の案内のページです。登録して PDF を入手し、書いてあるページを開きます。Level 1 は使い勝手への影響を抑えた基本、Level 2 は安全をより重く見る環境に向けた上乗せです。 | 確定 | 自前で作る Kubernetes を使う組織に向けた、任意の設定の基準です。守る義務はありません。 |  | 6 |  |  | 2026-12-31 | https://www.cisecurity.org/benchmark/kubernetes |
| Kubernetes「RBAC Good Practices」 (`k-rbac`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 6 |  |  | 2026-12-31 | https://kubernetes.io/docs/concepts/security/rbac-good-practices/ |
| NIST SP 800-39 Managing Information Security Risk (`sp800-39`) | 2011年3月（現行版） | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 |  | 6 |  |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/39/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf |
| Microsoft「Management groups」（Cloud Adoption Framework） (`az-mg`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 5 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups |
| NIST SP 800-53B Control Baselines (`sp800-53b`) | 2020年10月（同年12月の更新を反映した版） | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 |  | 5 |  |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/53/b/upd1/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53B.pdf |
| Microsoft Learn「Enterprise access model」 (`ms-eam`) | 2026年11月15日更新 | 更新が続く | Microsoft の製品を使う組織に向けた、提供元の勧めです。 |  | 4 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model |
| NIST SP 800-190 Application Container Security Guide (`sp800-190`) | 2017年9月 | 確定 | 米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。 |  | 4 |  |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/190/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf |
| AWS CloudTrail「Creating a trail for an organization」 (`aws-ct-org`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 3 |  |  | 2026-12-31 | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html |
| Microsoft Defender for Cloud の概要 (`az-def`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 3 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction |
| Google Cloud「Cloud Audit Logs」 (`gc-audit`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 3 |  |  | 2026-12-31 | https://docs.cloud.google.com/logging/docs/audit |
| Kubernetes「Controlling Access to the API」 (`k-ctrl`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 3 |  |  | 2026-12-31 | https://kubernetes.io/docs/concepts/security/controlling-access/ |
| Kubernetes「Good practices for Secrets」 (`k-secret`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 3 |  |  | 2026-12-31 | https://kubernetes.io/docs/concepts/security/secrets-good-practices/ |
| RFC 7644 SCIM Protocol (`scim`) | IETF、2015年9月（RFC 9865・9967 が更新） | 確定 | この方式で ID を配る製品とサービスに向けた技術仕様です。 |  | 3 |  |  | 2026-12-31 | https://www.rfc-editor.org/rfc/rfc7644.html |
| NIST SP 800-160 Vol. 1 Rev. 1 Engineering Trustworthy Secure Systems (`sp800-160v1`) | 2022年11月（現行版） | 確定 | 安全なシステムを設計する技術者に向けた考え方です。任意で使えます。 |  | 3 |  |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1r1.pdf |
| AWS CloudTrail「Event history」 (`aws-ct`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html |
| AWS IAM Identity Center「External identity providers」 (`aws-idc`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-idp.html |
| AWS「Recommended OUs and accounts」 (`aws-ou`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/recommended-ous-and-accounts.html |
| AWS「Design principles for your multi-account strategy」 (`aws-ou-rule`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/design-principles-for-your-multi-account-strategy.html |
| Google Cloud「組織のポリシーの試行」 (`gc-dry`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.cloud.google.com/organization-policy/test-policies |
| GKE「Shared responsibility」 (`gc-gke`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.cloud.google.com/kubernetes-engine/docs/concepts/shared-responsibility |
| Google Cloud「Workload Identity Federation」 (`gc-wif`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://docs.cloud.google.com/iam/docs/workload-identity-federation |
| Kubernetes「Network Policies」 (`k-np`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 2 |  |  | 2026-12-31 | https://kubernetes.io/docs/concepts/services-networking/network-policies/ |
| NIST SP 800-160 Vol. 2 Rev. 1 Developing Cyber-Resilient Systems (`sp800-160v2`) | 2021年12月（現行版） | 確定 | 攻撃を受けても続けられるシステムを設計する技術者に向けた考え方です。任意で使えます。 |  | 2 |  |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v2r1.pdf |
| Amazon EKS Best Practices Guide「Security」 (`aws-eks`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/eks/latest/best-practices/security.html |
| Amazon EKS「Default envelope encryption」 (`aws-eksenc`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/eks/latest/userguide/envelope-encryption.html |
| Amazon EKS「Control plane logs」 (`aws-ekslog`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html |
| AWS「Benefits of using multiple AWS accounts」 (`aws-ou-why`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/benefits-of-using-multiple-aws-accounts.html |
| AWS Organizations「Resource control policies」 (`aws-rcp`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html |
| AWS「Security Hub CSPM」 (`aws-shcspm`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html |
| AWS「Security Hub」 (`aws-shub`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | AWS を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub-v2.html |
| AKS「Monitor AKS」 (`az-akslog`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/aks/monitor-aks |
| Azure Storage「Immutable storage」 (`az-imm`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview |
| Azure「Private endpoint」 (`az-pe`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview |
| Azure「What is Azure Policy?」 (`az-pol`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/governance/policy/overview |
| Azure Monitor「Resource logs」 (`az-res`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/azure-monitor/logs/resource-logs |
| Google Cloud「Organization Policy」 (`gc-op`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.cloud.google.com/organization-policy/overview |
| Google Cloud「Organization structure」（企業向けの基盤の設計図） (`gc-org`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.cloud.google.com/architecture/blueprints/security-foundations/organization-structure |
| Google Cloud「Security Command Center の段階」 (`gc-scc`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.cloud.google.com/security-command-center/docs/service-tiers |
| Google Cloud「VPC Service Controls」 (`gc-vsc`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Google Cloud を使う組織に向けた、提供元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://docs.cloud.google.com/vpc-service-controls/docs/overview |
| Kubernetes「Auditing」 (`k-audit`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/ |
| Kubernetes「Operating etcd clusters」 (`k-etcd`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/ |
| Kubernetes「Kubelet authentication/authorization」 (`k-kubelet`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://kubernetes.io/docs/reference/access-authn-authz/kubelet-authn-authz/ |
| Kubernetes「Pod Security Admission」 (`k-psa`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://kubernetes.io/docs/concepts/security/pod-security-admission/ |
| Kubernetes「Pod Security Standards」 (`k-pss`) | 更新が続くページ（2026年12月31日に確認） | 更新が続く | Kubernetes を動かす組織に向けた、開発元の説明と勧めです。 |  | 1 |  |  | 2026-12-31 | https://kubernetes.io/docs/concepts/security/pod-security-standards/ |
| SAML v2.0 (`saml`) | OASIS 標準、2005年3月 | 確定 | この方式で認証の結果を渡す製品とサービスに向けた技術仕様です。 |  | 1 |  |  | 2026-12-31 | https://www.oasis-open.org/standard/saml/ ／ 本文 https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf |
| SPARTA（宇宙機への攻撃と対策の一覧） (`sparta-list`) | v4.0.1（2026年8月24日公開） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  | 1 |  |  | 2026-12-31 | https://sparta.aerospace.org/countermeasures/SPARTA |

### 機能だけで使う文書（19件）

| 文書 | 版 | 状態 | 向き先と強さ | 全体図 | 共通 | 機能 | 事業 | 確認日 | URL |
|---|---|---|---|---|---|---|---|---|---|
| CIS Microsoft 365 Foundations Benchmark (`cis-m365`) | v7.0.0（2026年5月20日）。リンク先は製品別の案内のページです。登録して PDF を入手し、書いてあるページを開きます。Level 1 は使い勝手への影響を抑えた基本、Level 2 は安全をより重く見る環境に向けた上乗せです。公式の一覧の最新は 8.0.0 で、その本文は確かめていません。番号とページは 7.0.0 のものです。 | 確定 | Microsoft 365 を使う組織に向けた、任意の設定の基準です。守る義務はありません。 |  |  | 10 |  | 2026-12-31 | https://www.cisecurity.org/benchmark/microsoft_365 |
| CISA BOD 26-04 (`bod2604`) | 2026年（BOD 19-02 と BOD 22-01 を廃止） | 確定 | 米国の連邦の行政機関だけに義務があります。ほかの組織には、考え方の参考です。 |  |  | 4 |  | 2026-12-31 | https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk |
| OWASP Top 10 for Agentic Applications 2026 (`owasp-agent`) | 2026年版 | 確定 | AI エージェントの開発者に向けた、注意の一覧です。守る義務はありません。 |  |  | 3 |  | 2026-12-31 | https://genai.owasp.org/top-10-for-agentic-applications-2026/ |
| NIST SP 800-63C-4 Federation and Assertions (`sp800-63c`) | 2025年7月 | 確定 | 米国の連邦機関が運用する、認証の連携に向けた要求です。ほかの組織は任意で使えます。 |  |  | 3 |  | 2026-12-31 | https://pages.nist.gov/800-63-4/sp800-63c.html |
| CIS Microsoft Windows Server 2022 Benchmark (`cis-win`) | v5.1.1（2026年11月3日）。リンク先は製品別の案内のページです。登録して PDF を入手し、書いてあるページを開きます。Level 1 は使い勝手への影響を抑えた基本、Level 2 は安全をより重く見る環境に向けた上乗せです。公式の一覧には 5.1.0 と載っています。番号とページは 5.1.1 のものです。 | 確定 | Windows Server 2022 を使う組織に向けた、任意の設定の基準です。守る義務はありません。 |  |  | 2 |  | 2026-12-31 | https://www.cisecurity.org/benchmark/microsoft_windows_server |
| RFC 9989 DMARC (`dmarc`) | IETF、2026年5月（RFC 7489 と RFC 9091 を廃止） | 確定 | メールの送信元の持ち主と、受け取る側に向けた技術の仕様です。 |  |  | 2 |  | 2026-12-31 | https://www.rfc-editor.org/rfc/rfc9989.html |
| OWASP Top 10 for LLM Applications 2026 (`owasp-llm`) | 2026年版 | 確定 | 生成 AI を使うアプリの開発者に向けた、注意の一覧です。守る義務はありません。 |  |  | 2 |  | 2026-12-31 | https://genai.owasp.org/top-10-for-llm-applications-2026/ |
| CISA Zero Trust Maturity Model 2.0 (`ztmm`) | 2023年4月 | 確定 | 米国の連邦機関が、段階を考えるための手引きです。ほかの組織は任意で使えます。 |  |  | 2 |  | 2026-12-31 | https://www.cisa.gov/zero-trust-maturity-model ／ 本文 https://www.cisa.gov/sites/default/files/2023-04/zero_trust_maturity_model_v2_508.pdf |
| Amazon Bedrock：検索のデータの管理 (`aws-br-gov`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-governance.html |
| Amazon Bedrock：だます指示の検査 (`aws-br-guard`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html |
| Amazon Bedrock：呼び出しの中身の記録 (`aws-br-inv`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html |
| Amazon Bedrock AgentCore の説明 (`aws-core`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html |
| AWS Lake Formation：Databricks の目録とのつなぎ方 (`aws-lf-dbx`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/lake-formation/latest/dg/catalog-federation-databricks.html |
| AWS Lake Formation：行・列・セルの制限 (`aws-lf-filter`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html |
| AWS Lake Formation：外の道具からの表全体のアクセス (`aws-lf-full`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/lake-formation/latest/dg/full-table-credential-vending.html |
| AWS Lake Formation：保管場所の登録と権限 (`aws-lf-reg`) | 更新が続く文書（2026-12-31 に確認） | 更新が続く | AWS を使う人に向けた、製品の説明です。 |  |  | 1 |  | 2026-12-31 | https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html |
| Microsoft Learn「Prevent dangling DNS entries and avoid subdomain takeover」 (`ms-dangling`) | 2026年12月17日更新 | 更新が続く | Azure を使う組織に向けた、提供元の説明です。 |  |  | 1 |  | 2026-12-31 | https://learn.microsoft.com/en-us/azure/security/fundamentals/subdomain-takeover |
| NIST SP 1800-25 Data Integrity: Identifying and Protecting Assets Against Ransomware (`sp1800-25`) | 2020年12月 | 確定 | 製品を組み合わせた実装の例です。守る義務はありません。 |  |  | 1 |  | 2026-12-31 | https://csrc.nist.gov/pubs/sp/1800/25/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-25.pdf |
| STIX 2.1 (`stix`) | OASIS 標準、2021年6月 | 確定 | 脅威情報を機械で受け渡す製品とサービスに向けた技術の仕様です。 |  |  | 1 |  | 2026-12-31 | https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html |

### 事業特性別だけで使う文書（184件）

| 文書 | 版 | 状態 | 向き先と強さ | 全体図 | 共通 | 機能 | 事業 | 確認日 | URL |
|---|---|---|---|---|---|---|---|---|---|
| MITRE ATT&CK（攻撃の手口の一覧） (`attack`) | v20.2（2026年12月） | 更新が続く | だれでも使える、攻撃の手口の知識集です。対策を求める基準ではありません。 |  |  |  | 66 | 2026-12-31 | https://attack.mitre.org/ |
| 経済産業省 民間宇宙システムにおけるサイバーセキュリティ対策ガイドライン (`meti-space`) | Ver 2.0（2024年3月）。1年に1回程度の見直しを行うとしています。引かれている法令や文書は、2024年3月ごろの版です。 | 確定 | 衛星と地上のシステムに関わる民間の事業者に向けた指針です。自主的な対策を促すもので、義務ではありません。打ち上げの設備は対象外です。 |  |  |  | 45 | 2026-12-31 | https://www.meti.go.jp/shingikai/mono_info_service/sangyo_cyber/wg_seido/wg_uchu_sangyo/20240328_report.html ／ 本文 https://www.meti.go.jp/shingikai/mono_info_service/sangyo_cyber/wg_seido/wg_uchu_sangyo/pdf/20240327_1.pdf |
| 経済産業省 工場システムにおけるサイバー・フィジカル・セキュリティ対策ガイドライン (`meti-factory`) | Ver 1.1（2025年4月11日）。最初の版は2022年11月16日です。変更履歴に載っている Ver 1.1 の変更は、区画の考え方の図を本編に移したことです。本文が紹介する法規制には、2022年ごろの情報が残っています。 | 確定 | 業界の団体や、工場を持つ会社などが、自分で対策を考えて進めるための手引きです。守る義務はありません。対象は工場の制御システムで、事務の情報システムは対象の外です。 |  |  |  | 33 | 2026-12-31 | https://www.meti.go.jp/policy/netsecurity/wg1/factorysystems_guideline.html ／ 本文 https://www.meti.go.jp/policy/netsecurity/wg1/factorysystems_guideline_ver1.1.pdf |
| NIST IR 8401 Satellite Ground Segment (`ir8401`) | 2022年12月（CSF 1.1 の番号を使う） | 確定 | 衛星の地上の設備（管制）に向けた、任意のプロファイルです。規制ではありません。 |  |  |  | 23 | 2026-12-31 | https://csrc.nist.gov/pubs/ir/8401/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8401.pdf |
| 金融庁 金融分野におけるサイバーセキュリティに関するガイドライン (`fsacyber`) | 2024年10月（公式の掲載場所にある版） | 確定 | 日本の銀行・保険・証券などの金融機関に向けた指針です。一律の対応ではなく、リスクに見合った対応を求めます。 |  |  |  | 20 | 2026-12-31 | https://www.fsa.go.jp/policy/cybersecurity/index.html ／ 本文 https://www.fsa.go.jp/common/law/cybersecurity_guideline.pdf |
| クレジットカード・セキュリティガイドライン (`card-gl`) | 6.1版（2026年3月） | 確定 | 日本で、国際ブランドの付いたカードを扱う加盟店・カード会社・決済代行などに向けた指針です。「指針対策」と書かれた措置は、割賦販売法が求める措置の実務上の指針にあたります。同等以上の別の措置も認められます。 |  |  |  | 19 | 2026-12-31 | https://www.j-credit.or.jp/security/pdf/Creditcardsecurityguidelines_6.1_published.pdf ／ 本文 https://www.j-credit.or.jp/security/pdf/Creditcardsecurityguidelines_6.1_published.pdf |
| 地方公共団体における情報セキュリティポリシーに関するガイドライン（総務省の説明資料） (`gov-guide`) | 令和8年度版の説明資料 | 確定 | 日本の地方公共団体の、新任の担当者に向けた説明資料です。ガイドラインの本体ではありません。 |  |  |  | 18 | 2026-12-31 | https://www.soumu.go.jp/main_content/001069408.pdf ／ 本文 https://www.soumu.go.jp/main_content/001069408.pdf |
| IMDRF/CYBER WG/N60FINAL:2020 Principles and Practices for Medical Device Cybersecurity (`imdrf-n60`) | 2020年3月18日 | 確定 | 医療機器を作る会社、医療機関、規制の当局などに向けた、国際的な推奨です。法令の義務ではありません。患者への害に範囲を絞り、個人情報の漏えいだけの場合は範囲の外です。 |  |  |  | 18 | 2026-12-31 | https://www.imdrf.org/documents/principles-and-practices-medical-device-cybersecurity ／ 本文 https://www.imdrf.org/sites/default/files/docs/imdrf/final/technical/imdrf-tech-200318-pp-mdc-n60.pdf |
| 医療情報システムの安全管理に関するガイドライン 第7.0版 システム運用編 (`med-sys`) | 第7.0版（2026年6月） | 確定 | 日本の医療機関などに向けたガイドラインです。遵守事項は、法令への対応として行うことを示しています。 |  |  |  | 18 | 2026-12-31 | https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html ／ 本文 https://www.mhlw.go.jp/content/10808000/001716295.pdf |
| EBU R 143 Cybersecurity Recommendation for Media Vendors’ Systems, Software & Services (`ebu-r143`) | 第3版（2025年3月） | 確定 | 放送などのメディアの会社に、機器やサービスを買うときの条件を示す、欧州放送連合の勧めです。項目ごとの MUST などは、買う側が業者に求める優先の度合いで、法令の義務ではありません。 |  |  |  | 16 | 2026-12-31 | https://tech.ebu.ch/publications/r143 ／ 本文 https://tech.ebu.ch/docs/r/r143.pdf |
| 地方公共団体における情報セキュリティポリシーに関するガイドライン（本体） (`gov-body`) | 令和8年3月版（2026年3月27日改定） | 確定 | 日本の地方公共団体が、方針を作って見直すときの参考です。独自の構成や表現も認めています。例文は「しなければならない」と結びますが、守る義務のある法令ではないので、強さは「必要とする」と書きました。 |  |  |  | 16 | 2026-12-31 | https://www.soumu.go.jp/main_content/001068239.pdf ／ 本文 https://www.soumu.go.jp/main_content/001068239.pdf |
| EU GMP Annex 11 Computerised Systems (`annex11`) | 2011年1月（現行版）。2025年7月に改訂案の意見募集がありました。公式の一覧では2011年版が現行のままなので、本教材は現行版を使います。 | 確定 | EU の医薬品の製造・品質の管理（GMP）に使うコンピュータの仕組みに適用されます。 |  |  |  | 15 | 2026-12-31 | https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en ／ 本文 https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf |
| 英国 NCSC ほか Secure Connectivity Principles for Operational Technology (`ncscot`) | 2026年1月14日公開 | 確定 | OT を持つ組織に向けた、複数の国の機関による共同の手引きです。目標を示すもので、義務ではありません。 |  |  |  | 13 | 2026-12-31 | https://www.cisa.gov/resources-tools/resources/secure-connectivity-principles-operational-technology-ot ／ 本文 https://www.ncsc.gov.uk/files/ncsc-secure-connectivity-for-operational-technology.pdf |
| 政府機関等のサイバーセキュリティ対策のための統一基準 (`gov-kijun`) | 令和7年度版（2026年9月14日 一部改定）。2026年10月1日から施行されています。 | 確定 | 国の行政機関・独立行政法人・指定法人が守る基準です。市区町村には直接かからないので、ここでは参考として引きました。 |  |  |  | 12 | 2026-12-31 | https://www.cyber.go.jp/policy/group/general/kijun.html ／ 本文 https://www.cyber.go.jp/pdf/policy/general/kijyunr7.pdf |
| 政府機関等の対策基準策定のためのガイドライン (`gov-taisaku`) | 令和7年度版（2026年10月1日 一部改定）。2つの PDF に分かれています。第1〜2部と、第3部以降です。 | 確定 | 統一基準を満たす対策の例と、その解説です。国の行政機関・独立行政法人・指定法人は、例のとおりか、同等以上の対策をとります。市区町村には直接かからないので、ここでは参考として引きました。 |  |  |  | 12 | 2026-12-31 | https://www.cyber.go.jp/policy/group/general/kijun.html ／ 本文 https://www.cyber.go.jp/pdf/policy/general/guider8_6_02.pdf |
| 国土交通省 航空分野における情報セキュリティ確保に係る安全ガイドライン 第7版 (`mlitair`) | 2026年4月30日 | 確定 | 日本の航空運送事業者などに向けた、推奨のガイドラインです。 |  |  |  | 12 | 2026-12-31 | https://www.mlit.go.jp/koku/content/20240425-koku-CyberSecurity.pdf ／ 本文 https://www.mlit.go.jp/koku/content/20240425-koku-CyberSecurity.pdf |
| CPMI Reducing the risk of wholesale payments fraud related to endpoint security (`cpmifraud`) | 2018年5月 | 確定 | 大口の決済の仕組みの運営者と参加者に向けた戦略です。細かい要件は、仕組みごとの運営者が決めます。 |  |  |  | 11 | 2026-12-31 | https://www.bis.org/cpmi/publ/d178.htm ／ 本文 https://www.bis.org/publications/reducing-risk-wholesale-payments-fraud-related-endpoint-security.pdf |
| NIST IR 8270 Introduction to Cybersecurity for Commercial Satellite Operations (`ir8270`) | 2023年7月（CSF 1.1 の番号を使う） | 確定 | 商用の衛星の運用に向けた入門の文書です。任意で使えます。 |  |  |  | 11 | 2026-12-31 | https://csrc.nist.gov/pubs/ir/8270/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/ir/2023/NIST.IR.8270.pdf |
| 米国 21 CFR Part 11（電子記録・電子署名） (`part11`) | eCFR の現行の条文 | 確定 | 米国 FDA の規則が求める記録を、電子で作り保管する場合に適用されます。 |  |  |  | 11 | 2026-12-31 | https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11 |
| IACS UR E26 Cyber resilience of ships (`ur-e26`) | Rev.1（2023年11月） | 確定 | 国際船級協会連合の統一の要求です。2024年7月1日以後に建造の契約をした、国際航海の旅客船や総トン数500トン以上の貨物船などに、船級協会が当てます。ほかの船には、義務のない手引きとして使えます。 |  |  |  | 11 | 2026-12-31 | https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/02/04140503/UR-E26-Rev.1-Nov-2023-CR.pdf ／ 本文 https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/02/04140503/UR-E26-Rev.1-Nov-2023-CR.pdf |
| 重要インフラのサイバーセキュリティ対策のための統一基準 (`ciistd`) | 2026年7月31日 サイバーセキュリティ戦略本部決定 | 確定 | 政府機関に向けた基準です。事業者には、所管の省庁や業界が作る安全基準を通して届きます。 |  |  |  | 10 | 2026-12-31 | https://www.cyber.go.jp/council/cs/index.html ／ 本文 https://www.cyber.go.jp/pdf/policy/kihon-s/260731decision2.pdf |
| CISA など Enhanced Visibility and Hardening Guidance for Communications Infrastructure (`cisa-comm`) | 2024年12月 | 確定 | 通信の設備を守る人に向けた、各国の当局の勧めです。守る義務はありません。 |  |  |  | 10 | 2026-12-31 | https://www.cisa.gov/resources-tools/resources/enhanced-visibility-and-hardening-guidance-communications-infrastructure |
| 欧州委員会 実施規則 (EU) 2024/2690 (`eu-2690`) | 2024年10月17日 | 確定 | EU で対象となる、クラウド、データセンター、運用の請負、オンラインの市場などの事業者に義務を課す規則です。対象は第1条に並ぶ事業者だけです。 |  |  |  | 10 | 2026-12-31 | https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj/eng |
| 鉄道分野における情報セキュリティ確保に係る安全ガイドライン (`rail`) | 第6版（2026年4月22日） | 確定 | 日本の鉄道の事業者に向けたガイドラインです。国が定める推奨の基準にあたり、罰則で強いる法令の条文ではありません。 |  |  |  | 10 | 2026-12-31 | https://www.mlit.go.jp/tetudo/tetudo_fr1_000092.html ／ 本文 https://www.mlit.go.jp/tetudo/content/001998629.pdf |
| 物流分野（貨物自動車運送）における情報セキュリティ確保に係る安全ガイドライン (`truck`) | 第2版（2026年7月7日） | 確定 | 日本の貨物自動車運送の事業者に向けたガイドラインです。国が定める推奨の基準にあたり、罰則で強いる法令の条文ではありません。 |  |  |  | 10 | 2026-12-31 | https://www.mlit.go.jp/jidosha/content/002010708.pdf ／ 本文 https://www.mlit.go.jp/jidosha/content/002010708.pdf |
| ICH E6(R3) Good Clinical Practice (`e6r3`) | 2025年1月（Step 4） | 確定 | 医薬品の臨床試験に向けた国際的な指針です。守る義務になるかは、国ごとの取り込み方で決まります。 |  |  |  | 9 | 2026-12-31 | https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf ／ 本文 https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf |
| IMDRF/CYBER WG/N70FINAL:2023 Principles and Practices for the Cybersecurity of Legacy Medical Devices (`imdrf-n70`) | 2023年 | 確定 | 医療機器を作る会社と医療機関に向けた、古い機器についての国際的な推奨です。N60 を補う文書で、法令の義務ではありません。患者への害に範囲を絞っています。 |  |  |  | 9 | 2026-12-31 | https://www.mhlw.go.jp/content/11120000/001167236.pdf ／ 本文 https://www.mhlw.go.jp/content/11120000/001167236.pdf |
| 国土交通省 空港分野における情報セキュリティ確保に係る安全ガイドライン 第4版 (`mlitport`) | 2026年4月30日 | 確定 | 日本の空港の運営者などに向けた、推奨のガイドラインです。 |  |  |  | 8 | 2026-12-31 | https://www.mlit.go.jp/koku/content/20240425-kuko-CyberSecurity.pdf ／ 本文 https://www.mlit.go.jp/koku/content/20240425-kuko-CyberSecurity.pdf |
| 国土交通省 水道分野における情報セキュリティ確保に係る安全ガイドライン 第二版 (`mlitwater`) | 2026年5月13日 | 確定 | 日本の水道事業者などに向けた推奨のガイドラインです。文中で紹介される「技術的基準を定める省令」は、守る義務のある基準です。 |  |  |  | 8 | 2026-12-31 | https://www.mlit.go.jp/mizukokudo/watersupply/stf_seisakunitsuite_bunya_topics_bukyoku_kenkou_suido_kikikanri_sisin.0005.html ／ 本文 https://www.mlit.go.jp/mizukokudo/watersupply/content/002000475.pdf |
| CCSDS 355.0-B-2 Space Data Link Security Protocol (`sdls`) | 2022年7月 | 確定 | この方式で回線を守る宇宙機と地上の設備に向けた推奨標準です。採用は任意です。採用すると、shall の文に従います。 |  |  |  | 8 | 2026-12-31 | https://ccsds.org/publications/bluebooks/entry/3258/ ／ 本文 https://ccsds.org/wp-content/uploads/gravity_forms/5-448e85c647331d9cbaf66c096458bdd5/2025/01//355x0b2.pdf |
| 医薬品の臨床試験の実施の基準に関する省令（GCP 省令） (`gcpjp`) | 2026年5月1日施行の条文 | 確定 | 日本で医薬品の治験を依頼する事業者と、行う医療機関などに適用されます。 |  |  |  | 7 | 2026-12-31 | https://laws.e-gov.go.jp/law/409M50000100028 |
| 医薬品及び医薬部外品の製造管理及び品質管理の基準に関する省令（GMP 省令） (`gmpjp`) | 2026年5月1日施行の条文 | 確定 | 日本で医薬品などを製造する事業者に適用されます。化学品だけの工場には適用されません。 |  |  |  | 7 | 2026-12-31 | https://laws.e-gov.go.jp/law/416M60000100179 |
| 個人情報の保護に関する法律 (`l-privacy`) | 2026年11月2日施行の版 | 確定 | 日本で個人情報を扱う事業者などに義務を課す法律です。 |  |  |  | 7 | 2026-12-31 | https://laws.e-gov.go.jp/law/415AC0000000057 |
| 3GPP TS 33.501（5G のセキュリティの仕様） (`ts33501`) | V19.7.0（ETSI が2026年8月に発行） | 確定 | 5G の機器を作る会社と、網を運用する会社に向けた技術仕様です。 |  |  |  | 7 | 2026-12-31 | https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/ ／ 本文 https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/ts_133501v190700p.pdf |
| 高等教育機関の情報セキュリティ対策のためのサンプル規程集 (`univ-rules`) | 2025年度版 | 確定 | 日本の大学などが、自分の規程を作るための見本です。守る義務はありません。 |  |  |  | 7 | 2026-12-31 | https://www.nii.ac.jp/service/upload/sp-sample-2025.pdf ／ 本文 https://www.nii.ac.jp/service/upload/sp-sample-2025.pdf |
| SPARTA CM0044 Cyber-safe Mode (`cm0044`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 6 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0044 |
| 放送法施行規則 (`l-broadcast-r`) | 2026年9月28日施行の版 | 確定 | 日本の放送事業者に向けた省令です。放送の種類ごとに、当たる条文が違います。 |  |  |  | 6 | 2026-12-31 | https://laws.e-gov.go.jp/law/325M50080000010 |
| 医療機関におけるサイバーセキュリティ対策チェックリスト (`med-chk`) | 令和8年度版 | 確定 | 日本の医療機関と、医療情報システムを提供する事業者に向けた点検表です。立入検査で確かめます。 |  |  |  | 6 | 2026-12-31 | https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html ／ 本文 https://www.mhlw.go.jp/content/10808000/001716185.pdf |
| 港湾分野における情報セキュリティ確保に係る安全ガイドライン 導入編 (`port-ref`) | 第3版（2026年5月13日） | 確定 | 日本の港湾の事業者に向けたガイドラインです。国が定める推奨の基準にあたり、罰則で強いる法令の条文ではありません。読んだのは、背景説明資料と導入編です。対策の中身を書いた、経営者層編・セキュリティ責任者編・システム構築・運用者編・港湾管理者等編は読んでいません。 |  |  |  | 6 | 2026-12-31 | https://www.mlit.go.jp/kowan/kowan_cybersecurity.html ／ 本文 https://www.mlit.go.jp/kowan/content/001879956.pdf |
| CCSDS 355.1-B-1 SDLS Extended Procedures (`sdlsep`) | 2020年2月 | 確定 | この方式で回線を守る宇宙機と地上の設備に向けた推奨標準です。採用は任意です。採用すると、shall の文に従います。 |  |  |  | 6 | 2026-12-31 | https://ccsds.org/publications/bluebooks/entry/3259/ ／ 本文 https://ccsds.org/wp-content/uploads/gravity_forms/5-448e85c647331d9cbaf66c096458bdd5/2025/01//355x1b1.pdf |
| SPARTA（宇宙機への攻撃と対策の一覧） (`sparta`) | v4.0.1（2026年8月24日公開） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 6 | 2026-12-31 | https://sparta.aerospace.org/ |
| 内閣官房・内閣府 サイバー対処能力強化法等の施行について (`acdlaw`) | 2026年9月 | 確定 | 指定された基幹インフラ事業者（15分野258事業者）に、届出と報告の義務があります。資料は法律の説明で、条文ではありません。 |  |  |  | 5 | 2026-12-31 | https://www.cao.go.jp/cybersecurity/pdf/sekousetsumei.pdf ／ 本文 https://www.cao.go.jp/cybersecurity/pdf/sekousetsumei.pdf |
| SPARTA CM0014 Secure boot (`cm0014`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 5 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0014 |
| SPARTA CM0021 Software Digital Signature (`cm0021`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 5 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0021 |
| SPARTA CM0054 Two-Person Rule (`cm0054`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 5 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0054 |
| 金融庁 金融商品取引業者等向けの総合的な監督指針 (`fsasec`) | 2026年11月 | 確定 | 日本の証券会社などを監督するときの着眼点です。 |  |  |  | 5 | 2026-12-31 | https://www.fsa.go.jp/common/law/guide/kinyushohin/index.html ／ 本文 https://www.fsa.go.jp/common/law/guide/kinyushohin.pdf |
| 個人情報の保護に関する法律施行規則 (`l-privacy-r`) | 2026年6月14日施行の版 | 確定 | 日本で個人情報を扱う事業者などに向けた規則です。 |  |  |  | 5 | 2026-12-31 | https://laws.e-gov.go.jp/law/428M60020000003 |
| 電気通信事業法 (`l-telecom`) | 2026年5月27日施行の版 | 確定 | 日本の電気通信事業者に義務を課す法律です。 |  |  |  | 5 | 2026-12-31 | https://laws.e-gov.go.jp/law/359AC0000000086 |
| MITRE ATT&CK M0812 Safety Instrumented Systems (`m0812`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 5 | 2026-12-31 | https://attack.mitre.org/mitigations/M0812/ |
| CISA など AA22-131A Protecting Against Cyber Threats to Managed Service Providers and their Customers (`msp`) | 2022年5月11日 | 確定 | 運用を請け負う事業者と、その顧客に向けた、各国の当局の勧めです。守る義務はありません。 |  |  |  | 5 | 2026-12-31 | https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a |
| 人工衛星等の打上げ及び人工衛星の管理に関する法律 (`spacelaw`) | 2026年6月17日施行の条文 | 確定 | 日本の国内などの設備を使って、人工衛星を打ち上げる人と管理する人に適用されます。 |  |  |  | 5 | 2026-12-31 | https://laws.e-gov.go.jp/law/428AC0000000076 |
| 不正競争防止法 (`ucpl`) | 現行の条文（e-Gov 法令検索） | 確定 | 日本の法律です。営業秘密の定義と、侵害されたときの救済を定めます。 |  |  |  | 5 | 2026-12-31 | https://laws.e-gov.go.jp/law/405AC0000000047 |
| Amazon S3 Object Lock (`awslock`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 4 | 2026-12-31 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html |
| SPARTA CM0004 Development Environment Security (`cm0004`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 4 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0004 |
| SPARTA CM0031 Authentication (`cm0031`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 4 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0031 |
| SPARTA CM0033 Relay Protection (`cm0033`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 4 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0033 |
| SPARTA CM0034 Monitor Critical Telemetry Points (`cm0034`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 4 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0034 |
| EU 規則 2024/2847（サイバーレジリエンス法） (`cra`) | 2027年12月11日から適用（報告の義務は2026年9月11日から） | 確定 | EU の市場に、デジタルの要素を持つ製品を出す製造者などに適用されます。工場の中の守りの規則ではありません。 |  |  |  | 4 | 2026-12-31 | https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng |
| NIST IR 8323 Rev. 1 Foundational PNT Profile (`ir8323`) | 2023年1月（CSF 1.1 の番号を使う） | 確定 | 位置・航法・時刻（PNT）の情報を使う組織に向けた、任意のプロファイルです。 |  |  |  | 4 | 2026-12-31 | https://csrc.nist.gov/pubs/ir/8323/r1/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/ir/2023/NIST.IR.8323r1.pdf |
| 割賦販売法 (`l-card`) | 2025年6月1日施行の版 | 確定 | 日本で、クレジットカード番号などを扱う事業者（加盟店を含む）に義務を課す法律です。 |  |  |  | 4 | 2026-12-31 | https://laws.e-gov.go.jp/law/336AC0000000159 |
| EU 実施規則 2023/203（Part-IS） (`partis`) | 2026年2月22日から適用 | 確定 | EU の規則の下で認可を受けた運航・整備・訓練などの組織に適用されます。日本の国内だけの事業には、直接は適用されません。 |  |  |  | 4 | 2026-12-31 | https://eur-lex.europa.eu/eli/reg_impl/2023/203/oj/eng |
| 港湾分野における情報セキュリティ確保に係る安全ガイドライン 付属資料1（背景説明資料） (`port`) | 第3版（2026年5月13日） | 確定 | 日本の港湾の事業者に向けたガイドラインです。国が定める推奨の基準にあたり、罰則で強いる法令の条文ではありません。読んだのは、背景説明資料と導入編です。対策の中身を書いた、経営者層編・セキュリティ責任者編・システム構築・運用者編・港湾管理者等編は読んでいません。 |  |  |  | 4 | 2026-12-31 | https://www.mlit.go.jp/kowan/kowan_cybersecurity.html ／ 本文 https://www.mlit.go.jp/kowan/content/001879951.pdf |
| NIST SP 800-171 Rev. 3 Protecting Controlled Unclassified Information (`sp800-171`) | 2024年5月 | 確定 | 米国の連邦政府の管理対象の情報（CUI）を扱う、政府の外の組織に向けた要求です。ほかの組織は、参考として使えます。 |  |  |  | 4 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/171/r3/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r3.pdf |
| MITRE ATT&CK T1213 Data from Information Repositories (`t1213`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 4 | 2026-12-31 | https://attack.mitre.org/techniques/T1213/ |
| AWS SaaS の設計の基礎（顧客の分離） (`aws-iso`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 3 | 2026-12-31 | https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html |
| AWS CloudTrail の組織の証跡 (`aws-trail`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 3 | 2026-12-31 | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html |
| AWS Backup Vault Lock (`aws-vault`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 3 | 2026-12-31 | https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html |
| AWS Direct Connect Resiliency Toolkit (`awsdx`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 3 | 2026-12-31 | https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html |
| AWS Fault Isolation Boundaries: Static stability (`awsstatic`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 3 | 2026-12-31 | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/static-stability.html |
| Microsoft Learn Blob の変更できない保管 (`az-blob`) | 2026年8月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 3 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview |
| Microsoft Learn Microsoft Entra External ID (`az-ext`) | 2026年11月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 3 | 2026-12-31 | https://learn.microsoft.com/en-us/entra/external-id/customers/overview-customers-ciam |
| Microsoft Learn Azure Policy (`az-policy`) | 2025年3月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 3 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/governance/policy/overview |
| BCBS Principles for Operational Resilience (`bcbsres`) | 2021年3月 | 確定 | 銀行と、その監督当局に向けた原則です。 |  |  |  | 3 | 2026-12-31 | https://www.bis.org/bcbs/publ/d516.htm ／ 本文 https://www.bis.org/publications/202103-guidelines-principles-operational-resilience.pdf |
| C2PA Technical Specification（来歴の証明の仕様） (`c2pa`) | 2.5 | 確定 | この方式で来歴を付ける・確かめる製品に向けた技術仕様です。採用は任意です。 |  |  |  | 3 | 2026-12-31 | https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html |
| SPARTA CM0012 Software Bill of Materials (`cm0012`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0012 |
| SPARTA CM0029 TRANSEC (`cm0029`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0029 |
| SPARTA CM0030 Crypto Key Management (`cm0030`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0030 |
| SPARTA CM0032 On-board Intrusion Detection & Prevention (`cm0032`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0032 |
| CPMI-IOSCO Guidance on cyber resilience for financial market infrastructures (`cpmicyber`) | 2016年6月 | 確定 | 決済・清算・振替の仕組みを運営する組織（FMI）に向けた指針です。個々の銀行への要求ではありません。 |  |  |  | 3 | 2026-12-31 | https://www.bis.org/cpmi/publ/d146.htm ／ 本文 https://www.bis.org/publications/guidance-cyber-resilience-financial-market-infrastructures.pdf |
| ETSI EN 303 645 Cyber Security for Consumer Internet of Things: Baseline Requirements (`etsi303645`) | V3.1.3（2024年9月） | 確定 | 家庭向けの、つながる製品の規格です。使うかどうかは任意ですが、各国の制度が元にしています。 |  |  |  | 3 | 2026-12-31 | https://www.etsi.org/deliver/etsi_en/303600_303699/303645/ ／ 本文 https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf |
| FAPI 2.0 Security Profile (`fapi2`) | OpenID Foundation、2025年2月（最終） | 確定 | 高い安全を求める API の連携に向けた技術仕様です。採用は任意で、採用すると shall の文に従います。 |  |  |  | 3 | 2026-12-31 | https://openid.net/specs/fapi-security-profile-2_0-final.html |
| 重要電子計算機に対する不正な行為による被害の防止に関する法律 (`l-cyber`) | 2026年10月1日施行の版 | 確定 | 第4条と第5条は、特別社会基盤事業者に義務を課します。同じ業界の会社でも、指定されていなければ当たりません。 |  |  |  | 3 | 2026-12-31 | https://laws.e-gov.go.jp/law/507AC0000000042 |
| 事業用電気通信設備規則 (`l-telecom-e`) | 2026年11月1日施行の版 | 確定 | 日本の電気通信事業者の設備の技術基準です。設備の種類ごとに、当たる条文が違います。 |  |  |  | 3 | 2026-12-31 | https://laws.e-gov.go.jp/law/360M50001000030 |
| 電気通信事業法施行規則 (`l-telecom-r`) | 2026年11月1日施行の版 | 確定 | 日本の電気通信事業者に向けた省令です。 |  |  |  | 3 | 2026-12-31 | https://laws.e-gov.go.jp/law/360M50001000025 |
| MITRE ATT&CK M0953 Data Backup (`m0953`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://attack.mitre.org/mitigations/M0953/ |
| 医療情報システムの安全管理に関するガイドライン 第7.0版 経営管理編 (`med-kei`) | 第7.0版 | 確定 | 日本の医療機関などに向けたガイドラインです。遵守事項は、法令への対応として行うことを示しています。 |  |  |  | 3 | 2026-12-31 | https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html ／ 本文 https://www.mhlw.go.jp/content/10808000/001716291.pdf |
| 医療情報システムの安全管理に関するガイドライン 第7.0版 企画管理編 (`med-kik`) | 第7.0版（2026年5月） | 確定 | 日本の医療機関などに向けたガイドラインです。遵守事項は、法令への対応として行うことを示しています。 |  |  |  | 3 | 2026-12-31 | https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html ／ 本文 https://www.mhlw.go.jp/content/10808000/001716292.pdf |
| PCI SSC 決済ページの安全と、カード情報の盗み取りを防ぐ手引きの案内 (`pci-skim`) | 2025年3月 | 確定 | カード情報を扱う加盟店とサービス事業者に向けた、PCI DSS の要求の補足の案内です。 |  |  |  | 3 | 2026-12-31 | https://blog.pcisecuritystandards.org/new-information-supplement-payment-page-security-and-preventing-e-skimming |
| 衛星リモートセンシング記録の適正な取扱いの確保に関する法律 (`rsact`) | 2025年6月1日施行の条文 | 確定 | 国内の無線設備で、細かく見える観測の装置を使う人と、その記録を持つ人に適用されます。対象の装置は、内閣府令の基準で決まります。 |  |  |  | 3 | 2026-12-31 | https://laws.e-gov.go.jp/law/428AC0000000077 |
| SLSA Build Track（作る工程の信頼の段階） (`slsa`) | v1.2 | 確定 | ソフトを作る組織に向けた、業界の仕様です。採用は任意です。 |  |  |  | 3 | 2026-12-31 | https://slsa.dev/spec/v1.2/build-track-basics |
| NIST SP 1800-24 Securing PACS (`sp1800-24`) | 2020年12月 | 確定 | 医用画像の保管の仕組みを守る、実装の見本です。任意で使えます。 |  |  |  | 3 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/1800/24/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-24.pdf |
| NIST SP 800-223 High-Performance Computing Security Architecture (`sp800-223`) | 2024年2月 | 確定 | 計算機を集めた大きな計算環境に向けた、参照の構成です。任意で使えます。 |  |  |  | 3 | 2026-12-31 | https://csrc.nist.gov/pubs/sp/800/223/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-223.pdf |
| MITRE ATT&CK T1078 Valid Accounts (`t1078`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://attack.mitre.org/techniques/T1078/ |
| MITRE ATT&CK T1195 Supply Chain Compromise (`t1195`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://attack.mitre.org/techniques/T1195/ |
| MITRE ATT&CK T1199 Trusted Relationship (`t1199`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://attack.mitre.org/techniques/T1199/ |
| MITRE ATT&CK T1566 Phishing (`t1566`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://attack.mitre.org/techniques/T1566/ |
| MITRE ATT&CK T1567 Exfiltration Over Web Service (`t1567`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 3 | 2026-12-31 | https://attack.mitre.org/techniques/T1567/ |
| TSA Security Directive 1580/82-2022-01E (`tsa`) | 2026年5月3日発効、2027年5月2日まで | 確定 | 米国で指定された鉄道事業者に義務を課す指令です。日本の事業者には当たりません。考え方の参考として引きます。 |  |  |  | 3 | 2026-12-31 | https://www.tsa.gov/sites/default/files/signed_security_directive_1580_82-2022-01e_and_transmittal_memo_508c.pdf ／ 本文 https://www.tsa.gov/sites/default/files/signed_security_directive_1580_82-2022-01e_and_transmittal_memo_508c.pdf |
| NIST AI 100-4 Reducing Risks Posed by Synthetic Content (`ai100-4`) | 2024年11月 | 確定 | 合成された内容への対策の技術をまとめた報告書です。要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content ／ 本文 https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf |
| AWS WAF のアカウント乗っ取りの対策 (`aws-atp`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html |
| AWS Verified Permissions (`aws-avp`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html |
| AWS Cognito (`aws-cognito`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html |
| AWS Shield (`aws-shield`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html |
| AWS Well-Architected 信頼性の柱 REL13-BP02 (`awsdr`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html |
| AWS CloudHSM (`awshsm`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html |
| AWS IoT SiteWise (`awssw`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://docs.aws.amazon.com/iot-sitewise/latest/userguide/what-is-sitewise.html |
| Microsoft Learn Defender for IoT (`az-iot`) | 2025年1月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/defender-for-iot/organizations/overview |
| Microsoft Learn 多数の顧客を収める形 (`az-mt`) | 2025年6月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models |
| Microsoft Learn Azure Operator Nexus (`az-nexus`) | 2023年2月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/operator-nexus/overview |
| Azure IoT Operations (`aziot`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations |
| Azure Backup の不変のコンテナー (`azvault`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept |
| Azure Blob Storage の不変ストレージ (`azworm`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 2 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview |
| SPARTA CM0002 COMSEC (`cm0002`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0002 |
| EU 規則 2022/2554（DORA） (`dora`) | 2025年1月17日から適用 | 確定 | EU の金融機関と、金融機関を支える ICT の提供者に適用されます。EU で事業をしなければ、参考として読みます。 |  |  |  | 2 | 2026-12-31 | https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng |
| 経済安全保障推進法の基幹インフラ制度 (`econsec`) | 内閣府の公式ページ（2026年11月18日の更新まで確認） | 更新が続く | 国が指定した基幹インフラ事業者に、重要設備の導入などの事前の届出を求める制度の案内です。 |  |  |  | 2 | 2026-12-31 | https://www.cao.go.jp/keizai_anzen_hosho/suishinhou/infra/infra.html |
| 文部科学省 教育委員会のサイバーセキュリティについての資料 (`edu-rule`) | 2026年6月30日 | 確定 | 日本の教育委員会に向けた説明の資料です。 |  |  |  | 2 | 2026-12-31 | https://www.mext.go.jp/content/20260630-mxt_shuukyo01-000050664_3.pdf ／ 本文 https://www.mext.go.jp/content/20260630-mxt_shuukyo01-000050664_3.pdf |
| IMO MSC-FAL.1/Circ.3/Rev.4 Guidelines on maritime cyber risk management (`imo`) | Rev.4（2026年5月28日） | 確定 | 海運に関わるすべての組織に向けた、国際海事機関の勧めです。 |  |  |  | 2 | 2026-12-31 | https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC-FAL.1-Circ.3-Rev.4.pdf ／ 本文 https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC-FAL.1-Circ.3-Rev.4.pdf |
| NIST IR 8183 Rev. 1 CSF Manufacturing Profile (`ir8183`) | 2020年10月（CSF 1.1 の番号を使う） | 確定 | 製造業に向けた、任意のプロファイルです。規制ではありません。 |  |  |  | 2 | 2026-12-31 | https://csrc.nist.gov/pubs/ir/8183/r1/final ／ 本文 https://nvlpubs.nist.gov/nistpubs/ir/2020/NIST.IR.8183r1.pdf |
| 放送法 (`l-broadcast`) | 2025年10月1日施行の版 | 確定 | 日本の放送事業者に義務を課す法律です。 |  |  |  | 2 | 2026-12-31 | https://laws.e-gov.go.jp/law/325AC0000000132 |
| 割賦販売法施行規則 (`l-card-r`) | 2025年6月24日施行の版 | 確定 | 日本で、クレジットカード番号などを扱う事業者に向けた省令です。 |  |  |  | 2 | 2026-12-31 | https://laws.e-gov.go.jp/law/336M50000400095 |
| 医療法施行規則 (`l-medical-r`) | 2026年10月1日施行の版 | 確定 | 日本の病院・診療所などの管理者に向けた省令です。 |  |  |  | 2 | 2026-12-31 | https://laws.e-gov.go.jp/law/323M40000100050 |
| 番号法（行政手続における特定の個人を識別するための番号の利用等に関する法律） (`l-mynumber`) | 2026年10月1日施行の版 | 確定 | 日本で、個人番号を扱う行政機関などと事業者に義務を課す法律です。 |  |  |  | 2 | 2026-12-31 | https://laws.e-gov.go.jp/law/425AC0000000027 |
| 貨物自動車運送事業輸送安全規則 (`l-truck-r`) | 2026年4月1日施行の版 | 確定 | 日本の貨物自動車運送事業者に向けた省令です。第2条の5第2項のサイバーセキュリティの義務は、国土交通大臣が指定した事業者に限られます。 |  |  |  | 2 | 2026-12-31 | https://laws.e-gov.go.jp/law/402M50000800022 |
| MITRE ATT&CK M0801 Access Management (`m0801`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/mitigations/M0801/ |
| MITRE ATT&CK M0930 Network Segmentation (`m0930`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/mitigations/M0930/ |
| MITRE ATT&CK M0937 Filter Network Traffic (`m0937`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/mitigations/M0937/ |
| PCI SSC FAQ 1588（SAQ A の条件とスクリプト） (`pci-faq`) | 公開中の版 | 更新が続く | 自己問診票 SAQ A を使う、ネットショップの加盟店に向けた答えです。 |  |  |  | 2 | 2026-12-31 | https://www.pcisecuritystandards.org/faqs/1588/ |
| RFC 7593 The eduroam Architecture for Network Roaming (`rfc7593`) | 2015年9月、情報提供の文書 | 確定 | 大学などの無線 LAN を相互に使う仕組みの説明です。標準の仕様ではありません。 |  |  |  | 2 | 2026-12-31 | https://www.rfc-editor.org/rfc/rfc7593.html |
| 衛星リモートセンシング記録の適正な取扱いの確保に関する法律施行規則 (`rsrule`) | 2025年5月30日施行の条文 | 確定 | 同じ名前の法律の許可を受ける人と、その記録を持つ人に適用されます。 |  |  |  | 2 | 2026-12-31 | https://laws.e-gov.go.jp/law/429M60000002041 |
| MITRE ATT&CK T0831 Manipulation of Control (`t0831`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T0831/ |
| MITRE ATT&CK T0880 Loss of Safety (`t0880`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T0880/ |
| MITRE ATT&CK T0883 Internet Accessible Device (`t0883`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T0883/ |
| MITRE ATT&CK T1486 Data Encrypted for Impact (`t1486`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T1486/ |
| MITRE ATT&CK T1539 Steal Web Session Cookie (`t1539`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T1539/ |
| MITRE ATT&CK T1565 Data Manipulation (`t1565`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T1565/ |
| MITRE ATT&CK T1657 Financial Theft (`t1657`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 2 | 2026-12-31 | https://attack.mitre.org/techniques/T1657/ |
| AWS Direct Connect (`aws-dx`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html |
| AWS IoT Greengrass (`aws-gg`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/greengrass/v2/developerguide/what-is-iot-greengrass.html |
| AWS CloudHSM (`aws-hsm`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html |
| AWS HealthImaging (`aws-img`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/healthimaging/latest/devguide/what-is.html |
| AWS Elemental MediaConnect (`aws-mc`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/mediaconnect/latest/ug/what-is.html |
| AWS CloudFront から S3 への入口の制限 (`aws-oac`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html |
| AWS Parallel Computing Service (`aws-pcs`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/pcs/latest/userguide/what-is-service.html |
| AWS Signer (`aws-signer`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/signer/latest/developerguide/Welcome.html |
| AWS IoT SiteWise (`aws-sw`) | 更新が続く製品の文書 | 更新が続く | AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/iot-sitewise/latest/userguide/what-is-sitewise.html |
| AWS Payment Cryptography (`awspay`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 1 | 2026-12-31 | https://docs.aws.amazon.com/payment-cryptography/latest/userguide/what-is.html |
| Microsoft Learn Front Door の WAF の自動操作の対策 (`az-bot`) | 2022年11月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/waf-front-door-policy-configure-bot-protection |
| Microsoft Learn Azure DDoS Protection (`az-ddos`) | 2026年10月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview |
| Microsoft Learn DICOM service (`az-dicom`) | 2025年7月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/healthcare-apis/dicom/overview |
| Microsoft Learn ExpressRoute (`az-er`) | 2026年8月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction |
| Microsoft Learn Azure Front Door (`az-fd`) | 2026年8月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview |
| Microsoft Learn Front Door と Private Link (`az-fdpl`) | 2025年9月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/frontdoor/private-link |
| Microsoft Learn Azure CycleCloud (`az-hpc`) | 2026年9月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/cyclecloud/overview |
| Microsoft Learn Managed HSM (`az-hsm`) | 2026年11月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview |
| Microsoft Learn Azure IoT Operations (`az-iotops`) | 2026年11月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations |
| Microsoft Learn Azure Backup の変更できない保管庫 (`az-vault`) | 2026年12月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept |
| Microsoft Learn Azure Virtual Desktop (`az-vd`) | 2025年1月に更新された版 | 更新が続く | Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/virtual-desktop/overview |
| Azure ExpressRoute の高可用の設計 (`azer`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/expressroute/designing-for-high-availability-with-expressroute |
| Azure Key Vault Managed HSM (`azhsm`) | 公式ドキュメント（2026年12月31日に確認） | 更新が続く | サービスの提供者による製品の説明です。規格や法令の要求ではありません。 |  |  |  | 1 | 2026-12-31 | https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview |
| 33 CFR Part 101 Subpart F（米国の海事のサイバー対策の規則） (`cfr101`) | 2026年12月31日時点の条文 | 更新が続く | 米国籍の船と、米国の港の施設などの事業者に義務を課す規則です。外国籍の船には当たりません。 |  |  |  | 1 | 2026-12-31 | https://www.ecfr.gov/current/title-33/chapter-I/subchapter-H/part-101/subpart-F |
| SPARTA CM0055 Secure Command Mode(s) (`cm0055`) | v4.0.1（2026年8月） | 更新が続く | 宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://sparta.aerospace.org/countermeasures/CM0055 |
| DICOM PS3.15 Security and System Management Profiles (`dicom15`) | 現行版（更新が続く） | 更新が続く | 医用画像をやり取りする機器とソフトに向けた規格です。どの方式に対応するかは、製品ごとに宣言します。 |  |  |  | 1 | 2026-12-31 | https://dicom.nema.org/medical/dicom/current/output/html/part15.html |
| 基幹インフラ制度に関する法令改正の概要（内閣府の説明会資料） (`econsec-r`) | 2026年10月2日時点 | 確定 | 国が指定した基幹インフラ事業者に、重要設備の導入などの事前の届出を求める制度の説明です。 |  |  |  | 1 | 2026-12-31 | https://www.cao.go.jp/keizai_anzen_hosho/suishinhou/infra/infra.html ／ 本文 https://www.cao.go.jp/keizai_anzen_hosho/suishinhou/infra/doc/infra_setsumeikai_2.pdf |
| 教育情報セキュリティポリシーに関するガイドライン (`edu-policy`) | 令和7年3月。2026年12月に改定の案が出ています。本教材は確定版を使います。 | 確定 | 日本の公立の小中高校などの設置者（地方公共団体）に向けたガイドラインです。大学は対象ではありません。 |  |  |  | 1 | 2026-12-31 | https://www.mext.go.jp/content/20250325-mxt_jogai01-100003157_1.pdf ／ 本文 https://www.mext.go.jp/content/20250325-mxt_jogai01-100003157_1.pdf |
| 総務省 機器の廃棄・データ消去についての補足 (`gov-erase`) | 2026年3月16日 | 確定 | 日本の地方公共団体に向けた、ガイドラインの改定の補足の資料です。 |  |  |  | 1 | 2026-12-31 | https://www.soumu.go.jp/main_content/001066789.pdf ／ 本文 https://www.soumu.go.jp/main_content/001066789.pdf |
| 政府機関等のサイバーセキュリティ対策のための統一規範 (`gov-kihan`) | 2026年9月14日改定。2026年10月1日から施行されています。 | 確定 | 国の行政機関・独立行政法人・指定法人に向けた規範です。地方公共団体は、対象に挙がっていません。 |  |  |  | 1 | 2026-12-31 | https://www.cyber.go.jp/policy/group/general/kijun.html ／ 本文 https://www.cyber.go.jp/pdf/policy/general/kihanr7.pdf |
| 総務省 今年度のガイドラインの改定方針について (`gov-next`) | 2026年9月9日の会議資料。決まった要求ではなく、検討の途中の案です。 | 草案 | 日本の地方公共団体のガイドラインを直す方針を話し合う資料です。 |  |  |  | 1 | 2026-12-31 | https://www.soumu.go.jp/main_content/001094220.pdf ／ 本文 https://www.soumu.go.jp/main_content/001094220.pdf |
| IMO 決議 MSC.428(98) (`imo428`) | 2017年6月16日採択 | 確定 | 各国の海事の当局に向けた決議です。船の安全管理の仕組みに、サイバーの危険を入れるよう促します。 |  |  |  | 1 | 2026-12-31 | https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/Resolution%20MSC.428(98).pdf ／ 本文 https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/Resolution%20MSC.428(98).pdf |
| IPA セキュリティ要件適合評価及びラベリング制度（JC-STAR） (`jcstar`) | 公式ページ（2026年12月31日に確認） | 更新が続く | IoT 製品の会社が申請し、合うと認められた製品にラベルが付く制度です。公式ページに、市場へ出す条件だという説明は見つかりませんでした。 |  |  |  | 1 | 2026-12-31 | https://www.ipa.go.jp/security/jc-star/index.html |
| 地方自治法 (`l-local`) | 2026年12月3日施行の版 | 確定 | 日本の地方公共団体に向けた法律です。 |  |  |  | 1 | 2026-12-31 | https://laws.e-gov.go.jp/law/322AC0000000067 |
| MITRE ATT&CK M0807 Network Allowlists (`m0807`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/mitigations/M0807/ |
| MITRE ATT&CK M0934 Limit Hardware Installation (`m0934`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/mitigations/M0934/ |
| MITRE ATT&CK M0947 Audit (`m0947`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/mitigations/M0947/ |
| EU 機械規則 2023/1230 (`machreg`) | 2027年1月から適用（一部は先に適用ずみ） | 確定 | EU の市場に出す機械と、その製造者に適用されます。自社の工場で使うだけの日本の設備には、直接は適用されません。 |  |  |  | 1 | 2026-12-31 | https://eur-lex.europa.eu/eli/reg/2023/1230/oj/eng |
| EU 指令 2022/2555（NIS2） (`nis2`) | 2022年12月 | 確定 | EU の加盟国が国内法にして適用します。日本の国内だけの事業には、直接は適用されません。 |  |  |  | 1 | 2026-12-31 | https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng |
| 英国 つながる消費者向け製品のセキュリティの規則（政府の案内） (`psti`) | 2025年3月17日更新 | 確定 | 英国の消費者に、つながる製品を売る製造者・輸入者・販売者に適用されます。2024年4月29日から適用されています。 |  |  |  | 1 | 2026-12-31 | https://www.gov.uk/guidance/regulations-consumer-connectable-product-security |
| MITRE ATT&CK T0822 External Remote Services (`t0822`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T0822/ |
| MITRE ATT&CK T0826 Loss of Availability (`t0826`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T0826/ |
| MITRE ATT&CK T0843 Program Download (`t0843`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T0843/ |
| MITRE ATT&CK T0859 Valid Accounts (`t0859`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T0859/ |
| MITRE ATT&CK T0882 Theft of Operational Information (`t0882`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T0882/ |
| MITRE ATT&CK T1133 External Remote Services (`t1133`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T1133/ |
| MITRE ATT&CK T1498 Network Denial of Service (`t1498`) | v20 系（2026年12月に確認） | 更新が続く | 実際の攻撃で観測された手口と対策の、公開の知識集です。規制ではなく、使うかどうかは任意です。 |  |  |  | 1 | 2026-12-31 | https://attack.mitre.org/techniques/T1498/ |
| IACS UR E27 Cyber resilience of on-board systems and equipment (`ur-e27`) | Rev.1（2023年9月） | 確定 | 国際船級協会連合の統一の要求です。UR E26 の対象の船に載せる、機器とシステムに当てます。 |  |  |  | 1 | 2026-12-31 | https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/05/29103853/UR-E27-Rev.1-Sep-2023-CLN.pdf ／ 本文 https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/05/29103853/UR-E27-Rev.1-Sep-2023-CLN.pdf |
<!-- /自動 -->

## 2. 通信の決まり（図の線の札）

仕様は、方式の中身を定めたもの。「この線に使うこと」を求めた根拠ではない。どの方式を選ぶかは、本教材の設計。
仕様の番号がないものは、方式が製品や設備ごとに違うため、名前と意味だけを定めた。

<!-- 自動:通信 -->
| 名前 | 仕様 | 版と状態 | 注意 | URL |
|---|---|---|---|---|
| HTTPS | RFC 9110：HTTP を TLS で守った通信 | HTTP の意味は RFC 9110（2022年6月、インターネット標準）。守りは TLS 1.3 | — | https://www.rfc-editor.org/info/rfc9110/ |
| TLS | RFC 9846：TLS 1.3 | 2026年7月、提案標準 | RFC 8446 を置き換えた版です。古い資料は RFC 8446 を引いています。 | https://www.rfc-editor.org/info/rfc9846/ |
| 相互 TLS | RFC 9846：TLS で、両側が証明書を示す使い方 | TLS 1.3 は RFC 9846（2026年7月） | — | https://www.rfc-editor.org/info/rfc9846/ |
| OIDC | OpenID Foundation：OpenID Connect Core 1.0 | 確定した仕様 | — | https://openid.net/specs/openid-connect-core-1_0.html |
| SAML | OASIS：SAML 2.0 | 2005年3月、OASIS 標準 | — | https://www.oasis-open.org/standard/saml/ |
| OAuth | RFC 6749：OAuth 2.0 | 2012年10月、提案標準 | 安全に使う条件は RFC 9700（2025年1月、BCP 240）が更新しています。OAuth は認可の仕組みで、認証の仕組みではありません。 | https://www.rfc-editor.org/info/rfc6749/ |
| SCIM | RFC 7644：SCIM 2.0 | 2015年9月、提案標準 | RFC 9865 と RFC 9967 が一部を更新しています。 | https://www.rfc-editor.org/info/rfc7644/ |
| Kerberos | RFC 4120：Kerberos V5 | 2005年7月、提案標準 | 多くの RFC が更新しています。古い暗号の方式は使いません。 | https://www.rfc-editor.org/info/rfc4120/ |
| LDAP | RFC 4511：LDAP | 2006年6月、提案標準 | 図の線は、TLS で守る使い方だけを想定しています。 | https://www.rfc-editor.org/info/rfc4511/ |
| RADIUS | RFC 2865：RADIUS | 2000年6月、ドラフト標準 | 通信の守りが弱いため、TLS で包む方式（RFC 6614、実験的）などと組み合わせます。 | https://www.rfc-editor.org/info/rfc2865/ |
| 802.1X | IEEE 802.1：IEEE 802.1X（接続口ごとの認証） | IEEE Std 802.1X-2020（2026年に正誤の版1） | — | https://standards.ieee.org/ieee/802.1X/7345/ |
| syslog | RFC 5424：syslog | 2009年3月、提案標準 | TLS で送る方式は RFC 5425 です。使う暗号は RFC 9662（2024年10月）が更新しました。 | https://www.rfc-editor.org/info/rfc5424/ |
| IPFIX | RFC 7011：IPFIX（通信の流れの記録） | 2013年9月、インターネット標準 | — | https://www.rfc-editor.org/info/rfc7011/ |
| OTLP | OpenTelemetry：OTLP（計測の値と記録の送信） | 1.12.0（記録・計測・追跡の信号は安定版） | — | https://opentelemetry.io/docs/specs/otlp/ |
| TAXII | OASIS：TAXII 2.1（脅威情報の受け渡し） | 2021年6月、OASIS 標準 | — | https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html |
| CAEP | OpenID Foundation：CAEP 1.0（認証した後の変化の通知） | 2025年8月、最終の仕様 | — | https://openid.net/specs/openid-caep-1_0-final.html |
| SSH | RFC 4253：SSH | 2006年1月、提案標準 | 使う暗号は、後の RFC（9142 など）が更新しています。ファイルの転送（SFTP）も SSH の上で動きます。 | https://www.rfc-editor.org/info/rfc4253/ |
| RDP | Microsoft の公開仕様 MS-RDPBCGR：リモートデスクトップの通信 | 公開の仕様 | — | https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdpbcgr/5073f4ed-1e93-45e1-b039-6e30c385867c |
| IPsec | RFC 4301：IPsec | 2005年12月、提案標準 | — | https://www.rfc-editor.org/info/rfc4301/ |
| SMTP | RFC 3207：メールの送信を TLS で守る拡張 | 2002年2月、提案標準 | 送り主のなりすましの対策は DMARC（RFC 9989、2026年5月）です。以前の RFC 7489 は廃止されました。 | https://www.rfc-editor.org/info/rfc3207/ |
| 通信の写し | 網の機器が、流れる通信を写して渡す | — | — | — |
| 電話 | 声での連絡 | — | — | — |
| OPC UA | OPC Foundation：OPC UA（産業用の機器の通信） | 第2部がセキュリティのモデル | — | https://reference.opcfoundation.org/specs/OPC-10000-2 |
| SQL | 製品ごとの仕様：DB への問い合わせ（製品ごとの通信を TLS で守る） | 問い合わせの言葉は ISO/IEC 9075。通信の方式は製品ごとに違う | — | — |
| SMB | Microsoft の公開仕様 MS-SMB2：SMB（ファイルの共有） | 公開の仕様 | 版3以降の暗号を使う形だけを想定しています。古い版は止めます。 | https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-smb2/ |
| DNS | RFC 1035：名前解決 | 1987年11月、インターネット標準 | 答えの改ざんの検知には DNSSEC（RFC 9364）を使います。 | https://www.rfc-editor.org/info/rfc1035/ |
| SDLS | CCSDS 355.0-B-2：宇宙機との回線の、認証と暗号の決まり | 2022年7月、推奨標準 | 指令の回線には、認証だけの使い方もあります。 | https://ccsds.org/publications/bluebooks/entry/3258/ |
| 機内の通信 | 機体の中の部品どうしの通信。方式は機体ごとに違う | — | — | — |
| 業界の電文 | 業界や決済の網が決めた形式の電文。版と守り方は、網ごとの規則で確かめる | — | — | — |
| 産業用の通信 | 制御機器の通信（Modbus、DNP3、メーカー独自の方式など）。認証のない古い方式も多い | — | — | — |
| 機体へのデータ | 機体に載せるソフトとデータの受け渡し。方式は機種ごとに違う | — | — | — |
| 地上と機体の通信 | 運航の情報を機体と交わす無線の通信。方式は機体と空域で違う | — | — | — |
| 持ち運びの媒体 | 検査した媒体で、人が運ぶ | — | — | — |
| 一方向の通信 | 一方向の装置で、片側にだけ流す通信 | — | — | — |
| 画面転送 | 画面の絵と操作だけを TLS で送る方式。ファイルは手元に届かない（製品ごとに名前が違う） | — | — | — |
| ファイルの受け渡し | 測定機器の共有フォルダなどから、受け口が読み取る方式。機器ごとに違い、専用の網の中だけで使う | — | — | — |
| 5G の無線 | 3GPP TS 33.501：端末と基地局の間の無線 | V19.7.0（2026年8月） | — | https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/ |
| 5G の網どうし | 3GPP TS 33.501：5G の事業者どうしの制御の通信（N32） | V19.7.0（2026年8月） | — | https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/ |
| DICOM | DICOM PS3.15：医用画像の受け渡し | 現行版。TLS で守る使い方を附属書 B で決めている | — | https://dicom.nema.org/medical/dicom/current/output/html/part15.html |
| 映像の信号 | 局の中の映像と音声の信号。方式は設備ごとに違う | — | — | — |
| 現場の通信 | 信号・荷役・船の設備などの専用の通信。方式は設備ごとに違う | — | — | — |
| 媒体での搬入 | ファイルを、検査した媒体で人が運ぶ | — | — | — |
<!-- /自動 -->

## 3. アイコン

| 種類 | 出所と版 | 使える条件 | 使い方 |
|---|---|---|---|
| Fluent UI System Icons | Microsoft、`@fluentui/svg-icons` 1.1.345、https://github.com/microsoft/fluentui-system-icons | MIT License。条文は `icons/LICENSE-fluent.txt` | 使う分の形だけを `js/icons.js` に写した。色は文字の色に合わせる |
| AWS Architecture Icons | 2026-07-31 の配布物、https://aws.amazon.com/architecture/icons/ | 構成図に使える。アイコン集としての再配布はしない | 使う図の分だけを `icons/aws/` に写した |
| Azure のアイコン | V25（2026年11月）、https://learn.microsoft.com/azure/architecture/icons/ | 構成図・研修の資料・文書に使える。切り抜き・反転・回転・変形をしない | 同じく `icons/az/` |
| Microsoft Entra のアイコン | 2023年10月の配布物、https://learn.microsoft.com/entra/architecture/architecture-icons | Azure のアイコンと同じ | 同じく `icons/entra/` |

製品の名前とアイコンは、それぞれの会社の商標。図の中でその製品を指すためだけに使う。使った図の注に、配布物の版を書く。
公式のアイコンと Fluent は、1枚の図に混ぜない。Google Cloud の図は、Fluent の一般の部品のアイコンで描いた。

## 4. 本文を確かめられていないもの

### 確かめられなかった理由

| 文書や内容 | 理由 | 画面での扱い |
|---|---|---|
| 各国のデータの移転と、従業員の監視の決まり | 法令の原文を確かめていない。EU の規則は、公式サイトから本文を取得できなかった | 国ごとの要件は書いていない |
| CIS Benchmarks のうち、Microsoft 365 の 8.0.0、Google Cloud、EKS・AKS・GKE の各版 | AWS 7.1.0・Azure 7.0.0・Kubernetes 2.1.0・Microsoft 365 7.0.0・Windows Server 2022 5.1.1 は本文を読んだ。ほかは読んでいない。Windows Server 2022 は、公式の一覧に 5.1.0 と載っていて、食い違いの理由は確かめられなかった | 読んだ版だけを、番号・PDF のページ・短い要旨で引いた。題名の一覧・手順・設定値の表は載せない。PDF は再配布できないため、製品別の案内のページへリンクした。版の差は A-22 に書いた |
| AWS Security Hub CSPM が対応する CIS の最新の版 | 使った提供元のページだけでは、最新の版まで確かめられなかった | A-22 で、使う日に確かめるよう書いた |
| Google Cloud の記録の保存の日数 | 提供元の別のページにある値で、確かめていない | A-19 で日数を書いていない |
| Databricks の目録と AWS の目録の間で、行と列の制限が引き継がれるか | 公式の文書で確かめられなかった | F-70 で、つなぐ前に試すよう書いた |
| 経済産業省「民間宇宙システムにおけるサイバーセキュリティ対策ガイドライン」の添付資料1〜3 | 本編（Ver 2.0）は本文を読んだ。別のファイルの添付資料は読んでいない | 本編だけを根拠にした。添付資料の中身は引いていない |
| 経済産業省「工場システムにおけるサイバー・フィジカル・セキュリティ対策ガイドライン」の Appendix「スマート化を進める上でのポイント」 | 本編（Ver 1.1）は本文を読んだ。別の文書の Appendix は読んでいない | 本編だけを根拠にした。Appendix の中身は引いていない |
| 電力制御システム・スマートメーターのガイドライン（JESC Z0004・Z0003） | 公式の一覧で、番号と年だけを確かめた | 中身は引いていない |
| FISC の安全対策基準、PCI DSS、Swift の CSCF | 有償か、利用の条件への同意が要る。または本文を取得できなかった | 項目の番号は引いていない |
| ISMAP の管理基準と、登録の一覧の中身 | 自動の取得が断られたか、応答がなかった | 番号は引いていない。統一基準とガイドラインが ISMAP について書いた所だけを引いた |
| 政府機関等のガイドラインの、各回の改定で変わった所 | 2025年7月の版と2026年10月の版を比べた。間の2つの版（2025年9月、2026年6月）の本文は読んでいない | 多要素認証の変更は、どの回かを書いていない。ほかは、改定履歴の題と合う所だけ「2026年6月の改定で強化」と書いた |
| 総務省の自治体向けガイドラインの本体の、引いていない節 | 令和8年3月版の本文のうち、引いた節とその前後だけを読んだ。全422ページは通して読んでいない | 引いた節のページだけを書いた |
| クレジットカード・セキュリティガイドライン 6.1版の附属文書（セキュリティ対策導入ガイドなど） | 本編は本文を読んだ。別のファイルの附属文書は読んでいない | 本編だけを根拠にした。附属文書の中身は引いていない |
| 国際船級協会連合の UR E26・E27 に、Rev.1 より新しい版があるか | Rev.1 の本文は読んだ。公開元の一覧では、最新の版を確かめられなかった | Rev.1 を根拠にし、I-56-4 で、契約の前に確かめるよう書いた |
| EU 指令 2022/2555 の第23条（重大な出来事の報告の期限） | 実施規則 2024/2690 の本文は読んだ。元の指令の第23条は確かめていない | I-57-4 で、期限の数字を書いていない |
| EBU R 143 第3版の点検表（表計算ファイル） | 勧告の PDF は本文を読んだ。別のファイルの点検表は開いていない | 勧告の PDF だけを根拠にした |
| 港湾分野の安全ガイドライン 第3版の本編のうち、経営者層編・セキュリティ責任者編・システム構築・運用者編・港湾管理者等編 | 背景説明資料と導入編は読んだ。別のファイルの4つの編は読んでいない | 背景説明資料と導入編だけを根拠にした。適用の範囲に、読んでいない編を書いた |
| IMDRF N60 に、2020年3月の版より新しい版があるか | 2020年3月の版の本文は読んだ。公開元の一覧では、最新の版を確かめられなかった | 2020年3月の版を根拠にした |
| 教育情報セキュリティポリシーのガイドラインの改定案（2026年12月） | 草案のため | 確定版（令和7年3月）を根拠にした |
| AWS IoT Greengrass で、切断中にためられる量 | 公式の説明で確かめられなかった | 値を書いていない |

### 画面で「未確認」と示した所

<!-- 自動:未確認 -->
| 図 | 画面の文 |
|---|---|
| A-06 | 各国のデータの移転の決まりは、法令の本文を確かめていないため、国ごとの要件は書いていません。 |
| A-08 | 従業員の監視と、個人の情報の国外への移転について、各国の法令の本文は確かめていません。国ごとに専門家と確かめてください。 |
| A-22 | 公式の一覧と、本文を読んだ版が2つ食い違います。Microsoft 365 は一覧の最新が 8.0.0 で、本文は 7.0.0 までしか確かめていません。Windows Server 2022 は、一覧が 5.1.0、読んだ本文が 5.1.1 です。使う日に、一覧で確かめてください。 |
| A-26 | 東南アジアの各国から日本へ、どの情報をどんな条件で移せるかは、国ごとの法令の原文を確かめていません。法務の確認が要ります。 |
| A-26 | 「国の中に閉じる」と置いたのは、架空のグループの前提です。どの情報に、どの法令のどの条が当たるかは、本教材では確かめていません。 |
| F-06 | 国ごとの法令の本文は、本教材では確認していません。対象の国の条文を、法務の担当と確かめてください。 |
| F-21 | 国ごとの報告の期限と相手は、本教材では確認していません。現地の法務に確かめてください。 |
| F-22 | 国外へ移すときの条件は国によって違います。本教材では、国ごとの条文を確認していません。 |
| F-56 | どの国の法令がどの保管場所を求めるかは、本教材では確認していません。公開する国の法務に確かめてください。 |
| F-57 | 業種や国ごとの、契約の持ち方の決まりは確認していません。 |
| F-65 | 働く人の行動を調べてよい条件は、国によって違います。本教材では条文を確認していません。 |
| F-74 | 遠くから見ることが国外への移転に当たるかは、国の法令によって違います。本教材では条文を確認していません。現地の法務に確かめてください。 |
| I-03-4、I-03 | 国際送金の網が利用者に求める管理策（CSCF）は、公開のページから本文を取得できませんでした。本文は未確認です。網につなぐ会社は、最新の版を利用者のページで必ず確かめてください。 |
| I-03-4 | FISC の安全対策基準（第14版、2026年3月）は有償の文書です。本文は未確認のため、項目の番号は引いていません。 |
| I-03-4 | カードの番号を扱う場合の PCI DSS（v4.0.1）は、利用の条件に同意して入手する文書です。本文は未確認です。 |
| I-05-4 | 電力制御システムセキュリティガイドライン（JESC Z0004、2025年）と、スマートメーターシステムセキュリティガイドライン（JESC Z0003、2025年）は、本文を確認できていません。公式の一覧で、番号と年だけを確かめました。中身は引いていないので、必ず最新の版を入手して照らしてください。 |
| I-06-5 | 改訂の案の内容と、確定の時期は確認できていません。この教材は、現行の2011年の版だけを根拠にしています。 |
| I-56-4 | UR E26 と E27 は、Rev.1 の本文を読みました。これより新しい版がないかは、公開元の一覧で確かめられていません。新しい船の契約の前に、船級協会に確かめてください。 |
| I-57-4 | EU の報告の期限は、元になる指令 2022/2555 の第23条にあります。この教材では第23条の本文を確かめていないため、期限の数字は書いていません。EU の顧客に提供する場合は、先に確かめてください。 |
| I-02 | 機体の中のネットワークの設計基準は、公開の本文を確認できていません。機体の中の守りは、製造者の手順書に従ってください。 |
| I-54 | ISMAP の登録の一覧は、自動の取得を断られたため、確認できていません。使う前に、対象のサービスと地域が登録の範囲に入っているかを確かめてください。 |
<!-- /自動 -->

## 5. 読むときの注意

- CISA のサイトは、URL の自動の点検を断ることがある（403）。本文は開いて確かめた。リンク切れかどうかは、人がブラウザで確かめる。
- 弱点を直す日数（F-61）は、本教材の仮の値。CISA BOD 26-04 の表は米国の連邦の行政機関だけに向けたもので、比べるために引いた。
- CIS Benchmarks は、推奨の番号・ページ・短い要旨だけを引く。原文、題名の一覧、手順、設定値の表、PDF は載せない。各文書の利用条件に従い、参照について CIS に連絡し、問題ないとの回答を得た（2026-12-31、管理者が確認）。無料の PDF には非営利の条件があるため、有償のサービスにするときは、もう一度確かめる。
- 「点検と評価」（A-32〜A-35）の問い、攻撃の段階の6つの分け方、廃止・隔離・受け入れの条件は、本教材の設計。一次文書にあるのは、その土台の考え方だけ。

## 6. 全体の論理構成図で、描かなかった線

線が重なって読めなくなるため、次の線は図から省いた。考え方は、部品の側の根拠に書いた。

- 記録の保管と検知 → 対応の自動化：同じ列の中のやり取り。警報を HTTPS で渡します。
- 脅威の情報 → 記録の保管と検知：同じ列の中のやり取り。手口と宛先を検知のルールに使います。
- 認証基盤・入口 → 集める中継：列を飛ばす接続。認証と、通した・断ったの記録も中継に集まります。
- 人事・会計 → ID の台帳：列を飛ばす接続。在籍の変化を、台帳が毎日取りに行きます。
- 開発の基盤 → クラウド・各社のオンプレ：同じ列の中のやり取り。署名したものだけを配ります。
- 弱点の点検 → 4列目の全部：図では1本にまとめました。OT だけは受け身の方法に変えます。
- 共通の土台 → 全部の列：鍵・管理・証跡・復旧は、どの列でも使うため、線を描いていません。
