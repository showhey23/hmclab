/* atlas.html — 断面図の部屋の選択、技術と緩和策をつなぐ線、全項目の一覧。
   一覧と事例の中身は HTML にあり（scripts/build-atlas.py が作る）、ここでは見せ方だけを変える。 */
(function(){
  "use strict";
  document.documentElement.classList.add('on');
  var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var cut=$('#cut'),wires=$('#wires'),wide=matchMedia('(min-width:1000px)'),room='docs',pick=null;

  function part(){return $('#part-'+room);}
  function path(d,c){var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('class',c);wires.append(p);}

  // 左右の項目から縦の線に集め、1本で部屋まで引く。押した項目に関わる線だけを強くする。
  // 手前に別の部屋があるときは、その中を横切らずに上の壁を伝って入る
  var NEAR={atk:['talk','docs','train'],dfn:['out','tools','train']};
  function draw(){
    wires.replaceChildren();
    if(!wide.matches)return;
    var o=cut.getBoundingClientRect(),r=$('.house g[data-room='+room+'] .room').getBoundingClientRect(),h=$('.house').getBoundingClientRect(),k=h.width/620;
    wires.setAttribute('viewBox','0 0 '+o.width+' '+o.height);
    var top=r.top-o.top,left=r.left-o.left,right=r.right-o.left;
    [['atk',h.left-o.left-20,1],['dfn',h.right-o.left+20,-1]].forEach(function(s){
      var c=s[0],bus=s[1],atk=s[2]>0,near=NEAR[c].indexOf(room)>=0,ys=[],hot=[];
      var y=Math.round(near?top+r.height*.66:top-7*k)+.5;
      $$('.'+c+' li',part()).forEach(function(e){
        var b=e.getBoundingClientRect(),q=Math.round(b.top-o.top+22)+.5,x=atk?b.right-o.left+4:b.left-o.left-4,hit=e.classList.contains('hit');
        ys.push(q);if(hit)hot.push(q);
        path('M'+x+' '+q+'H'+bus,c+(pick&&!hit?' off':''));
      });
      var span=function(a){return 'M'+bus+' '+Math.min.apply(0,a.concat(y))+'V'+Math.max.apply(0,a.concat(y));};
      path(span(ys),c+(pick?' off':''));
      if(hot.length)path(span(hot),c);
      if(near){
        path('M'+bus+' '+y+'H'+(atk?left+12:right-9),c+' main');
        path(atk?'M'+(left+20)+' '+y+'l-11 -6v12z':'M'+(right-9)+' '+(y-15)+'v30',c+(atk?' tip':' stop'));
      }else{
        var x=Math.round(left+r.width*(atk?.6:.86))+.5;
        path('M'+bus+' '+y+'H'+x+'V'+(top+(atk?14:16)),c+' main');
        path(atk?'M'+x+' '+(top+23)+'l-6 -11h12z':'M'+(x-12)+' '+(top+16)+'h24',c+(atk?' tip':' stop'));
      }
    });
  }
  function mark(li){
    pick=li&&li!==pick?li:null;
    var to=pick?pick.dataset.to.split(' '):[];
    $$('.part li').forEach(function(e){
      var on=e===pick,rel=pick&&e.closest('.part')===pick.closest('.part')&&e.parentNode!==pick.parentNode&&to.indexOf(e.dataset.id)>=0;
      e.classList.toggle('pick',on);e.classList.toggle('hit',!!(on||rel));
      $('button',e).setAttribute('aria-pressed',String(on));
    });
    cut.classList.toggle('picked',!!pick);
    draw();
  }
  function show(id){
    room=id;
    $$('.part').forEach(function(p){p.classList.toggle('now',p.id==='part-'+id);});
    $$('.house [data-room]').forEach(function(e){
      e.classList.toggle('now',e.dataset.room===id);
      if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',String(e.dataset.room===id));
    });
    pick=null;mark(null);
  }
  $$('.rooms button').forEach(function(b){b.addEventListener('click',function(){show(b.dataset.room);});});
  $$('.part li').forEach(function(li){$('button',li).addEventListener('click',function(){mark(li);});});
  wide.addEventListener('change',draw);
  if(window.ResizeObserver)new ResizeObserver(draw).observe(cut);else addEventListener('resize',draw);
  show('docs');

  Explorer.load($('#list'),'data/atlas.json',{search:'番号・名前・説明で探す（例：メール、記憶）',all:'すべての分類',official:'公式ページで原文を読む（英語）'}).then(function(api){
    if(!api)return;
    document.addEventListener('click',function(e){
      var a=e.target.closest('a[href^="#AML."]');
      if(!a||a.closest('#list')||e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault();
      if(api.open(a.hash.slice(1))){var b=$('#list button[aria-pressed=true]');if(b)b.focus({preventScroll:true});}
    });
  });
})();
