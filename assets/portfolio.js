const filters = document.querySelector('.filters');
const cards = document.querySelectorAll('.project-card');
const status = document.querySelector('#project-status');

filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  let visible = 0;
  for (const card of cards) {
    card.hidden = selected.dataset.filter !== 'Tous' &&
      card.dataset.category !== selected.dataset.filter;
    if (!card.hidden) visible += 1;
  }
  status.textContent = visible === 1 ? '1 projet affiché' : `${visible} projets affichés`;
});
