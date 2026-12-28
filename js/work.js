/* Project pages and library: reveals on scroll and the chapter strip. */
(() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  if (root.classList.contains('motion')) {
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('in');
      setTimeout(() => e.target.classList.remove('rv', 'in'), 1600); // hand over to the hover styles
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal], .contact > :not(.foot)').forEach((el) => {
      const i = el.parentElement.matches('dl') ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty('--d', Math.min(i, 4));
      el.classList.add('rv');
      io.observe(el);
    });
  }

  const strip = document.querySelector('.chapters-nav');
  if (!strip) return;
  const links = [...strip.children];
  const chapters = links.map((a) => document.querySelector(a.hash));
  let queued = false;
  const update = () => {
    queued = false;
    const now = Math.max(0, chapters.findLastIndex((c) => c.getBoundingClientRect().top <= innerHeight * 0.5));
    links.forEach((a, i) => (i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
  strip.addEventListener('click', (e) => {
    const i = links.indexOf(e.target.closest('a'));
    if (i < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, '', links[i].hash);
    chapters[i].scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  });
})();
