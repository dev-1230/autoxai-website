// 1. 3D Tilt + Spotlight on Simulator Card
const simCard = document.getElementById('simCard');
if (simCard) {
  simCard.addEventListener('mousemove', (e) => {
    const rect = simCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;

    simCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    simCard.style.setProperty('--mx', `${x}px`);
    simCard.style.setProperty('--my', `${y}px`);
  });

  simCard.addEventListener('mouseleave', () => {
    simCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

// 2. Interactive Mode Tabs + Live Pipeline Cycling
const modes = {
  crm: {
    steps: [
      ['Instant Lead Capture', 'Website, Instagram & Ads synced live'],
      ['AI Qualification Bot', 'Engages & qualifies leads on WhatsApp'],
      ['Smart CRM Pipeline', 'Auto-tags deal, assigns owner & books call']
    ],
    logs: [
      '[autoxai.crm] New lead synced from Meta Ads',
      '[autoxai.crm] Deal moved to Qualified • Follow-up queued'
    ]
  },
  whatsapp: {
    steps: [
      ['24/7 Instant Reply', 'Responds to customer DMs in under 2s'],
      ['Smart FAQ & Pricing', 'Answers queries in English & Hinglish'],
      ['Auto Slot Booking', 'Confirms calendar & sends reminder']
    ],
    logs: [
      '[autoxai.wa] Customer inquiry answered at 02:14 AM',
      '[autoxai.wa] Demo call booked & calendar invite sent'
    ]
  },
  growth: {
    steps: [
      ['Zero Missed Leads', 'Every enquiry tracked automatically'],
      ['7-Day Follow-Up Drip', 'Automated WhatsApp & SMS nurturing'],
      ['Revenue Dashboard', 'Real-time ROI & conversion tracking']
    ],
    logs: [
      '[autoxai.grow] 14 dormant leads re-engaged automatically',
      '[autoxai.grow] +38% faster response-to-close rate'
    ]
  }
};

const pipeRows = document.querySelectorAll('.pipe-row');
const simTabs = document.querySelectorAll('.sim-tab');
const simTerminal = document.getElementById('simTerminal');

function setMode(modeKey) {
  const data = modes[modeKey];
  if (!data) return;

  ['step1', 'step2', 'step3'].forEach((prefix, idx) => {
    const t = document.getElementById(`${prefix}Title`);
    const d = document.getElementById(`${prefix}Desc`);
    if (t) t.textContent = data.steps[idx][0];
    if (d) d.textContent = data.steps[idx][1];
  });

  if (simTerminal) {
    simTerminal.innerHTML = data.logs
      .map(line => `<div class="term-line"><span class="term-ok">✓</span> <span>${line}</span></div>`)
      .join('');
  }
}

simTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    simTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    setMode(tab.dataset.mode);
  });
});

if (pipeRows.length > 0) {
  let idx = 0;
  setInterval(() => {
    pipeRows[idx].classList.remove('active');
    idx = (idx + 1) % pipeRows.length;
    pipeRows[idx].classList.add('active');
  }, 2000);
}

// 3. Interactive Constellation Particle Network
const canvas = document.getElementById('networkCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let nodes = [];
  const mouse = { x: null, y: null };
  const nodeCount = 55;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initNodes() {
    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 0.8
    }));
  }

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 229, 180, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(108, 99, 255, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null) {
        const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mDist < 160) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 229, 180, ${(1 - mDist / 160) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  initNodes();
  draw();
  window.addEventListener('resize', () => {
    resize();
    initNodes();
  });
}
