/**
 * script.js — Handcrafted Digital Love Letter
 * Vanilla JavaScript for Adobe Dreamweaver & Modern Browsers
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initFloatingAtmosphere();
  initScrollReveal();
  initSmoothScrolling();
  initFinalCelebration();
  initSecretLoveNote();
  initOneLastSurprise();
});

/* ==========================================================================
   1. LOADING SCREEN FADE-OUT & HERO ENTRANCE SEQUENCE
   ========================================================================== */
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  const heroSection = document.getElementById('hero');
  if (!loadingScreen) return;

  function revealHero() {
    loadingScreen.classList.add('is-hidden');
    if (heroSection) {
      // Trigger the emotional staggered hero entrance sequence
      setTimeout(() => {
        heroSection.classList.add('hero-ready');
      }, 300);
    }
  }

  // Gently fade out loading screen after initial page rendering
  window.addEventListener('load', () => {
    setTimeout(revealHero, 1200);
  });

  // Fallback if load event already fired
  setTimeout(() => {
    if (!loadingScreen.classList.contains('is-hidden')) {
      revealHero();
    }
  }, 2400);
}

/* ==========================================================================
   2. AMBIENT GLOWING LIGHTS & SOFT PARTICLES (COZY ROMANTIC BACKGROUND)
   ========================================================================== */
