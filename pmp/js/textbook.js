(function(){
  var bar=document.getElementById('bar');
  var tabs=[].slice.call(document.querySelectorAll('.dtab'));
  var domains=[].slice.call(document.querySelectorAll('.domain'));
  var current=null;
  function onScroll(){
    if(!current)return;
    var h=document.documentElement.scrollHeight-window.innerHeight,pct=h>0?Math.min(1,window.scrollY/h):0;
    bar.style.width=(pct*100)+'%';
    current.querySelector('.rprog .track>i').style.width=(pct*100)+'%';
    current.querySelector('.rprog>span').textContent='読了 '+Math.round(pct*100)+'%';
    var links=[].slice.call(current.querySelectorAll('.rnav a')),idx=0;
    links.forEach(function(a,i){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<=window.innerHeight*0.32)idx=i;});
    links.forEach(function(a,i){a.classList.toggle('active',i===idx);});
    try{localStorage.setItem('pmp-scroll-'+current.dataset.domain,window.scrollY);}catch(e){}
  }
  function activate(n){
    domains.forEach(function(d){var on=d.dataset.domain===String(n);d.classList.toggle('active',on);if(on)current=d;});
    tabs.forEach(function(t){var on=t.dataset.go===String(n);t.classList.toggle('active',on);t.setAttribute('aria-selected',on);});
    try{localStorage.setItem('pmp-domain',n);}catch(e){}
  }
  function openHash(hash){
    var el=hash.length>1&&document.getElementById(hash.slice(1)),dom=el&&el.closest('.domain');
    if(!dom)return false;
    activate(dom.dataset.domain);el.scrollIntoView({behavior:'auto'});onScroll();return true;
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){
    activate(t.dataset.go);
    var y=0;try{y=+localStorage.getItem('pmp-scroll-'+t.dataset.go)||0;}catch(e){}
    window.scrollTo({top:y,behavior:'auto'});onScroll();
  });});
  document.addEventListener('click',function(e){
    var opt=e.target.closest('.qopt');
    if(opt){
      var q=opt.closest('.quizq');if(q.classList.contains('done'))return;
      q.classList.add('done');
      [].forEach.call(q.querySelectorAll('.qopt'),function(o){if(o.hasAttribute('data-correct'))o.classList.add('correct');else if(o===opt)o.classList.add('wrong');o.setAttribute('aria-disabled','true');});
      return;
    }
    var a=e.target.closest('a[href^="#"]');
    if(a&&openHash(a.getAttribute('href'))){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));}
  });
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('hashchange',function(){openHash(location.hash);});
  if(!openHash(location.hash)){
    var n='0';try{n=localStorage.getItem('pmp-domain')||'0';}catch(e){}
    activate(/^[0-3]$/.test(n)?n:'0');onScroll();
  }
})();

/* 調達の節の実験：予想を1つ選んでから、実コストを動かして3つの契約を比べる。
   このスクリプトが動かないときは、HTML に置いた問いと答えの表がそのまま読める。 */
