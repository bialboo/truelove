// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Filtro
const filterBtns = document.querySelectorAll('.filter-btn');
const charCards = document.querySelectorAll('.char-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    charCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.role === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

const modal = document.getElementById('charModal');
const closeModalBtn = document.getElementById('closeModal');

if (modal && closeModalBtn) {
  charCards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      document.getElementById('modalImg').src = img.src;
      document.getElementById('modalImg').alt = card.dataset.name;
      document.getElementById('modalBadge').textContent = card.dataset.badge;
      document.getElementById('modalName').textContent = card.dataset.name;

      document.getElementById('modalSpecs').innerHTML = `
        <li><strong>Hangul:</strong> ${card.dataset.hangul}</li>
        <li><strong>Data de Nascimento:</strong> ${card.dataset.birth}</li>
        <li><strong>Idade:</strong> ${card.dataset.age}</li>
        <li><strong>Gênero:</strong> ${card.dataset.gender}</li>
        <li><strong>Altura:</strong> ${card.dataset.height}</li>
      `;

      document.getElementById('modalBio').textContent = card.dataset.bio;
      modal.showModal();
    });
  });

  closeModalBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();
    const isInDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!isInDialog) modal.close();
  });
}