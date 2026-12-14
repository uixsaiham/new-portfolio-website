/* ==========================================================================
   Animations — GSAP + ScrollTrigger.
   Simple hovers live in CSS. This file only handles sequenced and
   scroll-linked motion. Everything is skipped under prefers-reduced-motion.
   ========================================================================== */
window.Site = window.Site || {};

window.Site.animations = (function () {
  const root = document.documentElement;
  const EASE = 'expo.out';

  /* Split a block's text into word spans, keeping inline elements (em, span). */
  function splitWords(el) {
    const words = [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = 'word';
              span.textContent = part;
              words.push(span);
              frag.appendChild(span);
            }
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(el);
    return words;
  }

  function hero() {
    if (!document.getElementById('hero-title')) return;
    const tl = gsap.timeline({ defaults: { ease: EASE } });
    tl.fromTo('#hero-title .mask-word > span', { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 1.2, stagger: 0.045 })
      .fromTo(
        gsap.utils.toArray('[data-hero-mask]'),
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' },
        0.15
      )
      .fromTo(
        gsap.utils.toArray('[data-hero-mask] img'),
        { scale: 1.18 },
        { scale: 1, duration: 1.6, clearProps: 'transform' },
        0.15
      )
      .fromTo(
        gsap.utils.toArray('[data-hero-fade]'),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.06 },
        0.55
      );
  }

  function introWords() {
    document.querySelectorAll('[data-split-words]').forEach((el) => {
      const words = splitWords(el);
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 50%', scrub: 0.6 },
        }
      );
    });
  }

  function reveals() {
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.fromTo(
          batch,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: true }
        ),
    });
  }

  function projectImages() {
    document.querySelectorAll('.frame[data-mask]').forEach((frame) => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(12% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.4,
          ease: EASE,
          scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
        }
      );
    });
  }

  function processRules() {
    const grid = document.querySelector('.process-grid');
    if (!grid) return;
    gsap.fromTo(
      grid.querySelectorAll('.process-rule'),
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: 'expo.inOut',
        stagger: 0.14,
        scrollTrigger: { trigger: grid, start: 'top 82%', once: true },
      }
    );
  }

  /* Section titles: rule draws in, numeral counts up, words rise, meta fades in. */
  function sectionHeads() {
    document.querySelectorAll('[data-sh]').forEach((head) => {
      const num = head.querySelector('[data-sh-num]');
      const target = parseInt(num.dataset.shNum, 10) || 0;
      const counter = { v: 0 };
      num.textContent = '00';
      const tl = gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 85%', once: true } });
      tl.fromTo(head.querySelector('.sh-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.inOut' })
        .to(counter, {
          v: target,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(2, '0')),
        }, 0.25)
        .fromTo(head.querySelectorAll('.sh-word > span'), { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, ease: EASE, stagger: 0.07 }, 0.35)
        .fromTo(head.querySelector('.sh-meta'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE }, 0.6);
    });
  }

  /* Vertical intro label: its line draws down as the intro scrolls (desktop only). */
  function introLabel() {
    const rule = document.querySelector('.intro-label-rule');
    if (!rule || !window.matchMedia('(min-width: 1024px)').matches) return;
    gsap.fromTo(
      rule,
      { scaleY: 0, transformOrigin: '50% 0%' },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: rule.closest('section'), start: 'top 75%', end: 'bottom 70%', scrub: 0.6 },
      }
    );
  }

  /* Workflow and solution lines draw in sequence, left to right. */
  function connectors() {
    const groups = new Set();
    document.querySelectorAll('[data-connect]').forEach((line) => {
      groups.add(line.closest('[data-flow], [data-solutions]') || line);
    });
    groups.forEach((group) => {
      const lines = group.matches('[data-connect]') ? [group] : group.querySelectorAll('[data-connect]');
      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'expo.inOut',
          stagger: 0.22,
          scrollTrigger: { trigger: group, start: 'top 80%', once: true },
        }
      );
    });
  }

  /* Subtle depth on layered insets (phones over desktops, collage insets). */
  function depth() {
    document.querySelectorAll('[data-depth]').forEach((el) => {
      const amount = parseFloat(el.dataset.depth) || 8;
      gsap.fromTo(
        el,
        { yPercent: amount },
        {
          yPercent: -amount,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        }
      );
    });
  }

  function init() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.gsap || !window.ScrollTrigger) {
      root.classList.remove('motion-ok');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    hero();
    introWords();
    reveals();
    projectImages();
    processRules();
    sectionHeads();
    introLabel();
    connectors();
    depth();
    // Recalculate trigger positions once web fonts change line lengths.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  return { init };
})();
