// Progressive enhancement only: the page is complete without this file.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = [...document.querySelectorAll('.card')];

  // "$ cat README.md" types itself out, then the cards load in.
  const typed = document.querySelector('.typed');
  const text = typed.textContent;
  const showCards = () => {
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.setProperty('--delay', `${n++ * 70}ms`);
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    cards.forEach((c) => io.observe(c));
  };

  if (reduce) {
    cards.forEach((c) => c.classList.add('is-in'));
  } else {
    typed.textContent = '';
    let i = 0;
    const tick = () => {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 45 + Math.random() * 55);
      else setTimeout(showCards, 180);
    };
    setTimeout(tick, 350);
  }

  // Spotlight that follows the pointer across each card.
  if (matchMedia('(hover: hover)').matches) {
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }
})();
