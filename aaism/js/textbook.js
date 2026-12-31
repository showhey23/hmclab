(function(){
  var bar=document.getElementById('bar');
  var header=document.querySelector('.appbar');
  var tabs=[].slice.call(document.querySelectorAll('.dtab'));
  var domains=[].slice.call(document.querySelectorAll('.domain'));
  var current=-1;

  function save(k,v){try{localStorage.setItem('aaism-tb-'+k,v);}catch(e){}}
  function load(k){try{return localStorage.getItem('aaism-tb-'+k);}catch(e){return null;}}
  function activeDomain(){return domains.filter(function(d){return +d.dataset.domain===current;})[0];}

  function onScroll(){
    var dom=activeDomain(); if(!dom)return;
    var h=document.documentElement.scrollHeight-window.innerHeight;
    var pct=h>0?Math.min(1,window.scrollY/h):0;
    bar.style.width=(pct*100)+'%';
    dom.querySelector('.rprog .track>i').style.width=(pct*100)+'%';
    dom.querySelector('.rprog>span').textContent='読了 '+Math.round(pct*100)+'%';
    var links=[].slice.call(dom.querySelectorAll('.rnav a')),idx=0,line=window.innerHeight*0.32;
    links.forEach(function(a,i){
      var s=document.getElementById(a.getAttribute('href').slice(1));
      if(s&&s.getBoundingClientRect().top<=line)idx=i;
    });
    links.forEach(function(a,i){
      a.classList.toggle('active',i===idx);
      if(i===idx)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
    save('scroll-'+current,window.scrollY);
  }

  function activate(n){
    current=n;
    domains.forEach(function(d){d.classList.toggle('active',+d.dataset.domain===n);});
    tabs.forEach(function(t){
      var on=+t.dataset.go===n;
      t.classList.toggle('active',on);
      t.setAttribute('aria-selected',on?'true':'false');
      if(on){var box=t.parentNode;box.scrollLeft=t.offsetLeft-box.offsetLeft-(box.clientWidth-t.offsetWidth)/2;}
    });
    save('domain',n);
  }

  function jump(y){window.scrollTo({top:y,behavior:'instant'});onScroll();}

  function goTo(id,smooth){
    var t=document.getElementById(id),d=t&&t.closest('.domain');
    if(!d)return false;
    var other=+d.dataset.domain!==current;
    if(other)activate(+d.dataset.domain);
    // 見出しの余白を画面に残しすぎないよう、上のバーの実際の高さで位置を決める
    var top=t.getBoundingClientRect().top+window.scrollY-header.offsetHeight;
    if(t.classList.contains('hero'))top=0;
    else if(t.tagName==='SECTION')top+=24;
    if(smooth&&!other)window.scrollTo({top:top,behavior:'smooth'});else jump(top);
    return true;
  }

  tabs.forEach(function(t){t.addEventListener('click',function(){
    activate(+t.dataset.go);jump(0);
    history.replaceState(null,'',location.pathname+location.search);
  });});

  document.addEventListener('click',function(e){
    var b=e.target.closest('.scn-toggle');
    if(b){
      var on=b.closest('.scn').classList.toggle('done');
      b.textContent=on?'解説を閉じる':'解答・解説を見る';
      b.setAttribute('aria-expanded',on?'true':'false');
      return;
    }
    var a=e.target.closest('a[href^="#"]');
    if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
      var id=a.getAttribute('href').slice(1);
      if(goTo(id,true)){e.preventDefault();history.pushState(null,'','#'+id);}
    }
  });
  window.addEventListener('popstate',function(){goTo(location.hash.slice(1),false);});
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);

  // ブラウザ自身の # への移動が後から位置を動かすので、読み込み後にもう一度合わせる
  window.addEventListener('load',function(){setTimeout(function(){if(location.hash)goTo(location.hash.slice(1),false);},60);});
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  if(!goTo(location.hash.slice(1),false)){
    var n=parseInt(load('domain'),10);
    if(!(n>=0&&n<domains.length))n=0;
    var y=+load('scroll-'+n)||0;
    activate(n);jump(y);
  }
})();
