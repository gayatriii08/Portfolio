/* ==========================================================================
   GAYATRI POKHAREL — STATIC PORTFOLIO JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initAmbientCanvas();
  initCursorFollower();
  initScrollReveal();
  initNavigation();
  initMagneticButtons();
  init3DTilt();
  initInteractiveTerminal();
});

/* --------------------------------------------------------------------------
   1. PRELOADER INTRO SEQUENCE
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const loaderText = document.getElementById('loader-text');
  const loaderBar = document.getElementById('loader-bar');

  if (!preloader || !loaderText || !loaderBar) return;

  const steps = [
    { text: 'INITIALIZING SYSTEM...', progress: '30%', delay: 150 },
    { text: 'LOADING PROFILE: GAYATRI POKHAREL...', progress: '70%', delay: 450 },
    { text: 'SYSTEM READY.', progress: '100%', delay: 750 }
  ];

  steps.forEach(step => {
    setTimeout(() => {
      loaderText.textContent = step.text;
      loaderBar.style.width = step.progress;
    }, step.delay);
  });

  setTimeout(() => {
    preloader.classList.add('loaded');
    preloader.setAttribute('aria-busy', 'false');
    // Trigger hero animations once preloader fades
    document.querySelectorAll('#home .reveal').forEach(el => el.classList.add('active'));
  }, 1050);
}

/* --------------------------------------------------------------------------
   2. AMBIENT INTERACTIVE CANVAS GRID
   -------------------------------------------------------------------------- */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: null, y: null, radius: 150 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const particleCount = Math.floor(Math.min(width, height) / 18);
  const particles = [];

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.size = Math.random() * 1.5 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse attraction / gentle interaction
      if (mouse.x && mouse.y) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const angle = Math.atan2(dy, dx);
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= Math.cos(angle) * force * 1.2;
          this.y -= Math.sin(angle) * force * 1.2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.4)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(16, 185, 129, ${0.12 - dist / 1000})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   3. CURSOR FOLLOWER SPOTLIGHT
   -------------------------------------------------------------------------- */
function initCursorFollower() {
  const follower = document.getElementById('cursor-follower');
  if (!follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    follower.style.opacity = '1';
  });

  function render() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
    requestAnimationFrame(render);
  }

  render();
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEAL (INTERSECTION OBSERVER)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. NAVIGATION & SCROLLSPY
   -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scrollspy logic
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. MAGNETIC BUTTONS
   -------------------------------------------------------------------------- */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* --------------------------------------------------------------------------
   7. 3D PERSPECTIVE TILT CARDS
   -------------------------------------------------------------------------- */
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* --------------------------------------------------------------------------
   8. INTERACTIVE SECURITY CONSOLE (TERMINAL)
   -------------------------------------------------------------------------- */
function initInteractiveTerminal() {
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const windowEl = document.getElementById('terminal-window');

  if (!form || !input || !windowEl) return;

  const commands = {
    help: `Available Commands:<br />
&bull; <span class="text-emerald">whoami</span> — Display researcher identity &amp; degree<br />
&bull; <span class="text-emerald">focus</span> — View primary security disciplines<br />
&bull; <span class="text-emerald">status</span> — Check current availability &amp; learning status<br />
&bull; <span class="text-emerald">tools</span> — List security tools &amp; programming languages<br />
&bull; <span class="text-emerald">projects</span> — View featured portfolio projects<br />
&bull; <span class="text-emerald">clear</span> — Clear console history`,

    whoami: `Gayatri Pokharel — Cyber Security Student pursuing BSc (Hons) in Cyber Security &amp; Ethical Hacking. Focused on Red Teaming, Web Security, and Vulnerability Research.`,

    focus: `1. RED TEAMING — Attack surface mapping &amp; adversarial mindset.<br />
2. WEB APP SECURITY — OWASP Top 10, SQL Injection &amp; API security.<br />
3. VULNERABILITY RESEARCH — Root-cause analysis &amp; flaw exploration.`,

    status: `● AVAILABLE FOR LEARNING &amp; COLLABORATION<br />Active CTF Practitioner (~6 months experience, 10+ competitions).`,

    tools: `PROGRAMMING: Python, Bash<br />
SECURITY: Burp Suite, Nmap, OWASP Top 10, SQL Injection<br />
SYSTEMS: Linux | DATABASE: MySQL | WORKFLOW: Git`,

    projects: `Featured Project: Port Scanner<br />
Language: Python 3<br />
Repo: https://github.com/gayatriii08/Coursework<br />
Description: Multi-threaded TCP port scanner built using Python socket API.`,

    clear: 'CLEAR_SIGNAL'
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cmd = input.value.trim().toLowerCase();
    input.value = '';

    if (!cmd) return;

    // Append user line
    const userLine = document.createElement('div');
    userLine.className = 'terminal-line';
    userLine.innerHTML = `<span class="prompt">$</span> <span class="text-emerald">${escapeHTML(cmd)}</span>`;
    windowEl.appendChild(userLine);

    if (cmd === 'clear') {
      windowEl.innerHTML = '<div class="terminal-line text-muted">Console cleared. Type "help" for available commands.</div>';
      return;
    }

    const output = document.createElement('div');
    output.className = 'terminal-output';

    if (commands[cmd]) {
      output.innerHTML = commands[cmd];
    } else {
      output.innerHTML = `zsh: command not found: ${escapeHTML(cmd)}. Type '<span class="text-emerald">help</span>' for valid commands.`;
    }

    windowEl.appendChild(output);
    windowEl.scrollTop = windowEl.scrollHeight;
  });

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
}
