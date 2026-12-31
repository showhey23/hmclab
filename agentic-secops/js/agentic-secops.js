(() => {
  const panels = [...document.querySelectorAll('.panel')];
  const tabs = [...document.querySelectorAll('.tabs a')];
  const back = document.querySelector('.back');
  let returnTo = null;

  const panelFor = hash => {
    const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    return target ? { target, panel: target.closest('.panel') } : { target: null, panel: null };
  };

  function show() {
    const { target, panel } = panelFor(location.hash);
    const current = panel || panels[0];
    panels.forEach(p => { p.hidden = p !== current; });
    tabs.forEach(t => {
      const on = t.hash.slice(1) === current.id;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    // 隠れていた要素には、表示した後でないとブラウザが移動できない
    if (target && target !== current) target.scrollIntoView();
    else scrollTo({ top: 0, behavior: 'instant' });
    if (current.id !== 'refs') returnTo = null;
    back.hidden = !returnTo;
  }

  document.querySelector('.tabs').addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
    next.focus();
    next.click();
  });

  document.addEventListener('click', e => {
    const cite = e.target.closest('a.src');
    if (cite) returnTo = { hash: '#' + cite.closest('.panel').id, y: scrollY };
  });
  back.addEventListener('click', () => {
    const { hash, y } = returnTo;
    returnTo = null;
    history.pushState(null, '', hash);
    show();
    scrollTo({ top: y, behavior: 'instant' });
  });
  addEventListener('hashchange', show);
  addEventListener('popstate', show);

  const wide = matchMedia('(min-width:1001px)');
  const syncToc = () => document.querySelectorAll('.toc details').forEach(d => { d.open = wide.matches; });
  wide.addEventListener('change', syncToc);
  syncToc();
  document.querySelectorAll('.toc a').forEach(a => a.addEventListener('click', () => {
    if (!wide.matches) a.closest('details').open = false;
  }));

  const seen = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.closest('.panel').querySelectorAll('.toc a').forEach(a => a.classList.toggle('on', a.hash === '#' + target.id));
  }), { rootMargin: '-15% 0px -75% 0px' });
  document.querySelectorAll('.body > section[id]').forEach(s => seen.observe(s));

  document.querySelectorAll('.quiz').forEach(quiz => {
    const questions = [...quiz.querySelectorAll('.q')];
    const score = quiz.querySelector('.score');
    const update = () => {
      const done = questions.filter(q => q.dataset.done);
      score.textContent = `${questions.length}問中 ${done.length}問に回答、正解 ${done.filter(q => q.dataset.done === '1').length}問`;
    };
    questions.forEach(q => {
      const buttons = [...q.querySelectorAll('button')];
      const right = buttons[+q.dataset.a];
      buttons.forEach(b => b.addEventListener('click', () => {
        buttons.forEach(x => { x.disabled = true; });
        right.classList.add('good');
        if (b !== right) b.classList.add('bad');
        q.dataset.done = b === right ? '1' : '0';
        const ex = q.querySelector('.ex');
        ex.hidden = false;
        ex.querySelector('b').textContent = b === right ? '正解です。' : `不正解です。正解：${right.textContent}。`;
        update();
      }));
    });
    update();
  });

  show();
})();
