'use strict';


/* ================================================================
   0. CUSTOMISABLE DATA
   🖊️  Edit these values — no need to touch the rest of the file.
   ================================================================ */

const CONFIG = {

  /* Distance shown in Section 2 — km between you two
     🖊️ REPLACE: set the real distance, e.g. 8421 */
  distanceKm: 4611,

  /* Petal reasons — Section 6 (exactly 8 entries)
     🖊️ REPLACE each string with your own reason */
  petalReasons: [
    'Reason 1 — You encourage me whenever I feel down.',
    'Reason 2 — Your laugh is my favourite sound in the world.',
    'Reason 3 — You get needy and clingy to me sometimes.',
    'Reason 4 — You remember the little things that matter.',
    'Reason 5 — You care about the tiny lives around you.',
    'Reason 6 — You saved the songs that remind you of us.',
    'Reason 7 — You listen to and understand my thoughts and feelings.',
    'Reason 8 — Choosing you is never an option, it is my decision.',
  ],

  /* Beetroot army size — Section 7
     🖊️ REPLACE: adjust how many beetroots march across the screen */
  beetrootCount: 12,

  /* Game duration in seconds — Section 8 */
  gameDurationSeconds: 15,

};

/* ================================================================
   1. DOM READY
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initMusic();
  initOpeningScreen();
  initAmbientEffects();
  initScrollProgress();
  initSectionNav();
  initRevealOnScroll();
  initDistanceCounter();
  initStarsField();
  initTulipSection();
  initBeetrootArmy();
  initGame();
  initEnvelope();
});

/* ================================================================
   2. MUSIC
   ================================================================ */
function initMusic() {
  const btn   = document.getElementById('music-btn');
  const icon  = document.getElementById('music-icon');
  const audio = document.getElementById('bg-music');
  let   playing = false;

  if (!btn || !audio) return;

  btn.addEventListener('click', () => {
    if (playing) {
      audio.pause();
      icon.textContent = '🔇';
      playing = false;
    } else {
      audio.play().catch(() => {
        /* Autoplay blocked — user must interact again; that's fine */
      });
      icon.textContent = '🎵';
      playing = true;
    }
  });

  /* Try to start music on first user interaction anywhere */
  const tryAutoPlay = () => {
    if (!playing) {
      audio.volume = 0.45;
      audio.play()
        .then(() => {
          playing = true;
          icon.textContent = '🎵';
        })
        .catch(() => { /* blocked */ });
    }
    document.removeEventListener('click',     tryAutoPlay);
    document.removeEventListener('touchstart', tryAutoPlay);
  };

  document.addEventListener('click',     tryAutoPlay, { once: true });
  document.addEventListener('touchstart', tryAutoPlay, { once: true });
}

/* ================================================================
   3. OPENING SCREEN
   ================================================================ */
function initOpeningScreen() {
  const beginBtn     = document.getElementById('begin-btn');
  const openingEl    = document.getElementById('section-opening');
  const mainJourney  = document.getElementById('main-journey');
  const sectionNav   = document.getElementById('section-nav');

  if (!beginBtn || !openingEl || !mainJourney) return;

  beginBtn.addEventListener('click', () => {
    /* Fade out opening */
    openingEl.classList.add('fade-out');

    setTimeout(() => {
      openingEl.style.display = 'none';

      /* Reveal main journey */
      mainJourney.classList.remove('hidden');
      document.body.style.overflowY = 'auto';

      /* Show nav */
      if (sectionNav) sectionNav.classList.remove('hidden');

      /* Kick off distance counter immediately */
      startDistanceCounter();

      /* Trigger reveals for elements in the viewport */
      checkRevealElements();
    }, 850);
  });

  /* Prevent scroll until Begin is pressed */
  document.body.style.overflowY = 'hidden';
}

/* ================================================================
   4. AMBIENT EFFECTS — petals, clouds, sparkles
   ================================================================ */
function initAmbientEffects() {
  spawnPetals();
  spawnClouds();
  spawnSparkles();
}

/* --- Petals --- */
function spawnPetals() {
  const container = document.getElementById('petal-container');
  if (!container) return;

  const EMOJIS = ['🌸', '🌷', '💮', '🌺', '🏵️'];
  const COUNT  = 18;

  for (let i = 0; i < COUNT; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

    const size     = 0.7 + Math.random() * 0.8;   // 0.7–1.5rem
    const left     = Math.random() * 98;            // % across screen
    const duration = 8 + Math.random() * 12;        // 8–20s
    const delay    = -Math.random() * 15;            // stagger

    petal.style.cssText = `
      left: ${left}%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(petal);
  }
}

/* --- Clouds --- */
function spawnClouds() {
  const container = document.getElementById('cloud-container');
  if (!container) return;

  const COUNT = 6;

  for (let i = 0; i < COUNT; i++) {
    const cloud = document.createElement('div');
    cloud.className = 'cloud';

    const width    = 80 + Math.random() * 120;          // 80–200px
    const height   = width * 0.45;
    const top      = 5 + Math.random() * 35;             // top 40% of screen
    const duration = 40 + Math.random() * 40;
    const delay    = -Math.random() * duration;

    cloud.style.cssText = `
      width: ${width}px;
      height: ${height}px;
      top: ${top}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(cloud);
  }
}

