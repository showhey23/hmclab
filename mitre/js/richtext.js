/* ===== richtext.js — ATT&CK データの文章表示と集計の共通部品 =====
   map / scenes / topology-3d / topology-3d-free の4画面が使う。
   データの文章には Markdown のリンク・<code>・バッククォート・実体参照が混ざるため、
   画面ごとに別の変換を書くと表示がずれる。変換はここだけに置く。 */
(function(){
  "use strict";
  var esc=function(s){ return (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); };
  var decode=function(s){ return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&'); };
  var LINK=/\[([^\]\n]+)\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g;
  var CITE=/\(引用: ?(?:[^()\n]|\([^()\n]*\))*\)/g;

  function html(t){
    if(t==null) return '';
    var codes=[];
    var keep=function(m,c){ codes.push('<code>'+esc(decode(c))+'</code>'); return '\u0001'+(codes.length-1)+'\u0002'; };
    var s=String(t).replace(/<br\s*\/?>\n?/g,'\n').replace(/<\/?b>/g,'**')
      .replace(/<code>([\s\S]*?)<\/code>/g,keep).replace(/`([^`]+)`/g,keep);
    s=esc(decode(s));
    s=s.replace(LINK,function(m,label,url){ return '<a href="'+url+'" target="_blank" rel="noopener">'+label+'</a>'; });
    s=s.replace(CITE,function(m){ return '<span class="cite">'+m+'</span>'; });
    // 元の訳文では箇条書きの改行が失われ、文の途中に「 * 」だけが残っている。行に戻す
    s=s.replace(/^\*(?!\*)([^*\n]+)\*(?!\*)/gm,'<b>$1</b>').replace(/ \*(?= |\*\*|<a |[ぁ-んァ-ヶ一-龠])[ ]*/g,'\n・')
      .replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/^[ \t]*[*-] +/gm,'・');
    return s.replace(/\u0001(\d+)\u0002/g,function(m,i){ return codes[+i]; });
  }

  function plain(t){
    return decode(String(t||'').replace(CITE,'').replace(LINK,'$1').replace(/<\/?(?:code|b|br)\s*\/?>/g,'').replace(/[`]|\*\*/g,'').replace(/(^|\s)\*(?=[\sぁ-んァ-ヶ一-龠])/g,'$1')).replace(/\s+/g,' ').trim();
  }
  /* 最初の1文。minLen に満たなければ次の文も足す */
  function first(t,minLen,maxLen){
    var parts=plain(t).split('。'), out='';
    for(var i=0;i<parts.length;i++){ if(!parts[i].trim()) continue; out+=parts[i]+(i<parts.length-1?'。':''); if(Array.from(out).length>=(minLen||1)) break; }
    var a=Array.from(out.trim()), max=maxLen||140;
    return a.length>max? a.slice(0,max-1).join('')+'…' : a.join('');
  }

  /* 1件の d3 に複数の D3FEND 技術が「; 」区切りで入っているので、1技術ずつに分ける */
  function d3list(d3){
    var out=[];
    (d3||[]).forEach(function(d){ var ids=String(d.id).split(/;\s*/), names=String(d.name).split(/;\s*/);
      ids.forEach(function(id,i){ if(id) out.push({id:id,name:names[i]||'',url:d.url}); }); });
    return out;
  }

  /* 緩和策の対応づけの集計。複数の戦術に出る技術は1回だけ数える。
     preOnly は M1056（侵害前の対策）だけが対応する技術の数 */
  function mapping(techs){
    var seen={}, n=0, mapped=0, preOnly=0;
    techs.forEach(function(t){ if(seen[t.id]) return; seen[t.id]=1; n++;
      var m=t.mits||[]; if(m.length) mapped++; if(m.length===1&&m[0].id==='M1056') preOnly++; });
    return {n:n, mapped:mapped, none:n-mapped, preOnly:preOnly, pct:n?Math.round(mapped/n*100):0};
  }

  function noMitigation(t){
    return '<b>予防策は公式に示されていません。検知で補います。</b> MITRE ATT&amp;CK は、この技術に緩和策（Mitigation）を対応づけていません。'
      +(t&&t.url?'検知の考え方は<a href="'+esc(t.url)+'" target="_blank" rel="noopener">公式ページ（'+esc(t.id)+'）</a>の Detection Strategy で確認できます。':'');
  }

  window.RT={esc:esc, html:html, plain:plain, first:first, d3list:d3list, mapping:mapping, noMitigation:noMitigation};
})();
