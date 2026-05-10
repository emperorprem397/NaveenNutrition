// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== HERO SLIDESHOW =====
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
let slideInterval;

function goToSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startSlideshow() {
  slideInterval = setInterval(() => goToSlide(current + 1), 4000);
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(slideInterval);
    goToSlide(parseInt(dot.dataset.index));
    startSlideshow();
  });
});

startSlideshow();

// ===== PRODUCT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// ===== CONTACT FORM → WHATSAPP =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('formName').value;
    const phone = document.getElementById('formPhone').value;
    const product = document.getElementById('formProduct').value;
    const message = document.getElementById('formMessage').value;
    const text = `Hi! My name is ${name}. Phone: ${phone}. Interested in: ${product || 'General enquiry'}. Message: ${message}`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(text)}`, '_blank');
  });
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.why-card, .product-card, .feat-card, .brand-pill, .contact-card, .gallery-item, .about-feat, .stat-item'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.style.color = '');
        link.style.color = '#1E90FF';
      }
    }
  });
});

// ===== LIVE SALES POPUP =====
const popup = document.getElementById('salesPopup');
const popupClose = document.getElementById('popupClose');
const popupName = document.getElementById('popupName');
const popupProduct = document.getElementById('popupProduct');

const fakeOrders = [
  { name: 'Rahul from Jodhpur', product: 'just ordered ON Gold Standard Whey! 💪' },
  { name: 'Vikram from Basni', product: 'just bought MuscleBlaze Biozyme Whey! 🔥' },
  { name: 'Arjun from MIA', product: 'just ordered Pure Gain Hard Gainer! 💥' },
  { name: 'Suresh from Jodhpur', product: 'just bought Fury Pre-Workout! ⚡' },
  { name: 'Rohit from Jodhpur', product: 'just ordered Platinum Creatine! 🏆' },
  { name: 'Deepak from Ratanada', product: 'just bought Omega-3 Fish Oil! ✅' },
  { name: 'Manish from Shastri Nagar', product: 'just ordered Mutant Whey 5LB! 💪' },
];

let popupTimeout;
function showPopup() {
  const order = fakeOrders[Math.floor(Math.random() * fakeOrders.length)];
  popupName.textContent = order.name;
  popupProduct.textContent = order.product;
  popup.classList.add('show');
  popupTimeout = setTimeout(() => popup.classList.remove('show'), 5000);
}

popupClose.addEventListener('click', () => {
  popup.classList.remove('show');
  clearTimeout(popupTimeout);
});

setTimeout(() => {
  showPopup();
  setInterval(showPopup, 18000);
}, 6000);

// ===== AI BOT TOGGLE =====
const botTrigger = document.getElementById('botTrigger');
const botWindow = document.getElementById('botWindow');
const botClose = document.getElementById('botClose');

botTrigger.addEventListener('click', () => {
  botWindow.classList.toggle('open');
});
botClose.addEventListener('click', () => {
  botWindow.classList.remove('open');
});

// ===== BOT SEND (handled by bot.js) — keyboard shortcut =====
const botInput = document.getElementById('botInput');
if (botInput) {
  botInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('botSend').click();
    }
  });
}
