/**
 * AURUM FINE DINING - Scroll Reveals & Intersection Observers
 */

export function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal-fade-up, .reveal-fade-in, .reveal-scale').forEach(el => {
      el.classList.add('revealed');
    });
    return;
  }

  const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-in, .reveal-scale');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // Parallax on scroll for subtle elements (if not reduced-motion)
  const parallaxItems = document.querySelectorAll('[data-parallax-speed]');
  if (parallaxItems.length && window.innerWidth > 1024) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      parallaxItems.forEach(item => {
        const speed = parseFloat(item.dataset.parallaxSpeed) || 0.1;
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (window.innerHeight - rect.top) * speed;
          item.style.transform = `translateY(${offset * 0.15}px)`;
        }
      });
    }, { passive: true });
  }
}
