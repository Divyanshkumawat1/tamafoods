const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollVeil = document.getElementById('scroll-veil');
if (scrollVeil && reduceMotion) {
  scrollVeil.remove();
} else if (scrollVeil) {
  const maxDelta = 45;
  let progressDelta = 0;
  let touchStartY = null;
  let veilOpen = true;

  const syncVeilState = () => {
    veilOpen = progressDelta < maxDelta;
    scrollVeil.classList.toggle('is-gone', !veilOpen);
    document.body.style.overflow = veilOpen ? 'hidden' : '';
  };

  const renderVeil = () => {
    const progress = Math.min(progressDelta / maxDelta, 1);
    const translate = -progress * 110;
    const scaleY = 1 - progress * 0.15;
    const skew = progress * 3;
    scrollVeil.style.transform = `translateY(${translate}%) scaleY(${scaleY}) skewX(${skew}deg)`;
    syncVeilState();
    if (!veilOpen) {
      window.scrollTo(0, 0);
    }
  };

  const addDelta = delta => {
    progressDelta = Math.max(0, Math.min(maxDelta, progressDelta + delta));
    renderVeil();
  };

  const wheelOptions = { passive: false };
  const touchOptions = { passive: false };

  function onWheel(event) {
    if (veilOpen) {
      event.preventDefault();
      addDelta(event.deltaY);
    }
  }

  function onTouchStart(event) {
    touchStartY = event.touches[0]?.clientY ?? null;
  }

  function onTouchMove(event) {
    if (touchStartY == null) return;
    const currentY = event.touches[0]?.clientY ?? touchStartY;
    const delta = touchStartY - currentY;

    if (veilOpen) {
      event.preventDefault();
      addDelta(delta);
      touchStartY = currentY;
      return;
    }

    touchStartY = currentY;
  }

  function onTouchEnd() {
    touchStartY = null;
  }

  renderVeil();
  window.addEventListener('wheel', onWheel, wheelOptions);
  window.addEventListener('touchstart', onTouchStart, touchOptions);
  window.addEventListener('touchmove', onTouchMove, touchOptions);
  window.addEventListener('touchend', onTouchEnd, touchOptions);
}

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
}

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (
    href === currentPage ||
    (currentPage === '' && href === 'index.html') ||
    (href === '#feedback-section' && window.location.hash === '#feedback-section')
  ) {
    link.classList.add('active');
  }
});

const nav = document.querySelector('nav');
const handleNavScroll = () => {
  if (!nav) return;
  nav.classList.toggle('nav-scrolled', window.scrollY > 24);
};

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

const heroAnimatedGroups = [
  '.hero-copy > *',
  '.hero-caption-card > *',
  '.about-showcase-copy > *',
  '.about-left > *',
  '.product-info > *',
  '.contact-left > *',
  '.thankyou-box > *'
];

heroAnimatedGroups.forEach(selector => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add('hero-reveal');
    element.style.setProperty('--reveal-delay', `${index * 120}ms`);
  });
});

const immediateReveal = document.querySelectorAll('.hero-reveal');
if (reduceMotion) {
  immediateReveal.forEach(element => element.classList.add('is-visible'));
} else {
  requestAnimationFrame(() => {
    immediateReveal.forEach(element => element.classList.add('is-visible'));
  });
}

const revealTargets = document.querySelectorAll(
  '.band-item, .story-panel, .ingredient-panel, .application-card, .validation-cta, .about-story-card, .about-feature-image-wrap, .about-feature-copy, .home-punch-card, .home-flavour-copy, .home-flavour-panel, .stat, .pill, .val, .team-card, .step-item, .gallery-item, footer > *'
);