/* --- Sparkles --- */
function spawnSparkles() {
  const container = document.getElementById('sparkle-container');
  if (!container) return;

  const COUNT = 22;

  for (let i = 0; i < COUNT; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';

    const size     = 4 + Math.random() * 6;
    const left     = Math.random() * 98;
    const top      = Math.random() * 98;
    const duration = 2 + Math.random() * 3;
    const delay    = -Math.random() * duration;

    sparkle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(sparkle);
  }
}

/* ================================================================
   5. SCROLL PROGRESS BAR
   ================================================================ */
function initScrollProgress() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width  = pct + '%';
  }, { passive: true });
}

/* ================================================================
   6. SECTION NAV DOTS
   ================================================================ */
function initSectionNav() {
  const dots    = document.querySelectorAll('.nav-dot');
  const sections = Array.from(dots).map(d => document.getElementById(d.dataset.target));

  if (!dots.length) return;

  /* Click — smooth scroll to section */
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      if (sections[i]) {
        sections[i].scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* Scroll — highlight active dot */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id  = entry.target.id;
        dots.forEach(d => {
          d.classList.toggle('active', d.dataset.target === id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => { if (s) observer.observe(s); });
}

/* ================================================================
   7. REVEAL ON SCROLL
   ================================================================ */
function initRevealOnScroll() {
  /* Observer set up; actual check triggered after Begin */
  window._revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        window._revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
}

function checkRevealElements() {
  const elements = document.querySelectorAll('.reveal-on-scroll');
  elements.forEach(el => {
    if (window._revealObserver) {
      window._revealObserver.observe(el);
    }
  });
}

/* ================================================================
   8. DISTANCE COUNTER — Section 2
   ================================================================ */
let distanceStarted = false;

function initDistanceCounter() {
  /* Observer triggers animation when section scrolls into view */
  const section = document.getElementById('section-distance');
  if (!section) return;

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !distanceStarted) {
      startDistanceCounter();
      obs.disconnect();
    }
  }, { threshold: 0.3 });

  obs.observe(section);
}

