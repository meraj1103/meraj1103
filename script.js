'use strict';

// ── 1. TOPBAR SCROLL ─────────────────────────────────────────────────────────
(function () {
  const bar = document.getElementById('topbar');
  window.addEventListener('scroll', () => {
    bar?.classList.toggle('raised', window.scrollY > 20);
  });

  // Hamburger
  const burger = document.getElementById('burger');
  const nav    = document.querySelector('.topbar-nav');
  burger?.addEventListener('click', () => nav?.classList.toggle('open'));
  nav?.querySelectorAll('.tlink').forEach(l => {
    l.addEventListener('click', () => nav.classList.remove('open'));
  });
})();


// ── 2. SCROLL REVEAL ─────────────────────────────────────────────────────────
(function () {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
})();


// ── 3. SKILL BAR ANIMATION ───────────────────────────────────────────────────
(function () {
  const fills = document.querySelectorAll('.skill-fill');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.dataset.w || '80';
        e.target.style.width = w + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(f => obs.observe(f));
})();


// ── 4. ACTIVE NAV LINK ───────────────────────────────────────────────────────
(function () {
  const links    = document.querySelectorAll('.tlink');
  const sections = ['about', 'education', 'skills', 'projects', 'certifications', 'contact'];

  window.addEventListener('scroll', () => {
    let current = 'about';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 110) current = id;
    });
    links.forEach(l => {
      l.classList.toggle('tlink--active', l.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });
})();


// ── 5. SMOOTH SCROLL ─────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});


// ── 6. CONTACT FORM ─────────────────────────────────────────────────────────
(function () {
  const form   = document.getElementById('contactForm');
  const btn    = document.getElementById('fsubmit');
  const succ   = document.getElementById('fSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Sending…';
    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.innerHTML = 'Send Message <span>→</span>';
      succ.style.display = 'block';
      setTimeout(() => succ.style.display = 'none', 5000);
    }, 1200);
  });
})();


// ── 7. PILL HOVER SPARKLE ────────────────────────────────────────────────────
document.querySelectorAll('.pill, .stag, .feat').forEach(pill => {
  pill.addEventListener('mouseenter', () => {
    pill.style.transition = 'transform 0.15s cubic-bezier(0.175,0.885,0.32,1.6)';
  });
  pill.addEventListener('mouseleave', () => {
    pill.style.transform = '';
  });
});


// ── 8. PROFILE CARD PARALLAX ─────────────────────────────────────────────────
(function () {
  const card = document.querySelector('.profile-card');
  if (!card) return;
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top  + r.height / 2;
    const dx = (e.clientX - cx) / (r.width  / 2);
    const dy = (e.clientY - cy) / (r.height / 2);
    card.style.transform = `translateY(-4px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
})();


// ── 9. CERT CARD COUNT-UP ────────────────────────────────────────────────────
(function () {
  const nums = document.querySelectorAll('.pstat-num');
  let done   = false;
  const obs  = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting || done) return;
    done = true;
    nums.forEach(el => {
      const text = el.textContent;
      const target = parseInt(text, 10);
      if (isNaN(target)) return;
      let cur = 0;
      const steps = 40;
      const inc   = target / steps;
      const iv    = setInterval(() => {
        cur += inc;
        if (cur >= target) { el.textContent = text; clearInterval(iv); }
        else el.textContent = Math.floor(cur) + (text.includes('+') ? '+' : '');
      }, 1200 / steps);
    });
  }, { threshold: 0.6 });
  const card = document.querySelector('.profile-card');
  if (card) obs.observe(card);
})();


// ── 10. CERTIFICATE LIGHTBOX ─────────────────────────────────────────────────
function openCert(src, title, issuer) {
  const lb     = document.getElementById('certLightbox');
  const img    = document.getElementById('certLbImg');
  const ttl    = document.getElementById('certLbTitle');
  const iss    = document.getElementById('certLbIssuer');
  if (!lb) return;
  img.src       = src;
  img.alt       = title;
  ttl.textContent = title;
  iss.textContent = issuer;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCert() {
  const lb = document.getElementById('certLightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCert();
});
