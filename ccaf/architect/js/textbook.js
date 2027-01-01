
document.addEventListener('click',function(e){
  var bt=e.target.closest('.scn-toggle'); if(!bt)return;
  var scn=bt.closest('.scn'); if(scn){scn.classList.toggle('done');
    bt.textContent=scn.classList.contains('done')?'解説を閉じる':'解答・解説を見る';}
});
(function(){
  var bar=document.getElementById('bar');
  var tabs=[].slice.call(document.querySelectorAll('.dtab'));
  var domains=[].slice.call(document.querySelectorAll('.domain'));
  function appbarH(){return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--appbar'))||64;}
  function activeDomain(){for(var i=0;i<domains.length;i++){if(domains[i].classList.contains('active'))return domains[i];}return null;}
  function onScroll(){
    var dom=activeDomain(); if(!dom)return;
    var h=document.documentElement.scrollHeight-window.innerHeight;
    var pct=h>0?Math.min(1,window.scrollY/h):0;
    if(bar)bar.style.width=(pct*100)+'%';
    var progi=dom.querySelector('.rprog .track>i');
    var progtxt=dom.querySelector('.rprog>span');
    if(progi)progi.style.width=(pct*100)+'%';
    if(progtxt)progtxt.textContent='読了 '+Math.round(pct*100)+'%';
    var navlinks=[].slice.call(dom.querySelectorAll('.rnav a'));
    var mid=window.scrollY+window.innerHeight*0.32;var idx=0;
    navlinks.forEach(function(a,i){var s=document.querySelector(a.getAttribute('href'));if(s){var top=s.getBoundingClientRect().top+window.scrollY;if(top<=mid)idx=i;}});
    navlinks.forEach(function(a,i){a.classList.toggle('active',i===idx);});
    try{localStorage.setItem('ccaf-scroll-'+dom.dataset.domain,window.scrollY);}catch(e){}
  }
  function activate(n,restore){
    domains.forEach(function(d){d.classList.toggle('active',+d.dataset.domain===n);});
    tabs.forEach(function(t){t.classList.toggle('active',+t.dataset.go===n);});
    try{localStorage.setItem('ccaf-domain',n);}catch(e){}
    var y=0;if(restore){try{y=+localStorage.getItem('ccaf-scroll-'+n)||0;}catch(e){}}
    window.scrollTo(0,y);onScroll();
    var at=tabs.filter(function(t){return +t.dataset.go===n;})[0];
    if(at&&at.scrollIntoView)try{at.scrollIntoView({inline:'center',block:'nearest'});}catch(e){}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){activate(+t.dataset.go,false);});});
  document.addEventListener('click',function(e){
    var a=e.target.closest('.domain.active .rnav a, .domain.active footer .next a, .domain.active .next a');
    if(!a)return;var href=a.getAttribute('href');
    if(href&&href.charAt(0)==='#'){var t=document.querySelector(href);if(t){e.preventDefault();var top=t.getBoundingClientRect().top+window.scrollY-appbarH()-14;window.scrollTo({top:top,behavior:'smooth'});}}
  });
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  var start=1;try{start=+localStorage.getItem('ccaf-domain')||1;}catch(e){}
  var hm=(location.hash||'').match(/^#d(\d+)-/);if(hm)start=+hm[1];
  if(start<1||start>12)start=1;
  activate(start,true);
})();



window.addEventListener('load',function(){
  try{
    if(!window.budoux)return;
    var p=budoux.loadDefaultJapaneseParser();
    var sel='h1,h2,.lead,.def,.dd,.dt,.km p,.scope div,.point p,.minibox li,.qa .ans,.axis .a p,.cv,.cap-note,td,th';
    document.querySelectorAll(sel).forEach(function(el){
      el.style.wordBreak='keep-all'; el.style.overflowWrap='anywhere';
      var walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null);
      var nodes=[],n; while(n=walk.nextNode()) nodes.push(n);
      nodes.forEach(function(tn){
        var t=tn.nodeValue; if(!t||t.trim().length<6) return;
        var segs=p.parse(t); if(segs.length<2) return;
        tn.nodeValue=segs.join('\u200B');
      });
    });
  }catch(e){}
});



(function(){
document.addEventListener("click",function(e){
  var a=e.target.closest('a[href^="#"]'); if(!a) return;
  var href=a.getAttribute("href"); if(!href||href==="#") return;
  var t=document.querySelector(href); if(!t) return;
  var dom=t.closest(".domain"); if(!dom||dom.classList.contains("active")) return;
  var go=dom.getAttribute("data-domain");
  var tab=document.querySelector('.dtab[data-go="'+go+'"]');
  if(tab){ e.preventDefault(); tab.click();
    setTimeout(function(){ var el=document.querySelector(href);
      if(el){ var ab=parseInt(getComputedStyle(document.documentElement).getPropertyValue("--appbar"))||64;
        var top=el.getBoundingClientRect().top+window.scrollY-ab-14; window.scrollTo({top:top,behavior:"smooth"}); } },70);
  }
});
})();

