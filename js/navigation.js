/* ==========================================================================
   Navigation — sticky header state, smooth anchors, active section,
   mobile menu and the Dhaka local-time clock.
   ========================================================================== */
window.Site = window.Site || {};

window.Site.navigation = (function () {
  const header = document.querySelector('[data-header]');
  const indicator = document.querySelector('[data-nav-indicator]');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const menu = document.querySelector('[data-menu]');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');

  /* ---- Smooth anchor navigation (uses Lenis when available) ---- */
  function scrollToTarget(hash) {
    const target = hash === '#top' ? document.body : document.querySelector(hash);
    if (!target) return;
    const lenis = window.Site.lenis;
    if (lenis) {
      lenis.scrollTo(hash === '#top' ? 0 : target, { duration: 1.4 });
    } else if (hash === '#top') {
      window.scrollTo({ top: 0 });
    } else {
      target.scrollIntoView();
    }
    // Move focus for keyboard and screen-reader users without a second jump.
    if (hash !== '#top') {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
    history.replaceState(null, '', hash);
  }

  function bindAnchors() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (hash.length < 2) return;
      e.preventDefault();
      if (menu && menu.classList.contains('is-open')) closeMenu(false);
      scrollToTarget(hash);
    });
  }

  /* ---- Header background after scrolling ---- */
  function bindHeader() {
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ---- Dark header over sections marked [data-dark-section] ---- */
  function bindDarkSections() {
    const dark = Array.from(document.querySelectorAll('[data-dark-section]'));
    if (!dark.length || !('IntersectionObserver' in window)) return;
    const state = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => state.set(e.target, e.isIntersecting));
        header.classList.toggle('is-dark', Array.from(state.values()).some(Boolean));
      },
      // Only the top strip of the viewport (where the header sits) counts.
      { rootMargin: '-2% 0px -94% 0px' }
    );
    dark.forEach((s) => observer.observe(s));
  }

  /* ---- Active section indicator ----
     The dot sits under the active link and travels from the word's left edge
     to its right edge as that section scrolls from the top of the screen to
     its end. Under reduced motion it stays centred. */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeId = null;
  let activeLink = null;
  let activeSection = null;
  let ticking = false;

  function sectionProgress(section) {
    const navH = header ? header.offsetHeight : 0;
    const vh = window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - vh;
    const start = top - navH;
    const end = Math.min(top + section.offsetHeight - vh, maxScroll);
    if (end <= start) return window.scrollY >= start ? 1 : 0;
    return Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
  }

  function placeIndicator(animate) {
    if (!indicator || !activeLink) return;
    const dot = indicator.offsetWidth;
    const travel = activeLink.offsetWidth - dot;
    const p = reduceMotion.matches ? 0.5 : sectionProgress(activeSection);
    const x = activeLink.offsetLeft + travel * p;
    // Glide when jumping to another link; follow the scroll directly otherwise.
    indicator.style.transition = animate ? '' : 'opacity 0.3s';
    indicator.style.transform = `translateX(${x}px)`;
  }

  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    activeLink = null;
    navLinks.forEach((link) => {
      const on = link.dataset.navLink === id;
      link.setAttribute('aria-current', on ? 'true' : 'false');
      if (on) activeLink = link;
    });
    activeSection = id ? document.querySelector(`[data-nav-section="${id}"]`) : null;
    if (!indicator) return;
    if (activeLink && activeSection) {
      placeIndicator(true);
      indicator.style.opacity = '1';
    } else {
      indicator.style.opacity = '0';
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      placeIndicator(false);
    });
  }

  function bindActiveSection() {
    const sections = Array.from(document.querySelectorAll('[data-nav-section]'));
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.dataset.navSection, entry.isIntersecting));
        // The last section in document order that crosses the middle band wins.
        const current = sections.map((s) => s.dataset.navSection).filter((id) => visible.get(id)).pop();
        setActive(current || null);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => placeIndicator(false));
  }

  /* ---- Case-study chapter index ----
     Links: [data-toc] a[href="#id"] · Sections: [data-cs-section] */
  function bindToc() {
    const toc = document.querySelector('[data-toc]');
    if (!toc || !('IntersectionObserver' in window)) return;
    const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
    const sections = links.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.setAttribute('aria-current', l.getAttribute('href') === '#' + entry.target.id ? 'true' : 'false'));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ---- Mobile menu ---- */
  function openMenu() {
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    if (window.Site.lenis) window.Site.lenis.stop();
    setTimeout(() => closeBtn.focus(), 50);
  }

  function closeMenu(returnFocus = true) {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    if (window.Site.lenis) window.Site.lenis.start();
    if (returnFocus) openBtn.focus();
  }

  function bindMenu() {
    if (!menu || !openBtn || !closeBtn) return;
    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', () => closeMenu());
    document.addEventListener('keydown', (e) => {
      if (!menu.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') {
        // Keep focus inside the open menu.
        const items = Array.from(menu.querySelectorAll('a, button'));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Close if the viewport grows past the mobile breakpoint.
    window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
      if (e.matches && menu.classList.contains('is-open')) closeMenu(false);
    });
  }

  /* ---- Dhaka local time ---- */
  function bindClock() {
    const clocks = document.querySelectorAll('[data-clock]');
    if (!clocks.length) return;
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit' });
    const tick = () => clocks.forEach((el) => (el.textContent = fmt.format(new Date())));
    tick();
    setInterval(tick, 30000);
  }

  function init() {
    bindAnchors();
    if (header) { bindHeader(); bindDarkSections(); }
    bindActiveSection();
    bindToc();
    bindMenu();
    bindClock();
  }

  return { init };
})();
