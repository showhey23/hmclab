(async () => {
  const nest = document.getElementById('nest'), stack = document.getElementById('stack');
  const data = await loadControls(nest);
  if (!data) return;
  const {L, M, H, P} = data.baselines, all = data.total;
  const shared = data.all.filter(c => c.bl.includes('P') && c.bl !== 'P').length;
  nest.innerHTML = [['s1', 'Low', L, `${L}件`], ['s2', 'Moderate', M, `${M}件（Low に ${M - L} 件を追加）`], ['s3', 'High', H, `${H}件（Moderate に ${H - M} 件を追加）`],
    ['s0', 'カタログ全体', all, `${all.toLocaleString()}件`], ['sp', 'プライバシー', P, `${P}件（${shared} 件はセキュリティのベースラインとも共通）`]]
    .map(([cls, name, n, text]) => `<p class="row"><span>${name}</span><i class="${cls}" style="width:${n / all * 100}%"></i><em>${text}</em></p>`).join('');

  const max = Math.max(...data.families.map(f => f.controls.length));
  const PARTS = [['L', 's1', 'Low から'], ['M', 's2', 'Moderate で追加'], ['H', 's3', 'High で追加'], ['P', 'sp', 'プライバシーだけ'], ['none', 's0', 'どれにもない']];
  stack.innerHTML = data.families.map(f => {
    const n = splitByBaseline(f.controls);
    const label = PARTS.filter(p => n[p[0]]).map(p => `${p[2]} ${n[p[0]]}件`).join('、');
    return `<a href="textbook.html#${f.id}"><span class="id">${f.id}</span> ${esc(f.jp)}</a><span class="track" role="img" aria-label="${label}" title="${label}">${PARTS.filter(p => n[p[0]]).map(p => `<i class="${p[1]}" style="width:${n[p[0]] / max * 100}%"></i>`).join('')}</span><span class="num">${f.controls.length}</span>`;
  }).join('');
})();
