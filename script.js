document.getElementById('year').textContent = new Date().getFullYear();

// Accessible whole-card navigation, without intercepting nested links.
document.querySelectorAll('.project-clickable[data-href]').forEach(card => {
  card.addEventListener('click', event => {
    if (event.target.closest('a,button')) return;
    window.location.href = card.dataset.href;
  });
  card.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target === card) {
      event.preventDefault();
      window.location.href = card.dataset.href;
    }
  });
});
