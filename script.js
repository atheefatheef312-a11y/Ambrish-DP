// Mobile nav toggle

const toggle = document.querySelector('.nav-toggle');

const nav = document.getElementById('siteNav');

toggle.addEventListener('click', () => {

  nav.classList.toggle('open');

});

// Smooth scroll (native behavior improved for older browsers)

document.querySelectorAll('a[href^="#"]').forEach(a => {

  a.addEventListener('click', e => {

    const id = a.getAttribute('href');

    const el = document.querySelector(id);

    if (el) {

      e.preventDefault();

      el.scrollIntoView({ behavior: 'smooth', block: 'start' });

      nav.classList.remove('open');

    }

  });

});

// Year in footer

document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler: opens mailto with content

const form = document.getElementById('contactForm');

const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {

  e.preventDefault();

  const data = new FormData(form);

  const name = encodeURIComponent(data.get('name'));

  const email = encodeURIComponent(data.get('email'));

  const message = encodeURIComponent(data.get('message'));

  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);

  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  // TODO: replace with your real email

  const yourEmail = 'yourmail@example.com';

  window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;

  status.textContent = 'Opening your email app...';

});