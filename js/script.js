// Subtle interactive glow following cursor on halo
const halo = document.querySelector('.halo');
if (halo) {
  window.addEventListener('mousemove', (e) => {
    const xPct = 50 + ((e.clientX / window.innerWidth) - 0.5) * 12;
    const yPct = 42 + ((e.clientY / window.innerHeight) - 0.5) * 12;
    halo.style.left = `${xPct}%`;
    halo.style.top = `${yPct}%`;
  }, { passive: true });
}
