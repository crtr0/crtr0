// Progressive enhancement only: the page is complete without this file.
(() => {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.nav');
  const indicator = document.querySelector('.nav-indicator');
  const sections = [...document.querySelectorAll('.section')];
  const links = new Map(
    [...document.querySelectorAll('.nav a')].map((a) => [a.hash.slice(1), a])
  );

  // Header gets a hairline once the page scrolls.
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal sections (and stagger their list rows) as they enter the viewport.
  sections.forEach((s) => {
    s.classList.add('reveal');
    s.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', Math.min(i, 12)));
  });
  const revealer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        revealer.unobserve(e.target);
      }
    }),
    { rootMargin: '0px 0px -12% 0px' }
  );
  sections.forEach((s) => revealer.observe(s));

  // Fade the nav edges only where there is more to scroll to.
  const fadeNav = () => {
    nav.classList.toggle('fade-l', nav.scrollLeft > 4);
    nav.classList.toggle('fade-r', nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4);
  };
  nav.addEventListener('scroll', fadeNav, { passive: true });
  window.addEventListener('resize', fadeNav);
  fadeNav();

  // Slide an underline under the nav link for the section in view.
  let active = null;
  const moveIndicator = (link) => {
    if (!link) {
      indicator.classList.remove('is-on');
      return;
    }
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.classList.add('is-on');
  };
  const setActive = (id) => {
    const link = links.get(id) || null;
    if (link === active) return;
    active?.classList.remove('is-active');
    link?.classList.add('is-active');
    active = link;
    moveIndicator(link);
    // Keep the active link visible when the nav scrolls sideways on small screens.
    if (link && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2, behavior: 'smooth' });
    }
  };

  const spy = () => {
    const line = window.innerHeight * 0.35;
    let current = null;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= line) current = s.id;
    }
    setActive(current);
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { spy(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', () => moveIndicator(active));
  document.fonts?.ready.then(() => moveIndicator(active));
  spy();
})();