revealTargets.forEach((element, index) => {
  element.classList.add('scroll-reveal');
  element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`);
});

if (reduceMotion) {
  revealTargets.forEach(element => element.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}

const submitBtn = document.getElementById('submit-btn');
const contactForm = document.getElementById('contact-form');
const formNextUrl = document.getElementById('form-next-url');

if (formNextUrl) {
  formNextUrl.value = window.location.href;
}

if (contactForm && submitBtn) {
  contactForm.addEventListener('submit', event => {
    if (!contactForm.checkValidity()) {
      event.preventDefault();
      contactForm.reportValidity();
      return;
    }

    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
  });
}

const tomatoBurstSelectors = '.btn-fill, .btn-line, .nav-links a, .nav-cta, .side-tab';

function createTomatoBurst(target) {
  const rect = target.getBoundingClientRect();
  const burst = document.createElement('div');
  burst.className = 'tomato-burst';
  burst.style.left = `${rect.left + rect.width / 2}px`;
  burst.style.top = `${rect.top + rect.height / 2}px`;

  const particleCount = 8;
  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'tomato-particle';
    particle.textContent = String.fromCodePoint(0x1F345);
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() * 0.35);
    const distance = 26 + Math.random() * 24;
    particle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    particle.style.setProperty('--rot', `${-18 + Math.random() * 36}deg`);
    particle.style.setProperty('--delay', `${Math.random() * 40}ms`);
    burst.appendChild(particle);
  }

  document.body.appendChild(burst);
  window.setTimeout(() => burst.remove(), 700);
}

document.addEventListener('click', event => {
  const trigger = event.target.closest(tomatoBurstSelectors);
  if (!trigger) return;

  createTomatoBurst(trigger);

  if (trigger.tagName === 'A') {
    const href = trigger.getAttribute('href');
    const target = trigger.getAttribute('target');
    const isHash = href?.startsWith('#');
    const isExternal = href?.startsWith('http');

    if (href && !isHash && !isExternal && !target) {
      event.preventDefault();
      window.setTimeout(() => {
        window.location.href = href;
      }, 180);
    }
  }
});

// ── WR MODAL TYPEWRITER ──
const overlay = document.getElementById('wr-overlay');
const modal = document.getElementById('wr-modal');
const modalText = document.getElementById('wr-modal-text');
const overlayCloseBtn = document.getElementById('wr-overlay-close');
const modalCloseBtn = document.getElementById('wr-modal-close');
let typewriterTimer = null;

function typeWriter(element, text, speed = 28) {
  if (!element) return;
  element.classList.remove('done');
  element.innerHTML = '';
  let i = 0;
  clearInterval(typewriterTimer);
  typewriterTimer = setInterval(() => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i) === '\n'
        ? '<br/>' : text.charAt(i);
      i++;
    } else {
      clearInterval(typewriterTimer);
      element.classList.add('done');
    }
  }, speed);
}

function openModal(text) {
  if (!overlay || !modal || !modalText) return;
  document.body.style.overflow = 'hidden';
  overlay.style.display = 'block';
  modal.style.display = 'block';
  requestAnimationFrame(() => {
    overlay.classList.add('active');
    modal.classList.add('active');
  });
  setTimeout(() => typeWriter(modalText, text), 400);
}

function closeModal() {
  if (!overlay || !modal || !modalText) return;
  clearInterval(typewriterTimer);
  overlay.classList.remove('active');
  modal.classList.remove('active');
  setTimeout(() => {
    overlay.style.display = 'none';
    modal.style.display = 'none';
    document.body.style.overflow = '';
    modalText.innerHTML = '';
  }, 400);
}

if (overlay && modal && modalText && overlayCloseBtn && modalCloseBtn) {
  overlayCloseBtn.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', event => {
    if (event.target === overlay) closeModal();
  });
  modal.addEventListener('click', event => event.stopPropagation());

  document.querySelectorAll('.wr-read-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const fullText = document.querySelector(`#${targetId} .wr-full-text`);
      if (fullText) openModal(fullText.innerText);
    });
  });
}

