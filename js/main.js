/* ============================================================
   AQUA LUXE YACHTS — Shared JavaScript
   ============================================================ */

(function() {

  /* ── Header scroll effect ──────────────────────── */

  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function() {
      var st = window.scrollY || window.pageYOffset;
      if (st > 80) {
        header.style.background = 'rgba(255,255,255,0.96)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
      } else {
        header.style.background = 'rgba(255,255,255,0.92)';
        header.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  /* ── Active nav link highlight ─────────────────── */

  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  var navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(function(link) {
    var href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Intersection Observer fade-in ─────────────── */

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(function(el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      observer.observe(el);
    });
  }

})();
