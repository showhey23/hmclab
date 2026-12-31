/* explorer.js — 検索つきの一覧と説明。ATLAS・D3FEND・CWE/CAPEC・ICS/Mobile・EMB3D の5ページが使う。

   使い方: Explorer.mount(要素, データ, 設定) → {open(id), has(id)}
   データ: {groups:[{id,name}], items:[{id,name,en,group,parent,desc,facts,url}]}
     group … 文字列か配列（複数の分類に出るとき）。parent … 親の id（サブ技術を字下げする）
     desc  … 文章。段落は改行2つ
     facts … [[見出し, 値], …]。値は文字列か、[{t:文字, h:リンク先}] の配列。
             h が "#ID" で同じ一覧にあるときは、ページの中で開く
   設定: {search:検索欄の説明, all:「すべて」の表示, official:公式ページへのリンクの文字, prefix:'' , hash:true}
   URL の #ID で項目を直接開ける（例: atlas.html#AML.T0051）。 */
(function(){
  "use strict";
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
  var norm=function(s){return String(s||'').normalize('NFKC').toLowerCase();};
  var narrow=matchMedia('(max-width:860px)');

  function mount(root,data,opt){
    opt=opt||{};
    var by={},btn={},cur=null;
    data.items.forEach(function(x){by[x.id]=x;x._h=norm([x.id,x.name,x.en,x.desc].join(' '));});
    root.classList.add('ex');
    var tools=el('div','ex-tools'),q=el('input'),sel=el('select'),out=el('output'),
        body=el('div','ex-body'),list=el('div','ex-list'),view=el('article','ex-view');
    q.type='search';q.placeholder=opt.search||'ID・名前・説明で探す';q.setAttribute('aria-label',q.placeholder);
    sel.setAttribute('aria-label','分類で絞り込む');
    sel.append(new Option(opt.all||'すべての分類',''));
    data.groups.forEach(function(g){sel.append(new Option(g.name,g.id));});
    out.setAttribute('aria-live','polite');view.setAttribute('aria-live','polite');
    tools.append(q,sel,out);body.append(list,view);root.replaceChildren(tools,body);

    var shut={}; // 狭い画面で閉じている分類
    function render(){
      var words=norm(q.value).split(/\s+/).filter(Boolean),seen={},n=0;
      btn={};list.replaceChildren();
      var fold=narrow.matches&&!words.length&&!sel.value&&data.groups.length>1;
      data.groups.forEach(function(g){
        if(sel.value&&sel.value!==g.id)return;
        var xs=data.items.filter(function(x){
          return [].concat(x.group).indexOf(g.id)>=0&&words.every(function(w){return x._h.indexOf(w)>=0;});
        });
        if(!xs.length)return;
        var h=el('h3'),box=el('div','ex-group'),t=fold?el('button','ex-fold'):h;
        t.append(g.name,el('small','',xs.length+'件'));
        if(fold){
          t.type='button';h.append(t);
          var set=function(v){box.hidden=v;shut[g.id]=v;t.setAttribute('aria-expanded',String(!v));};
          set(shut[g.id]!==false);box._open=function(){set(false);};
          t.addEventListener('click',function(){set(!box.hidden);});
        }
        list.append(h,box);
        xs.forEach(function(x){
          var b=el('button',x.parent?'sub':'');b.type='button';
          b.append(el('code','',x.id),el('span','',x.name));
          b.setAttribute('aria-pressed',String(x.id===cur));
          b.addEventListener('click',function(){open(x.id,b,true);});
          (btn[x.id]=btn[x.id]||[]).push(b);box.append(b);
          if(!seen[x.id]){seen[x.id]=1;n++;}
        });
      });
      out.textContent=n+'件';
      if(!n)list.append(el('p','ex-none','見つかりません。言葉を短くするか、分類を「'+(opt.all||'すべての分類')+'」に戻してください。'));
      place();
    }
    // 狭い画面では、押した項目のすぐ下に説明を出す
    function place(b){
      b=b||(btn[cur]||[])[0];
      if(narrow.matches){if(b){b.after(view);view.hidden=false;if(b.parentNode._open&&b.parentNode.hidden&&view._go)b.parentNode._open();}else{body.append(view);view.hidden=true;}}
      else{body.append(view);view.hidden=!cur;}
    }
    function value(v){
      if(!Array.isArray(v))return document.createTextNode(v);
      var u=el('ul');
      v.forEach(function(r){
        var li=el('li');
        if(r.h){
          var a=el('a','',r.t);a.href=r.h;
          if(/^https?:/.test(r.h)){a.target='_blank';a.rel='noopener';}
          else if(r.h[0]==='#'&&by[r.h.slice(1)])a.addEventListener('click',function(e){e.preventDefault();api.open(r.h.slice(1));});
          li.append(a);
        }else li.textContent=r.t;
        u.append(li);
      });
      return u;
    }
    function open(id,b,user){
      var x=by[id];if(!x)return false;
      cur=id;
      Object.keys(btn).forEach(function(k){btn[k].forEach(function(e){e.setAttribute('aria-pressed',String(k===id));});});
      var up=x.parent&&by[x.parent];
      view.replaceChildren(el('span','id',x.id),el('h3','',x.name));
      if(up&&up.name!==x.name)view.children[1].prepend(el('small','',up.name));
      if(x.en&&x.en!==x.name)view.append(el('div','en',x.en));
      String(x.desc||'').split(/\n\n+/).forEach(function(p){if(p.trim())view.append(el('p','',p.trim()));});
      var f=(x.facts||[]).filter(function(r){return r[1]&&r[1].length;});
      if(x.parent&&by[x.parent])f.unshift(['親',[{t:by[x.parent].id+' '+by[x.parent].name,h:'#'+x.parent}]]);
      if(f.length){var dl=el('dl');f.forEach(function(r){var d=el('div'),dd=el('dd');dd.append(value(r[1]));d.append(el('dt','',r[0]),dd);dl.append(d);});view.append(dl);}
      if(x.url){var a=el('a','off',opt.official||'公式ページで原文を読む');a.href=x.url;a.target='_blank';a.rel='noopener';view.append(a);}
      view._go=true;place(b);view._go=false;view.scrollTop=0;
      if(user&&opt.hash!==false)history.replaceState(null,'','#'+id);
      if(opt.onopen)opt.onopen(x);
      return true;
    }
    var api={
      has:function(id){return !!by[id];},
      open:function(id){
        if(!by[id])return false;
        if(!btn[id]){q.value='';sel.value='';render();}
        open(id,null,true);
        var b=btn[id][0];
        if(narrow.matches)b.scrollIntoView({block:'center'});
        else{list.scrollTop=b.offsetTop-list.offsetTop-90;var r=body.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)body.scrollIntoView({block:'start'});}
        return true;
      }
    };
    var wait;q.addEventListener('input',function(){clearTimeout(wait);wait=setTimeout(render,120);});
    sel.addEventListener('change',render);
    narrow.addEventListener('change',render);
    addEventListener('hashchange',function(){if(opt.hash!==false)api.open(decodeURIComponent(location.hash.slice(1)));});
    render();
    var first=decodeURIComponent(location.hash.slice(1));
    if(!(opt.hash!==false&&by[first]&&api.open(first))&&!narrow.matches&&data.items[0])open(opt.first||data.items[0].id);
    return api;
  }

  // データの読み込みに失敗したら、画面に理由と次の手を出す
  function load(root,url,opt){
    return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
      .then(function(d){return mount(root,d,opt);})
      .catch(function(){root.replaceChildren(el('p','ex-none','一覧を読み込めませんでした。通信を確かめて、ページを開き直してください。'));return null;});
  }
  // 狭い画面では、いま開いているタブが見える位置まで動かす
  var tab=document.querySelector('.fam a[aria-current]');
  if(tab)tab.parentNode.scrollLeft=tab.offsetLeft-tab.parentNode.clientWidth/2+tab.offsetWidth/2;
  window.Explorer={mount:mount,load:load};
})();
