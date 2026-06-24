document.addEventListener('DOMContentLoaded', () => {
  const secondSection = document.querySelector('.second-section');
  const hero = document.getElementById('hero');
  const body = hero?.querySelector('.character-body');
  const torsoImg = body?.querySelector('.torso');
  const cushions = Array.from(document.querySelectorAll('.podushki img'));
  const jumpButton = document.querySelector('.button-2s');

  if (!secondSection || !hero || !body || !torsoImg || cushions.length === 0) return;

  const JUMP_MS = 1250;
  const INITIAL_SPEED_PX_S = 300;

  let running = false;
  let jumping = false;
  let speed = INITIAL_SPEED_PX_S;
  let lastTs = 0;
  let rafId = 0;

  let sectionRect = null;
  let bases = [];

  const rand = (min, max) => min + Math.random() * (max - min);

  const intersects = (a, b) =>
    a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

  const shrinkRect = (rect, padX, padY) => ({
    left: rect.left + padX,
    right: rect.right - padX,
    top: rect.top + padY,
    bottom: rect.bottom - padY,
  });

  const measureBases = () => {
    sectionRect = secondSection.getBoundingClientRect();
    bases = cushions.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        el,
        baseX: r.left - sectionRect.left,
        width: r.width,
        x: r.left - sectionRect.left,
      };
    });

    for (const { el } of bases) el.style.translate = '0px 0px';
  };

  const stopLoop = () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const resetGame = () => {
    stopLoop();

    const sectionWidth = sectionRect.width;
    const widthFactor = Math.max(0.7, Math.min(1, sectionWidth / 700));
    speed = INITIAL_SPEED_PX_S * widthFactor;
    jumping = false;

    hero.classList.remove('is-game-running');
    body.classList.remove('jump-animation');
    body.style.animation = 'none';
    body.style.transform = 'translateY(0px)';
    body.offsetHeight;
    body.style.animation = '';
    body.style.transform = '';

    const torsoW = torsoImg.getBoundingClientRect().width;
    const rawMinGap = speed * (JUMP_MS / 1000) + torsoW * 0.55 + 140;
    const gapCap = sectionWidth * 0.32;
    const minGap = Math.min(rawMinGap, gapCap);
    const maxGap = minGap + Math.min(140, sectionWidth * 0.1);

    const startLeft = sectionWidth + 120 + rand(0, Math.min(260, sectionWidth * 0.35));
    let cursor = startLeft;

    for (const base of bases) {
      base.x = cursor;
      base.el.style.translate = `${base.x - base.baseX}px 0px`;
      cursor = base.x + base.width + rand(minGap, maxGap);
    }
  };

  const startLoop = () => {
    if (running) return;
    running = true;
    lastTs = performance.now();
    hero.classList.add('is-game-running');
    rafId = requestAnimationFrame(step);
  };

  const tryJump = () => {
    if (jumping) return;
    if (!running) startLoop();

    jumping = true;
    body.classList.add('jump-animation');

    window.setTimeout(() => {
      body.classList.remove('jump-animation');
      jumping = false;
    }, JUMP_MS);
  };

  const step = (ts) => {
    if (!running) return;

    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const torsoW = torsoImg.getBoundingClientRect().width;
    const rawMinGap = speed * (JUMP_MS / 1000) + torsoW * 0.55 + 140;
    const gapCap = sectionRect.width * 0.32;
    const minGap = Math.min(rawMinGap, gapCap);
    const maxGap = minGap + Math.min(140, sectionRect.width * 0.1);

    for (const base of bases) base.x -= speed * dt;

    const offscreen = bases
      .filter((b) => b.x + b.width < 0)
      .sort((a, b) => a.x - b.x);

    if (offscreen.length > 0) {
      let cursor = Math.max(...bases.map((b) => b.x + b.width));
      for (const base of offscreen) {
        cursor += rand(minGap, maxGap);
        base.x = cursor;
        cursor = base.x + base.width;
      }
    }

    for (const base of bases) {
      base.el.style.translate = `${base.x - base.baseX}px 0px`;
    }

    const torsoRect = torsoImg.getBoundingClientRect();
    const screenFactor = Math.max(0.65, Math.min(1, sectionRect.width / 600)); // <=1
    const shrinkX = 0.22 + (1 - screenFactor) * 0.08;
    const shrinkY = 0.12 + (1 - screenFactor) * 0.06;

    const heroTorsoRect = {
      left: torsoRect.left + torsoRect.width * shrinkX,
      right: torsoRect.right - torsoRect.width * shrinkX,
      top: torsoRect.top + torsoRect.height * shrinkY,
      bottom: torsoRect.bottom - torsoRect.height * shrinkY,
    };

    for (const base of bases) {
      const cRect = base.el.getBoundingClientRect();
      const cushionSafe = {
        left: cRect.left + cRect.width * (0.18 + (1 - screenFactor) * 0.05),
        right: cRect.right - cRect.width * (0.18 + (1 - screenFactor) * 0.05),
        top: cRect.top + cRect.height * (0.38 + (1 - screenFactor) * 0.05),
        bottom: cRect.top + cRect.height * (0.82 - (1 - screenFactor) * 0.04),
      };

      if (intersects(heroTorsoRect, cushionSafe)) {
        resetGame();
        return;
      }
    }


    rafId = requestAnimationFrame(step);
  };

  const onKeyDown = (e) => {

    if (e.code !== 'Space' && e.code !== 'Enter') return;
    e.preventDefault();
    tryJump();
  };

  hero.addEventListener('click', tryJump);
  window.addEventListener('keydown', onKeyDown);
  jumpButton?.addEventListener('click', tryJump);


  measureBases();
  resetGame();

  window.addEventListener('resize', () => {
    measureBases();
    resetGame();
  });
});

