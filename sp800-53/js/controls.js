(async () => {
  const PAGE = 60;
  const list = document.getElementById('list');
  const data = await loadControls(list);
  if (!data) return;
  const el = id => document.getElementById(id);
  const [q, fam, base, kind] = ['q', 'fam', 'base', 'kind'].map(el);
  const LEVEL = {O:'組織', S:'システム', 'O/S':'組織またはシステム'};
  /* 要点の言い回しと違う言葉でも見つかるようにする */
  const ALIAS = {'mfa':'多要素', '2fa':'多要素', 'パッチ':'欠陥の是正', 'ログ':'監査記録|ログ', 'ペンテスト':'ペネトレーション', 'poa&m':'行動計画',
    '個人情報':'pii|個人情報', 'テレワーク':'代替の勤務場所|リモートアクセス', '在宅勤務':'代替の勤務場所|リモートアクセス', '特権id':'特権', 'sbom':'sbom|来歴|構成要素の目録', 'dr':'代替処理拠点|復旧'};
  let shown = PAGE, results = [];

  fam.insertAdjacentHTML('beforeend', data.families.map(f => `<option value="${f.id}">${f.id} ${esc(f.jp)}</option>`).join(''));

  const normal = s => s.normalize('NFKC').toLowerCase().trim();
  const asId = s => {
    const m = normal(s).replace(/\s+/g, '').match(/^([a-z]{2})-?0*(\d+)(?:\(0*(\d+)\))?$/);
    return m ? `${m[1].toUpperCase()}-${m[2]}${m[3] ? `(${m[3]})` : ''}` : null;
  };
  data.all.forEach(c => { c.text = normal(`${c.id} ${c.jp} ${c.title} ${c.gist}`); });

  const match = (c, term) => {
    if (/^(a\.)?\d+(\.\d+)+$/.test(term)) return (c.iso || []).some(x => x.toLowerCase() === term);
    if (/^[a-z]{2}\.[a-z]{2}(-\d+)?$/.test(term)) return (c.csf || []).some(x => x.toLowerCase().startsWith(term));
    return (ALIAS[term] || term).split('|').some(t => c.text.includes(t));
  };

  function search() {
    const id = asId(q.value);
    const terms = normal(q.value).split(/\s+/).filter(Boolean);
    results = data.all.filter(c =>
      (!fam.value || c.fam === fam.value) &&
      (!base.value || (base.value === 'none' ? !c.bl : c.bl.includes(base.value))) &&
      (!kind.value || (kind.value === 'base') === !c.parent) &&
      (id ? c.id === id || c.parent === id : terms.every(t => match(c, t))));
    const gone = id ? data.gone.filter(g => g.id === id) : [];
    shown = PAGE;
    draw(gone);
    const p = new URLSearchParams();
    if (q.value.trim()) p.set(id ? 'id' : 'q', id || q.value.trim());
    if (fam.value) p.set('fam', fam.value);
    if (base.value) p.set('base', base.value);
    if (kind.value) p.set('kind', kind.value);
    history.replaceState(null, '', p.size ? '?' + p : location.pathname);
    if (id && results[0]?.id === id) list.querySelector('details').open = true;
  }

  const item = c => `<details class="${c.parent ? 'sub' : ''}" data-id="${esc(c.id)}"><summary><span class="id">${esc(c.id)}</span><b>${esc(c.jp)}<small lang="en">${esc(c.title)}</small>${c.gist ? `<span class="gist">${esc(c.gist)}</span>` : ''}</b>${baselineMarks(c.bl)}</summary></details>`;
  const body = c => `<div class="in"><pre lang="en">${esc(c.en)}</pre><dl>
    <dt>ベースライン</dt><dd>${baselineText(c.bl)}</dd>
    <dt>実装する単位</dt><dd>${LEVEL[c.by] || '指定なし'}</dd>
    ${c.parent ? `<dt>元になる統制</dt><dd>${controlLink(c.parent)}（この拡張を選ぶときは一緒に選ぶ）</dd>` : ''}
    <dt>CSF 2.0</dt><dd>${c.csf ? c.csf.join('、') : '対応表に記載なし'}</dd>
    <dt>ISO/IEC 27001:2022</dt><dd>${c.iso ? c.iso.join('、') : '対応表に記載なし'}</dd>
    <dt>ファミリー</dt><dd><a href="textbook.html#${c.fam}">${c.fam} の解説を読む</a></dd></dl></div>`;

  function draw(gone = []) {
    el('count').textContent = `${results.length.toLocaleString()} 件`;
    list.innerHTML = gone.map(g => `<p class="gone"><span class="id">${esc(g.id)}</span> <span lang="en">${esc(g.title)}</span> は廃止された番号です。${g.to.length ? '移動先：' + g.to.map(t => data.byId.has(t) ? controlLink(t) : `<a class="id" href="controls.html?fam=${esc(t)}">${esc(t)}</a>`).join('、') : esc(g.note)}</p>`).join('') +
      (results.length ? results.slice(0, shown).map(item).join('') : gone.length ? '' : '<p>当てはまる統制はありません。言葉を短くするか、絞り込みを外してください。</p>');
    el('more').hidden = results.length <= shown;
    el('more').textContent = `続きを表示（残り ${results.length - shown} 件）`;
  }

  /* 本文は開いたときに作る。1,000件を先に作ると表示が重くなるため */
  list.addEventListener('toggle', e => {
    const d = e.target;
    if (d.open && !d.querySelector('.in')) d.insertAdjacentHTML('beforeend', body(data.byId.get(d.dataset.id)));
  }, true);
  el('more').addEventListener('click', () => {
    const from = shown;
    shown += PAGE;
    draw();
    list.querySelectorAll('summary')[from]?.focus();
  });
  let timer;
  q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 120); });
  [fam, base, kind].forEach(s => s.addEventListener('change', search));
  el('clear').addEventListener('click', () => { [q, fam, base, kind].forEach(x => { x.value = ''; }); search(); q.focus(); });
  el('form').addEventListener('submit', e => { e.preventDefault(); search(); });

  const p = new URLSearchParams(location.search);
  q.value = p.get('id') || p.get('q') || '';
  fam.value = p.get('fam') || ''; base.value = p.get('base') || ''; kind.value = p.get('kind') || '';
  [fam, base, kind].forEach(s => { if (s.selectedIndex < 0) s.value = ''; });
  search();
})();
