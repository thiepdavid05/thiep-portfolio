(() => {
  document.documentElement.classList.add('js');
  // hide the floating WhatsApp button on the contact section
  const fab = document.querySelector('.fab'), contact = document.getElementById('contact');
  if (fab && contact && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => fab.classList.toggle('hide', e.isIntersecting), { threshold: .25 }).observe(contact);
  const strip = document.getElementById('dockStrip');
  const pills = [...strip.querySelectorAll('.pill')];
  const targets = pills.map(p => document.querySelector(p.getAttribute('href')));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // keep the active pill centred inside the strip (never scrolls the page)
  const centre = pill => {
    const left = pill.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  };
  let current = null;
  const setActive = i => {
    if (current === i) return;
    current = i;
    pills.forEach((p, n) => {
      p.classList.toggle('is-active', n === i);
      n === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current');
    });
    centre(pills[i]);
  };

  // scroll-spy: the section crossing the upper third of the viewport is active
  const spy = () => {
    const line = innerHeight * 0.34;
    let idx = 0;
    targets.forEach((t, i) => { if (t.getBoundingClientRect().top <= line) idx = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) idx = targets.length - 1;
    setActive(idx);
  };
  let ticking = false;
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { spy(); ticking = false; }); }
  }, { passive: true });
  addEventListener('resize', spy);
  spy();

  // mouse drag-to-scroll for the menu strip and the horizontal rails
  const drag = el => {
    let down = false, startX = 0, startLeft = 0, moved = false;
    el.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; el.classList.add('dragging'); }
      if (moved) el.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => { down = false; setTimeout(() => el.classList.remove('dragging'), 0); });
    el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  };
  drag(strip);
  const rail = document.getElementById('galleryRail');
  if (rail) drag(rail);

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
