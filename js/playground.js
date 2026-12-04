/* =========================================================
   Gravity playground — tiny 2D physics, cans you can throw
   ========================================================= */
(() => {
  const cv = document.getElementById('playCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const card = cv.parentElement;
  const countEl = document.getElementById('canCount');
  const FL = [
    { a: '#24439a', b: '#d3d7dd' },
    { a: '#b83a3f', b: '#dcd6d4' },
    { a: '#e0a52e', b: '#e2ded4' },
    { a: '#4f8fd1', b: '#dde3ea' }
  ];
  const R = 30, MAX = 30;
  let W = 0, H = 0, cans = [], zeroG = false, visible = false, started = false;
  let drag = null, pointer = { x: 0, y: 0 };

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  new ResizeObserver(resize).observe(cv);
  resize();

  function spawn(x, y, vx = 0, vy = 0) {
    if (cans.length >= MAX) cans.shift();
    cans.push({ x, y, vx, vy, a: (Math.random() - 0.5) * 0.6, va: (Math.random() - 0.5) * 3, f: FL[(Math.random() * FL.length) | 0] });
    countEl.textContent = cans.length;
  }

  function step(dt) {
    const g = zeroG ? 0 : 1600;
    for (const c of cans) {
      if (c === drag) {
        c.vx = (pointer.x - c.x) * 14;
        c.vy = (pointer.y - c.y) * 14;
      } else {
        c.vy += g * dt;
        if (zeroG) { c.vx *= 0.999; c.vy *= 0.999; }
      }
      c.x += c.vx * dt; c.y += c.vy * dt; c.a += c.va * dt;

      // walls
      if (c.y > H - R) { c.y = H - R; c.vy *= -0.42; c.vx *= 0.96; c.va = c.vx / R; if (Math.abs(c.vy) < 30) c.vy = 0; }
      if (c.y < R && c.vy < 0) { c.y = R; c.vy *= -0.6; }
      if (c.x < R) { c.x = R; c.vx = Math.abs(c.vx) * 0.6; }
      if (c.x > W - R) { c.x = W - R; c.vx = -Math.abs(c.vx) * 0.6; }
      c.va *= 0.995;
    }
    // collisions
    for (let i = 0; i < cans.length; i++) {
      for (let j = i + 1; j < cans.length; j++) {
        const A = cans[i], B = cans[j];
        const dx = B.x - A.x, dy = B.y - A.y, d2 = dx * dx + dy * dy, min = R * 2;
        if (d2 >= min * min || d2 === 0) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, overlap = (min - d) / 2;
        A.x -= nx * overlap; A.y -= ny * overlap; B.x += nx * overlap; B.y += ny * overlap;
        const rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
        if (rv < 0) {
          const imp = -(1 + 0.4) * rv / 2;
          A.vx -= imp * nx; A.vy -= imp * ny; B.vx += imp * nx; B.vy += imp * ny;
          A.va -= imp * 0.01; B.va += imp * 0.01;
        }
      }
    }
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function drawCan(c) {
    // soft floor shadow
    const lift = Math.min((H - R - c.y) / 300, 1);
    ctx.fillStyle = `rgba(29,39,66,${0.12 * (1 - lift)})`;
    ctx.beginPath(); ctx.ellipse(c.x, H - 6, 26 * (1 - lift * 0.5), 5, 0, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(c.a);
    roundRect(-17, -32, 34, 64, 7);
    ctx.fillStyle = c.f.b; ctx.fill();
    ctx.save(); ctx.clip();
    // real-can style diagonal livery
    ctx.fillStyle = c.f.a;
    ctx.beginPath(); ctx.moveTo(-17, -32); ctx.lineTo(8, -32); ctx.lineTo(2, -1); ctx.lineTo(-17, -1); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(17, 3); ctx.lineTo(17, 32); ctx.lineTo(-6, 32); ctx.closePath(); ctx.fill();
    // metallic highlight
    const hl = ctx.createLinearGradient(-17, 0, 17, 0);
    hl.addColorStop(0, 'rgba(0,0,0,.18)'); hl.addColorStop(0.3, 'rgba(255,255,255,.45)'); hl.addColorStop(0.45, 'rgba(255,255,255,0)'); hl.addColorStop(1, 'rgba(0,0,0,.22)');
    ctx.fillStyle = hl; ctx.fillRect(-17, -32, 34, 64);
    ctx.restore();
    ctx.fillStyle = '#d6303a'; ctx.font = '900 8px Outfit, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('Red Bull', 0, -6);
    ctx.beginPath(); ctx.arc(0, 6, 4, 0, Math.PI * 2); ctx.fillStyle = '#f2c230'; ctx.fill();
    ctx.fillStyle = '#c9ced8';
    roundRect(-14, -36, 28, 6, 3); ctx.fill();
    roundRect(-14, 30, 28, 6, 3); ctx.fill();
    ctx.restore();
  }

  let last = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min((now - last) / 1000 || 0, 0.033); last = now;
    step(dt / 2); step(dt / 2);
    ctx.clearRect(0, 0, W, H);
    for (const c of cans) drawCan(c);
  }
  requestAnimationFrame(loop);

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !started) {
      started = true;
      for (let i = 0; i < 8; i++) setTimeout(() => spawn(W * (0.2 + Math.random() * 0.6), -40, (Math.random() - 0.5) * 200, 0), i * 160);
    }
  }, { threshold: 0.2 }).observe(cv);

  const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointerdown', e => {
    const p = pos(e); pointer = p;
    let hit = null;
    for (let i = cans.length - 1; i >= 0; i--) {
      const c = cans[i];
      if ((c.x - p.x) ** 2 + (c.y - p.y) ** 2 < R * R * 1.4) { hit = c; break; }
    }
    if (hit) { drag = hit; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; }
    else spawn(p.x, p.y);
  });
  cv.addEventListener('pointermove', e => { pointer = pos(e); });
  const release = () => { if (drag) { drag.va = drag.vx / 200; drag = null; cv.style.cursor = ''; } };
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);

  document.getElementById('zeroG').addEventListener('click', e => {
    zeroG = !zeroG;
    e.currentTarget.classList.toggle('active', zeroG);
    card.classList.toggle('zero', zeroG);
    if (zeroG) cans.forEach(c => { c.vy -= 250 + Math.random() * 300; c.vx += (Math.random() - 0.5) * 200; c.va += (Math.random() - 0.5) * 3; });
  });
  document.getElementById('shake').addEventListener('click', () => {
    cans.forEach(c => { c.vy -= 500 + Math.random() * 600; c.vx += (Math.random() - 0.5) * 700; c.va += (Math.random() - 0.5) * 8; });
  });
  document.getElementById('clear').addEventListener('click', () => { cans = []; countEl.textContent = 0; });
})();