function startDistanceCounter() {
  if (distanceStarted) return;
  distanceStarted = true;

  const el      = document.getElementById('distance-number');
  if (!el) return;

  const target  = CONFIG.distanceKm;
  const duration = 2800;         // ms
  const startTs  = performance.now();

  /* Ease-out cubic */
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function tick(now) {
    const elapsed  = now - startTs;
    const progress = Math.min(elapsed / duration, 1);
    const current  = Math.round(easeOut(progress) * target);

    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(tick);
}

/* ================================================================
   9. STARS FIELD — Section 5 (Moonlight)
   ================================================================ */
function initStarsField() {
  const container = document.getElementById('stars-field');
  if (!container) return;

  const COUNT = 80;

  for (let i = 0; i < COUNT; i++) {
    const star = document.createElement('div');
    star.className = 'star-dot';

    const size     = 1 + Math.random() * 3;
    const left     = Math.random() * 100;
    const top      = Math.random() * 85;
    const duration = 2 + Math.random() * 4;
    const delay    = -Math.random() * 4;

    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(star);
  }
}

/* ================================================================
   10. TULIP SECTION — Section 6
   ================================================================ */
function initTulipSection() {
  const petals    = document.querySelectorAll('.tulip-petal');
  const popup     = document.getElementById('petal-popup');
  const popupNum  = popup?.querySelector('.petal-popup__number');
  const popupText = popup?.querySelector('.petal-popup__text');
  const closeBtn  = popup?.querySelector('.petal-popup__close');
  const finalMsg  = document.getElementById('tulip-final');
  const dots      = document.querySelectorAll('.progress-dot');

  if (!petals.length || !popup) return;

  const revealed = new Set();

  /* Close popup */
  function closePopup() {
    popup.classList.add('hidden');
  }

  closeBtn?.addEventListener('click', closePopup);

  /* Click outside popup */
  document.addEventListener('click', e => {
    if (!popup.contains(e.target) && !e.target.closest('.tulip-petal')) {
      closePopup();
    }
  });

  /* Keyboard close */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePopup();
  });

  /* Each petal */
  petals.forEach((petal, index) => {
    const petalIndex = index + 1; // 1-based

    const activate = () => {
      if (revealed.has(petalIndex)) {
        /* Already removed — just show popup again */
        showPopup(petalIndex);
        return;
      }

      /* Animate petal falling off */
      animatePetalFall(petal);

      /* Mark as revealed */
      revealed.add(petalIndex);
      petal.classList.add('removed');

      /* Update progress dot */
      const dot = dots[petalIndex - 1];
      if (dot) {
        dot.classList.remove('active');
        dot.classList.add('revealed');
      }
      /* Activate next dot */
      const nextDot = dots[petalIndex];
      if (nextDot && !revealed.has(petalIndex + 1)) {
        nextDot.classList.add('active');
      }

      /* Show popup */
      showPopup(petalIndex);

      /* Check if all revealed */
      if (revealed.size === petals.length) {
        setTimeout(() => {
          closePopup();
          finalMsg?.classList.remove('hidden');
          /* Launch confetti of petals */
          launchPetalBurst();
        }, 900);
      }
    };

    petal.addEventListener('click', activate);
    petal.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  function showPopup(index) {
    const reason = CONFIG.petalReasons[index - 1] || `Reason ${index}`;
    if (popupNum)  popupNum.textContent  = `Reason ${index} of ${petals.length}`;
    if (popupText) popupText.textContent = reason;

    popup.classList.remove('hidden');
    /* Re-trigger animation */
    popup.style.animation = 'none';
    popup.offsetHeight; // reflow
    popup.style.animation = '';
  }

  function animatePetalFall(petalEl) {
    const fallX = (Math.random() > 0.5 ? 1 : -1) * (30 + Math.random() * 60);
    const fallR = (Math.random() > 0.5 ? 1 : -1) * (90 + Math.random() * 180);

    petalEl.style.setProperty('--fall-x', `${fallX}px`);
    petalEl.style.setProperty('--fall-r', `${fallR}deg`);
    petalEl.style.animation = 'petalFallOff 0.7s ease-in forwards';
    petalEl.style.pointerEvents = 'none';

    setTimeout(() => {
      petalEl.style.visibility = 'hidden';
    }, 700);
  }

  function launchPetalBurst() {
    const container = document.getElementById('petal-container');
    if (!container) return;

    const extras = ['🌸', '🌷', '💕', '💖', '✨'];

    for (let i = 0; i < 20; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      p.textContent = extras[Math.floor(Math.random() * extras.length)];

      const size     = 0.8 + Math.random() * 1;
      const left     = 20 + Math.random() * 60;
      const duration = 3 + Math.random() * 4;

      p.style.cssText = `
        left: ${left}%;
        font-size: ${size}rem;
        animation-duration: ${duration}s;
        animation-delay: 0s;
        top: 30%;
      `;

      container.appendChild(p);
      setTimeout(() => p.remove(), (duration + 1) * 1000);
    }
  }
}

/* ================================================================
   11. BEETROOT CONTAINMENT CHALLENGE — Section 7
   ================================================================ */

/* ── CONFIG: customise sentence & accepted answers here ── */
const BEETROOT_CHALLENGE = {
  /* The sentence displayed. Use ____ as the blank placeholder.
     You can have multiple blanks — each must map to an entry in answers[].
     Format: "text ____ more text ____ end" */
  sentence: 'I will always ____ Joshua and never ____ him.',

  /* Accepted answers for each blank IN ORDER (case-insensitive, trimmed).
     Provide arrays for each blank — any word in the array is accepted. */
  answers: [
    ['love', 'cherish', 'adore'],   // blank 1
    ['leave', 'abandon', 'forget'],  // blank 2
  ],

  /* Timer length in seconds */
  timerSeconds: 10,
};

function initBeetrootArmy() {
  /* ── DOM refs ── */
  const army          = document.getElementById('beet-army');
  const challengeCard = document.getElementById('beet-challenge-card');
  const sentenceEl    = document.getElementById('beet-sentence-display');
  const inputEl       = document.getElementById('beet-answer-input');
  const submitBtn     = document.getElementById('beet-submit-btn');
  const timerArc      = document.getElementById('beet-timer-arc');
  const timerNum      = document.getElementById('beet-timer-num');
  const hintEl        = document.getElementById('beet-hint-text');
  const successPanel  = document.getElementById('beet-success');
  const failurePanel  = document.getElementById('beet-failure');
  const retryBtn      = document.getElementById('beet-retry-btn');
  const sushiParade   = document.getElementById('beet-sushi-parade');
  const crackOverlay  = document.getElementById('beet-crack-overlay');

  if (!army) return;

  /* Timer arc circumference: 2π × r(34) ≈ 213.63 */
  const ARC_CIRCUMFERENCE = 213.63;
  const TIMER_SECONDS     = BEETROOT_CHALLENGE.timerSeconds;

  let timerInterval   = null;
  let timeLeft        = TIMER_SECONDS;
  let gameState       = 'idle'; // idle | running | success | failure
  let currentBlank    = 0;      // which blank is being targeted (for multi-blank)

  /* ── Sushi emojis for success transformation ── */
  const SUSHI_EMOJIS = ['🍣', '🍱', '🍙', '🥢', '🍜', '🍛', '🍤', '🍚'];

  /* ── Build army ── */
  function buildArmy() {
    army.innerHTML = '';
    const count = CONFIG.beetrootCount || 12;

    for (let i = 0; i < count; i++) {
      const beet     = document.createElement('div');
      beet.className = 'beetroot';

      const delay    = (i * 0.15).toFixed(2);
      const duration = (1.6 + Math.random() * 1.0).toFixed(2);
      const invDx    = ((Math.random() > 0.5 ? 1 : -1) * (40 + Math.random() * 80)).toFixed(0);

      beet.style.cssText = `
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        --inv-dx: ${invDx}px;
      `;

      beet.innerHTML = `
        <span class="beetroot__body" aria-hidden="true">${drawBeetroot()}</span>
        <span class="beetroot__face" aria-hidden="true">${randomFace()}</span>
      `;

      army.appendChild(beet);
    }
  }

  /* ── Render sentence with blanks ── */
  function renderSentence() {
    if (!sentenceEl) return;
    const parts = BEETROOT_CHALLENGE.sentence.split('____');
    let html = '';
    parts.forEach((part, i) => {
      html += part.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      if (i < parts.length - 1) {
        html += `<span class="beet-blank" aria-label="blank ${i+1}">________</span>`;
      }
    });
    sentenceEl.innerHTML = html;
  }

  /* ── Reset to idle state ── */
  function resetChallenge() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft      = TIMER_SECONDS;
    gameState     = 'idle';
    currentBlank  = 0;

    /* Rebuild army */
    buildArmy();

    /* Restore challenge card */
    challengeCard?.classList.remove('hidden');
    successPanel?.classList.add('hidden');
    failurePanel?.classList.add('hidden');
    crackOverlay?.classList.remove('visible');

    /* Reset input */
    if (inputEl) {
      inputEl.value = '';
      inputEl.disabled = false;
      inputEl.classList.remove('success-glow', 'shake');
    }

    /* Reset timer display */
    updateTimerDisplay(TIMER_SECONDS);

    /* Reset hint */
    if (hintEl) {
      hintEl.textContent = 'Press GO to start the countdown!';
      hintEl.classList.remove('error');
    }

    /* Render sentence */
    renderSentence();
  }

  /* ── Start countdown ── */
  function startTimer() {
    if (gameState === 'running') return;
    gameState = 'running';

    if (hintEl) hintEl.textContent = 'Type the missing words!';

    /* Pulse the beetroot army faster */
    document.querySelectorAll('.beetroot').forEach(b => {
      b.style.animationDuration = '0.9s';
    });

    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay(timeLeft);

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        triggerFailure();
      }
    }, 1000);
  }

  /* ── Update arc & number ── */
  function updateTimerDisplay(seconds) {
    if (!timerArc || !timerNum) return;

    const fraction = Math.max(0, seconds / TIMER_SECONDS);
    const offset   = ARC_CIRCUMFERENCE * (1 - fraction);
    timerArc.style.strokeDashoffset = offset;

    timerNum.textContent = Math.max(0, seconds);

    /* Urgent styling at ≤ 4s */
    const urgent = seconds <= 4 && seconds > 0;
    timerArc.classList.toggle('urgent', urgent);
    timerNum.classList.toggle('urgent', urgent);

    /* Tick animation */
    timerNum.classList.remove('tick');
    void timerNum.offsetWidth; // reflow
    timerNum.classList.add('tick');
  }

  /* ── Check answer ── */
  function checkAnswer() {
    if (gameState !== 'running') {
      /* First submit starts the timer */
      startTimer();
      return;
    }

    const raw      = (inputEl?.value || '').trim().toLowerCase();
    if (!raw) {
      shakeInput();
      return;
    }

    /* Multi-blank: check current blank */
    const validAnswers = BEETROOT_CHALLENGE.answers[currentBlank] || [];
    const isCorrect    = validAnswers.some(a => a.toLowerCase() === raw);

    if (isCorrect) {
      /* Highlight matched blank in sentence */
      const blanks = sentenceEl?.querySelectorAll('.beet-blank');
      if (blanks && blanks[currentBlank]) {
        blanks[currentBlank].textContent = raw;
        blanks[currentBlank].style.color = '#2a9a5a';
        blanks[currentBlank].style.borderBottomColor = '#2a9a5a';
        blanks[currentBlank].style.animation = 'none';
      }

      /* Input success glow */
      if (inputEl) {
        inputEl.classList.add('success-glow');
        inputEl.value = '';
        setTimeout(() => inputEl.classList.remove('success-glow'), 800);
      }

      currentBlank++;

      /* All blanks filled? */
      if (currentBlank >= BEETROOT_CHALLENGE.answers.length) {
        clearInterval(timerInterval);
        triggerSuccess();
      } else {
        if (hintEl) hintEl.textContent = `✅ Now type the next missing word!`;
      }
    } else {
      shakeInput();
      if (hintEl) {
        hintEl.textContent = 'Not quite… try again! 💕';
        hintEl.classList.add('error');
        setTimeout(() => {
          hintEl.classList.remove('error');
          hintEl.textContent = 'Type the missing words!';
        }, 1500);
      }
    }
  }

  /* ── Shake input on wrong answer ── */
  function shakeInput() {
    if (!inputEl) return;
    inputEl.classList.remove('shake');
    void inputEl.offsetWidth;
    inputEl.classList.add('shake');
    setTimeout(() => inputEl.classList.remove('shake'), 400);
  }

  /* ── SUCCESS ── */
  function triggerSuccess() {
    gameState = 'success';
    if (inputEl) inputEl.disabled = true;

    /* Step 1: Explode each beetroot then replace with sushi */
    const beets = Array.from(army.querySelectorAll('.beetroot'));
    beets.forEach((beet, i) => {
      setTimeout(() => {
        beet.classList.add('exploding');
        setTimeout(() => {
          const sushi = SUSHI_EMOJIS[Math.floor(Math.random() * SUSHI_EMOJIS.length)];
          beet.innerHTML = `<span style="font-size:1.9rem;line-height:1;">${sushi}</span>`;
          beet.classList.remove('exploding');
          beet.style.animation = 'none';
          beet.style.transform = 'scale(1)';
          beet.style.opacity   = '1';
          /* Small bounce */
          beet.style.transition = 'transform 0.35s var(--ease-spring)';
          beet.style.transform = 'scale(1.3)';
          setTimeout(() => { beet.style.transform = 'scale(1)'; }, 350);
        }, 500);
      }, i * 80);
    });

    /* Step 2: Show success panel */
    const totalDelay = beets.length * 80 + 650;
    setTimeout(() => {
      challengeCard?.classList.add('hidden');
      successPanel?.classList.remove('hidden');

      /* Populate sushi parade */
      if (sushiParade) {
        sushiParade.innerHTML = '';
        const count = Math.min(beets.length, 10);
        for (let i = 0; i < count; i++) {
          const s = document.createElement('span');
          s.className = 'sushi-piece';
          s.textContent = SUSHI_EMOJIS[Math.floor(Math.random() * SUSHI_EMOJIS.length)];
          s.style.cssText = `--sp-delay: ${i * 0.07}s; --sp-dur: ${0.45 + Math.random() * 0.2}s;`;
          sushiParade.appendChild(s);
        }
      }

      /* Launch confetti */
      launchSuccessConfetti();
      launchVictoryHearts();
    }, totalDelay);
  }

  /* ── FAILURE ── */
  function triggerFailure() {
    gameState = 'failure';
    if (inputEl) inputEl.disabled = true;

    /* Trigger beetroot invasion */
    const beets = Array.from(army.querySelectorAll('.beetroot'));
    beets.forEach((beet, i) => {
      setTimeout(() => {
        beet.classList.add('invading');
      }, i * 60);
    });

    /* Show crack overlay with slight delay */
    setTimeout(() => {
      crackOverlay?.classList.add('visible');
    }, 200);

    /* Show failure card */
    setTimeout(() => {
      challengeCard?.classList.add('hidden');
      failurePanel?.classList.remove('hidden');
    }, beets.length * 60 + 700);
  }

  /* ── Launch confetti (into beet-confetti-wrap) ── */
  function launchSuccessConfetti() {
    const wrap = document.getElementById('beet-confetti-wrap');
    if (!wrap) return;
    wrap.innerHTML = '';

    const pieces = ['🌸', '💖', '✨', '🍣', '🌷', '💕', '🎀', '🌟'];
    for (let i = 0; i < 30; i++) {
      const p    = document.createElement('span');
      p.className = 'confetti-piece';
      p.textContent = pieces[Math.floor(Math.random() * pieces.length)];

      const left     = Math.random() * 100;
      const dur      = 1.5 + Math.random() * 2.5;
      const delay    = Math.random() * 1.2;
      const size     = 0.7 + Math.random() * 0.8;

      p.style.cssText = `
        left: ${left}%;
        font-size: ${size}rem;
        animation-duration: ${dur}s;
        animation-delay: ${delay}s;
      `;
      wrap.appendChild(p);
    }
  }

  /* ── Launch floating hearts via ambient layer ── */
  function launchVictoryHearts() {
    const container = document.getElementById('petal-container');
    if (!container) return;

    const items = ['💖', '💕', '🌸', '✨', '🌷', '💗', '🍣'];
    for (let i = 0; i < 20; i++) {
      const el   = document.createElement('span');
      el.className = 'petal victory-heart';
      el.textContent = items[Math.floor(Math.random() * items.length)];

      const size = 0.8 + Math.random() * 1.1;
      const left = 5 + Math.random() * 90;
      const dur  = 3.5 + Math.random() * 4;

      el.style.cssText = `
        left: ${left}%;
        font-size: ${size}rem;
        animation-duration: ${dur}s;
        animation-delay: ${(Math.random() * 1.2).toFixed(2)}s;
      `;

      container.appendChild(el);
      setTimeout(() => el.remove(), (dur + 1.5) * 1000);
    }
  }

  /* ── Events ── */
  submitBtn?.addEventListener('click', () => {
    if (gameState === 'idle') {
      startTimer();
      inputEl?.focus();
    } else {
      checkAnswer();
    }
  });

  inputEl?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (gameState === 'idle') {
        startTimer();
      } else {
        checkAnswer();
      }
    }
  });

  retryBtn?.addEventListener('click', () => {
    resetChallenge();
  });

  /* ── Init ── */
  buildArmy();
  renderSentence();
  updateTimerDisplay(TIMER_SECONDS);
}

