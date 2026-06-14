/* ═══════════════════════════════════════════════
   STACK STUDIOS — script.js
═══════════════════════════════════════════════ */
emailjs.init("2dz4Qo3vzKu6FhApz");
/* ── LOADER ─────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
    triggerReveal();
  }, 1600);
});
document.body.style.overflow = 'hidden';



/* ── HERO CANVAS (particle network) ────────────── */
(function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles;

  const COLORS = ['#22d3ee', '#3b82f6', '#8b5cf6'];
  const COUNT  = 70;
  const CONN   = 120; // connection distance
  const SPEED  = 0.3;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function mkParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * SPEED,
      vy: (Math.random() - 0.5) * SPEED,
      r: Math.random() * 1.5 + 0.5,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, mkParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.hypot(dx, dy);
        if (d < CONN) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(59,130,246,${(1 - d / CONN) * 0.18})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // dots
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c + '99';
      ctx.fill();

      // glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = p.c + '22';
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  init();
  draw();
  window.addEventListener('resize', () => { resize(); });
})();


/* ── NAVBAR ─────────────────────────────────────── */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// close mobile menu on link click
document.querySelectorAll('.mob-link, .mob-cta').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

function updateActiveLink() {
  const sections = ['about','services','portfolio','why','process','testimonials','contact'];
  const scrollY  = window.scrollY + 120;
  let active = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) active = id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${active}`);
  });
}


/* ── SCROLL ANIMATIONS ─────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

function triggerReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}
// fallback: also call on DOMContentLoaded
document.addEventListener('DOMContentLoaded', triggerReveal);


/* ── BACK TO TOP ────────────────────────────────── */
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 400));
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


/* ── ANIMATED COUNTERS ──────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(ease * target);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.animated) {
      e.target.dataset.animated = '1';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObs.observe(el));


/* ── PORTFOLIO DATA & RENDER ────────────────────── */
const projects = [
   {
    name:   'Lilani Cosmetics',
    tag:    'Marketing',
    emoji:  '📣',
    desc:   'A multi-channel digital marketing strategy that increased customer engagement and drove significant growth in both online visibility and sales opportunities.',
    link:   'https://www.tiktok.com/@lilanicosmetics?_r=1&_t=ZS-96vLrx6DLMK',
  },

  {
    name:   'Doctor Coffee',
    tag:    'Marketing',
    emoji:  '📣',
    desc:   'A comprehensive digital marketing campaign that boosted brand awareness and doubled online inquiries within six months through strategic content and paid advertising.',
    link:   'https://www.tiktok.com/@doctor.coffee21?_r=1&_t=ZS-96y60OoXgQ8',
  },

  {
    name:   'IDDO Restaurant',
    tag:    'Marketing',
    emoji:  '📣',
    desc:   'A full-service digital marketing initiative that transformed the client/`s online presence, resulting in stronger brand recognition and sustained audience growth.',
    link:   'https://www.tiktok.com/@iddorestaurant?_r=1&_t=ZS-96y5nIdgfv3',
  },
  {
    name:   'Compass Trading',
    tag:    'Website',
    emoji:  '🌐',
    desc:   'A modern, responsive website developed for Compass Trading for Global Markets that showcases the company/`s services, strengthens its professional online presence, and makes it easy for clients to explore offerings and get in touch',
    link:   'https://Compass-trading.vercel.app',
  },

  {
    name:   'Berenda',
    tag:    'Website',                                
    emoji:  '🌐',
    desc:   'A modern brand website with a fully custom AI chatbot, designed to automate customer interactions, boost engagement, and deliver a smooth user experience across all devices.',
    link:   'https://Berenda.vercel.app',
  },


  {
    name:   'ChatBot for Top Tutor and Mentor',
    tag:    'AI / Automation',
    emoji:  '🤖',
    desc:   'An intelligent AI chatbot handling 80% of customer inquiries automatically, integrated across web, Telegram, and mobile.',
    link:   '#',
  },
  
];

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  projects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'port-card';
    card.innerHTML = `
      <div class="port-img">
        <div class="port-img-inner">${p.emoji}</div>
        <div class="port-tag">${p.tag}</div>
      </div>
      <div class="port-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <a href="${p.link}" class="port-link" target="_blank" rel="noopener">
          View Project
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
      </div>
    `;
    grid.appendChild(card);

    // staggered reveal
    setTimeout(() => {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 100);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
      obs.observe(card);
    }, 0);
  });
}
renderPortfolio();


/* ── CONTACT FORM ───────────────────────────────── */
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Sending…';
  emailjs.sendForm(
        "service_uispfaz",
        "template_qybu0aj",
        form
    )
    .then(() => {
        document.getElementById("form-success").style.display = "block";
        form.reset();
    })
    .catch((error) => {
        console.error(error);
        alert("Failed to send message.");
    });
  // Simulate async send
  setTimeout(() => {
    form.reset();
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Send Message';
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1500);
});


/* ── SMOOTH SCROLL for anchor links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});




