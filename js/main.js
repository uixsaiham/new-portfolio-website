/* ==========================================================================
   Main — sets up Lenis smooth scrolling (synced with GSAP), then starts
   navigation and animations.
   ========================================================================== */
(function () {
  window.Site = window.Site || {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }
  window.Site.lenis = lenis;

  /* Expertise accordion: one panel open at a time */
  document.querySelectorAll('[data-accordion]').forEach((list) => {
    const items = list.querySelectorAll('.xp-item');
    const set = (item, open) => {
      item.classList.toggle('is-open', open);
      item.querySelector('.xp-trigger').setAttribute('aria-expanded', String(open));
      item.querySelector('.xp-panel').inert = !open;
    };
    items.forEach((item) => {
      item.querySelector('.xp-trigger').addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        items.forEach((other) => set(other, false));
        set(item, open);
        if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 700);
      });
    });
  });

  window.Site.navigation.init();
  window.Site.animations.init();
})();
