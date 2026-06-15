/* ============================================================
   PROPOSAL SITE — JAVASCRIPT
   ============================================================ */

// -------------------------------------------------------
// PAGE NAVIGATION
// -------------------------------------------------------
function goToPage(pageId) {
  const all = document.querySelectorAll('.page');
  all.forEach(p => p.classList.add('hidden'));
  const next = document.getElementById(pageId);
  next.classList.remove('hidden');
  next.classList.add('page-enter');
  next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // Remove animation class after it's done
  setTimeout(() => next.classList.remove('page-enter'), 1000);
}

// -------------------------------------------------------
// PETAL CANVAS
// -------------------------------------------------------
(function initPetals() {
  const canvas = document.getElementById('petalCanvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const PETAL_COUNT = 38;
  const petals = [];

  const petalColors = [
    'rgba(244,166,192,0.7)',
    'rgba(225,184,240,0.65)',
    'rgba(252,228,236,0.8)',
    'rgba(245,200,66,0.45)',
    'rgba(255,200,210,0.7)',
    'rgba(200,180,255,0.55)',
  ];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < PETAL_COUNT; i++) {
    petals.push({
      x: Math.random() * (W || 1200),
      y: Math.random() * (H || 800) - (H || 800),
      size: Math.random() * 14 + 6,
      speedY: Math.random() * 1.2 + 0.4,
      speedX: (Math.random() - 0.5) * 0.6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      opacity: Math.random() * 0.5 + 0.4,
    });
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    // simple oval-petal shape
    ctx.ellipse(0, 0, p.size * 0.45, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle * 2) * 0.3;
      p.angle += p.spin;
      if (p.y > H + 20) {
        p.y = -20;
        p.x = Math.random() * W;
      }
      drawPetal(p);
    }
    requestAnimationFrame(animate);
  }
  animate();
})();

// -------------------------------------------------------
// SPARKLE CURSOR TRAIL
// -------------------------------------------------------
(function initSparkles() {
  const container = document.getElementById('sparkle-container');
  const symbols = ['✦', '✧', '✿', '❀', '❁', '✽', '⟡'];

  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.4) return; // throttle
    const el = document.createElement('div');
    el.className = 'sparkle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = (e.clientX + (Math.random() * 20 - 10)) + 'px';
    el.style.top  = (e.clientY + (Math.random() * 20 - 10)) + 'px';
    el.style.color = `hsl(${Math.random() * 60 + 300}, 80%, 70%)`;
    el.style.fontSize = (Math.random() * 14 + 10) + 'px';
    container.appendChild(el);
    setTimeout(() => el.remove(), 900);
  });
})();

// -------------------------------------------------------
// "RUN AWAY" BUTTON
// -------------------------------------------------------
let noCount = 0;
function runAway(e, btn) {
  noCount++;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const bw = btn.offsetWidth;
  const bh = btn.offsetHeight;

  const newX = Math.random() * (vw - bw);
  const newY = Math.random() * (vh - bh);

  btn.style.position = 'fixed';
  btn.style.left = newX + 'px';
  btn.style.top  = newY + 'px';
  btn.style.zIndex = 999;

  const funTexts = [
    "Nuh-uh! 😜",
    "You can't escape! 😂",
    "Too slow! 🏃",
    "Hehehe 🤭",
    "Still here! 😅",
    "Almost… 👀",
    "Nope, I'm not giving up! 🙈",
    "You know you want to say YES! 💕",
    "Wrong button, babe! 😇",
    "You're my person, remember? 🥰",
  ];
  btn.textContent = funTexts[Math.min(noCount - 1, funTexts.length - 1)];

  if (noCount >= 5) {
    // Make "Yes" button bigger and shake
    document.getElementById('btn-yes').style.animation = 'none';
    document.getElementById('btn-yes').style.transform = 'scale(1.15)';
    document.getElementById('btn-yes').style.boxShadow = '0 20px 60px rgba(200,80,140,0.6)';
  }
}

// -------------------------------------------------------
// SAY YES!
// -------------------------------------------------------
function sayYes() {
  goToPage('page-yes');
  launchHearts();
}

function launchHearts() {
  const container = document.getElementById('hearts-container');
  const symbols = ['💗', '💕', '💖', '💝', '💞', '🌸', '✨', '🎊', '🎉'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'heart-confetti';
      h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      h.style.left = Math.random() * 100 + 'vw';
      h.style.fontSize = (Math.random() * 20 + 14) + 'px';
      const dur = Math.random() * 3 + 3;
      h.style.animation = `confetti-fall ${dur}s linear forwards`;
      h.style.animationDelay = (Math.random() * 2) + 's';
      container.appendChild(h);
      setTimeout(() => h.remove(), (dur + 2) * 1000);
    }, i * 80);
  }
}

// -------------------------------------------------------
// REPLAY
// -------------------------------------------------------
function replay() {
  // Reset no button
  const noBtn = document.getElementById('btn-no');
  noBtn.style.position = 'absolute';
  noBtn.style.left = '';
  noBtn.style.top = '';
  noBtn.textContent = 'Maybe later…';
  noCount = 0;
  document.getElementById('btn-yes').style.transform = '';
  document.getElementById('btn-yes').style.animation = '';
  goToPage('page-intro');
}

// -------------------------------------------------------
// MUSIC TOGGLE
// -------------------------------------------------------
let musicPlaying = false;
const audio = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
audio.volume = 0.4; // gentle background volume

function setMusicIcon(playing) {
  if (musicIcon) musicIcon.textContent = playing ? '🎵' : '🔇';
}

// Auto-start music on first user click (browsers require a user gesture)
function startMusic() {
  if (!musicPlaying) {
    audio.play().then(() => {
      musicPlaying = true;
      setMusicIcon(true);
    }).catch(() => {
      setMusicIcon(false); // blocked — user can tap 🔇 button manually
    });
  }
}

function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    setMusicIcon(false);
  } else {
    audio.play().then(() => {
      musicPlaying = true;
      setMusicIcon(true);
    }).catch(() => {
      setMusicIcon(false);
    });
  }
}

// -------------------------------------------------------
// OPEN HEART BUTTON — ripple + auto-start music
// -------------------------------------------------------
document.getElementById('btn-open-heart').addEventListener('click', function(e) {
  const ripple = this.querySelector('.btn-ripple');
  ripple.style.animation = 'none';
  void ripple.offsetWidth; // reflow
  ripple.style.animation = 'ripple 0.8s linear';
  startMusic(); // 🎵 auto-start music on first interaction
});

// -------------------------------------------------------
// AUTO-REVEAL reasons on scroll into view
// -------------------------------------------------------
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reason-card').forEach(card => {
  card.style.animationPlayState = 'paused';
  observer.observe(card);
});