function initFloatingAtmosphere() {
  const container = document.getElementById('floating-hearts-bg');
  if (!container) return;

  const heartSymbols = ['🤍', '💖', '🌸', '❤️', '✨', '•'];
  const maxParticles = 22; // Delicate density — calm and emotional
  let currentParticles = 0;

  function spawnParticle() {
    if (currentParticles >= maxParticles) return;

    const particle = document.createElement('div');
    const isOrb = Math.random() < 0.35; // 35% glowing bokeh light orbs, 65% delicate hearts/sparkles
    
    if (isOrb) {
      particle.className = 'floating-heart-particle particle-orb';
      const orbSize = Math.random() * 4 + 2.5; // 2.5rem to 6.5rem soft light spots
      particle.style.width = `${orbSize}rem`;
      particle.style.height = `${orbSize}rem`;
    } else {
      particle.className = 'floating-heart-particle particle-heart';
      particle.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      const size = Math.random() * 0.9 + 0.65; // 0.65rem to 1.55rem
      particle.style.fontSize = `${size}rem`;
      
      // Varied soft blur for depth of field
      const blurVal = Math.random() < 0.5 ? 0 : (Math.random() * 2 + 0.5);
      if (blurVal > 0) {
        particle.style.filter = `blur(${blurVal}px) drop-shadow(0 4px 12px rgba(232, 160, 191, 0.4))`;
      }
    }

    // Varied subtle opacity for dreamy layering
    const maxOpacity = (Math.random() * 0.28 + 0.18).toFixed(2);
    particle.style.setProperty('--max-opacity', maxOpacity);

    // Randomize horizontal position and very slow float duration
    const leftPos = Math.random() * 92 + 4; // 4% to 96% width
    const duration = Math.random() * 14 + 18; // 18s to 32s very slow upward drift
    const delay = Math.random() * 2; // 0s to 2s delay

    particle.style.left = `${leftPos}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    container.appendChild(particle);
    currentParticles++;

    // Clean up particle after float animation completes
    setTimeout(() => {
      if (particle && particle.parentNode) {
        particle.parentNode.removeChild(particle);
        currentParticles--;
      }
    }, (duration + delay) * 1000);
  }

  // Spawn initial ambient particles
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnParticle, i * 450);
  }

  // Continuously spawn gentle atmospheric light particles
  setInterval(spawnParticle, 1800);
}

/* ==========================================================================
   3. SCROLL REVEAL & GENTLE FADE (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-fade');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -12% 0px',
    threshold: 0.12
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });
}

/* ==========================================================================
   4. SMOOTH SCROLLING FOR BUTTONS & LINKS
   ========================================================================== */
function initSmoothScrolling() {
  const startBtn = document.getElementById('start-btn');
  if (startBtn) {
    startBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('birthday-letter');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  const replayBtn = document.getElementById('replay-btn');
  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

/* ==========================================================================
   5. HIDDEN SURPRISE LOVE NOTE (SECRET MODAL REVEAL)
   ========================================================================== */
function initSecretLoveNote() {
  const secretBtn = document.getElementById('secret-btn');
  const secretModal = document.getElementById('secret-note-modal');
  const secretEnvelope = document.getElementById('secret-envelope');
  const closeBtn = document.getElementById('close-secret-btn');
  const backdrop = document.getElementById('secret-backdrop');
  if (!secretBtn || !secretModal) return;

  let noteTimeouts = [];

  function clearNoteTimeouts() {
    noteTimeouts.forEach((id) => clearTimeout(id));
    noteTimeouts = [];
  }

  function openNote() {
    clearNoteTimeouts();
    document.body.style.overflow = 'hidden';
    
    if (secretEnvelope) {
      secretEnvelope.classList.remove('is-opening', 'letter-out', 'letter-visible');
    }

    secretModal.classList.add('is-open');
    secretModal.setAttribute('aria-hidden', 'false');
    
    // Launch a soft celebratory heart shower when secret note opens
    const confettiContainer = document.getElementById('confetti-container');
    if (confettiContainer) {
      launchGentleConfetti(confettiContainer, 16);
    }

    // Step 1: Envelope top flap gently opens
    const t1 = setTimeout(() => {
      if (secretEnvelope) secretEnvelope.classList.add('is-opening');
    }, 380);

    // Step 2: Cream stationery card slowly slides out of envelope
    const t2 = setTimeout(() => {
      if (secretEnvelope) secretEnvelope.classList.add('letter-out');
    }, 950);

    // Step 3: Reveal message and close button with smooth fade animation
    const t3 = setTimeout(() => {
      if (secretEnvelope) secretEnvelope.classList.add('letter-visible');
    }, 1680);

    noteTimeouts.push(t1, t2, t3);
  }

  function closeNote() {
    clearNoteTimeouts();
    document.body.style.overflow = '';
    secretModal.classList.remove('is-open');
    secretModal.setAttribute('aria-hidden', 'true');

    setTimeout(() => {
      if (secretEnvelope) {
        secretEnvelope.classList.remove('is-opening', 'letter-out', 'letter-visible');
      }
    }, 600);
  }

  secretBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openNote();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeNote();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      closeNote();
    });
  }

  // Close note on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && secretModal.classList.contains('is-open')) {
      closeNote();
    }
  });
}

/* ==========================================================================
   6. GENTLE ROMANTIC CONFETTI ON CELEBRATION SECTION
   ========================================================================== */
function initFinalCelebration() {
  const finalSection = document.getElementById('final-section');
  const confettiContainer = document.getElementById('confetti-container');
  if (!finalSection || !confettiContainer) return;

  let hasCelebrated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasCelebrated) {
        hasCelebrated = true;
        launchGentleConfetti(confettiContainer, 36);
      }
    });
  }, { threshold: 0.35 });

  observer.observe(finalSection);
}

function launchGentleConfetti(container, count = 36) {
  const colors = ['#E8A0BF', '#D47A9E', '#F7D6E4', '#F4ECE6', '#EBD2BA'];
  const shapes = ['❤️', '•', '🌸', '✨', '🤍'];

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];

      const leftPos = Math.random() * 96 + 2;
      const duration = Math.random() * 5 + 5; // 5s to 10s slow gentle fall
      const size = Math.random() * 0.9 + 0.75;
      const color = colors[Math.floor(Math.random() * colors.length)];

      piece.style.left = `${leftPos}%`;
      piece.style.fontSize = `${size}rem`;
      piece.style.color = color;
      piece.style.opacity = '0.88';
      piece.style.transition = `transform ${duration}s linear, opacity ${duration}s ease-in`;

      container.appendChild(piece);

      // Trigger fall down the screen
      requestAnimationFrame(() => {
        piece.style.transform = `translateY(${window.innerHeight * 1.15}px) rotate(${Math.random() * 360}deg)`;
        piece.style.opacity = '0';
      });

      setTimeout(() => {
        if (piece && piece.parentNode) {
          piece.parentNode.removeChild(piece);
        }
      }, duration * 1000);
    }, i * 140);
  }
}

/* ==========================================================================
   7. ONE LAST SURPRISE — MAGICAL SCRAPBOOK PHOTO COLLAGE (EXACTLY 8 POLAROIDS)
   ========================================================================== */
function initOneLastSurprise() {
  const triggerBtn = document.getElementById('last-surprise-btn');
  const collageModal = document.getElementById('collage-modal');
  const closeBtn = document.getElementById('close-collage-btn');
  const backdrop = document.getElementById('collage-backdrop');
  const centerHeart = document.getElementById('collage-center-heart');
  const itemsContainer = document.getElementById('collage-items-container');
  const textContainer = document.getElementById('collage-text-container');
  const replayBtn = document.getElementById('replay-collage-btn');

  if (!triggerBtn || !collageModal) return;

  // Exactly 8 photos
  const memoryPhotoUrls = [
    'assets/photos/memory1.jpg',
    'assets/photos/memory2.jpg',
    'assets/photos/memory3.jpg',
    'assets/photos/memory4.jpg',
    'assets/photos/memory5.jpg',
    'assets/photos/memory6.jpg',
    'assets/photos/memory7.jpg',
    'assets/photos/memory8.jpg'
  ];

  let animationTimeoutIds = [];

  function clearCollageTimers() {
    animationTimeoutIds.forEach((id) => clearTimeout(id));
    animationTimeoutIds = [];
  }

  function runCollageSequence() {
    clearCollageTimers();
    if (itemsContainer) itemsContainer.innerHTML = '';
    if (textContainer) textContainer.classList.remove('is-visible');
    
    if (centerHeart) {
      centerHeart.classList.remove('is-visible');
      const id1 = setTimeout(() => {
        centerHeart.classList.add('is-visible');
      }, 100);
      animationTimeoutIds.push(id1);

      const idHeartOut = setTimeout(() => {
        centerHeart.classList.remove('is-visible');
      }, 1200);
      animationTimeoutIds.push(idHeartOut);
    }

    const totalPhotos = 8;
    const isMobile = window.innerWidth <= 768;

    const cols = 2;
    const rows = 4;

    for (let i = 0; i < totalPhotos; i++) {
      const idPhoto = setTimeout(() => {
        if (!itemsContainer) return;

        const photoDiv = document.createElement('div');
        photoDiv.className = 'collage-photo-item';

        const sizeVal = isMobile
          ? Math.floor(Math.random() * 35 + 105)
          : Math.floor(Math.random() * 50 + 130);
        
        const heightVal = Math.floor(sizeVal * 1.18);
        photoDiv.style.width = `${sizeVal}px`;
        photoDiv.style.height = `${heightVal}px`;

        const img = document.createElement('img');
        img.src = memoryPhotoUrls[i % memoryPhotoUrls.length];
        img.alt = `Scrapbook memory ${i + 1}`;
        photoDiv.appendChild(img);

        const col = i % cols;
        const row = Math.floor(i / cols);

        const safePadX = 12;
        const safePadY = 16;
        const usableWidth = window.innerWidth - (safePadX * 2) - sizeVal;
        const usableHeight = window.innerHeight - (safePadY * 2) - heightVal;

        const colStep = usableWidth / (cols - 1 || 1);
        const rowStep = usableHeight / (rows - 1 || 1);

        const jitterX = (Math.random() - 0.5) * Math.min(20, colStep * 0.3);
        const jitterY = (Math.random() - 0.5) * Math.min(20, rowStep * 0.3);

        let targetX = safePadX + (col * colStep) + jitterX;
        let targetY = safePadY + (row * rowStep) + jitterY;

        targetX = Math.max(safePadX, Math.min(usableWidth + safePadX, targetX));
        targetY = Math.max(safePadY, Math.min(usableHeight + safePadY, targetY));

        // Random rotation strictly between -15° and +15°
        const finalRotate = (Math.random() * 30 - 15).toFixed(1);

        const directions = ['top', 'right', 'bottom', 'left'];
        const startDir = directions[i % directions.length];
        const margin = 260;
        let startX = 0;
        let startY = 0;

        if (startDir === 'top') {
          startX = Math.random() * window.innerWidth;
          startY = -margin;
        } else if (startDir === 'right') {
          startX = window.innerWidth + margin;
          startY = Math.random() * window.innerHeight;
        } else if (startDir === 'bottom') {
          startX = Math.random() * window.innerWidth;
          startY = window.innerHeight + margin;
        } else {
          startX = -margin;
          startY = Math.random() * window.innerHeight;
        }

        photoDiv.style.left = '0px';
        photoDiv.style.top = '0px';
        photoDiv.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${finalRotate * 1.5}deg) scale(0.7)`;
        photoDiv.style.opacity = '0';
        photoDiv.style.zIndex = `${10 + i}`;

        itemsContainer.appendChild(photoDiv);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            photoDiv.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(${finalRotate}deg) scale(1)`;
            photoDiv.style.opacity = '1';
          });
        });
      }, 700 + i * 120);

      animationTimeoutIds.push(idPhoto);
    }

    // Fade in text card after all 8 photos appear and finish flight animation
    const idText = setTimeout(() => {
      if (textContainer) {
        textContainer.classList.add('is-visible');
      }
    }, 700 + (totalPhotos * 120) + 2200);

    animationTimeoutIds.push(idText);
  }

  function openCollage() {
    collageModal.classList.add('is-open');
    collageModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    runCollageSequence();
  }

  function closeCollage() {
    clearCollageTimers();
    collageModal.classList.remove('is-open');
    collageModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (itemsContainer) itemsContainer.innerHTML = '';
    if (textContainer) textContainer.classList.remove('is-visible');
    if (centerHeart) centerHeart.classList.remove('is-visible');
  }

  triggerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCollage();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeCollage();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      closeCollage();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      runCollageSequence();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && collageModal.classList.contains('is-open')) {
      closeCollage();
    }
  });
}
