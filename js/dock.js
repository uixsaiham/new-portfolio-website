/* The menus on every page: a floating one that takes over from the header as soon as
   scrolling starts, and a full-screen one behind the hamburger on phones. */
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
  // Links within the page glide there. The browser still handles the address and focus.
  const follow = (e, close) => {
    const a = e.target.closest('a');
    if (!a) return;
    close(false);
    if (a.getAttribute('href').startsWith('#') && root.classList.contains('motion')) {
      root.style.scrollBehavior = 'smooth';
      setTimeout(() => { root.style.scrollBehavior = ''; }, 1500);
    }
  };
  dock.addEventListener('click', (e) => follow(e, open));

  /* Hamburger: phones only ------------------------------------------------ */
  const top = document.querySelector('.top');
  const burger = top.querySelector('.burger');
  const behind = [...document.body.children].filter((el) => el !== top && el !== dock && !el.matches('script'));
  const phone = matchMedia('(max-width: 759px)');
  const full = (yes) => {
    if (yes === root.classList.contains('menu-open')) return;
    root.classList.toggle('menu-open', yes);
    burger.setAttribute('aria-expanded', yes);
    behind.forEach((el) => { el.inert = yes; }); // nothing under the open menu can be reached
  };
  burger.addEventListener('click', () => full(!root.classList.contains('menu-open')));
  top.addEventListener('click', (e) => follow(e, full));
  phone.addEventListener('change', () => full(false));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !root.classList.contains('menu-open')) return;
    full(false);
    burger.focus();
  });
  addEventListener('pageshow', () => full(false)); // coming back with the browser's Back button
})();