/* 1.1 の図：エージェント型ループを、例で1歩ずつ進める。
   このスクリプトが動かないときは、上の流れ図がそのまま読める。ツール名と文面は説明のための例。 */
(function(){
  var lp=document.getElementById('lp');
  if(!lp)return;
  var box=lp.closest('.diagram');
  var T='ツール呼び出し',R='の結果';
  var STEPS=[
    {box:0,t:'リクエスト送信',x:'利用者の依頼を会話履歴に入れ、履歴の全体を Claude に送ります。',
      add:{who:'利用者',parts:[['text','注文した商品は、いつ届きますか。']]}},
    {box:1,t:'stop_reason 検査',sr:'tool_use',x:'応答は、ツール get_customer の呼び出しでした。stop_reason が "tool_use" なので、ループを続けます。',
      add:{who:'Claude',kind:T,parts:[['code','get_customer']]}},
    {box:2,t:'ツール実行',x:'get_customer を実行します。どのツールを呼ぶかは、Claude が文脈から決めました。'},
    {box:3,t:'結果を履歴に追記',x:'ツールの結果を会話履歴に足します。次の回で Claude がこの結果を読み、次の動きを決めます。',
      add:{who:'ツール',kind:'get_customer '+R,parts:[['text','顧客を確認できた']]}},
    {box:4,t:'再送',x:'増えた履歴の全体を、もう一度 Claude に送ります。'},
    {box:1,t:'stop_reason 検査',sr:'tool_use',x:'応答には「注文を確認します」という文も入っています。それでも stop_reason は "tool_use" なので、終わりにせず、ループを続けます。',
      add:{who:'Claude',kind:'文と'+T,parts:[['text','「注文を確認します」'],['code','lookup_order']]}},
    {box:2,t:'ツール実行',x:'lookup_order を実行します。'},
    {box:3,t:'結果を履歴に追記',x:'結果を会話履歴に足します。',
      add:{who:'ツール',kind:'lookup_order '+R,parts:[['text','発送済み。到着は明日']]}},
    {box:4,t:'再送',x:'履歴の全体を、もう一度 Claude に送ります。3回目の送信です。'},
    {box:1,t:'stop_reason 検査',sr:'end_turn',x:'stop_reason が "end_turn" になりました。ループを終えます。',
      add:{who:'Claude',kind:'文',parts:[['text','「明日お届けの予定です」']]}},
    {box:4,t:'終了',x:'最後の応答を利用者に返します。続けるか終えるかは、3回とも stop_reason だけで決めました。文の有無や、回数の上限では決めていません。'}
  ];
  var msgs=lp.querySelector('.lp-msgs'),title=lp.querySelector('.lp-t'),sr=lp.querySelector('.lp-sr'),text=lp.querySelector('.lp-x'),
      count=lp.querySelector('.lp-c'),prev=lp.querySelector('.lp-prev'),next=lp.querySelector('.lp-next'),reset=lp.querySelector('.lp-reset');
  var chips=[].slice.call(lp.querySelectorAll('.lp-stages li'));
  var rects=[].slice.call(box.querySelectorAll('.fig-pc svg rect')),items=[].slice.call(box.querySelectorAll('.mf-flow li'));
  if(!msgs||!prev||!next||chips.length!==5)return;
  var i=0;
  function node(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  function mark(el,on){el.classList.toggle('lp-on',on);el.classList.toggle('lp-dim',!on);}
  function render(){
    var s=STEPS[i];
    msgs.textContent='';
    STEPS.slice(0,i+1).forEach(function(st,k){
      if(!st.add)return;
      var li=node('li',k===i?'is-new':''),body=node('span');
      li.appendChild(node('span','who'+(st.add.who==='Claude'?' is-claude':''),st.add.who));
      if(st.add.kind)body.appendChild(node('span','kind',st.add.kind));
      st.add.parts.forEach(function(p,n){if(n)body.appendChild(document.createTextNode(' '));body.appendChild(p[0]==='code'?node('code','',p[1]):document.createTextNode(p[1]));});
      li.appendChild(body);msgs.appendChild(li);
    });
    title.textContent=s.t;
    sr.textContent='';
    if(s.sr){
      sr.appendChild(document.createTextNode('stop_reason: '));
      sr.appendChild(node('b','','"'+s.sr+'"'));
      sr.appendChild(node('span',s.sr==='end_turn'?'end':'go',s.sr==='end_turn'?'終える':'続ける'));
    }
    text.textContent=s.x;
    /* 履歴に足した内容も、読み上げに含める */
    if(s.add)text.appendChild(node('span','lp-vh','会話履歴に追加：'+s.add.who+'、'+(s.add.kind?s.add.kind+'、':'')+s.add.parts.map(function(p){return p[1];}).join(' ')));
    count.textContent=(i+1)+' / '+STEPS.length;
    prev.disabled=i===0;next.disabled=i===STEPS.length-1;
    chips.forEach(function(c,k){c.classList.toggle('is-on',k===s.box);});
    rects.forEach(function(r,k){var on=k===s.box,a=r.nextElementSibling,b=a&&a.nextElementSibling;mark(r,on);if(a)mark(a,on);if(b&&b.tagName.toLowerCase()==='text')mark(b,on);});
    items.forEach(function(li,k){mark(li,k===s.box);});
  }
  function go(n){i=Math.max(0,Math.min(STEPS.length-1,n));render();}
  prev.addEventListener('click',function(){go(i-1);if(prev.disabled)next.focus({preventScroll:true});});
  next.addEventListener('click',function(){go(i+1);if(next.disabled)reset.focus({preventScroll:true});});
  reset.addEventListener('click',function(){go(0);next.focus({preventScroll:true});});
  box.classList.add('lp-live');
  lp.hidden=false;
  render();
})();

/* 1.3 の図：ターンを分ける呼び出しと、1回の応答にまとめる呼び出しを、再生して比べる。
   初めは終わった状態の図を見せ、自動では動かさない。「動きを減らす」設定では再生ボタンを出さない。 */
(function(){
  var pl=document.getElementById('pl');
  if(!pl||!window.requestAnimationFrame)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var ctl=pl.querySelector('.pl-ctl'),btn=pl.querySelector('.pl-play'),clock=pl.querySelector('.pl-clock b'),say=pl.querySelector('.pl-say');
  var bars=[].map.call(pl.querySelectorAll('.pl-lane i'),function(el){return {s:+el.getAttribute('data-s'),d:+el.getAttribute('data-d'),fill:el.firstElementChild};});
  var tots=[].map.call(pl.querySelectorAll('.pl-tot b'),function(el){return {el:el,end:+el.getAttribute('data-end')};});
  if(!ctl||!btn||!bars.length)return;
  /* 図の26秒ぶんを、6.5秒で再生する */
  var END=26,SPEED=4,doneText=say.textContent,t=END,running=false,last=0,phase=-1;
  var PHASES=[
    [0,'同時に呼んだ組では、Web 検索と文書分析が並んで進みます。分けた組は、Web 検索が終わるまで文書分析を始められません。'],
    [8,'分けた組は、ここで文書分析を始めました。同時に呼んだ組の文書分析は、もう3分の2まで進んでいます。'],
    [12,'同時に呼んだ組は、長いほうの文書分析が終わり、統合に進みました。分けた組は、まだ文書分析の途中です。'],
    [18,'同時に呼んだ組は、18秒で終わりました。分けた組は、まだ文書分析の途中です。'],
    [20,'分けた組は、ようやく統合に進みました。同時に呼んだ組は、18秒で終わっています。'],
    [26,doneText]
  ];
  function paint(){
    bars.forEach(function(b){b.fill.style.width=(Math.max(0,Math.min(1,(t-b.s)/b.d))*100)+'%';});
    tots.forEach(function(x){x.el.textContent=Math.min(Math.floor(t),x.end);});
    clock.textContent=Math.floor(t);
    var p=0;
    PHASES.forEach(function(x,k){if(t>=x[0])p=k;});
    if(p!==phase){phase=p;say.textContent=PHASES[p][1];}
  }
  function label(){btn.textContent=running?'一時停止':t>=END?'もう一度再生する':t>0?'続きを再生する':'再生する';}
  function tick(now){
    if(!running)return;
    t=Math.min(END,t+Math.min(0.1,(now-last)/1000)*SPEED);last=now;
    paint();
    if(t>=END){running=false;label();return;}
    requestAnimationFrame(tick);
  }
  btn.addEventListener('click',function(){
    if(running){running=false;label();return;}
    if(t>=END){t=0;phase=-1;}
    running=true;last=performance.now();label();paint();
    requestAnimationFrame(tick);
  });
  say.setAttribute('aria-live','polite');
  btn.textContent='再生する';
  clock.textContent=END;
  ctl.hidden=false;
})();
