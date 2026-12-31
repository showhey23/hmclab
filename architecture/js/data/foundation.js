/* foundation.js — 共通の構成。見本は A-01（全体構成図）。残りの図面はこの下に足す。 */
ARCH.sheet({
  id: 'overall', page: 'foundation', chapter: 'whole', no: 'A-01',
  title: '利用者は端末ごとに決めた入口を通り、管理と記録は区画の全体に効かせる',
  short: '全体構成図',
  lead: '{{z-user|利用者}}は左から入り、{{idp|認証}}と{{z-entry|入口}}を通って、右の{{z-res|リソース}}に届きます。下の段の{{z-mgmt|管理と記録}}は、1台ずつではなく区画の全体を見ます。図の部品を選ぶと、その設計の理由が出ます。',

  overview: {
    title: '入口を決め、全体を見る',
    decide: '人の通り道は、端末の種類ごとに決めた入口へ絞ります。管理と記録の通り道は人の通り道と分け、区画の全体に効かせます。',
    why: [
      'どこからでも直接つながる構成では、守る場所が資産の数だけ増えます。入口を絞れば、許すかどうかを決める場所と、記録を取る場所が決まります。',
      '一方で、入口だけを守ると、中に入られた後が見えません。そこで、記録・点検・バックアップは区画の全体を対象にしました。入口で止める仕組みと、入られた後に気づく仕組みを、別の経路に置く考え方です。'
    ],
    basis: [
      { doc: 'sp800-207', at: '3章（PDF 18〜19ページ）', gist: 'アクセスを許すかを決める部分（PE・PA）と、接続を有効にし、監視し、終わらせる部分（PEP）を分けて定義しています。', force: 'info', read: '「決める所」と「通す所」を別の箱にした土台です。箱の数は、原文にはありません。' },
      { doc: 'sp800-207', at: '3.4.1 の4項（PDF 30ページ）', gist: '企業のリソースには、PEP を通らずに届かないようにすべきだとしています。', q: 'Enterprise resources should not be reachable without accessing a PEP.', force: 'should', read: '入口を通らない道を作らない、というこの図でいちばん大事な決まりにしました。' },
      { own: '入口を端末の種類で4つに分けること、管理と記録を下の段にまとめて区画の枠につなぐことは、本教材の設計です。' }
    ],
    read: 'SP 800-207 は、判定と強制の役割を定めていますが、製品や配置は決めていません。図は、その役割を実際のシステムに割り当てた一例です。',
    alts: [
      { opt: '社内ネットワークに入れば、どこへでも届く', why: '1台の侵害が全体に広がります。場所を信頼の根拠にしない、という前提とも合いません。' },
      { opt: 'すべての利用者を1つの入口に集める', why: '設計は単純ですが、管理できない端末に合わせて緩めるか、管理できる端末に不便を強いるかの、どちらかになります。' }
    ],
    risk: '認証と入口に機能が集まるので、そこが止まると業務も止まります。止めてはいけない環境は、[事業の特性](industries.html#axis-avail)で別の設計にします。'
  },

  figure: {
    w: 860, h: 724,
    zones: [
      { id: 'z-user', x: 8, y: 8, w: 140, h: 506, t: '利用者', ic: 'people', item: 'z-user' },
      { id: 'z-entry', x: 188, y: 8, w: 296, h: 506, t: '認証と入口（中央）', ic: 'shield_keyhole', tone: 'central', item: 'z-entry' },
      { id: 'z-res', x: 524, y: 8, w: 328, h: 506, t: 'リソース', ic: 'apps', item: 'z-res' },
      { id: 'z-env', x: 690, y: 14, w: 154, h: 494, t: '特性のある環境', ic: 'vault', tone: 'inner', item: 'z-env' },
      { id: 'z-mgmt', x: 402, y: 566, w: 450, h: 150, tx: 640, t: '管理と記録（中央）', ic: 'settings', tone: 'central', item: 'z-mgmt' }
    ],
    nodes: [
      { id: 'u-managed', x: 16, y: 46, w: 124, h: 82, t: '中央管理の端末', ic: 'laptop_shield', p: 'u-managed', tags: ['UEM', 'EDR'], item: 'u-managed' },
      { id: 'u-dept', x: 16, y: 140, w: 124, h: 82, t: '業務部門の端末', ic: 'laptop', p: 'u-dept', s: '届く先を絞る', tags: ['EDR'], item: 'u-dept' },
      { id: 'u-vendor', x: 16, y: 234, w: 124, h: 82, t: '委託先の端末', ic: 'people_team', p: 'u-vendor', s: '画面転送と\n特権の中継だけ', item: 'u-vendor' },
      { id: 'u-admin', x: 16, y: 328, w: 124, h: 82, t: '管理用の端末', ic: 'person_wrench', p: 'u-admin', s: '管理者だけが使う', item: 'u-admin' },
      { id: 'u-customer', x: 16, y: 422, w: 124, h: 82, t: '顧客', ic: 'person_heart', p: ['cust', 'u-customer', 'p-app'], s: '端末は確かめない', item: 'u-customer' },
      { id: 'idp', x: 196, y: 46, w: 108, h: 364, t: '認証基盤', ic: 'person_key', p: 'idp', s: '本人と端末の状態を確かめる', tags: ['IdP'], tone: 'central', item: 'idp' },
      { id: 'ciam', x: 196, y: 422, w: 108, h: 82, t: '顧客の認証', ic: 'person_passkey', p: 'ciam', tags: ['CIAM'], tone: 'central', item: 'ciam' },
      { id: 'sase', x: 352, y: 46, w: 124, h: 82, t: 'アプリごとの入口', ic: 'globe_shield', p: 'sase', tags: ['ZTNA', 'SWG'], tone: 'central', item: 'sase' },
      { id: 'vdi', x: 352, y: 140, w: 124, h: 82, t: '画面転送の入口', ic: 'desktop', p: 'vdi', tags: ['VDI'], tone: 'central', item: 'vdi' },
      { id: 'pam', x: 352, y: 234, w: 124, h: 176, t: '特権の中継', ic: 'key_multiple', p: 'pam', s: '管理の操作を中継し、録画する', tags: ['PAM'], tone: 'central', item: 'pam' },
      { id: 'pub', x: 352, y: 422, w: 124, h: 82, t: '公開の入口', ic: 'globe', p: 'pub', tags: ['CDN', 'WAF'], tone: 'central', item: 'pub' },
      { id: 'saas', x: 532, y: 46, w: 120, h: 82, t: 'SaaS', ic: 'apps', p: 'saas', s: '業務のアプリ', item: 'saas' },
      { id: 'onprem', x: 532, y: 140, w: 120, h: 176, t: '各社の\nオンプレ', ic: 'server', p: 'onprem', s: '業務アプリ、DB、\nファイル', item: 'onprem' },
      { id: 'cloud', x: 532, y: 328, w: 120, h: 176, t: 'クラウドの\n組織', ic: 'cloud', p: 'cloud', s: '各社のアカウントを束ねる', item: 'cloud' },
      { id: 'e-high', x: 698, y: 46, w: 138, h: 82, t: '高機密の区画', ic: 'vault', p: 'e-high', s: '画面転送で入り、\nログは一方向', tone: 'add', item: 'e-high' },
      { id: 'e-space', x: 698, y: 140, w: 138, h: 82, t: '宇宙機の管制', ic: 'rocket', p: 'e-space', s: '指令を認証し、\n機上で確かめる', tone: 'add', item: 'e-space' },
      { id: 'e-ot', x: 698, y: 234, w: 138, h: 82, t: 'OT（工場など）', ic: 'building_factory', p: 'e-ot', s: '中継サーバで入り、\n記録は一方向', tone: 'add', item: 'e-ot' },
      { id: 'e-fin', x: 698, y: 328, w: 138, h: 82, t: '金融の外接の区画', ic: 'building_bank', p: 'e-fin', s: '署名は HSM、\n送信は別の人が承認', tone: 'add', item: 'e-fin' },
      { id: 'e-core', x: 698, y: 422, w: 138, h: 82, t: '基幹系', ic: 'server_multiple', p: 'e-core', s: '基盤が切れても\n現地で認証', tone: 'add', item: 'e-core' },
      { id: 'mgmt-id', x: 410, y: 604, w: 140, h: 104, t: 'ID とポリシー', ic: 'person_board', p: ['iga', 'policy'], tags: ['IGA', 'PAP'], tone: 'central', item: 'mgmt-id' },
      { id: 'mgmt-asset', x: 558, y: 604, w: 140, h: 104, t: '資産・脆弱性・端末', ic: 'clipboard_task', p: ['asset', 's-end', 's-weak'], tags: ['CAASM', 'UEM', 'EDR'], tone: 'central', item: 'mgmt-asset' },
      { id: 'mgmt-soc', x: 706, y: 604, w: 138, h: 104, t: 'SOC', ic: 'headset', p: ['relay', 'siem', 'soar', 'tip', 'r-soc'], tags: ['SIEM', 'SOAR', 'TIP'], tone: 'central', item: 'mgmt-soc' }
    ],
    edges: [
      { from: 'u-managed', to: 'idp', kind: 'auth', lab: 'OIDC', if: 'login' },
      { from: 'u-dept', to: 'idp', kind: 'auth', lab: 'OIDC', if: 'login' },
      { from: 'u-vendor', to: 'idp', kind: 'auth', lab: 'SAML', if: 'fed' },
      { from: 'u-admin', to: 'idp', kind: 'auth', lab: 'OIDC', if: 'login' },
      { from: 'u-customer', to: 'ciam', kind: 'auth', lab: 'OIDC', if: 'cust' },
      { from: 'idp', to: 'sase', lab: 'SAML', if: 'result' },
      { from: 'idp', to: 'vdi', lab: 'SAML', if: 'result' },
      { from: 'idp', to: 'pam', lab: 'SAML', if: 'result' },
      { from: 'ciam', to: 'pub', lab: 'OIDC', if: 'custok' },
      { from: 'sase', to: 'saas', lab: 'HTTPS', if: 'app' },
      { from: 'sase', to: 'onprem', fp: .84, tp: .1, mid: 504, if: 'app' },
      { from: 'vdi', to: 'onprem', lab: 'HTTPS', if: 'screen' },
      { from: 'pam', to: 'onprem', lab: 'SSH', if: 'admin' },
      { from: 'pam', to: 'cloud', lab: 'HTTPS', if: 'console' },
      { from: 'pub', to: 'cloud', lab: 'HTTPS', if: 'public' },
      { from: 'onprem', to: 'e-high', fp: .08, tp: .5, mid: 676, if: 'high' },
      { from: 'onprem', to: 'e-space', if: 'space' },
      { from: 'onprem', to: 'e-ot', if: 'ot' },
      { from: 'onprem', to: 'e-fin', fp: .92, tp: .5, mid: 676, if: 'fin' },
      { from: 'mgmt-id', to: 'z-entry', fs: 't', ts: 'b', fp: .3, kind: 'mgmt', if: 'rule', item: 'lines' },
      { from: 'mgmt-id', to: 'z-res', fs: 't', ts: 'b', fp: .92, kind: 'mgmt', lab: 'SCIM', if: 'prov', on: true, lt: .72, item: 'lines' },
      { from: 'mgmt-asset', to: 'z-res', fs: 't', ts: 'b', fp: .5, kind: 'mgmt', arrow: 'both', lab: 'HTTPS', if: 'inspect', on: true, lt: .72, item: 'lines' },
      { from: 'z-res', to: 'mgmt-soc', fs: 'b', ts: 't', fp: .765, kind: 'mgmt', lab: 'syslog', if: 'logs', on: true, lt: .28, item: 'lines' },
      { from: 'z-user', to: 'z-mgmt', fs: 'b', ts: 'l', fp: .5, tp: .6, kind: 'mgmt', lab: 'HTTPS（中央管理と業務部門の端末）', if: 'endpoint', seg: 1, item: 'lines', mark: true }
    ],
    ifs: {
      login: { p: 'OIDC', d: '本人の確認の要求と、端末の証明書', a: '多要素認証。端末の状態も確かめる', f: 'ログインのたび', w: '社員のアプリは OIDC に対応したものが選びやすく、画面と API の両方に使えます。' },
      fed: { p: 'SAML', d: '委託先の基盤が出した、認証の結果', a: '前もって交換した証明書で、署名を確かめる', f: 'ログインのたび', w: '相手の基盤が持っている方式に合わせます。相手が OIDC に対応していれば、そちらでも構いません。' },
      cust: { p: 'OIDC', d: 'ログインの要求', a: 'パスキーか追加の確認。試行の回数を絞る', f: 'ログインのたび', w: '顧客向けの画面とアプリの両方で、同じ仕組みを使えます。' },
      result: { p: 'SAML', d: '認証の結果と、端末の状態', a: '基盤の署名。期限を短くする', f: 'ログインと、条件が変わったとき', dt: 'id', dir: '結果は、利用者のブラウザを通って届く', w: '入口の製品が広く受ける方式です。入口の側で、本人をもう一度確かめずに済みます。' },
      custok: { p: 'OIDC', d: '顧客の確認の結果', a: '基盤の署名。期限を短くする', f: 'ログインと、更新のとき', dt: 'id', w: '公開のアプリが、社員の基盤に触れずに本人を確かめられます。' },
      app: { p: 'HTTPS', d: '業務の画面とデータ', a: 'TLS。入口を通った通信だけを受ける', f: '常時', w: '業務のアプリの多くが受ける方式です。', dir: '「各社のオンプレ」への道は、各社の側から張る' },
      screen: { p: 'HTTPS', d: '画面と、操作の入力だけ', a: 'TLS。貼り付けと印刷を止める', f: '作業の間', w: 'データそのものは端末に渡しません。仮想の端末から先は、中央の決まりで動きます。' },
      admin: { p: 'SSH', d: '管理の命令と、その結果', a: '資格情報は中継が差し込む。録画する', f: '作業の間', w: 'サーバの管理で標準の方式です。Windows のサーバには、画面の転送（RDP）を同じ中継に通します。', dt: 'ctl' },
      console: { p: 'HTTPS', d: 'クラウドの管理の操作', a: '期限つきの役割。操作を記録する', f: '作業の間', w: 'クラウドの管理は、画面も命令も HTTPS です。', dt: 'ctl' },
      public: { p: 'HTTPS', d: '顧客の要求と、応答', a: 'TLS。前の層からの通信だけを受ける', f: '常時', w: '前の層を飛ばして、元のサーバへ直接届く道を閉じるためです。' },
      high: { p: 'HTTPS', d: '画面と、操作の入力だけ', a: 'TLS。区画の中で、もう一度認証する', f: '作業の間', w: '中身を外へ出さないため、画面だけを通します。記録は、別の一方向の道で出ます。' },
      space: { p: 'HTTPS', d: '運用の計画と、機体の状態', a: 'TLS と、管制の側の認証', f: '交信の前と後', w: '指令そのものは通しません。指令は、管制の区画の中で二人が認めて作ります。' },
      ot: { p: 'HTTPS', d: '生産の計画と、保守の作業の申請', a: 'TLS。間の区画で一度止め、個人を認証する', f: '作業のたび', w: '設備の通信を IT に出さないためです。設備の側の方式は、間の区画の中に閉じます。' },
      fin: { p: '相互 TLS', d: '送りたい電文と、承認の依頼', a: '両側の証明書。電文は区画の中で署名する', f: '取引のたび', w: '業務のシステムになりすました依頼を、つなぐ段階で拒むためです。' },
      rule: { p: 'HTTPS', d: 'アクセスのルールと、例外', a: 'TLS と証明書。変えた記録を残す', f: 'ルールを変えたとき', dt: 'ctl', w: 'ルールは1か所で書き、判定する場所へ配ります。' },
      prov: { p: 'SCIM', d: 'アカウントの作成・変更・停止', a: 'TLS と、配る側だけの許可', f: '人事の変化のたび', dt: 'id', w: 'アプリごとに作り込まずに、止めるところまで同じ方法で届けるためです。' },
      inspect: { p: 'HTTPS', d: '設定の点検と、脆弱性の走査の答え', a: 'TLS。点検用の読み取りの権限', f: '毎日から週1回', dt: 'info', w: 'クラウドと SaaS は API で、サーバはエージェントで見ます。どちらも HTTPS に乗ります。' },
      logs: { p: 'syslog', d: '操作と通信の記録', a: 'TLS で送る。書き込みだけの権限', f: '常時', dt: 'log', w: 'サーバと網の機器が広く出せる方式です。クラウドと SaaS の記録は、HTTPS の API で取ります。' },
      endpoint: { p: 'HTTPS', d: '端末の状態と検知の記録。戻りは設定と指示', a: 'TLS と、端末ごとの証明書', f: '常時', dt: 'log', w: '社外にいる端末からも届くように、端末の側から張ります。' }
    },
    legend: { auth: '認証', data: '入口を通る業務の通信', mgmt: '管理と記録', add: '特性のある環境の区画' },
    note: '端末は、認証を受けた後に入口へ接続します。図では順番を見せるため、認証基盤から入口へ続く線で描きました。矢印は接続を張る向き、区画の枠につないだ線は、その区画の全体に効くことを表します。箱の名前は、[全体の論理構成図](index.html)の枠や部品と同じです。基幹系には共通の業務アプリと同じ入口から入るので、線を省いています。「中央」は、本社のセキュリティ部門のように、全体の基盤を持つ組織です。'
  },

  items: {
    'z-user': {
      n: 1, title: '端末を、管理できる度合いで分ける', sum: '管理の度合いで、届く先を変える',
      decide: '社員や委託先の端末を「中央で管理する端末」「業務部門の端末」「委託先の端末」に分け、管理者の作業用と顧客を加えた5種類で、届く先を変えます。',
      why: ['本人の確認が正しくても、端末が乗っ取られていれば、攻撃者は本人として操作できます。だから、人だけでなく端末も判断の材料にします。', 'ただし、すべての端末を同じ水準で管理するのは現実的ではありません。委託先の端末には、こちらの管理ソフトを入れられないことが多いからです。管理できない端末を閉め出す代わりに、届く先を狭くしました。'],
      basis: [
        { doc: 'sp800-207', at: '2.1節 原則5（PDF 16ページ）', gist: '組織が管理していない資産は、すべての接続を断ることも含めて、別の扱いにしてよいとします。私有の端末などは、一部の資源にだけ届く形も示しています。', q: 'not managed by the enterprise may be treated differently', force: 'may', read: '扱いを変えてよいと書かれているだけで、分け方は示されていません。3つに分けたのは本教材です。' },
        { doc: 'sp800-207', at: '2.2節 3項（PDF 17ページ）', gist: '利用者の資格情報だけでは、端末の認証には足りないとしています。', force: 'info', read: '人だけでなく、端末も確かめる理由にしました。' },
        { own: '3つの分け方とその名前は本教材の設計です。SP 800-207 は、持ち主と管理の有無で扱いを変える考え方を示しています。' }
      ],
      alts: [{ opt: '全員に同じ会社支給の端末を配る', why: '最も管理しやすい形です。ただ、委託先や現場の専用端末まで含めると費用と調整が大きく、例外が残ります。例外の扱いを先に決めておくほうが、抜けが見えます。' }],
      risk: '分類は時間とともにずれます。委託の終了や端末の更改のたびに、種類を見直す手順が要ります。'
    },
    'u-managed': {
      n: 2, title: '中央管理の端末は、状態を示して直接入る', sum: '多くの社員が使う、いちばん速い道',
      decide: '端末の管理ソフト（UEM）と検知のソフト（EDR）を入れ、設定と状態を満たした端末だけを、アプリごとの入口に通します。',
      why: ['端末の状態が続けて分かるので、画面転送を挟まなくても、危険な端末をその場で外せます。大半の社員がこの道を使うため、便利さを優先できる条件を先に整えました。'],
      basis: [
        { doc: 'sp800-207', at: '3.2.1節（PDF 23ページ）', gist: '端末のエージェントと入口を組み合わせる型は、端末の管理がしっかりした組織に最も向くとします。', q: 'enterprises that have a robust device management program in place', force: 'info', read: '端末の管理が整っていることが条件の型なので、中央管理の端末にだけ当てました。' },
        { own: 'UEM と EDR の両方を条件にし、その結果を認証基盤に渡す組み立ては、本教材の設計です。' }
      ],
      alts: [{ opt: '社内のネットワークにいれば無条件で通す', why: '端末の状態を見ないため、社内で感染した端末も通してしまいます。' }],
      risk: '管理ソフトそのものが侵害されると、全端末に影響します。管理者の権限を分け、一斉の操作に承認を入れます。'
    },
    'u-dept': {
      title: '業務部門の端末は、検知だけを共通にする',
      decide: '部門が自分で管理する端末には EDR を求め、届く先を部門のアプリか画面転送に限ります。',
      why: ['開発用や現場用の端末は、中央の設定をそのまま当てると業務が止まることがあります。設定は部門に任せ、侵害に気づく部分だけをそろえました。設定をそろえられない分は、届く先を狭めて補います。'],
      basis: [
        { doc: 'sp800-207', at: '2.1節 原則5（PDF 16ページ）', gist: '組織が管理していない資産には、最も安全な状態の端末と違う扱いをしてよいとしています。', force: 'may', read: '部門の端末を締め出さず、届く先を狭めて認める根拠にしました。' },
        { own: 'この種類を設けることと、EDR を条件にすることは、本教材の設計です。' }
      ],
      alts: [{ opt: '部門の端末も、全部を中央管理に移す', why: 'そろえば最も分かりやすい形です。ただ、測定や開発の道具が動かなくなる端末があり、移せるものから順に減らすほうが現実的です。' }],
      risk: '「部門の端末」が例外の受け皿になると、数が増え続けます。件数を定期的に数え、中央管理へ移せるものを移します。'
    },
    'u-vendor': {
      n: 3, title: '委託先の端末は、画面転送と特権の中継だけに届かせる', sum: 'データは端末に渡さない',
      decide: '委託先の人は、委託先の ID を連携して認証します。端末から届くのは、画面転送の入口と特権の中継だけです。',
      why: ['委託先の端末の状態は、こちらから確かめきれません。そこで、データを端末に渡さず、画面だけを見せる形にしました。', '人の退職や異動を最初に知るのは委託先です。こちらで ID を作ると消し忘れます。相手の ID を連携すれば、相手が止めたときに入れなくなります。'],
      basis: [
        { doc: 'sp800-207', at: '4.3節（PDF 34〜35ページ）', gist: '委託先や訪問者には、仕事に要る限られた資源への接続が必要だとし、エージェントもポータルも使えない組織外の資産は、社内の資源に届かないようにします。', force: 'info', read: '届く先を2つに絞る根拠です。2つの選び方は、原文にはありません。' },
        { doc: 'sp800-207', at: '4.4節（PDF 35ページ）', gist: '組織をまたぐ協業では、相手用の専用アカウントを作るより、ID 管理を連携するほうが関係を早く作れるとします。', force: 'info', read: '原文が挙げる利点は早さです。相手が止めれば入れなくなる点は、本教材が重く見たものです。' },
        { doc: 'sp800-207', at: '3.2.3節（PDF 25ページ）', gist: '入口のポータルを使う型は、端末にソフトを入れなくてよい一方、端末について分かることが限られると注意しています。', force: 'info', read: '画面転送という語は原文にありません。端末にソフトを入れない、この型に当たると読みました。' },
        { own: '届く先を画面転送と特権の中継の2つに限ったことは、本教材の設計です。' }
      ],
      read: 'SP 800-207 は画面転送（VDI）という言葉を使っていません。端末にソフトを入れない「ポータル」の型に当たると読みました。',
      alts: [{ opt: 'VPN で社内につなぎ、範囲を絞る', why: '通信の範囲は絞れますが、委託先の端末が社内のネットワークに直接つながり、データも持ち出せます。' }, { opt: '委託先にも端末を貸し出す', why: '長く続く業務なら有力です。短期の作業や多数の委託先では、配布と回収が追いつきません。' }],
      risk: '画面を撮影して持ち出すことは防げません。見せる情報そのものを絞ることと、操作の記録が要ります。'
    },
    'u-admin': {
      title: '管理者の作業は、専用の端末に分ける',
      decide: 'システムの管理は、メールや Web の閲覧に使わない専用の端末から行い、特権の中継を必ず通します。',
      why: ['管理者の普段の端末が感染すると、攻撃者は管理者の権限をそのまま使えます。攻撃が最も届きやすいメールと Web から、最も強い権限を離しました。'],
      basis: [{ own: '管理用の端末を分ける設計は、本教材の判断です。端末の管理の度合いで届く先を変える考え方を、管理者に当てはめました。' }],
      alts: [{ opt: '普段の端末に、管理用の仮想環境を置く', why: '端末は1台で済みますが、元の OS が侵害されると、その上の操作を見られるおそれが残ります。' }],
      risk: '不便だと、管理者は近道を作ります。急ぎの作業でも使える台数と、接続の速さを用意します。'
    },
    'u-customer': {
      n: 4, title: '顧客は、公開した部分だけに届かせる', sum: '端末を信頼せず、サービスの側で見る',
      decide: '顧客の端末の状態は確かめない前提で、公開の入口の先にあるアプリだけに届かせます。',
      why: ['顧客に管理ソフトを入れてもらうことはできません。端末を信頼できない分、サービスの側で本人を確かめ、不自然な動きを見つける設計にしました。'],
      basis: [
        { doc: 'sp800-207', at: '4.5節（PDF 36ページ）', gist: '公開サービスでは、要求してくる端末はたいてい組織の持ち物ではなく、当てられる方針に限りがあるとします。登録した利用者には、多要素認証を選択肢または条件として設けられます。', force: 'may', read: '顧客には端末の条件を求めず、多要素認証とサービスの側の検知で補う形にしました。' },
        { own: '顧客の認証を社員と分け、公開の入口を CDN と WAF で作ることは、本教材の設計です。' }
      ],
      alts: [{ opt: '顧客の端末にも、守るためのソフトを求める', why: '業務用の取引先のように、数が限られる相手なら選べます。だれでも使うサービスでは、入れてもらえないまま離れてしまいます。' }],
      risk: 'ほかのサービスから漏れたパスワードを使う攻撃は、入口だけでは見分けにくいです。試行の回数と、ログインした後の動きを合わせて見ます。'
    },
    'z-entry': {
      n: 5, title: '入口を通らなければ、リソースに届かない', sum: '判定する所と、強制する所を分ける',
      decide: 'どの利用者も、認証を受けてから4つの入口のどれかを通ります。リソースは、入口以外からの接続を受けません。',
      why: ['入口が1つでも抜けると、攻撃者はそこを使います。だから「強い入口を作る」より「入口以外を閉じる」ことを先に決めました。', '入口を4つに分けたのは、守りたいことが違うからです。社員には速さ、委託先には持ち出しの防止、管理者には記録、公開サービスには攻撃の遮断が要ります。'],
      basis: [
        { doc: 'sp800-207', at: '3.4.1 の4項（PDF 30ページ）', gist: 'リソースは、インターネットからの任意の接続を受けず、認証と認可が済んだ接続だけを受けるとします。DNS のように見えていなければならないものは例外です。', q: 'Resources may not even be discoverable without accessing a PEP.', force: 'should', read: '「入口以外を閉じる」を、設計の最初の決まりにした根拠です。' },
        { doc: 'sp800-53', at: 'SC-7 Boundary Protection', gist: '外部とは、管理された接点だけを通してつなぐよう求めています。', read: '管理された接点を、4つの入口として具体にしました。数は原文にありません。' },
        { doc: 'sp800-53', at: 'AC-17(3) Managed Access Control Points', gist: '離れた場所からのアクセスを、承認して管理している接点に通すよう求めています。', read: '社外から入る人にも、4つの入口のどれかを必ず通らせます。' },
        { own: '入口を4つに分ける数と名前は本教材の設計です。' }
      ],
      alts: [{ opt: '入口を1つにまとめる', why: '管理は簡単になります。ただ、社員・委託先・管理者・公開で守りたいことが違い、どれかに合わせた設定がほかで緩みます。' }],
      risk: '古いアプリには、入口を通せないものが残ります。残ったものの一覧を作り、置き換えの期限を決めます。'
    },
    'idp': {
      n: 6, title: '認証基盤を1つにまとめる', sum: '弱い入口をなくし、止まる危険に備える',
      decide: '社員と委託先の認証を1つの基盤に集め、本人と端末の状態を確かめてから、入口へ結果を渡します。',
      why: ['認証が会社やアプリごとに分かれていると、最も弱い1つが全体の入口になります。退職者の停止も、分かれている数だけ漏れます。', '1つにまとめると、そこが止まったときの影響は大きくなります。それでも、弱い入口をなくす利益が上回ると判断し、止まる危険には別の手当てを置きました。'],
      basis: [
        { doc: 'sp800-207', at: '3章 ID management system（PDF 20ページ）', gist: '利用者のアカウントと ID の記録を作り、保管し、管理する仕組みを、判定に材料を渡すものとして挙げています。', force: 'info', read: '材料の元を1つにしました。1つにまとめることは、原文の求めではありません。' },
        { doc: 'sp800-207', at: '5.2節（PDF 37ページ）', gist: '判定や強制の部分への妨害は、事業の運営に悪い影響を与えうるとし、複数の場所に写しを置く対策を挙げます。それでも危険はなくならないとしています。', q: 'This mitigates the risk but does not eliminate it.', force: 'info', read: 'まとめる判断の裏にある、止まる危険の根拠です。写しを置いても危険が残る点を、残るリスクに書きました。' },
        { own: 'グループで1つにまとめる判断は、本教材の設計です。' }
      ],
      alts: [{ opt: '各社が自分の認証基盤を持ち、互いに信頼する', why: '1社の障害は広がりません。その代わり、信頼した相手の弱さがそのまま自社に入ります。買収した会社や、規制で分ける必要がある会社に限るのが現実的です。' }],
      risk: '基盤の障害と、基盤の管理者の乗っ取りです。拠点を分けて冗長にし、緊急用のアカウントを別に保管し、管理者の操作を別の担当が見ます。'
    },
    'ciam': {
      title: '顧客の認証は、社員の基盤と分ける',
      decide: '顧客の ID は、社員の ID とは別の基盤で扱います。',
      why: ['顧客の数は社員より桁違いに多く、だれでも登録でき、攻撃も受け続けます。同じ基盤に置くと、顧客側への大量の攻撃が、社員の業務まで止めかねません。扱う個人情報の種類も、消す時期も違います。'],
      basis: [{ own: '基盤を分ける判断は本教材の設計です。' }, { doc: 'sp800-207', at: '4.5節（PDF 36ページ）', gist: '顧客のような登録利用者に当てられる方針は、社員より限られるとしています。', force: 'info', read: '当てられる方針が違うので、基盤も分けました。基盤を分けることは、原文にはありません。' }],
      alts: [{ opt: '社員と同じ基盤で、置き場所だけを分ける', why: '利用者が少なく、契約した取引先だけなら費用を抑えられます。だれでも登録できるサービスでは、攻撃の影響を切り離せません。' }],
      risk: '2つの基盤で、認証の強さや更新の時期がずれやすくなります。'
    },
    'sase': {
      title: '社員の入口は、アプリごとに開く',
      decide: '中央管理の端末は、許可したアプリだけに届く入口（ZTNA）を通ります。Web の閲覧は、検査する出口（SWG）を通します。',
      why: ['VPN のようにネットワーク全体へ入れると、許可していないサーバまで探せてしまいます。アプリの単位で開けば、見える範囲が業務に要る分だけになります。'],
      basis: [{ doc: 'sp800-207', at: '3.2.1節（PDF 23ページ）', gist: '端末のエージェントと、資源の前の入口が、許可された要求ごとに通信路を作る型を示しています。', force: 'info', read: 'アプリごとに開く入口（ZTNA）は、この型に当たると読みました。' }, { own: 'ZTNA と SWG の組み合わせは、本教材の設計です。' }],
      alts: [{ opt: 'VPN を続ける', why: '特殊な通信を使うアプリには、まだ必要なことがあります。残す場合は、対象のアプリと利用者を絞ります。' }],
      risk: '入口のサービスが止まると、社外からの仕事が止まります。'
    },
    'vdi': {
      title: '管理できない端末には、画面だけを渡す',
      decide: '委託先と業務部門の端末は、画面転送を通して社内のアプリを使います。',
      why: ['端末の中を信頼できないなら、データを端末に置かないのが確実です。操作は中央の仮想の端末で行われるので、記録も更新も中央でそろえられます。'],
      basis: [{ doc: 'sp800-207', at: '3.2.3節（PDF 25ページ）', gist: 'ポータル型は、管理していない端末や組織間の協業に使いやすい一方、ポータル自体が見つけられ、攻撃や妨害の的になるとしています。', force: 'info', read: '便利さと引き換えに的になる点を踏まえ、この入口の前にも本人の確認を置きました。' }, { own: '画面転送を選ぶ判断は、本教材の設計です。' }],
      alts: [{ opt: '端末の中に、業務用の区切った領域を作る', why: '費用が安く、動作も軽い方法です。ただ、端末そのものが侵害されたときに守れる範囲が狭いため、機密を扱わない仕事に限ります。' }],
      risk: '費用と遅延です。図面の編集や音声の会議のような作業には、向かないことがあります。'
    },
    'pam': {
      n: 7, title: '強い権限の操作は、中継して録画する', sum: '使う時間だけ貸し、記録を残す',
      decide: 'サーバやクラウドの管理は、特権の中継（PAM）を必ず通します。資格情報は中継の側が預かり、利用者には見せません。',
      why: ['管理者の権限は、使われると止めようがありません。だれが、いつ、何をしたかを後から確かめられる形にし、必要な時間だけ貸します。', 'クラウドの管理も同じ場所に通しました。別の経路を残すと、急ぎのときにそちらが常用されるからです。'],
      basis: [
        { doc: 'sp800-53', at: 'AC-6(9) Log Use of Privileged Functions', gist: '特権の機能の実行を記録するよう求めています。', q: 'Log the execution of privileged functions.', read: '求めているのは記録です。録画まで行うのは本教材の判断です。' },
        { own: '1か所で中継すること、資格情報を隠すこと、録画することは、本教材の設計です。' }
      ],
      alts: [{ opt: '管理者ごとに強い権限のアカウントを渡す', why: '作業は速くなりますが、使っていない時間にも権限が残り、盗まれたときに気づきにくくなります。' }],
      risk: '中継が止まると復旧の作業もできません。封をした緊急用の経路を用意し、使ったら必ず通知が飛ぶようにします。'
    },
    'pub': {
      title: '公開サービスの前に、攻撃を受け止める層を置く',
      decide: '公開するアプリは、CDN と WAF の後ろに置き、元のサーバには直接届かないようにします。',
      why: ['公開サービスは、いつでも、だれからでも要求を受けます。大量の通信と、よくある攻撃の形を前で落とし、アプリは業務の判断に専念させます。'],
      basis: [{ doc: 'sp800-53', at: 'SC-7 Boundary Protection', gist: '公開する部品を、内部のネットワークと分けた区画に置くよう求めています。', read: '公開のアプリを、社内のアプリとは別の入口に分けました。' }, { own: 'CDN と WAF を使う形は、本教材の設計です。' }],
      alts: [{ opt: 'サーバの手前にだけ、防御の機器を置く', why: '社内のデータセンターで完結します。回線を埋める量の攻撃は、機器に届く前に止められないので、広く分散した層を前に置きました。' }],
      risk: '元のサーバの住所が漏れると、前の層を飛ばされます。元のサーバは、前の層からの通信だけを受ける設定にします。'
    },
    'z-res': {
      n: 8, title: '置き場所ごとに、効かせ方を変える', sum: '目的はそろえ、方法は合わせる',
      decide: 'リソースを、SaaS、各社のオンプレ、クラウドの組織に分けます。守る目的は同じにして、方法を変えます。',
      why: ['SaaS では OS に触れられず、オンプレでは事業者の API がありません。同じ製品を全部に当てようとすると、どこかに穴が残ります。「何を守るか」を先にそろえ、「どう守るか」は置き場所に合わせました。'],
      basis: [
        { doc: 'sp800-207', at: '2.2節 4項（PDF 17ページ）', gist: '企業の資源のすべてが、企業の設備の上にあるわけではないとします。', q: 'Not all enterprise resources are on enterprise-owned infrastructure.', force: 'info', read: '置き場所ごとに方法を変える理由にしました。' },
        { own: '3つの分け方は本教材の設計です。' }
      ],
      alts: [{ opt: '置き場所で分けず、情報の重さだけで分ける', why: '守る強さは決めやすくなります。ただ、SaaS では設定しか触れず、自社のサーバでは OS から守るため、できることの違いを表せません。' }],
      risk: '1つの業務が3つの置き場所にまたがるときは、つなぎ目の責任が曖昧になりがちです。業務の単位でも、1枚の図を持ちます。'
    },
    'saas': {
      title: 'SaaS は、認証と設定で守る',
      decide: 'SaaS は共通の認証につなげるものを選び、設定の点検と操作の記録を API で行います。',
      why: ['SaaS で利用者の側に残るのは、だれを入れるか、どう設定するか、何を預けるかです。残る部分に集中します。'],
      basis: [{ own: '選ぶ条件と点検の方法は、本教材の設計です。' }],
      alts: [{ opt: '会社ごとに、必要な SaaS を自由に選ぶ', why: '速く始められます。ただ、認証の設定も記録の取り方もばらばらになり、退職者の停止が漏れます。' }],
      risk: '部門が個別に契約した SaaS は、この図に載りません。支払いの記録や通信の記録から探します。'
    },
    'onprem': {
      title: '各社のオンプレは、内側から外へつなぐ',
      decide: '管理と記録の接続は、各社に置いた部品が内側から中央へ張ります。中央から各社へ穴を開けません。',
      why: ['中央から全社に入れる穴を作ると、中央が侵害されたときに全社へ届いてしまいます。内側から張れば、各社が自分で止められます。'],
      basis: [{ own: '接続の向きは本教材の設計です。' }, { doc: 'sp800-53', at: 'SC-7 Boundary Protection', gist: '外部との境界と、内部の主な接点で、通信を監視し制御するよう求めています。', read: '中央と各社の境目も、監視する接点として扱いました。' }],
      alts: [{ opt: '外から入る口を、データセンターに開ける', why: 'つなぐ仕組みは単純です。ただ、開いた口は探されます。内側から外へつなぐ形にすれば、開ける口がありません。' }],
      risk: '内側から外へ出る通信も、悪用されると持ち出しの道になります。行き先を中央の基盤に限ります。'
    },
    'cloud': {
      title: 'クラウドは、組織の単位で束ねる',
      decide: '各社のアカウントを1つの組織に入れ、共通の制限と記録を組織の単位で効かせます。',
      why: ['アカウントごとに設定をそろえる方法は、アカウントが増えると追いつきません。組織の単位なら、新しく作られたアカウントにも初めから効きます。'],
      basis: [{ own: '組織の単位で束ねる判断は、本教材の設計です。クラウドの実装は [AWS・Azure 設計図帳](../cloud-security/index.html) で扱います。' }],
      alts: [{ opt: '会社ごとに、別々の契約と作り方で使う', why: '会社の自由は大きくなります。ただ、記録と設定の決まりが行き渡らず、公開の誤りに中央が気づけません。' }],
      risk: '契約が会社ごとに分かれていると、共通の制限を直接は掛けられません。その間は、設定の測定と是正の依頼で補います。'
    },
    'z-env': {
      n: 9, title: '共通の構成では守れない環境を、区画に分ける', sum: '足す部品は、事業の特性で決まる',
      decide: '機密・宇宙機・OT・金融の外接・基幹系を、オンプレの中の別の区画にし、それぞれに専用の部品を足します。',
      why: ['共通の構成は、常時つながること、短い停止は許されること、機器を更新できることを前提にしています。この前提が崩れる環境に同じ部品を当てると、守れないだけでなく、止める原因になります。', '全社を最も厳しい環境に合わせる方法もあります。しかし費用と不便が大きく、例外が増えて、かえって弱くなります。だから、違いが必要な所だけを分けました。'],
      basis: [
        { doc: 'sp800-53', at: 'SC-7(21) Isolation of System Components', gist: '組織が決めた部品を、境界を守る仕組みで分けるよう求めています。分ける対象は組織が決めます。', read: '5つの区画は、この「組織が決めた部品」に当たります。' },
        { own: '5つの区画の選び方と、それぞれに足す部品は、本教材の設計です。' }
      ],
      alts: [{ opt: '業界ごとに、別の全体図を作る', why: '同じ部品を何度も設計することになり、違いの理由が見えなくなります。共通の図との差だけを描くほうが、理由を比べられます。' }],
      risk: '区画を増やすほど、間をつなぐ部品と運用が増えます。分ける理由を特性で説明できない区画は、作りません。'
    },
    'e-high': {
      title: '高機密の区画：画面で入り、記録だけが出る',
      decide: '中央管理の端末から画面転送でだけ入り、ログは一方向の装置で外へ出します。認証と鍵は区画の中に持ちます。',
      why: ['漏れると取り返せない情報は、出口をなくすのが最も確実です。中央の認証や鍵に頼ると、中央の管理者が中身に届く道が残ります。'],
      basis: [{ doc: 'sp800-53', at: 'AC-4(7) One-way Flow Mechanisms', gist: '通信の流れを一方向にする仕組みを、ハードウェアで強制するよう求める拡張の管理策です。', read: '高機密の区画から、記録を出す線に当てました。' }, { own: '区画の中に認証と鍵を置く判断は、本教材の設計です。' }],
      alts: [{ opt: '閉じた区画からも、中央の認証基盤を使う', why: '運用は1つで済みます。ただ、区画の外につながる線が必ず残り、中央が侵害されると中まで届きます。' }],
      risk: '区画の中の認証は、自分たちで更新し続ける必要があります。[機密性が重い事業](industries.html#axis-conf)で比べられます。'
    },
    'e-space': {
      title: '宇宙機の管制：地上を信じきらず、機上で確かめる',
      decide: '指令は二人で承認し、宇宙機の側で送り元と再送を確かめます。',
      why: ['打ち上げた後は、だれも現地で直せません。地上が侵害されても、宇宙機が自分で拒める形にしました。'],
      basis: [{ own: 'この箱は入口です。根拠は、[宇宙機の図面](industries.html#space-segments)の番号ごとに示しています。' }],
      alts: [{ opt: '地上の設備だけを固く守る', why: '機上の計算の力を使わずに済みます。ただ、地上が侵害されると、宇宙機は送られた指令を疑えません。' }],
      risk: '通信が短く、細いので、使える対策が限られます。'
    },
    'e-ot': {
      title: 'OT：IT と直接つながず、記録だけを出す',
      decide: '間に緩衝の区画（産業用 DMZ）を置き、入るときは中継サーバで個人を認証します。',
      why: ['止まると人の安全に関わり、更新できない機器も残ります。機器を変えずに守るため、通り道を絞ります。'],
      basis: [{ own: '構成は本教材の設計です。根拠は、OT を持つ事業の図面で示します。' }],
      alts: [{ opt: 'IT と OT を、ファイアウォール1台で直接つなぐ', why: '費用は安く済みます。ただ、規則を1つ誤ると、事務の端末から制御の機器まで届きます。' }],
      risk: '保守のために持ち込まれる端末や媒体は、通り道の制御だけでは防げません。'
    },
    'e-fin': {
      title: '金融の外接：送る前に、別の人と鍵で確かめる',
      decide: '外部の決済網などにつなぐ部分を業務のシステムから分け、電文は区画の中の HSM で署名します。',
      why: ['送った電文が、そのまま資金を動かします。作る人と送る人を分け、鍵を取り出せない形にして、一人の侵害では送れないようにします。'],
      basis: [{ own: '構成は本教材の設計です。根拠は、金融の事業の図面で示します。' }],
      alts: [{ opt: '署名の鍵を、業務のサーバに置く', why: '作りは簡単です。ただ、サーバを奪った人が、正しい署名を付けて送れるようになります。' }],
      risk: '承認する側も同じ画面にだまされると、二人でも通してしまいます。金額と宛先を別の経路で確かめます。'
    },
    'e-core': {
      title: '基幹系：中央が切れても、動き続ける',
      decide: '認証の写しと判定を現地に置き、中央の基盤が切れても、決めた時間は動かします。',
      why: ['守る仕組みが、止まる原因になってはいけないからです。切れたときに通すか止めるかを、システムごとに先に決めておきます。'],
      basis: [{ doc: 'sp800-53', at: 'SC-24 Fail in Known State', gist: '決めた種類の故障のときに、決めた状態に落ちるよう求めています。', read: '切れたときに通すか止めるかを、先に決めることと読みました。' }, { own: '現地に認証の写しを置く設計は、本教材の判断です。' }],
      alts: [{ opt: '中央が切れたら、必ず止める', why: '守る側だけを見れば安全です。ただ、中央の故障がそのまま業務の停止になるため、止めるかどうかはシステムごとに決めます。' }],
      risk: '切れている間は、退職者の停止などが届きません。写しの有効期限を短く決めます。'
    },
    'lines': {
      n: 10, title: '管理の線は、区画の全体に効かせる', sum: '区画の枠につないだ破線',
      decide: 'ID の配布、点検、ログの収集は、1台ずつではなく区画の枠につなぎます。新しく増えたサーバも、初めから対象に入ります。',
      why: ['対象を1台ずつ登録する方法では、登録し忘れた1台が見えません。攻撃者が最初に足場にするのは、そうした忘れられた機器です。区画の全体を対象と決めれば、つながっていない機器を「異常」として見つけられます。'],
      basis: [
        { doc: 'sp800-53', at: 'SI-4 System Monitoring', gist: 'システムを監視して攻撃と許可のない接続を見つけ、要所に監視の仕組みを置いて情報を集めるよう求めています。', read: '「要所」を、区画の境目と中継に置きました。' },
        { doc: 'sp800-53', at: 'RA-5 Vulnerability Monitoring and Scanning', gist: 'システムと、その上のアプリの脆弱性を監視し、走査するよう求めています。', read: '対象をシステムの全体と読み、線を区画の枠につなぎました。' },
        { doc: 'sp800-53', at: 'CP-9 System Backup', gist: '利用者の情報、システムの情報、文書のバックアップを取り、その機密性・完全性・可用性を守るよう求めています。', read: '写しも区画の単位で取り、取り忘れの1台をなくします。' },
        { own: '線を区画の枠につなぐ描き方、接続の向き、中継の置き場所は、本教材の設計です。' }
      ],
      read: 'どの管理策も、対象を「システム」の全体としています。ここでは、区画をシステムの単位と読み、線を枠につなぎました。',
      alts: [{ opt: 'サーバを1台ずつ登録して、線を引く', why: '対象が少なく、増えない環境なら正確です。増え続ける環境では、登録の漏れに気づけません。' }],
      risk: 'OT や基幹系では、能動の走査が機器を止めることがあります。その区画だけは、受動の監視に変えます。'
    },
    'z-mgmt': {
      n: 11, title: '管理と記録を、業務の通り道から離す', sum: '侵害された側から、消せない場所に置く',
      decide: 'ID とポリシー、資産と端末、監視の3つを中央に置き、業務の通信とは別の経路でつなぎます。',
      why: ['侵害された区画の中に記録を置くと、攻撃者に消されます。守る側の仕組みは、守られる側から書き換えられない場所に置きます。'],
      basis: [
        { doc: 'sp800-207', at: '3章（PDF 19〜20ページ）', gist: '判定に材料を渡すものとして、資産の状態を集める CDM、脅威情報、活動の記録、アクセスの方針、ID の管理、SIEM などを挙げています。', force: 'info', read: 'ID・資産・監視の3つの箱に、これらの仕組みを当てました。' },
        { doc: 'sp800-53', at: 'AU-9 Protection of Audit Information', gist: '監査の情報と記録の道具を、許可のない閲覧・変更・削除から守るよう求めています。', read: '記録を、守られる側から消せない場所へ離しました。' }
      ],
      read: 'SP 800-207 の ID management system を ID の箱に、CDM を資産・端末の箱に、SIEM と脅威情報を SOC の箱に当てました。まとめ方は本教材の判断です。',
      risk: '中央の管理面は、攻撃者にとって最も価値のある的です。管理者の操作を、別の担当が見る体制が要ります。'
    },
    'mgmt-id': {
      title: 'ID の台帳と、ルールの置き場所を1つにする',
      decide: '人事の情報から ID を作って配る仕組み（IGA）と、アクセスのルールを管理する仕組み（PAP）を中央に置きます。',
      why: ['だれが在籍しているかと、だれに何を許すかは、すべての判定の元になります。元が2つあると、食い違ったときにどちらが正しいか決められません。'],
      basis: [{ doc: 'scim', at: 'Abstract', gist: 'ID の管理を標準のサービスで扱うための、HTTP を使う通信の決まりです。図で ID を配る線に使いました。', q: 'an HTTP-based protocol that makes managing identities in multi-domain scenarios easier', force: 'info', read: 'ID を配る線に使いました。使うことを求める文書ではありません。' }, { own: '中央に1つ置く判断は、本教材の設計です。' }],
      alts: [{ opt: '会社ごとに ID の台帳を持ち、必要なときに照らす', why: '各社の自由は保てます。ただ、会社をまたいで働く人の権限の重なりと、停止の漏れが見えません。' }],
      risk: '人事の登録が遅れると、停止も遅れます。退職の日だけは、別の合図でも止められるようにします。'
    },
    'mgmt-asset': {
      title: '持っている物を、続けて数える',
      decide: '資産の台帳、脆弱性の走査、端末の管理をつなぎ、把握していない機器を差分で見つけます。',
      why: ['知らない機器は守れません。台帳を手で更新するのではなく、複数の仕組みの記録を突き合わせ、片方にだけある機器を探します。'],
      basis: [{ doc: 'sp800-207', at: '3章 CDM system（PDF 19ページ）', gist: '資産の今の状態を集め、更新が当たっているか、把握している脆弱性があるかを、判定に渡す仕組みです。', force: 'info', read: '資産の台帳と、端末の管理の箱に当てました。' }, { own: '複数の記録を突き合わせる方法は、本教材の設計です。' }],
      alts: [{ opt: '年に1度、台帳を手で棚卸しする', why: '費用は小さく済みます。ただ、クラウドの資源は1日で増減するため、次の棚卸しまで見えない期間が残ります。' }],
      risk: '数が合わない理由の調査には、人手がかかります。重要な区画から始めます。'
    },
    'mgmt-soc': {
      title: '記録を1か所に集め、対応につなげる',
      decide: '各区画の記録を SIEM に集め、SOC が横断して調べ、決めた操作だけを自動で行います。',
      why: ['1つの区画の記録だけでは、ただのログイン失敗に見えることがあります。複数の場所の記録を並べて、初めて攻撃の流れが見えます。'],
      basis: [{ doc: 'sp800-53', at: 'SI-4 System Monitoring', gist: '攻撃とその兆候、許可のない接続を見つけるために、システムを監視するよう求めています。', read: '1つの区画の中だけでなく、全部の記録を並べて見ます。' }, { own: '自動で行う範囲を絞る判断は、本教材の設計です。' }],
      alts: [{ opt: '会社ごとに記録を集め、別々に見る', why: '記録を動かさずに済みます。ただ、ある会社から別の会社へ広がる動きが、どちらからも見えません。' }],
      risk: '記録には個人の行動が含まれます。集める目的、置く国、残す期間を先に決めます。'
    },
    'proto': {
      n: 12, title: '線の文字は、標準の決まりから選ぶ', sum: 'OIDC、SAML、SCIM',
      parts: ['idp', 'ciam', 'mgmt-id'],
      decide: '社内の端末の認証は OIDC、組織をまたぐ連携と入口への受け渡しは SAML、ID の配布は SCIM と書きました。線ごとの理由は、図の上の「つなぎ方の定義」で見られます。',
      why: ['製品の固有の方式でつなぐと、入れ替えのときに全部を作り直すことになります。標準の方式を条件にすれば、部品を1つずつ替えられます。'],
      basis: [
        { doc: 'oidc', at: 'Abstract', gist: 'OAuth 2.0 の上に載せた、本人確認の層だと説明しています。', q: 'a simple identity layer on top of the OAuth 2.0 protocol', force: 'info', read: '認可の仕組みに、認証を足したものと読みます。OAuth 2.0 だけでは、認証になりません。' },
        { doc: 'saml', at: 'Abstract（PDF 2ページ）', gist: '認証・属性・認可についての表明と、それをやり取りする決まりを定めます。', force: 'info', read: '組織をまたぐ連携の線に使いました。' },
        { doc: 'scim', at: 'Abstract', gist: '利用者とグループの ID を、HTTP を使って配り、管理するための決まりです。', force: 'info', read: '作る・変える・止めるを、1つの決まりで配る線に使いました。' },
        { own: 'どの線にどれを使うかは、本教材の設計です。OIDC で統一することもできます。' }
      ],
      alts: [{ opt: 'OIDC だけにそろえる', why: '覚える方式が減り、新しく作るなら良い選び方です。すでに SAML でつないだ製品が多いと、入れ替えの費用が先に立ちます。' }],
      risk: '標準に対応していても、使える範囲は製品ごとに違います。特に、停止がすぐ伝わるかは実機で確かめます。'
    }
  },

  body: [
    { h: 'この図の読み方' },
    { p: '左から右へ読むと、1人の利用者が仕事を始めるまでの順番になります。{{z-user|端末の種類}}で道が分かれ、{{idp|本人と端末を確かめ}}、{{z-entry|決めた入口}}からだけ中に入ります。線に書いた文字は、{{proto|つなぎ方の標準}}です。' },
    { p: '下から上へ読むと、守る側の仕事になります。{{lines|破線が区画の枠につながっている}}のは、箱の1つずつではなく、区画の全体を対象にするからです。' },
    { h: '自社の図に直すとき' },
    { ol: ['いま実際に使われている入口を、例外も含めて全部書き出します。', '入口を通らずに届くリソースに印を付けます。ここが最初に直す場所です。', '管理の線がつながっていない区画を探します。', '共通の前提が成り立たない環境を選び、[事業の特性](industries.html)から足す部品を選びます。'] },
    { note: 'この図は設計の型です。同じ部品をすべてそろえることが目的ではありません。小さな組織では、1つの製品がいくつもの箱を兼ねます。' }
  ]
});

/* ここから A-02 以降。先頭は出典の登録と、短く書くための道具。
   根拠 D(文書, 記載箇所, 原文の要旨, 強さ, 本教材の解釈, { q, sec, u })、独自の設計 O(文)、つなぎ方 I(方式, 種類, 渡すもの, 認証, 頻度, 理由, 向き) */
(() => {
  const D = (doc, at, gist, force, read, o) => ({ doc, at, gist, force, read, ...o });
  const O = own => ({ own });
  const I = (p, dt, d, a, f, w, dir) => ({ p, dt, d, a, f, w, dir });

  const usFed = '米国の連邦機関に向けた文書です。ほかの組織は任意で使えます。';
  const nist = (n, name, ver, page, pdf, note) => ({ name: `NIST SP ${n} ${name}`, ver, url: 'https://csrc.nist.gov/pubs/sp/' + page, pdf: 'https://nvlpubs.nist.gov/nistpubs/' + pdf, state: 'final', scope: usFed, note, checked: '2026-12-31' });
  const web = scope => (name, url) => ({ name, ver: '更新が続くページ（2026年12月31日に確認）', url, direct: true, state: 'living', scope, checked: '2026-12-31' });
  const aws = web('AWS を使う組織に向けた、提供元の説明と勧めです。'), az = web('Azure と Microsoft Entra を使う組織に向けた、提供元の説明と勧めです。');
  const gc = web('Google Cloud を使う組織に向けた、提供元の説明と勧めです。'), k8s = web('Kubernetes を動かす組織に向けた、開発元の説明と勧めです。');
  const cisDoc = (name, ver, page, who, more) => ({ name: 'CIS ' + name, ver, url: C + page, direct: true, state: 'final', scope: `${who}を使う組織に向けた、任意の設定の基準です。守る義務はありません。`, note: 'リンク先は製品別の案内のページです。登録して PDF を入手し、書いてあるページを開きます。Level 1 は使い勝手への影響を抑えた基本、Level 2 は安全をより重く見る環境に向けた上乗せです。' + (more || ''), checked: '2026-12-31' });
  // cis：CIS Benchmarks の推奨項目（文書, 番号, PDF のページ, Level, 確認のしかた, 原文の要旨, 本教材の解釈）
  const cis = (id, no, page, lv, how, gist, read) => ({ doc: 'cis-' + id, at: `推奨項目 ${no}（PDF ${page}ページ。PDF は登録して入手）`, gist, force: 'should', read, scope: `${ARCH.docList['cis-' + id].scope}この項目は ${lv} で、確認は${how}です。` });
  const A = 'https://docs.aws.amazon.com/', M = 'https://learn.microsoft.com/en-us/', G = 'https://docs.cloud.google.com/', K = 'https://kubernetes.io/docs/', C = 'https://www.cisecurity.org/benchmark/';

  ARCH.docs({
    'sp800-39': nist('800-39', 'Managing Information Security Risk', '2011年3月（現行版）', '800/39/final', 'Legacy/SP/nistspecialpublication800-39.pdf'),
    'sp800-37': nist('800-37 Rev. 2', 'Risk Management Framework', '2018年12月（現行版）', '800/37/r2/final', 'SpecialPublications/NIST.SP.800-37r2.pdf'),
    'sp800-53b': nist('800-53B', 'Control Baselines', '2020年10月（同年12月の更新を反映した版）', '800/53/b/upd1/final', 'SpecialPublications/NIST.SP.800-53B.pdf'),
    'sp800-162': nist('800-162', 'Guide to Attribute Based Access Control', '2014年1月（2019年8月の更新を反映した版）', '800/162/upd2/final', 'specialpublications/NIST.SP.800-162.pdf'),
    'sp800-207a': nist('800-207A', 'A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Location Environments', '2023年9月', '800/207/a/final', 'SpecialPublications/NIST.SP.800-207A.pdf'),
    'sp800-190': nist('800-190', 'Application Container Security Guide', '2017年9月', '800/190/final', 'SpecialPublications/NIST.SP.800-190.pdf'),
    'fsa-cyber': { name: '金融庁「金融分野におけるサイバーセキュリティに関するガイドライン」', ver: '2024年10月4日', url: 'https://www.fsa.go.jp/news/r6/sonota/20241004/20241004.html', pdf: 'https://www.fsa.go.jp/news/r6/sonota/20241004/18.pdf', state: 'final', scope: '日本の金融機関等に向けた文書です。ほかの業種には適用されません。', checked: '2026-12-31' },
    'sparta-list': { name: 'SPARTA（宇宙機への攻撃と対策の一覧）', ver: 'v4.0.1（2026年8月24日公開）', url: 'https://sparta.aerospace.org/countermeasures/SPARTA', direct: true, state: 'living', scope: '宇宙機と、その開発・地上の環境に向けた公開の知識集です。規制ではなく、使うかどうかは任意です。', checked: '2026-12-31' },

    'aws-ou': aws('AWS「Recommended OUs and accounts」', A + 'whitepapers/latest/organizing-your-aws-environment/recommended-ous-and-accounts.html'),
    'aws-ou-why': aws('AWS「Benefits of using multiple AWS accounts」', A + 'whitepapers/latest/organizing-your-aws-environment/benefits-of-using-multiple-aws-accounts.html'),
    'aws-ou-rule': aws('AWS「Design principles for your multi-account strategy」', A + 'whitepapers/latest/organizing-your-aws-environment/design-principles-for-your-multi-account-strategy.html'),
    'aws-scp': aws('AWS Organizations「Service control policies」', A + 'organizations/latest/userguide/orgs_manage_policies_scps.html'),
    'aws-rcp': aws('AWS Organizations「Resource control policies」', A + 'organizations/latest/userguide/orgs_manage_policies_rcps.html'),
    'aws-ct': aws('AWS CloudTrail「Event history」', A + 'awscloudtrail/latest/userguide/view-cloudtrail-events.html'),
    'aws-ct-data': aws('AWS CloudTrail「Logging data events」', A + 'awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html'),
    'aws-ct-org': aws('AWS CloudTrail「Creating a trail for an organization」', A + 'awscloudtrail/latest/userguide/creating-trail-organization.html'),
    'aws-idc': aws('AWS IAM Identity Center「External identity providers」', A + 'singlesignon/latest/userguide/manage-your-identity-source-idp.html'),
    'aws-lock': aws('Amazon S3「Object Lock」', A + 'AmazonS3/latest/userguide/object-lock.html'),
    'aws-shcspm': aws('AWS「Security Hub CSPM」', A + 'securityhub/latest/userguide/what-is-securityhub.html'),
    'aws-shcis': aws('AWS Security Hub CSPM「CIS AWS Foundations Benchmark」', A + 'securityhub/latest/userguide/cis-aws-foundations-benchmark.html'),
    'aws-shub': aws('AWS「Security Hub」', A + 'securityhub/latest/userguide/what-is-securityhub-v2.html'),
    'aws-eks': aws('Amazon EKS Best Practices Guide「Security」', A + 'eks/latest/best-practices/security.html'),
    'aws-ekslog': aws('Amazon EKS「Control plane logs」', A + 'eks/latest/userguide/control-plane-logs.html'),
    'aws-eksenc': aws('Amazon EKS「Default envelope encryption」', A + 'eks/latest/userguide/envelope-encryption.html'),
    'az-mg': az('Microsoft「Management groups」（Cloud Adoption Framework）', M + 'azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups'),
    'az-pol': az('Azure「What is Azure Policy?」', M + 'azure/governance/policy/overview'),
    'az-act': az('Azure Monitor「Activity log」', M + 'azure/azure-monitor/fundamentals/activity-log'),
    'az-res': az('Azure Monitor「Resource logs」', M + 'azure/azure-monitor/logs/resource-logs'),
    'az-def': az('Microsoft Defender for Cloud の概要', M + 'azure/defender-for-cloud/defender-for-cloud-introduction'),
    'az-pim': az('Microsoft Entra「Privileged Identity Management」', M + 'entra/id-governance/privileged-identity-management/pim-configure'),
    'az-imm': az('Azure Storage「Immutable storage」', M + 'azure/storage/blobs/immutable-storage-overview'),
    'az-pe': az('Azure「Private endpoint」', M + 'azure/private-link/private-endpoint-overview'),
    'az-akslog': az('AKS「Monitor AKS」', M + 'azure/aks/monitor-aks'),
    'gc-org': gc('Google Cloud「Organization structure」（企業向けの基盤の設計図）', G + 'architecture/blueprints/security-foundations/organization-structure'),
    'gc-audit': gc('Google Cloud「Cloud Audit Logs」', G + 'logging/docs/audit'),
    'gc-logret': gc('Google Cloud「Cloud Logging の上限」', G + 'logging/quotas'),
    'gc-op': gc('Google Cloud「Organization Policy」', G + 'organization-policy/overview'),
    'gc-dry': gc('Google Cloud「組織のポリシーの試行」', G + 'organization-policy/test-policies'),
    'gc-vsc': gc('Google Cloud「VPC Service Controls」', G + 'vpc-service-controls/docs/overview'),
    'gc-scc': gc('Google Cloud「Security Command Center の段階」', G + 'security-command-center/docs/service-tiers'),
    'gc-wif': gc('Google Cloud「Workload Identity Federation」', G + 'iam/docs/workload-identity-federation'),
    'gc-gke': gc('GKE「Shared responsibility」', G + 'kubernetes-engine/docs/concepts/shared-responsibility'),
    'k-rbac': k8s('Kubernetes「RBAC Good Practices」', K + 'concepts/security/rbac-good-practices/'),
    'k-secret': k8s('Kubernetes「Good practices for Secrets」', K + 'concepts/security/secrets-good-practices/'),
    'k-pss': k8s('Kubernetes「Pod Security Standards」', K + 'concepts/security/pod-security-standards/'),
    'k-psa': k8s('Kubernetes「Pod Security Admission」', K + 'concepts/security/pod-security-admission/'),
    'k-ctrl': k8s('Kubernetes「Controlling Access to the API」', K + 'concepts/security/controlling-access/'),
    'k-etcd': k8s('Kubernetes「Operating etcd clusters」', K + 'tasks/administer-cluster/configure-upgrade-etcd/'),
    'k-kubelet': k8s('Kubernetes「Kubelet authentication/authorization」', K + 'reference/access-authn-authz/kubelet-authn-authz/'),
    'k-audit': k8s('Kubernetes「Auditing」', K + 'tasks/debug/debug-cluster/audit/'),
    'k-np': k8s('Kubernetes「Network Policies」', K + 'concepts/services-networking/network-policies/'),
    'cis-aws': cisDoc('Amazon Web Services Foundations Benchmark', 'v7.1.0（2026年10月2日）', 'amazon_web_services', 'AWS '),
    'cis-az': cisDoc('Microsoft Azure Foundations Benchmark', 'v7.0.0（2026年10月30日）', 'azure', 'Azure '),
    'cis-k8s': cisDoc('Kubernetes Benchmark', 'v2.1.0（2026年9月30日）', 'kubernetes', '自前で作る Kubernetes '),
    'cis-gke': { ...cisDoc('Google Kubernetes Engine (GKE) Benchmark', 'v2.1.0（2026年12月1日）', 'kubernetes', 'Google GKE '), checked: '2027-01-01' },
    'cis-gkeap': { ...cisDoc('Google Kubernetes Engine (GKE) Autopilot Benchmark', 'v2.1.0（2026年12月1日）', 'kubernetes', 'Google GKE Autopilot '), checked: '2027-01-01' },
    'cis-m365': { ...cisDoc('Microsoft 365 Foundations Benchmark', 'v8.0.0（2026年12月18日）', 'microsoft_365', 'Microsoft 365 ', '番号とページは 8.0.0 のものです。7.0.0 とは、番号・ページ・Level が違う項目があります。'), checked: '2027-01-01' },
    'cis-win': cisDoc('Microsoft Windows Server 2022 Benchmark', 'v5.1.1（2026年11月3日）', 'microsoft_windows_server', 'Windows Server 2022 ', '公式の一覧には 5.1.0 と載っています。番号とページは 5.1.1 のものです。')
  });

  ARCH.addProtos({
    'SQL': { name: 'DB への問い合わせ（製品ごとの通信を TLS で守る）', spec: '製品ごとの仕様', ver: '問い合わせの言葉は ISO/IEC 9075。通信の方式は製品ごとに違う' },
    'SMB': { name: 'SMB（ファイルの共有）', spec: 'Microsoft の公開仕様 MS-SMB2', ver: '公開の仕様', url: M + 'openspecs/windows_protocols/ms-smb2/', note: '版3以降の暗号を使う形だけを想定しています。古い版は止めます。' },
    'DNS': { name: 'DNS（名前の解決）', spec: 'RFC 1034・1035', ver: '1987年11月、インターネット標準', url: 'https://www.rfc-editor.org/info/rfc1034/' }
  });

  /* ───────── 分担の考え方 ───────── */
  const pair = (a, b) => ({ from: a, to: b, kind: 'step' });

  ARCH.sheet({
    id: 'why-shared', page: 'foundation', chapter: 'principles', no: 'A-02',
    title: '基準の文書を配るだけでは、いちばん弱い会社が入口になる', short: '基準だけの限界',
    lead: '同じグループに、工場を持つ会社と、販売の拠点だけの会社があります。全社に同じ基準を配ると、片方には足りず、片方には重すぎます。{{cause-doc|文書だけを渡すやり方}}の先で何が起きるかを、左から右へたどります。',
    overview: {
      title: 'この章の答え', decide: '基準・共通の基盤・会社をまたぐ監督は中央が持ちます。業務に根ざした判断と、現地でしか直せないものは各社に残します。データは地域の拠点に置きます。',
      why: ['決める人と直す人が離れると、対策は止まります。一方で、会社ごとに任せきると、つながっている弱い会社から全体へ侵害が広がります。両方を避けるために、機能ごとに「だれが持つか」を分けました。'],
      basis: [
        D('sp800-39', '付録F（PDF 80〜81ページ）', '管理の形には、中央に集める形、下の組織に任せる形、両方を組み合わせる形があります。任せる形は、多様な業務に合わせやすい代わりに、組織全体の一貫性が下がるとします。', 'info', '本教材は、組み合わせる形を選びました。原文は、どれが良いかを決めていません。', { q: 'at the cost of consistency throughout the organization' }),
        D('fsa-cyber', '1.2.1節（PDF 5ページ）', 'グループを作る金融機関等に、傘下の会社や拠点の規模と特性の違いを踏まえ、グループとして整合性のある態勢を整えることを求めています。', 'should', '日本の金融機関等に向けた文書です。違いを踏まえることと、そろえることを同時に求める点を、業種を問わず参考にしました。')
      ],
      risk: '中央に集めたものが止まると、全社に影響します。[ぶつかる要請と答え](foundation.html#tradeoffs)で、この弱点への手当てを決めます。'
    },
    figure: { type: 'flow', nw: 244, nh: 68,
      lanes: [{ t: 'いまの状態', ic: 'building_multiple' }, { t: '起きること', ic: 'warning' }, { t: '本教材の答え', ic: 'shield_checkmark', tone: 'central' }],
      steps: [
        { lane: 0, t: '会社ごとにリスクが違う', s: '工場・会員の ID・販売だけ', ic: 'building_multiple', item: 'cause-diff' },
        { lane: 1, same: true, t: '足りない会社と、形だけの会社', s: '同じ基準が、どちらにも合わない', ic: 'scales', p: ['riskm'], item: 'cause-diff' },
        { lane: 2, same: true, t: '会社ごとに、関わる深さを変える', s: 'リスクと、会社の力で決める', ic: 'people_team', p: ['p-raci'], item: 'ans-depth' },
        { lane: 0, t: '文書だけを渡す', s: '道具と人は、各社の負担', ic: 'book_open', p: ['p-std'], item: 'cause-doc' },
        { lane: 1, same: true, t: '認証と監視の水準がばらつく', s: '専任がいない会社ほど遅れる', ic: 'data_bar_vertical', item: 'cause-doc' },
        { lane: 2, same: true, t: '基盤ごと渡す', s: '認証・記録・点検を共通にする', ic: 'server_multiple', p: ['idp', 'siem', 'asset'], item: 'ans-base' },
        { lane: 0, t: '年1回の自己申告で測る', s: '紙の上の準拠', ic: 'clipboard_edit', item: 'cause-self' },
        { lane: 1, same: true, t: '会社をまたぐ弱点が見えない', s: '直す順番も決められない', ic: 'eye', p: ['s-weak'], item: 'cause-self' },
        { lane: 2, same: true, t: '中央が、同じ物差しで測る', s: '見つけるのは中央、直すのは各社', ic: 'data_line', p: ['p-ccm'], item: 'ans-watch' },
        { lane: 0, t: 'ID と回線でつながっている', s: '共通の便利さの裏側', ic: 'plug_connected', item: 'cause-link' },
        { lane: 1, same: true, t: '1社の侵害が、ほかへ届く', s: '弱い会社が、全体の入口になる', ic: 'bug', item: 'cause-link' },
        { lane: 2, same: true, t: '会社の間でも、毎回確かめる', s: '区切りと、入口の判定', ic: 'globe_shield', p: ['sase'], item: 'ans-gate' }
      ],
      edges: [pair('s0', 's1'), pair('s1', 's2'), pair('s3', 's4'), pair('s4', 's5'), pair('s6', 's7'), pair('s7', 's8'), pair('s9', 's10'), pair('s10', 's11')],
      note: '横に1行ずつ読みます。会社の例は架空です。上の行ほど先に起きる、という意味はありません。' },
    items: {
      'cause-diff': { title: '同じグループでも、守るものが違う', decide: '会社を「何を失うと困るか」で分けてから、対策の強さを決めます。',
        why: ['工場の制御の仕組みを持つ会社と、販売の拠点だけの会社では、止まったときの被害が違います。平均に合わせた基準は、前者には足りず、後者には運用しきれない負担になります。'],
        basis: [D('sp800-53', 'PL-11 Baseline Tailoring', '選んだ管理策の組を、決めた手順で調整するよう求めます。', 'must', '調整の単位を「システム」から「会社」へ広げて当てました。原文はシステムの基準についての管理策です。'), O('違いの例に挙げた会社は、架空です。')],
        alts: [{ opt: '全社に同じ基準を当てる', why: '説明は簡単です。ただ、重い会社には足りず、軽い会社は守れない基準を抱えます。' }],
        risk: '違いを認めると、例外が増えます。例外には理由と期限を付け、台帳に残します。' },
      'cause-doc': { title: '文書は、道具と人の不足を埋めない', decide: '基準の文書は出発点とし、それだけで対策が進むとは考えません。',
        why: ['専任の担当がいない会社に「多要素認証を入れること」と書いた紙を渡しても、製品を選び、入れて、運用する人がいません。基準を満たせない理由の多くは、理解の不足より手の不足だと考えました。'],
        basis: [O('文書だけでは進まないという見立ては、本教材の考察です。')], alts: [{ opt: '基準を細かくして、守らせる力を強める', why: '担当と予算がある会社には効きます。人のいない会社では、守れない項目の報告だけが増えます。' }], risk: '基盤を渡すまでの間は、水準のばらつきが残ります。優先する順番は[導入の進め方](functions.html#ch-usecase)で決めます。' },
      'cause-self': { title: '自己申告では、横の弱点が見えない', decide: '各社の申告に頼らず、設定と弱点を機械で集めます。',
        why: ['申告は、その会社が知っている範囲しか映しません。古い機器や、忘れられた公開の画面は、申告から漏れます。'],
        basis: [D('sp800-53', 'CA-7 Continuous Monitoring', '決めた指標を、決めた頻度で続けて測るよう求めます。', 'must', '年1回の申告を、続けて測る形に置き換える根拠にしました。')], risk: '測れるものだけが良くなり、測れないものが忘れられます。侵入のテストで、測っていない弱点も探します。' },
      'cause-link': { title: '便利なつながりが、侵害の通り道になる', decide: '共通の ID と社内の回線を、信頼の根拠にしません。',
        why: ['グループの中だからと無条件で通すと、1社に入った攻撃者が、そのまま隣の会社へ進めます。'],
        basis: [D('sp800-207', '2.2節（PDF 17ページ）', '組織の私的なネットワークも、無条件に信頼できる範囲とは見なさない前提を置きます。', 'info', '「グループの中」も同じ扱いにしました。')], risk: '古いシステムには、会社の間の通信を前提に作られたものがあります。残す接続は、台帳に載せて減らします。' },
      'ans-depth': { n: 1, title: '会社ごとに、中央の関わりの深さを変える', sum: '一律をやめ、選び方をそろえる', decide: '基準は1つにし、中央がどこまで手を貸すかを会社ごとに変えます。',
        why: ['基準を会社ごとに変えると、比べられなくなります。変えるのは「だれが運用するか」と考えました。力のある会社は自分で運用し、専任のいない会社の分は中央が代わります。'],
        basis: [D('sp800-53b', '2.4節（PDF 23〜24ページ）', '管理策の調整は、業務の必要とリスクに基づいて説明できるものにし、理由を記録するとします。', 'info', '深さを変えたときも、理由と承認を残します。')],
        alts: [{ opt: '会社の規模で3段階の基準を作る', why: '分かりやすい形です。ただ、小さくても機密性の高い会社があり、規模だけでは決められませんでした。' }], risk: '「小さい会社だから緩くてよい」と読まれるおそれがあります。最低限の線は全社で同じにします。', },
      'ans-base': { n: 2, title: '基準と一緒に、使える基盤を渡す', sum: '入れる手間を中央が引き受ける', decide: '認証・記録の保管・弱点の点検は、中央が作って各社に使ってもらいます。',
        why: ['会社ごとに選ぶより、1つを磨くほうが早く、弱い会社も同じ水準に届きます。各社は、自社のシステムをつなぐことに集中できます。'],
        basis: [D('sp800-53b', '2.4節（PDF 24ページ）', 'ほかのシステムが受け継げる共通の管理策を使えば、そのシステムの中で同じ管理策を実装しなくてよいとします。', 'info', '中央の基盤を「共通の管理策」と見なし、各社が受け継ぐ形にしました。', { q: 'no need to implement the control within that system' })],
        alts: [{ opt: '各社が製品を選び、中央は承認だけをする', why: '各社の事情に合います。すでに良い基盤を持つ会社には向きますが、専任のいない会社では選ぶところで止まります。' }], risk: '共通の基盤の欠陥は、全社の欠陥になります。変更は小さい範囲で試してから広げます。' },
      'ans-watch': { n: 3, title: '見つけるのは中央、直すのは各社', sum: '同じ物差しで、会社をまたいで見る', decide: '弱点・余分な権限・試していないバックアップは中央が見つけ、資産を持つ会社が直します。',
        why: ['横に並べて見られるのは、中央だけです。一方で、いつ止めてよいかは業務を知る会社にしか分かりません。見つける役と直す役を分けました。'],
        basis: [D('fsa-cyber', '脆弱性管理の項（PDF 18ページ）', '深刻度の高い脆弱性への対応では、グループ会社や海外拠点のシステムも対象に含めるとします。', 'should', '日本の金融機関等に向けた文書です。「会社をまたいで見る」考え方を借りました。'), O('中央が見つけ、各社が直すという分け方は、本教材の設計です。')],
        alts: [{ opt: '見つけた中央が、そのまま直す', why: '速く直ります。ただ、業務の都合を知らずに止めてしまうと、次から見つけることにも協力してもらえません。' }],
        risk: '中央が指摘を送るだけになると、未対応が積み上がります。期限を過ぎたものは、経営に上げる道を決めます。' },
      'ans-gate': { n: 4, title: 'グループの中の通信も、入口で確かめる', sum: '隣の会社へ、そのまま進ませない', decide: '会社をまたぐ接続は、社内の接続として扱わず、人と端末を確かめる入口を通します。',
        why: ['回線を切るだけでは、共同の業務が止まります。通信の道を残したまま、使うたびに確かめる形を選びました。'],
        basis: [D('sp800-207', '2.1節 原則2・3（PDF 15ページ）', '場所にかかわらず通信を守ること、資源への接続をセッションごとに許すことを原則に挙げます。', 'info', '会社の境を「場所の違い」と見て当てました。')],
        alts: [{ opt: '会社の間をファイアウォールで区切るだけにする', why: '必要な対策ですが、通した後の利用者と端末は見えません。区切りと入口の両方を使います。' }], risk: '入口の基盤が止まると、会社をまたぐ業務も止まります。拠点を分けて置きます。' }
    },
    body: [
      { h: '自社に当てはめるとき' },
      { p: '初めに確かめるのは、対策の一覧より「だれが運用しているか」です。基準の項目ごとに、運用する人の名前が書けない会社があれば、その行は形だけになっている可能性があります。' },
      { p: '次に、{{cause-link|会社の間のつながり}}を書き出します。共通の ID、社内の回線、共有のファイル置き場の3つを見れば、どの会社の侵害がどこまで届くかの見当が付きます。' },
      { go: [{ href: 'foundation.html#share-depth', text: 'だれが何を持つかの、基本の形へ', sub: '関わりの深さの5段階' }] }
    ]
  });

  ARCH.sheet({
    id: 'five-layers', page: 'foundation', chapter: 'principles', no: 'A-03',
    title: 'セキュリティの仕事を、働きの順に並べる', short: '15の機能',
    lead: '本教材は、セキュリティの仕事を15の機能に分けました。守るだけでなく、{{l1|何に備えるかを決める}}仕事から{{l5|戻せるかを試す}}仕事までを1枚に並べると、抜けている層に気づきやすくなります。',
    overview: {
      title: '分け方の考え方', decide: '機能を、予見・把握・防御・検知と対応・検証と回復の層に分け、機能ごとに中央と各社の分担を決めます。',
      why: ['製品の種類で分けると、製品のない仕事（演習や棚卸し）が抜けます。働きで分ければ、道具が何であっても同じ欄に入ります。', '番号は優先順位を表しません。防御の層に機能が集まったのは、対象が端末・通信・データと多いためで、重みが大きいという意味は持たせていません。'],
      basis: [
        D('csf2', '2章（PDF 8〜10ページ）', '成果を、統治・識別・防御・検知・対応・復旧の6つの機能に整理します。並び順は、行う順番や大切さを表しません。', 'info', '枠組みの6つを、そのままは使っていません。予見を独立させ、検証と回復を1つの層にまとめたのは本教材の整理です。', { q: 'These outcomes are not a checklist of actions to perform' }),
        D('csf2', '2章（PDF 10ページ）', '6つの機能には同時に取り組むべきだとします。対応と復旧は、いつでも動けるよう備えておくとします。', 'should', '図の矢印は、考える順です。上の層が終わるまで下の層を待つ、という意味ではありません。', { q: 'The Functions should be addressed concurrently' }),
        O('15という数と、機能の名前は本教材の整理です。')
      ],
      alts: [{ opt: '製品の種類や、担当の部署で分ける', why: 'いまの体制には合わせやすい分け方です。ただ、製品を替えたり組織が変わったりするたびに、表を作り直すことになります。' }],
      risk: '分類に収まらない仕事が必ず出ます。[GOVERN・教育・供給網の扱い](#five-layers/outside)を先に決めておきます。'
    },
    figure: { w: 860, h: 574,
      zones: [
        { id: 'l1', x: 8, y: 6, w: 818, h: 104, t: '予見：何に備えるかを決める', ic: 'search_info', item: 'l1' },
        { id: 'l2', x: 8, y: 122, w: 818, h: 104, t: '把握：守る対象と、弱点を知る', ic: 'clipboard_task', item: 'l2' },
        { id: 'l3', x: 8, y: 238, w: 818, h: 104, t: '防御：侵入と悪用を防ぐ', ic: 'shield_checkmark', item: 'l3' },
        { id: 'l4', x: 8, y: 354, w: 818, h: 104, t: '検知と対応：侵害を見つけて封じる', ic: 'eye', item: 'l4' },
        { id: 'l5', x: 8, y: 470, w: 818, h: 104, t: '検証と回復：効くかを試し、止まっても戻す', ic: 'arrow_undo', item: 'l5' }
      ],
      nodes: [
        { id: 'f01', x: 18, y: 36, w: 126, h: 66, t: 'リスク管理', s: '01', ic: 'scales', p: ['riskm'], item: 'l1' },
        { id: 'f02', x: 152, y: 36, w: 126, h: 66, t: '脅威の情報', s: '02', ic: 'search_info', p: 'tip', item: 'l1' },
        { id: 'f05', x: 18, y: 152, w: 126, h: 66, t: '資産の台帳', s: '05', ic: 'clipboard_task', p: 'p-caasm', item: 'l2' },
        { id: 'f07', x: 152, y: 152, w: 126, h: 66, t: '脆弱性の管理', s: '07', ic: 'bug', p: ['s-weak', 'p-prio'], item: 'l2' },
        { id: 'f08', x: 286, y: 152, w: 126, h: 66, t: '外から見える面', s: '08', ic: 'globe', p: ['p-asm'], item: 'l2' },
        { id: 'f03', x: 18, y: 268, w: 126, h: 66, t: 'ネットワーク', s: '03', ic: 'globe_shield', p: ['sase', 'b2b'], item: 'l3' },
        { id: 'f04', x: 152, y: 268, w: 126, h: 66, t: '認証・ID・認可', s: '04', ic: 'person_key', p: ['idp', 'iga', 'policy'], item: 'l3' },
        { id: 'f06', x: 286, y: 268, w: 126, h: 66, t: '安全な開発', s: '06', ic: 'box_checkmark', p: ['devsec', 'devgw'], item: 'l3' },
        { id: 'f13', x: 420, y: 268, w: 126, h: 66, t: 'システム保護', s: '13', ic: 'server', p: ['s-cloud', 'p-base'], item: 'l3' },
        { id: 'f14', x: 554, y: 268, w: 126, h: 66, t: '端末の保護', s: '14', ic: 'laptop_shield', p: ['p-uem', 'p-edr'], item: 'l3' },
        { id: 'f15', x: 688, y: 268, w: 126, h: 66, t: 'データ保護', s: '15', ic: 'document_lock', p: ['p-dsp', 'b-key'], item: 'l3' },
        { id: 'f10', x: 18, y: 384, w: 126, h: 66, t: '脅威の探索', s: '10', ic: 'document_search', p: ['p-hunt'], item: 'l4' },
        { id: 'f11', x: 152, y: 384, w: 126, h: 66, t: '監視と対応', s: '11', ic: 'headset', p: ['siem', 'soar'], item: 'l4' },
        { id: 'f09', x: 18, y: 502, w: 126, h: 66, t: '攻撃の模擬', s: '09', ic: 'shield_task', p: ['p-pentest', 'p-bas'], item: 'l5' },
        { id: 'f12', x: 152, y: 502, w: 126, h: 66, t: 'バックアップ', s: '12', ic: 'arrow_undo', p: 'p-backup', item: 'l5' }
      ],
      edges: [
        { from: 'l1', to: 'l2', kind: 'step', fs: 'b', ts: 't' }, { from: 'l2', to: 'l3', kind: 'step', fs: 'b', ts: 't' }, { from: 'l3', to: 'l4', kind: 'step', fs: 'b', ts: 't' }, { from: 'l4', to: 'l5', kind: 'step', fs: 'b', ts: 't' },
        { from: 'l5', to: 'l1', kind: 'step', via: [[846, 519], [846, 58]], fs: 'r', ts: 'r', item: 'loop' }
      ],
      legend: { step: '考える順（同時に進める）' },
      note: '箱の数字は機能の番号です。[だれが持つか](foundation.html#who-owns)の表と同じ番号を使います。右端の線は、試して分かったことを、次の備えに戻す流れです。' },
    items: {
      l1: { n: 1, title: '備える相手と、失うと困るものを先に決める', sum: '対策の強さは、ここで決まる', decide: 'リスクの評価と脅威の情報を、対策を選ぶ前に置きます。',
        why: ['先に製品を決めると、その製品で防げる脅威だけを心配するようになります。狙われ方と失うものから始めれば、買わない判断もできます。'],
        basis: [D('sp800-53', 'PM-9 Risk Management Strategy', 'リスクを管理する戦略を作り、組織の全体で同じように実行するよう求めます。', 'must', '戦略は中央が作り、評価は各社が行う形に分けました。分け方は原文にありません。')],
        alts: [{ opt: '予見を把握の中に入れる', why: '枠組みでは、リスクの評価は「識別」に含まれます。本教材は、脅威の情報を日々の検知にも使うため、独立した層にしました。' }], risk: '脅威の情報は、集めるだけで満足しがちです。検知のルールか、直す順番に使った件数で効果を測ります。' },
      l2: { n: 2, title: '持ち物と弱点を、同じ台帳で見る', sum: '知らないものは守れない', decide: '資産・脆弱性・外から見える面を、1つの台帳に集めて突き合わせます。',
        why: ['別々の一覧では、「持ち主が分からない弱点」が残ります。3つを重ねて初めて、だれに直してもらうかが決まります。'],
        basis: [D('sp800-40', '3.2節（PDF 17ページ）', 'OT・IoT・コンテナを含む資産について、ソフトウェアの一覧を作り、最新に保つべきだとします。1か所でも、分けて持ってもよいとします。', 'should', '本教材は1か所に集める形を選びました。', { q: 'OT, IoT, and container assets' })],
        alts: [{ opt: '持ち物の台帳と、弱点の台帳を別に持つ', why: '担当が違う組織では始めやすい形です。突き合わせる番号だけは、最初に決めておきます。' }], risk: '台帳は、作った日から古くなります。自動で見つけたものとの差を、毎日数えます。' },
      l3: { n: 3, title: '入口・人・中身を、別々の方法で守る', sum: '1つが破られても、次で止める', decide: 'ネットワーク、認証、開発、システム、端末、データに分け、互いに頼りきらない守りを重ねます。',
        why: ['どの守りも、いつか破られると考えます。認証が破られても端末の条件で止まり、端末が侵されてもデータの権限で止まるように、種類の違う守りを並べました。'],
        basis: [D('csf2', '付録A PROTECT（PDF 24〜26ページ）', '防御の成果を、認証とアクセス、教育、データ、プラットフォーム、技術基盤の強さに分けています。', 'info', '「教育」は15の機能に入れず、決まりと人の仕事として別に扱います。')],
        risk: '守りを重ねるほど、業務の手間が増えます。重ねる数は、扱うデータの重さで決めます。' },
      l4: { n: 4, title: '待つ監視と、探しに行く監視を分ける', sum: '警報だけに頼らない', decide: '警報に応じる仕事と、警報が出ない侵害を探す仕事を、別の機能にします。',
        why: ['警報の処理は、いつも手いっぱいになります。同じ担当に任せると、探索は後回しになります。機能を分けて、時間を確保しました。'],
        basis: [D('sp800-61', '2.2節（PDF 15ページ）', '大きな組織で複数の対応チームを置くときは、1つのまとまった組織の一部として、手順と教育をそろえるべきだとします。', 'should', '中央と各社のチームを、1つの手順でつなぐ根拠にしました。', { q: 'the teams should be part of a single coordinated entity' })],
        alts: [{ opt: '検知と対応を、別の層に分ける', why: '枠組みの分け方です。本教材では、同じ担当が続けて行うため、1つにまとめました。' }], risk: '探索は、成果が見えにくい仕事です。見つけた侵害の数より、増やせた検知のルールの数で評価します。' },
      l5: { n: 5, title: '効いているかを試し、戻せることを確かめる', sum: '試していない備えは数えない', decide: '攻撃の模擬とバックアップを同じ層に置き、どちらも「試した日」を記録します。',
        why: ['導入しただけの対策と、戻したことのないバックアップは、いざというときに働く保証がありません。両方に共通するのは「試す」ことなので、1つの層にしました。'],
        basis: [D('sp800-53', 'CP-4 Contingency Plan Testing', '緊急時の計画を試し、結果を見直して直すよう求めます。', 'must', '計画だけでなく、バックアップから戻すところまでを試す形にしました。')],
        risk: '試験そのものが業務を止めることがあります。範囲と中止の条件を、先に決めます。' },
      loop: { title: '試した結果を、次の備えに戻す', decide: '模擬の攻撃と事案で分かったことを、リスクの評価に戻します。',
        why: ['戻す道がないと、同じ弱点を毎年見つけることになります。'],
        basis: [D('sp800-61', '2.1節（PDF 13ページ）', 'すべての機能の活動から得た学びを「改善」に集め、すべての機能に生かす流れを示します。', 'info', '図では1本の線にまとめました。')], risk: '学びの共有が、担当者の責任の追及になると、報告が止まります。目的を改善に限ります。' },
      outside: { title: '15の機能に入れなかった仕事', decide: '統治は層にせず、分担の決め方そのものとして扱います。教育と供給網の管理は、15の外に置きます。',
        why: ['統治は、どの層にもかかります。1つの層にすると、ほかの層と関係のない仕事に見えてしまいます。教育と供給網は大切ですが、システムの構成図で表す内容が少ないため、対象の外だと明記しました。'],
        basis: [D('csf2', '付録A GV.SC と PR.AT（PDF 22・25ページ）', '供給網のリスク管理は統治の中に、意識づけと教育は防御の中に置かれています。', 'info', '枠組みにある成果のうち、本教材が15の機能で扱わないものを確かめるために使いました。')],
        risk: '対象の外にした仕事は、忘れられます。教育と委託先の評価は、[全体の論理構成図](index.html#b-gov)の「決まりと人」で位置を確かめてください。', parts: ['l1'] }
    },
    body: [
      { h: '抜けを見つける使い方' },
      { p: '自社の対策を、この15の箱に書き込んでみてください。防御の行が埋まり、{{l2|把握}}と{{l5|検証と回復}}が空いている組織が多くなりがちです。空いた箱のうち、事故のときに困る順に手を付けます。' },
      { p: '{{outside|統治・教育・供給網}}は、この図の外にあります。枠組みの成果と照らすときは、この3つも忘れずに足してください。' },
      { p: '箱に書くのは、製品の名前だけで終わらせません。「だれが、どれくらいの間隔で見ているか」まで書きます。道具は入っているのに見ている人がいない箱は、空いた箱と同じように扱ってください。' }
    ]
  });

  const depthLane = [{ t: '中央がすること', ic: 'briefcase', tone: 'central' }, { t: '各社がすること', ic: 'building_multiple' }];
  ARCH.sheet({
    id: 'share-depth', page: 'foundation', chapter: 'principles', no: 'A-04',
    title: '基本の形を1つ決め、外れるところだけを話し合う', short: '分担の基本形',
    lead: '15の機能を1つずつ交渉すると、終わりません。先に{{b-std|基準}}から{{b-over|監督}}までの基本の形を決め、{{d3|どこまで中央が踏み込むか}}を段で表します。',
    overview: {
      title: '基本の形の考え方', decide: '基準・基盤・横断の監督は中央、設定の中身と直す作業は各社を既定とし、外れるときだけ理由を書きます。',
      why: ['既定がないと、声の大きい会社の都合で分担が決まります。既定を置けば、話し合うのは例外だけになり、理由も記録に残ります。'],
      basis: [
        D('sp800-37', 'タスク P-5（PDF 51〜52ページ）', '組織の全体で受け継げる共通の管理策を決め、文書にし、公開するとします。使う側は、受け継いだ管理策を自分で評価しなくてよいとします。', 'info', '中央の基盤を「受け継げる管理策」として公開する形にしました。原文は、米国の連邦機関のシステムを想定しています。', { q: 'Identify, document, and publish organization-wide common controls' }),
        O('5つの行と、D0〜D4 の段の名前は本教材の設計です。規格の要求ではありません。')
      ],
      alts: [{ opt: '機能ごとに、最初から話し合って決める', why: '事情にはよく合います。ただ、機能の数だけ交渉が続き、似た機能で違う答えになります。' }],
      risk: '既定が、考えないための言い訳になることがあります。年に1回、例外の一覧を見直して、既定のほうを直すかも考えます。'
    },
    figure: { type: 'views', views: [
      { t: '基本の形', figure: { type: 'flow', nw: 330, nh: 62, lanes: depthLane, legend: { step: '渡すもの・返すもの' },
        steps: [
          { lane: 0, t: '基準：1つの基準を定める', s: '各社の例外も、同じ様式で受ける', ic: 'book_open', p: ['p-std'], item: 'b-std' },
          { lane: 1, same: true, t: '基準に沿って、作って運用する', s: '守れない所は、理由と期限を出す', ic: 'clipboard_checkmark', item: 'b-std' },
          { lane: 0, t: '基盤：1つを作り、地域の拠点で動かす', s: '認証・記録・点検の道具', ic: 'server_multiple', p: ['idp', 'siem'], item: 'b-base' },
          { lane: 1, same: true, t: '自社のシステムを、基盤につなぐ', s: '環境を持つ者にしか持てない分は残す', ic: 'plug_connected', item: 'b-base' },
          { lane: 0, t: '設定：共通のルールを配る', s: '全社で変えない線だけ', ic: 'document_checkmark', p: ['p-pap'], item: 'b-set' },
          { lane: 1, same: true, t: 'だれに何を許すかを書く', s: '共通のルールへの上乗せと補正', ic: 'people_team', p: ['p-sysowner'], item: 'b-set' },
          { lane: 0, t: '運用：基盤を動かす', s: '取り消せる操作だけ、直接行う', ic: 'headset', p: ['p-watch'], item: 'b-run' },
          { lane: 1, same: true, t: '誤検知の解除・利用者の対応・修正', s: '業務を止めるかの判断も', ic: 'wrench', p: ['r-it'], item: 'b-run' },
          { lane: 0, t: '監督：会社をまたいで測る', s: '基準と監督は、いつも中央', ic: 'data_line', p: ['p-ccm'], item: 'b-over' },
          { lane: 1, same: true, t: '測るためのデータを出す', s: '人の手の申告より、機械の値', ic: 'arrow_upload', item: 'b-over' }
        ],
        edges: [pair('s0', 's1'), pair('s2', 's3'), pair('s4', 's5'), pair('s6', 's7'), pair('s9', 's8')],
        note: '矢印は、仕事や情報を渡す向きです。監督の行だけ、各社から中央へ向かいます。' } },
      { t: '関わりの深さ', figure: { type: 'flow', nw: 330, nh: 62, lanes: depthLane, legend: { step: '深くなる順' },
        steps: [
          { lane: 1, t: 'D0 関わりなし', s: 'すべて各社が行う', ic: 'building_multiple', item: 'd0' },
          { lane: 0, t: 'D1 基準を決める', s: '作るのも運用するのも各社', ic: 'book_open', p: ['p-std'], item: 'd0' },
          { lane: 0, t: 'D2 測って、直すよう求める', s: '例：アプリの中の認可、非公開の名前', ic: 'data_line', p: ['p-ccm'], item: 'd2' },
          { lane: 0, t: 'D3 基盤を渡す', s: '例：判定のルール、端末の管理、監視', ic: 'server_multiple', p: ['p-uem', 'siem'], item: 'd3' },
          { lane: 1, same: true, t: '自社の設定と、日々の運用', s: '中身は各社が決める', ic: 'settings', item: 'd3' },
          { lane: 0, t: 'D4 運用まで引き受ける', s: '例：認証基盤、メールの検査、名前解決', ic: 'headset', p: ['idp', 'p-mailgw', 'p-dns'], item: 'd4' },
          { lane: 1, same: true, t: '要望と、例外の申請', s: '業務への影響を伝える', ic: 'megaphone_loud', item: 'd4' }
        ],
        edges: [pair('s0', 's1'), pair('s1', 's2'), pair('s2', 's3'), pair('s3', 's4'), pair('s3', 's5'), pair('s5', 's6')],
        note: '下へ行くほど、中央が深く関わります。段の例は本教材の勧めです。' } }
    ] },
    items: {
      'b-std': { n: 1, title: '基準は、いつも中央が1つ持つ', sum: '例外を認めない行', decide: '基準の本文は中央だけが変えられます。各社は、守れない所を例外として申請します。',
        why: ['基準が会社ごとに違うと、同じ点数でも意味が変わり、比べられません。例外の様式までそろえると、どの条文が現場に合わないかも見えます。'],
        basis: [D('sp800-53', 'PL-9 Central Management', '決めた管理策を、中央で管理するよう求めます。', 'must', 'どの管理策を中央に置くかは、組織が決める値です。基準をその1つに選びました。')],
        alts: [{ opt: '国や業種ごとに、基準を分ける', why: '規制が違う業種では必要になることがあります。その場合も、共通の部分を1つ保ち、上乗せの分だけを別の文書にします。' }], risk: '現場から遠い基準は、守られない文書になります。改版の前に、各社の担当に試してもらいます。' },
      'b-base': { n: 2, title: '基盤は1つにして、地域の拠点で動かす', sum: '持てないものだけ各社に残す', decide: '共通の道具は中央が用意し、地域の拠点で動かします。公開しない名前空間や、個別のシステムの冗長な構成は各社に残します。',
        why: ['作る場所と動かす場所を分けました。設計は1つにしたほうが磨けますが、動かす場所が遠いと、遅れと規制の問題が出ます。'],
        basis: [D('sp800-53b', '2.4節（PDF 24ページ）', '共通の管理策を増やすほど、費用を抑えられる見込みがあるとします。', 'info', '費用の利点は原文のとおりです。地域の拠点で動かす形は、本教材の設計です。')],
        alts: [{ opt: '基盤を会社ごとに持つ', why: '止まる範囲を1社に閉じられます。すでに十分な基盤があり、近く入れ替える予定もない会社なら、信頼関係でつなぐ形も残せます。' }], risk: '基盤の管理者が、全社に届く強い権限を持ちます。[操作の分け方](foundation.html#plane-split/split)で補います。' },
      'b-set': { n: 3, title: '共通のルールは薄く、中身は各社が書く', sum: 'だれに何を許すかは業務の判断', decide: '全社で動かさない線だけを中央が書き、だれに何を許すかは各社とアプリの持ち主が書きます。',
        why: ['中央は、どの部署のだれが見積書を直してよいかを知りません。知らない人が権限を決めると、広く許すか、業務を止めるかのどちらかになります。'],
        basis: [D('sp800-162', '2.4.3節（PDF 25ページ）', '組織の中の個々の部門が、共通のルールの置き場所を使いながら、別々の判定の仕組みを持つ形もありうるとします。', 'may', '「共通の置き場所に、各社の中身」という形の根拠にしました。')],
        alts: [{ opt: '中央が、すべての許可を判定する', why: '1か所で見られます。ただ、中央が業務を知らないうえに、止まると全社の業務が止まります。' }], risk: '各社の書いたルールが、共通の線をすり抜けることがあります。配る前に、機械で矛盾を検査します。' },
      'b-run': { n: 4, title: '運用は、取り消せるかどうかで分ける', sum: '直すのは持ち主', decide: '基盤の運用は中央、誤検知の解除・利用者の対応・修正は各社が行います。中央が直接手を出すのは、すぐ戻せる操作だけです。',
        why: ['現地の業務時間に、現地の言葉で答える仕事は、中央にはできません。急ぎの遮断だけは、待つほうが害が大きいので例外にしました。'],
        basis: [D('sp800-61', '2.2節（PDF 15ページ）', '対応の担当は、社内の人、委託先、必要なときだけ頼む相手（親会社など）から選べ、組み合わせる組織も多いとします。', 'info', '親会社の支援を受ける形も例にあります。取り消せるかで線を引いたのは、本教材の設計です。')], risk: '夜間に各社の担当へ連絡がつかないことがあります。[直接の操作の境目](foundation.html#direct-action)を、事前に合意しておきます。' },
      'b-over': { n: 5, title: '監督は、いつも中央が持つ', sum: '自分で自分を採点しない', decide: '会社をまたいで測る仕事は中央に置き、各社は機械で取れる値を出します。',
        why: ['運用する人が自分で測ると、悪い値を出しにくくなります。基盤を運用する中央の部門についても、測るのは別の担当にします。'],
        basis: [D('sp800-53', 'AC-5 Separation of Duties', '分けるべき職務を決めて文書にし、それに合わせて権限を決めるよう求めます。', 'must', '「測る人」と「運用する人」を分ける職務に数えました。')], risk: '測る値が増えすぎると、だれも見なくなります。経営に見せる値は、判断に使うものだけに絞ります。' },
      d0: { title: 'D0・D1：各社が自分で行う', decide: '侵害の影響がその会社に閉じるものは、基準だけを渡して任せます。', why: ['中央の手は限られています。任せてよいものを先に決めると、任せられないものに手をかけられます。D1 は、測らない代わりに例外も出てこない段なので、本教材の15の機能では使いませんでした。'],
        basis: [O('段の区切りは、本教材の設計です。')], alts: [{ opt: 'すべての機能を、中央が点検する', why: '抜けは減ります。ただ、影響の小さいものまで見ると、重いものを見る時間がなくなります。' }], risk: '任せたことを忘れると、横展開の入口になります。つながりが増えたら、段を見直します。' },
      d2: { title: 'D2：測って、直すよう求める', decide: '中身を各社しか知らないものは、結果だけを測ります。', why: ['アプリの中の認可は、業務の知識がないと正しさを判断できません。中央は、棚卸しの完了や、余分な権限の数を見ます。'],
        basis: [D('sp800-53', 'CA-7 Continuous Monitoring', '決めた指標を続けて測り、結果に応じて対応するよう求めます。', 'must', '測るだけで終わらせず、直すよう求めるところまでをこの段に入れました。')], risk: '数字は良くても、中身が悪いことがあります。抜き取りで中身も見ます。' },
      d3: { title: 'D3：道具を渡し、中身は任せる', decide: '基盤は中央、設定と日々の運用は各社が持ちます。もっとも多くの機能が、この段に入ります。', why: ['道具をそろえれば、記録の形もそろい、横に並べて見られます。中身を任せれば、業務に合わない設定で止まることを避けられます。'],
        basis: [D('sp800-37', 'タスク P-5（PDF 51ページ）', '一部を中央が、残りをシステムの側が受け持つ管理策（ハイブリッド）では、どの部分をだれが持つかを示すとします。', 'info', '「分担」と書いた欄ごとに、受け持ちを書き分ける根拠です。')], risk: '道具だけ配って、使われないことがあります。つないだシステムの割合を測ります。' },
      d4: { title: 'D4：運用まで中央が引き受ける', decide: '仕組みとして1つにしか持てないものと、1か所の失敗が全社に届くものは、中央が運用します。', why: ['認証の基盤と名前の解決は、会社ごとに違う設定を許すと、弱い設定が全社の入口になります。ここだけは、各社の自由より一貫性を取りました。'],
        basis: [O('どの機能を D4 に置くかは、本教材の判断です。判断の軸は[次の図面](foundation.html#where-axes)で示します。')], alts: [{ opt: '運用だけは、各社に残す', why: '現地の要望に早く応えられます。ただ、1社の設定の誤りが、全社の入口を開けることになります。' }], risk: '要望の列ができます。よくある要望は申請で自動に通し、急ぎの要望の受け口を別に作ります。' }
    },
    body: [
      { h: '例外を書くときの型' },
      { p: '「機能の名前・既定から外れる行・外れる理由・残る危険・見直す日」を1行にします。理由が「前からそうだから」しか書けない例外は、{{b-base|基盤}}の入れ替えの時期に合わせて既定へ戻します。' },
      { p: '{{d4|D4}} に置くほど中央の責任も重くなります。各社の経営が「任せたから知らない」とならないよう、受け継いだ管理策の一覧を各社に渡し、残った受け持ちを確かめてもらいます。' },
      { go: [{ href: 'foundation.html#who-owns', text: '15の機能に当てはめた表へ' }] }
    ]
  });

  ARCH.sheet({
    id: 'where-axes', page: 'foundation', chapter: 'principles', no: 'A-05',
    title: '中央か現地かは、7つの軸で押し合いを見る', short: '決める軸',
    lead: '「重要だから中央で」という説明は、何にでも当てはまります。ここでは、中央へ引く力と現地へ引く力を軸ごとに書き出し、{{ax-spread|侵害の広がり}}と{{ax-law|現地の規制}}のように、向きが逆の事情を並べて比べます。',
    overview: {
      title: '軸の使い方', decide: '機能ごとに7つの軸を埋め、中央へ引く事情と現地へ引く事情の両方を書いてから、関わりの深さを決めます。',
      why: ['点数を付けて足し算をする案も考えました。しかし、規制のように1つで決まる軸があり、合計点では表せません。重みは付けず、決め手になった軸を1つ書き残す方法にしました。'],
      basis: [
        D('sp800-39', '付録F（PDF 80ページ）', '合う管理の形は、業務の必要、文化と規模、拠点の地理的な広がり、許せるリスクなど、多くの要素で変わるとします。', 'info', '原文が挙げる要素を手がかりに、グループ会社に合わせて7つに組み直しました。', { q: 'varies based on many factors' }),
        O('7つの軸と、その向きは本教材の設計です。')
      ],
      alts: [{ opt: '軸に点数を付け、合計で決める', why: '比べやすくはなります。ただ、規制のように1つで決まる事情が、ほかの点数に埋もれます。' }],
      risk: '軸を埋めた人の立場で、答えが変わります。中央と各社の両方が書き、食い違った軸だけを話し合います。'
    },
    figure: { type: 'matrix', cols: ['軸', '中央へ引く事情', '現地へ引く事情'],
      rows: [
        { item: 'ax-spread', ic: 'share', cells: ['侵害の広がり', '1社の侵害が、全体への通り道になる', '影響がその会社に閉じる'] },
        { item: 'ax-single', ic: 'key', cells: ['1つしか持てないか', '名前空間や信頼の起点は、1つにしかできない', '会社ごとに独立して持てる'] },
        { item: 'ax-law', ic: 'gavel', cells: ['現地の規制', '規制が、中央の管理を妨げない', 'データの所在や検査権が、現地での保有を求める'] },
        { item: 'ax-duty', ic: 'briefcase', cells: ['責任の所在', '中央が、全体の管理の責任を問われる', '現地の経営が、法人として責任を問われる'] },
        { item: 'ax-avail', ic: 'plug_disconnected', cells: ['止まったときの影響', '中央の障害が、許せる範囲に収まる', '中央が止まると、許せない停止になる'] },
        { item: 'ax-speed', ic: 'flash', cells: ['すぐ動く必要', '時差や言葉の影響を受けにくい', '現地の業務時間内に、人が動く必要がある'] },
        { item: 'ax-legacy', ic: 'history', cells: ['いまある資産', '基盤がそろっている。入れ替えが近い', '買収などで由来が違い、統合の費用が大きい'] }
      ],
      note: '行の名前を選ぶと、考え方が出ます。' },
    items: {
      'ax-spread': { title: '侵害が広がるものは、中央へ寄せる', decide: '認証や共通の回線のように、1社の失敗がほかへ届くものは中央が持ちます。', why: ['この軸を最初に置いたのは、グループでいちばん避けたいのが、弱い会社から全体へ広がることだからです。'],
        basis: [D('sp800-39', '付録F（PDF 81ページ）', '組み合わせる形では、組織の全体に影響する事柄について一貫性を保てるとします。', 'info', '「全体に影響する」かどうかを、侵害の広がりで判断しました。')], risk: '広がりは、つながりが変わると変わります。新しい回線を引いたら、見直します。' },
      'ax-single': { title: '1つしか作れないものは、中央が持つしかない', decide: '全社で共通の ID の番号や、証明書の信頼の起点は、中央に置きます。', why: ['2つ作ると、どちらが正しいかを決める第3の仕組みが要ります。選ぶ余地がない軸なので、ほかの軸より先に確かめます。'],
        basis: [O('技術の性質から考えた、本教材の判断です。')], alts: [{ opt: '2つ以上作り、互いに信頼させる', why: '買収した会社とつなぐ間は使えます。長く続けると、食い違ったときにどちらが正しいかを決められません。' }], risk: '1つしかないものは、壊れると代わりがありません。写しと、戻す手順を持ちます。' },
      'ax-law': { title: '規制は、1つで答えを決めることがある', decide: 'データの所在を求める国では、保存と分析を現地に置き、結果だけを受け取ります。', why: ['ほかの軸がすべて中央を指していても、この軸だけで現地に決まることがあります。本教材は法令の解釈をしません。国ごとの答えは、法務と確かめてください。'],
        basis: [D('sp800-53', 'SA-9(5) Processing, Storage, and Service Location', '処理・保存・サービスの場所を、決めた条件で限るよう求める、追加の管理策です。', 'must', '場所を設計の条件として扱う根拠です。どの国に置くべきかは、書かれていません。')], risk: '規制は変わります。置き場所を後から移せるよう、拠点の作り方をそろえておきます。' },
      'ax-duty': { title: '責任を問われる人に、判断の権限を残す', decide: '当局へ説明するのが現地の会社なら、業務を止める判断と報告は現地に残します。', why: ['責任だけがあって権限がない状態は、だれも決めない事故につながります。'],
        basis: [D('sp800-53', 'PM-1 Information Security Program Plan', '組織の計画の中で、役割と責任を決めて割り当てるよう求めます。', 'must', '会社どうしの役割も、計画に書く形にしました。')], risk: '両方が責任者だと思うと、報告が重なるか、漏れます。事案ごとに、報告する会社を1つ決めます。' },
      'ax-avail': { title: '止まったときに耐えられないなら、手元に残す', decide: '中央や回線が切れても続ける業務には、現地の認証と判定を残します。', why: ['中央に寄せると、ふだんの管理は楽になりますが、切れた日の被害は大きくなります。頻度と被害の大きさを分けて考えました。'],
        basis: [D('sp800-207', '5.2節（PDF 37ページ）', '判定や入口が使えなくなると、業務に悪い影響が出うるとします。複数の場所に置くことで和らげられますが、なくせはしないとします。', 'info', '「なくせない」分を、現地の認証で引き受けます。', { q: 'This mitigates the risk but does not eliminate it' })], risk: '手元に残した認証は、管理が甘くなりがちです。使った記録を中央へ送ります。' },
      'ax-speed': { title: '人がすぐ動く仕事は、現地に置く', decide: '利用者への確認や機器の交換は現地、時差のない分析は中央が行います。', why: ['夜中に起こされる回数が多いほど、判断の質は落ちます。地域の拠点で時差を分け合う形も、ここから考えました。'],
        basis: [O('運用の負担から考えた、本教材の判断です。')], alts: [{ opt: 'すべての一次対応を、中央で受ける', why: '手順はそろいます。ただ、機器に触れる作業と、本人への確認は、結局は現地に頼みます。' }], risk: '現地の担当が1人だと、休みの日に止まります。代わりの連絡先を決めます。' },
      'ax-legacy': { title: 'いまある資産は、時期を決める材料にする', decide: '由来の違う基盤は、入れ替えの時期まで信頼関係でつなぎ、期限を決めて移します。', why: ['費用は大切な事情ですが、向きを決める軸とは分けました。「いつ動かすか」に使い、「どちらに置くか」はほかの6つで決めます。'],
        basis: [O('買収した会社の扱いも含め、本教材の判断です。')], alts: [{ opt: 'すべてを一度に新しい基盤へ移す', why: '移行の期間は短く済みます。ただ、業務の止まる範囲が広く、戻す道も残しにくくなります。' }], risk: '期限のない「暫定」は、そのまま残ります。期限を過ぎたら、接続を狭めます。' }
    },
    body: [
      { h: '例：認証の基盤を、どちらに置くか' },
      { ul: ['{{ax-spread|侵害の広がり}}と{{ax-single|1つしか持てないか}}は、はっきり中央を指します。', '{{ax-law|現地の規制}}は、域外に置けない国だけが現地を指します。', '{{ax-avail|止まったときの影響}}は現地を指しますが、拠点を分けて置けば和らぎます。'] },
      { p: '本教材は、基盤を論理的に1つにし、域外に置けない国だけ現地の基盤を信頼関係でつなぐ形にしました。決め手は1つ目の軸です。もし自社の会社どうしがほとんどつながっていないなら、同じ軸から逆の答えになります。' },
      { p: '機能ごとの比較では、7つを「続けられる統治か」「現地の規制」「責任の所在」「可用性と権限の集中」の観点にまとめて使います。' }
    ]
  });

  ARCH.sheet({
    id: 'plane-split', page: 'foundation', chapter: 'principles', no: 'A-06',
    title: '管理は1つに集め、データは地域に置いたままにする', short: '管理とデータ',
    lead: '機能ごとに答えを出していくと、同じ形に行き着きました。{{one|決まりと指示は1か所}}から配り、{{local|記録の分析はデータのある場所}}で行います。集めたいのは管理のしやすさで、データそのものではありません。',
    overview: {
      title: 'この形にした理由', decide: '管理する面とデータを置く面を分け、管理は中央に1つ、データは地域の拠点に置きます。中身は各社が登録し、基盤の管理者には中身を見せません。',
      why: ['「全部を中央に」と「全部を現地に」の間で迷ったとき、集めたい理由を分けて考えました。ルールを1つにしたい理由と、個人の記録を1か所に集める理由は別です。前者だけを取れば、国外への移転の問題を小さくできます。'],
      basis: [
        D('sp800-207', '3.4節（PDF 30ページ）', '設定と制御の通信と、業務の通信を分けるべきだとします。論理的な分離でも、物理的な分離でもよいとします。', 'should', '通信の分け方についての文です。データの置き場所の分け方に広げたのは、本教材の考えです。', { q: 'there should be a separation' }),
        O('管理面1つ・データは地域、という形は本教材の設計です。')
      ],
      alts: [{ opt: '管理もデータも、中央の1か所に集める', why: '調べる速さと費用の面では有利です。ただ、個人の記録が国をまたぎ、中央が止まると全社に響きます。1つの国だけで事業をするなら選べます。' }],
      risk: 'データを地域に置いても、国外への移転の手続きが不要になるとは限りません。中央から見えるだけで移転に当たる国もありえます。条件は国ごとに違うため、[F-22 の表](functions.html#det-choice/law)を出発点に、専門家と確かめます。'
    },
    figure: { type: 'views', views: [
      { t: '分け方', figure: { w: 860, h: 452,
        zones: [
          { id: 'z-c', x: 8, y: 8, w: 196, h: 436, t: '中央（管理する面）', ic: 'briefcase', tone: 'central', item: 'one' },
          { id: 'z-r', x: 318, y: 8, w: 206, h: 436, t: '地域の拠点（データ）', ic: 'globe', item: 'local' },
          { id: 'z-e', x: 646, y: 8, w: 206, h: 436, t: '各社', ic: 'building_multiple', item: 'content' }
        ],
        nodes: [
          { id: 'c-rule', x: 30, y: 52, w: 152, h: 88, t: 'ルールの置き場所', s: '基準とルールは1つ', ic: 'document_checkmark', p: 'policy', item: 'one' },
          { id: 'c-det', x: 30, y: 184, w: 152, h: 88, t: 'SOC', s: '検知のルールを書く', ic: 'headset', p: ['r-soc', 'p-rule'], item: 'local' },
          { id: 'c-key', x: 30, y: 322, w: 152, h: 88, t: '鍵の管理', s: '作る・替える・止める', ic: 'key', p: 'p-kms', item: 'split' },
          { id: 'r-pdp', x: 342, y: 52, w: 158, h: 88, t: '判定と入口', s: '配られたルールで動く', ic: 'globe_shield', p: ['sase', 'p-pdp'], item: 'one' },
          { id: 'r-log', x: 342, y: 184, w: 158, h: 88, t: '記録の保管と検知', s: 'ID・記録・端末の情報', ic: 'data_bar_vertical', p: 'siem', item: 'local' },
          { id: 'r-hsm', x: 342, y: 322, w: 158, h: 88, t: '鍵の装置', s: '鍵そのものは外に出ない', ic: 'vault', p: 'p-hsm', item: 'split' },
          { id: 'e-app', x: 670, y: 52, w: 158, h: 88, t: '業務の持ち主', s: 'だれに何を許すかを書く', ic: 'people_team', p: ['p-sysowner'], item: 'content' },
          { id: 'e-sys', x: 670, y: 184, w: 158, h: 88, t: '各社のシステム', s: 'オンプレとクラウド', ic: 'server_multiple', p: ['onprem', 'cloud'], item: 'content' },
          { id: 'e-data', x: 670, y: 322, w: 158, h: 88, t: '業務の DB', s: '鍵を使う権限は各社', ic: 'database', p: 'p-bizdb', item: 'split' }
        ],
        edges: [
          { from: 'c-rule', to: 'r-pdp', kind: 'mgmt', lab: 'HTTPS', if: 'push' },
          { from: 'c-det', to: 'r-log', kind: 'mgmt', lab: 'HTTPS', if: 'det', fp: .3, tp: .3 },
          { from: 'r-log', to: 'c-det', kind: 'mgmt', if: 'alert', fp: .74, tp: .74 },
          { from: 'c-key', to: 'r-hsm', kind: 'mgmt', lab: 'HTTPS', if: 'keyadm' },
          { from: 'e-app', to: 'r-pdp', kind: 'auth', lab: 'HTTPS', if: 'write' },
          { from: 'e-sys', to: 'r-log', kind: 'mgmt', lab: 'syslog', if: 'log' },
          { from: 'e-data', to: 'r-hsm', kind: 'data', lab: 'HTTPS', if: 'use' }
        ],
        ifs: {
          push: I('HTTPS', 'ctl', '共通のルールと、版の番号', 'TLS と、配る側の証明書', 'ルールを変えたとき', '判定する場所に同じ版が届いたかを、後から確かめられるようにします。'),
          det: I('HTTPS', 'ctl', '検知のルールと、その版', 'TLS。変更には別の人の承認', '毎日と、急ぎのとき', '全拠点で同じ攻撃を同じように見つけるためです。'),
          alert: I('HTTPS', 'log', '警報、置き換えた識別子、件数', 'TLS と、読み取りだけの許可', '検知のたび', '中央には結果だけを渡し、元の記録は拠点に残します。', '拠点から中央へ送る'),
          keyadm: I('HTTPS', 'ctl', '鍵を作る・替える・止める指示', '多要素認証と、二人の承認', '計画した日と、漏れたとき', '指示だけを通し、鍵の値は通しません。'),
          write: I('HTTPS', 'ctl', '各社のルール（だれに何を許すか）', '業務の持ち主の認証。変更の記録', '業務が変わったとき', '中身を知る人が書き、形の検査は機械が行います。'),
          log: I('syslog', 'log', '操作と通信の記録', 'TLS。書き込みだけの権限', '常時', 'サーバと機器が広く出せる方式です。'),
          use: I('HTTPS', 'ctl', '暗号と復号のための、鍵の利用の要求', '処理ごとの短い資格情報', '起動と、利用のたび', '鍵を取り出さずに、使わせるだけにします。')
        },
        legend: { mgmt: '管理と記録', auth: '中身の登録', data: '鍵の利用' },
        note: '中央から地域の拠点へ配るのはルールと指示、地域から中央へ戻るのは結果だけです。戻りの線（警報）は、線を選ぶと中身が出ます。' } },
      { t: '拠点の置き方', figure: { w: 860, h: 420,
        zones: [
          { id: 'r-center', x: 8, y: 130, w: 176, h: 156, t: '中央', ic: 'briefcase', tone: 'central', item: 'one' },
          { id: 'r-all', x: 310, y: 8, w: 330, h: 298, t: '地域の拠点（同じ作り）', ic: 'globe', item: 'region' },
          { id: 'r-ex', x: 310, y: 318, w: 330, h: 96, t: '例外：現地に閉じる国', ic: 'building_government', tone: 'dash', item: 'closed' }
        ],
        nodes: [
          { id: 'rc', x: 26, y: 172, w: 140, h: 92, t: 'ルールと基準', s: '全拠点に同じ版', ic: 'document_checkmark', p: ['policy', 'p-std'], item: 'one' },
          { id: 'rj', x: 334, y: 40, w: 282, h: 76, t: '日本の拠点', s: '日本と東南アジアの ID・記録・写し', ic: 'data_bar_vertical', p: ['p-region'], item: 'region' },
          { id: 'reu', x: 334, y: 128, w: 282, h: 76, t: '欧州の拠点', s: '欧州の会社の ID・会員・記録', ic: 'data_bar_vertical', p: ['p-region'], item: 'region' },
          { id: 'rus', x: 334, y: 216, w: 282, h: 76, t: '米州の拠点', s: '米州の販売の会社の ID・記録', ic: 'data_bar_vertical', p: ['p-region'], item: 'region' },
          { id: 'rcn', x: 334, y: 346, w: 282, h: 62, t: '現地の基盤', s: '同じ基準で作り、信頼関係でつなぐ', ic: 'vault', p: ['p-region'], item: 'closed' }
        ],
        edges: [
          { from: 'rc', to: 'rj', kind: 'mgmt', lab: 'HTTPS', if: 'rpush', fs: 'r', ts: 'l', fp: .3, mid: 250 },
          { from: 'rc', to: 'reu', kind: 'mgmt', lab: 'HTTPS', if: 'rpush', fs: 'r', ts: 'l', fp: .5, tp: .5, mid: 268, seg: 2 },
          { from: 'rc', to: 'rus', kind: 'mgmt', lab: 'HTTPS', if: 'rpush', fs: 'r', ts: 'l', fp: .7, mid: 250 },
          { from: 'rcn', to: 'rc', kind: 'mgmt', lab: 'HTTPS', if: 'rres', fs: 'l', ts: 'b' }
        ],
        ifs: {
          rpush: I('HTTPS', 'ctl', '基準・ルール・検知のルール', 'TLS と、配る側の証明書', '変えたとき', 'どの拠点も同じ版で動かし、違いを探す手間をなくします。', '警報と件数は、拠点から中央へ戻る'),
          rres: I('HTTPS', 'info', '結果と指標だけ', '現地の承認と、送り元の証明書', '月に1回と、事案のとき', '個人の記録と生の記録を、国の外へ出さないためです。', '現地から張り、基準は受け取る')
        },
        note: '架空のグループでの置き方です。東南アジアは、日本の拠点を使います。どの国を例外にするかは、国外への移転の決まり・遅れ・いまの契約で決めます。' } }
    ] },
    items: {
      one: { n: 1, title: 'ルールは1か所で書き、全拠点に同じ形で配る', sum: '違いを探す手間をなくす', decide: '基準・アクセスのルール・検知のルールは中央だけが書き、版を付けて配ります。',
        why: ['拠点ごとに直せるようにすると、数か月で中身がずれます。事故のときに「この拠点ではどうだったか」から調べることになるため、版で管理する形にしました。'],
        basis: [D('sp800-53', 'PL-9 Central Management', '決めた管理策を、中央で管理するよう求めます。', 'must', 'ルールの配布を、中央で管理する対象に選びました。')],
        alts: [{ opt: '拠点ごとに、ルールを直せるようにする', why: '急ぎの対応は早くなります。本教材では、期限つきの一時的な上乗せだけを拠点に認めます。' }], risk: '誤ったルールが、全拠点に一度に届きます。1つの拠点で先に動かしてから広げます。' },
      local: { n: 2, title: '分析は、データのある拠点で行う', sum: '中央に来るのは結果だけ', decide: '元の記録は地域の拠点で分析し、中央へは警報・置き換えた識別子・指標だけを送ります。',
        why: ['中央に全部集めるほうが、横断の調査は簡単です。それでも分けたのは、通信の費用より、個人の記録を国外へ出す影響のほうが、後から戻せないと考えたためです。'],
        basis: [
          D('sp800-92', '3.1節（PDF 27〜28ページ）', '記録の基盤の構成の例として、1段目の記録サーバを分けて置き、2段目のより中央のサーバへ、一部または全部を送る形を挙げます。', 'info', '送る量を「一部」に絞る形を選びました。国外への移転を理由にしたのは、本教材の考えです。', { q: 'forwarding some or all of the log data they receive' }),
          D('sp800-53', 'AU-6(4) Central Review and Analysis', '複数の部品の記録を、中央で見直して分析できる能力を持つよう求める、追加の管理策です。', 'must', '元の記録を移さずに、拠点への問い合わせで横断の分析を行う形にしました。')
        ],
        alts: [{ opt: 'すべての記録を中央に集める', why: '1つの国だけで事業をする組織なら、こちらが簡単です。拠点を分ける必要はありません。' }], risk: '拠点をまたぐ攻撃は、結果だけでは見落とすことがあります。中央から全拠点へ同じ問い合わせを出せるようにします。' },
      content: { n: 3, title: '中身は、知っている会社が登録する', sum: 'ID の情報・許す範囲・機密の区分', decide: 'ID の元の情報、ルールの中身、データの機密の区分は、各社が登録して責任を持ちます。',
        why: ['人の異動やデータの重さは、中央からは見えません。推測で入れた情報は、後で直す手間のほうが大きくなります。'],
        basis: [D('sp800-162', '2.4.3節（PDF 25ページ）', '組織の中の部門が、共通の置き場所のルールを使って別々に判定する形もありうるとします。', 'may', '共通の置き場所に、各社が中身を登録する形へ広げました。')],
        alts: [{ opt: '中央の担当が、聞き取って登録する', why: '始めるときには役に立ちます。続けると古くなるため、登録は人事や調達の出来事に結び付けます。' }], risk: '登録が遅れると、退職した人の権限が残ります。登録までの時間を測ります。' },
      split: { n: 4, title: '基盤を管理する人は、中身を使えない', sum: '管理する権限と、使う権限を分ける', decide: '鍵の基盤は中央が管理し、鍵を使う権限は各社が持ちます。中央の管理者だけでは、データを開けません。',
        why: ['基盤を集めると、中央の管理者がいちばん強い人になります。その人を信じるかどうかを問わずに済むように、仕組みで分けました。'],
        basis: [
          D('sp800-53', 'AC-5 Separation of Duties', '分けるべき職務を決めて文書にし、それに合わせて権限を決めるよう求めます。', 'must', '「鍵の管理」と「鍵の利用」を、分ける職務に数えました。'),
          D('sp800-53', 'SC-12 Cryptographic Key Establishment and Management', '暗号の鍵を、決めた要件に沿って作り、管理するよう求めます。', 'must', '鍵を装置の外に出さないことは、本教材で足した条件です。')
        ],
        alts: [{ opt: '鍵の管理も、すべて各社に任せる', why: '中央に強い権限が集まりません。特に重いデータを扱う区画では、この形を選びます。ほかでは、失効と更新の漏れが心配です。' }], risk: '中央と各社の管理者が手を組めば、破れます。両方の操作の記録を、別の担当が見ます。' },
      region: { n: 5, title: '拠点は、同じ作りで3つ置く', sum: '増やすほど、運用は重くなる', decide: '架空のグループでは、日本・欧州・米州に拠点を置き、東南アジアは日本に収めます。',
        why: ['国ごとに置けば規制への説明は簡単ですが、運用する人が足りません。遅れを許せる地域は、1つの拠点にまとめました。国外へ移す条件は国ごとに違うので、条件を満たした国から順に移します。'],
        basis: [D('sp800-53', 'SA-9(5) Processing, Storage, and Service Location', '処理と保存の場所を、決めた条件で限るよう求める、追加の管理策です。', 'must', '拠点を分ける考え方の根拠です。3つという数は、架空のグループに合わせた本教材の設計です。')],
        alts: [{ opt: '1つの拠点に、全世界を集める', why: '費用は最も小さくなります。扱う個人の情報が少なく、規制の対象の国がなければ選べます。' }], risk: '拠点が止まると、その地域の検知も止まります。隣の拠点で、警報だけは受けられるようにします。' },
      closed: { n: 6, title: '外に出せない国だけ、現地に閉じて作る', sum: '例外でも、基準は同じ', decide: 'データを国外に置けないと確かめた国では、同じ基準の基盤を現地に置き、信頼関係でつなぎます。中央が受け取るのは、結果と指標だけです。',
        why: ['例外の国を「管理の外」にすると、そこが弱い入口になります。作る場所だけを変え、基準と設計は同じにしました。', '例外にするのは、移す条件を満たせないと分かってからです。[条文を読んだ8つの国と地域](functions.html#det-choice/law)は、条件つきで移転を認める形でした。'],
        basis: [O('例外の作り方は、本教材の設計です。どの国が当てはまるかは、法令の本文と専門家で確かめてください。'), { open: '中国・米国など、[F-22 の表](functions.html#det-choice/law)にない国の法令と、業種ごとの決まりは、本文を確かめていません。対象の国では、専門家に確かめてください。' }],
        alts: [{ opt: '現地の会社に、すべて任せる', why: '早く始められます。その場合は、つながる範囲を狭め、入口で毎回確かめます。' }], risk: '中央から中が見えません。現地で独立した評価を受け、その結果を受け取ります。' }
    },
    body: [
      { h: '機能ごとに、この形がどう現れるか' },
      { table: { caption: '同じ形の、いろいろな現れ方', cols: ['機能', '中央に置くもの', '地域に置くもの', '各社に残すもの'], rows: [
        ['ID と認証', '採番のしかた、認証のルール', '台帳のデータ、認証の拠点', '人事の情報'],
        ['判定', 'ルールの置き場所', '入口、判定の材料の写し', 'だれに何を許すか'],
        ['監視', '検知のルール、SOC', '元の記録、分析', '一次の対応、業務の判断'],
        ['データ保護', '区分の体系、持ち出しのルール', '検査、鍵の装置', 'データの区分、鍵を使う権限']
      ] } },
      { p: '自社で当てはめるときは、中央から見えるデータの一覧を先に作ってください。{{local|結果だけ}}のつもりでも、警報の本文に氏名や宛先が入っていれば、個人の情報を集めていることになります。' }
    ]
  });

  ARCH.sheet({
    id: 'direct-action', page: 'foundation', chapter: 'principles', no: 'A-07',
    title: '中央がすぐ動くのは、後で戻せる操作だけ', short: '直接の操作',
    lead: '侵害の兆しが出たとき、中央が各社のシステムに手を出してよいかは、必ずもめます。本教材は{{lock|戻せるかどうか}}で線を引きました。自分の基盤の上で、すぐ取り消せる操作だけを中央が行います。',
    overview: {
      title: '線の引き方', decide: '中央が持つ基盤の上の、取り消せる操作だけを即時に行います。取り消せない操作と、業務への影響の判断は各社に残します。',
      why: ['速さだけを考えれば、中央が全部止めるのがいちばんです。しかし、誤って工場や決済を止めたときの責任は、その会社が負います。間違えたときに戻せるかで分ければ、速さと責任の両方を守れると考えました。', '認証・端末・メール・保管の基盤を中央が持つほど、この操作は「よその会社に入る」ことではなくなり、「自分の基盤を操作する」ことになります。'],
      basis: [
        D('sp800-61', '2.2節（PDF 15ページ）', '重要なサービスを止める、作り直すといった影響の大きい対応の決定は、経営層が権限を持つ場合があるとします。', 'info', '影響の大きい判断を各社の経営に残す根拠にしました。取り消せるかで分ける線は、本教材の設計です。', { q: 'may have decision-making authority on high-impact response actions' }),
        D('sp800-53', 'IR-4(1) Automated Incident Handling Processes', '事案への対応を、自動の仕組みで支えるよう求める、追加の管理策です。', 'must', '自動で行う操作を、取り消せるものに限りました。')
      ],
      risk: '取り消せる操作でも、業務は止まりえます。解除までの時間を測り、30分を超えたら振り返ります。30分は本教材の目安です。'
    },
    figure: { type: 'flow', nw: 250, nh: 68,
      lanes: [{ t: '兆し', ic: 'warning' }, { t: '中央がすぐ行う（戻せる）', ic: 'flash', tone: 'central' }, { t: '各社に残す（戻せない・業務）', ic: 'people_team' }],
      steps: [
        { lane: 0, t: '利用者が乗っ取られた', s: '見慣れない場所からの操作', ic: 'person_prohibited', item: 'lock' },
        { lane: 1, same: true, t: 'セッションとトークンを切る', s: '認証基盤の上で行う', ic: 'person_key', p: ['p-revoke'], item: 'lock' },
        { lane: 2, same: true, t: '自社のシステムの切断と復帰', s: '期限を付けて依頼する', ic: 'server', p: ['p-sysowner'], item: 'lock' },
        { lane: 0, t: '端末でファイルの一斉の暗号化', s: 'ランサムウェアの兆し', ic: 'desktop_pulse', p: ['p-edr'], item: 'ransom' },
        { lane: 1, same: true, t: '端末を隔離し、認証をやり直す', s: 'ネットワークから外すだけ', ic: 'shield_task', p: ['p-edr', 'p-soar'], item: 'ransom' },
        { lane: 2, same: true, t: '業務を止めるかの判断', s: '現地の当局への報告も', ic: 'briefcase', p: ['p-subexec', 'p-report'], item: 'ransom' },
        { lane: 0, t: '危険なメールが届いた', s: '複数の会社に同じもの', ic: 'megaphone_loud', p: ['p-mailgw'], item: 'mail' },
        { lane: 1, same: true, t: '全社の受信箱から隔離する', s: '復元できる形で', ic: 'arrow_undo', p: ['p-mailgw'], item: 'mail' },
        { lane: 2, same: true, t: '戻すか、消すかを決める', s: '業務のメールかを確かめる', ic: 'clipboard_checkmark', p: ['p-subsec'], item: 'mail' },
        { lane: 0, t: '端末をなくした', s: '盗難の可能性', ic: 'laptop_person', p: ['staff'], item: 'lost' },
        { lane: 1, same: true, t: '認証をやり直し、業務の領域を消す', s: '元のデータは別にある', ic: 'laptop_shield', p: ['p-uem'], item: 'lost' },
        { lane: 2, same: true, t: '端末の全体を消す', s: '私物の分も消えるため', ic: 'laptop', p: ['p-help'], item: 'lost' },
        { lane: 0, t: '明らかな持ち出しの違反', s: '機密の印と、禁じた宛先の組', ic: 'share', p: ['p-dlp'], item: 'dlp' },
        { lane: 1, same: true, t: '送信を自動で止める', s: '印と宛先の組が一致したときだけ', ic: 'document_lock', p: ['p-dlp'], item: 'dlp' },
        { lane: 2, same: true, t: '正当な業務かの判断と解除', s: '取引先への納品など', ic: 'people_team', p: ['p-sysowner'], item: 'dlp' },
        { lane: 0, t: 'バックアップへの不審な操作', s: '保管の期間を縮める操作など', ic: 'database', p: ['p-backup'], item: 'bkup' },
        { lane: 1, same: true, t: '条件がそろえば自動で遮断', s: '解除も中央が行う', ic: 'vault', p: ['p-immut'], item: 'bkup' },
        { lane: 2, same: true, t: '影響を伝え、条件を一緒に作る', s: '夜間の処理の時間など', ic: 'clipboard_edit', p: ['p-subsec'], item: 'bkup' }
      ],
      edges: [0, 3, 6, 9, 12, 15].flatMap(i => [pair('s' + i, 's' + (i + 1)), pair('s' + (i + 1), 's' + (i + 2))]),
      note: '横に1行ずつ読みます。真ん中が、中央だけで始めてよい操作です。右の列は、依頼と期限を渡して待ちます。' },
    items: {
      lock: { n: 1, title: '乗っ取られた利用者は、まず認証だけを切る', sum: '本人なら、入り直せばよい', decide: '認証基盤の上でセッションとトークンを切ります。アプリの側の切断は、各社へ期限つきで頼みます。',
        why: ['認証を切るだけなら、誤りだったときも本人が入り直せば戻ります。アカウントの削除は戻せないので、ここでは行いません。'],
        basis: [D('caep', '3.1節 Session Revoked', 'あるセッションが取り消されたことを、ほかのサービスへ知らせる出来事を定めます。', 'info', '認証基盤の外にあるサービスにも、同じ知らせを送る根拠です。', { sec: 'section-3.1' })],
        alts: [{ opt: 'アカウントを止める', why: '確実に入れなくなります。侵害が確かめられた後に、人の判断で行います。' }], risk: '知らせを受け取れない古いアプリでは、使用中の画面が残ります。残るアプリの一覧を持ちます。' },
      ransom: { n: 2, title: '端末は隔離し、業務の停止は会社が決める', sum: '1台ずつ、つなぎ直せる形で', decide: '兆しのあった端末をネットワークから外し、利用者の認証をやり直します。システム全体を止めるかは、各社の経営が決めます。',
        why: ['広がる速さを考えると、端末の隔離は待てません。一方で、工場や店舗を止める決定は、代わりの手段を知る会社にしかできません。'],
        basis: [D('sp800-61', '2.2節（PDF 15ページ）', '重要なサービスを止めるような対応の権限は、経営層が持つ場合があるとします。', 'info', '中央の経営と各社の経営のどちらにするかは、書かれていません。業務を知る各社に置きました。')],
        alts: [{ opt: '兆しだけで、拠点の回線を切る', why: '広がりは確実に止まります。ただ、遠くからの復旧もできなくなります。拠点ごとの切り離しの判断表を、先に作ります。' }], risk: '同時に何十台も隔離すると、業務が止まります。自動で隔離できる数に上限を付けます。' },
      mail: { n: 3, title: '危険なメールは、復元できる形で一斉に隠す', sum: '消さずに、よける', decide: '全社の受信箱から同じメールを隔離し、最終的に消すかは各社が決めます。', why: ['受信箱をまたぐ操作は、中央の基盤にしかできません。よけるだけなら、誤りでも1回の操作で戻ります。'],
        basis: [D('sp800-53', 'SI-3 Malicious Code Protection', '悪意のあるコードを入口と出口で見つけて取り除き、誤検知への対応も決めるよう求めます。', 'must', '誤検知への対応として、復元できる形を条件にしました。')], risk: '隔離の前に開いた人がいます。開いた記録から、端末と認証の確認へ進みます。' },
      lost: { n: 4, title: 'なくした端末は、業務の領域だけを消す', sum: '全体を消すのは、本人に確かめてから', decide: '認証をやり直し、業務のデータの領域を消します。端末の全体を消すのは、各社が本人と確かめた後です。', why: ['業務のデータの元は別の場所にあるので、消しても戻せます。私物や、保存していない作業は戻せません。'],
        basis: [D('sp800-53', 'AC-19 Access Control for Mobile Devices', '携帯する機器の設定と接続の条件を決め、接続を許可するよう求めます。', 'must', '消す範囲を2段に分けたのは、本教材の設計です。')], risk: '電源の切れた端末には、消す指示が届きません。中身の暗号化を前提にします。' },
      dlp: { n: 5, title: '自動で止めるのは、迷わない組み合わせだけ', sum: '印と宛先が、両方そろったとき', decide: '最も重い機密の印が付き、宛先が禁じた種類のときだけ自動で止めます。ほかは、本人に理由を書いてもらって通します。', why: ['広く止めると、利用者は別の道を探します。間違いの少ない条件に絞ることで、止まったときに納得してもらえる形にしました。'],
        basis: [D('sp800-53', 'AC-4 Information Flow Enforcement', '情報の流れを、決めたルールに基づいて許可し、実際に強制するよう求めます。', 'must', '強制する条件を、印と宛先の組にしたのは本教材の設計です。')], risk: '印の付いていない機密は通ります。[データの発見](foundation.html#pair-data)で、印の漏れを探します。' },
      bkup: { n: 6, title: 'バックアップだけは、解除も中央が行う', sum: '最後の砦は、別の人が守る', decide: '決めた条件がそろえば自動で遮断し、解除も中央が行います。各社は、業務への影響を伝え、条件づくりに加わります。', why: ['ここだけ例外にしたのは、攻撃者が各社の管理者になりすましている場合を考えたためです。その会社が解除できると、守りになりません。'],
        basis: [D('fsa-cyber', '2.3.3 データ保護（PDF 23ページ）', '同じネットワークの中のバックアップを探して消すランサムウェアを踏まえ、改ざんに耐える仕組みや、ネットワークから切り離した保管などを挙げます。', 'should', '日本の金融機関等に向けた文書です。各社の管理者から切り離す形は、本教材で足しました。'), O('解除の権限を中央に置くことは、本教材の設計です。')],
        alts: [{ opt: 'ほかの操作と同じく、各社が解除する', why: '業務への影響は早く戻せます。各社の管理者が侵害された場合に、攻撃者が自分で解除できてしまいます。' }], risk: '中央の担当が侵害されると、全社の備えに届きます。解除には二人の承認を求めます。' }
    },
    body: [
      { h: '事前に合意しておくこと' },
      { ol: ['中央が直接行ってよい操作の一覧と、操作ごとの戻し方', '各社が答えるまでの期限と、答えがないときの扱い', '誤って止めたときの連絡先と、費用の考え方'] },
      { p: '合意がないまま事案を迎えると、法務の確認だけで数時間が過ぎます。一覧はグループ内の委託の契約に付け、年に1回、机上の演習で使ってみます。止める手順は[止め方の順番](functions.html#ch-detect)につながります。' },
      { p: '演習では、夜中に答えが返ってこない場面を必ず入れます。期限を過ぎたら中央が動くのか、待ち続けるのか。ここが空白のままの一覧は、本番でも同じ所で止まります。' }
    ]
  });

  ARCH.sheet({
    id: 'tradeoffs', page: 'foundation', chapter: 'principles', no: 'A-08',
    title: 'ぶつかる要請には、1回だけ答えを決める', short: '6つの論点',
    lead: '認証でも監視でもバックアップでも、同じ言い合いが起きます。{{x1|集めれば強いが、止まると全社が止まる}}。論点ごとの答えを先に1つ決め、機能の図面はその答えを引きます。',
    overview: {
      title: '論点を先に決める理由', decide: '機能をまたいで現れる論点を集め、答えを1つずつ決めます。機能の担当は、その答えから始めます。',
      why: ['機能ごとに考えると、認証では「集める」、監視では「集めない」といった、理由の違う答えが並びます。後から見た人が、どの考えを取ったのか分からなくなります。'],
      basis: [O('論点の選び方と答えは、本教材の設計です。法令の解釈はしていません。')],
      alts: [{ opt: '機能ごとの図面の中で、その都度決める', why: '書く量は減ります。ただ、同じ問いに違う答えが並び、どれを正とするかを後で争うことになります。' }],
      risk: '答えが古くなっても、そのまま引かれ続けます。基盤を入れ替えるときと、大きな事案の後に見直します。'
    },
    figure: { type: 'matrix', cols: ['論点', '集めたい理由', '集めたくない理由', '本教材の答え'],
      rows: [
        { item: 'x1', ic: 'key_multiple', cells: ['X1 権限の集中', '弱い入口がなくなる', '止まれば全社が止まり、侵されれば全社に届く', '拠点を分け、管理者に中身を見せない'] },
        { item: 'x2', ic: 'flash', cells: ['X2 中央の直接の操作', '速い', '責任と規制は、現地にある', '自分の基盤の上の、戻せる操作だけ'] },
        { item: 'x3', ic: 'globe', cells: ['X3 情報の国外への集約', '横断の分析と AI が強くなる', '個人の情報と、従業員の監視に制約がある', '管理は1つ、データは地域。送るのは結果だけ'] },
        { item: 'x4', ic: 'gavel', cells: ['X4 現地の会社の責任', '中央がまとめて説明できる', '当局に説明するのは、現地の会社', 'グループ内の契約と、中央からの保証の報告'] },
        { item: 'x5', ic: 'person_wrench', cells: ['X5 AI と人の判断', '全社の情報から学べる', '誤りを正せるのは、現地の人', 'AI は案まで。実行は責任を負う人'] },
        { item: 'x6', ic: 'cloud', cells: ['X6 クラウドの契約の単位', '最上位で契約すれば、上限を一度に効かせられる', '各社の契約には、外から効かせられない', '契約に合わせ、効かせるか測るかを変える'] }
      ],
      note: '行を選ぶと、理由と残る危険が出ます。' },
    items: {
      x1: { title: '集める代わりに、分けて置き、見張る', decide: '基盤は集めます。その代わり、拠点を分け、管理者から中身を遠ざけ、管理の操作を別の担当が保全します。',
        why: ['集めないほうが安全だという考えも成り立ちます。それでも集めるほうを選んだのは、会社の数だけ弱い入口が残る危険のほうが、確実に起きると見たためです。'],
        basis: [
          D('sp800-207', '5.1節（PDF 37ページ）', '判定の部品は正しく設定し、見張らなければならず、設定の変更は記録して監査の対象にするとします。', 'must', '原文は must で書いています。別の担当が保全することは、本教材で足しました。', { q: 'any configuration changes must be logged and subject to audit' }),
          D('sp800-207', '5.2節（PDF 37ページ）', '強制の場所を複数の拠点に置くことなどで、停止の危険を和らげられるとします。なくせはしないとします。', 'may', '拠点を分ける根拠です。')
        ],
        alts: [{ opt: '会社ごとに基盤を持ち、互いに信頼関係でつなぐ', why: '一度に止まる範囲は小さくなります。会社どうしのつながりが少なく、各社に専任がいるなら選べます。' }], risk: '同じ製品の欠陥は、拠点を分けても一度に現れます。緊急用のアカウントを、別の仕組みで用意します。' },
      x2: { title: '直接の操作は、自分の基盤の上だけにする', decide: '[戻せる操作の一覧](foundation.html#direct-action)に載せたものだけを、中央がすぐ行います。', why: ['「緊急なら何でもよい」とすると、平時に合意が取れません。一覧にすることで、各社が事前に反対できるようにしました。'],
        basis: [O('線の引き方は、本教材の設計です。')], alts: [{ opt: '緊急と判断したら、中央が何でも操作できるようにする', why: '動きは速くなります。ただ、平時に合意を取れず、事後に責任でもめます。' }], risk: '一覧にない事態が必ず起きます。その場で決める人の名前も書いておきます。' },
      x3: { title: '結果だけを集め、元の記録は動かさない', decide: '中央へ送るのは、警報・置き換えた識別子・指標に限ります。', why: ['AI に学ばせるために集めたい、という要望は強くなっています。学習の元に個人の記録を使うかは、便利さとは別に決める事柄だと考え、既定では送らない形にしました。'],
        basis: [D('sp800-53', 'SA-9(5) Processing, Storage, and Service Location', '処理と保存の場所を、決めた条件で限るよう求める、追加の管理策です。', 'must', '置き場所を条件にする根拠です。'), { open: '中国・米国など、[F-22 の表](functions.html#det-choice/law)にない国の法令と、業種ごとの決まりは、本文を確かめていません。対象の国では、専門家に確かめてください。' }], read: '国外への移転の条件は [F-22](functions.html#det-choice/law)、働く人の行動を調べるときの決まりは [F-65](functions.html#dat-dlp/act) に、読んだ条文の要旨をまとめました。どちらも国ごとに違うため、いちばん動かすデータが少ない形を既定にしました。', risk: '識別子を置き換えても、ほかの情報と合わせると本人が分かることがあります。対応表は拠点に残します。' },
      x4: { title: 'グループの中でも、委託として書面にする', decide: '中央が各社に提供する基盤は、グループ内の委託の契約を結び、中央が統制の状況を定期に報告します。', why: ['身内だからと省くと、当局に「だれが管理しているのか」を示せません。現地の会社が、中央を監督できる形にしておきます。'],
        basis: [D('sp800-53', 'CA-3 Information Exchange', 'システムの間でやり取りするときは、合意の文書を作り、それぞれの責任とセキュリティの条件を書くよう求めます。', 'must', 'システムの間の合意を、会社の間の契約に広げて当てました。')], risk: '契約書だけが整い、実態が違うことがあります。報告に、抜き取りの結果を付けます。' },
      x5: { title: 'AI は案まで、実行は責任を負う人が決める', decide: 'AI は警報の下調べと案づくりに使い、実行するかは人が決めます。却下した理由も残し、次の案に生かします。', why: ['AI の案が正しいかを確かめられるのは、業務を知る人です。戻せる操作でも、自動で行うのは条件を人が書いたものに限りました。'],
        basis: [O('AI の扱いは、本教材の設計です。')], alts: [{ opt: '戻せる操作は、AI に実行まで任せる', why: '速さでは勝ります。案の正しさを数か月分の記録で確かめた後なら、範囲を絞って始められます。' }], risk: '案が続けて正しいと、人は確かめなくなります。わざと誤った案を混ぜて、確かめているかを見ます。' },
      x6: { title: 'クラウドの上限は、契約の形で決まる', decide: 'グループの契約なら、中央が上限を直接効かせます。各社の契約なら、中央は基準を渡して測るまでにします。', why: ['上限を効かせられるのは、契約の最上位にいる組織だけです。技術の問題に見えて、実は契約の問題なので、早いうちに契約の一覧を作ります。'],
        basis: [D('aws-scp', 'SCP の説明（冒頭）', '組織に属するアカウントの利用者とロールについて、使える権限の上限を中央で管理できるとします。すべての機能を有効にした組織でだけ使えます。', 'info', '組織に入っていないアカウントには効かない、と読みました。', { q: 'SCPs are available only in an organization that has all features enabled' })],
        alts: [{ opt: '契約が違っても、中央の組織に全部を移す', why: 'いちばん確実です。請求と、契約の割引の条件を先に確かめます。' }], risk: '各社が自分で新しい契約を作ると、見えなくなります。支払いの記録から、知らない契約を探します。' }
    },
    body: [
      { h: '機能の図面での使い方' },
      { p: '機能の図面で迷ったら、この表に戻ります。たとえば「記録を中央に集めたい」という案は、{{x3|X3}} の答えに反します。反する案を選ぶときは、表の答えを変えるのか、その機能だけの例外にするのかを、先に決めてください。' },
      { p: '6つの答えは、互いに支え合っています。{{x1|X1}} で集めることを選んだので、{{x2|X2}} の線引きと {{x4|X4}} の契約が要ります。1つだけを取り出すと、弱点の手当てが抜けます。' }
    ]
  });

  ARCH.sheet({
    id: 'sample-group', page: 'foundation', chapter: 'principles', no: 'A-09',
    title: '業態が違うと、各社に残す判断も変わる', short: '架空のグループ',
    lead: '図面の例は、架空のグループを使います。中央の下に、製造・金融サービス・小売・販売の会社があり、日本・欧州・米州・中国・東南アジアで動きます。基盤は同じでも、{{g-mfg|工場}}と{{g-fin|金融}}では、各社に残す判断が違います。',
    overview: {
      title: '例の置き方', decide: 'わざと性質の違う会社を並べ、同じ分担がどこで合わなくなるかを見られるようにしました。',
      why: ['似た会社だけの例では、どんな設計でもうまくいきます。工場、規制業種、大量の会員の ID という、ぶつかりやすい組み合わせを選びました。'],
      basis: [O('グループも会社も架空です。実在の組織を表していません。'), D('sp800-39', '2章（PDF 22ページ）', '下の組織に、どの程度の自主性を認めるかを、組織として示すとします。', 'info', '会社ごとに自主性の度合いを変え、明文にする根拠にしました。')],
      alts: [{ opt: '実在の業界の平均に近い、1つの会社で考える', why: '話は短くなります。ただ、会社どうしで分担がぶつかる場面が出てこず、統治の難しさが見えません。' }],
      risk: '例に引きずられると、自社の事情を見落とします。まず自社の会社を、この4つのどれに近いかで並べてみてください。'
    },
    figure: { type: 'views', views: [
      { t: '会社の並び', figure: { w: 860, h: 440,
        zones: [
          { id: 'g-c', x: 8, y: 98, w: 204, h: 244, t: '中央（日本）', ic: 'briefcase', tone: 'central', item: 'g-shared' },
          { id: 'g-e', x: 330, y: 8, w: 522, h: 424, t: '各社', ic: 'building_multiple' }
        ],
        nodes: [
          { id: 'ciso', x: 30, y: 134, w: 160, h: 84, t: 'グループの CISO 室', s: '基準と監督', ic: 'person_board', p: ['p-ciso', 'p-std'], item: 'g-shared' },
          { id: 'itss', x: 30, y: 246, w: 160, h: 84, t: 'IT の共通サービス', s: '共通の基盤を運用する', ic: 'server_multiple', p: ['idp', 'siem', 'asset'], item: 'g-shared' },
          { id: 'mfg', x: 352, y: 40, w: 236, h: 84, t: '製造の会社', s: '日本・中国・東南アジア', ic: 'building_factory', item: 'g-mfg' },
          { id: 'fin', x: 352, y: 138, w: 236, h: 84, t: '金融サービスの会社', s: '日本。規制業種', ic: 'building_bank', item: 'g-fin' },
          { id: 'ret', x: 352, y: 236, w: 236, h: 84, t: '小売の会社', s: '日本・欧州。通信販売も行う', ic: 'person_heart', item: 'g-ret' },
          { id: 'sal', x: 352, y: 334, w: 236, h: 84, t: '販売の会社', s: '米州。専任の担当はいない', ic: 'people', item: 'g-sal' },
          { id: 'x-ot', x: 688, y: 40, w: 150, h: 84, t: 'OT（工場など）', s: '工場の設備', ic: 'developer_board', p: 'e-ot', item: 'g-mfg' },
          { id: 'x-reg', x: 688, y: 138, w: 150, h: 84, t: '規制当局', s: '説明するのは現地', ic: 'building_government', p: 'p-regul', item: 'g-fin' },
          { id: 'x-cust', x: 688, y: 236, w: 150, h: 84, t: '顧客の認証', s: '会員の ID', ic: 'person_passkey', p: 'ciam', item: 'g-ret' }
        ],
        edges: [
          { from: 'itss', to: 'g-e', kind: 'mgmt', lab: 'HTTPS', if: 'gbase', fs: 'r', ts: 'l', fp: .4 },
          { from: 'ciso', to: 'g-e', kind: 'mgmt', if: 'gstd', fs: 'r', ts: 'l', fp: .5, tp: .4 },
          { from: 'mfg', to: 'x-ot', kind: 'data', lab: 'HTTPS', if: 'gmes' },
          { from: 'fin', to: 'x-reg', kind: 'auth', lab: 'HTTPS', if: 'grep' },
          { from: 'ret', to: 'x-cust', kind: 'auth', lab: 'OIDC', if: 'gmem' }
        ],
        ifs: {
          gbase: I('HTTPS', 'ctl', '認証・監視・点検の基盤の提供', 'TLS と、会社ごとの管理者の権限', '常時', '会社ごとに作らず、同じ水準を渡すためです。'),
          gstd: I('HTTPS', 'info', '基準と、測った結果', '各社の責任者だけが見られる画面', '改版のときと、毎月', '紙で配らず、最新の版と自社の状態を同じ画面で見せます。'),
          gmes: I('HTTPS', 'biz', '生産の計画と、実績', '間の区画で一度止め、機器と人を認証', '毎日', '設備の通信を、事務の側へ出さないためです。'),
          grep: I('HTTPS', 'info', '事案の報告と、管理の状況', '当局の定める方法', '事案のときと、定期', '報告の責任は、現地の会社にあります。中央は材料を出します。'),
          gmem: I('OIDC', 'id', '会員のログインの結果', 'パスキーか、追加の確認', 'ログインのたび', '社員の基盤と分け、会員の側の攻撃を社員に届かせません。')
        },
        legend: { mgmt: '基準と基盤の提供', auth: '外との関係', data: '業務の通信' },
        note: '架空のグループです。「IT の共通サービス」は別の会社にすることもありますが、本教材では中央に含めて書きます。' } },
      { t: '業態の違い', figure: { type: 'matrix', cols: ['業態', '認証と ID', '監視と対応', '各社に残す判断'], rows: [
        { item: 'g-mfg', ic: 'building_factory', cells: ['製造', '共用の端末と、保守の人の ID を分ける', '工場は、事務と別の監視にする', '生産を止めるか。設備の構成'] },
        { item: 'g-fin', ic: 'building_bank', cells: ['金融サービス', '強い認証と、厳しい特権の承認を足す', '当局への報告の期限に合わせる', '当局への説明、業務を続けるか'] },
        { item: 'g-ret', ic: 'person_heart', cells: ['小売・通信販売', '会員の ID は、社員と別の基盤', '不正な注文と、乗っ取りを見張る', '会員の同意と保存の期間、決済'] },
        { item: 'g-shared', ic: 'server_multiple', cells: ['IT の共通サービス', '基盤の管理者の権限を、細かく分ける', '管理の操作を、別の人が見る', 'なし（中央の基盤を動かす立場）'] }
      ], note: '販売の会社は共通の形をそのまま使うため、この表には載せていません。' } }
    ] },
    items: {
      'g-shared': { n: 1, title: '基盤を動かす部門を、いちばん厳しく見る', sum: '基準を作る人と、動かす人を分ける', decide: '基準を作る CISO 室と、基盤を動かす部門を分けます。管理の操作は、別の担当が見ます。',
        why: ['全社に届く権限を持つのは、この部門です。身内の基盤を動かす人が自分で採点する形を避けました。'],
        basis: [D('sp800-53', 'AU-9(4) Access by Subset of Privileged Users', '記録の仕組みを管理する権限を、特権のある利用者のうちの一部に限るよう求める、追加の管理策です。', 'must', '基盤の管理者自身の記録を、その人が消せない形にしました。')],
        alts: [{ opt: '共通の基盤の運用を、外部に委託する', why: '人を集めやすい形です。その場合も、記録の保全と監督は中央に残します。' }], risk: '小さい組織では、人が足りず兼任になります。兼任のときは、記録を外部の担当に見てもらいます。' },
      'g-mfg': { n: 2, title: '工場は、止める判断を現場に残す', sum: '設備の事情を知るのは現場だけ', decide: '工場の設備は事務の監視と分け、止めるかどうかは工場が決めます。',
        why: ['動いている設備を遠くから止めると、人がけがをするおそれがあります。中央の「止めたほうが安全」が、現場では逆になることを前提にしました。'],
        basis: [D('sp800-82', 'エグゼクティブサマリー（PDF 19ページ）', '事務のネットワークと OT で、認証の仕組みと資格情報を分けることなどを挙げます。', 'may', '認証だけでなく、監視と判断も分ける形へ広げました。')],
        alts: [{ opt: '事務と同じ監視に入れる', why: '画面は1つになります。能動的に調べる道具が設備を止めるおそれがあるため、受け身の見張りだけをつなぎます。' }], risk: '現場の判断が遅れると、事務の側へ広がります。間の区画で切れるようにします。詳しくは[事業の特性](industries.html)で扱います。' },
      'g-fin': { n: 3, title: '金融は、説明の責任を現地に残す', sum: '基盤は借りても、説明は自分で', decide: '共通の基盤を使っても、当局への説明と報告、業務を続ける判断は、その会社が行います。',
        why: ['中央の基盤は、この会社から見ると委託先です。委託しても責任は移らないという前提で、材料を出す役を中央に置きました。'],
        basis: [D('fsa-cyber', '1.2.1節（PDF 5ページ）', '傘下の会社の違いを踏まえつつ、グループとして整合性のある態勢を整えることを求めています。', 'should', '日本の金融機関等に向けた文書です。「整合性」を、基盤の共有と責任の明確化で満たす形にしました。')],
        alts: [{ opt: '金融だけ、基盤も別に持つ', why: '説明は簡単になります。別の基盤を同じ水準で運用できる人がいるかで決めます。' }], risk: '中央の障害で、報告の期限を守れないおそれがあります。報告に要る記録は、写しを手元に置きます。' },
      'g-ret': { n: 4, title: '会員の ID は、社員の基盤に入れない', sum: '数も、攻撃の種類も違う', decide: '会員の認証は、業態ごとに別の基盤にします。',
        why: ['会員の側には、漏れたパスワードを試す攻撃が毎日届きます。社員と同じ基盤にすると、その負荷と危険が社員の仕事に届きます。'],
        basis: [D('sp800-53', 'IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別して認証するよう求めます。', 'must', '社員向けの管理策（IA-2）と別に置かれていることを、基盤を分ける考えの手がかりにしました。分けることまでは求めていません。')],
        alts: [{ opt: '会員の ID を、グループで1つにまとめる', why: '会員には便利です。同意の範囲が業態で違うため、まとめるときは同意を取り直します。' }], risk: '基盤が分かれると、守りの水準がずれます。攻撃の情報は、両方で共有します。' },
      'g-sal': { n: 5, title: '専任のいない会社の分は、中央が引き受ける', sum: '共通の形を、そのまま使う', decide: '販売の会社は共通の基盤に収め、日々の運用も中央が代わります。',
        why: ['専任を置けない会社に「自分でやること」を残しても、行われません。残すのは、業務への影響を伝える役だけにしました。'],
        basis: [D('sp800-61', '2.2節（PDF 15ページ）', '事案に当たる人は、社内だけでなく、親会社などから必要なときに頼む形もあるとします。', 'info', '運用の全体を引き受ける形に広げたのは、本教材の設計です。')], risk: '任せきりになり、会社の側に分かる人がいなくなります。責任者を1人決め、年に1回の演習に出てもらいます。' }
    },
    body: [
      { h: '自社の並びを作る' },
      { p: '会社の数が多いときは、全部を書く必要はありません。「工場などの設備を持つ」「当局に説明する義務がある」「多数の顧客の ID を持つ」「専任がいない」の4つの問いで分ければ、分担を変えるべき会社が見えてきます。' },
      { p: 'どれにも当たらない会社は、{{g-sal|共通の形}}から始められます。2つ以上に当たる会社は、[会社の力と危険で変える接続](foundation.html#connect-grid)の表で、関わりの深さを決めてください。' }
    ]
  });

  /* ───────── 全体の構成 ───────── */
  const at = (x, r, w = 124, h = 76, y0 = 40, pitch = 92) => ({ x, y: y0 + r * pitch, w, h });
  /* 何度も使うつなぎ方 */
  const L = {
    scim: I('SCIM', 'id', 'アカウントの作成・変更・停止と、グループ', 'TLS と、配る側だけの許可', '人事の変化のたび', '止めるところまで、どのサービスにも同じ方法で届けるためです。'),
    saml: I('SAML', 'id', '認証の結果と、グループ', '基盤の署名。期限を短くする', 'ログインのたび', 'クラウドの管理画面と SaaS が広く受ける方式です。', '結果は、利用者のブラウザを通って届く'),
    oidc: I('OIDC', 'id', '本人の確認の要求と、端末の証明書', '多要素認証。端末の状態も確かめる', 'ログインのたび', '画面と API の両方に使え、社員のアプリが選びやすい方式です。'),
    app: I('HTTPS', 'biz', '業務の画面とデータ', 'TLS。入口を通った通信だけを受ける', '常時', '業務のアプリの多くが受ける方式です。'),
    syslog: I('syslog', 'log', '操作と通信の記録', 'TLS で送る。書き込みだけの権限', '常時', 'サーバと機器が広く出せる方式です。形は中継でそろえます。'),
    up: I('HTTPS', 'log', '形をそろえた記録', 'TLS と、中継ごとの証明書', '常時', '外へ張るのを中継だけにすると、出口の許可が1行で済みます。', '各社の側から張る'),
    ssh: I('SSH', 'ctl', '管理の命令と、その結果', '資格情報は中継が差し込む。録画する', '作業の間', 'サーバの管理で標準の方式です。Windows には、同じ中継で画面の転送を使います。'),
    scan: I('SSH', 'info', 'OS とソフトの版、設定の読み取り', '走査用の読み取りの権限を、特権の中継から借りる', '週に1回と、急ぎのとき', '外から見るだけでは、入っているソフトの版が分かりません。'),
    sql: I('SQL', 'biz', '業務のデータの読み書き', 'TLS と、アプリごとの DB の権限', '常時', 'アプリから DB へは、決めた宛先だけを通します。'),
    pull: I('HTTPS', 'log', '操作の記録', '読み取りだけの権限', '数分ごと', 'SaaS とクラウドは、API で取りに行く形が標準です。', '取りに行く側が張る'),
    pdp: I('HTTPS', 'id', 'だれが・何に・何をしたいか。戻りは可否', '相互の証明書', '操作のたび', 'アプリの中に判定を書かずに済み、ルールを変えてもアプリを作り直しません。'),
    role: I('HTTPS', 'ctl', '期限つきの役割の貸し出し', '申請と承認。操作を記録する', '作業のたび', '常に持つ管理者の権限を、なくすためです。'),
    copy: I('HTTPS', 'biz', '業務のデータとシステムの写し', '本番とは別の認証。書き込みだけ', '毎日と、重要なものは短い間隔', '本番の管理者が奪われても、写しを消せないようにします。'),
    read: I('HTTPS', 'info', '構成と設定の一覧', '読み取りだけの役割', '変わるたびと、毎日', 'エージェントを入れずに、全体を同じ物差しで見られます。', '点検する側が張る')
  };

  ARCH.sheet({
    id: 'mgmt-paths', page: 'foundation', chapter: 'whole', no: 'A-10',
    title: '管理と記録は、置き場所ごとに通り道を変える', short: '管理の経路',
    lead: '利用者の通信だけを描いた図では、守る側の道が見えません。端末、SaaS とクラウド、オンプレ、特性のある区画の順に、{{m-id|ID}}・{{m-log|記録}}・{{m-priv|特権}}がどこを通るかを並べます。',
    overview: {
      title: '経路の決め方', decide: 'SaaS とクラウドへは、中央から API で届けます。オンプレは、各社に置いた部品が内側から外へ張ります。特性のある区画は、一方向にするか、区画の中で閉じます。',
      why: ['中央から各社のオンプレへ入る穴を開けると、中央が侵されたときに全社へ入られます。向きを逆にして、各社の側から張る形にそろえました。', '管理の道は、業務の道より強い権限を運びます。業務の図に「管理」と1本の線で描いて済ませると、ここの弱点を見落とします。'],
      basis: [
        D('sp800-207', '3.4.1節 5項（PDF 30ページ）', '業務の通信と、制御の通信を、論理的に分けるとします。', 'info', '条件の一覧に書かれた文です。管理と記録の道を、業務の道と別に描く理由にしました。', { q: 'The data plane and control plane are logically separate' }),
        D('sp800-53', 'SC-7(5) Deny by Default — Allow by Exception', '通信を原則として断り、例外として許すよう求める、追加の管理策です。', 'must', 'オンプレでは、外から内への許可を0件にし、内から外への決めた宛先だけを例外にしました。')
      ],
      risk: '内側から張る接続も、いったんつながれば両方向に情報が流れます。中央から送れる指示の種類を、各社の側の部品で絞ります。'
    },
    figure: { type: 'views', views: [
      { t: '端末', figure: { w: 860, h: 412,
        zones: [
          { id: 'a1', x: 8, y: 8, w: 180, h: 396, t: '端末', ic: 'laptop_person', item: 'm-end' },
          { id: 'a2', x: 310, y: 8, w: 200, h: 396, t: '中央の入口と管理', ic: 'globe_shield', tone: 'central' },
          { id: 'a3', x: 652, y: 8, w: 200, h: 396, t: '記録と鍵（地域の拠点）', ic: 'data_bar_vertical', tone: 'central' }
        ],
        nodes: [
          { id: 'a-man', ...at(26, 0, 144), t: '中央管理の端末', ic: 'laptop_person', p: 'u-managed', item: 'm-end' },
          { id: 'a-dep', ...at(26, 1, 144), t: '業務部門の端末', ic: 'laptop', p: 'u-dept', item: 'm-end' },
          { id: 'a-ven', ...at(26, 2, 144), t: '委託先の端末', ic: 'people_team', p: 'u-vendor', item: 'm-end' },
          { id: 'a-adm', ...at(26, 3, 144), t: '管理用の端末', ic: 'person_wrench', p: 'u-admin', item: 'm-priv' },
          { id: 'a-uem', ...at(330, 0, 160), t: '端末の管理', s: '設定と検知のソフト', ic: 'laptop_shield', p: 'p-uem', item: 'm-end' },
          { id: 'a-idp', ...at(330, 1, 160), t: '認証基盤', s: '状態を条件に使う', ic: 'person_key', p: 'idp', item: 'm-id' },
          { id: 'a-vdi', ...at(330, 2, 160), t: '画面転送の入口', s: '委託先はここだけ', ic: 'desktop', p: 'vdi', item: 'm-end' },
          { id: 'a-pam', ...at(330, 3, 160), t: '特権の中継', s: '中継して録画する', ic: 'key_multiple', p: 'pam', item: 'm-priv' },
          { id: 'a-key', ...at(672, 0, 160), t: '鍵の管理', s: '端末の回復の鍵', ic: 'key', p: 'p-kms', item: 'm-key' },
          { id: 'a-siem', ...at(672, 2, 160), t: '記録の保管と検知', s: '入口の記録も集まる', ic: 'data_bar_vertical', p: 'siem', item: 'm-log' }
        ],
        edges: [
          { from: 'a-man', to: 'a-uem', kind: 'mgmt', lab: 'HTTPS', if: 'uem' },
          { from: 'a-dep', to: 'a-idp', kind: 'auth', lab: 'OIDC', if: 'oidc' },
          { from: 'a-ven', to: 'a-vdi', kind: 'data', lab: 'HTTPS', if: 'scr' },
          { from: 'a-adm', to: 'a-pam', kind: 'data', lab: 'HTTPS', if: 'adm' },
          { from: 'a-uem', to: 'a-key', kind: 'mgmt', lab: 'HTTPS', if: 'rec' },
          { from: 'a-uem', to: 'a-idp', kind: 'auth', if: 'state', fs: 'b', ts: 't' },
          { from: 'a-idp', to: 'a-siem', kind: 'mgmt', if: 'elog', mid: 582, tp: .25 },
          { from: 'a-vdi', to: 'a-siem', kind: 'mgmt', lab: 'HTTPS', if: 'elog' },
          { from: 'a-pam', to: 'a-siem', kind: 'mgmt', if: 'elog', mid: 582, tp: .75 }
        ],
        ifs: {
          oidc: L.oidc,
          uem: I('HTTPS', 'ctl', '設定と更新、隔離の指示。戻りは状態と検知の記録', '端末ごとの証明書', '常時', '社外の端末からも届くように、端末の側から張ります。', '指示も、端末が張った接続で返る'),
          scr: I('HTTPS', 'biz', '画面と、操作の入力だけ', '相手の会社の ID を連携。貼り付けを止める', '作業の間', '管理できない端末に、データを渡さないためです。'),
          adm: I('HTTPS', 'ctl', '管理の作業の申請と、操作', '多要素認証と、承認', '作業のたび', '管理の操作を、1つの入口に集めます。'),
          rec: I('HTTPS', 'ctl', 'ディスクを開くための回復の鍵', 'TLS と、管理の側だけの許可', '端末を配るとき', '端末が壊れても、中身を取り出せるようにします。'),
          state: I('CAEP', 'id', '端末が条件を満たすかの変化', '送り手の署名', '変化のたび', 'ログインの後に状態が悪くなった端末を、その場で外すためです。'),
          elog: I('HTTPS', 'log', '認証・操作・端末の検知の記録', '読み取りの権限', '常時', '委託先の端末は中を見られないので、入口の側の記録で補います。')
        },
        legend: { mgmt: '管理と記録', auth: '認証と、端末の状態', data: '利用者の接続' },
        note: '中央管理の端末も、ログインでは認証基盤を使います。線が重なるため、業務部門の端末の線だけを描きました。端末の種類ごとの認証は[認証の図](foundation.html#pair-authn)にあります。' } },
      { t: 'クラウド', figure: { w: 860, h: 474,
        zones: [
          { id: 'b1', x: 8, y: 8, w: 180, h: 458, t: 'SaaS', ic: 'apps' },
          { id: 'b2', x: 318, y: 8, w: 224, h: 458, t: '中央の管理', ic: 'briefcase', tone: 'central' },
          { id: 'b3', x: 672, y: 8, w: 180, h: 458, t: 'クラウドの組織', ic: 'cloud' }
        ],
        nodes: [
          { id: 'b-iga', x: 340, y: 40, w: 180, h: 70, t: 'ID の台帳', s: '役割とグループを配る', ic: 'person_board', p: 'iga', item: 'm-id' },
          { id: 'b-idp', x: 340, y: 124, w: 180, h: 70, t: '認証基盤', s: '全員がここで確かめる', ic: 'person_key', p: 'idp', item: 'm-id' },
          { id: 'b-chk', x: 340, y: 208, w: 180, h: 70, t: '設定の点検', s: '読むだけ。直すのは各社', ic: 'cloud_checkmark', p: 'p-cspm', item: 'm-set' },
          { id: 'b-log', x: 340, y: 292, w: 180, h: 70, t: '記録の保管と検知', s: 'API で取りに行く', ic: 'data_bar_vertical', p: 'siem', item: 'm-log' },
          { id: 'b-jit', x: 340, y: 376, w: 180, h: 70, t: '期限つきの昇格', s: '常時の管理者を置かない', ic: 'key_multiple', p: 'p-jit', item: 'm-priv' },
          { id: 'b-hr', x: 28, y: 124, w: 140, h: 76, t: '人事・会計', ic: 'people', p: 'p-hr' },
          { id: 'b-of', x: 28, y: 240, w: 140, h: 76, t: '文書と会議', ic: 'apps', p: 'p-office' },
          { id: 'b-ac', x: 692, y: 108, w: 140, h: 76, t: '各社のアカウント', ic: 'cloud', p: 'p-acct' },
          { id: 'b-im', x: 692, y: 326, w: 140, h: 76, t: '消せない写し', ic: 'vault', p: 'p-immut', item: 'm-key' }
        ],
        edges: [
          { from: 'b-iga', to: 'b1', kind: 'auth', lab: 'SCIM', if: 'scim' }, { from: 'b-iga', to: 'b3', kind: 'auth', lab: 'SCIM', if: 'scim' },
          { from: 'b-idp', to: 'b1', kind: 'auth', lab: 'SAML', if: 'saml' }, { from: 'b-idp', to: 'b3', kind: 'auth', lab: 'SAML', if: 'saml' },
          { from: 'b-chk', to: 'b1', kind: 'mgmt', lab: 'HTTPS', if: 'read' }, { from: 'b-chk', to: 'b3', kind: 'mgmt', lab: 'HTTPS', if: 'read' },
          { from: 'b-log', to: 'b1', kind: 'mgmt', lab: 'HTTPS', if: 'pull' }, { from: 'b-log', to: 'b3', kind: 'mgmt', lab: 'HTTPS', if: 'pull' },
          { from: 'b-jit', to: 'b1', kind: 'data', lab: 'HTTPS', if: 'role' }, { from: 'b-jit', to: 'b3', kind: 'data', lab: 'HTTPS', if: 'role' },
          { from: 'b-ac', to: 'b-im', kind: 'mgmt', if: 'copy' }
        ],
        ifs: { scim: L.scim, saml: L.saml, read: L.read, pull: L.pull, role: L.role, copy: L.copy },
        legend: { auth: 'ID と認証', mgmt: '点検・記録・写し', data: '特権の貸し出し' },
        note: '区画の枠につないだ線は、その区画の全体に効きます。SCIM に対応しないサービスは、依頼のチケットで登録と停止を行い、毎日突き合わせます。' } },
      { t: 'オンプレ', figure: { w: 860, h: 566,
        zones: [
          { id: 'c1', x: 8, y: 8, w: 200, h: 550, t: '中央の管理', ic: 'briefcase', tone: 'central' },
          { id: 'c2', x: 330, y: 8, w: 200, h: 550, t: '各社に置く部品', ic: 'settings', item: 'm-out', tx: 364 },
          { id: 'c3', x: 652, y: 8, w: 200, h: 550, t: 'サーバの区画', ic: 'server_multiple' }
        ],
        nodes: [
          { id: 'c-iga', x: 26, y: 40, w: 164, h: 72, t: 'ID の台帳', ic: 'person_board', p: 'iga', item: 'm-id' },
          { id: 'c-pol', x: 26, y: 126, w: 164, h: 72, t: 'ルールの置き場所', ic: 'document_checkmark', p: 'policy', item: 'm-set' },
          { id: 'c-weak', x: 26, y: 212, w: 164, h: 72, t: '弱点の点検', ic: 'bug', p: 's-weak', item: 'm-set' },
          { id: 'c-siem', x: 26, y: 298, w: 164, h: 72, t: '記録の保管と検知', ic: 'data_bar_vertical', p: 'siem', item: 'm-log' },
          { id: 'c-pam', x: 26, y: 384, w: 164, h: 72, t: '特権の中継', ic: 'key_multiple', p: 'pam', item: 'm-priv' },
          { id: 'c-imm', x: 26, y: 470, w: 164, h: 72, t: '消せない写し', ic: 'vault', p: 'p-immut', item: 'm-key' },
          { id: 'c-con', x: 348, y: 40, w: 164, h: 72, t: '台帳のコネクタ', s: '指示を受けて書く', ic: 'plug_connected', p: ['p-idreg'], item: 'm-id' },
          { id: 'c-pdp', x: 348, y: 126, w: 164, h: 72, t: '許すかの判定', s: 'ルールの写しを持つ', ic: 'scales', p: 'p-pdp', item: 'm-set' },
          { id: 'c-eng', x: 348, y: 212, w: 164, h: 72, t: '走査のエンジン', ic: 'document_search', p: ['p-vuln'], item: 'm-set' },
          { id: 'c-fwd', x: 348, y: 298, w: 164, h: 72, t: '記録の中継', s: 'ためてから送る', ic: 'arrow_sync', p: 'p-fwd', item: 'm-log' },
          { id: 'c-jump', x: 348, y: 384, w: 164, h: 72, t: '踏み台', s: '操作を録画する', ic: 'desktop', p: ['p-relay', 'p-video'], item: 'm-priv' },
          { id: 'c-bk', x: 348, y: 470, w: 164, h: 72, t: 'バックアップ', ic: 'arrow_undo', p: 'p-backup', item: 'm-key' },
          { id: 'c-ad', x: 670, y: 40, w: 164, h: 72, t: '社内の認証', ic: 'person_key', p: 'p-ad', item: 'm-id' },
          { id: 'c-app', x: 670, y: 126, w: 164, h: 72, t: '業務アプリ', ic: 'apps', p: 'p-bizapp' },
          { id: 'c-db', x: 670, y: 341, w: 164, h: 72, t: '業務の DB', ic: 'database', p: 'p-bizdb' }
        ],
        edges: [
          { from: 'c-con', to: 'c-iga', kind: 'auth', lab: 'HTTPS', if: 'con' }, { from: 'c-con', to: 'c-ad', kind: 'auth', lab: 'LDAP', if: 'ldap' },
          { from: 'c-pdp', to: 'c-pol', kind: 'auth', lab: 'HTTPS', if: 'rule' }, { from: 'c-app', to: 'c-pdp', kind: 'auth', lab: 'HTTPS', if: 'pdp' },
          { from: 'c-eng', to: 'c-weak', kind: 'mgmt', lab: 'HTTPS', if: 'res' }, { from: 'c-eng', to: 'c3', kind: 'mgmt', lab: 'SSH', if: 'scan' },
          { from: 'c-fwd', to: 'c-siem', kind: 'mgmt', lab: 'HTTPS', if: 'up' }, { from: 'c3', to: 'c-fwd', kind: 'mgmt', lab: 'syslog', if: 'syslog', tp: .3, fp: .574 },
          { from: 'c-jump', to: 'c-pam', kind: 'data', lab: 'HTTPS', if: 'jump' }, { from: 'c-jump', to: 'c3', kind: 'data', lab: 'SSH', if: 'ssh' },
          { from: 'c-bk', to: 'c-imm', kind: 'mgmt', lab: 'HTTPS', if: 'copy' }, { from: 'c-bk', to: 'c3', kind: 'mgmt', lab: 'SMB', if: 'take' }
        ],
        ifs: {
          con: I('HTTPS', 'id', '作る・止める指示の受け取りと、いまの一覧の返送', 'コネクタごとの証明書', '数分ごと', '中央から入る穴を開けずに、指示を受け取るためです。', '各社の側から張り、指示は応答で届く'),
          ldap: I('LDAP', 'id', '社内のアカウントの作成と停止', 'TLS と、書ける範囲を絞ったアカウント', '変化のたび', '社内の認証の台帳が受ける、標準の方式です。'),
          rule: I('HTTPS', 'ctl', 'アクセスのルールと、版の番号', 'TLS と証明書', '変わったとき', '切れても、最後に受け取った版で判定を続けられます。', '各社の側から取りに行く'),
          pdp: L.pdp, scan: L.scan, up: L.up, syslog: L.syslog, ssh: L.ssh, copy: L.copy,
          res: I('HTTPS', 'info', '見つけた弱点と、機器の一覧', 'エンジンごとの証明書', '走査のたび', '結果だけを中央に集め、走査の通信は各社の中に閉じます。', '各社の側から張る'),
          jump: I('HTTPS', 'ctl', '承認された作業の受け取りと、録画', '踏み台ごとの証明書', '作業のたび', '資格情報は中央の保管庫に置き、踏み台には残しません。', '各社の側から張る'),
          take: I('SMB', 'biz', 'ファイルとイメージの取得。DB は製品の方式で取る', '取得用の読み取りの権限', '毎日', '区画の全体を、同じ手順で写します。')
        },
        legend: { auth: 'ID と判定', mgmt: '点検・記録・写し', data: '特権の操作' },
        note: '真ん中の部品は、中央が用意し、各社の管理の区画に置きます。左へ向かう線は、すべて各社の側から張ります。端末の管理は「端末」の図にあります。' } },
      { t: '特性の区画', figure: { w: 860, h: 412,
        zones: [
          { id: 'd1', x: 8, y: 8, w: 200, h: 396, t: '中央と各社の管理', ic: 'briefcase', tone: 'central' },
          { id: 'd2', x: 330, y: 8, w: 200, h: 396, t: '間に置く部品', ic: 'shield_keyhole', item: 'm-special' },
          { id: 'd3', x: 652, y: 8, w: 200, h: 396, t: '特性のある区画', ic: 'vault' }
        ],
        nodes: [
          { id: 'd-fwd', ...at(28, 0, 160), t: '記録の中継', s: '戻りの通信は来ない', ic: 'arrow_sync', p: 'p-fwd', item: 'm-log' },
          { id: 'd-idp', ...at(28, 2, 160), t: 'ID の台帳', s: '写しだけを配る', ic: 'person_board', p: 'iga', item: 'm-id' },
          { id: 'd-dio', ...at(350, 0, 160), t: '一方向の装置', s: '外へしか流れない', ic: 'arrow_upload', p: 'p-diode', item: 'm-special' },
          { id: 'd-loc', ...at(350, 2, 160), t: '現地の認証', s: '切れても動く', ic: 'person_key', p: 'p-local', item: 'm-id' },
          { id: 'd-hsm', ...at(350, 3, 160), t: '鍵の装置', s: '中央へは出さない', ic: 'vault', p: 'p-hsm', item: 'm-key' },
          { id: 'd-high', ...at(672, 0, 160), t: '高機密の区画', ic: 'vault', p: 'e-high', item: 'm-special' },
          { id: 'd-ot', ...at(672, 1, 160), t: 'OT（工場など）', ic: 'developer_board', p: 'e-ot', item: 'm-special' },
          { id: 'd-core', ...at(672, 2, 160), t: '基幹系', ic: 'server_multiple', p: 'e-core', item: 'm-id' },
          { id: 'd-fin', ...at(672, 3, 160), t: '金融の外接の区画', ic: 'building_bank', p: 'e-fin', item: 'm-key' }
        ],
        edges: [
          { from: 'd-high', to: 'd-dio', kind: 'oneway', lab: 'syslog', if: 'one' },
          { from: 'd-ot', to: 'd-dio', kind: 'oneway', if: 'one', tp: .8, mid: 592 },
          { from: 'd-dio', to: 'd-fwd', kind: 'oneway', lab: 'syslog', if: 'one' },
          { from: 'd-idp', to: 'd-loc', kind: 'auth', lab: 'SCIM', if: 'idc' },
          { from: 'd-core', to: 'd-loc', kind: 'auth', lab: 'Kerberos', if: 'lock' },
          { from: 'd-fin', to: 'd-hsm', kind: 'data', lab: 'HTTPS', if: 'sign' }
        ],
        ifs: {
          one: I('syslog', 'log', '操作と機器の記録', '装置の仕組みで、戻りを通さない', '常時', '記録の道が、区画へ入る道にならないようにします。'),
          idc: I('SCIM', 'id', 'その区画に要る ID だけの写し', 'TLS と、配る側だけの許可', '変化のたび', '基盤が切れても、現地で認証を続けるためです。'),
          lock: I('Kerberos', 'id', '現地での本人の確認', '短い期限のチケット', '操作のたび', '中央への通信を待たずに確かめられます。'),
          sign: I('HTTPS', 'ctl', '電文への署名の要求', '相互の証明書。要求できる処理を絞る', '取引のたび', '鍵を取り出さずに、署名だけをさせます。')
        },
        legend: { oneway: '一方向の記録', auth: 'ID と認証', data: '鍵の利用' },
        note: '高機密の区画にも、ID の写しを配ります（線は省きました）。宇宙機は、回線が細く切れるため、[宇宙の図面](industries.html#space)で別に扱います。' } }
    ] },
    items: {
      'm-out': { n: 1, title: 'オンプレでは、内側から外へだけ張る', sum: '中央から入る穴を開けない', decide: 'コネクタ・エンジン・中継を各社に置き、どれも各社の側から中央へ接続を張ります。',
        why: ['拠点の数だけ外向きの許可を足すほうが、外からの許可を1つ開けるより管理しやすいと考えました。入口が無ければ、外から探されても見つかりません。'],
        basis: [D('sp800-53', 'SC-7(5) Deny by Default — Allow by Exception', '通信を原則として断り、例外として許すよう求める、追加の管理策です。', 'must', '張る向きまでは書かれていません。内から外にそろえたのは、本教材の設計です。')],
        alts: [{ opt: '中央から VPN で各社に入り、操作する', why: '部品を置かずに済みます。中央が侵されたときに全社へ届くため、選びませんでした。' }], risk: '置いた部品が更新されないと、弱点になります。更新の状態を、部品自身に報告させます。' },
      'm-id': { n: 2, title: 'ID は同じ台帳から、方式を変えて配る', sum: 'SaaS は SCIM、社内は LDAP', decide: '元の台帳は1つにし、SaaS とクラウドへは SCIM、社内へは各社のコネクタから配ります。切れてはいけない区画には、写しだけを置きます。',
        why: ['配り方が違っても、元が1つなら、退職した人を一度に止められます。写しを置く区画では、止める知らせが遅れることを受け入れました。'],
        basis: [D('sp800-53', 'AC-2(1) Automated System Account Management', 'アカウントの管理を、自動の仕組みで支えるよう求める、追加の管理策です。', 'must', '方式は決められていません。SCIM は、公開の標準なので選びました。'), D('scim', 'RFC 7644 の本文', 'ID の情報を作り、読み、変え、消すための、HTTP の上の方式を定めます。', 'info', '停止まで同じ方式で届ける根拠です。')],
        alts: [{ opt: 'アプリごとに、管理者が手で登録する', why: '数が少ないうちは速いです。止め忘れに気づく仕組みがないため、つなげないアプリだけに残します。' }], risk: '写しを持つ区画では、停止が遅れます。急ぎの停止は、電話と手順書で届けます。' },
      'm-end': { n: 3, title: '端末は、種類によって管理する深さを変える', sum: '委託先の端末は、管理しない', decide: '中央管理の端末は設定と検知の両方、業務部門は検知だけ、委託先は管理せずに画面転送に限ります。',
        why: ['委託先の端末に管理ソフトを入れると、相手の会社の情報まで見えてしまいます。見えないことを前提に、届く先を狭めました。'],
        basis: [D('sp800-207', '2.1節 原則5（PDF 16ページ）', '組織が管理していない資産は、すべての接続を断ることも含め、違う扱いをしてよいとします。', 'may', '3段に分けたのは本教材の設計です。')], risk: '検知だけの端末は、設定の弱さが残ります。届く先を部門のアプリに限ります。' },
      'm-set': { n: 4, title: '設定は、読む権限と直す権限を分ける', sum: '点検は読み取りだけ', decide: '点検の道具には読み取りの権限だけを渡し、直すのは各社が行います。社内の判定には、ルールの写しを置きます。',
        why: ['点検の道具は全社に届きます。書き込みまで許すと、その道具が最も狙われる場所になります。'],
        basis: [D('sp800-53', 'AC-6 Least Privilege', '割り当てた仕事に要る権限だけを許すよう求めます。', 'must', '点検の仕事に、書き込みは要らないと考えました。')],
        alts: [{ opt: '見つけた設定の誤りを、自動で直す', why: '外への公開のように、放置できない設定にだけ使います。業務で必要だった場合に備え、戻す手順を付けます。' }], risk: '読み取りだけでも、構成の情報は攻撃者に役立ちます。点検の道具の記録を見張ります。' },
      'm-log': { n: 5, title: '記録は、出す場所に合わせて3通りで集める', sum: '受ける、取りに行く、一方向', decide: '社内は中継に集めて送り、SaaS とクラウドは API で取りに行き、特性のある区画は一方向で出します。',
        why: ['方式を1つにそろえる案は、最も古い機器に合わせることになります。集め方は分け、中継で形をそろえることにしました。'],
        basis: [
          D('sp800-92', '3.1節（PDF 27〜28ページ）', '記録を出す側が送る形と、サーバが取りに行く形の両方を示します。1段目のサーバを、信頼できる手元のネットワークに置いて、つながるときに送る使い方も挙げます。', 'info', '中継を各社に置く根拠です。', { q: 'log caching servers' }),
          D('sp800-53', 'AU-4(1) Transfer to Alternate Storage', '記録を、出した機器とは別の場所へ移すよう求める、追加の管理策です。', 'must', '別の場所を、地域の拠点の保管にしました。')
        ],
        alts: [{ opt: 'すべての機器から、中央へ直接送る', why: '中継を置かずに済みます。機器の数だけ外向きの許可が要り、回線が切れると記録が失われます。' }], risk: '中継が止まると、その会社の記録がすべて途切れます。届かないことを、中央の側で検知します。' },
      'm-priv': { n: 6, title: '特権の操作は、必ず1つの中継を通す', sum: '直接の接続を残さない', decide: '管理用の端末から特権の中継に入り、社内は踏み台、クラウドは期限つきの役割で操作します。',
        why: ['どこからでも管理できると、記録の抜けた操作が必ず出ます。面倒でも入口を1つにすれば、「中継を通らない管理の通信」を見つけるだけで異常が分かります。'],
        basis: [D('sp800-53', 'SC-7(15) Networked Privileged Accesses', 'ネットワーク越しの特権の接続を、専用の管理された入口に通すよう求める、追加の管理策です。', 'must', 'アクセスの制御と監査が目的だと書かれています。録画は、本教材で足しました。')],
        alts: [{ opt: '管理者ごとに、サーバへの接続を許可する', why: '中継が止まっても作業できます。緊急用に、封をした別の道を1つだけ残します。' }], risk: '中継が止まると、復旧の作業もできません。緊急用のアカウントを、別の場所に保管します。' },
      'm-key': { n: 7, title: '鍵と写しは、本番と違う認証で守る', sum: '本番の管理者に消させない', decide: '写しは本番の認証に参加させません。金融の外接と高機密の区画では、鍵を区画の中の装置に置き、中央へも出しません。',
        why: ['攻撃者は、本番の管理者になってから写しを消しに来ます。同じ認証でつながっていれば、写しがあっても意味がありません。'],
        basis: [D('sp800-53', 'CP-9 System Backup', '写しを取り、その機密性・完全性・可用性を守るよう求めます。', 'must', '別の認証にすることは、書かれていません。本番の侵害から守る方法として足しました。')],
        alts: [{ opt: '本番と同じ管理者が、写しも管理する', why: '人は少なくて済みます。小さい会社では、写しを消す操作だけを中央の承認にする形から始めます。' }], risk: '認証を分けると、いざ戻すときに入れないことがあります。戻す訓練で、別の認証も使ってみます。' },
      'm-special': { n: 8, title: '特性のある区画からは、記録だけを外へ出す', sum: '戻りの通信を通さない', decide: '高機密の区画と OT の記録は、一方向の装置を通して外へ出します。入る道は、別に1つだけ作ります。',
        why: ['見張るために開けた道から攻め込まれるのは、本末転倒です。記録の道と操作の道を、仕組みの違う部品に分けました。'],
        basis: [D('sp800-82', 'エグゼクティブサマリー（PDF 19ページ）', 'OT のネットワークへの接続を絞る方法として、一方向のゲートウェイや DMZ を挙げます。', 'may', '例として挙がっているもので、必須ではありません。高機密の区画にも使うのは、本教材の設計です。', { q: 'This may include using unidirectional gateways' })],
        alts: [{ opt: 'ファイアウォールで、向きを制限する', why: '安く済み、設定の変更も簡単です。設定を誤ると両方向に開くため、止まると安全に関わる区画では装置を選びます。' }], risk: '一方向なので、届いたかの確認が返りません。番号の抜けを、受けた側で調べます。' }
    },
    body: [
      { h: '図の読み方' },
      { p: '切り替えるたびに「だれが接続を張るか」を見てください。端末とオンプレは手元から外へ、SaaS とクラウドは中央から API へ、特性のある区画は外への一方向です。向きが違えば、開ける許可も、切れたときの困り方も変わります。' },
      { p: 'SaaS のデータは、提供元の写しだけに頼ると、契約の終わりや誤った削除で失うことがあります。{{m-key|重要なデータ}}は、決めた間隔で自分の保管へ書き出します。' },
      { go: [{ href: 'foundation.html#source-flow', text: '渡す情報を1件ずつ見る' }, { href: 'foundation.html#pair-detect', text: '記録の道を、部品まで拡大する' }] }
    ]
  });

  ARCH.sheet({
    id: 'onprem-whole', page: 'foundation', chapter: 'whole', no: 'A-11',
    title: '社内は区画に分け、外との接続を1つの帯に集める', short: 'オンプレの全体',
    lead: '社内のネットワークは「中だから安全」ではありません。外と触れる{{o-dmz|DMZ}}、{{o-user|利用者}}、{{o-srv|サーバ}}、{{o-mgmt|管理}}に分け、区画をまたぐ通信を1本ずつ決めます。',
    overview: {
      title: '区切り方の考え方', decide: '社内を、DMZ・利用者・サーバ・管理・特性のある区画に分けます。外との接続は DMZ に集め、管理の通信は管理の区画からだけ始めます。',
      why: ['区画の数は、少なすぎると広がりを止められず、多すぎると規則が守れません。「だれが使うか」と「止まると何が困るか」が変わる所で分けると、この数になりました。'],
      basis: [
        D('sp800-53', 'SC-7 Boundary Protection', '外との境と、内側の主要な境で通信を見張って制御し、公開する部品のために、内側から分けた部分ネットワークを作るよう求めます。', 'must', 'DMZ を置く根拠です。内側をいくつに分けるかは、書かれていません。'),
        D('sp800-53', 'AC-4 Information Flow Enforcement', '情報の流れを、決めたルールに基づいて許可し、強制するよう求めます。', 'must', '区画の間の線を1本ずつ決める根拠にしました。'),
        O('5つの区画と、管理の通信の向きは、本教材の設計です。')
      ],
      alts: [{ opt: 'サーバを1台ずつ区切る', why: '広がりを一番小さくできます。ただ、規則の数が増えるため、大事なサーバから順に広げます。まずは5つに分けて始めます。' }],
      risk: '区画を決めても、例外の規則が増えれば平らなネットワークに戻ります。使われていない規則を、半年ごとに消します。'
    },
    figure: { w: 860, h: 632,
      zones: [
        { id: 'ox', x: 8, y: 8, w: 148, h: 288, t: '外と、中央の入口', ic: 'globe', tone: 'dash' },
        { id: 'od', x: 238, y: 8, w: 148, h: 288, t: 'DMZ', ic: 'globe_shield', item: 'o-dmz' },
        { id: 'ou', x: 238, y: 308, w: 148, h: 188, t: '利用者', ic: 'people', item: 'o-user' },
        { id: 'os', x: 468, y: 8, w: 148, h: 488, t: 'サーバ', ic: 'server_multiple', item: 'o-srv' },
        { id: 'om', x: 698, y: 8, w: 148, h: 288, t: '管理', ic: 'settings', item: 'o-mgmt' },
        { id: 'oe', x: 698, y: 308, w: 148, h: 188, t: '特性のある区画', ic: 'vault', item: 'o-spec' },
        { id: 'oc', tx: 420, x: 238, y: 520, w: 608, h: 106, t: '中央の管理（地域の拠点）', ic: 'briefcase', tone: 'central', item: 'o-out' }
      ],
      nodes: [
        { id: 'x-sase', ...at(20, 0), t: 'アプリごとの入口', s: '中央が持つ', ic: 'globe_shield', p: 'sase', item: 'o-dmz' },
        { id: 'x-cust', ...at(20, 1), t: '顧客のブラウザ', ic: 'person_heart', p: 'u-customer' },
        { id: 'x-cloud', ...at(20, 2), t: 'クラウドの組織', ic: 'cloud', p: 'cloud' },
        { id: 'd-con', ...at(250, 0), t: '入口のコネクタ', s: '内から張る', ic: 'plug_connected', p: ['p-ztna'], item: 'o-dmz' },
        { id: 'd-pub', ...at(250, 1), t: '公開の入口', s: '攻撃の検査', ic: 'globe', p: 'pub', item: 'o-dmz' },
        { id: 'd-line', ...at(250, 2), t: '専用線の終端', ic: 'arrow_swap', p: 'p-line', item: 'o-dmz' },
        { id: 'u-man', x: 250, y: 338, w: 124, h: 72, t: '中央管理の端末', ic: 'laptop_person', p: 'u-managed', item: 'o-user' },
        { id: 'u-dep', x: 250, y: 418, w: 124, h: 72, t: '業務部門の端末', ic: 'laptop', p: 'u-dept', item: 'o-user' },
        { id: 's-app', ...at(480, 0), t: '業務アプリ', s: '判定は手前で', ic: 'apps', p: 'p-bizapp', item: 'o-srv' },
        { id: 's-pub', ...at(480, 1), t: '公開するアプリ', ic: 'apps', p: ['p-bizapp'], item: 'o-srv' },
        { id: 's-db', ...at(480, 2), t: '業務の DB', ic: 'database', p: 'p-bizdb', item: 'o-srv' },
        { id: 's-ad', x: 480, y: 336, w: 124, h: 76, t: '社内の認証', ic: 'person_key', p: 'p-ad', item: 'o-user' },
        { id: 's-fs', x: 480, y: 418, w: 124, h: 72, t: 'ファイルサーバ', ic: 'server', p: 'p-fs' },
        { id: 'm-pam', ...at(710, 0), t: '踏み台', s: '録画する', ic: 'key_multiple', p: ['pam', 'p-relay'], item: 'o-mgmt' },
        { id: 'm-eng', ...at(710, 1), t: '走査のエンジン', ic: 'document_search', p: ['p-vuln'], item: 'o-mgmt' },
        { id: 'm-fwd', ...at(710, 2), t: '記録の中継', ic: 'arrow_sync', p: 'p-fwd', item: 'o-mgmt' },
        { id: 'e-sp', x: 710, y: 338, w: 124, h: 72, t: '特に守る区画', ic: 'vault', p: 'special', item: 'o-spec' },
        { id: 'e-otx', x: 710, y: 418, w: 124, h: 72, t: 'OT と宇宙機', ic: 'developer_board', p: 'ot', item: 'o-spec' },
        { id: 'c-uem', x: 250, y: 550, w: 150, h: 70, t: '端末の管理', ic: 'laptop_shield', p: 'p-uem', item: 'o-out' },
        { id: 'c-siem', x: 684, y: 550, w: 150, h: 70, t: '記録の保管と検知', ic: 'data_bar_vertical', p: 'siem', item: 'o-out' }
      ],
      edges: [
        { from: 'd-con', to: 'x-sase', kind: 'auth', lab: 'HTTPS', if: 'con' },
        { from: 'd-con', to: 's-app', kind: 'data', lab: 'HTTPS', if: 'app' },
        { from: 'x-cust', to: 'd-pub', kind: 'data', lab: 'HTTPS', if: 'cust' },
        { from: 'd-pub', to: 's-pub', kind: 'data', lab: 'HTTPS', if: 'pub' },
        { from: 'd-line', to: 'x-cloud', kind: 'data', lab: 'IPsec', if: 'line' },
        { from: 's-pub', to: 's-db', kind: 'data', if: 'sql' },
        { from: 'u-man', to: 's-ad', kind: 'auth', lab: 'Kerberos', if: 'krb' },
        { from: 'u-dep', to: 'x-sase', kind: 'data', lab: 'HTTPS', if: 'out', fs: 'l', ts: 'r', fp: .5, tp: .82, mid: 214, seg: 1, lt: .3, on: true },
        { from: 'm-pam', to: 'os', kind: 'data', lab: 'SSH', if: 'ssh' },
        { from: 'm-eng', to: 'os', kind: 'mgmt', lab: 'SSH', if: 'scan' },
        { from: 'os', to: 'm-fwd', kind: 'mgmt', lab: 'syslog', if: 'syslog', ts: 'l', tp: .5, fp: .52 },
        { from: 'oe', to: 'm-fwd', kind: 'oneway', if: 'one', fs: 't', ts: 'b', fp: .7, tp: .74 },
        { from: 'm-fwd', to: 'c-siem', kind: 'mgmt', lab: 'HTTPS', if: 'up', via: [[853, 262], [853, 508], [759, 508]], fs: 'r', ts: 't', tp: .5, seg: 2, lt: .42 },
        { from: 'ou', to: 'c-uem', kind: 'mgmt', if: 'uem', fs: 'b', ts: 't' }
      ],
      ifs: {
        con: I('HTTPS', 'id', '入口からの、許可された通信の受け取り', 'コネクタごとの証明書', '常時', '社内に、外からの穴を開けずに済みます。', '社内の側から張る'),
        app: L.app, sql: L.sql, ssh: L.ssh, scan: L.scan, syslog: L.syslog, up: L.up,
        cust: I('HTTPS', 'biz', '顧客の要求と、応答', 'TLS。攻撃の検査を通す', '常時', '社内へ直接届く道を作らず、公開の入口で一度受けます。'),
        pub: I('HTTPS', 'biz', '検査を通った要求', '公開の入口からの通信だけを許す', '常時', '内側のファイアウォールで、決めたサーバと口だけを通します。'),
        line: I('IPsec', 'biz', 'クラウドとの業務の通信', '終端の証明書。通す宛先を絞る', '常時', '専用線でも、中を通る情報は暗号で守ります。'),
        krb: I('Kerberos', 'id', '社内のアプリを使うためのチケット', '端末の証明書で LAN に入り、本人を確認', 'ログインのたび', '社内の古いアプリの多くが、この方式だけを受けます。'),
        out: I('HTTPS', 'biz', '部門のアプリと Web への要求', '認証と、端末の検知の状態', '常時', '同じ社内にいても、サーバの区画へは直接入れません。'),
        one: I('syslog', 'log', '区画の中の操作と機器の記録', '一方向の装置で、戻りを通さない', '常時', '見張りの道を、侵入の道にしないためです。'),
        uem: I('HTTPS', 'ctl', '端末の状態と、設定・隔離の指示', '端末ごとの証明書', '常時', '利用者の区画の全体が対象です。社外でも同じ経路を使います。', '端末の側から張る')
      },
      legend: { data: '業務と操作の通信', auth: '認証と、内から張る接続', mgmt: '管理と記録' },
      note: '区画の枠につないだ線は、区画の全体に効きます。委託先の端末は、社内のネットワークに入れません。中央管理の端末が業務アプリを使う道は、[アプリの手前の関所](foundation.html#pair-authz)で描きます。社内の業務アプリから DB への線と、ID・鍵・写しの経路は、拡大した図で描きます。' },
    items: {
      'o-dmz': { n: 1, title: '外と触れるものは、DMZ だけに置く', sum: '社内のサーバを、直接見せない', decide: '公開の入口・外からの接続の受け口・専用線の終端を DMZ に集め、境と内側の2つのファイアウォールで挟みます。',
        why: ['外から届く場所が1つの帯に収まれば、見張る場所も、急いで閉じる場所も1つになります。'],
        basis: [D('sp800-53', 'SC-7 Boundary Protection', '公開する部品には、内側のネットワークから分けた部分ネットワークを作るよう求めます。', 'must', '分け方は、物理でも論理でもよいと選べます。')],
        alts: [{ opt: '公開するものは、すべてクラウドに置く', why: '新しく作るなら有力です。社内の古いシステムを公開している間は、DMZ が要ります。' }], risk: 'DMZ の機器そのものの弱点が狙われます。更新を最優先にし、設定の変更を記録します。' },
      'o-user': { n: 2, title: '同じ社内でも、端末の種類で通れる先が違う', sum: '業務部門の端末は、外の入口へ回す', decide: '中央管理の端末は証明書で LAN に入り、社内のアプリに直接届きます。業務部門の端末は出口だけのネットワークに置き、アプリごとの入口を通します。',
        why: ['社内のアプリには、社内の認証しか受けない古いものが残っています。管理の行き届いた端末だけに、その近道を残しました。', '一方で、米国の文書には「すべてのアプリの接続を、組織の認証基盤に通す」という向きが示されています。目指す形はこちらです。古いアプリを入れ替えるたびに、近道を1つずつ閉じます。'],
        basis: [
          D('sp800-215', '4.3節 HAE-NCF-2（PDF 25ページ）', '社内とクラウドのすべてのアプリへの接続を、組織が管理する認証基盤へ通すように構成すべきだとします。フィッシングに強い認証も挙げます。', 'should', '本教材の「直接届く近道」は、この向きに届いていません。移るまでの途中の形だと位置づけました。', { q: 'route all user access requests to all applications' }),
          D('sp800-53', 'IA-3 Device Identification and Authentication', '接続の前に、機器を一意に識別して認証するよう求めます。', 'must', 'LAN の口で、端末の証明書を確かめる形にしました。')
        ],
        alts: [{ opt: '中央管理の端末も、すべて入口を通す', why: '目指す形です。社内の認証しか受けないアプリがなくなれば、こちらに移します。' }], risk: '近道を残す間は、中央管理の端末が侵されるとサーバの区画に届きます。届くアプリを台帳に載せ、減らす期限を決めます。' },
      'o-srv': { n: 3, title: 'アプリと DB の間も、決めた通信だけを通す', sum: 'サーバの中を、平らにしない', decide: '業務のサーバを1つの区画に置き、その中でもアプリから DB への通信だけを許します。',
        why: ['1台が侵されたとき、隣のサーバへ進む道を減らすためです。サーバの間の通信は種類が少ないので、許可の一覧を作れます。'],
        basis: [D('sp800-207', '3.4.1節 4項（PDF 30ページ）', '組織の資源には、強制の場所（PEP）を通らずに届くべきではないとします。', 'should', 'サーバの手前と、サーバの間の両方に当てました。', { q: 'should not be reachable without accessing a PEP' })],
        alts: [{ opt: 'サーバごとに、細かい区画を作る', why: '広がりを最も小さくできます。通信の一覧を作れたシステムから進めます。' }], risk: 'サーバを足すときに、広い許可が付くことがあります。許可は期限つきで始めます。' },
      'o-mgmt': { n: 4, title: '管理の通信は、管理の区画からだけ始める', sum: 'ほかからの管理の接続は、異常とみなす', decide: '踏み台・走査・記録の中継を管理の区画に置きます。サーバの管理の口は、この区画からしか受けません。',
        why: ['場所が決まっていれば、「管理の区画以外からの管理の接続」という簡単なルールで侵害に気づけます。'],
        basis: [D('sp800-53', 'SC-7(15) Networked Privileged Accesses', '特権の接続を、専用の管理された入口に通すよう求める、追加の管理策です。', 'must', '走査と記録の中継も同じ区画に置いたのは、本教材の設計です。'), D('sp800-53', 'SC-7(29) Separate Subnets to Isolate Functions', '決めた大切な部品と機能を、分けた部分ネットワークで隔離するよう求める、追加の管理策です。', 'must', '管理の機能を、その対象に選びました。')],
        alts: [{ opt: '管理の専用の回線を、別に引く', why: '業務の回線が落ちても管理できます。止められないシステムの拠点で選びます。' }], risk: 'この区画が侵されると、全部のサーバに届きます。入れる人を絞り、二人の承認を求めます。' },
      'o-spec': { n: 5, title: '特性のある区画は、共通の形に足して作る', sum: '入り方と、出方を別に決める', decide: '高機密・基幹系・OT などの区画を社内の奥に置き、記録だけを一方向で出します。', why: ['最初から別のネットワークを作ると、共通の守りが届きません。共通の形に足す分だけを決める形にしました。'],
        basis: [D('sp800-53', 'SC-7(21) Isolation of System Components', '決めた部品を、境界を守る仕組みで隔離するよう求める、追加の管理策です。', 'must', '何を隔離するかは組織が決めます。特性ごとの区画を対象にしました。')], risk: '区画を作った後に、便利のための接続が足されます。区画をまたぐ線の数を、毎年数えます。' },
      'o-out': { n: 6, title: '中央とのやり取りは、社内の側から張る', sum: '端末と中継だけが外へ出る', decide: '端末の管理は端末から、記録は中継から、地域の拠点へ張ります。', why: ['中央から社内へ入る接続を0本にすると、「外からの接続はすべて断る」と言い切れます。'],
        basis: [D('sp800-53', 'SC-7(5) Deny by Default — Allow by Exception', '通信を原則として断り、例外として許すよう求める、追加の管理策です。', 'must', '0本にすることは、本教材で足した条件です。')], risk: '外向きの許可が広いと、情報を持ち出す道にもなります。宛先を、中央の拠点の名前だけに絞ります。' }
    },
    body: [
      { h: '線を1本足したくなったら' },
      { p: '区画をまたぐ線を足す前に、「どちらから張るか」「何で確かめるか」「いらなくなる日はいつか」を書きます。3つが書けない線は、たいてい入口を通せば済みます。' },
      { p: 'この全体図は、[ID](foundation.html#pair-id)・[認証](foundation.html#pair-authn)・[判定](foundation.html#pair-authz)・[監視](foundation.html#pair-detect)・[通信](foundation.html#pair-net)・[弱点](foundation.html#pair-weak)・[データ](foundation.html#pair-data)の図で、一部ずつ拡大します。名前と並びは変えていません。' }
    ]
  });

  const cIfs = {
    limit: I('HTTPS', 'ctl', '使える操作の上限（拒む条件の一覧）', '組織の管理者の承認。変更の記録', '変えたとき', '各社の管理者より上で効かせるため、組織の仕組みに置きます。'),
    log: I('HTTPS', 'log', '全アカウントの操作と通信の記録', '書き込みだけの許可。各社は消せない', '常時', '出した側の管理者が、自分の記録を消せないようにします。'),
    chk: L.read, copy: L.copy, saml: L.saml, app: L.app, sql: L.sql,
    hub: I('HTTPS', 'biz', '外へ出る通信と、社内との通信', '宛先の許可の一覧', '常時', '出口を1か所にすると、許可していない宛先への通信が目立ちます。'),
    ipsec: I('IPsec', 'biz', '社内のシステムとの通信', '終端の証明書。通す宛先を絞る', '常時', '各社が別々に線を引くと、管理できない道が増えます。')
  };
  ARCH.sheet({
    id: 'cloud-whole', page: 'foundation', chapter: 'whole', no: 'A-12',
    title: '記録・点検・写しを、業務と別のアカウントに置く', short: 'クラウドの全体',
    lead: 'クラウドでは、アカウントが最も強い壁になります。業務の管理者が乗っ取られても、{{k-log|記録}}と{{k-back|写し}}を消せないように、置く場所そのものを分けます。考え方は共通で、AWS・Azure・Google Cloud では壁の名前が変わります。',
    overview: {
      title: '分け方の考え方', decide: 'ネットワーク・記録・点検・写しを中央の共通のアカウントに分け、各社の業務のアカウントはその下で動かします。',
      why: ['1つのアカウントの中で権限を細かく分ける方法も考えました。しかし、管理者の権限を1つ誤ると全部に届きます。アカウントを分ければ、誤りの影響がその中で止まります。'],
      basis: [
        D('aws-ou-why', '「Limit scope of impact from adverse events」の項', 'アカウントを分けると、ある所で起きた問題の影響を、ほかへ広げにくくできるとします。', 'info', 'AWS についての説明です。Azure と Google Cloud にも、同じ考えで単位を当てました。', { sec: 'limit-scope-of-impact-from-adverse-events' }),
        D('sp800-53', 'AU-9(2) Store on Separate Physical Systems or Components', '記録を、対象のシステムとは物理的に別のシステムや部品に保管するよう求める、追加の管理策です。', 'must', 'クラウドでは物理の分離を自分で確かめられません。アカウントの分離で近づけた、本教材の読み方です。'),
        O('共通のアカウントの4つの分け方は、本教材の設計です。')
      ],
      alts: [{ opt: '1つのアカウントの中で、権限を細かく分ける', why: '数は少なく済みます。ただ、強い権限を1つ誤ると、記録や写しまで全部に届きます。' }],
      risk: '組織の最上位の管理者は、すべての壁を越えられます。使う人を2〜3人に絞り、使ったら必ず知らせが飛ぶようにします。'
    },
    figure: { type: 'views', views: [
      { t: '共通の形', figure: { w: 860, h: 448,
        zones: [
          { id: 'kx', x: 8, y: 8, w: 148, h: 334, t: '外と、中央の認証', ic: 'globe', tone: 'dash' },
          { id: 'kn', x: 238, y: 8, w: 148, h: 220, t: 'ネットワーク', ic: 'share', tone: 'central', item: 'k-net' },
          { id: 'kb', x: 468, y: 8, w: 148, h: 334, t: '各社のアカウント', ic: 'cloud', item: 'k-biz' },
          { id: 'kl', x: 698, y: 8, w: 148, h: 106, t: '記録', ic: 'document_lock', tone: 'central', item: 'k-log' },
          { id: 'ks', x: 698, y: 122, w: 148, h: 106, t: '点検', ic: 'eye', tone: 'central', item: 'k-sec' },
          { id: 'kc', x: 698, y: 236, w: 148, h: 106, t: '写し', ic: 'arrow_undo', tone: 'central', item: 'k-back' }
        ],
        nodes: [
          { id: 'k-cust', ...at(20, 0, 124, 72, 36, 114), t: '顧客のブラウザ', ic: 'person_heart', p: 'u-customer' },
          { id: 'k-on', ...at(20, 1, 124, 72, 36, 114), t: '各社のオンプレ', ic: 'server', p: 'onprem' },
          { id: 'k-idp', ...at(20, 2, 124, 72, 36, 114), t: '認証基盤', ic: 'person_key', p: 'idp', item: 'k-role' },
          { id: 'k-pub', ...at(250, 0, 124, 72, 36, 114), t: '公開の入口', ic: 'globe', p: 'pub', item: 'k-net' },
          { id: 'k-hub', ...at(250, 1, 124, 72, 36, 114), t: '通信の検査', s: '出口も1か所', ic: 'globe_shield', p: ['p-ips', 'p-dns', 'p-line'], item: 'k-net' },
          { id: 'k-app', ...at(480, 0, 124, 72, 36, 114), t: 'アプリ', s: '直接は公開しない', ic: 'apps', p: ['p-vm'], item: 'k-biz' },
          { id: 'k-db', ...at(480, 1, 124, 72, 36, 114), t: 'DB と保管', s: '鍵は各社が使う', ic: 'database', p: ['p-store', 'p-kms'], item: 'k-biz' },
          { id: 'k-rol', ...at(480, 2, 124, 72, 36, 114), t: '人が使う役割', s: '短い期限', ic: 'person_board', p: ['p-jit'], item: 'k-role' },
          { id: 'k-worm', ...at(710, 0, 124, 72, 36, 114), t: '書き換えられない保管', ic: 'document_lock', p: 'p-worm', item: 'k-log' },
          { id: 'k-chk', ...at(710, 1, 124, 72, 36, 114), t: 'クラウドの点検', ic: 'cloud_checkmark', p: 's-cloud', item: 'k-sec' },
          { id: 'k-imm', ...at(710, 2, 124, 72, 36, 114), t: '消せない写し', ic: 'vault', p: 'p-immut', item: 'k-back' },
          { id: 'k-scp', x: 418, y: 372, w: 248, h: 68, t: 'クラウドの上限', s: '組織の全アカウントに効く', ic: 'document_checkmark', p: 'p-scp', tone: 'central', item: 'k-limit' }
        ],
        edges: [
          { from: 'k-cust', to: 'k-pub', kind: 'data', lab: 'HTTPS', if: 'app' }, { from: 'k-pub', to: 'k-app', kind: 'data', lab: 'HTTPS', if: 'app' },
          { from: 'k-app', to: 'k-hub', kind: 'data', if: 'hub', fs: 'l', ts: 'r', fp: .8, tp: .3 }, { from: 'k-on', to: 'k-hub', kind: 'data', lab: 'IPsec', if: 'ipsec' },
          { from: 'k-app', to: 'k-db', kind: 'data', if: 'sql' }, { from: 'k-idp', to: 'k-rol', kind: 'auth', lab: 'SAML', if: 'saml' },
          { from: 'kb', to: 'k-worm', kind: 'mgmt', lab: 'HTTPS', if: 'log' }, { from: 'k-chk', to: 'kb', kind: 'mgmt', lab: 'HTTPS', if: 'chk' },
          { from: 'kb', to: 'k-imm', kind: 'mgmt', lab: 'HTTPS', if: 'copy' }, { from: 'k-scp', to: 'kb', kind: 'mgmt', if: 'limit', fs: 't', ts: 'b' }
        ],
        ifs: cIfs, legend: { mgmt: '上限・記録・点検・写し', auth: '認証', data: '業務の通信' },
        note: '区画はアカウント（サブスクリプション、プロジェクト）です。区画の枠につないだ線は、アカウントの全体に効きます。開発の工程から署名したものだけを配る道は、[弱点の図](foundation.html#pair-weak)で描きます。' } },
      { t: 'AWS', figure: { w: 860, h: 430,
        zones: [
          { id: 'w1', x: 8, y: 8, w: 186, h: 136, t: '管理アカウント', tone: 'central', item: 'aws-root' },
          { id: 'w2', x: 8, y: 152, w: 186, h: 130, t: '共通のサービス', tone: 'central', item: 'k-role' },
          { id: 'w3', x: 8, y: 290, w: 186, h: 132, t: 'Infrastructure OU', tone: 'central', item: 'k-net' },
          { id: 'w4', x: 337, y: 8, w: 186, h: 414, t: 'Workloads OU（各社）', item: 'k-biz' },
          { id: 'w5', x: 666, y: 8, w: 186, h: 274, t: 'Security OU', tone: 'central' },
          { id: 'w6', x: 666, y: 290, w: 186, h: 132, t: '写しのアカウント', tone: 'central', item: 'k-back' }
        ],
        nodes: [
          { id: 'w-org', x: 24, y: 46, w: 154, h: 90, t: 'AWS Organizations', s: '上限（SCP・RCP）', ic: 'aws:AWS-Organizations', p: ['p-scp'], item: 'k-limit' },
          { id: 'w-idc', x: 24, y: 180, w: 154, h: 96, t: 'AWS IAM Identity Center', ic: 'aws:AWS-IAM-Identity-Center', p: ['p-fed', 'p-role'], item: 'k-role' },
          { id: 'w-tgw', x: 24, y: 318, w: 154, h: 98, t: 'AWS Transit Gateway', s: '中継の1か所', ic: 'aws:AWS-Transit-Gateway', p: ['p-line'], item: 'k-net' },
          { id: 'w-eks', x: 353, y: 46, w: 154, h: 90, t: 'Amazon EKS', s: '業務の処理の例', ic: 'aws:Amazon-Elastic-Kubernetes-Service', p: ['p-vm'], item: 'k-biz' },
          { id: 'w-kms', x: 353, y: 178, w: 154, h: 98, t: 'AWS KMS', s: '鍵は各社が使う', ic: 'aws:AWS-Key-Management-Service', p: ['p-kms'], item: 'k-biz' },
          { id: 'w-s3b', x: 353, y: 318, w: 154, h: 98, t: 'Amazon S3', s: '業務のデータ', ic: 'aws:Amazon-Simple-Storage-Service', p: ['p-store'], item: 'k-biz' },
          { id: 'w-s3', x: 682, y: 46, w: 154, h: 90, t: 'Amazon S3', s: '記録。消せない設定', ic: 'aws:Amazon-Simple-Storage-Service', p: ['p-worm'], item: 'k-log' },
          { id: 'w-hub', x: 682, y: 178, w: 154, h: 98, t: 'AWS Security Hub', s: '検出を集める', ic: 'aws:AWS-Security-Hub', p: ['s-cloud'], item: 'k-sec' },
          { id: 'w-bk', x: 682, y: 318, w: 154, h: 98, t: 'AWS Backup', s: '別のアカウントへ写す', ic: 'aws:AWS-Backup', p: ['p-immut'], item: 'k-back' }
        ],
        edges: [
          { from: 'w-org', to: 'w4', kind: 'mgmt', lab: 'HTTPS', if: 'limit' }, { from: 'w-idc', to: 'w4', kind: 'auth', lab: 'SAML', if: 'saml' }, { from: 'w4', to: 'w-tgw', kind: 'data', lab: 'HTTPS', if: 'hub', fp: .87 },
          { from: 'w4', to: 'w-s3', kind: 'mgmt', lab: 'HTTPS', if: 'log' }, { from: 'w-hub', to: 'w4', kind: 'mgmt', lab: 'HTTPS', if: 'chk' }, { from: 'w4', to: 'w-bk', kind: 'mgmt', lab: 'HTTPS', if: 'copy', fp: .87 }
        ],
        ifs: cIfs, legend: { mgmt: '上限・記録・点検・写し', auth: '認証', data: '業務の通信' },
        note: 'アイコンは AWS Architecture Icons（2026年7月31日の版）です。記録は AWS CloudTrail の組織の証跡で集めます。AWS IAM Identity Center は、管理アカウントから別のアカウントへ管理を任せられます。線は中央の枠につなぎ、各社のアカウントの全体を表します。' } },
      { t: 'Azure', figure: { w: 860, h: 430,
        zones: [
          { id: 'v1', x: 8, y: 8, w: 186, h: 136, t: '組織の最上位', tone: 'central', item: 'k-limit' },
          { id: 'v2', x: 8, y: 152, w: 186, h: 130, t: 'テナント', tone: 'central', item: 'k-role' },
          { id: 'v3', x: 8, y: 290, w: 186, h: 132, t: 'Connectivity', tone: 'central', item: 'k-net' },
          { id: 'v4', x: 337, y: 8, w: 186, h: 414, t: 'Landing zones（各社）', item: 'az-level' },
          { id: 'v5', x: 666, y: 8, w: 186, h: 136, t: 'Security', tone: 'central', item: 'k-sec' },
          { id: 'v6', x: 666, y: 152, w: 186, h: 270, t: 'Management', tone: 'central', item: 'k-log' }
        ],
        nodes: [
          { id: 'v-pol', x: 24, y: 46, w: 154, h: 90, t: 'Azure Policy', s: '管理グループに付ける', ic: 'az:Policy', p: ['p-scp'], item: 'k-limit' },
          { id: 'v-ent', x: 24, y: 180, w: 154, h: 96, t: 'Microsoft Entra ID', s: 'PIM で期限つき', ic: 'entra:Microsoft Entra ID color icon', p: ['idp', 'p-jit'], item: 'k-role' },
          { id: 'v-fw', x: 24, y: 318, w: 154, h: 98, t: 'Azure Firewall', s: '出口の検査', ic: 'az:Firewalls', p: ['p-ips'], item: 'k-net' },
          { id: 'v-aks', x: 353, y: 46, w: 154, h: 90, t: 'Azure Kubernetes Service', ic: 'az:Kubernetes-Services', p: ['p-vm'], item: 'k-biz' },
          { id: 'v-kv', x: 353, y: 178, w: 154, h: 98, t: 'Azure Key Vault', s: '鍵は各社が使う', ic: 'az:Key-Vaults', p: ['p-kms'], item: 'k-biz' },
          { id: 'v-st', x: 353, y: 318, w: 154, h: 98, t: 'Azure Storage', s: '業務のデータ', ic: 'az:Storage-Accounts', p: ['p-store'], item: 'k-biz' },
          { id: 'v-def', x: 682, y: 46, w: 154, h: 90, t: 'Microsoft Defender for Cloud', s: '設定の点検', ic: 'az:Microsoft-Defender-for-Cloud', p: ['s-cloud'], item: 'k-sec' },
          { id: 'v-log', x: 682, y: 180, w: 154, h: 96, t: 'Log Analytics workspace', ic: 'az:Log-Analytics-Workspaces', p: ['p-region'], item: 'k-log' },
          { id: 'v-bk', x: 682, y: 318, w: 154, h: 98, t: 'Azure Backup', s: '消せない設定', ic: 'az:Backup-Vault', p: ['p-immut'], item: 'k-back' }
        ],
        edges: [
          { from: 'v-pol', to: 'v4', kind: 'mgmt', lab: 'HTTPS', if: 'limit' }, { from: 'v-ent', to: 'v4', kind: 'auth', lab: 'HTTPS', if: 'grant' }, { from: 'v4', to: 'v-fw', kind: 'data', lab: 'HTTPS', if: 'hub', fp: .87 },
          { from: 'v-def', to: 'v4', kind: 'mgmt', lab: 'HTTPS', if: 'chk' }, { from: 'v4', to: 'v-log', kind: 'mgmt', lab: 'HTTPS', if: 'log' }, { from: 'v4', to: 'v-bk', kind: 'mgmt', lab: 'HTTPS', if: 'copy', fp: .87 }
        ],
        ifs: { ...cIfs, grant: I('HTTPS', 'id', '役割の割り当て。相手は利用者のグループ', 'テナントで確かめた ID。強い役割は期限つき', '変えたとき', 'Azure は、このテナントを元から信頼しています。外の認証基盤をつなぐときは、テナントの手前でつなぎます。') }, legend: { mgmt: '上限・記録・点検・写し', auth: '役割', data: '業務の通信' },
        note: 'アイコンは Azure の V25（2026年11月）と、Microsoft Entra の2023年10月の版です。区画の名前は、Microsoft の設計の指針にある管理グループです。記録の分析に使う Microsoft Sentinel は、右の Log Analytics workspace の上で動かします。写しの置き場所は、本教材の設計です。線は中央の枠につなぎ、各社の区画の全体を表します。' } },
      { t: 'Google', figure: { w: 860, h: 430,
        zones: [
          { id: 'y1', x: 8, y: 8, w: 186, h: 136, t: '組織', ic: 'building_multiple', tone: 'central', item: 'k-limit' },
          { id: 'y2', x: 8, y: 152, w: 186, h: 130, t: '認証', ic: 'person_key', tone: 'central', item: 'k-role' },
          { id: 'y3', x: 8, y: 290, w: 186, h: 132, t: 'networking', ic: 'share', tone: 'central', item: 'k-net' },
          { id: 'y4', x: 337, y: 8, w: 186, h: 414, t: 'production など', ic: 'cloud', item: 'gc-folder' },
          { id: 'y5', x: 666, y: 8, w: 186, h: 414, t: 'common', ic: 'box_multiple', tone: 'central', item: 'k-log' }
        ],
        nodes: [
          { id: 'y-pol', x: 24, y: 46, w: 154, h: 90, t: '組織のポリシー', s: '作れる設定を絞る', ic: 'document_checkmark', p: ['p-scp'], item: 'k-limit' },
          { id: 'y-iam', x: 24, y: 182, w: 154, h: 92, t: 'IAM', s: '役割と、拒否のルール', ic: 'person_key', p: ['p-role'], item: 'k-role' },
          { id: 'y-net', x: 24, y: 320, w: 154, h: 94, t: '共有の VPC', s: '中継の1か所', ic: 'share', p: ['p-line'], item: 'k-net' },
          { id: 'y-gke', x: 353, y: 46, w: 154, h: 90, t: 'GKE', s: '業務の処理の例', ic: 'box_multiple', p: ['p-vm'], item: 'k-biz' },
          { id: 'y-kms', x: 353, y: 180, w: 154, h: 94, t: 'Cloud KMS', s: '鍵は各社が使う', ic: 'key', p: ['p-kms'], item: 'k-biz' },
          { id: 'y-gcs', x: 353, y: 320, w: 154, h: 94, t: 'Cloud Storage', s: '業務のデータ', ic: 'database', p: ['p-store'], item: 'k-biz' },
          { id: 'y-log', x: 682, y: 46, w: 154, h: 90, t: 'Cloud Logging', s: '記録のプロジェクト', ic: 'document_lock', p: ['p-worm', 'p-trail'], item: 'k-log' },
          { id: 'y-scc', x: 682, y: 180, w: 154, h: 94, t: 'Security Command Center', ic: 'cloud_checkmark', p: ['s-cloud'], item: 'k-sec' },
          { id: 'y-bk', x: 682, y: 320, w: 154, h: 94, t: '写しの置き場所', s: '別のプロジェクト', ic: 'vault', p: ['p-immut'], item: 'k-back' }
        ],
        edges: [
          { from: 'y-pol', to: 'y4', kind: 'mgmt', lab: 'HTTPS', if: 'limit' }, { from: 'y-iam', to: 'y4', kind: 'auth', lab: 'HTTPS', if: 'grant' }, { from: 'y4', to: 'y-net', kind: 'data', lab: 'HTTPS', if: 'hub', fp: .87 },
          { from: 'y4', to: 'y-log', kind: 'mgmt', lab: 'HTTPS', if: 'log' }, { from: 'y-scc', to: 'y4', kind: 'mgmt', lab: 'HTTPS', if: 'chk' }, { from: 'y4', to: 'y-bk', kind: 'mgmt', lab: 'HTTPS', if: 'copy', fp: .87 }
        ],
        ifs: { ...cIfs, grant: I('HTTPS', 'id', '役割の割り当て', '認証基盤で確かめた、組織の ID', '変えたとき', '人への割り当ては、グループを通して行います。') },
        legend: { mgmt: '上限・記録・点検・写し', auth: '役割', data: '業務の通信' },
        note: 'Google Cloud の部品は、公式アイコンを使わず、働きを表す絵で描きました。区画の名前は、Google の基盤の設計図にあるフォルダです。写しの置き場所は、本教材の設計です。線は中央の枠につなぎ、各社の区画の全体を表します。' } }
    ] },
    items: {
      'k-biz': { n: 1, title: '業務は、会社とシステムごとにアカウントを分ける', sum: '影響を、その中で止める', decide: '各社の業務のアカウントを、システムと本番・非本番で分けます。鍵を使う権限も、その中に置きます。',
        why: ['壁の数が増えると管理は手間です。それでも分けるのは、権限の誤りが一番多い事故の元で、壁があれば被害が1つの業務で済むからです。'],
        basis: [D('aws-ou-rule', '「Assign a single or small set of related workloads…」の項', '本番のアカウントには、1つの業務か、関係の近い少数の業務だけを割り当てるよう勧めます。', 'should', '「少数」の数は書かれていません。持ち主が違うものは分ける、と読みました。', { sec: 'assign-a-single-or-small-set-of-related-workloads-to-each-production-account' })],
        alts: [{ opt: '会社ごとに、1つのアカウントにまとめる', why: '始めるときは簡単です。システムが3つを超える頃には、権限の境が見えなくなります。' }], risk: 'アカウントが増えると、持ち主の分からないものが出ます。作るときに、持ち主と期限を必須にします。' },
      'k-net': { n: 2, title: '外との通信は、共通のネットワークに集める', sum: '出口と社内への道を1か所に', decide: '公開の入口、外向きの検査、社内との接続を、中央のネットワークのアカウントに置きます。',
        why: ['各社が別々に出口を作ると、見張る場所が会社の数だけ増えます。中の通信の規則は各社に任せ、外との境だけを引き取りました。'],
        basis: [D('az-mg', 'Connectivity の説明', '接続のためのサブスクリプションに、中継の仕組み・ファイアウォール・内部の名前解決を置く構成を示します。', 'info', 'Azure の例です。ほかのクラウドでも同じ役割を1か所に置きました。', { sec: 'management-groups-in-the-azure-landing-zone-architecture' })],
        alts: [{ opt: '公開するシステムは、各社のアカウントから直接出す', why: '遅れが少なく、中央の障害にも巻き込まれません。Azure の指針にも、直接の出入りが要る業務の置き場所（Online）があります。公開専用のものに限って認めます。' }], risk: '中央の出口が詰まると、全社の通信が遅くなります。会社ごとに、使える量の上限を決めます。' },
      'k-log': { n: 3, title: '記録は、出した人が消せない場所に集める', sum: '業務の管理者から切り離す', decide: '全アカウントの記録を、記録専用のアカウントの、書き換えられない保管に集めます。',
        why: ['侵入した人がまず行うことの1つが、足あとの消去です。同じアカウントに置けば、管理者の権限で消せてしまいます。'],
        basis: [
          D('aws-ct-org', '組織の証跡の説明', '管理アカウントか、任された管理者のアカウントから、組織の全アカウントの出来事を記録する証跡を作れるとします。', 'may', 'AWS での作り方の根拠です。'),
          D('sp800-53', 'AU-9(4) Access by Subset of Privileged Users', '記録の仕組みを管理する権限を、特権のある人の一部に限るよう求める、追加の管理策です。', 'must', '各社の管理者を、その「一部」に入れない形にしました。')
        ],
        alts: [{ opt: '各社のアカウントに置き、消す権限だけを外す', why: '費用の分担が簡単です。権限を戻せる人がいる限り、守りは弱くなります。' }], risk: '消せない設定は、誤って入れた個人の情報も消せません。書き込む前に、伏せる項目を決めます。' },
      'k-sec': { n: 4, title: '点検は、読むだけの権限で外から見る', sum: '全アカウントを、同じ物差しで', decide: '点検の道具を専用のアカウントに置き、各社のアカウントを読み取りの役割で見ます。',
        why: ['各社に道具を入れてもらう方法では、入れていない会社が分かりません。組織の単位で有効にすれば、新しいアカウントも最初から対象になります。'],
        basis: [D('az-def', 'Defender for Cloud の説明', 'クラウドと、ほかのクラウドを含む環境の設定と処理を守る製品だとします。', 'info', '製品の説明です。各社の製品の役割は、[点検の図面](foundation.html#cloud-check)で比べます。'), D('sp800-53', 'AC-6 Least Privilege', '仕事に要る権限だけを許すよう求めます。', 'must', '点検に書き込みは要らないため、読み取りに限りました。')],
        alts: [{ opt: '第三者の製品で、3つのクラウドをまとめて見る', why: '複数のクラウドを使うなら有力です。提供元の道具より、新しい機能への対応が遅れることがあります。' }], risk: '検出の数が多すぎて、だれも見なくなります。公開されていて、権限が強いものから直します。' },
      'k-back': { n: 5, title: '写しは、本番の管理者が消せない場所へ', sum: '別のアカウントと、別の認証', decide: '写しを専用のアカウントに置き、決めた期間は中央の管理者にも消せない設定にします。',
        why: ['「権限を絞る」だけでは、権限を持つ人が奪われたときに守れません。だれにも消せない時間を作ることを選びました。'],
        basis: [
          D('aws-lock', 'Compliance mode の説明', '守られた版は、アカウントのルートを含むどの利用者にも、上書きも削除もできないとします。', 'info', 'AWS の保管の例です。もう1つの方式（governance）は、権限を持つ人が外せます。', { sec: 'object-lock-retention-modes' }),
          D('az-imm', '期間を決める方式の説明', '決めた期間は、作って読むことだけができ、変更も削除もできないとします。', 'info', 'Azure の保管の例です。'),
          D('sp800-53', 'CP-6(1) Separation from Primary Site', '同じ脅威に遭いにくいよう、本番の場所から十分に離れた保管の場所を決めるよう求める、追加の管理策です。', 'must', '「離れた」を、場所だけでなく、アカウントと認証の分離にも広げました。')
        ],
        alts: [{ opt: '同じアカウントに、版を残す設定だけを使う', why: '誤った削除には十分です。管理者が奪われた場合には、版も消されます。' }], risk: '期間を長くしすぎると、費用が膨らみ、消すべき情報も残ります。データの重さで期間を分けます。' },
      'k-role': { n: 6, title: '人は、短い期限の役割を借りて入る', sum: 'クラウドの中に利用者を作らない', decide: '人の認証は中央の基盤に任せ、クラウドでは役割だけを割り当てます。強い役割は、必要なときだけ期限つきで有効にします。',
        why: ['クラウドの中に利用者を作ると、退職した人の鍵が残ります。中央の基盤で止めれば、どのクラウドにも入れなくなります。'],
        basis: [
          D('aws-idc', '外部の認証基盤をつなぐ説明', 'SAML と SCIM で外部の認証基盤をつなぎ、アカウントへの権限を中央で割り当てられるとします。', 'may', 'AWS での作り方の根拠です。'),
          D('az-pim', 'PIM の説明', '特権の役割を、必要なときだけ、期限と承認を付けて有効にする機能を挙げます。', 'info', 'Azure での作り方の根拠です。')
        ],
        alts: [{ opt: 'クラウドごとに、管理者の利用者を作る', why: '中央の基盤が止まっても入れます。緊急用として、封をした1〜2個だけを残します。' }], risk: '割り当ての多いグループが、実質の万能の鍵になります。グループの数と、入っている人を毎月見ます。' },
      'k-limit': { n: 7, title: '上限は、各社の管理者より上で効かせる', sum: '許すのは各社、超えられない線は中央', decide: '使える地域、消してはならない記録、外への公開などの線を、組織の仕組みで効かせます。',
        why: ['お願いの文書は、急ぐときに忘れられます。仕組みで止めるのは、破られたときに取り返しがつかない線だけに絞りました。'],
        basis: [
          D('aws-scp', 'SCP の説明（冒頭）', '使える権限の上限を決めるもので、権限を与えるものではないとします。', 'info', 'AWS での根拠です。', { q: 'SCPs do not grant permissions' }),
          D('az-mg', '勧めの一覧', '管理グループかサブスクリプションの範囲で、ポリシーを使って決まりを強制するとします。最上位への割り当ては数を絞るとします。', 'should', 'Azure での根拠です。', { sec: 'management-group-recommendations' }),
          D('gc-op', '概要', '組織の資源の使われ方に、中央から制限を設けられるとします。', 'info', 'Google Cloud での根拠です。', { sec: 'benefits' }),
          cis('aws', '2.1.2', '26', 'Level 2', '手動', '組織のすべてのメンバーアカウントに、基本になる上限のルール（SCP か RCP）を付けるよう勧めます。守りの機能を止めさせない、認めていない地域を使わせない、外からの利用を断る、の3つを例に挙げます。', 'この図で選んだ線と、ほぼ重なります。付けた直後に今の使い方が止まることがある、とも注意しています。')
        ],
        alts: [{ opt: '上限を設けず、見つけて直す', why: '業務は止まりません。気づくまでの間に公開されたデータは、取り戻せません。' }], risk: '誤った上限は、全社の業務を止めます。[試してから広げる手順](foundation.html#guardrail)を通します。' },
      'aws-root': { n: 8, title: 'AWS：管理アカウントで、業務を動かさない', sum: '上限が効かない場所だから', decide: '管理アカウントは、請求と組織の管理だけに使います。', why: ['上限の仕組みは、管理アカウントの利用者には効きません。守りの届かない場所に、守りたいものを置かないことにしました。'],
        basis: [D('aws-ou-rule', '「Avoid deploying workloads to the organization\'s management account」の項', '管理アカウントには SCP が効かないため、入れる人と、置く資源を絞るよう勧めます。', 'should', 'この文書の勧めは「絞る」までです。', { sec: 'avoid-deploying-workloads-to-the-organizations-management-account', q: 'SCPs do not apply to the management account' }), cis('aws', '2.1.3', '30', 'Level 2', '手動', '管理アカウントは組織の管理だけに使い、本番の業務やアプリ、業務のデータを置かないよう勧めます。上限のルールで縛れず、破られたときの影響が組織の全体に及ぶためです。', '「業務を動かさない」の根拠です。業務を移す手間が一時的に増えることも、原文に書かれています。')], risk: '最初に作ったアカウントが、そのまま管理アカウントになっていることがあります。中の業務を、別のアカウントへ移します。' },
      'az-level': { n: 9, title: 'Azure：階層は3〜4段、本番と開発では分けない', sum: '管理グループは、業務の種類で分ける', decide: '管理グループを、社内向け（Corp）や公開（Online）などの業務の種類で分けます。本番と開発は、サブスクリプションで分けます。', why: ['組織図をそのまま写したくなりますが、組織は毎年変わります。守り方が同じものを束ねれば、組織が変わっても階層は変わりません。'],
        basis: [D('az-mg', '勧めの一覧', '階層は3〜4段までに抑え、組織の構造を深く写さず、本番・試験・開発のための管理グループは作らないとします。', 'should', '数え方と分け方の両方を、そのまま採りました。', { sec: 'management-group-recommendations', q: 'ideally with no more than three to four levels' })], risk: '新しいサブスクリプションは、既定で最上位に入ります。既定の行き先を、制限の強い場所に変えておきます。' },
      'gc-folder': { n: 10, title: 'Google Cloud：環境ごとのフォルダに分ける', sum: '開発・検証・本番と、共通', decide: 'フォルダで環境と共通の基盤を分け、プロジェクトで業務を分けます。', why: ['Google の設計図は、環境をフォルダで分けます。Azure の勧めと逆に見えますが、フォルダに付ける制限を環境ごとに変えたいためだと読みました。クラウドごとの勧めに合わせるほうが、道具の既定と合います。'],
        basis: [D('gc-org', 'Folders の表', '基盤を作る場所、共通、本番、本番の写し、開発、ネットワークのフォルダを挙げます。', 'info', '設計図の一例で、必ずこの形にする必要はありません。会社ごとに分ける段は、本教材で足して考えます。', { sec: 'folders' })], risk: '会社の段と環境の段が重なると、深くなります。会社を先にするか環境を先にするかを、最初に1つ決めます。' }
    },
    body: [
      { h: '3つのクラウドで、言葉をそろえる' },
      { table: { caption: '同じ役割の、呼び名の違い', cols: ['役割', 'AWS', 'Azure', 'Google Cloud'], rows: [
        ['壁になる単位', 'アカウント', 'サブスクリプション', 'プロジェクト'],
        ['束ねる単位', 'OU（組織単位）', '管理グループ', 'フォルダ'],
        ['共通の基盤の置き場所', 'Security OU、Infrastructure OU', 'Platform の下', 'common、networking'],
        ['試す場所と、終わったもの', 'Sandbox、Suspended', 'Sandboxes、Decommissioned', '設計図には出てこない']
      ] } },
      { p: 'AWS は、勧める組織単位のすべてを作る必要はないと説明しています。小さく始めて、守り方が違うものが出てきたら分けてください。' },
      { p: '各クラウドの機能の細かい説明は、[AWS・Azure の設計図帳の「組織・ガードレール」](../cloud-security/index.html#gov)にまとめています。この図面では、会社をまたぐときの分け方だけを扱いました。' },
      { go: [{ href: '../cloud-security/index.html#base', text: '層と責任の分担（設計図帳）' }, { href: 'foundation.html#default-logs', text: '何もしないと残らない記録' }] }
    ]
  });

  ARCH.sheet({
    id: 'special-env', page: 'foundation', chapter: 'whole', no: 'A-13',
    title: '特性の強い環境は、中央への頼り方を変える', short: '特性のある環境',
    lead: '共通の構成は、多くの業務に合います。合わないのは、漏れ・停止・遠さ・安全・資金のどれかで取り返しがつかない環境です。足す部品と、{{sp-high|共通の形から外すところ}}を並べます。',
    overview: {
      title: '特性の扱い方', decide: '共通の構成を捨てずに、区画と専用の部品を足し、中央の基盤への頼り方だけを変えます。',
      why: ['特別な環境を丸ごと別に作ると、共通の守りの更新が届かなくなります。差分だけを決めれば、何が特別なのかを説明できます。'],
      basis: [O('5つの環境の選び方と、足す部品は、本教材の設計です。分野ごとの基準との対応は、「事業の特性」の図面で確かめます。')],
      alts: [{ opt: '特別な環境は、丸ごと別の基盤にする', why: '外との接続が許されない環境では、この形になります。そうでなければ、共通の守りの更新が届かない場所が増えます。' }],
      risk: '「うちは特別だ」という理由で、例外が増えることがあります。下の5つのどれに当たるかを、先に書いてもらいます。'
    },
    figure: { type: 'matrix', cols: ['環境', '取り返しがつかないこと', '足す部品', '共通の形から変えること'],
      rows: [
        { item: 'sp-high', ic: 'vault', cells: ['高機密', '漏れた情報は、回収できない', '画面転送、ファイルの中継、区画の中の認証と鍵', '中央の認証と入口を、区画に通さない'] },
        { item: 'sp-core', ic: 'server_multiple', cells: ['止められない基幹系', '止まると、事業と社会に響く', '現地の認証、手元の判定、代わりの拠点', '基盤が切れても動かす。自動で隔離しない'] },
        { item: 'sp-space', ic: 'rocket', cells: ['宇宙機', '打ち上げた後は、手で直せない', '指令の認証、機上の検知、安全な状態', '常につながる前提を捨て、機上で確かめる'] },
        { item: 'sp-ot', ic: 'building_factory', cells: ['OT（工場など）', '誤った動きが、人の安全に関わる', '産業用 DMZ、一方向の装置、受け身の見張り', '能動の走査をしない。事務と直接つながない'] },
        { item: 'sp-fin', ic: 'building_bank', cells: ['金融の外との接続', '電文が、そのまま資金を動かす', '接続の区画、署名の装置、別の人の承認', '鍵と回線を、業務のシステムから分ける'] }
      ],
      note: '行を選ぶと、なぜ変えるかが出ます。' },
    items: {
      'sp-high': { title: '高機密：区画の中で、認証まで完結させる', decide: '画面転送だけで入り、認証と鍵を区画の中に置きます。', why: ['共通の認証基盤が侵されたときに、最も守りたい場所まで届くのを避けるためです。便利さを捨ててでも、つながりを減らしました。'],
        basis: [D('sp800-53', 'SC-7(21) Isolation of System Components', '決めた部品を、境界を守る仕組みで隔離するよう求める、追加の管理策です。', 'must', '認証と鍵まで分けることは、本教材で足しました。')], risk: '区画の中の運用が、少人数に頼ります。止める手順と、退職の手順を別に作ります。' },
      'sp-core': { title: '基幹系：切れても、現地で動かし続ける', decide: '現地の認証と手元の判定を残し、自動の隔離をしません。更新は段階に分けて配ります。', why: ['ここでは、守るための遮断が最大の事故になりえます。止める操作は、必ず人が判断します。'],
        basis: [D('sp800-53', 'CP-7 Alternate Processing Site', '本番が使えないときに処理を移して続けられる、代わりの場所を用意するよう求めます。', 'must', '代わりの拠点を置く根拠です。現地の認証は、本教材で足しました。')], risk: '現地の認証は、停止の知らせが遅れて届きます。写しの期限を短くします。' },
      'sp-space': { title: '宇宙機：機体が自分で確かめる', decide: '指令の認証と、異常のときに安全な状態へ入る仕組みを、機体に持たせます。', why: ['地上の基盤に問い合わせてから判断する形は、回線が切れている間は動きません。'],
        basis: [D('sparta-list', '対策の一覧', '宇宙機に向けた対策を、技術ごとに整理しています。', 'info', '個々の対策の根拠は、[宇宙の図面](industries.html#space-segments)で1件ずつ示します。'  )], risk: '打ち上げた後に変えられない部分が残ります。変えられる範囲を、設計のときに決めます。' },
      'sp-ot': { title: 'OT：聞くだけの見張りに変える', decide: '間に産業用の DMZ を置き、設備の側では写した通信を聞くだけにします。', why: ['調べるための通信が、古い制御の機器を止めるおそれがあります。見える範囲が狭くなることを受け入れて、安全を選びました。'],
        basis: [D('sp800-82', '付録E.2.3（PDF 226ページ）', '能動の走査は、機器の不安定や、工程への干渉を招くおそれがあり、動いている網で許すときは極めて慎重にすべきだとします。', 'should', '本教材では、平時の能動の走査を行わない形に強めました。', { q: 'should exercise extreme caution when permitting active scanning' })], risk: '通信しない機器は見えません。計画した停止の日に、台帳と実物を照らします。' },
      'sp-fin': { title: '金融の外との接続：署名する場所を分ける', decide: '電文の署名を区画の中の装置で行い、送る前に別の人が承認します。', why: ['業務のシステムが侵されても、正しい署名を付けられなければ資金は動きません。最後の関所だけを、別の場所に切り出しました。'],
        basis: [D('sp800-53', 'AC-5 Separation of Duties', '分けるべき職務を決めて、権限に反映するよう求めます。', 'must', '電文を作る人と承認する人を分ける形にしました。')], risk: '承認が形だけになります。金額と相手がふだんと違うときだけ、確認を重くします。' }
    },
    body: [
      { h: '共通の形のままでよい環境' },
      { p: '特性が強いかどうかは、[10の軸](industries.html#compare)で比べます。どの軸も「標準」に収まる業務なら、共通の構成をそのまま使ってください。区画を増やすほど、管理の手間と、更新の遅れが増えます。' },
      { p: '区画を足すと決めたら、先に「その区画だけで動く部品」を数えます。認証、時刻、更新の配信元、記録の置き場所、写しの5つは、つながらない日にも要るものです。どれを区画の中に持ち、どれを外から借りるかを書き出すと、必要な大きさが決まります。' },
      { go: [{ href: 'industries.html', text: '事業ごとの図面を選ぶ' }] }
    ]
  });

  /* ───────── オンプレとクラウド ─────────
     4列か3列の升目に置く。N は箱、Z は区画。c は列、r は段。段の間を広く取り、縦の線を読めるようにする。 */
  const N4 = (c, r) => ({ x: 20 + 230 * c, y: 41 + 118 * r, w: 124, h: 70 });
  const Z4 = (c, a, b = a, cs = 1) => ({ x: 8 + 230 * c, y: 8 + 118 * a, w: 148 + 230 * (cs - 1), h: 118 * (b - a + 1) - 8 });
  const N3 = (c, r) => ({ x: 26 + 322 * c, y: 41 + 118 * r, w: 164, h: 70 });
  const Z3 = (c, a, b = a, cs = 1) => ({ x: 8 + 322 * c, y: 8 + 118 * a, w: 200 + 322 * (cs - 1), h: 118 * (b - a + 1) - 8 });
  const H = rows => 118 * rows + 8;

  ARCH.sheet({
    id: 'pair-id', page: 'foundation', chapter: 'common', no: 'A-14',
    title: '人事の変化を、社内とクラウドへ同じ台帳から届ける', short: 'ID を配る',
    lead: '退職した人の ID が残る原因は、たいてい「知らせが届かない場所」です。{{hr|人事のデータ}}を起点に、社内へは{{conn|コネクタ}}、クラウドへは{{link|グループの連携}}で届けます。',
    overview: {
      title: '届け方の考え方', decide: '元の台帳は中央に1つ置きます。社内のアカウントはコネクタが書き、クラウドの中には利用者を作りません。',
      why: ['会社ごとに台帳を持つと、異動や出向のたびに二重に登録することになります。1つの台帳から配れば、止める操作も1回で済みます。'],
      basis: [
        D('sp800-53', 'AC-2(3) Disable Accounts', '期限が切れた、持ち主がいない、長く使われていないなどのアカウントを、決めた時間のうちに無効にするよう求める、追加の管理策です。', 'must', '時間の長さは組織が決めます。届け方を1つにすると、その時間を測れるようになります。'),
        D('sp800-207', '3章 ID 管理の説明（PDF 19〜20ページ）', '利用者のアカウントと ID の記録を作り、保管し、管理する仕組みを、判定に使う材料の1つに挙げます。', 'info', '台帳を、認証と判定より前に置いた理由です。')
      ],
      risk: '人事の登録が遅れれば、全部が遅れます。急な退職は、人事の登録を待たずに止める手順を別に作ります。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(3),
        zones: [
          { id: 'z1', ...Z3(0, 0, 2), t: '中央の管理', ic: 'briefcase', tone: 'central' },
          { id: 'z2', ...Z3(1, 0), t: '管理（各社）', ic: 'settings', item: 'conn' },
          { id: 'z3', ...Z3(1, 1, 2), t: '利用者', ic: 'people' },
          { id: 'z4', ...Z3(2, 0, 2), t: 'サーバ', ic: 'server_multiple' }
        ],
        nodes: [
          { id: 'iga', ...N3(0, 0), t: 'ID の台帳', s: '役割とグループを決める', ic: 'person_board', p: 'iga', item: 'hr' },
          { id: 'idp', ...N3(0, 1), t: '認証基盤', s: '委託先の人も入る', ic: 'person_key', p: 'idp', item: 'guest' },
          { id: 'uem', ...N3(0, 2), t: '端末の管理', ic: 'laptop_shield', p: 'p-uem', item: 'dev' },
          { id: 'con', ...N3(1, 0), t: '台帳のコネクタ', s: '中央が用意する部品', ic: 'plug_connected', p: ['p-idreg'], item: 'conn' },
          { id: 'any', ...N3(1, 1), t: '業務部門と委託先', s: '端末は登録しない', ic: 'laptop', p: ['u-dept', 'u-vendor'], item: 'guest' },
          { id: 'man', ...N3(1, 2), t: '中央管理の端末', s: '端末も登録する', ic: 'laptop_person', p: 'u-managed', item: 'dev' },
          { id: 'hr', ...N3(2, 0), t: '人事・会計', s: '入社・異動・退職', ic: 'people', p: 'p-hr', item: 'hr' },
          { id: 'ad', ...N3(2, 1), t: '社内の認証', ic: 'person_key', p: 'p-ad', item: 'write' },
          { id: 'app', ...N3(2, 2), t: '業務アプリ', ic: 'apps', p: 'p-bizapp', item: 'write' }
        ],
        edges: [
          { from: 'con', to: 'iga', kind: 'auth', lab: 'HTTPS', if: 'con' }, { from: 'con', to: 'hr', kind: 'data', lab: 'SQL', if: 'diff' },
          { from: 'con', to: 'ad', kind: 'auth', lab: 'LDAP', if: 'ldap', fs: 'r', ts: 'l', fp: .8, tp: .4, seg: 2, lt: .4 }, { from: 'con', to: 'app', kind: 'auth', if: 'appw', fs: 'r', ts: 'l', fp: .8, tp: .5 },
          { from: 'iga', to: 'idp', kind: 'auth', if: 'scim' }, { from: 'any', to: 'idp', kind: 'auth', lab: 'OIDC', if: 'oidc' }, { from: 'man', to: 'uem', kind: 'mgmt', lab: 'HTTPS', if: 'reg' }
        ],
        ifs: {
          con: I('HTTPS', 'id', '作る・止める指示の受け取りと、いまの一覧の返送', 'コネクタごとの証明書', '数分ごと', '中央から社内へ入る穴を開けないためです。', '各社の側から張り、指示は応答で届く'),
          diff: I('SQL', 'id', '人事の差分。氏名・所属・雇用の状態と日付だけ', '読み取りだけの権限。TLS', '1時間ごと', '給与や評価は、アカウントを作るのに要りません。'),
          ldap: I('LDAP', 'id', 'アカウントの作成・変更・停止', 'TLS と、書ける範囲を絞ったアカウント', '変化のたび', '社内の認証が受ける標準の方式です。'),
          appw: I('HTTPS', 'id', 'アプリの中のアカウントの作成と停止', 'アプリごとの、登録だけの権限', '変化のたび', '窓口のない古いアプリだけは、DB への登録か、依頼のチケットに替えます。'),
          scim: L.scim, oidc: L.oidc,
          reg: I('HTTPS', 'ctl', '端末の登録と、持ち主・状態', '端末ごとの証明書', '配るときと、常時', '人と端末の組を、認証の条件に使えるようにします。', '端末の側から張る')
        },
        legend: { auth: 'ID の配布と認証', data: '人事の読み取り', mgmt: '端末の登録' },
        note: 'コネクタは、社内のほかのサーバ（Linux など）にも書きます。線は代表の2本だけを描きました。' } },
      { t: 'クラウド', figure: { w: 860, h: H(3),
        zones: [
          { id: 'z1', ...Z3(0, 0, 1), t: '中央の管理', ic: 'briefcase', tone: 'central' },
          { id: 'z2', ...Z3(1, 0), t: 'SaaS', ic: 'apps' },
          { id: 'z3', ...Z3(1, 1, 2), t: '共通のアカウント', ic: 'box_multiple', tone: 'central' },
          { id: 'z4', ...Z3(2, 0, 2), t: '各社のアカウント', ic: 'cloud' }
        ],
        nodes: [
          { id: 'iga', ...N3(0, 0), t: 'ID の台帳', s: '役割のグループを配る', ic: 'person_board', p: 'iga', item: 'link' },
          { id: 'idp', ...N3(0, 1), t: '認証基盤', ic: 'person_key', p: 'idp', item: 'link' },
          { id: 'saas', ...N3(1, 0), t: '文書と会議', s: '1件ずつ、台帳につなぐ', ic: 'apps', p: 'p-office', item: 'link' },
          { id: 'fed', ...N3(1, 1), t: 'ID の連携', s: 'グループを写すだけ', ic: 'handshake', p: ['p-fed'], item: 'link' },
          { id: 'set', ...N3(1, 2), t: '権限のひな形', s: '組織に1つ', ic: 'clipboard_checkmark', p: ['p-role'], item: 'set' },
          { id: 'no', ...N3(2, 0), t: 'クラウドの中の利用者', s: '作らない', ic: 'person_prohibited', p: ['p-idreg'], tone: 'dash', item: 'nolocal' },
          { id: 'role', ...N3(2, 1), t: '人が使う役割', s: '短い期限の資格情報', ic: 'person_board', p: ['p-jit'], item: 'set' },
          { id: 'res', ...N3(2, 2), t: 'サーバと保管', ic: 'server', p: ['p-vm', 'p-store'] }
        ],
        edges: [
          { from: 'iga', to: 'saas', kind: 'auth', lab: 'SCIM', if: 'scim' }, { from: 'iga', to: 'idp', kind: 'auth', if: 'scim' }, { from: 'idp', to: 'fed', kind: 'auth', lab: 'SCIM', if: 'grp' },
          { from: 'fed', to: 'set', kind: 'mgmt', if: 'asg' }, { from: 'set', to: 'role', kind: 'mgmt', lab: 'HTTPS', if: 'push', fs: 'r', ts: 'l', seg: 2, lt: .5 }, { from: 'role', to: 'res', kind: 'data', if: 'use' }
        ],
        ifs: {
          scim: L.scim,
          grp: I('SCIM', 'id', '利用者とグループの写し', '配る側だけの許可。TLS', '変化のたび', 'クラウドの側で利用者を直さないためです。'),
          asg: I('HTTPS', 'ctl', 'グループと、ひな形の対応', '共通のアカウントの管理者だけ', '変えたとき', '人に直接ではなく、グループに割り当てます。'),
          push: I('HTTPS', 'ctl', 'ひな形から作った役割', '組織の管理の役割', '変えたとき', '各社のアカウントで、同じ名前の役割が同じ中身になります。'),
          use: I('HTTPS', 'biz', '役割での操作', '短い期限の資格情報', '作業のたび', '資格情報が漏れても、時間がたてば使えなくなります。')
        },
        legend: { auth: 'ID の配布', mgmt: '役割の割り当て', data: '操作' },
        note: '破線の箱は「置かないもの」です。サーバなどの処理が使う ID は、[認証の図面](foundation.html#pair-authn/ci)で扱います。' } }
    ] },
    items: {
      hr: { n: 1, title: '人事のデータは、差分と最小の項目だけ読む', sum: '給与や評価は渡さない', decide: '人事のシステムから、所属・雇用の状態・日付だけを差分で読みます。', why: ['人事のデータを丸ごと写すと、台帳が個人情報の倉庫になります。アカウントを作る判断に要る項目だけに絞りました。'],
        basis: [D('sp800-53', 'PS-4 Personnel Termination', '雇用が終わったら、決めた時間のうちにアクセスを止め、資格情報を無効にするよう求めます。', 'must', '時間を決めるのは組織です。人事の登録から何分で止まるかを、毎月測ります。')],
        alts: [{ opt: '各社の人事が、台帳の画面に手で登録する', why: '人事のシステムがない小さい会社には合います。入力の遅れを、月1回の突き合わせで補います。' }], risk: '人事に載らない人（派遣や出向）が抜けます。契約の側から登録する道を別に作ります。' },
      conn: { n: 2, title: 'コネクタは、社内の側から張って指示を受ける', sum: '社内への入口を増やさない', decide: '中央が用意したコネクタを各社の管理の区画に置き、中央の台帳へ張ります。',
        why: ['コネクタは、社内のアカウントを書き換えられる強い部品です。外から届く場所に置けば、それだけで狙われます。'],
        basis: [D('sp800-53', 'SC-7(5) Deny by Default — Allow by Exception', '通信を原則として断り、例外として許すよう求める、追加の管理策です。', 'must', '張る向きは、本教材で決めました。')], risk: 'コネクタが侵されると、社内のアカウントを作られます。書ける範囲を絞り、作成の件数の急な増加を見張ります。' },
      write: { n: 3, title: '社内の認証とアプリに、同じ指示で書く', sum: '片方だけ残さない', decide: '停止の指示は、社内の認証と、アプリの中のアカウントの両方へ同時に出します。',
        why: ['社内の認証を止めても、アプリが自分のパスワードを持っていれば入れます。どのアプリが自分の台帳を持つかを、先に調べておきます。'],
        basis: [D('sp800-53', 'AC-2(1) Automated System Account Management', 'アカウントの管理を、自動の仕組みで支えるよう求める、追加の管理策です。', 'must', '自動でつなげないアプリは、依頼のチケットと期限で補います。')],
        alts: [{ opt: 'アプリの側を、社内の認証に統一する', why: 'いちばん確実です。アプリの改修が要るため、更新の時期に合わせて進めます。' }], risk: '書き込みの失敗に気づかないことがあります。毎日、台帳と実際の一覧を比べます。' },
      guest: { n: 4, title: '委託先の人にも、期限つきの ID を渡す', sum: '共用のアカウントを作らない', decide: '委託先の人も一人ずつ登録し、契約の終わりを期限にします。端末は登録しません。', why: ['会社で1つの ID を使い回すと、だれの操作か分からず、一人が辞めても止められません。'],
        basis: [D('sp800-53', 'IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別して認証するよう求めます。', 'must', '一人に1つの ID を持たせる根拠です。期限は本教材で足しました。')], risk: '期限の延長が自動の作業になります。延長のたびに、担当の社員に理由を書いてもらいます。' },
      dev: { n: 5, title: '端末の登録は、中央管理の端末だけにする', sum: '管理できないものを、数に入れない', decide: '中央管理の端末だけを端末の台帳に登録し、ほかの端末は入口で絞ります。', why: ['登録だけして管理できない端末は、台帳の信用を下げます。載っているものは守られている、と言える範囲に絞りました。'],
        basis: [D('sp800-215', '4.2節 HAE-NCF-1（PDF 24ページ）', '端末の管理の仕組みを使い、端末の状態を把握して管理すべきだとします。', 'should', '対象を中央管理の端末に限ったのは、本教材の設計です。')], risk: '登録しない端末の数が見えなくなります。入口の記録から、使われている端末の種類を数えます。' },
      link: { n: 6, title: 'クラウドには、グループを写すだけにする', sum: '直すのは、元の台帳だけ', decide: '認証基盤のグループを ID の連携が写し、クラウドの側では変えません。', why: ['クラウドの画面で直せると、台帳と食い違います。直せる場所を1つにすれば、どちらが正しいかで迷いません。'],
        basis: [
          D('aws-idc', '外部の認証基盤から配る説明', '外部の認証基盤を使う場合、利用者とグループを写し、割り当てに使えるとします。', 'info', 'AWS での作り方です。', { sec: 'provisioning-when-external-idp' }),
          D('scim-core', '3.1節 externalId', '配る側が付けた識別子を、相手の側の記録に持たせられるとします。', 'may', '名前やメールアドレスが変わっても、同じ人だと分かるようにするために使います。', { u: 'https://www.rfc-editor.org/rfc/rfc7643.html#section-3.1' })
        ],
        alts: [{ opt: 'クラウドごとに、グループを作る', why: 'クラウド1つなら困りません。2つ目からは、同じ役割の中身がずれ始めます。' }], risk: '写しが止まると、退職した人が残ります。最後に写した時刻を見張ります。' },
      set: { n: 7, title: '役割の中身は、ひな形からだけ作る', sum: '同じ名前なら、同じ権限', decide: '役割のひな形を組織に1つ置き、各社のアカウントに配ります。台帳にない割り当ては、毎日の照合で返します。',
        why: ['「管理者」という名前の役割の中身が会社ごとに違えば、棚卸しのたびに中を開くことになります。名前と中身をそろえるのが先だと考えました。'],
        basis: [D('sp800-53', 'AC-6(7) Review of User Privileges', '割り当てた権限が要るかを見直し、要らないものは変えるか外すよう求める、追加の管理策です。', 'must', '中身をそろえておくと、見直しが名前の一覧で済みます。')],
        alts: [{ opt: '各社が、役割を自由に作る', why: '業務には合わせやすいです。ひな形に足りないものを各社が申請し、中央が足す形で補います。' }], risk: 'ひな形が増えすぎます。使う人が3人より少ないひな形は、まとめられないかを見直します。3人は本教材の目安です。' },
      nolocal: { n: 8, title: 'クラウドの中に、利用者と長い鍵を作らない', sum: '作れないように、上限で止める', decide: 'クラウドの中の利用者と、期限のない鍵を作る操作を、組織の上限で拒みます。',
        why: ['いちばん残りやすいのは、昔だれかが作った鍵です。ルールの文書で禁じても見つけられないので、作る操作のほうを止めます。'],
        basis: [D('sp800-53', 'IA-5(7) No Embedded Unencrypted Static Authenticators', '暗号化していない固定の資格情報を、アプリなどに埋め込まないようにするよう求める、追加の管理策です。', 'must', '埋め込みの元になる「期限のない鍵」ごと、作らないことにしました。'), cis('aws', '2.12', '77', 'Level 1', '自動', '利用者のアクセスキーを、90日以内ごとに替えるよう勧めます。漏れた鍵が使える期間を縮めるためです。', '原文は、鍵があることを前提にした勧めです。本教材は鍵を作らせない形に強め、90日は例外として残す鍵に当てます。')],
        alts: [{ opt: '鍵を作ってよいが、90日ごとに替える', why: '連携に対応しない古い道具には、これしかない場合があります。例外として台帳に載せます。90日は、CIS の推奨と同じ長さです。' }], risk: '連携できない道具のために、例外が残ります。例外の鍵には、接続元の制限を付けます。' }
    },
    body: [
      { h: '図のあとに読むところ' },
      { p: '入社から退職までの手順は[ID 台帳の章](functions.html#ch-identity)で、時間の順に見られます。ここでは「どこを通って届くか」だけを扱いました。' },
      { p: '届いているかを確かめる簡単な方法があります。先月に辞めた人を10人選び、社内の認証、文書の共有、クラウドの役割の3か所で、使えなくなった日時を調べます。日付がばらばらなら、1つの台帳から届いていない場所があります。人数は本教材の目安です。' },
      { p: 'AWS と Azure の ID の機能の違いは、[設計図帳の「ID」](../cloud-security/index.html#id)にまとめています。' }
    ]
  });

  ARCH.sheet({
    id: 'pair-authn', page: 'foundation', chapter: 'common', no: 'A-15',
    title: '端末の種類で、認証の道と届く先を分ける', short: '認証の道',
    lead: '同じ社員でも、管理の行き届いた端末と、そうでない端末では、信じられる程度が違います。{{lan|社内に直接入れる端末}}を1種類に絞り、残りは入口を通します。顧客と{{ci|自動の処理}}は、社員とは別の道に分けました。',
    overview: {
      title: '道の分け方', decide: '中央管理の端末・業務部門の端末・委託先の端末・顧客・自動の処理の5つに、別々の道を用意します。', why: ['全員を同じ厳しさにそろえると、弱い端末に合わせるか、業務が止まるかのどちらかになります。信じられる程度に合わせて、届く先のほうを変えました。'],
      basis: [
        D('sp800-207', '4.3節（PDF 34〜35ページ）', '委託先など社員でない人には、インターネットや必要なものだけを使わせ、組織の資源には届かせない使い方を示します。', 'info', '委託先の道を分ける考えの元です。画面転送を使うのは、本教材の設計です。'),
        D('sp800-53', 'IA-2(1) Multi-factor Authentication to Privileged Accounts', '特権のアカウントに、多要素認証を使うよう求める、追加の管理策です。', 'must', '本教材では、特権に限らず全員に広げました。')
      ],
      risk: '端末の種類の判定を誤ると、弱い端末が近道に入ります。判定は申告に頼らず、端末の証明書で行います。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z4(0, 0, 2), t: '利用者', ic: 'people' },
          { id: 'z2', ...Z4(0, 3), t: '外部', ic: 'globe', tone: 'dash' },
          { id: 'z3', ...Z4(1, 1, 3), t: '中央の入口', ic: 'globe_shield', tone: 'central', item: 'gate' },
          { id: 'z4', ...Z4(2, 2), t: 'DMZ', ic: 'globe_shield' },
          { id: 'z5', ...Z4(3, 0, 2), t: 'サーバ', ic: 'server_multiple' }
        ],
        nodes: [
          { id: 'man', ...N4(0, 0), t: '中央管理の端末', ic: 'laptop_person', p: 'u-managed', item: 'lan' },
          { id: 'nac', ...N4(0, 1), t: '接続口の認証', s: '証明書を確かめる', ic: 'plug_connected', p: 'p-netauth', item: 'lan' },
          { id: 'dep', ...N4(0, 2), t: '業務部門の端末', ic: 'laptop', p: 'u-dept', item: 'gate' },
          { id: 'ven', ...N4(0, 3), t: '委託先の端末', ic: 'people_team', p: 'u-vendor', item: 'vendor' },
          { id: 'idp', ...N4(1, 1), t: '認証基盤', ic: 'person_key', p: 'idp', item: 'gate' },
          { id: 'sase', ...N4(1, 2), t: 'アプリごとの入口', ic: 'globe_shield', p: 'sase', item: 'gate' },
          { id: 'vdi', ...N4(1, 3), t: '画面転送の入口', ic: 'desktop', p: 'vdi', item: 'vendor' },
          { id: 'con', ...N4(2, 2), t: '入口のコネクタ', s: '内から張る', ic: 'plug_connected', p: ['p-ztna'], item: 'gate' },
          { id: 'ad', ...N4(3, 0), t: '社内の認証', ic: 'person_key', p: 'p-ad', item: 'lan' },
          { id: 'app', ...N4(3, 2), t: '業務アプリ', ic: 'apps', p: 'p-bizapp' }
        ],
        edges: [
          { from: 'man', to: 'nac', kind: 'auth', if: 'eap' }, { from: 'man', to: 'ad', kind: 'auth', lab: 'Kerberos', if: 'krb' }, { from: 'ad', to: 'app', kind: 'auth', if: 'tick' },
          { from: 'dep', to: 'sase', kind: 'data', lab: 'HTTPS', if: 'zt' }, { from: 'ven', to: 'vdi', kind: 'data', lab: 'HTTPS', if: 'scr' },
          { from: 'sase', to: 'idp', kind: 'auth', if: 'oidc' }, { from: 'vdi', to: 'sase', kind: 'data', if: 'via' },
          { from: 'con', to: 'sase', kind: 'auth', lab: 'HTTPS', if: 'con' }, { from: 'con', to: 'app', kind: 'data', lab: 'HTTPS', if: 'app' }
        ],
        ifs: {
          eap: I('802.1X', 'id', '端末の証明書', '端末ごとの証明書。盗まれたら失効させる', '接続のたび', '社内の LAN の口に挿しただけでは、つながらないようにします。'),
          krb: I('Kerberos', 'id', '本人の確認と、アプリを使うためのチケット', '本人の認証と、端末の登録', 'ログインのたび', '社内の古いアプリの多くが、この方式だけを受けます。'),
          tick: I('Kerberos', 'id', 'アプリを使うためのチケット。端末が持って行く', '短い期限の、暗号化したチケット', 'アプリを開くたび', 'アプリはチケットを見るだけで済み、パスワードを受け取りません。', '線は信頼の向き。通信は端末から'),
          zt: I('HTTPS', 'biz', 'アプリへの要求', '認証と、端末の検知の状態', '常時', '社内にいるときも、外と同じ入口を通します。'),
          scr: I('HTTPS', 'biz', '画面と、操作の入力だけ', '相手の会社の ID を連携。貼り付けを止める', '作業の間', '管理できない端末に、データを渡さないためです。'),
          oidc: L.oidc, app: L.app,
          via: I('HTTPS', 'biz', '仮想の端末からの要求', '仮想の端末の証明書', '作業の間', '画面の中からも、許したアプリにしか届かないようにします。'),
          con: I('HTTPS', 'id', '許可された通信の受け取り', 'コネクタごとの証明書', '常時', '社内に、外からの穴を開けずに済みます。', '社内の側から張る')
        },
        legend: { auth: '認証', data: '利用者の接続' },
        note: '業務部門の端末は、社内の LAN でも出口だけの区画に入ります。Kerberos の線は、チケットが効く先を表します。' } },
      { t: 'クラウド', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z4(0, 0, 2), t: '利用者', ic: 'people' },
          { id: 'z2', ...Z4(0, 3), t: '開発', ic: 'code' },
          { id: 'z3', ...Z4(1, 0, 2), t: '中央の認証', ic: 'person_key', tone: 'central' },
          { id: 'z4', ...Z4(2, 0), t: '共通', ic: 'box_multiple', tone: 'central' },
          { id: 'z5', ...Z4(3, 0, 3), t: '各社のアカウント', ic: 'cloud' }
        ],
        nodes: [
          { id: 'staff', ...N4(0, 0), t: '社員の端末', s: '状態で範囲を変える', ic: 'laptop_person', p: 'staff', item: 'range' },
          { id: 'ven', ...N4(0, 1), t: '委託先の端末', ic: 'people_team', p: 'u-vendor', item: 'vendor' },
          { id: 'cust', ...N4(0, 2), t: '顧客のブラウザ', ic: 'person_heart', p: 'u-customer', item: 'ciam' },
          { id: 'ci', ...N4(0, 3), t: '自動のビルド', ic: 'arrow_repeat_all', p: 'p-build', item: 'ci' },
          { id: 'idp', ...N4(1, 0), t: '認証基盤', ic: 'person_key', p: 'idp', item: 'range' },
          { id: 'pam', ...N4(1, 1), t: '特権の中継', s: '期限つきで貸す', ic: 'key_multiple', p: 'pam', item: 'vendor' },
          { id: 'ciam', ...N4(1, 2), t: '顧客の認証', ic: 'person_heart', p: 'ciam', item: 'ciam' },
          { id: 'fed', ...N4(2, 0), t: 'ID の連携', ic: 'handshake', p: ['p-fed'], item: 'range' },
          { id: 'role', ...N4(3, 0), t: '人が使う役割', ic: 'person_board', p: ['p-jit'], item: 'range' },
          { id: 'lend', ...N4(3, 1), t: '貸し出す役割', s: '委託先と特権', ic: 'key', p: ['p-jit'], item: 'vendor' },
          { id: 'app', ...N4(3, 2), t: '公開するアプリ', ic: 'apps', p: ['p-vm'], item: 'ciam' },
          { id: 'dep', ...N4(3, 3), t: '配備の役割', s: '実行ごとに終わる', ic: 'rocket', p: ['p-wid'], item: 'ci' }
        ],
        edges: [
          { from: 'staff', to: 'idp', kind: 'auth', lab: 'OIDC', if: 'oidc' }, { from: 'ven', to: 'pam', kind: 'data', lab: 'HTTPS', if: 'ask' }, { from: 'pam', to: 'idp', kind: 'auth', if: 'fedv' },
          { from: 'cust', to: 'ciam', kind: 'auth', lab: 'OIDC', if: 'cust' }, { from: 'idp', to: 'fed', kind: 'auth', lab: 'SAML', if: 'saml' }, { from: 'fed', to: 'role', kind: 'auth', lab: 'SAML', if: 'saml' },
          { from: 'pam', to: 'lend', kind: 'data', lab: 'HTTPS', if: 'role' }, { from: 'ciam', to: 'app', kind: 'auth', lab: 'OIDC', if: 'tok' }, { from: 'ci', to: 'dep', kind: 'auth', lab: 'OIDC', if: 'ci' }
        ],
        ifs: {
          oidc: L.oidc, saml: L.saml, role: L.role,
          ask: I('HTTPS', 'ctl', '作業の申請と、操作', '相手の会社の ID を連携。承認', '作業のたび', '委託先の人に、常に使える役割を渡さないためです。'),
          fedv: I('OIDC', 'id', '本人の確認の要求', '相手の会社の ID を連携', 'ログインのたび', '委託先の人も、同じ基盤で確かめます。'),
          cust: I('OIDC', 'id', '顧客の本人の確認', 'パスキーなど。リスクで段階を変える', 'ログインのたび', '社員の基盤と、障害も攻撃も分けます。'),
          tok: I('OIDC', 'id', '顧客を表すトークン', '署名と、短い期限', 'ログインのたび', 'アプリは署名を確かめるだけで、パスワードを持ちません。'),
          ci: I('OIDC', 'id', 'どの保管庫の、どの枝の実行かを表すトークン', '署名と、枝の名前の条件', '実行のたび', '長く使う鍵を、開発の道具に置かずに済みます。')
        },
        legend: { auth: '認証', data: '特権の申請と貸し出し' },
        note: '中央管理の端末は条件を満たせば広い範囲の役割を、業務部門の端末は部門のアカウントの役割だけを使えます。' } }
    ] },
    items: {
      lan: { n: 1, title: '社内に直接入れるのは、中央管理の端末だけ', sum: '証明書で、LAN の口から確かめる', decide: '中央管理の端末だけが、証明書で LAN に入り、社内の認証で業務アプリを使います。',
        why: ['社内のアプリには、社内の認証しか受けないものが残っています。近道を全部閉じる前に、通れる端末のほうを絞りました。', '米国の文書は、社内とクラウドのすべてのアプリの接続を、組織の認証基盤に通すべきだとしています。この近道は移行の途中の形で、目指す形ではありません。'],
        basis: [
          D('sp800-215', '4.3節 HAE-NCF-2（PDF 25ページ）', 'すべてのアプリへの接続を、組織が管理する認証基盤に通し、フィッシングに強い認証を使うべきだとします。', 'should', '近道は、この向きに届いていません。残す理由と期限を台帳に書きます。'),
          D('sp800-53', 'IA-3(1) Cryptographic Bidirectional Authentication', '暗号を使い、両側が互いを確かめてから接続するよう求める、追加の管理策です。', 'must', 'LAN の口で、端末と網の側の両方が証明書を示す形にしました。')
        ],
        alts: [{ opt: '社内のアプリも、すべてアプリごとの入口に通す', why: '目指す形です。社内の認証しか受けないアプリを、入れ替えるか包むかで減らしながら移ります。' }], risk: '近道の端末が侵されると、社内のアプリに広く届きます。アプリの側でも役割で絞ります。' },
      gate: { n: 2, title: '業務部門の端末は、社内でも外と同じ道を通す', sum: '場所を、信じる理由にしない', decide: '業務部門の端末は、社内の LAN でも出口だけの区画に入り、アプリごとの入口から戻ってきます。',
        why: ['遠回りに見えます。けれども、社内と社外で動きを変えると、社内にいるだけで通れる穴が必ずできます。'],
        basis: [D('sp800-207', '2.1節 原則2（PDF 15ページ）', '組織のネットワークの上にいるというだけで、自動で信じるべきではないとします。', 'should', '社内からの接続も、外と同じ手順で確かめる形にしました。')],
        alts: [{ opt: '社内の LAN では、直接届くようにする', why: '遅れが少なくなります。端末の管理を中央にそろえられたら、1つ目の道に移します。' }], risk: '入口が止まると、社内の業務も止まります。入口は2つ以上の拠点に置き、切り替えを試します。' },
      vendor: { n: 3, title: '委託先は、画面転送と貸し出しの役割だけ', sum: '端末を信じず、データを渡さない', decide: '社内のシステムは画面転送だけ、クラウドは期限つきで貸す役割だけで使ってもらいます。', why: ['相手の端末の状態は、契約で求めても確かめられません。端末が侵されている前提で、渡すものを画面だけにしました。'],
        basis: [D('sp800-53', 'AC-17(3) Managed Access Control Points', '外からの接続を、許可した管理された入口に通すよう求める、追加の管理策です。', 'must', '入口を画面転送に絞ったのは、本教材の設計です。')],
        alts: [{ opt: '管理した端末を、委託先に貸す', why: '長く働く人には合います。配る・直す・回収する手間を、中央が負うことになります。' }], risk: '画面を写真に撮られることは防げません。だれの画面かが分かる透かしを入れ、記録を残します。' },
      range: { n: 4, title: 'クラウドでは、端末の状態で使える役割を変える', sum: '拒むより、範囲を狭める', decide: '条件を満たす端末には業務の役割を、満たさない端末には部門のアプリの役割だけを使わせます。', why: ['「拒む」だけにすると、急ぎの仕事のために例外が増えます。狭い範囲で仕事を続けられる道を残しました。'],
        basis: [D('sp800-207', '2.1節 原則4（PDF 15〜16ページ）', '利用者・アプリ・端末の状態を含む、変わりうる条件で、使えるかを決めるとします。', 'info', '端末の状態を、範囲の段階に使いました。')], risk: '段階が増えると、なぜ使えないのかが本人に分かりません。直し方を画面に出します。' },
      ciam: { n: 5, title: '顧客の認証は、社員の基盤と分ける', sum: '数も、攻撃も、止めてよい時間も違う', decide: '顧客の認証は別の製品か別の環境に置き、社員の認証基盤とつなぎません。', why: ['顧客の側には、知らない端末から大量のログインの試みが届きます。同じ基盤だと、その攻撃で社員の仕事まで止まります。'],
        basis: [D('sp800-53', 'IA-8 Identification and Authentication (Non-organizational Users)', '組織の外の利用者を、一意に識別して認証するよう求めます。', 'must', '基盤を分けることは、本教材の設計です。')],
        alts: [{ opt: '1つの製品の中で、区切りだけを分ける', why: '費用は抑えられます。提供元の障害で両方が止まることを、受け入れられる場合に選びます。' }], risk: '社員が顧客でもある場合に、2つの ID を持ちます。社員の権限を、顧客の ID に付けないようにします。' },
      ci: { n: 6, title: '自動の処理には、実行ごとの身分を渡す', sum: '鍵を保管せずに済ませる', decide: '開発の道具は、実行のたびに署名つきの身分を示し、短い期限の役割を受け取ります。',
        why: ['開発の道具に置いた長い鍵は、漏れても気づきにくいものです。置かなければ、漏れません。'],
        basis: [
          D('gc-wif', '「Why use Workload Identity Federation?」の項', '外で動く処理に長い鍵を配る方法には、管理の負担と危険があるとし、連携で鍵をなくせるとします。', 'info', 'Google Cloud の説明です。AWS と Azure にも、同じ考えの連携があります。', { sec: 'why' }),
          D('sp800-53', 'IA-9 Service Identification and Authentication', 'サービスとアプリを、通信の前に一意に識別して認証するよう求めます。', 'must', '人だけでなく、処理にも1つずつ身分を持たせました。')
        ],
        alts: [{ opt: '鍵を秘密の保管庫に置き、短い間隔で替える', why: '連携に対応しない道具で使います。保管庫を使うための最初の身分が、また要ります。' }], risk: '枝の名前の条件が緩いと、だれの変更でも配備できます。保護した枝だけを許します。' }
    },
    body: [
      { h: '認証と、通信の道を分けて読む' },
      { p: '業務の要求と、本人を確かめるやり取りは、別の道を通ります。図では色で分けました。認証の失敗と、通信の失敗では、直す担当も違います。' },
      { p: '問い合わせの窓口には、2つの質問を用意しておきます。「ログインの画面は出ましたか」と「ほかのアプリは開けますか」です。画面が出ないなら通信、画面が出て断られるなら認証、1つのアプリだけなら、そのアプリの設定を先に見ます。' },
      { p: 'ログインの画面の裏で何が起きるかは[認証の章](functions.html#ch-authn)に、クラウドでの認証の部品は[設計図帳の「ゼロトラスト」](../cloud-security/index.html#zt)にあります。' }
    ]
  });

  ARCH.sheet({
    id: 'pair-authz', page: 'foundation', chapter: 'common', no: 'A-16',
    title: '許すかどうかを、手前と奥で二度確かめる', short: '判定の場所',
    lead: '入口を通ったあとも、まだ判定は残ります。社内では{{pep|アプリの手前の関所}}が問い合わせ、クラウドでは{{cap|組織の上限}}から{{res|保管と鍵}}までが順に効きます。',
    overview: {
      title: '判定の重ね方', decide: 'ルールは中央で決め、判定は各社の近くで行い、強制は通信が必ず通る場所で行います。最後に、データの側でも絞ります。', why: ['判定を中央の1か所に集めると、中央が止まったときに全社の業務が止まります。ルールの置き場所と、判定する場所を分けて、両方の弱点を避けました。'],
      basis: [
        D('sp800-162', '2.4.3節（PDF 24〜25ページ）', '判定と強制の部品は、分けて置くことも、中央に集めることもできるとします。', 'may', '判定を各社に、ルールの元を中央に置く形を選びました。'),
        D('sp800-207', '3章（PDF 18〜19ページ）', '許すかを決める部品と、接続を開いて終わらせる強制の部品を分けて示します。', 'info', '図の「判定」と「関所」は、この2つに当たります。')
      ],
      risk: '重ねるほど、使えない理由が分かりにくくなります。どの段で断ったかを、記録と画面に残します。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z4(0, 0), t: '利用者', ic: 'people' },
          { id: 'z2', ...Z4(0, 1), t: 'DMZ', ic: 'globe_shield' },
          { id: 'z3', ...Z4(1, 0, 1), t: '関所と判定', ic: 'scales', item: 'pep' },
          { id: 'z4', ...Z4(2, 0, 0, 2), t: 'サーバ', ic: 'server_multiple' },
          { id: 'z5', ...Z4(2, 1), t: '中央', ic: 'briefcase', tone: 'central' },
          { id: 'z6', ...Z4(0, 2, 2, 2), t: '管理（各社）', ic: 'settings', item: 'jump' },
          { id: 'z7', ...Z4(1, 3), t: '中央', ic: 'briefcase', tone: 'central' },
          { id: 'z8', ...Z4(3, 2), t: 'サーバの管理の口', ic: 'server' }
        ],
        nodes: [
          { id: 'man', ...N4(0, 0), t: '中央管理の端末', s: '社内から直接', ic: 'laptop_person', p: 'u-managed', item: 'two' },
          { id: 'con', ...N4(0, 1), t: '入口のコネクタ', s: '業務部門と委託先', ic: 'plug_connected', p: ['p-ztna'], item: 'two' },
          { id: 'pep', ...N4(1, 0), t: 'アプリの手前の関所', ic: 'globe_shield', p: ['p-apigw', 'p-ztna'], item: 'pep' },
          { id: 'pdp', ...N4(1, 1), t: '許すかの判定', s: 'ルールの写しを持つ', ic: 'scales', p: 'p-pdp', item: 'pap' },
          { id: 'app', ...N4(2, 0), t: '業務アプリ', ic: 'apps', p: 'p-bizapp' },
          { id: 'db', ...N4(3, 0), t: '業務の DB', s: '行と列の権限', ic: 'database', p: 'p-bizdb', item: 'res' },
          { id: 'pap', ...N4(2, 1), t: 'アクセスのルール', ic: 'document_checkmark', p: 'p-pap', item: 'pap' },
          { id: 'adm', ...N4(0, 2), t: '管理用の端末', ic: 'person_wrench', p: 'u-admin', item: 'jump' },
          { id: 'jump', ...N4(1, 2), t: '踏み台', s: '中継と録画', ic: 'key_multiple', p: ['p-relay', 'p-video'], item: 'jump' },
          { id: 'jit', ...N4(1, 3), t: '特権の許可', ic: 'clipboard_checkmark', p: 'pamok', item: 'jump' },
          { id: 'os', ...N4(3, 2), t: 'OS と DB の管理者', ic: 'wrench', p: ['p-bizapp', 'p-bizdb'], item: 'jump' }
        ],
        edges: [
          { from: 'man', to: 'pep', kind: 'data', lab: 'HTTPS', if: 'app' }, { from: 'con', to: 'pep', kind: 'data', lab: 'HTTPS', if: 'app', fs: 'r', ts: 'l', fp: .3, tp: .8, seg: 2, lt: .5 },
          { from: 'pep', to: 'pdp', kind: 'auth', if: 'pdp' }, { from: 'pep', to: 'app', kind: 'data', lab: 'HTTPS', if: 'pass' }, { from: 'app', to: 'db', kind: 'data', lab: 'SQL', if: 'sql' },
          { from: 'pdp', to: 'pap', kind: 'mgmt', lab: 'HTTPS', if: 'rule' }, { from: 'adm', to: 'jump', kind: 'data', lab: 'HTTPS', if: 'adm' }, { from: 'jump', to: 'jit', kind: 'mgmt', if: 'jit' }, { from: 'jump', to: 'os', kind: 'data', lab: 'SSH', if: 'ssh' }
        ],
        ifs: {
          app: L.app, pdp: L.pdp, sql: L.sql, ssh: L.ssh,
          pass: I('HTTPS', 'biz', '許された要求と、利用者を表す情報', '関所の証明書。アプリは関所からだけ受ける', '常時', 'アプリに直接届く道を残すと、判定を飛ばされます。'),
          rule: I('HTTPS', 'ctl', 'アクセスのルールと、版の番号', 'TLS と証明書', '変わったとき', '切れても、最後の版で判定を続けられます。', '各社の側から取りに行く'),
          adm: I('HTTPS', 'ctl', '管理の作業の申請と、操作', '多要素認証', '作業のたび', '管理の操作を、1つの入口に集めます。'),
          jit: I('HTTPS', 'ctl', '承認の確認と、使い捨ての資格情報', '踏み台ごとの証明書', '作業のたび', '承認のない作業では、資格情報が出てこないようにします。', '踏み台の側から張る')
        },
        legend: { data: '利用者と管理者の要求', auth: '可否の問い合わせ', mgmt: 'ルールと承認' },
        note: 'Windows のサーバの管理には、同じ踏み台で画面の転送を使います。' } },
      { t: 'クラウド', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z4(1, 0), t: '組織', ic: 'building_multiple', tone: 'central', item: 'cap' },
          { id: 'z2', ...Z4(0, 1), t: '利用者', ic: 'people', tone: 'dash' },
          { id: 'z3', ...Z4(0, 2), t: '中央', ic: 'briefcase', tone: 'central' },
          { id: 'z4', ...Z4(1, 1, 2, 3), t: '各社のアカウント', ic: 'cloud' },
          { id: 'z5', ...Z4(2, 3), t: '中央', ic: 'briefcase', tone: 'central' }
        ],
        nodes: [
          { id: 'cap', ...N4(1, 0), t: 'クラウドの上限', s: '各社は外せない', ic: 'document_checkmark', p: 'p-scp', item: 'cap' },
          { id: 'cust', ...N4(0, 1), t: '顧客のブラウザ', ic: 'person_heart', p: 'u-customer' },
          { id: 'pamok', ...N4(0, 2), t: '特権の許可', ic: 'clipboard_checkmark', p: 'pamok', item: 'iam' },
          { id: 'gw', ...N4(1, 1), t: 'API の入口', s: 'ここだけ公開', ic: 'globe', p: 'p-apigw', item: 'pep' },
          { id: 'app', ...N4(2, 1), t: 'アプリ', s: '非公開', ic: 'apps', p: ['p-vm'] },
          { id: 'db', ...N4(3, 1), t: 'DB と保管', s: '自分の側でも絞る', ic: 'database', p: ['p-store'], item: 'res' },
          { id: 'iam', ...N4(1, 2), t: '役割ごとの許可', ic: 'person_board', p: ['p-role'], item: 'iam' },
          { id: 'pdp', ...N4(2, 2), t: '許すかの判定', ic: 'scales', p: 'p-pdp', item: 'pap' },
          { id: 'kms', ...N4(3, 2), t: '鍵の管理', s: '復号できる役割を限る', ic: 'key', p: 'p-kms', item: 'res' },
          { id: 'pap', ...N4(2, 3), t: 'アクセスのルール', ic: 'document_checkmark', p: 'p-pap', item: 'pap' }
        ],
        edges: [
          { from: 'cap', to: 'z4', kind: 'mgmt', if: 'limit', fs: 'b', ts: 't' }, { from: 'cust', to: 'gw', kind: 'data', lab: 'HTTPS', if: 'app' }, { from: 'gw', to: 'app', kind: 'data', lab: 'HTTPS', if: 'pass' },
          { from: 'app', to: 'db', kind: 'data', lab: 'SQL', if: 'sql' }, { from: 'app', to: 'pdp', kind: 'auth', if: 'pdp' }, { from: 'db', to: 'kms', kind: 'data', if: 'dec' },
          { from: 'pamok', to: 'iam', kind: 'mgmt', lab: 'HTTPS', if: 'role' }, { from: 'pdp', to: 'pap', kind: 'mgmt', if: 'rule' }
        ],
        ifs: {
          limit: I('HTTPS', 'ctl', '使える操作の上限', '組織の管理者の承認', '変えたとき', '各社の管理者より上で効かせます。'),
          app: L.app, pdp: L.pdp, sql: L.sql, role: L.role,
          pass: I('HTTPS', 'biz', '許された要求と、利用者を表す情報', '入口からの通信だけを許す', '常時', 'アプリを、直接公開しないためです。'),
          dec: I('HTTPS', 'ctl', 'データの鍵を開く要求', '決めた役割だけ。利用を記録する', '読み書きのたび', '保管の設定を誤って公開しても、鍵が使えなければ読めません。'),
          rule: I('HTTPS', 'ctl', 'アクセスのルールと、版の番号', 'TLS と証明書', '変わったとき', '各社の判定が、同じルールで動きます。', '各社の側から取りに行く')
        },
        legend: { data: '利用者の要求', auth: '可否の問い合わせ', mgmt: '上限・ルール・特権' },
        note: '役割ごとの許可は、アプリの処理が DB を読むときにも効きます。線は省きました。' } }
    ] },
    items: {
      pep: { n: 1, title: '通信が必ず通る場所に、関所を置く', sum: 'アプリに直接届く道を残さない', decide: 'アプリの手前に関所を置き、アプリは関所からの通信だけを受けます。', why: ['判定がどれほど正しくても、通らずに届く道があれば意味がありません。先に「道が1つか」を確かめます。'],
        basis: [D('sp800-207', '3.4.1節 4項（PDF 30ページ）', '組織の資源には、強制の場所（PEP）を通らずに届くべきではないとします。', 'should', 'アプリの側の接続元の制限と、組にしました。'), D('sp800-53', 'AC-3 Access Enforcement', '決めたルールに従って、承認された利用だけを強制するよう求めます。', 'must', '強制の場所を、関所とデータの側の2か所にしました。')],
        alts: [{ opt: 'アプリの中だけで判定する', why: '業務の細かい条件は書きやすいです。アプリごとに漏れ方が変わるため、粗い判定は手前に出します。' }], risk: '関所が増えると、証明書と設定の管理も増えます。ひな形から作り、手で直さないようにします。' },
      two: { n: 2, title: '2つの道から来ても、同じ関所に集める', sum: '社内の近道も、判定は飛ばさない', decide: '社内から直接来る端末も、入口のコネクタから来る端末も、同じ関所で確かめます。', why: ['近道は「認証の道」が違うだけです。ここで合流させれば、アプリの側は1つの設定で済みます。'],
        basis: [O('合流の場所は、本教材の設計です。社内の近道には、認証基盤の状態が届きにくいという弱さが残ります。')], alts: [{ opt: '道ごとに、別の関所を置く', why: '道が切れても、もう片方は動きます。ただ、同じルールを2か所で保つため、版がずれやすくなります。' }], risk: '社内の近道では、端末の状態が古いことがあります。判定に使う状態に、取った時刻を付けます。' },
      pap: { n: 3, title: 'ルールは中央で書き、判定は近くで行う', sum: '切れても、最後の版で続ける', decide: 'ルールの元は中央の1か所に置き、各社の判定の部品が写しを持ちます。', why: ['遠くの判定を待つと、1回の操作に何度も往復が入ります。写しを持てば速く、切れても続けられます。'],
        basis: [D('sp800-162', '2.4.3節（PDF 24〜25ページ）', '現地の組織が、中央で管理するルールの置き場所を使い、別の判定の部品を動かす場合を示します。', 'info', '本教材の形に近い例です。')],
        alts: [{ opt: '判定も、中央の1か所で行う', why: 'ルールの変更がすぐ全体に効きます。拠点が1つの組織なら、こちらのほうが簡単です。' }], risk: '古い写しで判定し続けることがあります。版の古さに上限を決め、過ぎたら知らせます。' },
      jump: { n: 4, title: '管理の操作だけは、別の道と別の承認', sum: '踏み台を通らない管理は、異常', decide: '管理者は踏み台から入り、承認があるときだけ資格情報が差し込まれます。', why: ['業務の関所は、業務の操作しか分かりません。サーバそのものを触る人には、録画と承認のある道が要ります。'],
        basis: [D('sp800-53', 'AC-6(9) Log Use of Privileged Functions', '特権の機能を使ったことを記録するよう求める、追加の管理策です。', 'must', '文字の記録に加えて、画面の録画を足しました。')],
        alts: [{ opt: 'クラウドの管理の機能で、直接つなぐ', why: 'クラウドのサーバでは有力です。AWS の Session Manager は、外からの口も踏み台も鍵も要らないとされています。' }], risk: '踏み台が止まると直せません。封をした緊急用の道を、半年に1回試します。' },
      cap: { n: 5, title: '上限は、許可を与えずに枠だけを決める', sum: '許可は、内側で別に与える', decide: '組織の上限で枠を決め、実際の許可は役割ごとに与えます。両方がそろったときだけ使えます。', why: ['上限で許可まで配ろうとすると、会社ごとの違いを全部中央が書くことになります。枠と許可を分ければ、各社は枠の中で自由に動けます。'],
        basis: [D('aws-scp', 'SCP の説明（冒頭）', 'SCP は権限を与えず、使える権限の上限を決めるとします。', 'info', 'AWS の例です。', { sec: 'data-from-iam' }), D('sp800-53', 'AC-6 Least Privilege', '割り当てた仕事に要る権限だけを許すよう求めます。', 'must', '枠の中の許可を絞る根拠です。')], risk: '上限は、管理アカウントなど一部の ID に効きません。効かない ID の一覧を作ります。' },
      iam: { n: 6, title: '強い役割は、申請のあとに期限つきで渡す', sum: '常に持つ人を、ゼロに近づける', decide: '特権の許可が、申請と承認を受けて、期限つきで役割を有効にします。', why: ['強い権限を常に持つ人は、休みの日も狙われます。使う時間だけ有効にすれば、奪われたときに使える時間が短くなります。'],
        basis: [D('sp800-53', 'AC-2(6) Dynamic Privilege Management', '決めた、動的な権限の管理の仕組みを使うよう求める、追加の管理策です。', 'must', '期限つきの有効化を、その仕組みに選びました。'), D('az-pim', 'PIM の説明', '時間と承認に基づいて役割を有効にする機能を挙げます。', 'info', 'Azure での作り方の例です。')], risk: '夜間に承認する人がいないと、作業が止まります。緊急のときの、後から承認する道を決めておきます。' },
      res: { n: 7, title: '最後は、データの側でもう一度絞る', sum: 'DB・保管・鍵の権限', decide: 'DB の行と列の権限、保管のルール、鍵を使える役割の3つを、アプリとは別に決めます。', why: ['アプリに弱点があると、手前の判定は全部すり抜けます。データの側の判定は、そのときに残る最後の壁です。'],
        basis: [D('aws-rcp', 'RCP の説明（冒頭）', '組織の外の相手が、組織の中の資源に届く範囲を絞りたいときに使うとします。', 'info', 'AWS では、保管の側の上限も組織で決められます。対応するサービスは一部です。', { sec: 'rcp-supported-services' }), D('sp800-53', 'SC-12 Cryptographic Key Establishment and Management', '暗号を使うときは、決めた要件に従って鍵を作り、管理するよう求めます。', 'must', '鍵を使える人を、データを読める人の絞り込みに使いました。')],
        alts: [{ opt: 'アプリの権限だけに任せる', why: '小さいシステムでは十分なこともあります。個人情報や資金を扱う DB では、選びません。' }], risk: 'データの側の権限は、作った後に見直されません。人の棚卸しと同じ日に見直します。' }
    },
    body: [
      { h: '断られたときに、どこを見るか' },
      { p: '外側から順に、上限、役割、入口、判定、データの権限と見ていきます。内側から調べ始めると、上限で断られているのに DB の権限を広げてしまう、という事故が起きます。' },
      { p: 'そのためには、どの段で断ったかが画面か記録に残っていなければなりません。利用者には「申請の番号と窓口」だけを見せ、理由の詳細は担当者の画面に出します。断った理由をそのまま見せると、越え方を教えることになるためです。' },
      { p: '判定の材料とルールの書き方は、[認可の章](functions.html#ch-authz)で扱います。' }
    ]
  });

  ARCH.sheet({
    id: 'guardrail', page: 'foundation', chapter: 'common', no: 'A-17',
    title: 'クラウドの上限は、調べて、試して、広げる', short: '上限の広げ方',
    lead: '組織の上限は、1行で全社の業務を止められる仕組みです。だから、書くことより広げ方に手間をかけます。{{use|使われ方を調べ}}、{{stage|試す場所で動かし}}、{{exc|外れるものを1か所に集めます}}。',
    overview: {
      title: '広げ方の考え方', decide: '調べる、記録だけで動かす、少数の会社で効かせる、全体に広げる、の順に進めます。例外は専用の場所に置き、期限を付けます。', why: ['最初から全体に付けるほうが、守りは早く届きます。しかし、どこかの会社が知らずに使っていれば、その瞬間に業務が止まります。止まった経験は、次の上限への反対になります。'],
      basis: [
        D('aws-scp', '「Testing effects of SCPs」の注意', '影響を十分に試さずに、組織の最上位へ付けないよう強く勧め、アカウントを少しずつ移して試す方法を示します。', 'should', '手順の骨組みは、この勧めから取りました。', { sec: 'scp-warning-testing-effect', q: 'one at a time, or at least in small numbers' }),
        D('az-pol', '「Recommendations for managing policies」の項', '止める前に、まず記録だけの効果から始めるよう勧めます。', 'should', 'Azure でも、同じ順番にできます。', { sec: 'recommendations-for-managing-policies' }),
        D('gc-dry', '概要', '本番で効かせる前に、違反を記録だけする方法で組織のポリシーを試せるとします。', 'info', 'Google Cloud でも、同じ順番にできます。')
      ],
      risk: '試す期間に出なかった使い方（年に1回の処理など）は見つかりません。広げた後の1年は、拒んだ記録を毎月見ます。'
    },
    figure: { type: 'flow', nw: 230, nh: 72,
      lanes: [{ t: '中央の基盤の担当', ic: 'briefcase', tone: 'central' }, { t: '各社の担当', ic: 'building_multiple' }, { t: '組織の仕組み', ic: 'settings' }],
      steps: [
        { lane: 2, t: '使われていない機能を調べる', s: '最後に使った日の記録', ic: 'document_search', p: ['p-ciem'], item: 'use' },
        { lane: 0, t: '止める線の案を書く', s: '取り返しがつかないものだけ', ic: 'clipboard_edit', p: ['p-std'], item: 'line' },
        { lane: 2, t: '記録だけで動かす', s: '拒まずに、違反を数える', ic: 'eye', p: ['p-scp'], item: 'stage' },
        { lane: 1, t: '困る処理がないかを確かめる', s: '違反の一覧を受け取る', ic: 'clipboard_checkmark', p: ['p-subsec'], item: 'stage' },
        { lane: 0, t: '試す会社から効かせる', s: '数アカウントずつ', ic: 'arrow_swap', p: ['p-scp'], item: 'grow' },
        { lane: 1, same: true, t: '合わないものは例外を申請', s: '理由と、終わりの日', ic: 'megaphone_loud', p: ['p-exc'], item: 'exc' },
        { lane: 2, same: true, t: '例外の置き場所へ移す', s: '記録は増やす', ic: 'box_multiple', p: ['p-exc'], item: 'exc' },
        { lane: 0, t: '全体に広げ、拒んだ記録を見る', s: '最上位に付けるものは最少に', ic: 'shield_checkmark', p: ['p-ccm'], item: 'out' }
      ],
      edges: [{ from: 's0', to: 's1', kind: 'step' }, { from: 's1', to: 's2', kind: 'step' }, { from: 's2', to: 's3', kind: 'step' }, { from: 's3', to: 's4', kind: 'step' }, { from: 's4', to: 's5', kind: 'step' }, { from: 's5', to: 's6', kind: 'step' }, { from: 's4', to: 's7', kind: 'step' }],
      note: '同じ段の3つは、並べて進めます。Azure では記録だけの効果、Google Cloud では予行の設定が、3段目に当たります。' },
    items: {
      use: { n: 1, title: '先に、使われていない機能を洗い出す', sum: '使っていないものから止める', decide: '最後に使った日と操作の記録から、90日使われていない機能を一覧にします。', why: ['使っている機能を止めるには話し合いが要りますが、使っていないものなら要りません。早く効く所から始めます。90日は本教材の目安です。'],
        basis: [D('aws-scp', '「Testing effects of SCPs」の注意', '使われているかを、最後に使った日の情報や、操作の記録で調べる方法を挙げます。', 'info', 'AWS での調べ方です。', { sec: 'scp-warning-testing-effect' })],
        alts: [{ opt: '各社に、使っている機能を聞く', why: '記録に出ない予定も分かります。答えの正確さが会社でばらつくため、記録の一覧を見せてから聞きます。' }], risk: '年に1回だけ使う機能を落とします。決算と災害の備えの処理は、別に聞きます。' },
      line: { n: 2, title: '止める線は、取り返しがつかないものだけ', sum: '数を増やしすぎない', decide: '外への公開、記録の停止、許していない地域、期限のない鍵の作成など、少数の線に絞ります。', why: ['細かい設定まで上限で縛ると、例外の申請が仕事になります。直せば済むものは、[点検](foundation.html#cloud-check)に回しました。'],
        basis: [D('az-mg', '勧めの一覧', '最上位の範囲での割り当ては、数を絞るとします。', 'should', '受け継いだ決まりの原因を探すのが難しくなるため、という説明が付いています。', { sec: 'management-group-recommendations' }), O('線の選び方は、本教材の設計です。データが外に出ると回収できない、記録が消えると調べられない、という2つを軸にしました。')], alts: [{ opt: '細かい設定も、すべて上限で止める', why: '誤りは入りにくくなります。ただ、例外の申請が増え、急ぐ人が別の契約で作り始めます。' }], risk: '線に選ばなかった設定の誤りは残ります。点検の結果から、線を足す候補を半年ごとに選びます。' },
      stage: { n: 3, title: '拒まずに、記録だけで2週間動かす', sum: 'だれが困るかを先に知る', decide: '記録だけの設定で動かし、違反の一覧を各社に渡します。', why: ['「困る人は言ってください」では、だれも気づきません。実際の違反の一覧があれば、担当者は自分の処理だと分かります。2週間は本教材の目安です。'],
        basis: [D('gc-dry', '概要', '予行の設定は、違反を監査の記録に残し、操作は止めないとします。', 'info', '記録だけで動かす段の例です。', { q: 'audit logs record violations without blocking actions' })],
        alts: [{ opt: '検証用の環境だけで試す', why: 'AWS の上限には、記録だけの設定が見当たりませんでした（2026年12月31日に、上限の説明のページで確認）。AWS では、試す組織単位へアカウントを移す方法を使います。' }], risk: '記録だけの期間が延び続けます。始める前に、効かせる日を決めておきます。' },
      grow: { n: 4, title: '数アカウントずつ効かせ、上へ広げる', sum: '戻せる単位で進める', decide: '試す会社、次に非本番、最後に本番の順で、少しずつ付けます。', why: ['全部に一度で付けると、困ったときに外すしかありません。小さく付ければ、止まった1つだけを戻せます。'],
        basis: [D('aws-ou', '「Procedural OUs」の Policy Staging OU', '新しい決まりや変えた決まりを、本番に付ける前に試すアカウントの置き場所を挙げます。', 'info', 'AWS での試す場所の名前です。')],
        alts: [{ opt: '新しいアカウントだけに付け、古いものは変えない', why: '止まる心配はありません。古いアカウントに弱さが残り続けるため、期限を決めて両方にそろえます。' }], risk: '途中で止まり、会社ごとに違う上限が残ります。広げた割合を毎月報告します。' },
      exc: { n: 5, title: '例外は、専用の場所に集めて見えるようにする', sum: '元の決まりに穴を開けない', decide: '外れるアカウントを例外の置き場所へ移し、理由・期限・代わりの守りを例外の台帳に書きます。', why: ['決まりの文に「ただしA社は除く」と足すと、数年後にはだれも読めなくなります。場所を分ければ、例外の数は一覧の行数で分かります。'],
        basis: [
          D('aws-ou', '「Procedural OUs」の Exceptions OU', '標準の決まりから外れる設定が要る業務のアカウントを、まとめる置き場所を挙げます。', 'info', 'AWS での名前です。'),
          D('sp800-53', 'CM-6 Configuration Settings', '決めた設定から外れるものを見つけ、文書にし、承認するよう求めます。', 'must', '例外の台帳に、理由と承認を残す根拠です。')
        ],
        alts: [{ opt: '決まりの中に、除く相手を書く', why: '1〜2件なら簡単です。3件目からは置き場所を分けます。' }], risk: '例外の場所が、守りの弱いアカウントの溜まり場になります。そこだけ記録と点検を増やします。' },
      out: { n: 6, title: '広げた後は、拒んだ記録を見る', sum: '攻撃と、業務の支障を見分ける', decide: '拒んだ操作の数と相手を毎月見て、業務の支障と、攻撃の試みに分けます。', why: ['拒んだ記録には2つの意味があります。何度も同じ人が拒まれていれば業務の支障、見慣れない役割が続けて試していれば侵入の兆しです。'],
        basis: [D('gc-audit', '「Policy Denied audit logs」の項', '決まりに反して断った操作の記録は、最初から作られ、止められないとします。', 'info', 'Google Cloud の例です。保管には料金がかかります。保管から除く設定はできるので、除いていないかを確かめます。', { sec: 'policy_denied' })], risk: '拒んだ記録が多すぎて、だれも見なくなります。同じ原因のものは1行にまとめます。' }
    },
    body: [
      { h: 'SCP と RCP の違い' },
      { p: 'AWS には2つの上限があります。SCP は「組織の中の人と役割」が使える権限の枠です。RCP は「組織の中の資源」に届く範囲の枠で、組織の外の相手にも効きます。2つを重ねると、中から外へ、外から中への両方に線を引けます。' },
      { p: 'どちらも権限を与えません。また、管理アカウントの利用者と資源には効きません。RCP が対応するサービスは一部です。使う前に、対応の一覧を見てください。' },
      { p: '各クラウドの上限の仕組みは、[設計図帳の「組織・ガードレール」](../cloud-security/index.html#gov)で比べられます。' }
    ]
  });

  ARCH.sheet({
    id: 'pair-detect', page: 'foundation', chapter: 'common', no: 'A-18',
    title: '社内は中継で送り、クラウドは保管から読む', short: '記録の集め方',
    lead: '集め方は、置き場所で逆になります。社内では{{relay|中継}}がためて外へ送り、クラウドでは{{worm|書き換えられない保管}}に落として中央が読みに行きます。どちらも、出した側の管理者が消せない形にそろえます。',
    overview: {
      title: '集め方の考え方', decide: '記録は、出した場所の外へすぐ移し、消せない形で置きます。検知は地域の拠点で行い、封じ込めは決めた役割だけで行います。', why: ['社内とクラウドで方式をそろえようとすると、クラウドの便利な仕組みを使えません。そろえるのは方式より「消せない場所に、何分で着くか」だと考えました。'],
      basis: [
        D('sp800-53', 'AU-9(2) Store on Separate Physical Systems or Components', '記録を、対象のシステムとは物理的に別のシステムや部品に保管するよう求める、追加の管理策です。', 'must', '社内では別の拠点に、クラウドでは別のアカウントに置きます。'),
        D('sp800-92', '3.1節（PDF 27〜28ページ）', '記録を出す側、集めて保管する側、見る側の3つの層に分けて示します。', 'info', '図の列は、この3つの層に対応します。')
      ],
      risk: '集めるだけでは、だれも気づきません。検知のルールごとに、試した日と担当を持たせます。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z3(0, 0), t: '利用者', ic: 'people' }, { id: 'z2', ...Z3(0, 1, 2), t: 'サーバと網', ic: 'server_multiple' }, { id: 'z3', ...Z3(0, 3), t: '特性のある区画', ic: 'vault' },
          { id: 'z4', ...Z3(1, 0), t: '中央（端末の管理面）', ic: 'briefcase', tone: 'central' }, { id: 'z5', ...Z3(1, 1), t: '管理（各社）', ic: 'settings', item: 'relay' }, { id: 'z6', ...Z3(1, 3), t: '境', ic: 'shield_keyhole' },
          { id: 'z7', ...Z3(2, 0, 2), t: '中央（地域の拠点）', ic: 'briefcase', tone: 'central' }
        ],
        nodes: [
          { id: 'end', ...N3(0, 0), t: '社員の端末', s: '委託先の端末は対象外', ic: 'laptop_person', p: 'staff', item: 'edr' },
          { id: 'os', ...N3(0, 1), t: 'サーバの記録', ic: 'server', p: 'p-oslog', item: 'relay' },
          { id: 'ndr', ...N3(0, 2), t: '通信の異常の検知', s: '写した通信を聞く', ic: 'data_line', p: 'p-ndr', item: 'ndr' },
          { id: 'ot', ...N3(0, 3), t: '現場の受け身の見張り', ic: 'developer_board', p: 's-ot', item: 'one' },
          { id: 'edr', ...N3(1, 0), t: '端末の検知', ic: 'desktop_pulse', p: 'p-edr', item: 'edr' },
          { id: 'fwd', ...N3(1, 1), t: '記録の中継', s: 'ためて、伏せて、送る', ic: 'arrow_sync', p: 'p-fwd', item: 'relay' },
          { id: 'dio', ...N3(1, 3), t: '一方向の装置', ic: 'arrow_upload', p: 'p-diode', item: 'one' },
          { id: 'soar', ...N3(2, 0), t: '対応の自動化', ic: 'flash', p: 'soar', item: 'act' },
          { id: 'siem', ...N3(2, 1), t: '記録の保管と検知', ic: 'data_bar_vertical', p: 'siem', item: 'worm' },
          { id: 'tip', ...N3(2, 2), t: '脅威の情報', ic: 'search_info', p: 'tip', item: 'act' }
        ],
        edges: [
          { from: 'end', to: 'edr', kind: 'mgmt', lab: 'HTTPS', if: 'edr' }, { from: 'edr', to: 'siem', kind: 'mgmt', lab: 'HTTPS', if: 'alert', fs: 'r', ts: 'l', tp: .25, seg: 0, lt: .35 },
          { from: 'os', to: 'fwd', kind: 'mgmt', lab: 'syslog', if: 'syslog' }, { from: 'ndr', to: 'fwd', kind: 'mgmt', lab: 'syslog', if: 'find', fs: 'r', ts: 'l', tp: .8, seg: 0, lt: .5 },
          { from: 'ot', to: 'dio', kind: 'oneway', lab: 'syslog', if: 'one' }, { from: 'dio', to: 'fwd', kind: 'oneway', if: 'one' },
          { from: 'fwd', to: 'siem', kind: 'mgmt', lab: 'HTTPS', if: 'up', fp: .6, tp: .6 }, { from: 'tip', to: 'siem', kind: 'mgmt', if: 'taxii' }, { from: 'siem', to: 'soar', kind: 'mgmt', if: 'case' }
        ],
        ifs: {
          edr: I('HTTPS', 'log', '端末の動きと、検知の結果', '端末ごとの証明書', '常時', '社外にいる端末からも届くように、社内の中継を通しません。', '端末の側から張る'),
          alert: I('HTTPS', 'log', '検知の結果と、その前後の動き', '読み取りの権限', '常時', '全部の動きを写すと量が膨らむため、検知の前後だけを渡します。'),
          syslog: L.syslog, up: L.up,
          find: I('syslog', 'log', 'ふだんと違う通信の知らせ', 'TLS で送る。書き込みだけの権限', '見つけたとき', '写した通信そのものは送らず、見つけたことだけを送ります。'),
          one: I('syslog', 'log', '機器と操作の記録', '装置の仕組みで、戻りを通さない', '常時', '見張りの道が、侵入の道にならないようにします。'),
          taxii: I('TAXII', 'info', '攻撃者の手がかりの一覧', '受け取るだけの権限', '1時間ごと', '脅威の情報を渡す、公開の標準だからです。'),
          case: I('HTTPS', 'ctl', '検知の結果と、調べる材料', '相互の証明書', '検知のたび', '人が画面を見る前に、材料をそろえておくためです。')
        },
        legend: { mgmt: '記録と検知', oneway: '一方向の記録' },
        note: '通信の異常の検知は、網の機器が写した通信を聞くだけです。その線は、箱の説明に含めました。委託先の端末は、画面転送と特権の中継の記録で補います。' } },
      { t: 'クラウド', figure: { w: 860, h: H(3),
        zones: [
          { id: 'z1', ...Z3(0, 0, 2), t: '各社のアカウント', ic: 'cloud' },
          { id: 'z2', ...Z3(1, 0), t: '点検のアカウント', ic: 'eye', tone: 'central' }, { id: 'z3', ...Z3(1, 1), t: '記録のアカウント', ic: 'document_lock', tone: 'central', item: 'worm' },
          { id: 'z4', ...Z3(2, 0, 2), t: '中央（地域の拠点）', ic: 'briefcase', tone: 'central' }
        ],
        nodes: [
          { id: 'wl', ...N3(0, 0), t: '仮想サーバとコンテナ', ic: 'server', p: 'p-vm', item: 'cw' },
          { id: 'trail', ...N3(0, 1), t: '操作の記録', s: '通信・名前解決の記録も', ic: 'history', p: 'p-trail', item: 'all' },
          { id: 'iso', ...N3(0, 2), t: '対応の役割', s: '期限つきで引き受ける', ic: 'person_wrench', p: ['p-jit', 'p-soar'], item: 'act' },
          { id: 'cw', ...N3(1, 0), t: '動いている処理の保護', ic: 'shield_checkmark', p: 'p-cwpp', item: 'cw' },
          { id: 'worm', ...N3(1, 1), t: '書き換えられない保管', ic: 'document_lock', p: 'p-worm', item: 'worm' },
          { id: 'siem', ...N3(2, 1), t: '記録の保管と検知', ic: 'data_bar_vertical', p: 'siem', item: 'worm' },
          { id: 'soar', ...N3(2, 2), t: '対応の自動化', ic: 'flash', p: 'soar', item: 'act' }
        ],
        edges: [
          { from: 'cw', to: 'wl', kind: 'mgmt', lab: 'HTTPS', if: 'read' }, { from: 'trail', to: 'worm', kind: 'mgmt', lab: 'HTTPS', if: 'log' }, { from: 'siem', to: 'worm', kind: 'mgmt', lab: 'HTTPS', if: 'pull' },
          { from: 'cw', to: 'siem', kind: 'mgmt', lab: 'HTTPS', if: 'alert', fs: 'r', ts: 't', seg: 0 }, { from: 'siem', to: 'soar', kind: 'mgmt', if: 'case' }, { from: 'soar', to: 'iso', kind: 'data', lab: 'HTTPS', if: 'act' }
        ],
        ifs: {
          read: I('HTTPS', 'info', '構成と、ディスクの写しの読み取り', '読み取りだけの役割', '変わるたびと、毎日', '処理の中に部品を入れずに調べられます。動きを見る部品は、大切な処理だけに足します。', '点検する側が張る'),
          log: I('HTTPS', 'log', '操作・通信・名前解決・入口の攻撃の記録', '書き込みだけの許可。各社は消せない', '常時', '組織の単位で集めると、新しいアカウントも最初から入ります。'),
          pull: I('HTTPS', 'log', '新しく届いた記録', '読み取りだけの役割', '届いた知らせのたび', '保管を元とし、検知の側が壊れても読み直せるようにします。', '中央の側が取りに行く'),
          alert: I('HTTPS', 'log', '検知の結果と、対象のアカウント', '相互の証明書', '検知のたび', 'クラウドの検知を、社内の検知と同じ場所で突き合わせます。'),
          case: I('HTTPS', 'ctl', '検知の結果と、調べる材料', '相互の証明書', '検知のたび', '人が画面を見る前に、材料をそろえておくためです。'),
          act: I('HTTPS', 'ctl', '1台の隔離、鍵の無効化、セッションの取り消し', '期限つきの役割。操作を記録する', '承認された対応のたび', '取り消せる操作だけを自動で行い、範囲は1台ずつに限ります。')
        },
        legend: { mgmt: '記録と検知', data: '封じ込めの指示' },
        note: '記録と点検のアカウントは中央が運用し、各社の管理者は止められません。' } }
    ] },
    items: {
      relay: { n: 1, title: '中継で、ためて、そろえて、伏せてから送る', sum: '外へ出る口を1つにする', decide: '各社に中継を置き、切れている間はため、個人の情報を伏せてから、中央へ送ります。', why: ['回線が切れた瞬間が、いちばん見たい時間かもしれません。手元にためる場所があれば、つながった後に届けられます。'],
        basis: [D('sp800-92', '3.1節（PDF 27〜28ページ）', '1段目のサーバを手元の網に置き、つながるときに2段目へ送る使い方と、2段目を守る働きを挙げます。', 'info', '伏せる処理を中継に置いたのは、本教材の設計です。', { q: 'log caching servers' })],
        alts: [{ opt: '機器から直接、中央へ送る', why: '部品は減ります。古い機器には暗号で送れないものがあり、外向きの許可も増えます。' }], risk: '伏せすぎると、調べるときに人をたどれません。元に戻せる印に置き換え、対応表を別に守ります。' },
      edr: { n: 2, title: '端末は、管理面から直接受け取る', sum: '社外でも切れない道', decide: '端末の検知は、端末から管理面へ直接送り、中央には検知の結果を渡します。', why: ['社内の中継を通すと、持ち出した端末の記録が途切れます。攻撃は、その間に起きます。'],
        basis: [D('sp800-53', 'SI-4(16) Correlate Monitoring Information', '全体で使う見張りの道具の情報を、突き合わせるよう求める、追加の管理策です。', 'must', '端末の検知とサーバの記録を、同じ場所に集める根拠です。')], risk: '検知の結果だけでは、足りないことがあります。端末の側の動きを、30日は読めるようにします。30日は本教材の目安です。' },
      ndr: { n: 3, title: '通信の検知は、写しを聞くだけにする', sum: '止まっても、業務は止まらない', decide: '網の機器が写した通信を検知の部品が聞き、見つけたことだけを中継に送ります。', why: ['通信の途中に部品を挟むと、その部品の故障で業務が止まります。見るだけの役なら、横に置くのが安全です。'],
        basis: [D('sp800-53', 'SI-4(4) Inbound and Outbound Communications Traffic', '出入りする通信について、ふだんと違うものの基準を決め、見張るよう求める、追加の管理策です。', 'must', '置き方は決められていません。')],
        alts: [{ opt: '通信の途中に置いて、止める', why: '外との境では使います。社内の奥では、誤って止める害のほうが大きいと考えました。' }], risk: '暗号化した通信の中身は見えません。相手・量・時刻の変わり方で見つけます。' },
      one: { n: 4, title: '特性のある区画は、一方向で記録だけ出す', sum: '返事は来ない前提で作る', decide: 'OT などの区画の記録は、一方向の装置を通して中継へ渡します。', why: ['見張るための線から攻め込まれた、という事態を避けるためです。返事がないので、送れたかは受けた側で確かめます。'],
        basis: [D('sp800-82', '付録E.2.2（PDF 225〜226ページ）', '受け身の見張りは、通信しない機器を見つけられず、暗号の中は調べられないとします。', 'info', '見えないものが残ることを、台帳の側で補います。')], risk: '記録の抜けに気づきません。通し番号の抜けと、届かない時間を中央で見張ります。' },
      all: { n: 5, title: 'クラウドは、組織の単位で記録を有効にする', sum: '会社ごとの設定に頼らない', decide: '操作・通信・名前解決・入口の攻撃の記録を、組織の単位で有効にします。', why: ['会社ごとに有効にしてもらうと、新しいアカウントで必ず漏れます。何もしなくても残る記録は、[思ったより少ない](foundation.html#default-logs)のです。'],
        basis: [D('aws-ct-org', '組織の証跡の説明', '組織の証跡は、組織のすべてのアカウントの出来事を記録するとします。', 'info', 'AWS の例です。'), D('sp800-53', 'AU-12 Audit Record Generation', '決めた出来事について、記録を作る能力を持ち、実際に作るよう求めます。', 'must', 'どの出来事を選ぶかは、組織が決めます。'), cis('aws', '4.1', '167', 'Level 1', '手動', '操作の記録（CloudTrail）を、すべての地域で有効にするよう勧めます。ふだん使わない地域での、思わぬ動きに気づけることを理由に挙げます。', '原文の説明は、アカウントの単位です。組織の単位で有効にするのは、本教材の判断です。')],
        alts: [{ opt: '各社のアカウントで、必要な分だけ取る', why: '費用は減ります。事故のときに「取っていなかった」と分かっても、過去には戻れません。' }], risk: '量と費用が増えます。データの読み取りの記録は、大切な保管だけに絞ります。' },
      worm: { n: 6, title: '元の記録は、消せない保管に置く', sum: '検知の道具とは別に持つ', decide: '書き換えられない保管を元とし、検知の道具はそこから読みます。', why: ['検知の製品は、いつか入れ替えます。元の記録を製品の外に置けば、入れ替えても過去をたどれます。'],
        basis: [D('sp800-53', 'AU-9(4) Access by Subset of Privileged Users', '記録の仕組みを管理する権限を、特権のある人の一部に限るよう求める、追加の管理策です。', 'must', '検知の担当にも、消す権限は渡しません。'), D('sp800-53', 'AU-11 Audit Record Retention', '後からの調査と、決まりの要求を満たす期間、記録を残すよう求めます。', 'must', '期間は組織が決めます。中央の基準で、記録の種類ごとに決めます。')],
        alts: [{ opt: '検知の製品の中だけに置く', why: '探すのは速いです。長く置くと高くつくため、短い期間だけに使います。' }], risk: '消せないので、誤って入った個人の情報も残ります。書く前に伏せます。' },
      cw: { n: 7, title: '処理の検知は、読むだけの方法から始める', sum: '部品を入れるのは、大切な処理だけ', decide: 'まず構成とディスクの写しを読んで全体を見て、大切な処理にだけ、動きを見る部品を入れます。', why: ['全部に部品を入れようとすると、半年たっても半分にしか入りません。粗くても全部が見えるほうを先にしました。'],
        basis: [D('aws-shub', '概要', '設定の点検、弱点、機微なデータ、脅威の検知の結果を受け取り、アカウントと地域をまたいで集めるとします。', 'info', 'AWS での集め方の例です。', { sec: 'what-is-securityhub-v2' })], risk: '読むだけの方法では、動いている間の攻撃が見えません。公開している処理から、部品を足します。' },
      act: { n: 8, title: '封じ込めは、1台ずつ、期限つきの役割で', sum: '自動の力を、小さく保つ', decide: '対応の自動化には、1台の隔離・鍵の無効化・セッションの取り消しだけを許します。', why: ['自動化の仕組みは、全社に届く強い権限を持ちがちです。乗っ取られたときに全部を止められる道具を、自分で作らないようにします。'],
        basis: [D('sp800-53', 'IR-4(1) Automated Incident Handling Processes', '事案への対応を、自動の仕組みで支えるよう求める、追加の管理策です。', 'must', '自動の範囲は決められていません。取り消せる操作に限りました。')],
        alts: [{ opt: 'アカウントごと、自動で隔離する', why: '速く広がる攻撃には効きます。業務の全部が止まるため、人の判断を挟みます。' }], risk: '1台ずつでは追いつかない攻撃があります。5台を超えたら人を呼ぶ、という上限を決めます。5台は本教材の目安です。' }
    },
    body: [
      { h: '時刻をそろえる' },
      { p: '社内とクラウドの記録を並べるには、時刻が合っていなければなりません。すべての機器を同じ時刻の元に合わせ、記録には協定世界時からの差を書きます。' },
      { p: 'つないだあとは、同じ操作を社内とクラウドで1回ずつ行い、保管の側で並べて見ます。順番どおりに並ぶか、同じ人だと分かるか、届くまで何分かかったか。この3つを記録しておくと、本番の調査で「記録がない」と「まだ届いていない」を区別できます。' },
      { p: '検知のルールと当番の動き方は[監視と対応の章](functions.html#ch-detect)に、クラウドの記録の種類は[設計図帳の「検知・対応・ログ」](../cloud-security/index.html#detect)にあります。' }
    ]
  });

  ARCH.sheet({
    id: 'default-logs', page: 'foundation', chapter: 'common', no: 'A-19',
    title: '何もしないと残らない記録を、先に知っておく', short: '最初の記録',
    lead: 'クラウドは全部を記録している、と思われがちです。最初から残るのは管理の操作が中心で、{{data|だれがデータを読んだか}}は、多くの場合残りません。',
    overview: {
      title: '記録の決め方', decide: '最初から残る記録に頼らず、集める種類・場所・期間を、使い始める前に決めます。', why: ['事故のあとに最初に聞かれるのは「何を見られたのか」です。その答えになる記録が、最初の設定では抜けています。後から有効にしても、過去の分は作れません。'],
      basis: [
        D('aws-ct', '「CloudTrail event history」の説明', '過去90日の管理の操作を、地域ごとに見られるとします。', 'info', 'AWS で最初から見られるのは、この範囲です。', { q: 'past 90 days of management events in an AWS Region' }),
        D('gc-audit', '「Data Access audit logs」の項', 'データへのアクセスの記録は、BigQuery を除き、最初は無効だとします。', 'info', 'Google Cloud での説明です。', { sec: 'data-access' })
      ],
      risk: '表は2026年12月31日に確かめた内容です。最初の設定は変わることがあるので、使い始める日に公式のページで確かめ直します。'
    },
    figure: { type: 'matrix', cols: ['見るところ', 'AWS', 'Azure', 'Google Cloud'],
      rows: [
        { item: 'on', ic: 'history', cells: ['最初から残る', '管理の操作。90日、地域ごと', '資源の管理の操作。90日', '管理の操作と、システムの出来事。400日、止められない'] },
        { item: 'data', ic: 'database', cells: ['最初は残らない', 'データの読み書き', '資源ごとの記録（中の操作）', 'データへのアクセス（BigQuery を除く）'] },
        { item: 'org', ic: 'share', cells: ['組織で集める方法', '組織の証跡を、記録のアカウントへ', '診断設定で、分析の場所か保管へ', '組織の単位で、記録の送り先を決める'] },
        { item: 'k8s', ic: 'box_multiple', cells: ['Kubernetes の管理の記録', 'EKS は、種類ごとに有効にする', 'AKS は、診断設定を作る', 'GKE は、Google が設定を持つ'] }
      ],
      note: '行の名前を選ぶと、根拠のページと、本教材の決め方が出ます。' },
    items: {
      on: { title: '最初から残る記録は、入口の手がかりとして使う', decide: '最初から残る履歴（AWS と Azure は90日、Google Cloud は400日）は、直近の調べものに使います。証拠としては、別に保管した記録を使います。', why: ['90日は、侵入に気づくまでの時間として十分とは言い切れません。期間を変えられない場所に、証拠を頼らないことにしました。'],
        basis: [
          D('aws-ct', '「CloudTrail event history」の制限', '1つのアカウントの1つの地域の出来事だけを見せ、組織の全体はまとめないとします。', 'info', '組織で集めるには、証跡を別に作ります。', { sec: 'event-history-limitations' }),
          D('az-act', '「Retention period」の項', '記録は90日残り、その後は消えるとします。', 'info', '延ばすには、別の場所へ送ります。', { sec: 'retention-period' }),
          D('gc-logret', '「Logs retention periods」の表', '最初からある置き場所のうち、_Required は400日残り、日数を変えられないとします。', 'info', '管理の操作とシステムの出来事の記録は、_Required に入ります（「Cloud Audit Logs」のページの説明）。400日を超えて残すには、別の場所へも送ります。', { sec: 'logs_retention_periods' })
        ],
        alts: [{ opt: '履歴の画面だけで運用する', why: '試すだけのアカウントなら足ります。業務を載せる前に、保管を用意します。' }], risk: '地域を1つしか見ないと、別の地域での操作を見落とします。使わない地域は、上限で拒みます。' },
      data: { title: 'データの読み取りは、大切な保管から有効にする', decide: '個人情報・設計情報・資金に関わる保管で、読み取りの記録を有効にします。', why: ['全部を有効にすると、記録の費用がデータの費用を超えることがあります。漏れたら報告が要るデータを先に選びました。'],
        basis: [
          D('aws-ct-data', 'データの操作の説明', 'データの操作は、証跡などでは最初は記録されず、追加の料金がかかるとします。', 'info', 'AWS での有効にする方法も、同じページにあります。'),
          D('az-res', '「Collecting resource logs」の項', '資源ごとの記録は、診断設定を作って送り先を決めるまで、集められないとします。', 'info', 'Azure での説明です。', { sec: 'collecting-resource-logs' }),
          cis('aws', '4.9', '203', 'Level 2', '自動', '保管（S3）のファイルを読む操作は、初めは記録されないとし、記録を有効にするよう勧めます。出来事の数と費用が大きく増えるおそれも挙げます。', '原文の説明には、どの保管から始めるかの順番がありません。漏れたら報告が要るデータを先にするのは、本教材の判断です。'),
          D('gc-logret', '「Logs retention periods」の表', '_Default の置き場所は、初めは30日です。プロジェクトの置き場所なら、1日から3,650日の間で変えられるとします。', 'info', 'Google Cloud では、データへのアクセスの記録は _Default に入ります。有効にするだけでは30日で消えるため、日数も一緒に決めます。', { sec: 'logs_retention_periods' })
        ],
        alts: [{ opt: '全部の保管で有効にする', why: '調べ残しがありません。読み書きの多い分析の基盤では、量と費用を試算してからにします。' }], risk: '選ばなかった保管が漏れると、範囲を示せません。選ばなかった理由を台帳に残します。' },
      org: { title: '集める先は、1つの専用の場所にする', decide: '組織の単位で集め、記録専用のアカウントに置きます。新しいアカウントが自動で入る形にします。', why: ['アカウントごとの設定は、作った人が忘れます。組織の側で決めれば、忘れようがありません。'],
        basis: [
          D('aws-ct-org', '組織の証跡の説明', '管理アカウントか、任された管理者のアカウントから作れるとします。', 'may', '任された管理者を使うと、管理アカウントに入る回数を減らせます。'),
          D('gc-audit', '「Storing and routing audit logs」の項', '記録の置き場所と、ほかへ送る方法を説明します。', 'info', '組織の単位で集めるときの、送り先の決め方に使います。', { sec: 'storing_and_routing_audit_logs' }),
          D('gc-logret', '「Logs retention periods」の表の下', 'フォルダと組織の記録を30日より長く残すには、送り先を作り、プロジェクトの置き場所へ送るとします。', 'info', '組織の _Default は日数を変えられません。記録専用のプロジェクトを、最初から用意します。', { sec: 'logs_retention_periods' })
        ],
        alts: [{ opt: 'クラウドごとに、そのクラウドの検知の製品に任せる', why: '始めるのは簡単です。クラウドをまたぐ攻撃をつなげて見るには、元の記録を1か所に置く必要があります。' }], risk: '集める設定そのものを止められると、全社の記録が切れます。止める操作を、上限で拒みます。' },
      k8s: { title: 'Kubernetes の管理の記録は、別に有効にする', decide: '管理の口（API サーバ）への要求の記録を有効にし、ほかの記録と同じ保管に送ります。', why: ['コンテナの侵害は、管理の口への操作に表れます。クラウドの操作の記録だけでは、中で何をしたかが分かりません。'],
        basis: [
          D('aws-ekslog', '「Enable or disable control plane logs」の説明', '最初は、どの種類の記録も止まっているとします。', 'info', 'EKS での説明です。', { sec: 'control-plane-logs', q: 'By default, each log type is turned off' }),
          D('az-akslog', '監視の記録の種類の表', '管理の側の記録は、診断設定を作って送るとします。', 'info', 'AKS での説明です。'),
          D('gc-gke', '「Google\'s responsibilities」の項', '監査の記録の設定を含む管理の側を、Google の責任に挙げます。', 'info', 'GKE での説明です。どこまで読めるかは、使う版で確かめます。', { sec: 'googles_responsibilities' })
        ], risk: '要求の中身まで残すと、秘密の値が記録に入ります。秘密の値を扱う要求は、見出しだけを残します。' }
    },
    body: [
      { h: '使い始める日に決める4つ' },
      { ul: ['どの操作を記録するか（管理の操作は全部、データの操作は選んだもの）', 'どこに集めるか（記録専用のアカウント）', 'どれだけ残すか（記録の種類ごと。90日より長く）', 'だれが読めるか（各社は自社の分だけ）'] },
      { p: '4つを決めた紙がない環境は、業務を載せる前に止めて構いません。後から直すより、ずっと安く済みます。' },
      { go: [{ href: '../cloud-security/index.html#detect', text: '記録の種類と検知の部品（設計図帳）' }, { href: 'foundation.html#k8s-surface', text: 'Kubernetes の攻められる場所' }] }
    ]
  });

  ARCH.sheet({
    id: 'pair-net', page: 'foundation', chapter: 'common', no: 'A-20',
    title: '公開は2段で受け、外へ出る道は1つに集める', short: '通信の区切り',
    lead: '外から入る通信と、中から出る通信では、守り方が違います。入る側は{{front|公開の入口}}で受けて奥へ直接通さず、出る側は{{egress|1つの出口}}で行き先を確かめます。',
    overview: {
      title: '区切り方の考え方', decide: '公開する部品だけを外側に置き、アプリと DB は奥に隠します。外向きの通信と、社内とクラウドの間の通信は、検査できる1か所を通します。', why: ['入る側の守りには目が向きますが、侵入のあとに使われるのは出る側です。攻撃者の指示も、盗んだデータも、外向きの通信で運ばれます。'],
      basis: [
        D('sp800-53', 'SC-7 Boundary Protection', '外との境と内側の主要な境で通信を見張り、公開する部品を分けた網に置き、外とは管理された入口だけでつなぐよう求めます。', 'must', '入る側と出る側の両方の根拠です。'),
        D('sp800-207a', '3章（PDF 18〜20ページ）', '網の段の決まりと、ID の段の決まりを組み合わせ、出入りの関所を置く形を示します。', 'info', '通信の区切りだけに頼らず、[判定](foundation.html#pair-authz)と重ねます。')
      ],
      risk: '1か所に集めた出口は、止まると全社に響きます。拠点を分けて置き、切り替えを試します。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z4(0, 0, 1), t: '外部', ic: 'globe', tone: 'dash' }, { id: 'z2', ...Z4(0, 2, 3), t: '利用者', ic: 'people' },
          { id: 'z3', ...Z4(1, 0), t: 'DMZ', ic: 'globe_shield', item: 'front' }, { id: 'z4', ...Z4(1, 1), t: '中央', ic: 'briefcase', tone: 'central' }, { id: 'z5', ...Z4(1, 2, 3), t: '社内の網', ic: 'share' },
          { id: 'z6', ...Z4(2, 0, 2, 2), t: 'サーバ', ic: 'server_multiple' }, { id: 'z7', ...Z4(2, 3, 3, 2), t: '中央の出口', ic: 'globe_shield', tone: 'central', item: 'egress' }
        ],
        nodes: [
          { id: 'cust', ...N4(0, 0), t: '顧客のブラウザ', ic: 'person_heart', p: 'u-customer' }, { id: 'ven', ...N4(0, 1), t: '委託先の端末', ic: 'people_team', p: 'u-vendor', item: 'out' },
          { id: 'man', ...N4(0, 2), t: '中央管理の端末', ic: 'laptop_person', p: 'u-managed', item: 'port' }, { id: 'dep', ...N4(0, 3), t: '業務部門の端末', ic: 'laptop', p: 'u-dept', item: 'port' },
          { id: 'pub', ...N4(1, 0), t: '公開の入口', ic: 'globe', p: 'pub', item: 'front' }, { id: 'vdi', ...N4(1, 1), t: '画面転送の入口', ic: 'desktop', p: 'vdi', item: 'out' },
          { id: 'nac', ...N4(1, 2), t: '接続口の認証', ic: 'plug_connected', p: 'p-netauth', item: 'port' }, { id: 'fw', ...N4(1, 3), t: '外向きの出口', s: '宛先を絞る', ic: 'arrow_upload', p: ['p-ips'], item: 'egress' },
          { id: 'papp', ...N4(2, 0), t: '公開するアプリ', ic: 'apps', p: ['p-bizapp'], item: 'front' }, { id: 'app', ...N4(2, 2), t: '業務アプリ', ic: 'apps', p: 'p-bizapp', item: 'inner' },
          { id: 'db', ...N4(3, 1), t: '業務の DB', ic: 'database', p: 'p-bizdb', item: 'inner' },
          { id: 'swg', ...N4(2, 3), t: 'Web の検査', ic: 'globe_shield', p: 'p-swg', item: 'egress' }, { id: 'dns', ...N4(3, 3), t: '名前解決の検査', ic: 'search_info', p: 'p-dns', item: 'dns' }
        ],
        edges: [
          { from: 'cust', to: 'pub', kind: 'data', lab: 'HTTPS', if: 'cust' }, { from: 'pub', to: 'papp', kind: 'data', lab: 'HTTPS', if: 'pub' },
          { from: 'papp', to: 'db', kind: 'data', lab: 'SQL', if: 'sql', fs: 'r', ts: 't', seg: 0 }, { from: 'app', to: 'db', kind: 'data', lab: 'SQL', if: 'sql', fs: 'r', ts: 'b', seg: 0 },
          { from: 'ven', to: 'vdi', kind: 'data', lab: 'HTTPS', if: 'scr' }, { from: 'man', to: 'nac', kind: 'auth', lab: '802.1X', if: 'eap' }, { from: 'nac', to: 'app', kind: 'data', lab: 'HTTPS', if: 'app' },
          { from: 'dep', to: 'fw', kind: 'data', lab: 'HTTPS', if: 'web' }, { from: 'fw', to: 'swg', kind: 'data', lab: 'HTTPS', if: 'web' }, { from: 'swg', to: 'dns', kind: 'mgmt', lab: 'DNS', if: 'dns' }
        ],
        ifs: {
          cust: I('HTTPS', 'biz', '顧客の要求と、応答', 'TLS。攻撃の検査を通す', '常時', '社内へ直接届く道を作りません。'), pub: I('HTTPS', 'biz', '検査を通った要求', '公開の入口からの通信だけを許す', '常時', '2つ目のファイアウォールで、決めた宛先だけを通します。'),
          sql: L.sql, app: L.app, scr: I('HTTPS', 'biz', '画面と、操作の入力だけ', '相手の会社の ID を連携。貼り付けを止める', '作業の間', '委託先の端末を、社内の網に入れないためです。'),
          eap: I('802.1X', 'id', '端末の証明書', '端末ごとの証明書', '接続のたび', '社内の LAN の口に挿しただけでは、つながらないようにします。'),
          web: I('HTTPS', 'biz', '外の Web への要求', '端末と利用者の確認', '常時', '社内でも社外でも、同じ検査を受けます。'),
          dns: I('DNS', 'biz', '名前の問い合わせと、答え', '問い合わせの先を、ここだけに限る', '常時', '危ない名前を、つながる前に止められます。中身を開かなくても効きます。')
        },
        legend: { data: '業務の通信', auth: '接続口の認証', mgmt: '名前の解決' },
        note: '中央管理の端末の Web の通信も、同じ出口を通ります。線は省きました。画面転送から先は、[認証の道](foundation.html#pair-authn)で描いています。' } },
      { t: 'クラウド', figure: { w: 860, h: H(3),
        zones: [
          { id: 'z1', ...Z4(0, 0, 2), t: '外と社内', ic: 'globe', tone: 'dash' }, { id: 'z2', ...Z4(1, 0, 2), t: 'ネットワーク', ic: 'share', tone: 'central', item: 'hub' }, { id: 'z3', ...Z4(2, 0, 2), t: '各社の仮想網', ic: 'cloud' }, { id: 'z4', ...Z4(3, 2), t: '共用のサービス', ic: 'box_multiple', tone: 'dash' }
        ],
        nodes: [
          { id: 'cust', ...N4(0, 0), t: '顧客のブラウザ', ic: 'person_heart', p: 'u-customer' }, { id: 'on', ...N4(0, 1), t: '各社のオンプレ', ic: 'server', p: 'onprem', item: 'hub' }, { id: 'ext', ...N4(0, 2), t: '外部のシステム', ic: 'globe', p: 'ext' },
          { id: 'pub', ...N4(1, 0), t: '公開の入口', s: '配信の網と攻撃の防御', ic: 'globe', p: 'pub', item: 'front' }, { id: 'line', ...N4(1, 1), t: '専用線の終端', ic: 'arrow_swap', p: 'p-line', item: 'hub' }, { id: 'ins', ...N4(1, 2), t: '侵入の防止', s: '出口も兼ねる', ic: 'globe_shield', p: 'p-ips', item: 'egress' },
          { id: 'lb', ...N4(2, 0), t: '振り分け', s: '入口からだけ受ける', ic: 'arrow_swap', p: ['pub'], item: 'front' }, { id: 'app', ...N4(2, 1), t: 'アプリ', s: '非公開', ic: 'apps', p: ['p-vm'], item: 'inner' }, { id: 'pe', ...N4(2, 2), t: '非公開の接続点', ic: 'plug_connected', p: ['p-store', 'p-kms'], item: 'priv' },
          { id: 'st', ...N4(3, 2), t: '保管と鍵', ic: 'database', p: ['p-store', 'p-kms'], item: 'priv' }
        ],
        edges: [
          { from: 'cust', to: 'pub', kind: 'data', lab: 'HTTPS', if: 'cust' }, { from: 'pub', to: 'lb', kind: 'data', lab: 'HTTPS', if: 'pub' }, { from: 'lb', to: 'app', kind: 'data', if: 'app' }, { from: 'on', to: 'line', kind: 'data', lab: 'IPsec', if: 'ipsec' },
          { from: 'line', to: 'ins', kind: 'data', if: 'chk' }, { from: 'app', to: 'ins', kind: 'data', lab: 'HTTPS', if: 'out', fs: 'l', ts: 'r', seg: 0 }, { from: 'ins', to: 'ext', kind: 'data', lab: 'HTTPS', if: 'out' },
          { from: 'app', to: 'pe', kind: 'data', if: 'priv' }, { from: 'pe', to: 'st', kind: 'data', lab: 'HTTPS', if: 'priv' }
        ],
        ifs: {
          cust: I('HTTPS', 'biz', '顧客の要求と、応答', 'TLS。攻撃の検査を通す', '常時', '量の多い攻撃を、手前の広い網で受け止めます。'), pub: I('HTTPS', 'biz', '検査を通った要求', '入口の証明書と、接続元の制限', '常時', '振り分けに直接届くと、攻撃の検査を飛ばされます。'),
          app: L.app, ipsec: cIfs.ipsec,
          chk: I('HTTPS', 'biz', '終端で暗号を解いた後の、業務の通信', '終端で確かめた相手だけ', '常時', '社内から来る通信も、同じ規則で検査します。'),
          out: I('HTTPS', 'biz', '外のサービスへの要求', '許した宛先の名前だけ', '常時', '出口を1か所にすると、見慣れない宛先が目立ちます。'),
          priv: I('HTTPS', 'biz', '保管への読み書きと、鍵の利用', '役割の短い資格情報。接続点を通ったものだけ許す', '常時', 'インターネットに出ずに、共用のサービスを使えます。')
        },
        legend: { data: '業務の通信' },
        note: '各社の仮想網には、外への出口を作りません。名前の解決も、ネットワークのアカウントに置きます。' } }
    ] },
    items: {
      front: { n: 1, title: '公開の入口と、奥のアプリを2段に分ける', sum: '1つ破られても、まだ奥がある', decide: '外側のファイアウォールは入口まで、内側は入口から決めたアプリまでを通します。', why: ['入口の部品は、毎日攻撃を受けます。破られる前提に立つと、入口から先で行ける場所を1つに絞ることが効きます。'],
        basis: [D('sp800-53', 'SC-7 Boundary Protection', '公開する部品には、内側の網から分けた部分ネットワークを作るよう求めます。', 'must', 'クラウドでは、配信の網と振り分けの間の制限で、同じ形を作ります。')],
        alts: [{ opt: '配信の網だけに任せ、奥を開けておく', why: '設定は楽です。奥の住所が知られると、検査を通らずに攻撃されます。' }], risk: '入口からの通信に見せかけられることがあります。証明書か、合言葉になる見出しで確かめます。' },
      inner: { n: 2, title: '奥のアプリと DB は、決めた相手だけに開く', sum: '同じ区画でも、隣へは行けない', decide: 'アプリから DB、入口からアプリという向きだけを許し、ほかは断ります。', why: ['侵入した人は、隣のサーバを探して回ります。通信の相手が決まっていれば、探す動きそのものが目立ちます。'],
        basis: [D('sp800-53', 'SC-7(5) Deny by Default — Allow by Exception', '通信を原則として断り、例外として許すよう求める、追加の管理策です。', 'must', '社内のサーバの間にも当てました。'), cis('az', '7.8', '362', 'Level 2', '自動', '初めの決まりは、仮想網の中の通信をすべて許すとします。要る通信を許したうえで、残りを断る決まりを足すよう勧めます。「仮想網の中」には、つないだ別の仮想網や社内の網も含まれます。', 'クラウドの網は、何もしないと隣に届きます。「隣へは行けない」は、自分で決まりを書いて初めて効きます。')],
        alts: [{ opt: '網の規則ではなく、処理の ID で絞る', why: 'コンテナのように住所が変わる環境では、こちらが主になります。' }], risk: '古いアプリは、使う通信が文書に残っていません。1か月の記録から、許す相手の一覧を作ります。' },
      port: { n: 3, title: '社内の LAN でも、端末で行き先を変える', sum: '挿す場所ではなく、端末で決まる', decide: '証明書のある端末は社内へ、ない端末は出口だけの区画へ入れます。', why: ['会議室の LAN の口は、来客にも手が届きます。場所を信じる形をやめると、口の管理に神経を使わずに済みます。'],
        basis: [D('sp800-53', 'IA-3 Device Identification and Authentication', '接続の前に、機器を一意に識別して認証するよう求めます。', 'must', '証明書で確かめる方法を選びました。')],
        alts: [{ opt: '機器の番号（MAC アドレス）で見分ける', why: '証明書を持てないプリンタなどに使います。番号はまねできるので、届く先を狭くします。' }], risk: '証明書の期限が切れると、朝から仕事ができません。期限の30日前に知らせます。' },
      out: { n: 4, title: '委託先の端末は、社内の網に入れない', sum: '同じ建物にいても、外の人', decide: '常駐する委託先の人も、来客用の網から画面転送の入口を使います。', why: ['席が社内にあると、つい同じ LAN につないでしまいます。例外を作らないほうが、説明も確認も簡単です。'],
        basis: [D('sp800-207', '4.3節（PDF 34〜35ページ）', '来訪者や委託先に、インターネットは使わせても、組織の資源には届かせない使い方を示します。', 'info', '画面転送を足して、仕事はできるようにしました。')], risk: '画面転送が遅いと、社員の端末を貸す人が出ます。遅れの値を測り、苦情より先に直します。' },
      egress: { n: 5, title: '外へ出る通信を、1つの出口で確かめる', sum: '各社の網に、別の出口を作らない', decide: '端末の Web は中央の検査を、サーバの外向きは許した宛先だけを通します。', why: ['サーバが話す外の相手は、数えるほどしかありません。許す一覧を作れるので、それ以外を全部異常とみなせます。'],
        basis: [D('sp800-53', 'SC-7(4) External Telecommunications Services', '外との通信の口ごとに管理された入口を置き、流してよい通信の決まりを作り、例外を理由と期間とともに記録するよう求める、追加の管理策です。', 'must', '宛先の一覧と、例外の期限の根拠にしました。')],
        alts: [{ opt: '会社ごとに出口を置く', why: '遅れは少なくなります。許す一覧と記録が会社の数だけでき、比べられなくなります。' }], risk: '名前だけで許すと、同じ配信の網に載った悪い相手にも届きます。大切なサーバは、中身の検査も足します。' },
      dns: { n: 6, title: '名前の問い合わせを、検査に使う', sum: '中身を開かずに止められる', decide: '名前の解決の先を中央の1つに限り、危ない名前を断ります。問い合わせの記録も残します。', why: ['通信の多くは暗号化されていて、中を見るのは難しくなりました。名前の問い合わせは、相手が分かる最初の合図です。'],
        basis: [D('sp800-53', 'SC-21 Secure Name/Address Resolution Service (Recursive or Caching Resolver)', '名前の答えについて、出どころと、途中で変えられていないことを確かめるよう求めます。', 'must', '危ない名前を断る働きは、本教材で足しました。')],
        alts: [{ opt: '端末ごとに、好きな解決の先を使わせる', why: 'アプリによっては、独自の暗号の問い合わせを使います。会社の端末では、設定で止めます。' }], risk: 'この1つが止まると、すべての通信が止まって見えます。2か所に置きます。' },
      hub: { n: 7, title: 'クラウドの各社の網は、中央の網にだけつなぐ', sum: '会社どうしを直接つながない', decide: '各社の仮想網は中央の網を通して社内や外とつなぎ、会社の間の直接の接続は作りません。', why: ['会社の間を直接つなぐと、線の数が組み合わせで増えます。中央を通せば、線は会社の数だけで済み、検査の場所も1つになります。'],
        basis: [D('az-mg', 'Connectivity の説明', '接続のための場所に、中継の網・ファイアウォール・内部の名前解決を置く構成を示します。', 'info', 'Azure の例です。', { sec: 'management-groups-in-the-azure-landing-zone-architecture' })],
        alts: [{ opt: '通信の多い2社だけ、直接つなぐ', why: '遅れと費用で説明できるなら認めます。つないだ線にも、宛先の制限と期限を付けます。' }], risk: '中央の網の設定を1つ誤ると、全社に響きます。変更は非本番の網で先に試します。' },
      priv: { n: 8, title: '保管と鍵へは、インターネットを通らずに行く', sum: '接続点を通ったものだけ許す', decide: '共用のサービスへは非公開の接続点からつなぎ、保管の側でも接続点以外を断ります。', why: ['保管の設定を誤って公開しても、接続点を通らない要求が断られるなら、外からは読めません。1つの誤りで漏れない形にしました。'],
        basis: [
          D('az-pe', '概要', '仮想網の中の私的な住所を使い、サービスに非公開でつなぐ部品だと説明します。', 'info', 'Azure での部品の名前は Private Endpoint です。'),
          D('gc-vsc', '「How VPC Service Controls works」の項', 'サービスの周りに境を作り、境を越える通信を最初から断るとします。', 'info', 'Google Cloud では、境の考え方で同じことをします。', { sec: 'how-vpc-service-controls-works' }),
          cis('az', '9.2.1.1', '613', 'Level 1', '自動', '保管（ストレージアカウント）への、公開の網からの接続を無効にするよう勧めます。その前に、非公開の接続点などの用意を済ませるよう注意します。', '「保管の側でも接続点以外を断る」の根拠です。鍵の保管庫にも、同じ趣旨の推奨項目（8.3.11、PDF 576ページ）があります。')
        ],
        alts: [{ opt: '接続元の住所の一覧で絞る', why: '外の相手に使わせる保管では、これが要ります。住所は変わるので、手入れが続きます。' }], risk: '接続点は数が増えます。使う機能の数だけ作るのではなく、よく使うものを共通の網に置きます。' }
    },
    body: [
      { h: '出る側から決める' },
      { p: '新しいシステムを載せるときは、「外のどこへ出るか」を先に聞きます。答えられない業務は、たいてい部品の自動の更新が外へ出ています。更新の配信元を中央に置けば、その分の許可も要りません。' },
      { p: '出口で断られた宛先は、毎週見直します。同じサーバが知らない宛先へ何度も出ようとしているなら、設定の漏れか、侵入の兆しです。許可の一覧を増やす前に、そのサーバの持ち主に理由を聞いてください。' },
      { p: 'AWS と Azure の部品は、[設計図帳の「ネットワーク」](../cloud-security/index.html#net)に並べてあります。' }
    ]
  });

  ARCH.sheet({
    id: 'pair-weak', page: 'foundation', chapter: 'common', no: 'A-21',
    title: '弱点は、中から調べて台帳で1つにまとめる', short: '弱点の見つけ方',
    lead: '見つける道具は環境ごとに違います。社内は{{eng|走査のエンジン}}、クラウドは{{read|読み取りの役割}}、工場は{{ot|聞くだけの見張り}}です。結果は{{merge|1つの台帳}}に集め、直す順番を決めます。',
    overview: {
      title: '見つけ方の考え方', decide: '道具は環境に合わせて分け、結果だけを1つの台帳に集めます。どの機器も、持ち主と結びつけます。', why: ['製品ごとの画面を見比べても、同じサーバが別の名前で出てきます。機器の名前と持ち主をそろえないかぎり、件数はただの数字です。'],
      basis: [
        D('sp800-53', 'RA-5 Vulnerability Monitoring and Scanning', '弱点を見張り、道具で走査し、結果を分析して、決めた期間のうちに直すよう求めます。', 'must', '期間は組織が決めます。'),
        D('sp800-40', '3.2節（PDF 17ページ）', '資産ごとのソフトの一覧を作り、最新に保つべきだとします。', 'should', '走査の結果を、台帳に集める根拠にしました。')
      ],
      risk: '台帳に載らない機器は、走査もされません。外から見える側の調査と、網の記録から、載っていない機器を探します。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z3(0, 0), t: 'DMZ', ic: 'globe_shield' }, { id: 'z2', ...Z3(0, 1, 2), t: 'サーバ', ic: 'server_multiple' }, { id: 'z3', ...Z3(0, 3), t: '特性のある区画', ic: 'vault' },
          { id: 'z4', ...Z3(1, 0), t: '中央', ic: 'briefcase', tone: 'central' }, { id: 'z5', ...Z3(1, 1, 2), t: '管理（各社）', ic: 'settings' }, { id: 'z6', ...Z3(2, 0, 3), t: '中央の管理', ic: 'briefcase', tone: 'central' }
        ],
        nodes: [
          { id: 'pub', ...N3(0, 0), t: '公開の入口', ic: 'globe', p: 'pub', item: 'outside' }, { id: 'srv', ...N3(0, 1), t: '業務のサーバ', s: 'OS とソフト', ic: 'server', p: ['p-bizapp', 'p-bizdb'], item: 'eng' },
          { id: 'cmdb', ...N3(0, 2), t: '構成の台帳', s: '持ち主と重要度', ic: 'clipboard_task', p: 'p-cmdb', item: 'merge' }, { id: 'ot', ...N3(0, 3), t: '現場の資産の発見', s: '通信を聞くだけ', ic: 'developer_board', p: 'p-otasset', item: 'ot' },
          { id: 'asm', ...N3(1, 0), t: '外から見える資産の調査', ic: 'globe', p: 'p-asm', item: 'outside' }, { id: 'eng', ...N3(1, 1), t: '走査のエンジン', s: '管理の区画と DMZ に置く', ic: 'document_search', p: ['p-vuln'], item: 'eng' },
          { id: 'patch', ...N3(1, 2), t: '更新の配布', ic: 'arrow_download', p: 'p-patch', item: 'fix' },
          { id: 'prio', ...N3(2, 0), t: '直す順番の判定', ic: 'scales', p: 'p-prio', item: 'fix' }, { id: 'vuln', ...N3(2, 1), t: '脆弱性の走査', s: '結果の置き場所', ic: 'bug', p: 'p-vuln', item: 'eng' }, { id: 'caasm', ...N3(2, 2), t: '資産の台帳', ic: 'table', p: 'p-caasm', item: 'merge' }
        ],
        edges: [
          { from: 'asm', to: 'pub', kind: 'mgmt', lab: 'HTTPS', if: 'probe' }, { from: 'eng', to: 'srv', kind: 'mgmt', lab: 'SSH', if: 'scan' }, { from: 'eng', to: 'vuln', kind: 'auth', lab: 'HTTPS', if: 'res' },
          { from: 'cmdb', to: 'caasm', kind: 'auth', if: 'own', fs: 'b', ts: 'b', fp: .7, tp: .4, via: [[141, 362], [736, 362]] }, { from: 'ot', to: 'caasm', kind: 'oneway', lab: 'HTTPS', if: 'ot', fs: 'r', ts: 'b', tp: .7, seg: 0 },
          { from: 'vuln', to: 'caasm', kind: 'mgmt', if: 'merge' }, { from: 'vuln', to: 'prio', kind: 'mgmt', if: 'rank' }, { from: 'srv', to: 'patch', kind: 'data', lab: 'HTTPS', if: 'patch', fs: 'r', ts: 'l', fp: .8, seg: 2, lt: .4 }
        ],
        ifs: {
          probe: I('HTTPS', 'info', '外に出ている名前・証明書・版', '認証なしで見える範囲だけ', '毎日', '攻撃者と同じ場所から見ると、忘れられた公開が見つかります。'),
          scan: L.scan, res: I('HTTPS', 'info', '見つけた弱点と、機器の一覧', 'エンジンごとの証明書', '走査のたび', '走査の通信を社内に閉じ、結果だけを外へ出します。', '各社の側から張る'),
          own: I('HTTPS', 'info', '機器の持ち主・重要度・置き場所', '相互の証明書', '毎日', '弱点を、直す人に届けるためです。', '各社の側から張る'),
          ot: I('HTTPS', 'info', '通信から分かった機器の種類と版', '一方向の装置を通す', '毎日', '止められない機器に、調べる通信を送らないためです。'),
          merge: I('HTTPS', 'info', '機器ごとにそろえた弱点の一覧', '相互の証明書', '走査のたび', '同じ機器の別の名前を、1つにまとめます。'),
          rank: I('HTTPS', 'info', '弱点と、悪用の情報', '相互の証明書', '毎日', '点数だけでなく、使われているかと、外から届くかで並べます。'),
          patch: I('HTTPS', 'ctl', '更新のファイル', '署名を確かめる', '決めた時間帯', 'サーバが取りに行く形にし、配る側に強い権限を持たせません。', 'サーバの側から取りに行く')
        },
        legend: { mgmt: '走査と結果', auth: '各社から張る接続', oneway: '一方向', data: '更新の取得' },
        note: '端末の弱点は、端末の管理と検知のソフトが報告します。走査のための資格情報は、特権の中継から借ります。' } },
      { t: 'クラウド', figure: { w: 860, h: H(3),
        zones: [
          { id: 'z1', ...Z3(0, 0), t: '各社のアカウント', ic: 'cloud' }, { id: 'z2', ...Z3(0, 1, 2), t: '開発', ic: 'code' }, { id: 'z3', ...Z3(1, 0, 2), t: '点検のアカウント', ic: 'eye', tone: 'central' }, { id: 'z4', ...Z3(2, 0, 2), t: '中央の管理', ic: 'briefcase', tone: 'central' }
        ],
        nodes: [
          { id: 'acct', ...N3(0, 0), t: '各社のアカウント', s: '構成と、ディスクの写し', ic: 'cloud', p: 'p-acct', item: 'read' }, { id: 'reg', ...N3(0, 1), t: 'イメージの置き場所', ic: 'box_multiple', p: ['p-signing', 'p-build'], item: 'img' }, { id: 'ci', ...N3(0, 2), t: '自動のビルド', ic: 'arrow_repeat_all', p: 'p-build', item: 'img' },
          { id: 'cspm', ...N3(1, 0), t: '設定の点検', ic: 'cloud_checkmark', p: 'p-cspm', item: 'read' }, { id: 'img', ...N3(1, 1), t: 'イメージの検査', ic: 'document_search', p: 'p-img', item: 'img' }, { id: 'sbom', ...N3(1, 2), t: '部品の台帳', ic: 'clipboard_task', p: 'p-sbomreg', item: 'sbom' },
          { id: 'prio', ...N3(2, 0), t: '直す順番の判定', ic: 'scales', p: 'p-prio', item: 'fix' }, { id: 'caasm', ...N3(2, 1), t: '資産の台帳', ic: 'table', p: 'p-caasm', item: 'merge' }
        ],
        edges: [
          { from: 'cspm', to: 'acct', kind: 'mgmt', lab: 'HTTPS', if: 'read' }, { from: 'img', to: 'reg', kind: 'mgmt', lab: 'HTTPS', if: 'img' }, { from: 'ci', to: 'reg', kind: 'data', if: 'push' }, { from: 'ci', to: 'sbom', kind: 'data', lab: 'HTTPS', if: 'sbom' },
          { from: 'cspm', to: 'caasm', kind: 'mgmt', if: 'merge', fs: 'r', ts: 'l', tp: .25 }, { from: 'img', to: 'caasm', kind: 'mgmt', lab: 'HTTPS', if: 'merge' }, { from: 'sbom', to: 'caasm', kind: 'mgmt', if: 'merge', fs: 'r', ts: 'l', tp: .75 }, { from: 'caasm', to: 'prio', kind: 'mgmt', if: 'rank' }
        ],
        ifs: {
          read: L.read,
          img: I('HTTPS', 'info', 'イメージの中の部品と版', '読み取りだけの役割', '置いたときと、毎日', '置いた後に見つかる弱点もあるので、毎日調べ直します。', '点検する側が張る'),
          push: I('HTTPS', 'biz', '署名を付けたイメージ', '実行ごとの身分', 'ビルドのたび', '手で置いたイメージを、混ぜないためです。'),
          sbom: I('HTTPS', 'info', '使った部品の一覧', '実行ごとの身分', 'ビルドのたび', '新しい弱点が出たとき、どこで使っているかをすぐ探せます。'),
          merge: I('HTTPS', 'info', '見つけた弱点と、対象の持ち主', '相互の証明書', '変わるたび', '社内の機器と同じ台帳で、順番を決めます。'),
          rank: I('HTTPS', 'info', '弱点と、外から届くか', '相互の証明書', '毎日', '公開されていて、強い権限を持つものを先にします。')
        },
        legend: { mgmt: '点検と結果', data: '開発から渡すもの' },
        note: '外に公開した資源は、社内と同じ「外から見える資産の調査」でも見ます。' } }
    ] },
    items: {
      eng: { n: 1, title: '社内は、認証つきの走査で中から見る', sum: '外から眺めるだけでは足りない', decide: '各社の管理の区画と DMZ にエンジンを置き、借りた読み取りの権限でサーバに入って調べます。', why: ['外から見える版の表示は、直した後も古いままのことがあります。中に入って確かめれば、誤った知らせで人を疲れさせずに済みます。'],
        basis: [D('sp800-53', 'RA-5(5) Privileged Access', '決めた走査のために、特権での利用を認める仕組みを作るよう求める、追加の管理策です。', 'must', '認証つきの走査の根拠です。権限は走査の間だけ貸します。')],
        alts: [{ opt: 'サーバに、報告する部品を入れる', why: '毎日の状態が分かります。入れられるサーバから進め、入らないものをエンジンで補います。' }], risk: '走査の権限は、多くのサーバに入れます。エンジン以外からその権限が使われたら、すぐ知らせます。' },
      outside: { n: 2, title: '外からは、攻撃者と同じものを見る', sum: '台帳にない公開を探す', decide: '名前・証明書・住所から、外に出ている資産を毎日探します。', why: ['台帳から始めると、台帳にあるものしか見つかりません。外から探すと、終わったはずの企画のサイトが出てきます。'],
        basis: [D('sp800-53', 'CM-8(3) Automated Unauthorized Component Detection', '許していない機器やソフトを、自動の仕組みで見つけるよう求める、追加の管理策です。', 'must', '外から見える資産にも当てました。')], risk: '他社の資産を、自社のものと誤ります。調べる前に、持ち主を確かめる手順を挟みます。' },
      ot: { n: 3, title: '工場は、通信を聞くだけで台帳を作る', sum: '調べる通信を送らない', decide: '受け身の見張りで機器を見つけ、計画した停止の日に実物と照らします。', why: ['古い制御の機器は、想定しない通信を受けると止まることがあります。見落としが残っても、止めないほうを選びました。'],
        basis: [D('sp800-82', '付録E.2.2・E.2.3（PDF 225〜226ページ）', '受け身の見張りで見つからない機器があること、能動の走査は極めて慎重に許すべきことを述べます。', 'should', '能動の走査は、停止の日にだけ行います。')],
        alts: [{ opt: '製品が対応する方法で、少しだけ問い合わせる', why: '製造元が確かめた方法なら、詳しい版が分かります。1台で試してから広げます。' }], risk: '通信しない機器は、載らないまま残ります。年に1回、歩いて数えます。' },
      read: { n: 4, title: 'クラウドは、読み取りの役割で全体を見る', sum: '部品を入れずに始める', decide: '点検のアカウントから、構成の一覧とディスクの写しを読みます。', why: ['処理に部品を入れる方法は、入っていない処理を見落とします。写しを読む方法なら、作ったばかりのサーバも対象になります。'],
        basis: [D('sp800-53', 'CM-8(2) Automated Maintenance', '部品の台帳を、自動の仕組みで新しく正しく保つよう求める、追加の管理策です。', 'must', '構成の一覧を、そのまま台帳の元にしました。')], risk: 'ディスクの写しには、業務のデータも含まれます。写しを読む役割と、写しの置き場所を限ります。' },
      img: { n: 5, title: 'イメージは、置いた後も毎日調べ直す', sum: '通ったものだけを動かす', decide: 'ビルドのときと、置いた後の毎日の両方で調べ、通ったものだけを配ります。', why: ['昨日まで安全だった部品に、今日弱点が見つかります。置いた瞬間の検査だけでは足りません。'],
        basis: [D('sp800-190', '4.1.5節（PDF 32〜33ページ）', '信頼するイメージと置き場所を中央で決め、署名を確かめ、動かすものを許したものに限り、置き場所を見張り続ける考えを示します。', 'should', '毎日の間隔は、本教材で決めました。')],
        alts: [{ opt: '動いているコンテナの中を直す', why: '急ぎの止血にはなります。次に作り直したときに元へ戻るため、必ずイメージを直します。' }], risk: '直した版を作っても、古い版が動き続けます。動いている版と、置き場所の版を比べます。' },
      sbom: { n: 6, title: '使った部品の一覧を、ビルドのたびに残す', sum: '次の騒ぎの日に、探さない', decide: 'ビルドのたびに部品の一覧を作り、中央の台帳に登録します。', why: ['広く使われる部品に弱点が見つかると、「うちで使っているか」を全社が一斉に聞きます。一覧があれば、検索で答えられます。'],
        basis: [D('sp800-53', 'SR-4 Provenance', '決めたシステム・部品・データの出どころを、文書にして保ち続けるよう求めます。', 'must', '部品の一覧を、その文書の1つにしました。')],
        alts: [{ opt: '買った製品の一覧は、提供元に聞く', why: '中を調べられない製品では、これしかありません。契約に、知らせる義務を入れます。' }], risk: '一覧を作っただけで使われません。新しい弱点の情報と、毎日自動で突き合わせます。' },
      merge: { n: 7, title: '結果は、機器と持ち主でまとめる', sum: '製品ごとの画面で終わらせない', decide: '社内・クラウド・工場の結果を1つの台帳に集め、同じ機器をまとめて持ち主を付けます。', why: ['弱点の一覧より、持ち主の一覧のほうが作るのが大変です。だから先に手をつけます。直す人のいない弱点は、いくら見つけても減りません。'],
        basis: [D('sp800-53', 'CM-8 System Component Inventory', '部品の台帳を作り、二重に数えず、責任を追えるだけの情報を持たせるよう求めます。', 'must', '「責任を追える」を、持ち主の名前と読みました。')],
        alts: [{ opt: '会社ごとに台帳を持ち、数だけを報告する', why: '早く始められます。会社をまたぐ弱点の広がりは、数だけでは見えません。' }], risk: '持ち主が異動します。人事の変化を台帳につなぎ、不在になった資産を一覧にします。' },
      fix: { n: 8, title: '使われている弱点から直し、作り直しで入れ替える', sum: '点数の高い順には並べない', decide: '悪用が確かめられたもの、外から届くものを先に直します。クラウドでは、直したイメージで作り直します。', why: ['点数だけで並べると、直しきれない数が上位に来ます。実際に使われているかを足すと、今週直すものが選べる数になります。'],
        basis: [
          D('sp800-40', '3.3節（PDF 19ページ）', '急ぎの更新と、決まった時期の更新を、別の計画として備える考えを示します。', 'info', '急ぎの対象を選ぶ物差しに、悪用の情報を使いました。'),
          D('kev', '一覧の説明', '悪用が確かめられた弱点の一覧で、直す順番を決める材料に使うよう勧めます。', 'should', '米国の連邦機関には、別の指令で直す期限があります。日本の会社には任意の材料です。'),
          D('epss', 'EPSS の説明', '弱点が今後30日のうちに悪用される確率を推定するとします。', 'info', '一覧に載る前の弱点を、選ぶ材料にします。')
        ],
        alts: [{ opt: '点数（CVSS）の高いものから直す', why: '説明は簡単です。点数は弱点の重さで、使われているかを表しません。並べ替えの1つの材料にとどめます。' }], risk: '直せない機器が残ります。[直せないときの守り](functions.html#ch-exposure)で、届く道を減らします。' }
    },
    body: [
      { h: '直ったことを、別の目で確かめる' },
      { p: '「直しました」という報告で閉じず、次の走査で消えたことを確かめて閉じます。報告と結果が合わない弱点は、更新が当たっていないか、再起動していないかのどちらかが多いものです。' },
      { p: 'オンプレとクラウドでは、同じ弱点でも直し方が変わります。社内のサーバには更新を当てます。クラウドの処理は、元のイメージを直して作り直すほうが確実です。動いているものだけを直すと、次に増やした分が古いまま立ち上がります。' },
      { p: '直す順番の決め方は[資産と脆弱性の章](functions.html#ch-exposure)に、クラウドで動く処理の守り方は[設計図帳の「露出・ワークロード」](../cloud-security/index.html#exposure)にあります。' }
    ]
  });

  ARCH.sheet({
    id: 'cloud-check', page: 'foundation', chapter: 'common', no: 'A-22', checked: '2027-01-01',
    title: 'クラウドの点検は、基準の版を書くところから', short: 'クラウドの点検',
    lead: '「基準に準拠しています」という報告は、{{ver|どの版か}}が書かれていなければ比べられません。点検の道具の名前は変わりますが、確かめる順番は変わりません。',
    overview: {
      title: '点検の進め方', decide: '基準の版を決め、道具で測り、届き方で順番をつけ、直し、例外を残します。道具で測れない項目は、人が資料で確かめます。', why: ['点検の道具を入れると、初日に数千件の結果が出ます。順番の決め方がないまま配ると、各社は件数の多さに疲れて、見るのをやめます。'],
      basis: [
        D('fsa-cyber', '2.3.4.5（PDF 27ページ）', '情報の公開などの設定に誤りがないかの確認と、利用を終えるときのデータの廃棄の確認を挙げます。', 'should', '日本の金融機関等に向けた文書です。ほかの業種でも、点検の項目の下敷きに使えます。'),
        D('sp800-53', 'CM-6 Configuration Settings', '設定の基準を決めて実装し、外れるものを承認し、変化を見張るよう求めます。', 'must', '図の順番は、この文の順番に近い形です。')
      ],
      risk: '道具の点数が目的になります。点数より、公開された保管の数のような、被害に近い数を見ます。'
    },
    figure: { type: 'flow', nw: 236, nh: 72,
      lanes: [{ t: '中央', ic: 'briefcase', tone: 'central' }, { t: '点検の道具', ic: 'cloud_checkmark' }, { t: '各社', ic: 'building_multiple' }],
      steps: [
        { lane: 0, t: '基準と、版を決める', s: '形態ごとに選ぶ', ic: 'book_open', p: ['p-base'], item: 'ver' },
        { lane: 1, t: '全アカウントを測る', s: '道具が持つ版も記録する', ic: 'cloud_checkmark', p: ['p-cspm'], item: 'tool' },
        { lane: 0, t: '道具で測れない項目を確かめる', s: '構成図・割り当て・廃棄の記録', ic: 'clipboard_search', p: ['p-ccm'], item: 'hand' },
        { lane: 1, t: '届き方で順番をつける', s: '公開、強い権限、大切なデータ', ic: 'scales', p: ['p-prio', 'p-ciem'], item: 'path' },
        { lane: 2, t: '直すか、例外を申請する', s: '期限と、代わりの守り', ic: 'wrench', p: ['p-sysowner', 'p-exc'], item: 'fix' },
        { lane: 0, t: '版の差と、残りを報告する', s: '同じ書式で、毎月', ic: 'data_line', p: ['p-ccm'], item: 'rep' }
      ],
      note: '1周を1か月で回します。1か月は本教材の目安です。' },
    items: {
      ver: { n: 1, title: '基準は、版まで決めて書く', sum: '名前だけでは、比べられない', decide: '使う基準の名前・版・確かめた日を、中央の基準に書きます。Kubernetes は、使う形態の版を選びます。', why: ['基準は年に何度も変わります。版が違えば、項目の数も番号も違います。会社ごとに違う版で測った点数を並べても、意味がありません。'],
        basis: [
          D('cis-aws', '「Apply the Correct Version of a Benchmark」の項（PDF 8ページ。PDF は登録して入手）', '合わない基準で測ると、結果が正しくならないとします。最新の版を使うよう勧め、変化の速いクラウドでは特に大切だとします。', 'should', '名前だけでなく、版まで書く理由です。'),
          D('cis-k8s', '製品別のページにある、版の一覧', 'Kubernetes の基準のほかに、EKS・AKS・GKE の形態ごとの基準が並んでいます。', 'info', '提供元が管理の側を動かす形態では、その形態の基準を選びます。'),
          D('cis-gke', '「Target Technology Details」の項（PDF 9ページ。PDF は登録して入手）', 'この基準は、GKE の利用者が変えられる統制だけを含むとします。利用者が監査も変更もできない項目は、提供元の文書を見るよう案内しています。', 'info', '提供元が持つ部分は、この基準の点数に出ません。提供元の説明で、別に確かめます。'),
          D('cis-gkeap', '「Recommendations」の項の冒頭（PDF 15ページ。PDF は登録して入手）', 'Autopilot では、利用者がノード・コンテナ・Pod を守る責任を持ち、この基準はそこを扱うとします。コントロールプレーンとワーカーノードの節は、この版の時点で、初めからの設定のほかに足す推奨はないと判断しています。', 'info', '同じ提供元でも、形態が違えば確かめる項目が変わります。'),
          { open: '公式の配布のページと、本文を読んだ版が1つ食い違います。Windows Server 2022 は、配布のページが 5.1.0、読んだ本文が 5.1.1 です。食い違いの理由は確かめられていません。使う日に、一覧で確かめてください。', url: 'https://www.cisecurity.org/cis-benchmarks', urlName: 'CIS Benchmarks の一覧' }
        ],
        alts: [{ opt: '点検の道具の、提供元の基準を使う', why: '設定が要らず、すぐ始められます。最初の3か月はこれで十分です。クラウドをまたいで比べるときに、共通の基準へ移ります。' }], risk: '版を上げた月は、点数が下がります。上げる前の版でも測り、差を説明します。' },
      tool: { n: 2, title: '道具は、対応する版が遅れる前提で使う', sum: '測った版を、結果に残す', decide: '点検の道具が、どの基準のどの版まで対応するかを確かめ、結果に書きます。', why: ['基準の公開から、道具が対応するまでには間が空きます。その間の新しい項目は、だれも測っていません。空いた分が分かるようにします。', 'AWS の例では、2026年12月31日の時点で、公式の一覧の最新は 7.1.0、道具が対応する最新は 5.0.0 です。'],
        basis: [
          D('aws-shcspm', '概要', 'AWS の基準のほか、CIS・PCI DSS・NIST などの基準に照らして点検するとします。', 'info', 'どの版まで対応するかは、基準ごとのページで確かめます。'),
          D('aws-shcis', 'ページの冒頭と「Version comparison」の項', 'CIS AWS Foundations Benchmark の 5.0.0・3.0.0・1.4.0・1.2.0 に対応し、5.0.0 を使うよう勧めています。', 'should', '一覧の最新（7.1.0）とは差があります。5.0.0 で測った点数は、7.1.0 への準拠を示しません。5.0.0 より後に変わった項目は、別に人が確かめます。', { sec: 'cis1.4-vs-cis1.2' }),
          D('az-def', 'CSPM の説明', 'クラウドの資源の状態を調べて高める部分と、処理を守る部分を持つとします。', 'info', 'Azure のほか、複数のクラウドも対象にするとしています。'),
          D('gc-scc', '料金の段階の説明', 'Enterprise の段階は廃止の予定で、2027年5月21日に終わり、Premium へ移るとします。', 'info', '新しく選ぶなら、Premium か Standard です。Enterprise を前提にした設計は、終わる日までに見直します。')
        ],
        alts: [{ opt: '第三者の製品で、まとめて測る', why: 'クラウドが2つ以上なら、物差しがそろいます。対応の遅れは、提供元の道具より長くなることがあります。' }], risk: '道具の名前と範囲は、よく変わります。契約の更新の前に、公式のページで確かめます。' },
      hand: { n: 3, title: '道具で測れないことは、資料で確かめる', sum: '構成の分け方と、終わり方', decide: 'アカウントの分け方、上限の割り当て先、使い終えたデータの廃棄は、資料を見て確かめます。', why: ['道具は「設定の値」しか見ません。本番と開発が同じ場所にあることや、例外が散らばっていることは、図を見ないと分かりません。'],
        basis: [D('fsa-cyber', '2.3.4.5（PDF 27ページ）', '利用を終えるときに、データの論理的な廃棄を確かめることを挙げます。', 'should', '終わり方の確認は、設定の点検には表れません。'), D('cis-aws', '「Assessment Status」の項（PDF 13ページ。PDF は登録して入手）', '推奨項目を、合否まで機械で確かめられるもの（Automated）と、人の手順が要るもの（Manual）に分けます。どちらも同じように大切だとします。', 'info', '道具の点数に出るのは、機械で確かめられる分だけです。残りを、人が確かめる工程に入れました。')],
        alts: [{ opt: '各社の自己申告で済ませる', why: '手間は減ります。申告と、組織の仕組みから取れる一覧を突き合わせる形なら使えます。' }], risk: '確かめる人の目で、答えが変わります。良い構成と弱い構成の例を、下の表のように先に示します。' },
      path: { n: 4, title: '1件ずつより、つながりで順番をつける', sum: '公開＋強い権限＋大切なデータ', decide: '外から届き、強い権限を持ち、大切なデータに触れるものを最初に直します。', why: ['1つずつは「中くらい」の指摘でも、つながると外からデータまでの道になります。道を1か所で切れば、残りは急がなくて済みます。'],
        basis: [D('az-def', '「Attack path analysis」の説明', '通信の流れを模して、危ない所を見つける機能を挙げます。', 'info', '製品の機能の例です。同じ考え方の機能は、ほかの製品にもあります。')],
        alts: [{ opt: '道具が付けた重さの順に直す', why: '何もないよりは良い並びです。会社にとって大切なデータがどこにあるかは、道具には分かりません。' }], risk: 'つながりの判定は、読み取れた範囲でしか正しくありません。読めていないアカウントの数を並べて出します。' },
      fix: { n: 5, title: '直せないものは、期限つきの例外にする', sum: '黙って残さない', decide: '直すか、例外を申請するかのどちらかを、期限のうちに選んでもらいます。', why: ['「対応中」のまま半年残る指摘が、いちばん扱いに困ります。例外と書いてもらえれば、理由と期限で見直せます。'],
        basis: [D('sp800-53', 'CM-6 Configuration Settings', '決めた設定から外れるものを、理由とともに見つけ、文書にし、承認するよう求めます。', 'must', '例外の台帳の根拠です。'), D('cis-aws', '「Exceptions」の項（PDF 8ページ。PDF は登録して入手）', '項目は要求ではなく推奨で、例外が出るのはよくあることだとします。例外の理由を部門をまたいで見直して文書に残し、できれば減らす計画も作るよう勧めます。', 'should', '例外を認めてよい根拠です。期限を必ず付けるのは、本教材の設計です。')], risk: '例外の延長が、当たり前になります。2回目の延長は、各社の経営が承認します。' },
      rep: { n: 6, title: '報告には、測った版と、測れなかった数を書く', sum: '点数だけを出さない', decide: '基準の版、対象のアカウントの数、測れなかった項目の数、残った例外の数を、同じ書式で出します。', why: ['点数が上がった理由が、直したからか、対象が減ったからかは、分母を見ないと分かりません。'],
        basis: [D('sp800-53', 'CA-7 Continuous Monitoring', '測る値と頻度を決めて見張り続け、状態を報告するよう求めます。', 'must', '分母と版を、測る値の中に入れました。')], risk: '書式を埋めることが仕事になります。4つの数だけにします。' }
    },
    body: [
      { h: '2027年1月1日に確かめた、基準の版' },
      { table: { caption: 'CIS Benchmarks の版（公式の一覧と、本文を読んだ版）', cols: ['対象', '一覧の最新', '本文を読んだ版'], rows: [
        ['AWS Foundations', '7.1.0', '7.1.0（2026年10月2日）'], ['Microsoft Azure Foundations', '7.0.0', '7.0.0（2026年10月30日）'], ['Google Cloud Platform Foundation', '5.0.1', '5.0.1（2026年10月28日）'], ['Kubernetes（自前で構築）', '2.1.0', '2.1.0（2026年9月30日）'], ['Amazon EKS ／ EKS Auto Mode', '2.1.0 ／ 1.1.0', '2.1.0（2026年10月31日） ／ 1.1.0（2026年10月31日）'], ['Azure AKS ／ AKS Automatic', '2.1.0 ／ 1.0.0', '2.1.0（2026年9月30日） ／ 1.0.0（2026年9月30日）'], ['Google GKE ／ GKE Autopilot', '2.1.0 ／ 2.1.0', '2.1.0（2026年12月1日） ／ 2.1.0（2026年12月1日）'],
        ['Microsoft 365 Foundations', '8.0.0', '8.0.0（2026年12月18日）'], ['Microsoft Windows Server 2022', '5.1.0', '5.1.1（2026年11月3日）']
      ] } },
      { h: '構成の良し悪しを、資料で見分ける' },
      { table: { caption: '点検の道具では測りにくいところ', cols: ['見るところ', '良い構成', '弱い構成の兆し', '見る資料'], rows: [
        ['組織の分け方', '本番・非本番・記録・点検が別の単位', '本番と開発が同じ単位。管理アカウントに業務がある', '組織の構成図'],
        ['上限', '試してから上位に付け、例外が1か所にある', '上限がないか、例外が決まりの中に散らばる', '上限の一覧と割り当て先'],
        ['権限', '上位の範囲の権限は、必要なときだけ有効', '上位の範囲の権限を常に持つ人が多い', '割り当ての一覧'],
        ['認証', '全員が多要素認証。長い鍵がない', '何年も替えていない鍵やパスワードがある', '資格情報の一覧と、作った日'],
        ['記録', '全アカウントの記録が集まり、90日より長く残る', '最初からある履歴だけに頼る', '記録の設定'],
        ['終わり方', '使い終えたデータの廃棄を記録する', '止めた後の保管が残っている', '廃棄の記録']
      ] } },
      { p: 'クラウドの事故は、盗まれた資格情報、公開された保管、広すぎる権限から始まることが多いとされます。本教材では、割合の数字を一次の統計で確かめていないため、順番の根拠には使いませんでした。' },
      { p: '点検の製品の種類（CSPM・CWPP・CIEM・CNAPP）は、[設計図帳の「露出・ワークロード」](../cloud-security/index.html#exposure)で説明しています。' }
    ]
  });

  ARCH.sheet({
    id: 'pair-data', page: 'foundation', chapter: 'common', no: 'A-23',
    title: '鍵・写し・データの置き場所を、別の人に持たせる', short: '鍵と写し',
    lead: 'データを読める人、{{key|鍵を管理する人}}、{{copy|写しを消せる人}}が同じだと、その人が奪われた時点で全部を失います。3つを別の場所と別の役割に分けます。',
    overview: {
      title: '分け方の考え方', decide: '鍵は専用の装置か管理のサービスに、写しは別の認証の保管に置きます。鍵を使った記録は、各社が消せない場所へ送ります。', why: ['暗号化は、鍵が同じ場所にあれば鍵を挿したままの金庫です。写しは、本番の管理者が消せるなら、攻撃者も消せます。置き場所より「だれの権限で届くか」を先に考えました。'],
      basis: [
        D('sp800-57', '6章（PDF 78〜79ページ）', '鍵の種類ごとに、配るときと保管するときに要る守り方をまとめています。', 'info', '鍵の種類ごとの期間は、[データと復旧の章](functions.html#ch-data)で扱います。'),
        D('sp800-53', 'AC-5 Separation of Duties', '分けるべき職務を決めて、権限に反映するよう求めます。', 'must', 'データ・鍵・写しの3つを、分ける職務にしました。')
      ],
      risk: '分けるほど、いざというときに集まる人が増えます。戻す訓練で、3人がそろうまでの時間も測ります。'
    },
    figure: { type: 'views', views: [
      { t: 'オンプレ', figure: { w: 860, h: H(4),
        zones: [
          { id: 'z1', ...Z3(0, 0, 2), t: 'サーバ', ic: 'server_multiple' }, { id: 'z2', ...Z3(1, 1, 2), t: '管理（各社）', ic: 'settings' }, { id: 'z3', ...Z3(2, 0, 3), t: '中央（地域の拠点）', ic: 'briefcase', tone: 'central' }
        ],
        nodes: [
          { id: 'db', ...N3(0, 0), t: '業務の DB', s: '保管のときに暗号化', ic: 'database', p: 'p-bizdb', item: 'key' }, { id: 'fs', ...N3(0, 1), t: 'ファイルサーバ', ic: 'server', p: 'p-fs', item: 'find' }, { id: 'app', ...N3(0, 2), t: '業務アプリ', ic: 'apps', p: 'p-bizapp', item: 'copy' },
          { id: 'con', ...N3(1, 1), t: '探すコネクタ', s: '読み取りだけ', ic: 'plug_connected', p: ['p-dsp'], item: 'find' }, { id: 'bk', ...N3(1, 2), t: 'バックアップ', ic: 'arrow_undo', p: 'p-backup', item: 'copy' },
          { id: 'hsm', ...N3(2, 0), t: '鍵の装置', ic: 'vault', p: 'p-hsm', item: 'key' }, { id: 'dsp', ...N3(2, 1), t: '機微なデータの発見', ic: 'document_search', p: 'p-dsp', item: 'find' }, { id: 'imm', ...N3(2, 2), t: '消せない写し', s: '本番と別の認証', ic: 'vault', p: 'p-immut', item: 'copy' }, { id: 'cl', ...N3(2, 3), t: '隔離した復旧の場所', ic: 'shield_task', p: 'p-clean', item: 'clean' }
        ],
        edges: [
          { from: 'db', to: 'hsm', kind: 'auth', lab: 'HTTPS', if: 'kek' }, { from: 'con', to: 'fs', kind: 'mgmt', lab: 'SMB', if: 'scan' }, { from: 'con', to: 'dsp', kind: 'mgmt', lab: 'HTTPS', if: 'where' },
          { from: 'bk', to: 'app', kind: 'data', lab: 'SMB', if: 'take' }, { from: 'bk', to: 'imm', kind: 'data', lab: 'HTTPS', if: 'copy' }, { from: 'imm', to: 'cl', kind: 'data', if: 'restore' }
        ],
        ifs: {
          kek: I('HTTPS', 'ctl', 'データの鍵を包む・開く要求', '相互の証明書。要求できる DB を絞る', '起動のときと、鍵の入れ替え', '元になる鍵を、サーバの中に置かないためです。', '各社の側から張る'),
          scan: I('SMB', 'info', 'ファイルの中身の読み取り。所在だけを残す', '読み取りだけの権限', '週に1回', '中身を外へ出さずに、社内で調べます。'),
          where: I('HTTPS', 'info', '機微なデータの所在と、件数', 'コネクタごとの証明書', '走査のたび', '中身ではなく、どこにあるかだけを送ります。', '各社の側から張る'),
          take: I('SMB', 'biz', 'ファイルとイメージの取得', '取得用の読み取りの権限', '毎日', 'DB は、製品の方式で整合のとれた形で取ります。サーバの区画の全体が対象です。'),
          copy: L.copy, restore: I('HTTPS', 'biz', '写しから戻したシステム', '本番とつながない網。別の管理者', '訓練と、復旧のとき', '本番に戻す前に、壊れていないかと、悪いものが残っていないかを調べます。')
        },
        legend: { auth: '鍵の利用', mgmt: 'データの所在', data: '写し' },
        note: '写しの頻度と期間は、構成の台帳にある重要度と、復旧の目標で決めます。現地に閉じる国では、右の列も現地に置きます。' } },
      { t: 'クラウド', figure: { w: 860, h: H(3),
        zones: [
          { id: 'z1', ...Z3(0, 0, 2), t: '各社のアカウント', ic: 'cloud' }, { id: 'z2', ...Z3(1, 0), t: '点検のアカウント', ic: 'eye', tone: 'central' }, { id: 'z3', ...Z3(1, 1), t: '写しのアカウント', ic: 'arrow_undo', tone: 'central' }, { id: 'z4', ...Z3(1, 2), t: '記録のアカウント', ic: 'document_lock', tone: 'central' }, { id: 'z5', ...Z3(2, 1), t: '離れた地域', ic: 'globe', tone: 'central' }
        ],
        nodes: [
          { id: 'role', ...N3(0, 0), t: 'アプリの役割', s: '復号を許す相手', ic: 'person_key', p: ['p-wid'], item: 'use' }, { id: 'db', ...N3(0, 1), t: 'DB と保管', ic: 'database', p: ['p-store'], item: 'copy' }, { id: 'kms', ...N3(0, 2), t: '鍵の管理', s: '鍵は各社のアカウント', ic: 'key', p: 'p-kms', item: 'use' },
          { id: 'dsp', ...N3(1, 0), t: '機微なデータの発見', ic: 'document_search', p: 'p-dsp', item: 'find' }, { id: 'imm', ...N3(1, 1), t: '消せない写し', ic: 'vault', p: 'p-immut', item: 'copy' }, { id: 'worm', ...N3(1, 2), t: '書き換えられない保管', s: '鍵を使った記録', ic: 'document_lock', p: 'p-worm', item: 'trail' },
          { id: 'far', ...N3(2, 1), t: '離れた地域の写し', ic: 'globe', p: ['p-immut'], item: 'copy' }
        ],
        edges: [
          { from: 'dsp', to: 'z1', kind: 'mgmt', lab: 'HTTPS', if: 'scan' }, { from: 'role', to: 'db', kind: 'data', if: 'rw' }, { from: 'db', to: 'kms', kind: 'auth', if: 'dec' }, { from: 'db', to: 'imm', kind: 'data', lab: 'HTTPS', if: 'copy' }, { from: 'kms', to: 'worm', kind: 'mgmt', lab: 'HTTPS', if: 'klog' }, { from: 'imm', to: 'far', kind: 'data', lab: 'HTTPS', if: 'rep' }
        ],
        ifs: {
          scan: I('HTTPS', 'info', '保管の中身の抜き取りと、設定', '読み取りだけの役割', '週に1回', '所在と件数だけを残し、中身は写しません。', '点検する側が張る'),
          rw: I('HTTPS', 'biz', '業務のデータの読み書き', '短い期限の資格情報', '常時', 'アプリごとに役割を分け、読める保管を限ります。'),
          dec: I('HTTPS', 'ctl', 'データの鍵を開く要求', '鍵のルールで許した役割だけ', '読み書きのたび', '保管を誤って公開しても、鍵が使えなければ読めません。'),
          copy: L.copy, klog: I('HTTPS', 'log', 'だれが・いつ・どの鍵を使ったか', '書き込みだけの許可', '常時', '鍵の利用の急な増加が、持ち出しの兆しになります。'),
          rep: I('HTTPS', 'biz', '写しの写し', '離れた地域の側だけの許可', '毎日', '地域の全体が止まっても、戻せるようにします。')
        },
        legend: { data: 'データと写し', auth: '鍵の利用', mgmt: '点検と記録' },
        note: '国外への移転に制限があるデータは、離れた地域を同じ国の中から選びます。' } }
    ] },
    items: {
      key: { n: 1, title: '社内の DB の鍵は、別の場所の装置に置く', sum: 'データと鍵を、同じ棚に置かない', decide: 'データの鍵を、装置の中の鍵で包み、起動のときに開きます。', why: ['ディスクごと盗まれても読めない、というのが暗号化の役目です。鍵を同じサーバに置くと、その役目が消えます。'],
        basis: [D('sp800-53', 'SC-28(3) Cryptographic Keys', '鍵を守る保管の方法を、守られた仕組みにするよう求める、追加の管理策です。', 'must', '装置を選んだのは、本教材の設計です。')],
        alts: [{ opt: 'DB の製品の中で、鍵も管理する', why: '始めるのは簡単で、ディスクの廃棄には効きます。サーバに入った攻撃者には効きません。' }], risk: '装置に届かないと、DB が起動しません。装置は2か所に置き、切れたときの手順を試します。' },
      use: { n: 2, title: 'クラウドの鍵は、使う人と管理する人を分ける', sum: '管理者にも、復号させない', decide: '鍵は各社のアカウントに置き、鍵を管理する役割と、復号に使う役割を別にします。', why: ['鍵の設定を変えられる人が、データも読めてしまうと、分けた意味がありません。鍵のルールの中で、2つの役割を分けます。'],
        basis: [D('sp800-53', 'SC-12 Cryptographic Key Establishment and Management', '暗号を使うときは、決めた要件に従って鍵を作り、管理するよう求めます。', 'must', '「決めた要件」に、役割の分離を入れました。'), cis('az', '8.3.8', '563', 'Level 1', '自動', '鍵の保管庫で、消した後も決めた期間は完全には消せない設定（purge protection）を有効にするよう勧めます。一度有効にすると、無効には戻せないとします。', '下の「残るリスク」に書いた、消すまでの待ち時間の根拠です。いちばん長くするのは、本教材の判断です。')],
        alts: [{ opt: '鍵を中央のアカウントにまとめる', why: '見通しは良くなります。中央の誤りで全社のデータが読めなくなるため、台帳だけを中央に置きました。' }], risk: '鍵を消すと、データも写しも戻りません。消すまでの待ち時間を、いちばん長くします。' },
      copy: { n: 3, title: '写しは、本番の管理者が消せない所に置く', sum: '場所・認証・期間の3つを変える', decide: '写しを別の認証の保管へ送り、決めた期間は消せない設定にします。クラウドでは、離れた地域にも写します。', why: ['身代金を求める攻撃は、暗号化の前に写しを消しに来ます。消せない期間は、気づくまでの時間より長くなければ意味がありません。'],
        basis: [
          D('fsa-cyber', '2.3.3 ⑤（PDF 23ページ）', '写しを、不正な書き換えに耐える形や、網から切り離した形で守ることを挙げます。', 'should', '日本の金融機関等に向けた文書です。'),
          D('sp800-53', 'CP-6(1) Separation from Primary Site', '同じ脅威に遭いにくいよう、本番の場所から十分に離れた保管の場所を決めるよう求める、追加の管理策です。', 'must', '離れた地域の写しの根拠です。'),
          D('sp800-53', 'CP-9(8) Cryptographic Protection', '写しの漏えいと改ざんを防ぐために、暗号を使うよう求める、追加の管理策です。', 'must', '写しの鍵は、本番の鍵と分けます。')
        ],
        alts: [{ opt: '媒体に写し、線を抜いて保管する', why: '消される心配は最も小さくなります。戻すのに時間がかかるため、基幹系の最後の1本に使います。' }], risk: '写しそのものが壊れていることがあります。取れた日ではなく、戻せた日を記録します。' },
      clean: { n: 4, title: '戻すときは、隔離した場所で調べてから', sum: '感染したまま、戻さない', decide: '写しをまず隔離した場所に戻し、壊れていないか、悪いものがないかを調べてから本番に移します。', why: ['攻撃者は、暗号化の何週間も前から中にいることがあります。急いで戻すと、入口ごと戻してしまいます。'],
        basis: [D('sp800-53', 'CP-10 System Recovery and Reconstitution', '決めた時間のうちに、分かっている状態へ戻すよう求めます。', 'must', '「分かっている状態」を、調べ終えた状態と読みました。')],
        alts: [{ opt: '作り直せるものは、写しではなく定義から作る', why: 'クラウドではこちらが先です。設定をコードで持っていれば、汚れていない状態から始められます。' }], risk: '場所と機材を、ふだんは遊ばせることになります。訓練と、更新の試験に使います。' },
      find: { n: 5, title: '大切なデータは、探して見つける', sum: '申告の一覧を、信じきらない', decide: '社内とクラウドの保管を週に1回読み、機微なデータの所在と件数だけを中央へ送ります。', why: ['個人情報は、台帳に書いた場所にだけあるわけではありません。担当者の作った抽出のファイルに、いちばん多く残っています。'],
        basis: [D('sp800-53', 'CM-12(1) Automated Tools to Support Information Location', '自動の道具を使い、決めた情報が決めた部品のどこにあるかを見つけるよう求める、追加の管理策です。', 'must', '中身を集めないという条件は、本教材で足しました。')],
        alts: [{ opt: '部門に、年1回の棚卸しをしてもらう', why: '道具が読めない紙や画像には要ります。道具の結果を渡して、違いを埋めてもらいます。' }], risk: '探す道具が、全部のデータを読めます。道具の役割の記録を、別の人が見ます。' },
      trail: { n: 6, title: '鍵を使った記録は、各社が消せない所へ', sum: 'データの持ち出しは、鍵に表れる', decide: '鍵を使った記録を、記録のアカウントへ送り、ふだんとの差を見張ります。', why: ['データを読むには、必ず鍵を開きます。保管ごとの記録が取れていない場合でも、鍵の記録が代わりの手がかりになります。'],
        basis: [D('sp800-53', 'AU-9(2) Store on Separate Physical Systems or Components', '記録を、対象のシステムとは物理的に別のシステムや部品に保管するよう求める、追加の管理策です。', 'must', '別のアカウントで代えています。')], risk: '1つの鍵を広く使うと、どのデータかが分かりません。システムごとに鍵を分けます。' }
    },
    body: [
      { h: '最初に決める数字' },
      { p: '消せない期間、写しの間隔、戻すまでの時間の3つを、システムの重さごとに決めます。期間は「気づくまでにかかりそうな日数」より長くします。数字の理由を書いておけば、費用を減らす話が出たときに、何を捨てることになるのかを説明できます。' },
      { p: '戻す訓練の進め方は[データと復旧の章](functions.html#ch-data)に、クラウドの保管と鍵の部品は[設計図帳の「データ保護・鍵」](../cloud-security/index.html#data)と[「事業継続・復旧」](../cloud-security/index.html#dr)にあります。' }
    ]
  });

  ARCH.sheet({
    id: 'k8s-surface', page: 'foundation', chapter: 'common', no: 'A-24',
    title: 'Kubernetes は、API サーバから先の4か所を見る', short: 'K8s の弱い所',
    lead: 'コンテナを束ねて動かす Kubernetes では、ほとんどの操作が{{api|API サーバ}}を通ります。攻撃する人も同じ道を使うので、その先の{{etcd|保存場所}}・{{kubelet|ノード}}・{{token|コンテナの鍵}}まで、順に見ていきます。',
    overview: {
      title: '見る順番の考え方', decide: '入口の API サーバ、状態を持つ etcd、ノードの kubelet、コンテナのトークンの順に見ます。その後で、提供元に任せた範囲を差し引きます。', why: ['機能の一覧から入ると、覚えることが多すぎて手が止まります。「どこを通ると、全部に届くか」で絞ると、見る場所は4つになりました。'],
      basis: [
        D('k-ctrl', '「Transport security」から「Authorization」までの説明', 'API への要求が、暗号化・認証・認可・アドミッションの順に処理される流れを示します。', 'info', '図の左から右への順番は、この流れに合わせました。', { sec: 'authentication' }),
        D('sp800-190', '4.3節（PDF 34〜36ページ）', 'コンテナを束ねる仕組みについて、最小の権限、強い認証、重さごとの網の分離などを挙げます。', 'should', '2017年の文書です。個々の設定の名前は、Kubernetes の公式の文書で補いました。')
      ],
      risk: 'Kubernetes は年に何度も版が上がります。ここでは v1.38 の文書で確かめました。使っている版の文書で、確かめ直してください。'
    },
    figure: { type: 'diagram', w: 860, h: H(3),
      zones: [
        { id: 'z1', ...Z4(0, 0, 1), t: 'クラスタの外', ic: 'globe', tone: 'dash' }, { id: 'z2', ...Z4(1, 0, 1), t: '管理の側', ic: 'settings', tone: 'central', item: 'share' }, { id: 'z3', ...Z4(2, 0, 2), t: 'ノード', ic: 'server' }, { id: 'z4', ...Z4(3, 1, 2), t: '外のサービス', ic: 'cloud' }
      ],
      nodes: [
        { id: 'adm', ...N4(0, 0), t: '管理用の端末', ic: 'person_wrench', p: 'u-admin', item: 'api' }, { id: 'ci', ...N4(0, 1), t: '配備の役割', ic: 'rocket', p: ['p-wid'], item: 'api' },
        { id: 'api', ...N4(1, 0), t: 'API サーバ', s: '操作の入口', ic: 'developer_board', p: ['p-console'], item: 'api' }, { id: 'etcd', ...N4(1, 1), t: 'etcd', s: '状態と秘密の値', ic: 'database', p: ['p-secrets'], item: 'etcd' },
        { id: 'kub', ...N4(2, 0), t: 'kubelet', s: 'ノードの担当', ic: 'settings', p: ['p-vm'], item: 'kubelet' }, { id: 'pod', ...N4(2, 1), t: '業務のコンテナ', s: 'トークンを持つ', ic: 'box_multiple', p: ['p-vm'], item: 'token' }, { id: 'pod2', ...N4(2, 2), t: '隣のコンテナ', ic: 'box_multiple', p: ['p-vm'], item: 'east' },
        { id: 'res', ...N4(3, 1), t: 'クラウドの資源', s: '保管や DB', ic: 'cloud', p: ['p-store'], item: 'wid' }, { id: 'sec', ...N4(3, 2), t: '秘密の保管庫', ic: 'vault', p: 'p-secrets', item: 'etcd' }
      ],
      edges: [
        { from: 'adm', to: 'api', kind: 'data', lab: 'HTTPS', if: 'op' }, { from: 'ci', to: 'api', kind: 'data', if: 'op', fs: 'r', ts: 'l', tp: .8 }, { from: 'api', to: 'etcd', kind: 'mgmt', if: 'store' },
        { from: 'api', to: 'kub', kind: 'mgmt', lab: 'HTTPS', if: 'node', fp: .3, tp: .3 }, { from: 'kub', to: 'pod', kind: 'mgmt', if: 'run' }, { from: 'pod', to: 'api', kind: 'radio', if: 'tok', fs: 'l', ts: 'r', tp: .8 },
        { from: 'pod', to: 'pod2', kind: 'radio', if: 'side' }, { from: 'pod', to: 'res', kind: 'auth', lab: 'OIDC', if: 'wid' }, { from: 'pod', to: 'sec', kind: 'auth', if: 'get', fs: 'r', ts: 'l', fp: .8 }
      ],
      ifs: {
        op: I('HTTPS', 'ctl', '作る・変える・見るの要求', '認証基盤の身分か、実行ごとの身分', '操作のたび', '管理の口を1つにし、すべてを記録するためです。'),
        store: I('相互 TLS', 'ctl', 'クラスタの状態と、秘密の値', '両側の証明書。API サーバだけに許す', '常時', 'etcd に書ける人は、クラスタの全権を持つのと同じだからです。'),
        node: I('HTTPS', 'ctl', '動かすコンテナの指示と、状態', '両側の証明書。認証なしを断る', '常時', 'ノードの口を、管理の側からだけ使えるようにします。'),
        run: I('HTTPS', 'ctl', 'コンテナの起動と停止', 'ノードの中だけ', '変わるたび', 'ノードの中の部品への指示です。方式は、使う部品で変わります。'),
        tok: I('HTTPS', 'id', 'コンテナのトークンでの、API への要求', '要らないコンテナには、トークンを渡さない', '侵害されたとき', '攻撃者が最初に試す道なので、図に描きました。'),
        side: I('HTTPS', 'biz', '同じクラスタの中の通信', '決めた相手だけを許す', '侵害されたとき', '何も決めないと、すべてのコンテナが互いに通信できます。'),
        wid: I('OIDC', 'id', 'コンテナの身分を示すトークン', '署名と短い期限', '使うたび', '長い鍵を、コンテナに入れずに済みます。'),
        get: I('HTTPS', 'ctl', '起動のときに要る秘密の値', 'コンテナの身分', '起動と入れ替えのとき', '秘密の値を、イメージや設定のファイルに残しません。')
      },
      legend: { data: '操作', mgmt: '管理の側の通信', auth: '身分を示して使う', radio: '侵害されたコンテナからの道' },
      note: '自前で作るクラスタの、よくある形です。提供元が管理の側を動かす形態では、真ん中の区画の運用を任せられます。' },
    items: {
      api: { n: 1, title: 'API サーバは、届く相手を先に絞る', sum: 'インターネットに向けない', decide: '管理の口を社内と開発の道具からだけ届くようにし、認証は中央の基盤につなぎます。', why: ['ここの認可を1つ誤ると、クラスタの全部に響きます。設定が正しいかより先に、そもそも届く人を減らすのが効きます。'],
        basis: [D('sp800-190', '4.3.2節（PDF 34ページ）', '束ねる仕組みへの管理者の利用に、多要素認証などの強い認証を使うべきだとします。', 'should', '中央の認証基盤につなぐ根拠です。')],
        alts: [{ opt: '公開のまま、認証だけに頼る', why: '開発の道具がどこからでも使えます。認証の弱点が見つかった日に、守るものがなくなります。' }], risk: '社内に入られると届きます。[認可の決め方](foundation.html#k8s-build)と重ねます。' },
      etcd: { n: 2, title: '秘密の値は、最初は暗号化されていない', sum: '見た目は暗号でも、符号化だけ', decide: '保存のときの暗号化を有効にし、大切な秘密は外の保管庫から起動のときに渡します。', why: ['秘密の値は base64 という書き方で置かれるため、守られているように見えます。だれでも元に戻せる書き方で、暗号ではありません。'],
        basis: [
          D('k-secret', '「Configure encryption at rest」の項', '秘密の値は、最初は暗号化されずに etcd に置かれるとし、暗号化の設定を求めます。', 'should', '自前で作るクラスタでは、最初にする設定です。', { sec: 'configure-encryption-at-rest' }),
          D('aws-eksenc', '最初からの暗号化の説明', 'Kubernetes 1.28 以上の EKS では、API のデータを最初から暗号化するとします。', 'info', '提供元の形態では、済んでいることがあります。使う形態で確かめます。', { sec: 'envelope-encryption' }),
          D('k-etcd', '「Limiting access of etcd clusters」の項', 'etcd に届くことは、クラスタの全権を持つのと同じだとします。', 'info', '届く相手を API サーバだけにする理由です。', { sec: 'limiting-access-of-etcd-clusters' })
        ],
        alts: [{ opt: '暗号化だけを有効にし、外の保管庫は使わない', why: '小さい構成では十分です。秘密の入れ替えを自動にしたくなったら、外の保管庫に移します。' }], risk: '暗号化しても、API から読める人には見えます。読む権限のほうを絞ります。' },
      kubelet: { n: 3, title: 'ノードの担当は、認証なしの口を閉じる', sum: '素の設定では、だれでも頼める', decide: 'kubelet の認証なしの利用を断り、要求の可否を API サーバに確かめさせます。', why: ['API サーバを固めても、ノードに直接頼めるなら裏口が残ります。構築の道具が閉じてくれることも多いので、値を見て確かめます。'],
        basis: [D('k-kubelet', '「Kubelet authentication」と「Kubelet authorization」の項', '断られなかった認証なしの要求は匿名として扱われ、認可の最初の設定はすべて許すとします。', 'info', '素の kubelet の話です。構築の道具や提供元の形態では、変えてあることがあります。', { sec: 'kubelet-authentication' }), cis('k8s', '4.2.1 と 4.2.2', '192・194', 'Level 1', '自動', 'kubelet への認証なしの要求を断ること（4.2.1）と、すべてを許す設定をやめ、認めた要求だけを通すこと（4.2.2）を勧めます。', '「口を閉じる」と「可否を確かめさせる」の、2つの設定に当たります。')], risk: 'API サーバを経由してノードの口を使う権限（nodes/proxy）もあります。見張りの道具に、広く付けないようにします。' },
      token: { n: 4, title: '使わないトークンを、コンテナに渡さない', sum: '侵害の足場を減らす', decide: '自動で渡される API のトークンを止め、API を呼ぶコンテナだけに付けます。', why: ['ほとんどの業務のコンテナは、API を呼びません。それでも最初の設定ではトークンが入っていて、侵入した人の最初の道具になります。'],
        basis: [D('k-rbac', '「Minimize distribution of privileged tokens」と、その下の設定の説明', '強い権限のトークンを配る範囲を絞り、自動で渡す設定を避けるよう勧めます。', 'should', '新しい業務のひな形に、最初から入れました。', { sec: 'minimize-distribution-of-privileged-tokens' }), cis('k8s', '5.1.6', '234', 'Level 1', '手動', 'API サーバとの通信がはっきり必要なコンテナを除き、トークンを渡さないよう勧めます。1つのコンテナの侵害から、権限を広げる道を減らせるとします。', '何が必要かは機械では決まらないので、業務の持ち主に、API を呼ぶかどうかを書いてもらいます。')],
        alts: [{ opt: '渡したまま、権限をなくしておく', why: '動きは変わりません。後からだれかが権限を足したときに、気づけません。' }], risk: '止めると動かなくなる部品があります。動かない部品の一覧を作り、その分だけ付けます。' },
      east: { n: 5, title: 'コンテナどうしの通信は、決めた相手だけ', sum: '何もしないと、全部つながる', decide: '名前空間ごとに「全部断る」を先に置き、要る相手を足します。', why: ['1つのコンテナが侵されると、次は隣を探します。最初から断っておけば、探す動きが拒まれた記録として残ります。'],
        basis: [D('k-np', '「The two sorts of pod isolation」の項', 'コンテナの束（Pod）は、最初は出る側も入る側も分けられておらず、すべて許されるとします。', 'info', '決まりを効かせるには、対応する網の部品が要ります。', { sec: 'the-two-sorts-of-pod-isolation', q: 'By default, a pod is non-isolated for egress' })],
        alts: [{ opt: '処理の身分で、互いに確かめる仕組みを入れる', why: '相手が本物かまで分かります。運用の手間が増えるため、大切な業務から入れます。' }], risk: '名前の解決への通信まで断つと、全部が止まって見えます。ひな形に、許す分を入れておきます。' },
      wid: { n: 6, title: 'クラウドの資源には、コンテナの身分で入る', sum: '長い鍵を、設定に書かない', decide: 'コンテナごとに身分を持たせ、クラウドの役割を短い期限で借ります。', why: ['設定のファイルに書いた鍵は、写されて残ります。身分を示して借りる形なら、残るものがありません。'],
        basis: [D('gc-wif', '「Why use Workload Identity Federation?」の項', '長い鍵を配る方法には危険があり、連携で鍵をなくせるとします。', 'info', 'Google Cloud の説明です。ほかのクラウドにも、同じ考えの仕組みがあります。', { sec: 'why' })],
        alts: [{ opt: 'ノードの役割を、全部のコンテナで使う', why: '設定はいりません。いちばん弱いコンテナが、いちばん強い役割を使えてしまいます。' }], risk: '同じ身分を多くのコンテナで使い回すと、分けた意味がなくなります。業務ごとに1つにします。' },
      share: { n: 7, title: '提供元に任せられるのは、管理の側まで', sum: '認可と、コンテナの設定は残る', decide: '管理の側の運用は提供元に任せ、認可・コンテナの設定・網・記録を自分の仕事として台帳に書きます。', why: ['「管理された Kubernetes だから安全」という説明をよく見ます。任せた範囲と残った範囲を並べると、残った側に事故の多い場所が並びます。'],
        basis: [
          D('aws-eks', '「Understanding the Shared Responsibility Model」の項', 'AWS は管理の側を動かし、利用者には、権限・コンテナ・網・動いている間の守りが残るとします。', 'info', 'ノードの分担は形態で変わります。Fargate では、AWS の受け持ちが広がります。', { sec: 'understanding-the-shared-responsibility-model' }),
          D('gc-gke', '「Customer\'s responsibilities」の項', '業務の側の設定・権限・中身を、利用者の責任に挙げます。', 'info', 'GKE でも、同じ場所に線が引かれています。', { sec: 'customers_responsibilities' })
        ],
        alts: [{ opt: '自前で管理の側も動かす', why: '国や業種の決まりで外に置けない場合に選びます。etcd と証明書の運用を、担える人がいることが条件です。' }], risk: 'ノードの更新を実行するのは、多くの形態で利用者です。提供元が新しいイメージを出しても、自動では替わりません。' }
    },
    body: [
      { h: '形態ごとの分担（EKS の例）' },
      { table: { caption: '提供元の説明を、本教材で整理したもの', cols: ['対象', '自分で持つノード', '管理されたノード', 'Fargate'], rows: [
        ['管理の側（API サーバ、etcd）', 'AWS', 'AWS', 'AWS'], ['ノードの OS と更新', '利用者', '利用者が更新を実行', 'AWS の受け持ちが広い'], ['だれに何を許すか', '利用者', '利用者', '利用者'], ['コンテナの設定と、通信の制限', '利用者', '利用者', '利用者']
      ] } },
      { p: 'AKS では、Microsoft が管理の側を動かします。細かい分担は、使う形態の公式の文書で確かめてください。本教材で本文まで確かめたのは、EKS と GKE の説明です。' },
      { go: [{ href: 'foundation.html#k8s-build', text: '1つの要求が通る順に、守りを置く' }, { href: '../cloud-security/index.html#exposure', text: 'クラウドのワークロードの守り（設計図帳）' }] }
    ]
  });

  ARCH.sheet({
    id: 'k8s-build', page: 'foundation', chapter: 'common', no: 'A-25',
    title: '1つの要求が通る順に、K8s の守りを置く', short: 'K8s の守り方',
    lead: '新しいコンテナを動かす要求は、認証、{{rbac|認可}}、{{adm|中身の検査}}、保存、起動の順に進みます。どの段で何を断るかを決めると、設定の漏れに気づきやすくなります。',
    overview: {
      title: '段ごとの役割', decide: '認証と認可で「だれが」を、中身の検査で「何を」を、起動のあとは「どこへ」を絞ります。', why: ['認可だけでは、許された人が危ないコンテナを作るのを止められません。中身の検査だけでは、秘密の値を読む操作を止められません。1つの段に任せず、役目を分けました。'],
      basis: [
        D('k-ctrl', '「Admission control」の項', '認証と認可を通った要求を、中身の検査の部品が断ったり変えたりできるとします。', 'info', '3つの段の順番の根拠です。', { sec: 'admission-control' }),
        D('k-rbac', '「Least privilege」の項', '利用者と処理には、仕事に要る最小の権限を与えるべきだとします。', 'should', '認可の段の考え方です。', { sec: 'least-privilege' })
      ],
      risk: '段が増えると、断られた理由が分かりにくくなります。断る段ごとに、直し方の書かれた知らせを返します。'
    },
    figure: { type: 'flow', nw: 176, nh: 74,
      lanes: [{ t: '頼む側', ic: 'people' }, { t: 'API サーバ', ic: 'developer_board', tone: 'central' }, { t: '保存と記録', ic: 'database' }, { t: 'ノード', ic: 'server' }],
      steps: [
        { lane: 0, t: '動かす要求を出す', s: '保護した枝から', ic: 'rocket', p: ['p-build', 'p-wid'], item: 'who' },
        { lane: 1, t: 'だれかを確かめる', s: '共通の証明書を使わない', ic: 'fingerprint', p: ['p-sso'], item: 'who' },
        { lane: 1, t: '許すかを決める', s: '名前空間の中だけ', ic: 'scales', p: ['p-pdp'], item: 'rbac' },
        { lane: 2, same: true, t: '要求を記録する', s: '決まりのファイルが要る', ic: 'history', p: ['p-trail'], item: 'log' },
        { lane: 1, t: '中身を検査する', s: '水準、置き場所、署名', ic: 'document_search', p: ['p-gate'], item: 'adm' },
        { lane: 2, t: '状態を保存する', s: '秘密の値は暗号化', ic: 'database', p: ['p-secrets'], item: 'secret' },
        { lane: 3, t: 'イメージを取ってくる', s: '許した置き場所だけ', ic: 'arrow_download', p: ['p-img'], item: 'img' },
        { lane: 3, t: '弱い権限で動かす', s: '管理者で動かさない', ic: 'box_multiple', p: ['p-vm'], item: 'pss' },
        { lane: 3, t: '通信の相手を絞る', s: '全部断ってから足す', ic: 'share', p: ['p-ips'], item: 'net' }
      ],
      edges: [{ from: 's0', to: 's1', kind: 'step' }, { from: 's1', to: 's2', kind: 'step' }, { from: 's2', to: 's3', kind: 'step' }, { from: 's2', to: 's4', kind: 'step' }, { from: 's4', to: 's5', kind: 'step' }, { from: 's5', to: 's6', kind: 'step' }, { from: 's6', to: 's7', kind: 'step' }, { from: 's7', to: 's8', kind: 'step' }],
      note: '読むだけの要求は、中身の検査を通りません。読む権限は、認可の段で絞ります。' },
    items: {
      who: { n: 1, title: '人も道具も、共通の証明書で入らない', sum: '取り消せない身分を配らない', decide: '人は中央の認証基盤から、道具は実行ごとの身分で入ります。全権のグループ（system:masters）の証明書は配りません。', why: ['証明書を配ってしまうと、辞めた人の分だけを止めることができません。最初に作った管理者の証明書が、共用のフォルダに残っている例がよくあります。'],
        basis: [D('k-rbac', '「Least privilege」の項', '全権のグループに入れた利用者は、認可の確認をすべて飛び越え、割り当てを消しても取り上げられないとします。', 'should', '「加えることを避ける」という勧めを、「配らない」に強めました。', { sec: 'least-privilege', q: 'Avoid adding users to the system:masters group' }), cis('k8s', '3.1.1', '157', 'Level 1', '手動', '人の認証に、クライアント証明書を使わないよう勧めます。退職や紛失のときに、証明書を取り消す手段がないためです。', '人を中央の認証基盤から入らせる根拠です。部品どうしの認証には証明書が使われるため、仕組みごとなくすことはできません。')],
        alts: [{ opt: '緊急用に、1つだけ残す', why: '認証基盤が止まったときの備えになります。封をして保管し、使ったら作り直します。' }], risk: '実行ごとの身分の条件が緩いと、どの枝からでも配備できます。保護した枝の名前まで条件に入れます。' },
      rbac: { n: 2, title: '権限は、名前空間の中に閉じる', sum: '全体に効く割り当ては、理由つき', decide: '名前空間の中の割り当てを既定にし、クラスタ全体の割り当てには理由と承認を求めます。', why: ['「とりあえず全体で」の割り当ては、後から減らせません。下の表の5つの道は、普通の権限から全権に届くので、特に見張ります。'],
        basis: [
          D('k-rbac', '「Least privilege」の項', 'できるだけ名前空間の段で権限を割り当て、すべてを許す書き方（ワイルドカード）を避けるよう勧めます。', 'should', '全部を許す書き方は、将来増える種類にも効いてしまいます。', { sec: 'least-privilege' }),
          D('k-rbac', '「Listing secrets」と「Workload creation」の項', '一覧する権限でも秘密の中身が見え、コンテナを作れる人は同じ名前空間の秘密に届くとします。', 'info', '「見るだけ」「作るだけ」の権限も、秘密を読める権限として数えます。', { sec: 'listing-secrets' })
        ],
        alts: [{ opt: 'クラスタを業務ごとに分ける', why: '壁としてはこちらが強いです。重さの違う業務は、名前空間でなくクラスタで分けます。' }], risk: '割り当ては増える一方です。半年ごとに、使われていない割り当てを消します。' },
      adm: { n: 3, title: '中身の検査で、危ない作り方を断る', sum: '許された人の、誤りも止める', decide: '水準、許した置き場所、署名の3つを検査し、合わないものを保存の前に断ります。', why: ['書き方の決まりを文書で配っても、急いでいる人は読みません。断って、直し方を返すほうが早く伝わります。'],
        basis: [
          D('k-ctrl', '「Admission control」の項', '検査の部品が1つでも断れば、その要求はすぐに断られるとします。', 'info', '保存の前に止められる、という根拠です。', { sec: 'admission-control' }),
          D('k-rbac', '「Control admission webhooks」の項', '検査の設定を変えられる人は、要求の中身を見たり、変えたりできるとします。', 'info', '検査の設定そのものを、強い権限として扱います。', { sec: 'control-admission-webhooks' })
        ],
        alts: [{ opt: '配備の道具の側だけで検査する', why: '開発者に早く知らせられます。直接 API を使われると通ってしまうため、両方で行います。' }], risk: '検査の部品が止まると、何も動かせなくなるか、何でも通るかのどちらかです。どちらにするかを、先に決めます。' },
      secret: { n: 4, title: '秘密の値は、3つの場所で別々に守る', sum: 'ファイル、権限、保存', decide: '設定のファイルに書かない、読む権限を絞る、保存のときに暗号化する、の3つを別に行います。', why: ['1つをやって安心しがちです。暗号化しても、ファイルが公開の置き場所にあれば読まれます。'],
        basis: [
          D('k-secret', '「Least-privilege access to Secrets」の項', '読む・見張る・一覧する権限を、最も強い権限の部品だけに限るよう勧めます。', 'should', '人には、ふだん与えません。', { sec: 'least-privilege-secrets' }),
          D('k-secret', '「Avoid sharing Secret manifests」の項', '符号化しただけの値は暗号ではなく、ただの文字と同じだとします。', 'should', '設定のファイルごと共有しない、という根拠です。', { sec: 'avoid-sharing-secret-manifests' })
        ],
        alts: [{ opt: '外の保管庫だけに置き、クラスタには持たせない', why: '入れ替えと記録がしやすくなります。保管庫が止まると起動できないため、切れたときの動きを試します。' }], risk: '過去の設定のファイルに残った値は、消しても履歴に残ります。見つけたら、値のほうを替えます。' },
      img: { n: 5, title: 'イメージは、決めた置き場所からだけ取る', sum: '外から直接は取らない', decide: '社内の置き場所を通し、検査と署名の済んだものだけを動かします。', why: ['外のイメージは、同じ名前で中身が変わることがあります。一度取り込めば、いつの何を動かしているかを言えます。'],
        basis: [D('sp800-190', '4.1.5節（PDF 32〜33ページ）', '信頼するイメージと置き場所を保ち、そこにあるものだけを動かせるようにすべきだとします。', 'should', '置き場所の制限を、中身の検査の段で効かせました。')], risk: '社内の置き場所に、古いイメージがたまります。動いていない版は、期限で消します。' },
      pss: { n: 6, title: '水準は、新しい業務から厳しくする', sum: '古い業務は、警告から始める', decide: '新しい業務には最も厳しい水準（Restricted）を、古い業務には中くらい（Baseline）を効かせ、厳しいほうは警告だけにします。', why: ['全部を一度に厳しくすると、動かない業務が出て、結局ゆるめることになります。警告の件数を減らしてから、段を上げます。'],
        basis: [
          D('k-pss', '3つの水準の説明', '制限なし、既知の権限の昇格を防ぐもの、最も強く絞るものの3つを定めます。', 'info', '3つを、業務の新しさに割り当てたのは本教材の設計です。', { sec: 'restricted' }),
          D('k-psa', '「Pod Security Admission labels for namespaces」の項', '名前空間の印で、断る・記録する・警告するの3つを、別々の水準で指定できるとします。', 'may', '中くらいで断り、厳しいほうで警告する、という重ね方ができます。', { sec: 'pod-security-admission-labels-for-namespaces' })
        ],
        alts: [{ opt: '全部を、中くらいの水準でそろえる', why: '始める年は、これで十分です。基盤の部品だけは、制限なしの名前空間に分けます。' }], risk: '名前空間の印を変えられる人は、水準をゆるめられます。印の変更を記録し、知らせます。' },
      net: { n: 7, title: '通信は、全部断つところから始める', sum: '許す相手だけを足す', decide: '新しい名前空間のひな形に、「全部断つ」と「名前の解決だけ許す」を入れておきます。', why: ['動いた後から通信を絞るのは、怖くてだれもやりません。最初から断っておけば、足りない相手は開発の間に見つかります。'],
        basis: [D('k-np', '「Default policies」の項', '名前空間に、入る側と出る側のすべてを断つ決まりを置く書き方を示します。', 'info', '網の部品が対応していないと、書いても効きません。', { sec: 'default-policies' }), cis('k8s', '5.3.2', '278', 'Level 2', '手動', 'すべての名前空間に、通信の決まりを置くよう勧めます。決まりが1つもない名前空間では、すべての通信が通るとします。', '原文は、決まりを置くことまでの勧めです。「全部断つ」から始めるのは、本教材で強めました。')],
        alts: [{ opt: '外との境の守りに任せる', why: '小さいクラスタなら始められます。中で広がるのは止められません。' }], risk: '書いたのに効いていないことがあります。断るはずの相手に、実際につないで試します。' },
      log: { n: 8, title: '要求の記録は、決めないと残らない', sum: '最初の日に有効にする', decide: '管理の口への要求の記録を有効にし、記録のアカウントへ送ります。', why: ['コンテナは消えます。後から調べられるのは、管理の口の記録くらいしかありません。'],
        basis: [D('k-audit', '「Audit policy」の項', '決まりのファイルを渡さないと、出来事は記録されないとします。', 'info', '自前で作る場合の話です。提供元の形態では、[別の設定](foundation.html#default-logs/k8s)が要ります。', { sec: 'audit-policy', q: 'If the flag is omitted, no events are logged' }), cis('k8s', '3.2.1', '164', 'Level 1', '手動', 'API サーバへの要求を記録する決まりを、最低限でも作るよう勧めます。記録はノードの容量を使うため、量が増えすぎないよう注意します。', '大切な資源の読み書きまで記録するのは、1段上の推奨項目（3.2.2、Level 2、PDF 166ページ）です。別の場所へ送ることは、本教材で足しました。')], risk: '中身まで残すと、秘密の値が入ります。秘密を扱う要求は、見出しだけを残します。' }
    },
    body: [
      { h: '普通の権限から、全権に届く道' },
      { table: { caption: '公式の勧めに挙がっているものを、届く先で並べ直した', cols: ['道', '持っていると届く権限', '見るときの合図'], rows: [
        ['秘密を読む', '秘密の get・list・watch', '「一覧だけ」の役割にも入っている'], ['作って、中から読む', 'コンテナの作成、ノードの場所を使う保存領域の作成', '開発者の全員が持っている'], ['ノードに届く', 'nodes/proxy', '見張りの道具に付いている'], ['権限を作り出す', 'escalate・bind・impersonate、証明書の要求の承認、トークンの作成', '自動化の部品に、広く付いている'], ['守りを外す', '検査の設定の変更、名前空間の印の変更', '名前空間の管理者が持っている']
      ] } },
      { h: '割り当てを作るときの決まり' },
      { table: { caption: '既定と、例外を認める条件', cols: ['決めること', '既定', '例外を認める条件'], rows: [
        ['効く範囲', '名前空間の中（RoleBinding）', '理由を書き、中央が承認したときだけ全体'], ['すべてを許す書き方', '使わない', '認めない'], ['全権の役割（cluster-admin）', '人には常に持たせない', 'なりすましの権限で、必要なときだけ'], ['全権のグループ（system:masters）', '使わない', '封をした緊急用の1つだけ'], ['コンテナのトークン', '自動で渡さない', 'API を呼ぶものだけ'], ['消した利用者の名前', '使い回さない', '残った割り当てを消してから']
      ] } },
      { p: '点検の基準は、使う形態の版を選びます。版の一覧は[点検の図面](foundation.html#cloud-check)に載せました。自前で作る人向けの基準で、提供元の形態を測ると、直せない項目が並びます。' }
    ]
  });

  /* ───────── グループ全体のつなぎ方 ───────── */
  ARCH.sheet({
    id: 'tiers', page: 'foundation', chapter: 'group', no: 'A-26',
    title: 'ルールは中央、記録は地域、業務は各社に置く', short: '3つの段',
    lead: '同じ「ID」でも、{{id|規則を決める場所と、名簿を置く場所}}は違います。中央・地域の拠点・各社の3段に分けると、だれが持ち主かで迷わなくなります。',
    overview: {
      title: '段の分け方', decide: '規則と判断の道具は中央に1つ、個人の情報を含むデータは地域の拠点、元のデータと業務は各社に置きます。',
      why: ['全部を中央に集めると、国外への移転の話し合いで止まります。全部を各社に置くと、攻撃の広がりがだれにも見えません。間に地域の段を入れると、データを動かさずに、同じ規則で見られます。'],
      basis: [
        D('sp800-39', '付録F（PDF 80〜81ページ）', '統治の形を、集中・分散・混合の3つに分けて説明します。混合では、決める権限を中央と下の組織で分けます。', 'info', '3段の構成は、混合の形を、置き場所として描いたものです。'),
        D('sp800-92', '3.1節（PDF 27〜28ページ）', '記録の基盤の例として、1段目のサーバから、より中央の2段目へ、一部または全部を送る形を挙げます。', 'info', '中央へは、警報と数字だけを送る形を選びました。')
      ],
      risk: '拠点の数だけ、同じ基盤を運用します。設定をコードで配り、拠点ごとの差をなくさないと、3倍の手間になります。'
    },
    figure: { type: 'views', views: [
      { t: '3つの段', figure: { w: 860, h: H(5),
        zones: [
          { id: 'z1', ...Z3(0, 0, 4), t: '中央（規則と道具）', ic: 'briefcase', tone: 'central' }, { id: 'z2', ...Z3(1, 0, 4), t: '地域の拠点（データ）', ic: 'database' }, { id: 'z3', ...Z3(2, 0, 4), t: '各社（元と業務）', ic: 'building_multiple' }
        ],
        nodes: [
          { id: 'c1', ...N3(0, 0), t: '認証基盤の設定', s: '配る規則を決める', ic: 'person_key', p: ['idp', 'iga'], item: 'id' }, { id: 'r1', ...N3(1, 0), t: 'ID の名簿', ic: 'person_board', p: ['p-idreg'], item: 'id' }, { id: 's1', ...N3(2, 0), t: '人事・会計', s: '入社・異動・退職', ic: 'people', p: 'p-hr', item: 'id' },
          { id: 'c2', ...N3(0, 1), t: 'ルールの置き場所', ic: 'document_text', p: 'policy', item: 'rule' }, { id: 'r2', ...N3(1, 1), t: '判定の材料の写し', ic: 'document_copy', p: 'p-pip', item: 'rule' }, { id: 's2', ...N3(2, 1), t: 'アプリの手前の判定', s: '許すかを決めて効かせる', ic: 'scales', p: ['p-pdp'], item: 'rule' },
          { id: 'c3', ...N3(0, 2), t: '対応の自動化', s: '警報と数字だけを見る', ic: 'flash', p: 'soar', item: 'log' }, { id: 'r3', ...N3(1, 2), t: '記録の保管と検知', ic: 'data_histogram', p: 'siem', item: 'log' }, { id: 's3', ...N3(2, 2), t: '端末・サーバ・工場', ic: 'server', p: ['p-oslog', 'p-otasset'], item: 'log' },
          { id: 'c4', ...N3(0, 3), t: '外から見える資産の調査', ic: 'globe', p: 'p-asm', item: 'exp' }, { id: 'r4', ...N3(1, 3), t: '資産の台帳', ic: 'table', p: 'p-caasm', item: 'exp' }, { id: 's4', ...N3(2, 3), t: '依頼の管理', s: '直すのは各社', ic: 'clipboard_task', p: 'p-itsm', item: 'exp' },
          { id: 'c5', ...N3(0, 4), t: '方針と基準', s: '区分、写しの要件', ic: 'clipboard_checkmark', p: 'p-std', item: 'data' }, { id: 'r5', ...N3(1, 4), t: '消せない写し', ic: 'vault', p: 'p-immut', item: 'data' }, { id: 's5', ...N3(2, 4), t: '業務の DB', ic: 'database', p: 'p-bizdb', item: 'data' }
        ],
        edges: [
          { from: 'c1', to: 'r1', kind: 'mgmt', lab: 'HTTPS', if: 'conf' }, { from: 's1', to: 'r1', kind: 'auth', lab: 'HTTPS', if: 'hr' },
          { from: 'c2', to: 'r2', kind: 'mgmt', lab: 'HTTPS', if: 'pol' }, { from: 'r2', to: 's2', kind: 'mgmt', lab: 'HTTPS', if: 'pol' },
          { from: 'r3', to: 'c3', kind: 'mgmt', lab: 'HTTPS', if: 'alert' }, { from: 's3', to: 'r3', kind: 'data', lab: 'syslog', if: 'log' },
          { from: 'c4', to: 'r4', kind: 'mgmt', lab: 'HTTPS', if: 'found' }, { from: 'r4', to: 's4', kind: 'mgmt', lab: 'HTTPS', if: 'fix' },
          { from: 'c5', to: 'r5', kind: 'mgmt', lab: 'HTTPS', if: 'conf' }, { from: 's5', to: 'r5', kind: 'data', lab: 'HTTPS', if: 'copy' }
        ],
        ifs: {
          conf: I('HTTPS', 'ctl', '設定と規則。個人の情報を含まない', '中央の管理の役割だけ。承認した変更だけを流す', '変えるたび', '拠点ごとの差をなくすため、同じ設定をコードから配ります。'),
          hr: I('HTTPS', 'id', '入社・異動・退職と、アカウントに要る最小の項目', '会社ごとの証明書', '1時間ごとと、急ぎのとき', '詳しい人事の情報は、各社の外へ出しません。'),
          pol: I('HTTPS', 'ctl', '版の付いたルールと、端末や人の属性の写し', '署名を確かめてから使う', '変えるたび', '中央が止まっても、手元の写しで判定を続けられます。'),
          alert: I('HTTPS', 'log', '警報、置き換えた識別子、件数', '中央の役割だけが受け取る', '検知のたび', '記録の本体を国の外へ出さずに、対応を始められます。'),
          log: I('syslog', 'log', '端末・認証・通信・現場の記録', 'TLS。書き込みだけ', '常時', '間に、形をそろえて一部を伏せる中継を置きます。'),
          found: I('HTTPS', 'info', '外から見つけた名前・住所・開いた口', '読み取りの結果だけ', '毎日', '各社の台帳にないものを、足すためです。'),
          fix: I('HTTPS', 'info', '直す依頼と期限。資産の識別子だけ', '依頼の作成だけの権限', '見つけるたび', '直す人が、ふだん使う道具で受け取れるようにします。'),
          copy: L.copy
        },
        legend: { mgmt: '規則・警報・依頼', data: '業務のデータと記録', auth: '名簿' }, note: '横の1列が、1つの分野です。左から、決める・置く・使うの順に読めます。' } },
      { t: '拠点の置き方', figure: { w: 860, h: H(4),
        zones: [{ id: 'z1', ...Z3(0, 1, 2), t: '中央', ic: 'briefcase', tone: 'central' }, { id: 'z2', ...Z3(1, 0, 2, 2), t: '同じ基準の拠点', ic: 'globe' }, { id: 'z3', ...Z3(1, 3, 3, 2), t: '国の中に閉じる', ic: 'lock_closed', tone: 'dash', item: 'closed' }],
        nodes: [
          { id: 'c', ...N3(0, 1), t: '規則と道具', s: '1組だけ持つ', ic: 'clipboard_checkmark', p: ['policy', 'p-rule'], item: 'site' }, { id: 'm', ...N3(0, 2), t: '結果と数字', ic: 'data_trending', p: ['p-ccm'], item: 'closed' },
          { id: 'jp', ...N3(1, 0), t: '日本の拠点', s: 'ID・記録・写し', ic: 'database', p: ['p-region'], item: 'site' }, { id: 'sea', ...N3(2, 0), t: '東南アジアの会社', s: '条件を満たし日本へ', ic: 'building', p: ['onprem', 'cloud'], item: 'site' },
          { id: 'eu', ...N3(1, 1), t: '欧州の拠点', s: 'ID・記録・写し', ic: 'database', p: ['p-region'], item: 'site' }, { id: 'eus', ...N3(2, 1), t: '欧州の小売の会社', s: '会員の ID も欧州に', ic: 'building_shop', p: ['ciam'], item: 'site' },
          { id: 'us', ...N3(1, 2), t: '米州の拠点', s: 'ID・記録・写し', ic: 'database', p: ['p-region'], item: 'site' }, { id: 'uss', ...N3(2, 2), t: '米州の販売の会社', ic: 'building', p: ['onprem', 'cloud'], item: 'site' },
          { id: 'cn', ...N3(1, 3), t: '中国の基盤', s: '同じ基準で、別に作る', ic: 'database', p: ['p-region', 'idp'], item: 'closed' }, { id: 'cns', ...N3(2, 3), t: '中国の製造の会社', ic: 'building_factory', p: ['onprem', 'ot'], item: 'closed' }
        ],
        edges: [
          { from: 'c', to: 'jp', kind: 'mgmt', lab: 'HTTPS', if: 'conf' }, { from: 'c', to: 'eu', kind: 'mgmt', lab: 'HTTPS', if: 'conf' }, { from: 'c', to: 'us', kind: 'mgmt', if: 'conf' },
          { from: 'sea', to: 'jp', kind: 'data', lab: 'HTTPS', if: 'use' }, { from: 'eus', to: 'eu', kind: 'data', lab: 'HTTPS', if: 'use' }, { from: 'uss', to: 'us', kind: 'data', lab: 'HTTPS', if: 'use' }, { from: 'cns', to: 'cn', kind: 'data', lab: 'HTTPS', if: 'use' },
          { from: 'cn', to: 'm', kind: 'auth', lab: 'HTTPS', if: 'num', mid: 296, tp: .75, seg: 1, lt: .7 }
        ],
        ifs: {
          conf: I('HTTPS', 'ctl', '規則と基準。個人の情報を含まない', '中央の役割だけが配る', '変えるたび', '拠点の中身を、同じ版にそろえます。'),
          use: I('HTTPS', 'log', 'ID・記録・業務のデータの写し', '会社ごとの資格情報', '常時', '近い拠点に置くと、遅れと移転の両方を減らせます。'),
          num: I('HTTPS', 'info', '統制の合否、件数、重大な事案の有無', '現地の承認を得た項目だけ', '毎月と、重大な事案のとき', '個人の情報も記録の本体も、国の外へ出しません。')
        },
        legend: { mgmt: '規則を配る', data: '各社が拠点を使う', auth: '結果だけを返す' }, note: '架空のグループの例です。東南アジアから日本へは、国ごとの条件を満たしてから移します。拠点の置き方は、移転の決まり・遅れ・いまの契約で決めます。' } }
    ] },
    items: {
      id: { n: 1, title: '名簿は地域、配る規則は中央', sum: '元のデータは人事', decide: '人事の変化を地域の名簿で受け、中央が決めた規則で認証基盤とアプリに配ります。', why: ['名簿を中央に1つだけ置く案は、分かりやすい反面、移転の制限に当たった国だけ別扱いになります。最初から地域に置けば、例外が例外になりません。'],
        basis: [D('sp800-207', '3章 ID 管理の説明（PDF 19〜20ページ）', '利用者のアカウントと ID の記録を作り、保管し、管理する仕組みを、判定の材料の1つに挙げます。', 'info', 'どの地域に置くかは、文書には書かれていません。本教材の設計です。')],
        alts: [{ opt: '中央に、名簿を1つだけ置く', why: '1つの国で動く会社なら、こちらが簡単です。' }], risk: '同じ人が2つの地域に登録されることがあります。名前でなく、中央で採番した識別子で突き合わせます。' },
      rule: { n: 2, title: 'ルールは1か所、判定はアプリの近く', sum: '写しで動き続ける', decide: 'ルールの元は中央に置き、地域に写しを配って、各社のアプリの手前で判定します。', why: ['判定まで中央に集めると、海の向こうの回線が切れた日に、工場の画面も開かなくなります。'],
        basis: [D('sp800-162', '2.4.3節（PDF 24〜25ページ）', '現地の組織が、中央で管理するルールの置き場所を使い、別の判定の部品を動かす場合を示します。', 'info', '図の2段目と、ほぼ同じ形です。')], risk: '写しが古いまま動き続けます。何時間まで古くてよいかを、アプリの重さごとに決めます。' },
      log: { n: 3, title: '記録は動かさず、警報だけ上げる', sum: '本体は地域に残る', decide: '中央の監視には、警報・置き換えた識別子・数字だけを渡し、中身は地域の保管へ見に行きます。', why: ['記録には、名前・場所・見た画面が入っています。集める量を増やすほど安全になるわけではないので、判断に使う分だけを上げます。'],
        basis: [D('sp800-53', 'AU-6(3) Correlate Audit Record Repositories', '離れた置き場所の記録を突き合わせて、組織の全体の状況をつかむよう求める、追加の管理策です。', 'must', '1か所に集めることまでは求めていません。突き合わせの道具を、地域ごとに置きました。')],
        alts: [{ opt: '全部の記録を、中央に集める', why: '調査は速くなります。1つの国の中だけで動く会社なら、選べます。' }], risk: '地域をまたぐ調査は、手順が1つ増えます。だれの承認で中身を見るかを、事案の前に決めておきます。' },
      exp: { n: 4, title: '見つけるのは中央、直すのは各社', sum: '台帳が、間をつなぐ', decide: '中央が見つけた弱点を地域の台帳で持ち主と結び、各社の依頼の道具に渡します。', why: ['止めてよい時間を知っているのは、業務を動かす会社です。見つける側が直す側を兼ねると、業務の都合を知らずに止めることになります。'],
        basis: [D('fsa-cyber', '脆弱性管理の項（PDF 18ページ）', '深刻度の高い脆弱性への対応では、グループ会社や海外拠点のシステムも対象に含めるとします。', 'should', '日本の金融機関等に向けた文書です。範囲をグループ全体に置く根拠にしました。')], risk: '依頼を出しただけでは直りません。期限を過ぎた件数を、各社の経営に見せます。' },
      data: { n: 5, title: '写しは、各社の管理者が消せない場所に', sum: '要件は中央、運用は分担', decide: '各社が取った写しを、地域の拠点の、別の認証の下に置きます。', why: ['各社の中に写しがあると、管理者が奪われた日に、業務と写しを同時に失います。拠点に分ければ、奪う相手が増えます。'],
        basis: [D('sp800-53', 'CP-9(3) Separate Storage for Critical Information', '重要なソフトや情報の写しを、別の施設や、動いているシステムと離した耐火の入れ物に置くよう求める、追加の管理策です。', 'must', '「別の施設」を、地域の拠点に当てはめました。')], risk: '拠点の中央の担当が奪われる場合もあります。消す操作には、2人目の承認を付けます。' },
      site: { n: 6, title: '拠点は、国の数だけ作らない', sum: '近くて、決まりが合う場所', decide: '日本・欧州・米州の3か所に置きます。東南アジアの会社は、その国の移転の条件を満たしてから、日本の拠点を使います。', why: ['国ごとに作ると、運用の人が足りなくなります。移転の条件を満たせる国はまとめ、満たせない国だけを分けました。', '東南アジアを1つの決まりとして扱うことはできません。保護の水準を問う国、記録や契約を求める国、影響評価の書類を求める国に分かれています。'],
        basis: [
          D('sp800-53', 'SA-9(5) Processing, Storage, and Service Location', '処理・保管・サービスの場所を、組織が決めた条件に合わせて制限するよう求める、追加の管理策です。', 'must', '場所を決めることを求めています。3か所という数は、本教材の設計です。'),
          { open: '日本の保護の水準が、それぞれの国の求める「同等」や「十分」に当たるかは、確かめていません。東南アジアでも、[F-22 の表](functions.html#det-choice/law)にない国の条文は読んでいません。移す前に、専門家の確認が要ります。' }
        ],
        read: 'シンガポール・マレーシア・フィリピン・タイ・インドネシア・ベトナムの条文の要旨は、[F-22 の表](functions.html#det-choice/law)にまとめました。読んだ範囲では、6か国とも条件つきで移転を認める形です。',
        alts: [{ opt: '中央の1か所に置く', why: '始めやすい形です。拠点が増えてからの移し替えは大変なので、分けられる作りにしておきます。' }], risk: '決まりは変わります。拠点に置いたデータの一覧を持ち、移す先を選べるようにします。' },
      closed: { n: 7, title: '国の中に閉じる基盤は、同じ設計で別に作る', sum: '返すのは結果と数字だけ', decide: '同じ基準と設定で現地に基盤を作り、中央とは信頼の関係だけでつなぎます。記録と名簿は外へ出しません。', why: ['例外の国だけ基準をゆるめると、そこが弱い入口になります。違うのは置き場所だけ、という形にしました。', '閉じるのは、移す条件を満たせないか、満たし続ける見通しが立たない国だけです。[条文を読んだ8つの国と地域](functions.html#det-choice/law)では、国内に置くことを一律に求める条文は、読んだ範囲に見つかりませんでした。'],
        basis: [
          D('sp800-53', 'CM-12(1) Automated Tools to Support Information Location', '決めた種類の情報がどこにあるかを、自動の道具で見つけるよう求める、追加の管理策です。', 'must', '外に出ていないことを、言葉でなく道具で確かめます。'),
          { open: '中国を「国の中に閉じる」と置いたのは、架空のグループの前提です。中国の法令の本文は確かめていないため、閉じる義務があるとは言えません。' }
        ],
        alts: [{ opt: '承認を取って、中央の基盤を使う', why: '基盤が1つ減ります。承認の条件と、続けられる見通しを、現地の法務と確かめてから選びます。' }], risk: '数字だけでは、現地で起きていることが見えません。現地の担当と、年に2回、記録を一緒に見る場を作ります（回数は本教材の目安です）。' }
    },
    body: [
      { h: '段ごとの持ち物' },
      { table: { caption: '迷ったら、この表で置き場所を決める', cols: ['分野', '中央', '地域の拠点', '各社'], rows: [
        ['ID と認証', '台帳の規則、認証基盤の設定、特権の中継', '名簿、認証の拠点', '人事のデータ、社内の認証、アプリの権限'], ['判定と強制', 'ルールの置き場所、共通の入口の判定', '入口の拠点、属性の写し', 'アプリの手前の判定、アプリの中の許可'], ['端末・サーバ・クラウド', '管理の道具、クラウドの上限、メールと名前解決の基盤', '端末の記録、メールの検査', '端末、サーバ、工場、クラウドのアカウント'], ['監視と対応', '対応の自動化、検知の規則', '記録の保管と検知、長期の保管', '初動の対応、依頼の管理'], ['脅威と露出', '脅威の情報、外からの調査', '資産の台帳、走査の結果', '構成の台帳、更新、部品表'], ['データと復旧', '区分と持ち出しの規則、鍵の台帳', '持ち出しの検査、鍵の装置、消せない写し', '業務のデータ、写しを取る仕事']
      ] } },
      { go: [{ href: 'foundation.html#plane-split', text: '管理する道と業務の道を分ける考え方' }, { href: 'foundation.html#who-owns', text: '機能ごとの分担' }] }
    ]
  });

  ARCH.sheet({
    id: 'source-flow', page: 'foundation', chapter: 'group', no: 'A-27',
    title: '雇う・買う・起きるの瞬間に、台帳へ入れる', short: '台帳の元',
    lead: '台帳が古くなるのは、後から思い出して書くからです。{{hr|人の出入り}}、{{buy|買い物}}、{{event|出来事}}の3つを起点に、人の手を通さず登録します。',
    overview: {
      title: '元のデータの選び方', decide: 'それぞれの情報に「正しい元」を1つ決め、そこから台帳へ流します。後から見つけたものは、元へ戻して登録し直してもらいます。', why: ['同じ端末が、買い物の記録と端末の管理で違う持ち主になっていることがあります。どちらを信じるかを項目ごとに決めておくと、突き合わせが自動でできます。'],
      basis: [
        D('sp800-53', 'CM-8(2) Automated Maintenance', '部品の台帳を、自動の仕組みで新しく正確に保つよう求める、追加の管理策です。', 'must', 'どの出来事で登録するかは、本教材が決めました。'),
        D('sp800-207', '3章（PDF 18〜20ページ）', '判定の材料として、端末の状態、脅威の情報、記録、ID の管理などを挙げます。', 'info', '右端の「使う側」が動くために要るものの一覧として使いました。')
      ],
      risk: '元のデータが間違っていれば、間違いが全部に広がります。突き合わせで合わなかった件数を、毎週見ます。'
    },
    figure: { type: 'flow', nw: 172, nh: 74,
      lanes: [{ t: '生まれる所', ic: 'building_multiple' }, { t: '取りに行く', ic: 'plug_connected' }, { t: '置く（地域）', ic: 'database', tone: 'central' }, { t: '使う', ic: 'people_team' }],
      steps: [
        { lane: 0, t: '人が入る・移る・去る', s: '人事のデータ', ic: 'people', p: ['p-hr'], item: 'hr' }, { lane: 1, same: true, t: '同じ人かを見分ける', s: '番号を付ける', ic: 'person_search', p: ['iga'], item: 'hr' }, { lane: 2, same: true, t: 'ID の名簿に入れる', s: '項目は最小に', ic: 'person_board', p: ['p-idreg'], item: 'hr' }, { lane: 3, same: true, t: 'アカウントができる', s: '認証基盤、アプリ', ic: 'person_key', p: ['idp', 'p-role'], item: 'hr' },
        { lane: 0, t: '物を買う・作る', s: '調達、構築の申請', ic: 'cart', p: ['p-cmdb', 'p-iaccode'], item: 'buy' }, { lane: 1, same: true, t: '製造番号などで合わせる', s: '項目ごとに元を選ぶ', ic: 'merge', p: ['p-caasm'], item: 'key' }, { lane: 2, same: true, t: '資産の台帳に入れる', s: '持ち主と重要度', ic: 'table', p: ['asset'], item: 'key' }, { lane: 3, same: true, t: '直す順番が決まる', s: '判定の材料にもなる', ic: 'scales', p: ['p-prio', 'p-pip'], item: 'use' },
        { lane: 0, t: '出来事が起きる', s: '記録、外の注意喚起', ic: 'flash', p: ['s-end', 'p-advis'], item: 'event' }, { lane: 1, same: true, t: '形をそろえて伏せる', s: '名前を置き換える', ic: 'eye_off', p: ['relay'], item: 'mask' }, { lane: 2, same: true, t: '記録を保管する', s: '脅威の情報と突き合わせ', ic: 'document_lock', p: ['siem', 'tip'], item: 'event' }, { lane: 3, same: true, t: '監視の当番が見る', s: '中央へは警報だけ', ic: 'headset', p: ['r-soc'], item: 'event' }
      ],
      edges: [
        { from: 's0', to: 's1', kind: 'step' }, { from: 's1', to: 's2', kind: 'step' }, { from: 's2', to: 's3', kind: 'step' }, { from: 's4', to: 's5', kind: 'step' }, { from: 's5', to: 's6', kind: 'step' }, { from: 's6', to: 's7', kind: 'step' }, { from: 's8', to: 's9', kind: 'step' }, { from: 's9', to: 's10', kind: 'step' }, { from: 's10', to: 's11', kind: 'step' }
      ],
      note: '上から、人・物・出来事の順です。取り込みの方式と頻度は、下の表にまとめました。' },
    items: {
      hr: { n: 1, title: '人は、人事の登録から始める', sum: '申請書を起点にしない', decide: '人事の登録を受けて番号を付け、名簿に入れ、アカウントを作ります。', why: ['申請書を起点にすると、辞めた人の申請はだれも出しません。人事の登録は給与のために必ず行われるので、抜けにくい起点です。'],
        basis: [D('scim-core', '3.1節 externalId', '配る側が付けた識別子を、相手の側の記録に持たせられるとします。', 'may', '名前が変わっても、同じ人だと分かるようにするために使います。', { u: 'https://www.rfc-editor.org/rfc/rfc7643.html#section-3.1' })],
        alts: [{ opt: '上司の申請で作る', why: '人事に載らない委託先の人には、こちらを使います。終わりの日を必ず入れます。' }], risk: '出向や兼務では、1人に2つの登録ができます。見分けられなかった分は、人が見て決めます。' },
      buy: { n: 2, title: '物は、買ったときと作ったときに入れる', sum: '後から探すより早い', decide: '端末は製造番号を調達から受け取り、初めて起動した日に管理へ登録します。サーバは申請の番号がないと作れないようにします。', why: ['動き始めてから探すと、持ち主が分かりません。作る道具の入口で番号を求めれば、書き忘れようがありません。'],
        basis: [D('sp800-53', 'PM-5 System Inventory', '組織のシステムの一覧を作り、決めた頻度で更新するよう求めます。', 'must', '更新を、調達と構築の出来事に結びつけました。')],
        alts: [{ opt: '年に1回、棚卸しで数える', why: '元のデータがない古い機器には、最初の1回として行います。続けると、残りの364日が古い台帳になります。' }], risk: '部門の経費で買った物は通りません。外からの調査と、網への接続の記録で補います。' },
      key: { n: 3, title: '合わせる鍵と、信じる元を決める', sum: '項目ごとに1つ', decide: '持ち主は構成の台帳、OS の版は端末の管理、というように、項目ごとに信じる元を1つ決めます。', why: ['「この台帳が正しい」と丸ごと決めると、その台帳が知らない項目まで古いまま信じることになります。'],
        basis: [D('sp800-53', 'CM-8 System Component Inventory', '重複のない台帳を作り、責任の追跡に要る情報を含めるよう求めます。', 'must', '重複をなくすために、合わせる鍵を先に決めます。')], risk: '仮想のサーバは、写しを作ると番号も写ります。クラウドの資源の番号を、先に使います。' },
      use: { n: 4, title: '台帳は、使われて正しくなる', sum: '直す順番と、許可の判定', decide: '台帳の重要度と持ち主を、直す順番と、使わせるかの判定に使います。', why: ['だれも使わない台帳は、間違っていても気づかれません。判定に使うと、間違いはその日のうちに苦情で返ってきます。'],
        basis: [D('sp800-53', 'RA-3 Risk Assessment', '脅威と弱点を見つけ、起こりやすさと影響を見きわめるよう求めます。', 'must', '影響の大きさを、台帳の重要度から取ります。')], risk: '台帳の誤りで、業務が止まることがあります。最初の1か月は、止めずに知らせるだけにします（期間は本教材の目安です）。' },
      event: { n: 5, title: '出来事は、内の記録と外の情報を並べる', sum: '合わさって意味が出る', decide: '社内の記録と、公的な注意喚起・弱点の情報を同じ保管に入れ、突き合わせます。', why: ['社内の記録だけでは、見慣れない通信が悪いものか分かりません。外の情報だけでは、自社に関係があるか分かりません。'],
        basis: [D('sp800-53', 'SI-5 Security Alerts, Advisories, and Directives', '外の組織からの注意喚起を続けて受け取り、必要な相手に伝えるよう求めます。', 'must', '受け取るだけで終わらないよう、記録の保管につなぎました。'), D('kev', '一覧の説明', '悪用が確かめられた弱点の一覧で、直す順番を決める材料に使うよう勧めます。', 'should', '米国の連邦機関には別の指令があります。ほかの組織には任意です。')], risk: '外の情報は、量が多いほど誤りも増えます。どの情報から当たりが出たかを、半年ごとに数えます。' },
      mask: { n: 6, title: '個人の情報は、送る前に伏せる', sum: '拠点の外へは、置き換えた番号', decide: '中継で名前やメールアドレスを番号に置き換え、元に戻す表は地域の拠点だけに置きます。', why: ['受け取った後で伏せる形だと、受け取った時点で移転が起きています。送る側で伏せれば、その議論がいりません。'],
        basis: [D('sp800-53', 'SI-19 De-identification', '決めた個人の情報の項目を取り除き、その効き目を確かめるよう求めます。', 'must', '番号への置き換えは、元に戻せるため、取り除くこととは違います。法令での扱いは、国ごとに確かめます。')],
        alts: [{ opt: '拠点の外へ、何も出さない', why: 'いちばん安全です。中央の当番が、同じ人の動きかどうかを見分けられなくなります。' }], risk: '番号でも、時刻と場所を合わせると人が分かることがあります。中央で見られる人を絞ります。' }
    },
    body: [
      { h: '登録のきっかけは6つ' },
      { table: { caption: '上ほど抜けにくく、下ほど後追いになる', cols: ['きっかけ', '例', '正しい元'], rows: [
        ['業務の出来事から自動で', '入社・異動・退職で、ID とアカウントができる', '人事のデータ'], ['買ったとき', '製造番号が端末の管理に届き、初めて使う人が認証すると載る', '調達の記録と、端末の管理'], ['作ったとき', '申請で台帳の番号を作ってから、サーバを組み立てる。鍵には用途と持ち主の札を付ける', '構成の台帳と、構成のコード'], ['決まった間隔で取る', 'クラウドの構成、SaaS、鍵の一覧、公開の弱点の情報', '各システムと、公開のデータ'], ['申請と承認', '外部の人、上限の例外、業務の役割、アプリの一覧', 'ID の台帳と、例外の台帳'], ['後から見つける', '管理していない機器、置き場所の分からないデータ', '見つけた結果を会社へ返し、上の5つで登録し直す']
      ] } },
      { h: '元のデータの取り方' },
      { table: { caption: '本教材の設計。頻度は目安', cols: ['どこから、どこへ', '渡すもの', '方式と頻度', '地域の拠点の外へ出るか'], rows: [
        ['調達 → 資産の台帳', '製造番号、資産の番号、持ち主の会社', 'API かファイル。毎日', '項目を絞って出す'], ['端末の管理と検知 → 資産の台帳', '登録の有無、OS、基準に合うか、ソフトの一覧', 'API。1時間ごと', '利用者の名前を除く'], ['クラウドのアカウント → 資産の台帳', '資源、札、設定', '読み取りの役割と、変更の知らせ。続けて', '構成の情報だけ'], ['アプリと社内の認証 → ID の台帳', 'いま実際にあるアカウントと権限', 'SCIM の読み出し、API。毎日', '出さない'], ['認証基盤 → 人事', '割り当てたメールアドレスとログインの名前', 'API。作るたび', '各社の中へ戻す'], ['属性の写し → 各社の判定', '人・端末・資源・危険度の属性', 'トークンの項目と CAEP。ログインと変化のたび', '出さない'], ['外の情報源 → 脅威の情報', '怪しい宛先、攻撃の手口、注意喚起', 'TAXII、API。毎日と緊急時', '共有の約束の範囲'], ['公開の弱点の情報 → 資産の台帳', '弱点、悪用の有無、悪用の見込み', '公開の API。毎日', '公開の情報'], ['開発の工程 → 部品の台帳', '自社のソフトの部品の一覧', '標準の形のファイル。出すたび', '出さない']
      ] } }
    ]
  });

  ARCH.sheet({
    id: 'access-chain', page: 'foundation', chapter: 'group', no: 'A-28',
    title: '人事の1件が、アプリの扉まで届く道', short: 'アクセスの道',
    lead: '異動した人が新しいアプリを開けるまでに、データは5つの部品を通ります。{{push|権限を配る道}}と、{{proof|その場で確かめる道}}の2本に分けて読むと、止まった場所を探しやすくなります。',
    overview: {
      title: '2本の道の考え方', decide: 'あらかじめ配る道（人事→台帳→アプリ）と、開くたびに確かめる道（認証→判定）を分け、どちらが切れても、残りで閉じられるようにします。', why: ['配る道だけだと、退職の当日に権限が残ります。確かめる道だけだと、アプリの中の細かい権限が付きません。2本の役目が違うことを、図の上で見えるようにしました。'],
      basis: [
        D('sp800-207', '3章（PDF 18〜19ページ）', '許すかを決める部品と、接続を開いて終わらせる強制の部品を分けて示します。', 'info', '右の列の「判定」が、この2つに当たります。'),
        D('sp800-53', 'AC-2(1) Automated System Account Management', 'アカウントの管理を、自動の仕組みで支えるよう求める、追加の管理策です。', 'must', '左から配る道を、手作業にしない根拠です。')
      ],
      risk: '標準の方式でつながらないアプリは、必ず残ります。一覧にして、依頼の道具と人の作業で補い、減った数を毎年数えます。'
    },
    figure: { type: 'diagram', w: 860, h: H(3),
      zones: [{ id: 'z1', ...Z4(0, 0, 1), t: '各社の社内', ic: 'building_multiple' }, { id: 'z2', ...Z4(1, 0, 2), t: '中央の管理', ic: 'briefcase', tone: 'central' }, { id: 'z3', ...Z4(2, 1, 1), t: '地域の拠点', ic: 'database', tone: 'central' }, { id: 'z4', ...Z4(3, 0, 1), t: '各社のアプリ', ic: 'apps' }],
      nodes: [
        { id: 'hr', ...N4(0, 0), t: '人事・会計', ic: 'people', p: 'p-hr', item: 'start' }, { id: 'ad', ...N4(0, 1), t: '社内の認証', ic: 'person_key', p: 'p-ad', item: 'push' },
        { id: 'iga', ...N4(1, 0), t: 'ID の台帳', ic: 'person_board', p: 'iga', item: 'start' }, { id: 'uem', ...N4(1, 1), t: '端末の管理', ic: 'laptop_shield', p: 'p-uem', item: 'state' }, { id: 'pol', ...N4(1, 2), x: 245, w: 134, t: 'ルールの置き場所', ic: 'document_text', p: 'policy', item: 'rule' },
        { id: 'idp', ...N4(2, 1), t: '認証基盤', s: '認証の拠点', ic: 'person_key', p: 'idp', item: 'proof' },
        { id: 'app', ...N4(3, 0), t: 'アプリの権限', ic: 'key_multiple', p: ['p-role'], item: 'push' }, { id: 'pdp', ...N4(3, 1), t: '判定と強制', s: 'アプリの手前', ic: 'scales', p: ['p-pdp'], item: 'rule' }
      ],
      edges: [
        { from: 'hr', to: 'iga', kind: 'auth', lab: 'HTTPS', if: 'hr' }, { from: 'iga', to: 'app', kind: 'auth', lab: 'SCIM', if: 'role' }, { from: 'iga', to: 'ad', kind: 'auth', if: 'ldap', fs: 'l', ts: 'r', fp: .85, tp: .4 }, { from: 'iga', to: 'idp', kind: 'auth', if: 'acct', fs: 'r', ts: 'l', fp: .85, tp: .3 },
        { from: 'uem', to: 'idp', kind: 'mgmt', lab: 'CAEP', if: 'post', fp: .7, tp: .7, lt: .5 }, { from: 'idp', to: 'pdp', kind: 'data', lab: 'OIDC', if: 'proof' }, { from: 'pol', to: 'pdp', kind: 'mgmt', lab: 'HTTPS', if: 'rule', fs: 'r', ts: 'b' }
      ],
      ifs: {
        hr: I('HTTPS', 'id', '入社・異動・退職の出来事と、最小の項目', '会社ごとの証明書。項目を絞る', '起きるたび。できない会社は毎日', 'ファイルでの受け渡しは、API を作れない会社の間だけ使います。'),
        acct: I('SCIM', 'id', 'アカウントと所属、使えるかどうか', 'TLS と、配る側だけの許可', '変わるたび', '作ることと止めることを、同じ方式で行えます。'),
        role: I('SCIM', 'id', 'アプリの役割の付け外し', 'TLS と、アプリごとの許可', '変わるたび', 'つながらないアプリは、依頼の道具で人に頼みます。'),
        ldap: I('LDAP', 'id', '社内の認証のアカウントの作成と停止', 'TLS。各社に置いたコネクタから書く', '変わるたび', '中央から社内へ、直接の道を開けずに済みます。'),
        post: I('CAEP', 'id', '端末が基準に合うか、危険の度合い', '署名した知らせ。状態と識別子だけ', '変わるたび', 'ログインの後に端末の状態が悪くなっても、知らせが届きます。', '管理の道具が対応していなければ、API で読みに行きます'),
        proof: I('OIDC', 'id', 'だれか、どの強さで認証したか', '署名と短い期限', '開くたび', '古いアプリには SAML を使います。渡す中身は同じです。'),
        rule: I('HTTPS', 'ctl', '共通のルールと、各社のルール', '版と署名を確かめる', '登録のたび', 'ルールには個人の情報が入らないので、国をまたいで配れます。')
      },
      legend: { auth: 'あらかじめ配る', data: 'その場で示す', mgmt: '状態とルールを配る' }, note: '特権の中継への連携と、記録を送る線は、下の表に回しました。' },
    items: {
      start: { n: 1, title: '起点は1つ、項目は最小', sum: '人事と台帳の間', decide: '所属・雇用の状態・日付など、アカウントに要る項目だけを受け取ります。', why: ['人事の側に「全部ください」と頼むと、話が止まります。使う項目の一覧を先に見せたほうが、早くつながります。'],
        basis: [D('sp800-53', 'PS-4 Personnel Termination', '雇用が終わるとき、決めた時間のうちにシステムの利用を止めるよう求めます。', 'must', '時間を測れるように、起点を人事の登録にそろえました。')], risk: '人事の登録が翌日になる会社があります。当日に止める手順は、電話で動く形も残します。' },
      push: { n: 2, title: '配る道は、作る操作より止める操作で試す', sum: 'アプリと、社内の認証', decide: 'つないだ日に、作る・変える・止めるの3つを試し、止める操作が効くまで本番にしません。', why: ['作る操作が動かなければ、利用者がすぐ知らせてくれます。止める操作が動かなくても、だれも困らないので気づきません。'],
        basis: [D('sp800-53', 'AC-2(3) Disable Accounts', '期限が切れた、持ち主がいないなどのアカウントを、決めた時間のうちに無効にするよう求める、追加の管理策です。', 'must', '時間のうちに止まったかを、配った後の読み戻しで確かめます。')],
        alts: [{ opt: '初めて開いたときに、アカウントを作る', why: '準備が要らず、広げやすい形です。止める知らせが届かないため、認証で閉じられるアプリに限ります。' }], risk: 'アプリが受け取っても、開いている画面は残ることがあります。取り消しの知らせと組にします。' },
      state: { n: 3, title: '端末の状態は、変わった瞬間に知らせる', sum: 'ログインの時だけで終わらない', decide: '基準から外れた端末の知らせを認証基盤が受け、開いている接続も見直します。', why: ['朝に合格した端末が、昼に感染することがあります。ログインの時だけの確認では、夕方まで気づけません。'],
        basis: [D('caep', '3.5節 Device Compliance Change', '端末が基準に合うかの変化を、ほかのサービスへ知らせる出来事を定めます。', 'info', '本教材では、この知らせを受けて再認証を求めます。', { sec: 'section-3.5' })],
        alts: [{ opt: '数分ごとに、状態を読みに行く', why: '知らせに対応していない製品では、これを使います。間の数分は、古い状態で判定します。' }], risk: '一時の不具合でも、多くの端末が外れることがあります。一度に外れた数が多いときは、止めずに人が見ます。' },
      proof: { n: 4, title: '認証は、地域の拠点で終わらせる', sum: 'アプリへは結果だけ', decide: '本人の確認は近くの拠点で行い、アプリには「だれか」と「認証の強さ」を渡します。', why: ['認証の強さまで渡すと、アプリの側で「この操作には、もう一段」と求められます。'],
        basis: [D('oidc', '2節 ID Token', '認証の結果を、署名したトークンで渡す形を定めます。認証の強さを示す項目もあります。', 'info', '強さを示す値の決め方は、使う側に任されています。グループで1つに決めます。', { sec: 'IDToken' })], risk: '拠点が止まると、その地域の全部が止まります。別の拠点での認証と、緊急用のアカウントを用意します。' },
      rule: { n: 5, title: '共通のルールに、各社が足す', sum: '外すことはできない', decide: '中央のルールを先に当て、各社のルールは厳しくする方向だけに効かせます。', why: ['各社がゆるめられる形にすると、共通のルールを書く意味がなくなります。ゆるめたい事情は、例外の申請で受けます。'],
        basis: [D('sp800-162', '2.4.3節（PDF 24〜25ページ）', '現地の組織が、中央で管理するルールの置き場所を使い、別の判定の部品を動かす場合を示します。', 'info', '「厳しくする方向だけ」という決まりは、本教材の設計です。')],
        alts: [{ opt: '各社が、ルールを自由に書く', why: '資本の関係が薄い会社では現実的です。その場合は、[入口のほうを絞ります](foundation.html#connect-grid)。' }], risk: 'ルールがぶつかると、理由の分からない拒否が出ます。どのルールで断ったかを、記録に残します。' }
    },
    body: [
      { h: '図に描かなかったつなぎ方' },
      { table: { caption: 'アクセスの道の残り', cols: ['どこから、どこへ', '渡すもの', '方式と頻度', '地域の拠点の外へ出るか'], rows: [
        ['ID の台帳 → 特権の中継', '特権の ID と、承認の結果', 'API。申請のたび', '出さない'], ['端末・サーバ・現場 → 記録の保管', '端末・認証・通信・クラウドの記録', 'syslog、API、端末のソフト。常時', '出さない'], ['端末の状態 → 共通の入口の判定', '基準に合うか、危険の度合い', 'CAEP か API。変わるたび', '状態と識別子だけ']
      ] } },
      { p: '「開けない」という問い合わせを受けたら、右から左へ確かめます。判定の記録、認証の結果、アプリの権限、台帳、人事の順です。左から探すと、関係のない正常な部品を先に見ることになります。' },
      { go: [{ href: 'foundation.html#pair-id', text: '社内とクラウドで、配り方がどう違うか' }, { href: 'functions.html#ch-identity', text: 'ID の機能の図面' }] }
    ]
  });

  ARCH.sheet({
    id: 'detect-chain', page: 'foundation', chapter: 'group', no: 'A-29',
    title: '見つけた後の、指示の戻り道まで描く', short: '検知から是正',
    lead: '検知の図は、警報が出たところで終わりがちです。ここでは{{act|止める指示}}、{{fix|直す依頼}}、{{back|守る仕組み}}が、だれの所へ戻るかまで描きます。',
    overview: {
      title: '往復で見る理由', decide: '上がる線（記録と結果）と、戻る線（指示と依頼）を同じ図に描き、戻り先のない検知をなくします。', why: ['戻り先を書いてみると、「だれが止めるのか」が決まっていない警報が見つかります。検知のルールを増やすより先に、そちらを決めるほうが効きます。'],
      basis: [
        D('sp800-61', '2.1節（PDF 13ページ）', '事案への対応を、統治・識別・防御・検知・対応・復旧の6つの機能の中に位置づけます。', 'info', '3つの図を、検知と対応、識別、防御と復旧に割り当てました。'),
        D('sp800-53', 'AU-6(3) Correlate Audit Record Repositories', '離れた置き場所の記録を突き合わせて、組織の全体の状況をつかむよう求める、追加の管理策です。', 'must', '中央の列が、突き合わせの結果を受け取ります。')
      ],
      risk: '図の線は、つないだ時に動いていただけかもしれません。半年に1回、試しの警報を流して、最後の人まで届くかを確かめます（間隔は本教材の目安です）。'
    },
    figure: { type: 'views', views: [
      { t: '検知と対応', figure: { w: 860, h: H(3),
        zones: [{ id: 'z1', ...Z4(0, 0, 2), t: '各社', ic: 'building_multiple' }, { id: 'z2', ...Z4(1, 0, 1), t: '地域の拠点', ic: 'database' }, { id: 'z3', ...Z4(2, 0, 1), t: '中央の監視', ic: 'headset', tone: 'central' }, { id: 'z4', ...Z4(3, 0, 1), t: '中央の管理', ic: 'briefcase', tone: 'central' }],
        nodes: [
          { id: 'end', ...N4(0, 0), t: '端末とサーバ', ic: 'server', p: ['s-end'], item: 'up' }, { id: 'gate', ...N4(0, 1), t: '入口と特権の中継', ic: 'person_wrench', p: ['sase', 'pam', 'p-mailgw', 'p-dns'], item: 'up' }, { id: 'its', ...N4(0, 2), t: '依頼の管理', s: '各社の初動の担当', ic: 'clipboard_task', p: 'p-itsm', item: 'ask' },
          { id: 'worm', ...N4(1, 0), t: '書き換えられない保管', ic: 'document_lock', p: 'p-worm', item: 'keep' }, { id: 'siem', ...N4(1, 1), t: '記録の保管と検知', ic: 'data_histogram', p: 'siem', item: 'up' },
          { id: 'tip', ...N4(2, 0), t: '脅威の情報', ic: 'search_info', p: 'tip', item: 'intel' }, { id: 'soar', ...N4(2, 1), t: '対応の自動化', ic: 'flash', p: 'soar', item: 'act' },
          { id: 'idp', ...N4(3, 0), t: '認証基盤', ic: 'person_key', p: 'idp', item: 'act' }, { id: 'edr', ...N4(3, 1), t: '端末の検知', s: '隔離を実行する', ic: 'laptop_shield', p: 'p-edr', item: 'act' }
        ],
        edges: [
          { from: 'end', to: 'siem', kind: 'mgmt', if: 'log', fs: 'r', ts: 'l', tp: .3 }, { from: 'gate', to: 'siem', kind: 'mgmt', lab: 'syslog', if: 'log', fp: .6, tp: .6 }, { from: 'siem', to: 'worm', kind: 'mgmt', if: 'keep' }, { from: 'siem', to: 'soar', kind: 'mgmt', lab: 'HTTPS', if: 'alert', fp: .6, tp: .6 },
          { from: 'tip', to: 'siem', kind: 'auth', if: 'ioc', fs: 'l', ts: 'r', tp: .25 }, { from: 'soar', to: 'tip', kind: 'auth', if: 'own' }, { from: 'soar', to: 'idp', kind: 'data', if: 'rev', fs: 'r', ts: 'l', fp: .25 }, { from: 'soar', to: 'edr', kind: 'data', lab: 'HTTPS', if: 'iso', fp: .6, tp: .6 }, { from: 'soar', to: 'its', kind: 'data', lab: 'HTTPS', if: 'ask', fs: 'b', ts: 'r' }
        ],
        ifs: {
          log: I('syslog', 'log', '端末・認証・通信・メール・名前解決・特権の操作の記録', 'TLS。書き込みだけ。操作の記録は、運用者が書き換えられない', '常時', 'クラウドや SaaS の記録は、API で取りに行きます。'),
          keep: I('HTTPS', 'log', '検索の期間を過ぎた記録', '書き換えと消去を拒む設定', '毎日', '高い検索用の場所に、何年も置かないためです。'),
          alert: I('HTTPS', 'log', '警報と、置き換えた識別子', '中央の役割だけが受け取る', '検知のたび', '結果だけを、中央へ渡します。'),
          ioc: I('TAXII', 'info', '怪しい宛先やファイルの特徴、止める相手の一覧', '配る元の証明書と、許可した集まり', '毎日と緊急時', '検知のルールは、版を付けて別に配ります。'),
          own: I('HTTPS', 'info', '自社の事案で見つけた特徴', '監視の役割だけ', '事案のたび', '1社で見つけたものを、次の日に全社で探せます。'),
          rev: I('CAEP', 'ctl', '接続の取り消しと、認証のやり直しの求め', '署名した知らせ。識別子だけ', '事案のたび', '対応していない製品には、API で頼みます。'),
          iso: I('HTTPS', 'ctl', '端末の隔離と解除', '承認した手順からだけ実行できる役割', '事案のたび', '元に戻せる操作だけを、中央がすぐに行います。'),
          ask: I('HTTPS', 'info', '対応の依頼と期限', '依頼の作成だけの権限。識別子だけ', '事案のたび', '電話だけだと、何を頼んだかが残りません。')
        },
        legend: { mgmt: '記録と警報が上がる', data: '指示と依頼が戻る', auth: '脅威の情報' }, note: '短い線には、方式の名前を省いたものがあります。「つなぎ方の定義」で確かめられます。' } },
      { t: '露出と是正', figure: { w: 860, h: H(3),
        zones: [{ id: 'z1', ...Z3(0, 0, 2), t: '各社', ic: 'building_multiple' }, { id: 'z2', ...Z3(1, 0, 1), t: '地域の拠点', ic: 'database' }, { id: 'z4', ...Z3(1, 2), t: '各社の担当', ic: 'people' }, { id: 'z3', ...Z3(2, 0, 2), t: '中央', ic: 'briefcase', tone: 'central' }],
        nodes: [
          { id: 'cmdb', ...N3(0, 0), t: '構成の台帳', s: '持ち主と重要度', ic: 'clipboard_checkmark', p: 'p-cmdb', item: 'led' }, { id: 'acct', ...N3(0, 1), t: '各社のアカウント', s: '構成と、上限からのずれ', ic: 'cloud', p: 'p-acct', item: 'led' }, { id: 'ot', ...N3(0, 2), t: '現場の資産の発見', s: '聞くだけ', ic: 'developer_board', p: 'p-otasset', item: 'led' },
          { id: 'sbom', ...N3(1, 0), t: '部品の台帳', ic: 'box_checkmark', p: 'p-sbomreg', item: 'led' }, { id: 'as', ...N3(1, 1), t: '資産の台帳', s: '弱点と結びつける', ic: 'table', p: 'p-caasm', item: 'led' }, { id: 'its', ...N3(1, 2), t: '依頼の管理', ic: 'clipboard_task', p: 'p-itsm', item: 'fix' },
          { id: 'dns', ...N3(2, 0), t: '持っている名前の一覧', s: '名前解決の基盤', ic: 'globe', p: ['p-dns'], item: 'seed' }, { id: 'asm', ...N3(2, 1), t: '外から見える資産の調査', s: '内側の走査の結果も', ic: 'search_info', p: 'p-asm', item: 'seed' }, { id: 'tip', ...N3(2, 2), t: '脅威の情報', s: '狙われている製品', ic: 'search_info', p: 'tip', item: 'prio' }
        ],
        edges: [
          { from: 'cmdb', to: 'as', kind: 'data', lab: 'HTTPS', if: 'own', fs: 'r', ts: 'l', tp: .2 }, { from: 'acct', to: 'as', kind: 'data', lab: 'HTTPS', if: 'conf', lt: .25 }, { from: 'ot', to: 'as', kind: 'oneway', lab: 'HTTPS', if: 'ot', fs: 'r', ts: 'l', tp: .8 }, { from: 'sbom', to: 'as', kind: 'data', if: 'part' },
          { from: 'dns', to: 'asm', kind: 'auth', if: 'seed' }, { from: 'asm', to: 'as', kind: 'data', lab: 'HTTPS', if: 'find' }, { from: 'tip', to: 'as', kind: 'auth', lab: 'HTTPS', if: 'aim', fs: 'l', ts: 'r', tp: .8 }, { from: 'as', to: 'its', kind: 'mgmt', if: 'fix' }
        ],
        ifs: {
          own: I('HTTPS', 'info', '識別子、持ち主、重要度、公開の有無', '読み取りだけの権限', '毎日', '弱点が見つかった日に、頼む相手が分かるようにします。'),
          conf: I('HTTPS', 'info', '資源の構成と、上限からのずれ', '組織の単位の、読み取りの役割', '続けて', 'アカウントの中に、部品を入れずに見られます。'),
          ot: I('HTTPS', 'info', '機種・版・台数。通信を聞いて見つけたもの', '工場の中で作った結果だけを、外向きに送る', '続けて', '動いている制御機器に、こちらから話しかけないためです。', '工場の側からの一方向'),
          part: I('HTTPS', 'info', '自社のソフトに入っている部品', '開発の工程の役割だけが登録できる', '出すたび', '部品に弱点が出た日に、入っているソフトを探せます。'),
          seed: I('HTTPS', 'info', '持っている名前と、その範囲', '読み取りだけ', '毎日', '調べ始める種です。知らない名前は、ここからは見つかりません。'),
          find: I('HTTPS', 'info', '外から見つけた資産と、内側の走査で見つけた弱点', '結果の書き込みだけ', '続けて', '台帳にないものほど、弱いまま置かれています。'),
          aim: I('HTTPS', 'info', '狙われている製品と、悪用の様子', '結果の書き込みだけ', '毎日と緊急時', '直す順番を、深刻度の点数だけで決めないためです。'),
          fix: I('HTTPS', 'info', '直す依頼と期限。資産の識別子だけ', '依頼の作成だけの権限', '見つけるたび', '直ったかは、次の走査で確かめて閉じます。')
        },
        legend: { data: '台帳に入れる', auth: '調べる材料', mgmt: '直す依頼', oneway: '現場からの一方向' }, note: '買い物の記録や端末の管理からの取り込みは、台帳の元の図面にまとめました。' } },
      { t: '守りと復旧', figure: { w: 860, h: H(3),
        zones: [{ id: 'z1', ...Z3(0, 0, 2), t: '各社', ic: 'building_multiple' }, { id: 'z2', ...Z3(1, 0, 2), t: '地域の拠点', ic: 'database' }, { id: 'z3', ...Z3(2, 0, 2), t: '中央', ic: 'briefcase', tone: 'central' }],
        nodes: [
          { id: 'cmdb', ...N3(0, 0), t: '構成の台帳', s: '復旧の目標', ic: 'clipboard_checkmark', p: 'p-cmdb', item: 'bak' }, { id: 'bak', ...N3(0, 1), t: 'バックアップ', ic: 'arrow_undo', p: 'p-backup', item: 'bak' }, { id: 'db', ...N3(0, 2), t: '業務の DB', ic: 'database', p: 'p-bizdb', item: 'dlp' },
          { id: 'hsm', ...N3(1, 0), t: '鍵の装置', ic: 'vault', p: 'p-hsm', item: 'key' }, { id: 'imm', ...N3(1, 1), t: '消せない写し', ic: 'vault', p: 'p-immut', item: 'bak' }, { id: 'dlp', ...N3(1, 2), t: '持ち出しの検査', s: '置き場所も探す', ic: 'document_search', p: 'p-dlp', item: 'dlp' },
          { id: 'kms', ...N3(2, 0), t: '鍵の管理', s: '鍵の一覧と期限', ic: 'key', p: 'p-kms', item: 'key' }, { id: 'soc', ...N3(2, 1), t: '監視の当番', ic: 'headset', p: 'p-watch', item: 'dlp' }, { id: 'lab', ...N3(2, 2), t: '区分と持ち出しの規則', ic: 'tag', p: ['p-std'], item: 'back' }
        ],
        edges: [
          { from: 'cmdb', to: 'bak', kind: 'mgmt', if: 'goal' }, { from: 'bak', to: 'imm', kind: 'data', lab: 'HTTPS', if: 'copy', lt: .25 }, { from: 'db', to: 'hsm', kind: 'auth', if: 'use', fs: 'r', ts: 'l', fp: .2 }, { from: 'dlp', to: 'db', kind: 'mgmt', lab: 'SQL', if: 'scan', fp: .65, tp: .65 },
          { from: 'kms', to: 'hsm', kind: 'auth', lab: 'HTTPS', if: 'meta' }, { from: 'lab', to: 'dlp', kind: 'mgmt', lab: 'HTTPS', if: 'rule', fp: .65, tp: .65 }, { from: 'dlp', to: 'soc', kind: 'data', lab: 'HTTPS', if: 'warn', fs: 'r', ts: 'l', fp: .25 }
        ],
        ifs: {
          goal: I('HTTPS', 'ctl', '写しを取る対象と、戻すまでの目標', '読み取りだけ', '変えるたび', '新しいシステムが、写しの対象から漏れるのを防ぎます。'),
          copy: L.copy,
          use: I('HTTPS', 'ctl', '暗号にする・戻すための、鍵の利用の求め', 'アプリの役割。使う許可は各社が決める', '使うたび', '鍵そのものは装置の外へ出ません。'),
          scan: I('SQL', 'info', '区分ごとの、データの置き場所', '読み取りだけの権限を、時間を決めて使う', '毎週', '中央へは、区分ごとの件数だけを送ります。'),
          meta: I('HTTPS', 'ctl', '鍵の番号・用途・持ち主・入れ替えの期限', '読み取りだけ。鍵の値は見えない', '毎日', '期限の切れそうな鍵と、持ち主のいない鍵を見つけます。'),
          rule: I('HTTPS', 'ctl', '区分の付け方と、持ち出しの規則', '承認した変更だけ', '変えるたび', '規則だけなので、国をまたいで配れます。'),
          warn: I('HTTPS', 'log', '規則に反した持ち出しの警報', '結果だけ。中身は拠点に残す', '検知のたび', '記録の保管と検知を通して、当番に届きます。')
        },
        legend: { mgmt: '規則と点検', data: '写しと警報', auth: '鍵' }, note: '警報は、実際には地域の「記録の保管と検知」を通ります。線を短く描きました。' } }
    ] },
    items: {
      up: { n: 1, title: '記録は、出す側が消せない所へ集める', sum: '入口・メール・特権も同じ形', decide: '端末、入口、メール、特権の記録を、同じ保管に同じ形で入れます。', why: ['1件の侵入は、メール、認証、端末の3つに少しずつ跡を残します。別々に見ると、どれも「少し変」で終わります。'],
        basis: [D('sp800-53', 'AU-9(2) Store on Separate Physical Systems or Components', '記録を、監査の対象と別のシステムに、決めた頻度で保管するよう求める、追加の管理策です。', 'must', '別の置き場所を、地域の拠点にしました。')], risk: '記録が止まったことは、警報では分かりません。届いていない機器の数を、毎日数えます。' },
      keep: { n: 2, title: '長く残す記録は、別の安い場所へ', sum: '検索と保管を分ける', decide: 'すぐ調べる期間を過ぎた記録を、書き換えられない保管へ移します。', why: ['長い期間を全部検索できるようにすると、費用で期間のほうが削られます。分ければ、両方を守れます。'],
        basis: [D('sp800-53', 'AU-11 Audit Record Retention', '決めた期間、記録を残すよう求めます。', 'must', '期間の長さは決まっていません。法令と、調査に要る長さで決めます。')],
        alts: [{ opt: '全部を、検索できる場所に残す', why: '調べるのは速くなります。量の少ない会社や、期間が短くてよい記録なら、こちらで足ります。' }], risk: '移した記録は、戻すのに時間がかかります。年に1回、戻して検索できるかを試します（回数は本教材の目安です）。' },
      intel: { n: 3, title: '自社で見つけた特徴も、情報に戻す', sum: '1社の事案を、全社の検知に', decide: '事案で得た特徴を脅威の情報に入れ、翌日には全部の拠点の検知へ配ります。', why: ['外から買う情報より、自分のグループで見つかった特徴のほうが、当たる確率は高いはずです。'],
        basis: [D('sp800-53', 'PM-16 Threat Awareness Program', '脅威の情報を共有する仕組みを含む、脅威に気づくための活動を求めます。', 'must', 'グループの中での共有を、最初の一歩に置きました。')],
        alts: [{ opt: '外から買う情報だけを使う', why: '始めの年はこれでよいでしょう。自社の事案を記録する習慣ができたら、戻す道を足します。' }], risk: '誤った特徴を配ると、全社で業務の通信を止めます。最初は止めずに知らせるだけで配ります。' },
      act: { n: 4, title: '中央がすぐ行うのは、戻せる操作だけ', sum: '接続の取り消しと、端末の隔離', decide: '接続の取り消しと端末の隔離は中央が行い、サーバや工場を止める判断は各社に残します。', why: ['夜中に各社の承認を待つと、朝には広がっています。戻せる操作に限れば、間違えても失うのは数十分です。'],
        basis: [D('sp800-53', 'IR-4(1) Automated Incident Handling Processes', '事案への対応を、自動の仕組みで支えるよう求める、追加の管理策です。', 'must', 'どこまでを自動にするかは、[直接行う操作の図面](foundation.html#direct-action)で決めました。'), D('caep', '3.1節 Session Revoked', 'セッションが取り消されたことを、ほかのサービスへ知らせる出来事を定めます。', 'info', '認証基盤から、つながるアプリへ広げる方式です。', { sec: 'section-3.1' })],
        alts: [{ opt: '全部を、各社に依頼する', why: '監督の関係が弱い会社では、これしかできません。連絡がつくまでの時間を、契約で決めます。' }], risk: '役員や工場の端末を隔離すると、影響が大きくなります。隔離しない端末の一覧を、先に作ります。' },
      ask: { n: 5, title: '依頼は、相手がふだん見る道具に入れる', sum: '期限と、戻す先を書く', decide: '対応の依頼を各社の依頼の道具に自動で作り、期限と報告先を付けます。', why: ['中央の画面を見に来てもらう形は、最初の月しか続きません。'],
        basis: [D('sp800-53', 'IR-6 Incident Reporting', '疑わしい事案を、決めた時間のうちに報告するよう求め、報告先の相手を決めさせます。', 'must', '中央から各社への依頼にも、同じ考えで期限を付けました。')],
        alts: [{ opt: '中央の画面を、各社に見に来てもらう', why: '道具をつなぐ作業は要りません。専任の担当がいる会社に限って使えます。' }], risk: '依頼がたまると、全部が後回しになります。重いものは、電話もかけます。' },
      led: { n: 6, title: '台帳に、4つの方向から入れる', sum: '持ち主・構成・現場・部品', decide: '構成の台帳、クラウド、現場、部品の台帳から取り込み、1つの資産に結びます。', why: ['1つの方向だけで全部を見つけられる道具はありません。重なりを確かめると、どこにも載っていない資産が残ります。'],
        basis: [D('sp800-53', 'CM-8(3) Automated Unauthorized Component Detection', '許可していない部品を、自動の仕組みで見つけ、決めた対応をとるよう求める、追加の管理策です。', 'must', '「どこにも載っていない」を、許可していないものとして扱います。')], risk: '現場の発見は、話していない機器を見つけられません。止まる日の見回りで補います。' },
      seed: { n: 7, title: '調べる種は、持っている名前から', sum: '知らない名前も探す', decide: '名前解決の基盤から持っている名前を渡し、そこから外に見える資産をたどります。', why: ['会社の一覧から始めると、昔のキャンペーンの名前が抜けます。名前は更新の費用を払っているので、記録が残っています。'],
        basis: [D('sp800-53', 'RA-5(5) と RA-5(11)', '決めた走査に特権の利用を許すこと、弱点の報告を外から受ける窓口を作ることを求める、追加の管理策です。', 'must', '内側の走査と、外からの報告を、同じ結果の置き場所に入れました。')], risk: '部門が外の会社に頼んで取った名前は、一覧にありません。支払いの記録から探します。' },
      prio: { n: 8, title: '狙われているものから直す', sum: '点数だけで並べない', decide: '悪用の有無、外から届くか、重要度の順で並べます。', why: ['深刻度の点数だけで並べると、同じ点が何百も並びます。悪用の有無を先に見ると、今週の分が数件に絞れます。'],
        basis: [D('kev', '一覧の説明', '悪用が確かめられた弱点の一覧で、直す順番を決める材料に使うよう勧めます。', 'should', '米国の連邦機関には別の指令があります。ほかの組織には任意です。')],
        alts: [{ opt: '深刻度の点数が高い順に直す', why: '説明は簡単です。点数の高いものが数件しかない小さな環境なら、違いは出ません。' }], risk: '一覧に載るのは、悪用が見つかった後です。外から届く古い製品は、載る前に直します。' },
      fix: { n: 9, title: '直ったかは、依頼した側が確かめる', sum: '「完了」の印では閉じない', decide: '各社が完了にした依頼は、次の走査で弱点が消えたときに閉じます。', why: ['更新を入れて再起動していない、ということがよくあります。もう一度測るだけで分かります。'],
        basis: [D('sp800-53', 'SI-2 Flaw Remediation', '欠陥を見つけ、報告し、直すこと、決めた期間のうちに更新を入れることを求めます。', 'must', '期間のうちに直ったかを、走査の結果で数えます。')], risk: '直せない機器が残ります。代わりの守りと、見直す日を付けて、例外の台帳に移します。' },
      key: { n: 10, title: '鍵の一覧は中央、使う許可は各社', sum: '値は、だれにも見えない', decide: '中央は鍵の番号・用途・期限だけを見て、使う許可は業務の持ち主が決めます。', why: ['中央が使う許可まで持つと、全社のデータを読める人が中央にできてしまいます。'],
        basis: [D('sp800-53', 'SC-12 Cryptographic Key Establishment and Management', '鍵の作成・配布・保管・利用・廃棄を、決めた要件に沿って管理するよう求めます。', 'must', '一覧がないと、廃棄と入れ替えを確かめられません。')],
        alts: [{ opt: '鍵も使う許可も、中央がまとめて持つ', why: '持ち主のいない鍵は減ります。鍵の数が少なく、業務の違いが小さい組織に向きます。' }], risk: '持ち主のいない鍵を消すと、読めないデータができます。止めて待ってから消します。' },
      dlp: { n: 11, title: '持ち出しを見る前に、置き場所を探す', sum: '中央へは件数だけ', decide: '大切なデータの置き場所を毎週探し、規則に反した持ち出しを警報にします。', why: ['見張る出口を増やしても、どこに大切なものがあるかを知らなければ、警報は意味のない数になります。'],
        basis: [D('sp800-53', 'CM-12(1) Automated Tools to Support Information Location', '決めた種類の情報がどこにあるかを、自動の道具で見つけるよう求める、追加の管理策です。', 'must', '見つけた中身は拠点に残し、件数だけを上げる形にしました。')],
        alts: [{ opt: '出口の検査だけを先に入れる', why: '早く始められます。印の付いた文書だけを対象にすると、警報の数を抑えられます。' }], risk: '探す道具は、大切なデータを全部読める立場です。道具の権限と記録を、特権と同じに扱います。' },
      bak: { n: 12, title: '写しの対象は、台帳から自動で決める', sum: '新しいシステムの漏れを防ぐ', decide: '構成の台帳に載った日から、復旧の目標に合わせて写しを取ります。', why: ['写しの設定を担当者に頼むと、忘れたことが事故の日に分かります。'],
        basis: [D('sp800-53', 'CP-9 System Backup', '復旧の目標に合う頻度で、利用者とシステムの情報の写しを取るよう求めます。', 'must', '頻度の元になる目標を、台帳に持たせました。')], risk: '取れていても、戻せるとは限りません。戻す訓練の結果も、台帳に書きます。' },
      back: { title: '守る規則も、同じ道で戻す', sum: '見つけて終わらない', decide: '検知で分かったことを、設定の基準と持ち出しの規則に反映し、同じ配り方で戻します。', why: ['同じ警報が毎月出るなら、対応が足りないのではなく、設定が直っていません。警報を減らす仕事を、設定の側に渡します。'],
        basis: [D('sp800-53', 'CM-2 Baseline Configuration', '設定の基準を作って保ち、決めた頻度や変化のときに見直すよう求めます。', 'must', '見直すきっかけに、検知の結果を加えました。')], risk: '基準を変えると、全社に響きます。[試してから広げる手順](foundation.html#guardrail)を通します。' }
    },
    body: [
      { h: '図に描かなかったつなぎ方' },
      { table: { caption: '守る仕組みに関わる残りの線', cols: ['どこから、どこへ', '渡すもの', '方式と頻度', '地域の拠点の外へ出るか'], rows: [
        ['端末の管理 → 端末・サーバ', '基準の設定、隔離の実行', '端末のソフト。変えるたび', '規則だけ'], ['社内の認証とクラウド → 特権の中継', '見つけた特権のアカウント', 'LDAP、SSH、API での走査。毎日', '出さない'], ['クラウドのアカウント → 鍵の管理', '鍵の番号、用途、持ち主、期限', '各クラウドの API。毎日', '鍵の値を含まない'], ['脅威の情報 → 資産の台帳', '狙われている製品、悪用の様子', 'API。毎日と緊急時', '公開の情報']
      ] } },
      { p: '中央へ渡るのは、警報・識別子・規則・件数だけです。記録と業務のデータの本体は、地域の拠点から動きません。新しい線を足すときは、この決まりに当てはまるかを先に見ます。' }
    ]
  });

  ARCH.sheet({
    id: 'who-owns', page: 'foundation', chapter: 'group', no: 'A-30',
    title: '基準と監督は中央、違いが出るのはその間', short: '機能ごとの分担',
    lead: '15の機能のすべてで、基準と横断の監督は中央が持ちます。分かれるのは、基盤・設定・日々の運用の3つです。{{full|運用まで中央が持つもの}}と、{{site|各社の運用に任せるもの}}を見比べてください。',
    overview: {
      title: '分け方の考え方', decide: '業務を止める判断が要る仕事は各社に、攻撃者の側から見る仕事は中央に寄せます。', why: ['会社ごとの希望を聞いて決めると、人のいる会社だけが仕事を引き取ります。仕事の性質で分けると、会社が増えても同じ表を使えます。'],
      basis: [
        D('sp800-37', 'タスク P-5（PDF 51〜52ページ）', '組織の全体で受け継げる共通の管理策を決め、文書にし、公開するとします。', 'info', '「中央」と「分担」の欄が、受け継げる管理策の候補です。'),
        O('中央・分担・各社の割り当てと、D2〜D4 の段は本教材の設計です。規格は、だれが持つかを1つずつは決めていません。')
      ],
      alts: [{ opt: '機能の全部を各社に任せ、監督だけを中央に置く', why: '会社の数が少なく、どこにも専任の担当がいるなら向きます。人のいない会社があると、その会社だけ守りが抜けます。' }],
      risk: '「分担」は、両方が相手の仕事だと思う場所です。分担の欄ごとに、どちらが何をするかを1行ずつ書きます。'
    },
    figure: { type: 'matrix', cols: ['機能', '基盤', '個別の設定', '日々の運用', '中央の関与'],
      rows: [
        { item: 'mix', ic: 'scales', cells: ['リスク管理', '中央', '各社', '分担', 'D3'] }, { item: 'full', ic: 'search_info', cells: ['脅威の情報', '中央', '分担', '中央', 'D4'] }, { item: 'split', ic: 'share', cells: ['ネットワーク', '分担', '各社', '分担', 'D3'] }, { item: 'mix', ic: 'person_key', cells: ['認証・ID・許可', '中央', '各社', '分担', 'D3〜D4'] }, { item: 'site', ic: 'table', cells: ['資産の台帳', '分担', '各社', '各社', 'D2'] }, { item: 'site', ic: 'code', cells: ['安全な開発', '中央', '各社', '各社', 'D3'] }, { item: 'site', ic: 'bug', cells: ['弱点の管理', '中央', '各社', '各社', 'D3'] }, { item: 'full', ic: 'globe', cells: ['外から見える資産', '中央', '中央', '中央', 'D4'] }, { item: 'full', ic: 'shield_error', cells: ['攻撃の再現', '中央', '分担', '中央', 'D4'] }, { item: 'full', ic: 'eye', cells: ['脅威の探索', '中央', '中央', '分担', 'D4'] }, { item: 'split', ic: 'headset', cells: ['監視と事案対応', '分担', '分担', '分担', 'D3'] }, { item: 'mix', ic: 'arrow_undo', cells: ['バックアップ', '中央', '各社', '分担', 'D3'] }, { item: 'split', ic: 'server', cells: ['システムの保護', '分担', '各社', '各社', 'D3'] }, { item: 'dev', ic: 'laptop', cells: ['端末の保護', '中央', '分担', '分担', 'D3'] }, { item: 'mix', ic: 'database', cells: ['データの保護', '中央', '各社', '分担', 'D3'] }
      ],
      note: '基準と横断の監督は、全部の行で中央なので省きました。D2 は数字で見る、D3 は基盤まで持つ、D4 は運用まで持つ段です。' },
    items: {
      full: { title: '攻撃者から見る仕事は、中央が運用まで持つ', decide: '脅威の情報、外からの調査、攻撃の再現、探索は、中央が運用まで行います。', why: ['攻撃する人は、会社の境を気にしません。1社ずつ探すと、隣の会社で同じことが起きていても気づけません。'],
        basis: [D('sp800-53', 'PM-16 Threat Awareness Program', '脅威の情報を共有する仕組みを含む、脅威に気づくための活動を求めます。', 'must', '組織の段の活動として書かれています。会社ごとに分けない根拠の1つにしました。')],
        alts: [{ opt: '各社で交代に行う', why: '人は育ちます。続けるには、各社に専任の人が要ります。' }], risk: '中央だけだと、業務の事情が分かりません。探索の結果は、各社の担当と一緒に読みます。' },
      mix: { title: '基盤は1つ、中身は各社が書く', decide: 'リスク管理・ID・バックアップ・データの保護は、中央の基盤に、各社が業務の中身を入れます。', why: ['どのデータが大切か、だれに見せるかは、業務を知らないと書けません。道具だけをそろえれば、書き方の違いは残せます。'],
        basis: [D('sp800-39', '付録F（PDF 80〜81ページ）', '混合の形では、決める権限を、中央と下の組織で分けるとします。', 'info', '「基盤は中央、中身は各社」は、混合の1つの形です。')],
        alts: [{ opt: '中身まで中央が書く', why: '人のいない会社には、代わりに書きます。持ち主の確認だけは、必ず各社に求めます。' }], risk: '中身が空のまま、基盤だけが入ることがあります。書かれた割合を、数字で見ます。' },
      split: { title: '基盤も、場所によって分ける', decide: 'ネットワーク・監視・システムの保護は、共通の部分だけを中央が持ち、現地の機器や工場の監視は各社が持ちます。', why: ['建物の配線や工場の見張りは、現地に人がいないと直せません。無理に1つにすると、止まったときに直す人がいなくなります。'],
        basis: [D('sp800-53b', '2.4節（PDF 23〜24ページ）', '基準の一式を、組織の事情に合わせて調整し、その理由を記録するとします。', 'info', '各社に残した部分も、理由と一緒に書きます。')],
        alts: [{ opt: '全部を中央の基盤に移す', why: '新しく作る拠点なら、最初からこの形にできます。' }], risk: '境目の機器は、どちらの担当も見ません。図に、持ち主の名前を書き込みます。' },
      site: { title: '直す仕事と、作る仕事は各社に残す', decide: '弱点を直す、開発の工程に検査を入れる、台帳を正しく保つ仕事は、各社が日々行います。', why: ['直すと業務が止まることがあります。止めてよいかを決められるのは、その業務の持ち主だけです。'],
        basis: [D('sp800-40', '3.4節（PDF 19ページ）', '業務の特性などを使って、保守の必要が似た資産を、1つのまとまりに割り当てるべきだとします。', 'should', 'まとまりを、業務の持ち主ごとに作りました。')],
        alts: [{ opt: '更新の作業まで、中央が行う', why: '同じ設定の端末では、こちらが速く終わります。サーバは、止める時間の相談が要ります。' }], risk: '任せきりだと、期限を過ぎた弱点がたまります。件数と日数を、毎月、各社の経営に見せます。' },
      dev: { title: '端末は、設定の足し算だけを認める', decide: '中央の設定に、各社は厳しい設定を足せます。ゆるめるときは例外の申請を出します。', why: ['端末は数が多く、攻撃の入口になりやすい部品です。違いを小さく保つほど、異常が目立ちます。'],
        basis: [D('sp800-53', 'CM-6 Configuration Settings', '最も制限の強い設定を決めて入れ、外れるものは理由を示して承認するよう求めます。', 'must', '外れるときだけ申請、という形の根拠です。')], risk: '現地の法令で、端末の記録を取れない国があります。国ごとの違いを、例外の台帳に書きます。' }
    },
    body: [
      { h: '業態で、各社に残す判断が変わる' },
      { table: { caption: '架空のグループの例。基盤は同じでも、残す判断は違う', cols: ['会社', '認証と ID', '監視と対応', '各社に残す判断'], rows: [
        ['製造', '工場の共用の端末と、保守の人の ID を分ける', '工場は、IT と別に見張る', '生産を止めるか。工場の構成'], ['金融サービス', '強い認証を足し、特権の承認を厳しくする', '当局への報告の期限に合わせる', '当局への説明。業務を続けるか'], ['小売と通信販売', '会員の ID は、社員と別の基盤に置く', '不正な注文と、会員の乗っ取りを見る', '会員の同意、残す期間、決済'], ['IT の共通サービス', '基盤の管理者の特権を分ける', '管理の操作を、別の人が見る', 'なし。中央の基盤を動かす立場']
      ] } },
      { go: [{ href: 'industries.html', text: '業種ごとの構成と、優先する性質' }, { href: 'foundation.html#sample-group', text: '架空のグループの前提' }] }
    ]
  });

  ARCH.sheet({
    id: 'connect-grid', page: 'foundation', chapter: 'group', no: 'A-31',
    title: '担えない会社は代わりに動かし、つなげない会社は入口を絞る', short: 'つなぎ方の段',
    lead: '同じ基準を全社に求めても、専任の人がいない会社では動きません。{{high|リスクの高さ}}と、会社の力の2つで、つなぎ方を選びます。',
    overview: {
      title: '2つの軸で決める', decide: 'リスクは「何が起きたら困るか」、力は人・物・お金・体制で測ります。力が足りない会社は責めずに、代わりに運用します。', why: ['「できない」と「やらない」を分けるための表です。できない会社に期限だけを渡すと、紙の上の報告が増え、守りは変わりません。'],
      basis: [
        D('fsa-cyber', '1.2.1節（PDF 5ページ）', 'グループを作る金融機関等に、傘下の会社や拠点の規模と特性の違いを踏まえ、整合性のある態勢を整えることを求めています。', 'should', '日本の金融機関等に向けた文書です。「違いを踏まえる」を、2つの軸にしました。'),
        O('3段と4列の分け方、各マスの中身は本教材の設計です。')
      ],
      alts: [{ opt: '全社を、同じ段で扱う', why: '説明が簡単です。ただ、小さい会社に合わせると守りが足りず、大きい会社に合わせると続きません。' }],
      risk: '力の評価は、自己申告だと高めに出ます。最初の1回は、中央の担当が一緒に確かめます。'
    },
    figure: { type: 'matrix', cols: ['リスク', '自分で動かせる', '兼任の担当がいる', '専任がいない', '統合できない会社'],
      rows: [
        { item: 'high', ic: 'warning', cells: ['高い', '各社が運用。中央は独立した評価で確かめる', '最初の監視は中央、直すのは各社', '共通サービスが、各社の分まで運用する', '入口で許したアプリだけ。条件は最も厳しく'] },
        { item: 'mid', ic: 'scales', cells: ['中くらい', '各社が運用し、数字で報告する', '中央の基盤を使い、設定は各社', '共通の基盤に収容する', '入口を絞り、統合の期限を決める'] },
        { item: 'low', ic: 'checkmark_circle', cells: ['低い', '各社が運用し、適合を申告する', '費用で選んで、共通の基盤を使う', '共通の基盤で、最低限をそろえる', 'つなぐ先を最小にする'] }
      ],
      note: '行の名前を選ぶと、その段の考え方が出ます。列の分け方は、下の本文にあります。' },
    items: {
      high: { title: '高い段では、だれが動かしても外の目を入れる', decide: '自分で動かせる会社にも、独立した評価を求めます。担えない会社の分は、共通サービスが運用します。', why: ['力のある会社ほど、自分たちの見落としに気づきにくくなります。評価を外から入れるのは、疑っているからではなく、慣れを防ぐためです。'],
        basis: [D('sp800-53', 'CA-2(1) Independent Assessors', '管理策の評価に、独立した評価者を使うよう求める、追加の管理策です。', 'must', '中央の評価の担当を、運用の担当と別に置きます。')],
        alts: [{ opt: '高い段の会社は、全部を中央が運用する', why: '守りはそろいます。規制業種では、現地が自分で説明できることを求められる場面があります。' }], risk: '共通サービスに、多くの会社の権限が集まります。共通サービスの管理者を、いちばん厳しく守ります。' },
      mid: { title: '中くらいの段は、基盤を借りて設定を書く', decide: '中央の基盤を使ってもらい、中身の設定は各社が書きます。数字で毎月確かめます。', why: ['いちばん会社の数が多い段です。1社ずつ見に行けないので、基盤の中の数字で分かる形にしました。'],
        basis: [D('sp800-53', 'CA-7 Continuous Monitoring', '測る項目と頻度を決め、管理策を続けて評価するよう求めます。', 'must', '項目を、基盤から自動で取れるものに絞りました。')],
        alts: [{ opt: '年に1回の質問票で確かめる', why: '基盤に載る前の会社には使います。答えた日の状態しか分かりません。' }], risk: '兼任の担当が異動すると、力の段が下がります。人が替わったら、段を見直します。' },
      low: { title: '低い段でも、4つの最低限は外さない', decide: '多要素認証、更新、写し、連絡先の4つは、どの会社にも求めます。', why: ['低いのは、その会社のリスクです。グループの網につながっていれば、入口としての危険は低くありません。'],
        basis: [
          D('sp800-53b', '2.4節（PDF 23〜24ページ）', '調整で外した管理策は、理由を記録するとします。', 'info', 'ゆるめた項目と理由を残し、中央が承認します。'),
          O('最低限を4つにしたのは本教材の設計です。人のいない会社でも、半年で終えられる量にしました。中央の網につなぐ前に終わらせます。代わりに、基準の全部を長い期限で求める案もありますが、どれから始めるかを会社が選べません。残るのは、4つに入らない弱点です。')
        ],
        alts: [{ opt: '何も求めず、つながない', why: '業務でつながる必要がなければ、これがいちばん安全です。' }], risk: '事業が大きくなっても、段が低いままのことがあります。売上やデータの量が変わったら、測り直します。' }
    },
    body: [
      { h: '4つの列の見分け方' },
      { ul: ['**自分で動かせる**：専任の人がいて、監視の当番も回せます。', '**兼任の担当がいる**：窓口と判断はできます。夜間の監視はできません。', '**専任がいない**：業務の人が片手間で見ています。運用を引き受け、判断の相手だけを決めてもらいます。', '**統合できない会社**：出資の割合が小さい、規制で分ける必要がある、買ったばかり、などの会社です。'] },
      { p: '統合できない会社には、網をつなぎません。[画面転送やアプリごとの入口](functions.html#ch-identity)で、許したアプリだけを使ってもらいます。買ったばかりの会社は、統合の期限を決め、期限までは同じ扱いにします。' },
      { h: 'ゆるめるときの記録' },
      { p: '段に応じて要求をゆるめるときは、外した項目、理由、代わりの守り、見直す日を書き、中央が承認します。記録がないと、数年後に「なぜここだけ違うのか」に答えられる人がいなくなります。' },
      { go: [{ href: 'foundation.html#share-depth', text: '中央の関与の深さを決める' }, { href: 'foundation.html#onprem-whole', text: '社内の全体の構成に戻る' }] }
    ]
  });

  /* ───── 点検と評価 ───── */
  ARCH.docs({
    'sp800-160v1': { name: 'NIST SP 800-160 Vol. 1 Rev. 1 Engineering Trustworthy Secure Systems', ver: '2022年11月（現行版）', url: 'https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final', pdf: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1r1.pdf', state: 'final', scope: '安全なシステムを設計する技術者に向けた考え方です。任意で使えます。', checked: '2026-12-31' },
    'sp800-160v2': { name: 'NIST SP 800-160 Vol. 2 Rev. 1 Developing Cyber-Resilient Systems', ver: '2021年12月（現行版）', url: 'https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final', pdf: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v2r1.pdf', state: 'final', scope: '攻撃を受けても続けられるシステムを設計する技術者に向けた考え方です。任意で使えます。', checked: '2026-12-31' },
    'ms-eam': { name: 'Microsoft Learn「Enterprise access model」', ver: '2026年11月15日更新', url: 'https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model', direct: true, state: 'living', scope: 'Microsoft の製品を使う組織に向けた、提供元の勧めです。', checked: '2026-12-31' }
  });

  ARCH.sheet({
    id: 'design-record', page: 'foundation', chapter: 'review', no: 'A-32',
    title: '設計の理由を、採らなかった案と確かめ方まで残す', short: '設計の記録と点検',
    lead: '設計書に結論だけを残すと、あとの人は変えてよいかを判断できません。{{ask|問い}}で抜けを探し、{{adr|採らなかった案}}と{{accept|残るリスク}}を書き、{{test|確かめ方}}で閉じます。',
    overview: {
      title: '記録してから、確かめる', decide: '設計の1件ごとに、前提、決めたこと、採らなかった案、残るリスク、確かめ方の5つを1枚に残します。',
      why: ['設計が古くなるのは、結論が間違っていたからとは限りません。前提が変わったのに、だれも気づかない場合が多くあります。前提を書いておけば、変わった日に見直せます。', '図を描く人と点検する人は分けます。描いた本人は、書き忘れた線に気づきにくいからです。'],
      basis: [
        D('sp800-53', 'PL-8', 'システムのセキュリティとプライバシーの構成を作り、外部のシステムに関する前提と依存を書き、決めた頻度で見直すよう求めます。', 'must', '「前提を書く」「見直す」の土台です。5つの項目に分けたのは、本教材の設計です。'),
        O('理由は、設計を変えるときに最も役立つからです。ほかの案は、変更の記録だけを残す方法です。手間は減りますが、なぜその形なのかが残りません。残るリスクは、記録を書くこと自体が目的になることです。1件を1枚に収めます。')
      ],
      alts: [{ opt: '大きな設計書を、年に1度まとめて直す', why: '全体は読みやすくなります。直す日まで古いままなので、変更のたびに1枚を足し、まとめは年に1度にします。' }],
      risk: '記録が増えると、どれが今も有効かが分かりにくくなります。置き換えた記録には、新しい記録の番号を書きます。'
    },
    figure: { type: 'flow', nw: 176, nh: 74,
      lanes: [{ t: '設計の担当', ic: 'design_ideas' }, { t: '点検する人', ic: 'eye' }, { t: '業務の責任者', ic: 'briefcase' }, { t: '台帳', ic: 'clipboard_task', tone: 'central' }],
      steps: [
        { lane: 0, t: '範囲と前提を書く', s: '外に頼るものも', ic: 'document_text', item: 'scope' },
        { lane: 0, t: '境界と線を描く', s: 'だれが何を通すか', ic: 'share', item: 'line' },
        { lane: 1, t: '6つの問いで見る', s: '抜けと行き過ぎを探す', ic: 'question_circle', item: 'ask' },
        { lane: 0, t: '採らなかった案を書く', s: '理由と、選ぶ条件', ic: 'arrow_routing', item: 'adr' },
        { lane: 2, t: '残るリスクを決める', s: '直す・受け入れる・避ける', ic: 'scales', p: ['p-riskc'], item: 'accept' },
        { lane: 3, same: true, t: '期限つきで載せる', s: '持ち主と見直しの日', ic: 'clipboard_task', p: ['p-exc', 'p-riskreg'], item: 'accept' },
        { lane: 1, t: '実際に試す', s: '断るはずの操作も行う', ic: 'beaker', p: ['p-pentest'], item: 'test' },
        { lane: 0, t: '変わったら書き直す', s: '前提が崩れた日に', ic: 'arrow_repeat_all', p: ['p-change'], item: 'renew' }
      ],
      edges: [{ from: 's0', to: 's1', kind: 'step' }, { from: 's1', to: 's2', kind: 'step' }, { from: 's2', to: 's3', kind: 'step' }, { from: 's3', to: 's4', kind: 'step' }, { from: 's4', to: 's5', kind: 'step' }, { from: 's4', to: 's6', kind: 'step' }, { from: 's6', to: 's7', kind: 'step' }],
      note: '1件の設計を閉じるまでの順番です。問いで抜けが見つかったときに戻る線は省きました。' },
    items: {
      scope: { n: 1, title: '範囲と前提を、先に書く', sum: '外に頼るものも書く', decide: '守るもの、使う人、つなぐ先、外のサービスに頼っている部分を、図を描く前に書きます。',
        why: ['範囲が決まっていないと、点検で「それは対象の外です」という答えが出ます。境目にあるものほど、だれも見ていません。'],
        basis: [D('sp800-53', 'PL-8', '外部のシステムやサービスについての前提と依存を、構成の説明に含めるよう求めます。', 'must', '外の認証基盤やクラウドの提供元も、前提の欄に書きます。')],
        alts: [{ opt: '図を先に描き、前提は後から足す', why: '話し合いの初めには向きます。確定する前に、前提の欄が埋まっているかを確かめます。' }], risk: '書いた前提が正しいとは限りません。重要なものは、契約書や設定の画面で確かめます。' },
      line: { n: 2, title: '箱より、箱の間の線を書く', sum: 'だれが、何を、どう守って通すか', decide: '線の1本ごとに、通信の決まり、渡す情報、相手の確かめ方、頻度を書きます。',
        why: ['製品の名前を並べた図では、信頼の境界が見えません。攻撃は、箱と箱の間の線を通ります。線を書けない所は、まだ決まっていない所です。'],
        basis: [D('sp800-53', 'PL-8', '構成には、外部との接点、そこで交わす情報、接点ごとの守り方を含めるとの説明があります。', 'info', '補足の説明にある内容です。本教材の「つなぎ方の定義」は、これを社内の線にも広げました。')],
        alts: [{ opt: '外との線だけを定義する', why: '始めるときはこれで足ります。中で広がる攻撃を考えるなら、社内の線も要ります。' }], risk: '線の定義は、つなぎ先の変更で古くなります。変更の申請に、線の定義の更新を含めます。' },
      ask: { n: 3, title: '原則は、答えられる問いに直して使う', sum: '6つの問い', decide: '多層、権限の分散、最小の権限、守りが既定、壊れても守る、単純さの6つを、「はい」と証拠で答えられる問いにします。',
        why: ['「多層防御に沿っているか」と聞くと、だれでも「はい」と答えます。「この1つが破れたら、次に何が止めるか」と聞けば、答えられない所が抜けです。'],
        basis: [
          D('sp800-160v1', '付録E E.9・E.10（PDF 104〜105ページ）', '協調する複数の仕組みで損失を防ぐ考え方と、複数の人がそろって初めて操作できる考え方を定めます。', 'info', '層の数ではなく、互いに別の仕組みかどうかを問いにしました。'),
          D('sp800-160v1', '付録E E.22・E.23・E.25（PDF 112〜113ページ）', '初めの設定で最大の守りになること、1つの故障が許せない損失や次の損失を招かないこと、できるだけ単純にすることを挙げます。', 'info', '原文は設計の原則です。問いの形と、下の表の答え方は本教材の設計です。', { q: 'The system design is as simple as practicable.' })
        ],
        alts: [{ opt: '管理策の一覧を、上から順に確かめる', why: '抜けは少なくなります。件数が多く、設計の初めには重いので、確定の前に使います。' }], risk: '6つの問いに法令や契約の要求は入っていません。要求の一覧は、別に確かめます。' },
      adr: { n: 4, title: '採らなかった案を、条件と一緒に残す', sum: 'いつなら選ぶか', decide: '比べた案、選ばなかった理由、どうなったら選び直すかを書きます。',
        why: ['同じ議論は、担当が替わるたびに起きます。条件まで書いておけば、「その条件になったか」だけを話し合えます。'],
        basis: [O('理由は、選び直す時期を決めておくためです。ほかの案は、議事録に任せる方法です。議論の流れは残りますが、あとから探せません。残るリスクは、選んだ案に都合よく書いてしまうことです。採らなかった案の良い点を、必ず1つ書きます。')],
        alts: [{ opt: '議事録へのリンクだけを残す', why: '小さい変更なら足ります。元に戻しにくい決定では、1枚にまとめます。' }], risk: '費用や人手の事情は、書きにくいことがあります。書けない理由があること自体を残します。' },
      accept: { n: 5, title: '受け入れるリスクには、持ち主と期限を付ける', sum: '決めるのは業務の責任者', decide: '直すか、受け入れるか、避けるかを業務の責任者が決め、期限と見直しの条件を台帳に載せます。',
        why: ['「対応しない」と「決めていない」は、外から見ると同じです。名前と期限があれば、決めたことだと分かります。', '点検した人が受け入れまで決めると、業務の損失を知らない人が判断することになります。'],
        basis: [
          D('sp800-53', 'RA-7', '評価や監査で見つかったことに、組織が許せるリスクの幅に合わせて対応するよう求めます。補足では、理由を示して受け入れることも選択肢に挙げます。', 'must', '受け入れる場合にも、理由が要るという根拠です。'),
          D('sp800-53', 'CA-5', '見つかった弱点を直す計画と節目を作り、新しい点検の結果に合わせて更新するよう求めます。', 'must', '直す側の期限の根拠です。受け入れる側の期限は、本教材が足しました。')
        ],
        alts: [{ opt: 'セキュリティの部門がすべて決める', why: '早く決まります。業務を止めるほどのリスクは、責任者でなければ引き受けられません。' }], risk: '期限が来るたびに延ばすと、受け入れが常態になります。2回目の延長は、1つ上の責任者が決めます。' },
      test: { n: 6, title: '「ある」ではなく「効いた」で閉じる', sum: '断る側も試す', decide: '通るはずの操作と、断るはずの操作の両方を試し、日付と結果を残します。',
        why: ['設定の画面に「有効」と出ていても、対象の範囲から漏れていれば効きません。断るはずの操作が通るかは、試さないと分かりません。'],
        basis: [D('sp800-53', 'CA-2', '管理策が正しく入り、意図どおりに動き、望む結果を出しているかを評価するよう求めます。', 'must', '「入っている」だけでは足りない、という根拠です。断る操作を必ず試すのは、本教材の設計です。')],
        alts: [{ opt: '設定の自動の点検だけにする', why: '毎日できて、広く見られます。通り道が本当に閉じているかは、変更のときに手で試します。' }], risk: '本番で試せない操作があります。試せなかったものは「未確認」と書き、似た環境の結果で代えたことを残します。' },
      renew: { n: 7, title: '前提が変わった日に、書き直す', sum: '年1回と、変わったとき', decide: '年に1度の見直しに加え、つなぐ先、外のサービス、守るデータの重さが変わったときに見直します。',
        why: ['年に1度だけでは、変わってから長い間、古い前提のまま動きます。変更の手続きに「前提は変わるか」という問いを1つ入れます。'],
        basis: [D('sp800-53', 'CM-3', '変更の提案を、セキュリティとプライバシーへの影響を考えて承認し、決定を記録するよう求めます。', 'must', '見直しのきっかけを、変更の手続きに組み込みました。')],
        alts: [{ opt: '事故が起きたときだけ見直す', why: '手間は少なくなります。前提が崩れてから事故までの間を、守れません。' }], risk: '外のサービスの変更は、社内の手続きを通りません。提供元の知らせを読む担当を決めます。' }
    },
    body: [
      { h: '6つの原則を、問いに直す' },
      { table: { caption: '問いに証拠で答えられなければ、抜けの候補', cols: ['原則', '点検の問い', 'ぶつかるときの決め方'], rows: [
        ['多層で守る', 'この1つが破れたら、次に何が止めるか。それは別の仕組みか', '同じ製品を重ねても1層と数える'],
        ['権限を分散する', '1人だけで、消す・広げる・記録を止めることができるか', '急ぐときは、緊急用の手順と後からの点検で代える'],
        ['最小の権限', 'この権限を外すと、だれが困るか', '困る人が分からなければ、期限を切って外してみる'],
        ['守りが既定', '何も設定しないと、開くか閉じるか', '開く製品では、作る前の検査で閉じる'],
        ['壊れても守る', '判定の部品が止まると、通すか断るか', '人の命と設備に関わる所は、安全の側を先に決める'],
        ['単純にする', '減らせる部品はないか。1人で説明できるか', '層を足す前に、同じ役目の部品を1つ減らす']
      ] } },
      { p: '「壊れても守る」は、場所によって答えが変わります。情報を守る入口では、止まったら断ります。現場の操作では、断ることが事故につながる場合があります。どちらにするかは、業務の責任者が、作る前に決めます。' }
    ]
  });

  ARCH.sheet({
    id: 'attack-path', page: 'foundation', chapter: 'review', no: 'A-33',
    title: '攻撃の道をたどると、認証と管理の基盤に集まる', short: '攻撃の道と直す順番',
    lead: '始まる場所は{{pc|社員の端末}}、{{svc|自動処理の ID}}、{{adm|管理用の端末}}などに分かれます。先へ進む道は{{plane|認証と特権の基盤}}に集まるので、件数の多い所ではなく、道が集まる所から直します。',
    overview: {
      title: '道が集まる所から直す', decide: '弱点を1件ずつ重さの順に並べるのではなく、守りたいものまでの道を描き、道が最も多く通る所から直します。',
      why: ['重さが中くらいの弱点でも、3つつながれば業務の中心に届きます。1件ずつの点数では、このつながりが見えません。', '道は1か所を切れば、その先に届かなくなります。多くの道が通る所を切るのが、最も少ない手間で済みます。'],
      basis: [
        D('ms-eam', '「Enterprise access model」の項', '認証と権限を管理する面と、IT を管理する面は、業務とデータを動かせるため、攻撃者にとって魅力のある道になるとします。', 'info', '図の中央の2つの箱を、道が集まる所として描いた根拠です。', { sec: 'enterprise-access-model' }),
        D('sp800-53', 'RA-5(10)', '走査の結果を突き合わせ、複数の弱点や複数の段をつないだ攻撃の道がないかを確かめるよう求めます。', 'must', '1件ずつではなく、つなげて見る根拠です。')
      ],
      alts: [{ opt: '点数の高い弱点から直す', why: '外から直接届く弱点では、こちらを先にします。中の弱点は、道の上にあるかどうかで順番を決めます。' }],
      risk: '描いた道は、知っている線からしか作れません。台帳にない機器や、使われていない接続が抜けます。年に1度は、実際に試して足します。'
    },
    figure: { w: 860, h: 480,
      zones: [
        { id: 'z1', x: 8, y: 8, w: 200, h: 464, t: '始まる場所', ic: 'person_warning', tone: 'dash' },
        { id: 'z2', x: 330, y: 8, w: 200, h: 464, t: '道が集まる所', ic: 'key', tone: 'central', item: 'plane' },
        { id: 'z3', x: 652, y: 8, w: 200, h: 464, t: '守りたいもの', ic: 'shield_keyhole' }
      ],
      nodes: [
        { id: 'pc', x: 26, y: 44, w: 164, h: 82, t: '社員の端末', s: 'メール、偽の画面', ic: 'laptop', p: ['staff'], item: 'pc' },
        { id: 'svc', x: 26, y: 154, w: 164, h: 82, t: '運用の自動処理', s: '長く使う秘密の値', ic: 'flash', p: 'p-auto', item: 'svc' },
        { id: 'adm', x: 26, y: 264, w: 164, h: 82, t: '管理用の端末', s: '覚えたままの権限', ic: 'laptop_settings', p: 'u-admin', item: 'adm' },
        { id: 'ven', x: 26, y: 374, w: 164, h: 82, t: '委託先の端末', s: '保守の接続', ic: 'briefcase', p: 'u-vendor', item: 'ven' },
        { id: 'idp', x: 348, y: 99, w: 164, h: 92, t: '認証基盤', s: 'だれにでも、なれる', ic: 'person_key', p: 'idp', tone: 'add', item: 'plane' },
        { id: 'pam', x: 348, y: 319, w: 164, h: 92, t: '特権の許可', s: '何でも、許せる', ic: 'key', p: 'pamok', tone: 'add', item: 'plane' },
        { id: 'biz', x: 670, y: 44, w: 164, h: 82, t: '業務の DB', s: '顧客と取引の情報', ic: 'database', p: 'p-bizdb', item: 'goal' },
        { id: 'vir', x: 670, y: 209, w: 164, h: 82, t: '仮想化の基盤', s: '全サーバを一度に', ic: 'server_multiple', p: 'p-virt', item: 'virt' },
        { id: 'bak', x: 670, y: 374, w: 164, h: 82, t: 'バックアップ', s: '戻す手段', ic: 'archive', p: 'p-backup', item: 'virt' }
      ],
      edges: [
        { from: 'pc', to: 'idp', kind: 'step', fp: .5, tp: .25, mid: 290, item: 'pc' },
        { from: 'svc', to: 'idp', kind: 'step', fp: .5, tp: .75, mid: 290, item: 'svc' },
        { from: 'adm', to: 'pam', kind: 'step', fp: .5, tp: .25, mid: 290, item: 'adm' },
        { from: 'ven', to: 'pam', kind: 'step', fp: .5, tp: .75, mid: 290, item: 'ven' },
        { from: 'idp', to: 'pam', kind: 'step', fs: 'b', ts: 't', item: 'plane' },
        { from: 'idp', to: 'biz', kind: 'step', fp: .5, tp: .5, mid: 580, item: 'goal' },
        { from: 'pam', to: 'vir', kind: 'step', fp: .25, tp: .5, mid: 600, item: 'virt' },
        { from: 'pam', to: 'bak', kind: 'step', fp: .75, tp: .5, mid: 600, item: 'virt' }
      ],
      legend: { step: '攻撃が進む向き', add: '道が集まる部品' },
      note: '線は通信ではなく、攻撃が進む順です。弱点の種類ごとの細かい道は省き、どの道も通る所だけを残しました。' },
    items: {
      pc: { n: 1, title: '社員の端末からは、認証の結果を盗む', sum: '端末より、ログイン済みの状態', decide: 'だまされても使えない認証器にし、端末の状態が悪くなったら、開いている接続も切ります。',
        why: ['端末を1台乗っ取っても、できることは限られます。攻撃者が欲しいのは、その端末に残っているログイン済みの状態です。'],
        basis: [D('sp800-207', '5.3節（PDF 38ページ）', '資格情報を得るために、だましのメールなどが使われるとします。多要素認証はリスクを減らしますが、正しい資格情報を持つ者は、許された範囲に届きます。', 'info', '認証を強くするだけでは終わらないため、届く先を絞ることと組み合わせました。')],
        alts: [{ opt: '端末の検知だけを強くする', why: '入れやすく、効果も見えます。盗まれた状態を別の場所から使われると、端末の側には何も出ません。' }], risk: '使う人の少ない古いアプリは、強い認証に対応していません。対応の期限を決め、それまでは届く先を絞ります。[認証の強さ](functions.html#authn-strength)で詳しく見ます。' },
      svc: { n: 2, title: '自動処理の ID は、見張られていない', sum: '人の ID より多く、長く残る', decide: '長く使う秘密の値をやめ、実行ごとの短い身分に替えます。替えられないものは、使える場所を決めます。',
        why: ['人の ID には多要素認証があります。自動処理の ID には使えないので、値が漏れるとそのまま使われます。担当者がいなくなっても残ります。'],
        basis: [D('ms-eam', '「Enterprise access model」の項', '一貫した守りを、利用者、管理者、API、サービスアカウントなど、すべての入り方に効かせるよう求めます。', 'should', '自動処理も、人と同じ図に描く根拠です。', { sec: 'enterprise-access-model' })],
        alts: [{ opt: '値を定期的に替える', why: '短い身分に対応しない道具では、これが現実的です。替える間隔が、漏れた値の使える期間になります。' }], risk: 'どの処理が使っているか分からない ID があります。止めて困る人を探すより、使われた記録を90日見てから止めます。' },
      adm: { n: 3, title: '管理用の端末は、ほかの仕事に使わない', sum: '強い権限を、弱い端末に置かない', decide: '管理の操作は専用の端末から行い、権限は作業の間だけ渡します。',
        why: ['メールを読む端末で管理の操作をすると、端末1台の感染が、全体の権限の漏れになります。分ければ、道が1本消えます。'],
        basis: [
          D('ms-eam', '「Enterprise access model」の項', '下の面から上の面を操作できないように、上下の順を守らせるよう求めます。', 'should', '強い権限を弱い端末で使わない、という形にしました。', { sec: 'enterprise-access-model', q: 'to prevent control of higher planes from lower planes' }),
          D('sp800-53', 'AC-6(5)', '特権のアカウントを、決めた人や役割だけに限るよう求めます。', 'must', '人を限ることに、使う端末を限ることを足しました。')
        ],
        alts: [{ opt: '画面転送の先で操作する', why: '端末を増やさずに済みます。手元の端末が乗っ取られると画面を操作されるため、重要な基盤では専用の端末にします。' }], risk: '専用の端末は、急ぐときに手元にないことがあります。緊急用の手順を用意し、使ったら必ず知らせます。' },
      ven: { n: 4, title: '委託先の道は、作業の間だけ開く', sum: 'ふだんは道がない', decide: '保守の接続は中継を通し、申請した時間だけ開き、操作を録画します。',
        why: ['委託先の端末の状態は、こちらでは管理できません。端末を信じるのではなく、開いている時間と届く先を絞ります。'],
        basis: [D('sp800-53', 'AC-17(3)', '遠くからの接続は、許可し、管理している接続の口を通すよう求めます。', 'must', '委託先ごとの直接の接続を残さない根拠です。開く時間を絞るのは、本教材の設計です。')],
        alts: [{ opt: '委託先にも、管理された端末を貸す', why: '長く常駐する人には向きます。たまに保守をする人には、費用に見合いません。' }], risk: '中継を通らない古い保守の回線が残ることがあります。契約の更新のときに、回線の一覧を出してもらいます。' },
      plane: { n: 5, title: '認証と特権の基盤を、最も重い資産として扱う', sum: 'ここを取られると、全部に届く', decide: '認証基盤と特権の許可は、業務のどのシステムよりも厳しく守り、変更は2人で行います。',
        why: ['業務のデータの重さだけで順番を決めると、認証基盤は「データを持たない部品」として後回しになります。実際には、ここを取った人がすべてのデータに届きます。'],
        basis: [
          D('ms-eam', '「Tier 0 scope expansion」の項', '最も重い層を、アクセスの管理の全体を担う面に広げ、ほかに手がない場合は網の部品も含めるとします。', 'info', '認証基盤だけでなく、権限を許す仕組みも同じ重さで扱います。', { sec: 'tier-0-scope-expansion' }),
          D('sp800-53', 'RA-9', '重要な部品と機能を、分析して見分けるよう求めます。', 'must', '扱うデータの重さだけでなく、何を動かせるかも、重要さの物差しに入れました。')
        ],
        alts: [{ opt: '業務の重さの順に守る', why: '経営には説明しやすい順番です。基盤だけは別枠にして、先に守ります。' }], risk: '守りを厳しくすると、基盤が止まったときに入れなくなります。封をした緊急用のアカウントを2つ用意し、半年ごとに試します。' },
      goal: { n: 6, title: '正しい ID で届く範囲を、狭めておく', sum: '盗まれた ID でも、一部だけ', decide: '業務の DB は、アプリを通してだけ使わせます。一度に取り出せる件数も決めます。',
        why: ['正しい ID で入られると、入口では見分けられません。最後に効くのは、その ID で届く範囲の狭さと、取り出し方の異常です。'],
        basis: [D('sp800-207', '5.3節（PDF 38ページ）', '許されていない資源への接続は、盗まれた資格情報でも断られ続けるとします。ふだんと違う使い方に気づいて断る方法も挙げます。', 'info', '届く範囲を狭めることと、使い方の異常を見ることの2つに分けました。')],
        alts: [{ opt: 'DB を直接使わせ、記録で見つける', why: '分析の担当には要ることがあります。人と期間を決め、[行と列の制限](functions.html#dat-lake)を先に入れます。' }], risk: '件数の上限は、月末などの正しい処理も止めます。業務の山を調べてから決めます。' },
      virt: { n: 7, title: '仮想化の基盤とバックアップを、同じ権限で触らせない', sum: '壊す道と、戻す道を分ける', decide: '仮想化の基盤とバックアップの管理者を分け、バックアップの消去には別の人の承認を求めます。',
        why: ['攻撃者が両方の権限を取ると、全サーバを暗号化し、戻す手段も消せます。片方が残れば、時間はかかっても戻せます。'],
        basis: [
          D('sp800-160v1', '付録E E.10（PDF 105ページ）', '権限を複数の人に分けると、攻撃者はその全員をねらう必要が出るとします。', 'info', '消去の操作に当てました。'),
          D('sp800-53', 'AC-5', '兼ねさせない職務を決め、それを支えるように権限を定めるよう求めます。', 'must', 'どの職務を分けるかは組織が決めます。本教材は、この2つを選びました。')
        ],
        alts: [{ opt: '期間中は消せない保管だけに頼る', why: '最も効く手です。設定を変える権限と、期間の決め方が残るので、人の分離と合わせます。' }], risk: '小さい組織では、同じ人が両方を見ています。その場合は、消去の権限だけを経営に近い別の人に預けます。' }
    },
    body: [
      { h: '直す順番の決め方' },
      { ul: ['守りたいものを3つ選び、そこから逆に道をたどります。', '道が最も多く通る箱と線に印を付けます。', '印の所で、道を消す、狭くする、気づけるようにする、の順に考えます。', '直した後にもう一度たどり、別の道が残っていないかを見ます。'] },
      { h: '施策の間にも、順番がある' },
      { table: { caption: '前が済んでいないと、後の効果が出ない', cols: ['先に済ませること', '次にできること', '順番を逆にすると'], rows: [
        ['資産と ID の台帳', '強い認証の全員への展開', '対象から漏れた人と機器が、弱いまま残る'],
        ['強い認証', '期限つきの特権', '承認する人の ID が盗まれ、承認ごと奪われる'],
        ['通信の流れの記録', '区画の間の通信を断つ', '要る通信まで止まり、元に戻される'],
        ['記録を集める中継', '横断の検知と自動の対応', '見えていない所を、異常なしと報告する'],
        ['戻す訓練', '自動の隔離の範囲を広げる', '誤って止めたときに、戻せない']
      ] } },
      { p: '守る段階ごとの抜けは、[攻撃の段階ごとの表](foundation.html#stage-cover)で確かめます。導入の年ごとの並べ方は、[導入の順序](functions.html#uc-roadmap)に載せました。' }
    ]
  });

  ARCH.sheet({
    id: 'stage-cover', page: 'foundation', chapter: 'review', no: 'A-34',
    title: '防ぐ・気づく・限るが、攻撃の各段階にあるかを見る', short: '段階ごとの抜け',
    lead: '守りの部品は、{{enter|入口}}と「防ぐ」に集まりがちです。攻撃の段階を縦に、防ぐ・気づく・限るを横に置くと、{{move|広がる段階}}や{{destroy|壊される段階}}の空きが見えます。',
    overview: {
      title: '空いたマスを探す', decide: '18のマスに、今ある仕組みを1つずつ書き、空いたマスと、同じ製品の名前が並ぶ列を先に話し合います。',
      why: ['部品の数を数えても、偏りは分かりません。入口に5つあり、広がる段階に1つもない構成は、よくあります。', '「限る」を別の列にしたのは、防げず、気づくのも遅れた場合に、被害の大きさを決めるのがこの列だからです。'],
      basis: [
        D('sp800-53', 'PL-8(1)', '守りを層と場所に割り当て、割り当てた管理策が互いに強め合って働くようにするよう求めます。', 'must', '層と場所の割り当てを、段階と働きの表に置き換えたのは本教材の設計です。'),
        D('sp800-160v2', '2.1.3節（PDF 28〜29ページ）', '攻撃に耐えて続けるための技法を14挙げ、組織の設計に合わせて選んで使う前提だとします。', 'info', '区画分け、権限の制限、冗長、監視などを含みます。全部をそろえることは求めていません。')
      ],
      alts: [{ opt: '攻撃の手口の一覧（ATT&CK など）で確かめる', why: '検知の細かい抜けを探すときは、こちらが向きます。設計の初めには細かすぎるので、段階の表の次に使います。' }],
      risk: 'マスが埋まっていても、効いているとは限りません。1つのマスに1つ、最後に試した日を書きます。'
    },
    figure: { type: 'matrix', cols: ['攻撃の段階', '防ぐ', '気づく', '限る'], rows: [
      { item: 'enter', ic: 'mail', cells: ['入り込む', 'だまされない認証、公開の入口の更新', 'ふだんと違うログイン', '端末1台の ID で届く先を絞る'] },
      { item: 'run', ic: 'bug', cells: ['足場を作る', '許したプログラムだけ動かす', '端末の検知', '端末を網から切り離す'] },
      { item: 'raise', ic: 'key', cells: ['権限を上げる', '常に持つ特権をなくす', '特権の使用の記録', '期限で自動に消す'] },
      { item: 'move', ic: 'share', cells: ['中で広がる', '区画の間は、許した通信だけ', '通信の異常、おとりの ID', '区画ごとに切り離す'] },
      { item: 'take', ic: 'arrow_upload', cells: ['持ち出す', '出口を絞り、中身を検査する', '量と時刻の異常', '一度に取れる件数の上限'] },
      { item: 'destroy', ic: 'delete', cells: ['壊す・止める', '消去には別の人の承認', '大量の書き換えの検知', '消せない写しから戻す'] }
    ], note: '段階は、本教材が6つにまとめたものです。順番どおりに進まない攻撃もあります。' },
    items: {
      enter: { n: 1, title: '入口は、防ぐ仕組みが多くても安心しない', sum: '1つは必ず通る前提で', decide: 'だまされない認証を先に入れ、通られた場合に届く先を絞ります。',
        why: ['入口には人の判断が入ります。訓練をしても、開く人はいなくなりません。通られた後の列が空いていないかを見ます。'],
        basis: [D('sp800-207', '5.3節（PDF 38ページ）', '足場を作るには、いまあるアカウントか端末を乗っ取る必要があり、乗っ取られても、ふだんの範囲の外には届かないようにすべきだとします。', 'should', '「限る」の列に、届く先を絞ることを置いた根拠です。')],
        alts: [{ opt: 'メールの検査を重ねる', why: '件数は減ります。電話や偽の画面からの侵入には効かないので、認証を先にします。' }], risk: '公開の入口の弱点は、認証と関係なく使われます。更新の速さを別に測ります。' },
      run: { n: 2, title: '端末では、許したものだけを動かす', sum: '検知だけに頼らない', decide: '管理者の端末とサーバから、許可したプログラムだけを動かす設定にします。',
        why: ['検知は、新しい道具や正規の道具の悪用を見落とします。動かせるものが決まっていれば、見落としても動きません。'],
        basis: [D('sp800-53', 'CM-7(5)', '全部を断ったうえで、許可したプログラムだけを例外として動かし、一覧を見直すよう求めます。', 'must', '全端末に一度に入れるのは難しいので、用途の決まったサーバから始めます。')],
        alts: [{ opt: '端末の検知だけにする', why: '入れるのは簡単です。開発者の端末のように、動かすものが決まらない所ではこちらを主にします。' }], risk: '一覧の更新が遅れると、業務が止まります。申請から許可までの時間を決めます。' },
      raise: { n: 3, title: '常に持つ特権をなくす', sum: '盗まれても、使えない時間を長く', decide: 'ふだんは特権を持たせず、申請した作業の間だけ渡します。',
        why: ['特権が常にあると、いつ盗まれても使えます。作業の間だけなら、使われた時刻と申請を比べて気づけます。'],
        basis: [D('sp800-53', 'AC-6(5)', '特権のアカウントを、決めた人や役割だけに限るよう求めます。', 'must', '人を限ることに、時間を限ることを足しました。[作業の間だけの昇格](functions.html#authz-use)で詳しく見ます。')],
        alts: [{ opt: '特権のアカウントを、別の ID に分ける', why: '最初の一歩として必要です。分けた ID が常に有効なら、盗まれた後の守りになりません。' }], risk: '機器の側に残った管理者の ID は、台帳に出てきません。機器ごとに違うパスワードにし、保管庫で替えます。' },
      move: { n: 4, title: '広がる段階に、おとりも置く', sum: '正しい利用者は触らない', decide: '区画の間は許した通信だけにし、だれも使わない ID や共有フォルダをおとりとして置きます。',
        why: ['中での動きは、正しい利用者の動きに似ています。おとりは使う理由がないので、触れた時点で調べる価値があります。'],
        basis: [
          D('sp800-53', 'SC-26', '攻撃を見つけ、そらし、調べるために、ねらわれることを目的とした部品を置くよう求めます。補足では、ほかへ広がらない隔離も要るとします。', 'must', '小さく始めるため、機器ではなく ID とフォルダにしました。'),
          D('sp800-160v2', '2.1.3節（PDF 29ページ）', '14の技法のうち、だますことと予測させないことの2つは、攻撃者のいる脅威に固有のものだとします。', 'info', '故障や災害には効かないため、ほかの守りの代わりにはしません。')
        ],
        alts: [{ opt: '通信の異常の検知だけにする', why: '広く見られます。知らせが多くなりやすいので、件数の少ないおとりと組み合わせます。' }], risk: 'おとりの存在を知る人が多いと、効かなくなります。点検の道具が触れて知らせが出ることもあるので、除く相手を決めます。' },
      take: { n: 5, title: '持ち出しは、出口と量の両方で見る', sum: '暗号化されると中身は見えない', decide: '外への通信は決めた出口に絞り、中身の検査と、量・時刻の異常の両方で見ます。',
        why: ['中身の検査は、暗号化されたファイルには効きません。量と時刻は、中身が見えなくても分かります。'],
        basis: [D('sp800-53', 'SC-7(10)', '情報の持ち出しを防ぎ、持ち出せるかどうかを試すよう求めます。', 'must', '防ぐことと試すことの両方が、1つの管理策に入っています。')],
        alts: [{ opt: '外への通信を、すべて断つ', why: '高機密の区画ではこちらにします。通常の業務では、使うサービスを決めて許します。' }], risk: '少しずつ長い期間をかけた持ち出しは、量の異常に出ません。守りたいデータの側で、だれが見たかを残します。' },
      destroy: { n: 6, title: '壊される段階には、戻す手段を置く', sum: '最後のマスを、空けない', decide: '決めた期間は消せない写しを、別の権限と別の場所に置き、年に2回は戻してみます。',
        why: ['この段階まで進むと、防ぐ側の仕組みは止められていることがあります。攻撃者の権限が届かない場所にあるものだけが残ります。'],
        basis: [
          D('sp800-53', 'CP-9(3)', '重要な情報の写しを、本番と同じ場所に置かないよう、別の施設か耐火の入れ物に保管するよう求めます。', 'must', '場所を分けることに、権限を分けることを足しました。'),
          D('sp800-53', 'CP-4', '復旧の計画を試し、結果を見直し、必要なら直すよう求めます。', 'must', '頻度は組織が決めます。年に2回は、本教材の設計です。')
        ],
        alts: [{ opt: '同じ場所に、写しを2つ持つ', why: '故障には早く戻せます。攻撃と災害では、2つとも失うおそれがあります。' }], risk: '写しの中に、攻撃の足場が残っていることがあります。[隔離した場所で確かめてから戻す](functions.html#dat-restore)手順にします。' }
    },
    body: [
      { h: '表の読み方' },
      { ul: ['縦に見て、同じ製品の名前が3つ以上並んだら、その製品が止まった日の表をもう1枚作ります。', '横に見て、「防ぐ」だけが埋まる段階は、気づく仕組みを先に足します。', '「気づく」のマスには、だれが、何分で見るかも書きます。見る人のいない知らせは、空きと数えます。'] }
    ]
  });

  ARCH.sheet({
    id: 'old-isolate', page: 'foundation', chapter: 'review', no: 'A-35',
    title: 'すぐに替えられない古い仕組みは、周りで囲って期限を付ける', short: '古い仕組みの扱い',
    lead: '更新できない{{old|古い基幹機}}に、直接つながせません。人は{{front|入口}}と{{relay|中継}}を通し、ほかのシステムとは{{api|決めた1本}}だけでつなぎます。囲った状態は完成ではなく、{{exc|期限つきの例外}}です。',
    overview: {
      title: '廃止・隔離・受け入れに分ける', decide: '古い仕組みは、まず廃止できるかを決めます。できないものは囲い、囲えないものだけを、期限つきで受け入れます。',
      why: ['「古いから仕方がない」と一括りにすると、廃止できるものまで残ります。3つに分けると、費用をかける相手が決まります。', '古い仕組みに新しい守りを入れるのは難しく、壊すおそれもあります。中を変えずに、周りの通り道を変えるほうが安全です。'],
      basis: [
        D('sp800-53', 'SA-22', '提供元の支援が切れた部品は、取り替えるか、代わりの支援を用意するよう求めます。', 'must', '廃止が先で、残すなら代わりの手当てが要る、という順番の根拠です。'),
        D('sp800-207', '7章・7.2節（PDF 45ページ）', '新しい考え方の業務と、境界で守る業務は、期間を決められないまま共存しうるとします。1つの業務ずつ移す進め方も示します。', 'info', '一度に替えない理由です。共存の間の囲い方は、本教材の設計です。')
      ],
      alts: [{ opt: '丸ごと新しい環境へ移す', why: '古い機器の故障からは離れられます。弱点も一緒に移るので、移した先でも囲いは要ります。' }],
      risk: '囲いは弱点を消しません。囲いの内側の1台が乗っ取られると、古い仕組みに届きます。内側に置くものを、最小にします。'
    },
    figure: { w: 860, h: 440,
      zones: [
        { id: 'z1', x: 8, y: 8, w: 180, h: 424, t: '使う人', ic: 'people' },
        { id: 'z2', x: 262, y: 8, w: 180, h: 424, t: '決めた入口', ic: 'shield_checkmark', tone: 'central' },
        { id: 'z3', x: 516, y: 8, w: 336, h: 280, t: '囲った区画', ic: 'lock_closed', tone: 'dash', item: 'old' },
        { id: 'z4', x: 516, y: 306, w: 336, h: 126, t: '気づく側', ic: 'eye', tone: 'central', tx: 700 }
      ],
      nodes: [
        { id: 'emp', x: 24, y: 48, w: 148, h: 82, t: '社員の端末', ic: 'laptop', p: ['staff'], item: 'front' },
        { id: 'adm', x: 24, y: 178, w: 148, h: 82, t: '管理用の端末', ic: 'laptop_settings', p: 'u-admin', item: 'relay' },
        { id: 'app', x: 24, y: 334, w: 148, h: 82, t: '業務アプリ', s: '新しい側', ic: 'apps', p: 'p-bizapp', item: 'api' },
        { id: 'ztna', x: 278, y: 48, w: 148, h: 82, t: 'アプリ単位の接続', s: '強い認証を足す', ic: 'globe_shield', p: 'p-ztna', item: 'front' },
        { id: 'rel', x: 278, y: 178, w: 148, h: 82, t: '操作の中継', s: '録画する', ic: 'video', p: 'p-relay', item: 'relay' },
        { id: 'gw', x: 278, y: 334, w: 148, h: 82, t: 'API の入口', s: '形と量を検査', ic: 'plug_connected', p: 'p-apigw', item: 'api' },
        { id: 'old', x: 692, y: 113, w: 144, h: 92, t: '古い基幹機', s: '更新できない', ic: 'server', p: 'p-legacy', tone: 'change', item: 'old' },
        { id: 'flow', x: 532, y: 342, w: 144, h: 78, t: '通信の流れの記録', ic: 'data_line', p: 'p-flow', item: 'watch' },
        { id: 'siem', x: 692, y: 342, w: 144, h: 78, t: '横断の検知', ic: 'search_info', p: 'p-siem', item: 'watch' }
      ],
      ifs: {
        use: I('HTTPS', 'biz', '業務の画面の操作', '多要素認証と、端末の証明書', '業務のたび', '古い画面を直接見せず、入口で本人を確かめるためです。'),
        front: I('HTTPS', 'biz', '業務の画面の操作', '入口からの通信だけを許す。古い側が暗号に対応しなければ、区画の中に変換の部品を置く', '業務のたび', '古い側の認証の弱さを、通り道の制限で補うためです。'),
        adm: I('SSH・RDP', 'ctl', '保守の操作', '多要素認証と、作業ごとの承認', '保守のとき', '管理の操作を1か所に集め、録画するためです。'),
        op: I('SSH・RDP', 'ctl', '保守の操作', '保管庫の資格情報を中継が使う。人には見せない', '保守のとき', '古い側の共用の ID を、人に知らせないためです。'),
        api: I('HTTPS', 'biz', '取引と残高などの電文', '相互の証明書と、API ごとの許可', '決めた時刻か、取引のたび', '新しい側から古い側への口を、1本に絞るためです。'),
        call: I('HTTPS', 'biz', '形を確かめた電文', '入口の証明書と、送り元の制限', '決めた時刻か、取引のたび', '予想しない形の電文を、古い側に届かせないためです。'),
        flow: I('IPFIX', 'log', '区画を出入りした相手、量、時刻', '写しを受けるだけで、古い側に部品を入れない', '常時', '古い側に触らずに、ふだんと違う相手に気づくためです。'),
        send: I('syslog', 'log', '通信の流れの記録', 'TLS と証明書', '常時', 'ほかの記録と並べて調べるためです。')
      },
      edges: [
        { from: 'emp', to: 'ztna', kind: 'data', lab: 'HTTPS', if: 'use', item: 'front' },
        { from: 'adm', to: 'rel', kind: 'mgmt', lab: 'RDP', if: 'adm', item: 'relay' },
        { from: 'app', to: 'gw', kind: 'data', lab: 'HTTPS', if: 'api', item: 'api' },
        { from: 'ztna', to: 'old', kind: 'data', lab: 'HTTPS', if: 'front', fp: .5, ts: 't', tp: .5 },
        { from: 'rel', to: 'old', kind: 'mgmt', lab: 'SSH', if: 'op', fp: .25, tp: .5, mid: 610 },
        { from: 'gw', to: 'old', kind: 'data', lab: 'HTTPS', if: 'call', fs: 'r', fp: .5, ts: 'b', tp: .5, via: [[480, 375], [480, 250], [764, 250]] },
        { from: 'z3', to: 'flow', kind: 'mgmt', lab: 'IPFIX', if: 'flow', fs: 'b', ts: 't', fp: .262, tp: .5, item: 'watch' },
        { from: 'flow', to: 'siem', kind: 'mgmt', if: 'send', item: 'watch' }
      ],
      note: '図にない線は、すべて断ちます。古い基幹機から外へ出る通信と、囲いに要る名前解決は省きました。' },
    items: {
      old: { n: 1, title: '3つに分け、残すものだけを囲う', sum: '廃止、隔離、受け入れ', decide: '使う人、代わりの有無、止めたときの損失で3つに分けます。囲った区画の通信は、全部を断ってから許します。',
        why: ['古い仕組みの多くは、使う人が減っています。止めて困る人を確かめるだけで、廃止できるものが見つかります。'],
        basis: [
          D('sp800-53', 'SC-7(21)', '決めた業務を支える部品を、境界の仕組みで切り離すよう求めます。', 'must', '1台ずつの区画にしました。古いものどうしも、つなぎません。'),
          D('sp800-53', 'SC-7(5)', '通信は全部を断ち、例外だけを許すよう求めます。', 'must', '囲いの中と外の、両方の向きに当てます。')
        ],
        alts: [{ opt: '古いものを、1つの区画に集める', why: '区画が少なくて済みます。1台の感染が全部に広がるので、同じ業務の組だけにします。' }], risk: '記録にない通信を断って、業務が止まることがあります。月末と年度末を含めて、流れを見てから断ちます。' },
      front: { n: 2, title: '弱い認証の前に、強い入口を置く', sum: '中を変えずに補う', decide: '社員は、アプリ単位の接続で多要素認証を済ませてから、古い画面に届きます。',
        why: ['古い側がパスワードだけでも、入口を通らなければ画面が出ません。古い側を直さずに、認証を足せます。'],
        basis: [D('sp800-207', '3.4.1 の4項（PDF 30ページ）', '企業のリソースには、判定を通す部品を経ずに届かないようにすべきだとします。', 'should', '古い側にも例外を作らない、という当て方をしました。', { q: 'Enterprise resources should not be reachable without accessing a PEP.' })],
        alts: [{ opt: '仮想の端末の画面から使わせる', why: '専用のソフトが要る古い仕組みでは、こちらにします。端末ごとの費用がかかります。' }], risk: '入口で確かめた人と、古い側の ID は別のものです。共用の ID なら、入口の記録と時刻で結び付けます。' },
      relay: { n: 3, title: '保守は、中継を通して録画する', sum: '共用の ID を、人に見せない', decide: '保守の操作は中継からだけ許し、古い側の資格情報は中継が使います。',
        why: ['古い仕組みには、人ごとの ID を作れないものがあります。だれが操作したかは、中継の側で残すしかありません。'],
        basis: [D('sp800-53', 'AC-17(3)', '遠くからの接続は、許可し、管理している接続の口を通すよう求めます。', 'must', '社内からの保守にも、同じ口を使います。')],
        alts: [{ opt: '機械室の画面だけで操作する', why: '遠くからの攻撃は届きません。夜間の対応が遅れるため、現地に人がいる場合に選びます。' }], risk: '録画は、見る人がいないと役に立ちません。作業の申請と違う操作を、週に1度は抜き出して見ます。' },
      api: { n: 4, title: 'つなぐ口は、1本だけにする', sum: '形の合わない電文は通さない', decide: '新しい側からの通信は API の入口に集め、電文の形、長さ、回数を確かめます。',
        why: ['古い側は、予想しない入力に弱いことがあります。直せないので、届く前に形を確かめます。1本にすれば、移し替えるときの相手も1つで済みます。'],
        basis: [O('理由は、直せない弱点に入力を届かせないためです。ほかの案は、業務アプリごとに直接つなぐ方法です。早く作れますが、廃止のときに全部の線を探すことになります。残るリスクは、この1本が止まると業務が止まることです。入口は2つ以上の場所に置きます。')],
        alts: [{ opt: 'ファイルを、決めた時刻に渡す', why: '即時でなくてよい業務では、こちらのほうが守りやすいです。渡す場所で、形と件数を確かめます。' }], risk: '形が正しい不正な取引は通ります。金額と件数の異常は、業務の側で見ます。' },
      watch: { n: 5, title: '中に部品を入れず、外から見張る', sum: '相手が決まっているので気づきやすい', decide: '区画を出入りする通信の流れを記録し、決めた相手以外が出たら知らせます。',
        why: ['古い機器には、検知の部品を入れられません。通信の相手は決まっているので、流れだけでも異常が目立ちます。'],
        basis: [D('sp800-53', 'SI-4(4)', '出入りする通信の異常の基準を決め、見張るよう求めます。', 'must', '中を見張れない分を、出入りの監視で補います。')],
        alts: [{ opt: '通信の写しを、丸ごと調べる', why: '中身まで見られます。最も重い1台か2台に絞れば、費用に見合います。' }], risk: '決めた相手を経由した攻撃は、流れでは見分けられません。中継と入口の記録と合わせて見ます。' },
      exc: { n: 6, title: '囲いは、期限つきの例外として残す', sum: '廃止の日を、先に決める', decide: '例外の台帳に、持ち主、囲いの中身、廃止の予定日、延ばす条件を載せます。',
        why: ['囲うと、急ぐ理由がなくなります。期限がないと、囲いが何年も残り、中を知る人がいなくなります。'],
        basis: [D('sp800-53', 'CA-5', '弱点を直す計画と節目を作り、決めた頻度で更新するよう求めます。', 'must', '廃止を、直す計画の1つとして扱います。')],
        alts: [{ opt: '提供元と、延長の支援を契約する', why: '更新が続く間は、囲いを軽くできます。費用が年ごとに上がることが多いので、廃止の日と一緒に決めます。' }], risk: '廃止の費用は、次の予算の話になります。囲いを保つ費用も並べて、毎年示します。' }
    },
    body: [
      { h: '3つの分け方' },
      { table: { caption: '上から順に当てはめ、最初に合ったものを選ぶ', cols: ['分け方', '選ぶ条件', '必ずすること'], rows: [
        ['廃止', '使う人がいないか、代わりがある', 'データを残す期間を決め、ID と接続を同じ日に消す'],
        ['隔離', '業務に要るが、通り道を絞れる', '上の図の囲いを作り、廃止の予定日を決める'],
        ['受け入れ', '絞ることもできず、止めると損失が大きい', '業務の責任者が署名し、半年ごとに見直す']
      ] } },
      { h: '架空の例' },
      { p: '架空の製造会社では、支援の切れた受注の機械を3年残すことにしました。使う人は12人、つなぐ相手は会計の1つだけでした。人は入口を通し、会計とは夜間のファイル1本にしました。囲う前に流れを2か月見たところ、だれも知らない相手が2つ見つかり、1つは使われていない点検の道具でした。' },
      { p: 'よくある失敗は、囲いの中に管理の道具や共有のフォルダも入れてしまうことです。囲いの中には、その業務に要るものだけを置きます。' }
    ]
  });
})();
