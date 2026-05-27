/* Main JavaScript for Freya Joan.
   Interactions included: mobile navigation, scroll reveal, product detail modal,
   scent matcher quiz, and hidden story/about reveal panels. */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Reveal elements softly as the user scrolls.
const revealItems = document.querySelectorAll('.reveal-on-scroll');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Product details for the collection page.
const scentDetails = {
  peach: {
    title: 'Peach Brave',
    description: 'Peach Brave is designed for the moment before stepping forward. It feels warm, visible, and quietly defiant.',
    notes: ['Mood: Confidence', 'Top notes: ripe peach and soft spice', 'Story role: Joan’s first borrowed courage']
  },
  pear: {
    title: 'Pear Charm',
    description: 'Pear Charm is softer and more magnetic. It creates an atmosphere of attraction without becoming loud.',
    notes: ['Mood: Attraction', 'Top notes: orchard pear, amber, petals', 'Story role: the beauty of being noticed']
  },
  lime: {
    title: 'Lime Boost',
    description: 'Lime Boost is sharp and fresh. It represents the moment of realisation when the wearer begins to question the transformation.',
    notes: ['Mood: Inner Self', 'Top notes: lime zest, vanilla smoke', 'Story role: clarity after dependence']
  }
};

const modal = document.querySelector('#product-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const modalNotes = document.querySelector('#modal-notes');
const modalClose = document.querySelector('.modal-close');

function openProductModal(scentKey) {
  const detail = scentDetails[scentKey];
  if (!modal || !detail || !modalTitle || !modalDescription || !modalNotes) return;

  modalTitle.textContent = detail.title;
  modalDescription.textContent = detail.description;
  modalNotes.innerHTML = '';
  detail.notes.forEach((note) => {
    const li = document.createElement('li');
    li.textContent = note;
    modalNotes.appendChild(li);
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.product-detail-btn').forEach((button) => {
  button.addEventListener('click', () => openProductModal(button.dataset.scent));
});

if (modalClose) {
  modalClose.addEventListener('click', closeProductModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProductModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeProductModal();
});

// Simple scent matcher quiz.
const resultText = document.querySelector('.quiz-result');
document.querySelectorAll('.quiz-choice').forEach((choice) => {
  choice.addEventListener('click', () => {
    document.querySelectorAll('.quiz-choice').forEach((btn) => btn.classList.remove('selected'));
    choice.classList.add('selected');

    const result = scentDetails[choice.dataset.result];
    if (resultText && result) {
      resultText.textContent = `Recommended scent: ${result.title}. ${result.description}`;
    }
  });
});

// Hidden story/about reveal panels.
document.querySelectorAll('.reveal-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.target);
    if (!target) return;

    target.classList.toggle('open');
    button.textContent = target.classList.contains('open') ? (button.dataset.open || 'Hide details') : (button.dataset.closed || 'Discover more');
  });
});
