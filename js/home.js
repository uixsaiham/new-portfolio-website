/* Homepage rooms: stacks the projects and keeps the colour strip in step. */
(() => {
  const work = document.querySelector('.work');
  const rooms = [...work.querySelectorAll('.room')];
  const strip = work.querySelector('.doors');
  const doors = [...strip.children];
  const starts = rooms.map((r) => document.getElementById(r.dataset.room));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // A room taller than the screen sticks by its bottom edge, so none of it is hidden.
  const measure = () => {
    const space = innerHeight - strip.offsetHeight;
    rooms.forEach((r) => r.style.setProperty('--stick', `${Math.min(0, space - r.offsetHeight)}px`));
  };

  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.5;
    const now = Math.max(0, starts.findLastIndex((s) => s.getBoundingClientRect().top <= line));
    doors.forEach((d, i) => (i === now ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  work.classList.add('is-stacked');
  const watch = new ResizeObserver(measure);
  rooms.forEach((r) => watch.observe(r));
  addEventListener('resize', () => { measure(); queue(); });
  addEventListener('scroll', queue, { passive: true });
  measure();
  update();

  // Smooth travel between rooms, unless the visitor prefers less motion.
  strip.addEventListener('click', (e) => {
    const i = doors.indexOf(e.target.closest('a'));
    if (i < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, '', doors[i].hash);
    starts[i].scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  });

  // Tabbing back to a link that a later room has covered brings its room into view.
  work.addEventListener('focusin', (e) => {
    const i = rooms.indexOf(e.target.closest('.room'));
    if (i < 0 || !e.target.matches(':focus-visible')) return;
    requestAnimationFrame(() => {
      const next = starts[i + 1];
      const past = next ? next.getBoundingClientRect().top < innerHeight * 0.6 : work.getBoundingClientRect().bottom < innerHeight * 0.6;
      if (past) starts[i].scrollIntoView();
    });
  });
})();
