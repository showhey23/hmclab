/* ICS・Mobile の切り替え、断面図の段送り、一覧の読み込み。
   URL: #ics / #mobile で版、#i3 / #m3 で段、#T0800 などで一覧の項目を直接開ける。 */
(function(){
  "use strict";
  document.documentElement.classList.add('on');
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var dom={},flows={},hash=function(){return decodeURIComponent(location.hash.slice(1));};

  // 地の色。ICS は題が生成り、断面図の下が墨。Mobile は端から端まで石色
  var fam=document.querySelector('.fam'),end=document.querySelector('#ics .under'),now='ics';
  function tone(){fam.classList.toggle('on-ink',now==='ics'&&end.getBoundingClientRect().top<fam.offsetHeight);}
  addEventListener('scroll',tone,{passive:true});

  function mode(m){
    now=m;
    document.body.className=m==='ics'?'on-paper':'on-stone';
    $('.deep').forEach(function(e){e.classList.toggle('on-ink',m==='ics');});
    document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor;
    $('[data-dom]').forEach(function(e){e.hidden=e.dataset.dom!==m;});
    $('.sw a').forEach(function(a){
      if(a.dataset.go===m)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
    tone();
  }

  // 段ごとの工場の状態。cut は止めた段（なければ -1）
  function plant(stage,k,cut){
    // 説明の面を、いまいる階の地の色にそろえる
    var at=$('#ics .steps>li')[k];
    at.closest('.tell').className='tell '+at.dataset.tone;
    var did=function(i){return k>=i&&cut!==i;},
        high=did(6)&&k>=6,over=k===7&&cut!==7,
        real=over?100:k===7?92:high?88:62,lie=did(5);
    stage.classList.toggle('quiet',did(4));
    stage.classList.toggle('lie',lie&&high);
    stage.classList.toggle('high',high);
    stage.classList.toggle('spilt',over);
    stage.classList.toggle('halt',k===7);
    stage.style.setProperty('--real',real/100);
    stage.style.setProperty('--shown',lie?.62:real/100);
    document.getElementById('real').textContent=over?'あふれた':'液位 '+real+'%';
    document.getElementById('shown').textContent='液位 '+(lie?62:real)+'%';
  }
  function phone(stage,k,cut){
    stage.classList.toggle('given',k>=2&&cut!==2);
    var face=stage.querySelector('.face');
    face.replaceChildren($('#mobile .steps>li')[k].querySelector('.scr').cloneNode(true));
    face.classList.toggle('ok',cut===k);
  }

  function flow(root,draw){
    var li=$('.steps>li',root),mk=$('.mk a',root),seg=$('.path path',root),stage=root.querySelector('.stage'),
        next=root.querySelector('.next'),prev=root.querySelector('.prev'),stop=root.querySelector('.stop'),k=0,cut=-1;
    li.forEach(function(e){e.dataset.tone=e.className;});
    function show(){
      li.forEach(function(e,i){e.hidden=i!==k;e.classList.toggle('held',i===cut);});
      mk.forEach(function(a,i){
        var off=cut>=0&&i>cut;
        a.className=off?'off':i===cut?'held':i===k?'now':i<k?'past':'';
        if(off){a.setAttribute('aria-disabled','true');a.tabIndex=-1;}else{a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');}
        if(i===k)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
      });
      seg.forEach(function(p){var i=+p.dataset.i;p.setAttribute('class',i<=k?'past':cut>=0&&i>cut?'off':'');});
      var can=!!li[k].querySelector('.cutmsg');
      next.disabled=k===li.length-1||cut===k;
      prev.disabled=!k;
      stop.disabled=!can;
      stop.setAttribute('aria-pressed',String(cut===k));
      stop.textContent=!can?'公式の緩和策なし':cut===k?'止めずに続ける':'この段で止める';
      draw(stage,k,cut);
    }
    function go(i){if(i<0||i>=li.length||(cut>=0&&i>cut))return;k=i;show();}
    next.addEventListener('click',function(){go(k+1);});
    prev.addEventListener('click',function(){go(k-1);});
    stop.addEventListener('click',function(){cut=cut===k?-1:k;show();});
    mk.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();go(i);});});
    show();
    return {go:function(i){cut=-1;go(i);}};
  }

  // URL の指す場所に合う版へ切り替える。一覧の項目を開くのは explorer.js が受け持つ
  function route(){
    var h=hash(),s=/^([im])([1-8])$/.exec(h),m=h==='ics'||h==='mobile'?h:s?(s[1]==='i'?'ics':'mobile'):dom[h];
    if(!m)return;
    mode(m);
    if(s)flows[m].go(+s[2]-1);
    // 版だけの指定ならページの先頭から、段の指定なら図の見出しから見せる（位置は CSS の scroll-margin）
    if(s||h===m)(s?document.querySelector('#'+m+' h2'):document.getElementById(m)).scrollIntoView({block:'start'});
  }

  flows.ics=flow(document.getElementById('ics'),plant);
  flows.mobile=flow(document.getElementById('mobile'),phone);
  mode('ics');
  $('.sw a').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();mode(a.dataset.go);
      history.replaceState(null,'','#'+a.dataset.go);
    });
  });
  addEventListener('hashchange',route);
  route();
  // #m3 や #mobile では、ブラウザがその要素の位置へ動かすので、読み込みの後で図の先頭へ戻す
  addEventListener('load',function(){if(/^([im][1-8]|ics|mobile)$/.test(hash()))route();});

  fetch('data/ics-mobile.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d){
    d.items.forEach(function(x){dom[x.id]=x.dom;});
    if(dom[hash()])mode(dom[hash()]);
    ['ics','mobile'].forEach(function(m){
      var of=function(x){return x.dom===m;};
      Explorer.mount(document.getElementById('ex-'+m),{groups:d.groups.filter(of),items:d.items.filter(of)},
        {search:m==='ics'?'ID・名前・説明で探す（例：アラーム）':'ID・名前・説明で探す（例：通知）',first:m==='ics'?'T0838':'T1453'});
    });
  }).catch(function(){
    $('#ex-ics,#ex-mobile').forEach(function(e){
      var p=document.createElement('p');p.className='ex-none';
      p.textContent='一覧を読み込めませんでした。通信を確かめて、ページを開き直してください。';e.replaceChildren(p);
    });
  });
})();
