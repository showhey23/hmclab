/* 入口の体験：15の戦術を1つずつ進む。
   JS が動かないときは、道筋の図と15個の説明がすべて並ぶ。 */
(function(){
  var strip=document.querySelector('.strip'),nodes=[].slice.call(document.querySelectorAll('.nodes a')),
      segs=[].slice.call(strip.querySelectorAll('path')),steps=[].slice.call(document.querySelectorAll('.steps>li')),
      next=document.getElementById('next'),prev=document.getElementById('prev'),i=0,
      calm=matchMedia('(prefers-reduced-motion:reduce)');
  document.documentElement.classList.add('on');
  document.querySelector('.steps').setAttribute('aria-live','polite');
  function draw(move){
    nodes.forEach(function(a,k){
      a.classList.toggle('past',k<i);a.classList.toggle('now',k===i);
      if(k===i)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
    });
    segs.forEach(function(p,k){p.classList.toggle('past',k<i);});
    steps.forEach(function(li,k){li.hidden=k!==i;});
    prev.disabled=i===0;
    next.textContent=i===nodes.length-1?'はじめから':'次へ進む';
    document.getElementById('pos').textContent=(i+1)+' / '+nodes.length;
    document.getElementById('end').hidden=i<nodes.length-1;
    if(move)strip.scrollTo({left:nodes[i].parentNode.offsetLeft-strip.clientWidth/2,behavior:calm.matches?'auto':'smooth'});
  }
  next.addEventListener('click',function(){i=(i+1)%nodes.length;draw(true);});
  prev.addEventListener('click',function(){if(i){i--;draw(true);}});
  nodes.forEach(function(a,k){a.addEventListener('click',function(e){e.preventDefault();i=k;draw(true);});});
  draw(false);
})();