// ── TAMA CATCH GAME ──
const gameLaunchBtn = document.getElementById('game-launch-btn');
const gameOverlay = document.getElementById('game-overlay');
const gameCloseBtn = document.getElementById('game-close-btn');
const gameCanvas = document.getElementById('game-canvas');
const gameContainer = document.getElementById('game-container');

if (gameLaunchBtn && gameOverlay && gameCloseBtn && gameCanvas && gameContainer) {
  const ctx = gameCanvas.getContext('2d');
  let animationId = null;
  let lastFrameTime = 0;
  let spawnTimer = 0;
  let score = 0;
  let misses = 0;
  let speed = 3.2;
  let tomatoes = [];
  let pouchX = 0;
  let pouchWidth = 70;
  let pouchHeight = 50;
  let pouchY = 0;
  let tomatoRadius = 14;
  let gameOver = false;
  let canvasRect = null;

  function isMobileGame() {
    return window.innerWidth <= 680;
  }

  function isSmallGame() {
    return window.innerWidth <= 480;
  }

  function resizeGameCanvas() {
    const mobile = isMobileGame();
    const width = Math.min(480, gameContainer.clientWidth || 480);
    const height = mobile ? 380 : 420;
    gameCanvas.width = width;
    gameCanvas.height = height;
    tomatoRadius = mobile ? 18 : 14;
    pouchWidth = mobile ? 80 : 70;
    pouchHeight = 50;
    pouchY = gameCanvas.height - 70;
    pouchX = Math.min(Math.max(pouchX, 0), gameCanvas.width - pouchWidth);
    canvasRect = gameCanvas.getBoundingClientRect();
  }

  function resetGame() {
    resizeGameCanvas();
    score = 0;
    misses = 0;
    speed = 3.2;
    tomatoes = [];
    lastFrameTime = 0;
    spawnTimer = 0;
    gameOver = false;
    pouchX = (gameCanvas.width - pouchWidth) / 2;
  }

  function drawRoundedRect(x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawHud() {
    const hudFont = isSmallGame() ? 12 : 15;
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.moveTo(0, 42);
    ctx.lineTo(gameCanvas.width, 42);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `${hudFont}px Jost, sans-serif`;
    ctx.fillText(`Score: ${score}`, 16, 27);
    const hearts = '♥'.repeat(Math.max(0, 3 - misses));
    const label = `Lives: ${hearts}`;
    const labelWidth = ctx.measureText(label).width;
    ctx.fillText(label, gameCanvas.width - labelWidth - 16, 27);
  }

  function drawTomato(tomato) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(tomato.x, tomato.y, tomato.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tomato.x, tomato.y - tomato.radius - 4);
    ctx.lineTo(tomato.x, tomato.y - tomato.radius + 1);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(tomato.x, tomato.y - tomato.radius);
    ctx.lineTo(tomato.x - 5, tomato.y - tomato.radius - 6);
    ctx.lineTo(tomato.x - 1, tomato.y - tomato.radius - 2);
    ctx.moveTo(tomato.x, tomato.y - tomato.radius);
    ctx.lineTo(tomato.x + 5, tomato.y - tomato.radius - 6);
    ctx.lineTo(tomato.x + 1, tomato.y - tomato.radius - 2);
    ctx.stroke();
  }

  function drawPouch() {
    ctx.fillStyle = '#ffffff';
    drawRoundedRect(pouchX, pouchY, pouchWidth, pouchHeight, 12);
    ctx.fill();

    ctx.fillStyle = '#0b0b0b';
    const fontSize = isSmallGame() ? 12 : 14;
    ctx.font = `600 ${fontSize}px Jost, sans-serif`;
    const label = 'TAMA';
    const labelWidth = ctx.measureText(label).width;
    ctx.fillText(label, pouchX + (pouchWidth - labelWidth) / 2, pouchY + pouchHeight / 2 + 5);
  }

  function drawGameOver() {
    ctx.fillStyle = 'rgba(10, 4, 4, 0.72)';
    ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `${isSmallGame() ? 28 : 34}px "Cormorant Garamond", serif`;
    ctx.fillText('Game Over', gameCanvas.width / 2, gameCanvas.height / 2 - 26);
    ctx.font = `${isSmallGame() ? 14 : 17}px Jost, sans-serif`;
    ctx.fillText(`Score: ${score}`, gameCanvas.width / 2, gameCanvas.height / 2 + 10);
    ctx.fillText('Tap to play again', gameCanvas.width / 2, gameCanvas.height / 2 + 44);
    ctx.textAlign = 'start';
  }

  function updateGame(deltaMs) {
    const motionFactor = Math.min(deltaMs / 16.67, 2);
    spawnTimer += deltaMs;

    if (spawnTimer >= 700) {
      tomatoes.push({
        x: tomatoRadius + Math.random() * (gameCanvas.width - tomatoRadius * 2),
        y: 56,
        radius: tomatoRadius,
        speed
      });
      spawnTimer = 0;
    }

    tomatoes = tomatoes.filter(tomato => {
      tomato.y += tomato.speed * motionFactor;
      const caught = tomato.y + tomato.radius >= pouchY
        && tomato.x >= pouchX
        && tomato.x <= pouchX + pouchWidth;

      if (caught) {
        score += 1;
        if (score % 10 === 0) speed += 0.4;
        return false;
      }

      if (tomato.y - tomato.radius > gameCanvas.height) {
        misses += 1;
        if (misses >= 3) gameOver = true;
        return false;
      }

      return true;
    });
  }

  function renderGame(timestamp = 0) {
    const deltaMs = lastFrameTime ? timestamp - lastFrameTime : 16.67;
    lastFrameTime = timestamp;
    ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
    drawHud();
    tomatoes.forEach(drawTomato);
    drawPouch();

    if (gameOver) {
      drawGameOver();
      return;
    }

    updateGame(deltaMs);
    animationId = window.requestAnimationFrame(renderGame);
  }

  function stopGame() {
    if (animationId) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function startGame() {
    stopGame();
    resetGame();
    renderGame();
  }

  function setPouchPosition(clientX) {
    if (!canvasRect) {
      canvasRect = gameCanvas.getBoundingClientRect();
    }
    const nextX = clientX - canvasRect.left - pouchWidth / 2;
    pouchX = Math.min(Math.max(nextX, 0), gameCanvas.width - pouchWidth);
  }

  function openGame() {
    gameOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    startGame();
  }

  function closeGame() {
    gameOverlay.classList.remove('active');
    stopGame();
    tomatoes = [];
    document.body.style.overflow = '';
  }

  gameLaunchBtn.addEventListener('click', openGame);
  gameCloseBtn.addEventListener('click', closeGame);
  gameOverlay.addEventListener('click', event => {
    if (event.target === gameOverlay) {
      closeGame();
    }
  });
  gameContainer.addEventListener('click', event => event.stopPropagation());

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && gameOverlay.classList.contains('active')) {
      closeGame();
    }
    if (event.code === 'Space' && gameOverlay.classList.contains('active') && gameOver) {
      event.preventDefault();
      startGame();
    }
  });

  gameCanvas.addEventListener('mousemove', event => {
    if (!gameOverlay.classList.contains('active')) return;
    setPouchPosition(event.clientX);
  });

  gameCanvas.addEventListener('touchmove', event => {
    if (!gameOverlay.classList.contains('active')) return;
    event.preventDefault();
    const touch = event.touches[0];
    if (touch) setPouchPosition(touch.clientX);
  }, { passive: false });

  gameCanvas.addEventListener('click', () => {
    if (gameOver) startGame();
  });

  gameCanvas.addEventListener('touchstart', event => {
    if (gameOver) {
      event.preventDefault();
      startGame();
    }
  }, { passive: false });

  window.addEventListener('resize', () => {
    if (gameOverlay.classList.contains('active')) {
      resizeGameCanvas();
    }
  });
}
