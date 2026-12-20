// Turns a page's list of steps into a click-through walkthrough.
// Each <li> in .steps names the diagram parts it lights up:
//   data-on="nodeId edgeId ..."   (ids of <g class="nd"> and <path class="ed"> in the SVG)
// Without JavaScript the full list and diagram show as they are.
(() => {
  const steps = [...document.querySelectorAll('.steps > li')];
  if (!steps.length) return;
  document.documentElement.classList.add('js');
  const prev = document.getElementById('prev'), next = document.getElementById('next');
  const count = document.getElementById('count'), bar = document.getElementById('bar');
  const parts = [...document.querySelectorAll('.fig .nd, .fig .ed, .fig .elab')];
  let cur = 0;

  function show(i, focus) {
    cur = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach((s, k) => s.classList.toggle('cur', k === cur));
    const on = new Set((steps[cur].dataset.on || '').split(/\s+/).filter(Boolean));
    parts.forEach(p => p.classList.toggle('on', on.has(p.id) || on.has(p.dataset.for)));
    count.textContent = `Step ${cur + 1} of ${steps.length}`;
    bar.style.width = `${(100 * (cur + 1)) / steps.length}%`;
    prev.disabled = cur === 0;
    next.disabled = cur === steps.length - 1;
    panTo(on);
    if (focus) {
      history.replaceState(null, '', `#step-${cur + 1}`);
      steps[cur].querySelector('h2').focus({ preventScroll: true });
      // On phones the sticky diagram covers the top of the screen: keep the new
      // step heading just below it.
      const h = steps[cur].querySelector('h2').getBoundingClientRect();
      const fig = document.querySelector('.fig').getBoundingClientRect();
      if (getComputedStyle(document.querySelector('.fig')).position === 'sticky' && innerWidth <= 900 && (h.top < fig.bottom || h.top > innerHeight - 80))
        scrollBy({ top: h.top - fig.bottom - 16, behavior: calm.matches ? 'auto' : 'smooth' });
    }
  }

  // On narrow screens the diagram scrolls sideways; centre the parts in use.
  const pan = document.querySelector('.fig .pan');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  function panTo(on) {
    if (!pan || pan.scrollWidth <= pan.clientWidth) return;
    const boxes = [...document.querySelectorAll('.fig .nd')].filter(n => on.has(n.id)).map(n => n.getBoundingClientRect());
    if (!boxes.length) return;
    const left = Math.min(...boxes.map(b => b.left)), right = Math.max(...boxes.map(b => b.right));
    const p = pan.getBoundingClientRect();
    const mid = (left + right) / 2 - p.left + pan.scrollLeft;
    pan.scrollTo({ left: mid - pan.clientWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }

  prev.addEventListener('click', () => show(cur - 1, true));
  next.addEventListener('click', () => show(cur + 1, true));
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1, true); }
  });
  // Clicking (or pressing Enter on) a box jumps to the first step that explains it.
  document.querySelectorAll('.fig .nd').forEach(n => {
    n.setAttribute('tabindex', '0');
    n.setAttribute('role', 'button');
    const go = () => {
      const k = steps.findIndex(s => (s.dataset.on || '').split(/\s+/).includes(n.id));
      if (k >= 0) show(k, true);
    };
    n.addEventListener('click', go);
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  steps.forEach(s => s.querySelector('h2').setAttribute('tabindex', '-1'));
  const m = location.hash.match(/^#step-(\d+)$/);
  show(m ? +m[1] - 1 : 0, false);
})();
