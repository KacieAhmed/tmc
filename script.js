// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile nav
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
navToggle.addEventListener('click', () => navMobile.classList.toggle('open'));
navMobile.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navMobile.classList.remove('open'));
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.about-top, .about-col, .stats-row, .program-row, .event-card, .gallery-head, .photo-break-overlay, .join-inner'
).forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 5) * 0.08}s`;
  observer.observe(el);
});

// Gallery drag scroll
const galleryScroll = document.getElementById('galleryScroll');
if (galleryScroll) {
  let isDown = false, startX, scrollLeft;

  galleryScroll.addEventListener('mousedown', (e) => {
    isDown = true;
    galleryScroll.style.cursor = 'grabbing';
    startX = e.pageX - galleryScroll.offsetLeft;
    scrollLeft = galleryScroll.scrollLeft;
  });

  galleryScroll.addEventListener('mouseleave', () => { isDown = false; galleryScroll.style.cursor = 'grab'; });
  galleryScroll.addEventListener('mouseup', () => { isDown = false; galleryScroll.style.cursor = 'grab'; });

  galleryScroll.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    galleryScroll.scrollLeft = scrollLeft - ((e.pageX - galleryScroll.offsetLeft) - startX) * 1.5;
  });
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

lightbox.addEventListener('click', (e) => {
  if (e.target !== lightboxImg) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});
