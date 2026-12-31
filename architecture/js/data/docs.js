/* docs.js — 出典の台帳（共通）。各担当は、自分のデータファイルの先頭で ARCH.docs({...}) を呼んで足す。
   url：文書の案内のページ。pdf：本文の PDF（根拠の at に「PDF 23ページ」と書けば、その頁へ直接つながる）。
   ctl：at の先頭の管理策の番号から、公式の一覧の個別の項目へつなぐ。direct：url そのものが記載箇所。
   note：次の版の草案など、版について読み手に知らせること。force：文書の全体で要求の強さが同じときの既定。
   state：final 確定、draft 草案、living 更新が続くもの。scope：だれに向けた文書か。checked：本文を開いて確かめた日。 */
(() => {
  const nist = '米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。';
  const sp = (n, name, ver, page) => ({ name: `NIST SP ${n} ${name}`, ver, url: page, state: 'final', scope: nist, checked: '2026-12-31' });
  const nv = 'https://nvlpubs.nist.gov/nistpubs/', pub = 'https://csrc.nist.gov/pubs/';
  ARCH.docs({
    'scim-core': { name: 'RFC 7643 SCIM Core Schema', ver: 'IETF、2015年9月', url: 'https://www.rfc-editor.org/rfc/rfc7643.html', direct: true, state: 'final', scope: 'この方式で ID を配る製品とサービスに向けた技術仕様です。', checked: '2026-12-31' },
    'caep': { name: 'CAEP 1.0', ver: 'OpenID Foundation、2025年8月（最終の仕様）', url: 'https://openid.net/specs/openid-caep-1_0-final.html', direct: true, state: 'final', scope: 'この方式で変化を知らせ合う製品とサービスに向けた技術仕様です。', checked: '2026-12-31' },
    'epss': { name: 'EPSS（悪用される確率の推定）', ver: 'FIRST、毎日更新（2026年12月31日に確認）', url: 'https://www.first.org/epss/', direct: true, state: 'living', scope: 'だれでも使える公開のデータです。', checked: '2026-12-31' },
    'kev': { name: '悪用が確かめられた脆弱性の一覧（KEV）', ver: '米国 CISA、随時更新（2026年12月31日に確認）', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', direct: true, state: 'living', scope: 'だれでも使える公開の一覧です。', checked: '2026-12-31' },
    'sp800-207': { ...sp('800-207', 'Zero Trust Architecture', '2020年8月（現行版）', pub + 'sp/800/207/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-207.pdf' },
    'sp800-53': { ...sp('800-53 Rev. 5', 'の管理策', 'Release 5.2.0（2025年8月）', pub + 'sp/800/53/r5/upd1/final'), ctl: true, force: 'must', scope: '米国の連邦機関に向けた管理策の一覧です。対象のシステムに選んだ管理策だけが、要求になります。ほかの組織は任意で使えます。' },
    'sp800-82': { ...sp('800-82 Rev. 3', 'Guide to Operational Technology (OT) Security', '2023年9月（現行版）', pub + 'sp/800/82/r3/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-82r3.pdf', note: '次の版（Rev. 4）の草案が2026年9月に出ています。本教材は確定版を使います。' },
    'sp800-92': { ...sp('800-92', 'Guide to Computer Security Log Management', '2006年9月（現行版）', pub + 'sp/800/92/final'), pdf: nv + 'Legacy/SP/nistspecialpublication800-92.pdf', note: '次の版（Rev. 1）は2023年10月の草案のままです。本教材は確定版を使います。' },
    'sp800-61': { ...sp('800-61 Rev. 3', 'Incident Response Recommendations', '2025年4月（現行版）', pub + 'sp/800/61/r3/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-61r3.pdf' },
    'sp800-57': { ...sp('800-57 Part 1 Rev. 5', 'Recommendation for Key Management', '2020年5月', pub + 'sp/800/57/pt1/r5/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-57pt1r5.pdf', note: '次の版（Rev. 6）の草案が2025年12月に出ています。本教材は確定版を使います。' },
    'sp800-34': { ...sp('800-34 Rev. 1', 'Contingency Planning Guide', '2010年5月', pub + 'sp/800/34/r1/upd1/final'), pdf: nv + 'Legacy/SP/nistspecialpublication800-34r1.pdf' },
    'sp800-40': { ...sp('800-40 Rev. 4', 'Guide to Enterprise Patch Management Planning', '2022年4月', pub + 'sp/800/40/r4/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-40r4.pdf' },
    'sp800-218': { ...sp('800-218', 'Secure Software Development Framework 1.1', '2022年2月', pub + 'sp/800/218/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-218.pdf', note: '次の版（Rev. 1）の草案が2025年12月に出ています。本教材は確定版を使います。' },
    'sp800-150': { ...sp('800-150', 'Guide to Cyber Threat Information Sharing', '2016年10月', pub + 'sp/800/150/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-150.pdf' },
    'sp800-215': { ...sp('800-215', 'Guide to a Secure Enterprise Network Landscape', '2022年11月', pub + 'sp/800/215/final'), pdf: nv + 'SpecialPublications/NIST.SP.800-215.pdf' },
    'csf2': { name: 'NIST Cybersecurity Framework 2.0（CSWP 29）', ver: '2024年2月', url: pub + 'cswp/29/the-nist-cybersecurity-framework-csf-20/final', pdf: nv + 'CSWP/NIST.CSWP.29.pdf', state: 'final', scope: 'どの国・規模・業種の組織でも、任意で使える枠組みです。望ましい結果を示すもので、方法は決めていません。', checked: '2026-12-31' },
    'sp800-63b': { ...sp('800-63B-4', 'Authentication and Authenticator Management', '2025年7月', 'https://pages.nist.gov/800-63-4/sp800-63b.html'), scope: '米国の連邦機関が運用する、オンラインの認証に向けた要求です。ほかの組織は任意で使えます。' },
    'oidc': { name: 'OpenID Connect Core 1.0', ver: 'OpenID Foundation（正誤表2を反映した版）', url: 'https://openid.net/specs/openid-connect-core-1_0.html', direct: true, state: 'final', scope: 'この方式で認証をつなぐ製品とサービスに向けた技術仕様です。', checked: '2026-12-31' },
    'saml': { name: 'SAML v2.0', ver: 'OASIS 標準、2005年3月', url: 'https://www.oasis-open.org/standard/saml/', pdf: 'https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf', state: 'final', scope: 'この方式で認証の結果を渡す製品とサービスに向けた技術仕様です。', checked: '2026-12-31' },
    'scim': { name: 'RFC 7644 SCIM Protocol', ver: 'IETF、2015年9月（RFC 9865・9967 が更新）', url: 'https://www.rfc-editor.org/rfc/rfc7644.html', direct: true, state: 'final', scope: 'この方式で ID を配る製品とサービスに向けた技術仕様です。', checked: '2026-12-31' }
  });

  /* 図の線に書いた通信の決まり。名前・仕様・版・状態。確認日は 2026-12-31 */
  const rfc = (n, name, ver, note) => ({ name, spec: `RFC ${n}`, ver, url: `https://www.rfc-editor.org/info/rfc${n}/`, note });
  ARCH.addProtos({
    'HTTPS': rfc(9110, 'HTTP を TLS で守った通信', 'HTTP の意味は RFC 9110（2022年6月、インターネット標準）。守りは TLS 1.3'),
    'TLS': rfc(9846, 'TLS 1.3', '2026年7月、提案標準', 'RFC 8446 を置き換えた版です。古い資料は RFC 8446 を引いています。'),
    '相互 TLS': rfc(9846, 'TLS で、両側が証明書を示す使い方', 'TLS 1.3 は RFC 9846（2026年7月）'),
    'OIDC': { name: 'OpenID Connect Core 1.0', spec: 'OpenID Foundation', ver: '確定した仕様', url: 'https://openid.net/specs/openid-connect-core-1_0.html' },
    'SAML': { name: 'SAML 2.0', spec: 'OASIS', ver: '2005年3月、OASIS 標準', url: 'https://www.oasis-open.org/standard/saml/' },
    'OAuth': rfc(6749, 'OAuth 2.0', '2012年10月、提案標準', '安全に使う条件は RFC 9700（2025年1月、BCP 240）が更新しています。OAuth は認可の仕組みで、認証の仕組みではありません。'),
    'SCIM': rfc(7644, 'SCIM 2.0', '2015年9月、提案標準', 'RFC 9865 と RFC 9967 が一部を更新しています。'),
    'Kerberos': rfc(4120, 'Kerberos V5', '2005年7月、提案標準', '多くの RFC が更新しています。古い暗号の方式は使いません。'),
    'LDAP': rfc(4511, 'LDAP', '2006年6月、提案標準', '図の線は、TLS で守る使い方だけを想定しています。'),
    'RADIUS': rfc(2865, 'RADIUS', '2000年6月、ドラフト標準', '通信の守りが弱いため、TLS で包む方式（RFC 6614、実験的）などと組み合わせます。'),
    '802.1X': { name: 'IEEE 802.1X（接続口ごとの認証）', spec: 'IEEE 802.1', ver: 'IEEE Std 802.1X-2020（2026年に正誤の版1）', url: 'https://standards.ieee.org/ieee/802.1X/7345/' },
    'syslog': rfc(5424, 'syslog', '2009年3月、提案標準', 'TLS で送る方式は RFC 5425 です。使う暗号は RFC 9662（2024年10月）が更新しました。'),
    'IPFIX': rfc(7011, 'IPFIX（通信の流れの記録）', '2013年9月、インターネット標準'),
    'OTLP': { name: 'OTLP（計測の値と記録の送信）', spec: 'OpenTelemetry', ver: '1.12.0（記録・計測・追跡の信号は安定版）', url: 'https://opentelemetry.io/docs/specs/otlp/' },
    'TAXII': { name: 'TAXII 2.1（脅威情報の受け渡し）', spec: 'OASIS', ver: '2021年6月、OASIS 標準', url: 'https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html' },
    'CAEP': { name: 'CAEP 1.0（認証した後の変化の通知）', spec: 'OpenID Foundation', ver: '2025年8月、最終の仕様', url: 'https://openid.net/specs/openid-caep-1_0-final.html' },
    'SSH': rfc(4253, 'SSH', '2006年1月、提案標準', '使う暗号は、後の RFC（9142 など）が更新しています。ファイルの転送（SFTP）も SSH の上で動きます。'),
    'RDP': { name: 'リモートデスクトップの通信', spec: 'Microsoft の公開仕様 MS-RDPBCGR', ver: '公開の仕様', url: 'https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdpbcgr/5073f4ed-1e93-45e1-b039-6e30c385867c' },
    'IPsec': rfc(4301, 'IPsec', '2005年12月、提案標準'),
    'SMTP': rfc(3207, 'メールの送信を TLS で守る拡張', '2002年2月、提案標準', '送り主のなりすましの対策は DMARC（RFC 9989、2026年5月）です。以前の RFC 7489 は廃止されました。'),
    '通信の写し': { name: '網の機器が、流れる通信を写して渡す' },
    '電話': { name: '声での連絡' },
    'OPC UA': { name: 'OPC UA（産業用の機器の通信）', spec: 'OPC Foundation', ver: '第2部がセキュリティのモデル', url: 'https://reference.opcfoundation.org/specs/OPC-10000-2' }
  });
})();