function drawBeetroot() {
  /* Returns a small SVG string representing a cute beetroot */
  return `<svg width="40" height="50" viewBox="0 0 42 52" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="14" cy="10" rx="7" ry="12" fill="#5a9a50" transform="rotate(-25 14 10)"/>
    <ellipse cx="21" cy="7"  rx="5" ry="11" fill="#6db860"/>
    <ellipse cx="28" cy="10" rx="7" ry="12" fill="#5a9a50" transform="rotate(25 28 10)"/>
    <ellipse cx="21" cy="33" rx="16" ry="18" fill="#8b1a5a"/>
    <ellipse cx="21" cy="31" rx="12" ry="14" fill="#a8245c"/>
    <ellipse cx="15" cy="24" rx="4" ry="5" fill="rgba(255,255,255,0.18)"/>
    <path d="M21,50 Q19,55 21,58" stroke="#6a0a42" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function randomFace() {
  const FACES = ['😤', '😠', '😡', '👾', '🤬', '😤', '😈', '💢'];
  return FACES[Math.floor(Math.random() * FACES.length)];
}

/* ================================================================
   12. BALLOON PROTECTION GAME — Section 8
   ================================================================ */
function initGame() {
  const canvas      = document.getElementById('game-canvas');
  const startBtn    = document.getElementById('game-start-btn');
  const replayBtn   = document.getElementById('game-replay-btn');
  const retryBtn    = document.getElementById('game-retry-btn');
  const overlayStart = document.getElementById('game-overlay-start');
  const overlayWin   = document.getElementById('game-overlay-win');
  const overlayLose  = document.getElementById('game-overlay-lose');
  const timerEl     = document.getElementById('game-timer');
  const livesEl     = document.getElementById('game-lives');
  const scoreEl     = document.getElementById('game-score');
  const winScoreEl  = document.getElementById('win-score');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  /* ---- Game state ---- */
  let state = 'idle'; // idle | running | won | lost
  let animId;
  let lastTime = 0;

  /* Logical game width/height — canvas is 340×420 */
  const GW = 340;
  const GH = 420;

  const game = {
    time:       CONFIG.gameDurationSeconds,
    score:      0,
    lives:      3,
    obstacles:  [],
    particles:  [],

    /* Shield (player rectangle) */
    shield: {
      w: 80, h: 16,
      x: GW / 2 - 40,
      y: GH - 190,
      targetX: GW / 2 - 40,
      speed: 0,
    },

    /* Balloon (girlfriend) */
    balloon: {
      x: GW / 2,
      y: GH - 120,
      radius: 22,
      bobOffset: 0,
      bobDir: 1,
      bobSpeed: 0.04,
    },

    /* Spawn config */
    spawnInterval: 900,   // ms between obstacle spawns
    spawnTimer: 0,
    elapsed: 0,           // ms since game started
    totalMs: CONFIG.gameDurationSeconds * 1000,
  };

  /* ---- Input ---- */
  let pointerX = GW / 2;

  function getCanvasX(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = GW / rect.width;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    return (clientX - rect.left) * scaleX;
  }

  canvas.addEventListener('mousemove',  e => { pointerX = getCanvasX(e); });
  canvas.addEventListener('touchmove',  e => { e.preventDefault(); pointerX = getCanvasX(e); }, { passive: false });
  canvas.addEventListener('touchstart', e => { e.preventDefault(); pointerX = getCanvasX(e); }, { passive: false });

  /* ---- Button handlers ---- */
  startBtn?.addEventListener('click',  () => startGame());
  replayBtn?.addEventListener('click', () => startGame());
  retryBtn?.addEventListener('click',  () => startGame());

  /* ---- Start / Reset ---- */
  function startGame() {
    /* Reset state */
    game.time       = CONFIG.gameDurationSeconds;
    game.score      = 0;
    game.lives      = 3;
    game.obstacles  = [];
    game.particles  = [];
    game.spawnTimer = 0;
    game.elapsed    = 0;
    game.shield.x   = GW / 2 - game.shield.w / 2;
    game.shield.targetX = game.shield.x;
    game.spawnInterval  = 900;
    pointerX = GW / 2;
    lastTime = 0;

    /* Hide overlays */
    overlayStart?.classList.add('hidden');
    overlayWin?.classList.add('hidden');
    overlayLose?.classList.add('hidden');

    updateHUD();
    state = 'running';

    if (animId) cancelAnimationFrame(animId);
    animId = requestAnimationFrame(loop);
  }

  /* ---- Main loop ---- */
  function loop(ts) {
    if (state !== 'running') return;

    const dt = lastTime ? Math.min(ts - lastTime, 50) : 16; // cap delta
    lastTime = ts;

    update(dt);
    render();

    animId = requestAnimationFrame(loop);
  }

  /* ---- Update ---- */
  function update(dt) {
    game.elapsed += dt;

    /* Countdown timer */
    const remaining = Math.max(0, game.totalMs - game.elapsed);
    game.time = Math.ceil(remaining / 1000);
    updateHUD();

    /* Win condition */
    if (remaining <= 0) {
      endGame('win');
      return;
    }

    /* Move shield toward pointer */
    const targetX = pointerX - game.shield.w / 2;
    game.shield.x += (targetX - game.shield.x) * 0.18;
    game.shield.x  = Math.max(0, Math.min(GW - game.shield.w, game.shield.x));

    /* Balloon bob */
    game.balloon.bobOffset += game.balloon.bobSpeed * game.balloon.bobDir;
    if (Math.abs(game.balloon.bobOffset) > 6) game.balloon.bobDir *= -1;

    /* Spawn obstacles */
    game.spawnTimer += dt;
    const interval = Math.max(380, game.spawnInterval - (game.elapsed / 1000) * 30);
    if (game.spawnTimer >= interval) {
      game.spawnTimer = 0;
      spawnObstacle();
    }

    /* Move obstacles */
    const speed = 2.5 + (game.elapsed / game.totalMs) * 2.5;

    for (let i = game.obstacles.length - 1; i >= 0; i--) {
      const obs = game.obstacles[i];
      obs.y += speed * (dt / 16);

      /* Hit shield? — deflect & score */
      if (
        obs.y + obs.r > game.shield.y &&
        obs.y - obs.r < game.shield.y + game.shield.h &&
        obs.x > game.shield.x - obs.r &&
        obs.x < game.shield.x + game.shield.w + obs.r
      ) {
        game.score += 10;
        spawnParticles(obs.x, obs.y, obs.color);
        game.obstacles.splice(i, 1);
        continue;
      }

      /* Hit balloon? — lose a life */
      const dx = obs.x - game.balloon.x;
      const dy = (obs.y + game.balloon.bobOffset) - game.balloon.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < obs.r + game.balloon.radius) {
        game.lives = Math.max(0, game.lives - 1);
        spawnParticles(obs.x, obs.y, '#ff5555');
        game.obstacles.splice(i, 1);
        updateHUD();

        if (game.lives <= 0) {
          endGame('lose');
          return;
        }
        continue;
      }

      /* Off screen — remove */
      if (obs.y > GH + 20) {
        game.obstacles.splice(i, 1);
      }
    }

    /* Particles */
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.x  += p.vx * (dt / 16);
      p.y  += p.vy * (dt / 16);
      p.vy += 0.15;
      p.life -= dt;
      if (p.life <= 0) game.particles.splice(i, 1);
    }
  }

  function spawnObstacle() {
    const emojis = ['🌧️', '🌩️', '⛈️', '💨', '🌪️', '☁️', '🥦', '🥕'];
    const colors = ['#a0c0ff', '#ffcc44', '#ff8844', '#88ccff', '#aa88ff', '#cccccc', '#88cc88', '#ff8866'];
    const idx = Math.floor(Math.random() * emojis.length);

    game.obstacles.push({
      x:     30 + Math.random() * (GW - 60),
      y:     -20,
      r:     14 + Math.random() * 8,
      emoji: emojis[idx],
      color: colors[idx],
    });
  }

  function spawnParticles(x, y, color) {
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3;
      game.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        color,
        life: 400 + Math.random() * 300,
        maxLife: 700,
        size: 3 + Math.random() * 4,
      });
    }
  }

  /* ---- Render ---- */
  function render() {
    ctx.clearRect(0, 0, GW, GH);

    /* Background sky gradient */
    const sky = ctx.createLinearGradient(0, 0, 0, GH);
    sky.addColorStop(0, '#c8e8ff');
    sky.addColorStop(1, '#e8f5ff');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, GW, GH);

    /* Soft cloud hints */
    drawBackgroundClouds();

    /* Ground strip */
    ctx.fillStyle = 'rgba(160,210,240,0.25)';
    ctx.fillRect(0, GH - 20, GW, 20);

    /* Particles */
    for (const p of game.particles) {
      const alpha = p.life / p.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    /* Obstacles */
    ctx.font = '24px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const obs of game.obstacles) {
      ctx.fillText(obs.emoji, obs.x, obs.y);
    }

    /* Balloon (girlfriend) */
    drawBalloon(game.balloon.x, game.balloon.y + game.balloon.bobOffset);

    /* Shield (me) */
    drawShield(game.shield.x, game.shield.y, game.shield.w, game.shield.h);

    /* Timer flash when ≤ 5s */
    if (game.time <= 5 && game.time > 0) {
      ctx.globalAlpha = 0.15 + 0.1 * Math.sin(Date.now() / 200);
      ctx.fillStyle   = '#ff9ec4';
      ctx.fillRect(0, 0, GW, GH);
      ctx.globalAlpha = 1;
    }
  }

  function drawBalloon(cx, cy) {
    /* String */
    ctx.strokeStyle = '#cc88bb';
    ctx.lineWidth   = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 24);
    ctx.quadraticCurveTo(cx + 5, cy + 45, cx, cy + 60);
    ctx.stroke();

    /* Balloon body */
    const grad = ctx.createRadialGradient(cx - 6, cy - 8, 3, cx, cy, 22);
    grad.addColorStop(0, '#ffccee');
    grad.addColorStop(0.5, '#ff85c0');
    grad.addColorStop(1, '#cc5090');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 20, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    /* Shine */
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.beginPath();
    ctx.ellipse(cx - 6, cy - 7, 6, 8, -0.5, 0, Math.PI * 2);
    ctx.fill();

    /* Knot */
    ctx.fillStyle = '#cc5090';
    ctx.beginPath();
    ctx.arc(cx, cy + 24, 4, 0, Math.PI * 2);
    ctx.fill();

    /* Heart label */
    ctx.font = '11px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('💖', cx, cy);
  }

  function drawShield(x, y, w, h) {
    /* Glow */
    ctx.shadowColor = '#ff9ec4';
    ctx.shadowBlur  = 12;

    /* Shield body */
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, '#ff85c0');
    grad.addColorStop(1, '#ff5c9e');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();

    /* Highlight */
    ctx.shadowBlur  = 0;
    ctx.fillStyle   = 'rgba(255,255,255,0.3)';
    ctx.fillRect(x + 4, y + 3, w - 8, 4);

    /* Label */
    ctx.shadowBlur  = 0;
    ctx.font        = '9px Nunito, sans-serif';
    ctx.fillStyle   = 'rgba(255,255,255,0.9)';
    ctx.textAlign   = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🛡️ ME', x + w / 2, y + h / 2);

    ctx.shadowBlur = 0;
  }

  function drawBackgroundClouds() {
    const t = Date.now() / 1000;
    ctx.fillStyle = 'rgba(255,255,255,0.45)';

    [[60,  60,  55, 25],
     [220, 40,  70, 30],
     [100, 100, 45, 20]].forEach(([x, y, w, h]) => {
      const ox = (t * 8) % (GW + w) - w;
      ctx.beginPath();
      ctx.ellipse(x + ox, y, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /* ---- End game ---- */
  function endGame(result) {
    state = result;
    if (animId) cancelAnimationFrame(animId);

    if (result === 'win') {
      overlayWin?.classList.remove('hidden');
      if (winScoreEl) winScoreEl.textContent = game.score;
      /* Trigger heart burst */
      launchHeartBurst();
    } else {
      overlayLose?.classList.remove('hidden');
    }

    updateHUD();
  }

  /* ---- HUD update ---- */
  function updateHUD() {
    if (timerEl) timerEl.textContent = game.time;
    if (scoreEl) scoreEl.textContent = game.score;
    if (livesEl) {
      const hearts = '💖'.repeat(game.lives) + '🤍'.repeat(Math.max(0, 3 - game.lives));
      livesEl.textContent = hearts;
    }
  }

  /* Heart burst on win */
  function launchHeartBurst() {
    const container = document.getElementById('petal-container');
    if (!container) return;

    const hearts = ['💖', '💕', '💗', '💓', '💞', '🌸'];

    for (let i = 0; i < 15; i++) {
      const el = document.createElement('span');
      el.className = 'petal';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];

      const size     = 0.8 + Math.random() * 1.2;
      const left     = 10 + Math.random() * 80;
      const duration = 3 + Math.random() * 4;

      el.style.cssText = `
        left: ${left}%;
        font-size: ${size}rem;
        animation-duration: ${duration}s;
        animation-delay: 0s;
        top: 40%;
      `;

      container.appendChild(el);
      setTimeout(() => el.remove(), (duration + 0.5) * 1000);
    }
  }
}

/* ================================================================
   13. ENVELOPE / LETTER — Section 9
   ================================================================ */
function initEnvelope() {
  const envelope   = document.getElementById('envelope');
  const closing    = document.getElementById('letter-closing');

  if (!envelope) return;

  let opened = false;

  function openEnvelope() {
    if (opened) return;
    opened = true;

    envelope.classList.add('opened');
    envelope.setAttribute('aria-expanded', 'true');

    /* Show closing message after letter slides up */
    setTimeout(() => {
      closing?.classList.remove('hidden');
    }, 1600);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });
}

/* ================================================================
   14. UTILITY HELPERS
   ================================================================ */

/** Clamp a value between min and max */
function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/** Linear interpolation */
function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Random float between lo and hi */
function randBetween(lo, hi) {
  return lo + Math.random() * (hi - lo);
}

/* ================================================================
   15. PARALLAX SCROLL EFFECTS
   ================================================================ */
(function initParallax() {
  const parallaxEls = [
    { sel: '.sun-wrapper',        factor: 0.25 },
    { sel: '.sunset-sun-wrapper', factor: 0.15 },
    { sel: '.moon-wrapper',       factor: 0.2  },
  ];

  const pairs = parallaxEls.map(({ sel, factor }) => ({
    el: document.querySelector(sel),
    factor,
    baseTop: null,
  }));

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    pairs.forEach(({ el, factor }) => {
      if (!el) return;
      const rect    = el.closest('section')?.getBoundingClientRect();
      if (!rect) return;
      const offset  = rect.top * factor;
      el.style.transform = `translateX(-50%) translateY(${offset}px)`;
    });
  }, { passive: true });
})();

/* ================================================================
   16. SMOOTH HOVER SPARKLES (cursor trail on desktop)
   ================================================================ */
(function initCursorTrail() {
  /* Only on non-touch devices */
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const EMOJIS = ['✨', '🌸', '💕', '⭐', '🌟'];
  let lastSpawn = 0;
  const INTERVAL = 80; // ms between spawns

  document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - lastSpawn < INTERVAL) return;
    lastSpawn = now;

    const el = document.createElement('span');
    el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    el.style.cssText = `
      position: fixed;
      left: ${e.clientX - 8}px;
      top: ${e.clientY - 8}px;
      font-size: ${0.7 + Math.random() * 0.6}rem;
      pointer-events: none;
      z-index: 9999;
      animation: cursorTrailFade 0.8s ease forwards;
      user-select: none;
    `;

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 850);
  });

  /* Inject keyframe */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes cursorTrailFade {
      0%   { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translateY(-20px) scale(0.5); }
    }
  `;
  document.head.appendChild(style);
})();

