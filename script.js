// 1. Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
if (menuBtn) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
}

// 2. Game Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.game-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.category;
    cards.forEach(card => {
      card.style.display = (category === 'all' || card.dataset.category === category) ? 'flex' : 'none';
    });
  });
});

// 3. Form Validation
const form = document.getElementById('request-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const game = document.getElementById('gametitle').value.trim();
    const msg = document.getElementById('form-msg');

    if (!user || !game) {
      msg.textContent = 'Please fill in both fields.';
      msg.style.color = '#f43f5e';
    } else {
      msg.textContent = `Thanks ${user}! Request for "${game}" received.`;
      msg.style.color = '#4ade80';
      form.reset();
    }
  });
}
