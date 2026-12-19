(() => {
  // Size the framed headshot to run from the top of the name to the bottom of the buttons.
  const pfp = document.querySelector('.pfp');
  const text = document.querySelector('.hero-text');
  const name = document.querySelector('.hero h1');
  const fit = () => {
    if (!pfp || !text || !name) return;
    if (innerWidth <= 860) { pfp.style.width = ''; return; }
    const size = parseFloat(getComputedStyle(name).fontSize);
    pfp.style.width = Math.round(text.offsetHeight - 0.165 * size) + 'px';
  };
  fit();
  addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
})();