/* ================================================================
   17. MOBILE TOUCH RIPPLE on buttons
   ================================================================ */
(function initTouchRipple() {
  document.querySelectorAll('.btn-begin, .btn-game-start').forEach(btn => {
    btn.addEventListener('pointerdown', e => {
      const rect   = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size   = Math.max(rect.width, rect.height) * 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.35);
        transform: scale(0);
        left: ${e.clientX - rect.left - size / 2}px;
        top:  ${e.clientY - rect.top  - size / 2}px;
        animation: rippleExpand 0.55s ease forwards;
        pointer-events: none;
      `;

      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleExpand {
      to { transform: scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ================================================================
   18. SECTION ENTRANCE SOUND HINTS (visual only — no audio needed)
       Subtle border flash when a new section comes into view
   ================================================================ */
(function initSectionFlash() {
  const sections = document.querySelectorAll('#main-journey .section');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'box-shadow 0.5s ease';
        entry.target.style.boxShadow  = 'inset 0 0 60px rgba(255,158,196,0.08)';
        setTimeout(() => {
          entry.target.style.boxShadow = '';
        }, 600);
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => obs.observe(s));
})();

/* ================================================================
   19. KEYBOARD NAVIGATION — arrow keys scroll sections
   ================================================================ */
(function initKeyboardNav() {
  const sectionIds = [
    'section-distance', 'section-sunshine', 'section-sunset',
    'section-moonlight', 'section-tulip',   'section-beetroot',
    'section-game',      'section-letter'
  ];

  let current = 0;

  document.addEventListener('keydown', e => {
    const journey = document.getElementById('main-journey');
    if (!journey || journey.classList.contains('hidden')) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      current = Math.min(current + 1, sectionIds.length - 1);
      document.getElementById(sectionIds[current])?.scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      current = Math.max(current - 1, 0);
      document.getElementById(sectionIds[current])?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /* Update current index on scroll */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = sectionIds.indexOf(entry.target.id);
        if (idx !== -1) current = idx;
      }
    });
  }, { threshold: 0.5 });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();

/* ================================================================
   EOF — script.js
   🌸 Remember to:
      1. Set CONFIG.distanceKm to the real distance
      2. Fill in CONFIG.petalReasons with your own reasons
      3. Place your audio file at music/background.mp3
      4. Replace all [PLACEHOLDER] text in index.html
   ================================================================ */