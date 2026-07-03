const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

const scrollLine = document.getElementById('scrollLine');

function updateScrollLine() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollLine.style.width = progress + '%';
}

const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      current = section.getAttribute('id');
    }
  });

  navAnchors.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active-link');
    }
  });
}

const backToTop = document.getElementById('backToTop');

function updateBackToTop() {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  updateScrollLine();
  updateActiveNav();
  updateBackToTop();
});

const revealItems = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => revealObserver.observe(item));

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formStatus = document.getElementById('formStatus');

function setFieldState(input, errorEl, message) {
  const group = input.closest('.form-group');
  if (message) {
    group.classList.add('invalid');
    errorEl.textContent = message;
    return false;
  }
  group.classList.remove('invalid');
  errorEl.textContent = '';
  return true;
}

function validateForm() {
  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const messageVal = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nameValid = setFieldState(nameInput, nameError, nameVal.length < 2 ? 'Enter your full name' : '');
  const emailValid = setFieldState(emailInput, emailError, !emailPattern.test(emailVal) ? 'Enter a valid email address' : '');
  const messageValid = setFieldState(messageInput, messageError, messageVal.length < 10 ? 'Message should be at least 10 characters' : '');

  return nameValid && emailValid && messageValid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validateForm()) {
    formStatus.textContent = 'Please fix the errors above.';
    formStatus.classList.add('error');
    return;
  }

  formStatus.classList.remove('error');
  formStatus.textContent = 'Message sent. I will get back to you soon.';
  form.reset();

  setTimeout(() => {
    formStatus.textContent = '';
  }, 5000);
});

updateScrollLine();
updateActiveNav();
updateBackToTop();