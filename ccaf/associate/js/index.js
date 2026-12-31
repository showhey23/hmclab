/* 入口の体験：報告文の中から、確かめるべき箇所を押して見つける。
   JS が動かないときは、報告文と全部の注記がそのまま読める。 */
(function(){
  var sheet=document.querySelector('.sheet'),segs=[].slice.call(sheet.querySelectorAll('.seg')),
      notes=[].slice.call(sheet.querySelectorAll('.note')),misses=[].slice.call(sheet.querySelectorAll('.miss')),
      found={},cnt=document.getElementById('cnt'),done=document.getElementById('done'),all=document.getElementById('all');
  document.documentElement.classList.add('on');
  sheet.querySelectorAll('.margin').forEach(function(m){m.setAttribute('aria-live','polite');});
  segs.forEach(function(s){
    s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-pressed','false');
    s.addEventListener('click',function(){press(s);});
    s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();press(s);}});
  });
  function draw(){
    notes.forEach(function(n){n.hidden=!found[n.dataset.for];});
    segs.forEach(function(s){
      var ok=!!found[s.dataset.k];
      s.classList.toggle('hit',ok);
      s.setAttribute('aria-pressed',ok||s.classList.contains('no')?'true':'false');
    });
    var n=Object.keys(found).length;cnt.textContent=n;
    done.textContent=n===5?'。まだ「そのまま使える」とは言えません。元の資料に当たり、直してから出します。':'';
    all.hidden=n===5;
  }
  function clearMiss(){misses.forEach(function(m){m.hidden=true;});segs.forEach(function(s){s.classList.remove('no');});}
  function press(s){
    var k=s.dataset.k;clearMiss();
    if(k[0]==='k')found[k]=1;
    else{
      s.classList.add('no');
      sheet.querySelector('.miss[data-for="'+(k[0]==='t'?'t':k)+'"]').hidden=false;
    }
    draw();
  }
  all.addEventListener('click',function(){clearMiss();notes.forEach(function(n){found[n.dataset.for]=1;});draw();document.getElementById('again').focus();});
  document.getElementById('again').addEventListener('click',function(){clearMiss();found={};draw();});
  draw();
})();
