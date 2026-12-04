// Smooth Magnetic Cursor Glow + Parallax Logo + Interactive Dragging Particle Trail
const cursorGlow = document.getElementById('cursorGlow');
const heroLogo = document.getElementById('heroLogo');
const canvas = document.getElementById('dragCanvas');

const mouse = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  smoothX: window.innerWidth / 2,
  smoothY: window.innerHeight / 2,
  active: false,
  dragging: false
};

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;

  // Subtle magnetic 3D parallax on the hero logo
  if (heroLogo) {
    const dx = (e.clientX / window.innerWidth - 0.5) * 18;
    const dy = (e.clientY / window.innerHeight - 0.5) * 18;
    heroLogo.style.transform = `perspective(800px) rotateY(${dx}deg) rotateX(${-dy}deg) translate3d(${dx * 0.45}px, ${dy * 0.45}px, 0)`;
  }
}, { passive: true });

window.addEventListener('mousedown', () => { mouse.dragging = true; });
window.addEventListener('mouseup', () => { mouse.dragging = false; });

if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let trail = [];
  const particleCount = 46;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.7 + 0.8
    }));
  }

  function spawnTrailNode(x, y, burst = false) {
    trail.push({
      x: x + (Math.random() - 0.5) * (burst ? 16 : 6),
      y: y + (Math.random() - 0.5) * (burst ? 16 : 6),
      vx: (Math.random() - 0.5) * (burst ? 1.8 : 0.7),
      vy: (Math.random() - 0.5) * (burst ? 1.8 : 0.7),
      life: 1,
      size: burst ? Math.random() * 2.8 + 1.5 : Math.random() * 2 + 1
    });
    if (trail.length > 70) trail.shift();
  }

  window.addEventListener('mousemove', (e) => {
    spawnTrailNode(e.clientX, e.clientY, mouse.dragging);
  }, { passive: true });

  function animate() {
    // Smooth eased lag for cursor glow (drags smoothly behind cursor)
    mouse.smoothX += (mouse.x - mouse.smoothX) * 0.1;
    mouse.smoothY += (mouse.y - mouse.smoothY) * 0.1;

    if (cursorGlow) {
      cursorGlow.style.transform = `translate3d(${mouse.smoothX - 170}px, ${mouse.smoothY - 170}px, 0)`;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ambient constellation nodes that softly gravitate/drag toward cursor
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (mouse.active) {
        const dx = mouse.smoothX - p.x;
        const dy = mouse.smoothY - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 1) {
          const force = (1 - dist / 220) * (mouse.dragging ? 0.045 : 0.018);
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }

      // Gentle velocity damping
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 212, 170, 0.45)';
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(108, 99, 255, ${(1 - d / 120) * 0.18})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Connect nodes directly to the smoothed cursor
      if (mouse.active) {
        const md = Math.hypot(p.x - mouse.smoothX, p.y - mouse.smoothY);
        if (md < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.smoothX, mouse.smoothY);
          ctx.strokeStyle = `rgba(0, 212, 170, ${(1 - md / 160) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Draw silky dragged cursor ribbon + particles
    for (let i = trail.length - 1; i >= 0; i--) {
      const t = trail[i];
      t.x += t.vx;
      t.y += t.vy;
      t.life -= 0.028;

      if (t.life <= 0) {
        trail.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(t.x, t.y, t.size * t.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 170, ${t.life * 0.55})`;
      ctx.fill();

      if (i > 0) {
        const prev = trail[i - 1];
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = `rgba(108, 99, 255, ${t.life * 0.25})`;
        ctx.lineWidth = 1.2 * t.life;
        ctx.stroke();
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  initParticles();
  animate();
  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });
}
