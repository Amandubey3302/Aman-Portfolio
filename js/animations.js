/* ==========================================================================
   Aman Dubey - GSAP, ScrollTrigger, Lenis & 3D Tilt Animations
   Smooth scrolling, section reveals, parallax, magnetic tilt interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Initialize Lenis Smooth Scrolling (if available)
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync GSAP ScrollTrigger with Lenis
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0, 0);
    }
  }

  // 2. Typing Effect for Hero Role
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const roles = [
      'Full Stack Developer',
      'React.js Specialist',
      'Node.js & Java Engineer',
      'ASP.NET & .NET Core Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentRole.length) {
        speed = 2000; // Pause at full text
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400; // Pause before typing next word
      }

      setTimeout(typeEffect, speed);
    }

    typeEffect();
  }

  // 3. GSAP ScrollTrigger Animations
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Initial Animation
    const heroTl = gsap.timeline();
    heroTl
      .from('.hero-greeting', { opacity: 0, y: -20, duration: 0.6, delay: 0.2 })
      .from('.hero-title', { opacity: 0, y: 30, duration: 0.8 }, '-=0.3')
      .from('.hero-role-wrapper', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-description', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-cta-group', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-contact-badges', { opacity: 0, duration: 0.6 }, '-=0.3')
      .from('.hero-card-3d', { opacity: 0, scale: 0.9, duration: 0.8 }, '-=0.6');

    // Section Header Fade In
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.from(header, {
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    // Staggered About Cards
    gsap.from('.about-feature-card', {
      scrollTrigger: {
        trigger: '.about-cards-grid',
        start: 'top 80%',
      },
      opacity: 0,
      y: 40,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Skill Cards Stagger & Progress Bar Fill
    gsap.from('.skill-card', {
      scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 80%',
      },
      opacity: 0,
      y: 40,
      stagger: 0.08,
      duration: 0.7,
      ease: 'power3.out',
      onComplete: () => {
        // Trigger skill progress bar animation
        document.querySelectorAll('.skill-progress-fill').forEach((fill) => {
          const targetWidth = fill.getAttribute('data-width') || '85%';
          fill.style.width = targetWidth;
        });
      }
    });

    // Timeline Items Fade & Slide
    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
        },
        opacity: 0,
        x: index % 2 === 0 ? -40 : 40,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    // Project Cards Reveal
    gsap.from('.project-card', {
      scrollTrigger: {
        trigger: '.projects-grid',
        start: 'top 80%',
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Education & Certification Cards
    gsap.from('.edu-card, .cert-card, .soft-skill-card', {
      scrollTrigger: {
        trigger: '#education',
        start: 'top 80%',
      },
      opacity: 0,
      y: 35,
      stagger: 0.1,
      duration: 0.7,
      ease: 'power3.out'
    });
  }

  // 4. 3D Card Tilt Interaction
  const tiltCards = document.querySelectorAll('.hero-card-3d, .project-card, .skill-card, .about-feature-card, .soft-skill-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
});
