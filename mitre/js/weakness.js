/* CWE・CAPEC のページの体験。
   設計レビューの行は details なので、JS がなくても開いて読める。ここでは、例の切り替え、
   赤ペンの囲みと引き出し線、見つけた数、Top 25 の図（表の数字から描く）、一覧を足す。 */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var NS='http://www.w3.org/2000/svg',wide=matchMedia('(min-width:1001px)');
  document.documentElement.classList.add('on');

  /* —— 赤ペン。紙の左上を原点にした座標で描く —— */
  var sheet=$('.sheet');
  function node(t,a){var e=document.createElementNS(NS,t);Object.keys(a).forEach(function(k){e.setAttribute(k,a[k]);});return e;}
  // 線の色は、紙の右端で変える（紙の上は明るい赤、机の上は濃い赤）
  function layer(host,id){
    var s=node('svg',{class:'pen','aria-hidden':'true'}),l=node('linearGradient',{id:id,gradientUnits:'userSpaceOnUse',y1:0,y2:0}),g=node('g',{stroke:'url(#'+id+')'});
    l.append(node('stop',{offset:.5}),node('stop',{offset:.5,class:'out'}));s.append(l,g);host.append(s);
    return {host:host,grad:l,g:g};
  }
  function box(r,host){var o=host.getBoundingClientRect();return {x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height};}
  function draw(pen,ds,move){
    var edge=sheet.getBoundingClientRect().right-pen.host.getBoundingClientRect().left;
    pen.grad.setAttribute('x1',edge-1);pen.grad.setAttribute('x2',edge+1);
    pen.g.replaceChildren.apply(pen.g,ds.map(function(d){return node('path',move?{d:d,pathLength:1,class:'go'}:{d:d});}));
  }
  function path(){return [].map.call(arguments,function(a){return typeof a==='number'?Math.round(a*10)/10:a;}).join(' ');}
  // 手で囲んだ線。始めと終わりを少しずらす
  function loop(b){
    var l=b.x-9,r=b.x+b.w+9,t=b.y-3,u=b.y+b.h+3,w=r-l,h=u-t;
    return path('M',l+w*.12,t+3,'C',l+w*.4,t-4,l+w*.75,t-3,r-14,t+1,'C',r+4,t+3,r+5,t+h*.6,r-3,u-5,'C',r-10,u+3,l+w*.55,u+4,l+w*.3,u+2,'C',l+8,u+1,l-6,u-4,l-4,t+h*.5,'C',l-3,t+3,l+12,t-3,l+w*.2,t-3);
  }

  /* —— 設計レビュー —— */
  var tabs=$$('.tabs button'),cases=$$('.case'),found=$('#found'),first=$('.first'),deskPen=layer(sheet,'penDesk'),key=$('.key'),now=0;
  function place(move){
    var d=$('.weak[open]',cases[now]);
    first.style.minHeight='';
    if(!d){key.style.removeProperty('--key');draw(deskPen,[]);return;}
    var rg=document.createRange();rg.selectNodeContents($('summary',d));
    var ch=$('.chain',d),b=box(rg.getBoundingClientRect(),sheet),t=box($('li',ch).getBoundingClientRect(),sheet),hx=t.x+22,hy=t.y+24,y=b.y+b.h/2,x;
    ch.parentNode.classList.toggle('go',!!move);
    if(wide.matches){
      key.style.setProperty('--key',ch.offsetHeight+46+'px');
      first.style.minHeight=ch.offsetHeight+key.offsetHeight+90+'px';
      x=b.x+b.w+11;
      // 上の行の文字に重ならないよう、紙の端までは横に引く
      var e=sheet.offsetWidth-34;
      draw(deskPen,[loop(b),path('M',x,y,'L',Math.max(x,e),y,'C',e+76,y,hx-64,hy,hx,hy)],move);
    }else{
      x=b.x-13;
      draw(deskPen,[loop(b),path('M',x,y,'C',hx-8,y+4,hx,y+30,hx,Math.min(y+70,hy),'L',hx,hy)],move);
    }
  }
  function count(){
    var c=cases[now],n=$$('.weak.seen',c).length,all=$$('.weak',c).length;
    found.textContent=n<all?'この例の直す行は'+all+'つ。見つけたのは'+n+'つです。':'この例の直す行を、'+all+'つとも見つけました。';
  }
  function show(i,focus,move){
    now=i;
    tabs.forEach(function(t,k){t.setAttribute('aria-selected',String(k===i));t.tabIndex=k===i?0:-1;cases[k].hidden=k!==i;});
    if(focus)tabs[i].focus();
    place(move);count();
  }
  cases.forEach(function(c,k){c.setAttribute('role','tabpanel');c.setAttribute('aria-labelledby',tabs[k].id);});
  function turn(){tabs[0].parentNode.setAttribute('aria-orientation',wide.matches?'vertical':'horizontal');}
  wide.addEventListener('change',turn);turn();
  tabs.forEach(function(t,k){
    t.addEventListener('click',function(){show(k,false,true);});
    t.addEventListener('keydown',function(e){
      var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
      if(d){e.preventDefault();show((k+d+tabs.length)%tabs.length,true,true);}
    });
  });
  $$('.case details').forEach(function(d){
    if(d.open)d.classList.add('seen');
    d.addEventListener('toggle',function(){
      if(d.open)d.classList.add('seen');
      if(!cases[now].contains(d))return;
      var weak=d.classList.contains('weak');
      // 別の直す行を開くと前の行が自動で閉じる。その閉じる合図では引き直さない（線の動きが途中で消えるため）
      if(d.open||!weak||!$('.weak[open]',cases[now]))place(d.open&&weak);
      count();
    });
  });
  show(0);

  /* —— Top 25 の図 —— */
  var plot=$('#plot'),pick=$('#pick'),cur,MAX=18,LO=Math.log2(210),HI=Math.log2(9600);
  // 名前を最初から出す弱点。l は左側、u は上、d は下に出す、keep は狭い画面でも出す
  var NAMED={'CWE-79':'u keep','CWE-78':'keep','CWE-94':'','CWE-306':'l','CWE-502':'l','CWE-287':'l keep','CWE-22':'','CWE-862':'d keep','CWE-89':'d','CWE-288':'','CWE-20':''};
  var px=function(v){return (Math.log2(v)-LO)/(HI-LO)*100;},py=function(v){return 100-v/MAX*100;};
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
  // 方眼。横線は1件ごと、縦線は2倍の間を4つに分ける
  var grid=node('svg',{class:'grid','aria-hidden':'true'});plot.append(grid);
  function rule(x1,y1,x2,y2,big){grid.append(node('line',{x1:x1+'%',y1:y1+'%',x2:x2+'%',y2:y2+'%',class:big?'b':''}));}
  for(var i=1;i<=MAX;i++)rule(0,py(i),100,py(i),i%5===0);
  for(i=0;i<=20;i++){var v=250*Math.pow(2,i/4);if(px(v)<100)rule(px(v),0,px(v),100,i%4===0);}
  [0,5,10,15].forEach(function(v){var g=el('span','gy',v);g.style.top=py(v)+'%';plot.append(g);});
  [250,500,1000,2000,4000,8000].forEach(function(v){var g=el('span','gx',v.toLocaleString('ja-JP'));g.style.left=px(v)+'%';plot.append(g);});
  var plotPen=layer(plot,'penPlot'),seat={},pts=$$('.tbl tbody tr').map(function(tr){
    var td=$$('td',tr),p={id:tr.dataset.id,name:$('th span',tr).textContent,cve:+tr.dataset.cve,kev:+tr.dataset.kev,
      rank:td[0].textContent,rate:td[3].textContent,cvss:td[4].textContent,epss:td[5].textContent};
    // ほぼ同じ位置の2件目は、点1つ分だけ上にずらす（図の下の注に書いてある）
    var key=Math.round(px(p.cve))+'/'+p.kev;p.up=seat[key]?16:0;seat[key]=1;
    var b=p.b=el('button',NAMED[p.id]!=null?'named '+NAMED[p.id]:'');
    b.type='button';b.style.left=px(p.cve)+'%';b.style.top='calc('+py(p.kev)+'% - '+p.up+'px)';
    b.setAttribute('aria-label',p.id+' '+p.name+'。CVE '+p.cve.toLocaleString('ja-JP')+'件、KEV '+p.kev+'件');
    b.append(el('span','',p.name.replace('スサイトス','スサイト\u200bス')));plot.append(b);
    return p;
  }).sort(function(a,b){return a.cve-b.cve;});
  // 点を囲み、広い画面では紙の外の札まで線を引く
  function mark(move){
    var b=box(cur.b.getBoundingClientRect(),plot),x=b.x+b.w/2,y=b.y+b.h/2,
      ds=[path('M',x-3,y-14,'C',x+10,y-19,x+18,y-6,x+14,y+5,'C',x+10,y+17,x-10,y+17,x-14,y+5,'C',x-18,y-8,x-8,y-18,x+6,y-16)];
    if(wide.matches){
      var t=box(pick.getBoundingClientRect(),plot),hx=t.x+22,hy=t.y+24;
      ds.push(path('M',x+11,y-10,'C',x+(hx-x)*.4,y+(hy-y)*.7,hx-130,hy,hx,hy));
    }
    pick.classList.toggle('go',!!move);
    draw(plotPen,ds,move);
  }
  function choose(p,focus){
    cur=p;
    pts.forEach(function(q){q.b.setAttribute('aria-pressed',String(q===p));q.b.tabIndex=q===p?0:-1;});
    var dl=el('dl'),a=el('a','','一覧で説明と対策を読む');a.href='#'+p.id;
    [['CVE の件数',p.cve.toLocaleString('ja-JP')+'件'],['KEV に載った件数',p.kev+'件'],['CVE 1,000件あたりの KEV',p.rate+'件'],['平均 CVSS',p.cvss],['平均 EPSS',p.epss],['公式の順位',p.rank+'位']]
      .forEach(function(r){var d=el('div');d.append(el('dt','',r[0]),el('dd','',r[1]));dl.append(d);});
    pick.replaceChildren(el('code','',p.id),el('h3','',p.name),dl,a);
    if(focus)p.b.focus();
    mark(focus);
  }
  // 名前が図からはみ出すときは反対側に、どちらにも入らないときは下に出す
  var ruler=document.createElement('canvas').getContext('2d');
  function fit(){
    var w=plot.clientWidth;
    ruler.font='700 14px '+getComputedStyle(plot).fontFamily;
    pts.forEach(function(p){
      var c=p.b.classList,x=px(p.cve)/100*w,n=ruler.measureText(p.name).width+28;
      if(c.contains('u')||c.contains('d'))return;
      c.toggle('c',x+n>w&&x<n);
      c.toggle('l',x+n>w||(/\bl\b/.test(NAMED[p.id]||'')&&x>n));
      p.b.style.setProperty('--dx',Math.round(Math.max(0,Math.min(w-n,x-n/2))-x)+'px');
    });
  }
  function near(e){
    var r=plot.getBoundingClientRect(),best=null,min=44*44;
    pts.forEach(function(p){
      var dx=r.left+px(p.cve)/100*r.width-e.clientX,dy=r.top+py(p.kev)/100*r.height-p.up-e.clientY,d=dx*dx+dy*dy;
      if(d<min){min=d;best=p;}
    });
    return best;
  }
  // 点は小さいので、図の中のどこを押しても、いちばん近い点を選ぶ
  plot.addEventListener('click',function(e){
    var p=e.detail?near(e):pts.filter(function(q){return q.b.contains(e.target);})[0];
    if(p)choose(p,true);
  });
  plot.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){var p=near(e);pts.forEach(function(q){q.b.classList.toggle('hot',q===p);});}});
  plot.addEventListener('pointerleave',function(){pts.forEach(function(q){q.b.classList.remove('hot');});});
  plot.addEventListener('keydown',function(e){
    var d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key],i=pts.findIndex(function(p){return p.b===document.activeElement;});
    if(d&&i>=0){e.preventDefault();choose(pts[(i+d+pts.length)%pts.length],true);}
  });
  $('.tbl').open=false;
  fit();choose(pts.filter(function(p){return p.id==='CWE-78';})[0]);
  // 紙の大きさが変わったら（幅、書体の読み込み、行の開閉）、線を引き直す
  var size='';
  new ResizeObserver(function(){
    var s=sheet.offsetWidth+'/'+sheet.offsetHeight;
    if(s===size)return;
    if(size&&size.split('/')[0]!==s.split('/')[0]){place();}
    size=s;fit();mark();
  }).observe(sheet);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place();fit();mark();});

  /* —— 一覧 —— */
  Explorer.load($('#ex'),'data/weakness.json',{search:'番号・名前・説明で探す（例: 認可、CWE-918）',all:'CWE と CAPEC のすべて',official:'公式ページ（英語）で原文を読む'});
})();
