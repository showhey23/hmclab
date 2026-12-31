/* industries-b.js — 事業特性別（後半）。通信・放送・医療・行政・小売・運輸・SaaS・教育と、事業をまたぐ比べ方。 */
(() => {
  /* 書く量を減らすための小さな組み立て。中身の決まりは README の4章のとおり */
  const own = t => ({ own: t });
  const B = (doc, at, gist, force, read, x) => ({ doc, at, gist, force, read, ...x });
  const S = (at, gist, read, x) => B('sp800-53', at, gist, 'must', read, x);
  const L = (doc, sec, at, gist, read, force = 'must') => ({ doc, sec, at, gist, force, read });
  const T = (id, name, gist, read) => ({ doc: 'attack', u: `https://attack.mitre.org/techniques/${id.replace('.', '/')}/`, at: `${id} ${name}`, gist, force: 'info', read });
  const I = (n, title, sum, decide, why, basis, risk, alts, x) => ({ ...(n ? { n } : {}), title, sum, decide, why: [].concat(why), basis: [].concat(basis), risk, ...(alts ? { alts: alts.map(([opt, why]) => ({ opt, why })) } : {}), ...x });
  const W = (p, d, dt, a, f, w) => ({ p, d, dt, a, f, w });
  const X = (lv, why, basis, risk) => ({ lv, why, ...(basis ? { basis: [].concat(basis, own('段階の付け方は本教材の判断です。')) } : {}), ...(risk ? { risk } : {}) });

  const industry = o => { for (const k of ['add', 'change', 'keep']) o[k].forEach(d => { d.why = [].concat(d.why); d.basis = [].concat(d.basis); }); ARCH.industry(o); };

  /* 手順の図。同じ段は左から右へ、次の段へは同じ列をまっすぐ下ろす */
  const flow = (lanes, steps, note, x) => {
    const rows = []; steps.forEach((s, i) => { s.id = 's' + i; if (s.same && i) rows.at(-1).push(s); else rows.push([s]); });
    const edges = [];
    rows.forEach((r, k) => {
      r.slice(1).forEach((s, j) => edges.push({ from: r[j].id, to: s.id, kind: 'step' }));
      const n = rows[k + 1]; if (!n) return;
      const a = r.find(s => n.some(q => q.lane === s.lane));
      edges.push({ from: (a || r.at(-1)).id, to: (a ? n.find(q => q.lane === a.lane) : n[0]).id, kind: 'step' });
    });
    return { type: 'flow', lanes, steps, edges, note, ...x };
  };
  /* 製品の箱と、全体の論理構成図の部品の対応。同じ製品でも役割が違うものは「製品｜補足」で書く */
  const PART = Object.fromEntries(Object.entries({
    'p-virt': 'AWS Outposts,Azure Operator Nexus', cloud: 'AWS Wavelength', 'p-line': 'AWS Direct Connect,ExpressRoute,MediaConnect',
    'p-login': 'Amazon Cognito,Entra External ID', 'p-sso': 'IAM Identity Center', 'p-pdp': 'Verified Permissions',
    'p-worm': 'Amazon S3｜消せない記録,Blob Storage｜消せない記録', 'p-store': 'Amazon S3,Blob Storage,HealthImaging', 'p-bizdb': 'Amazon RDS,Azure SQL,Amazon DynamoDB,Azure Cosmos DB',
    'p-trail': 'AWS CloudTrail', 'p-siem': 'Microsoft Sentinel', 's-cloud': 'Amazon GuardDuty', 'p-cspm': 'AWS Security Hub', 'p-tap': 'Defender for IoT', 'p-dsp': 'Amazon Macie',
    'p-hsm': 'AWS CloudHSM,Managed HSM', 'p-kms': 'AWS KMS,Key Vault', 'p-signing': 'AWS Signer', 'p-immut': 'AWS Backup,Azure Backup',
    'p-cdn': 'Amazon CloudFront', 'p-waf': 'AWS WAF,Azure Front Door', 'p-ddos': 'AWS Shield,DDoS Protection', 'p-apigw': 'API Gateway,API Management',
    'p-scp': 'AWS Organizations,Azure Policy', 'p-acct': 'AWS Control Tower,Management groups', 'p-vm': 'Azure Kubernetes Service,Parallel\nCluster,Azure Batch', 'p-vdi': 'Azure Virtual Desktop',
    'e-ot': 'IoT Greengrass,IoT Operations', 'p-tlm': 'IoT SiteWise,Event Hubs', 'p-devcert': 'AWS IoT Core,IoT Hub'
  }).flatMap(([p, names]) => names.split(',').map(n => [n, p])));
  const partOf = n => [PART[`${n.t}｜${n.s}`] || PART[n.t]].filter(Boolean);

  /* クラウドと手元の置き分けの図。own は手元に残す物、nodes の at は [列, 段]、'own' は手元に置く機器、'line' はつなぐ回線 */
  const place = (cloud, ownT, own, nodes, line, note) => {
    const rows = Math.max(...nodes.filter(n => Array.isArray(n.at)).map(n => n.at[1])) + 1, edge = nodes.filter(n => n.at === 'own');
    const h = Math.max(50 + rows * 104, 50 + own.length * 54 + (edge.length ? 100 : 0));
    return { w: 860, h: h + 8,
      zones: [{ id: 'own', x: 8, y: 8, w: 236, h: h - 8, t: ownT }, ...own.map(([t, item], i) => ({ id: 'own' + i, x: 18, y: 44 + i * 54, w: 216, h: 44, t, tone: 'inner', item })), { id: 'cl', x: 452, y: 8, w: 400, h: h - 8, t: cloud, tone: 'central' }],
      nodes: nodes.map(({ at, ...n }) => ({ p: partOf(n), ...n, ...(at === 'own' ? { x: 58, y: h - 104, w: 136, h: 90 } : at === 'line' ? { x: 290, y: h / 2 - 45, w: 116, h: 90 } : { x: 464 + at[0] * 128, y: 46 + at[1] * 104, w: 120, h: 90 }) })),
      edges: nodes.some(n => n.at === 'line') ? [{ from: 'own', to: nodes.find(n => n.at === 'line').id, if: 'line' }, { from: nodes.find(n => n.at === 'line').id, to: 'cl', if: 'line' }] : [{ from: 'own', to: 'cl', lab: line.p, if: 'line' }],
      ifs: { line }, note };
  };

  /* 14の事業で同じ問いを比べるための表。行は業務、列は「止まる・漏れる・書き換わる」にそろえる */
  const impact = (first, rows) => [{ h: '止まる・漏れる・書き換わると、何が起きるか' }, { table: { caption: '業務ごとの影響（本教材の整理）', cols: [first, '止まる', '漏れる', '書き換わる'], rows } }];

  const day = '2026-12-31';
  const law = (id, name, ver, scope) => ({ name, ver, url: `https://laws.e-gov.go.jp/law/${id}`, state: 'final', scope, checked: day });
  const doc = (name, ver, url, pdf, scope, state = 'final', note) => ({ name, ver, url, ...(pdf ? { pdf } : { direct: true }), state, scope, checked: day, ...(note ? { note } : {}) });
  const aws = (name, url) => doc(`AWS ${name}`, '更新が続く製品の文書', `https://docs.aws.amazon.com/${url}`, null, 'AWS を使う人に向けた製品の説明です。守る義務のある基準ではありません。', 'living');
  const az = (name, url, ver) => doc(`Microsoft Learn ${name}`, `${ver}に更新された版`, `https://learn.microsoft.com/en-us/${url}`, null, 'Azure などを使う人に向けた製品の説明です。守る義務のある基準ではありません。', 'living');
  const mhlw = '日本の医療機関などに向けたガイドラインです。遵守事項は、法令への対応として行うことを示しています。';
  const mlit = f => `日本の${f}の事業者に向けたガイドラインです。国が定める推奨の基準にあたり、罰則で強いる法令の条文ではありません。`;

  ARCH.docs({
    attack: doc('MITRE ATT&CK（攻撃の手口の一覧）', 'v20.2（2026年12月）', 'https://attack.mitre.org/', null, 'だれでも使える、攻撃の手口の知識集です。対策を求める基準ではありません。', 'living'),
    'l-telecom': law('359AC0000000086', '電気通信事業法', '2026年5月27日施行の版', '日本の電気通信事業者に義務を課す法律です。'),
    'l-telecom-r': law('360M50001000025', '電気通信事業法施行規則', '2026年11月1日施行の版', '日本の電気通信事業者に向けた省令です。'),
    'l-telecom-e': law('360M50001000030', '事業用電気通信設備規則', '2026年11月1日施行の版', '日本の電気通信事業者の設備の技術基準です。設備の種類ごとに、当たる条文が違います。'),
    'l-broadcast': law('325AC0000000132', '放送法', '2025年10月1日施行の版', '日本の放送事業者に義務を課す法律です。'),
    'l-broadcast-r': law('325M50080000010', '放送法施行規則', '2026年9月28日施行の版', '日本の放送事業者に向けた省令です。放送の種類ごとに、当たる条文が違います。'),
    'l-privacy': law('415AC0000000057', '個人情報の保護に関する法律', '2026年11月2日施行の版', '日本で個人情報を扱う事業者などに義務を課す法律です。'),
    'l-privacy-r': law('428M60020000003', '個人情報の保護に関する法律施行規則', '2026年6月14日施行の版', '日本で個人情報を扱う事業者などに向けた規則です。'),
    'l-card': law('336AC0000000159', '割賦販売法', '2025年6月1日施行の版', '日本で、クレジットカード番号などを扱う事業者（加盟店を含む）に義務を課す法律です。'),
    'l-card-r': law('336M50000400095', '割賦販売法施行規則', '2025年6月24日施行の版', '日本で、クレジットカード番号などを扱う事業者に向けた省令です。'),
    'l-mynumber': law('425AC0000000027', '番号法（行政手続における特定の個人を識別するための番号の利用等に関する法律）', '2026年10月1日施行の版', '日本で、個人番号を扱う行政機関などと事業者に義務を課す法律です。'),
    'l-medical-r': law('323M40000100050', '医療法施行規則', '2026年10月1日施行の版', '日本の病院・診療所などの管理者に向けた省令です。'),
    'l-local': law('322AC0000000067', '地方自治法', '2026年12月3日施行の版', '日本の地方公共団体に向けた法律です。'),
    'l-cyber': law('507AC0000000042', '重要電子計算機に対する不正な行為による被害の防止に関する法律', '2026年10月1日施行の版', '第4条と第5条は、特別社会基盤事業者に義務を課します。同じ業界の会社でも、指定されていなければ当たりません。'),

    ts33501: doc('3GPP TS 33.501（5G のセキュリティの仕様）', 'V19.7.0（ETSI が2026年8月に発行）', 'https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/', 'https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/ts_133501v190700p.pdf', '5G の機器を作る会社と、網を運用する会社に向けた技術仕様です。'),
    'cisa-comm': doc('CISA など Enhanced Visibility and Hardening Guidance for Communications Infrastructure', '2024年12月', 'https://www.cisa.gov/resources-tools/resources/enhanced-visibility-and-hardening-guidance-communications-infrastructure', null, '通信の設備を守る人に向けた、各国の当局の勧めです。守る義務はありません。'),
    'ebu-r143': doc('EBU R 143 Cybersecurity Recommendation for Media Vendors’ Systems, Software & Services', '第3版（2025年3月）', 'https://tech.ebu.ch/publications/r143', 'https://tech.ebu.ch/docs/r/r143.pdf', '放送などのメディアの会社に、機器やサービスを買うときの条件を示す、欧州放送連合の勧めです。項目ごとの MUST などは、買う側が業者に求める優先の度合いで、法令の義務ではありません。'),
    c2pa: doc('C2PA Technical Specification（来歴の証明の仕様）', '2.5', 'https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html', null, 'この方式で来歴を付ける・確かめる製品に向けた技術仕様です。採用は任意です。'),
    'ai100-4': doc('NIST AI 100-4 Reducing Risks Posed by Synthetic Content', '2024年11月', 'https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content', 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf', '合成された内容への対策の技術をまとめた報告書です。要求ではありません。'),
    'econsec-r': doc('基幹インフラ制度に関する法令改正の概要（内閣府の説明会資料）', '2026年10月2日時点', 'https://www.cao.go.jp/keizai_anzen_hosho/suishinhou/infra/infra.html', 'https://www.cao.go.jp/keizai_anzen_hosho/suishinhou/infra/doc/infra_setsumeikai_2.pdf', '国が指定した基幹インフラ事業者に、重要設備の導入などの事前の届出を求める制度の説明です。'),
    'med-kei': doc('医療情報システムの安全管理に関するガイドライン 第7.0版 経営管理編', '第7.0版', 'https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html', 'https://www.mhlw.go.jp/content/10808000/001716291.pdf', mhlw),
    'med-kik': doc('医療情報システムの安全管理に関するガイドライン 第7.0版 企画管理編', '第7.0版（2026年5月）', 'https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html', 'https://www.mhlw.go.jp/content/10808000/001716292.pdf', mhlw),
    'med-sys': doc('医療情報システムの安全管理に関するガイドライン 第7.0版 システム運用編', '第7.0版（2026年6月）', 'https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html', 'https://www.mhlw.go.jp/content/10808000/001716295.pdf', mhlw),
    'med-chk': doc('医療機関におけるサイバーセキュリティ対策チェックリスト', '令和8年度版', 'https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html', 'https://www.mhlw.go.jp/content/10808000/001716185.pdf', '日本の医療機関と、医療情報システムを提供する事業者に向けた点検表です。立入検査で確かめます。'),
    dicom15: doc('DICOM PS3.15 Security and System Management Profiles', '現行版（更新が続く）', 'https://dicom.nema.org/medical/dicom/current/output/html/part15.html', null, '医用画像をやり取りする機器とソフトに向けた規格です。どの方式に対応するかは、製品ごとに宣言します。', 'living'),
    'imdrf-n60': doc('IMDRF/CYBER WG/N60FINAL:2020 Principles and Practices for Medical Device Cybersecurity', '2020年3月18日', 'https://www.imdrf.org/documents/principles-and-practices-medical-device-cybersecurity', 'https://www.imdrf.org/sites/default/files/docs/imdrf/final/technical/imdrf-tech-200318-pp-mdc-n60.pdf', '医療機器を作る会社、医療機関、規制の当局などに向けた、国際的な推奨です。法令の義務ではありません。患者への害に範囲を絞り、個人情報の漏えいだけの場合は範囲の外です。', 'final', '公式のページの掲載は、2020年4月20日に公開されたこの版だけです（2026年12月31日に確認）。'),
    'imdrf-n70': doc('IMDRF/CYBER WG/N70FINAL:2023 Principles and Practices for the Cybersecurity of Legacy Medical Devices', '2023年', 'https://www.mhlw.go.jp/content/11120000/001167236.pdf', 'https://www.mhlw.go.jp/content/11120000/001167236.pdf', '医療機器を作る会社と医療機関に向けた、古い機器についての国際的な推奨です。N60 を補う文書で、法令の義務ではありません。患者への害に範囲を絞っています。'),
    'sp1800-24': doc('NIST SP 1800-24 Securing PACS', '2020年12月', 'https://csrc.nist.gov/pubs/sp/1800/24/final', 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-24.pdf', '医用画像の保管の仕組みを守る、実装の見本です。任意で使えます。'),
    'gov-guide': doc('地方公共団体における情報セキュリティポリシーに関するガイドライン（総務省の説明資料）', '令和8年度版の説明資料', 'https://www.soumu.go.jp/main_content/001069408.pdf', 'https://www.soumu.go.jp/main_content/001069408.pdf', '日本の地方公共団体の、新任の担当者に向けた説明資料です。ガイドラインの本体ではありません。'),
    'gov-erase': doc('総務省 機器の廃棄・データ消去についての補足', '2026年3月16日', 'https://www.soumu.go.jp/main_content/001066789.pdf', 'https://www.soumu.go.jp/main_content/001066789.pdf', '日本の地方公共団体に向けた、ガイドラインの改定の補足の資料です。'),
    'gov-next': doc('総務省 今年度のガイドラインの改定方針について', '2026年9月9日の会議資料', 'https://www.soumu.go.jp/main_content/001094220.pdf', 'https://www.soumu.go.jp/main_content/001094220.pdf', '日本の地方公共団体のガイドラインを直す方針を話し合う資料です。', 'draft', '決まった要求ではなく、検討の途中の案です。'),
    'gov-body': doc('地方公共団体における情報セキュリティポリシーに関するガイドライン（本体）', '令和8年3月版（2026年3月27日改定）', 'https://www.soumu.go.jp/main_content/001068239.pdf', 'https://www.soumu.go.jp/main_content/001068239.pdf', '日本の地方公共団体が、方針を作って見直すときの参考です。独自の構成や表現も認めています。例文は「しなければならない」と結びますが、守る義務のある法令ではないので、強さは「必要とする」と書きました。'),
    'gov-kihan': doc('政府機関等のサイバーセキュリティ対策のための統一規範', '2026年9月14日改定', 'https://www.cyber.go.jp/policy/group/general/kijun.html', 'https://www.cyber.go.jp/pdf/policy/general/kihanr7.pdf', '国の行政機関・独立行政法人・指定法人に向けた規範です。地方公共団体は、対象に挙がっていません。', 'final', '2026年10月1日から施行されています。'),
    'gov-kijun': doc('政府機関等のサイバーセキュリティ対策のための統一基準', '令和7年度版（2026年9月14日 一部改定）', 'https://www.cyber.go.jp/policy/group/general/kijun.html', 'https://www.cyber.go.jp/pdf/policy/general/kijyunr7.pdf', '国の行政機関・独立行政法人・指定法人が守る基準です。市区町村には直接かからないので、ここでは参考として引きました。', 'final', '2026年10月1日から施行されています。'),
    'gov-taisaku': doc('政府機関等の対策基準策定のためのガイドライン', '令和7年度版（2026年10月1日 一部改定）', 'https://www.cyber.go.jp/policy/group/general/kijun.html', 'https://www.cyber.go.jp/pdf/policy/general/guider8_6_02.pdf', '統一基準を満たす対策の例と、その解説です。国の行政機関・独立行政法人・指定法人は、例のとおりか、同等以上の対策をとります。市区町村には直接かからないので、ここでは参考として引きました。', 'final', '2つの PDF に分かれています。第1〜2部と、第3部以降です。'),
    'card-gl': doc('クレジットカード・セキュリティガイドライン', '6.1版（2026年3月）', 'https://www.j-credit.or.jp/security/pdf/Creditcardsecurityguidelines_6.1_published.pdf', 'https://www.j-credit.or.jp/security/pdf/Creditcardsecurityguidelines_6.1_published.pdf', '日本で、国際ブランドの付いたカードを扱う加盟店・カード会社・決済代行などに向けた指針です。「指針対策」と書かれた措置は、割賦販売法が求める措置の実務上の指針にあたります。同等以上の別の措置も認められます。'),
    'card-3ds': doc('クレジットカード・セキュリティガイドライン 附属文書14（EMV 3-D セキュアの導入の手引き）', '2.1版（2026年3月）', 'https://www.j-credit.or.jp/security/pdf/secure_installation_guide.pdf', 'https://www.j-credit.or.jp/security/pdf/secure_installation_guide.pdf', '日本で、ネットの店としてカードを受ける加盟店などに向けた、ガイドラインの附属の文書です。'),
    'card-cvm': doc('クレジットカード・セキュリティガイドライン 附属文書15（店頭での本人確認の方法）', '1.3版（2026年3月）', 'https://www.j-credit.or.jp/security/pdf/guidelines_for_identity_verification_methods.pdf', 'https://www.j-credit.or.jp/security/pdf/guidelines_for_identity_verification_methods.pdf', '日本で、店頭でカードを受ける加盟店とカード会社などに向けた、ガイドラインの附属の文書です。'),
    'pci-skim': doc('PCI SSC 決済ページの安全と、カード情報の盗み取りを防ぐ手引きの案内', '2025年3月', 'https://blog.pcisecuritystandards.org/new-information-supplement-payment-page-security-and-preventing-e-skimming', null, 'カード情報を扱う加盟店とサービス事業者に向けた、PCI DSS の要求の補足の案内です。'),
    'pci-faq': doc('PCI SSC FAQ 1588（SAQ A の条件とスクリプト）', '公開中の版', 'https://www.pcisecuritystandards.org/faqs/1588/', null, '自己問診票 SAQ A を使う、ネットショップの加盟店に向けた答えです。', 'living'),
    rail: doc('鉄道分野における情報セキュリティ確保に係る安全ガイドライン', '第6版（2026年4月22日）', 'https://www.mlit.go.jp/tetudo/tetudo_fr1_000092.html', 'https://www.mlit.go.jp/tetudo/content/001998629.pdf', mlit('鉄道')),
    ship: doc('物流分野（船舶運航）における情報セキュリティ確保に係る安全ガイドライン', '第2版（2026年7月30日）', 'https://www.mlit.go.jp/sogoseisaku/jouhouka/sosei_jouhouka9999.html', 'https://www.mlit.go.jp/maritime/content/002014401.pdf', mlit('船舶運航')),
    port: doc('港湾分野における情報セキュリティ確保に係る安全ガイドライン 付属資料1（背景説明資料）', '第3版（2026年5月13日）', 'https://www.mlit.go.jp/kowan/kowan_cybersecurity.html', 'https://www.mlit.go.jp/kowan/content/001879951.pdf', mlit('港湾') + 'ただし、対策の編の具体例には、港湾運送事業法で必須だと示された所があります。'),
    'port-ref': doc('港湾分野における情報セキュリティ確保に係る安全ガイドライン 導入編', '第3版（2026年5月13日）', 'https://www.mlit.go.jp/kowan/kowan_cybersecurity.html', 'https://www.mlit.go.jp/kowan/content/001879956.pdf', mlit('港湾') + 'ただし、対策の編の具体例には、港湾運送事業法で必須だと示された所があります。'),
    'port-ciso': doc('港湾分野における情報セキュリティ確保に係る安全ガイドライン セキュリティ責任者編', '第3版（2026年5月13日）', 'https://www.mlit.go.jp/kowan/kowan_cybersecurity.html', 'https://www.mlit.go.jp/kowan/content/001879958.pdf', mlit('港湾') + 'ただし、対策の編の具体例には、港湾運送事業法で必須だと示された所があります。'),
    'port-sys': doc('港湾分野における情報セキュリティ確保に係る安全ガイドライン システム構築・運用者編', '第3版（2026年5月13日）', 'https://www.mlit.go.jp/kowan/kowan_cybersecurity.html', 'https://www.mlit.go.jp/kowan/content/001879959.pdf', mlit('港湾') + 'ただし、対策の編の具体例には、港湾運送事業法で必須だと示された所があります。'),
    'port-adm': doc('港湾分野における情報セキュリティ確保に係る安全ガイドライン 港湾管理者等編', '第3版（2026年5月13日）', 'https://www.mlit.go.jp/kowan/kowan_cybersecurity.html', 'https://www.mlit.go.jp/kowan/content/001879960.pdf', mlit('港湾') + 'ただし、対策の編の具体例には、港湾運送事業法で必須だと示された所があります。'),
    truck: doc('物流分野（貨物自動車運送）における情報セキュリティ確保に係る安全ガイドライン', '第2版（2026年7月7日）', 'https://www.mlit.go.jp/jidosha/content/002010708.pdf', 'https://www.mlit.go.jp/jidosha/content/002010708.pdf', mlit('貨物自動車運送')),
    'l-truck-r': law('402M50000800022', '貨物自動車運送事業輸送安全規則', '2026年4月1日施行の版', '日本の貨物自動車運送事業者に向けた省令です。第2条の5第2項のサイバーセキュリティの義務は、国土交通大臣が指定した事業者に限られます。'),
    'ur-e26': doc('IACS UR E26 Cyber resilience of ships', 'Rev.1（2023年11月）', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/02/04140503/UR-E26-Rev.1-Nov-2023-CR.pdf', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/02/04140503/UR-E26-Rev.1-Nov-2023-CR.pdf', '国際船級協会連合の統一の要求です。2024年7月1日以後に建造の契約をした、国際航海の旅客船や総トン数500トン以上の貨物船などに、船級協会が当てます。ほかの船には、義務のない手引きとして使えます。'),
    'ur-e27': doc('IACS UR E27 Cyber resilience of on-board systems and equipment', 'Rev.1（2023年9月）', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/05/29103853/UR-E27-Rev.1-Sep-2023-CLN.pdf', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/05/29103853/UR-E27-Rev.1-Sep-2023-CLN.pdf', '国際船級協会連合の統一の要求です。UR E26 の対象の船に載せる、機器とシステムに当てます。'),
    'ur-list': doc('IACS の統一の要求の一覧（UR E）', '公開中の一覧（2026年12月31日に確認）', 'https://iacs.org.uk/resolutions/unified-requirements/ur-e', null, '国際船級協会連合が、統一の要求の現行の版を載せている一覧です。', 'living'),
    imo: doc('IMO MSC-FAL.1/Circ.3/Rev.4 Guidelines on maritime cyber risk management', 'Rev.4（2026年5月28日）', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC-FAL.1-Circ.3-Rev.4.pdf', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC-FAL.1-Circ.3-Rev.4.pdf', '海運に関わるすべての組織に向けた、国際海事機関の勧めです。'),
    imo428: doc('IMO 決議 MSC.428(98)', '2017年6月16日採択', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/Resolution%20MSC.428(98).pdf', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/Resolution%20MSC.428(98).pdf', '各国の海事の当局に向けた決議です。船の安全管理の仕組みに、サイバーの危険を入れるよう促します。'),
    tsa: doc('TSA Security Directive 1580/82-2022-01E', '2026年5月3日発効、2027年5月2日まで', 'https://www.tsa.gov/sites/default/files/signed_security_directive_1580_82-2022-01e_and_transmittal_memo_508c.pdf', 'https://www.tsa.gov/sites/default/files/signed_security_directive_1580_82-2022-01e_and_transmittal_memo_508c.pdf', '米国で指定された鉄道事業者に義務を課す指令です。日本の事業者には当たりません。考え方の参考として引きます。'),
    cfr101: doc('33 CFR Part 101 Subpart F（米国の海事のサイバー対策の規則）', '2026年12月31日時点の条文', 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-H/part-101/subpart-F', null, '米国籍の船と、米国の港の施設などの事業者に義務を課す規則です。外国籍の船には当たりません。', 'living'),
    msp: doc('CISA など AA22-131A Protecting Against Cyber Threats to Managed Service Providers and their Customers', '2022年5月11日', 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a', null, '運用を請け負う事業者と、その顧客に向けた、各国の当局の勧めです。守る義務はありません。'),
    'eu-2690': doc('欧州委員会 実施規則 (EU) 2024/2690', '2024年10月17日', 'https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj/eng', null, 'EU で対象となる、クラウド、データセンター、運用の請負、オンラインの市場などの事業者に義務を課す規則です。対象は第1条に並ぶ事業者だけです。'),
    slsa: doc('SLSA Build Track（作る工程の信頼の段階）', 'v1.2', 'https://slsa.dev/spec/v1.2/build-track-basics', null, 'ソフトを作る組織に向けた、業界の仕様です。採用は任意です。'),
    'sp800-223': doc('NIST SP 800-223 High-Performance Computing Security Architecture', '2024年2月', 'https://csrc.nist.gov/pubs/sp/800/223/final', 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-223.pdf', '計算機を集めた大きな計算環境に向けた、参照の構成です。任意で使えます。'),
    rfc7593: doc('RFC 7593 The eduroam Architecture for Network Roaming', '2015年9月、情報提供の文書', 'https://www.rfc-editor.org/rfc/rfc7593.html', null, '大学などの無線 LAN を相互に使う仕組みの説明です。標準の仕様ではありません。'),
    'edu-policy': doc('教育情報セキュリティポリシーに関するガイドライン', '令和7年3月', 'https://www.mext.go.jp/content/20250325-mxt_jogai01-100003157_1.pdf', 'https://www.mext.go.jp/content/20250325-mxt_jogai01-100003157_1.pdf', '日本の公立の小中高校などの設置者（地方公共団体）に向けたガイドラインです。大学は対象ではありません。', 'final', '2026年12月に改定の案が出ています。本教材は確定版を使います。'),
    'edu-rule': doc('文部科学省 教育委員会のサイバーセキュリティについての資料', '2026年6月30日', 'https://www.mext.go.jp/content/20260630-mxt_shuukyo01-000050664_3.pdf', 'https://www.mext.go.jp/content/20260630-mxt_shuukyo01-000050664_3.pdf', '日本の教育委員会に向けた説明の資料です。'),
    'univ-rules': doc('高等教育機関の情報セキュリティ対策のためのサンプル規程集', '2025年度版', 'https://www.nii.ac.jp/service/upload/sp-sample-2025.pdf', 'https://www.nii.ac.jp/service/upload/sp-sample-2025.pdf', '日本の大学などが、自分の規程を作るための見本です。守る義務はありません。'),

    'aws-lock': aws('S3 Object Lock', 'AmazonS3/latest/userguide/object-lock.html'), 'aws-vault': aws('Backup Vault Lock', 'aws-backup/latest/devguide/vault-lock.html'),
    'aws-iso': aws('SaaS の設計の基礎（顧客の分離）', 'whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html'), 'aws-atp': aws('WAF のアカウント乗っ取りの対策', 'waf/latest/developerguide/waf-atp.html'),
    'aws-shield': aws('Shield', 'waf/latest/developerguide/ddos-overview.html'), 'aws-oac': aws('CloudFront から S3 への入口の制限', 'AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html'),
    'aws-signer': aws('Signer', 'signer/latest/developerguide/Welcome.html'), 'aws-mc': aws('Elemental MediaConnect', 'mediaconnect/latest/ug/what-is.html'),
    'aws-sw': aws('IoT SiteWise', 'iot-sitewise/latest/userguide/what-is-sitewise.html'), 'aws-img': aws('HealthImaging', 'healthimaging/latest/devguide/what-is.html'),
    'aws-pay': aws('Payment Cryptography', 'payment-cryptography/latest/userguide/what-is.html'), 'aws-gg': aws('IoT Greengrass', 'greengrass/v2/developerguide/what-is-iot-greengrass.html'), 'aws-hsm': aws('CloudHSM', 'cloudhsm/latest/userguide/introduction.html'),
    'aws-cognito': aws('Cognito', 'cognito/latest/developerguide/what-is-amazon-cognito.html'), 'aws-scp': aws('Organizations の SCP', 'organizations/latest/userguide/orgs_manage_policies_scps.html'),
    'aws-dx': aws('Direct Connect', 'directconnect/latest/UserGuide/Welcome.html'), 'aws-trail': aws('CloudTrail の組織の証跡', 'awscloudtrail/latest/userguide/creating-trail-organization.html'),
    'aws-pcs': aws('Parallel Computing Service', 'pcs/latest/userguide/what-is-service.html'), 'aws-avp': aws('Verified Permissions', 'verifiedpermissions/latest/userguide/what-is-avp.html'),
    'az-blob': az('Blob の変更できない保管', 'azure/storage/blobs/immutable-storage-overview', '2026年8月'), 'az-vault': az('Azure Backup の変更できない保管庫', 'azure/backup/backup-azure-immutable-vault-concept', '2026年12月'),
    'az-fd': az('Azure Front Door', 'azure/frontdoor/front-door-overview', '2026年8月'), 'az-fdpl': az('Front Door と Private Link', 'azure/frontdoor/private-link', '2025年9月'),
    'az-ddos': az('Azure DDoS Protection', 'azure/ddos-protection/ddos-protection-overview', '2026年10月'), 'az-bot': az('Front Door の WAF の自動操作の対策', 'azure/web-application-firewall/afds/waf-front-door-policy-configure-bot-protection', '2022年11月'),
    'az-local': az('Azure Local の切断した運用', 'azure/azure-local/manage/disconnected-operations-overview', '2026年2月'), 'az-hsm': az('Managed HSM', 'azure/key-vault/managed-hsm/overview', '2026年11月'),
    'az-ext': az('Microsoft Entra External ID', 'entra/external-id/customers/overview-customers-ciam', '2026年11月'), 'az-mt': az('多数の顧客を収める形', 'azure/architecture/guide/multitenant/considerations/tenancy-models', '2025年6月'),
    'az-policy': az('Azure Policy', 'azure/governance/policy/overview', '2025年3月'), 'az-er': az('ExpressRoute', 'azure/expressroute/expressroute-introduction', '2026年8月'),
    'az-iot': az('Defender for IoT', 'azure/defender-for-iot/organizations/overview', '2025年1月'), 'az-iotops': az('Azure IoT Operations', 'azure/iot-operations/overview-iot-operations', '2026年11月'),
    'az-arc': az('Azure Arc', 'azure/azure-arc/servers/overview', '2026年2月'), 'az-sign': az('Artifact Signing', 'azure/artifact-signing/overview', '2026年1月'),
    'az-vd': az('Azure Virtual Desktop', 'azure/virtual-desktop/overview', '2025年1月'), 'az-dicom': az('DICOM service', 'azure/healthcare-apis/dicom/overview', '2025年7月'), 'az-hpc': az('Azure CycleCloud', 'azure/cyclecloud/overview', '2026年9月'),
    'az-nexus': az('Azure Operator Nexus', 'azure/operator-nexus/overview', '2023年2月'), 'az-act': az('アクティビティ ログ', 'azure/azure-monitor/fundamentals/activity-log', '2026年11月'),
    'az-pim': az('Privileged Identity Management', 'entra/id-governance/privileged-identity-management/pim-configure', '2026年11月')
  });

  ARCH.addProtos({
    '5G の無線': { name: '端末と基地局の間の無線', spec: '3GPP TS 33.501', ver: 'V19.7.0（2026年8月）', url: 'https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/' },
    '5G の網どうし': { name: '5G の事業者どうしの制御の通信（N32）', spec: '3GPP TS 33.501', ver: 'V19.7.0（2026年8月）', url: 'https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/19.07.00_60/' },
    'DICOM': { name: '医用画像の受け渡し', spec: 'DICOM PS3.15', ver: '現行版。TLS で守る使い方を附属書 B で決めている', url: 'https://dicom.nema.org/medical/dicom/current/output/html/part15.html' },
    '映像の信号': { name: '局の中の映像と音声の信号。方式は設備ごとに違う' },
    '現場の通信': { name: '信号・荷役・船の設備などの専用の通信。方式は設備ごとに違う' },
    '媒体での搬入': { name: 'ファイルを、検査した媒体で人が運ぶ' }
  });
  /* 公式アイコンの図の注記 */
  const icoAws = 'アイコンは AWS の公式の図形（2026年7月31日の配布物）です。';
  const icoAz = 'アイコンは Azure の公式の図形（V25、2026年11月）です。';
  ARCH.docs({
    'ismap-review': doc('ISMAP 制度の見直しについて', '2026年3月', 'https://www.ismap.go.jp/csm?id=kb_article_view&sysparm_article=KB0010005', null, '国の機関がクラウドを買うときの評価の制度について、見直しの進み具合をまとめた説明の資料です。基準の本文ではありません。')
  });
  const ismapOpen = { open: 'ISMAP の登録の一覧の中身は、この教材に載せていません。使う前に一覧を開き、対象のサービスと地域が登録の範囲に入っているかを確かめてください。', url: 'https://www.ismap.go.jp/csm', urlName: 'ISMAP の公式サイト' };

  /* ============ ⑦ 通信 ============ */
  industry({
    id: 'telecom', no: 'I-51', name: '通信',
    sum: '止めない網を、ほかの網とつないだまま守る',
    title: '通信事業：網を動かす道と、網を直す道を分ける',
    lead: '電話やデータ通信の網を持つ会社を例にします。守りの要は、{{oobnet|網を直すための専用の道}}と、{{gwsep|ほかの事業者との関所}}です。契約者の情報は、{{subdb|中核網の奥}}に置きます。',
    axes: {
      avail: X(3, '通信が止まると、緊急の通報、決済、ほかの産業の業務が一度に止まります。影響が自社の外へ広がる点を重く見て、最優先にしました。社内の業務システムだけなら「重い」で足ります。', L('l-telecom', 'Mp-Ch_2-Se_4-Ss_1-At_41', '第41条第6項', '設備の損壊や故障で、役務の提供に著しい支障を及ぼさないことを、技術基準で確保すべき事項に挙げています。', '止めないことが、法律の技術基準の柱の1つだと読みました。')),
      integ: X(2, '経路や接続先の設定を書き換えられると、通信を別の場所へ流されます。ただし、設定は原本から戻せます。手で直せない宇宙機ほどの重さではないため、1段下げました。'),
      conf: X(3, '通信の中身だけでなく、だれが、いつ、だれと通信したかも守る対象です。漏れた通信は取り戻せないので、停止と同じ重さにしました。', L('l-telecom', 'Mp-Ch_2-Se_3-At_28', '第28条第1項', '業務の停止、通信の秘密の漏えい、重大な事故を、遅滞なく総務大臣へ報告する事項に並べています。', '停止と漏えいを、同じ条文が並べて扱っていることを、優先度の材料にしました。')),
      safety: X(2, '通信の設備が、直接に人を傷つけることは多くありません。ただ、緊急の通報を運ぶため、止まり方によっては人命に響きます。'),
      rt: X(2, '音声と、信号のやり取りは遅れに弱く、検査の装置を通信の途中に置くと品質が落ちます。見張りは写しで行います。'),
      b2b: X(3, 'ほかの事業者の網とつながらないと、サービスが成り立ちません。相手の網の中は管理できないので、「つなぐが、信じない」設計が要ります。'),
      reg: X(3, '設備の技術基準、事故の報告、通信の秘密が、法律で決まっています。設計の後で合わせるのではなく、初めから部品として入れます。', L('l-telecom-e', 'Mp-Ch_2-Se_1-Ss_1-At_4', '第4条', '交換の設備に予備の機器を置き、故障のときに速やかに切り替えられるようにするとします。', '予備を持つことは、設計の好みではなく、対象の設備では義務だと読みました。')),
      ot: X(1, '電源や空調の制御はありますが、設計の中心ではありません。局舎の設備だけ、工場と同じ考え方で分けます。'),
      remote: X(2, '基地局と局舎は各地に散らばり、無人の場所も多くあります。人が行けば直せる点が、宇宙機と違います。'),
      pii: X(2, '契約者の情報と位置を持ちます。機密性の軸で最優先にしたので、ここでは本人の権利と報告の面だけを見て「重い」としました。')
    },
    add: [
      { ic: 'shield_globe', p: ['b2b', 'p-partner'], from: 'onprem', if: W('5G の網どうし', '相手の網との、制御の信号', 'ctl', '関所どうしが証明書で確かめる', '常時', '相手の網の中は管理できないため、関所の1か所で確かめます。'),
        key: 'gwsep', t: '網どうしの関所', s: '相手を確かめる', title: 'ほかの事業者の網は、関所で確かめてから入れる', sum: '相手が名乗る番号も、そのまま信じない',
        decide: 'ほかの事業者との制御の信号は、専用の関所だけで受けます。相手を証明書で確かめ、中の構成は見せません。',
        why: ['相手の網が乗っ取られると、相手の名前で信号が届きます。つなぐ契約があることと、届いた信号が正しいことは別です。'],
        basis: [B('ts33501', '5.9.3.2（PDF 43〜44ページ）', '関所（SEPP）は、相手の関所と互いに認証し、網の構成を隠し、送り手が使う事業者の番号が許されたものかを確かめるとします。', 'must', '3つの働きを、この部品の合格の条件にしました。')],
        risk: '古い世代の網の信号には、同じ仕組みがありません。古い方式の接続は、別の検査の装置で絞り、止める時期を決めます。' },
      { ic: 'database_person', p: ['e-high'], from: 'onprem', if: W('相互 TLS', '加入者の確認の問い合わせと、その答え', 'id', '機能ごとの証明書。鍵そのものは返さない', '接続のたび', '問い合わせる側を機能の単位で絞るためです。'),
        key: 'subdb', t: '加入者の情報', s: '鍵は別の装置に', title: '加入者の情報と鍵を、中核網の奥に置く', sum: '料金や窓口の仕組みから直接読ませない',
        decide: '加入者の確認に使う情報は、中核網の中の独立した区画に置きます。確認に使う鍵は、専用の装置から出しません。',
        why: ['この情報が漏れると、なりすましの端末を作れたり、だれがどこにいるかを追えたりします。', '料金の計算や窓口は、契約の番号だけあれば動きます。便利だからと同じ場所に置くのをやめました。'],
        basis: [S('SC-7(21) Isolation of System Components', '重要な業務を支える部品を、境界の仕組みで分けるよう求めています。', '加入者の情報を、中核網の中でもう一段分ける根拠にしました。'), B('ts33501', '5.2.5（PDF 36ページ）', '加入者の番号は、国と事業者の部分を除き、無線の区間に平文で流すべきではないとします。', 'should', '仕様が番号そのものを隠す対象にしていることから、保管の側も同じ重さで守ります。')],
        risk: '正しい機能を装った問い合わせは通ります。問い合わせの数と相手の偏りを見張ります。' },
      { ic: 'router', p: 'p-mgmtnet', from: 'onprem', kind: 'mgmt', if: W('SSH', '装置の設定と、状態の問い合わせ', 'ctl', '中継を通った管理者だけ。鍵で確かめる', '変更と点検のたび', '業務の通信が詰まっても、装置に届く道を残すためです。'),
        key: 'oobnet', t: '管理専用の網', s: '業務と別の線', title: '装置を直す道を、業務の通信から離す', sum: '網が止まったときに、直せるようにする',
        decide: '通信の装置を操作するための網を、契約者の通信が流れる網とは別の線と装置で作ります。',
        why: ['網を直すために、その網を使う設計だと、止まった瞬間に直す手段も失います。', '攻撃の面でも効きます。契約者の側から、装置の管理の入口が見えなくなるからです。'],
        basis: [B('cisa-comm', '「Hardening」の、管理の網についての項目', '業務の通信の網から物理的に分けた、帯域外の管理の網を使い、装置の管理はそこからだけ行うことを勧めています。', 'should', '勧めですが、本教材では通信事業なら必ず作る部品にしました。'), S('SC-47 Alternate Communications Paths', 'システムを指揮し制御するための、別の通信の道を設けるよう求めています。', '止まったときに直す道も、「別の通信の道」に数えました。')],
        risk: '管理の網も、同じ局舎の電源や同じ管路を使うと一緒に止まります。建物と電源まで分かれているかを確かめます。' },
      { ic: 'document_checkmark', p: ['p-fim', 'p-base'], from: null, key: 'cfgstore', t: '設定の原本', s: '装置と照らす', title: '装置の設定は、原本と照らし続ける', sum: '装置の中の設定を、正しいと思わない',
        decide: '設定の原本を中央に置き、装置から取り出した設定と毎日照らします。計画のない変更は、すぐ知らせます。',
        why: ['網の装置には、端末の検知の道具を入れられないことが多くあります。攻撃者が残す跡は、設定の変化として現れます。'],
        basis: [B('cisa-comm', '「Strengthening Visibility」の、設定の変更についての項目', '設定を中央に保管し、装置を設定の正しい元にしないこと、計画にない変更を知らせることを勧めています。', 'should', '勧めを、毎日の照合という形にしました。頻度は本教材の判断です。'), T('T1601', 'Modify System Image', '網の装置の基本ソフトを書き換えて、守りを弱める手口を載せています。', '設定だけでなく、基本ソフトの照合も対象に入れました。')],
        risk: '原本を置く場所を奪われると、攻撃者の設定が「正しい」ことになります。原本の変更は、別の人の承認を必須にします。' },
      { ic: 'arrow_swap', p: ['p-altsite'], from: 'onprem', if: W('IPsec', '加入者の状態と、設定の写し', 'biz', '拠点どうしを証明書で確かめる', '常時', '拠点の間の回線は、他社の設備を通ることがあるためです。'),
        key: 'altcore', t: '予備の中核網', s: '別の地域に置く', title: '別の地域に、すぐ動く中核網を持つ', sum: '写しだけでなく、動いている予備にする',
        decide: '中核網の機能を2つ以上の地域に置き、どちらも普段から通信を受け持たせます。',
        why: ['待っているだけの予備は、いざ使うときに動かないことがあります。普段から使えば、切り替えの試験を毎日しているのと同じになります。'],
        basis: [L('l-telecom-e', 'Mp-Ch_2-Se_1-Ss_1-At_4', '第4条第1項・第4項', '予備の機器へ速やかに切り替えられること、交換の設備の間をつなぐ伝送路を複数の経路にすることを求めています。', '予備と経路の両方が要ると読みました。地域を分け、両方を動かす形は本教材の判断です。'), S('SC-36 Distributed Processing and Storage', '処理と保管の部品を、複数の場所に分けて置くよう求めています。', 'どの部品を分けるかは、組織が決めます。')],
        risk: '同じソフトを同じ日に更新すると、両方が同じ不具合で止まります。更新の日を分けます。' }
    ],
    change: [
      { key: 'c-pam', at: 'pam', title: '装置の操作は、管理専用の網からだけ', sum: '装置から装置へ渡り歩かせない',
        decide: '特権の中継を、管理専用の網の入口に置きます。装置どうしで管理の接続を張ることは止めます。',
        why: ['1台を奪われたとき、その装置を足場に次々と広がるのを防ぎます。操作の出どころが中継だけになれば、それ以外の接続は、すべて異常と言えます。'],
        basis: B('cisa-comm', '「Hardening」の、管理の接続についての項目', '装置から装置への、横向きの管理の接続を許さないことを勧めています。', 'should', '例外を作らない設定にしました。例外があると、異常と正常を分けられないためです。'),
        risk: '中継が止まると、装置に触れません。緊急用のアカウントを封をして残し、使ったら必ず調べます。' },
      { key: 'c-ciam', at: 'ciam', title: '回線の再発行を、最も重い手続きにする', sum: '番号を奪われると、ほかの認証も破られる',
        decide: '契約者が端末や回線の部品を替える手続きでは、窓口でも画面でも、本人の確認をもう一度やり直します。',
        why: ['電話番号を、本人の確認に使うサービスは多くあります。番号を奪われた被害は、通信料ではなく、ほかのサービスのアカウントに出ます。'],
        basis: [B('sp800-63b', '3.1.3.3（電話網を使う認証）', '端末の交換、回線の部品の変更、番号の移し替えなど、危険の兆しを考えてから、電話網で確認の番号を送るべきだとします。', 'should', '番号を使う側に向けた注意です。番号を出す側では、移す手続きそのものを固くすると読み替えました。', { sec: 'pstnOOB' }), own('手続きの重さの順位は、本教材の設計です。')],
        risk: '店頭の担当者がだまされる、または手引きする場合が残ります。再発行の後の一定の時間は、番号を使う通知を契約者の別の連絡先にも送ります。' },
      { key: 'c-asset', at: 'mgmt-asset', title: '更新は、片側ずつ行う', sum: '自動の隔離は、中核網に当てない',
        decide: '中核網の更新は、試験の環境、片方の地域、もう片方の地域の順に進めます。検知の道具が装置を自動で切り離す動作は、止めておきます。',
        why: ['守るための自動の操作が、網を止める原因になりえます。社員の端末なら取り消せますが、中核網の切り離しは、利用者への影響が大きすぎます。'],
        basis: [S('CM-3(2) Testing, Validation, and Documentation of Changes', '変更は、終える前に試験し、確かめ、記録するよう求めています。', '試験の後に、片方の地域だけで動かす期間を足しました。'), own('自動の切り離しを止める範囲は、本教材の設計です。')],
        risk: '更新が終わるまで、弱点が残ります。その間は、管理の入口を絞り、弱点を突く通信を手前で止めます。' },
      { key: 'c-soc', at: 'mgmt-soc', title: '信号と設定の変化を見る', sum: '端末の検知の道具に頼らない',
        decide: '通信の装置の操作の記録、経路の変化、ほかの事業者から届く信号の偏りを、見張りの主な材料にします。',
        why: ['社員の端末を守る道具は、通信の装置では動きません。見える物に合わせて、見張りの作り方を変えました。', '通信の中身は見ません。通信の秘密に触れない範囲で、数と相手と時刻から判断します。'],
        basis: [B('cisa-comm', '「Strengthening Visibility」の、記録についての項目', '装置の記録を暗号化して送り、中央と、装置の外の場所にも保管することを勧めています。', 'should', '装置を奪った攻撃者は、装置の中の記録を消せます。外にあることを条件にしました。'), own('通信の秘密に触れない範囲の線引きは、法務の確認が要ります。本教材は、中身を見ない範囲で書きました。')],
        risk: '正しい管理者の操作に見える攻撃は、数では見つかりません。変更の申請と照らします。' }
    ],
    keep: [
      { key: 'k-core', at: ['subdb', 'altcore'], title: '中核網は、社内の基盤が全部止まっても動く', sum: '社内の認証にも、クラウドにも頼らせない',
        decide: '契約者の接続の確認と、通信の制御は、中核網の中だけで終わるようにします。社内の認証基盤やクラウドの監視が切れても、通信は続きます。',
        why: ['社内の業務が攻撃で止まったときに、通信まで一緒に止めないためです。両者を結ぶ線は、記録と設定だけにしました。'],
        basis: [S('CP-10 System Recovery and Reconstitution', '障害や侵害の後に、分かっている状態へ戻せるようにするよう求めています。', '戻す作業の間も通信が続くように、頼る先を減らしました。'), own('切り離しの線の場所は、本教材の設計です。')],
        risk: '切れている間は、社内の側で止めたアカウントが中核網に届きません。中核網のアカウントは、少人数に限ります。' },
      { key: 'k-oob', at: 'oobnet', title: '直す道は、最後まで残す', sum: '現地の認証と、別の回線を持つ',
        decide: '管理専用の網には、中央の認証が切れたときの現地の認証と、他社の回線を使う予備の道を用意します。',
        why: ['大きな障害では、自社の回線も、電話も使えなくなります。直す人どうしの連絡まで、自社の網の外に置く必要があります。'],
        basis: [S('CP-8(2) Single Points of Failure', '主な通信と、同じ1点の故障を共有しにくい予備の通信を得るよう求めています。', '予備を他社の回線にした根拠です。'), own('現地の認証の期限と人数は、本教材の設計です。')],
        risk: '普段使わない入口は、攻撃の入口にもなります。開いているのは障害の間だけにし、開いたら知らせます。' }
    ],
    note: '右の区画の部品は、本来「各社のオンプレ」の中にあります。足す部品を見せるために、右に描きました。',
    overview: {
      title: '「止めない」と「直せる」を、別々に設計する',
      decide: '契約者の通信が流れる道、装置を操作する道、ほかの事業者とつながる道の3つを分け、それぞれに別の守りを置きます。',
      why: ['共通の構成は、社員が業務のアプリを使うことを中心に作っています。通信事業では、守る対象そのものが網です。網を使って網を守ると、壊れたときに両方を失います。そこで、直す道を先に確保しました。', '「全部を二重にする」だけでは足りません。2つの設備に同じ設定の誤りが入れば、一緒に止まります。数を増やすことより、更新の日と管理の道を分けることを優先しました。'],
      basis: [L('l-telecom', 'Mp-Ch_2-Se_4-Ss_1-At_41', '第41条第6項', '支障を防ぐこと、品質、通信の秘密、ほかの設備への影響、責任の分かれ目を、技術基準で確保する事項に挙げています。', '「止めない・漏らさない・他に迷惑をかけない・責任を分ける」の4つを、設計の目的にしました。'), own('3つの道に分ける構成は、本教材の設計です。')],
      alts: [{ opt: '社内と同じ入口から、装置も管理する', why: '道具が1つで済み、費用も下がります。しかし、社内の1台の感染が、網の装置に届きます。小さな社内向けの網なら、選べる方法です。' }],
      risk: 'ほかの事業者の側で起きた障害や攻撃は、防げません。相手を切る判断と、切った後の迂回を、前もって決めておきます。'
    },
    body: [
      ...impact('業務', [
        ['通話とデータ通信', '緊急の通報、支払い、ほかの産業まで止まる', 'だれとだれが話したかが分かる', '通信が攻撃者の所へ寄り道する'],
        ['加入者の情報', '端末が網に入れなくなる', '居場所と契約が悪用される', '他人に番号を渡し、{{c-ciam|ほかの認証も破られる}}'],
        ['装置の設定', '広い地域が一度に止まる', '弱い所を教えてしまう', '{{cfgstore|気づかれずに居座られる}}'],
        ['料金と窓口', '数日は待てる', '個人情報の報告が要る', '請求の誤り。後で直せる']
      ]),
      { h: 'この事業で、守る順番' },
      { p: '1番目は通信を続けること、2番目は通信の秘密と加入者の情報、3番目は料金と社内の業務です。{{k-core|中核網を社内から独立させる}}のは、3番目が倒れたときに、1番目を巻き込まないためです。' },
      { p: '法律の面では、止まったときと漏れたときの両方に報告があります。どこまでの規模なら報告が要るかは、[設計の点検](industries.html#telecom-review)で条文に当たれるようにしました。' }
    ]
  });

  ARCH.sheet({
    id: 'telecom-core', page: 'industries', industry: 'telecom', no: 'I-51-1',
    title: '使う道・つなぐ道・直す道を、3つに分ける', short: '網の構成図',
    lead: '左から契約者とほかの事業者、中央が中核網、右が管理の区画です。{{oob|装置を直す道}}は、契約者の通信と交わりません。',
    overview: { title: '中核網に届く道を、数えられる数にする', decide: '中核網へ入る道を、収容の装置、網どうしの関所、管理専用の網の3つだけにします。',
      why: ['網の設備は数が多く、1台ずつ完璧に守ることはできません。入る道の数を絞れば、見張る場所も絞れます。', '図で管理の区画を右に離したのは、線が契約者の側を通らないことを一目で確かめるためです。自社の図でも、この形に描き直すと、混ざっている線が見つかります。'],
      basis: [B('cisa-comm', '「Hardening」の全体', '管理の網の分離、拒否を基本にした通信の制限、装置どうしの管理の接続の禁止を勧めています。', 'should', '3つの道に整理したのは本教材の設計です。'), own('区画の分け方と、箱の大きさの単位は、本教材の設計です。')],
      alts: [{ opt: '装置の種類ごとに区画を作る', why: '担当の組織とは合います。ただ、どの道から攻撃が入るかが見えにくくなります。担当の表は別に作るほうが読みやすいです。' }],
      risk: '古い世代の網や、買収で加わった網には、図にない道が残りがちです。装置の一覧と実際の接続を照らして、図を直します。' },
    figure: { w: 860, h: 506,
      zones: [
        { id: 'zo', x: 8, y: 8, w: 138, h: 452, t: '使う側と、外の人', ic: 'people', tone: 'dash' },
        { id: 'zg', x: 206, y: 8, w: 138, h: 252, t: '網の入口', ic: 'router' },
        { id: 'zc', x: 404, y: 8, w: 138, h: 452, t: '中核網', ic: 'server', tone: 'central' },
        { id: 'zm', x: 602, y: 8, w: 250, h: 452, t: '管理の区画', ic: 'settings' }
      ],
      nodes: [
        { id: 'ue', x: 16, y: 46, w: 122, h: 78, t: '契約者の端末', ic: 'phone', p: ['cust'], s: '電話とデータ' },
        { id: 'peer', x: 16, y: 146, w: 122, h: 78, t: 'ほかの\n事業者の網', ic: 'globe', p: ['p-partner'], item: 'sepp' },
        { id: 'ven', x: 16, y: 346, w: 122, h: 78, t: '委託先の人', ic: 'people_team', p: 'vendor', s: '装置の保守', item: 'pam' },
        { id: 'ran', x: 214, y: 46, w: 122, h: 78, t: '無線と回線の\n収容', ic: 'cellular_data_1', p: ['p-netauth'], item: 'access' },
        { id: 'sepp', x: 214, y: 146, w: 122, h: 78, t: '網どうしの\n関所', ic: 'shield_globe', p: ['b2b'], tags: ['SEPP'], tone: 'add', item: 'sepp' },
        { id: 'ctl', x: 412, y: 46, w: 122, h: 78, t: '通信の制御', ic: 'arrow_routing', p: ['e-core'], s: '機能どうしも\n確かめ合う', item: 'nf' },
        { id: 'sub', x: 412, y: 146, w: 122, h: 78, t: '加入者の情報', ic: 'database_person', p: ['e-high'], tone: 'add', item: 'sub' },
        { id: 'hsm', x: 412, y: 246, w: 122, h: 78, t: '鍵の装置', ic: 'key', p: 'p-hsm', s: '鍵を外へ出さない', tone: 'add', item: 'sub' },
        { id: 'alt', x: 412, y: 368, w: 122, h: 78, t: '予備の中核網', ic: 'arrow_swap', p: ['p-altsite'], s: '別の地域', tone: 'keep', item: 'alt' },
        { id: 'cfg', x: 610, y: 46, w: 234, h: 78, t: '設定の原本と照合', ic: 'document_checkmark', p: ['p-fim', 'p-base'], s: '毎日比べ、計画にない変更を知らせる', tone: 'add', item: 'cfg' },
        { id: 'siem', x: 610, y: 146, w: 234, h: 78, t: '横断の検知', ic: 'data_bar_vertical', p: 'p-siem', s: '数・相手・時刻から見る', item: 'mon' },
        { id: 'oob', x: 610, y: 346, w: 104, h: 78, t: '管理専用の網', ic: 'router', p: 'p-mgmtnet', tone: 'add', item: 'oob' },
        { id: 'jmp', x: 744, y: 346, w: 100, h: 78, t: '操作の中継', ic: 'key_multiple', p: 'p-relay', item: 'pam' },
        { id: 'apr', x: 744, y: 246, w: 100, h: 78, t: '別の人の承認', ic: 'clipboard_checkmark', p: 'p-approve', item: 'pam' }
      ],
      edges: [
        { from: 'ue', to: 'ran', kind: 'radio', if: 'radio' },
        { from: 'ran', to: 'ctl', lab: 'IPsec', if: 'back' },
        { from: 'peer', to: 'sepp', if: 'n32' },
        { from: 'sepp', to: 'ctl', fs: 'r', ts: 'l', tp: .82, mid: 372, if: 'sbi' },
        { from: 'ctl', to: 'sub', if: 'sbi2', kind: 'auth' },
        { from: 'sub', to: 'hsm', if: 'key', kind: 'auth' },
        { from: 'sub', to: 'alt', fs: 'l', ts: 'l', mid: 394, if: 'rep' },
        { from: 'cfg', to: 'ctl', kind: 'mgmt', if: 'get' },
        { from: 'zc', to: 'siem', kind: 'mgmt', lab: 'syslog', if: 'log' },
        { from: 'oob', to: 'zc', kind: 'mgmt', lab: 'SSH', if: 'ops' },
        { from: 'jmp', to: 'oob', kind: 'mgmt', if: 'ops' },
        { from: 'apr', to: 'jmp', kind: 'auth', if: 'ok' },
        { from: 'ven', to: 'jmp', kind: 'mgmt', fs: 'b', ts: 'b', via: [[77, 484], [794, 484]], lab: 'RDP', if: 'vend' }
      ],
      ifs: {
        radio: W('5G の無線', '音声・データと、接続の要求', 'biz', '網と端末が互いに確かめる。番号は隠して送る', '接続のたび', '無線はだれでも受けられるため、番号の部分まで隠します。'),
        back: W('IPsec', '端末の通信と、制御の信号', 'biz', '両側の証明書', '常時', '基地局は無人の場所にあり、間の回線に触れられるおそれがあるためです。'),
        n32: W('5G の網どうし', 'ほかの事業者との、制御の信号', 'ctl', '関所どうしの証明書。相手の番号も確かめる', '常時', '相手の網の中を信じずに、つなぐためです。'),
        sbi: W('相互 TLS', '関所で確かめた後の信号', 'ctl', '機能ごとの証明書と、短い許可証', '要求のたび', '関所を通った後も、使える機能を絞ります。'),
        sbi2: W('相互 TLS', '加入者の確認の要求', 'id', '機能ごとの証明書と、短い許可証', '接続のたび', '中核網の中でも、どの機能からの要求かを確かめます。'),
        key: W('相互 TLS', '計算の依頼と、その答え', 'ctl', '使える機能を1つに限る', '接続のたび', '鍵の値を、どの機能にも渡さないためです。'),
        rep: W('IPsec', '加入者の状態の写し', 'biz', '拠点の証明書', '常時', '予備の側が、同じ加入者をすぐ受け持てるようにします。'),
        get: W('SSH', '装置の設定の取り出し', 'ctl', '読むだけの権限', '毎日', '装置に書く権限と、照らす権限を分けるためです。'),
        log: W('syslog', '操作・設定・信号の記録', 'log', 'TLS で送る。通信の中身は含めない', '常時', '装置の中の記録は、装置を奪われると消されるためです。'),
        ops: W('SSH', '装置の操作', 'ctl', '中継が個人を確かめる。鍵は人に渡さない', '変更のたび', '装置が広く対応している方式だからです。'),
        ok: W('HTTPS', '作業の内容・時間・相手の装置', 'ctl', '申請した人とは別の人が認める', '作業のたび', '普段の業務の画面で済ませ、記録を残します。'),
        vend: W('RDP', '操作の画面', 'ctl', '多要素認証。画面だけを渡す', '保守のとき', '委託先の端末を、管理の網に直接つながせないためです。')
      },
      legend: { data: '通信と制御の信号', add: 'この事業で足す部品' },
      note: '社内の業務のシステムは省きました。「予備の中核網」は、同じ構成をもう1つ持つことを表します。5G の言葉で書きましたが、固定の網でも3つの道の分け方は同じです。' },
    items: {
      access: I(1, '収容の装置は、奪われる前提で置く', '無人の場所にあり、手で触れられる', '基地局や収容の装置には、加入者の情報も長く使う鍵も置きません。中核網との間は暗号で守ります。',
        ['現地に入られると、装置の中身は読まれるものと考えました。守る物を置かなければ、奪われても失う物が少なくなります。'],
        [S('IA-3 Device Identification and Authentication', '接続を張る前に、機器を一意に識別し、認証するよう求めています。', '収容の装置も「機器」に数え、証明書を1台ずつ配ります。'), own('装置に置かない物の線引きは、本教材の設計です。')],
        '装置そのものを偽物に替えられると、近くの端末を集められます。証明書の期限を短くし、場所が変わった装置を止めます。', [['現地の警備だけを強くする', '人の侵入は減ります。数が多いと費用が続きません。人が集まる大きな局舎では、両方を行います。']]),
      sepp: I(2, 'ほかの事業者とは、関所1か所で話す', 'TS 33.501。相手の番号も確かめる', '制御の信号は関所（SEPP）で受け、相手を証明書で確かめ、相手が使ってよい番号かを見て、構成を隠して中へ渡します。',
        ['乗り入れの相手は何百もあり、その中の1つが乗っ取られることは起こりえます。相手を信じるかではなく、信号の1つずつが相手の権限の中かを見ます。'],
        [B('ts33501', '13.1.2（PDF 177ページ）', '関所どうしの制御の接続（N32-c）に、TLS を使うとします。', 'must', '通信の方式まで仕様で決まっているので、独自の方式で代えません。'), B('ts33501', '5.9.3.2（PDF 44ページ）', '送る側の関所が、その事業者の番号を使ってよいかを、受ける側が確かめられることを求めています。', 'must', '名乗った番号を信じない、という決まりにしました。')],
        '正しい相手から、正しい形で大量の問い合わせが来る攻撃は残ります。相手ごとに数の上限を置きます。', [['相手ごとに専用線でつなぐ', '相手は確かになりますが、相手の網の中の侵害は防げません。専用線の上に、同じ関所を置きます。']]),
      nf: I(3, '中核網の中でも、互いに確かめる', '機能どうしの証明書と、短い許可証', '通信の制御を担う機能どうしは、証明書で互いを確かめ、使ってよい働きを許可証で絞ります。',
        ['今の中核網は、汎用のサーバの上のソフトの集まりです。1つの機能が破られたとき、同じ区画にいるだけで全部に届く状態を避けます。'],
        [B('ts33501', '13.1.0（PDF 175ページ）', 'すべての機能が、互いに認証する TLS に対応するとし、別の手段で守らないときは網の中でも使うとします。', 'must', '「別の手段」を例外にせず、いつも使う形に強めました。'), B('ts33501', '13.4.1（PDF 198ページ）', '機能が使う働きの許可に、OAuth 2.0 の仕組みを使い、機能の台帳が許可証を出すとします。', 'must', '許可証の期限を短くすることは、本教材の判断です。')],
        '証明書の期限切れで、機能どうしが一斉に話せなくなる事故があります。期限の一覧を、止まる事故の原因として監視します。', [['中核網の入口だけを守る', '設定は簡単です。機能が専用の装置だった時代には通用しました。ソフトになった今は、内側の守りが要ります。']]),
      sub: I(4, '加入者の情報は、計算の答えだけを返す', '鍵は装置の外へ出さない', '加入者の確認は、鍵の装置の中で計算し、答えだけを返します。窓口や料金の仕組みには、別の番号を渡します。',
        ['保管の場所を破られても、鍵が別の装置にあれば、なりすましの端末は作れません。', '窓口の画面から加入者の確認の情報まで見える作りだと、窓口の1人が狙われるだけで漏れます。'],
        [S('SC-12 Cryptographic Key Establishment and Management', '鍵の作成・配布・保管・廃棄を、決めた要件で管理するよう求めています。', '鍵の置き場所を、情報の置き場所から分けました。'), T('T1530', 'Data from Cloud Storage', 'クラウドの保管場所から、データを盗む手口を載せています。', '加入者の情報の写しを、分析のためにクラウドへ置くときも、同じ条件を当てます。')],
        '分析や試験のために取り出した写しが、最も守りの弱い場所になります。取り出す項目と期限を決めます。', [['データベースの暗号化だけにする', '媒体の盗難には効きます。動いているシステムを奪った攻撃者には、正しい利用者と同じ物が見えます。']]),
      oob: I(5, '管理の網は、線から分ける', '業務の網が詰まっても、装置に届く', '管理の網は、契約者の通信と別の線・別の装置で作り、入れるのは操作の中継だけにします。',
        ['同じ装置の中で仮想的に分けるだけでは、その装置が止まると両方が止まります。通信事業では、物理的に分ける費用に見合うと判断しました。'],
        [B('cisa-comm', '「Hardening」の、管理の網についての項目', '業務の通信から物理的に分けた管理の網を勧めています。', 'should', '全部の装置が無理なら、中核網から始めます。')],
        '管理の網の中の装置は、更新が忘れられがちです。業務の装置と同じ台帳に載せます。', [['仮想的に分ける', '費用は下がります。末端の小さな局舎では、これで足ります。中核網では選びません。']]),
      pam: I(6, '操作は、別の人が認めてから中継を通す', '委託先にも、社員と同じ手順を当てる', '装置の操作は、申請、別の人の承認、多要素認証、中継、録画の順に通します。委託先には画面だけを渡します。',
        ['網の装置の管理者は、1つの操作で広い範囲を止められます。悪意だけでなく、打ち間違いも同じ所で止めます。', '委託先に別の入口を作ると、そこだけ記録が残りません。入口を同じにしました。'],
        [S('AC-3(2) Dual Authorization', '決めた操作に、二重の認可を強制するよう求めています。', '広い範囲に届く操作を対象にします。1台の点検の操作には当てません。'), S('MA-4 Nonlocal Maintenance', '離れた場所からの保守を承認し、見張り、強い認証を使い、終わったら接続を切るよう求めています。', '委託先の保守の手順に、そのまま当てはめました。'), T('T1199', 'Trusted Relationship', '信頼された取引先のつながりを使って入り込む手口を載せています。', '委託先の入口を分けて甘くしない理由です。')],
        '障害の夜は、承認を待てません。封をした緊急用のアカウントを使い、翌朝に全部の操作を見直します。', [['承認の代わりに、録画だけを残す', '後から調べられますが、止まった通信は戻りません。影響の小さい装置に限ります。']]),
      cfg: I(7, '装置の設定は、毎日比べる', '攻撃の跡は、設定の差に出る', '原本と装置の設定・基本ソフトを毎日比べ、差があれば変更の申請と照らします。',
        ['検知の道具を入れられない装置では、設定の差が最も確かな知らせになります。申請のない差は、誤りか攻撃のどちらかです。'],
        [B('cisa-comm', '「Strengthening Visibility」の、設定の変更についての項目', '計画にない設定の変更を調べ、知らせる仕組みを勧めています。', 'should', '「計画にない」を、申請の記録で判定する形にしました。'), S('SI-7 Software, Firmware, and Information Integrity', 'ソフト・ファームウェア・情報の、許可のない変更を見つける道具を使うよう求めています。', '網の装置の基本ソフトも、対象に入れました。')],
        '装置が、偽の設定を答えるように改造される場合があります。時々、装置の外から測った動きとも照らします。'),
      mon: I(8, '中身を見ずに、異常を見つける', '通信の秘密を守りながら見張る', '見張りの材料は、操作の記録、経路の変化、信号の数・相手・時刻に限ります。通信の中身は集めません。',
        ['見張りのために中身を集めると、その保管場所が、最も守るべき物になります。集めないことが、いちばん強い守りです。'],
        [S('SI-4 System Monitoring', '攻撃の兆しと、許可のない接続を見つけるように見張ることを求めています。', '何を見るかは組織が決めます。中身を除いたのは本教材の設計です。'), L('l-telecom', 'Mp-Ch_2-Se_4-Ss_1-At_41', '第41条第6項第3号', '通信の秘密が侵されないようにすることを、技術基準で確保する事項に挙げています。', '見張りの仕組みにも、同じ条件が当たると読みました。')],
        '数だけでは、少ない回数の狙った攻撃を見落とします。加入者の情報への問い合わせだけは、1件ずつ理由を残します。'),
      alt: I(9, '戻す時間は、役割ごとに決める', 'RTO と RPO を、1つの数にしない', '通信の制御は、切り替えで数秒から数分、加入者の状態は失う量をほぼ0、料金の記録は後から計算し直せる形を目安にします。',
        ['全部に同じ厳しさを求めると、費用が足りず、どれも中途半端になります。止まると困る順に、時間の目標を分けました。', '時間の値は例です。自社では、契約と、報告が要る事故の基準の両方より短く決めます。'],
        [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間（RTO）は、受け入れられない影響が出るまでの長さとして決めるとします。', 'info', 'システムの都合ではなく、影響の側から決めると読みました。'), L('l-telecom-r', 'Mp-Ch_5-At_58', '第58条第2項', '報告が要る重大な事故を、役務の区分ごとに、止まった時間と影響を受けた利用者の数で定めています。', '自社の役務の行を見て、RTO の上限に使います。'), own('目安の時間は、本教材の例です。')],
        '予備へ切り替えた直後に、同じ攻撃で予備も奪われることがあります。切り替える前に、入られた道を閉じます。', [['すべてを常に二重にする', '判断が要らず、速く切り替わります。利用者が多い制御の機能では選びます。料金の計算まで広げると、費用に見合いません。']])
    },
    body: [
      { h: '自社の図に当てはめるとき' },
      { p: 'まず、装置を1台選び、「だれが、どこから、設定を変えられるか」を全部書き出します。{{oob|管理専用の網}}以外の道が1つでもあれば、そこが最初に直す場所です。' },
      { p: '小さな事業者で、中核網をほかの会社から借りている場合は、{{sepp|関所}}と{{sub|加入者の情報}}の守りがどちらの責任かを、契約に書きます。図の右半分だけを自分で持つ形になります。' }
    ]
  });

  ARCH.sheet({
    id: 'telecom-attack', page: 'industries', industry: 'telecom', no: 'I-51-2',
    title: '静かに居座る攻撃を、4つの場所で断つ', short: '攻撃の経路',
    lead: '網の装置を奪って長く居座る攻撃を、上から順に追います。中央の列が起きる被害、右の列が止める場所です。{{a-leak|漏れる}}、{{a-tamper|書き換わる}}、{{a-stop|止まる}}の3つは、同じ入口から枝分かれします。',
    overview: { title: '派手に止める攻撃より、居座る攻撃を先に考える', decide: '攻撃者の目的を、通信を止めることだけに絞らず、長く隠れて通信の相手を集めることまで広げて設計します。',
      why: ['止める攻撃は、起きた瞬間に分かります。居座る攻撃は、気づくまで被害が続きます。見つけにくいほうに合わせて見張りを作れば、止める攻撃の準備の段階も見つけられます。'],
      basis: [B('cisa-comm', '冒頭の説明', '通信の事業者の網に入り込んだ、大規模な諜報の活動を受けて書かれた手引きです。', 'info', '居座る攻撃を、起こりうる想定ではなく、起きたことのある攻撃として扱いました。'), own('段の順番と、止める場所の割り当ては、本教材の設計です。')],
      risk: '図は1つの流れだけです。内部の人が手引きする場合は、最初の2段を飛ばして始まります。' },
    figure: flow([{ t: '攻撃者の動き', ic: 'bug' }, { t: '起きること', ic: 'warning' }, { t: '止める場所', ic: 'shield_checkmark', tone: 'central' }], [
        { lane: 0, t: '見えている管理の口を探す', s: '更新の遅れた装置を狙う', ic: 'search', item: 'a-find' },
        { lane: 2, t: '管理の口を外に出さない', s: '管理専用の網だけで開く', ic: 'router', p: ['p-mgmtnet'], item: 'a-find', same: true },
        { lane: 0, t: '管理者の資格情報を使う', s: '委託先や古いアカウント', ic: 'key', item: 'a-cred' },
        { lane: 2, t: '中継と多要素認証', s: '装置に直接入る道をなくす', ic: 'key_multiple', p: ['p-relay', 'p-mfa'], item: 'a-cred', same: true },
        { lane: 0, t: '設定を変えて居座る', s: '通信の写しを外へ送る', ic: 'settings', item: 'a-tamper' },
        { lane: 1, t: '書き換わる', s: '経路と設定が、知らない形になる', ic: 'edit', item: 'a-tamper', same: true },
        { lane: 2, t: '設定の原本と照合', s: '申請のない差を知らせる', ic: 'document_checkmark', p: ['p-fim', 'p-base'], item: 'a-tamper', same: true },
        { lane: 1, t: '漏れる', s: 'だれがだれと話したかが集まる', ic: 'eye', item: 'a-leak' },
        { lane: 2, t: '加入者の情報を奥に置く', s: '問い合わせの数を見張る', ic: 'database_person', p: ['e-high'], item: 'a-leak', same: true },
        { lane: 1, t: '止まる', s: '緊急の通報と、他の産業に広がる', ic: 'plug_disconnected', item: 'a-stop' },
        { lane: 2, t: '別の地域へ切り替える', s: '直す道は、別の回線で残す', ic: 'arrow_swap', p: ['p-altsite'], item: 'a-stop', same: true }
      ], '左から右へ、同じ段は同じ時に起きることを表します。攻撃の手口の名前は、番号を選ぶと出ます。'),
    items: {
      'a-find': I(1, '入口：外から見える管理の口', '装置の弱点が、最初の足場になる', '管理の画面や操作の口を、契約者の側とインターネットから見えなくします。', ['網の装置は、止めにくいので更新が遅れます。弱点をすぐ直せないなら、届かなくするほうが確実です。'],
        [T('T1190', 'Exploit Public-Facing Application', '外に面したシステムの弱点を突いて入る手口です。', '管理の口を「外に面したシステム」にしないことで、断ちます。'), S('SC-7(5) Deny by Default — Allow by Exception', '通信を基本は拒み、許したものだけを通すよう求めています。', '管理の網の出入りにも当てます。')],
        '通信を扱う部分の弱点は、口を閉じても残ります。更新の順番を、外に面した装置から付けます。', [['弱点の情報が出たらすぐ更新する', '理想です。ただ、停止を伴う更新はすぐにできません。届かなくすることと、両方を行います。']]),
      'a-cred': I(2, '広がり：正しい管理者のふり', '盗んだ資格情報は、警報を鳴らさない', '装置への操作を中継に集め、多要素認証を通します。中継を通らない操作は、中身を問わず警報にします。', ['正しい名前とパスワードで入られると、操作の中身だけでは見分けられません。「どこから来たか」で見分けられるようにしました。'],
        [T('T1078', 'Valid Accounts', '正しいアカウントの資格情報を使って入る手口です。', '資格情報だけでは入れない作りにする理由です。'), B('cisa-comm', '「Hardening」の、認証についての項目', '盗まれにくい多要素認証を使い、装置のローカルのアカウントは緊急のときだけにすることを勧めています。', 'should', '装置の中のアカウントは、数を台帳で数えられるまで減らします。')],
        '中継の装置が奪われると、全部に届きます。中継の管理は、別の人と別の認証に分けます。', [['装置ごとに強いパスワードを付ける', '推測は防げますが、盗まれた後には効きません。中継に対応しない古い装置では、これを残し、接続元を絞ります。']]),
      'a-tamper': I(3, '改ざん：経路と設定を変えられる', '通信を、攻撃者の所へ寄り道させる', '設定の差を毎日比べ、経路の変化を見張ります。', ['書き換えは、通信を止めずに行われます。利用者からの苦情では気づけないので、自分で差を探します。'],
        [T('T1565', 'Data Manipulation', 'データを書き換えて、結果を変えたり、活動を隠したりする手口です。', '設定も「データ」に数えました。'), T('T1040', 'Network Sniffing', '通信を写して、認証の情報などを集める手口です。', '装置を奪った後の目的の1つとして見ます。')],
        '攻撃者が、変更の申請まで作ると見抜けません。申請と承認の仕組みを、装置の管理とは別の認証に置きます。', [['設定の変更を、全部人が見る', '変更の数が多く、続きません。機械で差を出し、人は差だけを見ます。']]),
      'a-leak': I(4, '漏えい：だれとだれが話したか', '中身がなくても、関係が分かる', '加入者の情報と通信の記録は、問い合わせの理由を残し、数の上限を置きます。', ['通信の相手と時刻と場所を集めると、中身を読まなくても、その人の行動が分かります。中身と同じ重さで扱います。'],
        [L('l-telecom-r', 'Mp-Ch_5-At_57', '第57条', '業務の停止や通信の秘密の漏えいがあったときの、速やかな報告と、報告書の提出を定めています。', '漏れたかもしれない段階で、数と範囲を出せる記録が要ると読みました。'), own('問い合わせの上限と、理由を残す作りは、本教材の設計です。')],
        '法令に基づく開示の仕組みは、正しい入口です。攻撃者にとっても近道になるので、別の認証と記録に分けます。', [['記録の保管を短くする', '漏れる量が減る、良い方法です。障害の調査に要る期間と合わせて決めます。']]),
      'a-stop': I(5, '停止：最後に切られる', '準備は、前の段で終わっている', '別の地域への切り替えと、直す道の確保を、年に1回以上、本物の設備で試します。', ['居座った攻撃者は、いつでも止められます。止められた後に頼れるのは、切り替えと、直す道だけです。'],
        [T('T1498', 'Network Denial of Service', '通信の容量を使い切らせて、使えなくする手口です。', '外からの大量の通信も、同じ切り替えと絞り込みで受けます。'), L('l-telecom-e', 'Mp-Ch_2-Se_1-Ss_1-At_8', '第8条', '通信が1か所に集中したことを見つけ、集中を規制する機能を求めています。', '攻撃でも災害でも、集中を絞る機能は同じ物が使えます。')],
        '試す回数を減らすと、切り替えの手順が古くなります。普段から両方を使う作りなら、試験は軽く済みます。', [['攻撃の間は、全部を切る', '広がりは止まりますが、緊急の通報も止まります。切る単位を、地域と機能で細かくしておきます。']])
    },
    body: [
      { h: 'よくある誤り' },
      { ul: ['管理の口を、パスワードだけで外に出している。「一時的に」開けた口が、数年残っています。', '監視の道具を通信の装置に入れたつもりで、実際は社内のサーバだけを見ている。', '予備の設備を、同じ日に同じ版へ更新している。不具合が両方に入ります。', '連絡の手段が、自社の携帯電話だけになっている。止まった日に、直す人が集まれません。'] },
      { p: '最初に効くのは、{{a-find|管理の口を隠す}}ことです。費用が小さく、ほかの段の攻撃を始めにくくします。' }
    ]
  });

  ARCH.sheet({
    id: 'telecom-place', page: 'industries', industry: 'telecom', no: 'I-51-3',
    title: '通信を続ける部分は手元に、周りの業務はクラウドに', short: 'クラウドの置き分け',
    lead: '左が自社の局舎、右がクラウドです。{{pl-own|切れても動くべき物}}を左に残し、{{pl-out|止まっても通信に響かない物}}から右へ移します。AWS と Azure で、部品の名前だけが変わります。',
    overview: { title: '「クラウドが切れたら、何が止まるか」で分ける', decide: '通信の制御・加入者の確認・管理専用の網は局舎に置き、分析・契約者向けの画面・記録の保管をクラウドに置きます。',
      why: ['技術としては、中核網もクラウドで動かせます。それでも手元を基本にしたのは、クラウドへの回線自体が、守る対象の網の上にあるからです。網が止まるとクラウドに届かず、クラウドに届かないと網が直せない、という輪を作らないようにします。'],
      basis: [own('置き分けの線は、本教材の設計です。'), B('az-nexus', '概要', '通信の事業者向けに、事業者の場所に置く基盤と Azure からの管理を組み合わせる製品だと説明しています。', 'info', 'クラウドの会社も、中核網の処理は事業者の場所に置く形を用意していると読みました。')],
      alts: [{ opt: '中核網の予備を、クラウドに置く', why: '設備を持たずに済みます。小さな事業者や、企業向けの専用の網なら有力です。クラウドへの回線を、自社の網と別の会社にすることが条件です。' }],
      risk: 'クラウドの側の管理の画面が止まると、手元の設備の設定も変えられない製品があります。切れたときにできることを、契約の前に確かめます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS', '自社の局舎に残す', [['通信の制御と、予備の中核網', 'pl-own'], ['加入者の情報と、鍵の装置', 'pl-own'], ['管理専用の網と、操作の中継', 'pl-own']], [
        { id: 'op', at: 'own', t: 'AWS Outposts', ic: 'aws:AWS-Outposts-family', s: '局舎で動かす', item: 'pl-edge' },
        { id: 'dx', at: 'line', t: 'AWS Direct Connect', ic: 'aws:AWS-Direct-Connect', s: '2社の回線で', item: 'pl-line' },
        { id: 'cg', at: [0, 0], t: 'Amazon Cognito', ic: 'aws:Amazon-Cognito', s: '契約者の画面', item: 'pl-out' },
        { id: 's3', at: [1, 0], t: 'Amazon S3', ic: 'aws:Amazon-Simple-Storage-Service', s: '消せない記録', item: 'pl-log' },
        { id: 'ct', at: [2, 0], t: 'AWS CloudTrail', ic: 'aws:AWS-CloudTrail', s: '組織の証跡', item: 'pl-log' },
        { id: 'wl', at: [0, 1], t: 'AWS Wavelength', ic: 'aws:AWS-Wavelength', s: '通信の網の端', item: 'pl-edge' },
        { id: 'hs', at: [1, 1], t: 'AWS CloudHSM', ic: 'aws:AWS-CloudHSM', s: 'クラウド側の鍵', item: 'pl-key' }
      ], W('TLS', '記録と、番号を置き換えた利用の情報', 'log', '両側の証明書。加入者の番号は置き換える', '常時', '専用線でも、中身は別に守ります。'), icoAws) },
      { t: 'Azure', figure: place('Azure', '自社の局舎に残す', [['通信の制御と、予備の中核網', 'pl-own'], ['加入者の情報と、鍵の装置', 'pl-own'], ['管理専用の網と、操作の中継', 'pl-own']], [
        { id: 'op', at: 'own', t: 'Azure Operator Nexus', ic: 'az:Azure-Operator-Nexus', s: '局舎で動かす', item: 'pl-edge' },
        { id: 'dx', at: 'line', t: 'ExpressRoute', ic: 'az:ExpressRoute-Circuits', s: '2社の回線で', item: 'pl-line' },
        { id: 'cg', at: [0, 0], t: 'Entra External ID', ic: 'az:External-Identities', s: '契約者の画面', item: 'pl-out' },
        { id: 's3', at: [1, 0], t: 'Blob Storage', ic: 'az:Storage-Accounts', s: '消せない記録', item: 'pl-log' },
        { id: 'ct', at: [2, 0], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '横断の検知', item: 'pl-log' },
        { id: 'hs', at: [1, 1], t: 'Managed HSM', ic: 'az:Key-Vaults', s: 'クラウド側の鍵', item: 'pl-key' }
      ], W('TLS', '記録と、番号を置き換えた利用の情報', 'log', '両側の証明書。加入者の番号は置き換える', '常時', '専用線でも、中身は別に守ります。'), icoAz + 'Managed HSM は、Key Vault のアイコンで表しました。') }
    ] },
    items: {
      'pl-own': I(1, '手元に残す3つ', '切れたら困る物を、切れる線の先に置かない', '通信の制御、加入者の情報と鍵、管理専用の網は、局舎に置きます。', ['3つとも、クラウドに届かない状態で動く必要があります。直す道まで含めたのは、障害のときに最初に使うからです。'], [own('本教材の設計です。切れた状態で動くかを、置き場所を決める最初の問いにしました。'), S('CP-2(8) Identify Critical Assets', '重要な業務を支える資産を特定するよう求めています。', '特定した資産のうち、切れても要る物を手元に残します。')], '手元の設備は、自分で更新し続ける責任があります。人を続けて置けないなら、共同の設備を借りる方法も比べます。', [['全部を手元に置く', '頼る先は減ります。分析や画面まで手元に置くと、更新する人が足りなくなります。']]),
      'pl-edge': I(2, '局舎の中でクラウドの部品を使う', '同じ道具で管理し、処理は手元で行う', '遅れを嫌う処理は、局舎に置くクラウドの機器で動かします。', ['クラウドの作り方に慣れた人が、そのまま手元の設備も扱えます。ただし、管理の画面はクラウドの側にあるので、中核網の必須の機能には使いません。'], [B('az-nexus', '概要', '事業者の、通信の処理が多い業務と重要なアプリのために作った基盤だと説明しています。', 'info', '使える場面の1つとして載せました。勧める製品としてではありません。'), own('必須の機能に使わないという条件は、本教材の設計です。')], '接続が切れたときの動きは、製品と版で違います。切断した試験の結果を、契約の条件に入れます。', [['クラウドの地域だけを使う', '管理は楽です。遅れが問題にならない業務なら、こちらを選びます。']]),
      'pl-line': I(3, 'クラウドへの線は、2社に分ける', '自社の網だけに頼らない', 'クラウドへの専用線は、道と会社を2つに分けます。', ['通信の会社は、自社の回線でクラウドにつなぎがちです。自社の網が止まると、監視と記録の保管も同時に失います。'], [B('aws-dx', '概要', '専用線は、途中のインターネットの事業者を通らずに AWS へつなぐ仕組みだと説明しています。', 'info', '途中の事業者を減らせますが、線が切れることは別に考えます。'), B('az-er', '概要', '接続は、公開のインターネットを通らないと説明しています。', 'info', '暗号化されているという意味ではないので、上に TLS を重ねました。')], '2社の回線が、同じ管路や同じ建物を通ることがあります。道の地図で確かめます。', [['インターネットの上の IPsec を予備にする', '費用が小さく、十分なことも多いです。記録の送信だけなら、これで足ります。']]),
      'pl-log': I(4, '記録は、装置から遠い所に置く', '網の装置を奪われても、消せない', '操作と設定の記録を、クラウドの変更できない保管に送ります。', ['管理の区画ごと奪われる場合を考えると、記録は別の権限の下に置くのが確実です。'], [B('aws-lock', '「Compliance mode」の説明', '厳しいほうの設定では、最上位の利用者でも、期間の間は上書きと削除ができないと説明しています。', 'info', '期間を長くしすぎると、間違って入れた情報も消せません。'), B('az-blob', '概要', '決めた期間、変更も削除もできない状態で保管できると説明しています。', 'info', '同じ働きなので、置き方も同じにしました。')], '通信の相手が分かる記録は、それ自体が守る対象です。送る前に番号を置き換えます。', [['手元の別の区画に置く', '外に出さずに済みます。その場合も、管理者を網の担当と分けます。']]),
      'pl-key': I(5, 'クラウドの鍵と、網の鍵を混ぜない', '別の装置、別の担当', 'クラウドに置くデータの鍵はクラウドの専用の装置で、加入者の確認の鍵は局舎の装置で守ります。', ['1か所にまとめると、どちらか片方の事情で、もう片方の鍵まで触ることになります。'], [B('aws-hsm', '概要', '1つの利用者だけが使う、基準に沿った鍵の装置だと説明しています。', 'info', 'クラウドの会社と鍵を分けたいときの選択肢です。'), B('az-hsm', '概要', '1つの利用者だけが使う、FIPS 140-3 レベル3の検証を受けた鍵の装置だと説明しています。', 'info', '同じ役割に置きました。')], '鍵の装置を増やすと、期限切れと紛失の事故が増えます。鍵の台帳は1つにします。', [['クラウドの標準の鍵の管理を使う', '多くのデータはこれで足ります。通信の相手が分かる記録だけ、専用の装置にします。']]),
      'pl-out': I(6, '契約者の画面は、クラウドに出す', '申し込みの集中を、網から離す', '契約の手続きと利用量の画面は、クラウドの顧客の認証と公開の入口に置きます。', ['障害のときは、状況を見ようとする人が画面に集まります。網の設備と分けておけば、画面が混んでも通信に響きません。'], [B('aws-cognito', '概要', 'Web とスマートフォンのアプリのための、利用者の名簿と認証の仕組みだと説明しています。', 'info', '社員の認証基盤とは別の物を使います。'), B('az-ext', '概要', '顧客の ID と入口を管理する仕組みを含むと説明しています。', 'info', '同じ役割に置きました。')], '障害の知らせを、自社の網の上だけに出すと、読めない人が出ます。ほかの経路でも知らせます。')
    }
  });

  ARCH.sheet({
    id: 'telecom-review', page: 'industries', industry: 'telecom', no: 'I-51-4',
    title: '図面を見る前に、8つの問いで確かめる', short: '設計の点検',
    lead: '設計の会議で、上から順に聞く問いです。{{r-exit|直す道}}と{{r-rec|戻す時間}}で答えに詰まったら、ほかの項目より先に直します。',
    overview: { title: '「あるか」ではなく「切れたらどうなるか」を聞く', decide: '点検の問いは、部品の有無ではなく、壊れたときの動きを聞く形にします。',
      why: ['「予備はありますか」と聞くと、答えはいつも「はい」になります。「その予備は、最後にいつ通信を受け持ちましたか」と聞けば、動くかどうかが分かります。'],
      basis: [own('問いの選び方と順番は、本教材の設計です。')], risk: '問いに答えられても、実際に動くとは限りません。直す道と戻す時間は、試験の記録まで見ます。' },
    figure: { type: 'matrix', cols: ['見る所', '聞くこと', '合格の形', 'よくある誤り'], rows: [
      { item: 'r-prio', ic: 'scales', cells: ['守る順番', '通信・情報・業務の順が決まっているか', '切る順番の表に、持ち主の名前がある', '全部を最優先にしている'] },
      { item: 'r-exit', ic: 'router', cells: ['直す道', '業務の網を抜いても、装置に入れるか', '抜いた試験の記録がある', '仮想的に分けただけで、同じ装置を通る'] },
      { item: 'r-priv', ic: 'key_multiple', cells: ['認証と特権', '中継を通らずに操作できる装置は何台か', '0台。残る装置は期限つきの例外', '緊急用のアカウントを、普段も使う'] },
      { item: 'r-peer', ic: 'handshake', cells: ['外部接続', '相手の番号を偽った信号を拒むか', '試験の相手と、拒んだ記録がある', '契約があるので信じている'] },
      { item: 'r-mon', ic: 'eye', cells: ['監視', '申請のない設定の変更に、何分で気づくか', '差を入れる試験で、当番に届く', '社内のサーバだけを見ている'] },
      { item: 'r-rec', ic: 'arrow_undo', cells: ['復旧', '役割ごとの RTO と RPO を言えるか', '値と、最後に測った日が並ぶ', '全部に同じ値を書いている'] },
      { item: 'r-rule', ic: 'gavel', cells: ['規格と制度', '報告が要る事故を、だれが判断するか', '役務の区分ごとの基準と連絡先がある', '止まった後で条文を探す'] },
      { item: 'r-vendor', ic: 'people_team', cells: ['委託先', '契約を切った日に、入口も閉じるか', '台帳と中継の一覧が同じ', '保守の会社ごとに、別の入口がある'] }
    ], note: '問いは、設計の段階と、動かし始めた後の年に1回、同じものを使います。' },
    items: {
      'r-prio': I(1, '守る順番を、切る順番に直す', '順番が、障害の夜の判断になる', '守る順番の表を、切り離す順番の表に書き直してもらいます。', '「通信が大事」とだけ決めても、社内を切るか迷います。切る順番まで書いて、初めて使えます。', [S('CP-2(8) Identify Critical Assets', '重要な業務を支える資産を特定するよう求めています。', '特定した一覧に、切る順番を足しました。')], '順番は、契約や季節で変わります。年に1回見直します。', [['その場で責任者が決める', '状況に合わせられます。責任者に連絡がつかない夜に困ります。表を基本にし、変えるときだけ責任者が決めます。']]),
      'r-exit': I(2, '直す道を、抜いて確かめる', '図ではなく、試験で見る', '業務の網を1か所止め、管理の網だけで装置に入れるかを見ます。', '図の上で分かれていても、途中の装置や名前の解決が共通のことがあります。抜けば、すぐ分かります。', [B('cisa-comm', '「Hardening」の、管理の網についての項目', '物理的に分けた管理の網を勧めています。', 'should', '分かれているかを、止める試験で判定します。')], '試験そのものが障害になりえます。小さな局舎から始めます。', [['構成図の確認で済ませる', '早く終わります。前の年に抜いた試験の記録があるなら、これで足ります。']]),
      'r-priv': I(3, '例外の数を数える', '方針ではなく、台数を聞く', '中継を通らない装置の台数と、それぞれの期限を出してもらいます。', '「原則は中継」という答えでは、例外の大きさが分かりません。数なら、減っているかどうかを追えます。', [S('AC-6(9) Log Use of Privileged Functions', '特権の機能の実行を、記録するよう求めています。', '記録に出ない操作の道を、例外として数えます。')], '台帳にない装置は、数にも入りません。通信の記録と台帳を照らします。', [['全部の装置を、期限までに中継へ寄せる', '理想です。対応しない古い装置は、接続元を絞って残し、更新の計画に入れます。']]),
      'r-peer': I(4, '偽の相手を演じてみる', '拒んだ記録があるか', '試験の環境で、使ってよい番号ではない信号を送り、関所が拒むかを見ます。', '設定は入っていても、検査が「記録だけ」になっていることがあります。', [B('ts33501', '5.9.3.2（PDF 44ページ）', '送り手が使う番号の権限を、受ける側が確かめられることを求めています。', 'must', '機能があることと、有効になっていることを分けて見ます。')], '試験で通っても、相手が増えたときに設定が漏れます。相手を足す手順に、この試験を入れます。', [['相手の監査の報告書を読む', '相手の組織の様子は分かります。届いた信号を拒めるかは、自分で試すしかありません。']]),
      'r-mon': I(5, '差を1つ、わざと入れる', '気づくまでの時間を測る', '害のない設定の変更を申請なしで入れ、当番に届くまでの時間を測ります。', '監視の道具の一覧より、1回の試験のほうが多くを教えてくれます。', [S('CA-8 Penetration Testing', '決めた頻度で、侵入の試験を行うよう求めています。', '小さな試験を回数多く行う形に読み替えました。')], '試験だと知っている人が対応すると、時間が短く出ます。当番には知らせずに行います。', [['記録の量で評価する', '量は集めやすい数ですが、気づけるかは分かりません。']]),
      'r-rec': I(6, '測った日を聞く', '目標の値だけでは足りない', '役割ごとの RTO と RPO に、最後に実測した日と値を並べてもらいます。', '目標は、測って初めて意味を持ちます。測っていない値は「不明」と書いてもらいます。', [B('sp800-34', '3.2.1（PDF 31ページ）', '失ってよいデータの時点（RPO）と、復旧の時間（RTO）を、業務への影響から決めるとします。', 'info', '決めた値と、測った値の両方を持つ形にしました。')], '小さな障害で測った値は、大きな障害に当てはまりません。拠点ごと失う場合を、机上でも考えます。'),
      'r-rule': I(7, '報告の判断を、先に決める', '条文を、止まる前に読む', '自社の役務の区分、報告が要る時間と人数、連絡先を1枚にまとめてもらいます。', '事故の最中に、どの区分かを調べる余裕はありません。', [L('l-telecom-r', 'Mp-Ch_5-At_58', '第58条', '報告が要る事故を、役務の区分・時間・利用者の数で定めています。', '区分の判断は、法務と一緒に先に済ませます。'), L('l-telecom', 'Mp-Ch_2-Se_3-At_28', '第28条第2項', '重大な事故が起きるおそれがあると認められる事態にも、報告を定めています。', '止まっていなくても、報告が要る場合があると読みました。'), L('l-cyber', 'Mp-Ch_2-At_5', '第5条', '特別社会基盤事業者に、届け出た計算機への侵害などの報告を義務づけています。', '自社が指定されているかを、最初に確かめます。')], '複数の法律の報告が、別々の相手と期限で重なります。1つの事案で、全部の期限を並べます。'),
      'r-vendor': I(8, '契約の終わりを、入口の終わりにする', '保守の会社の一覧を照らす', '契約の台帳と、中継に登録した人の一覧を並べ、余りを見ます。', '設備は20年使われ、保守の会社は途中で替わります。古い会社の入口が残ると、だれも見ていない道になります。', [B('sp800-82', '6.2.10（PDF 140ページ）', '離れた場所からの接続は、理由があるときだけ許し、要らなくなったら消すべきだとします。', 'should', '制御の設備に向けた文書ですが、長く使う通信の設備にも当てはまると考えました。')], '人の入れ替わりは、契約が続いていても起きます。人の単位で、期限を付けます。')
    },
    body: [{ h: '当てはまる規格と制度' }, { table: { caption: '日本で通信の設備を持つ会社を想定しました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '設計で見る所'], rows: [
      ['電気通信事業法・施行規則', '電気通信事業者', '停止・漏えい・重大な事故の報告'], ['事業用電気通信設備規則', '設備の種類ごとに条文が違う', '予備の機器、集中の規制、停電への備え'], ['重要電子計算機の被害の防止の法律', '特別社会基盤事業者に限る', '計算機の届け出と、侵害の報告'], ['3GPP TS 33.501', '5G の網', '関所、機能どうしの認証、番号を隠すこと'], ['個人情報の保護に関する法律', '個人情報を扱う事業者', '漏えいの報告と、本人への知らせ']] } }]
  });

  /* ============ ⑧ 放送・報道・配信メディア ============ */
  industry({
    id: 'broadcast', no: 'I-52', name: '放送・報道・配信',
    sum: '出した情報が本物だと、見る人が確かめられるようにする',
    title: '放送・報道・配信：公開する瞬間に、承認と来歴をそろえる',
    lead: '番組の放送、記事の公開、動画の配信をする会社を例にします。守りの中心は、秘密よりも{{prov|来歴の証明}}と{{gate|公開の関所}}です。放送を続ける{{playout|送出の区画}}は、社内の網から離します。',
    axes: {
      avail: X(2, '災害のときの放送は、止められません。一方で、ふだんの記事や見逃し配信は、短い停止なら取り返せます。送出の設備だけを見れば「最優先」です。会社全体では1段下げました。', L('l-broadcast-r', 'Mp-Ch_4-Se_5-Ss_3-At_125', '第125条第1項', '基幹の放送の設備に起因して、15分以上放送を止めた事故を、報告が要る重大な事故としています。', '分の単位で復旧を考える必要があると読みました。')),
      integ: X(3, '偽の速報や改ざんした記事は、数分で広がります。訂正しても、先に広がった分は戻りません。間違った情報を出すより、少し遅れるほうがよいと考えました。'),
      conf: X(2, '取材の相手の情報と、公開前の素材は秘密です。量は多くありませんが、漏れると人の身の安全に関わります。取材の部門だけは「最優先」にします。', B('ebu-r143', '付録 A CS-02 Data classification（PDF 15ページ）', '特別な保護が要る情報の例に、個人を特定できる情報、価値の高いメディアの資産、取材で調べたデータを挙げています。', 'info', '取材の情報を、ほかの社内の情報より重く見る材料にしました。どの段階に置くかは、原文にはありません。')),
      safety: X(1, '設備が人を傷つける場面は、少ないと考えました。災害の誤報は避難の判断に響くため、完全性の軸で重く見ました。'),
      rt: X(3, '生放送は、映像の遅れと途切れが許されません。通信の途中で中身を検査する装置は、送出の道に置けません。'),
      b2b: X(2, '制作会社、通信社、配信の網、SNS と、多くの相手とつながります。見る人からは、どこで間違えても自社の誤りに見えます。'),
      reg: X(2, '放送の設備には、技術の基準と事故の報告があります。インターネットだけで配信する会社には、当たらない条文が多くあります。', L('l-broadcast-r', 'Mp-Ch_4-Se_5-Ss_1-Di_1-At_115_2', '第115条の2', '放送の設備と、それを維持し運用する設備に、サイバーセキュリティの確保のための措置を求めています。', '送出の機器だけでなく、保守の仕組みも対象だと読みました。')),
      ot: X(1, '送出の設備は専用の機器ですが、物を動かすわけではありません。更新しにくい点だけ、工場の考え方を借ります。'),
      remote: X(1, '中継の現場や送信所はありますが、人が行ける場所です。'),
      pii: X(1, '配信の会員の情報を持つ会社では「重い」に上げます。決済まで持つなら、[小売の設計](industries.html#retail)を借ります。')
    },
    add: [
      { ic: 'person_key', p: ['p-vault', 'saas'], from: 'saas', if: W('OAuth', '投稿する許可', 'ctl', '期限のある許可証。人にはパスワードを渡さない', '投稿のたび', 'SNS のパスワードを、人が覚えなくて済むようにします。'),
        key: 'sns', t: '公式の発信口', s: 'SNS とドメイン', title: '公式アカウントとドメインを、部品として守る', sum: '台帳に載せ、持ち主を決める',
        decide: 'SNS の公式アカウントとドメインの登録を、台帳で管理します。投稿は発信の道具を通し、パスワードは個人に渡しません。',
        why: ['Web サイトの守りを固めても、SNS のアカウントを奪われれば、同じ数の人に偽の情報が届きます。社外のサービスなので、忘れられがちです。'],
        basis: [T('T1078', 'Valid Accounts', '正しいアカウントの資格情報を使う手口を載せています。', 'SNS のアカウントにも、社内と同じ重さの認証を当てます。'), T('T1584.001', 'Domains', 'ドメインの登録を乗っ取る手口を載せています。', 'ドメインの登録の窓口も、守る対象に入れました。')],
        risk: 'SNS の会社の側で起きる問題は、防げません。奪われたときに、別の経路で知らせる文を用意します。' },
      { ic: 'video', p: ['e-core'], from: 'onprem', kind: 'data', if: W('媒体での搬入', '放送する番組のファイル', 'biz', '検査と、要約値の照合', '番組ごと', '社内の網の感染を、送出の設備へ伝えないためです。急ぐ素材は、専用の中継を通します。'),
        key: 'playout', t: '送出の区画', s: '社内と離す', title: '放送を出す設備は、社内の網から離す', sum: '会社の業務が止まっても、放送は続く',
        decide: '番組を送り出す設備は、別の区画に置き、社内のメールや Web の通信とはつなぎません。',
        why: ['社員の端末の感染が、放送の停止になる道を断ちます。両者を結ぶのは、検査を終えたファイルだけです。'],
        basis: [L('l-broadcast', 'Mp-Ch_5-Se_2-Ss_2-At_111', '第111条第1項', '放送の設備を、技術基準に合うように維持するよう求めています。', '省令がサイバーセキュリティの確保を基準に入れているため、離すことを維持の一部として扱いました。'), S('SC-7(21) Isolation of System Components', '重要な業務を支える部品を、境界の仕組みで分けるよう求めています。', '送出の設備を、その部品に選びました。'), B('ebu-r143', '付録 B M-NE-02（PDF 23ページ）', '局などに置く機器は、インターネットへの常時の直接の接続がなくても動くべきだとします。', 'should', '機器を売る会社に求める条件です。社内の網からも離すことは、原文にはなく、本教材の設計です。離しても動く機器を選ぶために使います。'), B('ebu-r143', '勧告の前提 d（PDF 7ページ）', 'つながるようになったメディアの機器には、つながっていなかった時代から続く、守りの水準の低さが残りがちだとします。', 'info', '機器だけに守りを任せず、届く道を減らす理由にしました。')],
        risk: '離すほど、更新の手間が増えます。更新を持ち込む日と担当を決め、忘れられないようにします。' },
      { ic: 'video_clip', p: ['p-repo', 'p-fim'], from: 'cloud', if: W('HTTPS', '撮影した素材と、要約値', 'biz', '機材と人の両方を確かめる', '取材のたび', '現場の回線は選べないため、どこからでも使える方式にします。'),
        key: 'orig', t: '素材の原本', s: '上書きしない', title: '素材の原本は、上書きできない場所に置く', sum: '編集は写しで行う',
        decide: '撮影した素材は、受け取った時に要約値を取り、上書きできない場所に置きます。編集は、必ず写しで行います。',
        why: ['「この映像は本物か」と聞かれたときに、戻れる場所が要ります。編集した後の物しか残っていないと、自分でも確かめられません。'],
        basis: [S('SI-7(6) Cryptographic Protection', '許可のない変更を見つけるため、暗号の仕組みを使うよう求めています。', '受け取った時の要約値を、原本の基準にしました。'), own('どの素材を何年残すかは、本教材では決めていません。取材の相手の安全と合わせて、自社で決めてください。')],
        risk: '受け取る前に加工された素材は、要約値では見抜けません。視聴者からの投稿は、別の確かめ方が要ります。' },
      { ic: 'signature', p: ['p-signing'], from: 'cloud', if: W('HTTPS', '公開する物の要約値と、その署名', 'ctl', '公開の仕組みだけが依頼できる', '公開のたび', '鍵を渡さずに、署名だけを返す形にするためです。'),
        key: 'prov', t: '来歴の証明', s: '署名を付ける', title: '公開する物に、来歴の署名を付ける', sum: 'だれが、いつ、どう作ったかを添える',
        decide: '公開する映像と画像に、作った組織と加工の記録を、署名して添えます。',
        why: ['偽物を1つずつ見つけて消すより、本物に印を付けるほうが続けられます。印のない物を疑う、という習慣を見る人に作ります。'],
        basis: [B('c2pa', '「Design Goals」の、指針を述べる部分', '来歴の情報が「良い」か「悪い」かは判断せず、対象と結び付き、正しい形で、改ざんがないかだけを確かめられるとします。', 'info', '署名があっても、内容が正しいという意味ではありません。画面の説明で、必ずそう伝えます。', { sec: '_design_goals' }), B('ai100-4', '3章（PDF 21ページ）', '内容に添えた情報は、広まるときに取り除かれることが多いとします。', 'info', '署名だけに頼らず、自社のサイトで照らせる仕組みも持ちます。')],
        risk: '署名の鍵を奪われると、偽物に本物の印が付きます。鍵は専用の装置に置き、取り消しの手順を先に作ります。' },
      { ic: 'clipboard_checkmark', p: 'p-approve', from: 'cloud', if: W('HTTPS', '公開の申請と、承認の結果', 'ctl', '別の人の、盗まれにくい認証', '公開のたび', '編集の道具の中だけで完結させると、道具を奪われたときに素通りになります。'),
        key: 'gate', t: '公開の承認', s: '別の人が認める', title: '公開は、書いた人とは別の人が認める', sum: 'Web・放送・SNS で同じ関所を使う',
        decide: '記事・字幕・速報・SNS の投稿は、別の人が認めないと公開できない仕組みにします。',
        why: ['1人のアカウントが奪われただけで、全国に偽の速報が出る状態を避けます。', '急ぐときに抜け道を作ると、攻撃者もそこを使います。急ぎの場合も、人数を減らすのではなく、承認する人を当番で待たせます。'],
        basis: [S('AC-3(2) Dual Authorization', '決めた操作に、二重の認可を強制するよう求めています。', '「公開」を、二重の認可が要る操作に決めました。')],
        risk: '二人が同じ偽の情報を信じると、止まりません。仕組みで守れるのは、権限の悪用までです。' }
    ],
    change: [
      { key: 'c-idp', at: 'idp', title: '記者の認証は、盗まれにくい方式だけにする', sum: '狙われる人から先に替える', decide: '公開の権限を持つ人と、取材の担当には、偽のサイトに入力できない方式（パスキーなど）だけを使わせます。',
        why: ['記者は、知らない人からのメールを開くのが仕事です。「怪しいメールを開かない」という教育には頼れません。'], basis: B('sp800-63b', '3.2.5（盗み取りへの耐性）', '偽の検証者へ認証の値を渡してしまうことを、使う人の注意に頼らずに防ぐ性質を定めています。', 'info', '記者の仕事と、教育に頼れない点に、よく合うと考えました。', { sec: 'verifimpers' }), risk: '端末をなくすと、取材先で入れなくなります。予備の認証器を2つ持たせます。' },
      { key: 'c-pub', at: 'pub', title: '記事を作る画面と、見せる画面を分ける', sum: '公開の側から、作る側へ入れない', decide: '見る人に配る場所には、でき上がった物だけを置きます。記事を作る画面は、社員の入口の内側に置きます。',
        why: ['作る画面が外に見えていると、そこが改ざんの入口になります。配る側を作る側から切り離せば、配る側が破られても、原本は残ります。'], basis: [T('T1491.002', 'External Defacement', '外に見せているサイトを書き換える手口を載せています。', '配る場所を、いつでも作り直せる写しにする理由です。'), own('分け方は、本教材の設計です。')], risk: '配信の網に残った古い写しは、すぐに消えません。取り消しにかかる時間を測っておきます。' },
      { key: 'c-soc', at: 'mgmt-soc', title: '出した物を、外から見張る', sum: '公開した要約値と照らす', decide: '自社のサイト・配信・SNS を外から見て、公開を認めた物と違えば知らせます。',
        why: ['社内の記録だけでは、「見る人に何が見えているか」が分かりません。配信の網やドメインを奪われると、社内は正常に見えます。'], basis: [S('SI-7 Software, Firmware, and Information Integrity', '情報の、許可のない変更を見つける道具を使うよう求めています。', '出した後の情報まで、対象を広げました。')], risk: '地域や端末で違う内容を見せる攻撃は、1か所からの確認では見落とします。複数の場所から見ます。' }
    ],
    keep: [
      { key: 'k-play', at: 'playout', title: '社内が全部止まっても、放送は出せる', sum: '現地の操作と、手元の素材で続ける', decide: '送出の区画には、現地の認証、数時間分の番組、非常用の画面を置きます。中央の認証基盤には頼りません。',
        why: ['災害と攻撃が重なる日に、いちばん見られるのが放送です。社内の復旧を待たずに出せる必要があります。'], basis: [S('CP-10 System Recovery and Reconstitution', '障害や侵害の後に、分かっている状態へ戻せるようにするよう求めています。', '戻すまでの間をつなぐ番組も、備えに入れました。'), B('ebu-r143', '付録 B M-AA-01 Central authentication（PDF 18ページ）', '製品は、業界でよく使われる中央の認証の仕組みに対応すべきだとします。', 'should', '対応する製品を選んだうえで、送出の区画では現地の認証を使います。中央が止まっても放送を続けるための、本教材の判断です。'), own('置いておく番組の時間は、本教材の例です。')], risk: '現地のアカウントは、異動した人の停止が遅れます。人数を絞り、月に1回照らします。' },
      { key: 'k-gate', at: 'gate', title: '関所が止まっても、訂正だけは出せる', sum: '新しい公開は止め、訂正の道を残す', decide: '公開の承認の仕組みが止まったら、新しい公開は止めます。訂正と取り消しだけは、別の手順で出せるようにします。',
        why: ['関所を開け放すと、止めた意味がなくなります。ただ、偽の情報を取り消せないのはもっと困ります。'], basis: [S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '「公開は止まる、訂正はできる」を、決めた状態にしました。')], risk: '訂正の道が、偽の訂正に使われます。使える人を編集の責任者に限り、使ったら全員に知らせます。' }
    ],
    note: '「公式の発信口」は、社外のサービスの上にあります。足す部品をまとめるため、右の区画に描きました。',
    overview: { title: '「漏らさない」より「偽物を出さない」を先に置く', decide: '守る順番を、公開する物の正しさ、放送と配信の継続、取材の秘密の順にします。取材の相手の安全に関わる物だけは、いつも一番上です。',
      why: ['多くの会社では、情報を外へ出さないことが守りの中心です。この事業では、外へ出すことが仕事です。だから、出口をふさぐ守りより、出口で確かめる守りに力を移しました。', '迷ったのは、速報の速さとの兼ね合いです。承認を1つ足すと数十秒遅れます。偽の速報の取り消しにかかる時間と比べ、遅れを受け入れました。'],
      basis: [own('順番と、出口で確かめる考え方は、本教材の設計です。'), B('ai100-4', '概要（PDF 7ページ）', '内容の来歴を追う技術と、合成された内容を見つける技術の全体像と課題をまとめています。', 'info', 'どちらか1つでは足りないと読み、来歴を主、見つける技術を補いにしました。')],
      alts: [{ opt: '偽物を見つける道具を中心にする', why: '他社の素材を確かめる場面では使います。作る技術と追いかけ合いになるので、自社の発信の守りの柱にはしません。' }], risk: '本物の署名が付いた誤報は防げません。取材の確認は、人の仕事として残ります。' },
    body: [...impact('業務', [
      ['放送の送出', '画面が消える。災害の日は、命に関わる知らせが届かない', '公開する物なので、影響は小さい', '偽の番組が流れる。{{playout|社内の網から離す}}理由'],
      ['記事と速報', '読者が、うわさのほうを信じる', '公開の前の情報で、相場や選挙が動く', '偽の速報が広がる。{{k-gate|訂正}}の速さで差が出る'],
      ['取材の記録', '締め切りに遅れる', '情報をくれた人が危険になる。取り戻せない', '証拠としての価値を失う'],
      ['公式アカウント', '別の道で知らせられる', '下書きと連絡先が漏れる', '{{sns|本物の名前で偽物が出る}}']
    ]), { h: '小さな媒体でも、先に行うこと' }, { p: '設備がない場合は、{{sns|公式アカウントとドメイン}}、{{c-idp|認証の方式}}、{{gate|別の人の承認}}の3つから始めます。どれも、専用の設備を買わずにできます。' }, { p: '放送の免許を持たない会社でも、{{k-gate|訂正の道}}は要ります。止まることより、直せないことのほうが信用を失います。' }]
  });

  ARCH.sheet({
    id: 'broadcast-chain', page: 'industries', industry: 'broadcast', no: 'I-52-1', title: '素材から公開まで、渡すたびに確かめる', short: '素材から公開まで',
    lead: '左が素材の進む道、中央が攻撃者の狙い、右が確かめることです。{{ch-in|受け取り}}から{{ch-out|公開の後}}まで、同じ要約値を引き継ぎます。',
    overview: { title: '最後に一度だけ検査しない', decide: '受け取り・編集・承認と署名・配信・公開の後の5か所で確かめ、前の段の結果を次の段へ渡します。',
      why: ['最後の検査だけだと、どこで変わったかが分かりません。段ごとに要約値を残せば、変わった段を1つに絞れます。', '攻撃者は、守りの厚い送出の設備ではなく、手前の編集の道具や、その後の配信の網を狙います。'], basis: [S('SR-4 Provenance', '部品とデータの、来歴を記録し、見張り、維持するよう求めています。', '部品の来歴の考え方を、映像と記事に広げました。'), own('5つの段の分け方は、本教材の設計です。')], risk: '生放送は、段の多くを省きます。遅らせて流す仕組みと、止める人を別に置きます。' },
    figure: flow([{ t: '素材の道', ic: 'video_clip' }, { t: '攻撃者の狙い', ic: 'bug' }, { t: '確かめること', ic: 'shield_checkmark', tone: 'central' }], [
      { lane: 0, t: '取材と受け取り', s: '現場・制作会社・視聴者', ic: 'camera', item: 'ch-in' }, { lane: 1, t: '偽の素材を混ぜる', s: '投稿や、奪った相手の名前で', ic: 'image_off', item: 'ch-in', same: true }, { lane: 2, t: '要約値と、送り主', s: '原本を上書きできない所へ', ic: 'lock_closed', item: 'ch-in', same: true },
      { lane: 0, t: '編集', s: '写しだけを触る', ic: 'edit', item: 'ch-edit' }, { lane: 1, t: '編集の道具を奪う', s: '公開前の素材を盗む', ic: 'eye', item: 'ch-edit', same: true }, { lane: 2, t: '人と端末と、作業の記録', s: '外の制作会社は画面だけ', ic: 'desktop', p: ['vdi'], item: 'ch-edit', same: true },
      { lane: 0, t: '承認と署名', s: '公開してよい物を決める', ic: 'clipboard_checkmark', p: ['p-approve', 'p-signing'], item: 'ch-gate' }, { lane: 1, t: '1人のアカウントで出す', s: '偽の速報・偽の投稿', ic: 'person_warning', item: 'ch-gate', same: true }, { lane: 2, t: '別の人と、鍵の装置', s: '認めた物と、署名する物が同じか', ic: 'signature', p: ['p-hsm'], item: 'ch-gate', same: true },
      { lane: 0, t: '放送と配信', s: '送出の設備・配信の網', ic: 'live', p: ['p-cdn'], item: 'ch-air' }, { lane: 1, t: '止める', s: '大量の通信・送出の設備の感染', ic: 'plug_disconnected', item: 'ch-air', same: true }, { lane: 2, t: '区画と、予備の道', s: '社内とつながっていないか', ic: 'arrow_swap', p: ['p-altsite', 'p-ddos'], item: 'ch-air', same: true },
      { lane: 0, t: '公開の後', s: 'サイト・SNS・見逃し配信', ic: 'globe', item: 'ch-out' }, { lane: 1, t: '出た物を差し替える', s: 'ドメイン・配信の設定を奪う', ic: 'arrow_routing', item: 'ch-out', same: true }, { lane: 2, t: '外から見て、照らす', s: '違えば取り消す', ic: 'search', p: ['p-fim'], item: 'ch-out', same: true }
    ], '同じ段の3つは、1つの場面を別の立場から見たものです。'),
    items: {
      'ch-in': I(1, '受け取り：原本と送り主を残す', '漏れると、取材の相手が危ない', '受け取った時に、要約値・送り主・時刻を記録します。取材の相手が分かる情報は、別の場所に分けて置きます。', '本物かどうかの答えは、受け取った時にしか残せません。相手の名前を素材と一緒に置くと、編集に関わる全員に見えてしまいます。', [S('SR-4 Provenance', '来歴を記録し、維持するよう求めています。', '受け取った時の記録を、来歴の始まりにしました。'), own('相手の情報を分けて置く設計は、本教材の判断です。')], '要約値は、受け取る前の加工を示しません。撮った場所や時刻を、別の情報と照らす人の作業が要ります。', [['来歴の署名がない素材を断る', '守りは強くなります。ただ、署名を付けられる機材はまだ一部で、大事な素材を逃します。断らずに「確かめる前」と表示します。']]),
      'ch-edit': I(2, '編集：触れる人と、出せる物を絞る', '公開前の漏えいは、ここで起きる', '編集は写しで行い、外の制作会社には画面だけを渡します。だれが何を触ったかを残します。', '番組ごとに関わる人が変わり、社外の人も多くいます。ファイルを渡すと、消えたかを確かめられません。', [T('T1213', 'Data from Information Repositories', '共有の保管場所から、価値のある情報を集める手口を載せています。', '番組の単位で見える範囲を切ります。'), S('AC-6 Least Privilege', '仕事に要る範囲の権限だけを許すよう求めています。', '番組が終わったら、権限も終わるようにします。')], '画面を写真に撮る漏えいは残ります。公開前の重要な物には、見る人ごとの印を入れます。', [['ファイルを暗号化して渡す', '途中の盗難は防げます。相手の端末が感染していれば、開いた物が漏れます。大きな映像の受け渡しでは、期限つきでこの方法も使います。']]),
      'ch-gate': I(3, '承認と署名：認めた物だけに印を付ける', '認めた後に変わったら、やり直す', '別の人が認めた物の要約値を、鍵の装置で署名します。認めた後に中身が変わると、署名できません。', '承認の画面と、実際に出る物が別だと、承認は形だけになります。要約値で結び付けて、すり替えを防ぎます。', [S('AC-3(2) Dual Authorization', '決めた操作に、二重の認可を強制するよう求めています。', '承認を画面の約束ではなく、署名の条件にしました。'), B('c2pa', '「Hard Bindings」', '対象のデータと来歴の記録を、暗号の仕組みで結び付ける方法を定めています。', 'info', '認めた物と出す物が同じだと示すために使います。', { sec: '_hard_bindings' })], '急ぐ現場では、相手の席で代わりに押すことが起きます。2人目は、別の端末と自分の認証器に限ります。', [['公開の後に、別の人が確かめる', '速さは保てます。影響の小さい記事の直しなら、これで足ります。速報と公式の投稿では使いません。']]),
      'ch-air': I(4, '放送と配信：止まる原因を、別々に断つ', '社内の感染と、外からの大量の通信', '送出の設備は社内から離し、配信の網は大量の通信を受け止める入口を前に置きます。どちらにも予備の道を持ちます。', '2つは、止まり方が違います。放送は中から、配信は外から止まることが多いと考え、別の備えにしました。', [T('T1498', 'Network Denial of Service', '通信の容量を使い切らせる手口を載せています。', '人が集まる日の通信と見分ける必要があります。'), L('l-broadcast-r', 'Mp-Ch_3-Se_2-At_14_6', '第14条の6', '公共の放送がネットの配信に使うプログラム（他者の設備で動くもの）に、アクセスの集中を見つけて配信を続ける機能などを求めています。', '対象は限られますが、配信の会社にも役立つ考え方として借りました。')], '配信の網を1社に頼ると、その会社の障害で止まります。止まったときに見せる、最小の画面を別に持ちます。', [['配信の網を、2社同時に使う', '1社の障害に強くなります。設定が2倍になり、守りの差も生まれます。大きな行事だけに使うのも手です。']]),
      'ch-out': I(5, '公開の後：見る人の側から確かめる', '書き換わったら、まず取り消す', '複数の場所から自社のサイトと投稿を見て、認めた物の一覧と照らします。違えば、原因を調べる前に取り消します。', '社内から見ると正常でも、ドメインや配信の設定を奪われると、外では偽物が見えます。原因を調べる間も、偽物は広がります。', [T('T1491.002', 'External Defacement', '外に見せる物を書き換えて、組織や利用者を惑わせる手口を載せています。', '気づく速さを、いちばんの目標にします。'), S('SI-4 System Monitoring', '攻撃の兆しを見つけるように、見張ることを求めています。', '見張る場所を、組織の外にも置きました。')], '写しが、ほかのサイトに残ります。公式の訂正の場所を1つに決め、いつもそこを見るように伝えます。')
    },
    body: [{ h: '来歴の署名を、どう説明するか' }, { p: '署名は「この組織が、この形で出した」ことを示します。「内容が正しい」ことは示しません。見る人への説明でここを混ぜると、誤報のときに署名そのものの信用がなくなります。' }]
  });

  ARCH.sheet({
    id: 'broadcast-core', page: 'industries', industry: 'broadcast', no: 'I-52-2', title: '出す道と、社内の道を交わらせない', short: '構成図',
    lead: '上の段が、記事と配信の道です。下の段が、放送の道です。{{bc-gate|承認と署名}}を通った物だけが右へ進み、{{bc-play|送出の区画}}へは検査した物だけが入ります。',
    overview: { title: '出口を2つに絞り、同じ関所を置く', decide: '外へ出る道を、配信の網と送出の設備の2つにまとめ、どちらの手前にも承認を置きます。',
      why: ['部門ごとに出口があると、いちばん弱い出口が狙われます。道具を1つにするのではなく、関所を同じにしました。道具は、番組と記事で違ってよいからです。'], basis: [S('SC-7(5) Deny by Default — Allow by Exception', '通信を基本は拒み、許したものだけを通すよう求めています。', '出す側の通信にも当てました。'), own('2つの出口にまとめる構成は、本教材の設計です。')],
      alts: [{ opt: '放送と配信を、完全に別の組織と設備にする', why: '障害は伝わりません。同じ素材を2回扱うため、費用と誤りが増えます。大きな放送局では、設備だけ分けて素材を共有する形が現実的です。' }], risk: 'SNS への投稿は、社外のサービスの画面から直接できてしまいます。道具を通さない投稿を、見張りで拾います。' },
    figure: { w: 860, h: 576,
      zones: [{ id: 'a', x: 8, y: 8, w: 140, h: 560, t: '作る人', ic: 'people' }, { id: 'b', x: 208, y: 8, w: 296, h: 260, t: '制作の区画（クラウド）', ic: 'cloud', tone: 'central' }, { id: 'd', x: 208, y: 288, w: 296, h: 280, t: '送出の区画（局の中）', ic: 'video', tx: 306 }, { id: 'c', x: 562, y: 8, w: 290, h: 560, t: '見る人の側', ic: 'globe', tone: 'dash' }],
      nodes: [
        { id: 'staff', x: 16, y: 46, w: 124, h: 84, t: '記者と編集者', ic: 'laptop_person', p: ['staff'], s: 'パスキーで入る', item: 'bc-id' },
        { id: 'ven', x: 16, y: 166, w: 124, h: 84, t: '外の制作会社', ic: 'people_team', p: ['vendor'], s: '画面だけを使う', item: 'bc-ven' },
        { id: 'eng', x: 16, y: 326, w: 124, h: 84, t: '送出の担当', ic: 'person_wrench', p: ['admin'], s: '局の中で操作', item: 'bc-play' },
        { id: 'mnt', x: 16, y: 446, w: 124, h: 84, t: '保守の会社', ic: 'people_team', p: ['vendor'], s: '作業の間だけ', item: 'bc-play' },
        { id: 'relay', x: 216, y: 446, w: 124, h: 84, t: '保守の中継', ic: 'wrench_screwdriver', p: ['p-jump'], s: '普段は閉じる', tone: 'add', item: 'bc-play' },
        { id: 'orig', x: 216, y: 46, w: 124, h: 84, t: '素材の原本', ic: 'video_clip', p: ['p-repo'], s: '上書きしない', tone: 'add', item: 'bc-orig' },
        { id: 'edit', x: 216, y: 166, w: 124, h: 84, t: '編集の道具', ic: 'edit', p: ['p-bizapp'], s: '写しで作業', item: 'bc-ven' },
        { id: 'gate', x: 372, y: 166, w: 124, h: 84, t: '承認と署名', ic: 'signature', p: ['p-approve', 'p-signing'], s: '別の人が認める', tone: 'add', item: 'bc-gate' },
        { id: 'log', x: 372, y: 46, w: 124, h: 84, t: '横断の検知', ic: 'data_bar_vertical', p: 'p-siem', item: 'bc-mon' },
        { id: 'scan', x: 216, y: 326, w: 124, h: 84, t: '検査の中継', ic: 'document_search', p: ['p-cdr', 'p-scan'], s: '要約値と照合', tone: 'add', item: 'bc-play' },
        { id: 'play', x: 372, y: 326, w: 124, h: 84, t: '送出の設備', ic: 'live', p: ['e-core'], s: '現地の認証', tone: 'keep', item: 'bc-play' },
        { id: 'cdn', x: 570, y: 166, w: 124, h: 84, t: '配信の網', ic: 'globe', p: 'p-cdn', s: 'でき上がった物\nだけを置く', item: 'bc-cdn' },
        { id: 'view', x: 720, y: 166, w: 124, h: 84, t: '見る人', ic: 'person_heart', p: ['cust'], item: 'bc-cdn' },
        { id: 'sns', x: 570, y: 46, w: 124, h: 84, t: '公式の発信口', ic: 'megaphone_loud', p: ['saas'], s: 'SNS とドメイン', tone: 'add', item: 'bc-sns' },
        { id: 'out', x: 720, y: 46, w: 124, h: 84, t: '外からの見張り', ic: 'search', p: ['p-fim'], s: '出た物と照らす', tone: 'add', item: 'bc-mon' },
        { id: 'tx', x: 570, y: 326, w: 124, h: 84, t: '送信の設備', ic: 'cellular_data_1', p: ['field'], s: '主と予備', item: 'bc-rec' }
      ],
      edges: [{ from: 'staff', to: 'orig', lab: 'HTTPS', if: 'up' }, { from: 'ven', to: 'edit', lab: 'HTTPS', if: 'scr' }, { from: 'orig', to: 'edit', if: 'cp' }, { from: 'edit', to: 'gate', if: 'req', kind: 'auth' }, { from: 'gate', to: 'cdn', lab: 'HTTPS', lt: .6, if: 'pub' }, { from: 'gate', to: 'sns', fs: 'r', ts: 'l', fp: .2, mid: 532, if: 'post' }, { from: 'cdn', to: 'view', if: 'see' }, { from: 'gate', to: 'log', kind: 'mgmt', if: 'log' }, { from: 'out', to: 'sns', kind: 'mgmt', if: 'watch' }, { from: 'gate', to: 'scan', fs: 'b', ts: 't', mid: 278, if: 'air' }, { from: 'scan', to: 'play', if: 'in' }, { from: 'eng', to: 'scan', kind: 'mgmt', lab: 'RDP', if: 'ope' }, { from: 'play', to: 'tx', lab: '映像の信号', if: 'sig' }, { from: 'play', to: 'log', kind: 'oneway', fs: 'r', ts: 'r', fp: .2, mid: 510, if: 'rec' }, { from: 'mnt', to: 'relay', kind: 'mgmt', lab: 'HTTPS', if: 'mnt' }, { from: 'relay', to: 'play', kind: 'mgmt', fs: 'r', ts: 'b', lab: 'RDP', if: 'fix' }],
      ifs: { rec: W('syslog', '送出の設備の、操作と誤りの記録', 'log', '外へだけ流れる装置を通す', '常時', '記録を集める道から、送出の区画へ入られないためです。'), mnt: W('HTTPS', '保守の画面', 'ctl', '相手の会社の ID と多要素認証', '作業のたび', '送出の設備へ、直接つながせないためです。'), fix: W('RDP', '保守の操作', 'ctl', '作業の間だけ有効なアカウント', '作業のたび', '操作を1か所で記録し、終わったら閉じます。'), up: W('HTTPS', '撮影した素材と、要約値', 'biz', '社員と端末を確かめる', '取材のたび', '現場の回線を選ばずに送れます。'), scr: W('HTTPS', '編集の画面', 'biz', '相手の会社の ID と多要素認証', '作業のたび', 'ファイルを渡さず、画面だけを見せます。'), cp: W('HTTPS', '原本の写し', 'biz', '読むだけの権限', '編集の始め', '原本を書き換える道を、どの道具にも渡しません。'), req: W('HTTPS', '公開の申請と、要約値', 'ctl', '申請した人は、承認できない', '公開のたび', '認めた物と出す物を、要約値で結び付けます。'), pub: W('HTTPS', '署名した記事と映像', 'biz', '署名がないと置けない', '公開のたび', '配る側から作る側へ、接続を張らせません。'), post: W('OAuth', '投稿と、投稿の許可', 'ctl', '期限のある許可証', '投稿のたび', 'SNS のパスワードを人に渡さないためです。'), see: W('HTTPS', '記事と映像', 'biz', 'サーバーの証明書と、来歴の署名', '見るたび', 'だれでも確かめられる形で出します。'), log: W('syslog', '申請・承認・署名の記録', 'log', 'TLS で送る', '常時', 'だれが認めたかを、道具の外に残します。'), watch: W('HTTPS', '外から見えている内容', 'info', '見るだけ', '数分ごと', '見る人と同じ道で確かめるためです。'), air: W('HTTPS', '放送する番組のファイル', 'biz', '署名と要約値', '番組ごと', '放送にも、同じ承認を通します。'), in: W('媒体での搬入', '検査を終えた番組', 'biz', '要約値の照合', '番組ごと', '送出の設備へ、網の接続を張らないためです。急ぐ素材は、専用の中継を使います。'), ope: W('RDP', '操作の画面', 'ctl', '局の中の端末だけ。現地の認証', '当番のとき', '中央の認証が切れても、操作を続けられます。'), sig: W('映像の信号', '放送する映像と音声', 'biz', '専用の線。主と予備の2本', '常時', '遅れが許されないため、途中に検査を置きません。') },
      note: '局の中の設備の細かい構成は省きました。生放送の映像は、編集の道具を通らず、送出の設備に直接入ります。' },
    items: {
      'bc-id': I(1, '記者の入口は、盗まれにくい認証だけ', '開くことが仕事の人を、教育で守らない', '記者と編集者は、パスキーなどの方式だけで入ります。取材先でも、同じ入口を使います。', '知らない相手の添付を開く仕事なので、だまされることを前提にしました。資格情報を渡せない方式なら、だまされても入口は破られません。', [T('T1566', 'Phishing', 'だますメールなどで入り込む手口を載せています。', '記者が狙われる場面に当てはめました。'), S('IA-2(1) Multi-factor Authentication to Privileged Accounts', '特権のアカウントに、多要素認証を求めています。', '公開の権限を、特権として扱いました。'), B('ebu-r143', '付録 C S-AA-02 Multi factor authentication（PDF 26ページ）', 'サービスとして使う製品（SaaS）では、多要素認証を必ず使わなければならないとします。例に、認証アプリ、物理の認証器、短い期限の番号を挙げています。', 'must', '記事を作る道具を、サービスとして買う場合の条件にします。番号は偽の画面で盗まれるため、本教材では、原文の例より狭く、盗まれにくい方式だけに絞りました。')], '添付から端末が感染することは残ります。知らない相手のファイルは、使い捨ての画面で開きます。', [['電話番号に送る番号を使う', '始めるのは簡単です。偽の画面に入力すれば盗まれます。予備としても使いません。']]),
      'bc-ven': I(2, '外の制作会社には、画面だけを渡す', '番組が終わったら、入口も終わる', '制作会社の人は、相手の会社の ID で入り、画面の中で編集します。権限は番組の単位で、期限を付けます。', '1つの番組に何社も関わり、人も短い期間で入れ替わります。アカウントを配って回収するより、期限で消えるほうが確実です。', [T('T1199', 'Trusted Relationship', '取引先のつながりを使って入り込む手口を載せています。', '相手の会社の侵害を、番組の範囲で止めます。'), S('IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別し認証するよう求めています。', '会社で1つのアカウントを配ることをやめる根拠です。'), B('ebu-r143', '付録 C S-AA-01 Personalised accounts（PDF 26ページ）', 'サービスとして使う製品は、個人ごとの認証に対応しなければならず、隠れた共通のアカウントがあってはならないとします。', 'must', '編集の道具を選ぶときの条件にします。外の制作会社の扱いは、原文にはありません。個人ごとに入れる道具でないと、番組の単位で権限を切れません。')], '重い映像は、画面の転送では作業しにくいことがあります。その場合は、期限つきのファイルの受け渡しを使います。', [['社員と同じアカウントを配る', '準備は早いです。契約が終わった後の消し忘れが、必ず起きます。']]),
      'bc-orig': I(3, '素材の原本は、書き足すだけにする', '消す権限を、普段はだれも持たない', '原本の置き場は、書き足すことだけを許し、期間が過ぎるまで消せない設定にします。', '身代金を狙う攻撃は、保管の場所から消そうとします。消せない場所に原本があれば、番組は作り直せます。', [T('T1485', 'Data Destruction', 'データを壊して使えなくする手口を載せています。', '編集の道具の権限では、消せないようにします。'), B('aws-lock', '「Compliance mode」の説明', '厳しいほうの設定では、最上位の利用者でも、期間の間は上書きと削除ができないと説明しています。', 'info', '取材の相手から削除を求められる素材には、使わないほうがよい設定です。')], '消せないことが、取材の相手の安全とぶつかる場合があります。消す可能性のある素材は、別の置き場に分けます。'),
      'bc-gate': I(4, '承認と署名を、道具の外に置く', '編集の道具を奪われても、出せない', '承認と署名は、編集の道具とは別の仕組みで行います。署名の鍵は、鍵の装置に置きます。', '編集の道具の中に承認の機能があると、道具の管理者は1人で両方できてしまいます。', [S('AC-3(2) Dual Authorization', '決めた操作に、二重の認可を強制するよう求めています。', '管理者にも当てるため、道具の外に出しました。'), S('SC-12 Cryptographic Key Establishment and Management', '鍵の作成・配布・保管・廃棄を、決めた要件で管理するよう求めています。', '署名の鍵の取り消しの手順も、ここに含めます。')], '仕組みが増え、公開の失敗が増えます。訂正の道は、別に用意します。', [['編集の道具の承認の機能を使う', '早く始められます。小さな媒体なら、管理者の操作を別の人が見る条件で足ります。']]),
      'bc-cdn': I(5, '配る場所には、写しだけを置く', '破られたら、捨てて作り直す', '配信の網とサイトには、でき上がった物だけを置き、作る側への接続を許しません。', '外に面した場所は、いつか破られると考えます。そこに原本も権限もなければ、作り直して終わりにできます。', [T('T1190', 'Exploit Public-Facing Application', '外に面したシステムの弱点を突く手口を載せています。', '外に面した側に、作る機能を置かない理由です。'), S('SC-5 Denial-of-service Protection', '使えなくする攻撃の影響を、抑えるか防ぐよう求めています。', '人が集まる日の通信を、同じ入口で受けます。')], '見る人ごとに内容を変える機能は、写しだけでは作れません。その部分だけ別の区画に分けます。', [['記事を作る仕組みから、そのまま見せる', '1台で済みます。作る画面の弱点が、そのまま外に出ます。利用者の少ない社内の媒体に限ります。']]),
      'bc-play': I(6, '送出の区画には、検査した物だけを入れる', '社内とは網でつながない', '番組のファイルは、検査の中継で要約値と照らしてから入れます。操作は、局の中の端末と現地の認証で行います。保守の会社は、保守の中継を通り、作業の間だけつなぎます。', '送出の設備は、止めて更新するのが難しく、弱点が残りやすい場所です。届く道を減らすことで補いました。', [L('l-broadcast-r', 'Mp-Ch_4-Se_5-Ss_1-Di_1-At_115_2', '第115条の2', '放送の設備と維持・運用の設備に、サイバーセキュリティの確保のための措置を求めています。', '離すことと検査を、その措置の中身にしました。中身の決め方は本教材の設計です。'), S('SI-7 Software, Firmware, and Information Integrity', '許可のない変更を見つける道具を使うよう求めています。', '入る前と、放送の直前の2回照らします。'), B('ebu-r143', '付録 B M-NE-01〜02（PDF 23ページ）', '製品は、網を細かく分けることと、中継の端末を通す接続に、対応しなければならないとします。保守の人は、機器に直接ではなく、間の区画に先につなぐと説明しています。', 'must', '保守の会社が、送出の設備へ直接入る線を残さないために使います。'), B('ebu-r143', '付録 B M-BA-02 Portable media control（PDF 22ページ）', '製品は、持ち運びの媒体の口と権限を、止めるか制御できるべきだとします。USB の機器は、マルウェアが入る道になりやすいと説明しています。', 'should', '媒体は、検査の中継だけで受けます。送出の設備のほかの口は、閉じておきます。')], '生中継の映像は、検査を通れません。少し遅らせて流し、止める人を置きます。', [['一方向の装置で送る', '戻りの道が物理的になくなります。番組の数が多い局では有力です。小さな局では、媒体の持ち込みと検査で足ります。']]),
      'bc-sns': I(7, '公式の発信口を、台帳に載せる', '持ち主のいないアカウントをなくす', 'SNS・ドメイン・動画サイトのアカウントを台帳にし、持ち主と予備の連絡先を決めます。投稿は道具を通します。', '番組ごとに作ったアカウントが、番組の後も残ります。だれも見ていない公式アカウントは、奪われても気づけません。', [S('CM-8 System Component Inventory', 'システムの部品の一覧を作り、保つよう求めています。', '社外のサービスのアカウントも、部品に数えました。'), T('T1584.001', 'Domains', 'ドメインの登録を乗っ取る手口を載せています。', '登録の期限と、登録の窓口の認証も台帳に入れます。')], 'サービスの会社が認証の方式を選べない場合があります。使える中で最も強い方式にし、使える人を減らします。', [['部門ごとに任せる', '動きは速いです。奪われたときに、だれが止めるかが決まりません。']]),
      'bc-mon': I(8, '見張りは、中と外の両方から', '承認の記録と、外の見え方を照らす', '承認した物の一覧と、外から見えている物を数分ごとに比べます。違いは、当番の編集者と SOC の両方に届けます。送出の設備の記録は、外へだけ流して集めます。', '技術の担当だけでは、内容が正しいかを決められません。編集の人が同じ知らせを受けることで、取り消しが早くなります。', [S('SI-4 System Monitoring', '攻撃の兆しを見つけるように、見張ることを求めています。', '編集の人を、知らせの相手に入れたのは本教材の設計です。'), B('ebu-r143', '付録 B M-BA-01 Log management（PDF 21ページ）', '製品は、セキュリティの出来事と誤りの記録を作り、まとめて管理する仕組みへ安全に届ける機能を、持たなければならないとします。', 'must', '送出の設備を買うときの条件にします。一方向で送る場合は、届いたことを別の方法で確かめます。原文は、受け取りを確かめられる送り方を勧めているためです。')], '更新の多いサイトでは、違いの知らせが増えます。公式の速報と、最も見られる画面から始めます。'),
      'bc-rec': I(9, '戻す時間は、放送と配信で分ける', '放送は分、記事は時間、素材は日', '放送は数分以内の切り替え、サイトは1時間以内の最小の画面、素材の置き場は翌日までを目安にします。失ってよい量は、原本でほぼ0とします。', '全部を同じ速さで戻す必要はありません。見る人に届く側を先にし、作る側は後にしました。時間は例です。', [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間は、受け入れられない影響が出るまでの長さとして決めるとします。', 'info', '見る人への影響が早く出る順に並べました。'), L('l-broadcast-r', 'Mp-Ch_4-Se_5-Ss_3-At_125', '第125条第1項', '15分以上の停止を、報告が要る重大な事故としています。', '放送の目標を、これより短く置く理由にしました。放送の種類で基準は違います。'), B('ebu-r143', '付録 B M-BA-06 Backup/restore support（PDF 22〜23ページ）', '製品は、写しを取ることと戻すことに対応しなければならないとします。最低限の対象は、利用者のデータ、ファームウェア、システムのデータ、設定です。', 'must', '番組だけでなく、送出の設備の設定も戻せるかを、買う前に確かめます。戻すまでの時間は、原文にはありません。')], '最小の画面へ切り替える間に、偽の画面を出されることもあります。切り替えの操作も、承認の対象にします。')
    }
  });

  ARCH.sheet({
    id: 'broadcast-place', page: 'industries', industry: 'broadcast', no: 'I-52-3', title: '作る場所と配る場所はクラウド、送り出しは局に残す', short: 'クラウドの置き分け',
    lead: '放送を出す設備は局に残し、{{bp-orig|素材の保管}}と{{bp-cdn|配信}}はクラウドに置きます。人が集まる日にだけ増える処理が、クラウドに向いているためです。',
    overview: { title: '量が変わる物をクラウドへ、止められない物を手元へ', decide: '配信・変換・素材の保管はクラウド、送出と非常用の番組は局に置きます。', why: ['配信の量は、行事や災害で何十倍にもなります。手元の設備で最大に備えると、ふだんは使われません。', '送出は量が変わらず、止められません。回線が切れても続く必要があるため、手元に残しました。'], basis: [own('置き分けの基準は、本教材の設計です。')], alts: [{ opt: '送出もクラウドに移す', why: '設備の更新がなくなります。回線を2つ持ち、局に非常用の設備を残せるなら、選べる形です。' }], risk: '配信も保管も同じ会社に置くと、その会社の障害で両方止まります。非常用の番組は、必ず手元に写しを置きます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS', '局に残す', [['送出の設備', 'bp-own'], ['非常用の番組と、現地の認証', 'bp-own'], ['生中継の受け口', 'bp-line']], [
        { id: 'mc', at: 'line', t: 'MediaConnect', ic: 'aws:AWS-Elemental-MediaConnect', s: '映像を運ぶ', item: 'bp-line' },
        { id: 's3', at: [0, 0], t: 'Amazon S3', ic: 'aws:Amazon-Simple-Storage-Service', s: '素材の原本', item: 'bp-orig' }, { id: 'sg', at: [1, 0], t: 'AWS KMS', ic: 'aws:AWS-Key-Management-Service', s: '署名の鍵', item: 'bp-key' }, { id: 'ct', at: [2, 0], t: 'AWS CloudTrail', ic: 'aws:AWS-CloudTrail', s: '操作の記録', item: 'bp-orig' },
        { id: 'cf', at: [0, 1], t: 'Amazon CloudFront', ic: 'aws:Amazon-CloudFront', s: '配信の網', item: 'bp-cdn' }, { id: 'waf', at: [1, 1], t: 'AWS WAF', ic: 'aws:AWS-WAF', s: '入口の検査', item: 'bp-ddos' }, { id: 'sh', at: [2, 1], t: 'AWS Shield', ic: 'aws:AWS-Shield', s: '大量の通信', item: 'bp-ddos' }
      ], W('TLS', '生中継の映像と、番組のファイル', 'biz', '両側を確かめ、道を2本にする', '常時', '映像の専用の方式を使う場合も、暗号と相手の確認を条件にします。'), icoAws) },
      { t: 'Azure', figure: place('Azure', '局に残す', [['送出の設備', 'bp-own'], ['非常用の番組と、現地の認証', 'bp-own'], ['生中継の受け口', 'bp-line']], [
        { id: 'mc', at: 'line', t: 'ExpressRoute', ic: 'az:ExpressRoute-Circuits', s: '専用線で運ぶ', item: 'bp-line' },
        { id: 's3', at: [0, 0], t: 'Blob Storage', ic: 'az:Storage-Accounts', s: '素材の原本', item: 'bp-orig' }, { id: 'sg', at: [1, 0], t: 'Key Vault', ic: 'az:Key-Vaults', s: '署名の鍵', item: 'bp-key' }, { id: 'ct', at: [2, 0], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '操作の記録', item: 'bp-orig' },
        { id: 'cf', at: [0, 1], t: 'Azure Front Door', ic: 'az:Front-Door-and-CDN-Profiles', s: '配信と検査', item: 'bp-cdn' }, { id: 'sh', at: [1, 1], t: 'DDoS Protection', ic: 'az:DDoS-Protection-Plans', s: '大量の通信', item: 'bp-ddos' }
      ], W('TLS', '生中継の映像と、番組のファイル', 'biz', '両側を確かめ、道を2本にする', '常時', '映像の専用の方式を使う場合も、暗号と相手の確認を条件にします。'), icoAz + 'Front Door の中の WAF は、箱を分けていません。') }
    ] },
    items: {
      'bp-own': I(1, '局に残すのは、最後に出す部分', '回線が切れても、画面を出せる', '送出の設備、非常用の番組、現地の認証を局に置きます。', '災害の日は、回線も混みます。いちばん見られる日に、遠くの設備に頼らないようにしました。', own('本教材の設計です。何時間分の番組を置くかは、地域の停電と回線の復旧の実績から決めます。'), '手元の設備は、担当する人が減ると続きません。操作の手順書を、当番でない人が試します。', [['予備の局を、別の地域に持つ', '最も強い備えです。費用が見合う規模なら、手元の非常用と両方を持ちます。']]),
      'bp-line': I(2, '映像の道は、2本で違う会社にする', '入口は、許した相手だけ', '生中継の受け口は、相手を確かめて、許した送り元からだけ受けます。道は2本にします。', '生の映像は、差し替えられても気づきにくい物です。相手を確かめることを、遅れない範囲で必ず行います。', [B('aws-mc', '概要', '生の映像を運び、分け、配るための仕組みだと説明しています。', 'info', '例として載せました。同じ働きの、ほかの製品も選べます。'), S('CP-8(2) Single Points of Failure', '主な通信と、同じ1点の故障を共有しにくい予備の通信を得るよう求めています。', '2本を別の会社にしました。')], '現場の中継の機材は、持ち運ばれます。なくした機材の許可を、すぐ消せるようにします。', [['衛星の回線を予備にする', '地上の回線の事故に強い方法です。災害の放送を担う局では選びます。']]),
      'bp-orig': I(3, '素材の原本は、消せない設定で置く', '操作の記録も、別の権限で残す', '原本は、期間を決めて上書きと削除を止めます。だれが読んだかの記録も残します。', 'クラウドの管理者の権限を奪われても、原本が残るようにするためです。', [B('aws-lock', '概要', '一度書くと読むだけになる方式で、削除と上書きを防ぐと説明しています。', 'info', '法務と決めた期間だけに使います。'), B('az-blob', '概要', '決めた期間、変更も削除もできない状態で保管できると説明しています。', 'info', '同じ役割に置きました。')], '期間の設定を長くしすぎると、消す求めに応えられません。素材の種類で、置き場を分けます。', [['別の会社のクラウドにも写す', '会社ごと止まる場合に効きます。取り出しの費用と時間を、先に測ります。']]),
      'bp-key': I(4, '署名の鍵は、取り出せない所に置く', '使えるのは、公開の仕組みだけ', '署名の鍵は、クラウドの鍵の管理に置き、依頼できる仕組みを1つに絞ります。', '鍵のファイルを編集のサーバーに置くと、そのサーバーを奪った人が、本物の印を付けられます。', [S('SC-12 Cryptographic Key Establishment and Management', '鍵を、決めた要件で管理するよう求めています。', '取り出せないことと、使える相手を絞ることを要件にしました。')], '鍵の使い方を間違えても、署名は付きます。1日の署名の数を、公開した数と照らします。', [['手元の鍵の装置に置く', '鍵を外に出さずに済みます。配信の処理がクラウドにあると、回線の障害で公開が止まります。']]),
      'bp-cdn': I(5, '配信の網だけを、表に出す', '元の置き場に、直接触れさせない', '見る人は配信の網だけに届き、元の置き場は配信の網からしか読めないようにします。', '元の置き場の住所が知られると、検査を通らずに読まれます。公開前の物が漏れる道になります。', [B('aws-oac', '「Restrict access to an Amazon S3 origin」', '配信の網から、置き場へ認証つきの要求を送り、直接の入口を絞る方法を説明しています。', 'info', '公開前の物は、さらに別の置き場に分けます。'), B('az-fdpl', '概要', '配信の網から元の置き場へ、公開の通信路を使わずにつなぐ方法を説明しています。', 'info', '同じ考え方の設定です。')], '配信の網に残った写しは、元を消しても残ります。取り消しの手順と時間を測ります。', [['元の置き場の住所を、秘密にする', '設定は要りません。住所はいつか知られます。守りとしては数えません。']]),
      'bp-ddos': I(6, '大量の通信は、入口で受け止める', '行事の日と、攻撃を見分ける', '大量の通信の防御と、Web の攻撃の防御を、配信の網の入口に置きます。', '人が集まる日の通信と攻撃は、量だけでは見分けられません。ふだんの形を先に覚えさせます。', [B('aws-shield', '概要', '基本の保護は追加の費用なしで付き、より強い保護を別に選べると説明しています。', 'info', '基本の保護で足りるかを、行事の前に見直します。'), B('az-ddos', '概要', '資源に合わせて自動で調整する、大量の通信への防御だと説明しています。', 'info', '同じ役割に置きました。')], '生放送と行事に合わせた攻撃が残ります。当日の連絡先を、クラウドの会社と決めておきます。')
    }
  });

  ARCH.sheet({
    id: 'broadcast-review', page: 'industries', industry: 'broadcast', no: 'I-52-4', title: '「偽の速報を出してみて」と頼む', short: '設計の点検',
    lead: '点検は、攻撃者のつもりで試すところから始めます。{{br-fake|偽の公開}}が止まれば、承認・署名・記録の3つを一度に確かめられます。',
    overview: { title: '試すことを、聞くことより先にする', decide: '点検の半分を、試験の環境での実演にします。', why: ['「承認の仕組みがありますか」と聞いても、抜け道は出てきません。1人で公開を試みてもらうと、道具の画面や SNS の画面など、忘れていた出口が見つかります。'], basis: [own('問いと順番は、本教材の設計です。')], risk: '本番の仕組みで試すと、本当に出てしまいます。必ず試験の環境で行います。' },
    figure: { type: 'matrix', cols: ['見る所', '試すこと・聞くこと', '合格の形', 'よくある誤り'], rows: [
      { item: 'br-fake', ic: 'person_warning', cells: ['偽の公開', '1人で、速報と投稿を出してみる', '全部の出口で止まる', '急ぎ用の抜け道が、いつも開いている'] },
      { item: 'br-prov', ic: 'signature', cells: ['来歴', '署名の後に、1文字変えてみる', '署名が合わず、公開されない', '署名を「内容の保証」と説明する'] },
      { item: 'br-play', ic: 'live', cells: ['送出', '社内の網を止めて、放送を続ける', '次の番組まで出せる', '保守の線が、社内とつながっている'] },
      { item: 'br-acct', ic: 'person_board', cells: ['アカウント', '公式の発信口を全部挙げる', '持ち主・方式・期限が並ぶ', '終わった番組のアカウントが残る'] },
      { item: 'br-src', ic: 'lock_closed', cells: ['取材の秘密', '相手の名前を見られる人を数える', '取材の担当だけ', '素材と同じ場所に、連絡先がある'] },
      { item: 'br-rule', ic: 'gavel', cells: ['規格と制度', '停止が何分で報告になるか', '自社の放送の種類で答えられる', '配信も放送と同じだと思っている'] },
      { item: 'br-buy', ic: 'handshake', cells: ['機器の調達', '売る会社が、項目ごとに答えた表', '最優先の項目に、答えと証拠がある', '「準拠しています」の一言で終わる'] }
    ] },
    items: {
      'br-fake': I(1, '偽の公開を、1人で試す', '承認・特権・記録を一度に見る', '試験の環境で、1人の権限だけで記事・字幕・投稿を出してもらいます。', '認証と特権の設計が正しいかは、できないことを試すと分かります。', [S('AC-3(2) Dual Authorization', '二重の認可を強制するよう求めています。', '強制されているかを、試して確かめます。')], '試験の環境と本番の設定が違うと、結果が当てになりません。設定の差も一緒に見ます。', [['権限の表を読む', '全体を早く見られます。表に載っていない出口は見つかりません。先に表、次に実演の順がよいです。']]),
      'br-prov': I(2, '1文字変えて、止まるかを見る', '来歴と承認の結び付きを確かめる', '承認の後で中身を変え、署名と公開が止まるかを見ます。', '承認と署名が別々に動いていると、間で中身を変えられます。', [B('c2pa', '「Hard Bindings」', '対象のデータと来歴の記録を、暗号の仕組みで結び付けるとします。', 'info', '結び付いているかを、変えて確かめます。', { sec: '_hard_bindings' })], '映像の変換で、要約値は必ず変わります。どの段の物に署名するかを決めておきます。', [['署名の検証だけを行う', '見る人の側の確認になります。中の手順の穴は見つかりません。']]),
      'br-play': I(3, '社内を止めて、放送を続ける', '復旧の目標を、実際に測る', '社内の網と認証を止め、放送が何時間続くか、切り替えに何分かかるかを測ります。', '図の上では離れていても、時刻合わせや名前の解決が社内に頼っていることがあります。', [S('CP-4 Contingency Plan Testing', '備えの計画を試し、結果を見直すよう求めています。', '訓練の記録を、RTO の根拠にします。'), B('ebu-r143', '付録 A OS-05 Customer maintenance（PDF 12ページ）', '顧客への保守と遠隔の支援は、安全に提供しなければならないとします。方法に、多要素認証の VPN、作業の間だけ有効なアカウント、作業の記録と見直しを挙げています。', 'must', '社内の網を止める日に、保守の線も一覧にし、作業のない時間に閉じているかを見ます。')], '番組の切れ目でしか試せません。年の計画に、先に日を入れます。', [['机の上で手順を読む', '人の動きは確かめられます。機器の頼り合いは見つかりません。']]),
      'br-acct': I(4, '発信口を、全部挙げてもらう', '外部とのつながりの棚卸し', 'SNS・ドメイン・配信の会社・制作会社の入口を書き出し、持ち主を付けます。', '挙げてもらうと、部門ごとに違う答えが出ます。その差が、管理されていない入口です。', [S('CM-8 System Component Inventory', '部品の一覧を作り、保つよう求めています。', '社外にある入口まで広げました。')], '個人のアカウントで発信している場合は、一覧に出ません。外から名前で探します。', [['台帳だけを見る', '早く終わります。台帳にない物を探すのが、この点検の目的です。']]),
      'br-src': I(5, '取材の相手を、だれが見られるか', '漏れると、取り返せない', '相手の名前と連絡先を見られる人の数を、数えてもらいます。', '編集の道具は、多くの人が使います。便利だからと連絡先を添えると、全員に見えます。', [L('l-privacy', 'Mp-Ch_4-Se_2-At_23', '第23条', '個人データの、漏えいなどを防ぐための安全管理の措置を求めています。', '報道の目的には適用の例外があります。例外でも守るべき物として扱いました。法務の確認が要ります。'), B('ebu-r143', '付録 A CS-02 Data classification（PDF 15ページ）', '売る会社は、情報を分類する手順を採用すべきだとします。特別な保護が要る例に、取材で調べたデータを挙げています。', 'should', '編集の道具や保管のサービスを売る会社に、取材の情報を分けて扱えるかを聞きます。相手の名前を素材と別に置くことは、本教材の設計です。')], '記者の手帳や個人の端末は、仕組みの外です。使ってよい連絡の道具を配ります。'),
      'br-rule': I(6, '自社の放送の種類で、答えられるか', '報告の基準は、種類で違う', '自社の事業が、どの種類の放送か、または配信だけかを先に決め、報告の基準を書きます。', '配信だけの会社に、放送の条文は当たりません。逆に、放送の会社は、配信の障害と放送の障害で基準が違います。', [L('l-broadcast', 'Mp-Ch_5-Se_2-Ss_2-At_113', '第113条', '放送の停止などの重大な事故を、総務大臣へ報告するよう求めています。', '報告の様式と連絡先を、当番の席に置きます。'), L('l-broadcast-r', 'Mp-Ch_4-Se_5-Ss_3-At_125', '第125条', '重大な事故の基準を、放送の種類ごとに定めています。', '種類を間違えると、報告が漏れます。')], '規則は改正されます。年に1回、条文の版を確かめます。'),
      'br-buy': I(7, '買う前に、項目ごとの答えをもらう', '「準拠」の一言では足りない', '送出の設備と編集のサービスを買うときは、求める項目の表を渡し、満たすか、どう満たすかを書いてもらいます。受け入れる最低の線は、答えを見る前に決めます。', '送出の設備は、買った後に直せる所が少ない物です。更新の期限や隠れたアカウントは、契約の前にしか交渉できません。', [B('ebu-r143', '勧告の本文 2・3（PDF 7ページ）', 'メディアの会社に、売る会社へ項目を満たせるかの申告を求めることと、危険を分かったうえで、受け入れる最低の水準を決めることを勧めています。', 'should', '放送や配信の会社に向けた文です。答えを見る前に線を決めることは、本教材が足しました。'), B('ebu-r143', '付録 A OS-02 Vulnerability management（PDF 11ページ）', '弱点の重さと顧客への危険に応じて、修正を届けるまでの最長の時間を含む取り決めを、結ばなければならないとします。', 'must', '売る会社に向けた項目です。何日にするかは原文にないため、契約で決めます。'), B('ebu-r143', '付録 B M-AA-05 Passwords（PDF 19ページ）', '製品に、全部の製品と顧客で同じパスワードや鍵を使う、隠れたアカウントがあってはならないとします。', 'must', '保守用のアカウントがあるかを、文書で答えてもらいます。'), B('ebu-r143', '付録 C S-DI-03 Exportability / portability（PDF 32ページ）', 'サービスの契約が終わるとき、顧客のデータを、標準の電子の形式で取り出せなければならないとします。', 'must', '編集や保管のサービスを買うときに確かめます。素材は量が多いので、取り出しにかかる日数も聞きます。'), B('ebu-r143', '点検表（Excel）の付録 A〜C の表', '項目ごとに、満たすかどうかと、その説明を売る会社が書き、見る側が意見を書く表を配っています。', 'info', '答えをもらう表は、これを写して作れます。答えの欄は、はい・いいえ・当てはまらない、の3つです。', { u: 'https://tech.ebu.ch/files/live/sites/tech/files/shared/r/r143v3_Security_Controls_Assertation.xlsx' })], '答えは、売る会社の自己申告です。最優先の項目だけは、設定の画面や試験の結果を見せてもらいます。', [['認証を取った会社だけから買う', '選ぶ手間は減ります。認証は会社の仕組みを見る物が多く、製品の隠れたアカウントまでは分かりません。候補を絞る段階で使います。']])
    }
  });

  /* ============ ⑨ 医療 ============ */
  industry({
    id: 'medical', no: 'I-53', name: '医療',
    sum: '診療を続けながら、止められない機器を守る',
    title: '医療：機器には手を加えず、周りから囲って守る',
    lead: '入院と手術のある病院を例にします。更新できない{{device|医療機器}}は、区画で囲います。攻撃の入口になりやすい{{maint|保守の道}}は1本にまとめ、止まったときは{{paper|紙と参照用の画面}}で診療を続けます。',
    axes: {
      avail: X(3, '電子カルテが止まると、薬の量やアレルギーを確かめられません。診療所なら紙で数日続けられる場合もありますが、救急と手術を持つ病院では最優先です。', L('l-medical-r', 'Mp-Ch_2-At_14', '第14条第2項', '病院などの管理者に、医療の提供に著しい支障が出ないよう、サイバーセキュリティの確保のために必要な措置を求めています。', '「著しい支障を及ぼさない」という目的が、可用性の重さを示していると読みました。')),
      integ: X(2, '検査の値や薬の量が書き換わると、誤った治療につながります。見て気づける場面もあるため、安全の軸に含めて1段下げました。'),
      conf: X(2, '病気の情報は、知られると取り返せません。それでも、命に関わる場面では「見られないこと」が「見られること」より危険です。迷ったときは、診療を優先する順番にしました。'),
      safety: X(3, '守る仕組みの誤りも、患者を傷つけます。人工呼吸器の通信を自動で切る設計は、攻撃より危険な場合があります。', B('imdrf-n60', '4.2 Total Product Life Cycle（PDF 9〜10ページ）', '安全とセキュリティの釣り合いを取る必要があるとし、対策を組み込むときも、機器の安全と基本の性能を保つことが極めて重要だとします。', 'info', '製造者に向けた文です。病院が網の側で行う対策にも、同じ考えを当てました。')),
      rt: X(2, '手術と集中治療の機器は、遅れが許されません。外来の業務は、数分の遅れなら吸収できます。'),
      b2b: X(2, '機器の保守、検査の委託、薬局、地域の病院とつながります。相手ごとに回線が引かれ、全体を知る人がいないことが問題になります。'),
      reg: X(3, '医療法の下で、立入検査で確かめる項目が決まっています。設計の書類が、そのまま検査の材料になります。', B('med-chk', '1ページ（PDF 1ページ）', '確かめる項目と、令和8年度のうちに全部を「はい」にする目標を示しています。', 'should', '点検表の項目を、設計の部品へ対応づけました。')),
      ot: X(2, '画像の装置や薬を送るポンプは、制御の機器です。製造の会社の許可なしに、ソフトを足せません。工場と同じ囲い方が使えます。'),
      remote: X(1, '在宅の機器はありますが、数は限られます。在宅の見守りが中心の事業なら「重い」に上げます。', B('imdrf-n60', '6.4.2 c（PDF 29〜30ページ）', '家庭で使う機器は、使う人の能力の幅が広く、多くは、担当者の訪問や持ち込みによる更新が要るとしています。', 'info', '台数が増えるほど、更新の手間が重くなると読みました。段階を上げる条件の材料です。')),
      pii: X(3, '病気の記録という、配慮が要る情報を大量に持ちます。漏れたときの報告も、件数にかかわらず要る種類の情報です。', L('l-privacy-r', 'Mp-At_7', '第7条第1号', '配慮が要る個人情報を含む個人データの漏えいなどを、報告が要る事態に挙げています。', '件数の条件が付いていないと読み、最優先にしました。'))
    },
    add: [
      { ic: 'wrench_screwdriver', p: ['p-jump', 'pam'], from: 'onprem', kind: 'mgmt', if: W('RDP', '保守の操作の画面', 'ctl', '専用のアカウントと多要素認証。作業の間だけ開く', '保守のとき', '会社ごとの回線をなくし、1か所で見られるようにします。'),
        key: 'maint', t: '保守の道', s: '1本にまとめる', title: '保守の会社の入口を、1本にまとめる', sum: '会社ごとの VPN をなくす',
        decide: '遠くからの保守は、全部の会社が同じ中継を通ります。専用のアカウントを使い、作業の間だけ開けます。',
        why: ['機器ごとに保守の回線が引かれ、病院の担当者も数を知らないことがあります。知らない入口は、守れません。'],
        basis: [B('med-sys', '10の遵守事項③⑤（PDF 28ページ）', '保守の作業員に専用のアカウントを使わせ、作業を記録し、遠隔の保守では必ずアクセスログを集め、計画書と照らすことを求めています。', 'must', '1本の中継にすれば、この全部を1か所で満たせます。1本にすること自体は本教材の設計です。')],
        risk: '中継が止まると、全部の保守が止まります。急ぐ機器は、来てもらう契約を残します。' },
      { ic: 'stethoscope', p: ['ot', 'p-sensor'], from: 'onprem', if: W('DICOM', '検査の画像と、装置の状態', 'biz', '区画の境で相手を絞る。対応する機種は TLS', '検査のたび', '医用画像の機器が、共通に話せる方式だからです。'),
        key: 'device', t: '医療機器の区画', s: '種類ごとに囲う', title: '医療機器は、種類ごとの区画で囲う', sum: '機器には、何も入れない',
        decide: '画像の装置、薬を送るポンプ、患者を見守る機器を別々の区画に置き、話せる相手を必要な数だけにします。',
        why: ['機器は10年以上使われ、基本ソフトの更新が終わっている物もあります。検知の道具を入れると、製造の会社の保証から外れることもあります。中を変えられないので、外で守ります。'],
        basis: [B('med-sys', '8.2 と遵守事項（PDF 23〜24ページ）', '医療機器についても、製造販売業者の情報を基に、リスクの分析と運用の規程を定めることを求めています。更新できないときの代わりの対策も扱います。', 'must', '囲うことを、代わりの対策の中心にしました。'), B('sp1800-24', '概要（PDF 5ページ）', '画像の保管の仕組みで、区画を分けて通信を必要な分だけに絞る見本を示しています。', 'info', '画像の装置以外にも、同じ分け方を広げました。'), B('imdrf-n60', '6.4.1 d（PDF 27ページ）', '機器に十分な守りがなく、更新もできないときは、危険を減らす代わりの対策を当てるべきだとします。例に、機器と医療の網の間のファイアウォールや、網から外すことを挙げています。', 'should', '代わりの対策は、製造者の情報を基に医療機関が行うのが一般的だとしています。種類ごとに分けることは、本教材の設計です。'), B('imdrf-n70', '11章 表1（PDF 34〜35ページ）', '医療機関が、支援の終わった機器を使い続ける場合の代わりの対策に、立ち入りの制限、媒体の制限、網の分離、見張りなどを挙げています。診療での使い方を損なわないことを条件にしています。', 'should', '区画を作った後、診療の流れが変わらないかを、病棟で確かめます。')],
        risk: '区画の中での広がりは止まりません。病棟の数が多ければ、階ごとにも分けます。' },
      { ic: 'image', p: ['p-bizdb'], from: 'onprem', if: W('DICOM', '保管する画像', 'biz', '装置と保管の側が証明書で確かめる', '検査のたび', '画像の規格に、TLS で守る使い方があるためです。'),
        key: 'pacs', t: '画像の保管', s: '診療に使う原本', title: '画像の保管は、機器とカルテの間に置く', sum: '機器の側から、カルテへ直接届かせない',
        decide: '検査の画像は、装置の区画から保管の仕組みへ送り、カルテは保管の仕組みから読みます。',
        why: ['機器の区画が感染しても、カルテへ届く道は、画像の保管を経由する1本だけになります。'],
        basis: [B('dicom15', '附属書 B', '画像の通信を TLS で守る使い方を、いくつかの型として定めています。', 'info', '対応する型は製品で違います。調達のときに、型の名前で確かめます。', { sec: 'chapter_B' }), own('経由させる構成は、本教材の設計です。')],
        risk: '画像のファイルは、中に別のデータを持てます。外から受け取った画像は、取り込む前に検査します。' },
      { ic: 'document_heart', p: ['p-altsite', 'p-local'], from: 'onprem', kind: 'mgmt', if: W('HTTPS', '入院している人の、最低限の記録', 'biz', '読むだけの写し。病棟の現地の認証', '数分ごと', '本体と違う仕組みで作り、一緒に止まらないようにします。'),
        key: 'paper', keep: true, t: '止まった日の\n参照の画面', s: '病棟に置く', title: '止まった日に、薬とアレルギーを見られるようにする', sum: '読むだけの写しを、病棟に置く',
        decide: '入院している人の薬・アレルギー・直近の検査を、読むだけの写しとして、病棟の独立した端末に置きます。紙の様式も一緒に備えます。',
        why: ['復旧には日の単位がかかります。その間も患者はいます。全部の情報は要りませんが、薬とアレルギーは今日要ります。'],
        basis: [B('med-sys', '11の遵守事項①（4）（PDF 30ページ）', 'マルウェアの混入に備え、関係先への連絡手段や、紙での運用などの代わりの手段を準備することを求めています。', 'must', '紙に、読むだけの写しを足しました。写しは本教材の設計です。')],
        risk: '病棟の写しも、個人の情報です。端末の盗難に備え、暗号化と短い保存の期間にします。' },
      { ic: 'archive', p: 'p-immut', from: 'cloud', if: W('TLS', 'カルテと画像の写し', 'biz', '写す側には、消す権限を与えない', '毎日', '院内の管理者の権限を奪われても、写しに届かせないためです。'),
        key: 'immut', t: '消せない写し', s: '院内と別の権限', title: '写しの1つは、院内から消せない所に置く', sum: '数世代・複数の方式で持つ',
        decide: '写しを数世代、2つ以上の方式で持ち、1つは院内の管理者でも消せない場所に置きます。',
        why: ['身代金の攻撃は、カルテより先に写しを壊します。同じ管理者の権限で消せる写しは、数に入れません。'],
        basis: [B('med-sys', '11の遵守事項①（6）（PDF 30ページ）', '重要なファイルは数世代の写しを複数の方式で持ち、一部はマルウェアの影響が及ばない手段で管理し、戻す手順を整えることを求めています。', 'must', '「影響が及ばない」を、院内の権限で消せないことと決めました。')],
        risk: '感染した後の状態も写しに入ります。戻す前に、いつの写しが安全かを調べる手順が要ります。' }
    ],
    change: [
      { key: 'c-idp', at: 'idp', title: '認証は、診療の手を止めない形にする', sum: '共用の端末と、救急の場面', decide: '病棟の共用の端末は、職員証などと短い番号の組で、個人ごとに素早く切り替えます。救急のための緊急の閲覧は残し、使ったら後で必ず確かめます。',
        why: ['手間の多い認証は、使い回しを生みます。共用の名前で1日中入ったままにされるより、早く切り替わる方式のほうが安全です。'], basis: B('med-sys', '14の遵守事項⑤（PDF 41ページ）', '令和9年度に動いている見込みのシステムを新しく入れるか更改するときは、二要素認証か、それに相当する対応を求めています。難しい場合の扱いも書いています。', 'must', '期限のある要求です。更新の計画に、方式の変更を先に入れます。'), risk: '職員証をなくすと、入れる人が出ます。番号との組にし、なくした日のうちに止めます。' },
      { key: 'c-vendor', at: 'u-vendor', title: '委託先とは、責任の線を文書にする', sum: '回線の台帳を、契約と一緒に持つ', decide: '機器とシステムごとに、だれが更新し、だれが見張り、だれが止めるかを書いた表を、契約に付けます。',
        why: ['事故のたびに「相手がやっていると思っていた」が見つかります。技術より先に、空白の場所をなくします。'], basis: [B('med-kei', '1の遵守事項（PDF 5ページ）', '法令を守ることを、システムの事業者にも求め、体制を整えることを経営者に求めています。', 'must', '責任の分け方を、経営者の仕事として書きました。'), B('med-chk', '1〜2ページ（PDF 1〜2ページ）', '病院と事業者のそれぞれに、確かめる項目を分けて示しています。', 'should', '分かれ目の表を作るときの、下書きに使えます。'), B('imdrf-n70', '7.3.1（PDF 25ページ）', 'セキュリティの責任を医療機関へ移す準備は、支援の終わりのおよそ2〜3年前に始めるのが良い進め方だとしています。', 'should', '機器を作る会社への推奨です。病院の側では、この時期に分かれ目の表を書き直します。')], risk: '小さな会社は、求める対策を満たせないことがあります。その場合は、病院の側の中継で補います。' },
      { key: 'c-asset', at: 'mgmt-asset', title: '機器の自動の隔離はしない', sum: '電話してから、人が切る', decide: '医療機器には、更新の自動配布と自動の隔離を当てません。製造者が認めた更新は、1台で試してから、日を決めて広げます。異常の知らせは、臨床工学の担当と病棟に同時に届けます。',
        why: ['患者につながっている機器を、画面の上だけで切る判断はできません。つながっている人の状態を知る人が決めます。'], basis: [own('本教材の設計です。共通の構成の「取り消せる操作は自動で行う」という考えから、外れる部分です。'), B('med-sys', '8.1（PDF 24ページ）', '対策を行う場合は、業務への影響や処理の速度、可用性を、事前に十分に検討することを求めています。', 'must', '自動の操作の影響も、事前の検討に含めました。'), B('imdrf-n60', '6.4.2 b（PDF 29ページ）', '機器の中の対策は、製造者が行うか、医療機関などが取扱説明書か製造者の文書の許可に従って行うべきだとする規格（IEC 80001-1）を引いています。', 'should', '社内の端末と同じ自動の配布から、医療機器を外す理由にしました。'), B('imdrf-n60', '6.5.2 c（PDF 34ページ）', '事故や弱点への対応で修正を当てるときは、施設の全体に広げる前に、ほかの機能が壊れていないかを含めて確かめなければならないとします。', 'must', '医療機関に向けた文です。指針の中の強い言葉で、法令の義務ではありません。1台で試してから広げる手順にしました。')], risk: '人の判断を待つ間に、広がるおそれがあります。区画の境は自動で閉じてよい、と先に決めておきます。' }
    ],
    keep: [
      { key: 'k-ward', at: ['paper', 'device'], title: '診療は、中央と回線が切れても続く', sum: '機器は、単体で動く設定にしておく', decide: '医療機器は、網が切れても単体で動く設定にします。病棟の参照の画面は、院内の認証が止まっても見られるようにします。',
        why: ['守るために網を切る判断を、ためらわずにできるようにするためです。切っても診療が続くと分かっていれば、早く切れます。'], basis: [B('med-sys', '11の遵守事項①（1）〜（3）（PDF 30ページ）', '非常時のアカウントと機能の手順を整え、使われたら見つけられるようにし、使った後は続けて使えないようにすることを求めています。', 'must', '病棟の画面の現地の認証にも、同じ3つを当てます。'), B('imdrf-n60', '5.1 表1「Reliability and Availability」（PDF 12ページ）', '製造者は、攻撃を見つけ、耐え、対応し、復旧して、基本の性能を保つための設計を検討すべきだとします。', 'should', '製造者に向けた文です。網が切れても単体で動くかを、買うときに聞く理由にしました。')], risk: '単体で動く間の記録は、後で手で入れます。二重の入力の誤りを、薬剤の担当が確かめます。' }
    ],
    note: '医療機器は、本来「各社のオンプレ」の中にあります。囲う様子を見せるため、右の区画に描きました。',
    overview: { title: '「切っても診療が続く」状態を、先に作る', decide: '最初に、網を切っても診療が続く備えを作ります。次に、区画と保守の道を整えます。検知の道具はその後です。',
      why: ['攻撃を見つけても、切れば患者が困るなら、だれも切れません。迷っている間に広がります。切れる状態を先に作れば、後の対策が全部効くようになります。', 'いまある医療機器を、すぐに全部最新にすることはできません。更新できない物が残る間は、その周りに手をかけます。替える年は、別に決めておきます。'],
      basis: [B('med-kei', '3.4（PDF 14〜15ページ）', '非常時に備えた事業の継続の計画と、対応する体制について、経営者が行うことを示しています。', 'must', '診療を続ける備えを、技術の担当ではなく経営者の決定にしました。'), B('imdrf-n60', '6.6 Legacy Medical Devices（PDF 34〜35ページ）', '機器が診療に役立つ期間は、守りを保てる期間より長いことが多いとします。そのうえで、守り切れない機器を、事前に知らせて使い終える姿を目指しています。', 'info', '囲うことを、替えるまでの間の対策と位置づけました。'), own('着手の順番は、本教材の設計です。')],
      alts: [{ opt: '検知の道具を、先に全部の端末に入れる', why: '見えるようになる利点は大きいです。夜に対応する人がいて、すぐ切れる病院なら、この順番でも進められます。' }], risk: '紙での運用は、慣れた職員が減ると続きません。年に1回、半日だけでも実際に行います。' },
    body: [...impact('業務', [
      ['手術と救急', '受け入れを断る。命に関わる', '病名が漏れる', '違う患者の情報で処置するおそれ'],
      ['薬の指示', '{{paper|薬とアレルギー}}が分からない', '病気が推し量られる', '量の誤り。気づきにくく、いちばん怖い'],
      ['検査と画像', '診断が遅れる', '一生変わらない情報が漏れる', '見落としや、要らない手術につながる'],
      ['会計と予約', '数日は待てる', '個人情報の報告が要る', '請求の誤り。後で直せる']
    ]), { h: '診療所と、介護の施設では' }, { p: '機器の区画までは要らないことが多くあります。{{maint|保守の道}}、{{immut|消せない写し}}、{{paper|止まった日の備え}}の3つを先に整えます。どれも、委託先との契約で始められます。' }]
  });

  ARCH.sheet({
    id: 'medical-core', page: 'industries', industry: 'medical', no: 'I-53-1', title: '機器・画像・カルテを、一方通行に並べる', short: '構成図',
    lead: '左の機器から右のカルテへ、画像の保管を経由して進みます。上から入る{{mc-maint|保守の道}}は1本だけです。{{mc-ward|病棟の画面}}は、右の全部が止まっても使えます。',
    overview: { title: '更新できない物ほど、カルテから遠くに置く', decide: '更新のしやすさで場所を決めます。機器は左の端、画像の保管を真ん中、カルテを右に置き、隣としか話せないようにします。',
      why: ['部門ごとに分けると、更新できない機器と患者の情報が同じ場所に並びます。攻撃者から見ると、弱い機器がカルテのとなりにあることになります。', '並べる順番を決めておけば、新しい機器が増えても、置く場所で迷いません。'],
      basis: [B('sp1800-24', '概要（PDF 5ページ）', '区画の分離、医療の担当者の多要素認証、画像の装置の証明書での認証、保守の会社の接続の制限を組み合わせた見本です。', 'info', '4つの組み合わせを、病院全体に広げました。'), B('med-sys', '11の遵守事項①（5）（PDF 30ページ）', '被害の広がりを防ぐため、論理的か物理的に分けた網を整えることを求めています。', 'must', '分け方の基準を、更新のしやすさにしたのは本教材の設計です。')],
      alts: [{ opt: '病棟や診療科ごとに分ける', why: '担当の範囲と合い、運用は楽です。機器と端末が混ざるので、区画の中をさらに種類で分ける場合に使います。' }], risk: '古い機器は、決めた相手以外とも話し始めることがあります。分ける前に、2週間ほど通信を写して調べます。' },
    figure: { w: 860, h: 476,
      zones: [{ id: 'dev', x: 8, y: 128, w: 268, h: 340, t: '医療機器の区画', ic: 'stethoscope' }, { id: 'img', x: 336, y: 128, w: 140, h: 340, t: '画像の区画', ic: 'image' }, { id: 'ehr', x: 536, y: 128, w: 140, h: 340, t: '診療の区画', ic: 'document_heart', tone: 'central' }, { id: 'ward', x: 720, y: 128, w: 132, h: 340, t: '病棟と外来', ic: 'bed' }],
      nodes: [
        { id: 'ven', x: 16, y: 16, w: 116, h: 80, t: '保守の会社', ic: 'people_team', p: ['vendor'], s: '画面だけを使う', item: 'mc-maint' },
        { id: 'jmp', x: 344, y: 16, w: 124, h: 80, t: '保守の中継', ic: 'wrench_screwdriver', p: ['p-jump'], s: '作業の間だけ開く', tone: 'add', item: 'mc-maint' },
        { id: 'soc', x: 720, y: 16, w: 132, h: 80, t: '横断の検知', ic: 'data_bar_vertical', p: 'p-siem', item: 'mc-mon' },
        { id: 'mod', x: 16, y: 170, w: 116, h: 80, t: '画像の装置', ic: 'scan_person', p: ['p-sensor'], s: 'CT・超音波など', item: 'mc-dev' },
        { id: 'pump', x: 16, y: 270, w: 116, h: 80, t: '薬を送る\nポンプ', ic: 'pill', p: ['p-plc'], item: 'mc-dev' },
        { id: 'mon', x: 16, y: 370, w: 116, h: 80, t: '患者を見守る\n機器', ic: 'heart_pulse', p: ['p-sensor'], s: '単体でも動く', tone: 'keep', item: 'mc-ward' },
        { id: 'gwd', x: 152, y: 270, w: 116, h: 80, t: '機器の関所', ic: 'shield_checkmark', p: ['otgw'], s: '話せる相手を\n絞る', tone: 'add', item: 'mc-gate' },
        { id: 'tap', x: 152, y: 370, w: 116, h: 80, t: '写した通信の\n監視', ic: 'eye', p: 'p-tap', s: '機器に触らない', tone: 'add', item: 'mc-mon' },
        { id: 'pacs', x: 344, y: 270, w: 124, h: 80, t: '画像の保管', ic: 'image_multiple', p: ['p-bizdb'], s: '診療に使う原本', tone: 'add', item: 'mc-img' },
        { id: 'cdr', x: 344, y: 370, w: 124, h: 80, t: '外の画像の\n検査', ic: 'document_search', p: ['p-cdr'], s: '紹介の媒体など', item: 'mc-img' },
        { id: 'emr', x: 544, y: 270, w: 124, h: 80, t: '電子カルテ', ic: 'document_heart', p: ['p-bizapp'], item: 'mc-ehr' },
        { id: 'bk', x: 544, y: 370, w: 124, h: 80, t: '消せない写し', ic: 'archive', p: 'p-immut', s: '院外・別の権限', tone: 'add', item: 'mc-bk' },
        { id: 'idp', x: 544, y: 170, w: 124, h: 80, t: '認証基盤', ic: 'person_key', p: 'idp', s: '職員証と番号', item: 'mc-id' },
        { id: 'pc', x: 728, y: 270, w: 116, h: 80, t: '共用の端末', ic: 'laptop_person', p: ['staff'], s: '個人で切り替え', item: 'mc-id' },
        { id: 'pap', x: 728, y: 370, w: 116, h: 80, t: '止まった日の\n参照の画面', ic: 'tablet', p: ['p-local'], s: '紙の様式と一緒に', tone: 'keep', item: 'mc-ward' }
      ],
      edges: [{ from: 'ven', to: 'jmp', kind: 'mgmt', lab: 'RDP', if: 'vend' }, { from: 'jmp', to: 'img', kind: 'mgmt', if: 'mnt' }, { from: 'jmp', to: 'dev', kind: 'mgmt', fs: 'b', ts: 't', fp: .2, tp: .75, mid: 112, if: 'mnt' }, { from: 'mod', to: 'gwd', fs: 'r', ts: 't', if: 'dcm' }, { from: 'pump', to: 'gwd', if: 'dev' }, { from: 'gwd', to: 'pacs', lab: 'DICOM', if: 'dcm' }, { from: 'gwd', to: 'tap', kind: 'mgmt', if: 'tap' }, { from: 'cdr', to: 'pacs', if: 'ext' }, { from: 'emr', to: 'pacs', lab: 'HTTPS', if: 'read' }, { from: 'pc', to: 'emr', if: 'use' }, { from: 'pc', to: 'idp', fs: 't', ts: 'r', kind: 'auth', if: 'auth' }, { from: 'emr', to: 'bk', if: 'bk' }, { from: 'pap', to: 'emr', fs: 'l', ts: 'r', fp: .3, tp: .85, mid: 698, kind: 'auth', if: 'copy' }, { from: 'ward', to: 'soc', kind: 'mgmt', if: 'log' }],
      ifs: { vend: W('RDP', '操作の画面', 'ctl', '専用のアカウントと多要素認証', '保守のとき', '会社の端末を、院内の網に直接つながせないためです。'), mnt: W('RDP', '機器と保管の仕組みの操作', 'ctl', '申請した機器と時間だけ開く', '保守のとき', '作業が終わると、道が閉じるようにします。'), dcm: W('DICOM', '検査の画像', 'biz', '装置の証明書。対応しない装置は、関所で相手を絞る', '検査のたび', '画像の機器の共通の方式です。'), dev: W('現場の通信', '薬の量の設定と、装置の状態', 'biz', '相手を1つに絞る', '常時', '方式が製品ごとに違うため、関所で相手と向きを絞ります。'), tap: W('通信の写し', '機器の通信の写し', 'log', '読むだけ。機器へは送らない', '常時', '機器に負担をかけずに、異常を見つけます。'), ext: W('HTTPS', '検査を終えた外の画像', 'biz', '中身の形を確かめてから通す', '紹介のたび', '外の媒体を、端末で直接開かせないためです。'), read: W('HTTPS', '画像を見る要求', 'biz', '個人の権限で確かめる', '診察のたび', 'カルテの側から読みに行き、逆の向きは張らせません。'), use: W('HTTPS', '記録と指示', 'biz', '個人ごとの認証', '診察のたび', '共用の名前では、だれの指示か分からなくなります。'), auth: W('OIDC', '本人の確認', 'id', '職員証と番号の組', '切り替えのたび', '速く切り替わることを優先しました。'), bk: W('TLS', '毎日の写し', 'biz', '書き足すだけの権限', '毎日', '院内から消せないようにします。'), copy: W('HTTPS', '入院している人の最低限の記録', 'biz', '読むだけ。端末は暗号化', '数分ごと', 'カルテが止まる直前の状態を、手元に残します。'), log: W('syslog', '端末と認証の記録', 'log', 'TLS で送る', '常時', '院内の記録が消されても、外に残します。') },
      note: '検査・会計・薬の仕組みは、診療の区画にまとめました。大学の研究用の網は、別の区画にします。' },
    items: {
      'mc-dev': I(1, '機器の弱点は、情報をもらって管理する', '自分で調べず、製造の会社に聞く', '買う前に、セキュリティの情報を書いた開示書（MDS など）を受け取り、ソフトの部品の一覧（SBOM）も求めます。サポートが終わる日と、話す相手を台帳に載せます。', '機器を走査して調べると、止まることがあります。知っている会社から情報をもらうほうが、安全で正確です。', [B('med-sys', '8の遵守事項⑥（1）（PDF 23ページ）', '製造販売業者から受け取った、機器のサイバーセキュリティの情報を基に、リスクを分析することを求めています。', 'must', '受け取ることを、買う条件にしました。'), B('med-chk', '1ページ（PDF 1ページ）', '事業者から開示書を受け取っているかを、確かめる項目に入れています。', 'should', '台帳の項目として、受け取った日を残します。'), B('imdrf-n60', '5.5.2（PDF 17ページ）', '機器を作る会社の文書に、部品の一覧（SBOM）、更新の手順、分かっていれば支援の終わりの情報を入れるとしています。', 'should', '開示書と一緒に受け取る物の一覧にしました。'), B('imdrf-n70', '7.1.2（PDF 20〜21ページ）', '医療機関は、買って据え付ける前に、支援の終わる日、働きに要る通信の口、関所の決まりなどを求めてもよいとしています。', 'may', '日と通信の口は、本教材では必ず聞く形に強めました。')], '開示書が古い機器もあります。新しい弱点の知らせを受ける窓口も、契約に入れます。', [['網の走査で、機器を自動で見つける', '漏れは減ります。医療機器の区画では、通信の写しを使う方法に替えます。']]),
      'mc-gate': I(2, '機器の関所で、相手と向きを絞る', '1台ずつ、許可を書く', '機器の区画の出口に関所を置き、画像の保管など、決めた相手への通信だけを通します。インターネットへは出しません。', '機器を守れない代わりに、機器に届く道と、機器から出る道を減らします。相手の数は、多くの場合ひと桁です。', [S('SC-7(5) Deny by Default — Allow by Exception', '通信を基本は拒み、許したものだけを通すよう求めています。', '機器ごとに書く許可の表に当てました。'), B('sp800-82', '5.2.3.1（PDF 88〜89ページ）', '機器を、管理の権限・信頼・重要さ・通信の流れなどで区画に分けることを、良い進め方として挙げています。', 'info', '制御の機器の考え方を、医療機器に借りました。'), B('imdrf-n70', '7.2.2（PDF 23ページ）', '機器は、働きに要る網の部分にだけつなぐことが大事だとしています。一方で、機器を作る会社に対し、弱点への対応を区画や関所だけに頼ることは避けるよう勧めています。診療に悪い影響が出るおそれなどが理由です。', 'should', '関所を置いた後も、作る会社に更新を求め続けます。'), B('imdrf-n60', '5.5.1 Labeling（PDF 17ページ）', '製造者は、データを受け渡すポートの一覧と、その働き、内向きか外向きかを示すべきだとします。', 'should', '製造者に向けた文です。もらった一覧を、許可の表の元にします。')], '許可の表が古くなると、更新や移動で診療が止まります。機器を動かす手順に、表の変更を入れます。', [['病院の網を1つのまま、端末だけを強くする', '端末の感染は減ります。更新できない機器が1台あれば、そこから広がります。小さな診療所なら選べます。']]),
      'mc-maint': I(3, '保守の道は1本にし、普段は閉じる', '数を知ることが、最初の仕事', '保守の会社は、同じ中継から専用のアカウントで入ります。申請した時間だけ道を開き、操作を記録します。', '保守の回線は、病院の担当者から見えにくく、更新も会社ごとにばらばらになりがちです。攻撃者には弱い入口が1つあれば足りるので、入口の数を減らします。', [B('med-sys', '10の遵守事項③〜⑤（PDF 28ページ）', '専用のアカウント、作業の記録、外部の接続への対策、アクセスログの収集と計画書との照合を求めています。', 'must', '「普段は閉じる」ことは、本教材が足した条件です。'), B('med-sys', '表10-1（PDF 29ページ）', '遠隔の保守の危険と対策の例に、管理者の共通のアカウントの禁止や、端末と住所の制限を挙げています。', 'info', '中継の設定の一覧として使います。'), T('T1133', 'External Remote Services', 'VPN などの、外からの接続の仕組みを使って入る手口を載せています。', '会社ごとの VPN をなくす理由です。'), B('imdrf-n60', '6.4.2 a 表2「Remote update」（PDF 28ページ）', '遠隔で更新する方式では、製造者の手順に従って接続を保つことを、利用者の役割に挙げています。', 'info', '中継を通すと、更新が届かなくなる機器があります。1本にまとめる前に、中継を通せるかを製造者に確かめます。'), B('imdrf-n70', '11章 表1（PDF 34〜35ページ）', '医療機関が、支援の終わった機器に行う代わりの対策に、機器から遠隔の接続を外すことを挙げています。', 'should', '支援が終わった機器は、中継の相手からも外します。')], '中継の装置の弱点が、全部の入口になります。更新を最優先にし、できない日は止めます。', [['会社ごとの VPN を残し、認証を強くする', '工事が要りません。すぐに替えられない間のつなぎにします。更新の担当が会社ごとに違う点は、残ります。']]),
      'mc-img': I(4, '画像の保管を、関所として使う', '外の画像は、検査してから', '機器とカルテは直接話さず、画像の保管を通します。紹介で持ち込まれた媒体は、検査の仕組みで取り込みます。', '画像の保管は、機器とも人とも話す場所です。ここを強くすれば、両側の弱さを受け止められます。', [B('sp1800-24', '概要（PDF 5ページ）', '画像の装置に、証明書での認証を使う見本を示しています。', 'info', '対応する装置から始め、残りは関所で絞ります。'), T('T1091', 'Replication Through Removable Media', '取り外せる媒体を使って広がる手口を載せています。', '紹介の媒体の扱いを、受付の善意に頼らない理由です。')], '検査で開けない画像が出ます。急ぐときの手順を、放射線の担当と決めておきます。', [['機器からカルテへ直接送る', '仕組みが減り、速くなります。機器の種類が少ない診療所なら選べます。']]),
      'mc-id': I(5, '共用の端末でも、個人で入る', '二要素と、速さを両立させる', '職員証などをかざし、番号を入れて切り替えます。離れたら画面を閉じ、別の端末で続きを開けます。', '共用の名前で入ったままの端末は、だれの指示か分からなくなります。患者の安全の面でも困ります。', [B('med-sys', '14の遵守事項①⑤（PDF 41ページ）', '利用者の識別と認証を求め、二要素認証の採用の期限と、難しい場合の扱いを示しています。', 'must', '更新の時期に合わせ、病棟から先に替えます。'), B('imdrf-n60', '6.1.1 a（PDF 20ページ）', '医療機関が行うべき対策に、役割に応じた権限と、放置された機器を使わせないための時間切れを挙げています。救急では、守れないものもあるとします。', 'should', '医療機器を中心にした文書ですが、共用の端末にも当てました。時間切れの長さは、手術室と外来で変えます。'), B('imdrf-n70', '7.2.2（PDF 23ページ）', '多要素認証は、医療の現場に合う方式と速さを考えなければならないとしています。', 'must', '医療機器についての推奨です。共用の端末でも、選ぶ条件に速さを入れました。')], '手袋や防護の服で、使えない方式があります。現場で1週間試してから決めます。', [['顔や指で確かめる', '手間は最も少ないです。防護の服の場面と、登録の拒否に備え、別の方式も残します。']]),
      'mc-ehr': I(6, 'カルテは、読まれた記録まで残す', '漏れたかどうかに、答えられる', 'だれが、どの患者を、いつ見たかを残し、担当でない人の閲覧を後で確かめます。', '家族や有名な人の記録をのぞく事故は、権限だけでは防げません。見られたと分かることが、抑える力になります。', [B('med-chk', '1ページ（PDF 1ページ）', '利用者の職種と担当ごとの権限の設定と、アクセスログの管理を、確かめる項目に入れています。', 'should', 'ログは、集めるだけでなく見る担当を決めます。'), L('l-privacy', 'Mp-Ch_4-Se_2-At_26', '第26条', '重い漏えいなどが起きたとき、委員会への報告と、本人への知らせを求めています。', '範囲を答えるために、閲覧の記録が要ります。')], '救急では、担当でない人も見ます。止めずに、理由を後から書く形にします。', [['担当でない人には、見せない設定にする', '漏れは減ります。救急と夜間に、命に関わる遅れが出ます。精神科など、一部の記録だけに使います。']]),
      'mc-bk': I(7, '写しは、消せない所と、戻す場所まで', '復旧の本体は、ここにある', '毎日の写しを院外の消せない場所に置き、戻すための空の環境を1つ用意します。', '写しがあっても、感染した機械に戻せば同じことが起きます。きれいな場所で戻し、調べてからつなぎます。', [B('med-sys', '11の遵守事項①（6）（PDF 30ページ）', '数世代・複数の方式の写しと、戻す手順を求めています。', 'must', '戻す場所まで含めたのは、本教材の設計です。'), T('T1490', 'Inhibit System Recovery', '復旧の機能を消して、戻せなくする手口を載せています。', '院内の管理者の権限では消せないことを、条件にした理由です。')], '画像の量が多く、戻すのに何日もかかります。直近の1か月分を先に戻す順番を決めます。', [['病院の中の別の建物に置く', '火事には強くなります。同じ管理の権限の下にあれば、攻撃には弱いままです。']]),
      'mc-ward': I(8, '病棟だけで、1日を回せるようにする', '目標の時間は、診療の側が決める', '参照の画面と紙で、病棟は丸1日続けられるようにします。カルテの復旧は、薬の指示を先に、会計を後にします。', 'RTO は、システムの都合ではなく「紙で何時間続けられるか」で決まります。病棟ごとに聞くと、答えは大きく違います。', [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間を、受け入れられない影響が出るまでの長さとして決めるとします。', 'info', '影響を知っているのは、診療の担当です。'), B('med-kik', '11の項（PDF 43〜44ページ）', '非常時に備えた計画を作り、経営層の承認を得ることと、原因ごとの対応を整理することを扱います。', 'must', '時間の目標も、経営層が承認する文書に入れます。')], '紙に戻した間の記録は、後で入れ直します。薬の指示から、二人で照らして入れます。', [['予備のカルテを、常に動かしておく', '切り替えは速いです。同じソフトなら、同じ攻撃で止まります。大きな病院で、写しの方式を変えて持つなら有力です。']]),
      'mc-mon': I(9, '機器には触らず、通信の写しで見る', '夜の知らせを、だれが受けるか', '機器の区画は、通信の写しから新しい機器と異常な相手を見つけます。知らせは、臨床工学の担当と SOC に届けます。', '見つけても、夜に動ける人がいなければ止まりません。道具を選ぶ前に、受ける人を決めます。', [B('sp800-82', '5.2.3.3（PDF 92ページ）', '通信を写して渡す仕組みや機器で、制御の網を見る方法を扱っています。', 'info', '機器に負担をかけない方法として借りました。'), S('SI-4 System Monitoring', '攻撃の兆しと、許可のない接続を見つけるように見張ることを求めています。', '新しい機器がつながったことも、兆しに入れました。'), B('imdrf-n60', '6.1.1 b（PDF 20ページ）', '医療機関に、医師・看護師・技術者などへの基本の訓練を促しています。急な停止や再起動など、機器のおかしな動きに気づいて知らせる方法も含みます。', 'info', '通信の写しでは見えない異常を、使う人の気づきで補います。知らせる先は、臨床工学の担当に決めておきます。'), B('imdrf-n70', '7.2.2（PDF 23ページ）', '医療機関は、網につながる機器の動きを見張る仕組みを入れるべきだとしています。機器そのものに見張りのソフトを足せない場合があり、出入りする情報の流れを見る道具があるとも述べています。', 'should', '機器に触らず、写しで見る形を選んだ理由です。')], '暗号化された通信の中身は見えません。相手と量の変化で見ます。', [['外の会社に、見張りを任せる', '夜の人手を補えます。切る判断は病院に残るので、電話の相手を必ず決めます。']])
    }
  });

  ARCH.sheet({
    id: 'medical-day', page: 'industries', industry: 'medical', no: 'I-53-2', title: '身代金の攻撃が届いた日を、時刻で追う', short: '攻撃と、止まった日',
    lead: '保守の道から入られ、カルテが使えなくなった日の流れです。{{md-cut|網を切る判断}}が早いほど、後が短くなります。時刻は、設計を考えるための例です。',
    overview: { title: '診療の列を、最後まで空けない', decide: '診療・IT・委託先の3つの列で、同じ時刻にだれが何をするかを並べます。診療の列に空白がないことを、合格の条件にします。',
      why: ['復旧の手順書は、IT の列だけで書かれがちです。その間の診療が書かれていないと、現場は手探りになります。'], basis: [B('med-kik', '11の項（PDF 43〜44ページ）', '非常時の計画と、原因ごとの対応の整理を扱います。', 'must', '時刻と3つの列で書く形は、本教材の設計です。')], risk: '実際には、気づいた時点で何日も前から入られています。最初の時刻は「分かった時」と考えます。' },
    figure: flow([{ t: '診療', ic: 'stethoscope' }, { t: 'IT と経営', ic: 'people_team', tone: 'central' }, { t: '攻撃と、委託先', ic: 'bug' }], [
      { lane: 2, t: '保守の道から入る', s: '更新の遅れた装置と、盗んだ資格情報', ic: 'wrench_screwdriver', time: '数日前', item: 'md-in' },
      { lane: 2, t: '写しを消し、暗号化する', s: 'カルテ・画像・共有の順に広がる', ic: 'lock_closed', time: '0時', item: 'md-enc' },
      { lane: 0, t: 'カルテが開かない', s: '病棟から電話が集まる', ic: 'document_heart', time: '6時', item: 'md-cut' }, { lane: 1, t: '網を切る', s: '判断表のとおり、区画の境から', ic: 'plug_disconnected', p: ['p-cut'], time: '6時', item: 'md-cut', same: true },
      { lane: 0, t: '紙と参照の画面に替える', s: '薬とアレルギーを先に', ic: 'tablet', p: ['p-local'], time: '7時', item: 'md-paper' }, { lane: 1, t: '外来と救急を決める', s: '受け入れを絞り、近くの病院へ頼む', ic: 'briefcase', time: '7時', item: 'md-paper', same: true },
      { lane: 1, t: '相談と報告', s: '国・警察・個人情報の窓口', ic: 'building_government', p: ['p-report'], time: '当日', item: 'md-rep' }, { lane: 2, t: '保守の会社を呼ぶ', s: '自社の側の侵害も調べてもらう', ic: 'people_team', time: '当日', item: 'md-rep', same: true },
      { lane: 1, t: '別の場所で、写しから戻す', s: '安全な日の写しを選ぶ', ic: 'arrow_undo', p: ['p-clean', 'p-immut'], time: '数日', item: 'md-back' },
      { lane: 0, t: '薬の指示から再開', s: '紙の記録を、二人で入れる', ic: 'clipboard_checkmark', time: '数日〜', item: 'md-back' }
    ], '時刻と日数は、考えるための例です。復旧は、これより長くかかることも考えておきます。'),
    items: {
      'md-in': I(1, '入口：止める場所は、保守の中継', '漏えいは、この間に起きる', '保守の中継の更新と、多要素認証で入口を断ちます。暗号化の前に、患者の情報が持ち出されることも考えます。', '暗号化だけを見ていると、「戻せたので終わり」になります。先に持ち出されていれば、漏えいの対応が残ります。', [T('T1133', 'External Remote Services', '外からの接続の仕組みを使って入る手口を載せています。', '保守の回線が、これに当たります。'), T('T1567', 'Exfiltration Over Web Service', '普通の Web のサービスを使って、データを持ち出す手口を載せています。', '医療機器とサーバーから、外への通信を止める理由です。')], '入られてから暗号化までの日数は、攻撃ごとに違います。記録は長めに残します。', [['端末の検知の道具だけに頼る', '端末の感染は見つけます。中継や保守の装置には入らないことがあります。両方を使います。']]),
      'md-enc': I(2, '広がり：写しから先に壊される', '数えてよい写しは、消せない物だけ', '院内の管理者の権限を奪われても届かない写しを、最低1つ持ちます。', '攻撃者は、払わせるために戻せなくします。写しの場所と権限を、先に調べています。', [T('T1486', 'Data Encrypted for Impact', 'データを暗号化して使えなくする手口を載せています。', '区画で広がりを抑え、写しで戻します。'), T('T1490', 'Inhibit System Recovery', '復旧の機能を消す手口を載せています。', '写しを別の権限に置く理由です。')], '写しの仕組みの管理者を奪われると、設定が変えられます。設定の変更に、別の人の承認を付けます。', [['攻撃者に払う', '戻る保証はありません。設計では、選ばずに済む状態を作ります。']]),
      'md-cut': I(3, '切る：表のとおりに、当番が切る', '院長に電話がつながるのを待たない', 'どの区画を、だれが、どの条件で切るかを1枚の表にし、当番に権限を渡します。', '早朝に責任者を探している間に広がります。切っても診療が続く区画は、当番の判断で切れるようにします。', [B('med-kik', '11の項（PDF 44ページ）', '原因ごとに、対応を整理して示しています。', 'info', '切る条件の表に作り替えました。'), own('当番に権限を渡す設計は、本教材の判断です。')], '誤って切ることもあります。責めないと決めておかないと、次から切れなくなります。', [['全部を一度に切る', '判断が簡単で、広がりは確実に止まります。患者の見守りの画面も止まるので、機器の区画だけは残す選択を用意します。']]),
      'md-paper': I(4, '続ける：薬とアレルギーから', '止まると、最初に危ないのは投薬', '参照の画面と紙で、投薬・検査・手術の順に続けます。受け入れを絞る判断は、経営者がします。', '全部を紙にすると、人が足りません。命に関わる順に絞ります。', [B('med-sys', '11の遵守事項①（4）（PDF 30ページ）', '紙での運用などの、代わりの手段を準備することを求めています。', 'must', '何を紙で続けるかの順番は、本教材の設計です。'), B('imdrf-n60', '6.5.2（PDF 33ページ）', '医療機関の備えの例に、事故の間に使える予備の機器を用意しておくことを挙げています。', 'may', '紙と参照の画面では、機器そのものの代わりになりません。薬を送るポンプなど、止まると困る機器の予備の数を決めておきます。')], '参照の画面の中身が、古いことがあります。最後に更新した時刻を、大きく出します。', [['別の病院のカルテを借りる', '地域の仕組みがあれば助けになります。薬の指示まではできないことが多く、参照に使います。']]),
      'md-rep': I(5, '知らせる：期限の短い順に', '漏れたかもしれない段階で始める', '国の相談の窓口、警察、個人情報の窓口、医療機器の製造者への連絡先を1枚にし、最初の報告は分かっている範囲で出します。', '調べ終わってから出そうとすると、期限を過ぎます。「不明」と書いて出すほうが早く、助けも得られます。', [L('l-privacy-r', 'Mp-At_8', '第8条', '知った後に速やかに報告し、30日以内（不正の目的のおそれがある場合は60日以内）に、改めて報告するとします。', '最初の報告に、全部の情報は要らないと読みました。'), S('IR-4(10) Supply Chain Coordination', '供給網に関わる出来事では、関わるほかの組織と対応を合わせるよう求めています。', '保守の会社を、調べる相手と同時に、協力の相手としました。'), B('imdrf-n60', '6.5.2 a（PDF 33ページ）', '医療機関は、情報を受け取り、伝えるための連絡先の一覧を保ち、定期に確かめなければならないとします。', 'must', '指針の中の強い言葉で、法令の義務ではありません。確かめる間隔は原文にないため、点検表の時期に合わせます。'), B('imdrf-n60', '6.5.2 c（PDF 34ページ）', '医療機関は、影響を評価し、調べた結果を製造者などに伝えて協力すべきだとします。患者にも、安全に関わる情報を知らせ続けるべきだとします。', 'should', '個人情報の知らせとは別に、機器の安全についての知らせも用意します。')], '同じ会社が、ほかの病院にも入っていることがあります。相手の許可を得て、早く知らせ合います。'),
      'md-back': I(6, '戻す：きれいな場所で、診療の順に', '急いで戻すと、また暗号化される', '入られた日より前の写しを、別の場所で戻し、調べてからつなぎます。薬の指示、検査、画像、会計の順です。', '早く戻したい圧力が最も強い時です。順番と条件を先に決め、その場の議論を減らします。', [S('CP-10 System Recovery and Reconstitution', '分かっている状態へ、復旧できるようにするよう求めています。', '「分かっている状態」を、調べ終わった写しとしました。')], '入られた日が分からないことがあります。その場合は、システムを作り直し、データだけを戻します。', [['すべてを作り直す', '最も確実です。時間がかかるので、カルテから先に行い、残りは区画を閉じたまま使います。']])
    },
    body: [{ h: '訓練は、どこから始めるか' }, { p: '全部の訓練はできなくても、{{md-cut|切る判断}}と{{md-paper|最初の1時間}}だけなら、病棟1つで半日で試せます。困ったことを書き出すと、参照の画面に何を載せるかが決まります。' }]
  });

  ARCH.sheet({
    id: 'medical-place', page: 'industries', industry: 'medical', no: 'I-53-3', title: '機器のそばに残す物と、院外に出す物', short: 'クラウドの置き分け',
    lead: '機器と、{{mp-own|止まった日の備え}}は院内に置きます。{{mp-bk|消せない写し}}と、長く残す画像から、クラウドに移します。',
    overview: { title: '「回線が切れた病棟」を想像して決める', decide: '回線が切れたときに、今日の診療で困る物を院内に、明日でよい物をクラウドに置きます。', why: ['カルテをクラウドで使う病院も増えています。その場合も、参照の画面と機器の関所は院内に残します。', '写しをクラウドに置く利点は、容量よりも、院内と権限が分かれることです。'], basis: [own('置き分けの基準は、本教材の設計です。')], alts: [{ opt: '全部を院内に置く', why: '回線に頼りません。更新と夜の見張りを続けられる人がいる、大きな病院に向きます。' }], risk: 'クラウドの地域と、データを置く国を、契約で確かめます。委託先のさらに先の会社も一覧にします。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS', '院内に残す', [['医療機器と、機器の関所', 'mp-own'], ['病棟の参照の画面と、紙の様式', 'mp-own'], ['直近の画像と、保守の中継', 'mp-img']], [
        { id: 'dx', at: 'line', t: 'AWS Direct Connect', ic: 'aws:AWS-Direct-Connect', s: '予備の回線も', item: 'mp-line' }, { id: 'img', at: [0, 0], t: 'HealthImaging', ic: 'aws:AWS-HealthImaging', s: '長く残す画像', item: 'mp-img' }, { id: 'bk', at: [1, 0], t: 'AWS Backup', ic: 'aws:AWS-Backup', s: '消せない写し', item: 'mp-bk' }, { id: 'kms', at: [2, 0], t: 'AWS KMS', ic: 'aws:AWS-Key-Management-Service', s: '写しと別の鍵', item: 'mp-key' }, { id: 'gd', at: [0, 1], t: 'Amazon GuardDuty', ic: 'aws:Amazon-GuardDuty', s: '異常の検知', item: 'mp-mon' }, { id: 'ct', at: [1, 1], t: 'AWS CloudTrail', ic: 'aws:AWS-CloudTrail', s: '操作の記録', item: 'mp-mon' }
      ], W('TLS', '画像とカルテの写し', 'biz', '両側を確かめ、送る前に暗号化する', '毎日', '専用線でも、中身は別に守ります。'), icoAws) },
      { t: 'Azure', figure: place('Azure', '院内に残す', [['医療機器と、機器の関所', 'mp-own'], ['病棟の参照の画面と、紙の様式', 'mp-own'], ['直近の画像と、保守の中継', 'mp-img']], [
        { id: 'dx', at: 'line', t: 'ExpressRoute', ic: 'az:ExpressRoute-Circuits', s: '予備の回線も', item: 'mp-line' }, { id: 'img', at: [0, 0], t: 'Blob Storage', ic: 'az:Storage-Accounts', s: '長く残す画像', item: 'mp-img' }, { id: 'bk', at: [1, 0], t: 'Azure Backup', ic: 'az:Backup-Vault', s: '消せない写し', item: 'mp-bk' }, { id: 'kms', at: [2, 0], t: 'Key Vault', ic: 'az:Key-Vaults', s: '写しと別の鍵', item: 'mp-key' }, { id: 'iot', at: [0, 1], t: 'Defender for IoT', ic: 'az:Microsoft-Defender-for-IoT', s: '機器の見張り', item: 'mp-mon' }, { id: 'sen', at: [1, 1], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '横断の検知', item: 'mp-mon' }
      ], W('TLS', '画像とカルテの写し', 'biz', '両側を確かめ、送る前に暗号化する', '毎日', '専用線でも、中身は別に守ります。'), icoAz) }
    ] },
    items: {
      'mp-own': I(1, '院内に残すのは、患者につながる物', '回線が切れても、今日を続ける', '医療機器、関所、参照の画面は院内に置きます。', '患者につながる機器の動きを、院外の回線に頼らせないためです。', own('本教材の設計です。カルテ本体をクラウドで使う場合も、この3つは残します。'), '院内の設備の更新が、後回しになりがちです。数を減らした分、更新の日を決めます。', [['参照の画面もクラウドに置く', '作るのは簡単です。回線が切れた日には見られないので、代わりにはなりません。']]),
      'mp-line': I(2, '回線は、種類を変えて2本', '1本は、携帯の網でもよい', '専用線と、別の種類の回線を持ちます。普段は両方を見張ります。', '工事の事故で、同じ道を通る2本が一緒に切れることがあります。', [S('CP-8(2) Single Points of Failure', '同じ1点の故障を共有しにくい、予備の通信を得るよう求めています。', '種類を変えることで、道の違いを確かにしました。'), B('med-sys', '13の項（PDF 37〜38ページ）', '網の安全管理を扱い、境界での対策を信じすぎた例にも触れています。', 'info', '回線を閉じるだけでは、守りとして足りないと読みました。')], '予備の回線は遅く、画像は送れません。何を先に通すかを決めます。', [['1本にして、復旧の契約を強くする', '費用は下がります。参照の画面が整っている小さな施設なら選べます。']]),
      'mp-img': I(3, '画像は、新しい物を院内に、古い物を院外に', '見る速さと、置く費用で分ける', '直近の画像は院内に置き、古い画像はクラウドに移します。', '診察で開くのは、多くが直近の画像です。古い画像は、少し待てば足ります。', [B('aws-img', '概要', '医用画像を保管し、分析し、分け合うためのサービスだと説明しています。', 'info', '使える地域と、国内の要件を確かめてから選びます。'), B('az-dicom', '概要', '医用画像を保管し、管理し、やり取りするサービスだと説明しています。', 'info', '図では、広く使える保管の箱を描きました。画像専用のサービスも選べます。')], '院外へ移すと、戻すのに時間がかかります。手術の前日に、古い画像を先に戻します。', [['全部の画像を、クラウドだけに置く', '院内の設備が減ります。回線が切れた日に、直近の画像も見られません。']]),
      'mp-bk': I(4, '写しは、院内の管理者が消せない設定で', '契約者でも、期間の前は消せない', '写しの保管庫を、期間が過ぎるまで変えられない設定にし、別の管理者に持たせます。', '院内の管理者の権限を奪った攻撃者が、クラウドの写しまで消すことを防ぎます。', [B('aws-vault', '「Compliance mode」の説明', '猶予の期間が過ぎると、利用者も AWS も、写しがある間は設定を変えられないと説明しています。', 'info', '猶予の期間のうちに、試験を終えます。'), B('az-vault', '概要', '変更できない設定を固定し、元に戻せなくできると説明しています。', 'info', '固定する前に、保管の期間を法務と決めます。')], '固定すると、費用も止められません。期間は、入られてから気づくまでの長さを基に決めます。', [['媒体に写して、棚に置く', '確実に切り離せます。画像の量が多いと続きません。カルテだけなら、今も良い方法です。']]),
      'mp-key': I(5, '写しの鍵は、写しと別の人が持つ', '鍵を消す操作も、見張る', '鍵の管理者と、写しの管理者を分けます。鍵の削除には、待ち時間と知らせを付けます。', '写しを消せなくても、鍵を消されれば読めなくなります。', [S('SC-12 Cryptographic Key Establishment and Management', '鍵を、決めた要件で管理するよう求めています。', '削除の待ち時間を、要件に入れました。')], '鍵の担当が1人だと、退職で開けられなくなります。二人で持ちます。', [['クラウドの会社の標準の鍵を使う', '管理が要りません。写しの中身を、クラウドの会社にも読ませたくない場合は、自分で持ちます。']]),
      'mp-mon': I(6, '見張りは、院外に送る', '夜の人手と一緒に考える', '機器の通信の写しと、端末・クラウドの記録を院外の仕組みに集めます。', '院内の記録は、攻撃で消えます。外の会社に夜の見張りを頼むときも、同じ記録を使えます。', [B('az-iot', '概要', '機器に道具を入れずに、網の通信から見張る仕組みを説明しています。', 'info', '医療機器のように、道具を入れられない物に向きます。'), B('aws-trail', '概要', '組織の全部のアカウントの操作を記録する仕組みを説明しています。', 'info', '写しを消そうとした操作も、ここに残ります。')], '通信の写しにも、患者の情報が含まれます。送る項目を、相手と時刻と量に絞ります。')
    }
  });

  ARCH.sheet({
    id: 'medical-review', page: 'industries', industry: 'medical', no: 'I-53-4', title: '立入検査の前に、現場で確かめる', short: '設計の点検',
    lead: '国の点検表の「はい」が、本当に動くかを見る問いです。{{mr-line|保守の回線の数}}が答えられなければ、そこから始めます。',
    overview: { title: '「はい」の根拠を、見せてもらう', decide: '点検表の項目を、現場で見せてもらう形に直します。', why: ['点検表は、書類で「はい」と答えられます。病棟に行って画面を開いてもらうと、動かない物が見つかります。'], basis: [B('med-chk', '1〜2ページ（PDF 1〜2ページ）', '病院と事業者が確かめる項目を、「はい・いいえ」で示しています。', 'should', '項目は国の表のとおりです。見せてもらう形にしたのは、本教材の設計です。')], risk: '現場に行く人が、診療の邪魔をしないことが前提です。病棟の都合に合わせます。' },
    figure: { type: 'matrix', cols: ['見る所', '見せてもらう物', '合格の形', 'よくある誤り'], rows: [
      { item: 'mr-line', ic: 'plug_connected', cells: ['外部接続', '保守の回線の一覧と、配線の口', '一覧と口の数が同じ', '機器の会社の回線が一覧にない'] },
      { item: 'mr-id', ic: 'person_key', cells: ['認証と特権', '病棟の端末で、別の人に切り替える', '個人の名前で、数秒で入れる', '共用の名前で、1日中入ったまま'] },
      { item: 'mr-dev', ic: 'stethoscope', cells: ['医療機器', '更新が終わった機器の置き場所', '関所の内側にあり、替える年も決まる', '事務の端末と、同じ網にある'] },
      { item: 'mr-back', ic: 'arrow_undo', cells: ['復旧', '最後に写しから戻した日の記録', '戻した時間と、担当の名前がある', '写しの成功の通知だけを見ている'] },
      { item: 'mr-paper', ic: 'tablet', cells: ['止まった日', '病棟で、参照の画面を開いてもらう', '夜勤の人が1人で開ける', '保管の場所を、だれも知らない'] },
      { item: 'mr-night', ic: 'clock_alarm', cells: ['監視', '夜の知らせの、電話の相手', '10分以内に人が出る', '朝まで、だれも見ない'] },
      { item: 'mr-rule', ic: 'gavel', cells: ['規格と制度', '点検表と、責任の分かれ目の表', '空白の欄がない', '委託先がやっていると思っている'] }
    ] },
    items: {
      'mr-line': I(1, '回線は、口の数で数える', '書類より、配線の部屋が正しい', '一覧の数と、実際の口や装置の数を比べます。', '機器を買ったときに、会社が引いた回線は、IT の担当に伝わらないことがあります。', [B('med-chk', '1ページ（PDF 1ページ）', '遠隔の保守をしている機器の有無を、確かめる項目に入れています。', 'should', '有無だけでなく、数で確かめます。')], '携帯の網を使う保守の装置は、配線を見ても分かりません。会社に文書で聞きます。', [['会社に一覧を出してもらう', '早く集まります。出さない会社があるので、口の数でも確かめます。']]),
      'mr-id': I(2, '目の前で、切り替えてもらう', '手順書ではなく、手の動き', '病棟の端末で、次の人に替わる操作を見せてもらいます。', '時間がかかる方式は、守られません。数秒で済むかを見れば、使い回しがあるかも分かります。', [B('med-sys', '14の遵守事項⑤（PDF 41ページ）', '二要素認証の採用の時期を示しています。', 'must', '期限の前に、使える方式かを現場で確かめます。')], '見られているときは、正しく行います。記録で、共用の名前の使用を確かめます。'),
      'mr-dev': I(3, '更新が終わった機器の場所を聞く', '台数ではなく、置き場所', '更新が終わった機器を一覧にし、どの区画にあるかを図に書きます。', '残っていること自体は責めません。囲われているかを見ます。', [B('med-sys', '8.2（PDF 24ページ）', '基本ソフトなどの弱点と、サポートの終わった機器の問題を扱っています。', 'info', '囲うか、替えるかの判断を、機器ごとに残します。'), B('imdrf-n70', '7.2.2（PDF 23〜24ページ）', '機器の一覧に、今の段階、支援の終わる見込みの日、部品の一覧、弱点と更新の状態、網の図、保守の予定を入れると役に立つとしています。', 'may', '医療機関に向けた、弱い言い方の勧めです。本教材では、この6つを必ず入れる欄にしました。'), B('imdrf-n70', '9.2.2（PDF 32ページ）', '医療機関が、支援の終わった後も使うなら、経営者の支持を得た取り組みにし、対策を強め、使い続ける判断を定期に見直すことを勧めています。', 'should', '替える年と、使い続けると決めた人の名前を、一覧に書きます。'), B('imdrf-n60', '6.6.1（PDF 35〜36ページ）', 'サポートが終わる日を過ぎた機器は、いまの脅威から守り切れないものとみなし、使うのをやめるべきだとします。代わりの対策が働いている機器は、そうみなさないとも述べています。', 'should', '囲った機器は、対策が働いていることを毎年確かめます。確かめられなくなったら、替えます。')], '囲いを信じて、替える計画がなくなります。替える年を、一覧に必ず書きます。', [['全部を新しくする', '理想です。費用の計画に数年かかるので、囲うことを先に行います。']]),
      'mr-back': I(4, '戻した日を聞く', '写しがあることと、戻せることは違う', '最後に戻した日、かかった時間、担当を記録から見せてもらいます。', '写しの成功の知らせは、戻せることを示しません。', [B('med-sys', '11の遵守事項①（6）（PDF 30ページ）', '写しから戻す手順を整えることを求めています。', 'must', '手順があることを、実際に戻した記録で確かめます。')], '一部だけの試験では、全部の時間が分かりません。画像の量から、計算でも出します。'),
      'mr-paper': I(5, '夜勤の人に、開いてもらう', '作った人ではなく、使う人で試す', '説明なしで、参照の画面を開き、1人の薬を読んでもらいます。', '止まるのは、夜や休日が多いと考えます。作った人がいない時間に、使えるかを見ます。', [S('CP-4 Contingency Plan Testing', '備えの計画を、試すよう求めています。', '試す人を、夜勤の人にしました。')], '人の入れ替わりで、また分からなくなります。端末の横に、1枚の手順を貼ります。', [['研修の動画を見せる', '多くの人に届きます。開けるようになったかは、試すまで分かりません。']]),
      'mr-night': I(6, '夜に、電話をかけてみる', '道具より、出る人', '夜に試しの知らせを出し、人が出るまでの時間を測ります。', '見張りの契約があっても、病院の側に出る人がいなければ、切る判断ができません。', [S('IR-4 Incident Handling', '対応の力を、準備から復旧まで整えるよう求めています。', '電話に出ることを、最初の準備にしました。')], '当番の負担が増えます。切ってよい範囲を外の会社に任せ、電話の回数を減らします。'),
      'mr-econ': I(0, '設備を入れる前の届出が、医療にも加わる', '対象に指定されるかを、早めに確かめる', '大きな設備の入れ替えと、保守の委託の計画に、届出と審査の期間を入れられるようにしておきます。', '指定された後で計画を変えると、契約と工事の日がずれます。対象にならない病院でも、委託先と部品の一覧は役に立ちます。', B('econsec-r', 'PDF 3ページ', '重要な設備の導入などの前に届け出る制度に、医療の分野を加える改正法が2026年6月17日に公布され、1年6か月以内の政令で定める日から施行されるとしています。', 'info', '公布は済んでいますが、施行の日と、指定される医療機関は確認できていません。今日の時点で全部の病院に当たる義務ではありません。'), '対象の範囲が決まるまでは、準備の量を決めにくいです。一覧作りまでにとどめ、書類の準備は指定を待ちます。'),
      'mr-rule': I(7, '空白の欄を探す', '制度の書類を、設計の図と並べる', '点検表と、責任の分かれ目の表を並べ、だれの名前もない欄を探します。', '「両方がやる」と書かれた欄は、だれもやらない欄です。1つの名前にします。', [B('med-kei', '1の遵守事項（PDF 5ページ）', '事業者にも法令を守らせること、責任を果たす体制を整えることを求めています。', 'must', '分かれ目の表を、体制の証拠にします。'), L('l-medical-r', 'Mp-Ch_2-At_14', '第14条第2項', 'サイバーセキュリティの確保に必要な措置を、管理者に求めています。', '責任を持つのは、委託先ではなく管理者です。'), B('imdrf-n60', '6.4.2（PDF 29ページ）', '責任の分け方の合意書を、医療の網で機器を管理する責任を、関係者の全員が分かるための方法の1つに挙げています。', 'info', '病院と作る会社の分かれ目の表を、この合意書の形で残します。'), B('imdrf-n60', '4.3 Shared Responsibility（PDF 10ページ）', '製造者・医療機関・利用者・規制当局・弱点を見つけた人は、それぞれの責任を理解し、協力しなければならないとします。', 'must', '指針の中の強い言葉で、法令の義務ではありません。分担しても、法令で管理者に求められることは減りません。')], '委託先のさらに先の会社が、表に出ないことがあります。一次の委託先に、名前を書いてもらいます。')
    },
    body: [{ h: '当てはまる規格と制度' }, { table: { caption: '日本の病院を想定しました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '設計で見る所'], rows: [['医療法施行規則 第14条', '病院・診療所などの管理者', '診療を続けるための措置'], ['安全管理ガイドライン 第7.0版', '医療情報システムを使う機関', '保守の記録、区画、写し、二要素認証の期限'], ['サイバーセキュリティ対策チェックリスト', '医療機関と、システムの事業者', '立入検査で確かめる項目'], ['経済安全保障推進法の基幹インフラ制度', '今後、国が指定する医療の事業者（施行の日は未確認）', '{{mr-econ|設備の導入と委託の前の届出}}'], ['個人情報の保護に関する法律', '個人情報を扱う事業者', '件数によらない報告と、本人への知らせ'], ['IMDRF N60・N70', '医療機器を作る会社と、使う医療機関', '国際的な推奨。支援の終わる日、部品の一覧、代わりの対策'], ['DICOM PS3.15', '画像をやり取りする製品', 'TLS の使い方の型']] } }]
  });

  /* ============ ⑩ 行政・公共 ============ */
  industry({
    id: 'government', no: 'I-54', name: '行政・公共',
    sum: '住民の情報を離し、窓口は止めない',
    title: '行政・公共：住民の情報を離し、窓口は止めない',
    lead: '市役所と町役場を例にします。住民の情報は{{core|切り離した区画}}に置き、外から来る物は{{clean|無害化の関所}}で中身を作り直します。住民は選べない相手なので、{{counter|窓口の備え}}で証明書の発行を続けます。',
    axes: {
      avail: X(2, '窓口が1日止まると、引っ越しや手当の申請に響きます。多くは紙で受けて、後で処理できます。119番など、命に関わる仕組みは別に「最優先」とします。'),
      integ: X(3, '住民の記録と税の額は、ほかの手続きの元になります。1つ間違うと、手当も選挙も学校も間違います。', L('l-local', 'Mp-Pa_2-Ch_11-At_244_6', '第244条の6', '地方公共団体に、サイバーセキュリティを確保するための方針を定め、公表することを求めています。', '方針の中で、記録の正しさを守る順番の上に置きました。')),
      conf: X(3, '住民は、役所に情報を渡すかどうかを選べません。渡した情報が漏れても、別の役所には移れません。だから、民間の会社より重く見ます。', L('l-mynumber', 'Mp-Ch_2-At_12', '第12条', '個人番号を扱う者に、漏えいなどを防ぎ、適切に管理するための措置を求めています。', '番号を扱う端末を、別の区画に置く理由です。')),
      safety: X(1, '一般の事務では、人の体への影響は小さくなります。水道と消防は、工場と通信の設計を借ります。'),
      rt: X(1, '証明書の発行は、数秒待てます。災害の放送だけは、別に考えます。'),
      b2b: X(2, '国、ほかの自治体、委託先とつながります。相手の多くは、決められた網の中にいます。'),
      reg: X(3, '国の指針に沿って方針を作り、議会と住民に説明します。守っていることを見せる書類が、設計の一部になります。', [B('gov-guide', '11ページ（PDF 11ページ）', '機密性だけでなく、可用性と完全性も考えた、システム全体の強さを高めることを求めています。', 'should', '方針の目次に、可用性と完全性の守りも並べました。'), B('gov-body', '第1編 第1章（PDF 10・13ページ）', '各団体が方針を作り、見直すときの参考だとしています。方針を作ることと、それに基づく措置をとることは、地方自治法の義務だと説明しています。', 'info', '方針を作ることは義務、この文書の例文は参考、と分けて読みました。'), B('gov-kihan', '第2条', '対象とする組織を、国の行政機関・独立行政法人・指定法人と定めています。', 'info', '市区町村は対象に入っていません。国の機関の設計では、この規範と統一基準が出発点になります。', { u: 'https://www.cyber.go.jp/pdf/policy/general/kihanr7.pdf' })]),
      ot: X(1, '水道と下水、ごみの処理は制御の機器です。役所の事務の網とは、必ず別の区画にします。'),
      remote: X(1, '支所と出張所はありますが、人が行ける範囲です。'),
      pii: X(3, '全部の住民の、住所・家族・収入・福祉の情報を持ちます。量と深さの両方で最大です。')
    },
    add: [
      { ic: 'document_search', p: ['p-cdr'], from: 'cloud', if: W('HTTPS', '中身を作り直したファイル', 'biz', '取り込みの申請と、作り直しの記録', '取り込みのたび', '危ない部分を探すのではなく、作り直した物だけを通すためです。'),
        key: 'clean', t: '無害化の関所', s: '作り直して渡す', title: '外のファイルは、作り直してから中へ入れる', sum: '見る・読む・取り込むで、方法を変える',
        decide: '外の Web は画面だけを見せ、メールは文字だけを渡し、ファイルは作り直して取り込みます。',
        why: ['役所には、だれからでもファイルが届きます。受け取りを断れないので、「届いた物をそのまま開かない」仕組みにします。'],
        basis: [B('gov-guide', '13〜14ページ（PDF 13〜14ページ）', 'メールの文字化、画面の転送、ファイルの無害化の3つの方式を示しています。', 'should', '3つを、使う場面で選び分ける形に整理しました。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 145ページ）', '無害化をしても、不正なプログラムを完全に取り除ける保証はないため、中の区画でも修正の適用などの対策を行うとしています。', 'need', '関所を通った後の端末にも、修正と見張りを残します。')],
        risk: '作り直すと、表の計算やマクロが消えます。消えて困る相手には、申請の画面で直接入力してもらいます。' },
      { ic: 'people_community', p: ['p-bizdb', 'e-high'], from: 'onprem', kind: 'data', if: W('HTTPS', '手続きに要る項目だけ', 'biz', '相手と方式を限った通信。多要素認証', '手続きのたび', 'ほかの区画との通信を、原則なくした上で、例外だけを数えられる形にします。'),
        key: 'core', t: '住民情報の区画', s: '通信は例外だけ', title: '住民の情報は、専用の端末と区画に閉じる', sum: '決めた相手だけと話す',
        decide: '個人番号を使う事務は、別の区画と専用の端末で行います。ほかの区画とは通信させず、国の仕組みなど、決めた相手とだけつなぎます。',
        why: ['職員の端末は、毎日外からのメールを受けます。同じ端末で住民の記録を開けば、メール1通が全部の住民の情報に届きます。'],
        basis: [B('gov-guide', '12ページ（PDF 12ページ）', 'ほかの領域と通信できないようにし、例外は経路とアプリの方式の両方で限ること、多要素認証と、媒体での持ち出しの禁止を示しています。', 'should', '例外の一覧を、設計書の1枚目に置くようにしました。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 138〜139ページ）', '住民の情報の流出を防ぐため、信頼できる相手へ画面だけを転送する場合を除き、ほかの領域との通信をできないようにするとしています。外との通信は、経路と通信の決まりの両方で限り、相手も信頼できる特定の先に絞るとしています。', 'need', '「決めた相手」の一覧に載せてよいのは、この条件に合う先だけにしました。')],
        risk: '例外は、毎年増えます。増えた数を、年に1回、経営にあたる会議へ報告します。' },
      { ic: 'clipboard_task', p: ['p-file', 'p-login'], from: 'cloud', if: W('OIDC', '住民の本人確認の結果', 'id', '公的な本人確認の仕組み', '申請のたび', '住民のパスワードを、役所が持たずに済みます。'),
        key: 'apply', t: '申請の入口', s: '受け箱で渡す', title: 'ネットの申請は、受け箱を挟んで受ける', sum: '外の画面から、記録へ直接書かせない',
        decide: '申請は外の画面で受け、受け箱に置きます。住民情報の区画が、決めた時間に取りに行きます。',
        why: ['外に面した画面が破られても、住民の記録に書き込めないようにします。取りに行く向きにすれば、外からの接続を1つも許さずに済みます。'],
        basis: [S('AC-4 Information Flow Enforcement', '承認した方針に沿って、情報の流れを制御するよう求めています。', '「中から取りに行く」を、流れの向きの規則にしました。'), own('受け箱を挟む構成は、本教材の設計です。')],
        risk: '受け箱に、住民の情報がたまります。取り込んだら消し、残っている数を見張ります。' },
      { ic: 'building_government', p: ['p-siem', 'p-waf'], from: 'cloud', kind: 'mgmt', if: W('syslog', '通信と端末の記録', 'log', 'TLS と証明書', '常時', '小さな自治体が、1つずつ夜の見張りを持つのは難しいためです。'),
        key: 'shared', t: '共同の見張り', s: '都道府県ごと', title: '外との出入口と見張りを、共同で持つ', sum: '専門の人を分け合う',
        decide: 'インターネットとの出入口は、都道府県と市区町村で共同の仕組みにまとめ、そこで検知と監視をします。',
        why: ['職員が数十人の役場に、夜も見る専門の人は置けません。分け合うと、同じ攻撃をほかの町でも止められます。'],
        basis: [B('gov-guide', '15ページ（PDF 15ページ）', '都道府県と市区町村の通信を集める仕組みに参加し、関係する機関と連携して対策を進めることを示しています。', 'should', '出入口だけでなく、端末の知らせも受ける相手と決めました。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 155ページ）', '共同の仕組みに、専門の人が24時間365日、集中して監視と分析をする拠点を置き、早く見つけるとしています。', 'need', '夜の見張りを、町ごとに持たない理由にしました。')],
        risk: '共同の仕組みが止まると、全部の町が外に出られません。電話と窓口で続ける手順を残します。' },
      { ic: 'print', p: ['p-altsite', 'p-local'], from: 'onprem', if: W('HTTPS', '証明書に要る、最低限の写し', 'biz', '読むだけ。支所の端末と職員の認証', '夜ごと', '本体が止まっても、窓口で確かめられるようにします。'),
        key: 'counter', keep: true, t: '窓口の備え', s: '読むだけの写し', title: '窓口は、写しと紙で続ける', sum: '証明書と、急ぎの手当を先に',
        decide: '証明書の発行と、急ぎの給付に要る項目だけを、読むだけの写しとして庁舎の中に持ちます。',
        why: ['災害の日は、回線も庁舎も止まります。その日に、住民は「自分がここに住んでいる証明」を求めます。'],
        basis: [S('CP-2(8) Identify Critical Assets', '重要な業務を支える資産を、見極めるよう求めています。', '全部ではなく、窓口で今日要る項目を選びました。'), own('写しに入れる項目は、本教材の例です。')],
        risk: '写しは前の日の内容です。発行した証明書に、いつの時点かを書きます。' }
    ],
    change: [
      { key: 'c-dept', at: 'u-dept', title: '2〜3年で替わる人に合わせる', sum: '人の異動を、前提に置く', decide: '権限は、名前ではなく係に付けます。異動の日に、前の係の権限が自動で外れるようにします。',
        why: ['役所では、毎年春に多くの人が入れ替わります。手で権限を直すと、外し忘れが積み上がります。'], basis: [S('PS-4 Personnel Termination', '仕事を離れる人のアクセスを、決めた時間のうちに止めるよう求めています。', '離職だけでなく、係の異動にも同じ考え方を当てました。'), B('gov-body', '第3編「アクセス制御」の解説（PDF 225ページ）', '人事異動などで仕事が変わるのに合わせて権限を付け、適切に付いているかを定期に確かめる必要があるとしています。', 'need', '確かめる前に外れるよう、係に権限を付けました。'), B('gov-kijun', '7.1.3(1)(c)（PDF 71〜72ページ、印刷 67〜68ページ）', '不要な権限が付いていないかを、定期に確かめるよう求めています。', 'must', '国の機関では守る項目です。市区町村の設計でも、春の点検に使います。')], risk: '引き継ぎの間、前の係の情報が要ります。期限つきの延長を、上司が申請します。' },
      { key: 'c-cloud', at: 'saas', title: 'クラウドは、登録の一覧から選ぶ', sum: '一覧にあることと、使ってよいことは別', decide: '国の評価の制度に登録されたサービスから選び、さらに自分の使い方で足りるかを確かめます。',
        why: ['1つずつ調べる手間は、小さな町には重すぎます。評価の済んだ一覧から始めれば、残りの時間を設定の確認に使えます。'], basis: [B('gov-guide', '17ページ（PDF 17ページ）', '特定のクラウドへ直接つなぐ形を示し、対象を、評価の制度に登録されたサービスとしています。', 'should', '直接つなぐ相手に限らず、選ぶときの出発点にしました。'), B('gov-kijun', '4.2.1(2)(c)（PDF 36ページ、印刷 32ページ）', '漏れると困る情報を扱うクラウドは、原則として ISMAP などの一覧から選ぶよう求めています。', 'must', '国の機関では守る項目です。市区町村にはかからないので、同じ選び方を参考にしました。'), B('gov-taisaku', '4.2.1(2)-3 と解説（第3部以降の PDF 70・72ページ、印刷 176・178ページ）', '一覧の詳しい情報を使い、自分の要件を満たすかを確かめるとしています。詳しい情報には、対象の外とした管理策が含まれることがあるとしています。', 'should', '「一覧にあることと、使ってよいことは別」と考えた理由です。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 146ページ）', '一覧にあるクラウドを土台に作られただけのサービスを、登録されたサービスとして扱ってはならないとしています。', 'need', '業者の「登録された基盤の上にあります」という説明では足りない、と読みました。'), B('ismap-review', '管理基準の見直しの説明（資料の6ページ）', '2025年12月に管理基準の改定の案を公表し、2027年3月を目処に改定する予定だとしています。細かな管理策は、1,163項目から322項目に減らす案です。', 'info', '改定の後は、登録の詳しい情報で見る番号が変わると考えます。自分の要件の表は、番号ではなく、守りたいことで書いておきます。'), ismapOpen], risk: '登録は、そのサービスの全部の機能に及ぶとは限りません。使う機能が範囲に入るかを確かめます。' },
      { key: 'c-log', at: 'mgmt-id', title: '「見た」記録を、住民に答えられる形で残す', sum: 'のぞき見を、数えて減らす', decide: '住民の記録は、だれが、どの手続きのために見たかを残し、係の仕事と合わない閲覧を毎月確かめます。',
        why: ['身近な人の記録を見る不正は、正しい権限で起きます。技術で止めにくいので、見つかると分かる状態を作ります。'], basis: [S('AU-6 Audit Record Review, Analysis, and Reporting', '記録を定期に見て調べ、見つけたことを報告するよう求めています。', '見る頻度を、毎月と決めました。'), B('gov-kijun', '6.2.5(1)(b)・(c)（PDF 60ページ、印刷 56ページ）', 'データベースのデータを見た利用者を特定できるようにし、権限のある利用者の不正な操作も検知できるようにするよう求めています。', 'must', '正しい権限で起きるのぞき見を、名指しで扱う条文です。国の機関では守る項目で、市区町村では参考にしました。')], risk: '確かめる人も、同じ役所の人です。年に1回は、外の人に見てもらいます。' }
    ],
    keep: [
      { key: 'k-win', at: ['counter', 'core'], title: '外とつながらなくても、窓口は開く', sum: '外の画面が止まっても、来た人に対応する', decide: 'インターネットと共同の見張りが止まっても、庁舎の中の仕組みだけで、証明書と届け出を受けられるようにします。',
        why: ['外の攻撃を受けたとき、出入口を閉じる判断を早くできます。閉じても窓口が開いていれば、住民への影響は小さく済みます。'], basis: [S('CP-10 System Recovery and Reconstitution', '決めた時間のうちに、分かっている状態へ戻せるようにするよう求めています。', '戻るまでの間も、窓口を開けておく条件を足しました。'), B('gov-kijun', '6.4.1(3)(d)（PDF 63ページ、印刷 59ページ）', '安全を保つのが難しくなったシステムがあるときは、回線を分け合うほかのシステムを守るため、独立した閉じた回線へ構成を変えるよう求めています。', 'must', '国の機関では守る項目です。「切り離しても窓口が開く」を、先に作っておく理由にしました。')], risk: '国の仕組みにつながらないと、できない手続きがあります。受け付けだけして、後で処理する一覧を作ります。' }
    ],
    note: '市区町村の事務を例にしました。国の行政機関・独立行政法人・指定法人には、政府機関等の統一基準がかかります。市区町村には直接かからないので、この図面では参考として引いています。国の機関の設計に使うときは、統一基準の根拠を、守る項目として読んでください。',
    overview: { title: '「網を分ける」を目的にしない', decide: '3つに分けた網を出発点にし、情報の重さと、端末の守りに応じて、分け方を選び直します。',
      why: ['分けることで、外からの攻撃は大きく減りました。代わりに、Web の会議や共同の編集ができず、個人の端末を使うような抜け道が生まれます。', '国の見直しも、入られた後に耐える力を重く見る向きです。分ける線を減らすなら、減らした分だけ、端末と情報ごとの守りを足します。'],
      basis: [B('gov-next', '3〜5ページ（PDF 3〜5ページ）', '境界が破られた場合にも耐える力を高める、という見直しの方針を示しています。', 'info', '検討中の資料です。決まった要求として扱わず、向きを読む材料にしました。'), B('gov-guide', '16〜17ページ（PDF 16〜17ページ）', '分け方の複数の型と、それぞれに要る条件を示しています。', 'should', '線を減らすほど条件が増える、という関係を設計の軸にしました。'), B('gov-kijun', '7.3.1 目的・趣旨（PDF 78ページ、印刷 74ページ）', '境界で守る形だけでは十分な対策が難しくなりつつあり、中に入られた後の横への広がりへの対策が足りない可能性があると説明しています。', 'info', '国の機関に向けた説明です。分けた網の中も守る、という向きが同じだと読みました。')],
      alts: [{ opt: '3つの網の分離を、そのまま続ける', why: '実績があり、職員も慣れています。人が少なく、端末の見張りを頼めない間は、この形が安全です。' }], risk: '国の指針は毎年のように変わります。更新の契約の時期と合わせて、年に1回読み直します。' },
    body: [...impact('業務', [
      ['証明書と窓口', '手続きが期限に間に合わない。{{counter|紙で続ける}}', '住所を隠している人が危険になる', '別人への証明書が出る'],
      ['税と給付', '生活のお金が届かない', '収入と家族の事情が漏れる', '払う先や額が変わる'],
      ['ネットの申請', '窓口に人が集まる', '申請の中身が漏れる', '偽の申請が通る。{{apply|受け箱}}で確かめる'],
      ['庁内の文書', '数日は待てる', '決まる前の計画が漏れる', '決定の記録を疑われる']
    ]), { h: '攻撃は、どの道から来るか' }, { ol: ['メールや Web から職員の端末へ。{{clean|無害化の関所}}と、端末の見張りで止めます。', '委託先の設備から業務の仕組みへ。{{shared|出入口をまとめ}}、作業の間だけ開けます。', '申請の画面から記録へ。{{apply|受け箱}}の先に、外からの線を引きません。', '中の人の、のぞき見。正しい権限で行われるので、{{c-log|見た記録}}でしか分かりません。'] }, { h: '町の規模が小さいとき' }, { p: '自分で全部を持とうとせず、{{shared|共同の見張り}}と、標準の仕組みに寄せます。残った人の時間は、{{c-log|閲覧の確認}}と{{counter|窓口の訓練}}に使います。この2つは、外に頼めないからです。' }]
  });

  /* 3つの分け方を、同じ場所の部品で見比べる */
  const govModel = (terminal, sys, extra, edges, ifs) => ({ w: 860, h: 372,
    zones: [{ id: 'my', x: 8, y: 8, w: 200, h: 356, t: '住民情報の区画', ic: 'lock_closed', tone: 'central' }, { id: 'lg', x: 250, y: 8, w: 250, h: 356, t: '庁内の業務の区画', ic: 'building_government' }, { id: 'net', x: 542, y: 8, w: 310, h: 356, t: 'インターネットの区画', ic: 'globe', tone: 'dash' }],
    nodes: [
      { id: 'mt', x: 48, y: 52, w: 124, h: 84, t: '専用の端末', ic: 'desktop', p: ['staff'], s: '多要素で入る', item: 'gm-core' },
      { id: 'md', x: 48, y: 236, w: 124, h: 84, t: '住民の記録', ic: 'database', p: ['p-bizdb'], item: 'gm-core' },
      { id: 'term', w: 116, h: 84, t: '職員の端末', ic: 'laptop_person', p: ['staff'], item: 'gm-term', ...terminal },
      { id: 'sys', w: 116, h: 84, t: '庁内の業務', ic: 'briefcase', p: ['p-bizapp'], s: '文書・財務など', item: 'gm-sys', ...sys },
      { id: 'web', x: 724, y: 52, w: 116, h: 84, t: '外の Web と\nメール', ic: 'globe', p: ['ext', 'p-mailin'], item: 'gm-term' }, ...extra],
    edges: [{ from: 'mt', to: 'md', if: 'my' }, ...edges],
    ifs: { my: W('HTTPS', '住民の記録', 'biz', '係の権限と多要素認証', '窓口のたび', '専用の端末からだけ開けるようにします。'), ...ifs } });

  ARCH.sheet({
    id: 'government-models', page: 'industries', industry: 'government', no: 'I-54-1', title: '職員の端末を、どこに置くかで決まる', short: '3つの分け方',
    lead: '部品の位置を変えずに、3つの分け方を見比べます。{{gm-term|職員の端末}}が右へ移るほど便利になり、{{gm-cond|足す守り}}も増えます。',
    overview: { title: '便利さと一緒に、条件も増やす', decide: '左から順に、条件を満たしたら次へ進みます。条件を満たす前に、線だけを外しません。',
      why: ['「隣の町が移したから」で決めると、見張る人がいないまま端末が外へ出ます。', '先に条件の表を作り、だれが満たすかの名前を書けたら進みます。書けなければ、今の形が正解です。'], basis: [B('gov-guide', '16〜17ページ（PDF 16〜17ページ）', 'α′・β・β′の各モデルと、必要な対策を示しています。', 'should', '名前は資料のとおりです。進み方の順番は、本教材の設計です。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 148・157ページ）', 'α′・β・β′の形では、始める前に外部の確認を受け、その後も定期に外部の監査を受けて、報告書を地方公共団体情報システム機構へ出すとしています。β・β′は、2つの区画を完全に分ける場合を除くとしています。', 'need', '条件の表に、外部の確認の日と費用の行を入れます。')], risk: 'どの形でも、住民情報の区画は離したままです。ここを一緒に見直すと、確かめることが多すぎて失敗します。' },
    figure: { type: 'views', views: [
      { t: '庁内（α）', figure: govModel({ x: 258, y: 52 }, { x: 258, y: 236 }, [{ id: 'cl', x: 376, y: 140, w: 116, h: 84, t: '無害化の関所', ic: 'document_search', p: ['p-cdr'], tone: 'add', item: 'gm-clean' }, { id: 'vdi', x: 560, y: 140, w: 116, h: 84, t: '使い捨ての画面', ic: 'desktop', p: ['vdi'], item: 'gm-term' }], [{ from: 'term', to: 'sys', if: 'use' }, { from: 'vdi', to: 'cl', lab: 'HTTPS', if: 'cdr' }, { from: 'cl', to: 'term', fs: 't', ts: 'r', if: 'cdr' }, { from: 'vdi', to: 'web', fs: 't', ts: 'l', if: 'web' }],
        { use: W('HTTPS', '文書と決裁', 'biz', '職員ごとの認証', '常時', '外に出ない業務だけで完結します。'), cdr: W('HTTPS', '画面と、作り直したファイル', 'biz', '中身を作り直す', '取り込みのたび', '外の物を、そのまま中へ入れないためです。'), web: W('HTTPS', '外の Web', 'info', '使うたびに作り直す画面', '見るたび', '感染しても、画面ごと捨てられます。') }) },
      { t: '一部を外へ（α′）', figure: govModel({ x: 258, y: 52 }, { x: 258, y: 236 }, [{ id: 'ex', x: 376, y: 140, w: 116, h: 84, t: '決めた相手\nだけの出口', ic: 'shield_checkmark', p: ['sase'], tone: 'add', item: 'gm-direct' }, { id: 'saas', x: 560, y: 140, w: 116, h: 84, t: '登録された\nクラウド', ic: 'cloud', p: ['saas'], s: '会議・共同編集', item: 'gm-direct' }], [{ from: 'term', to: 'sys', if: 'use' }, { from: 'term', to: 'ex', fs: 'r', ts: 't', if: 'dir' }, { from: 'ex', to: 'saas', lab: 'HTTPS', if: 'dir' }],
        { use: W('HTTPS', '文書と決裁', 'biz', '職員ごとの認証', '常時', '業務のシステムは動かしません。'), dir: W('HTTPS', '会議と共同編集', 'biz', '相手のサービスと、自分の契約の両方を絞る', '会議のたび', '同じサービスの個人の契約へ、情報を送れないようにします。') }) },
      { t: '業務も外へ（β′）', figure: govModel({ x: 560, y: 52 }, { x: 560, y: 236 }, [{ id: 'edr', x: 724, y: 236, w: 116, h: 84, t: '端末の見張り', ic: 'eye', p: ['p-edr'], s: '夜も人が見る', tone: 'add', item: 'gm-cond' }, { id: 'lgw', x: 317, y: 236, w: 116, h: 84, t: '国や他の自治体\nとの業務', ic: 'building_government', p: ['p-gov'], item: 'gm-lg' }], [{ from: 'term', to: 'web', lab: 'HTTPS', if: 'web' }, { from: 'term', to: 'sys', if: 'use' }, { from: 'edr', to: 'sys', kind: 'mgmt', if: 'edr' }, { from: 'lgw', to: 'sys', lab: 'HTTPS', if: 'lg' }],
        { use: W('HTTPS', '文書と決裁', 'biz', '情報ごとの権限を、開くたびに確かめる', '常時', '網の場所で守れなくなるため、情報の単位で守ります。'), web: W('HTTPS', '外の Web とクラウド', 'biz', '出口の検査と、端末の状態', '常時', '普段の仕事が、そのままできます。'), edr: W('OTLP', '端末の動き', 'log', '専用の証明書', '常時', '入られた後に気づくことが、条件になるためです。'), lg: W('HTTPS', '決められた業務のデータ', 'biz', '無害化と、相手の限定', '業務のたび', '残した区画との間に、関所を置き直します。') }) }
    ] },
    items: {
      'gm-core': I(1, '住民情報の区画は、どの形でも動かさない', '3つの図で、同じ場所にある', '分け方を変えても、住民の記録と専用の端末は切り離したままにします。', '便利にしたいのは、文書と会議です。住民の記録を開く仕事は、便利さより正しさが大事です。', [B('gov-guide', '12ページ（PDF 12ページ）', 'ほかの領域との通信をできないようにすることと、多要素認証を示しています。', 'should', '3つの図に共通の土台としました。'), L('l-mynumber', 'Mp-Ch_2-At_12', '第12条', '個人番号の漏えいなどを防ぐための措置を求めています。', '離すことを、その措置の中心にしました。')], '端末が2台になり、机が狭くなります。画面の切り替えで1台にするなら、住民情報の側から外の画面を見る向きにします。', [['住民の記録も、国の共通のクラウドへ移す', '標準の仕組みへの移行で進んでいます。移しても、区画と端末の分け方は同じです。']]),
      'gm-term': I(2, '職員の端末の場所で、守り方が決まる', '左なら網で、右なら端末で守る', '端末が庁内にあれば外の物を中へ入れない守り、外にあれば端末自身の守りを厚くします。', '同じ対策の表を、どの形にも当てると、足りない所と余る所が出ます。', [B('gov-guide', '13・16ページ（PDF 13・16ページ）', '庁内に置く形の無害化と、外に置く形の追加の条件を示しています。', 'should', '「場所で守り方を選ぶ」と読み替えました。')], '移行の途中で、2つの形が混ざります。混ざる期間を決め、超えたら見直します。', [['個人のスマートフォンで補う', '費用はかかりません。情報が管理の外へ出ます。連絡だけに限るなら選べます。']]),
      'gm-sys': I(3, '業務の仕組みを動かすのは、最後', '重要な情報が、外の区画に移る', '文書や財務の仕組みを外の区画へ移すのは、情報ごとの権限が整ってからにします。', '端末だけが外にある間は、情報は中に残ります。仕組みを移すと、情報も一緒に移ります。', [B('gov-guide', '16ページ（PDF 16ページ）', '業務のシステムも移す形では、情報資産の単位での制御と、継続した監視の体制を条件に加えています。', 'should', 'この条件を、移す前の合格の線にしました。'), B('gov-body', '図表38（PDF 160ページ）', '文書を管理するサーバなどは、課や室の単位のアクセス制御を必須とし、係の単位を推奨としています。', 'need', '移す前に、少なくとも課の単位で権限を直します。')], '古い共有フォルダの権限は、だれも全部を知りません。移す前に、開けない状態にしてから、要る人だけに戻します。', [['仕組みを移さず、画面だけを見せる', '情報は中に残ります。移行の途中の形として、よい選択です。']]),
      'gm-clean': I(4, '左の形：作り直した物だけを通す', '見つける守りより、確実', 'ファイルは形式を分解して作り直し、メールは文字だけを渡します。', '知らない攻撃は、見つける道具では止まりません。作り直せば、知らない攻撃の多くも一緒に落ちます。', [B('gov-guide', '13〜14ページ（PDF 13〜14ページ）', '危険な因子を取り除くか、含まれないことを確かめて取り込む方式を示しています。', 'should', '取り除けない形式は、画面で見るだけにします。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 145ページ）', 'ファイルを分解し、危険な部分を除いて組み立て直す方法などを挙げ、どの方法でも完全な除去は保証されないとしています。', 'info', '作り直しだけに頼らず、中の端末の修正と見張りも続けます。')], '手間を嫌って、別の道が生まれます。取り込みの申請から渡るまでの時間を測り、短くします。', [['検査だけして、そのまま通す', '元の形が残ります。新しい攻撃を見落とすことがあります。右の形で、端末の見張りと組み合わせるなら選べます。']]),
      'gm-direct': I(5, '中央の形：相手と契約の両方を絞る', '同じサービスの、他人の部屋に注意', '決めたクラウドだけに直接つなぎ、さらに、自分の契約の部屋だけに限ります。', 'サービスの名前だけで許すと、同じサービスの個人の契約へもファイルを送れます。', [B('gov-guide', '17ページ（PDF 17ページ）', '庁内の区画から特定のクラウドへ直接つなぐ形を示し、対象を登録されたサービスとしています。', 'should', '一覧にあるサービスだけを、出口の設定に書きます。'), B('gov-body', '解説（PDF 146ページ）と図表30（PDF 151ページ）', '使えるクラウドを一覧に登録されたサービスとし、接続先を許したクラウドに限り、さらに自分の団体の契約の部屋（テナント）だけに限るとしています。更新の配信などの安全のためのサービスは、条件つきで例外としています。', 'need', '「相手」と「契約」の2段で絞る形は、この対策のとおりです。'), T('T1567', 'Exfiltration Over Web Service', '普通の Web のサービスを使って、データを持ち出す手口を載せています。', '許したサービスが、持ち出しの道にもなります。')], '会議に呼ばれた先は、相手の契約の部屋です。見ることだけを許し、送ることは止めます。', [['全部のクラウドを、画面の転送で使う', '情報は出ません。会議の音と映像が途切れやすくなります。使う回数が少なければ足ります。']]),
      'gm-cond': I(6, '右の形：見張る人が、条件になる', '道具より、夜に電話に出る人', '端末の動きを見張る仕組みに加え、知らせを受けて端末を切る人を、夜も置きます。', '外の区画に端末を置くと、入られることを前提にします。気づいて止めるまでの速さが、守りそのものになります。', [B('gov-guide', '16ページ（PDF 16ページ）', '端末の検知の仕組みに加え、緊急時の即応の体制などの、組織と人の対策を条件にしています。', 'should', '共同の見張りの契約に、端末を切る権限まで含めます。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 157・161ページ）', '専門家が端末の動きを監視し、異常があれば止めて網から切り離す対策を挙げ、製品を入れただけでは対策にならないとしています。', 'need', '「道具より人」と考えた、直接の根拠です。')], '契約の費用が、毎年かかります。続けられない年が来るなら、左の形に戻す手順も用意します。', [['職員が、朝に確かめる', '費用は下がります。夜に始まる攻撃には間に合いません。']]),
      'gm-lg': I(7, '残る区画との間に、関所を置き直す', '線は消えず、場所が変わる', '国やほかの自治体との業務は、決められた網に残します。外の区画との間には、無害化の関所を置きます。', '右の形にしても、決められた網の守りは弱くできません。ほかの自治体に影響するからです。', [B('gov-guide', '13ページ（PDF 13ページ）', '分けた上で、外の区画と通信する場合は、無害化した通信を行うことを示しています。', 'should', '端末の場所が変わっても、この関所は残ると読みました。'), B('gov-body', '図表36（PDF 158ページ）', '業務のシステムを庁内に残す形で、中の区画から外の区画へのデータの転送を原則は禁じ、要るものだけを、中継の機器と経路の限定で通すとしています。', 'need', '入る向きだけでなく、出る向きの関所にも同じ考え方を当てました。')], '関所の向きが、今までと逆になります。設定の誤りが出やすいので、通らないことを先に試します。')
    }
  });

  ARCH.sheet({
    id: 'government-core', page: 'industries', industry: 'government', no: 'I-54-2', title: '申請は受け箱まで、取りに行くのは中から', short: '構成図',
    lead: '左が住民と外の相手、中央が申請を受ける所、右が住民の記録です。{{gc-box|受け箱}}から右へは、右の側だけが接続を張ります。',
    overview: { title: '外から記録へ届く道を、1本も作らない', decide: '申請・委託先・国の仕組みの3つの入口を分け、どれも住民の記録に直接書けないようにします。',
      why: ['入口をまとめると安く済みます。ただ、住民向けの画面の弱点が、国の仕組みへの道にもなります。相手の種類で入口を分けました。', '書き込みは、受け箱の中身を職員か業務の仕組みが確かめてから行います。'], basis: [S('AC-4 Information Flow Enforcement', '承認した方針に沿って、情報の流れを制御するよう求めています。', '接続を張る向きを、図の矢印の向きと同じにしました。'), own('3つの入口の分け方は、本教材の設計です。')],
      alts: [{ opt: '申請の画面から、住民の記録へすぐ書く', why: '住民は結果をすぐ見られます。空き状況の予約など、個人の記録を変えない手続きで使います。' }], risk: '反映までに時間差があります。「受け付けた」と「処理した」を、別の知らせにします。' },
    figure: { w: 860, h: 476,
      zones: [{ id: 'o', x: 8, y: 8, w: 142, h: 460, t: '外の相手', ic: 'people' }, { id: 'c', x: 204, y: 8, w: 292, h: 346, t: '申請を受ける所（クラウド）', ic: 'cloud', tone: 'dash' }, { id: 'm', x: 552, y: 8, w: 300, h: 460, t: '住民情報の区画', ic: 'lock_closed', tone: 'central' }],
      nodes: [
        { id: 'res', x: 17, y: 46, w: 124, h: 84, t: '住民', ic: 'person', p: ['cust'], s: 'カードで本人確認', item: 'gc-id' },
        { id: 'ven', x: 17, y: 250, w: 124, h: 84, t: '委託先', ic: 'people_team', p: ['vendor'], s: '画面だけを使う', item: 'gc-ven' },
        { id: 'gov', x: 17, y: 372, w: 124, h: 84, t: '国の仕組み', ic: 'building_government', p: ['p-gov'], item: 'gc-gov' },
        { id: 'web', x: 212, y: 46, w: 124, h: 84, t: '申請の画面', ic: 'clipboard_task', p: ['pub'], s: '記録は持たない', tone: 'add', item: 'gc-id' },
        { id: 'box', x: 364, y: 46, w: 124, h: 84, t: '受け箱', ic: 'mail_inbox', p: ['p-file'], s: '取ったら消す', tone: 'add', item: 'gc-box' },
        { id: 'cdr', x: 364, y: 148, w: 124, h: 84, t: '無害化の関所', ic: 'document_search', p: ['p-cdr'], tone: 'add', item: 'gc-box' },
        { id: 'pam', x: 212, y: 250, w: 124, h: 84, t: '委託先の入口', ic: 'person_key', p: ['pam'], s: '操作を残す', tone: 'add', item: 'gc-ven' },
        { id: 'gw', x: 364, y: 372, w: 124, h: 84, t: '決めた相手の\n出入口', ic: 'shield_checkmark', p: ['b2b'], s: '経路と方式を限る', tone: 'add', item: 'gc-gov' },
        { id: 'app', x: 560, y: 148, w: 124, h: 84, t: '事務の仕組み', ic: 'briefcase', p: ['p-bizapp'], s: '職員が確かめる', item: 'gc-staff' },
        { id: 'db', x: 720, y: 148, w: 124, h: 84, t: '住民の記録', ic: 'database', p: ['p-bizdb'], item: 'gc-log' },
        { id: 'term', x: 560, y: 46, w: 124, h: 84, t: '専用の端末', ic: 'desktop', p: ['staff'], s: '多要素で入る', item: 'gc-staff' },
        { id: 'log', x: 720, y: 46, w: 124, h: 84, t: '閲覧の記録', ic: 'document_text', p: ['p-fwd'], s: '別の権限で残す', tone: 'add', item: 'gc-log' },
        { id: 'jump', x: 560, y: 250, w: 124, h: 84, t: '保守の中継', ic: 'wrench_screwdriver', p: ['p-jump'], item: 'gc-ven' },
        { id: 'win', x: 720, y: 250, w: 124, h: 84, t: '窓口の写し', ic: 'print', p: ['p-local'], s: '読むだけ', tone: 'keep', item: 'gc-rec' },
        { id: 'imm', x: 720, y: 372, w: 124, h: 84, t: '消せない写し', ic: 'archive', p: 'p-immut', s: '別の地域に', tone: 'add', item: 'gc-rec' }
      ],
      edges: [{ from: 'res', to: 'web', lab: 'HTTPS', if: 'ap' }, { from: 'web', to: 'box', if: 'put' }, { from: 'box', to: 'cdr', if: 'chk' }, { from: 'app', to: 'cdr', lab: 'HTTPS', if: 'pull' }, { from: 'term', to: 'app', if: 'use' }, { from: 'app', to: 'db', if: 'rw' }, { from: 'db', to: 'log', kind: 'mgmt', if: 'log' }, { from: 'db', to: 'win', if: 'cp' }, { from: 'win', to: 'imm', if: 'bk' }, { from: 'ven', to: 'pam', kind: 'mgmt', lab: 'HTTPS', if: 'ven' }, { from: 'pam', to: 'jump', kind: 'mgmt', lab: 'RDP', if: 'jp' }, { from: 'jump', to: 'app', kind: 'mgmt', if: 'jp' }, { from: 'gov', to: 'gw', lab: '相互 TLS', if: 'gov' }, { from: 'gw', to: 'm', if: 'gov' }],
      ifs: { ap: W('HTTPS', '申請の内容', 'biz', '公的な本人確認と、画面の攻撃の防御', '申請のたび', '住民の端末に、特別な道具を求めません。'), put: W('HTTPS', '申請のファイル', 'biz', '書き足すだけの権限', '申請のたび', '画面が破られても、前の申請を読めないようにします。'), chk: W('HTTPS', '申請のファイル', 'biz', '形式を確かめ、作り直す', '届くたび', '添付をそのまま中へ入れないためです。'), pull: W('HTTPS', '作り直した申請', 'biz', '中から取りに行く。相手を1つに限る', '数分ごと', '外から中への接続を、1つも許さないためです。'), use: W('HTTPS', '事務の画面', 'biz', '係の権限と多要素認証', '窓口のたび', '係と違う仕事は、画面に出しません。'), rw: W('TLS', '住民の記録', 'biz', '事務の仕組みの権限だけ', '手続きのたび', '人が記録を直接触らないようにします。'), log: W('syslog', 'だれが、どの記録を見たか', 'log', '別の権限で書き足す', '見るたび', '見た人が、記録を消せないようにします。'), cp: W('TLS', '証明書に要る項目', 'biz', '読むだけの写し', '夜ごと', '全部は写さず、窓口で今日要る物に絞ります。'), bk: W('TLS', '記録の写し', 'biz', '期間が過ぎるまで消せない', '毎日', '庁舎と一緒に失わないためです。'), ven: W('HTTPS', '操作の画面', 'ctl', '個人ごとの ID と多要素認証', '作業のたび', 'ファイルを渡さず、画面で作業してもらいます。'), jp: W('RDP', '保守の操作', 'ctl', '職員が開けた時間だけ', '作業のたび', '委託先だけで入れないようにします。'), gov: W('相互 TLS', '決められた業務のデータ', 'biz', '経路・相手・方式を限る', '手続きのたび', '例外の通信を、数えられる形にします。') },
      note: '税・福祉などの仕組みは、「事務の仕組み」にまとめました。戻りの通信の線は省きました。' },
    items: {
      'gc-id': I(1, '住民の本人確認は、公的な仕組みに任せる', '画面には、記録を持たせない', 'カードなどの公的な本人確認を使い、申請の画面には住民の記録を置きません。', '役所ごとにパスワードを配ると、忘れた人の再発行が弱点になります。', [S('IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別し認証するよう求めています。', '自分で作らず、公的な仕組みの結果を受け取る形にしました。'), T('T1190', 'Exploit Public-Facing Application', '外に面したシステムの弱点を突く手口を載せています。', '画面に記録を置かない理由です。'), B('gov-kijun', '7.1.1(1)(b)（PDF 70ページ、印刷 66ページ）', '国民や企業のオンラインの手続きを作るときは、リスクを評価してから、本人の認証の要件を決めるよう求めています。', 'must', '国の機関では守る項目です。市区町村の手続きでも、先に手続きの重さを決める順番を借りました。'), B('gov-taisaku', '7.1.1(1)(b) の解説（第3部以降の PDF 305〜306ページ、印刷 411〜412ページ）', '認証の手段の登録、認証、紛失のときの対応、止めたアカウントの回復の4つの場面でリスクを洗い出し、回復が弱いと攻撃の起点になりやすいとしています。', 'info', '「忘れた人の再発行が弱点になる」という考えと同じ向きです。')], 'カードを使えない住民が残ります。窓口と郵送を、同じ品質で残します。', [['役所の独自の ID を作る', '予約などの軽い手続きなら足ります。証明書や給付では使いません。']]),
      'gc-box': I(2, '受け箱：外は置くだけ、中は取るだけ', '画面が破られても、書き換えられない', '申請の画面は受け箱に置く権限だけを持ち、読む権限は中の仕組みだけが持ちます。作り直してから取り込みます。', '置く側と取る側の権限を分けると、片方が奪われても、できることが半分になります。', [S('AC-6 Least Privilege', '仕事に要る範囲の権限だけを許すよう求めています。', '画面の権限を「置くだけ」にしました。'), T('T1565.001', 'Stored Data Manipulation', '保管されたデータを書き換える手口を載せています。', '置いた後の申請を、画面から変えられないようにします。')], '取り込みが止まると、申請がたまります。たまった数で知らせを出します。', [['メールで申請を受ける', 'すぐ始められます。送り主を確かめられず、添付も危険です。使いません。']]),
      'gc-staff': I(3, '職員は、係と手続きの単位で見える', '特権は、記録に直接触れない', '職員は専用の端末から、多要素認証で入り、係の仕事に要る項目だけを見ます。管理者は、記録の中身を見ない権限にします。', '広い権限は、便利さから生まれます。最初に狭く作り、困ったら理由を書いて広げます。', [B('gov-guide', '12ページ（PDF 12ページ）', '正規の利用者であることを、多要素認証で確かめることと、媒体での持ち出しを止めることを示しています。', 'should', '係の単位の権限は、本教材が足しました。'), S('AC-6(9) Log Use of Privileged Functions', '特権の機能の実行を、記録するよう求めています。', '管理者の操作は、別の人が毎週見ます。'), B('gov-taisaku', '6.2.5(1)-2（第3部以降の PDF 239ページ、印刷 345ページ）', 'データを見る必要のない管理者には、データを見る権限を付けないとしています。', 'should', '「管理者は、記録の中身を見ない」と同じ決め方です。'), B('gov-taisaku', '7.1.1(1)-2 と解説（第3部以降の PDF 303〜304・308ページ、印刷 409〜410・414ページ）', '遠くから入る人、クラウドの管理者、重要なシステムで強い権限を持つ人には、原則として、多要素などの強い認証を使うとしています。', 'should', '2025年7月の版と比べ、重要なシステムの強い権限が加わりました。住民の記録を扱う管理者は、これに当たると考えました。')], '災害の日は、係を超えて手伝います。その日だけ広げる権限を、先に作っておきます。', [['係ではなく、役職で決める', '設定は簡単です。上の人ほど全部見えることになり、奪われたときの被害が大きくなります。']]),
      'gc-ven': I(4, '委託先は、職員が開けた時間だけ', '持ち出せない形で作業する', '委託先は個人ごとの ID で入り、画面の中で作業します。住民の記録を、委託先の設備へ写させません。', '写しを渡すと、作業が終わった後の行方が分かりません。渡さないほうが、契約の文より確かです。', [T('T1199', 'Trusted Relationship', '取引先のつながりを使って入り込む手口を載せています。', '委託先の設備の侵害が、住民の記録に届かないようにします。'), S('MA-4 Nonlocal Maintenance', '遠くからの保守を承認し、見張り、強い認証を使い、終わったら切るよう求めています。', '職員が開け、終わったら閉じる手順に当てました。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 141ページ）', '保守のための外との接続を、保守の時だけに限る対策も考えられるとしています。', 'may', '「職員が開けた時間だけ」を、例ではなく決まりに強めました。'), B('gov-kijun', '4.1.2(3)(b)・6.4.1(2)(c)（PDF 34・63ページ、印刷 30・59ページ）', '委託先がシステムを変えた内容を、契約に基づいて速やかに報告させることと、外からの保守の安全を確保することを求めています。', 'must', '国の機関では守る項目です。作業が終わるたびに、変えた所を書いて出してもらいます。')], '大量の移行の作業は、画面だけではできません。その場合は、庁舎の中の部屋と、消去の証明を条件にします。', [['契約で禁止し、写しを渡す', '作業は速いです。守られたかを確かめられません。氏名を外したデータなら選べます。']]),
      'gc-gov': I(5, '国の仕組みへの道は、数えられる数だけ', '経路と、アプリの方式の両方で限る', '国の仕組みとの通信は、相手・経路・方式を書いた一覧で管理し、一覧にない通信は通しません。', '例外を許すと、1年で何十本にもなります。一覧の行数が、危なさの目安になります。', [B('gov-guide', '12ページ（PDF 12ページ）', '外部との通信は、機器の番号や住所に加え、アプリの方式の単位で限ることを示しています。', 'should', '一覧に、終わる日と担当の名前も足しました。'), S('SC-7(5) Deny by Default — Allow by Exception', '通信を基本は拒み、許したものだけを通すよう求めています。', '一覧を、そのまま関所の設定にします。'), B('gov-kijun', '6.4.1(3)(a)（PDF 63ページ、印刷 59ページ）', '経路とアクセス制御の設定を、通信の要件が変わったときと、定期に、確かめて見直すよう求めています。', 'must', '国の機関では守る項目です。一覧の行に、次に見直す日も書きます。')], '相手の側の変更で、急に通らなくなります。変更の知らせを受ける窓口を1つにします。'),
      'gc-log': I(6, '見た記録を、見た人が消せない所へ', '漏れたときに、何人分かを答える', '閲覧と変更の記録を、別の権限の場所へ書き足します。係の仕事と合わない閲覧を、毎月確かめます。', '漏えいの疑いがあるとき、「全員かもしれない」としか言えないと、影響が何倍にもなります。', [S('AU-9(4) Access by Subset of Privileged Users', '監査の記録の管理を、決めた少数の特権の利用者に限るよう求めています。', '事務の仕組みの管理者を、記録の管理者から外しました。'), T('T1213', 'Data from Information Repositories', '保管場所から価値のある情報を集める手口を載せています。', '短い時間に多くの記録を見た動きを、知らせの条件にします。'), B('gov-taisaku', '6.2.5(1)-4（第3部以降の PDF 240ページ、印刷 346ページ）', '一定の数を超えるデータの取得や、時刻が不自然な取得を記録し、警告を出すことを例に挙げています。', 'should', '「多く見た」と「時間外に見た」の2つを、知らせの条件に使います。'), B('gov-taisaku', '7.1.4(1)(b)・7.1.4(1)-3 の解説（第3部以降の PDF 322〜323ページ、印刷 428〜429ページ）', '記録は1年以上残すことが望ましいとし、記録を集めるサーバの管理者を、ほかの管理者と別の人にする例を挙げています。', 'info', '「見た人が消せない所」を、管理者を分けて作ります。')], '仕事で多く見る係は、毎月知らせが出ます。係ごとの普段の量を基準にします。', [['見る前に、毎回承認を取る', '確実ですが、窓口が進みません。保護が要る人の記録だけに使います。']]),
      'gc-rec': I(7, '復旧は、窓口・給付・その他の順', '写しは、読む用と戻す用を分ける', '窓口の写しで当日から証明書を出し、給付の日までに計算を戻します。その他は週の単位です。失ってよい量は1日以内を目安にします。', '給付には、住民が待っている日付があります。システムの重さではなく、その日付から逆に数えました。', [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間は、受け入れられない影響が出るまでの長さとして決めるとします。', 'info', '給付の日を、影響が出る時としました。時間は例です。'), T('T1490', 'Inhibit System Recovery', '復旧の機能を消す手口を載せています。', '戻す用の写しを、消せない所に置く理由です。'), B('gov-taisaku', '5.3.1(1)-1 と解説（第3部以降の PDF 166・170ページ、印刷 272・276ページ）', '非常時に優先する業務を支えるシステムかどうかと、当たるなら続ける計画があるかを確かめるとしています。危機には、不正なプログラムの感染なども含むとしています。', 'should', '2026年6月の改定で強化された所です。国の機関に向けた項目ですが、「業務が先、システムは後」という復旧の順番の決め方を借りました。'), B('gov-body', '第3編 バックアップの解説（PDF 205ページ）', '同じ網に置いた写しは一緒に暗号化されるおそれがあるため、論理的に切り離した網や、物理的な媒体に置くことを検討するとよいとしています。', 'should', '戻す用の写しは、窓口の写しと別の網に置きます。')], '同じ会社の仕組みを使う自治体が、一度に止まることがあります。復旧の順番を、契約で確かめます。', [['隣の自治体で、代わりに発行する', '協定があれば有力です。データの形が同じであることが条件です。標準の仕組みに移った後は、選びやすくなります。']])
    }
  });

  ARCH.sheet({
    id: 'government-place', page: 'industries', industry: 'government', no: 'I-54-3', title: '住民の記録を、クラウドへ移すときの線引き', short: 'クラウドの置き分け',
    lead: '記録の本体をクラウドへ移しても、{{gp-own|庁舎に残す物}}があります。クラウドの側では、{{gp-guard|破れない約束}}を先に掛けてから、仕組みを作ります。',
    overview: { title: '部門ごとの契約を、上から縛る', decide: 'クラウドの一番上に、地域・記録・公開の3つの約束を掛け、どの部門の契約もそれを外せないようにします。', why: ['部門ごとに業者が違い、設定の力も違います。設定の手順書を配るより、間違えられない枠を先に掛けるほうが確かです。'], basis: [B('aws-scp', '概要', '組織の中のアカウントで使える権限の上限を、まとめて決める仕組みだと説明しています。', 'info', '3つの約束を、上限として書きます。'), own('3つに絞ったのは、本教材の設計です。')], alts: [{ opt: '部門ごとに、設定の点検だけをする', why: '自由度は高くなります。見つけた時には、もう外に見えています。学習用の環境だけに使います。' }], risk: '一番上の管理者は、約束を外せます。人数を2〜3人にし、使ったら必ず知らせます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS（国内の地域）', '庁舎に残す', [['専用の端末と、窓口の写し', 'gp-own'], ['無害化の関所と、証明書の印刷', 'gp-own'], ['決めた相手への出入口', 'gp-line']], [
        { id: 'dx', at: 'line', t: 'AWS Direct Connect', ic: 'aws:AWS-Direct-Connect', s: '専用の線', item: 'gp-line' }, { id: 'org', at: [0, 0], t: 'AWS Organizations', ic: 'aws:AWS-Organizations', s: '破れない約束', item: 'gp-guard' }, { id: 'ct', at: [1, 0], t: 'AWS CloudTrail', ic: 'aws:AWS-CloudTrail', s: '操作の記録', item: 'gp-log' }, { id: 'kms', at: [2, 0], t: 'AWS KMS', ic: 'aws:AWS-Key-Management-Service', s: '自分の鍵', item: 'gp-key' }, { id: 'rds', at: [0, 1], t: 'Amazon RDS', ic: 'aws:Amazon-RDS', s: '住民の記録', item: 'gp-key' }, { id: 'waf', at: [1, 1], t: 'AWS WAF', ic: 'aws:AWS-WAF', s: '申請の画面', item: 'gp-apply' }, { id: 'bk', at: [2, 1], t: 'AWS Backup', ic: 'aws:AWS-Backup', s: '消せない写し', item: 'gp-bk' }
      ], W('TLS', '事務の画面と、記録の写し', 'biz', '専用の線と、相手の確認', '常時', '公開の通信路を使わず、さらに中身も暗号化します。'), icoAws) },
      { t: 'Azure', figure: place('Azure（国内の地域）', '庁舎に残す', [['専用の端末と、窓口の写し', 'gp-own'], ['無害化の関所と、証明書の印刷', 'gp-own'], ['決めた相手への出入口', 'gp-line']], [
        { id: 'dx', at: 'line', t: 'ExpressRoute', ic: 'az:ExpressRoute-Circuits', s: '専用の線', item: 'gp-line' }, { id: 'org', at: [0, 0], t: 'Azure Policy', ic: 'az:Policy', s: '破れない約束', item: 'gp-guard' }, { id: 'ct', at: [1, 0], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '操作の記録', item: 'gp-log' }, { id: 'kms', at: [2, 0], t: 'Key Vault', ic: 'az:Key-Vaults', s: '自分の鍵', item: 'gp-key' }, { id: 'rds', at: [0, 1], t: 'Azure SQL', ic: 'az:SQL-Database', s: '住民の記録', item: 'gp-key' }, { id: 'waf', at: [1, 1], t: 'Azure Front Door', ic: 'az:Front-Door-and-CDN-Profiles', s: '申請の画面', item: 'gp-apply' }, { id: 'bk', at: [2, 1], t: 'Azure Backup', ic: 'az:Backup-Vault', s: '消せない写し', item: 'gp-bk' }
      ], W('TLS', '事務の画面と、記録の写し', 'biz', '専用の線と、相手の確認', '常時', '公開の通信路を使わず、さらに中身も暗号化します。'), icoAz) }
    ] },
    items: {
      'gp-own': I(1, '庁舎に残すのは、住民と向き合う所', '回線が切れた日も、窓口は開く', '専用の端末、窓口の写し、証明書の印刷を庁舎に残します。', '記録の本体がどこにあっても、住民は庁舎に来ます。来た人に何もできない状態を避けます。', own('本教材の設計です。支所には、印刷だけを置く形もあります。'), '庁舎の写しも、住民の情報です。盗難に備え、夜は鍵のかかる部屋に置きます。', [['庁舎には何も置かない', '管理が最も楽です。コンビニなど、別の発行の道が十分にある町なら選べます。']]),
      'gp-guard': I(2, '破れない約束を、先に3つ掛ける', '国内だけ・公開しない・記録を止めない', '使う地域を国内に限り、保管の場所を公開できないようにし、記録を止める操作を禁じます。', '仕組みを作った後で掛けると、動かなくなる物が出て、外されます。空の状態で掛けるのが最も楽です。', [B('aws-scp', '「Testing effects of SCPs」と範囲の説明', '一番上の管理のアカウントには効かないと説明しています。', 'info', '管理のアカウントでは、業務を動かさない規則を足します。'), B('az-policy', '概要', '資源の状態を規則と照らし、合わない物の作成を拒めると説明しています。', 'info', '最初は知らせるだけにし、確かめてから拒む設定にします。'), B('gov-kijun', '4.2.1(2)(b)（PDF 36ページ、印刷 32ページ）', '情報が保存される国と地域、廃棄の方法、求めるサービスの水準を、クラウドの要件に含めるよう求めています。', 'must', '国の機関では守る項目です。「国内だけ」は基準の文にはなく、本教材が選んだ約束です。')], '新しいサービスは、約束の外にあることがあります。使う前に確かめる担当を決めます。', [['点検の道具で、毎日見つけて直す', '約束にできない細かい設定に使います。両方を組み合わせます。']]),
      'gp-line': I(3, '専用の線でも、中身を守る', '線は、守りの半分', '庁舎とクラウドは専用の線でつなぎ、通信の中身も暗号化します。別の種類の線を、もう1本持ちます。', '専用の線は、公開の通信路を通らないというだけで、中身を隠すとは限りません。', [S('SC-8 Transmission Confidentiality and Integrity', '送る情報の、秘密と正しさを守るよう求めています。', '線の種類にかかわらず、当てました。'), S('CP-8(2) Single Points of Failure', '同じ1点の故障を共有しにくい、予備の通信を得るよう求めています。', '予備は、違う会社の線にします。')], '線の終わりの装置を、委託先が管理することが多くあります。設定を変えられる人を、一覧にします。', [['決められた行政の網だけを使う', '審査は通りやすくなります。大きな通信には足りないことがあります。写しの量を測ってから決めます。']]),
      'gp-key': I(4, '記録の鍵は、自治体の契約で持つ', '委託先を替えても、読める', '住民の記録を暗号化する鍵を、自治体が契約した側に置き、委託先には使う権限だけを渡します。', '委託先の契約に鍵があると、委託先を替える日に読めなくなります。守りと、引っ越しの両方の理由です。', [S('SC-12 Cryptographic Key Establishment and Management', '鍵の作成から廃棄までを、決めた要件で管理するよう求めています。', '「だれが契約を持つか」を、要件の最初に置きました。'), B('gov-taisaku', '4.2.1(2)(b) の解説（第3部以降の PDF 71ページ、印刷 177ページ）', '鍵を消して情報を読めなくする方法を使うなら、自分で用意した鍵を使えることを選ぶ条件にする、という例を挙げています。', 'info', '鍵を持つと、契約の終わりに自分で消せます。3つ目の理由になります。'), B('gov-body', '第3編 クラウドサービスの利用の解説（PDF 309ページ）', '情報の開示が心配な場合は、団体が管理する鍵で暗号化することを検討するとよいとし、鍵を置く国や地域にも注意するとしています。', 'should', '鍵の場所も、記録と同じく国内に限ります。')], '鍵の担当も、異動します。係で持ち、名前では持ちません。', [['委託先の標準の鍵を使う', '手間がありません。氏名を含まない統計なら足ります。']]),
      'gp-apply': I(5, '申請の画面は、記録と別の契約に置く', '外に面した物を、離す', '申請の画面と住民の記録は、別のアカウントに置きます。画面からは、受け箱にしか届きません。', '同じ契約の中にあると、設定の誤り1つで記録に届きます。契約を分けるのが、最も太い線です。', [S('SC-7(21) Isolation of System Components', '重要な業務を支える部品を、境界の仕組みで分けるよう求めています。', '境界に、アカウントの分け目を使いました。')], 'アカウントが増え、管理が大変になります。作る手順を1つにし、最初から約束が掛かるようにします。', [['同じ契約で、網だけを分ける', '費用は下がります。扱う人が1人しかいない町では、こちらが確実なこともあります。']]),
      'gp-log': I(6, '操作の記録は、部門が消せない所へ', '委託先の操作も、同じ所に', '全部の契約の操作の記録を、1つの場所に集めます。各部門と委託先は、見ることだけできます。', '事故のとき、委託先に記録を頼むと、時間がかかり、残っていないこともあります。', [B('aws-trail', '概要', '組織のメンバーは、組織の記録の設定を見られても、変えたり消したりできないと説明しています。', 'info', '部門が止められないことを、選ぶ理由にしました。'), B('az-act', '保存の期間の説明', '操作の記録は90日の後に消えるため、長く残すには送り先が要ると説明しています。', 'info', '初期の設定のままにしない理由です。')], '量が増えると、費用が毎年増えます。閲覧の記録を長く、通信の記録を短くします。'),
      'gp-bk': I(7, '写しは、別の地域と別の管理者に', '捨てるときの証明まで決める', '消せない写しを、国内の別の地域に置きます。契約が終わるときは、消した証明を受け取ります。', '物を壊して確かめることは、クラウドではできません。消し方と証明の形を、契約の前に決めます。', [B('aws-vault', '概要', '写しの保管庫に、変えられない保管の決まりを掛ける仕組みを説明しています。', 'info', '期間は、記録の保存の決まりに合わせます。'), B('gov-erase', '2〜3ページ（PDF 2〜3ページ）', '物を壊す方法に限らず、消去の方法と、証明書での確認を扱っています。', 'should', '証明書に書いてもらう項目を、契約の付属にします。'), B('gov-kijun', '4.2.2(1)(c)（PDF 37ページ、印刷 33ページ）', 'クラウドの利用を終えるときの対策、扱った情報の廃棄、作ったアカウントの廃棄を、先に決まりとして整えるよう求めています。', 'must', '国の機関では守る項目です。消す物の一覧に、アカウントも入れます。')], '写しの地域を国内に限ると、大きな災害で両方が影響を受けることがあります。距離で選びます。', [['庁舎に、媒体で持つ', '手元にある安心感があります。災害と盗難に弱いので、暗号化と別の建物が条件です。']])
    },
    body: [{ h: '当てはまる規格と制度' }, { table: { caption: '日本の市区町村を想定しました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '設計で見る所'], rows: [['地方自治法 第244条の5・第244条の6', '地方公共団体', '方針を定めて公表する。総務大臣の指針を見る'], ['総務省のガイドライン', '方針を作るときの参考', '3つの区画、無害化、端末の置き場所の条件'], ['政府機関等の統一基準', '国の行政機関・独立行政法人・指定法人', 'クラウドの選び方、閲覧の検知。市区町村は参考'], ['番号法 第12条', '個人番号を扱う者', '漏えいを防ぐ措置。専用の区画'], ['個人情報の保護に関する法律', '行政機関と自治体にも適用', '漏えいの報告と、本人への知らせ'], ['ISMAP（クラウドの評価の制度）', '国の機関は原則。市区町村は直接つなぐ形など', '使う機能と地域が、登録の範囲に入るか']] } }]
  });

  ARCH.sheet({
    id: 'government-review', page: 'industries', industry: 'government', no: 'I-54-4', title: '点検を、役所の一年に合わせる', short: '設計の点検',
    lead: '一度に全部を見ようとすると、終わりません。{{gr-spring|春の異動}}から始め、予算の時期に{{gr-budget|足りない物}}が出るように並べました。',
    overview: { title: '点検の結果が、予算に間に合う順にする', decide: '春に人、夏に外とのつながり、秋に復旧、冬に規格を見ます。秋までの結果で、次の年の予算を求めます。', why: ['役所の改善は、予算がないと動きません。冬に見つけた問題は、2年後まで直りません。見つける時期を設計します。'], basis: [own('時期と順番は、本教材の設計です。'), S('CP-4 Contingency Plan Testing', '備えの計画を試し、結果を見直すよう求めています。', '試す時期を、災害の多い季節の前に置きました。')], risk: '春は、最も忙しい時です。点検は機械で一覧を出すだけにし、人の作業を減らします。' },
    figure: flow([{ t: '見せてもらう物', ic: 'search' }, { t: '合格の形', ic: 'checkmark_circle', tone: 'central' }, { t: 'よくある誤り', ic: 'warning' }], [
      { lane: 0, time: '4月', t: '異動した人の権限', s: '前の係の画面を開いてみる', ic: 'person_available', item: 'gr-spring' }, { lane: 1, t: '開けない', s: '翌日までに外れている', ic: 'person_key', item: 'gr-spring', same: true }, { lane: 2, t: '「引き継ぎのため」が残る', s: '延長に期限がない', ic: 'clock', item: 'gr-spring', same: true },
      { lane: 0, time: '6月', t: '例外の通信の一覧', s: '関所の設定と、数を比べる', ic: 'clipboard_task', item: 'gr-ex' }, { lane: 1, t: '数が合い、終わる日がある', s: '相手・経路・方式が並ぶ', ic: 'shield_checkmark', item: 'gr-ex', same: true }, { lane: 2, t: '終わった委託の穴が残る', s: 'だれも閉じた覚えがない', ic: 'plug_connected', item: 'gr-ex', same: true },
      { lane: 0, time: '7月', t: '閲覧の記録', s: '1人の記録を、見た人を挙げる', ic: 'document_text', item: 'gr-log' }, { lane: 1, t: '10分で答えられる', s: '手続きの番号と結び付く', ic: 'data_bar_vertical', item: 'gr-log', same: true }, { lane: 2, t: '集めたまま、見ていない', s: '共用の名前で残っている', ic: 'eye', item: 'gr-log', same: true },
      { lane: 0, time: '9月', t: '回線を切った窓口', s: '証明書を1枚出してみる', ic: 'print', item: 'gr-win' }, { lane: 1, t: '30分以内に出せる', s: '支所の人が、1人でできる', ic: 'building_government', item: 'gr-win', same: true }, { lane: 2, t: '本庁の人しか知らない', s: '写しの更新が止まっている', ic: 'question_circle', item: 'gr-win', same: true },
      { lane: 0, time: '10月', t: '足りない物を、予算に', s: '条件の表の、空いた欄', ic: 'money', item: 'gr-budget' }, { lane: 1, t: '続く費用まで書く', s: '見張りの人の5年分', ic: 'calendar_ltr', item: 'gr-budget', same: true }, { lane: 2, t: '道具だけを買う', s: '受ける人の費用がない', ic: 'box', item: 'gr-budget', same: true }
    ], '月と時間の目安は、本教材の例です。'),
    items: {
      'gr-spring': I(1, '春：前の係の画面を、開いてもらう', '認証と特権の点検', '異動した人に、前の係の画面を開いてもらい、開けないことを確かめます。', '権限の表では「外した」になっていても、共有のフォルダや、個別の仕組みに残ることがあります。', [S('PS-4 Personnel Termination', '仕事を離れる人のアクセスを、決めた時間のうちに止めるよう求めています。', '異動にも当て、開けないことを実際に試します。'), B('gov-kijun', '7.1.1(2)(b)・7.1.3(1)(c)（PDF 70〜72ページ、印刷 66〜68ページ）', '使う必要がなくなった人の ID が不正に使われないよう速やかに手を打つことと、不要な権限がないかを定期に確かめることを求めています。', 'must', '国の機関では守る項目です。定期の時期を、異動の直後に決めました。')], '全員は試せません。権限の多い係から、10人を選びます。', [['権限の一覧だけを見る', '全員を確かめられます。一覧に載らない仕組みは分かりません。両方を使います。']]),
      'gr-ex': I(2, '初夏：例外の数を、設定と比べる', '外部接続の点検', '書類の一覧と、関所の設定の行数を比べます。合わない行は、止めてみて確かめます。', '例外は、足すときは申請があり、消すときは申請がありません。放っておくと増えるだけです。', [B('gov-guide', '12ページ（PDF 12ページ）', '例外の通信を、経路とアプリの方式で限ることを示しています。', 'should', '一覧と設定が同じであることを、限れている証拠にします。'), B('gov-taisaku', '6.4.1(3)-1（第3部以降の PDF 258ページ、印刷 364ページ）', '外からの保守について、入る必要のある人、使う端末、通信を制御する機器の例外の設定を、定期に見直すとしています。', 'should', '点検の表の列を、この3つにそろえました。'), B('gov-taisaku', '7.2.1(1)-8・-9（第3部以降の PDF 336ページ、印刷 442ページ）', '網の境目の機器などには、原則として修正を当て、当てないと決めたらリスク評価の記録を残すとしています。急ぐ場合は、システムを一時止めることも検討するとしています。', 'should', '急ぐ場合の扱いは、2026年6月の改定で強化された所です。例外を数える日に、関所の機器の修正の漏れも一緒に見ます。')], '止めたら、だれかの仕事が止まることもあります。夜間ではなく、担当がいる昼に試します。'),
      'gr-log': I(3, '夏：1人の記録を、だれが見たか', '監視の点検', '試験の住民を1人選び、過去3か月に見た人と理由を、10分で出してもらいます。', '記録があっても、住民の単位で引けない作りがありえます。漏えいのときに要るのは、この引き方です。', [S('AU-6 Audit Record Review, Analysis, and Reporting', '記録を定期に見て調べ、報告するよう求めています。', '引けることを、見ることの前提として確かめます。'), L('l-privacy', 'Mp-Ch_5-Se_2-At_68', '第68条', '行政機関などに、重い漏えいなどの報告と、本人への知らせを求めています。', '民間の会社に向けた第26条ではなく、行政機関など向けの条文です。知らせる相手を決めるために、この一覧が要ります。'), B('gov-taisaku', '2.2.4(3)(a) の解説（第1〜2部の PDF 91ページ、印刷 82ページ）', '国の機関が国家サイバー統括室へ連絡する内容の例に、影響の範囲、機器の版、侵害の痕跡、記録、調査の結果を挙げ、全部が分かるまで待って遅らせてはならないとしています。', 'info', '侵害の痕跡や記録は、2026年6月の改定で強化された所です。市区町村の連絡先は別ですが、10分で出す物の一覧に使いました。', { u: 'https://www.cyber.go.jp/pdf/policy/general/guider8_6_01.pdf#page=91' })], '記録そのものが、個人の情報です。点検の結果も、人数だけを残します。'),
      'gr-win': I(4, '秋：回線を切って、証明書を出す', '復旧の点検', '支所の回線を切り、窓口の写しから証明書を1枚出します。かかった時間を測ります。', '写しがあっても、印刷の機械や印の置き場所で止まります。最後の1枚まで出して、初めて分かります。', [S('CP-4 Contingency Plan Testing', '備えの計画を試すよう求めています。', '最後の紙が出るまでを、試験の範囲にしました。'), B('gov-kijun', '5.3.1(1)(b)（PDF 48ページ、印刷 44ページ）', '危機のときの対策と手順が、実際に動かせるかを定期に確かめるよう求めています。', 'must', '国の機関では守る項目です。'), B('gov-taisaku', '5.3.1(1)-2・-3 と解説（第3部以降の PDF 166〜167・170〜171ページ、印刷 272〜273・276〜277ページ）', '写しから実際に戻す訓練、代わりの機器への切り替えの訓練、手順書の読み合わせなどを例に挙げ、慣れに合わせて段階を上げるとよいとしています。', 'should', '読み合わせ、窓口の1枚、全体の復旧の順に、年ごとに広げます。')], '試験の証明書が、外に出ると困ります。試験の印を付け、数えて捨てます。', [['机の上の訓練だけにする', '人の役割は確かめられます。年に1回は、実際に出します。']]),
      'gr-budget': I(5, '秋の終わり：足りない人を、費用にする', 'よくある誤りは、道具だけを買うこと', '見つかった不足を、道具ではなく「だれが何時間」で書き、5年分の費用にします。', '見張りの道具は1度の予算で買えます。知らせを受ける人は、毎年の費用です。書かないと、最初の年で終わります。', [B('gov-guide', '16ページ（PDF 16ページ）', '技術だけでなく、組織と人の対策の確かな実施を条件にしています。', 'should', '人の費用を、条件の一部として書く根拠にしました。'), B('edu-rule', '4ページ（PDF 4ページ）', '地方公共団体が取る措置を定める省令の改正が、2027年7月1日に施行される予定だと説明しています。', 'info', '来年度の予算に間に合う時期に、足りない物を出す理由です。'), B('gov-body', '第3編「情報システム全体の強靭性の向上」の解説（PDF 161ページ）', '製品を入れただけでは、知らない不正なプログラムへの対策にならず、監視の体制などの組織の対策と合わせた検討が要るとしています。', 'need', '「道具だけを買わない」を、予算の書類に書くための根拠です。')], '人の費用は、最初に削られます。共同で持つ形も、同じ書類に並べます。')
    }
  });

  /* ============ ⑪ 小売・EC ============ */
  industry({
    id: 'retail', no: 'I-55', name: '小売・EC',
    sum: 'カード番号を持たず、混む日と攻撃を見分ける',
    title: '小売・EC：カード番号は持たず、混む日と攻撃を見分ける',
    lead: '店とネットの両方で売る会社を例にします。いちばん効くのは、{{token|カード番号を受け取らない}}ことです。残る力を、{{idshop|顧客の ID}}と{{script|決済の画面}}の見張りに使います。人が押し寄せる日は、{{queue|待合室}}で受け止めます。',
    axes: {
      avail: X(2, 'ふだんの夜に30分止まっても、多くは後で買ってもらえます。特売の1時間に止まると、その売上は戻りません。止まる時期で重さが変わるため、1段下げて「重い」としました。'),
      integ: X(2, '値段と在庫が書き換わると、すぐに損が出ます。注文の後で取り消せるため、口座のお金ほど重くはしません。'),
      conf: X(2, '守る情報の多くは、顧客の情報です。その重さは、右の「個人情報」の軸で見ました。新しい商品の計画などは、ふつうの会社と同じ重さです。'),
      safety: X(1, '人の体への影響は小さくなります。薬や食品を扱う会社は、誤った表示の影響を別に考えます。'),
      rt: X(1, '画面が0.5秒遅いと客は減りますが、機械の制御のような厳しさはありません。'),
      b2b: X(3, '決済、配送、広告、出店者、店の機器の会社と、数えきれない相手とつながります。買い物の画面そのものに、他社のプログラムが入ることが、この事業の特徴です。'),
      reg: X(2, 'カードを扱う店には、番号の管理と、不正な利用を防ぐ義務があります。', [L('l-card', 'Mp-Ch_3_4-Se_1-At_35_16', '第35条の16', 'カード番号などを扱う事業者に、番号の適切な管理のために必要な措置を求めています。', '「持たない」ことを、最も確かな措置と考えました。'), B('card-gl', '4-2（PDF 21ページ）', '国の監督の基本方針が、このガイドラインの措置を、割賦販売法の措置の実務上の指針と位置づけているとしています。掲げた措置か、同等以上の措置を適切に行っていれば、法律の「必要かつ適切な措置」を行っているとみなされるとしています。', 'info', '法律の求める中身は、この文書の「指針対策」で確かめます。')]),
      ot: X(1, '倉庫の搬送の機器はあります。量が多い会社は、[物流の設計](industries.html#transport)を借ります。'),
      remote: X(2, '店が全国に散らばり、IT の担当は店にいません。店長が電話で聞いて直せる作りが要ります。'),
      pii: X(3, '数百万人の、買った物・住所・電話番号を持ちます。買った物からは、病気や家族の様子まで分かります。', L('l-privacy-r', 'Mp-At_7', '第7条第2号', '不正に使われて財産の被害が生じるおそれがある個人データの漏えいなどを、報告が要る事態に挙げています。', 'カードやポイントの情報が、これに当たると考えました。'))
    },
    add: [
      { ic: 'person_accounts', p: ['ciam', 'p-risk', 'p-bot'], from: 'cloud', if: W('OIDC', '本人の確認の結果', 'id', 'パスキーか、いつもと違うときの追加の確認', 'ログインのたび', '店・ネット・アプリで、同じ ID を使えるようにします。'),
        key: 'idshop', t: '顧客の ID', s: '乗っ取りを防ぐ', title: '顧客の ID は、ポイントという財布の鍵', sum: '使い回しのパスワードを、前提にする',
        decide: 'ほかで漏れたパスワードを使う攻撃を、入口で見分けます。住所の変更とポイントの利用は、もう一度確かめます。',
        why: ['客は、同じパスワードをいくつもの店で使います。教えても変わりません。別の店の漏えいが、自社の被害になります。'],
        basis: [T('T1110.004', 'Credential Stuffing', '漏れた資格情報の組を使い、別の相手のアカウントに入る手口を載せています。', '小売で最も多く備えるべき手口と考えました。'), B('aws-atp', '概要', '盗まれた資格情報の一覧との照合と、失敗の多い接続を見て、乗っ取りの試みを見つけると説明しています。', 'info', '入口で見分ける方法の例として読みました。'), B('card-gl', '5-2-2-2 ⅳ（PDF 38〜39ページ）', 'ネットの店に、会員の登録・ログイン・情報の変更の場面を考えて、不正ログインの対策を1つ以上入れるよう求めています。', 'must', 'カードを扱う会員制の店に当たります。3つの場面のうち、変更に重さを置きました。')],
        risk: '確かめる回数を増やすと、買うのをやめる人が出ます。お金と住所が動く時だけに絞ります。' },
      { ic: 'building_shop', p: ['p-local', 'field'], from: 'onprem', if: W('相互 TLS', '売上と在庫', 'biz', '店の機器の証明書', '数分ごと。切れたら後でまとめて', '店の回線は切れる前提で、後から送れる形にします。'),
        key: 'store', keep: true, t: '店のレジ', s: '切れても売る', title: '店のレジは、回線が切れても売れるようにする', sum: '値段の表を店に持ち、後で合わせる',
        decide: '値段の表と、レジの担当の認証を店に持ちます。回線が切れている間は現金などで売り、戻ったら売上をまとめて送ります。',
        why: ['店の前に客がいるのに、本社の障害で売れないのは避けたい場面です。店には、直せる人がいません。'],
        basis: [S('CP-2(8) Identify Critical Assets', '重要な業務を支える資産を、見極めるよう求めています。', '店で売ることに要る物だけを、店に残しました。'), B('card-cvm', '6章（PDF 9ページ）', '本人の確認を省くカードの取引は、盗まれたカードの悪用を防ぐため、全件をオンラインで承認するとしています。', 'must', '回線が切れると承認を受けられないので、暗証番号を省く支払いは受けません。'), own('何の支払いを受けるかは、本教材の例です。')],
        risk: '切れている間は、使えないカードを見分けられません。暗証番号を省く支払いは断り、ほかのカードの支払いを受けるかは、契約するカード会社と先に決めます。' },
      { ic: 'payment', p: ['p-net', 'b2b'], from: 'cloud', if: W('相互 TLS', '決済の依頼と、引き換えの番号', 'biz', '両側の証明書と、依頼ごとの署名', '支払いのたび', 'カード番号を、自社の仕組みに一度も通さないためです。'),
        key: 'token', t: 'カードの受け口', s: '決済の会社が持つ', title: 'カード番号は、決済の会社が直接受け取る', sum: '自社には、引き換えの番号だけを残す',
        decide: 'カードを入れる枠は決済の会社が出し、自社は引き換えの番号だけを受け取ります。店の端末は、読んだ瞬間に暗号化し、店の網では復号できないようにします。',
        why: ['守るより、持たないほうが安く確かです。盗まれても、引き換えの番号は自社の店でしか使えません。'],
        basis: [L('l-card-r', 'Mp-Ch_6-Se_1-At_132', '第132条', '番号の漏えいなどを防ぐために必要で適切な措置を、基準として定めています。', '措置の中で、自社に残さない方法を選びました。'), B('card-gl', '5-2-1-1・5-2-2-1（PDF 27・32ページ）', '店で売る加盟店にも、ネットの加盟店にも、自社の機器と網で番号を保存・処理・通過させない「非保持化」か、PCI DSS への準拠を求めています。', 'must', '2つのうち、番号を通さないほうを選びました。'), B('card-gl', '5-2-2-1 a（PDF 33〜34ページ）', '番号が店の機器を通らない形として、決済の会社の画面へ移す方式と、決済の会社のプログラムを店の決済の画面に組み込む方式を挙げています。', 'info', '自社の画面に枠を出すこの図は、2つ目に近い形です。採用の前に、どちらに当たるかを決済の会社に確かめます。'), B('pci-dss', '要件 3.3.1（PDF 83ページ）', 'カードの確認の番号や暗証番号などは、承認が終わった後は、暗号化してあっても保存しないよう求めています。', 'must', '「暗号化したから残してよい」とはならない情報です。最初から受け取らない形にしました。')],
        risk: '持っていなくても、画面が書き換えられれば盗まれます。次の「決済の画面の見張り」が要る理由です。' },
      { ic: 'code', p: ['p-fim', 'pub'], from: 'cloud', kind: 'mgmt', if: W('HTTPS', '動いているプログラムの一覧と、変わった知らせ', 'log', '見張りの仕組みの権限は、見るだけ', '見るたび', '客の画面で起きることは、サーバーの記録には残らないためです。'),
        key: 'script', t: '決済の画面\nの見張り', s: '他社の部品も数える', title: '決済の画面で動くプログラムを、数えて見張る', sum: '広告や計測の部品も対象にする',
        decide: '決済の画面で動いてよいプログラムを一覧にし、理由と担当を書きます。変わったら知らせ、一覧にない物は動かしません。',
        why: ['入力した番号を、画面の上で横から写し取る攻撃があります。自社のサーバーは壊れず、売上も普通に立つので、気づくのが遅れます。'],
        basis: [B('pci-skim', '記事の本文', 'PCI DSS の要件 6.4.3 と 11.6.1 が、画面からの盗み取りに向けたものだと説明し、手引きを公開しています。', 'info', '2つの要件を、画面の見張りの出発点にしました。'), B('pci-dss', '要件 6.4.3（PDF 157〜158ページ）', '決済の画面で動くプログラムについて、許可した物かと、書き換えられていないことを確かめ、要る理由を付けた一覧を保つよう求めています。', 'must', '決済の会社が出す枠の中のプログラムは、その会社の受け持ちです。枠を置いた自社のページの部品は、自社で管理します。'), T('T1059.007', 'JavaScript', 'JavaScript を悪用する手口を載せています。', '自社が入れた部品が、相手の会社で書き換えられる場合も含めました。'), B('card-gl', '5-2-2-1 c（PDF 34〜35ページ）', '番号を持たないネットの店でも漏えいが起きているとし、持つかどうかによらず、管理の画面の守り、弱点の診断、マルウェアの対策などを全部行うよう求めています。', 'must', '画面の見張りは、この対策に足す物です。代わりにはなりません。')],
        risk: '広告の担当が、急いで部品を足します。足す申請を1日で返せるようにしないと、守られません。' },
      { ic: 'people_queue', p: ['p-cdn', 'p-ddos'], from: 'cloud', if: W('HTTPS', '順番の番号', 'biz', '偽造できない、期限つきの番号', '混む日だけ', 'サーバーに届く人数を、さばける数に保つためです。'),
        key: 'queue', t: '混む日の待合室', s: '順番に通す', title: '混む日は、入口で順番を待ってもらう', sum: '全部を受けて倒れるより、待たせる',
        decide: '特売の日は、入口で順番の番号を配り、さばける人数だけを中へ通します。すでに買い物の途中の人は、優先します。',
        why: ['サーバーを増やしても、決済の会社や在庫の仕組みが先に詰まります。いちばん細い所に合わせて、入口で絞ります。', '自動で買い占める相手も、同じ場所で見分けられます。'],
        basis: [S('SC-5(2) Capacity, Bandwidth, and Redundancy', '容量などの余裕を管理し、大量の通信の影響を抑えるよう求めています。', '余裕を増やすことと、入口で絞ることを組み合わせました。'), own('待合室の仕組みは、本教材の設計です。')],
        risk: '待合室そのものが止まることがあります。止まったら全員を通すか、閉じるかを先に決めます。' }
    ],
    change: [
      { key: 'c-net', at: 'sase', title: '店の網は、種類で3つに分ける', sum: 'レジ・業務・客の無線', decide: 'レジと支払いの端末、店の業務、客の無線を別にします。冷蔵庫やカメラなどの機器は、レジと同じ網に置きません。',
        why: ['店の機器は、設備の会社が入れます。更新もされません。レジと同じ網にあると、冷蔵庫の管理の口からレジに届きます。'], basis: S('SC-7(21) Isolation of System Components', '重要な業務を支える部品を、境界の仕組みで分けるよう求めています。', 'レジと支払いの端末を、その部品に選びました。'), risk: '店の改装で、線の差し間違いが起きます。本社から、つながった機器の種類を見えるようにします。' },
      { key: 'c-part', at: 'u-vendor', title: '出店者には、自分の店の分だけ見せる', sum: '出店者の端末は、守れない前提', decide: '出店者の画面は、自分の注文だけを出します。客の連絡先は、発送に要る間だけ見せます。',
        why: ['出店者は小さな会社も多く、端末の守りを求めにくい相手です。奪われたときに見える量を、先に小さくします。'], basis: S('AC-6 Least Privilege', '仕事に要る範囲の権限だけを許すよう求めています。', '範囲を「店」と「発送までの日数」で決めました。'), risk: '出店者を装って客に連絡する詐欺が残ります。やり取りは、自社の画面の中に限ります。' },
      { key: 'c-soc', at: 'mgmt-soc', title: '不正の担当と SOC を、同じ画面に', sum: '売上の異常も、攻撃の兆し', decide: 'ログインの失敗、住所の変更、ポイントの利用、返品の数を、1つの画面に並べます。',
        why: ['攻撃は、技術の記録では「正しいログイン」に見えます。不正の担当は売上の異常に先に気づきますが、SOC に伝える道がないと、つながりません。'], basis: [S('SI-4 System Monitoring', '攻撃の兆しを見つけるように、見張ることを求めています。', '売上と返品の数を、兆しに加えました。'), B('card-gl', '5-2-2-2 ②（PDF 40ページ）', 'ネットの店は、自社での不審なカードの利用をつかむよう努め、カード会社や決済の会社と速やかに情報を共有するよう努めるとしています。', 'should', '画面の知らせの送り先に、カード会社の窓口も入れます。')], risk: '特売の日は、全部の数が増えます。去年の同じ日と比べる線を持ちます。' }
    ],
    keep: [
      { key: 'k-store', at: 'store', title: '本社もネットも止まっても、店は開く', sum: 'レジ・値段・現金の3つで続ける', decide: '本社の認証と在庫の仕組みが止まっても、店は1日売れるようにします。',
        why: ['ネットの店が攻撃で止まる日は、店に客が来ます。両方を一緒に止めないことが、売上の備えになります。'], basis: [S('CP-10 System Recovery and Reconstitution', '分かっている状態へ、決めた時間のうちに戻せるようにするよう求めています。', '戻るまで1日かかる想定で、店の側の備えを決めました。')], risk: '在庫が合わなくなります。戻った後に数え直す人の時間も、計画に入れます。' },
      { key: 'k-pay', at: 'token', title: '決済の会社が止まったら、別の払い方へ', sum: '注文は受け、支払いを後にする', decide: '決済の会社を2社用意するか、注文だけを受けて後で払ってもらう画面を用意します。',
        why: ['カードを持たない設計は、相手の会社に頼る設計でもあります。頼った先が止まる日を、先に決めておきます。'], basis: [S('SA-9 External System Services', '外の会社のサービスに、求める守りを果たさせ、見張るよう求めています。', '止まったときの条件も、契約の中に入れます。')], risk: '後払いの画面は、詐欺に使われます。金額の上限と、初めての客への制限を付けます。' }
    ],
    note: '倉庫と配送の仕組みは、鉄道・物流・海運の設計にまとめました。',
    overview: { title: '「守る」の前に「持たない」を考える', decide: 'カード番号・要らない顧客の項目・古い会員の情報の順に、持つ物を減らします。残った物に、守る手間を集めます。',
      why: ['小売の利益は薄く、守る費用を多くは掛けられません。持つ物が半分になれば、漏れる量も点検の手間も半分になります。', '「いつか使うかもしれない」が最も高くつきます。使った記録のない項目から消します。'],
      basis: [L('l-privacy', 'Mp-Ch_4-Se_2-At_22', '第22条', '使う必要がなくなった個人データを、遅れずに消すよう努めることを求めています。', '消すことを、設計の最初の作業にしました。', 'should'), own('減らす順番は、本教材の設計です。')],
      alts: [{ opt: 'カード番号を自社で持ち、強く守る', why: '決済の会社を自由に替えられます。守る範囲と点検の費用が大きく増えるので、決済が本業の会社に向きます。' }], risk: '減らすと、分析の担当が困ります。個人が分からない形にした数字を、別に渡します。' },
    body: [...impact('業務', [
      ['ネットの注文', '売上が消える。特売の日は取り戻せない', '何を買ったかが漏れる', '値段や送り先が変わる'],
      ['店のレジ', '{{store|手元の値段の表}}がなければ売れない', '売上の数字が漏れる', '値引きや返品の不正'],
      ['カードの支払い', '現金の客だけになる', 'カードの番号が売られる。{{token|持たない}}のが最も効く', '{{script|決済の画面}}が、番号を別の所へ送る'],
      ['会員とポイント', '数時間は待てる', '使い回しのパスワードが、ほかの店で試される', 'ポイントを使われる。{{idshop|客の財布}}と同じ']
    ]), { h: '小さなネットの店では' }, { p: '出来合いの店の仕組みを使う場合も、{{idshop|顧客の ID}}と{{script|決済の画面の部品}}は自分の仕事として残ります。カード番号を持たない店でも、管理の画面の多要素認証と、定期の弱点の診断が要ります。使っていない部品と、終わった広告の印を消すだけでも、危ない場所が減ります。' }]
  });

  ARCH.sheet({
    id: 'retail-core', page: 'industries', industry: 'retail', no: 'I-55-1', title: 'カード番号の道だけを、自社の外に出す', short: '構成図',
    lead: '見てほしいのは、図の外側を回って、客から{{rc-pay|決済の会社}}へ直接向かう線です。自社の{{rc-shop|買い物の画面}}には、引き換えの番号しか戻りません。',
    overview: { title: '3つの流れを、交わらせない', decide: 'カード番号、顧客の ID、商品と在庫の3つの流れを、別の道と別の権限にします。',
      why: ['3つを1つのデータベースに入れると、最も弱い画面の権限で全部が見えます。難しい攻撃を使わなくても、広すぎる権限があれば漏れます。'], basis: [S('AC-4 Information Flow Enforcement', '承認した方針に沿って、情報の流れを制御するよう求めています。', '情報の種類ごとに、道を分けました。'), own('3つに分けたのは、本教材の設計です。')], risk: '1つの注文を調べるのに、3か所を見ることになります。注文の番号だけを共通にし、中身は写しません。' },
    figure: { w: 860, h: 480,
      zones: [{ id: 'o', x: 8, y: 8, w: 140, h: 464, t: '外の相手', ic: 'people' }, { id: 'e', x: 212, y: 8, w: 292, h: 226, t: 'ネットの店（クラウド）', ic: 'cart', tone: 'central' }, { id: 's', x: 212, y: 254, w: 292, h: 218, t: '店の中', ic: 'building_shop' }, { id: 'p', x: 568, y: 8, w: 284, h: 464, t: '裏側の仕組みと相手', ic: 'server' }],
      nodes: [
        { id: 'cus', x: 16, y: 46, w: 124, h: 78, t: '客', ic: 'person', p: ['cust'], item: 'rc-id' },
        { id: 'tag', x: 16, y: 142, w: 124, h: 78, t: '広告・計測の\n会社', ic: 'megaphone_loud', p: ['p-partner'], item: 'rc-script' },
        { id: 'sel', x: 16, y: 384, w: 124, h: 78, t: '出店者', ic: 'people_team', p: ['vendor'], s: '自分の店だけ', item: 'rc-seller' },
        { id: 'gate', x: 220, y: 46, w: 124, h: 78, t: '入口と待合室', ic: 'people_queue', p: ['pub', 'p-bot'], tone: 'add', item: 'rc-queue' },
        { id: 'shop', x: 372, y: 46, w: 124, h: 78, t: '買い物の画面', ic: 'cart', p: ['p-bizapp'], item: 'rc-shop' },
        { id: 'scr', x: 220, y: 142, w: 124, h: 78, t: '画面の見張り', ic: 'code', p: ['p-fim'], s: '部品を数える', tone: 'add', item: 'rc-script' },
        { id: 'id', x: 372, y: 142, w: 124, h: 78, t: '顧客の ID', ic: 'person_accounts', p: ['ciam'], tone: 'add', item: 'rc-id' },
        { id: 'pos', x: 220, y: 292, w: 124, h: 78, t: '店のレジ', ic: 'building_shop', p: ['field'], s: '切れても売る', tone: 'keep', item: 'rc-store' },
        { id: 'term', x: 372, y: 292, w: 124, h: 78, t: '支払いの端末', ic: 'payment', p: ['p-sensor'], s: '読んだら暗号化', item: 'rc-pay' },
        { id: 'iot', x: 220, y: 384, w: 124, h: 78, t: '冷蔵庫・カメラ', ic: 'video', p: ['p-sensor'], s: '別の網に置く', item: 'rc-store' },
        { id: 'pay', x: 576, y: 292, w: 124, h: 78, t: '決済の会社', ic: 'wallet_credit_card', p: ['p-net'], s: '番号を持つ', tone: 'add', item: 'rc-pay' },
        { id: 'ord', x: 576, y: 46, w: 124, h: 78, t: '注文と在庫', ic: 'box', p: ['p-bizdb'], s: '引き換えの番号', item: 'rc-shop' },
        { id: 'cdb', x: 576, y: 142, w: 124, h: 78, t: '顧客の情報', ic: 'database', p: ['p-bizdb'], s: '要る項目だけ', item: 'rc-data' },
        { id: 'mon', x: 720, y: 142, w: 124, h: 78, t: '不正と攻撃の\n見張り', ic: 'data_bar_vertical', p: ['p-siem'], item: 'rc-mon' },
        { id: 'sp', x: 576, y: 384, w: 124, h: 78, t: '出店者の画面', ic: 'desktop', p: ['b2b'], item: 'rc-seller' },
        { id: 'bk', x: 720, y: 46, w: 124, h: 78, t: '消せない写し', ic: 'archive', p: 'p-immut', tone: 'add', item: 'rc-rec' }
      ],
      edges: [{ from: 'cus', to: 'gate', lab: 'HTTPS', if: 'web' }, { from: 'gate', to: 'shop', if: 'web' }, { from: 'shop', to: 'id', kind: 'auth', if: 'oidc' }, { from: 'shop', to: 'ord', lab: 'HTTPS', if: 'ord' }, { from: 'id', to: 'cdb', if: 'cdb' }, { from: 'tag', to: 'scr', kind: 'mgmt', if: 'tag' }, { from: 'scr', to: 'gate', kind: 'mgmt', if: 'csp' }, { from: 'cdb', to: 'mon', kind: 'mgmt', if: 'log' }, { from: 'ord', to: 'bk', if: 'bk' }, { from: 'pos', to: 'term', if: 'amt' }, { from: 'term', to: 'pay', lab: 'TLS', if: 'card' }, { from: 'cus', to: 'pay', fs: 'l', ts: 'r', via: [[2, 85], [2, 477], [718, 477], [718, 331]], if: 'card' }, { from: 'sel', to: 'sp', fs: 'r', ts: 'l', via: [[180, 423], [180, 468], [540, 468], [540, 423]], if: 'sel' }],
      ifs: { web: W('HTTPS', '商品の画面と注文', 'biz', '攻撃と自動操作の見分け', '常時', 'だれでも使える方式だけにします。'), oidc: W('OIDC', '本人の確認の結果', 'id', 'パスキーか追加の確認', 'ログインのたび', '画面の側に、パスワードを渡しません。'), ord: W('HTTPS', '注文と引き換えの番号', 'biz', '注文の仕組みの権限だけ', '注文のたび', 'カード番号の欄を、最初から作りません。'), cdb: W('TLS', '顧客の項目', 'biz', '本人の ID と結び付ける', '画面を開くたび', '全員の一覧を、画面から引けなくします。'), tag: W('HTTPS', '画面に入る他社のプログラム', 'ctl', '一覧にある物だけを動かす', '見るたび', '相手の会社の侵害を、画面で止めます。'), csp: W('HTTPS', '動いてよい部品の一覧', 'ctl', '変更は別の人が認める', '変えるとき', '決済の画面には、いちばん短い一覧を使います。'), log: W('syslog', 'ログイン・変更・利用の記録', 'log', 'TLS で送る', '常時', '不正の担当と同じ画面で見ます。'), bk: W('TLS', '注文の写し', 'biz', '期間が過ぎるまで消せない', '毎時', '特売の日の注文を失わないためです。'), amt: W('現場の通信', '払う金額だけ', 'biz', '店の中の決めた線', '支払いのたび', 'レジに、カード番号を戻しません。'), card: W('TLS', 'カード番号', 'biz', '自社では復号できない', '支払いのたび', '自社の仕組みを、番号の通り道から外します。'), sel: W('HTTPS', '自分の店の注文', 'biz', '出店者ごとの ID と多要素認証', '常時', '出店者の端末を、社内の網につなぎません。') },
      note: '外側を回る線は、客の画面から決済の会社へ、カード番号が直接届く道です。' },
    items: {
      'rc-pay': I(1, 'カード番号は、決済の会社にだけ渡す', '漏れて困る物を、持たない', '客の画面では決済の会社の枠に、店では暗号化する端末に入れてもらい、自社には引き換えの番号だけを戻します。', '番号を一瞬でも通すと、記録や障害の調査の写しに残ることがあります。通さないのが、唯一の確かな方法です。', [L('l-card', 'Mp-Ch_3_4-Se_1-At_35_16', '第35条の16', '番号の適切な管理のために必要な措置を求めています。', '通さない形にすれば、自社で守る範囲が最も小さくなります。'), B('pci-faq', 'FAQ 1588 の答え', '決済を外へ任せた店でも、自社のページを盗み取りの攻撃から守るか、決済の会社の確認を得ることを、条件として説明しています。', 'info', '「任せたから終わり」ではない、と読みました。'), B('pci-dss', '要件 12.8.5（PDF 325ページ）', 'どの要件を委託先が受け持ち、どれを自社が受け持つかを、情報として残すよう求めています。', 'must', '決済の会社との契約に、分担の表を付けます。'), B('card-gl', '5-2-2-1 a（PDF 33ページ）', '番号が店の機器を通る形では、意図せず番号を保存することがあり、過去の漏えいの多くがこの形の店で起きたとしています。事故の後で、通る形だったと気づく店もあるとしています。', 'info', '自社がどちらの形かを、最初に確かめます。'), B('card-gl', '5-2-3-1（PDF 41ページ）', '電話などで注文を受ける店にも、非保持化か PCI DSS への準拠を求めています。決済専用の端末から外部の処理センターなどへ直接送る形は、非保持化に当たるとしています。', 'must', '電話の注文の番号を、自社のパソコンに打ち込まない理由です。')], '電話の注文で、番号を聞くことがあります。自社の注文の画面には打ち込まず、決済専用の端末へ直接入れます。', [['決済の会社の画面へ、客を移す', '自社の画面の部品の影響を受けにくくなります。小さな店では、こちらを先に選びます。']]),
      'rc-script': I(2, '決済の画面では、他社の部品を最小に', '動いてよい物を、理由つきで数える', '決済の画面では、広告と計測の部品を外します。残す物は、理由・担当・変わったときの知らせを決めます。', 'どの部品も、客の入力を読める力を持ちます。便利な部品1つの会社が侵害されれば、全部の客の番号が写されます。', [B('pci-dss', '要件 11.6.1（PDF 292〜293ページ）', '客の画面に届いた決済のページを調べ、許していない変更を担当者に知らせる仕組みを求めています。調べる間隔は、週に1回以上か、自社のリスクの分析で決めた間隔です。', 'must', '一覧に加えて、変わったら知らせる仕組みを置く理由です。2025年3月31日の後は、必須の扱いです。'), S('CM-8 System Component Inventory', '部品の一覧を作り、保つよう求めています。', '客の画面で動く他社のプログラムも、部品に数えました。'), B('card-gl', '5-2-2-1 c ①（PDF 35ページ）', 'システムの管理の画面について、接続元の制限、2段階か多要素の認証、10回以下の失敗でのロックを求めています。', 'must', '画面の部品を書き換えられる管理の画面に、最初に当てます。')], '自分は変えていないのに、相手の会社が中身を変えます。中身の要約値を固定するか、変わったら止めます。', [['決済の画面だけ、別の住所に分ける', '部品が紛れ込みにくくなります。作り直せる時期なら、この形が最もよいです。']]),
      'rc-id': I(3, '顧客の ID は、動かす時に確かめる', '入る時より、変える時', 'ログインは軽くし、住所・支払い・ポイントを動かす時に、もう一度確かめます。変更は、前の連絡先にも知らせます。カードの支払いには、カード会社が本人を確かめる EMV 3-D セキュアを使います。', '入口を重くすると、買う人が減ります。盗む側が必ず通る「変更」に、重さを移しました。', [L('l-card-r', 'Mp-Ch_6-Se_2-At_133_14', '第133条の14', 'カードの利用が、本人によるものかを適切に確かめることなどを、不正利用を防ぐ基準として定めています。', 'カードに限らず、ポイントの利用にも当てました。'), B('card-gl', '5-2-2-2 ⅲ（PDF 38ページ）', 'ネットの店に EMV 3-D セキュアの導入を求め、原則として支払いのたびに認証するとしています。ほかの対策の中身に応じて、カードの登録のときや、店が危険と見たときに認証する運用も認めています。', 'must', 'カードの支払いの確認はここに任せ、自社の追加の確認は、住所とポイントに絞ります。'), B('card-3ds', 'EMV 3-D セキュアの運用（PDF 22〜23ページ）', '店が危険と見たときだけ認証する形には、決済の前・時・後のすべてで対策を行うこと、24時間365日の体制、契約するすべてのカード会社と決済代行の了解を条件に挙げています。', 'must', 'この条件をそろえられない店は、支払いのたびに認証する形を選びます。'), B('sp800-63b', '2章の各レベル', '守りたい強さに応じて、認証のレベルを選ぶ考え方を示しています。', 'info', '見るだけと、動かす時で、レベルを分けました。', { sec: 'AAL_SEC4' })], '家族で1つの ID を使う客がいます。知らせが多すぎると見なくなるので、お金と住所に絞ります。', [['全員に、毎回の追加の確認を求める', '守りは強くなります。高い商品だけを売る店なら選べます。']]),
      'rc-queue': I(4, '入口で、人と自動操作を見分ける', '止まる原因を、入口で減らす', '通信の量、失敗の数、動きの不自然さを見て、待合室へ回すか、断るかを決めます。', 'サーバーを増やして受けると、攻撃の分まで費用を払います。買い占めの自動操作が、本当の客を締め出します。', [T('T1499', 'Endpoint Denial of Service', 'サービスを使えなくする手口を載せています。', '在庫の検索のような、重い機能を狙うものも含めて考えました。'), B('az-bot', '概要', '既知の悪い自動操作を、分類して止めたり記録したりできると説明しています。', 'info', '最初の1週間は記録だけにし、間違いを数えます。')], '目の見えない人が使う道具などを、誤って止めることがあります。断るときに、別の連絡先を出します。', [['絵を選ばせて、人かを確かめる', '入れるのは簡単です。客の手間が増え、突破する業者もいます。疑わしいときだけに使います。']]),
      'rc-shop': I(5, '買い物と注文を、間に列を置いてつなぐ', '在庫が遅れても、画面は動く', '注文はいったん列に入れ、在庫と支払いを順に処理します。値段は、画面ではなく注文の側で確かめます。', '画面から来た値段を信じると、書き換えられて安く買われます。在庫の仕組みが遅い日も、注文を失わずに済みます。', [S('SI-10 Information Input Validation', '入力された情報が、正しいかを確かめるよう求めています。', '値段・数量・割引を、注文の側で計算し直します。'), T('T1565.001', 'Stored Data Manipulation', '保管されたデータを書き換える手口を載せています。', '値段の表の変更は、別の人の承認を付けます。')], '列にたまった注文が、在庫より多くなることがあります。後で断る条件を、画面に先に書きます。'),
      'rc-store': I(6, '店は、直せる人がいない前提で作る', 'レジと、ほかの機器を離す', '店の機器は、差し込めば本社の設定が入る形にします。レジ、業務、客の無線、設備の機器を別の網にします。', '店長は、値引きの相談のほうが大事な仕事です。難しい操作を求めると、守られません。', [S('IA-3 Device Identification and Authentication', '接続する前に、機器を一意に識別し認証するよう求めています。', '証明書のない機器は、客の無線にだけつながるようにします。'), S('CP-9(3) Separate Storage for Critical Information', '重要な情報の写しを、別の場所などに保管するよう求めています。', '値段の表の写しを、店に置く理由です。'), B('pci-dss', '4章 Segmentation（PDF 16ページ）', 'カードの環境をほかの網と区切ることは、要件ではないものの、強く勧めるとします。区切りが足りなければ、網の全体が評価の対象になるとします。', 'should', '客の無線や冷蔵庫を、支払いの端末と同じ網に置かない理由の1つです。'), B('card-gl', '5-2-1-2（PDF 29ページ）', '店で売る加盟店に、支払いの端末をすべて IC 対応にするよう求めています。', 'must', '閉店や改装のときに、古い端末が残っていないかを数えます。')], '閉店した店の機器が、倉庫に残ります。店を閉める手順に、機器の証明書を止める行を入れます。', [['店には画面だけを置き、全部を本社で動かす', '店に情報が残りません。回線が切れると売れないので、大きな駅の中など、回線を2本引ける店に限ります。']]),
      'rc-seller': I(7, '出店者は、見える量で守る', '1社が奪われても、その店の分だけ', '出店者ごとの ID と多要素認証を求め、見える注文を自分の店と、発送までの日数に限ります。', '出店者を選ぶ審査で、端末の守りまでは確かめられません。奪われる前提で、見える量を決めます。', [T('T1078', 'Valid Accounts', '正しいアカウントを使う手口を載せています。', '出店者のアカウントで、客の連絡先を集める場面に当てはめました。'), S('AC-6 Least Privilege', '仕事に要る範囲の権限だけを許すよう求めています。', '発送が終わったら、住所を隠します。')], 'まとめて書き出す機能が、抜け道になります。件数の上限と、書き出した記録を残します。', [['出店者に、注文の一覧を毎日送る', '相手の作業は楽です。送った後は守れません。大きな出店者とは、API でつなぎます。']]),
      'rc-data': I(8, '顧客の情報は、分けて、隠して、消す', '管理者も、全員分を一度に引けない', '連絡先と買った物を別の場所に置き、社内の画面では一部を隠します。使わなくなった会員の情報は、期限で消します。', '社員や委託先の持ち出しは、正しい権限で起きます。1回に引ける量を小さくすると、被害も小さくなります。', [L('l-privacy', 'Mp-Ch_4-Se_2-At_23', '第23条', '個人データの、漏えいなどを防ぐための安全管理の措置を求めています。', '一度に引ける件数の上限を、措置の1つにしました。'), T('T1530', 'Data from Cloud Storage', 'クラウドの保管場所から、データを取り出す手口を載せています。', '分析のために置いた写しが、狙われやすい場所です。')], '分析の道具に、元の情報の写しが作られます。写しの置き場所を1つに決め、期限を付けます。'),
      'rc-mon': I(9, '売上の異常と、攻撃の記録を並べる', '特売の日は、線を引き直す', 'ログイン、変更、ポイント、返品、値引きの数を、時間ごとに並べ、去年の同じ日と比べます。', '技術の記録だけでは正しい操作に見える被害が、この事業では多くなります。', [S('SI-4 System Monitoring', '攻撃の兆しを見つけるように、見張ることを求めています。', '兆しを、技術の記録と売上の数の両方で決めました。'), B('card-gl', '5-2-2-2 ⅴ（PDF 39〜40ページ）', 'カード会社1社がつかむ不正利用の額が、3か月続けて50万円を超えた店を「不正顕在化加盟店」とし、動きの分析、送り先の確認、発送の停止や保留などの対策を足すか、今の対策を強めるよう求めています。', 'must', 'カード会社から聞く不正の額を、月ごとの線にして、同じ画面に並べます。')], '数の線は、すぐ古くなります。特売の計画が決まったら、線も一緒に引き直します。', [['機械学習で、自動で見つける', '細かい変化を拾えます。理由が分からないと、店の人に説明できません。人が見る線と併せて使います。']]),
      'rc-rec': I(10, '復旧は、注文を失わないことを先に', '時期で、目標の時間を変える', '注文と支払いの記録は、失う量を数分以内にします。止まってよい時間は、ふだんは数時間、特売の日は30分以内を目安にします。', '注文を失うと、払った客に商品が届きません。止まることより、信用を失います。', [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間と時点を、業務への影響から決める考え方を示しています。', 'info', '時期で2つの目標を持つのは、本教材の設計です。時間は例です。')], '特売の前の週は、変更を止めます。急ぎの弱点の修正だけは、別の承認で通します。', [['2つの地域で、常に両方を動かす', '最も短く戻せます。在庫の数を合わせるのが難しくなります。売上の大きい会社が、注文だけに使います。']])
    }
  });

  ARCH.sheet({
    id: 'retail-threat', page: 'industries', industry: 'retail', no: 'I-55-2', title: '5つの盗み方を、早い順に見つける', short: '攻撃と、止める場所',
    lead: '小売の攻撃は、お金に変わる速さが違います。{{rt-skim|画面での写し取り}}は、気づくまでが長いので、見つける仕組みを先に置きます。',
    overview: { title: '気づくまでの長さで、力の配分を決める', decide: '被害の大きさだけでなく、「気づくまでに何日かかるか」で並べ、長いものから見つける仕組みを足します。', why: ['止まる攻撃は、だれでもすぐ気づきます。写し取りや情報の持ち出しは、外から知らされるまで分からないことがあります。そこに先に手をかけます。'], basis: [own('並べ方と日数の目安は、本教材の設計です。')], risk: '組み合わせて使われます。大量の通信で騒がせている間に、別の所で盗む場合もあります。' },
    figure: { type: 'matrix', cols: ['盗み方', '気づくまで', '最初に出る兆し', '止める場所'], rows: [
      { item: 'rt-skim', ic: 'code', cells: ['決済の画面で写し取る', '長い', '画面の部品が変わる', '部品の一覧と、変化の知らせ'] },
      { item: 'rt-data', ic: 'database', cells: ['顧客の情報を引き出す', '長い', '1人が引く件数が増える', '件数の上限と、分けた置き場'] },
      { item: 'rt-ato', ic: 'person_accounts', cells: ['顧客の ID を乗っ取る', '数日', '失敗の増加と、住所の変更', '変更の時の、もう一度の確認'] },
      { item: 'rt-bot', ic: 'bot', cells: ['買い占め・割引の悪用', '数時間', '同じ動きの注文が並ぶ', '入口の見分けと、数の上限'] },
      { item: 'rt-ransom', ic: 'lock_closed', cells: ['仕組みを人質に取る', 'すぐ', '倉庫と店の画面が開かない', '区画と、消せない写し'] }
    ] },
    items: {
      'rt-skim': I(1, '写し取り：画面の側から見る', '改ざんされても、売上は普通に立つ', '客の画面で動く部品を外から見て、一覧と違えば決済を止めます。', '自社のサーバーの記録には何も残りません。客のカードの会社から知らされて、初めて分かることがあります。', [T('T1189', 'Drive-by Compromise', '見る人が普通に訪れる Web サイトを使う手口を載せています。', '自社のサイトが、客を襲う場所にされると読みました。'), B('pci-skim', '記事の本文', '画面からの盗み取りを防ぐための要件の手引きを公開しています。', 'info', '見張りを足す順番を、いちばん先にしました。'), B('card-gl', '1-1（PDF 9ページ）', '最近の番号の漏えいは、番号を持たないネットの店で、Web サイトの弱点などを突かれたものが中心だとしています。', 'info', '番号を持たない店でも、この行を外せません。')], '一部の客にだけ出す攻撃があります。時間と端末を変えて、何度も見ます。', [['月に1回、人が見る', '費用はかかりません。1か月分が盗まれます。決済の画面が1つだけの店の、最初の一歩です。']]),
      'rt-data': I(2, '引き出し：1回の件数で見る', '漏れると、詐欺の材料になる', '1人が引いた件数、夜の利用、書き出しの回数で知らせを出します。', '名前と買った物がそろうと、本物らしい詐欺の連絡が作れます。漏えいの後に、客の被害が続きます。', [T('T1213', 'Data from Information Repositories', '保管場所から価値のある情報を集める手口を載せています。', '分析の道具の画面も、見張る対象にします。'), L('l-privacy-r', 'Mp-At_8', '第8条', '知った後に速やかに報告し、30日以内（不正の目的のおそれがある場合は60日以内）に、改めて報告するとします。', '件数を早く答えられるように、引いた記録を残します。')], '少しずつ引く相手には、1回の線が効きません。1か月の合計でも見ます。'),
      'rt-ato': I(3, '乗っ取り：変更の後に、使われる', '入られてから、使われるまでに間がある', '住所と連絡先が変わった後の数日は、高い買い物とポイントの利用を確かめます。', '盗む側は、受け取れる住所に変えてから使います。変更と利用の間が、止められる時間です。', [T('T1110.004', 'Credential Stuffing', '別の所で漏れた資格情報の組を試す手口を載せています。', '1つの相手から多くの名前を試す動きを、入口で見ます。'), B('aws-atp', '概要', '失敗した試みの多い接続を見て、一時的に止められると説明しています。', 'info', '入口の見分けの例です。'), B('card-gl', '5-2-2-2 ⅳ（PDF 39ページ）', '優先して入れるのが望ましい対策に、不審な接続元の制限、多要素認証、試行の回数の制限、変更したときのメールや SMS の知らせなどを挙げています。', 'should', '知らせは変更の直後に出し、使われるまでの間に本人が気づけるようにします。')], '客の引っ越しと重なります。止めるのではなく、確かめる形にします。', [['被害の後に、ポイントを返す', '客は助かります。何度も狙われるので、止める仕組みと両方が要ります。']]),
      'rt-bot': I(4, '買い占め：1人あたりの数で止める', '攻撃とは呼べない動きもある', '同じ住所・同じ支払いの数に上限を付け、入口で自動操作を見分けます。', '法律に触れない買い方もあります。技術だけで決めず、売る条件として先に書きます。', [own('上限を条件として書く設計は、本教材の判断です。'), S('SC-5(2) Capacity, Bandwidth, and Redundancy', '容量などの余裕を管理して、大量の通信の影響を抑えるよう求めています。', '売り出しの瞬間に、余裕を使い切られないようにします。'), B('card-gl', '5-2-2-1 c（PDF 34〜35ページ）', '大量のカード番号を機械的に試し、使える番号を探す手口が続いているとし、ネットの店に対策を1つ以上入れるよう求めています。速さや連続した動きが、本物の買い物と違うとしています。', 'must', '入口で同じ動きを見分ける仕組みを、買い占めと番号の試しの両方に使います。')], '住所を少しずつ変えて、数をごまかします。発送の前に、似た住所を並べて見ます。', [['抽選で売る', '速さの競争がなくなります。人気の商品なら、最も公平で守りやすい方法です。']]),
      'rt-ransom': I(5, '人質：店・ネット・倉庫を一緒に止めない', '止まると、食品は捨てることになる', '店、ネットの店、倉庫を別の区画にし、管理の権限も分けます。写しは、消せない所に置きます。', '3つが同じ管理の仕組みにつながっていると、1か所の侵害で全部が止まります。売る場所が1つでも残れば、会社は続きます。', [T('T1486', 'Data Encrypted for Impact', 'データを暗号化して使えなくする手口を載せています。', '広がりを、3つの区画の境で止めます。'), S('CP-9(8) Cryptographic Protection', '写しを、許可なく読まれ、変えられないように、暗号の仕組みで守るよう求めています。', '消せないことと、読まれないことの両方を条件にしました。')], '倉庫が止まると、店に商品が届きません。3日分の発注を、電話で出す手順を残します。', [['全部を同じクラウドに置き、クラウドに任せる', '機械の故障には強くなります。管理の権限を奪われると、一緒に止まります。契約を分けることが条件です。']])
    }
  });

  ARCH.sheet({
    id: 'retail-place', page: 'industries', industry: 'retail', no: 'I-55-3', title: '混む日に伸ばす部分だけ、クラウドで増やす', short: 'クラウドの置き分け',
    lead: '店に残す物は小さくし、{{rp-edge|入口}}と{{rp-app|買い物の画面}}は伸び縮みさせます。{{rp-order|注文の記録}}は、伸ばさずに守ります。',
    overview: { title: '伸ばす物と、伸ばさない物を分ける', decide: '画面と検索は自動で増やし、注文と支払いは、列で受けて一定の速さで処理します。', why: ['全部を自動で増やすと、記録の整合が崩れます。伸びない部分を先に決め、その速さに入口を合わせます。'], basis: [own('伸ばす物の分け方は、本教材の設計です。'), S('SC-5(2) Capacity, Bandwidth, and Redundancy', '容量などの余裕を管理するよう求めています。', '余裕を持つ場所を、入口と画面に絞りました。')], alts: [{ opt: '混む日の量に合わせて、手元に設備を持つ', why: '費用が読めます。1年の大半は余ります。量が毎日ほぼ同じ、会員制の店なら選べます。' }], risk: '自動で増えると、攻撃の分の費用も増えます。1日の上限と、知らせる金額を先に決めます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS', '店と倉庫に残す', [['店のレジと、値段の表', 'rp-own'], ['支払いの端末', 'rp-own'], ['店ごとの回線の装置', 'rp-line']], [
        { id: 'cf', at: [0, 0], t: 'Amazon CloudFront', ic: 'aws:Amazon-CloudFront', s: '入口', item: 'rp-edge' }, { id: 'waf', at: [1, 0], t: 'AWS WAF', ic: 'aws:AWS-WAF', s: '自動操作も見る', item: 'rp-edge' }, { id: 'cog', at: [2, 0], t: 'Amazon Cognito', ic: 'aws:Amazon-Cognito', s: '顧客の ID', item: 'rp-id' },
        { id: 'api', at: [0, 1], t: 'API Gateway', ic: 'aws:Amazon-API-Gateway', s: '買い物の画面', item: 'rp-app' }, { id: 'ddb', at: [1, 1], t: 'Amazon DynamoDB', ic: 'aws:Amazon-DynamoDB', s: '注文の記録', item: 'rp-order' }, { id: 'gd', at: [2, 1], t: 'Amazon GuardDuty', ic: 'aws:Amazon-GuardDuty', s: '異常の検知', item: 'rp-mon' }
      ], W('相互 TLS', '売上・在庫・値段の表', 'biz', '店ごとの証明書', '数分ごと', '店から張る向きだけにし、店の側に入口を作りません。'), icoAws) },
      { t: 'Azure', figure: place('Azure', '店と倉庫に残す', [['店のレジと、値段の表', 'rp-own'], ['支払いの端末', 'rp-own'], ['店ごとの回線の装置', 'rp-line']], [
        { id: 'cf', at: [0, 0], t: 'Azure Front Door', ic: 'az:Front-Door-and-CDN-Profiles', s: '入口と検査', item: 'rp-edge' }, { id: 'cog', at: [1, 0], t: 'Entra External ID', ic: 'az:External-Identities', s: '顧客の ID', item: 'rp-id' }, { id: 'api', at: [2, 0], t: 'API Management', ic: 'az:API-Management-Services', s: '買い物の画面', item: 'rp-app' },
        { id: 'ddb', at: [0, 1], t: 'Azure Cosmos DB', ic: 'az:Azure-Cosmos-DB', s: '注文の記録', item: 'rp-order' }, { id: 'gd', at: [1, 1], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '横断の検知', item: 'rp-mon' }
      ], W('相互 TLS', '売上・在庫・値段の表', 'biz', '店ごとの証明書', '数分ごと', '店から張る向きだけにし、店の側に入口を作りません。'), icoAz) }
    ] },
    items: {
      'rp-own': I(1, '店に残すのは、売るための最小', '直せる人がいない場所に、多くを置かない', 'レジ、値段の表、支払いの端末だけを店に置きます。客の情報は店に残しません。', '店の機器は盗まれることもあります。売るために要る物だけなら、なくしても漏れません。', own('本教材の設計です。店の中で調理や調剤をする場合は、その記録を足します。'), '会員の割引は、つながらないと確かめられません。切れたときの割引の扱いを、店に貼っておきます。', [['店ごとに小さなサーバーを置く', '切れても全部の機能が動きます。数百台の更新が仕事になります。大きな店だけに限ります。']]),
      'rp-line': I(2, '店の回線は、店から張る向きだけ', '店の側に、入口を作らない', '店の機器が本社とクラウドへつなぎに行き、外から店へはつなげないようにします。', '数百の店に入口があると、見張りきれません。向きを1つにすれば、店の設定はどこも同じになります。', [S('AC-17 Remote Access', '遠くからの接続の条件を決め、許可してから認めるよう求めています。', '設備の会社の遠隔の保守も、本社の入口を通します。')], '設備の会社が、自分の回線を持ち込みます。店の工事の契約に、禁止と相談先を書きます。', [['店と本社を、専用の線でつなぐ', '品質は安定します。店の数だけ費用がかかります。大きな店と倉庫に使います。']]),
      'rp-edge': I(3, '入口で受け、中まで入れない', '攻撃の費用を、払わない', '画像と商品の画面は入口で返し、自動操作と攻撃はここで断ります。', '中まで届いてから断ると、その分の処理の費用がかかります。入口で返せる物を増やすほど、混む日にも攻撃にも強くなります。', [B('aws-shield', '概要', '大量の通信への基本の保護と、追加で選べる保護を説明しています。', 'info', '特売の前に、追加の保護が要るかを見ます。'), B('az-fd', '概要', '世界の入口で要求を受け、速く安全に届ける仕組みだと説明しています。', 'info', '同じ役割に置きました。')], '入口の設定の誤りで、全部が見えなくなります。変更は、少しの客にだけ先に当てます。'),
      'rp-id': I(4, '顧客の ID は、作らずに借りる', '社員の ID とは、別の入れ物', '顧客の ID は専用のサービスを使い、社員の ID とは契約も管理者も分けます。', 'パスワードの保管と回復を自分で作ると、必ず弱い所が残ります。社員の ID と混ぜると、客の侵害が社内へ届きます。', [B('aws-cognito', '概要', 'Web とアプリの利用者の、認証と認可を扱うサービスだと説明しています。', 'info', '例として載せました。'), B('az-ext', '概要', '顧客向けのアプリのために、社員とは別の入れ物を作る形を説明しています。', 'info', '分けることを、選ぶ理由にしました。')], 'サービスを替える時、パスワードの元の値は持ち出せないことがあります。パスキーと合わせ、替え方を先に調べます。'),
      'rp-app': I(5, '画面は、増やせる形で作る', '状態を持たせない', '買い物かごの中身は別の場所に置き、画面の仕組みはいつ増えても減ってもよい形にします。', '1台が覚えていると、その1台が止まったときに客の買い物が消えます。', [S('CP-10 System Recovery and Reconstitution', '分かっている状態へ戻せるようにするよう求めています。', '作り直せる形にすることを、最も早い復旧の方法としました。')], '急に増えると、裏の仕組みが先に倒れます。増やす上限を、注文の列の速さに合わせます。', [['いつも最大の台数で動かす', '単純で確実です。特売の日だけなら、費用を見て選べます。']]),
      'rp-order': I(6, '注文は、2つの写しと列で守る', '失う量を、数分に抑える', '注文は離れた設備へ同時に写し、時間を戻せる設定にします。鍵は、画面の管理者と別の人が持ちます。', '誤った値引きや消し間違いも、写しに同時に広がります。時間を戻せる仕組みが別に要ります。', [S('CP-9 System Backup', '利用者とシステムの情報の写しを取り、守るよう求めています。', '同時の写しと、時間を戻す写しの両方を持ちます。')], '戻すと、その後の注文が消えます。支払いの会社の記録と照らして、入れ直す手順が要ります。'),
      'rp-mon': I(7, '見張りの記録に、カード番号を入れない', '記録が、漏えいの元になる', '記録を集める前に、カード番号・パスワード・連絡先を隠します。', '障害を調べるための記録に番号が残っていて、守る範囲が一気に広がることがあります。', [B('sp800-92', '2.3.2（PDF 23ページ）', '記録が、利用者のパスワードやメールの内容などの機密の情報を、意図せず取り込むことがあるとします。', 'info', '入る前に隠すことを、集める側の仕事にしました。')], '隠しすぎると、同じ人の動きを追えません。元に戻せない印に替えて、同じ人だとだけ分かるようにします。')
    }
  });

  ARCH.sheet({
    id: 'retail-review', page: 'industries', industry: 'retail', no: 'I-55-4', title: '特売の8週間前から、逆算して点検する', short: '設計の点検',
    lead: '点検を、特売の日から逆算して並べました。{{rv-stop|2週間前}}を過ぎたら、新しい機能は足しません。',
    overview: { title: '点検の締め切りを、商売の暦に合わせる', decide: '8週前に持つ物、6週前に外の部品、4週前に負荷と乗っ取り、2週前に復旧を見ます。', why: ['小売には、止められない日が決まっています。その日を締め切りにすると、商品の担当も時間を出してくれます。'], basis: [own('週の並べ方は、本教材の設計です。')], risk: '直前に見つかった問題は、直せないことがあります。直さずに売る判断を、だれがするかを先に決めます。' },
    figure: flow([{ t: '見る物', ic: 'search' }, { t: '合格の形', ic: 'checkmark_circle', tone: 'central' }, { t: 'よくある誤り', ic: 'warning' }], [
      { lane: 0, time: '8週前', t: '持っている情報の一覧', s: 'カード番号を、全部の記録で探す', ic: 'database', item: 'rv-hold' }, { lane: 1, t: '番号が1件も出ない', s: '使わない項目が消えている', ic: 'checkmark_circle', item: 'rv-hold', same: true }, { lane: 2, t: '障害の記録に残っている', s: '電話の注文のメモにもある', ic: 'document_text', item: 'rv-hold', same: true },
      { lane: 0, time: '6週前', t: '決済の画面の部品', s: '1つずつ、担当の名前を聞く', ic: 'code', item: 'rv-tag' }, { lane: 1, t: '全部に理由と担当がある', s: '変えたら、知らせが来る', ic: 'clipboard_checkmark', item: 'rv-tag', same: true }, { lane: 2, t: '終わった広告の部品', s: 'だれも消してよいか分からない', ic: 'megaphone_loud', item: 'rv-tag', same: true },
      { lane: 0, time: '4週前', t: '負荷と、乗っ取りの試験', s: '同時に行い、見分けられるか', ic: 'people_queue', item: 'rv-load' }, { lane: 1, t: '客は待ち、攻撃は断る', s: '特権の操作にも記録がある', ic: 'shield_checkmark', item: 'rv-load', same: true }, { lane: 2, t: '負荷だけを試す', s: '決済の会社に伝えていない', ic: 'warning', item: 'rv-load', same: true },
      { lane: 0, time: '2週前', t: '止めて、戻す', s: '注文を途中で止めてみる', ic: 'arrow_undo', item: 'rv-stop' }, { lane: 1, t: '注文が1件も消えない', s: '30分以内に受け付けが戻る', ic: 'timer', item: 'rv-stop', same: true }, { lane: 2, t: '新しい機能を足し続ける', s: '戻す手順が、前の版のまま', ic: 'branch_fork', item: 'rv-stop', same: true },
      { lane: 0, time: '当日', t: '連絡先の1枚', s: '決済・配送・クラウド・当局', ic: 'call', item: 'rv-day' }, { lane: 1, t: '3人が、同じ紙を持つ', s: '止める判断の人が決まっている', ic: 'people', item: 'rv-day', same: true }, { lane: 2, t: '担当が休みを取っている', s: '相手の会社の窓口は平日だけ', ic: 'calendar_ltr', item: 'rv-day', same: true }
    ], '週と時間の目安は、本教材の例です。'),
    items: {
      'rv-hold': I(1, '8週前：番号を、探して見つける', '「持っていない」を、証拠にする', '記録・写し・共有のフォルダ・問い合わせのメモから、カード番号の形をした文字を探します。', '設計の図では持っていなくても、障害の調査や電話の対応で残ります。', [L('l-card', 'Mp-Ch_3_4-Se_1-At_35_16', '第35条の16', '番号の適切な管理のための措置を求めています。', '持っていないことを、毎回探して確かめます。'), B('card-gl', '5-2-1-1・5-2-3-1（PDF 27・41ページ）', '紙、紙を読み取った画像、通話の録音に番号があっても、このガイドラインでは「保持」に当たらないとしています。PCI DSS への準拠を目指す店では、準拠の対象になるとも書いています。', 'info', 'この点検では、紙・画像・録音も探します。漏れたときの客の被害は、同じだからです。'), B('pci-dss', '要件 3.2.1（PDF 81ページ）', '番号などの保存を必要な量と期間に絞り、期限を過ぎた物が消えているかを、3か月に1回以上確かめるよう求めています。', 'must', '番号を持つ店への要件です。持たない店でも、探す点検を特売の前だけで終わらせない目安にします。')], '画像の中の番号は、機械で探しにくい物です。写真を送ってもらう窓口をなくします。', [['書類で「持っていない」と確認する', '早く終わります。持っていることに気づかない場合があるため、必ず探します。']]),
      'rv-tag': I(2, '6週前：部品の持ち主を聞く', '外部接続の点検', '決済の画面の部品を1つずつ挙げ、担当と理由を答えてもらいます。答えられない物は止めます。', '部品は、広告の担当が足し、担当が替わると残ります。技術の側だけでは、消してよいか決められません。', [B('pci-faq', 'FAQ 1588 の答え', '要件 6.4.3 と 11.6.1 に示す方法などで、自社のページを守る選択肢を挙げています。', 'info', '自社で守るか、相手の確認を得るかを、部品ごとに決めます。'), B('card-gl', '5-2-2-1 ②（PDF 35ページ）', 'サイトの構築や運用を外へ任せる場合は、弱点への対策を分かった上で行うよう、委託先に求めるとしています。委託の契約の後は、対策の実施の状況を確かめることも求められるとしています。', 'should', '部品の会社に加え、サイトを作る会社にも同じことを聞きます。')], '止めた後で、売上の計測が欠けます。計測は、決済の画面の外で行います。'),
      'rv-load': I(3, '4週前：混む日と攻撃を、同時に試す', '認証・特権・監視を一度に見る', '大量の客の動きに、乗っ取りの試みを混ぜ、見分けられるかを見ます。管理者の操作の記録も確かめます。', '別々に試すと、どちらも合格します。混ざった時に、本当の客を断るか、攻撃を通すかが分かります。', [S('CA-8 Penetration Testing', '決めた頻度で、侵入の試験を行うよう求めています。', '負荷の試験と同じ日に行う形にしました。'), B('card-gl', '5-2-2-1 c ③（PDF 35ページ）', '弱点の診断か侵入の試験を定期に行い、要る直しをするよう求めています。', 'must', 'カードを扱うネットの店に当たります。定期の1回を、この4週前に合わせます。')], '決済の会社の試験の環境は、量に限りがあります。先に相手へ知らせ、量を相談します。', [['去年の実績だけで判断する', '費用はかかりません。新しい部品と新しい攻撃は、去年にはありません。']]),
      'rv-stop': I(4, '2週前：注文の途中で、止めてみる', '復旧の点検。ここから変更を止める', '注文が流れている間に仕組みを止め、戻した後に、注文と支払いの数が合うかを見ます。', '戻ることより、合うことが大事です。合わない注文は、客への電話になります。', [S('CP-4 Contingency Plan Testing', '備えの計画を試し、結果を見直すよう求めています。', '合格の線を、数が合うことにしました。')], '止めた後の2週間で見つかる弱点もあります。急ぎの修正だけを通す道を残します。'),
      'rv-day': I(5, '当日：止める人の名前を決める', '規格の期限も、同じ紙に', '決済・配送・クラウドの窓口、当局の報告先と期限、止める判断をする人を1枚にします。', '特売の日に漏えいを見つけたとき、「今日は売りたい」という力が働きます。止める人を前もって決めておくと、迷いが減ります。', [L('l-privacy-r', 'Mp-At_8', '第8条', '知った後に速やかに報告するよう求めています。', '休みの日も、時間は進みます。'), S('IR-6 Incident Reporting', '疑わしい出来事を、決めた時間のうちに報告させ、報告先へ伝えるよう求めています。', '商品の担当からも、この紙の人へ直接つなぎます。'), B('card-gl', '5-2-2-1 ③（PDF 36ページ）', 'カード番号が漏れたら、速やかにカード会社か決済の会社へ連絡し、その要請に沿って、漏えい元の切り離し、カード決済の一時停止、調査などを行うとしています。再開は、契約するカード会社の判断を求めるとしています。', 'must', 'カードを止めると、自社だけでは再開を決められません。その間の払い方も、紙に書いておきます。')], '判断した人が、後で責められることがあります。経営者が先に、止める条件へ署名します。')
    },
    body: [{ h: '当てはまる規格と制度' }, { table: { caption: '日本で、店とネットの両方で売る会社を想定しました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '設計で見る所'], rows: [['割賦販売法 第35条の16・第35条の17の15', 'カードを扱う加盟店など', '番号の管理と、不正な利用の防止'], ['クレジットカード・セキュリティガイドライン 6.1版', '国際ブランドの付いたカードを扱う加盟店など。割賦販売法の措置の実務上の指針', '番号を持たないか PCI DSS に準拠。弱点への対策、EMV 3-D セキュア、不正ログインの対策'], ['PCI DSS v4.0.1', 'カード番号を保管・処理・送る組織', '残さない情報、画面の部品の管理、委託先との分担'], ['個人情報の保護に関する法律', '個人情報を扱う事業者', '要らない情報を消す。漏えいの報告']] } }]
  });

  /* ============ ⑫ 鉄道・物流・海運 ============ */
  industry({
    id: 'transport', no: 'I-56', name: '鉄道・物流・海運',
    sum: '動く物の安全を、事務の網の事故から離す',
    title: '鉄道・物流・海運：事務が止まっても、動く物は安全に動かす',
    lead: '電車、港、倉庫、船を動かす会社を例にします。{{ctl|運行・荷役の区画}}は、事務の網の感染が届かないように離します。{{safe|安全の装置}}は、さらに別にします。計画が届かない日も、{{hand|手作業の計画}}で動かし続けます。',
    axes: {
      avail: X(3, '電車も港も、止まると地域全体の人と物が止まります。代わりの道は多くありません。', B('port-ref', '18ページ（PDF 18ページ）', '2023年の日本の港の障害で、システムを動かす基盤が暗号化され、荷役の予定や搬出入に影響したことを示しています。', 'info', '1つのシステムの停止が、地域の物流に広がると読みました。')),
      integ: X(3, '列車の位置、荷物の重さ、危険な荷の場所が違うと、事故になります。止まるより、間違った表示で動くほうが危険です。'),
      conf: X(1, '運行の計画の多くは公開されます。荷主と荷物の情報は、狙った盗難に使われるため、その部分だけ守ります。'),
      safety: X(3, '人が乗り、重い物が動きます。守る仕組みの誤作動も、事故の原因として数えます。'),
      rt: X(2, '信号と列車の制御は、短い時間で答えが要ります。荷役の指示は、数分の遅れなら吸収できます。'),
      b2b: X(2, '荷主、船会社、税関、ほかの鉄道と、つなぐ相手が多くいます。1社の停止が、全員の停止になります。'),
      reg: X(2, '分野ごとに国の指針があります。国をまたぐ船は、国際の勧めと、行き先の国の規則も見ます。トラックは、国が指定した事業者にだけ、省令の義務があります。', [B('rail', '1.1.2（PDF 8ページ）', '法令に準じて国が定める「ガイドライン」に当たり、勧める事項を並べたものだとしています。', 'info', '日本の指針の多くは勧めです。義務になる法令とは分けて読みました。'), L('l-truck-r', 'Mp-Ch_2-Se_1-At_2_5', '第2条の5第2項', '国土交通大臣が指定した事業者に、輸送の安全に関わる電子計算機のサイバーセキュリティの確保について、安全管理規程に書くよう求めています。', '指定のないトラックの会社には、この義務は当たりません。')]),
      ot: X(3, '信号、クレーン、船の機関と、30年使う機器もあります。止めて更新できる時間は、夜の数時間か、年に1度の点検だけです。'),
      remote: X(2, '線路は数百キロ、船は海の上で、回線も細くなります。ただ、駅には駅員、船には船員がいます。無人の設備だけが並ぶ事業ではないので、「重い」にとどめました。'),
      pii: X(1, '定期券の利用者などの情報を持ちますが、中心ではありません。切符の販売が大きい会社は、[小売の設計](industries.html#retail)を借ります。')
    },
    add: [
      { ic: 'wrench_screwdriver', p: ['p-jump', 'pam'], from: 'onprem', kind: 'mgmt', if: W('RDP', '保守の操作の画面', 'ctl', '多要素認証。現場の人が開ける', '作業のたび', '保守の会社を、制御の網に直接つながせないためです。'),
        key: 'maint', t: '保守の中継', s: '現場が開ける', title: '遠くからの保守は、現場の人が道を開ける', sum: '知らない間に、動かされない',
        decide: '保守の会社は、中継を通り、現場の担当が開けた時間だけ入ります。終わったら閉じます。',
        why: ['機器の横で人が働いています。遠くの人が知らずに動かすと、けがをします。守りと安全の両方の理由で、現場が鍵を持ちます。'],
        basis: [B('port-ref', '18・22ページ（PDF 18・22ページ）', '障害の経緯と、接続元の住所の限定や多要素認証などの要点を示しています。', 'should', '接続元を限ることに、時間を限ることを足しました。'), S('MA-4 Nonlocal Maintenance', '遠くからの保守を承認し、見張り、終わったら切るよう求めています。', '承認する人を、現場の担当に決めました。')],
        risk: '夜の故障で、開ける人がいないことがあります。当番の人に、開ける権限と確かめる手順を渡します。' },
      { ic: 'server', p: ['e-ot'], from: 'onprem', kind: 'data', if: W('HTTPS', '運行と荷役の計画', 'biz', '中継の区画で、形と範囲を確かめる', '数分ごと', '計画だけを渡し、事務の網からの操作は通しません。'),
        key: 'ctl', t: '運行・荷役の\n区画', s: '事務と離す', title: '運行と荷役の仕組みは、事務の網から離す', sum: '間に、中継の区画を置く',
        decide: '列車の指令や、荷役の管理を、事務とは別の区画に置きます。間に中継の区画を挟み、直接の通信はなくします。',
        why: ['事務の端末は、毎日外からのメールを受けます。その感染が、列車やクレーンを止める道をなくします。'],
        basis: [B('rail', '5.4.2（PDF 93ページ）', '制御の網への接続は、明示して許した通信のほかは全部拒み、事務との間に中継の装置を置いて見張ることを、具体の例に挙げています。', 'info', '鉄道の指針です。船の指針にも同じ内容があり、港にも当てました。'), B('truck', '5.4.2（PDF 90ページ）', '制御の網への接続は、明示して許した通信のほかは全部拒み、事務との間に中継の装置を置いて見張ることを、具体の例に挙げています。', 'info', 'トラックの分野の指針です。倉庫の搬送の機器に当てました。'), B('port', '7ページ（PDF 7ページ）', '荷役の網と業務の網を分けることを、対策の要点に挙げています。', 'should', '荷役の管理を、制御の側に置く理由です。')],
        risk: '荷役の管理は、荷主や船会社とも話します。純粋な制御の区画より、入口が多く残ります。' },
      { ic: 'shield_checkmark', p: ['p-sis'], from: 'onprem', kind: 'mgmt', if: W('現場の通信', '安全の装置の状態。見るだけ', 'log', '一方向。操作は受けない', '常時', '遠くから、安全の装置を変えられないようにします。'),
        key: 'safe', keep: true, t: '安全の装置', s: '操作を受けない', title: '安全の装置は、どの網からも操作できない', sum: 'ぶつからない仕組みを、最後に残す',
        decide: '列車を止める装置、クレーンの限界で止まる装置などは、運行の仕組みとも別にし、網からの操作を受けません。',
        why: ['ほかの守りが全部破られても、事故だけは起こさない線を1本残します。便利な遠隔の設定より、現地へ行く手間を選びます。'],
        basis: [B('sp800-82', '2.3.7（PDF 42ページ）', '安全計装は、危険な状態を見つけ、決めた安全な状態へ移すための仕組みだと説明しています。', 'info', '止まることが安全とは限らない場面を、装置ごとに確かめます。'), S('SI-17 Fail-safe Procedures', '決めた故障が起きたとき、決めた安全の手順を行うよう求めています。', '網が切れたことも、故障の1つに数えました。')],
        risk: '電車はトンネルで止まるほうが危険な場合があります。「安全な状態」を、運転の担当と決めます。' },
      { ic: 'clipboard_task', p: ['p-altsite', 'p-local'], from: 'onprem', if: W('HTTPS', '次の1日分の計画と、荷物の一覧', 'biz', '読むだけの写し', '1時間ごと', '計画の仕組みが止まっても、手元で動かし始められるようにします。'),
        key: 'hand', keep: true, t: '手作業の計画', s: '1日分を手元に', title: '次の1日分の計画を、いつも現場に置く', sum: '紙と、独立した端末で',
        decide: '運行の表、荷物の場所、船の予定を、1時間ごとに現場の独立した端末へ写し、1日2回は紙にも出します。',
        why: ['計画の仕組みが止まっても、クレーンや列車は動きます。動かす順番が分からないことが、止まる理由になります。'],
        basis: [B('port-ref', '15ページ（PDF 15ページ）', '荷役を管理する仕組みが使えないとき、手作業では効率が大きく下がることを示しています。', 'info', '遅くても続けられるように、手作業に要る物を先に用意します。'), B('sp800-34', '付録の様式 Appendix D（PDF 84ページ）', '計画に、業務を続けるための手作業などの代わりの手順を書く欄を置いています。', 'info', '何時間なら手作業で続くかを、訓練で測ります。'), B('truck', '2.1.1（PDF 17ページ）', '集配・倉庫・貨物の追跡の仕組みが止まっても、人手で続けられるとしています。ただし効率が下がり、遅れが出ると見込んでいます。', 'info', '遅れる分を見込んで、先に運ぶ荷の順番も一覧に入れます。'), B('ur-e26', '4.4.1.3（PDF 31ページ）', '電子の機器が全部使えない場合に備え、事故への対応の計画を紙でも持つよう求めています。', 'must', '対象の新しい船への要求です。陸の現場でも、計画の仕組みに頼らない写しを紙で持ちます。')],
        risk: '紙は、出した後の変更が入りません。変更が多い港では、無線での読み合わせを加えます。' },
      { ic: 'cellular_data_1', p: ['devgw', 'field'], from: 'onprem', if: W('相互 TLS', '位置と、機器の状態', 'biz', '機器ごとの証明書', '常時。切れたら、ためて送る', '船と車両は、回線が切れるのが普通だからです。'),
        key: 'field', t: '移動する拠点', s: '船・車両・トラック', title: '船と車両は、つながらない拠点として作る', sum: '切れる前提で、中で完結させる',
        decide: '船や車両の中に、認証・記録・運転に要る物を持たせます。陸とは、つながった時に差分だけを合わせます。',
        why: ['海の上やトンネルでは、中央の認証に聞けません。聞けないから通す、では意味がなくなります。'],
        basis: [B('imo', '4〜5ページ（PDF 6〜7ページ）', '船の系について、利用者ごとの資格情報、特権の分離、IT と制御の網の分離、記録、緊急の連絡手段などの良い進め方を挙げています。', 'should', '陸からの助けがない前提で、船の中に置く物を選びました。'), B('truck', '5.4.4（PDF 94ページ）', '物流では無線を使うことが多いとして、認証・暗号化・接続の制限の対策を、具体の例に挙げています。', 'info', '倉庫の無線と、運転手の端末に当てました。証明書は1台ずつにします。')],
        risk: '船の中の停止と更新は、寄港まで待ちます。待てない弱点は、陸からの通信を絞って守ります。' }
    ],
    change: [
      { key: 'c-vendor', at: 'u-vendor', title: '荷主と船会社は、データの受け渡しだけ', sum: '相手の網と、つながない', decide: '相手とは、決めた形のデータを受け渡すだけにし、網と網をつなぎません。相手が止まっても、電話と表で続けます。',
        why: ['1つの港に、何十もの会社がつながります。1社の感染が全員に広がる形を避けます。'], basis: [S('AC-20 Use of External Systems', '外のシステムから使うときの条件を、決めるよう求めています。', '条件を「データの受け渡しだけ」にしました。'), B('truck', '4.5.1（PDF 48ページ）', '供給の関係にある取引先と、事業を続ける計画の現状について、事前に理解し合う必要があるとしています。荷主との共同の訓練や、同業の会社との助け合いの協定も挙げています。', 'need', '「電話と表で続ける」を、相手とも先に決めておきます。')], risk: '古い相手は、決めた形で送れません。間に立って形を直す人の費用が残ります。' },
      { key: 'c-soc', at: 'mgmt-soc', title: '指令の席と、SOC を結ぶ', sum: '切る判断は、運行の責任者', decide: '異常の知らせを、指令の席にも出します。運行の区画を切る判断は、運行の責任者がします。',
        why: ['画面の上で正しい操作でも、列車が駅の間にいれば危険です。切ってよい時を知っているのは、指令の人です。'], basis: [own('本教材の設計です。'), B('sp800-82', '5.2.3.3（PDF 92ページ）', '制御の網を、通信の写しなどで見張る方法を扱っています。', 'info', '見張りは触らず、切るのは人、という分担にしました。')], risk: '指令の人は忙しく、知らせを見落とします。出す知らせを、「切るかを決めてほしい物」だけに絞ります。' }
    ],
    keep: [
      { key: 'k-ctl', at: ['ctl', 'field'], title: '事務と回線が止まっても、動いている物は安全に終わる', sum: '新しい出発は止め、今の仕事を終える', decide: '中央との通信が切れたら、新しい計画は受けず、今動いている物を手元の計画で安全に終えます。続けるかは、現場の責任者が決めます。',
        why: ['いきなり全部を止めるのも、何もなかったように続けるのも危険です。「今の仕事だけ終える」を、真ん中の決まりにしました。'], basis: [B('tsa', '3・7ページ（PDF 3・7ページ）', 'IT が侵害されても、制御の仕組みの運行が妨げられないように、網の分離の方針を持つことを求めています。', 'must', '米国で指定された事業者への義務です。日本の事業者には、考え方として使います。'), S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '決めた状態を「今の仕事を終えて止まる」にしました。'), B('ur-e26', '4.4.3（PDF 33〜34ページ）', '区画への通信を断てることを求めています。引き渡しの前に全部の網を外し、区画の中の設備が十分に働き続けることを示すとしています。', 'must', '2024年7月以後に契約した、対象の船への要求です。陸の設備でも、切って確かめる試験の手本にします。')], risk: 'どこまでが「今の仕事」かは、電車・船・倉庫で違います。1つずつ文にして、訓練で確かめます。' }
    ],
    note: '図の「移動する拠点」には、船・列車・トラックをまとめました。',
    overview: { title: '「止めれば安全」を、疑うところから始める', decide: '安全の装置、運行の区画、事務の順に守ります。どの仕組みにも「切れたとき、どの状態で終わるか」を先に書きます。',
      why: ['工場なら、止めれば多くは安全です。走る列車と、荷を吊ったクレーンと、海の上の船は、止まり方を間違えると危険です。', '事務の網を強くすることより、事務が壊れても影響しない形を選びました。事務は、いつか必ず壊れると考えるからです。'],
      basis: [B('sp800-82', '5.2.3.1（PDF 88〜89ページ）', '制御の機器を区画に分け、許した通信だけを区画の間に通すことを、良い進め方として挙げています。', 'info', '区画の線を、「切れたときの終わり方が同じ物」で引きました。'), own('守る順番と、終わり方を先に書く方法は、本教材の設計です。')],
      alts: [{ opt: '事務と運行を1つにつなぎ、まとめて見張る', why: '位置や在庫がすぐ分かり、効率は上がります。見張る人が昼も夜もいて、数分で切れる会社なら、情報の側だけをつなぐ形で近づけます。' }], risk: '離した分、データが二重になります。どちらが正しいかを、項目ごとに決めておきます。' },
    body: [...impact('業務', [
      ['列車・クレーンの制御', '安全に止まれば、人は守れる。途中で止まると救出が要る', '設備の弱い所が分かる', '人のけがに直結する。{{safe|安全の装置}}を別に置く理由'],
      ['運行と荷役の計画', '荷が港や倉庫にたまり、ほかの産業へ広がる。{{hand|手元の計画}}で続ける', '高価な荷の場所が分かる', '違う荷を渡す。危険な物の置き場を誤る'],
      ['船と車両の位置', '人の目と、別の計器に替える', '待ち伏せに使われる', '進む向きを誤る'],
      ['予約と運賃', '窓口が混む。数時間は待てる', '移動の記録が漏れる', '請求の誤り。後で直せる']
    ]), { h: '攻撃は、どの道から来るか' }, { ol: ['事務の端末から、運行の区画へ。{{ctl|中継の区画}}で、計画の形をした物だけを通します。', '機器の会社の保守の道から、制御機器へ。{{maint|現場の人が開けた間}}だけつながります。', '荷主や船会社の接続から、計画の仕組みへ。{{c-vendor|データの受け渡し}}だけにし、画面は開けません。', '偽の位置の信号から、船や車両へ。{{field|つながらない拠点}}として、手元の計器と照らします。'] }, { h: 'トラックの会社と、小さな倉庫では' }, { p: '制御の機器が少なければ、{{hand|手作業の計画}}と{{maint|保守の中継}}から始めます。配車の仕組みが止まった日に、運転手へ何で連絡するかを決めるだけでも、止まる時間は短くなります。荷物の追跡の画面を客に見せている会社は、[客の入口](industries.html#transport-place)の多要素認証も見ます。' }]
  });

  ARCH.sheet({
    id: 'transport-core', page: 'industries', industry: 'transport', no: 'I-56-1', title: '上から下へ、計画だけを降ろす', short: '構成図',
    lead: '上が事務、下が動く物です。{{tc-dmz|中継の区画}}を通るのは、計画と記録だけです。いちばん下の{{tc-safe|安全の装置}}へは、どこからも操作の線がありません。',
    overview: { title: '区画を、壊れたときの困り方で積む', decide: '事務、中継、運行、現場の4つの段に積み、1段ずつしか通信させません。飛び越える線は作りません。',
      why: ['攻撃は、上の段から下へ降りてきます。段の数だけ、気づいて止める機会が増えます。', '段を増やしすぎると、保守の抜け道が作られます。4つより増やしませんでした。'], basis: [B('sp800-82', '5.2.3.1（PDF 88〜89ページ）', '中継の区画を置き、事務と制御の間の通信がそこで終わるようにする構成を扱っています。', 'info', '段の数は、本教材の設計です。')], risk: '現場の人は、早く直すために線を直結したくなります。直結したら分かる見張りを、先に入れます。' },
    figure: { w: 860, h: 520,
      zones: [{ id: 'out', x: 8, y: 8, w: 142, h: 504, t: '外の相手', ic: 'people' }, { id: 'it', x: 212, y: 8, w: 640, h: 118, t: '事務の区画', ic: 'briefcase' }, { id: 'dmz', x: 212, y: 138, w: 640, h: 118, t: '中継の区画', ic: 'arrow_swap', tone: 'central' }, { id: 'ot', x: 212, y: 268, w: 640, h: 118, t: '運行・荷役の区画', ic: 'server' }, { id: 'fld', x: 212, y: 398, w: 640, h: 114, t: '現場', ic: 'location', tone: 'dash' }],
      nodes: [
        { id: 'par', x: 17, y: 42, w: 124, h: 74, t: '荷主・船会社', ic: 'people_team', p: ['p-partner'], item: 'tc-part' },
        { id: 'ven', x: 17, y: 172, w: 124, h: 74, t: '保守の会社', ic: 'wrench_screwdriver', p: ['vendor'], s: '画面だけ', item: 'tc-maint' },
        { id: 'plan', x: 382, y: 42, w: 140, h: 74, t: '計画と予約', ic: 'calendar_ltr', p: ['p-bizapp'], item: 'tc-part' },
        { id: 'siem', x: 542, y: 42, w: 140, h: 74, t: '横断の検知', ic: 'data_bar_vertical', p: 'p-siem', item: 'tc-mon' },
        { id: 'imm', x: 702, y: 42, w: 140, h: 74, t: '消せない写し', ic: 'archive', p: 'p-immut', s: '設定と計画', tone: 'add', item: 'tc-rec' },
        { id: 'jump', x: 222, y: 172, w: 140, h: 74, t: '保守の中継', ic: 'person_key', p: ['p-jump'], s: '現場が開ける', tone: 'add', item: 'tc-maint' },
        { id: 'xch', x: 382, y: 172, w: 140, h: 74, t: '計画の受け渡し', ic: 'document', p: ['p-dmz', 'p-file'], s: '形と範囲を見る', tone: 'add', item: 'tc-dmz' },
        { id: 'dio', x: 542, y: 172, w: 140, h: 74, t: '一方向の装置', ic: 'arrow_right', p: 'p-diode', s: '記録を上へ', tone: 'add', item: 'tc-mon' },
        { id: 'cmd', x: 382, y: 302, w: 140, h: 74, t: '指令・荷役の\n管理', ic: 'desktop', p: ['p-hmi'], s: '現地の認証', tone: 'keep', item: 'tc-cmd' },
        { id: 'tap', x: 542, y: 302, w: 140, h: 74, t: '写した通信の\n監視', ic: 'eye', p: 'p-tap', s: '触らずに見る', tone: 'add', item: 'tc-mon' },
        { id: 'hand', x: 702, y: 302, w: 140, h: 74, t: '手作業の計画', ic: 'clipboard_task', p: ['p-local'], s: '1日分・紙も', tone: 'keep', item: 'tc-rec' },
        { id: 'plc', x: 382, y: 430, w: 140, h: 74, t: '信号・クレーン', ic: 'vehicle_subway', p: ['p-plc'], s: '30年使う物も', item: 'tc-fld' },
        { id: 'mob', x: 222, y: 430, w: 140, h: 74, t: '船・車両', ic: 'vehicle_ship', p: ['field'], s: '切れても動く', tone: 'keep', item: 'tc-fld' },
        { id: 'sis', x: 702, y: 430, w: 140, h: 74, t: '安全の装置', ic: 'shield_checkmark', p: ['p-sis'], s: '操作を受けない', tone: 'keep', item: 'tc-safe' }
      ],
      edges: [{ from: 'par', to: 'plan', lab: 'HTTPS', if: 'par' }, { from: 'plan', to: 'xch', if: 'pl' }, { from: 'xch', to: 'cmd', if: 'pl2' }, { from: 'cmd', to: 'plc', if: 'ctl' }, { from: 'ven', to: 'jump', kind: 'mgmt', lab: 'RDP', if: 'mt' }, { from: 'jump', to: 'cmd', kind: 'mgmt', fs: 'b', ts: 'l', fp: .93, if: 'mt2' }, { from: 'cmd', to: 'mob', fs: 'b', ts: 't', fp: .15, tp: .8, mid: 392, kind: 'radio', if: 'rad' }, { from: 'tap', to: 'dio', kind: 'oneway', if: 'up' }, { from: 'dio', to: 'siem', kind: 'oneway', if: 'up' }, { from: 'plan', to: 'imm', fs: 'r', ts: 'l', via: [[532, 79], [532, 30], [692, 30], [692, 79]], if: 'bk' }],
      ifs: { par: W('HTTPS', '予約と荷物の情報', 'biz', '相手ごとの認証。形を確かめる', '予約のたび', '網と網をつながず、データだけを受け渡します。'), pl: W('HTTPS', '次の計画', 'biz', '事務の側は、置くだけ', '数分ごと', '通信を、中継の区画でいったん終わらせます。'), pl2: W('HTTPS', '確かめた計画', 'biz', '運行の側から取りに行く', '数分ごと', '事務から運行への接続を、張らせません。'), ctl: W('現場の通信', '運転と荷役の指示', 'biz', '決めた機器どうしだけ', '常時', '古い機器は暗号を話せないため、相手を絞って補います。'), mt: W('RDP', '操作の画面', 'ctl', '多要素認証と、接続元の限定', '作業のたび', '会社の端末を、下の段へ入れないためです。'), mt2: W('RDP', '保守の操作', 'ctl', '現場の人が開けた時間だけ', '作業のたび', '動かす前に、現場の人が安全を確かめます。'), rad: W('相互 TLS', '計画と位置', 'biz', '機器ごとの証明書', 'つながった時', '切れることを前提に、差分だけを合わせます。'), up: W('通信の写し', '通信と操作の記録', 'log', '戻りの道がない装置', '常時', '見張るための線が、入口にならないようにします。'), bk: W('TLS', '計画と機器の設定', 'biz', '期間が過ぎるまで消せない', '毎日', '設定がないと、機器を新しくしても動かせません。') },
      note: '安全の装置につながる操作の線は、描き忘れではありません。作らないことを決めました。' },
    items: {
      'tc-part': I(1, '相手とは、データだけを受け渡す', '1社の事故を、全員の事故にしない', '荷主・船会社とは、決めた形のデータだけを受け取り、中身の範囲を確かめます。', '港や駅では、相手を選べません。守りの弱い相手がいる前提で、入って来る物の形を絞ります。', [S('AC-20 Use of External Systems', '外のシステムから使うときの条件を、決めるよう求めています。', '網の接続を、条件から外しました。'), T('T1199', 'Trusted Relationship', '取引先のつながりを使って入り込む手口を載せています。', '相手の侵害を、事務の段で止めます。'), B('truck', '5.4.2.1（PDF 91ページ）', '貨物の追跡など、客に向けたサービスを持つ事業者には、漏れた ID とパスワードの一覧を使う攻撃への対策が必要だとしています。多要素認証やロックを例に挙げています。', 'need', '予約と荷物の画面を客に開くなら、同じ対策を付けます。')], '荷物の重さなど、偽の値は形だけでは分かりません。ありえない値を断り、実際に量る工程を残します。', [['共同の仕組みに、全員が入る', 'やり取りが1回で済みます。その仕組みが止まると全員が止まるので、手作業の道とセットで選びます。']]),
      'tc-dmz': I(2, '中継の区画で、通信を終わらせる', '計画は、下の段から取りに行く', '事務は計画を置き、運行の側が取りに行きます。上の段から下の段へ、直接の接続は張りません。', '関所に穴を開けるだけの形だと、許した通信に乗って攻撃も通ります。いったん終わらせれば、乗れません。', [B('rail', '5.4.2（PDF 93ページ）', '事務と制御の間には中継の装置を置き、厳しく見張ることを、具体の例に挙げています。', 'info', '中継の装置を、通信が終わる場所としました。'), B('tsa', '7ページ（PDF 7ページ）', '区画の境で、許していない通信を防ぐことと、必要な場合に限って行き来させる方針を求めています。', 'must', '米国の指定の事業者への義務です。境の設計の条件として借りました。')], '取りに行く間隔だけ、計画が遅れます。急ぎの変更は、無線で伝えて後で合わせます。', [['関所に、決めた通信の穴を開ける', '工事が少なく済みます。通信の相手が1組だけで、中身も見られるなら選べます。']]),
      'tc-maint': I(3, '保守の中継は、現場の人が鍵を持つ', '2023年の港の障害で、ここが入口と見られた', '接続元を絞り、多要素認証を求め、現場の人が開けた時間だけ通します。使わない日は閉じます。', 'その港の障害では、保守のための接続が、接続元を絞らず、ID とパスワードだけで使えたことなどが指摘されました。続けて使える入口が、いちばん危険です。', [B('port-ref', '18ページ（PDF 18ページ）', '2023年の障害の被害と、考えられる感染の経路や課題をまとめています。', 'info', '3つの条件（場所・人・時間）に作り替えました。'), B('sp800-82', '6.2.10（PDF 140ページ）', '遠くからの接続は、理由がある場合に許し、終わったら切ることなどを扱っています。', 'info', '現場が開ける形は、本教材の設計です。'), B('truck', '5.1.2（PDF 71ページ）', '保守で供給者が遠くからつなぐときや、機器を接続するときのセキュリティの条件を整理し、先に供給者と合意するよう示しています。', 'should', '場所・人・時間の3つを、保守の契約に書きます。'), B('ur-e26', '4.2.6.3（PDF 22〜23ページ）', '船の上の責任者が明示して受け入れるまで、遠くからの接続ができないようにするよう求めています。人の接続には多要素認証を求め、保守の途中で中断し、前の設定へ戻せることも求めています。', 'must', '対象の新しい船への要求です。「現場の人が開ける」形は、この要求に合います。'), B('port-sys', '2.1.1（PDF 7〜8ページ）', '外とつなぐ VPN の装置などは、許可した人だけが接続できる措置を取るよう示しています。具体例では、接続元の指定に、港湾運送事業法で全部の港に必須だとする印を付けています。', 'should', '港では、接続元を絞ることは勧めにとどまりません。複数の情報での認証は、5つの大きな港で必須だとする印が付いています。')], '中継の装置の弱点が、残る入口です。更新を、運行の区画より先に当てます。', [['保守は、必ず現地に来てもらう', '入口がなくなります。小さな港や倉庫で、近くに会社があるなら最もよい形です。']]),
      'tc-cmd': I(4, '指令の席は、中央の認証に頼らない', '共用の席でも、だれが操作したかを残す', '指令と荷役の管理は、区画の中の認証を使います。席は共用でも、交代のときに個人の札をかざします。', '中央の認証が止まった日に、指令の人が入れないと、動いている物を止める操作もできません。', [B('rail', '5.4.2（PDF 93ページ）', '認証が入っていない制御の仕組みでは、専用の端末などで、使う場所と人を限る代わりの対策を取る必要があるとしています。', 'need', '個人の札は、画面を閉じずに済む方法として足しました。'), B('tsa', '8ページ（PDF 8ページ）', '多要素認証か、同じ程度の守りになる方法と、共用のアカウントの制限を求めています。', 'must', '米国の指定の事業者への義務です。共用の席の条件を決める材料にしました。')], '区画の中の認証は、退職者の停止が遅れます。人事の一覧と、週に1回照らします。', [['席ごとに、共用の名前で入ったままにする', '操作は速いです。事故の調べができません。部屋への入り方の記録がある場合に限り、期限つきで認めます。']]),
      'tc-fld': I(5, '現場の機器は、囲いと、手の操作で守る', '改ざんされても、人が見て止められる', '機器の相手を絞り、機器の横に、網を使わずに動かし、止める手段を残します。', '30年使う機器に、暗号や認証は後から足せません。画面が嘘をついても、目の前の人が止められることを頼りにします。', [B('sp800-82', '4.1.2（PDF 69ページ）', '制御の仕組みに頼らず、人が手で機器を動かせることを、例に挙げています。', 'info', '手の操作を、古い物ではなく守りの1つに数えました。'), T('T1565', 'Data Manipulation', 'データを書き換えて、結果や判断を狂わせる手口を載せています。', '位置や重さの表示を、別の方法で確かめる場所を決めます。'), B('ur-e26', '4.4.2（PDF 32〜33ページ）', '国際条約が求める、機関などのその場の予備の操作は、主な制御の仕組みから独立させ、ほかの仕組みとの通信に頼らないよう求めています。', 'must', '対象の新しい船への要求です。クレーンや信号の手の操作にも、同じ考え方を当てました。')], '人が減ると、手の操作を知る人もいなくなります。年に1回、実際に手で動かします。', [['機器を、暗号を話せる物に入れ替える', '根本の解決です。設備の更新の年に合わせ、調達の条件に入れておきます。']]),
      'tc-safe': I(6, '安全の装置は、網につながない', '状態を見ることも、一方向だけ', '安全の装置の設定は、現地で、二人で変えます。遠くからは、状態を見るだけにします。', '運行の仕組みが乗っ取られたとき、同じ網に安全の装置があれば、最後の守りも一緒に外されます。', [B('sp800-82', '2.3.7（PDF 42ページ）', '安全計装の役割を、危険な状態のときに決めた安全な状態へ移すことだと説明しています。', 'info', '運行の仕組みから離すほど、役割を果たせると考えました。'), S('SC-3 Security Function Isolation', '守りの機能を、ほかの機能から離すよう求めています。', '安全の機能にも、同じ考え方を当てました。'), B('ur-e26', '4.2.1.3（PDF 11ページ）', '求められる安全の機能を持つ設備は、別の区画にまとめ、ほかの区画から物理的に分けるよう求めています。', 'must', '対象の新しい船への要求です。「網につながない」は、これより強い、本教材の設計です。')], '設定の変更に、人が行く日数がかかります。急ぐ変更が起きないように、試験を先に済ませます。', [['運行の仕組みと、1つの装置にまとめる', '安く、小さくなります。1つの弱点で両方が失われます。人の体に関わらない搬送なら選べます。']]),
      'tc-mon': I(7, '見張りは、写しを一方向で上げる', '切る判断は、指令の席で', '運行の区画の通信を写し、一方向の装置で事務の側へ送ります。知らせは、指令の席と SOC の両方に出します。', '見張るために開けた道が、攻撃の道になることを避けます。', [B('sp800-82', '5.2.3.3（PDF 92ページ）', '通信の写しなどで、制御の網を見張る方法を扱っています。', 'info', '写しと一方向を組み合わせました。'), S('SI-4 System Monitoring', '攻撃の兆しと、許可のない接続を見つけるように見張ることを求めています。', '新しい機器がつながったことを、最初の兆しにします。'), B('ur-e26', '4.3.1（PDF 27ページ）', '対象の網を続けて見張るよう求めています。侵入を見つける仕組みを使うなら受け身とし、設備の働きに影響する防御を動かさないこととしています。', 'must', '対象の新しい船への要求です。写しを見るだけの形は、この条件に合います。')], '一方向なので、上から設定を直せません。見張りの道具の更新は、現地で行います。', [['運行の機器に、検知の道具を入れる', '細かく見えます。製造の会社が認めた機器に限り、試験の後で入れます。']]),
      'tc-rec': I(8, '復旧の目標は、止めてよい時間から', '設定の写しが、いちばん要る', '荷役は半日、運行の計画は数時間を目安に、写しの回数を決めます。機器の設定の写しも、網から離して持ちます。', '計画のデータは、作り直せることもあります。機器の設定は、失うと動かせません。', [B('port', '7ページ（PDF 7ページ）', '止まってよい荷役の時間を踏まえて、写しの対象と回数を決めることを、要点に挙げています。', 'should', '鉄道と倉庫でも、同じ決め方を使います。時間は本教材の例です。'), B('rail', '5.1.3.2（PDF 74ページ）', '写しから戻せることの確認と、網から切り離した保管を、対策の例に挙げています。', 'info', '設定の写しに、最初に当てます。'), B('truck', '5.1.3.3（PDF 74ページ）', '制御の仕組みについて、設定、PLC のプログラム、設計の図面、道具も写しの対象にすることを、具体の例に挙げています。写しから戻す試験や訓練を、年1回程度行うことも例の1つです。', 'info', '設定だけでなく、読み出す道具も一緒に残します。'), B('port-sys', '2.7.2（PDF 27ページ）', '写しを取り、使っている仕組みから切り離した場所に保存するよう示しています。具体例では、直近の物だけでなく数週間前の物も含めて、複数を残すとしています。', 'should', '気づく前に写しまで感染していた場合に、前の物へ戻れます。切り離した保存には、港湾運送事業法で全部の港に必須だとする印が付いています。')], '手作業の間に、荷物の場所が変わります。戻した後、動かす前に実物と照らす時間を入れます。', [['予備の設備を、別の場所に持つ', '最も速く戻せます。指令の席は、多くの会社が持つ価値があります。クレーンは持てないので、手作業が備えになります。']])
    }
  });

  /* 3つの現場を、同じ3段で見比べる。上が中央、中が通信、下が現場 */
  const fieldView = (mid, a, b, c, d, e, ifs) => ({ w: 860, h: 370,
    zones: [{ id: 'ctr', x: 8, y: 8, w: 250, h: 354, t: '中央・陸の側', ic: 'building' }, { id: 'site', x: 440, y: 8, w: 412, h: 354, t: mid, ic: 'location', tone: 'central' }],
    nodes: [{ id: 'a', x: 63, y: 60, w: 140, h: 96, ...a }, { id: 'b', x: 63, y: 220, w: 140, h: 96, ...b }, { id: 'c', x: 460, y: 60, w: 150, h: 96, ...c }, { id: 'd', x: 460, y: 220, w: 150, h: 96, ...d }, { id: 'e', x: 682, y: 220, w: 150, h: 96, ...e }],
    edges: [{ from: 'a', to: 'c', lab: ifs.up.p, if: 'up' }, { from: 'b', to: 'd', kind: 'mgmt', lab: ifs.dn.p, if: 'dn' }, { from: 'c', to: 'd', if: 'in' }, { from: 'd', to: 'e', if: 'act' }], ifs });

  ARCH.sheet({
    id: 'transport-sites', page: 'industries', industry: 'transport', no: 'I-56-2', title: '線路・港・船で、切れたときの終わり方が違う', short: '現場ごとの違い',
    lead: '同じ位置に、同じ役割の部品を置きました。{{ts-end|切れたときの終わり方}}だけが、3つで違います。',
    overview: { title: '「切れたら、どう終わるか」を先に書く', decide: '現場ごとに、通信が切れたときの終わり方を1文で書き、その文に合わせて手元に置く物を決めます。', why: ['共通の決まりを1つ作ろうとすると、「安全に停止する」で終わります。電車には正しくても、海の上の船には当たりません。'], basis: [own('終わり方の文は、本教材の設計です。'), S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '「決めた状態」を、現場ごとに分けました。')], risk: '終わり方の文は、運転や操船の規則が先にあります。規則と違えば、規則に合わせて書き直します。' },
    figure: { type: 'views', views: [
      { t: '線路', figure: fieldView('線路と駅', { t: '運行の指令', ic: 'desktop', p: ['p-hmi'], s: '列車の順番', item: 'ts-rail' }, { t: '保守の予定', ic: 'calendar_ltr', p: ['p-approve'], s: '線路を閉じる時間', item: 'ts-maint' }, { t: '駅の制御', ic: 'server', p: ['p-local'], s: '駅だけで扱える', tone: 'keep', item: 'ts-rail' }, { t: '信号と分岐', ic: 'vehicle_subway', p: ['p-plc'], item: 'ts-rail' }, { t: '列車を止める\n装置', ic: 'shield_checkmark', p: ['p-sis'], s: '切れたら止まる', tone: 'keep', item: 'ts-end' },
        { up: W('現場の通信', '進む順番と、列車の位置', 'biz', '専用の線と、相手の限定', '常時', '線路に沿った専用の線を使います。'), dn: W('RDP', '保守の操作', 'ctl', '線路を閉じた時間だけ', '夜の作業', '列車が走らない時間に限ります。'), in: W('現場の通信', '信号の指示', 'biz', '決めた機器だけ', '常時', '駅の中で完結させます。'), act: W('現場の通信', '止まる・進むの条件', 'ctl', '別の仕組みが独立して判断', '常時', '指示が間違っていても、止まる側に倒します。') }) },
      { t: '港と倉庫', figure: fieldView('港と倉庫', { t: '荷役の計画', ic: 'clipboard_task', p: ['p-bizapp'], s: '船と置き場', item: 'ts-port' }, { t: '保守の会社', ic: 'wrench_screwdriver', p: ['vendor'], s: '現場が開ける', item: 'ts-maint' }, { t: '荷役の管理', ic: 'box', p: ['p-hmi'], s: '1日分を手元に', tone: 'keep', item: 'ts-port' }, { t: 'クレーンと\n搬送の機器', ic: 'building_factory', p: ['p-plc'], item: 'ts-port' }, { t: '荷を降ろして\n止まる', ic: 'shield_checkmark', p: ['p-sis'], s: '吊ったまま止めない', tone: 'keep', item: 'ts-end' },
        { up: W('HTTPS', '荷役の計画と実績', 'biz', '中継の区画で形を確かめる', '数分ごと', '計画だけを渡します。'), dn: W('RDP', '保守の操作', 'ctl', '場所・人・時間の3つを限る', '作業のたび', '入口として狙われやすいためです。'), in: W('現場の通信', '動かす順番', 'biz', '決めた機器だけ', '常時', '機器の中の方式に合わせます。'), act: W('現場の通信', '重さと位置の限界', 'ctl', '機器の中で独立して判断', '常時', '指示より、限界を優先します。') }) },
      { t: '船', figure: fieldView('海の上の船', { t: '陸の運航の担当', ic: 'building', p: ['staff'], s: '天気と港の情報', item: 'ts-ship' }, { t: '機器の会社', ic: 'wrench_screwdriver', p: ['vendor'], s: '寄港のときに', item: 'ts-maint' }, { t: '船の事務と\n乗組員の網', ic: 'laptop_person', p: ['field'], s: 'この2つも別の網', item: 'ts-ship' }, { t: '船橋と、機関', ic: 'vehicle_ship', p: ['p-plc'], s: '2つは別の区画。\n船だけで動く', tone: 'keep', item: 'ts-ship' }, { t: '人の操船へ\n切り替える', ic: 'compass_northwest', p: ['p-sis'], s: '目と別の計器で', tone: 'keep', item: 'ts-end' },
        { up: W('IPsec', '天気・海図・連絡', 'biz', '船ごとの証明書', 'つながった時', '細い回線で、要る物だけを送ります。'), dn: W('RDP', '機器の点検', 'ctl', '船長の許可がある時だけ', '寄港のとき', '航海中は、外からの操作を受けません。'), in: W('媒体での搬入', '海図の更新', 'biz', '検査を終えた媒体だけ', '更新のとき', '乗組員の網と、船橋をつながないためです。'), act: W('現場の通信', '針路と機関の状態', 'ctl', '人が別の計器で照らす', '常時', '画面が信じられないときに、切り替えられるようにします。') }) }
    ] },
    items: {
      'ts-end': I(1, '終わり方は、現場の1文で決める', '止まる・降ろす・人が操る', '線路は「止まる」、港は「荷を降ろして止まる」、船は「人の操船に替えて進む」とします。', '海の上で機関を止めると、流されます。止めないことが安全な現場があると、先に認めます。', [S('SI-17 Fail-safe Procedures', '決めた故障のとき、決めた安全の手順を行うよう求めています。', '手順の1行目に、この文を置きます。'), own('3つの文は、本教材の例です。運転と操船の規則が優先です。'), B('ur-e26', '4.4.4（PDF 34〜35ページ）', 'サイバーの事故で働きが損なわれたら、危険が最も小さい状態へ移るよう求めています。その動きの例に、完全に止まる、切り離す、ほかの仕組みか人の操作へ渡すことを挙げています。', 'must', '対象の新しい船への要求です。船は航海の段階で移り先が変わるため、港の中と沖で文を分けます。')], '自動で走る車両や船では、替わる人が乗っていません。陸から止める手段と、その通信の守りが別に要ります。', [['すべて「止まる」にそろえる', '覚えやすく、教えやすい決まりです。倉庫の中だけの会社なら、これで足ります。']]),
      'ts-rail': I(2, '線路：駅だけで扱えるようにする', '指令が見えなくなっても、列車を駅へ', '指令との通信が切れたら、駅の制御で列車を駅まで進め、そこで止めます。', '駅と駅の間に列車が残ると、客を降ろすのに何時間もかかります。最後の数キロを、駅で扱えるようにします。', [B('rail', '12ページ（PDF 12ページ）', '指針の対象となる、制御のシステムの考え方を示しています。', 'info', '駅の制御まで、対象に含めました。'), B('rail', '5.1.3.2（PDF 74ページ）', '被害の広がりに備え、重要な網を分けることを、例に挙げています。', 'info', '駅ごとに分け、1つの駅の侵害を隣へ広げません。')], '駅に人がいない路線では、隣の駅から行く時間がかかります。行くまでの時間を、計画に書きます。', [['予備の指令を、別の場所に持つ', '全部の路線を扱えます。大きな会社は、駅の扱いと両方を持ちます。']]),
      'ts-port': I(3, '港と倉庫：場所の一覧があれば動く', '計画がなくても、荷の場所が分かる', '荷の場所と、次の1日の予定を手元に持ち、無線で読み合わせて動かします。', 'クレーンは動いても、どの荷を動かすか分からないと止まります。1日分の一覧で、最初の混乱を越えます。', [B('port-ref', '15・18ページ（PDF 15・18ページ）', '荷役の管理が使えない場合の影響と、2023年の障害の経過を示しています。', 'info', '手作業で続けることの難しさを、備えの理由にしました。'), B('port-ciso', '1.8.2（PDF 43〜44ページ）', '管理の仕組みを使わない荷役の手順を、扱う量などを踏まえ、必要に応じて先に整理するとしています。大きな港では手作業でできることはごく限られ、仕組みが戻らないと本格的な再開は難しいとしています。', 'info', '一覧は、最初の1日をしのぐための物です。大きな港では、仕組みを早く戻す備えのほうに重さを置きます。'), B('port', '7ページ（PDF 7ページ）', '写しの対象と回数を、止まってよい時間から決めることを示しています。', 'should', '手元の一覧の更新の間隔も、同じ考え方で決めます。')], '危険な荷の場所を間違えると、事故になります。危険な荷だけは、毎回実物を確かめます。', [['隣の会社の設備を借りる', '協定があれば助かります。同じ仕組みを使っていると、一緒に止まります。']]),
      'ts-ship': I(4, '船：4つの網に分ける', '船橋と機関の間も、分ける', '船橋、機関と荷役、船の事務、乗組員の私用を、別の網にします。海図の更新は、検査した媒体で運びます。', '長い航海で、乗組員はインターネットを使います。使うなと言うより、離すほうが守れます。船橋の海図の更新から入った物が、機関まで届かないようにもします。', [B('imo', '4〜5ページ（PDF 6〜7ページ）', '制御の機器の網を、IT の網から分けることなどを、良い進め方に挙げています。', 'should', 'この勧めは、すべての船で使えます。'), B('ur-e26', '4.2.1（PDF 10〜11ページ）', '制御の設備を区画に分け、明示して許した通信だけを区画の間に通すよう求めています。航海と通信の設備は、機関や荷役の設備と同じ区画に置けません。対象の外の網は、信頼しない網として物理的に分けるとしています。', 'must', '4つに分けた理由です。乗組員の網と事務の網は、対象の外の網に当たると読みました。2024年7月より前に契約した船では、改修のときの手本にします。'), B('imo428', '1ページ（PDF 1ページ）', '承認された安全管理の仕組みで、サイバーの危険を考えるべきだとしています。', 'should', '船の安全の手順書の中に、切り替えの手順を入れます。')], '船の回線の装置に、弱点が残ります。陸から、つながった時に版を確かめます。', [['陸から、いつも見張る', '早く気づけます。回線の費用がかかり、切れると見えません。寄港の間は有効です。']]),
      'ts-maint': I(5, '保守は、動いていない時間に限る', '道を開ける人が、3つで違う', '線路は夜の作業の責任者、港は当番の担当、船は船長が、道を開けます。', '開ける人を「IT の担当」にすると、機器が動いているかを知りません。現場の人だけが、安全を確かめられます。', [S('MA-4 Nonlocal Maintenance', '遠くからの保守を承認し、見張るよう求めています。', '承認する人を、現場ごとに決めました。'), S('AC-17 Remote Access', '遠くからの接続の条件を決め、許可してから認めるよう求めています。', '条件に「動いていない時間」を足しました。'), B('ur-e26', '4.2.6.3（PDF 22〜23ページ）', '船の上の責任者が明示して受け入れるまで、遠くからの接続ができないようにし、保守の途中でも中断できるよう求めています。', 'must', '対象の新しい船への要求です。責任者を船長にしたのは、本教材の設計です。')], '急ぎの故障では、時間を選べません。横に人が立つことを条件に、動いている時も認めます。')
    }
  });

  ARCH.sheet({
    id: 'transport-place', page: 'industries', industry: 'transport', no: 'I-56-3', title: '計画と分析はクラウド、動かす物は現場', short: 'クラウドの置き分け',
    lead: '動く物の状態は{{tp-up|上へ送る}}だけです。クラウドから現場へ、動かす命令は送りません。',
    overview: { title: '命令が通る線を、クラウドへ延ばさない', decide: '予約・計画・分析・記録の保管はクラウド、指令と制御と安全は現場に置きます。', why: ['クラウドから動かせると、クラウドの管理者の権限が、列車やクレーンの操作の権限になります。', '状態を送って故障を予測するだけなら、利点の大半は得られます。'], basis: [own('命令を送らない線の引き方は、本教材の設計です。'), B('rail', '5.4.2（PDF 93ページ）', '明示した必要がない限り、制御の仕組みをインターネット上に置かないことを、例に挙げています。', 'info', '例外を作る場合の条件（承認・文書・多要素・記録）も、同じ箇所で確かめました。')], alts: [{ opt: '遠くの倉庫を、クラウドから動かす', why: '人が少なくて済みます。人が入らない区画で、現地の停止のボタンが独立しているなら、検討できます。' }], risk: '現場の中の設備も、クラウドの会社の部品を使い始めています。切れたときに何日動くかを、契約の前に聞きます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS', '現場に残す', [['指令・荷役の管理・制御', 'tp-own'], ['安全の装置と、手作業の計画', 'tp-own'], ['一方向の装置と、中継の区画', 'tp-up']], [
        { id: 'gg', at: 'own', t: 'IoT Greengrass', ic: 'aws:AWS-IoT-Greengrass', s: '切れたらためる', item: 'tp-edge' },
        { id: 'sw', at: [0, 0], t: 'IoT SiteWise', ic: 'aws:AWS-IoT-SiteWise', s: '機器の状態', item: 'tp-up' }, { id: 'iot', at: [1, 0], t: 'AWS IoT Core', ic: 'aws:AWS-IoT-Core', s: '車両の証明書', item: 'tp-dev' }, { id: 'api', at: [2, 0], t: 'API Gateway', ic: 'aws:Amazon-API-Gateway', s: '荷主との受け口', item: 'tp-b2b' }, { id: 'bk', at: [0, 1], t: 'AWS Backup', ic: 'aws:AWS-Backup', s: '設定の写し', item: 'tp-bk' }, { id: 'sh', at: [1, 1], t: 'AWS Security Hub', ic: 'aws:AWS-Security-Hub', s: '横断の検知', item: 'tp-mon' }
      ], W('相互 TLS', '機器の状態と、作業の実績', 'log', '現場から張る。証明書', '常時。切れたらためる', '上へ送るだけにし、命令は受けません。'), icoAws) },
      { t: 'Azure', figure: place('Azure', '現場に残す', [['指令・荷役の管理・制御', 'tp-own'], ['安全の装置と、手作業の計画', 'tp-own'], ['一方向の装置と、中継の区画', 'tp-up']], [
        { id: 'gg', at: 'own', t: 'IoT Operations', ic: 'az:Azure-IoT-Operations', s: '現場で集める', item: 'tp-edge' },
        { id: 'sw', at: [0, 0], t: 'Event Hubs', ic: 'az:Event-Hubs', s: '機器の状態', item: 'tp-up' }, { id: 'iot', at: [1, 0], t: 'IoT Hub', ic: 'az:IoT-Hub', s: '車両の証明書', item: 'tp-dev' }, { id: 'api', at: [2, 0], t: 'API Management', ic: 'az:API-Management-Services', s: '荷主との受け口', item: 'tp-b2b' }, { id: 'bk', at: [0, 1], t: 'Azure Backup', ic: 'az:Backup-Vault', s: '設定の写し', item: 'tp-bk' }, { id: 'd4i', at: [1, 1], t: 'Defender for IoT', ic: 'az:Microsoft-Defender-for-IoT', s: '触らずに見張る', item: 'tp-mon' }
      ], W('相互 TLS', '機器の状態と、作業の実績', 'log', '現場から張る。証明書', '常時。切れたらためる', '上へ送るだけにし、命令は受けません。'), icoAz) }
    ] },
    items: {
      'tp-own': I(1, '現場に残すのは、動かす・止める・続ける物', '回線の先に、安全を置かない', '指令、制御、安全の装置、手作業の計画を現場に置きます。', 'クラウドの障害は、まれでも起きます。その間も、列車は走り、荷は吊られています。', own('本教材の設計です。予約の仕組みが止まることは、手作業で補えると考えました。'), '現場の設備は、更新する人が足りません。中央で同じ型を作り、交換で済むようにします。', [['クラウドの会社の設備を、現場に置く', '管理を中央にまとめられます。切れたときに何がどれだけ動くかを、製品ごとに確かめる必要があります。']]),
      'tp-edge': I(2, '現場の集める役は、ためて送る', '切れても、記録を失わない', '現場の装置が状態を集め、回線が切れたらためて、戻ったら送ります。中継の区画に置きます。', '制御の機器を、直接クラウドと話させません。集める役が1つあれば、相手も1つで済みます。', [B('aws-gg', '概要', 'データが生まれる場所の近くで処理し、手元の出来事に自分で反応できる仕組みだと説明しています。', 'info', '切れている間にためられる量は、この頁では確かめていません。選ぶ前に、現場の日数で試します。'), B('az-iotops', '概要', '現場で動き、設備のデータを集めて扱う仕組みだと説明しています。', 'info', '同じ役割に置きました。')], '集める役が古いままになります。中継の区画の更新の日に、必ず入れます。'),
      'tp-up': I(3, '状態は上へ。命令は降ろさない', '線の向きで、できることを限る', '機器の状態はクラウドへ送りますが、設定や命令は返しません。最も大事な区画は、一方向の装置を通します。', '約束だけだと、便利な機能が後から足されます。戻りの道がなければ、足せません。', [B('aws-sw', '概要', '設備のデータを集め、整理し、見えるようにするサービスだと説明しています。', 'info', '集めて見る役割に限って使います。'), B('sp800-82', '5.2.3.1（PDF 89ページ）', '一方向の装置を使い、向きを限る構成を扱っています。', 'info', '安全の装置と信号の状態に、先に使います。')], '一方向では、届いたかの返事がありません。抜けた番号を数え、欠けを見つけます。', [['両方向にし、許可の一覧で守る', '遠くから直せます。一覧の誤りが事故になるので、止まっている設備の点検に限ります。']]),
      'tp-dev': I(4, '車両と機器は、1台ずつ証明書を持つ', '盗まれた1台を、すぐ止める', '車両・船・端末に1台ずつ証明書を入れ、台帳と結びます。廃車と売却のときに止めます。', '同じ鍵を全部に入れると、1台が盗まれただけで全部を入れ替えることになります。', [S('IA-3 Device Identification and Authentication', '接続する前に、機器を一意に識別し認証するよう求めています。', '1台ごとに分けることを、「一意に」と読みました。')], '証明書の期限が、航海の途中で切れることがあります。期限を、最も長い航海より長くします。'),
      'tp-b2b': I(5, '荷主との受け口は、1つにまとめる', '相手の数だけ、穴を開けない', '荷主と船会社は、同じ受け口から、相手ごとの鍵で入ります。形と量を確かめ、おかしな相手だけを止めます。', '相手ごとに線を引くと、止めたい1社だけを止められません。', [S('CA-3 Information Exchange', '外とのやり取りを、取り決めで管理するよう求めています。', '取り決めの数と、受け口の相手の数を同じにします。'), B('truck', '5.4.2.1（PDF 91ページ）', '客に向けた貨物の追跡などのサービスについて、多要素認証、アカウントのロック、いつもと違う接続の知らせ、ログインの履歴の表示を例に挙げています。', 'info', '荷主の人が画面で入る場合に使います。機械どうしのつなぎは、相手ごとの鍵で守ります。')], '受け口が止まると、全員が止まります。電話と表での受け方を、相手にも渡しておきます。'),
      'tp-bk': I(6, '機器の設定を、クラウドに写す', '計画より、設定が失えない', '信号・クレーン・搬送の機器の設定を、変えるたびに写し、消せない場所に置きます。', '機器の会社にも、最後の設定が残っていないことがあります。失うと、試験からやり直しになります。', [S('CP-9 System Backup', '利用者とシステムの情報の写しを取り、守るよう求めています。', 'システムの情報に、機器の設定を入れました。'), B('aws-vault', '概要', '写しの保管庫に、変えられない保管の決まりを掛ける仕組みを説明しています。', 'info', '古い設定も、機器の寿命の間は残します。')], '設定には、守りの弱点も書かれています。読める人を絞り、暗号化します。'),
      'tp-mon': I(7, '見張りは、触らない道具で', '現場の言葉で知らせる', '写した通信を見る道具で、新しい機器と、いつもと違う命令を見つけます。知らせには、機器の番号ではなく場所の名前を付けます。', '「10.2.3.4 で異常」と言われても、指令の人は動けません。「3番のクレーン」なら動けます。', [B('az-iot', '概要', '機器に道具を入れず、網から見張る仕組みを説明しています。', 'info', '古い機器に向く方法です。'), S('CM-8 System Component Inventory', '部品の一覧を作り、保つよう求めています。', '一覧に、場所の名前を必ず入れます。')], '工事のたびに、知らせが増えます。工事の予定と照らして消す役を決めます。')
    }
  });

  ARCH.sheet({
    id: 'transport-review', page: 'industries', industry: 'transport', no: 'I-56-4', title: '現場で「切ってみて」と聞く', short: '設計の点検',
    lead: '線を1本ずつ切ったと考え、何が起きるかを現場の人に答えてもらいます。{{tr-it|事務の線}}から始めると、答えやすくなります。',
    overview: { title: '図の線を、問いに変える', decide: '構成図の線を1本ずつ選び、「切れたら、だれが、何をするか」を聞きます。', why: ['「対策をしていますか」という問いには、だれでも「はい」と答えます。切れた後の動きを聞くと、手順がない所が分かります。'], basis: [own('問い方は、本教材の設計です。'), S('CP-4 Contingency Plan Testing', '備えの計画を試し、結果を見直すよう求めています。', '話し合いで行う、最初の試験としました。')], risk: '本当に切る試験は、客のいない夜か、整備の日に限ります。安全の担当が、必ず横にいます。' },
    figure: { type: 'matrix', cols: ['切る線', '聞くこと', '合格の答え', 'よくある誤り'], rows: [
      { item: 'tr-it', ic: 'briefcase', cells: ['事務と運行の間', '次の列車と荷は、何で決めるか', '手元の1日分で決める', '計画の仕組みが、事務の側にしかない'] },
      { item: 'tr-id', ic: 'person_key', cells: ['中央の認証', '指令の人は、どう入るか', '区画の中の認証で入る', '共用の名前を、全員が知っている'] },
      { item: 'tr-ven', ic: 'wrench_screwdriver', cells: ['保守の線', 'だれが開け、いつ閉じるか', '現場の人が、作業ごとに', '会社の機器が、いつもつながっている'] },
      { item: 'tr-mon', ic: 'eye', cells: ['見張りの線', '見えなくなったと、何分で気づくか', '10分以内に、指令へ電話', '見張りが止まっても、だれも知らない'] },
      { item: 'tr-rec', ic: 'arrow_undo', cells: ['機器の設定', '壊れた機器を、何で戻すか', '網から離した写しで戻す', '写しが、同じ網のサーバーにある'] },
      { item: 'tr-safe', ic: 'shield_checkmark', cells: ['安全の装置', '遠くから変えられるか', '変えられない。二人で現地へ', '点検のための無線が、残っている'] },
      { item: 'tr-rule', ic: 'gavel', cells: ['行き先の国', 'どの国の規則が当たるか', '路線と港ごとに、答えられる', '日本の指針だけを見ている'] }
    ] },
    items: {
      'tr-it': I(1, '事務の線：最初の1時間を聞く', '止まったときの影響を、時間で描く', '1時間後、半日後、1日後に何が止まるかを、現場の人に並べてもらいます。', '復旧の目標は、この答えから決まります。IT の担当だけで決めると、短すぎるか長すぎます。', [B('port', '7ページ（PDF 7ページ）', '止まってよい荷役の時間を踏まえることを示しています。', 'should', '時間を、現場に聞くことにしました。'), B('port-ciso', '1.8.2（PDF 43〜44ページ）', '復旧の目標を決めるときは、どのくらい止まると客を失うかを考えることが重要だとしています。', 'should', '現場の答えに、荷主が待てる時間も足して並べます。')], '「止まったことがない」と言われることがあります。工事や停電の日の経験を聞きます。'),
      'tr-id': I(2, '認証の線：札を持って来てもらう', '特権の数を数える', '指令の席で、交代の操作を見せてもらいます。管理者の札が何枚あるかも数えます。', '共用の名前は、書類には出てきません。席に座ると分かります。', [B('rail', '5.4.2（PDF 93ページ）', '認証がない制御の仕組みでは、場所の限定や利用者の管理などの代わりの対策を取る必要があるとしています。', 'need', '代わりの対策があるかを、席で確かめます。')], '見せてもらう間も、運行は続いています。交代の時間に合わせて行きます。'),
      'tr-ven': I(3, '保守の線：光っている機器を探す', '外部接続の点検は、部屋の中で', '機器の部屋で、通信の装置を全部数え、一覧と比べます。', '工事の後に残った装置が、入口になります。書類の一覧は、更新が遅れます。', [B('port-ref', '18・22ページ（PDF 18・22ページ）', '障害の課題と、外からの接続を絞る要点を示しています。', 'should', '「絞れているか」を、装置の数で確かめます。'), B('truck', '5.1.2（PDF 71ページ）', '供給者との合意の中身を定期に確かめ、供給者が作った報告書の見直しや監査を行うよう示しています。', 'should', '部屋で数えた結果と、会社の報告書を並べます。')], '機器の中に組み込まれた通信の部品は、見えません。会社に、部品の一覧を求めます。', [['会社の報告書で確かめる', '多くの現場を早く見られます。年に1回は、部屋で数えます。']]),
      'tr-mon': I(4, '見張りの線：黙って止めてみる', '監視の点検', '現場と相談した上で、見張りの記録を止め、気づくまでの時間を測ります。', '見張りが止まっていることは、静かなことと区別できません。', [S('AU-5 Response to Audit Logging Process Failures', '記録の失敗を、決めた時間のうちに知らせるよう求めています。', '時間を10分と決めて測ります。')], '本当の異常と重なるおそれがあります。SOC の責任者だけには、先に知らせます。'),
      'tr-rec': I(5, '設定の線：1台だけ、戻してみる', '復旧の点検', '予備の機器に、写しから設定を入れて動かします。', '写しがあっても、古い版の道具でしか読めないことがあります。', [B('rail', '5.1.3.2（PDF 74ページ）', '写しから戻せることを確かめることを、例に挙げています。', 'info', '全部ではなく、1台で始めます。'), B('truck', '5.1.3.3（PDF 74ページ）', '写しから戻す試験や、定期の訓練を、年1回程度行うことを、具体の例に挙げています。', 'info', '本教材では、1台ずつでも、年に1回は必ず行う形に強めました。'), B('ur-e26', '4.5.2（PDF 38ページ）', '対象の設備と網に、写しを取って戻す働きを持たせ、写しを定期に保守し、試すよう求めています。', 'must', '対象の新しい船への要求です。船では、寄港の間に行います。')], '予備の機器がない場合は、会社の試験の設備を借ります。'),
      'tr-safe': I(6, '安全の線：ないことを確かめる', '「つながっていない」を、証拠にする', '安全の装置から出る線を、1本ずつ目で追い、写真に残します。', '「つながっていません」は、作った時の話です。点検のための線が、後から足されています。', [S('SC-3 Security Function Isolation', '守りの機能を、ほかの機能から離すよう求めています。', '離れていることを、実物で示します。')], '無線の部品は、目で追えません。電波を調べる道具を使います。'),
      'tr-rule': I(7, '規格の線：路線と港ごとに答える', '義務と勧めを、分けて並べる', '走る国、寄る港、船の旗の国ごとに、当たる規則を1枚の表にします。船は建造の契約の日、トラックは国の指定の有無も書きます。', '同じ船でも、寄る港で当たる規則が変わります。会社に1つの答えはありません。', [B('cfr101', '§101.650', '米国籍の船と、米国の港の施設などに、アカウント・記録・区画などの対策を求めています。', 'must', '外国籍の船には当たりません。施設を持つ会社は確かめます。', { u: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-H/part-101/subpart-F#101.650' }), B('ur-e26', '1章の注と 1.3.1（PDF 1〜2ページ）', '2024年7月1日以後に建造の契約をした船に、船級協会がそろって当てるとしています。対象に、国際航海の旅客船や、国際航海の総トン数500トン以上の貨物船などを挙げています。ほかの船には、義務のない手引きとして使えるとしています。', 'must', '船ごとに、契約の日・大きさ・航路で、当たるかを分けます。'), B('ur-e27', '4.1 表1・4.2（PDF 9〜12ページ）', '対象の船に載せるシステムに、利用者の識別、記録、写し、復旧などの30の働きを求めています。信頼しない網とつながるシステムには、多要素認証などを足して求めています。', 'must', '機器を選ぶときの、条件の一覧に使います。'), L('l-truck-r', 'Mp-Ch_2-Se_1-At_2_5', '第2条の5第2項', '国土交通大臣が指定した事業者に、サイバーセキュリティの確保について、安全管理規程に書くよう求めています。', 'トラックの会社は、指定を受けているかを最初に答えます。'), B('port-adm', '2.1.1（PDF 7〜8ページ）', '港湾運送の事業計画に、コンテナの管理の仕組みの概要と守り方を書かせて、国が審査すると説明しています。その仕組みを使う事業は、経済安全保障の事前審査の対象にも加わったとしています。', 'info', '港の会社は、仕組みを入れ替える前に、この2つの手続きが要るかを答えます。'), B('ur-list', 'E26 と E27 の行', 'E26 は2023年11月の Rev.1、E27 は2023年9月の Rev.1 を、現行の版として載せています。', 'info', '2026年12月31日に確かめました。新しい船の契約の前に、もう一度一覧を見ます。')], '規則の期限が毎年来ます。米国の鉄道の指令は、2027年5月2日までの版です。')
    },
    body: [{ h: '当てはまる規格と制度' }, { table: { caption: '日本の事業者を中心に並べました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '強さ'], rows: [['鉄道分野の安全ガイドライン 第6版', '日本の鉄道', '勧め。区画・接続・写しの具体例'], ['港湾分野の安全ガイドライン 第3版', '日本の港の事業者', '勧め。一部は、港湾運送事業法で必須'], ['船舶運航の安全ガイドライン 第2版', '日本の船の運航', '勧め。制御の網の扱い'], ['貨物自動車運送の安全ガイドライン 第2版', '日本のトラックの運送', '勧め。客の画面、保守の条件、写し'], ['貨物自動車運送事業輸送安全規則 第2条の5第2項', '国が指定したトラックの事業者', '義務。安全管理規程に書く'], ['IACS UR E26・E27 Rev.1', '2024年7月1日以後に契約した、対象の船と、その機器', '船級協会が当てる要求。区画、遠隔の接続、復旧'], ['IMO MSC-FAL.1/Circ.3/Rev.4', '海運に関わる組織', '勧め。良い進め方の一覧'], ['33 CFR Part 101 Subpart F', '米国籍の船、米国の施設', '義務'], ['TSA SD 1580/82-2022-01E', '米国で指定された鉄道', '義務。2027年5月2日まで']] } }, { p: '同じ会社でも、船の契約の日や、トラックの事業の指定の有無で、当たる物が変わります。{{tr-rule|規格の線}}で、1つずつ答えます。' }]
  });

  /* ============ ⑬ SaaS・IT サービス・データセンター ============ */
  industry({
    id: 'saas', no: 'I-57', name: 'SaaS・IT サービス・DC',
    sum: '1つの失敗を、全部の顧客へ広げない',
    title: 'SaaS・IT サービス・データセンター：失敗を、1社の中で止める',
    lead: '多くの会社に、ソフトや運用や設備を貸す会社を例にします。自社が破られると、顧客が一度に破られます。{{tenant|顧客の境}}で横への広がりを、{{plane|運営の面}}で上からの広がりを、{{ship|出荷の道}}で配る物からの広がりを止めます。',
    axes: {
      avail: X(3, '1社の停止が、何千社の停止になります。顧客は、代わりをすぐに用意できません。約束した稼働の割合は、契約の一部です。'),
      integ: X(3, '配る更新に悪い物が混ざると、顧客が自分の手で取り込みます。正しい相手から来た物なので、だれも疑いません。', T('T1195.002', 'Compromise Software Supply Chain', '配られる前のソフトを、書き換える手口を載せています。', '自社が、供給網の起点になる側だと読みました。')),
      conf: X(3, '顧客が預けた、中身を知らない情報を持ちます。別の会社の情報が1行見えただけで、信用を失います。'),
      safety: X(1, '人の体への影響は、直接にはありません。病院や工場が顧客にいる場合は、その顧客の重さを引き継ぎます。'),
      rt: X(1, '画面の速さは大事ですが、機械の制御のような厳しさはありません。'),
      b2b: X(3, '相手は全部、外の会社です。顧客の仕組みと API でつながり、運用では顧客の中に入ります。', T('T1199', 'Trusted Relationship', '取引先のつながりを使って入り込む手口を載せています。', '自社が「信頼された相手」として使われる側です。')),
      reg: X(2, '直接の規制より、顧客の規制が契約を通して届きます。大きな事業者は、国の制度の対象にもなります。EU には、クラウドなどの事業者に直接かかる規則もあります。', [L('l-cyber', 'Mp-Ch_2-At_4', '第4条', '基幹のインフラの事業者に、対象となる設備を届け出ることを求めています。', '自社が対象の事業者か、顧客が対象かで、求められる物が変わります。'), L('eu-2690', 'art_1', '第1条', '対象に、クラウド、データセンター、配信の網、運用の請負、セキュリティの運用の請負、オンラインの市場などの事業者を挙げています。', 'この教材で EU の規則を引く所は、ここに並ぶ事業者だけの義務です。ほかの会社には、設計の参考です。')]),
      ot: X(1, '画面だけの事業なら、ほぼありません。データセンターを持つ会社は、電源と空調の制御を「重い」に上げます。'),
      remote: X(1, '拠点は少なく、人がいる場所です。'),
      pii: X(2, '持つのは、顧客の顧客の情報です。量は多くても、使う目的を決めるのは顧客です。')
    },
    add: [
      { ic: 'plug_connected', p: ['b2b', 'm2m'], from: 'saas', if: W('相互 TLS', '顧客の仕組みへの操作', 'ctl', '顧客が発行した、顧客ごとの資格情報', '作業のたび', '顧客が、自分の側でいつでも止められるようにします。'),
        key: 'reach', t: '顧客への入口', s: '顧客が開ける', title: '顧客の中へ入る権限は、顧客が持つ', sum: '運用を請け負うときの決まり',
        decide: '運用で顧客の環境に入る権限は、顧客ごとに別にし、顧客が発行して、顧客が止められる形にします。',
        why: ['自社が破られたとき、自社に止めてもらうのを待つ顧客を作りたくありません。止める力を、相手に渡しておきます。'],
        basis: [B('msp', '顧客との境と契約についての勧め', '使わなくなったアカウントの無効化、接続の確認、多要素認証を、契約に書くことなどを勧めています。', 'should', '「顧客が止められる」を、契約と設計の両方に書きます。'), L('eu-2690', 'anx_1', '附属書 6.7.2(h)', '対象の事業者に、サービスの提供者からの接続を、承認の依頼の後に、保守の間などの決めた時間だけ許すよう求めています。', 'EU で対象となる顧客は、自社の接続にも同じ条件を求めます。')],
        risk: '顧客によっては、止め方を知りません。契約の日に、一度止めてもらう練習をします。' },
      { ic: 'megaphone', p: ['tip', 'p-tprm'], from: 'saas', kind: 'mgmt', if: W('HTTPS', '障害と侵害の知らせ、顧客ごとの記録', 'log', '本体と別の仕組みから出す', '起きたとき', '本体が止まっていても、知らせを出せるようにします。'),
        key: 'status', keep: true, t: '知らせの窓口', s: '本体と別に置く', title: '顧客に知らせる仕組みを、本体と別に持つ', sum: '何が起き、何をしてほしいか',
        decide: '障害と侵害の知らせを出す画面と連絡先を、別の会社の仕組みに置きます。顧客が自分の記録を取り出せる口も用意します。',
        why: ['本体と同じ場所に知らせの画面があると、一緒に消えます。顧客は、自社の情報が影響を受けたかを、自分で調べる必要があります。'],
        basis: [S('IR-4(10) Supply Chain Coordination', '供給網に関わる出来事では、関わるほかの組織と対応を合わせるよう求めています。', '顧客を、対応を合わせる相手としました。'), own('別の会社の仕組みに置く設計は、本教材の判断です。')],
        risk: '確かめる前に知らせると、間違うことがあります。「調べている」とだけ、先に知らせる型を作ります。' },
      { ic: 'cube_multiple', p: ['p-acct', 'saas'], from: 'cloud', kind: 'data', if: W('OIDC', '利用者と、顧客の番号が入った証', 'id', '顧客の番号を、サーバーの側で確かめる', '要求のたび', '画面から来た顧客の番号を、信じないためです。'),
        key: 'tenant', t: '顧客の境', s: '番号で必ず絞る', title: '顧客の境を、プログラムの外にも引く', sum: '書き忘れても、隣が見えない',
        decide: 'どの顧客の情報かを、要求の入口で決め、データを読む権限そのものに結び付けます。プログラムの中の条件だけに頼りません。',
        why: ['何百人もの開発者が、すべての画面に「自社の分だけ」と書き続けるのは無理です。1か所の書き忘れが、全部の顧客に見えます。'],
        basis: [B('aws-iso', '本文（認証と分離の違い）', '認証と認可ができていても、それだけでは分離したことにならないと説明しています。', 'info', 'ログインの設計とは別に、境の設計を1枚作る理由です。'), S('SC-4 Information in Shared System Resources', '共有の資源を通じた、許可のない情報の移動を防ぐよう求めています。', '一時の置き場や検索の索引も、共有の資源に数えました。')],
        risk: '集計や検索の索引には、境が入りにくくなります。新しい置き場を足すたびに、境の試験を足します。' },
      { ic: 'person_wrench', p: ['pam', 'admin'], from: 'cloud', kind: 'mgmt', if: W('HTTPS', '運営の操作の依頼', 'ctl', '盗まれにくい認証と、理由と、期限', '作業のたび', '運営の人が、顧客の情報に直接触れないようにします。'),
        key: 'plane', t: '運営の面', s: '顧客の面と別', title: '運営の仕組みを、顧客の仕組みと分ける', sum: '全部の顧客に届く権限を、普段は持たない',
        decide: '契約・設定・配布をする運営の面を、顧客が使う面とは別のアカウントに置きます。顧客の中身は、頼まれた時だけ、期限つきで見ます。',
        why: ['攻撃者が欲しいのは、1社の情報ではなく、全部に届く運営の権限です。社員が便利さのために持つ権限が、そのまま標的になります。'],
        basis: [B('msp', '「Do not reuse admin credentials」の項', '管理者の資格情報を、複数の顧客で使い回さないことを勧めています。', 'should', '運営の人の権限を、顧客ごと・作業ごとに発行する形にしました。'), S('AC-6 Least Privilege', '仕事に要る範囲の権限だけを許すよう求めています。', '「普段は何も持たない」を、最初の状態にします。'), L('eu-2690', 'anx_1', '附属書 6.8.2(f)(g)', '対象の事業者に、管理のための網を業務の網から分け、管理の通信もほかの通信から分けるよう求めています。', 'EU の対象の事業者への義務です。アカウントに加え、網も分けます。')],
        risk: '障害のとき、承認を待つ時間が延びます。見るだけの権限は、先に広めに渡します。' },
      { ic: 'signature', p: ['devsec', 'p-signing', 'p-gate'], from: 'cloud', if: W('HTTPS', '署名した部品と、作った記録', 'ctl', '署名を確かめないと動かない', '出荷のたび', '人の手で、本番へ直接置けないようにします。'),
        key: 'ship', t: '出荷の道', s: '署名と段階', title: '出荷の道を1本にし、少しずつ配る', sum: '1%の顧客で確かめてから、全部へ',
        decide: '本番へ入る道を1本にし、作った記録と署名を確かめます。最初は自社、次に一部の顧客、最後に全部へ配ります。',
        why: ['攻撃でも、ただの間違いでも、全部の顧客へ同時に届けば結果は同じです。配る速さを落とすことが、いちばん安い守りです。'],
        basis: [B('slsa', 'Build L2 と L3', '作る基盤が作った記録に署名することと、作業どうしが影響しないことを、段階に分けて示しています。', 'info', '自社の基盤を L3 に近づけることを、目標にしました。', { sec: 'build-l3-hardened-builds' }), S('SR-4 Provenance', '部品とデータの来歴を、記録し維持するよう求めています。', '顧客に渡せる形で、記録を残します。')],
        risk: '急ぎの弱点の修正も、段階を通ると遅れます。段階を飛ばさず、間隔だけを短くした道を用意します。' }
    ],
    change: [
      { key: 'c-ciam', at: 'ciam', title: '顧客の ID は、顧客の会社に任せる', sum: '自社では、パスワードを預からない', decide: '会社の顧客には、その会社の認証基盤でのログインを標準にします。小さな顧客には、パスキーを用意します。',
        why: ['顧客の退職者を、自社は知りません。顧客の基盤につなげば、辞めた日に入れなくなります。'], basis: S('IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別し認証するよう求めています。', '識別を、本人をよく知る顧客の会社に任せる形にしました。'), risk: '顧客の基盤が破られると、自社にも入られます。大事な操作は、もう一度確かめます。' },
      { key: 'c-log', at: 'mgmt-soc', title: '記録を、顧客にも渡す', sum: '守りの半分は、顧客の側にある', decide: '自社の見張りの記録とは別に、顧客ごとの操作の記録を、追加の料金なしで取り出せるようにします。',
        why: ['顧客の利用者の乗っ取りは、顧客のほうが早く気づけます。記録がなければ、気づきようがありません。'], basis: [B('msp', '記録についての勧め', '重要な記録を、少なくとも6か月は保管することを勧めています。', 'should', '顧客に渡す記録も、同じ長さを最低の線としました。'), own('追加の料金を取らないことは、本教材の考え方です。')], risk: '別の顧客の記録が混ざると、それ自体が漏えいです。取り出す口も、顧客の境の試験に入れます。' },
      { key: 'c-dc', at: 'onprem', title: '設備を貸すなら、物の境も引く', sum: 'データセンターの場合', decide: '顧客ごとに棚の鍵を分け、入った人を記録します。電源と空調の制御は、事務の網からも顧客の網からも離します。',
        why: ['論理の境がどれだけ強くても、隣の棚に手が届けば終わりです。空調が止まれば、全部の顧客が止まります。'], basis: [S('PE-3 Physical Access Control', '出入口で、入る人の権限を確かめ、記録するよう求めています。', '建物の入口だけでなく、棚の単位まで細かくしました。'), B('sp800-82', '2.3.5（PDF 39ページ）', '建物の設備を制御する仕組みも、制御の技術の1つとして扱っています。', 'info', '空調と電源を、工場の機器と同じ考え方で囲います。'), L('eu-2690', 'art_8', '第8条', 'データセンターの事業者について、施設への物理的な立ち入りの守りが破られたことも、重大な出来事の基準に挙げています。', 'EU の対象の事業者への義務です。棚の鍵と入室の記録を、出来事の調べに使える形で残します。')], risk: '設備の保守の会社は、どの部屋にも入ります。作業のときに、社員が横に付きます。' }
    ],
    keep: [
      { key: 'k-data', at: ['tenant', 'status'], title: '運営の面が止まっても、顧客の仕事は続く', sum: '新しい契約は止めてよい', decide: '運営の面・配布・請求が止まっても、すでに使っている顧客は使い続けられるようにします。',
        why: ['運営の面に攻撃の疑いがあるとき、ためらわずに切れるようにするためです。'], basis: [S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '決めた状態を「最後に正しかった設定で動き続ける」にしました。'), own('2つの面の頼り合いをなくす設計は、本教材の判断です。')], risk: '切っている間、退職者の停止なども届きません。続けてよい時間に上限を置きます。' }
    ],
    note: '「顧客」は、自社のサービスを使う会社を指します。その会社の利用者も、画面を使います。',
    overview: { title: '「自社が破られた日」から逆に設計する', decide: '自社の守りを高めることと同じ重さで、自社が破られても顧客に届かない線を設計します。',
      why: ['守りを厚くしても、破られる確率はゼロになりません。顧客の数だけ被害が掛け算になるので、確率より、掛け算を小さくするほうが効きます。', '線は3本です。横は顧客の境、上は運営の面、流れは出荷の道です。どれか1本が欠けると、残りの2本を回り込まれます。'],
      basis: [own('3本の線の整理は、本教材の設計です。'), B('msp', '冒頭の説明', '運用を請け負う事業者を足場にして、その顧客へ広がる攻撃への注意と、双方が行う対策をまとめています。', 'should', '自社と顧客の両方の仕事として、線を引きました。')],
      alts: [{ opt: '顧客ごとに、全部を別に作る', why: '境は最も確かです。更新が顧客の数だけ要り、遅れた所が弱点になります。大きな数社だけが相手なら選べます。' }], risk: '顧客の側の設定の誤りは、残ります。安全な側を最初の設定にし、緩めるときに理由を聞きます。' },
    body: [...impact('仕組み', [
      ['顧客の面', '全部の顧客の仕事が、同時に止まる', '多くの会社の情報が一度に漏れる。{{tenant|顧客の境}}で1社に収める', '顧客が、間違った数字で判断する'],
      ['運営の面', '新しい契約と設定だけが止まる', '全部の顧客の構成が分かる', '全部の顧客に、悪い設定が配られる。{{plane|分ける}}理由'],
      ['出荷の道', '直した版を配れない', 'プログラムと鍵が漏れる', '署名の付いた悪い物が届く。{{ship|少しずつ配る}}'],
      ['知らせの窓口', '障害の日に、顧客が何も分からない', '障害の中身が早く知られる', '偽の案内で、パスワードを集められる']
    ]), { h: '攻撃は、どの道から来るか' }, { ol: ['運営の担当の端末から、全部の顧客へ。{{plane|運営の面}}に、顧客のデータを読む権限を持たせません。', '外の部品や、作る工程から、配る物へ。{{ship|作った記録と署名}}を、受け取る側で確かめます。', '1社の顧客の利用者から、隣の会社へ。{{tenant|プログラムの外の境}}で止めます。', '自社が預かった権限から、顧客の中へ。{{reach|顧客が閉じられる入口}}だけを使います。'] }, { h: '始めたばかりの会社では' }, { p: '専有の環境を作る前に、{{tenant|顧客の境}}の試験を1つ書きます。別の会社として入り、隣の情報を取りに行く試験です。これを出荷のたびに動かすと、書き忘れの多くが止まります。' }]
  });

  /* 分け方の比較。左から入口・処理・置き場 */
  const tenantView = (cells, note, ifs) => {
    const cols = [[214, '入口'], [430, '処理'], [646, '置き場']], part = [['p-apigw'], ['p-bizapp'], ['p-bizdb']];
    return { w: 860, h: 330, zones: cols.map(([x, t], i) => ({ id: 'z' + i, x, y: 8, w: 206, h: 314, t, ic: ['door', 'server', 'database'][i], tone: i === 2 ? 'central' : undefined })),
      nodes: [{ id: 'a', x: 20, y: 56, w: 130, h: 84, t: 'A 社（架空）', ic: 'building', p: ['cust'], item: 'tv-id' }, { id: 'b', x: 20, y: 206, w: 130, h: 84, t: 'B 社（架空）', ic: 'building_shop', p: ['cust'], item: 'tv-id' },
        ...cells.flatMap(([shared, t, s, ic, item, same], i) => shared
          ? [{ id: 'c' + i, x: cols[i][0] + 28, y: 56, w: 150, h: 234, t, s, ic, p: part[i], item, tone: same ? undefined : 'add' }]
          : [0, 1].map(k => ({ id: 'c' + i + k, x: cols[i][0] + 28, y: 56 + k * 150, w: 150, h: 84, t: t + (k ? '（B）' : '（A）'), s, ic, p: part[i], item })))],
      edges: [0, 1, 2].flatMap(i => [0, 1].map(k => ({ from: i ? 'c' + (i - 1) + (cells[i - 1][0] ? '' : k) : 'ab'[k], to: 'c' + i + (cells[i][0] ? '' : k), fs: 'r', ts: 'l', ...(cells[i][0] ? { tp: k ? .82 : .18 } : {}), ...(i && cells[i - 1][0] ? { fp: k ? .82 : .18 } : {}), if: ['in', 'pr', 'db'][i], ...(k || i ? {} : { lab: 'HTTPS' }) }))), ifs, note };
  };
  const tIf = { in: W('HTTPS', '利用者の要求', 'biz', '顧客の会社の認証と、顧客の番号', '常時', '顧客の番号を、入口で一度だけ決めます。'), pr: W('HTTPS', '顧客の番号を付けた要求', 'biz', '中の仕組みどうしの証明', '常時', '次の部品が、番号を推測しなくて済むようにします。'), db: W('TLS', 'その顧客のデータ', 'biz', '番号と結び付いた、短い期限の権限', '要求のたび', 'プログラムが間違えても、権限で止まります。') };

  ARCH.sheet({
    id: 'saas-tenant', page: 'industries', industry: 'saas', no: 'I-57-1', title: '分ける所と、分け合う所を選ぶ', short: '顧客の分け方',
    lead: 'A 社と B 社（どちらも架空）が、どこまで同じ部品を使うかを見比べます。大きな箱が、分け合う部品です。多くの場合、{{tv-mix|置き場だけを分ける形}}から始めます。',
    overview: { title: '全部か、なしかで決めない', decide: '入口・処理・置き場の3つを別々に決めます。漏れたときに困る物ほど分け、数が増えるほど費用がかかる物ほど分け合います。',
      why: ['「専有か共有か」の議論は、答えが出ません。3つに分けて考えると、「置き場は分け、入口は分け合う」のように、部品ごとに答えを出せます。'], basis: [B('az-mt', 'テナントのモデルの説明', '専有から全部の共有までの間に、一部だけを共有するいくつかの形があることを、長所と短所と一緒に説明しています。', 'info', '3つの部品で選ぶ見方に、整理し直しました。')], risk: '形が混ざると、運営が複雑になります。選べる形は、多くて2つまでにします。' },
    figure: { type: 'views', views: [
      { t: '全部を分ける', figure: tenantView([[false, '入口', '顧客ごと', 'door', 'tv-silo'], [false, '処理', '顧客ごと', 'server', 'tv-silo'], [false, 'データ', '顧客ごと', 'database', 'tv-silo']], '顧客が増えるたびに、同じ物を自動で作ります。', tIf) },
      { t: '置き場だけ分ける', figure: tenantView([[true, '共通の入口', '顧客の番号を\nここで決める', 'door', 'tv-id'], [true, '共通の処理', '顧客ごとの\n権限を借りる', 'server', 'tv-mix'], [false, 'データ', '鍵も顧客ごと', 'database', 'tv-mix']], '本教材が、出発点として勧める形です。', tIf) },
      { t: '全部を分け合う', figure: tenantView([[true, '共通の入口', '顧客の番号を\nここで決める', 'door', 'tv-id'], [true, '共通の処理', '使いすぎを\n顧客ごとに止める', 'server', 'tv-noisy'], [true, '共通のデータ', '行ごとに\n顧客の番号', 'database', 'tv-pool']], '1つの誤りが、全部の顧客に見えます。', tIf) }
    ] },
    items: {
      'tv-id': I(1, '顧客の番号は、入口で一度だけ決める', '画面から来た番号を、信じない', 'ログインの証から顧客の番号を取り出し、後ろの部品へは、書き換えられない形で渡します。', '番号を画面の住所や入力から取ると、数字を変えるだけで隣の会社になれます。', [B('aws-iso', '本文（認証と分離の違い）', '顧客の文脈を使って、資源への届き方を限ることが分離だと説明しています。', 'info', '文脈を作る場所を、1か所に決めました。'), S('AC-3 Access Enforcement', '承認した権限を、強制するよう求めています。', '強制に使う値を、本人が変えられないようにします。')], '1人が2社に属する場合があります。切り替えるときに、もう一度入り直してもらいます。', [['部品ごとに、番号を確かめ直す', '1つの誤りに強くなります。作り方がそろわないと穴ができるので、共通の部品にして配ります。']]),
      'tv-silo': I(2, '全部を分ける：大きな数社と、規制の厳しい顧客に', '境は確かだが、更新の数が増える', '顧客ごとに、入口から置き場までを別のアカウントに作ります。作るのも更新するのも、自動にします。', '境の誤りが起きにくくなります。ただ、100社なら100回の更新が要り、遅れた1社が弱点になります。', [B('az-mt', '自動で作る専有の形の説明', '顧客ごとに別の配置を持つ形と、その費用や更新の手間を説明しています。', 'info', '自動化できない数になったら、選ばないことにしました。')], '顧客の要望で、1社だけ違う設定が生まれます。違いの数を数え、増やさない決まりを作ります。', [['顧客の契約したクラウドに、置いてもらう', '顧客が自分で管理できます。版がそろわなくなります。官公庁など、置き場所の条件が厳しい相手に使います。']]),
      'tv-mix': I(3, '置き場だけ分ける：出発点にする形', '漏れて困る物だけを、確実に分ける', '入口と処理は分け合い、データの置き場と鍵は顧客ごとに分けます。処理は、その顧客の権限を短い間だけ借ります。', '処理には中身が残りません。残る場所だけを分ければ、費用と確かさの釣り合いが取れます。', [S('SC-4 Information in Shared System Resources', '共有の資源を通じた、許可のない情報の移動を防ぐよう求めています。', '処理の側の一時の置き場も、使い終わったら消します。'), own('出発点として勧めるのは、本教材の判断です。')], '置き場の数が、クラウドの上限に届くことがあります。上限と、超えたときの分け方を先に調べます。', [['顧客の大きさで、置き場の形を変える', '費用が合いやすくなります。移すときの手順が要ります。顧客の差が大きい場合に選びます。']]),
      'tv-pool': I(4, '全部を分け合う：境の試験が、命綱', '1行の書き忘れが、漏えいになる', '1つの置き場に全部の顧客を入れ、行ごとの番号で絞ります。置き場の機能で強制し、出荷のたびに隣を見に行く試験を動かします。', '小さな顧客が何万社もいる場合、分けるのは現実的ではありません。その代わり、試験を守りの中心にします。', [B('aws-avp', '概要', 'アプリの細かな認可を、プログラムの外の決まりとして管理するサービスだと説明しています。', 'info', '条件をプログラムの外に出す方法の例です。'), S('CA-8 Penetration Testing', '決めた頻度で、侵入の試験を行うよう求めています。', '隣の会社を見に行く試験を、毎回の自動の試験にも入れます。')], '集計・検索・写しには、番号の条件が効かないことがあります。別の置き場ができるたびに、試験を足します。', [['プログラムの中の条件だけで絞る', '早く作れます。人が見落とすことを前提にできないので、本番では使いません。']]),
      'tv-noisy': I(5, '使いすぎを、顧客ごとに止める', '1社の特売が、全員の停止になる', '要求の数・処理の時間・保管の量に、顧客ごとの上限を付けます。', '止まる原因は、攻撃より、1社の急な利用のほうが多くなります。同じ仕組みで両方に効きます。', [S('SC-5(2) Capacity, Bandwidth, and Redundancy', '容量などの余裕を管理して、大量の通信の影響を抑えるよう求めています。', '余裕を、顧客の単位で分けました。')], '上限に当たった顧客は、障害だと思います。近づいたら、先に知らせます。', [['上限を設けず、自動で増やす', '顧客は喜びます。攻撃の費用も払うことになります。大口の顧客だけに、契約で広げます。']])
    }
  });

  ARCH.sheet({
    id: 'saas-core', page: 'industries', industry: 'saas', no: 'I-57-2', title: '顧客の面と、運営の面を、別の家に建てる', short: '構成図',
    lead: '中央が顧客の面、右が運営の面です。間をつなぐのは、{{sc-conf|設定を取りに行く線}}と、{{sc-ship|署名した部品}}だけです。運営の人は、{{sc-jit|頼まれた時だけの権限}}で入ります。',
    overview: { title: '運営の面が破られた、と考えて線を引く', decide: '運営の面からは、顧客のデータを読む権限を持たせません。設定と部品を渡すだけにし、顧客の面が確かめてから受け取ります。',
      why: ['多くの設計は、運営の面を信じる前提で作られます。いちばん狙われる場所を信じるのは、逆だと考えました。'], basis: [own('運営の面を信じない設計は、本教材の判断です。'), T('T1072', 'Software Deployment Tools', '配布や管理の道具を使って、広い範囲へ入り込む手口を載せています。', '運営の面が、この道具に当たります。')],
      alts: [{ opt: '1つの面で、権限だけを分ける', why: '作る物が半分で済みます。管理者が奪われると全部に届きます。顧客が数社の間だけの形です。' }], risk: '顧客の問い合わせに、すぐ答えられません。顧客が許可すれば見られる仕組みを、画面に付けます。' },
    figure: { w: 860, h: 476,
      zones: [{ id: 'o', x: 8, y: 8, w: 142, h: 460, t: '顧客の会社', ic: 'building' }, { id: 'd', x: 204, y: 8, w: 292, h: 460, t: '顧客の面', ic: 'cube_multiple', tone: 'central' }, { id: 'c', x: 556, y: 8, w: 296, h: 460, t: '運営の面（別のアカウント）', ic: 'person_wrench' }],
      nodes: [
        { id: 'cidp', x: 17, y: 46, w: 124, h: 82, t: '顧客の認証基盤', ic: 'person_key', p: ['fed'], s: '退職もここで', item: 'sc-id' },
        { id: 'user', x: 17, y: 150, w: 124, h: 82, t: '顧客の利用者', ic: 'people', p: ['cust'], item: 'sc-id' },
        { id: 'sys', x: 17, y: 254, w: 124, h: 82, t: '顧客の仕組み', ic: 'server', p: ['p-partner'], s: '鍵は顧客ごと', item: 'sc-api' },
        { id: 'clog', x: 17, y: 372, w: 124, h: 82, t: '顧客の見張り', ic: 'eye', p: ['p-isac'], s: '自社の記録を見る', item: 'sc-log' },
        { id: 'gw', x: 212, y: 150, w: 124, h: 82, t: '入口', ic: 'door', p: ['pub'], s: '顧客の番号を\n決める', item: 'sc-id' },
        { id: 'api', x: 212, y: 254, w: 124, h: 82, t: 'API の入口', ic: 'plug_connected', p: 'p-apigw', item: 'sc-api' },
        { id: 'app', x: 364, y: 150, w: 124, h: 82, t: '共通の処理', ic: 'server_multiple', p: ['p-bizapp'], s: '権限を借りる', item: 'sc-data' },
        { id: 'db', x: 364, y: 46, w: 124, h: 82, t: '顧客ごとの\n置き場', ic: 'database_multiple', p: ['p-bizdb'], s: '鍵も別', tone: 'add', item: 'sc-data' },
        { id: 'cfg', x: 364, y: 254, w: 124, h: 82, t: '設定の写し', ic: 'document', p: ['p-local'], s: '切れても動く', tone: 'keep', item: 'sc-conf' },
        { id: 'log', x: 212, y: 372, w: 124, h: 82, t: '顧客別の記録', ic: 'document_text', p: ['p-fwd'], tone: 'add', item: 'sc-log' },
        { id: 'bk', x: 212, y: 46, w: 124, h: 82, t: '消せない写し', ic: 'archive', p: 'p-immut', s: '顧客ごとに戻す', tone: 'add', item: 'sc-rec' },
        { id: 'jit', x: 564, y: 46, w: 124, h: 82, t: '期限つきの\n権限', ic: 'timer', p: ['pam'], s: '理由と承認', tone: 'add', item: 'sc-jit' },
        { id: 'ops', x: 720, y: 46, w: 124, h: 82, t: '運営の担当', ic: 'person_wrench', p: ['admin'], s: '普段は権限なし', item: 'sc-jit' },
        { id: 'ctl', x: 564, y: 254, w: 124, h: 82, t: '契約と設定', ic: 'clipboard_task', p: ['policy'], s: '中身は持たない', item: 'sc-conf' },
        { id: 'reg', x: 564, y: 372, w: 124, h: 82, t: '部品の置き場', ic: 'box_checkmark', p: ['p-signing'], s: '署名と記録', tone: 'add', item: 'sc-ship' },
        { id: 'build', x: 720, y: 372, w: 124, h: 82, t: '作る工程', ic: 'branch_fork', p: ['p-build'], s: '使い捨ての環境', item: 'sc-ship' },
        { id: 'mon', x: 720, y: 254, w: 124, h: 82, t: '運営の見張り', ic: 'data_bar_vertical', p: ['p-siem'], s: '別の権限', item: 'sc-log' }
      ],
      edges: [{ from: 'user', to: 'cidp', kind: 'auth', if: 'login' }, { from: 'user', to: 'gw', lab: 'OIDC', kind: 'auth', if: 'oidc' }, { from: 'gw', to: 'app', if: 'req' }, { from: 'app', to: 'db', if: 'db' }, { from: 'db', to: 'bk', if: 'bk' }, { from: 'sys', to: 'api', lab: 'OAuth', if: 'api' }, { from: 'api', to: 'app', fs: 'r', ts: 'l', fp: .3, tp: .8, mid: 350, if: 'req' }, { from: 'cfg', to: 'app', if: 'cfg' }, { from: 'cfg', to: 'ctl', lab: 'HTTPS', kind: 'mgmt', if: 'pull' }, { from: 'ops', to: 'jit', kind: 'auth', if: 'ask' }, { from: 'jit', to: 'd', kind: 'mgmt', lab: 'HTTPS', if: 'jit' }, { from: 'build', to: 'reg', if: 'art' }, { from: 'd', to: 'reg', kind: 'mgmt', fp: .895, lab: 'HTTPS', if: 'get' }, { from: 'clog', to: 'log', kind: 'mgmt', lab: 'HTTPS', if: 'clog' }, { from: 'ctl', to: 'mon', kind: 'mgmt', if: 'mon' }],
      ifs: { login: W('HTTPS', '社員の本人確認', 'id', '顧客の会社が決めた方式', 'ログインのたび', '自社は、顧客のパスワードを預かりません。'), oidc: W('OIDC', '本人と会社を示す証', 'id', '署名と期限を確かめる', 'ログインのたび', '退職した人が、その日のうちに入れなくなります。'), req: W('HTTPS', '顧客の番号を付けた要求', 'biz', '中の部品どうしの証明', '常時', '番号を、後ろの部品で作り直させません。'), db: W('TLS', 'その顧客のデータ', 'biz', '顧客に結び付いた、短い期限の権限', '要求のたび', '処理が間違えても、隣の置き場は開きません。'), bk: W('TLS', '顧客ごとの写し', 'biz', '期間が過ぎるまで消せない', '毎日と、変わるたび', '1社だけを戻せるように、分けて取ります。'), api: W('OAuth', '機械からの要求', 'id', '顧客ごとの鍵。範囲と期限つき', '常時', '人の ID を、機械に使わせないためです。'), cfg: W('HTTPS', '最後に正しかった設定', 'ctl', '署名を確かめる', '始まるとき', '運営の面が止まっても動けます。'), pull: W('HTTPS', '契約と設定', 'ctl', '顧客の面から取りに行く。署名つき', '数分ごと', '運営の面から、顧客の面へ接続を張らせません。'), ask: W('HTTPS', '作業の理由と、対象の顧客', 'ctl', '盗まれにくい認証と、別の人の承認', '作業のたび', '全部の顧客を一度に選べないようにします。'), jit: W('HTTPS', '決めた顧客だけへの操作', 'ctl', '1時間で切れる権限', '作業のたび', '持ち続ける権限をなくします。'), art: W('HTTPS', '作った部品と、作った記録', 'ctl', '工程の基盤が署名する', '出荷のたび', '人が、部品を直接置けないようにします。'), get: W('HTTPS', '署名した部品', 'ctl', '署名と記録を確かめる', '出荷のたび', '運営の面の侵害を、受け取る側で止めます。'), clog: W('HTTPS', '自分の会社の操作の記録', 'log', '顧客の鍵。自分の分だけ', '数分ごと', '顧客が、自分で気づけるようにします。'), mon: W('syslog', '運営の操作の記録', 'log', '運営の担当が消せない', '常時', '自社の人も、見張る対象に入れます。') },
      note: '予備の地域は省きました。請求の仕組みは「契約と設定」に含めています。' },
    items: {
      'sc-id': I(1, '入口：顧客の会社の認証につなぐ', '漏れたパスワードを、効かなくする', '顧客の認証基盤でのログインを標準にし、入口で会社の番号を決めます。', '自社がパスワードを持つと、漏えいの種を何万人分も預かることになります。', [T('T1078', 'Valid Accounts', '正しいアカウントを使う手口を載せています。', '退職者と使い回しを、顧客の側で止めてもらいます。'), S('IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別し認証するよう求めています。', '会社の単位で、信じる基盤を1つに登録します。')], '顧客の管理者が奪われると、信じる先が書き換えられます。書き換えは、別の管理者の承認を求めます。', [['自社の ID だけにする', '作るのは簡単です。小さな顧客向けに残し、多要素認証を必須にします。']]),
      'sc-api': I(2, '外部接続：機械の鍵にも、範囲と期限', '1つの鍵で、全部を読ませない', '顧客の仕組みには、機能と期間を絞った鍵を渡します。使っていない鍵は、知らせてから止めます。', '人の守りが強くなると、機械の鍵が狙われます。多要素認証がなく、期限のない物が多いからです。', [T('T1552.001', 'Credentials In Files', 'ファイルに残った資格情報を探す手口を載せています。', '顧客のプログラムに書かれた鍵が、漏れることを前提にします。'), S('AC-2 Account Management', 'アカウントの種類を決め、作り、見直し、止めるよう求めています。', '機械の鍵も、アカウントとして数えました。')], '鍵を替えると、顧客の仕組みが止まります。新旧の2つが使える期間を置きます。', [['顧客の住所（IP）だけで許す', '設定は楽です。住所は変わり、共有もされます。鍵と併せる条件としてだけ使います。']]),
      'sc-data': I(3, '置き場：顧客ごとに、権限と鍵を分ける', '処理は、毎回借りて返す', '処理は、要求のたびにその顧客だけの権限を借ります。置き場の鍵も分け、解約のときは鍵を消します。', '処理に「全部の置き場を開ける権限」があると、プログラムの弱点1つで全部が開きます。', [S('SC-4 Information in Shared System Resources', '共有の資源を通じた、許可のない情報の移動を防ぐよう求めています。', '権限を借りる形で、処理を共有しても混ざらないようにしました。'), T('T1530', 'Data from Cloud Storage', 'クラウドの保管場所から、データを取り出す手口を載せています。', '盗まれた権限で開ける範囲を、1社に限ります。')], '鍵を消すと、写しも読めなくなります。解約の後、消すまでの日数を契約に書きます。', [['全部を1つの鍵で暗号化する', '費用は下がります。盗まれた媒体には効きますが、隣の会社からは守れません。']]),
      'sc-conf': I(4, '設定：顧客の面が、取りに行く', '運営の面が止まっても、動き続ける', '顧客の面は、署名の付いた設定を取りに行き、最後に正しかった物を手元に持ちます。', '運営の面から押し込む形だと、そこを奪った攻撃者が、全部の顧客の設定を一度に変えられます。', [S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '手元の設定で動き続けることを、決めた状態にしました。'), S('SI-7(1) Integrity Checks', '決めた時に、正しさを確かめるよう求めています。', '設定を読み込むたびに、署名を確かめます。')], '急いで止めたい顧客がいても、数分遅れます。止める指示だけは、別の短い道を作ります。', [['運営の面から、直接変える', 'すぐに反映できます。運営の面の守りに、全部を賭けることになります。']]),
      'sc-jit': I(5, '特権：普段は、だれも持たない', '全部の顧客を、一度に選べない', '運営の担当は、理由と対象の顧客を書いて申請し、1時間だけ権限を得ます。顧客にも、入ったことが見えます。', '社員を疑うためではありません。社員の端末が奪われたとき、被害を1時間と1社に抑えるためです。', [B('msp', '「Do not reuse admin credentials」の項', '複数の顧客で管理者の資格情報を使い回さないことと、最小の権限を勧めています。', 'should', '使い回しができない仕組みにしました。'), B('az-pim', '概要', '時間を限り、承認を付けて、特権の役割を有効にする仕組みを説明しています。', 'info', '期限つきの権限の例です。'), L('eu-2690', 'anx_1', '附属書 11.3.2', '対象の事業者に、特権と管理のアカウントへの多要素認証などの強い認証と、管理だけに使う専用のアカウントを求めています。管理の権限は、個人ごとに分け、できるだけ絞るとしています。', 'EU の対象の事業者への義務です。期限を1時間にしたのは、本教材の設計です。')], '夜中の障害で、承認する人が起きません。使ったら必ず知らせが出る、緊急の権限を残します。', [['運営の担当に、見るだけの権限を常に渡す', '調べが速くなります。見るだけでも漏えいです。中身を隠した画面なら渡せます。']]),
      'sc-ship': I(6, '出荷：受け取る側が、確かめる', '自社の工程も、疑う', '部品には、作った記録と署名を付けます。顧客の面は、確かめてから受け取り、少しずつ広げます。', '作る工程が破られると、正しい署名の付いた悪い物が出ます。記録を見て、いつもと違う作り方を断ります。', [T('T1195.002', 'Compromise Software Supply Chain', '配られる前のソフトを書き換える手口を載せています。', '自社が起点になる場面を考えました。'), B('slsa', 'Build L3', '作業どうしが互いに影響しないなど、作る基盤に強い守りを求める段階を定めています。', 'info', '使い捨ての環境で作ることを、その方法としました。', { sec: 'build-l3-hardened-builds' })], '使っている外の部品に、悪い物が混ざることは残ります。部品の一覧を作り、顧客にも渡します。', [['社内の人が、手で置く', '小さな会社では早く動けます。だれが何を置いたかが残りません。工程を1本にするまでの間だけにします。']]),
      'sc-log': I(7, '監視：3つの目で見る', '顧客・運営・自社の人', '顧客は自分の分を、運営は全体を、運営とは別の担当が運営の人の操作を見ます。', '自社の人の操作を、自社の人が見るだけでは足りません。顧客にも見えることが、抑える力になります。', [S('AU-9(2) Store on Separate Physical Systems or Components', '監査の記録を、対象とは別のシステムに置くよう求めています。', '運営の記録を、運営の面の外に置く理由です。'), T('T1537', 'Transfer Data to Cloud Account', '別のクラウドのアカウントへ、データを移す手口を載せています。', '外のアカウントへの写しと共有を、見張る対象に入れます。'), L('eu-2690', 'anx_1', '附属書 3.2.3', '対象の事業者に、記録を取り、見直すよう求めています。適切な場合に含める物として、特権での操作の全部と、管理のアカウントの活動を挙げています。', 'EU の対象の事業者への義務です。運営の人の操作を、最初に記録する物にしました。')], '顧客は、記録を見る人を持たないことがあります。よくある異常は、自社から知らせます。'),
      'sc-rec': I(8, '復旧：1社だけを、戻せるようにする', '全部を戻すと、残りの全員が困る', '写しは顧客ごとに取り、1社だけを前の時点へ戻せるようにします。全体の停止は1時間以内、失う量は数分以内を目安にします。', '顧客が自分で消した場合にも、復旧を頼まれます。全体の写しからでは、1社を取り出せません。', [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間と時点を、業務への影響から決める考え方を示しています。', 'info', '全体と1社の、2つの目標に分けました。時間は例です。'), S('CP-9(8) Cryptographic Protection', '写しを、許可なく読まれ、変えられないように、暗号の仕組みで守るよう求めています。', '写しの鍵も、顧客ごとに分けます。'), L('eu-2690', 'anx_1', '附属書 4.2.2・4.2.6', '対象の事業者に、写しを、元のシステムと同じ網ではなく、災害の害が及ばない距離の場所に置く計画を求めています。写しから戻す試験を定期に行い、結果を残すことも求めています。', 'EU の対象の事業者への義務です。1社分を戻す試験の結果も、同じ形で残します。')], '分け合う置き場では、1社の取り出しが難しくなります。年に1回、実際に1社分を戻します。', [['顧客に、自分で写しを取ってもらう', '責任がはっきりします。取らない顧客が多いので、取り出す口を用意した上で、自社でも持ちます。']])
    }
  });

  ARCH.sheet({
    id: 'saas-place', page: 'industries', industry: 'saas', no: 'I-57-3', title: 'クラウドの契約の分け目を、境に使う', short: 'クラウドの置き分け',
    lead: '分け目は、網の設定より{{sp-acct|アカウント}}が確かです。自社の設備に残すのは、{{sp-own|根の鍵と、最後の連絡先}}だけです。',
    overview: { title: 'クラウドの事業者も、供給網の一部', decide: 'クラウドの中の境はアカウントで引き、クラウドの外に、鍵の写しと知らせの仕組みを持ちます。', why: ['自社が顧客にとっての供給網であるように、クラウドは自社にとっての供給網です。顧客に約束したことのうち、クラウドが止まると守れない物を先に数えます。'], basis: [own('置き分けの基準は、本教材の設計です。'), S('SA-9 External System Services', '外の会社のサービスに、求める守りを果たさせ、見張るよう求めています。', 'クラウドにも、顧客への約束から逆に求めます。')], alts: [{ opt: '自社のデータセンターで動かす', why: '費用が読めて、物まで管理できます。設備の人を抱えられる規模と、量が安定した事業に向きます。' }], risk: '2つのクラウドで同じ物を動かすと、守りの設定が2種類になります。まず1つの中で、地域を分けます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS', '自社の外と手元', [['根の鍵の写し', 'sp-own'], ['知らせの画面（別の会社）', 'sp-own'], ['作った記録の写し', 'sp-own']], [
        { id: 'org', at: [0, 0], t: 'AWS Organizations', ic: 'aws:AWS-Organizations', s: '顧客・運営を分ける', item: 'sp-acct' }, { id: 'ic', at: [1, 0], t: 'IAM Identity Center', ic: 'aws:AWS-IAM-Identity-Center', s: '運営の人の入口', item: 'sp-admin' }, { id: 'ct', at: [2, 0], t: 'AWS CloudTrail', ic: 'aws:AWS-CloudTrail', s: '全部の操作', item: 'sp-log' },
        { id: 'avp', at: [0, 1], t: 'Verified Permissions', ic: 'aws:Amazon-Verified-Permissions', s: '顧客の境の決まり', item: 'sp-authz' }, { id: 'kms', at: [1, 1], t: 'AWS KMS', ic: 'aws:AWS-Key-Management-Service', s: '顧客ごとの鍵', item: 'sp-key' }, { id: 'sg', at: [2, 1], t: 'AWS Signer', ic: 'aws:AWS-Signer', s: '部品の署名', item: 'sp-sign' }
      ], W('HTTPS', '知らせと、鍵と記録の写し', 'ctl', '別の契約と、別の人の認証', '変わるたび', 'クラウドが止まった日にも、顧客へ話せるようにします。'), icoAws) },
      { t: 'Azure', figure: place('Azure', '自社の外と手元', [['根の鍵の写し', 'sp-own'], ['知らせの画面（別の会社）', 'sp-own'], ['作った記録の写し', 'sp-own']], [
        { id: 'org', at: [0, 0], t: 'Management groups', ic: 'az:Management-Groups', s: '顧客・運営を分ける', item: 'sp-acct' }, { id: 'pol', at: [1, 0], t: 'Azure Policy', ic: 'az:Policy', s: '外せない約束', item: 'sp-acct' }, { id: 'ct', at: [2, 0], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '全部の操作', item: 'sp-log' },
        { id: 'id', at: [0, 1], t: 'Entra External ID', ic: 'az:External-Identities', s: '小さな顧客の ID', item: 'sp-authz' }, { id: 'kms', at: [1, 1], t: 'Key Vault', ic: 'az:Key-Vaults', s: '顧客ごとの鍵', item: 'sp-key' }, { id: 'aks', at: [2, 1], t: 'Azure Kubernetes Service', ic: 'az:Kubernetes-Services', s: '署名を見て動かす', item: 'sp-sign' }
      ], W('HTTPS', '知らせと、鍵と記録の写し', 'ctl', '別の契約と、別の人の認証', '変わるたび', 'クラウドが止まった日にも、顧客へ話せるようにします。'), icoAz) }
    ] },
    items: {
      'sp-own': I(1, 'クラウドの外に、3つだけ置く', '全部が止まった日に、要る物', '根の鍵の写し、知らせの画面、作った記録の写しを、クラウドの契約の外に置きます。', '契約の管理者を奪われると、中の物は全部消せます。会社として続けるために、最小の物を外に出します。', [own('3つの選び方は、本教材の設計です。'), S('CP-9(3) Separate Storage for Critical Information', '重要な情報の写しを、別の場所などに保管するよう求めています。', '別の場所を、別の契約と読み替えました。')], '外に置いた物は、忘れられます。年に2回、使えるかを試します。', [['別のクラウドにも、全部を写す', '1社に頼らずに済みます。費用が2倍に近づきます。顧客のデータの写しだけなら、価値があります。']]),
      'sp-acct': I(2, 'アカウントの分け目を、境に使う', '運営・作る工程・顧客の面を別々に', '運営、作る工程、顧客の面、記録を別のアカウントにし、外せない約束を上から掛けます。', '網の設定は、1行の誤りで開きます。アカウントの分け目は、両側が許さないと開きません。', [B('aws-scp', '概要', 'メンバーのアカウントで使える権限の上限を、まとめて決めると説明しています。', 'info', '記録を止めることと、外への共有を禁じます。'), B('az-policy', '概要', '決まりに合わない資源の作成を、拒めると説明しています。', 'info', '同じ役割に置きました。')], '一番上の管理者は、全部に届きます。2人の承認と、別の端末を条件にします。'),
      'sp-admin': I(3, '運営の人は、社員の ID から借りる', 'クラウドの中に、人の名前を作らない', '運営の人は会社の認証基盤で入り、期限つきの役割を借ります。長く使える鍵は作りません。', 'クラウドの中に作った名前は、退職の後に残ります。鍵は、端末や会話に写されます。', [T('T1098', 'Account Manipulation', 'アカウントや権限を足して、居続ける手口を載せています。', '新しい名前や鍵が作られたら、必ず知らせます。'), S('IA-2(1) Multi-factor Authentication to Privileged Accounts', '特権のアカウントに、多要素認証を求めています。', '盗まれにくい方式だけに限ります。')], '認証基盤が止まると、だれも直せません。封をした緊急の名前を、2つだけ持ちます。'),
      'sp-authz': I(4, '境の決まりを、プログラムの外に', '変えた人と理由が残る', '「だれが、どの会社の、何をできるか」を、プログラムとは別の決まりとして管理します。', 'プログラムの中に散らばると、全体を見られる人がいなくなります。', [B('aws-avp', '概要', '細かな認可を、アプリの外の決まりとして管理するサービスだと説明しています。', 'info', '例として載せました。'), B('az-ext', '概要', '顧客向けに、社員とは別の入れ物を作る形を説明しています。', 'info', '顧客の ID を持つ場合は、社員と混ぜません。')], '決まりを1つ間違えると、全部に効きます。変えるたびに、隣を見に行く試験を動かします。', [['置き場の機能の、行ごとの制限を使う', '確実に効きます。置き場の種類が1つなら、こちらが簡単です。']]),
      'sp-key': I(5, '鍵は、顧客ごとに。大口は、顧客が持つ', '解約と、止める力のために', '顧客ごとに鍵を分けます。求める顧客には、顧客の側で鍵を管理し、止められる形も用意します。', '「消しました」を示すのに、鍵を消すのが最も早く、確かです。', [S('SC-12 Cryptographic Key Establishment and Management', '鍵の作成から廃棄までを、決めた要件で管理するよう求めています。', '廃棄を、解約の手順に入れました。')], '顧客が鍵を消すと、自社では戻せません。契約に、はっきり書きます。', [['クラウドの標準の鍵だけを使う', '費用がかかりません。始めたばかりの時期は、これで足ります。鍵を分ける時期を決めておきます。']]),
      'sp-sign': I(6, '署名のない物は、動かない設定に', '作る所と、動かす所を分ける', '動かす側で署名を確かめ、合わない物を断ります。確かめる決まりは、作る人が変えられないようにします。', '署名を付けても、確かめなければ飾りです。確かめる側の設定が、本当の守りになります。', [B('aws-signer', '概要', 'プログラムの信頼と正しさのために、署名を管理するサービスだと説明しています。', 'info', '署名の権限を、作る工程だけに渡します。'), S('CM-5 Access Restrictions for Change', '変更に関わる届き方を決め、承認し、強制するよう求めています。', '本番に置けるのは、工程だけにしました。')], '急ぎのとき、確かめる設定を切りたくなります。切った記録を、顧客への報告に含めます。'),
      'sp-log': I(7, '記録は、だれも消せない所に集める', '顧客への説明の、材料になる', '全部のアカウントの操作の記録を、別のアカウントに集め、消せない設定にします。', '侵害の後、顧客は「自社の分は無事か」と聞きます。記録がなければ、全員に「分からない」と答えることになります。', [B('aws-trail', '概要', '組織のメンバーは、組織の記録の設定を変えたり消したりできないと説明しています。', 'info', '運営の担当も、メンバーの側に置きます。'), B('az-act', '保存の期間の説明', '操作の記録は90日の後に消えるため、長く残すには送り先が要ると説明しています。', 'info', '最初の日に、送り先を設定します。')], '中身を読む操作は、標準では記録されないことがあります。大事な置き場では、追加の設定をします。')
    }
  });

  ARCH.sheet({
    id: 'saas-review', page: 'industries', industry: 'saas', no: 'I-57-4', title: '1つの変更を追いかけて、点検する', short: '設計の点検',
    lead: '点検の材料に、先週の変更を1つ選びます。書いた人から顧客に届くまでを追うと、{{sr-who|特権}}・{{sr-tenant|顧客の境}}・{{sr-stop|止め方}}が、順に見えます。',
    overview: { title: '仕組みの一覧ではなく、1つの変更を見る', decide: '実際に出荷した変更を1つ選び、5つの場所で証拠を見せてもらいます。', why: ['仕組みの説明は、理想の形で語られます。先週の変更には、急いだ跡や、飛ばした手順が残っています。'], basis: [own('追いかける方法は、本教材の設計です。'), S('CM-3(2) Testing, Validation, and Documentation of Changes', '変更を、終える前に試し、確かめ、文書に残すよう求めています。', '残った文書を、点検の入口にしました。')], risk: '選んだ変更が、たまたま良い例のこともあります。急ぎの修正を1つ、必ず加えます。' },
    figure: flow([{ t: '変更の道', ic: 'branch_fork' }, { t: '点検で聞くこと', ic: 'search', tone: 'central' }, { t: 'よくある誤り', ic: 'warning' }], [
      { lane: 0, t: '書く・認める', s: '開発の担当', ic: 'code', p: ['dev'], item: 'sr-who' }, { lane: 1, t: '1人で本番まで出せるか', s: '管理者でも、試してもらう', ic: 'person_warning', item: 'sr-who', same: true }, { lane: 2, t: '管理者は、承認を飛ばせる', s: '自分で認める設定が残る', ic: 'person_key', item: 'sr-who', same: true },
      { lane: 0, t: '作る・署名する', s: '使い捨ての環境', ic: 'signature', p: ['p-build', 'p-signing'], item: 'sr-build' }, { lane: 1, t: '先週の部品の、作った記録', s: 'どの元から、どこで作ったか', ic: 'document_text', item: 'sr-build', same: true }, { lane: 2, t: '署名はあるが、確かめない', s: '違う署名でも、動いてしまう', ic: 'checkmark_circle', item: 'sr-build', same: true },
      { lane: 0, t: '一部の顧客へ配る', s: '1% → 10% → 全部', ic: 'arrow_routing', p: ['p-gate'], item: 'sr-tenant' }, { lane: 1, t: '隣の会社が見えないか', s: '自動の試験の、最後の結果', ic: 'cube_multiple', item: 'sr-tenant', same: true }, { lane: 2, t: '新しい置き場に、試験がない', s: '検索・集計・書き出し', ic: 'database', item: 'sr-tenant', same: true },
      { lane: 0, t: '見張る・止める', s: '異常なら、前の版へ', ic: 'eye', p: ['p-siem'], item: 'sr-stop' }, { lane: 1, t: '何分で、全部を戻せるか', s: '運営の面を切って、試す', ic: 'timer', item: 'sr-stop', same: true }, { lane: 2, t: '止める人が1人だけ', s: 'データの形は、戻せない', ic: 'arrow_undo', item: 'sr-stop', same: true },
      { lane: 0, t: '顧客へ知らせる', s: '変わった点と、危険', ic: 'megaphone_loud', item: 'sr-tell' }, { lane: 1, t: '影響した会社の一覧', s: '1時間で出せるか', ic: 'building_multiple', item: 'sr-tell', same: true }, { lane: 2, t: '契約の約束を、だれも知らない', s: '規格の範囲も、答えられない', ic: 'gavel', item: 'sr-tell', same: true }
    ], '割合と時間は、本教材の例です。'),
    items: {
      'sr-who': I(1, '1人で、本番まで出せるか', '特権の点検', '最も権限の強い人に、1人で小さな変更を出してもらい、止まることを確かめます。', '決まりを作った人は、決まりの外に自分を置きがちです。そこが攻撃者の目標です。', [S('CM-5 Access Restrictions for Change', '変更に関わる届き方を決め、強制するよう求めています。', '強制されているかを、いちばん強い人で試します。'), T('T1195.002', 'Compromise Software Supply Chain', '配られる前のソフトを書き換える手口を載せています。', '1人の乗っ取りで、これが起きないかを見ます。'), L('eu-2690', 'anx_1', '附属書 6.4.2・6.4.3', '対象の事業者に、変更を文書に残し、入れる前に試して影響を見るよう求めています。急ぎで手順を守れなかったときは、変更の結果と、守れなかった理由を残すとしています。', 'EU の対象の事業者への義務です。緊急の道を使った理由が、残っているかを見ます。')], '緊急の道は、残っていてよい物です。使った回数と、後の確かめを見ます。', [['設定の画面を見せてもらう', '早く終わります。画面に出ない抜け道（古い工程など）は見つかりません。']]),
      'sr-build': I(2, '動いている部品から、逆にたどる', '来歴の点検', '本番で動いている部品を1つ選び、元のプログラムと作った記録まで、たどってもらいます。', '前からたどると、うまくいく道だけが見えます。動いている物からたどると、記録のない物が見つかります。', [B('slsa', 'Build L1', '作った記録があることを、最初の段階としています。', 'info', '記録があるか、次に署名を確かめているか、の順に見ます。', { sec: 'build-l1-provenance-exists' }), S('SR-4 Provenance', '来歴を記録し、維持するよう求めています。', '全部の部品で、たどれることを合格とします。')], '外から買った部品は、たどれないことがあります。その場合は、相手に部品の一覧を求めます。'),
      'sr-tenant': I(3, '別の会社になって、隣を見に行く', '顧客の境の点検', '試験用の会社を2つ作り、番号を書き換えて、画面・API・検索・書き出しで隣を取りに行きます。', '設計の図では分かれていても、後から足した検索や書き出しに穴ができます。', [B('aws-iso', '本文（認証と分離の違い）', '認証と認可だけでは、ほかの顧客の資源への到達を必ず防げるわけではないと説明しています。', 'info', 'だから、分離だけの試験を別に作ります。'), S('CA-8 Penetration Testing', '決めた頻度で、侵入の試験を行うよう求めています。', '自動の試験で毎回、人の試験で年に1回とします。')], '自動の試験は、知っている画面しか見ません。新しい画面を足す手順に、試験を足す行を入れます。', [['外の会社に、年1回だけ頼む', '違う目で見てもらえます。毎週変わる画面には、間に合いません。両方を使います。']]),
      'sr-stop': I(4, '運営の面を切って、戻してみる', '復旧と監視の点検', '試験の環境で運営の面を切り、顧客の面が動き続けるか、前の版に戻るまで何分かを測ります。', '戻す道具が、止まった仕組みの中にあると、戻せません。', [S('CP-4 Contingency Plan Testing', '備えの計画を試し、結果を見直すよう求めています。', '運営の面が使えない場面を、試験に入れました。'), S('CP-10 System Recovery and Reconstitution', '分かっている状態へ戻せるようにするよう求めています。', 'データの形を変える変更は、戻し方を先に作ります。')], '戻すと、弱点も戻ります。戻した後に閉じる物の一覧を、版ごとに持ちます。'),
      'sr-tell': I(5, '影響した会社の名前を、1時間で出す', '規格と約束の点検', 'ある部品を使っていた顧客を、1時間で挙げてもらいます。契約の知らせの期限と、当たる制度も並べます。', '顧客は、自分の当局へ報告する期限を持っています。自社が遅れると、顧客が期限を破ることになります。', [L('l-privacy', 'Mp-Ch_4-Se_2-At_26', '第26条', '重い漏えいなどの報告を求め、委託を受けた者が委託元へ知らせた場合の扱いも定めています。', '委託を受ける側として、早く知らせる仕組みを作ります。'), L('l-cyber', 'Mp-Ch_2-At_5', '第5条', '対象の事業者に、重要な設備の、侵害の事実などを報告するよう求めています。', '顧客が対象の事業者なら、自社の知らせが報告の材料になります。'), L('eu-2690', 'art_7', '第7条', 'クラウドの事業者の重大な出来事の基準に、30分を超える完全な停止、EU の利用者の5%超か100万人超（少ないほう）に1時間を超えて続く制限、悪意の疑いがある行為によるデータの侵害などを挙げています。', 'EU の対象の事業者への義務です。影響した顧客と人数を早く数えられないと、基準に当たるかを答えられません。'), L('eu-2690', 'anx_1', '附属書 5.1.4', '対象の事業者に、供給者との契約へ、適切な場合に、出来事を遅れずに知らせる義務や、監査を行うか監査の報告を受ける権利などを書くよう求めています。', 'EU の対象の顧客から、自社にこの条件が届くと考えて備えます。'), L('nis2', 'art_23', '第23条1項・3項・4項', '対象の事業者は、重大な出来事に気づいてから24時間以内に早期の警告、72時間以内に最初の評価を付けた届出、届出から1か月以内に最終の報告を出すとします。信頼サービスの提供者は、届出も24時間以内です。', '顧客の24時間に間に合うように、名前を出す目標を1時間にしました。実際の義務は加盟国の法律で決まります。自社と顧客が対象に入るかを、先に確かめます。')], '一覧が古いと、知らせる相手を間違えます。契約の仕組みと、毎日つなぎます。')
    },
    body: [{ h: '契約に書くこと' }, { ul: ['自社と顧客の、どちらが何を守るか。写しと多要素認証は、必ず名前を書きます。', '侵害を知ってから、顧客に知らせるまでの時間。', '解約の後、データと鍵を消すまでの日数と、証明の形。', '顧客の環境に入る権限を、顧客が止める方法。'] }, { p: 'この4つは、{{sr-tell|知らせの点検}}で実際に動かして確かめます。' }, { h: '当てはまる規格と制度' }, { table: { caption: '日本の会社が、国内と EU の顧客に提供する場合を想定しました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '設計で見る所'], rows: [['個人情報の保護に関する法律 第26条', '個人情報を扱う事業者。委託を受ける側も', '漏えいを、委託元へ早く知らせる'], ['重要電子計算機に対する不正な行為による被害の防止に関する法律', '特別社会基盤事業者。自社か、顧客が当たる場合', '設備の届出と、侵害の事実などの報告'], ['EU 指令 2022/2555 第23条', 'EU の対象の事業者。中身は加盟国の法律で決まる', '24時間・72時間・1か月の、3段階の報告'], ['EU 実施規則 2024/2690', '第1条に並ぶ、クラウドや運用の請負などの事業者', '重大な出来事の基準、管理の網の分離、写し、契約']] } }]
  });

  /* ============ ⑭ 教育・大学 ============ */
  industry({
    id: 'education', no: 'I-58', name: '教育・大学',
    sum: '開いた場を保ち、守る研究だけを囲う',
    title: '教育・大学：開いた場を保ち、守る研究だけを囲う',
    lead: '学部と研究室を持つ大学を例にします。全部を閉じると、教育も研究も止まります。だれでもつながる{{open|開いた網}}を先に認め、事務と{{lab|守る研究の区画}}を囲います。人が毎年入れ替わるので、{{life|在籍とつながる ID}}が全体の土台です。',
    axes: {
      avail: X(2, '入学の手続きと試験の日は止められません。ほかの日は、数時間なら授業は続けられます。計算機は、止まっても後でやり直せます。'),
      integ: X(2, '成績と学位の記録は、何十年も後に確かめられます。研究のデータが書き換わると、論文の信用がなくなります。'),
      conf: X(2, '公開することが目的の情報が多くあります。一方で、発表の前の成果と、企業や国と行う研究は秘密です。差が大きいので、全体は「重い」とし、一部の研究だけを最優先にします。'),
      safety: X(1, '実験の設備は、人を傷つけることがあります。危険な物を扱う研究室だけ、工場の設計を借ります。'),
      rt: X(1, '計算機の中は速さが命ですが、外とのやり取りは待てます。'),
      b2b: X(3, '世界中の大学と、データも人も行き来します。相手の大学の人が、明日から自分の大学の無線を使います。'),
      reg: X(2, '個人情報と、輸出の管理と、研究の資金の条件が当たります。公立の小中高校には、別の国の指針があります。', B('edu-policy', '21ページ（PDF 21ページ）', '重要な情報を公開のクラウドで扱うときは、多要素認証を含む強い届き方の制御による対策を求めています。', 'must', '公立の小中高校などの設置者に向けた指針です。大学は対象ではないため、考え方として使いました。')),
      ot: X(1, '実験の装置は、古い基本ソフトのまま動く物があります。[医療機器](industries.html#medical)と同じ囲い方が使えます。'),
      remote: X(1, '演習林や観測所はありますが、数は少しです。'),
      pii: X(2, '学生と卒業生の情報を、何十年も持ちます。相談や健康の記録は、狭い範囲だけで扱います。')
    },
    add: [
      { ic: 'person_available', p: ['iga', 'idp'], from: 'cloud', kind: 'auth', if: W('SCIM', '入学・所属・卒業の変化', 'id', '学籍と人事の仕組みだけが送れる', '変わるたび', '手で直すと、毎年数千人分の漏れが出るためです。'),
        key: 'life', t: '在籍と結ぶ ID', s: '卒業で変わる', title: 'ID を、学籍と人事の記録に結ぶ', sum: '入学で作り、卒業で権限を減らす',
        decide: '学籍と人事の記録を元に、ID を自動で作り、所属が変わったら権限も変えます。卒業の後は、卒業生として最小の機能だけを残します。',
        why: ['4月に数千人が来て、3月に数千人が出ます。1人が、学生と職員を兼ねることもあります。人の手で追いかける形は、必ず遅れます。'],
        basis: [S('AC-2 Account Management', 'アカウントの種類を決め、作り、見直し、止めるよう求めています。', '種類を「学生・教員・職員・客員・卒業生」に分けました。'), own('卒業生に何を残すかは、大学ごとに決める部分です。')],
        risk: '客員や共同研究の人は、学籍にも人事にもいません。受け入れる教員を持ち主にし、期限を必ず付けます。' },
      { ic: 'cellular_data_1', p: ['s-net', 'p-netauth'], from: 'onprem', kind: 'auth', if: W('802.1X', '所属の大学での本人確認の結果', 'id', '端末が、相手のサーバーの証明書を確かめる', 'つなぐたび', '訪ねて来た人が、自分の大学の ID でつなげるようにします。'),
        key: 'open', t: '開いた網', s: '私物でつなぐ', title: '学生と来訪者の網は、開いたまま内側に入れない', sum: 'つながっても、外に出るだけ',
        decide: '私物の端末は、だれの物かを確かめてつなぎます。つながっても、行けるのはインターネットと、学生向けの画面だけにします。',
        why: ['私物を管理しようとすると、数万台を相手にすることになります。管理せず、「中にいる」扱いをやめるほうが現実的です。'],
        basis: [B('rfc7593', '7.1', '利用者がサーバーの証明書を確かめないと、偽の網につながされるおそれがあると説明しています。', 'info', '端末の設定を、大学が配る理由です。', { sec: 'section-7.1' }), B('univ-rules', '6ページの構成図（PDF 6ページ）', '学内に持ち込む端末を含む、大学の網の構成の例を示しています。', 'info', '持ち込みがあることを、最初から図に入れました。')],
        risk: '開いた網の中で、端末どうしが感染し合うことがあります。隣の端末とは話せない設定にします。' },
      { ic: 'beaker', p: ['e-high'], from: 'onprem', if: W('HTTPS', '画面だけ。データは申請して出し入れ', 'biz', '多要素認証と、研究の参加者の一覧', '研究のたび', 'データを、研究室の端末に写させないためです。'),
        key: 'lab', t: '守る研究の\n区画', s: '画面で使う', title: '秘密の研究だけを、別の区画で行う', sum: '全部の研究室に、同じ守りを求めない',
        decide: '企業との共同研究、特許の前の成果、患者の情報を使う研究は、別の区画で行い、画面で使います。出し入れは、別の人が認めます。',
        why: ['全部の研究室を厳しくすると、抜け道が生まれます。守る研究の数を絞れば、手厚くできます。'],
        basis: [S('SC-7(21) Isolation of System Components', '重要な業務を支える部品を、境界の仕組みで分けるよう求めています。', '部品の単位を、研究の単位に読み替えました。'), own('どの研究を入れるかの線は、本教材の設計です。')],
        risk: '研究の途中で、秘密になることがあります。始める時と、発表の前の2回、入れるかを決めます。' },
      { ic: 'server_multiple', p: ['special'], from: 'onprem', if: W('SSH', '計算の依頼と、結果', 'biz', '多要素認証。入口の機械だけに入る', '計算のたび', '計算する機械を、外から直接触れなくします。'),
        key: 'hpc', t: '計算の設備', s: '入口を1つに', title: '計算の設備は、4つに分けて入口を絞る', sum: '計算・保管・入口・管理',
        decide: '計算する所、保管する所、人が入る入口、管理する所の4つに分けます。人は入口の機械だけに入り、計算は順番待ちで流します。',
        why: ['大きな計算の力は、暗号の通貨を掘るなどの悪用に狙われます。世界中の人が使うので、入口の数を減らすのが先です。'],
        basis: [B('sp800-223', '2章（PDF 10ページ）', '高性能の計算の設備を、計算・保管・入口・管理の4つの機能の区画に分けています。', 'info', 'この分け方を、そのまま使いました。')],
        risk: '計算の中に検査を入れると、遅くなります。中は速さを優先し、境で見張ります。' },
      { ic: 'archive', p: 'p-immut', from: 'cloud', if: W('TLS', '成績・学位・研究のデータ', 'biz', '期間が過ぎるまで消せない', '毎日と、発表のとき', '何十年も後に、確かめられるようにします。'),
        key: 'keepdata', t: '消せない写し', s: '長く残す', title: '成績と研究のデータは、長く残す所へ', sum: '研究室の棚に、頼らない',
        decide: '成績と学位の記録、論文の元のデータは、大学の消せない置き場に写します。研究室の外付けの装置に、唯一の物を置きません。',
        why: ['教員が移ると、研究室のデータも消えます。論文を疑われたとき、元のデータがなければ答えられません。'],
        basis: [B('univ-rules', '106ページ（PDF 106ページ）', '写しは、元の場所と物理的か論理的に離した所に置くことが重要だと説明しています。', 'should', '研究室の装置を、写しの数に入れない理由です。')],
        risk: '残す量が増え続けます。何を何年残すかを、分野ごとに教員と決めます。' }
    ],
    change: [
      { key: 'c-dept', at: 'u-dept', title: '研究室の自治を、認めた上で線を引く', sum: '守れば自由、守れなければ中央へ', decide: '研究室は、自分の設備を持ってよいことにします。条件は、台帳・更新・担当者の3つです。満たせない設備は、中央の設備へ移します。',
        why: ['大学は、上から命じる組織ではありません。禁止すると隠れて動きます。守る条件を示し、代わりの設備を用意するほうが早く進みます。'], basis: [S('CM-8 System Component Inventory', '部品の一覧を作り、保つよう求めています。', '研究室の設備も、一覧に載ることを条件にしました。'), own('3つの条件は、本教材の設計です。')], risk: '担当の学生が卒業すると、だれも分からなくなります。担当者は、必ず教員にします。' },
      { key: 'c-saas', at: 'saas', title: '相手の大学の人を、ID ごと受け入れる', sum: '新しい ID を配らない', decide: '共同研究の相手は、相手の大学の ID で入ってもらいます。大学どうしの信頼の仕組みを使い、期限と範囲は受け入れる側で決めます。',
        why: ['客員に ID を配ると、帰った後に残ります。相手の大学で退職すれば、自分の大学でも入れなくなる形が確かです。'], basis: S('IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別し認証するよう求めています。', '相手の大学の確認の結果を、受け取る形にしました。'), risk: '相手の大学の認証の強さは、いろいろです。守る研究に入るときだけ、追加の確認を求めます。' },
      { key: 'c-soc', at: 'mgmt-soc', title: '止めるより、まず知らせて聞く', sum: '自由な利用と、攻撃の見分け', decide: '開いた網の変わった通信は、すぐに止めず、持ち主に知らせて聞きます。事務と守る研究の区画では、すぐに止めます。',
        why: ['情報の研究では、攻撃に似た通信が普段から出ます。一律に止めると、研究の妨げになり、見張りそのものが嫌われます。'], basis: [own('場所で対応を変える決まりは、本教材の設計です。'), S('SI-4 System Monitoring', '攻撃の兆しと、許可のない利用を見つけるように見張ることを求めています。', '見つけることは全部で行い、止め方だけを変えました。')], risk: '聞いている間に、被害が広がることがあります。外を攻撃している通信だけは、先に止めます。' }
    ],
    keep: [
      { key: 'k-class', at: ['open', 'keepdata'], title: '基盤が止まっても、授業と試験は行える', sum: '名簿と教材を、手元に', decide: '認証や学習の仕組みが止まっても、授業と試験を行えるように、名簿・教材・試験の用紙を手元に用意します。',
        why: ['授業は、もともと人と黒板でできます。全部を画面に頼らないことが、いちばん安い備えです。'], basis: [S('CP-2(8) Identify Critical Assets', '重要な業務を支える資産を、見極めるよう求めています。', '入学と試験の時期に要る物を、先に選びました。')], risk: 'ネットだけの課程では、この備えが効きません。別の連絡の道と、締め切りを延ばす決まりを作ります。' }
    ],
    note: '「学生と教員」は、図では利用者の側にいます。来訪者は、相手の大学の ID で入ります。',
    overview: { title: '閉じる範囲を、いちばん小さくする', decide: '全体を閉じて穴を開けるのではなく、全体を開いて、守る所だけを囲います。囲うのは、事務、守る研究、計算の設備の3つです。',
      why: ['大学の強さは、知らない人どうしが出会うことにあります。会社と同じ守りを全体に当てると、この強さを失います。', '囲う範囲が小さければ、そこには多要素認証や画面だけの利用といった、手間のかかる守りも受け入れてもらえます。'],
      basis: [own('「開いてから囲う」順番は、本教材の設計です。'), B('sp800-207', '2.1（PDF 15〜16ページ）', '網の場所だけを理由に、信頼を与えないとしています。', 'info', '開いた網を認めても守れる、という考えの元にしました。')],
      alts: [{ opt: '全学を1つの管理の下に置く', why: '守りはそろいます。小さな学校や、職員が使う端末だけなら、この形が確実です。' }], risk: '開いた所で事故は起きます。起きても囲いの中へ届かないことを、年に1回試します。' },
    body: [...impact('業務', [
      ['入試と成績', '日程が動くと、受験生の人生に響く', '合否や成績が漏れる', '学位と成績を信じてもらえない'],
      ['授業と学習', '{{k-class|名簿と教材の控え}}で、数日は続く', '学生の様子が漏れる', '課題の提出の争いになる'],
      ['秘密の研究', '遅れは取り戻せることが多い', '相手の企業や患者の信頼を失う。{{lab|別の区画}}に置く', '論文を取り下げることになる'],
      ['計算の設備', '順番を待つ研究が止まる', '途中の結果を先に使われる', '計算の力を、他人の金もうけに使われる']
    ]), { h: '小中高校では' }, { p: '児童と生徒は、自分で身を守れません。大学と違い、端末も学校が管理します。{{life|在籍と結ぶ ID}}は同じように使い、先生が使う成績の仕組みは、子どもの端末から見えない所に置きます。先生には多要素認証を求め、子どもには年齢に合う方法を選びます。' }]
  });

  ARCH.sheet({
    id: 'education-core', page: 'industries', industry: 'education', no: 'I-58-1', title: '広い外側と、小さな3つの囲い', short: '構成図',
    lead: '点線の広い区画が、だれでもつながる{{ec-open|開いた網}}です。中の3つの囲いには、{{ec-gate|1つの関所}}を通らないと入れません。',
    overview: { title: '囲いの数を、3つに抑える', decide: '事務、守る研究、計算の設備だけを囲い、それぞれの前で、人・端末・目的を確かめます。',
      why: ['学部ごとに囲いを作ると、数十個の関所を守ることになります。守る人が足りず、弱い関所が必ず残ります。', '囲いの基準を、組織ではなく「漏れたときに困る相手」で決めました。事務は学生、守る研究は相手の企業や患者、計算の設備は世界中の利用者です。'], basis: [B('univ-rules', '6ページの構成図（PDF 6ページ）', '学内と学外の通信、部局の関所、持ち込みの端末、クラウドを含む構成の例を示しています。', 'info', '部局ごとの関所を、本教材では目的ごとの3つに整理し直しました。')], risk: '囲いに入らない研究室は、自分で守ることになります。最低の条件と、相談の窓口を用意します。' },
    figure: { w: 860, h: 480,
      zones: [{ id: 'o', x: 8, y: 8, w: 330, h: 464, t: '開いた網（学内と学外）', ic: 'people_community', tone: 'dash' }, { id: 'g', x: 388, y: 8, w: 142, h: 464, t: '関所', ic: 'door', tone: 'central' }, { id: 'a', x: 580, y: 8, w: 272, h: 140, t: '事務の囲い', ic: 'briefcase' }, { id: 'r', x: 580, y: 166, w: 272, h: 140, t: '守る研究の囲い', ic: 'beaker' }, { id: 'h', x: 580, y: 324, w: 272, h: 148, t: '計算の設備の囲い', ic: 'server_multiple' }],
      nodes: [
        { id: 'stu', x: 18, y: 46, w: 140, h: 86, t: '学生と教員', ic: 'hat_graduation', p: ['staff'], s: '私物の端末', item: 'ec-open' },
        { id: 'net', x: 188, y: 46, w: 140, h: 86, t: '無線と有線', ic: 'cellular_data_1', p: ['s-net'], s: '隣とは話せない', tone: 'add', item: 'ec-open' },
        { id: 'vis', x: 18, y: 204, w: 140, h: 86, t: 'ほかの大学の人', ic: 'people_team', p: ['p-partner'], s: '自分の大学の ID', item: 'ec-fed' },
        { id: 'labs', x: 188, y: 204, w: 140, h: 86, t: '一般の研究室', ic: 'library', p: ['s-weak'], s: '台帳・更新・担当', item: 'ec-lab' },
        { id: 'pubw', x: 188, y: 366, w: 140, h: 86, t: '公開の Web', ic: 'globe', p: ['pub'], s: '出来合いの型で', item: 'ec-web' },
        { id: 'idp', x: 396, y: 46, w: 126, h: 86, t: '全学の認証', ic: 'person_key', p: ['idp'], s: '在籍と結ぶ', tone: 'add', item: 'ec-id' },
        { id: 'gate', x: 396, y: 204, w: 126, h: 86, t: '人・端末・目的\nの確認', ic: 'shield_checkmark', p: ['sase'], tone: 'add', item: 'ec-gate' },
        { id: 'soc', x: 396, y: 366, w: 126, h: 86, t: '横断の検知', ic: 'data_bar_vertical', p: 'p-siem', item: 'ec-mon' },
        { id: 'adm', x: 588, y: 46, w: 124, h: 86, t: '成績と学籍', ic: 'certificate', p: ['p-bizapp'], s: '試験の日が重い', item: 'ec-adm' },
        { id: 'imm', x: 720, y: 46, w: 124, h: 86, t: '消せない写し', ic: 'archive', p: 'p-immut', s: '何十年も残す', tone: 'keep', item: 'ec-rec' },
        { id: 'vdi', x: 588, y: 204, w: 124, h: 86, t: '画面で使う\n研究の環境', ic: 'desktop', p: ['vdi'], tone: 'add', item: 'ec-res' },
        { id: 'out', x: 720, y: 204, w: 124, h: 86, t: '出し入れの\n確認', ic: 'clipboard_checkmark', p: ['p-approve'], s: '別の人が見る', tone: 'add', item: 'ec-res' },
        { id: 'login', x: 588, y: 366, w: 124, h: 86, t: '入口の機械', ic: 'server', p: ['p-jump'], s: 'ここだけに入る', tone: 'add', item: 'ec-hpc' },
        { id: 'comp', x: 720, y: 366, w: 124, h: 86, t: '計算と保管', ic: 'server_multiple', p: ['special'], s: '順番待ちで流す', item: 'ec-hpc' }
      ],
      edges: [{ from: 'stu', to: 'net', kind: 'auth', if: 'wifi' }, { from: 'vis', to: 'stu', if: 'co', fs: 't', ts: 'b' }, { from: 'net', to: 'idp', kind: 'auth', lab: 'OIDC', if: 'oidc' }, { from: 'labs', to: 'gate', lab: 'HTTPS', if: 'ask' }, { from: 'idp', to: 'gate', kind: 'auth', if: 'tok' }, { from: 'gate', to: 'soc', kind: 'mgmt', if: 'log' }, { from: 'gate', to: 'adm', fs: 'r', ts: 'l', fp: .25, mid: 556, if: 'adm' }, { from: 'gate', to: 'vdi', if: 'vdi' }, { from: 'gate', to: 'login', fs: 'r', ts: 'l', fp: .75, mid: 556, if: 'ssh' }, { from: 'adm', to: 'imm', if: 'bk' }, { from: 'vdi', to: 'out', if: 'out' }, { from: 'login', to: 'comp', if: 'job' }],
      ifs: { wifi: W('802.1X', '本人の確認', 'id', 'サーバーの証明書を、端末が確かめる', 'つなぐたび', '偽の無線に、ID を渡さないためです。'), co: W('HTTPS', '共同の作業', 'info', '相手の大学の ID', '日常', '開いた網の中の交流は、止めません。'), oidc: W('OIDC', '本人と所属', 'id', '多要素。所属は学籍から', '入るたび', 'どの網からでも、同じ確かめ方にします。'), ask: W('HTTPS', '囲いへの依頼', 'biz', '人・端末・目的を見る', '入るたび', '学内にいることを、許可の理由にしません。'), tok: W('OIDC', '所属と、確認の強さ', 'id', '署名と期限', '入るたび', '守る研究には、強い確認だけを通します。'), log: W('syslog', '入った記録と、断った記録', 'log', 'TLS で送る', '常時', '開いた網の中身ではなく、境を見ます。'), adm: W('HTTPS', '成績と学籍の画面', 'biz', '教員は自分の科目だけ', '授業と試験', '学生の端末からは、自分の分だけが見えます。'), vdi: W('HTTPS', '研究の画面', 'biz', '参加者の一覧と、強い多要素認証', '研究のたび', 'データを、手元に落とせないようにします。'), ssh: W('SSH', '計算の依頼', 'ctl', '多要素認証。鍵だけでは入れない', '計算のたび', '世界中から使うため、鍵の盗難を前提にします。'), bk: W('TLS', '成績と学位の記録', 'biz', '期間が過ぎるまで消せない', '毎日', '学位の証明を、いつでも出せるようにします。'), out: W('HTTPS', '出したいデータと、その理由', 'biz', '別の人の承認', '出すたび', '結果の表だけを出し、元のデータは出しません。'), job: W('SSH', '順番待ちの計算', 'biz', '設備の中の確認', '計算のたび', '人が、計算する機械に直接入らないようにします。') },
      note: '学習の仕組みなど、クラウドのサービスは次の図で扱います。' },
    items: {
      'ec-open': I(1, '開いた網：つなぐ人を確かめ、信じない', '漏れても困らない所として作る', '私物の端末は、本人を確かめてつなぎます。隣の端末と、囲いの中へは、そのままでは届きません。', 'つなぐ人が分かれば、問題が起きたときに話ができます。分かることと、信じることは別です。', [B('rfc7593', '7.1', '利用者がサーバーを確かめないと、偽の網に誘い込まれるおそれがあると説明しています。', 'info', '正しい設定を、入学の日に配ります。', { sec: 'section-7.1' }), T('T1557', 'Adversary-in-the-Middle', '通信の間に入り込む手口を載せています。', '偽の無線に当てはめました。')], '設定を手で入れる学生が残ります。設定の道具を使っていない接続を数え、案内します。', [['だれでもつながる、名前のない無線にする', '手間がありません。学会の来場者のように、数日だけの人には分けて用意します。']]),
      'ec-fed': I(2, '外部接続：相手の大学に、確かめてもらう', '期限と範囲は、自分で決める', 'ほかの大学の人は、所属の大学で本人確認を受け、その結果で入ります。共同研究の終わりの日で、自動で切れます。', '世界中の研究者の身元を、自分の大学で確かめることはできません。', [S('IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別し認証するよう求めています。', '確かめる役を、所属の大学に任せました。'), T('T1199', 'Trusted Relationship', '信頼した相手のつながりを使って入り込む手口を載せています。', '相手の大学の侵害を、開いた網で止めます。')], '仕組みに入っていない大学や企業があります。受け入れる教員が持ち主になる、期限つきの ID を使います。', [['全員に、自分の大学の ID を配る', '同じ方法で扱えます。帰った後の消し忘れが積もります。1年以上いる人だけにします。']]),
      'ec-lab': I(3, '一般の研究室：3つの条件で自由にする', '台帳・更新・担当の教員', '設備が台帳にあり、更新され、担当の教員がいれば、自由に使えます。欠けたら、外への通信だけに絞ります。', '厳しい規則は、読まれません。3つなら覚えられ、機械で確かめられます。', [S('CM-8 System Component Inventory', '部品の一覧を作り、保つよう求めています。', '条件の1つ目にしました。'), B('univ-rules', '184ページ（PDF 184ページ）', 'IoT 機器などを選ぶ基準に、国のラベルの制度を含めることを、見本の規程に入れています。', 'should', '研究室が買うときの、目安として使えます。')], '更新できない実験の装置が残ります。装置の前に小さな関所を置き、相手を絞ります。', [['研究室の設備を、全部中央に集める', '守りはそろいます。新しい研究の速さが落ちます。計算とデータの保管だけなら、移してもらえます。']]),
      'ec-web': I(4, '公開の Web：出来合いの型を配る', '改ざんされやすい、忘れられた画面', '研究室や学会の Web は、大学が用意した型で作ってもらいます。終わった画面は、止まった写しだけを残します。', '10年前の学会の画面が、更新されないまま動いています。大学の名前が付いているので、だます道具に使われます。', [T('T1190', 'Exploit Public-Facing Application', '外に面したシステムの弱点を突く手口を載せています。', '古い画面の仕組みが、いちばん届きやすい弱点です。'), S('AC-22 Publicly Accessible Content', '公開の場所に情報を出せる人を決め、公開した内容を見直すよう求めています。', '見直す日を、型の中に入れました。')], '型では作れない研究の画面があります。その場合は、開いた網の別の場所に置き、担当の教員を決めます。', [['全部の Web を、外の会社に任せる', '更新は楽になります。研究の道具としての自由がなくなります。大学の入口の画面だけに使います。']]),
      'ec-id': I(5, '認証：学籍と人事を、元にする', '特権は、役職ではなく作業に', 'ID と所属は、学籍と人事の記録から作ります。管理者の権限は、作業のときだけ渡します。', '教員は、学科長・委員・研究の代表と、役が次々に変わります。役に権限を付けると、何年も積もります。', [S('IA-2(2) Multi-factor Authentication to Non-privileged Accounts', '特権のないアカウントにも、多要素認証を求めています。', '学生と教員の全員を対象にします。'), B('univ-rules', '125ページ（PDF 125ページ）', '特権のアカウントに、可能な限り多要素の認証を採用することなどを、委託先に求める対策の例に挙げています。', 'should', '学内の管理者にも、同じ条件を当てました。')], '電話を持たない学生や、海外の教員がいます。小さな認証器を貸し出します。', [['学生は、パスワードだけにする', '問い合わせは減ります。盗まれた ID が、だますメールの送り元に使われます。勧めません。']]),
      'ec-gate': I(6, '関所：学内にいることを、理由にしない', '人・端末・目的の3つ', '囲いに入るたびに、人・端末の状態・目的を確かめます。学内からでも、家からでも同じです。', '開いた網を認めた以上、「学内だから安全」とは言えません。', [B('sp800-207', '2.1（PDF 15〜16ページ）', '網の場所にかかわらず、すべての通信を守り、接続ごとに許可を決めるとしています。', 'info', '関所の判断から、「学内の住所」を外しました。'), S('AC-3 Access Enforcement', '承認した権限を、強制するよう求めています。', '3つの条件を、強制する中身にしました。')], '私物の端末の状態は、詳しくは分かりません。守る研究は画面だけにして、端末の弱さを補います。', [['学内専用の網（VPN）でまとめて入れる', '準備が簡単です。入った後は全部に届きます。関所ができるまでの、つなぎにします。']]),
      'ec-adm': I(7, '事務：成績の変更は、二人で', '改ざんは、中の人からも起きる', '成績の確定の後の変更は、教員の申請と、事務の確認の二人で行います。変えた記録は、別の所に残します。', '成績は、本人に動機がある珍しい情報です。学生が、先生の ID を狙います。', [S('AC-3(2) Dual Authorization', '決めた操作に、二重の認可を強制するよう求めています。', '「確定の後の変更」だけに絞りました。'), T('T1565.001', 'Stored Data Manipulation', '保管されたデータを書き換える手口を載せています。', '成績と学位の記録に当てはめました。')], '締め切りの前は、1人で直せます。確定の日に、変わった点の一覧を教員へ送ります。', [['成績を、書き換えられない台帳だけに置く', '改ざんには強くなります。正しい訂正も難しくなります。学位の記録には向きます。']]),
      'ec-res': I(8, '守る研究：画面で使い、出す時に見る', '入れる時より、出す時が大事', 'データは囲いの中に置き、画面で使います。外へ出す物は、別の人が、秘密が残っていないかを見ます。', '研究者を疑うためではありません。患者や企業に「出していない」と示せることが、次の研究につながります。', [S('AC-4 Information Flow Enforcement', '承認した方針に沿って、情報の流れを制御するよう求めています。', '出口に、人の確認を置きました。'), L('l-privacy', 'Mp-Ch_4-Se_2-At_23', '第23条', '個人データの、漏えいなどを防ぐための安全管理の措置を求めています。', '学術の目的には、適用の例外があります。例外でも、同じ守りを当てます。法務の確認が要ります。')], '画面を写す人は止められません。参加者の一覧と、出した記録で抑えます。', [['研究室ごとに、鍵のかかる部屋を作る', '網につながない研究に向きます。遠くの共同研究者は使えません。']]),
      'ec-hpc': I(9, '計算の設備：入口の機械だけを、外に見せる', 'データの出し入れは、専用の機械で', '人は入口の機械に入り、計算は順番待ちに出します。大きなデータは、出し入れの専用の機械を通します。', '入口が1つなら、盗まれた鍵で入られても、見つける場所が決まります。', [B('sp800-223', '2.1.6（PDF 14ページ）', '入口の区画に、利用者が入る機械と、データを出し入れする専用の機械を置く構成を説明しています。', 'info', '2つを分けることで、それぞれの見張り方を変えます。'), T('T1496', 'Resource Hijacking', '計算の力を、許可なく使う手口を載せています。', '使った量が急に増えた利用者を、毎日見ます。')], '長い計算は、何日も続きます。止める前に、本人へ聞く決まりを作ります。', [['計算の設備を、守る研究の囲いに入れる', '秘密の計算ができます。普段の利用が不便になります。小さな専用の設備を、別に持つ形を勧めます。']]),
      'ec-mon': I(10, '監視：中身ではなく、境を見る', '学問の自由と、見張りの線引き', '開いた網では、通信の量と相手だけを見ます。囲いの境では、だれが入り、何が出たかまで見ます。', '学生や教員が何を読んでいるかを見る仕組みは、大学に合いません。見る範囲を、先に公開します。', [own('見る範囲の線引きと公開は、本教材の設計です。'), S('SI-4 System Monitoring', '見張る目的と、許可のない利用を見つける方法を決めるよう求めています。', '目的に「囲いを守ること」と書きました。')], '開いた網の中の被害は、見つけるのが遅れます。本人が相談しやすい窓口で、補います。'),
      'ec-rec': I(11, '復旧：大学の暦で、順番を変える', '入試・履修・試験・学位', '目標の時間を、時期で変えます。入試と試験の期間は数時間、ほかは1日を目安にします。成績の失ってよい量は、ほぼ0とします。', '1年中同じ目標を持つと、費用が合いません。暦の上の大事な2か月に、力を集めます。', [B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標の時間を、業務への影響から決める考え方を示しています。', 'info', '影響が時期で変わるため、目標も2つにしました。時間は例です。'), B('univ-rules', '106ページ（PDF 106ページ）', '写しを、元の場所から物理的か論理的に離した所に置くことが重要だと説明しています。', 'should', '学位の記録に、最初に当てます。')], '入試の日は、変更を止めます。止める期間を、年の初めに全部の部局へ伝えます。', [['全部をクラウドに置き、復旧を任せる', '設備の故障には強くなります。消し間違いと乗っ取りには、別の写しが要ります。']])
    }
  });

  ARCH.sheet({
    id: 'education-life', page: 'industries', industry: 'education', no: 'I-58-2', title: '1人の ID を、入学から卒業の後まで追う', short: 'ID の一生と攻撃',
    lead: '守りが抜けるのは、人の立場が変わる時です。{{el-join|入学}}から{{el-alum|卒業の後}}まで、変わり目ごとに攻撃と守りを並べました。',
    overview: { title: '仕組みより、変わり目を数える', decide: '在籍の変わり目を5つ数え、それぞれで「増える権限」と「消える権限」を決めます。', why: ['仕組みごとに見ると、どれも正しく動いています。穴は、仕組みと仕組みの間、立場が変わる日にできます。'], basis: [own('5つの変わり目の分け方は、本教材の設計です。'), S('AC-2 Account Management', 'アカウントを作り、変え、止める手順を決めるよう求めています。', '手順を、変わり目ごとに書きました。')], risk: '休学、留学、再入学など、例に合わない人が必ずいます。人が決める窓口を1つ残します。' },
    figure: flow([{ t: '立場の変わり目', ic: 'person' }, { t: '狙われること', ic: 'bug' }, { t: '守りと権限', ic: 'shield_checkmark', tone: 'central' }], [
      { lane: 0, t: '入学の手続き', s: 'まだ学籍がない人', ic: 'hat_graduation', item: 'el-join' }, { lane: 1, t: '偽の入学の案内', s: '学費の振り込みをだます', ic: 'mail', item: 'el-join', same: true }, { lane: 2, t: '仮の ID', s: '手続きの画面だけ', ic: 'person_key', p: ['iga'], item: 'el-join', same: true },
      { lane: 0, t: '在学と履修', s: '科目が半年ごとに変わる', ic: 'book_open', item: 'el-study' }, { lane: 1, t: '盗んだ ID で送る', s: '大学の名前で、だますメール', ic: 'person_warning', item: 'el-study', same: true }, { lane: 2, t: '全員に多要素認証', s: '権限は、履修から自動で', ic: 'person_accounts', p: ['p-mfa'], item: 'el-study', same: true },
      { lane: 0, t: '研究室に入る', s: '秘密の研究に触れる', ic: 'beaker', item: 'el-lab' }, { lane: 1, t: '研究の成果を盗む', s: '共同の相手を装う', ic: 'eye', item: 'el-lab', same: true }, { lane: 2, t: '参加者の一覧で足す', s: '持ち主の教員と、終わる日', ic: 'clipboard_checkmark', p: ['p-approve'], item: 'el-lab', same: true },
      { lane: 0, t: '授業の手伝いをする', s: '学生が、職員も兼ねる', ic: 'people', item: 'el-ta' }, { lane: 1, t: '成績を書き換える', s: '友人に頼まれる', ic: 'edit', item: 'el-ta', same: true }, { lane: 2, t: '立場を切り替えて入る', s: '学生の画面とは別に', ic: 'arrow_swap', p: ['pam'], item: 'el-ta', same: true },
      { lane: 0, t: '卒業と、その後', s: '卒業生・再入学・就職', ic: 'certificate', item: 'el-alum' }, { lane: 1, t: '残った ID を使う', s: 'だれも見ていない', ic: 'clock', item: 'el-alum', same: true }, { lane: 2, t: '卒業生の最小の権限へ', s: '研究の権限は、その日に切る', ic: 'person_delete', p: ['iga'], item: 'el-alum', same: true }
    ], '教員と職員にも、採用・異動・退職の変わり目があります。'),
    items: {
      'el-join': I(1, '入学：学籍ができる前の、仮の ID', '公式の連絡の道を、1つにする', '合格した人に、手続きだけができる仮の ID を渡します。お金の連絡は、その画面の中だけで行うと伝えます。', '入学の前の人は、本物の連絡の見分け方を知りません。いちばんだまされやすい時です。', [T('T1566', 'Phishing', 'だますメールなどで入り込む手口を載せています。', '入学の手続きの時期に合わせて来ると考えました。'), S('IA-12 Identity Proofing', '論理のアクセスのためのアカウントが要る人の、身元を確かめるよう求めています。', '入試のときの確認の結果を、引き継ぎます。')], '家族が代わりに手続きをします。家族向けの説明も、同じ画面に載せます。', [['紙の書類だけで行う', 'だます人には強い方法です。海外からの学生には間に合いません。両方を用意します。']]),
      'el-study': I(2, '在学：盗まれた ID は、外への攻撃に使われる', '大学のメールは、信用される', '全員に多要素認証を求め、急に多くのメールを送る ID を止めます。', '大学の住所から来たメールは、受け取る側が信じます。1人の ID が、よその会社への攻撃の道具になります。', [T('T1078', 'Valid Accounts', '正しいアカウントを使う手口を載せています。', '学生の ID にも、同じ重さを当てる理由です。'), S('IA-2(2) Multi-factor Authentication to Non-privileged Accounts', '特権のないアカウントにも、多要素認証を求めています。', '「学生だから要らない」としない根拠です。')], '認証器をなくす学生が、毎週います。学生証を見て直す窓口を、昼休みに開けます。', [['学生のメールを、学内だけにする', '外への攻撃はなくなります。就職の活動に困ります。最初の1年だけなら選べます。']]),
      'el-lab': I(3, '研究室：入れるのは教員、切るのは日付', '増やす時より、終わる時', '研究の権限は、教員が一覧に足し、終わる日を必ず入れます。延ばすときは、もう一度申請します。', '教員は足すことは覚えていますが、外すことは忘れます。忘れても切れる形にします。', [S('AC-2 Account Management', 'アカウントの見直しと、止める条件を決めるよう求めています。', '止める条件を、日付にしました。'), T('T1213', 'Data from Information Repositories', '保管場所から、価値のある情報を集める手口を載せています。', '研究の共有の場所も、狙われる所に入れました。')], '論文の直しは、卒業の後も続きます。期限の延長を、簡単な申請で認めます。'),
      'el-ta': I(4, '手伝い：同じ人でも、立場で入り口を分ける', '特権を、普段の画面に混ぜない', '採点をするときは、職員の立場に切り替え、もう一度確かめます。自分と友人の科目は、担当から外します。', '学生の画面で開いたメールから、成績の権限まで奪われる道を断ちます。', [S('AC-6 Least Privilege', '仕事に要る範囲の権限だけを許すよう求めています。', '範囲を、立場と科目と期間で決めました。'), S('AC-5 Separation of Duties', '分けるべき職務を決め、文書にするよう求めています。', '自分の成績に関わる仕事から、外す決まりにしました。')], '小さな研究科では、友人でない担当がいません。教員が、全部の変更を見ます。', [['手伝いには、別の ID を配る', '境がはっきりします。2つの ID を管理する手間が増えます。人数が少なければ選べます。']]),
      'el-alum': I(5, '卒業：なくすのではなく、減らす', '残った ID の、持ち主を決める', '卒業の日に、研究と成績の権限を切ります。メールの転送と証明書の申請だけを、卒業生の立場で残します。', 'すぐに全部消すと、奨学金や就職の連絡が届かなくなります。残すなら、最小にします。', [S('PS-4 Personnel Termination', '仕事を離れる人のアクセスを、決めた時間のうちに止めるよう求めています。', '卒業にも当て、研究の権限はその日に止めます。'), T('T1078', 'Valid Accounts', '正しいアカウントを使う手口を載せています。', '使われない ID は、奪われても気づけません。')], '長く使わない ID は、危険だけが残ります。2年入らなければ止め、本人の申し出で戻します。', [['卒業の日に、全部を消す', 'いちばん単純で安全です。連絡の先を移す期間を、半年取れるなら選べます。']])
    }
  });

  ARCH.sheet({
    id: 'education-place', page: 'industries', industry: 'education', no: 'I-58-3', title: '授業はクラウド、装置は学内、計算は両方', short: 'クラウドの置き分け',
    lead: '学習と事務の多くは、クラウドに向きます。{{ep-own|実験の装置}}は動かせません。{{ep-hpc|計算}}は、普段は学内、足りない時だけクラウドを使います。',
    overview: { title: '研究室の契約を、大学の契約の下に入れる', decide: '研究費で契約するクラウドも、大学の組織の下に置き、最低の約束を自動で掛けます。', why: ['研究費は、期限が来ると終わります。契約が個人の名前だと、データも鍵も、終わった後に行方が分からなくなります。', '禁止はしません。大学の下で契約すれば、手続きが早くなる、という利点を付けます。'], basis: [own('利点を付けて集める進め方は、本教材の設計です。'), S('CM-8 System Component Inventory', '部品の一覧を作り、保つよう求めています。', '研究室の契約も、一覧に入ります。')], alts: [{ opt: '研究室ごとに、自由に契約してもらう', why: '始めるのは早くなります。公開してよいデータだけを扱う研究なら、認められます。' }], risk: '使いすぎて、研究費を超えることがあります。上限と知らせを、最初から付けます。' },
    figure: { type: 'views', views: [
      { t: 'AWS', figure: place('AWS（大学の組織の下）', '学内に残す', [['実験の装置と、その前の関所', 'ep-own'], ['無線と、教室の設備', 'ep-own'], ['普段使う計算の設備', 'ep-hpc']], [
        { id: 'dx', at: 'line', t: 'AWS Direct Connect', ic: 'aws:AWS-Direct-Connect', s: '大きなデータ', item: 'ep-line' }, { id: 'org', at: [0, 0], t: 'AWS Control Tower', ic: 'aws:AWS-Control-Tower', s: '研究室の契約', item: 'ep-org' }, { id: 'pcs', at: [1, 0], t: 'Parallel\nCluster', ic: 'aws:AWS-Parallel-Cluster', s: '足りない時の計算', item: 'ep-hpc' }, { id: 's3', at: [2, 0], t: 'Amazon S3', ic: 'aws:Amazon-Simple-Storage-Service', s: '論文のデータ', item: 'ep-data' }, { id: 'mac', at: [0, 1], t: 'Amazon Macie', ic: 'aws:Amazon-Macie', s: '個人情報を探す', item: 'ep-open' }, { id: 'gd', at: [1, 1], t: 'Amazon GuardDuty', ic: 'aws:Amazon-GuardDuty', s: '異常の検知', item: 'ep-mon' }
      ], W('SSH', '計算の依頼と、大きなデータ', 'biz', '多要素認証と、暗号化した通信', '計算のたび', '研究の道具が、そのまま使えます。'), icoAws) },
      { t: 'Azure', figure: place('Azure（大学の組織の下）', '学内に残す', [['実験の装置と、その前の関所', 'ep-own'], ['無線と、教室の設備', 'ep-own'], ['普段使う計算の設備', 'ep-hpc']], [
        { id: 'dx', at: 'line', t: 'ExpressRoute', ic: 'az:ExpressRoute-Circuits', s: '大きなデータ', item: 'ep-line' }, { id: 'org', at: [0, 0], t: 'Management groups', ic: 'az:Management-Groups', s: '研究室の契約', item: 'ep-org' }, { id: 'pcs', at: [1, 0], t: 'Azure Batch', ic: 'az:Batch-Accounts', s: '足りない時の計算', item: 'ep-hpc' }, { id: 's3', at: [2, 0], t: 'Blob Storage', ic: 'az:Storage-Accounts', s: '論文のデータ', item: 'ep-data' }, { id: 'pol', at: [0, 1], t: 'Azure Policy', ic: 'az:Policy', s: '公開を止める', item: 'ep-open' }, { id: 'avd', at: [1, 1], t: 'Azure Virtual Desktop', ic: 'az:Azure-Virtual-Desktop', s: '守る研究の画面', item: 'ep-vdi' }, { id: 'sen', at: [2, 1], t: 'Microsoft Sentinel', ic: 'az:Azure-Sentinel', s: '横断の検知', item: 'ep-mon' }
      ], W('SSH', '計算の依頼と、大きなデータ', 'biz', '多要素認証と、暗号化した通信', '計算のたび', '研究の道具が、そのまま使えます。'), icoAz) }
    ] },
    items: {
      'ep-own': I(1, '学内に残すのは、物につながる設備', '回線が切れても、実験は続く', '実験の装置と、それを動かす機械は学内に置き、前に小さな関所を置きます。', '装置は動かせず、出すデータも大きくなります。古い基本ソフトのままでも、囲えば使えます。', [own('本教材の設計です。'), B('sp800-82', '5.2.3.1（PDF 88〜89ページ）', '制御の機器を区画に分け、通信を限る方法を、良い進め方として挙げています。', 'info', '実験の装置にも、同じ囲い方を借りました。')], '関所の設定を知る学生が、卒業します。大学の技術の職員が、同じ型を配ります。', [['装置を、網につながずに使う', '最も安全です。媒体での持ち出しが増えるので、媒体の検査が要ります。']]),
      'ep-line': I(2, '大きなデータの道は、普段の道と分ける', '速さと、見張りを両立させる', '計算の設備とクラウドの間の、大きなデータの道を別にします。相手を絞り、中身ではなく、相手と量を見ます。', '普段の道の検査を通すと、何日もかかります。検査を外す代わりに、相手を限ります。', [B('sp800-223', '2.1.6（PDF 14ページ）', 'データを出し入れする専用の機械を、入口の区画に置く構成を説明しています。', 'info', '専用の機械どうしだけを、速い道でつなぎます。'), S('AC-4 Information Flow Enforcement', '承認した方針に沿って、情報の流れを制御するよう求めています。', '相手の一覧を、方針としました。')], '相手の一覧が古くなると、共同研究が止まります。研究の終わる日を、一覧に入れます。', [['媒体に入れて、送る', '回線の細い大学には、今も速い方法です。暗号化と、受け取りの確認を条件にします。']]),
      'ep-org': I(3, '研究室の契約に、最低の約束を掛ける', '公開・地域・記録の3つ', '研究室の契約を大学の組織の下に作り、公開の設定・使う地域・操作の記録の3つを自動で決めます。', '研究者は、クラウドの専門の人ではありません。間違えても漏れない形で渡します。', [B('aws-scp', '概要', '組織の中のアカウントで使える権限の上限を、まとめて決めると説明しています。', 'info', '3つだけを上限にし、残りは自由にします。'), B('az-policy', '概要', '決まりに合わない資源の作成を、拒めると説明しています。', 'info', '同じ役割に置きました。')], '外国の共同研究では、別の地域が要ります。例外の申請を、1日で返します。', [['設定の説明会を開く', '理解が深まります。出ない人がいます。約束を掛けた上で開きます。']]),
      'ep-hpc': I(4, '計算は、普段は学内、山だけクラウド', '同じ入口から使う', '学内の設備を基本にし、締め切りの前だけクラウドの計算を足します。利用者は、同じ入口の機械から頼みます。', '毎日使う計算は、学内のほうが安く済むことが多いと考えます。年に数回の山だけを、クラウドで受けます。', [B('aws-pcs', '概要', '計算の設備を、管理されたサービスとして動かす仕組みを説明しています。', 'info', '図では、学内と同じ道具で組む形を描きました。どちらも選べます。'), B('az-hpc', '概要', '計算の設備を作り、量に合わせて増やし減らしする仕組みを説明しています。', 'info', '図の計算の部品と、組み合わせて使えます。')], '止め忘れた計算が、費用になります。1つの依頼に、時間と金額の上限を付けます。', [['全部をクラウドに移す', '設備の更新がなくなります。使う量が少ない大学なら、有力です。']]),
      'ep-data': I(5, '論文のデータは、発表の日に固める', '後から、変えていないと示せる', '論文が出たら、元のデータと計算の手順を、消せない置き場へ移します。だれが見てよいかも、その時に決めます。', '発表の後の書き換えを疑われないことが、研究者を守ります。', [B('aws-lock', '概要', '一度書くと読むだけになる方式で、削除と上書きを防ぐと説明しています。', 'info', '期間は、分野の決まりに合わせます。'), B('az-blob', '概要', '決めた期間、変更も削除もできない状態で保管できると説明しています。', 'info', '同じ役割に置きました。')], '個人の情報が入ったデータを固めると、消す求めに応えられません。固める前に、個人を分からなくします。'),
      'ep-open': I(6, '公開してよい物だけを、公開できるように', '共有のリンクが、いちばん漏れやすい', '公開の置き場を1つに決め、ほかの置き場は公開できない設定にします。置く前に、個人の情報がないかを見ます。', '研究者は、公開が仕事です。公開を禁じるのではなく、公開する場所を決めます。', [T('T1530', 'Data from Cloud Storage', 'クラウドの保管場所から、データを取り出す手口を載せています。', '「リンクを知る人だけ」の共有も、公開と同じに扱います。'), S('AC-22 Publicly Accessible Content', '公開の場所に情報を出せる人を決め、出す前に見直すよう求めています。', '見直しを、機械と人の2段にしました。')], '表の中の、小さな個人の情報は見つけにくい物です。人数の少ない集計は、出さない決まりを足します。'),
      'ep-vdi': I(7, '守る研究の画面は、遠くの相手にも', 'データを送らずに、共同で使う', '守る研究の区画を、画面だけを見せる仕組みで作り、ほかの大学の参加者も同じ画面で使います。', 'データを写して渡すと、相手の大学の守りに頼ることになります。画面なら、1か所を守れば済みます。', [B('az-vd', '概要', 'クラウドの上で、机の画面とアプリを仮想で提供するサービスだと説明しています。', 'info', '写し取りを止める設定を、必ず確かめます。'), S('AC-20 Use of External Systems', '外のシステムから使うときの条件を、決めるよう求めています。', '条件を、画面だけの利用にしました。')], '海外の相手には、画面が遅くなります。近い地域に、画面だけを置く形も試します。', [['相手の大学に、同じ区画を作ってもらう', '速く使えます。2か所の守りをそろえる必要があります。長く続く研究なら選べます。']]),
      'ep-mon': I(8, '見張りは、費用の異常からも始められる', '人手が少ない大学の、最初の一歩', '操作の記録を集め、いつもと違う地域・時間・費用で知らせます。', '専門の人が少なくても、費用が10倍になれば、だれでも気づけます。計算の悪用は、まずここに出ます。', [T('T1496', 'Resource Hijacking', '計算の力を、許可なく使う手口を載せています。', '費用の急な増加を、兆しにしました。'), S('SI-4 System Monitoring', '攻撃の兆しを見つけるように、見張ることを求めています。', '費用の記録も、材料に加えました。')], '静かにデータを盗む攻撃は、費用に出ません。守る研究の区画には、別の見張りを置きます。')
    }
  });

  ARCH.sheet({
    id: 'education-review', page: 'industries', industry: 'education', no: 'I-58-4', title: '学生の目で、囲いの外から試す', short: '設計の点検',
    lead: '点検は、学生の ID を1つ持って始めます。{{ev-out|囲いの外から何が見えるか}}を歩いて確かめると、図にない道が見つかります。',
    overview: { title: '「入れないこと」を、開いた側から確かめる', decide: '学生の ID と私物の端末で、事務・守る研究・計算の設備に入れないことを試します。', why: ['中から見る点検は、許した物の一覧を確かめるだけになります。開いた側から見ると、許した覚えのない道が見えます。'], basis: [own('学生の立場で試す方法は、本教材の設計です。'), S('CA-8 Penetration Testing', '決めた頻度で、侵入の試験を行うよう求めています。', '入口の役を、学生の ID に決めました。')], risk: '授業として学生に頼むなら、範囲と約束を書面にします。試してよい日を決め、見張りの担当に伝えます。' },
    figure: { type: 'matrix', cols: ['見る所', '試すこと・聞くこと', '合格の形', 'よくある誤り'], rows: [
      { item: 'ev-out', ic: 'people_community', cells: ['開いた網', '学生の端末から、囲いの中を探す', '関所の画面しか見えない', '教室の線が、事務の網につながる'] },
      { item: 'ev-id', ic: 'person_delete', cells: ['ID と特権', '去年の卒業生の ID で、研究の共有を開く', '開けない', '共有のリンクは、ID と関係なく開く'] },
      { item: 'ev-lab', ic: 'library', cells: ['研究室の設備', '外から見える機械と、台帳を比べる', '全部に、担当の教員がいる', '卒業した学生が、担当のまま'] },
      { item: 'ev-res', ic: 'beaker', cells: ['守る研究', '表を1つ、外へ出してみる', '別の人の確認で止まる', '写真と、個人のメールで出している'] },
      { item: 'ev-mon', ic: 'eye', cells: ['監視', '夜に、計算を急に増やす', '翌朝までに、本人へ連絡が来る', '月末の請求で気づく'] },
      { item: 'ev-rec', ic: 'arrow_undo', cells: ['復旧', '去年の成績を、写しから出す', '半日で、1人分を出せる', '教員の手元の表が、唯一の記録'] },
      { item: 'ev-rule', ic: 'gavel', cells: ['規格と制度', '研究ごとに、当たる条件を挙げる', '資金・個人情報・輸出の3つを言える', '小中高校の指針を、大学に当てはめる'] }
    ] },
    items: {
      'ev-out': I(1, '教室の線に、つないでみる', '外部とのつながりの点検', '教室、図書館、廊下の口に端末をつなぎ、何が見えるかを書き出します。', '建物の工事のたびに、線がつなぎ直されます。図の区画と、実際の口が違うことがあります。', [S('SC-7(5) Deny by Default — Allow by Exception', '通信を基本は拒み、許したものだけを通すよう求めています。', '拒めているかを、開いた側から見ます。')], '全部の口は試せません。工事のあった建物から始めます。', [['設定の一覧で確かめる', '全部を見られます。線の差し間違いは見つかりません。']]),
      'ev-id': I(2, '去年の卒業生で、入ってみる', '認証と特権の点検', '許可を得た卒業生の ID で、研究の共有・成績・計算の設備を開いてもらいます。', 'ID を止めても、共有のリンクや、機械に置いた鍵が残ります。', [S('AC-2 Account Management', 'アカウントを止める条件と、見直しを決めるよう求めています。', '止まったことを、使う側から確かめます。')], '卒業生の協力が要ります。職員が、試験用の ID を卒業させて試す方法もあります。'),
      'ev-lab': I(3, '外から見える機械を、数える', '台帳と、実際の差', '大学の住所を外から調べ、見えた機械の持ち主を台帳で引きます。', '台帳は、申請した物だけの一覧です。攻撃者は、見えている物を順に試します。', [S('RA-5 Vulnerability Monitoring and Scanning', 'システムの弱点を、見張り、調べるよう求めています。', '調べる範囲に、研究室の機械を入れます。'), T('T1595', 'Active Scanning', '攻撃の前に、相手を調べる手口を載せています。', '同じことを、先に自分で行います。')], '研究の都合で、わざと見せている機械があります。理由を台帳に書けば、合格にします。', [['研究室に、自分で申告してもらう', '関係はよくなります。忘れた機械は出てきません。先に申告、次に調べる順がよいです。']]),
      'ev-res': I(4, '表を1つ、出してみる', '漏えいの道の点検', '守る研究の区画から、偽の個人情報の入った表を出す申請をします。', '確認の人が忙しいと、見ずに通します。偽の情報を入れて、見ているかを確かめます。', [S('AC-4 Information Flow Enforcement', '情報の流れを、方針に沿って制御するよう求めています。', '人の確認も、制御の1つとして試します。')], '試されたと知ると、人は傷つきます。先に、試験があることを全員に伝えます。'),
      'ev-mon': I(5, '夜に、計算を増やしてみる', '監視の点検', '試験用の ID で、普段の10倍の計算を夜に流し、連絡が来るまでの時間を測ります。', '見張る人が昼だけでも、朝に気づければ被害は小さく済みます。大学に合う合格の線を選びました。', [S('SI-4 System Monitoring', '攻撃の兆しと、許可のない利用を見つけるように見張ることを求めています。', '合格の線を、翌朝にしました。')], '本物の締め切りの前は、だれもが計算を増やします。その時期は、相手と時間も見ます。'),
      'ev-rec': I(6, '去年の1人分を、出してみる', '復旧の点検', '1人の学生の、去年の成績と学位の証明を、写しだけから作ります。', '卒業した人の証明は、何十年も求められます。新しい仕組みに替えたとき、古い記録が読めなくなることがあります。', [S('CP-4 Contingency Plan Testing', '備えの計画を試すよう求めています。', '古い記録が読めることも、試す範囲に入れました。')], '本人の情報を使うので、許可を得るか、試験用の記録を使います。', [['写しの成功の通知を見る', '毎日できます。読めるかどうかは分かりません。年に1回は出します。']]),
      'ev-rule': I(7, '研究ごとに、当たる条件を並べる', '学校の種類を、間違えない', '研究の始まりに、資金の条件・個人情報・輸出の管理の3つを確かめる紙を作ります。', '大学に1つの規則を当てても、研究ごとに条件が違います。始まりに確かめるのが、いちばん楽です。', [B('univ-rules', '4〜6ページ（PDF 5〜6ページ）', '大学が、自分の規程を作るための見本と、その体系を示しています。', 'info', '規程の見本です。研究ごとの条件は、これに足します。'), B('edu-rule', '4ページ（PDF 4ページ）', '教育委員会を含む地方公共団体が取る措置について、省令の改正が 2027年7月1日に施行される予定だと説明しています。', 'info', '公立の小中高校の設計で見る日付です。')], '相手の国の条件が、途中で変わることがあります。年に1回、続いている研究で確かめ直します。')
    },
    body: [{ h: '当てはまる規格と制度' }, { table: { caption: '日本の学校を想定しました。確かめた日は 2026年12月31日です。', cols: ['文書', '当たる条件', '設計で見る所'], rows: [['高等教育機関のサンプル規程集 2025年度版', '大学など。使うかは任意', '区域の分け方、写しの隔離、機器の選び方'], ['教育情報セキュリティポリシーのガイドライン（令和7年3月）', '公立の小中高校などの設置者', '重要な情報をクラウドで扱うときの多要素認証'], ['総務省令の改正（2027年7月1日施行予定）', '教育委員会を含む地方公共団体', '組織・技術・委託などの措置'], ['個人情報の保護に関する法律', '学校と、学術の研究', '学術の例外が当たるかを、研究ごとに確かめる'], ['NIST SP 800-223', '計算の設備。使うかは任意', '4つの区画の分け方']] } }, { p: '文部科学省のガイドラインは、2026年12月に改定の案が出ています。案の段階なので、上の表は確定版で書きました。' }]
  });

  /* ============ 事業をまたぐ比べ方と、組み立て方 ============ */
  const own14 = own('14の事業の設計を並べて、本教材が読み取った違いです。規格が決めた分類ではありません。');
  ARCH.sheet({
    id: 'cross-list', page: 'industries', industry: 'cross', no: 'I-90-1', title: '14の事業を、守る順番と借りる相手で並べる', short: '14の事業の一覧',
    lead: '「何を先に守るか」と「切れても動かす物」を1行ずつ並べました。最後の列は、設計を借りると役に立つ相手です。{{cl-space|宇宙}}のように、業界が違っても作りが似る組があります。',
    overview: { title: '業界の名前ではなく、終わり方で似た相手を探す', decide: '「切れたとき、どう終わるか」が似た事業を、借りる相手に選びました。', why: ['守りの部品の多くは、どの事業でも同じです。違いが出るのは、切れたとき、間違ったとき、外から頼まれたときの振る舞いです。', '同じ業界の会社どうしより、違う業界のほうが作りが似ることがあります。小さな発電所は、銀行より宇宙機に近い設計になります。'], basis: [own14, B('csf2', '3.1（PDF 11ページ）', '今の姿と目指す姿を、自分の任務や危険に合わせて書き出し、差を埋める進め方を示しています。', 'info', '業界の見本を、目指す姿の下書きとして使うことにしました。')], risk: '1行に縮めたので、同じ事業の中の違いは消えています。自社の名前の行だけを見て決めないでください。' },
    figure: { type: 'matrix', cols: ['事業', '先に守る物', 'いちばん困ること', '切れても動かす物', '設計を借りる相手'], rows: [
      { item: 'cl-space', ic: 'globe', cells: ['宇宙', '指令の正しさ', '手で直せない物を失う', '機上の安全な状態', '電力、船'] },
      { item: 'cl-aviation', ic: 'people_queue', cells: ['航空・空港', '人の安全と定時の運航', '遅れが空港全体に広がる', '人手の搭乗と受付', '鉄道、通信'] },
      { item: 'cl-finance', ic: 'money', cells: ['銀行・決済・証券・保険', 'お金の動きの正しさ', '送ったお金が戻らない', '突き合わせの記録', '放送、小売'] },
      { item: 'cl-manufacturing', ic: 'building_factory', cells: ['製造', '工場の安全と図面', '止まる・図面が漏れる', '工場の中だけの生産', '医薬品、物流'] },
      { item: 'cl-infrastructure', ic: 'battery_warning', cells: ['電力・ガス・水道', '安全と供給の継続', '地域の暮らしが止まる', '現地の手の操作', '宇宙、鉄道'] },
      { item: 'cl-pharma', ic: 'beaker', cells: ['化学・医薬品と研究', 'データが本物であること', '試験の結果を信じてもらえない', '反応の安全の装置', '大学、放送'] },
      { item: 'cl-telecom', ic: 'cellular_data_1', cells: ['通信', 'つながり続けること', '119番が届かない', '別の地域の中核網', '電力、SaaS'] },
      { item: 'cl-broadcast', ic: 'live', cells: ['放送・報道・配信', '出した情報の正しさ', '偽の速報が広がる', '局の中からの送出', '金融、医薬品'] },
      { item: 'cl-medical', ic: 'stethoscope', cells: ['医療', '診療の継続と安全', '薬の量を確かめられない', '病棟の参照の画面', '工場、行政'] },
      { item: 'cl-government', ic: 'building_government', cells: ['行政・公共', '住民の情報', '選べない相手の情報が漏れる', '窓口の証明書', '医療、金融'] },
      { item: 'cl-retail', ic: 'cart', cells: ['小売・EC', '顧客の情報と売る日', '特売の日に止まる', '店のレジ', '金融、放送'] },
      { item: 'cl-transport', ic: 'vehicle_subway', cells: ['鉄道・物流・海運', '動く物の安全', '動いている途中で切れる', '手元の1日分の計画', '工場、宇宙'] },
      { item: 'cl-saas', ic: 'cube_multiple', cells: ['SaaS・IT サービス・DC', '顧客どうしの境', '全部の顧客へ一度に広がる', '最後に正しかった設定', '通信、製造'] },
      { item: 'cl-education', ic: 'hat_graduation', cells: ['教育・大学', '守る研究と成績', '開いた所から中へ届く', '人と黒板の授業', '医薬品、SaaS'] }
    ] },
    items: {
      'cl-space': I(1, '宇宙：直しに行けない、がすべてを決める', '電力の無人の設備と、船に近い', '指令を受ける側で確かめ、異常のときは自分で安全な状態に入ります。', '人が行けないので、間違いを送らないことと、送っても受けないことの両方が要ります。無人の変電所や、海の上の船でも同じ考え方が使えます。', own14, '宇宙機は、打ち上げの後に部品を替えられません。地上の設備にそのまま当てると、やりすぎになります。', [], { read: '[宇宙の設計](industries.html#space)で、指令の道を見られます。' }),
      'cl-aviation': I(2, '航空・空港：共同で使う設備が中心にある', '駅と、網の事業者に近い', '会社ごとに見える範囲を分け、人手の受付をいつでも始められるようにします。', '1つの設備を何十社も使うので、1社の事故を全体に広げない線が要ります。', own14, '機体の安全の規則は、この教材の範囲より広くあります。', [], { read: '[航空・空港の設計](industries.html#aviation)で、共用の入口を見られます。' }),
      'cl-finance': I(3, '金融：送る前の数秒に、守りを集める', '放送の「出す前の承認」と同じ形', '依頼と承認を別の人にし、送る前に保留し、外の記録と突き合わせます。', 'お金も速報も、出した後では取り戻せません。出口で確かめる形が共通します。', own14, '金融は、当たる規則が国と業務で大きく違います。形は借りても、時間の目標は借りないでください。', [], { read: '[銀行・決済・証券・保険の設計](industries.html#finance)で、二人の承認を見られます。' }),
      'cl-manufacturing': I(4, '製造：秘密と、止められない工場が同居する', '医薬品と、倉庫に近い', '図面は画面だけで見せ、工場は社内の網から離せる形にします。', '1つの会社の中に、守り方が逆の2つの場所があります。漏らさない所は閉じ、止めない所は離します。', own14, '製品にソフトが入る会社は、SaaS の「出荷の道」も要ります。', [], { read: '[製造の設計](industries.html#manufacturing)で、工場の区画を見られます。' }),
      'cl-infrastructure': I(5, '電力・ガス・水道：人の手で動かす力を残す', '宇宙と、鉄道に近い', '無人の現場は入られる前提で組み、回線を2種類にし、手の操作を残します。', '広い地域に、小さな設備が何百もあります。全部を強くするのではなく、1つ失っても続く形にします。', own14, '手の操作を知る人が減っています。訓練の回数も、設計に入れます。', [], { read: '[電力・ガス・水道の設計](industries.html#infrastructure)で、無人の現場を見られます。' }),
      'cl-pharma': I(6, '化学・医薬品：後から「本物だ」と示せること', '大学の研究と、放送の来歴に近い', '測った値を、受け取った時のまま残し、変えた記録を別の所に置きます。', '何年も後に、当局や他社に示します。正しいことより、正しいと示せることが難しい事業です。', own14, '反応の安全の装置は、工場と同じ扱いにします。研究の考え方を当てないでください。', [], { read: '[化学・医薬品と研究の設計](industries.html#pharma)で、記録の守りを見られます。' }),
      'cl-telecom': I(7, '通信：ほかの網を、断れない', '電力の継続と、SaaS の運営の面に近い', '網どうしの関所で確かめ、装置を直す道を業務の通信から離します。', 'つながることが役目なので、相手を選べません。入れた後に確かめる仕組みが厚くなります。', own14, '中核網の作り方は、規格の版で変わります。版を必ず確かめてください。', [], { read: '[通信の設計](industries.html#telecom)で、管理専用の網を見られます。' }),
      'cl-broadcast': I(8, '放送・報道：出すことが仕事で、出口が守り', '金融の承認と、医薬品の来歴に近い', '別の人の承認と署名を通った物だけを出し、出た後も外から確かめます。', '漏らさないことより、偽物を出さないことが先に来ます。', own14, '取材の相手の情報だけは、最も厳しい機密性で守ります。', [], { read: '[放送・報道・配信の設計](industries.html#broadcast)で、出口の関所を見られます。' }),
      'cl-medical': I(9, '医療：切っても、診療が続くようにする', '工場の囲い方と、行政の情報の守り方の両方', '更新できない機器を囲い、病棟だけで1日を回せる備えを置きます。', '切れる状態を先に作らないと、攻撃を見つけても、だれも切れません。', own14, '守る仕組みの誤りも、患者を傷つけます。自動の隔離は、機器には当てません。', [], { read: '[医療の設計](industries.html#medical)で、止まった日の流れを見られます。' }),
      'cl-government': I(10, '行政：住民は、相手を選べない', '医療の情報と、金融の記録に近い', '住民の記録を離し、外の申請は受け箱まで、取りに行くのは中からにします。', '選べない相手から預かるので、機密性と完全性の両方を最優先に置きます。', own14, '国の指針が毎年変わります。網の分け方は、版と一緒に確かめてください。', [], { read: '[行政・公共の設計](industries.html#government)で、3つの分け方を見られます。' }),
      'cl-retail': I(11, '小売・EC：持たないことが、いちばん効く', '金融の不正の見張りと、放送の出口の見張り', 'カード番号を受け取らず、決済の画面で動く部品を数えます。', '利益が薄いので、守る物を減らすことから始めます。', own14, '特売の日は、すべての数が増えます。普段の線をそのまま使わないでください。', [], { read: '[小売・EC の設計](industries.html#retail)で、カードの道を見られます。' }),
      'cl-transport': I(12, '鉄道・物流・海運：止まり方を、現場ごとに決める', '工場の区画と、宇宙の自律に近い', '計画だけを現場に降ろし、安全の装置はどこからも操作できない形にします。', '電車は止まる、クレーンは荷を降ろす、船は人が操る、と終わり方が違います。', own14, '運転や操船の規則が、この教材より先にあります。', [], { read: '[鉄道・物流・海運の設計](industries.html#transport)で、終わり方の違いを見られます。' }),
      'cl-saas': I(13, 'SaaS・IT サービス：自社が、供給網の起点になる', '通信の管理の道と、製造の出荷の署名に近い', '顧客の境、運営の面、出荷の道の3本の線で、広がりを止めます。', '守る確率を上げるより、破られたときの掛け算を小さくします。', own14, '顧客の事業の重さを引き継ぎます。病院が顧客なら、医療の行も読んでください。', [], { read: '[SaaS・IT サービス・データセンターの設計](industries.html#saas)で、2つの面を見られます。' }),
      'cl-education': I(14, '教育・大学：開いてから、囲う', '医薬品の研究の区画と、SaaS の顧客の境に近い', '開いた網を認め、事務・守る研究・計算の設備だけを囲います。', '人が毎年入れ替わるので、在籍の記録と ID を結ぶことが土台になります。', own14, '小中高校は、子どもが自分を守れない点が違います。大学の形をそのまま当てないでください。', [], { read: '[教育・大学の設計](industries.html#education)で、3つの囲いを見られます。' })
    }
  });

  ARCH.sheet({
    id: 'cross-build', page: 'industries', industry: 'cross', no: 'I-90-2', title: 'どの事業にも当てはまらないとき、特性から組み立てる', short: '組み立てる手順',
    lead: '{{cb-unit|仕組みに分ける}}ところから始め、{{cb-axis|特性}}を付け、部品を借り、{{cb-clash|ぶつかる所}}を決めます。1つの仕組みで、半日の話し合いを目安にします。',
    overview: { title: '見本を写すのではなく、理由ごと借りる', decide: '部品を借りるときは、その部品に書かれた「なぜ」が自社でも成り立つかを確かめ、成り立つ物だけを足します。', why: ['よく似た会社の設計を写すと、要らない物まで入り、要る物が抜けます。理由が同じなら、業界が違っても使えます。', '順番には意味があります。先に部品を選ぶと、理由を後から付けることになります。'], basis: [own('6つの段と順番は、本教材の設計です。'), S('RA-3 Risk Assessment', '脅威と弱点を見つけ、起こりやすさと害の大きさを決めるよう求めています。', '2段目までを、この評価の簡単な形としました。'), B('csf2', '3.1（PDF 11ページ）', '組織の任務や危険に合わせて、今と目標の姿を書く進め方を示しています。', 'info', '最後にできる図を、目標の姿とします。')], risk: '話し合いに現場の人がいないと、きれいで使えない図になります。機器を動かす人を、必ず1人呼びます。' },
    figure: flow([{ t: 'すること', ic: 'list' }, { t: '聞くこと', ic: 'question_circle', tone: 'central' }, { t: '残す物', ic: 'document' }], [
      { lane: 0, t: '仕組みに分ける', s: '会社ではなく、動いている単位で', ic: 'puzzle_piece', item: 'cb-unit' }, { lane: 1, t: '1つ止めたら、何が一緒に止まるか', s: '止まり方が同じ物を1つに', ic: 'plug_disconnected', item: 'cb-unit', same: true }, { lane: 2, t: '仕組みの一覧', s: '5つ前後', ic: 'list', item: 'cb-unit', same: true },
      { lane: 0, t: '特性を付ける', s: '10の軸に、優先度を', ic: 'data_bar_vertical', item: 'cb-axis' }, { lane: 1, t: '1時間・1日・1年で、何が困るか', s: '止まる・漏れる・変わる', ic: 'clock', item: 'cb-axis', same: true }, { lane: 2, t: '最優先の軸', s: '仕組みごとに、2つまで', ic: 'flag', item: 'cb-axis', same: true },
      { lane: 0, t: '終わり方を決める', s: '切れたときの1文', ic: 'shield_checkmark', item: 'cb-end' }, { lane: 1, t: '止まるのと続けるの、どちらが安全か', s: '決めるのは、現場の人', ic: 'people', item: 'cb-end', same: true }, { lane: 2, t: '「切れたら、◯◯して終わる」', s: '手元に置く物が決まる', ic: 'clipboard_checkmark', item: 'cb-end', same: true },
      { lane: 0, t: '部品を借りる', s: '軸が同じ事業から', ic: 'cube_multiple', item: 'cb-borrow' }, { lane: 1, t: '借りる理由が、自社でも成り立つか', s: '根拠の欄を読む', ic: 'search', item: 'cb-borrow', same: true }, { lane: 2, t: '足す・変える・動かす', s: '3つの一覧', ic: 'clipboard_task', item: 'cb-borrow', same: true },
      { lane: 0, t: 'ぶつかる所を決める', s: '最優先どうしの衝突', ic: 'arrow_swap', item: 'cb-clash' }, { lane: 1, t: 'どちらを選び、何をあきらめるか', s: '費用と人手も並べる', ic: 'scales', item: 'cb-clash', same: true }, { lane: 2, t: '選んだ理由と、残る危険', s: '決めた人の名前', ic: 'document_text', item: 'cb-clash', same: true },
      { lane: 0, t: '図にして、試す', s: '線を1本ずつ切ってみる', ic: 'branch_fork', item: 'cb-test' }, { lane: 1, t: 'この線が切れたら、だれが何をするか', s: '規格も、ここで照らす', ic: 'person_warning', item: 'cb-test', same: true }, { lane: 2, t: '構成図と、直す順番', s: '次に見直す日', ic: 'calendar_ltr', item: 'cb-test', same: true }
    ], '全部の仕組みで行う必要はありません。止まると会社が困る物から始めます。'),
    items: {
      'cb-unit': I(1, '会社ではなく、仕組みの単位で考える', '1つの会社に、いくつもの事業がある', '「一緒に止まる物」を1つの仕組みとし、5つ前後に分けます。', '会社に1つの特性を付けると、必ず平均になります。平均の守りは、大事な所に足りず、ほかでは余ります。', [own('一緒に止まる物でまとめる分け方は、本教材の設計です。'), S('SC-7(21) Isolation of System Components', '重要な業務を支える部品を、境界の仕組みで分けるよう求めています。', '分けた単位が、そのまま区画の候補になります。')], '共通の認証や網は、どの仕組みにも入ります。それだけで1つの仕組みとして数えます。', [['部門の単位で分ける', '話し合いは早く進みます。部門をまたぐ仕組みが抜けます。組織が小さい会社では十分です。']]),
      'cb-axis': I(2, '最優先は、2つまでに絞る', '全部が大事、では決められない', '仕組みごとに10の軸へ優先度を付け、最優先は2つまでにします。迷ったら、時間で考えます。', '3つ以上を最優先にすると、ぶつかったときに答えが出ません。「1時間で困るか、1年で困るか」と聞くと、差が見えます。', [own('2つまでという上限は、本教材の設計です。見本の事業では、性質の違う仕組みをまとめているため、3つ以上の軸もあります。'), S('RA-3 Risk Assessment', '起こりやすさと、害の大きさを決めるよう求めています。', '害の大きさを、時間の長さで聞く形にしました。')], '声の大きい部門の軸が、上に来ます。理由の欄が空のままなら、優先度を下げます。', [['点数を付けて、合計で決める', '公平に見えます。人の安全と画面の速さを足し算できません。並べ替えの参考に限ります。']]),
      'cb-end': I(3, '終わり方を、1文で書く', '部品を選ぶ前に決める', '「回線と中央の認証が切れたら、◯◯して終わる」と書きます。', 'この1文で、手元に置く物と、人の役割が決まります。書かずに部品を選ぶと、切れた日に中央の画面を待つことになります。', [S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '状態を、だれでも読める1文にしました。'), B('sp800-34', '3.2.1（PDF 31ページ）', '業務への影響から、復旧の目標を決める考え方を示しています。', 'info', '1文と一緒に、何時間続けられるかも書きます。')], '「安全に停止する」と書いて終わりがちです。安全とは何かを、機器の名前で書きます。', [['すべて、予備へ切り替える', '費用があれば最もよい形です。予備に切り替わらなかった日の1文も、結局は要ります。']]),
      'cb-borrow': I(4, '軸が同じ事業から、部品と理由を借りる', '1つの事業から、丸ごと借りない', '最優先の軸で[並べ替えた表](industries.html#compare)を見て、上にある事業から足す部品を2〜4つ選びます。', '1つの事業を丸ごと写すと、その事業だけの事情まで持ち込みます。軸ごとに、別の事業から借りてかまいません。', own('選ぶ数の目安は、本教材の設計です。'), '借りた部品の「残るリスク」も、一緒に付いてきます。読まずに足すと、後で驚きます。', [['規格の一覧から、対策を選ぶ', '漏れは減ります。何のための対策かが見えにくくなります。借りた後の、抜けの確認に使います。']]),
      'cb-clash': I(5, 'ぶつかる所で、設計の力が出る', '選ばなかった理由も残す', '最優先どうしがぶつかる場所を挙げ、1つずつ選びます。あきらめた物と、残る危険を書きます。', 'たとえば「すぐ切り離したい」と「止めたくない」は、いつもぶつかります。書かずに進めると、事故の日に初めて議論になります。', [own('ぶつかる所を先に書く進め方は、本教材の設計です。'), S('PM-9 Risk Management Strategy', '組織全体で、危険を扱う方針を作り、守るよう求めています。', '決めた人の名前を残し、方針につなげます。')], '決めた人が替わると、理由が忘れられます。図の横に、いつも一緒に置きます。', [['両方を満たす製品を探す', '見つかれば最もよい解決です。見つかるまで待つと、何も決まりません。期限を1か月に区切ります。']]),
      'cb-test': I(6, '線を1本ずつ切って、図を試す', '規格は、最後に照らす', '図の線を1本ずつ選び、切れたらだれが何をするかを答えます。答えられない線が、次に直す所です。', '図は、書いた人には正しく見えます。切ってみると、手順のない所が出ます。規格は、抜けを見つける網として最後に使います。', [S('CP-4 Contingency Plan Testing', '備えの計画を試し、結果を見直すよう求めています。', '話し合いで行う、最初の試験としました。'), S('CA-8 Penetration Testing', '決めた頻度で、侵入の試験を行うよう求めています。', '話し合いの後で、実際に試す所を選びます。')], '一度作ると、安心して古くなります。大きな変更の日と、1年後の日を、図に書き込みます。', [['規格の一覧を、最初に埋める', '審査が近い会社では、先に行うことがあります。図のない一覧は、動きの抜けを見つけられません。']])
    },
    body: [{ h: '話し合いの用紙' }, { ul: ['仕組みの名前と、動かしている人', '1時間・1日・1年止まったときに困ること', '最優先の軸（2つまで）と、その理由', '「切れたら、◯◯して終わる」', '借りた部品と、借りた先の事業', 'ぶつかった所と、選んだ方。あきらめた物'] }, { p: '次の[組み立ての例](industries.html#cross-example)では、架空の会社でこの用紙を埋めました。' }]
  });

  ARCH.sheet({
    id: 'cross-example', page: 'industries', industry: 'cross', no: 'I-90-3', title: '例：海の養殖と直売の会社（架空）を組み立てる', short: '組み立ての例',
    lead: 'どの行にも当てはまらない会社で、手順を試しました。海の{{ce-sea|生けす}}は宇宙と鉄道から、{{ce-plant|加工場}}は製造から、{{ce-shop|直売の店}}は小売から借りています。',
    overview: { title: '3つの仕組みに分けたら、借りる相手が見えた', decide: '生けす・加工場・直売の3つに分け、最優先の軸をそれぞれ決め、別々の事業から部品を借りました。', why: ['会社を1つとして見ると、「水産業の見本がない」で止まります。分けると、遠くの無人の設備と、小さな工場と、ネットの店になります。', 'いちばん困るのは、餌と酸素の装置が誤って止まることです。魚は数時間で死に、取り返せません。お金の被害より、先に置きました。'], basis: [own('会社は架空です。仕組みの分け方と、時間の目安は、考えるための例です。'), S('CP-2(8) Identify Critical Assets', '重要な業務を支える資産を、見極めるよう求めています。', '酸素の装置を、最初に守る資産に選びました。')], risk: '実際の会社では、漁の権利や、食品の衛生の規則が先にあります。この例では扱っていません。' },
    figure: { w: 860, h: 474,
      zones: [{ id: 'sea', x: 8, y: 8, w: 270, h: 300, t: '海の生けす（無人）', ic: 'location', tone: 'dash' }, { id: 'pl', x: 324, y: 8, w: 212, h: 300, t: '加工場', ic: 'building_factory' }, { id: 'sh', x: 582, y: 8, w: 270, h: 300, t: '直売（クラウド）', ic: 'cart', tone: 'central' }, { id: 'of', x: 8, y: 340, w: 844, h: 126, t: '事務所と共通の部品', ic: 'briefcase' }],
      nodes: [
        { id: 'ox', x: 18, y: 46, w: 120, h: 86, t: '酸素と餌の\n装置', ic: 'box', p: ['p-plc'], s: '単体で動く', tone: 'keep', item: 'ce-sea' },
        { id: 'sen', x: 18, y: 196, w: 120, h: 86, t: '水温の\nセンサー', ic: 'eye', p: ['p-sensor'], item: 'ce-sea' },
        { id: 'gw', x: 148, y: 196, w: 120, h: 86, t: '海の中継器', ic: 'cellular_data_1', p: ['devgw'], s: '回線は2種類', tone: 'add', item: 'ce-line' },
        { id: 'lim', x: 148, y: 46, w: 120, h: 86, t: '限界で止まる\n仕組み', ic: 'shield_checkmark', p: ['p-sis'], s: '指示より優先', tone: 'keep', item: 'ce-sea' },
        { id: 'line', x: 370, y: 46, w: 120, h: 86, t: '冷凍と包装', ic: 'building_factory', p: ['ot'], s: '事務と離す', tone: 'add', item: 'ce-plant' },
        { id: 'temp', x: 370, y: 196, w: 120, h: 86, t: '温度の記録', ic: 'document_text', p: ['p-fim'], s: '後で示せる', tone: 'add', item: 'ce-proof' },
        { id: 'web', x: 592, y: 46, w: 120, h: 86, t: '直売の画面', ic: 'cart', p: ['pub'], item: 'ce-shop' },
        { id: 'pay', x: 722, y: 46, w: 120, h: 86, t: '決済の会社', ic: 'payment', p: ['p-net'], s: '番号を持つ', tone: 'add', item: 'ce-shop' },
        { id: 'cus', x: 722, y: 196, w: 120, h: 86, t: '顧客の ID', ic: 'person_accounts', p: ['ciam'], item: 'ce-shop' },
        { id: 'ord', x: 592, y: 196, w: 120, h: 86, t: '注文と在庫', ic: 'database', p: ['p-bizdb'], item: 'ce-shop' },
        { id: 'idp', x: 186, y: 372, w: 130, h: 84, t: '認証基盤', ic: 'person_key', p: 'idp', s: '担当は5人', item: 'ce-base' },
        { id: 'mon', x: 340, y: 372, w: 130, h: 84, t: '知らせの当番', ic: 'call', p: ['p-siem'], s: '魚と攻撃を一緒に', tone: 'add', item: 'ce-clash' },
        { id: 'bk', x: 532, y: 372, w: 130, h: 84, t: '消せない写し', ic: 'archive', p: 'p-immut', tone: 'add', item: 'ce-base' },
        { id: 'mnt', x: 714, y: 372, w: 130, h: 84, t: '装置の会社の\n入口', ic: 'wrench_screwdriver', p: ['p-jump'], s: '当番が開ける', tone: 'add', item: 'ce-clash' }
      ],
      edges: [{ from: 'lim', to: 'ox', kind: 'mgmt', if: 'lim' }, { from: 'sen', to: 'gw', if: 'sen' }, { from: 'gw', to: 'mon', fs: 'b', ts: 't', fp: .8, tp: .3, mid: 324, kind: 'radio', if: 'up' }, { from: 'line', to: 'temp', if: 'tmp' }, { from: 'temp', to: 'mon', if: 'rec', fs: 'b', ts: 't', fp: .5, tp: .85, mid: 324, kind: 'mgmt' }, { from: 'web', to: 'pay', if: 'pay' }, { from: 'web', to: 'ord', if: 'ord' }, { from: 'cus', to: 'ord', kind: 'auth', if: 'id' }, { from: 'ord', to: 'temp', lab: 'HTTPS', if: 'lot' }, { from: 'ord', to: 'bk', fs: 'b', ts: 't', mid: 324, if: 'bk' }],
      ifs: { lim: W('現場の通信', '上限と下限での停止', 'ctl', '装置の中の線だけ。遠くからは変えられない', '常時', '指示が間違っていても、魚が死ぬ量にはならないようにします。'), sen: W('現場の通信', '水温と酸素の値', 'biz', '決めた機器だけ', '1分ごと', '安いセンサーは暗号を話せないため、中継器で包みます。'), up: W('相互 TLS', '値と、装置の状態', 'log', '中継器の証明書', '1分ごと。切れたらためる', '海から張る向きだけにし、外からの接続を受けません。'), tmp: W('現場の通信', '冷凍庫の温度', 'biz', '決めた機器だけ', '1分ごと', '人が書き写さないようにします。'), rec: W('syslog', '温度の外れと、記録の停止', 'log', 'TLS で送る', '起きたとき', '当番が、1つの画面で見られるようにします。'), pay: W('相互 TLS', '決済の依頼と、引き換えの番号', 'biz', '両側の証明書と署名', '支払いのたび', 'カード番号を、自社に通しません。'), ord: W('HTTPS', '注文', 'biz', '注文の仕組みの権限だけ', '注文のたび', '値段は、注文の側で計算し直します。'), id: W('OIDC', '本人の確認の結果', 'id', 'パスキーか追加の確認', 'ログインのたび', '出来合いのサービスを使います。'), lot: W('HTTPS', '魚の番号と、温度の記録', 'biz', '読むだけ', '注文のたび', '客に、温度の記録を見せられるようにします。'), bk: W('TLS', '注文と温度の記録', 'biz', '期間が過ぎるまで消せない', '毎日', '両方の記録を、同じ仕組みで守ります。') },
      note: '架空の会社です。担当が5人という条件で、部品の数を絞りました。' },
    items: {
      'ce-sea': I(1, '生けす：止まるのではなく、動き続けて終わる', '最優先は、可用性と遠隔', '「回線が切れたら、最後の設定で酸素と餌を続け、限界で止まる」と書きました。', '工場のように止めると、魚が死にます。宇宙機の「自分で安全な状態に入る」と、鉄道の「手元の計画で終える」を合わせました。', [S('SC-24 Fail in Known State', '決めた故障のとき、決めた状態で止まるよう求めています。', '決めた状態を「動き続ける」にしました。'), S('SI-17 Fail-safe Procedures', '決めた故障のとき、決めた安全の手順を行うよう求めています。', '餌のやりすぎを防ぐ上限も、手順に入れました。')], '嵐の日に、いつもの餌の量が正しいとは限りません。天気の知らせを受けたら、当番が先に設定を変えます。', [['中央から、毎回指示を送る', '細かく調整できます。海の回線は切れるので、指示が来ないことを前提にできません。']], { read: '借りた先は、[宇宙](industries.html#space)と[鉄道・物流・海運](industries.html#transport)です。' }),
      'ce-line': I(2, '回線：2種類を持ち、海からだけ張る', '外部接続の入口を、海に作らない', '携帯の網と、別の種類の無線を持ち、海の中継器から事務所へつなぎに行きます。', '生けすに入口を作ると、だれでも近づける海の上に、会社の入口ができます。', [S('CP-8(2) Single Points of Failure', '同じ1点の故障を共有しにくい、予備の通信を得るよう求めています。', '種類を変えることで、嵐の影響を分けました。'), S('IA-3 Device Identification and Authentication', '接続する前に、機器を一意に識別し認証するよう求めています。', '盗まれた中継器だけを、止められるようにします。')], '中継器は盗まれます。中に鍵を1つだけ持たせ、なくした日に止めます。', [['1種類の回線で、切れたら船で行く', '費用は下がります。船が出せない嵐の日に、いちばん見たくなります。']], { read: '借りた先は、[電力・ガス・水道](industries.html#infrastructure)です。' }),
      'ce-plant': I(3, '加工場：小さくても、事務と離す', '最優先は、人の安全', '冷凍と包装の機械を、事務の端末と別の網にします。関所は1つで、装置は1台です。', '事務の端末は、注文のメールを毎日開きます。同じ網にあると、感染が包装の機械を止めます。', [B('sp800-82', '5.2.3.1（PDF 88〜89ページ）', '機器を区画に分け、許した通信だけを通す方法を、良い進め方として挙げています。', 'info', '小さな加工場でも、線を1本引くことから始めました。')], '機械の会社が、自分の回線を持ち込みます。契約の前に、入口は1つだと伝えます。', [['機械を、網につながない', '最も簡単で確かです。温度の記録を人が書くことになるので、この会社では選びませんでした。']], { read: '借りた先は、[製造](industries.html#manufacturing)です。' }),
      'ce-proof': I(4, '温度の記録：後から示せる形で残す', '完全性を、この部品だけ最優先に', '温度は機械が書き、人が直した場合は、直した記録を別に残します。', '食品の事故が疑われたとき、「冷えていた」と示せないと、全部を捨てることになります。', [S('AU-10 Non-repudiation', '行った人や仕組みが、後で否定できない証拠を示すよう求めています。', '直した人の名前と理由を、必ず残します。'), S('AU-9(4) Access by Subset of Privileged Users', '監査の記録の管理を、決めた少数の利用者に限るよう求めています。', '加工場の人が、記録の設定を変えられないようにします。')], '温度の機器そのものが狂うことがあります。月に1回、別の温度計と比べます。', [['紙に書いて、棚に残す', '始めやすい方法です。後から書いたと疑われます。機械の記録が止まった日の、代わりに使います。']], { read: '借りた先は、[化学・医薬品と研究](industries.html#pharma)です。' }),
      'ce-shop': I(5, '直売：出来合いを使い、持たない', '最優先は、個人の情報と外部の接続', 'ネットの店の仕組み、決済、顧客の ID は、全部出来合いのサービスを使います。自社に残すのは、注文と届け先だけです。', '担当が5人の会社が、決済の画面を守り続けるのは無理です。守る物を減らすことが、いちばんの対策です。', [L('l-card', 'Mp-Ch_3_4-Se_1-At_35_16', '第35条の16', '番号の適切な管理のために必要な措置を求めています。', '番号を通さない形で応えます。'), S('SA-9 External System Services', '外の会社のサービスに、求める守りを果たさせ、見張るよう求めています。', '選ぶときに、止まったときの連絡先まで聞きます。')], 'サービスの会社が止まると、売れません。電話で受ける紙を、1枚用意します。', [['自社で店の仕組みを作る', '手数料が減ります。更新と見張りの人が要ります。売上が大きくなってから、考え直します。']], { read: '借りた先は、[小売・EC](industries.html#retail)です。' }),
      'ce-clash': I(6, 'ぶつかった所：夜の知らせと、装置の会社', '監視と特権を、1人の当番で', '魚の異常と、攻撃の疑いを、同じ当番の電話に出します。装置の会社の入口は、当番が確かめて開けます。', '別々の当番を置く人数はいません。酸素の異常は、故障でも攻撃でも、最初にすることが同じです。', [own('当番を1つにまとめる判断は、この架空の会社の人数から決めました。'), S('MA-4 Nonlocal Maintenance', '遠くからの保守を承認し、見張り、終わったら切るよう求めています。', '承認する人を、当番にしました。')], '当番が1人だと、病気の日に止まります。2人目の名前を決め、月に1回は交代します。', [['見張りを、外の会社に任せる', '夜の人手が補えます。海の装置を知らない人には、止めてよいか決められません。攻撃の知らせだけを頼む形なら選べます。']]),
      'ce-base': I(7, '共通の部品は、2つだけ持つ', '復旧の順番は、酸素・温度・注文', '盗まれにくい認証と、消せない写しだけを、自社で持ちます。戻す順番は、酸素の装置の設定、温度の記録、注文です。', '小さな会社が、全部の部品を持つことはできません。3つの仕組みのどれにも効く物を、2つ選びました。', [S('IA-2(1) Multi-factor Authentication to Privileged Accounts', '特権のアカウントに、多要素認証を求めています。', '5人全員が、何かの管理者です。全員に当てました。'), B('sp800-34', '3.2.1（PDF 31ページ）', '復旧の目標を、業務への影響から決める考え方を示しています。', 'info', '数時間で困る酸素を、最初にしました。')], '人の入れ替わりで、だれも設定を知らなくなります。装置の設定の写しを、紙でも1枚残します。', [['共通の構成図の部品を、全部そろえる', '大きな会社の姿です。5人では、置いただけの部品になります。人が増えたら、順に足します。']])
    },
    body: [{ h: 'この例で、選ばなかった物' }, { p: '高機密の区画、作り込んだ見張りの仕組み、予備の加工場は入れていません。どれも役に立ちますが、守る理由が、この会社では{{ce-sea|酸素の装置}}より弱いと考えたからです。選ばなかった理由を書いておくと、会社が大きくなったときに、足す順番が分かります。' }]
  });
})();
