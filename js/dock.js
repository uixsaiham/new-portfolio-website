/* Floating menu, on every page. It takes over from the header as soon as scrolling starts. */
(() => {
  const root = document.documentElement;
  const dock = document.querySelector('.dock');
  if (!dock) return;
  const button = dock.querySelector('.dock-toggle');
  const label = button.querySelector('b');
  const items = dock.querySelector('.dock-items');
  const strip = document.querySelector('.doors, .chapters-nav');

  const open = (yes) => {
    dock.classList.toggle('is-open', yes);
    button.setAttribute('aria-expanded', yes);
    label.textContent = yes ? 'Close' : 'Menu';
    items.inert = !yes;
  };

  let queued = false;
  const update = () => {
    queued = false;
    const away = scrollY > 8;
    root.classList.toggle('is-scrolled', away);
    dock.inert = !away;
    if (!away) open(false);
    // Sit above the colour strip while it is on screen, and drop down once it has gone.
    const s = strip?.getBoundingClientRect();
    const covered = s && s.top < innerHeight && s.bottom > innerHeight - 90;
    dock.style.setProperty('--lift', `${covered ? Math.round(innerHeight - s.top) : 0}px`);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  open(false);
  update();

  button.addEventListener('click', () => open(!dock.classList.contains('is-open')));
  // The first click outside only closes the menu; it does not open the project underneath.
  document.addEventListener('click', (e) => {
    if (!dock.classList.contains('is-open') || dock.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    open(false);
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !dock.classList.contains('is-open')) return;
    if (items.contains(document.activeElement)) button.focus();
    open(false);
  });
  dock.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    open(false);
    // Links within the page glide there. The browser still handles the address and focus.
    if (a.getAttribute('href').startsWith('#') && root.classList.contains('motion')) {
      root.style.scrollBehavior = 'smooth';
      setTimeout(() => { root.style.scrollBehavior = ''; }, 1500);
    }
  });
})();
