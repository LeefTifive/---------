const body = document.body;
const loader = document.querySelector('.loader');
const themeToggle = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
const backToTop = document.querySelector('.back-to-top');
const phoneInput = document.getElementById('phone');
const phoneMessage = document.getElementById('phone-message');
const bookingForm = document.querySelector('.booking-form');
const formSuccess = document.querySelector('.form-success');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxClose = document.querySelector('.lightbox__close');
const galleryItems = document.querySelectorAll('.gallery-item');
const compareRange = document.querySelector('.compare__range');
const compareAfter = document.querySelector('.compare__image--after');
const reviewCards = document.querySelectorAll('.review-card');
const sliderButtons = document.querySelectorAll('.slider-btn');
const stats = document.querySelectorAll('.stat h3');
const countdownItems = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};

const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
const savedTheme = localStorage.getItem('barber-theme');
if (savedTheme) {
  body.setAttribute('data-theme', savedTheme);
} else if (prefersLight) {
  body.setAttribute('data-theme', 'light');
}

function updateThemeButton() {
  const icon = themeToggle?.querySelector('.theme-toggle__icon');
  if (!icon) return;
  icon.textContent = body.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
}

function toggleTheme() {
  const nextTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', nextTheme);
  localStorage.setItem('barber-theme', nextTheme);
  updateThemeButton();
}

function initLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => loader?.classList.add('is-hidden'), 650);
  });
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function initNav() {
  navToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });
}

function initBackToTop() {
  window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 600 ? 'grid' : 'none';
  });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initPhoneValidation() {
  phoneInput?.addEventListener('input', () => {
    const digits = phoneInput.value.replace(/\D/g, '').slice(0, 9);
    const normalized = digits ? `+380${digits}` : '+380';
    phoneInput.value = normalized;

    if (digits.length === 9) {
      phoneMessage.textContent = 'Номер виглядає коректно.';
      phoneMessage.style.color = 'var(--accent)';
      phoneInput.setAttribute('aria-invalid', 'false');
    } else if (digits.length > 0) {
      phoneMessage.textContent = 'Введіть 9 цифр після +380.';
      phoneMessage.style.color = '#ff8c42';
      phoneInput.setAttribute('aria-invalid', 'true');
    } else {
      phoneMessage.textContent = 'Телефон починається з +380.';
      phoneMessage.style.color = 'var(--accent)';
      phoneInput.setAttribute('aria-invalid', 'true');
    }
  });
}

function validateBooking(event) {
  event.preventDefault();
  const name = bookingForm.querySelector('input[name="name"]').value.trim();
  const phoneValue = phoneInput.value.trim();
  const phoneDigits = phoneValue.replace(/\D/g, '');
  const isValidPhone = phoneDigits.length === 12 && phoneValue.startsWith('+380');

  if (!name || !isValidPhone || !bookingForm.querySelector('select[name="barber"]').value || !bookingForm.querySelector('select[name="service"]').value || !bookingForm.querySelector('input[name="date"]').value || !bookingForm.querySelector('input[name="time"]').value) {
    formSuccess.textContent = 'Будь ласка, заповніть усі поля правильно.';
    formSuccess.style.color = '#ff8c42';
    return;
  }

  formSuccess.textContent = `Дякуємо, ${name}! Ми зв’яжемося з вами найближчим часом.`;
  formSuccess.style.color = 'var(--accent)';
  bookingForm.reset();
  phoneInput.value = '+380';
  phoneMessage.textContent = '';
}

function initGallery() {
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-lightbox');
      lightboxImage.src = src;
      lightboxImage.alt = item.querySelector('img').alt;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  document.body.style.overflow = '';
}

function initCompare() {
  compareRange?.addEventListener('input', (event) => {
    const value = event.target.value;
    compareAfter.style.width = `${value}%`;
  });
}

function initReviews() {
  let currentIndex = 0;

  function showReview(index) {
    reviewCards.forEach((card, cardIndex) => {
      card.classList.toggle('active', cardIndex === index);
    });
  }

  sliderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const direction = button.getAttribute('data-direction');
      currentIndex = direction === 'next' ? (currentIndex + 1) % reviewCards.length : (currentIndex - 1 + reviewCards.length) % reviewCards.length;
      showReview(currentIndex);
    });
  });

  setInterval(() => {
    currentIndex = (currentIndex + 1) % reviewCards.length;
    showReview(currentIndex);
  }, 6500);
}

function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      const count = Number(target.dataset.count);
      const duration = 1200;
      const start = performance.now();
      const from = 0;

      const tick = (time) => {
        const progress = Math.min((time - start) / duration, 1);
        const value = count % 1 === 0 ? Math.round(from + (count - from) * progress) : (from + (count - from) * progress).toFixed(1);
        target.textContent = count >= 4.9 ? `${value}★` : `${value}${count > 2000 ? '+' : ''}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(target);
    });
  }, { threshold: 0.6 });

  stats.forEach((stat) => observer.observe(stat));
}

function initCountdown() {
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 10);
  deadline.setHours(20, 0, 0, 0);

  const update = () => {
    const now = new Date();
    const diff = deadline - now;
    if (diff <= 0) {
      countdownItems.days.textContent = '00';
      countdownItems.hours.textContent = '00';
      countdownItems.minutes.textContent = '00';
      countdownItems.seconds.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownItems.days.textContent = String(days).padStart(2, '0');
    countdownItems.hours.textContent = String(hours).padStart(2, '0');
    countdownItems.minutes.textContent = String(minutes).padStart(2, '0');
    countdownItems.seconds.textContent = String(seconds).padStart(2, '0');
  };

  update();
  setInterval(update, 1000);
}

function initFaq() {
  document.querySelectorAll('.faq-list details').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      document.querySelectorAll('.faq-list details').forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
}

function initTheme() {
  updateThemeButton();
  themeToggle?.addEventListener('click', toggleTheme);
}

initLoader();
initReveal();
initTheme();
initNav();
initBackToTop();
initPhoneValidation();
bookingForm?.addEventListener('submit', validateBooking);
initGallery();
initCompare();
initReviews();
animateCounters();
initCountdown();
initFaq();
