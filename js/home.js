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

  /* Motion ---------------------------------------------------------------- */
  const root = document.documentElement;
  const moving = root.classList.contains('motion');
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const hero = document.querySelector('.hero');
  const read = document.querySelector('#about-title');

  // Values the CSS turns into movement. Rooms finish arriving just before they lock in place.
  const animate = () => {
    if (!moving) return;
    const h = innerHeight;
    const tops = starts.map((s) => s.getBoundingClientRect().top);
    hero.style.setProperty('--hero', clamp(scrollY / h).toFixed(3));
    rooms.forEach((r, i) => {
      r.style.setProperty('--in', clamp((h - tops[i]) / (h * 0.88)).toFixed(3));
      r.style.setProperty('--cover', (i + 1 < tops.length ? clamp(1 - tops[i + 1] / h) : 0).toFixed(3));
    });
    read.style.setProperty('--read', clamp((h * 0.92 - read.getBoundingClientRect().top) / (h * 0.55)).toFixed(3));
  };

  if (moving) {
    // The About headline lights up word by word.
    const words = read.textContent.trim().split(/\s+/);
    read.style.setProperty('--n', words.length);
    read.replaceChildren(...words.flatMap((w, i) => {
      const el = Object.assign(document.createElement('span'), { className: 'word', textContent: w });
      el.style.setProperty('--i', i);
      return i ? [' ', el] : [el];
    }));

    const once = (els, margin, fn) => {
      const io = new IntersectionObserver((list) => list.forEach((e) => {
        if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); }
      }), { rootMargin: `0px 0px ${margin} 0px` });
      els.forEach((el) => io.observe(el));
    };

    // Text blocks rise in, staggered within their group.
    ['.room h2, .room .say p', '.more h2, .more li, .more .btn', '.about-text p', '.jobs li > div', '.creds > div', '.how-say > *', '.useful > h2, .useful details', '.contact > :not(.foot)'].forEach((sel) => {
      const seen = new Map();
      document.querySelectorAll(sel).forEach((el) => {
        const group = el.closest('.room, ul, ol') || el.parentElement;
        const d = seen.get(group) || 0;
        seen.set(group, d + 1);
        el.style.setProperty('--d', Math.min(d, 3));
        el.classList.add('rv');
      });
    });
    once(document.querySelectorAll('.rv'), '-8%', (el) => {
      el.classList.add('in');
      setTimeout(() => el.classList.remove('rv', 'in'), 1300); // hand over to the hover styles
    });

    const steps = document.querySelector('.steps');
    [...steps.children].forEach((li, i) => li.style.setProperty('--i', i));
    once([steps], '-20%', () => {
      steps.classList.add('in');
      setTimeout(() => steps.classList.add('done'), 1600);
    });

    // 30% counts up. Its width is fixed first so nothing beside it moves.
    once(document.querySelectorAll('[data-count]'), '-25%', (el) => {
      const end = Number(el.textContent);
      const t0 = performance.now();
      el.style.width = `${el.offsetWidth}px`;
      const tick = (t) => {
        const p = clamp((t - t0) / 1100);
        el.textContent = Math.round(end * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(tick);
        else el.style.width = '';
      };
      requestAnimationFrame(tick);
    });

    if (matchMedia('(hover: hover)').matches) {
      // Glides towards the pointer instead of jumping to it, then stops when it arrives.
      const glide = (paint) => {
        const at = { x: 0, y: 0 };
        const to = { x: 0, y: 0 };
        let last = 0;
        const step = (t) => {
          const k = 1 - Math.exp(-Math.min(Math.max(t - last, 0), 50) / 140);
          last = t;
          at.x += (to.x - at.x) * k;
          at.y += (to.y - at.y) * k;
          const done = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.001;
          if (done) Object.assign(at, to);
          paint(at.x, at.y);
          if (done) last = 0;
          else requestAnimationFrame(step);
        };
        return (x, y, jump) => {
          Object.assign(to, { x, y });
          if (jump) Object.assign(at, to);
          if (!last) { last = performance.now(); requestAnimationFrame(step); }
        };
      };

      const light = glide((x, y) => {
        hero.style.setProperty('--mx', `${(x * innerWidth).toFixed(1)}px`);
        hero.style.setProperty('--my', `${(y * innerHeight).toFixed(1)}px`);
      });
      hero.addEventListener('pointermove', (e) => {
        const b = hero.getBoundingClientRect();
        light((e.clientX - b.left) / innerWidth, (e.clientY - b.top) / innerHeight, !hero.classList.contains('is-lit'));
        hero.classList.add('is-lit');
      });
      hero.addEventListener('pointerleave', () => hero.classList.remove('is-lit'));

      // Screens lean slightly towards the pointer.
      rooms.forEach((room) => {
        const lift = room.querySelector('.lift');
        if (lift) {
          // Cards lifted out of a screen: each follows the pointer by its own depth (see css).
          const drift = glide((x, y) => { lift.style.setProperty('--mx', x.toFixed(4)); lift.style.setProperty('--my', y.toFixed(4)); });
          room.addEventListener('pointermove', (e) => drift(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
          room.addEventListener('pointerleave', () => drift(0, 0));
          return;
        }
        const shots = room.matches('.r-orbyt') ? [] : [...room.querySelectorAll('img')];
        if (!shots.length) return;
        const lean = glide((x, y) => shots.forEach((s) => {
          s.style.transform = x || y ? `perspective(1600px) rotateY(${(x * 4).toFixed(3)}deg) rotateX(${(-y * 3).toFixed(3)}deg)` : '';
        }));
        room.addEventListener('pointermove', (e) => lean(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
        room.addEventListener('pointerleave', () => lean(0, 0));
      });
    }
  }

  let queued = false;
  const update = () => {
    queued = false;
    animate();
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
