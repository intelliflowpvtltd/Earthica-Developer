/*
 * Earthica Developer - Components JavaScript
 * Gallery Lightbox & Interactive Components
 */

/**
 * Gallery Lightbox Component
 * Creates and manages a lightbox for gallery images
 */
class GalleryLightbox {
    constructor() {
        this.lightbox = null;
        this.currentImage = null;
        this.images = [];
        this.currentIndex = 0;
        this.init();
    }

    init() {
        // Create lightbox element if it doesn't exist
        if (!document.querySelector('.lightbox')) {
            this.createLightbox();
        }

        this.lightbox = document.querySelector('.lightbox');
        this.bindEvents();
    }

    createLightbox() {
        const lightboxHTML = `
      <div class="lightbox">
        <button class="lightbox-close" aria-label="Close lightbox">
          <i class="bi bi-x-lg"></i>
        </button>
        <button class="lightbox-nav lightbox-prev" aria-label="Previous image">
          <i class="bi bi-chevron-left"></i>
        </button>
        <img class="lightbox-content" src="" alt="Gallery Image">
        <button class="lightbox-nav lightbox-next" aria-label="Next image">
          <i class="bi bi-chevron-right"></i>
        </button>
      </div>
    `;
        document.body.insertAdjacentHTML('beforeend', lightboxHTML);

        // Add navigation styles
        const style = document.createElement('style');
        style.textContent = `
      .lightbox-nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 50px;
        height: 50px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.1);
        border: none;
        border-radius: var(--radius-full);
        color: var(--color-primary);
        font-size: var(--text-xl);
        cursor: pointer;
        transition: all var(--transition-fast);
      }
      .lightbox-nav:hover {
        background: var(--color-accent);
        color: var(--color-secondary);
      }
      .lightbox-prev { left: 30px; }
      .lightbox-next { right: 30px; }
    `;
        document.head.appendChild(style);
    }

    bindEvents() {
        // Click on gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => this.open(index));
        });

        // Close button
        const closeBtn = document.querySelector('.lightbox-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        // Click outside to close
        if (this.lightbox) {
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) {
                    this.close();
                }
            });
        }

        // Navigation buttons
        const prevBtn = document.querySelector('.lightbox-prev');
        const nextBtn = document.querySelector('.lightbox-next');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.prev();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.next();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox || !this.lightbox.classList.contains('active')) return;

            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });

        // Collect all images
        this.collectImages();
    }

    collectImages() {
        const galleryItems = document.querySelectorAll('.gallery-item img');
        this.images = Array.from(galleryItems).map(img => img.src);
    }

    open(index) {
        this.currentIndex = index;
        const lightboxImg = document.querySelector('.lightbox-content');
        if (lightboxImg && this.images[index]) {
            lightboxImg.src = this.images[index];
            this.lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateImage();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateImage();
    }

    updateImage() {
        const lightboxImg = document.querySelector('.lightbox-content');
        if (lightboxImg && this.images[this.currentIndex]) {
            lightboxImg.style.opacity = '0';
            setTimeout(() => {
                lightboxImg.src = this.images[this.currentIndex];
                lightboxImg.style.opacity = '1';
            }, 150);
        }
    }
}

/**
 * Gallery Filter Component
 * Filters gallery items by category
 */
class GalleryFilter {
    constructor() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.init();
    }

    init() {
        if (!this.filterBtns.length) return;

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.filter(btn));
        });
    }

    filter(clickedBtn) {
        // Update active state
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        clickedBtn.classList.add('active');

        // Get filter category
        const filterValue = clickedBtn.dataset.filter;

        // Filter items
        this.galleryItems.forEach(item => {
            if (filterValue === 'all' || item.dataset.category === filterValue) {
                item.style.display = '';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }
}

/**
 * Contact Form Handler
 * Handles form submission and validation
 */
class ContactForm {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(input) {
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Required check
        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email check
        if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone check
        if (input.type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // Update UI
        const feedback = input.nextElementSibling;
        if (isValid) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = '';
            }
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = errorMessage;
            }
        }

        return isValid;
    }

    handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const inputs = this.form.querySelectorAll('input, textarea');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Show success message
            this.showSuccessMessage();

            // Reset form
            this.form.reset();
            inputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });
        }
    }

    showSuccessMessage() {
        // Create success alert
        const alert = document.createElement('div');
        alert.className = 'alert alert-success alert-dismissible fade show mt-3';
        alert.innerHTML = `
      <strong>Thank you!</strong> Your message has been sent successfully. We'll get back to you soon.
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

        this.form.appendChild(alert);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

/**
 * Typing Effect Component
 * Creates a typewriter effect for text
 */
class TypingEffect {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.options = {
            typeSpeed: options.typeSpeed || 100,
            deleteSpeed: options.deleteSpeed || 50,
            pauseTime: options.pauseTime || 2000,
            loop: options.loop !== false
        };
        this.start();
    }

    start() {
        if (!this.element || !this.texts.length) return;
        this.type();
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
        }

        let typeSpeed = this.isDeleting ? this.options.deleteSpeed : this.options.typeSpeed;

        if (!this.isDeleting && this.currentCharIndex === currentText.length) {
            typeSpeed = this.options.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentTextIndex++;
            if (this.currentTextIndex >= this.texts.length) {
                if (this.options.loop) {
                    this.currentTextIndex = 0;
                } else {
                    return;
                }
            }
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

/**
 * Parallax Effect
 * Creates subtle parallax scrolling effect
 */
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        this.init();
    }

    init() {
        if (!this.elements.length) return;

        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    }

    handleScroll() {
        const scrolled = window.scrollY;

        this.elements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const offset = scrolled * speed;
            element.style.transform = `translateY(${offset}px)`;
        });
    }
}

// Initialize components on DOM ready
document.addEventListener('DOMContentLoaded', function () {
    // Initialize gallery if on gallery page
    if (document.querySelector('.gallery-item')) {
        new GalleryLightbox();
        new GalleryFilter();
    }

    // Initialize contact form if on contact page
    if (document.querySelector('#contactForm')) {
        new ContactForm('#contactForm');
    }

    // Initialize typing effect if element exists
    const typingElement = document.querySelector('[data-typing]');
    if (typingElement) {
        const texts = typingElement.dataset.typing.split('|');
        new TypingEffect(typingElement, texts);
    }

    // Initialize parallax
    new ParallaxEffect();
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GalleryLightbox,
        GalleryFilter,
        ContactForm,
        TypingEffect,
        ParallaxEffect
    };
}
