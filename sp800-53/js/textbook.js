(async () => {
  const leaf = document.getElementById('leaf'), toc = document.getElementById('toc'), pick = document.getElementById('pick');
  const basics = document.getElementById('basics');
  const data = await loadControls(leaf);
  if (!data) return;
  const order = ['basics', ...data.families.map(f => f.id)];
  const names = Object.fromEntries(data.families.map(f => [f.id, f.jp]));
  names.basics = '基礎';

  toc.innerHTML = order.map(k => `<a href="#${k}">${k === 'basics' ? '' : `<span class="id">${k}</span>`}${esc(names[k])}</a>`).join('');
  pick.innerHTML = order.map(k => `<option value="${k}">${k === 'basics' ? '' : k + ' '}${esc(names[k])}</option>`).join('');
  pick.addEventListener('change', () => { location.hash = pick.value; });

  /* 対応表の件数が多い順に並べる。同じ件数なら番号順 */
  const top = (controls, key, cut, max) => {
    const n = {};
    controls.forEach(c => new Set((c[key] || []).map(cut)).forEach(x => { n[x] = (n[x] || 0) + 1; }));
    return Object.entries(n).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en', {numeric: true})).slice(0, max).map(x => x[0]);
  };

  function family(id) {
    const f = data.families.find(x => x.id === id), t = FAMILIES[id], n = splitByBaseline(f.controls);
    const has = k => f.controls.filter(c => c.bl.includes(k)).length;
    const baseOnly = f.controls.filter(c => !c.parent);
    const csf = top(f.controls, 'csf', x => x.split('-')[0], 5), iso = top(f.controls, 'iso', x => x, 8);
    return `<h1><span class="id">${id}</span>${esc(f.jp)}<small lang="en">${esc(f.name)}</small></h1>
      <p class="lead">${esc(t.sum)}</p>
      <p class="counts"><span>統制 <b>${baseOnly.length}</b></span><span>拡張 <b>${f.controls.length - baseOnly.length}</b></span><span>Low <b>${has('L')}</b></span><span>Moderate <b>${has('M')}</b></span><span>High <b>${has('H')}</b></span><span>プライバシー <b>${has('P')}</b></span><span>どれにもない <b>${n.none}</b></span></p>
      <h2>まず押さえる統制</h2>
      <dl class="keys">${t.keys.map(([k, text]) => { const c = data.byId.get(k); return `<div><dt>${controlLink(k)} ${baselineMarks(c.bl)}<span>${esc(c.jp)}</span></dt><dd>${esc(text)}</dd></div>`; }).join('')}</dl>
      <h2>自社の点検で聞くこと</h2><ul>${t.check.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h2>間違えやすい点</h2><div class="warn"><p>${esc(t.trap)}</p></div>
      <h2>基本の統制の一覧</h2>
      <div class="scroll"><table class="tight"><thead><tr><th scope="col">番号</th><th scope="col">名称</th><th scope="col">ベースライン</th></tr></thead><tbody>${baseOnly.map(c => `<tr><td>${controlLink(c.id)}</td><td>${esc(c.jp)}</td><td>${baselineMarks(c.bl)}</td></tr>`).join('')}</tbody></table></div>
      <h2>ほかの枠組みとの対応</h2>
      <p>NIST の対応表で、このファミリーの統制と多く結び付いている項目です。CSF 2.0 では ${csf.length ? csf.map(x => `<a class="id" href="controls.html?q=${x}&amp;fam=${id}">${x}</a>`).join('、') : '記載がありません'}。ISO/IEC 27001:2022 では ${iso.length ? iso.map(x => `<a class="id" href="controls.html?q=${x}&amp;fam=${id}">${x}</a>`).join('、') : '記載がありません'}。</p>
      <p class="note">関連があることを示すもので、同じ内容だという意味ではありません。統制ごとの対応は検索の画面にあります。</p>
      <p>関係の深いファミリー：${t.rel.map(r => `<a href="#${r}">${r} ${esc(names[r])}</a>`).join('、')}</p>
      <div class="btns"><a class="btn main" href="controls.html?fam=${id}">${id} の統制をすべて見る</a></div>`;
  }

  function show(first) {
    const want = decodeURIComponent(location.hash.slice(1));
    const id = order.includes(want) ? want : 'basics', i = order.indexOf(id);
    const turn = `<nav class="turn" aria-label="前後の章">${[i - 1, i + 1].map((j, side) => order[j] ? `<a href="#${order[j]}">${side ? '' : '← '}${esc(names[order[j]])}${side ? ' →' : ''}</a>` : '<span></span>').join('')}</nav>`;
    leaf.innerHTML = (id === 'basics' ? basics.innerHTML : family(id)) + turn;
    toc.querySelectorAll('a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    pick.value = id;
    document.title = `${id === 'basics' ? '基礎' : id + ' ' + names[id]}｜SP 800-53 の教科書`;
    if (!first) { scrollTo(0, 0); leaf.focus({preventScroll: true}); }
  }
  addEventListener('hashchange', () => show(false));
  show(true);
})();
