document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('sun');
  const moonIcon = document.getElementById('moon');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const modalImage = document.getElementById('modal-image');

  // Calculate scrollbar width
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);

  // Theme toggle
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
      sunIcon.classList.add('hidden');
      moonIcon.classList.remove('hidden');
    } else {
      localStorage.setItem('theme', 'light');
      sunIcon.classList.remove('hidden');
      moonIcon.classList.add('hidden');
    }
  });

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('nav a, #mobile-menu a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      targetElement.scrollIntoView({ behavior: 'smooth' });
      if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
      }
    });
  });

  // Modal functionality
  window.openModal = function(src) {
    modalImage.src = src;
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    setTimeout(() => {
      modalContent.classList.add('modal-active');
    }, 10);
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modalContent.classList.remove('modal-active');
      setTimeout(() => {
        modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
      }, 400);
    }
  });

  // Fade-in sections on load
  document.querySelectorAll('.fade-in').forEach(section => {
    section.classList.add('fade-in');
  });
});