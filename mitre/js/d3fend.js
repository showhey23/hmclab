/* D3FEND の盤面と一覧。
   JS が動かないときは、8つの手口と対応する守りがすべて並び、リンクは公式ページへ向かう。 */
(function(){
  "use strict";
  var all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));},
      tabs=all('.pick a'),hands=all('.hand'),told=document.getElementById('told'),wall=document.getElementById('wall'),list=null;
  document.documentElement.classList.add('on');

  // 盤は1枚だけ作り、手口を変えても同じランプの点灯だけを切り替える。灯りの分布の違いが、形の変化として見える
  function make(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
  var cols=all('.fn',hands[0]).map(function(row){
    var col=make('div','col'),box=make('div','lamps'),num=make('small');
    col.append(make('b','',row.querySelector('h4').firstChild.textContent),num,box);
    for(var k=0;k<+row.dataset.n;k++)box.append(make('i'));
    wall.append(col);
    return {col:col,num:num,lamps:[].slice.call(box.children)};
  });
  function light(hand){
    all('.fn',hand).forEach(function(row,c){
      var on=row.dataset.on?row.dataset.on.split(',').map(Number):[];
      cols[c].col.classList.toggle('has',on.length>0);
      cols[c].num.textContent=on.length+'/'+row.dataset.n;
      cols[c].lamps.forEach(function(lamp,k){lamp.classList.toggle('lit',on.indexOf(k)>=0);});
    });
  }

  function pick(tab){
    tabs.forEach(function(t){if(t===tab)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current');});
    hands.forEach(function(h){h.hidden=h.id!=='hand-'+tab.dataset.hand;if(!h.hidden)light(h);});
    var say=tab.dataset.say.split('：');
    told.replaceChildren(make('b','',say[0]),document.createTextNode(say[1]));
  }
  tabs.forEach(function(t){t.addEventListener('click',function(e){e.preventDefault();pick(t);});});
  pick(tabs[0]);

  // 守りの名前を押すと、下の一覧でその技術を開く。別のタブで開くときも同じページの項目へ向かう
  all('a[data-id]').forEach(function(a){
    a.href='#'+a.dataset.id;
    a.addEventListener('click',function(e){
      if(!list||e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault();list.open(a.dataset.id);
      var b=document.querySelector('.ex-list button[aria-pressed=true]');
      if(b)b.focus({preventScroll:true});
    });
  });

  Explorer.load(document.getElementById('ex'),'data/d3fend.json',{
    search:'技術名・ID・説明で探す',all:'7つの働きすべて',official:'公式ページで原文を読む'
  }).then(function(api){list=api;});
})();
