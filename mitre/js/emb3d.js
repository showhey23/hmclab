/* emb3d.js — 機器の分解図と部品表（部品を選ぶと、特性・脅威・対策が出る）と、全項目の一覧。
   データは data/emb3d.json（scripts/build-emb3d.py が作る）。部品の名前と、部品に入る特性の番号は、emb3d.html の部品表（data-r）が持つ。
   当てはまる脅威の決め方は、公式の Properties Mapper と同じ（選んだ特性に結び付いた脅威をすべて出す）。 */
(function(){
  "use strict";
  var $=function(s){return document.querySelector(s);};
  var all=function(s,r){return Array.from((r||document).querySelectorAll(s));};
  function el(t,a,kids){
    var e=document.createElement(t);
    Object.keys(a||{}).forEach(function(k){if(k==='on')Object.keys(a.on).forEach(function(v){e.addEventListener(v,a.on[v]);});else if(k==='text')e.textContent=a.text;else if(a[k]!==false&&a[k]!=null)e.setAttribute(k,a[k]===true?'':a[k]);});
    [].concat(kids||[]).forEach(function(c){if(c!=null)e.append(c);});
    return e;
  }
  var n0=function(id){return id.split('-')[1];};
  var calm=matchMedia('(prefers-reduced-motion:reduce)');

  fetch('data/emb3d.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d){
    bench(d);
    window.Explorer.mount($('#ex'),d,{search:'例：ブートローダー、JTAG、MID-026',all:'脅威・対策・特性のすべて',official:'公式ページで原文を読む'});
  }).catch(function(){
    $('#ex').replaceChildren(el('p',{text:'一覧を読み込めませんでした。通信を確かめて、ページを開き直してください。'}));
  });

  function bench(d){
    var by={};d.items.forEach(function(x){by[x.id]=x;});
    var threats=d.items.filter(function(x){return x.id[0]==='T';}),props=d.items.filter(function(x){return x.id[0]==='P';});
    var rank={};d.levels.forEach(function(l,i){rank[l.id]=i;});
    var layerName={};d.layers.forEach(function(l){layerName[l.id]=l.name;});
    var stacked=matchMedia('(max-width:1060px)');
    var st={dev:d.devices[0].id,pids:new Set(),depth:0,part:null,tab:'threat',open:null,hi:null};
    var panel=$('#panel'),sum=$('#sum'),note=$('#devnote'),pick,parts={};

    all('#bom tr[data-n]').forEach(function(tr){
      var th=tr.querySelector('[scope=row]'),roots=tr.dataset.r.split(' ');
      var p={n:tr.dataset.n,name:th.textContent,tr:tr,cells:all('td',tr).slice(1),layer:tr.parentNode.dataset.k,
        props:props.filter(function(x){return roots.some(function(r){return n0(x.id).indexOf(r)===0;});}),
        art:all('.dr [data-n="'+tr.dataset.n+'"]')};
      p.btn=el('button',{type:'button','aria-controls':'panel',text:p.name,on:{click:function(){choosePart(p.n,p.btn);}}});
      th.replaceChildren(p.btn);
      p.art.forEach(function(g){g.addEventListener('click',function(){choosePart(p.n,g);});});
      parts[p.n]=p;
    });
    var list=Object.keys(parts).map(function(k){return parts[k];});

    var mine=function(p){return p.props.filter(function(x){return st.pids.has(x.id);});};
    var applied=function(p){return threats.filter(function(t){return t.pids.some(function(q){return st.pids.has(q)&&(!p||p.props.indexOf(by[q])>=0);});});};
    var covered=function(t){return t.mids.some(function(m){return rank[by[m].level]<=st.depth;});};

    /* —— 機器と水準の選択 —— */
    pick=el('select',{'aria-label':'機器名（架空の例）',on:{change:function(){chooseDevice(pick.value);}}},d.devices.concat({id:'own',name:'自分で選ぶ'}).map(function(v){return el('option',{value:v.id,text:v.name});}));
    $('#dev').replaceChildren(pick);
    $('#depth').append(el('div',{},[['なし',-1],['基礎まで',0],['中級まで',1],['先進まで',2]].map(function(o){
      return el('label',{},[el('input',{type:'radio',name:'depth',value:o[1],checked:o[1]===st.depth,on:{change:function(){st.depth=o[1];st.hi=null;st.open=null;draw();}}}),el('span',{text:o[0]})]);
    })));

    function chooseDevice(id){
      st.dev=id;st.hi=null;st.open=null;pick.value=id;
      var v=d.devices.find(function(x){return x.id===id;});
      st.pids=new Set(v?v.pids:[]);
      if(!v)st.tab='prop';else if(st.tab==='prop')st.tab='threat';
      if(v&&!applied(parts[st.part]).length)st.part=worst().n;
      draw();
    }
    // 候補がない脅威をもつ部品。なければ、脅威がいちばん多い部品
    function worst(){
      var score=function(p){var t=applied(p);return t.filter(function(x){return !covered(x);}).length*100+t.length;};
      return list.slice().sort(function(a,b){return score(b)-score(a);})[0];
    }
    function choosePart(n,from){
      st.part=n;st.hi=null;st.open=null;draw();reveal(from);
    }
    // 結果が画面の外なら、押した所が隠れない範囲で動かす
    function reveal(from){
      var top=panel.getBoundingClientRect().top,how=calm.matches?'auto':'smooth';
      if(top<60){panel.scrollIntoView({block:'start',behavior:how});panel.querySelector('h2').focus({preventScroll:true});return;}
      var by=Math.min(top-innerHeight*.58,from.getBoundingClientRect().top-80);
      if(by>8)scrollBy({top:by,behavior:how});
    }
    function toggleProp(p,on){
      if(on)st.pids.add(p);
      else{ // 親を外したら、下位の特性も外す
        (function drop(q){st.pids.delete(q);props.forEach(function(x){if(x.parent===q)drop(x.id);});})(p);
      }
      st.dev='own';st.open=null;st.hi=null;pick.value='own';
      draw();
      var c=panel.querySelector('[data-p="'+p+'"]');if(c)c.focus({preventScroll:true});
    }

    /* —— 描画 —— */
    function draw(){
      var v=d.devices.find(function(x){return x.id===st.dev;}),on=applied();
      note.textContent=v?v.note+'特性の選び方は、この教材が考えた例です。':'部品を選び、「特性」で手元の機器に当てはまるものに印を付けてください。付けるたびに、脅威が増えます。';
      $('#np').textContent=st.pids.size;$('#nt').textContent=on.length;
      var bare=on.filter(function(t){return !covered(t);}).length;
      $('#nb').textContent=bare;$('#nb').className=bare?'ng':'';
      all('.dr .dv').forEach(function(g){g.classList.toggle('on',g.dataset.v===st.dev);});
      list.forEach(function(p){
        var a=mine(p).length,t=applied(p),b=t.filter(function(x){return !covered(x);}).length;
        var cure=!!st.hi&&t.some(function(x){return x.mids.indexOf(st.hi)>=0;}),now=p.n===st.part;
        p.cells.forEach(function(c,i){c.textContent=[a,t.length,b||'–'][i];});
        p.tr.className=(now?'now ':'')+(a?'':'none ')+(b?'':'ok ')+(cure?'cure':'');
        p.btn.setAttribute('aria-pressed',String(now));
        p.art.forEach(function(g){
          g.classList.toggle('now',now);g.classList.toggle('off',!a);g.classList.toggle('bare',b>0);g.classList.toggle('cure',cure);
          var r=g.querySelector('.rd text');if(r)r.textContent=b||'';
        });
      });
      say(on);fillPanel();place();
      $('#mapper').href='https://emb3d.mitre.org/properties-mapper/'+(st.pids.size?'?id='+props.filter(function(p){return st.pids.has(p.id);}).map(function(p){return n0(p.id);}).join(','):'');
    }
    function say(on){
      var c=on.filter(covered).length,rest=on.length-c;
      if(!on.length){sum.textContent='まだ特性を選んでいません。';return;}
      sum.replaceChildren('当てはまる脅威は',el('b',{text:String(on.length)}),'。');
      if(st.depth<0)sum.append('対策をまだ考えていない状態です。水準を上げると、対策の候補がある脅威から赤い印が消えます。');
      else{
        sum.append(['基礎の水準','中級までの水準','先進までの水準'][st.depth]+'で対策の候補があるのは',el('b',{text:String(c)}),'。');
        if(rest)sum.append('残る',el('b',{class:'ng',text:String(rest)}),(st.depth===0?'は、中級か先進の対策にしか候補がありません。':'は、先進の対策にしか候補がありません。'));
        else sum.append('すべての脅威に、候補が1つ以上あります。');
      }
    }

    /* —— 選んだ部品の説明 —— */
    function fillPanel(){
      // 候補がない脅威を先に並べる
      var p=parts[st.part],on=applied(p).sort(function(a,b){return covered(a)-covered(b);}),ms={},scroll=all('.box',panel).map(function(b){return b.scrollTop;}),same=panel.dataset.n===st.part;
      if(!st.open&&on.length&&!st.hi)st.open=(on.find(function(t){return !covered(t);})||on[0]).id;
      on.forEach(function(t){t.mids.forEach(function(m){ms[m]=1;});});
      var secs=[['prop','特性',mine(p).length,propTree(p)],['threat','脅威',on.length,threatList(on)],['mit','対策の候補',Object.keys(ms).length,mitList(on)]];
      var tabs=el('div',{class:'tabs',role:'group','aria-label':'見方'},[['threat','脅威'],['mit','対策'],['prop','特性']].map(function(t){
        return el('button',{type:'button','aria-pressed':String(st.tab===t[0]),text:t[1],on:{click:function(){st.tab=t[0];draw();panel.querySelector('.tabs [aria-pressed=true]').focus({preventScroll:true});}}});}));
      panel.replaceChildren(el('h2',{tabindex:-1},[el('span',{class:'pno',text:p.n}),el('span',{},[p.name+' ',el('small',{text:layerName[p.layer]+'の層'})])]),tabs,
        el('div',{class:'cols'},secs.map(function(s){return el('section',{class:s[0]===st.tab?'show':''},[el('h3',{},[s[1],el('small',{text:s[2]+'件'})]),el('div',{class:'box'},s[3])]);})));
      panel.dataset.n=st.part;
      if(same)all('.box',panel).forEach(function(b,i){b.scrollTop=scroll[i]||0;});
    }
    function none(){return el('p',{class:'hint',text:'この部品に当てはまる脅威はありません。「特性」で、機器の特性を選んでください。'});}
    function threatList(on){
      if(!on.length)return none();
      return el('ul',{class:'tl'},on.map(function(t){
        var open=t.id===st.open;
        var b=el('button',{type:'button','aria-expanded':String(open),class:(covered(t)?'':'bare')+(st.hi&&t.mids.indexOf(st.hi)>=0?' cure':''),on:{click:function(){st.open=open?'-':t.id;draw();var c=panel.querySelector('[data-t="'+t.id+'"]');if(c)c.focus({preventScroll:true});}},'data-t':t.id},[el('code',{text:n0(t.id)}),el('span',{text:t.name})]);
        if(!open)return el('li',{},b);
        var why=t.pids.filter(function(p){return st.pids.has(p);}).map(function(p){return by[p].name;}).join('、');
        return el('li',{class:'on'},[b,el('div',{class:'more'},[
          covered(t)?null:el('p',{class:'ng',text:st.depth<0?'対策をまだ選んでいません。':'選んだ水準までに、対策の候補がありません。'}),
          el('p',{text:t.desc}),el('dl',{},[el('dt',{text:'生じる理由になった特性'}),el('dd',{text:why})].concat(
          d.levels.reduce(function(a,v){
            var ms=t.mids.filter(function(m){return by[m].level===v.id;});
            return a.concat(el('dt',{text:v.name+'の対策'}),el('dd',{},ms.length?el('ul',{},ms.map(function(m){return el('li',{},el('a',{href:'#'+m,text:by[m].name}));})):'なし'));
          },[]))),el('a',{class:'go',href:'#'+t.id,text:'一覧で詳しく見る（CWE・CVE の例）'})])]);
      }));
    }
    function mitList(on){
      if(!on.length)return none();
      var whole=applied(),box=el('div',{class:'ml'},el('p',{class:'hint',text:'対策を押すと、効く脅威と、その脅威がある部品に緑の印が付きます。件数は機器の全体で数えています。'}));
      d.levels.forEach(function(v){
        var ms={};on.forEach(function(t){t.mids.forEach(function(m){if(by[m].level===v.id)ms[m]=1;});});
        var rows=Object.keys(ms).map(function(m){return [m,whole.filter(function(t){return t.mids.indexOf(m)>=0;}).length];}).sort(function(a,b){return b[1]-a[1]||(a[0]<b[0]?-1:1);});
        box.append(el('h4',{text:v.name},el('small',{text:v.en+'・'+rows.length+'件'})));
        box.append(rows.length?el('ul',{},rows.map(function(r){
          return el('li',{},[el('button',{type:'button','data-m':r[0],'aria-pressed':String(st.hi===r[0]),on:{click:function(){st.hi=st.hi===r[0]?null:r[0];draw();var c=panel.querySelector('[data-m="'+r[0]+'"]');if(c)c.focus({preventScroll:true});}}},[el('span',{text:by[r[0]].name}),el('small',{text:r[1]+'件の脅威'})]),
            st.hi===r[0]?el('p',{},[by[r[0]].desc+' ',el('a',{href:'#'+r[0],text:'一覧で詳しく見る'})]):null]);
        })):el('p',{class:'hint',text:'この部品にはありません。'}));
      });
      return box;
    }
    function propTree(part){
      var ids=part.props.map(function(p){return p.id;});
      function branch(xs){
        return xs.length?el('ul',{},xs.map(function(p){
          var c=st.pids.has(p.id);
          return el('li',{},[el('label',{},[el('input',{type:'checkbox','data-p':p.id,checked:c,on:{change:function(e){toggleProp(p.id,e.target.checked);}}}),el('span',{text:p.name})]),
            c?branch(part.props.filter(function(q){return q.parent===p.id;})):null]);
        })):null;
      }
      return el('div',{class:'pt'},[el('p',{class:'hint',text:'印を変えると、脅威と図が変わります。選ぶと、下位の特性が開きます。'}),
        branch(part.props.filter(function(p){return ids.indexOf(p.parent)<0;}))]);
    }

    // 狭い画面では、図のすぐ下に説明を置き、部品表はその後にする（読む順と、Tab で動く順をそろえる）
    function place(){
      if(stacked.matches){if(panel.parentNode!==$('#side'))$('#bom').before(panel,note,sum);}
      else if(panel.previousElementSibling!==$('#sheet'))$('#sheet').after(panel,note,sum);
    }

    document.documentElement.classList.add('on');
    stacked.addEventListener('change',place);
    st.pids=new Set(d.devices[0].pids);st.part=worst().n;
    draw();
  }
})();