(function(){
  var root=document.getElementById('xp-contract');
  if(!root)return;
  var pick=root.querySelector('.xp-pick'),lab=root.querySelector('.xp-lab'),cost=root.querySelector('#xp-cost');
  var rows=[].slice.call(root.querySelectorAll('.xp-row'));
  if(!pick||!lab||!cost||rows.length!==3)return;
  /* 目標コスト・目標利益・売り手の分担は教科書の計算例の値。上限価格・完全定額の価格・定額フィーは試算のための仮の値（万円） */
  var TARGET=1000,PROFIT=100,SELLER_SHARE=0.2,CEILING=1250,FIXED_PRICE=1100,FIXED_FEE=100,SCALE=1500,ANSWER=2,START=1300;
  function fpifRaw(c){return c+PROFIT-SELLER_SHARE*(c-TARGET);}
  var kinds=[
    {name:'完全定額',pay:function(){return FIXED_PRICE;}},
    {name:'定額インセンティブ',pay:function(c){return Math.min(fpifRaw(c),CEILING);}},
    {name:'コスト・プラス定額フィー',pay:function(c){return c+FIXED_FEE;}}
  ];
  var verd=root.querySelector('.xp-verd'),cv=root.querySelector('.xp-cv span'),say=root.querySelector('.xp-say'),live=root.querySelector('.xp-sr'),reset=root.querySelector('.xp-reset');
  var liveTimer=null;
  function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');}
  function pct(n){return (n/SCALE*100)+'%';}
  function sentence(c){
    var x=c-TARGET;
    if(x===0)return '目標どおりなら、3つとも支払いは'+fmt(FIXED_PRICE)+'万円で同じです。違いは、実コストが目標からずれたときに現れます。';
    if(x<0)return fmt(-x)+'万円の節約は、完全定額では売り手の利益に、コスト・プラス定額フィーでは買い手の得になります。定額インセンティブでは、買い手8、売り手2で分けます。';
    return fmt(x)+'万円の増加を、完全定額では売り手が、コスト・プラス定額フィーでは買い手が、すべて負います。'+
      (fpifRaw(c)>=CEILING?'定額インセンティブは上限価格の'+fmt(CEILING)+'万円に届いたので、それを超える分は売り手が負います。':'定額インセンティブでは分け合い、買い手が8割を負います。');
  }
  function draw(){
    var c=+cost.value,spoken=[];
    cv.textContent=fmt(c);
    cost.setAttribute('aria-valuetext',fmt(c)+'万円');
    rows.forEach(function(row,i){
      var p=Math.round(kinds[i].pay(c)),g=p-c,a=Math.min(p,c);
      var gap=row.querySelector('.xp-gap');
      row.querySelector('.xp-pay').style.width=pct(a);
      gap.className='xp-gap '+(g>=0?'is-plus':'is-minus');
      gap.style.left=pct(a);gap.style.width=pct(Math.abs(g));
      row.querySelector('.xp-mark').style.left=pct(c);
      var val=row.querySelector('.xp-val'),b=document.createElement('b'),s=document.createElement('span');
      b.textContent=fmt(p);
      s.textContent=g>0?'売り手は '+fmt(g)+' の利益':g<0?'売り手は '+fmt(-g)+' の赤字':'売り手の利益は 0';
      if(g<0)s.className='is-minus';
      val.textContent='';
      val.appendChild(document.createTextNode('支払い '));val.appendChild(b);val.appendChild(document.createTextNode('　'));val.appendChild(s);
      spoken.push(kinds[i].name+'は'+fmt(p)+'万円');
    });
    var text=sentence(c);
    say.textContent=text;
    /* 読み上げは、つまみを止めてから1回だけにする（動かすたびに読むと追いつかない） */
    clearTimeout(liveTimer);
    liveTimer=setTimeout(function(){live.textContent='買い手の支払いは、'+spoken.join('、')+'です。'+text;},500);
  }
  function opts(){return [].slice.call(pick.querySelectorAll('.xp-opt'));}
  function choose(g){
    if(root.classList.contains('is-picked'))return;
    root.classList.add('is-picked');
    opts().forEach(function(o,i){
      var mine=i===g,ans=i===ANSWER;
      o.setAttribute('aria-pressed',mine?'true':'false');
      o.setAttribute('aria-disabled','true');
      o.classList.toggle('is-answer',ans);
      o.querySelector('.xp-tag').textContent=mine&&ans?'あなたの予想・答え':mine?'あなたの予想':ans?'答え':'';
    });
    verd.textContent=(g===ANSWER?'予想どおりです。':'答えは、コスト・プラス定額フィーです。')+
      '実コストに決まった額のフィーを足して払うので、増えた分がそのまま買い手の支払いになります。つまみを動かして、ほかの実コストでも確かめてください。';
    lab.hidden=false;
    cost.value=START;draw();
    cost.focus({preventScroll:true});
  }
  [].forEach.call(pick.children,function(li,i){
    var btn=document.createElement('button'),tag=document.createElement('span');
    btn.type='button';btn.className='xp-opt';btn.setAttribute('aria-pressed','false');
    while(li.firstChild)btn.appendChild(li.firstChild);
    tag.className='xp-tag';btn.appendChild(tag);
    btn.addEventListener('click',function(){choose(i);});
    li.appendChild(btn);
  });
  cost.addEventListener('input',draw);
  cost.addEventListener('change',draw);
  reset.addEventListener('click',function(){
    root.classList.remove('is-picked');
    lab.hidden=true;verd.textContent='';live.textContent='';clearTimeout(liveTimer);
    opts().forEach(function(o){o.setAttribute('aria-pressed','false');o.removeAttribute('aria-disabled');o.classList.remove('is-answer');o.querySelector('.xp-tag').textContent='';});
    opts()[0].focus({preventScroll:true});
  });
  root.classList.add('is-live');
  draw();
  clearTimeout(liveTimer);
})();
