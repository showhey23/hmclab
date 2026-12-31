/* core.js — データの登録口と、共通の定義（章・特性の軸）。
   データファイル（js/data/*.js）より先に読み込む。書き方は ../README.md。 */
window.ARCH = (() => {
  const docs = {}, sheets = [], industries = [], problems = [], icons = {}, protos = {};
  let map = null;

  const chapters = {
    foundation: [
      { id: 'principles', name: '分担の考え方', about: '中央と各社の、どちらが何を持つか' },
      { id: 'whole', name: '全体の構成', about: '利用者からリソースまでと、管理の経路' },
      { id: 'common', name: 'オンプレとクラウド', about: '共通の構成を、観点ごとに拡大して見る' },
      { id: 'group', name: 'データと連携', about: '一次情報がどこで生まれ、どう流れるか' },
      { id: 'review', name: '点検と評価', about: '設計を記録し、攻撃の道と段階で抜けを探す' }
    ],
    functions: [
      { id: 'identity', name: 'ID 台帳', about: 'だれが在籍し、何を使えるか', parts: ['iga', 'idp', 'ciam', 'fed'] },
      { id: 'authn', name: '認証', about: '本人と端末を確かめる', parts: ['idp', 'fed', 'ciam', 'm2m', 'devid', 'staff', 'vendor', 'admin', 'cust'] },
      { id: 'authz', name: '認可', about: '許すかどうかを決め、強制する', parts: ['policy', 'idp', 'pamok', 'sase', 'vdi', 'pam', 'pub'] },
      { id: 'detect', name: '監視と対応', about: '気づき、止め、調べる', parts: ['relay', 'siem', 'soar', 'tip', 'd-tell', 'd-act', 'r-soc', 's-end', 's-net'] },
      { id: 'protect', name: '端末・クラウド・通信', about: '設定をそろえ、通り道を守る', parts: ['staff', 's-end', 's-cloud', 'sase', 'b2b', 'pub', 'cloud', 'b-mng'] },
      { id: 'exposure', name: '資産と脆弱性', about: '弱いところを先に見つけて直す', parts: ['asset', 's-weak', 's-saas', 's-cloud', 's-dev', 'd-act'] },
      { id: 'data', name: 'データと復旧', about: '持ち出しを防ぎ、壊れても戻す', parts: ['datap', 's-net', 'sase', 'b-key', 'b-bcp', 'special'] },
      { id: 'usecase', name: '組み合わせと導入', about: '買収・侵害・導入の順序', parts: [] }
    ]
  };

  /* 事業の特性の軸。lv：3 最優先、2 重い、1 標準、0 当てはまらない */
  const axes = [
    { id: 'avail', name: '可用性', q: '止まると、どれだけ早く被害が出るか',
      what: '数分から数時間の停止で、社会や事業に大きな影響が出るほど高くします。',
      design: '切れても動く認証と判定、離れた拠点への切り替え、配布を段階に分けることが効きます。自動の隔離は、かえって止める原因になるので範囲を絞ります。', parts: ['special', 'idp', 'b-bcp', 'b-mng', 'pub'] },
    { id: 'integ', name: '完全性', q: '書き換えられると、どれだけ取り返しがつかないか',
      what: '金額・指令・記事・記録などが改ざんされたとき、訂正しても影響が残るほど高くします。',
      design: '別の人の承認、署名、書き換えられない記録、出す前と出した後の照合が効きます。', parts: ['special', 'm2m', 'devgw', 'b-log', 'siem'] },
    { id: 'conf', name: '機密性', q: '漏れると、どれだけ取り返しがつかないか',
      what: '設計情報や未公表の情報のように、漏れたら回収できず、価値そのものが失われるほど高くします。',
      design: '区画をネットワークごと分け、画面転送で入り、認証と鍵を区画の中に置くことが効きます。', parts: ['special', 'vdi', 'vendor', 'b-key', 's-net'] },
    { id: 'safety', name: '人の安全', q: '侵害が、人のけがや命につながるか',
      what: '設備・機体・医療機器の誤った動きが、人に危害を与えうるほど高くします。',
      design: '安全の仕組みを制御や IT から独立させます。守るための遮断が危険を生まないかを、先に確かめます。', parts: ['ot', 'otgw', 'special', 'field'] },
    { id: 'rt', name: 'リアルタイム性', q: '数ミリ秒から数秒の遅れを、許せるか',
      what: '制御や生放送、取引のように、遅れた結果に価値がない処理があるほど高くします。',
      design: '通信に割り込む検査を減らし、判定を手元に置きます。監視は写しを取って行います。', parts: ['ot', 's-ot', 'special', 'sase'] },
    { id: 'b2b', name: '外部との接続', q: '取引先の機器やシステムと、どれだけつながるか',
      what: '相手の規則に従う接続や、多数の取引先・委託先との接続が事業の前提になるほど高くします。',
      design: '外とつなぐ区画を分け、相手ごとに認証と範囲を決めます。相手が侵害されたときに切る手順も用意します。', parts: ['ext', 'vendor', 'm2m', 'fed', 'b2b', 'pam', 'd-out'] },
    { id: 'reg', name: '規制', q: '法令や当局の求めが、設計をどれだけ縛るか',
      what: '事前の審査、報告の期限、データの置き場所など、設計を直接決める規制があるほど高くします。',
      design: '記録を残す場所と期間、報告に要る情報の取り方を、最初の設計に入れます。', parts: ['riskm', 'b-log', 'siem', 'd-out', 'r-audit', 'r-out', 'b-gov'] },
    { id: 'ot', name: 'OT', q: '物を動かす設備を、ネットワークで制御しているか',
      what: '工場・発電・運行・ビルなど、設備を監視し制御する仕組み（OT）が事業の中心にあるほど高くします。',
      design: '産業用 DMZ で IT と分け、受動の監視と許可リストを使います。パッチは計画停止に合わせます。', parts: ['field', 'devid', 'otgw', 'ot', 's-ot'] },
    { id: 'remote', name: '手が届かない資産', q: '壊れたり侵されたりしたとき、現地で直せるか',
      what: '軌道上・海上・山間・顧客の手元のように、人が行けない、行くのに日数がかかる資産が多いほど高くします。',
      design: '機器自身で検証し、異常なら安全な状態に入り、元の版へ戻れるようにします。鍵も遠くから替えられるようにします。', parts: ['field', 'devid', 'otgw', 'ot', 'b-key'] },
    { id: 'pii', name: '大量の個人情報', q: '一度の侵害で、何人の情報が漏れるか',
      what: '会員・患者・契約者など、多数の人の情報を1か所に集めるほど高くします。',
      design: '顧客の認証を社員と分け、取り出せる件数を絞り、大量の読み出しを検知します。', parts: ['cust', 'ciam', 'pub', 'datap', 's-net'] }
  ];
  /* 渡すものの種類。線の札の色と形に使う。全体の論理構成図と各図面で共通 */
  const kinds = {
    biz: { name: '業務のデータ', what: '人や取引先が使う業務の中身' },
    id: { name: '認証と許可', what: 'だれかの確認、許すかの判定、その期限' },
    ctl: { name: '設定・指示・鍵', what: '設定、止める指示、鍵と更新の配布' },
    log: { name: '記録と警報', what: '操作と通信の記録、そこから出た警報' },
    info: { name: '弱点・脅威・報告', what: '見つけた弱点、社外の情報、人への報告' }
  };
  /* 要求の強さ。原文の助動詞をそのまま分類する */
  const forces = {
    must: ['しなければならない', 'shall・must と、管理策の命令の文'], need: ['必要とする', '任意の手引きの「必要がある」「しなければならない」。法令の義務ではない'], should: ['すべき', 'should'], may: ['してよい', 'may・can'], info: ['要求ではない', '説明・定義・例']
  };
  const levels = ['当てはまらない', '標準', '重い', '最優先'];

  const no = (msg) => { problems.push(msg); console.warn('[ARCH] ' + msg); };

  /* 記載箇所の URL を、書いてある場所の名前（at）から作る。u を書けば、それを使う */
  const cprt = 'https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_53_5_2_0/home?element=';
  function whereUrl(b) {
    const d = docs[b.doc]; if (!d) return null;
    if (b.u) return b.u;
    if (b.sec) return d.url + '#' + b.sec;
    if (d.ctl) { const m = /^([A-Z]{2})-(\d+)(?:\((\d+)\))?/.exec(b.at || ''); return m ? cprt + m[1] + '-' + m[2].padStart(2, '0') + (m[3] ? '(' + m[3].padStart(2, '0') + ')' : '') : null; }
    if (d.pdf) { const m = /PDF (\d+)/.exec(b.at || ''); return m ? d.pdf + '#page=' + m[1] : null; }
    return d.direct ? d.url : null;
  }

  return {
    chapters, axes, levels, kinds, forces, sheets, industries, problems, icons, protos, whereUrl,
    docList: docs,
    get map() { return map; },
    /* 全体の論理構成図。部品の id と名前は、ほかの図の p と照らす */
    setMap(m) {
      map = m; m.at = {};
      const lineOf = ([from, to, lab, dt, d, a, f, w, dir]) => ({ id: `line-${from}-${to}`, from, to, lab, dt, d, a, f, w, dir });
      m.edges = m.edges.map(lineOf); m.back.forEach(b => b.id = 'line-back-' + b.to);
      const add = (id, o) => { if (m.at[id]) no(`全体図の id ${id} が重複`); m.at[id] = o; };
      for (const c of [...m.cols, m.band]) for (const f of c.frames) {
        f.col = c; add(f.id, { frame: f, name: f.t });
        f.parts = f.parts.map(([id, t, s, aka]) => ({ id, t, s, aka: aka || '', frame: f }));
        f.parts.forEach(p => add(p.id, { frame: f, part: p, name: p.t }));
      }
    },
    addIcons(o) { Object.assign(icons, o); },
    addProtos(o) { Object.assign(protos, o); },
    /* 出典の登録。同じ id を2回登録するときは、中身を同じにする */
    docs(o) {
      for (const [k, v] of Object.entries(o)) {
        if (docs[k] && docs[k].url !== v.url) no(`出典 ${k} の URL が登録ごとに違う`);
        docs[k] = v;
      }
    },
    sheet(s) {
      if (sheets.some(x => x.id === s.id)) no(`図面 id ${s.id} が重複`);
      sheets.push(s);
    },
    industry(i) {
      if (industries.some(x => x.id === i.id)) no(`事業 id ${i.id} が重複`);
      for (const a of axes) if (!i.axes?.[a.id]) no(`${i.id} に軸 ${a.id} の判断がない`);
      industries.push(i);
    },
    problem: no
  };
})();
