/*
 * Earthica Developer - Main JavaScript
 * Core Functionality & Animations
 */

document.addEventListener('DOMContentLoaded', function () {
  // Initialize all components
  initPreloader();
  initNavbar();
  initScrollAnimations();
  initScrollToTop();
  initSmoothScroll();
  initParallaxHero();
  initImageLoadAnimation();
  initHoverEffects();
});

/**
 * Preloader
 * Hides the preloader after page load
 */
function initPreloader() {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    // Wait for page load, then add hidden class
    window.addEventListener('load', function () {
      // Give time for CSS and images to render
      setTimeout(function () {
        preloader.classList.add('hidden');
        // Remove from DOM after animation completes
        setTimeout(function () {
          preloader.style.display = 'none';
        }, 500);
      }, 800);
    });
  }
}

/**
 * Navbar Scroll Effect
 * Adds 'scrolled' class on scroll for glass effect
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar-earthica');
  if (!navbar) return;

  const scrollThreshold = 50;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Initial check
  handleScroll();

  // Listen for scroll events
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Mobile menu toggle animation
  const toggler = document.querySelector('.navbar-toggler-earthica');
  if (toggler) {
    toggler.addEventListener('click', function () {
      this.classList.toggle('active');
    });
  }
}

/**
 * Scroll Animations
 * Triggers fade-in animations when elements enter viewport
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  if (!animatedElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(function (element) {
    observer.observe(element);
  });
}

/**
 * Scroll to Top Button
 * Shows/hides the scroll-to-top button
 */
function initScrollToTop() {
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (!scrollTopBtn) return;

  const scrollThreshold = 400;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  // Initial check
  handleScroll();

  // Listen for scroll events
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Click handler
  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Smooth Scroll for Anchor Links
 * Enables smooth scrolling for all internal anchor links
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();

        const navbar = document.querySelector('.navbar-earthica');
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) {
            bsCollapse.hide();
          }
        }
      }
    });
  });
}

/**
 * Active Nav Link Highlight
 * Highlights the current page in navigation
 */
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.navbar-nav-earthica .nav-link');

  navLinks.forEach(function (link) {
    const linkPath = link.getAttribute('href');

    // Check if current path matches link
    if (currentPath.endsWith(linkPath) ||
      (linkPath === 'index.html' && (currentPath === '/' || currentPath.endsWith('/')))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Run on load
document.addEventListener('DOMContentLoaded', setActiveNavLink);

/**
 * Counter Animation
 * Animates numbers counting up
 */
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  function update() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start);
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }

  update();
}

/**
 * Initialize Counters when visible
 */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  if (!counters.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
}

// Initialize counters
document.addEventListener('DOMContentLoaded', initCounters);

/**
 * Form Validation Helper
 */
function validateForm(formElement) {
  const inputs = formElement.querySelectorAll('input[required], textarea[required]');
  let isValid = true;

  inputs.forEach(function (input) {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add('is-invalid');
    } else {
      input.classList.remove('is-invalid');
    }

    // Email validation
    if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        input.classList.add('is-invalid');
      }
    }

    // Phone validation (basic)
    if (input.type === 'tel' && input.value) {
      const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
      if (!phoneRegex.test(input.value)) {
        isValid = false;
        input.classList.add('is-invalid');
      }
    }
  });

  return isValid;
}

/**
 * Debounce Helper
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = function () {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle Helper
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(function () {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Parallax Effect for Hero Section
 * Creates subtle depth effect on scroll
 */
function initParallaxHero() {
  const hero = document.querySelector('.hero');
  const heroBg = document.querySelector('.hero-bg');
  const heroContent = document.querySelector('.hero-content');

  if (!hero || !heroBg) return;

  function handleParallax() {
    const scrolled = window.scrollY;
    const heroHeight = hero.offsetHeight;

    if (scrolled < heroHeight) {
      const parallaxSpeed = 0.4;
      const contentSpeed = 0.2;

      heroBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;

      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * contentSpeed}px)`;
        heroContent.style.opacity = 1 - (scrolled / heroHeight) * 1.5;
      }
    }
  }

  window.addEventListener('scroll', throttle(handleParallax, 16), { passive: true });
}

/**
 * Image Load Animation
 * Smooth fade-in for images as they load
 */
function initImageLoadAnimation() {
  // Only apply to images that have loading="lazy" attribute
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  lazyImages.forEach(function (img) {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', function () {
        this.classList.add('loaded');
      });
    }
  });
}

/**
 * Enhanced Hover Effects
 * Adds interactive feedback to elements
 */
function initHoverEffects() {
  // Check if device supports hover (not touch)
  if (window.matchMedia('(hover: hover)').matches) {
    // Card subtle lift on hover only - removed tilt for cleaner UX
    const cards = document.querySelectorAll('.card-earthica, .feature-card');

    cards.forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px)';
      });

      card.addEventListener('mouseleave', function () {
        this.style.transform = '';
      });
    });

    // Button magnetic effect
    const buttons = document.querySelectorAll('.btn-earthica');

    buttons.forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) translateY(-3px)`;
      });

      btn.addEventListener('mouseleave', function () {
        this.style.transform = '';
      });
    });

    // Add ripple effect to CTA buttons
    const ctaButtons = document.querySelectorAll('.btn-primary-earthica');

    ctaButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        this.appendChild(ripple);

        setTimeout(function () {
          ripple.remove();
        }, 600);
      });
    });
  }
}

/**
 * Smooth Scroll Progress Indicator
 * Shows scroll progress at top of page
 */
function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
  document.body.appendChild(progressBar);

  const bar = progressBar.querySelector('.scroll-progress-bar');

  window.addEventListener('scroll', function () {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    bar.style.width = progress + '%';
  }, { passive: true });
}

// Initialize scroll progress
document.addEventListener('DOMContentLoaded', initScrollProgress);
