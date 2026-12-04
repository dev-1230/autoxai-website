// Small Coming Soon Popup
const comingPopup = document.getElementById('comingPopup');
const closePopup = document.getElementById('closePopup');

if (comingPopup) {
  setTimeout(() => {
    comingPopup.classList.add('show');
  }, 350);
}

if (closePopup && comingPopup) {
  closePopup.addEventListener('click', () => {
    comingPopup.classList.remove('show');
  });
}

// Subtle Cursor Spotlight on Service Cards
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});
