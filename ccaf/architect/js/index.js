/* 入口の体験：エージェントのループを1手ずつ進める。
   JS が動かないときは、図と、成功した場合の履歴がそのまま読める。 */
(function(){
  var base=[
    {n:'in',e:'in',l:['u'],s:'利用者の指示が、履歴の1行目になります。'},
    {n:'think',e:'in',l:['c1'],r:'tool_use',s:'Claude は、部屋を調べるツールを使うと決めました。stop_reason が tool_use なので、ループは続きます。'},
    {n:'tool',e:'tool',r:'tool_use',tool:1,s:'ツールを動かすのは、Claude ではなく、こちらのプログラムです。ここで失敗を起こすこともできます。'},
    {n:'res',e:'res',l:['r1'],s:'結果を履歴に足しました。Claude は、この履歴を読んで次の手を決めます。'},
    {n:'think',e:'back',l:['c2'],r:'tool_use',s:'空いている部屋が分かったので、予約のツールを選びました。順番は、前もって固定していません。'},
    {n:'tool',e:'tool',r:'tool_use',s:'予約のツールを動かしています。'},
    {n:'res',e:'res',l:['r2'],s:'予約の結果も、同じように履歴に足します。'},
    {n:'think',e:'back',l:['c3'],r:'end_turn',s:'stop_reason が end_turn に変わりました。'},
    {n:'end',e:'end',r:'end_turn',s:'止まりました。「取りました」という文を読んで止めたのではありません。stop_reason だけを見て止めています。'}
  ],fail=[
    {n:'res',e:'res',l:['f'],bad:1,s:'失敗も、結果として履歴に足します。一時的な失敗で、やり直せることも伝えます。「失敗しました」だけでは、Claude は次の手を選べません。'},
    {n:'think',e:'back',l:['c1b'],r:'tool_use',s:'やり直せる失敗だと分かったので、同じツールをもう一度使います。'},
    {n:'tool',e:'tool',r:'tool_use',s:'もう一度、部屋を調べています。'}
  ];
  var $=function(i){return document.getElementById(i);},steps=base,i=0,log=$('log'),failed=false,
      go=$('go'),fb=$('fail'),re=$('re');
  document.documentElement.classList.add('on');
  function draw(){
    var c=steps[i],seen={};
    steps.slice(0,i+1).forEach(function(s){(s.l||[]).forEach(function(k){seen[k]=1;});});
    [].forEach.call(log.children,function(li){li.hidden=!seen[li.dataset.e];li.classList.toggle('new',(c.l||[]).indexOf(li.dataset.e)>=0);});
    document.querySelectorAll('.ring [data-n]').forEach(function(g){
      var edge=g.classList.contains('e');
      g.classList.toggle('now',g.dataset.n===(edge?c.e:c.n));g.classList.toggle('bad',!!c.bad&&g.dataset.n===c.n);
    });
    $('sig').textContent=c.r||'—';
    $('sig').classList.toggle('stop',c.r==='end_turn');
    $('say').textContent=c.s;
    var end=i===steps.length-1;
    go.textContent=end?'はじめから':'1手進める';
    fb.hidden=!c.tool||failed;
    re.hidden=!end||failed;
  }
  go.addEventListener('click',function(){
    if(i===steps.length-1){steps=base;i=0;failed=false;}else i++;
    draw();
  });
  fb.addEventListener('click',function(){failed=true;steps=base.slice(0,3).concat(fail,base.slice(3));i=3;draw();go.focus();});
  re.addEventListener('click',function(){steps=base;i=2;draw();fb.focus();});
  draw();
})();
