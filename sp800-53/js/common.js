/* controls.json を読み、各ページで使う部品を用意する。 */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const BASELINE_NAMES = {L:'Low', M:'Moderate', H:'High', P:'プライバシー'};
const baselineText = bl => bl ? [...bl].map(k => BASELINE_NAMES[k]).join('・') : 'どのベースラインにもない';
const baselineMarks = bl => `<span class="bl" role="img" aria-label="ベースライン：${baselineText(bl)}">` +
  [...'LMHP'].map(k => `<i class="${bl.includes(k) ? 'on' : ''}${k === 'P' ? ' p' : ''}">${k}</i>`).join('') + '</span>';
const controlUrl = id => 'controls.html?id=' + encodeURIComponent(id);
const controlLink = id => `<a class="id" href="${controlUrl(id)}">${esc(id)}</a>`;

/* 1ファミリーの統制を、最初に含まれるベースラインで分ける */
const splitByBaseline = controls => {
  const n = {L:0, M:0, H:0, P:0, none:0};
  controls.forEach(c => { n[c.bl[0] || 'none']++; });
  return n;
};

async function loadControls(target) {
  try {
    const res = await fetch('controls.json');
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    data.all = data.families.flatMap(f => f.controls.map(c => Object.assign(c, {fam: f.id})));
    data.byId = new Map(data.all.map(c => [c.id, c]));
    return data;
  } catch (e) {
    target.innerHTML = '<p class="warn"><b>統制のデータを読み込めませんでした。</b> ページを再読み込みしてください。手元のファイルを直接開いている場合は、簡易サーバー経由で開いてください。</p>';
    return null;
  }
}
