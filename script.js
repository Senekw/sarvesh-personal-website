(() => {
  const root = document.documentElement;
  const body = document.body;
  const header = document.querySelector('header.site');
  const hero = document.querySelector('.hero');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setHdr = () => root.style.setProperty('--hdr', header.offsetHeight + 'px');
  setHdr();
  if ('ResizeObserver' in window) new ResizeObserver(setHdr).observe(header);

  const links = [...document.querySelectorAll('.nav a')];
  const onScroll = () => {
    body.classList.toggle('at-top', scrollY < 8);
    if (innerHeight + scrollY >= root.scrollHeight - 4) {
      links.forEach((a, i) => a.classList.toggle('on', i === links.length - 1));
    }
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    [hero, ...links.map((a) => document.querySelector(a.getAttribute('href')))].forEach((s) => s && spy.observe(s));
  }

  const reveal = [...document.querySelectorAll('.rise, .ground')];
  if (reduce || !('IntersectionObserver' in window)) {
    reveal.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => io.observe(el));
  }

  if (reduce) return;

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.setProperty('--px', 0);
      hero.style.setProperty('--py', 0);
    });
  }

  const cv = document.querySelector('.fx');
  const ctx = cv.getContext('2d');
  const small = innerWidth < 700;
  const rand = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, heroH = hero.offsetHeight;

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    heroH = hero.offsetHeight;
  };
  size();
  let resizeT = 0;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(size, 150);
  });

  const glow = (rgb) => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, `rgba(${rgb},1)`);
    grd.addColorStop(0.35, `rgba(${rgb},.55)`);
    grd.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grd;
    g.fillRect(0, 0, 32, 32);
    return c;
  };
  const light = [glow('255,255,255'), glow('226,234,246')];
  const blue = [glow('103,135,182'), glow('133,161,200')];

  const make = (init) => {
    const seed = Math.random() > 0.86;
    return {
      seed,
      x: rand(0, W),
      y: init ? rand(0, H) : H + rand(10, 60),
      z: Math.random(),
      s: seed ? rand(14, 20) : rand(9, 20),
      vy: seed ? rand(-8, -2) : rand(-18, -6),
      wind: seed ? rand(10, 22) : 0,
      sw: rand(6, 16),
      sf: rand(0.4, 1.1),
      tw: rand(1, 2.6),
      ph: rand(0, Math.PI * 2),
      k: Math.random() < 0.5 ? 0 : 1,
    };
  };
  const motes = Array.from({ length: small ? 24 : 48 }, () => make(true));

  const flies = Array.from({ length: small ? 1 : 3 }, (_, i) => ({
    x: rand(0.1, 0.9),
    y: rand(0.15, 0.6),
    a: rand(0, Math.PI * 2),
    v: rand(46, 70),
    sc: rand(0.8, 1.1),
    ph: rand(0, Math.PI * 2),
    c: [['#5576A8', '#85A1C8'], ['#6787B6', '#A5BBD3'], ['#44628F', '#C2CEE0']][i % 3],
  }));

  const drawSeed = (p, onHero, alpha) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.sin(p.ph) * 0.3);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = onHero ? 'rgba(255,255,255,.9)' : 'rgba(85,118,168,.75)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI / 2 + (i - 4) * 0.33;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * p.s * 0.45, Math.sin(ang) * p.s * 0.45);
    }
    ctx.moveTo(0, 0);
    ctx.lineTo(0, p.s * 0.5);
    ctx.stroke();
    ctx.restore();
  };

  const drawFly = (f, t) => {
    const s = (small ? 12 : 15) * f.sc;
    const flap = Math.abs(Math.sin(t * 11 + f.ph)) * 0.7 + 0.3;
    const x = f.x * W;
    const y = f.y * H;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.max(-0.25, Math.min(0.25, Math.cos(f.a) * 0.25)));
    ctx.globalAlpha = 0.95;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side * flap, 1);
      ctx.fillStyle = f.c[0];
      ctx.beginPath();
      ctx.ellipse(0.7 * s, -0.45 * s, 0.75 * s, 0.6 * s, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = f.c[1];
      ctx.beginPath();
      ctx.ellipse(0.55 * s, 0.45 * s, 0.5 * s, 0.42 * s, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#2B3440';
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.14 * s, 0.7 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  let last = 0;
  let lastY = scrollY;
  let raf = 0;

  const frame = (now) => {
    const t = now / 1000;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    const dy = scrollY - lastY;
    lastY = scrollY;
    ctx.clearRect(0, 0, W, H);

    for (const p of motes) {
      p.y += p.vy * dt - dy * (0.15 + p.z * 0.35);
      p.x += (p.wind + Math.sin(t * p.sf + p.ph) * p.sw) * dt;
      if (p.y < -70 || p.y > H + 70 || p.x < -70 || p.x > W + 70) {
        Object.assign(p, make(false));
        if (dy < 0) p.y = rand(-60, -10);
      }
      const onHero = p.y + scrollY < heroH;
      const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * p.tw + p.ph));
      if (p.seed) {
        drawSeed(p, onHero, tw * 0.9);
      } else {
        ctx.globalAlpha = tw * (onHero ? 0.6 : 0.32);
        const img = (onHero ? light : blue)[p.k];
        ctx.drawImage(img, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
    }
    ctx.globalAlpha = 1;

    for (const f of flies) {
      f.a += (Math.sin(t * 0.7 + f.ph) * 0.9 + Math.sin(t * 1.9 + 2 * f.ph) * 0.5) * dt;
      f.x += (Math.cos(f.a) * f.v * dt) / W;
      f.y += (Math.sin(f.a) * f.v * 0.6 * dt) / H;
      if (f.x < -0.05) f.x = 1.05;
      if (f.x > 1.05) f.x = -0.05;
      if (f.y < 0.08 || f.y > 0.85) {
        f.a = -f.a;
        f.y = Math.max(0.08, Math.min(0.85, f.y));
      }
      drawFly(f, t);
    }

    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      last = 0;
      lastY = scrollY;
      raf = requestAnimationFrame(frame);
    }
  });
})();
