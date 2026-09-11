/* ==========================================================================
   Aman Dubey - Portfolio Core Scripts
   Custom cursor, Navigation scroll spy, Skill filter, Project Visualizers & Contact Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // 1. Custom Magnetic Dual-Ring Cursor
  // ==========================================================================
  const cursor = document.getElementById('custom-cursor');
  const cursorFollower = document.getElementById('custom-cursor-follower');

  if (cursor && cursorFollower && window.innerWidth > 1024) {
    document.body.classList.add('custom-cursor-active');

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    }, { passive: true });

    function renderCursor() {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      cursorFollower.style.left = `${followerX}px`;
      cursorFollower.style.top = `${followerY}px`;

      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // Hover reactions for interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .about-feature-card, .filter-btn');

    hoverTargets.forEach((target) => {
      target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
      target.addEventListener('mousedown', () => document.body.classList.add('cursor-active'));
      target.addEventListener('mouseup', () => document.body.classList.remove('cursor-active'));
    });
  }

  // ==========================================================================
  // 2. Navigation Bar Scroll State & Mobile Menu Toggle
  // ==========================================================================
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ScrollSpy Active Nav Link Highlight
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // ==========================================================================
  // 3. Skills Section Tab Filter
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================================================
  // 4. Project Interactive Visual Canvases
  // ==========================================================================

  // Project 1 Canvas: Live Crypto Price Chart Visualizer
  const cryptoCanvas = document.getElementById('crypto-canvas');
  if (cryptoCanvas) {
    const ctx = cryptoCanvas.getContext('2d');
    let width, height;
    let points = [];
    const maxPoints = 40;

    function resizeCryptoCanvas() {
      width = cryptoCanvas.width = cryptoCanvas.offsetWidth;
      height = cryptoCanvas.height = cryptoCanvas.offsetHeight;
      initCryptoPoints();
    }

    function initCryptoPoints() {
      points = [];
      let val = height * 0.5;
      for (let i = 0; i < maxPoints; i++) {
        val += (Math.random() - 0.48) * 15;
        val = Math.max(height * 0.2, Math.min(height * 0.8, val));
        points.push(val);
      }
    }

    resizeCryptoCanvas();
    window.addEventListener('resize', resizeCryptoCanvas);

    function drawCryptoChart() {
      ctx.clearRect(0, 0, width, height);

      // Background grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let y = 30; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update last point
      const step = width / (maxPoints - 1);
      points.shift();
      let lastVal = points[points.length - 1] + (Math.random() - 0.48) * 12;
      lastVal = Math.max(height * 0.25, Math.min(height * 0.75, lastVal));
      points.push(lastVal);

      // Draw Gradient Area
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, 'rgba(0, 242, 254, 0.35)');
      grad.addColorStop(1, 'rgba(0, 242, 254, 0)');

      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < points.length; i++) {
        ctx.lineTo(i * step, points[i]);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Draw Neon Price Line
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        if (i === 0) ctx.moveTo(0, points[i]);
        else ctx.lineTo(i * step, points[i]);
      }
      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#00f2fe';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0; // Reset shadow

      // Draw glowing current point
      const lastX = width;
      const lastY = points[points.length - 1];
      ctx.beginPath();
      ctx.arc(lastX - 4, lastY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#00f5a0';
      ctx.shadowColor = '#00f5a0';
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    setInterval(drawCryptoChart, 120);
  }

  // Project 2 Canvas: Employee Relational DB Schema Node Matrix Visualizer
  const dbCanvas = document.getElementById('db-canvas');
  if (dbCanvas) {
    const ctx = dbCanvas.getContext('2d');
    let width, height;

    function resizeDbCanvas() {
      width = dbCanvas.width = dbCanvas.offsetWidth;
      height = dbCanvas.height = dbCanvas.offsetHeight;
    }

    resizeDbCanvas();
    window.addEventListener('resize', resizeDbCanvas);

    const nodes = [
      { name: 'EMPLOYEES', x: 0.25, y: 0.35, color: '#00f2fe' },
      { name: 'DEPARTMENTS', x: 0.75, y: 0.35, color: '#7f00ff' },
      { name: 'ROLES & CRUD', x: 0.5, y: 0.75, color: '#00f5a0' }
    ];

    let pulse = 0;

    function drawDbMatrix() {
      ctx.clearRect(0, 0, width, height);

      pulse += 0.05;

      const n1 = { x: nodes[0].x * width, y: nodes[0].y * height };
      const n2 = { x: nodes[1].x * width, y: nodes[1].y * height };
      const n3 = { x: nodes[2].x * width, y: nodes[2].y * height };

      // Draw connecting SQL query lines
      ctx.strokeStyle = 'rgba(127, 0, 255, 0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -pulse * 5;

      ctx.beginPath();
      ctx.moveTo(n1.x, n1.y);
      ctx.lineTo(n2.x, n2.y);
      ctx.lineTo(n3.x, n3.y);
      ctx.lineTo(n1.x, n1.y);
      ctx.stroke();

      ctx.setLineDash([]); // Reset dash

      // Draw Schema Node Cards
      nodes.forEach((n) => {
        const nx = n.x * width;
        const ny = n.y * height;

        ctx.fillStyle = 'rgba(15, 20, 32, 0.85)';
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 1.5;

        const w = 110;
        const h = 42;

        ctx.beginPath();
        ctx.roundRect(nx - w / 2, ny - h / 2, w, h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.name, nx, ny);
      });

      requestAnimationFrame(drawDbMatrix);
    }

    drawDbMatrix();
  }

  // Project 3 Canvas: ChatBot Conversational Interface Visualizer
  const chatbotCanvas = document.getElementById('chatbot-canvas');
  if (chatbotCanvas) {
    const ctx = chatbotCanvas.getContext('2d');
    let width, height;

    function resizeChatbotCanvas() {
      width = chatbotCanvas.width = chatbotCanvas.offsetWidth;
      height = chatbotCanvas.height = chatbotCanvas.offsetHeight;
    }
    resizeChatbotCanvas();
    window.addEventListener('resize', resizeChatbotCanvas);

    let chatStep = 0;
    const messages = [
      { text: 'Hello! How can I assist you?', sender: 'bot' },
      { text: 'Fetch live data via API...', sender: 'user' },
      { text: 'Response generated in 12ms', sender: 'bot' }
    ];

    function drawChatbotVisualizer() {
      ctx.clearRect(0, 0, width, height);

      chatStep += 0.03;

      // Draw subtle background grid
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 25) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw Chat Message Bubbles
      messages.forEach((msg, i) => {
        const isBot = msg.sender === 'bot';
        const bubbleW = width * 0.62;
        const bubbleH = 34;
        const x = isBot ? 20 : width - bubbleW - 20;
        const y = 30 + i * 50;

        // Animated opacity & offset
        const alpha = Math.min(1, Math.max(0.2, Math.sin(chatStep + i) * 0.4 + 0.7));

        ctx.fillStyle = isBot ? 'rgba(0, 242, 254, 0.12)' : 'rgba(127, 0, 255, 0.2)';
        ctx.strokeStyle = isBot ? 'rgba(0, 242, 254, 0.4)' : 'rgba(127, 0, 255, 0.5)';
        ctx.lineWidth = 1;

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.roundRect(x, y, bubbleW, bubbleH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isBot ? '#00f2fe' : '#ffffff';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.textAlign = isBot ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(msg.text, isBot ? x + 12 : x + bubbleW - 12, y + bubbleH / 2);
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(drawChatbotVisualizer);
    }
    drawChatbotVisualizer();
  }

  // Project 4 Canvas: Word-Scramble Letter Shuffle Visualizer
  const scrambleCanvas = document.getElementById('scramble-canvas');
  if (scrambleCanvas) {
    const ctx = scrambleCanvas.getContext('2d');
    let width, height;

    function resizeScrambleCanvas() {
      width = scrambleCanvas.width = scrambleCanvas.offsetWidth;
      height = scrambleCanvas.height = scrambleCanvas.offsetHeight;
    }
    resizeScrambleCanvas();
    window.addEventListener('resize', resizeScrambleCanvas);

    const letters = ['S', 'C', 'R', 'A', 'M', 'B', 'L', 'E'];
    let scrambleAngle = 0;

    function drawScrambleVisualizer() {
      ctx.clearRect(0, 0, width, height);

      scrambleAngle += 0.04;

      const totalLetters = letters.length;
      const tileWidth = 32;
      const spacing = 8;
      const totalWidth = totalLetters * tileWidth + (totalLetters - 1) * spacing;
      const startX = (width - totalWidth) / 2;
      const startY = (height - tileWidth) / 2;

      letters.forEach((char, index) => {
        const x = startX + index * (tileWidth + spacing);
        const yOffset = Math.sin(scrambleAngle + index * 0.8) * 8;
        const y = startY + yOffset;

        ctx.fillStyle = 'rgba(15, 20, 32, 0.9)';
        ctx.strokeStyle = index % 2 === 0 ? '#00f5a0' : '#00f2fe';
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.roundRect(x, y, tileWidth, tileWidth, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px "Outfit", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(char, x + tileWidth / 2, y + tileWidth / 2);
      });

      requestAnimationFrame(drawScrambleVisualizer);
    }
    drawScrambleVisualizer();
  }

  // Project 5 Canvas: Ram-naam-counter Dynamic Radial Ring Visualizer
  const counterCanvas = document.getElementById('counter-canvas');
  if (counterCanvas) {
    const ctx = counterCanvas.getContext('2d');
    let width, height;

    function resizeCounterCanvas() {
      width = counterCanvas.width = counterCanvas.offsetWidth;
      height = counterCanvas.height = counterCanvas.offsetHeight;
    }
    resizeCounterCanvas();
    window.addEventListener('resize', resizeCounterCanvas);

    let countVal = 108;
    let angle = 0;

    function drawCounterVisualizer() {
      ctx.clearRect(0, 0, width, height);

      angle += 0.03;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = 55;

      // Track ring
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Animated glowing progress arc
      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + (Math.sin(angle) * 0.5 + 0.5) * Math.PI * 1.8;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 6;
      ctx.shadowColor = '#00f2fe';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Digital Count Number
      const displayCount = Math.floor(108 + Math.sin(angle * 2) * 50);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(displayCount.toString(), centerX, centerY - 4);

      ctx.fillStyle = 'rgba(0, 245, 160, 0.9)';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('ITERATIONS', centerX, centerY + 18);

      requestAnimationFrame(drawCounterVisualizer);
    }
    drawCounterVisualizer();
  }


  // ==========================================================================
  // 5. Working Contact Form Submission (EmailJS Integration)
  // ==========================================================================
  const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_e77bl4g',
    TEMPLATE_ID: 'template_5l4kbqf',
    PUBLIC_KEY: 'VA38yh9r9HqyZRzde'
  };

  // Initialize EmailJS SDK if available
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  }

  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = document.getElementById('btn-text');
  const spinner = document.getElementById('spinner');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('user_name');
      const emailInput = document.getElementById('user_email');
      const messageInput = document.getElementById('user_message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      // Form validation
      if (!name || !email || !message) {
        showStatus('Please fill in all required fields.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showStatus('Please enter a valid email address.', 'error');
        return;
      }

      // UI Loading State
      submitBtn.disabled = true;
      btnText.textContent = 'Sending...';
      spinner.style.display = 'inline-block';
      hideStatus();

      try {
        if (typeof emailjs === 'undefined') {
          throw new Error('EmailJS SDK is not loaded. Please check your internet connection.');
        }

        // Send template variables mapping exact name, email, and message fields expected by template_5l4kbqf
        const templateParams = {
          name: name,
          email: email,
          message: message,
          user_name: name,
          user_email: email,
          user_message: message
        };

        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          templateParams,
          EMAILJS_CONFIG.PUBLIC_KEY
        );

        showStatus("Message sent successfully. I'll get back to you soon.", 'success');
        contactForm.reset();
      } catch (error) {
        console.error('Contact Form EmailJS Error:', error);
        showStatus('Failed to send message. Please try again or email directly to amanpandit3302@gmail.com.', 'error');
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = "Let's Build Something Great";
        spinner.style.display = 'none';
      }
    });
  }

  function showStatus(text, type) {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'flex';
  }

  function hideStatus() {
    if (!formStatus) return;
    formStatus.style.display = 'none';
  }

  // ==========================================================================
  // 6. Copy to Clipboard for Direct Contact Badges
  // ==========================================================================
  const copyElements = document.querySelectorAll('.copy-trigger');

  copyElements.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = el.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = el.textContent;
          el.textContent = 'Copied!';
          setTimeout(() => {
            el.textContent = originalText;
          }, 2000);
        });
      }
    });
  });
});
