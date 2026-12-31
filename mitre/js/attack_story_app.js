"use strict";
/* ===== MITRE ATT&CK Enterprise v20.2 — 攻撃ストーリー 2.5D俯瞰ビュー =====
   外部→境界→端末→内部→認証基盤→クラウンジュエル の攻撃経路を、
   レイヤー・攻撃パス・防御ゲート・フェーズで初見理解できるようにする。 */
const DATA = window.__ATTACK_DATA__;
const TACTICS = DATA.tactics.slice().sort((a,b)=>a.order-b.order);
const byOrder = {}; TACTICS.forEach(t=>byOrder[t.order]=t);
const N = TACTICS.length;                 // 15
const $ = s=>document.querySelector(s);
const esc = s=>(s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const tn = tc => tc.name;

/* 6レイヤー（外→内）。色は役割で分ける */
const LAYERS=[
 {i:0,name:'外部圏・インターネット',en:'INTERNET',col:'#f0868f'},
 {i:1,name:'境界・侵入口',en:'EDGE / PERIMETER',col:'#e08a68'},
 {i:2,name:'エンドポイント',en:'ENDPOINT',col:'#bdb7ad'},
 {i:3,name:'内部ネットワーク',en:'INTERNAL NETWORK',col:'#bdb7ad'},
 {i:4,name:'認証基盤 (AD/DC/IdP)',en:'IDENTITY',col:'#d9bd84'},
 {i:5,name:'クラウンジュエル / 業務データ',en:'CROWN JEWELS',col:'#d9bd84'},
];
/* tactic order -> layer index */
const LAYER_OF={1:0,2:0,3:1,4:2,5:2,6:2,7:3,8:3,9:4,10:3,11:3,12:3,13:3,14:5,15:5};

/* 6フェーズ・グルーピング（時間軸） */
const PHASES=[
 {key:'prep', name:'準備',          col:'#bdb7ad', orders:[1,2]},
 {key:'intr', name:'侵入',          col:'#e08a68', orders:[3]},
 {key:'ep',   name:'端末支配',      col:'#bdb7ad', orders:[4,5,6,7,8]},
 {key:'id',   name:'ID侵害',        col:'#d9bd84', orders:[9]},
 {key:'lat',  name:'内部探索・横展開',col:'#8dbe9c', orders:[10,11,12,13]},
 {key:'obj',  name:'目的達成',      col:'#f0868f', orders:[14,15]},
];
const PHASE_OF={}; PHASES.forEach(p=>p.orders.forEach(o=>PHASE_OF[o]=p));

/* 各戦術の物語（公式知識に基づく簡潔記述） */
const NARR={
 TA0043:{now:'攻撃者が標的の公開資産・従業員・技術スタックを外部から調査している。',goal:'侵入口と狙うべき人・システムを特定する。',tel:'公開資産へのスキャン痕跡、OSINT検索、WHOIS/DNS照会、SNS収集（多くは組織の可視範囲外）。'},
 TA0042:{now:'攻撃インフラ（C2・ドメイン・アカウント・マルウェア）を準備・取得している。',goal:'攻撃を実行するための足場と道具立てを整える。',tel:'新規登録ドメイン、フィッシングキット、なりすましアカウント作成（外部脅威インテリで検知）。'},
 TA0001:{now:'フィッシングや公開アプリの脆弱性を突き、境界を越えて最初の足場を得ている。',goal:'標的環境内に最初の実行拠点を確立する。',tel:'メールGWの添付/リンク検知、Web/VPN/Exchangeの認証ログ・例外、初回プロセス生成。'},
 TA0002:{now:'侵害端末上でコマンド/スクリプトや悪性コードを実行している。',goal:'ペイロードを動かし後続の支配につなげる。',tel:'プロセス生成(PowerShell/cmd/wscript)、コマンドライン、親子プロセス、Scriptブロックログ。'},
 TA0003:{now:'再起動や資格情報変更後も足場を維持する常駐機構を仕込んでいる。',goal:'アクセスを失わないよう常駐化する。',tel:'自動起動(Run/サービス/タスク)の作成・変更、レジストリ改変、新規アカウント。'},
 TA0004:{now:'より高い権限（管理者/SYSTEM）を奪い、行動範囲を広げている。',goal:'制限を外し、防御無効化や横展開を可能にする。',tel:'トークン操作、UACバイパス、脆弱ドライバー/サービス悪用、権限付与イベント。'},
 TA0005:{now:'正規の動作に紛れ込み、難読化や偽装で活動を目立たなくしている。防御の仕組み自体は止めない。',goal:'検知される可能性を下げて活動を続ける。',tel:'名前や場所を偽装したファイル、署名済みバイナリの悪用、難読化されたスクリプト、プロセスインジェクション。'},
 TA0112:{now:'セキュリティツール、ログ、監視の仕組みを止めたり改ざんしたりしている。',goal:'防御側が検知・把握・対応できない状態にする。',tel:'AV/EDR の停止、イベントログの消去（ID 1102）、監査設定やファイアウォール設定の変更。'},
 TA0006:{now:'LSASS/SAM や AD から資格情報を窃取している。',goal:'正規資格情報を得て横展開とID基盤の支配につなげる。',tel:'LSASSアクセス、Mimikatz の振る舞い、DCSync/レプリケーション要求、Kerberoast、異常認証。'},
 TA0007:{now:'内部のホスト・アカウント・ネットワーク構成を列挙している。',goal:'価値ある到達点と経路を把握する。',tel:'大量の列挙(net/whoami/AdFind/BloodHound)、LDAP/SMB照会の急増。'},
 TA0008:{now:'窃取資格情報でホスト間を渡り歩いている。',goal:'認証基盤や目的データへ近づく。',tel:'RDP/SMB/WinRM/PsExecの遠隔ログオン、横方向認証、リモートサービス作成。'},
 TA0009:{now:'業務データ・資格情報・知的財産を集約している。',goal:'持ち出しに備え価値ある情報をまとめる。',tel:'大量ファイルアクセス、アーカイブ作成(zip/rar)、共有・メール・クリップボード収集。'},
 TA0011:{now:'内部から外部への制御チャネルを確立し遠隔操作している。',goal:'継続的な指令と段階的攻撃を可能にする。',tel:'既知C2通信、ビーコン周期、DNS/HTTPSトンネル、異常な外向き接続。'},
 TA0010:{now:'集めたデータを外部へ送出している。',goal:'情報を窃取し外部へ移送する。',tel:'大量アップロード/DLP検知、クラウドストレージ送信、異常な外向きデータ量。'},
 TA0040:{now:'暗号化・破壊・改ざん・サービス妨害で可用性/完全性に影響を与えている。',goal:'金銭・妨害・破壊といった最終目的を達成する。',tel:'大量ファイル改名/暗号化、シャドウコピー削除、ランサムノート、サービス停止。'},
};

/* ===== 防御集計 ===== */
function tacDefenses(tc){
  const mit={}, d3={};
  tc.techs.forEach(t=>{ (t.mits||[]).forEach(m=>{ mit[m.id]=mit[m.id]||{id:m.id,name:m.name,n:0}; mit[m.id].n++; });
                        RT.d3list(t.d3).forEach(d=>{ d3[d.id]=d3[d.id]||{id:d.id,name:d.name}; }); });
  const mits=Object.values(mit).sort((a,b)=>b.n-a.n);
  const d3s=Object.values(d3);
  return {mits,d3s,map:RT.mapping(tc.techs)};
}
/* 層に属する戦術の技術のうち、公式の緩和策が1つ以上ある割合。防御の強さではない */
function layerMapping(li){
  return RT.mapping(TACTICS.filter(tc=>LAYER_OF[tc.order]===li).flatMap(tc=>tc.techs));
}
const layerCoverage = li => layerMapping(li).pct;
const GATE_COL = '#bdb7ad';

/* ===== ジオメトリ ===== */
const VW=1180, VH=720, BAND_H=96, GAP=22, Y0=20, LBLW=168;
const PX0=LBLW+58, PX1=VW-40;
const px = o => PX0 + (o-1)/(N-1)*(PX1-PX0);
const bandY = li => Y0 + li*(BAND_H+GAP);
const layerCY = li => bandY(li)+BAND_H/2;
const py = o => layerCY(LAYER_OF[o]);

/* ===== 状態 ===== */
let curStep=0;          // 0=未開始, 1..N=到達済みの最終戦術
let killOn=false, playing=false, selOrder=null, speed=1, playTimer=null;

/* ===== SVG 構築 ===== */
function buildSVG(){
  const s=[];
  s.push(`<svg id="story" viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="攻撃ストーリー 2.5D俯瞰ビュー">`);
  s.push(`<defs>
    <marker id="ah-red" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0,0 L6.5,3 L0,6 Z" fill="#f0868f"/></marker>
    <marker id="ah-dim" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0,0 L6.5,3 L0,6 Z" fill="#928b81"/></marker>
    <linearGradient id="bandg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#32302d" stop-opacity=".55"/><stop offset="1" stop-color="#1f1e1d" stop-opacity=".25"/></linearGradient>
  </defs>`);
  /* layers (2.5D: band + left depth face) */
  LAYERS.forEach(L=>{
    const y=bandY(L.i), x=LBLW+10, w=VW-30-x;
    s.push(`<g class="layerband" data-layer="${L.i}">`);
    // depth face (left isometric strip)
    s.push(`<path d="M${x},${y} l-14,10 l0,${BAND_H} l14,-10 Z" fill="${L.col}" opacity=".14"/>`);
    s.push(`<rect x="${x}" y="${y}" width="${w}" height="${BAND_H}" rx="14" fill="url(#bandg)" stroke="${L.col}" stroke-opacity=".34"/>`);
    s.push(`<rect x="${x}" y="${y}" width="5" height="${BAND_H}" rx="2.5" fill="${L.col}" opacity=".75"/>`);
    // label block
    s.push(`<text x="14" y="${y+34}" font-size="${[...L.name].length>13?11:12.5}" font-weight="700" fill="${L.col}">${esc(L.name)}</text>`);
    s.push(`<text x="14" y="${y+54}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9.5" fill="#aaa398" letter-spacing="1">L${L.i} · ${L.en}</text>`);
    const cov=layerCoverage(L.i);
    s.push(`<text x="14" y="${y+74}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9.5" fill="#aaa398">緩和策の対応 ${cov}%</text>`);
    s.push(`</g>`);
  });
  /* defense gates between layers (0-1 .. 4-5) */
  for(let g=0; g<5; g++){
    const yMid=bandY(g)+BAND_H+GAP/2;
    const gx0=LBLW+30, gx1=VW-50;
    const cov=layerCoverage(g+1);  // gate protects the inner layer below
    const col=GATE_COL;
    s.push(`<g class="gate" data-gate="${g}" style="cursor:pointer">`);
    s.push(`<line x1="${gx0}" y1="${yMid}" x2="${gx1}" y2="${yMid}" stroke="${col}" stroke-width="2" opacity=".5"/>`);
    // shield emblem + bar
    const ex=gx1-150;
    s.push(`<g transform="translate(${ex},${yMid})">
      <rect x="0" y="-11" width="150" height="22" rx="11" fill="#1f1e1d" stroke="${col}" stroke-opacity=".5"/>
      <text x="11" y="4" font-size="12">🛡</text>
      <rect x="30" y="-4" width="74" height="8" rx="4" fill="rgba(250,249,245,.16)"/>
      <rect x="30" y="-4" width="${(74*cov/100).toFixed(1)}" height="8" rx="4" fill="${col}"/>
      <text x="112" y="4" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10" fill="#d6d3ce">${cov}%</text></g>`);
    s.push(`<text x="${gx0+4}" y="${yMid-2.5}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9.5" fill="${col}">防御ゲート G${g} → L${g+1}</text>`);
    s.push(`</g>`);
  }
  /* attack path segments (order o -> o+1) */
  s.push(`<g id="paths"></g>`);
  /* kill-chain spine overlay (hidden until toggled) */
  s.push(`<path id="spine" d="" fill="none" stroke="#f0868f" stroke-width="7" stroke-linecap="round" opacity="0"/>`);
  /* pins */
  s.push(`<g id="pins"></g>`);
  s.push(`</svg>`);
  $('#scanvas').insertAdjacentHTML('afterbegin', s.join(''));
  drawPathsAndPins();
  buildSpine();
  // gate clicks
  document.querySelectorAll('#story .gate').forEach(g=>g.addEventListener('click',()=>showGate(+g.dataset.gate)));
  document.querySelectorAll('#story .layerband').forEach(g=>g.addEventListener('click',()=>showGate(Math.max(0,+g.dataset.layer-1))));
}

function segState(o2){ // state of segment whose head is order o2
  if(curStep===0) return 'preview';
  if(o2<=curStep) return 'done';
  if(o2===curStep+1) return 'cur';
  return 'future';
}
function pinState(o){
  if(curStep===0) return 'idle';
  if(o<curStep) return 'done';
  if(o===curStep) return 'cur';
  return 'future';
}
/* 長い戦術名は隣のピンと重なるため2行に分ける */
function pinLabel(name,x,y){ const i=name.indexOf('＆'); if(i<0) return esc(name);
  return `<tspan x="${x}" y="${y-34}">${esc(name.slice(0,i+1))}</tspan><tspan x="${x}" y="${y-22}">${esc(name.slice(i+1))}</tspan>`; }
function drawPathsAndPins(){
  // paths
  let pg='';
  for(let o=1;o<N;o++){
    const a=[px(o),py(o)], b=[px(o+1),py(o+1)];
    const st=segState(o+1);
    let col='#f0868f',op=.5,w=2.4,dash='0',mk='url(#ah-red)';
    if(st==='preview'){ op=.42; w=2.2; }
    else if(st==='done'){ op=.9; w=3; }
    else if(st==='cur'){ op=1; w=4.4; }
    else { col='#928b81'; op=.35; w=1.8; dash='6 6'; mk='url(#ah-dim)'; }
    // gentle curve via quadratic for readability
    const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2 - Math.min(26,Math.abs(b[1]-a[1])*0.25);
    pg+=`<path class="seg${o}" d="M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}" fill="none" stroke="${col}" stroke-width="${w}" stroke-opacity="${op}" stroke-dasharray="${dash}" stroke-linecap="round" marker-end="${mk}"/>`;
  }
  $('#paths').innerHTML=pg;
  // pins
  let pn='';
  TACTICS.forEach(tc=>{
    const o=tc.order, x=px(o), y=py(o), st=pinState(o), ph=PHASE_OF[o];
    let fill='#2a2826', stroke=ph.col, r=15, ring='';
    if(st==='done'){ fill='rgba(240,134,143,.20)'; stroke='#f0868f'; }
    else if(st==='cur'){ fill='rgba(240,134,143,.30)'; stroke='#f0868f'; ring=`<circle cx="${x}" cy="${y}" r="${r+6}" fill="none" stroke="#f0868f" stroke-width="1.6"><animate attributeName="r" values="${r+4};${r+9};${r+4}" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/></circle>`; }
    else if(st==='future'){ stroke='#5b564f'; }
    const sel=selOrder===o?`<circle cx="${x}" cy="${y}" r="${r+4}" fill="none" stroke="#e08a68" stroke-width="1.6"/>`:'';
    pn+=`<g class="pin" data-order="${o}" style="cursor:pointer">${ring}${sel}
      <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <text x="${x}" y="${y+4}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10" fill="${st==='future'?'#928b81':'#faf9f5'}">${o}</text>
      <text x="${x}" y="${y-22}" text-anchor="middle" font-size="11" font-weight="700" fill="${st==='future'?'#aaa398':'#faf9f5'}">${pinLabel(tn(tc),x,y)}</text>
      <text x="${x}" y="${y+30}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="8.5" fill="#aaa398">${tc.id}</text></g>`;
  });
  $('#pins').innerHTML=pn;
  document.querySelectorAll('#story .pin').forEach(p=>p.addEventListener('click',()=>{ selectTactic(+p.dataset.order); }));
}
function buildSpine(){
  // canonical shortest route to crown jewels (one representative per traversed layer)
  const route=[3,4,9,11,15]; // 初期アクセス→実行→資格情報→横展開→影響
  window.__SPINE_ROUTE__=route;
  let d=`M${px(route[0])},${py(route[0])}`;
  for(let i=1;i<route.length;i++){ const o=route[i],p=route[i-1];
    const mx=(px(p)+px(o))/2, my=(py(p)+py(o))/2 - 30;
    d+=` Q${mx},${my} ${px(o)},${py(o)}`; }
  $('#spine').setAttribute('d',d);
}

/* ===== 右ペイン ===== */
function selectTactic(o){ selOrder=o; renderPane(o); drawPathsAndPins(); markTimeline(); revealPin(o); }
/* 狭い画面では図をスクロールして見せるので、選んだ戦術を中央に寄せる */
function revealPin(o){ const c=$('#scanvas'); if(c.scrollWidth<=c.clientWidth) return;
  const k=$('#story').getBoundingClientRect().width/VW;
  c.scrollTo({left:px(o)*k-c.clientWidth/2, top:py(o)*k-c.clientHeight/2, behavior:'smooth'}); }
function renderPane(o){
  const tc=byOrder[o], ph=PHASE_OF[o], L=LAYERS[LAYER_OF[o]], d=tacDefenses(tc), nr=NARR[tc.id]||{};
  const _rep=tc.techs.find(t=>t.type==='Technique')||tc.techs[0]; const repId=_rep?_rep.id:'';
  const st=pinState(o);
  const stTxt=st==='done'?'侵害済み':st==='cur'?'現在地':st==='future'?'未到達':'—';
  let h=`<div class="pe" style="--accent:${ph.col}">${tc.id} · ${esc(ph.name)}フェーズ · ${esc(L.name)}</div>
   <h2>${esc(tn(tc))}</h2>
   <div class="psub">状態：<b style="color:${st==='cur'?'#f0868f':st==='done'?'#f5d7da':'var(--ink2)'}">${stTxt}</b> ／ ${tc.techs.length} 技術 ・ 公式の緩和策あり ${d.map.mapped}（${d.map.pct}%）</div>
   <div class="sect now"><h3><span class="ic">⚡</span>何が起きているか</h3><p>${esc(nr.now||tc.desc||'')}</p></div>
   <div class="sect goal"><h3><span class="ic">🎯</span>攻撃者の狙い</h3><p>${esc(nr.goal||'')}</p></div>
   <div class="sect tel"><h3><span class="ic">📡</span>見えるログ・テレメトリ</h3><p>${esc(nr.tel||'')}</p></div>
   <div class="sect def"><h3><span class="ic">🛡</span>対応する緩和策（件数の多い順）</h3>`;
  if(d.mits.length){ h+=`<div class="deflist">`+d.mits.slice(0,6).map(m=>`<div class="defrow"><span class="id">${esc(m.id)}</span><span class="nm">${esc(m.name)}</span></div>`).join('')+`</div>`; }
  else h+=`<p>${RT.noMitigation()}</p>`;
  if(d.map.none) h+=`<p class="defnote">この戦術の ${d.map.none} 技術には、公式の予防策が示されていません。検知で補います。</p>`;
  if(d.map.preOnly) h+=`<p class="defnote">${d.map.preOnly} 技術は M1056「侵害前の対策」だけが対応します。公式の説明では、予防策で緩和しにくい技術です。</p>`;
  if(d.d3s.length){ h+=`<div class="d3wrap"><div class="lbl">D3FEND 防御技術（抜粋）</div><div class="chiprow">`+d.d3s.slice(0,6).map(x=>`<span class="chip">${esc(x.id)} ${esc(x.name)}</span>`).join('')+`</div></div>`; }
  h+=`</div>`;
  h+=`<div class="xjumprow"><button class="xjump toMap" onclick="XLINK.go('map','${tc.id}')">🗺 マップで戦術を見る</button>${repId?`<button class="xjump toModel" onclick="XLINK.go('models','${repId}')">🖼 攻撃モデル図</button>`:''}</div>`;
  // secondary: technique list
  h+=`<details class="techs"><summary>この戦術の技術一覧（${tc.techs.filter(t=>t.type==='Technique').length} 技術／副次）</summary><div class="tlist">`+
     tc.techs.filter(t=>t.type==='Technique').map(t=>`<div class="ti" onclick="XLINK.go('models','${t.id}')" style="cursor:pointer;display:flex;align-items:center;gap:6px" title="攻撃モデル図を見る"><span class="tid">${esc(t.id)}</span><b>${esc(t.name)}</b>${t.mits.length?'':'<span class="nomark">緩和策なし</span>'}<span style="margin-left:auto;opacity:.6">🖼</span></div>`).join('')+
     `</div></details>`;
  $('#spane').innerHTML=h;
}
function showGate(g){
  const protectedLayer=LAYERS[g+1], lm=layerMapping(g+1), cov=lm.pct;
  // tactics in that protected layer
  const tacs=TACTICS.filter(tc=>LAYER_OF[tc.order]===g+1);
  const mitAgg={};
  tacs.forEach(tc=>tc.techs.forEach(t=>(t.mits||[]).forEach(m=>{mitAgg[m.id]=mitAgg[m.id]||{id:m.id,name:m.name,n:0};mitAgg[m.id].n++;})));
  const mits=Object.values(mitAgg).sort((a,b)=>b.n-a.n).slice(0,7);
  const col=GATE_COL;
  let h=`<div class="pe" style="--accent:${col}">DEFENSE GATE G${g} → L${g+1}</div>
   <h2>防御ゲート：${esc(protectedLayer.name)}</h2>
   <div class="psub">この層の ${lm.n} 技術のうち、公式の緩和策があるのは ${lm.mapped}（${cov}%）</div>
   <div class="weakbox"><h3>緩和策の対応づけ率</h3>
     <div class="gate"><span>対応</span><div class="bar"><i style="width:${cov}%;background:${col}"></i></div><span>${cov}%</span></div>
     <div class="reach">この層に属する戦術：${tacs.map(t=>esc(tn(t))).join(' / ')}</div></div>
   <div class="sect def"><h3><span class="ic">🛡</span>この層の技術に対応する主な緩和策</h3>`;
  h+= mits.length?`<div class="deflist">`+mits.map(m=>`<div class="defrow"><span class="id">${esc(m.id)}</span><span class="nm">${esc(m.name)}</span></div>`).join('')+`</div>`:`<p>公式の緩和策がありません。</p>`;
  h+=`</div><div class="hintline">割合は、公式のデータに緩和策の対応が載っているかどうかを数えたものです。自社の防御の強さや、破られやすさは示しません。公式の緩和策がない ${lm.none} 技術は、検知で補います。</div>`;
  $('#spane').innerHTML=h; selOrder=null; drawPathsAndPins();
}

/* ===== 最短路（クラウンジュエルへ） ===== */
function toggleKill(){
  killOn=!killOn; const b=$('#btnKill'); b.classList.toggle('on',killOn);
  $('#spine').setAttribute('opacity',killOn?'0.95':'0');
  if(killOn) renderShortest(); else if(selOrder) renderPane(selOrder);
}
function renderShortest(){
  const route=window.__SPINE_ROUTE__||[3,4,9,11,15];
  // gates crossed by spine: from layer of route[i] to route[i+1]
  const crossed=new Set();
  for(let i=0;i<route.length-1;i++){ const la=LAYER_OF[route[i]], lb=LAYER_OF[route[i+1]];
    const lo=Math.min(la,lb), hi=Math.max(la,lb); for(let g=lo;g<hi;g++) crossed.add(g); }
  const gates=[...crossed].sort((a,b)=>a-b).map(g=>({g,m:layerMapping(g+1),layer:LAYERS[g+1].name}));
  const least=[...gates].sort((a,b)=>a.m.pct-b.m.pct)[0];
  const steps=route.map(o=>`${byOrder[o].id} ${tn(byOrder[o])}`).join(' → ');
  let h=`<div class="pe" style="--accent:#f0868f">SHORTEST PATH TO CROWN JEWELS</div>
   <h2>クラウンジュエルへの最短路</h2>
   <div class="psub">外部足場から業務データ到達まで <b style="color:#f0868f">${route.length} ホップ</b></div>
   <div class="weakbox"><h3>経路と、各層の緩和策の対応づけ</h3>
     <div class="reach"><b style="color:#f5d7da">経路の例</b>：${esc(steps)}。<br>境界(L1)からエンドポイント(L2)で実行権を得て、認証基盤(L4)で資格情報を奪取、横展開(L3)を経てデータ層(L5)へ到達する、典型的な流れの一例です。</div>`;
  gates.forEach(g=>{
    h+=`<div class="gate"><span style="min-width:128px">G${g.g}→L${g.g+1} ${esc(g.layer)}</span><div class="bar"><i style="width:${g.m.pct}%;background:${GATE_COL}"></i></div><span>${g.m.pct}%</span></div>`; });
  h+=`</div>`;
  if(least) h+=`<div class="sect now"><h3>対応づけが最も少ない層</h3><p><b>${esc(least.layer)}（L${least.g+1}）</b>：${least.m.n} 技術のうち ${least.m.none} に公式の緩和策がありません。この層は、ログの収集と検知で補う割合が大きくなります。</p></div>`;
  h+=`<div class="hintline">太い赤線が経路の例です。割合は公式の緩和策がある技術の割合で、防御の強さではありません。対策の優先順位は、自社の構成とログの状況を確かめて決めます。</div>`;
  $('#spane').innerHTML=h;
}

/* ===== タイムライン（フェーズ・グルーピング） ===== */
function buildTimeline(){
  let h='';
  PHASES.forEach(p=>{
    h+=`<div class="phase" style="--pc:${p.col}"><div class="ph-h"><span class="pn"></span>${esc(p.name)}</div><div class="tacs">`;
    p.orders.forEach(o=>{ const tc=byOrder[o];
      h+=`<button class="tac-chip" data-order="${o}"><span class="tid">${tc.id}</span><span class="tnm">${esc(tn(tc))}</span></button>`; });
    h+=`</div></div>`;
  });
  $('#stimeline').innerHTML=h;
  document.querySelectorAll('#stimeline .tac-chip').forEach(b=>b.addEventListener('click',()=>{ pause(); focusStep(+b.dataset.order); selectTactic(+b.dataset.order); }));
}
function markTimeline(){
  document.querySelectorAll('#stimeline .tac-chip').forEach(b=>{ const o=+b.dataset.order;
    b.classList.toggle('done', curStep>0 && o<curStep);
    b.classList.toggle('cur', o===curStep || o===selOrder);
  });
}

/* ===== 再生・ステップ ===== */
function focusStep(o){ curStep=o; selOrder=o; drawPathsAndPins(); renderPane(o); markTimeline(); updateNow(); revealPin(o); }
function updateNow(){ if(curStep===0){ $('#snow').innerHTML='<span class="ph">READY</span> 再生ボタンで攻撃シナリオを開始'; return; }
  const tc=byOrder[curStep], ph=PHASE_OF[curStep];
  $('#snow').innerHTML=`<span class="ph">${tc.id} · ${esc(ph.name)}</span> <b>${esc(tn(tc))}</b>`; }
function play(){ if(curStep>=N){ rewind(); } playing=true; $('#btnPlay').textContent='⏸'; if(curStep<1) focusStep(1);
  clearInterval(playTimer); playTimer=setInterval(()=>{ if(curStep<N){ focusStep(curStep+1); } else { pause(); } }, 2200/speed); }
function pause(){ playing=false; $('#btnPlay').textContent='▶'; clearInterval(playTimer); }
function togglePlay(){ playing?pause():play(); }
function stepFwd(){ pause(); focusStep(Math.min(N,(curStep||0)+1)); }
function stepBack(){ pause(); focusStep(Math.max(1,(curStep||1)-1)); }
function rewind(){ pause(); curStep=0; selOrder=null; drawPathsAndPins(); markTimeline(); updateNow();
  $('#spane').innerHTML=introPane(); }

/* ===== 3D 自由視点（副次） ===== */
function open3D(){ const o=$('#free3d'); if(!$('#free3dFrame').src) $('#free3dFrame').src='topology-3d-free.html'; o.classList.add('show'); }
function close3D(){ $('#free3d').classList.remove('show'); }

function introPane(){
  return `<div class="pe" style="--accent:#e08a68">ATT&CK ENTERPRISE v${esc(DATA.meta.version)} · ATTACK STORY</div>
   <h2>攻撃ストーリーを読む</h2>
   <div class="psub">外部 → 境界 → 端末 → 内部 → 認証基盤 → クラウンジュエル</div>
   <div class="sect tel"><h3><span class="ic">▶</span>使い方</h3><p>赤い<b style="color:#f0868f">攻撃パス</b>が攻撃者の進行を表します。下部タイムライン（フェーズ別）か各ピンをクリックすると、その戦術で「何が起きているか／狙い／見えるログ／対応する緩和策」が右に表示されます。<b>▶ 再生</b>で侵害の進行（侵害済み・現在地・未到達）を順に追えます。</p></div>
   <div class="sect goal"><h3><span class="ic">🛡</span>防御ゲート</h3><p>レイヤー間の<b>ゲート</b>に出る割合は、次の層の技術のうち、公式の緩和策が1つ以上あるものの割合です。防御の強さは示しません。クリックすると内訳を表示します。</p></div>
   <div class="sect now"><h3><span class="ic">⚡</span>最短路</h3><p><b>クラウンジュエルへの最短路</b>ボタンで、業務データへ到達する主攻撃パスと、その経路上で緩和策の対応づけが最も少ない層を表示します。</p></div>
   <div class="hintline">3D自由視点・階層ツリー・技術詳細は副次機能です（上部「🧊 3D自由視点」）。まずは攻撃経路の理解を優先してください。</div>`;
}

function init(){
  buildSVG(); buildTimeline(); updateNow();
  $('#spane').innerHTML=introPane();
  $('#btnKill').onclick=toggleKill;
  $('#btn3D').onclick=open3D; $('#free3dClose').onclick=close3D;
  $('#btnPlay').onclick=togglePlay; $('#btnFwd').onclick=stepFwd; $('#btnBack').onclick=stepBack; $('#btnRewind').onclick=rewind;
  document.querySelectorAll('#sxport .seg button').forEach(b=>b.onclick=()=>{ speed=+b.dataset.s;
    document.querySelectorAll('#sxport .seg button').forEach(x=>x.classList.toggle('on',x===b)); if(playing){pause();play();} });
  document.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'){stepFwd();e.preventDefault();}
    else if(e.key==='ArrowLeft'){stepBack();e.preventDefault();}
    else if(e.key===' '){togglePlay();e.preventDefault();}
    else if(e.key==='Escape'){ close3D(); }
    else if(e.key.toLowerCase()==='k'){ toggleKill(); }
  });

  // 統合ビューア内では、入れ子の3D自由視点が送る goModel を上位(viewer)へ転送し横断ジャンプを維持
  window.addEventListener('message',function(e){ var d=e.data||{};
    if(d&&d.type==='goModel'&&window.parent&&window.parent!==window){ try{ window.parent.postMessage(d,'*'); }catch(_){} } });
  // 相互連関：ディープリンク受領フック（戦術ID/技術ID → 該当戦術を選択）
  window.__gotoId=function(id){
    for(var i=0;i<TACTICS.length;i++){ if(TACTICS[i].id===id){ selectTactic(TACTICS[i].order); return; } }
    for(var j=0;j<TACTICS.length;j++){ if(TACTICS[j].techs.some(function(t){return t.id===id;})){ selectTactic(TACTICS[j].order); return; } }
  };
  if(window.XLINK) XLINK.ready();
}
if(document.readyState!=='loading') init(); else document.addEventListener('DOMContentLoaded',init);
