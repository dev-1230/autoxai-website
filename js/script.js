// Navigation & Scroll Progress
const nav = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const scrollProgress = document.getElementById('scrollProgress');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (nav) nav.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  if (nav) {
    nav.classList.toggle('scrolled', scrollTop > 20);
  }
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
  }
}, { passive: true });

// Scroll Reveal Animations
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Card Cursor Spotlight Glow
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// Live Hero Workflow Node Cycling
const wfNodes = document.querySelectorAll('#workflowNodes .wf-node');
if (wfNodes.length > 0) {
  let activeIdx = 0;
  setInterval(() => {
    wfNodes[activeIdx].classList.remove('active');
    activeIdx = (activeIdx + 1) % wfNodes.length;
    wfNodes[activeIdx].classList.add('active');
  }, 2200);
}

// Interactive ROI / Time Saved Calculator
const leadsRange = document.getElementById('leadsRange');
const minsRange = document.getElementById('minsRange');
const leadsVal = document.getElementById('leadsVal');
const minsVal = document.getElementById('minsVal');
const hoursSaved = document.getElementById('hoursSaved');
const instantReplies = document.getElementById('instantReplies');

function updateROI() {
  if (!leadsRange || !minsRange) return;
  const leads = parseInt(leadsRange.value, 10);
  const mins = parseInt(minsRange.value, 10);
  const monthlyLeads = leads * 30;
  const monthlyHours = Math.round((monthlyLeads * mins) / 60);

  if (leadsVal) leadsVal.textContent = `${leads} / day`;
  if (minsVal) minsVal.textContent = `${mins} mins`;
  if (hoursSaved) hoursSaved.textContent = `${monthlyHours} hrs`;
  if (instantReplies) instantReplies.textContent = `${monthlyLeads}+`;
}

if (leadsRange && minsRange) {
  leadsRange.addEventListener('input', updateROI);
  minsRange.addEventListener('input', updateROI);
  updateROI();
}

// FAQ Accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Services Filter Tabs
const filterBtns = document.querySelectorAll('.filter-btn');
const serviceDetailCards = document.querySelectorAll('.service-detail-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    serviceDetailCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? 'grid' : 'none';
      if (match) card.classList.add('visible');
    });
  });
});

// Contact Page WhatsApp Brief Builder
const waBriefForm = document.getElementById('waBriefForm');
if (waBriefForm) {
  waBriefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bizName').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const goal = document.getElementById('bizGoal').value.trim();

    let message = `Hi Autoxai! I'm ${name}. I want to automate: ${service}.`;
    if (goal) message += ` Goal: ${goal}`;

    const url = `https://wa.me/919898761525?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
  });
}
