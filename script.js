// Small, dependency-free interactions for navigation, motion, filters, and email.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// Keep motion subtle and disable the typing animation for reduced-motion users.
const roles = ['Data Analyst', 'AI & ML Enthusiast', 'Python Developer', 'Android App Developer'];
const typedRole = document.querySelector('#typed-role');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && typedRole) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;
  const typeNext = () => {
    const current = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    typedRole.textContent = current.slice(0, characterIndex);
    let delay = deleting ? 48 : 83;
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    } else if (characterIndex >= roles[roleIndex].length) {
      deleting = true;
      delay = 1450;
    }
    window.setTimeout(typeNext, delay);
  };
  window.setTimeout(typeNext, 1400);
}

// Reveal project and skill cards as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal, .skill-card');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Highlight the current section in the sticky navigation.
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const observedSections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const selected = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', selected);
        if (selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  observedSections.forEach((section) => sectionObserver.observe(section));
}

// Filter projects by area without taking the visitor away from the page.
const filterButtons = document.querySelectorAll('.filter-button');
const projects = document.querySelectorAll('.project[data-category]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projects.forEach((project) => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
      if (!project.hidden) project.classList.add('is-visible');
    });
  });
});

// A static site has no mail server; prepare a real email for the visitor to send.
document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(form.get('subject'));
  const body = encodeURIComponent(
    `Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`
  );
  window.location.href = `mailto:sowjanyakb96@gmail.com?subject=${subject}&body=${body}`;
});

// Back-to-top affordance and footer year.
const backToTop = document.querySelector('.back-to-top');
const updateBackToTop = () => backToTop.classList.toggle('visible', window.scrollY > 520);
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
document.querySelector('#year').textContent = new Date().getFullYear();

// Dismiss the brief entrance screen once the page has initialized.
window.addEventListener('load', () => {
  window.setTimeout(() => document.querySelector('.loader').classList.add('done'), 180);
});
