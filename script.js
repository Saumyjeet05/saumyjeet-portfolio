// ========== CUSTOM CURSOR — SPINNING RING + GLOW + TRAIL ==========
const cursorGlow = document.getElementById('cursorGlow');
const cursorSpinner = document.getElementById('cursorSpinner');
const trailContainer = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let spinnerX = 0, spinnerY = 0;

// Create trailing particles
const trailCount = 8;
const trailDots = [];
for (let i = 0; i < trailCount; i++) {
  const dot = document.createElement('div');
  dot.className = 'trail-dot';
  dot.style.opacity = (1 - i / trailCount) * 0.4;
  dot.style.width = (5 - i * 0.4) + 'px';
  dot.style.height = (5 - i * 0.4) + 'px';
  dot.style.background = i < 3 ? '#A855F7' : i < 6 ? '#38BDF8' : '#22D3EE';
  trailContainer.appendChild(dot);
  trailDots.push({ el: dot, x: 0, y: 0 });
}

// Instant glow follows mouse
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorGlow.style.left = mouseX + 'px';
  cursorGlow.style.top = mouseY + 'px';
});

// Spinner + trail follow with easing
function animateCursor() {
  // Spinner follows with lag
  spinnerX += (mouseX - spinnerX) * 0.12;
  spinnerY += (mouseY - spinnerY) * 0.12;
  cursorSpinner.style.left = spinnerX + 'px';
  cursorSpinner.style.top = spinnerY + 'px';

  // Trail dots follow with cascading lag
  let leaderX = mouseX;
  let leaderY = mouseY;
  trailDots.forEach((dot, i) => {
    const speed = 0.18 - i * 0.016;
    dot.x += (leaderX - dot.x) * speed;
    dot.y += (leaderY - dot.y) * speed;
    dot.el.style.left = dot.x + 'px';
    dot.el.style.top = dot.y + 'px';
    leaderX = dot.x;
    leaderY = dot.y;
  });

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects — spinner morphs to rounded rectangle
const interactiveEls = document.querySelectorAll('a, button, .skill-tag, .achievement-row, .contact-row, .cert-card, .project-card, .carousel-dot');
interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorSpinner.classList.add('hovering');
    cursorGlow.classList.add('hovering');
  });
  el.addEventListener('mouseleave', () => {
    cursorSpinner.classList.remove('hovering');
    cursorGlow.classList.remove('hovering');
  });
});

// ========== SCROLL PROGRESS BAR ==========
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  scrollProgress.style.width = progress + '%';
});

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========== INTERSECTION OBSERVER - REVEAL ==========
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      const siblingIndex = Array.from(siblings).indexOf(entry.target);
      entry.target.style.transitionDelay = (siblingIndex * 0.1) + 's';
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ========== INTERSECTION OBSERVER - PHOTO 3D EFFECT ==========
const photoElement = document.querySelector('.reveal-photo');
if (photoElement) {
  const photoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        photoObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '0px 0px -80px 0px'
  });
  photoObserver.observe(photoElement);
}

// ========== 3D CURSOR-TRACKED PHOTO TILT ==========
const tiltEl = document.getElementById('photoTilt');
if (tiltEl) {
  const photoContainer = tiltEl.querySelector('.photo-container');
  const photoFrame = tiltEl.querySelector('.photo-frame');
  const photoGlow = tiltEl.querySelector('.photo-glow');

  tiltEl.addEventListener('mousemove', (e) => {
    const rect = tiltEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (max ±15deg)
    const rotateY = ((x - centerX) / centerX) * 15;
    const rotateX = ((centerY - y) / centerY) * 15;

    // Apply 3D transform to photo
    photoContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Frame shifts opposite direction for parallax depth
    photoFrame.style.transform = `translateX(${rotateY * -0.5}px) translateY(${rotateX * 0.5}px)`;

    // Move glow toward cursor
    const glowX = 50 + (rotateY * 2);
    const glowY = 50 - (rotateX * 2);
    photoGlow.style.background = `radial-gradient(ellipse at ${glowX}% ${glowY}%, rgba(139, 92, 246, 0.15) 0%, rgba(56, 189, 248, 0.06) 40%, transparent 70%)`;
  });

  tiltEl.addEventListener('mouseleave', () => {
    photoContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
    photoFrame.style.transform = 'translateX(0) translateY(0)';
    photoGlow.style.background = '';
  });
}

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ========== PARALLAX SUBTLE FLOAT ON HERO ==========
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroTitle.style.transform = `translateY(${scrolled * 0.15}px)`;
      heroTitle.style.opacity = 1 - (scrolled / window.innerHeight) * 0.6;
    }
  });
}

// ========== ACTIVE NAV LINK HIGHLIGHTING ==========
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#EEEEF2';
    }
  });
});

// ========== PROJECT IMAGE CAROUSEL ==========
const initCarousel = () => {
  const carousels = document.querySelectorAll('.project-img-carousel');
  carousels.forEach(carousel => {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dots = carousel.querySelectorAll('.carousel-dot');
    let currentIndex = 0;

    if (slides.length <= 1) return;

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        if (i === index) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });

      dots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    };

    const prevSlide = () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        nextSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevSlide();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = index;
        showSlide(currentIndex);
      });
    });
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCarousel);
} else {
  initCarousel();
}
