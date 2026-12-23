// Three Years of Friendship — lightweight, accessible interactions.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduceMotion = reduceMotionQuery.matches;

const envelopeStage = $('#envelopeStage');
const envelope = $('#envelope');
const openButton = $('#openInvite');
let invitationOpened = false;
let openTimer = 0;

function scrollToElement(element) {
  if (!element) return;
  element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

function openInvitation() {
  if (invitationOpened) return;
  invitationOpened = true;
  envelopeStage?.classList.add('opening');
  sparkBurst(envelopeStage, 14);
  openButton.disabled = true;
  openButton.textContent = 'A LITTLE MAGIC, UNFOLDING…';
  openTimer = window.setTimeout(() => {
    scrollToElement($('#invitation'));
    openButton.disabled = false;
    openButton.innerHTML = 'OPEN YOUR INVITATION <span>♡</span>';
  }, reduceMotion ? 40 : 1250);
}

openButton?.addEventListener('click', openInvitation);
envelope?.addEventListener('click', openInvitation);
envelope?.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openInvitation();
  }
});

$$('[data-scroll]').forEach(button => {
  button.addEventListener('click', () => scrollToElement($(button.dataset.scroll)));
});

// Scroll reveals: observe once, then release each element from observation.
const revealElements = $$('.reveal');
let revealObserver;
if ('IntersectionObserver' in window && !reduceMotion) {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('chapter')) sparkBurst(entry.target, 4);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}

// Use exactly the two original local photo files throughout the experience.
const photoData = {
  photo1: { src: 'assets/images/photo1.jpeg', caption: 'Where our memories began...' },
  photo2: { src: 'assets/images/photo2.jpeg', caption: "And look how far we've come." }
};
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxCaption = $('#lightboxCaption');
const lightboxClose = $('#lightboxClose');
let lastFocusedElement = null;
let previousBodyOverflow = '';

function showPhoto(key, trigger) {
  const photo = photoData[key];
  if (!photo || !lightbox || !lightboxImage) return;
  lastFocusedElement = trigger || document.activeElement;
  previousBodyOverflow = document.body.style.overflow;
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.caption;
  lightboxCaption.textContent = photo.caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightboxClose?.focus({ preventScroll: true });
}

function closePhoto() {
  if (!lightbox?.classList.contains('open')) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = previousBodyOverflow;
  // Let the close transition finish before clearing the source.
  window.setTimeout(() => {
    if (!lightbox.classList.contains('open')) {
      lightboxImage.removeAttribute('src');
      lightboxImage.alt = '';
    }
  }, reduceMotion ? 0 : 380);
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus({ preventScroll: true });
}

$$('[data-photo]').forEach(button => {
  button.addEventListener('click', () => showPhoto(button.dataset.photo, button));
});
lightboxClose?.addEventListener('click', closePhoto);
lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener('keydown', event => {
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closePhoto();
  if (event.key === 'Tab') {
    event.preventDefault();
    lightboxClose?.focus();
  }
});

// Optional music: no autoplay; playback starts only after an explicit tap.
const audio = $('#backgroundMusic');
const musicToggle = $('#musicToggle');
musicToggle?.addEventListener('click', async () => {
  if (!audio) return;
  if (audio.paused) {
    try {
      await audio.play();
      musicToggle.classList.add('music-on');
      musicToggle.setAttribute('aria-label', 'Pause background music');
      musicToggle.title = 'Pause music';
    } catch {
      musicToggle.title = 'Add an MP3 to assets/audio/background-music.mp3';
    }
  } else {
    audio.pause();
    musicToggle.classList.remove('music-on');
    musicToggle.setAttribute('aria-label', 'Play background music');
    musicToggle.title = 'Play music';
  }
});
audio?.addEventListener('ended', () => {
  musicToggle?.classList.remove('music-on');
  musicToggle?.setAttribute('aria-label', 'Play background music');
});

// Low-count decorative petals; omitted entirely when reduced motion is enabled.
if (!reduceMotion) {
  const field = $('#petalField');
  const isNarrow = window.matchMedia('(max-width: 700px)').matches;
  const count = isNarrow ? 18 : 30;
  for (let index = 0; index < count; index++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.setAttribute('aria-hidden', 'true');
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--drift', `${Math.random() * 110 - 55}px`);
    petal.style.animationDuration = `${22 + Math.random() * 16}s`;
    petal.style.animationDelay = `${-Math.random() * 30}s`;
    petal.style.opacity = `${.16 + Math.random() * .22}`;
    field?.appendChild(petal);
  }

  // A second, lightweight layer of tiny blue-white light particles.
  // They are CSS animated (transform/opacity only) and clipped to the viewport.
  const dustCount = isNarrow ? 20 : 36;
  for (let index = 0; index < dustCount; index++) {
    const dust = document.createElement('span');
    dust.className = 'dust-particle';
    dust.setAttribute('aria-hidden', 'true');
    dust.style.left = `${Math.random() * 100}%`;
    dust.style.setProperty('--particle-size', `${2 + Math.random() * (isNarrow ? 3 : 4)}px`);
    dust.style.setProperty('--drift-x', `${Math.random() * 90 - 45}px`);
    dust.style.setProperty('--duration', `${17 + Math.random() * 19}s`);
    dust.style.setProperty('--delay', `${-Math.random() * 34}s`);
    dust.style.setProperty('--particle-opacity', `${.22 + Math.random() * .42}`);
    field?.appendChild(dust);
  }

  // Small, section-contained particle showers add depth beyond the page background.
  // Each scene gets a modest count; all motion is CSS transform/opacity only.
  const particleScenes = $$('.welcome, .invitation, .memories, .photo-moment, .closing');
  particleScenes.forEach((scene, sceneIndex) => {
    const layer = document.createElement('div');
    layer.className = 'scene-particles';
    layer.setAttribute('aria-hidden', 'true');
    const sceneCount = isNarrow ? 7 : 11;
    for (let i = 0; i < sceneCount; i++) {
      const particle = document.createElement('span');
      const kind = i % 5;
      particle.className = `scene-particle${kind === 1 || kind === 4 ? ' petal-shape' : ''}${kind === 2 ? ' twinkle-shape' : ''}`;
      if (kind === 2) particle.textContent = i % 2 ? '✧' : '·';
      particle.style.setProperty('--left', `${Math.random() * 96 + 2}%`);
      particle.style.setProperty('--size', `${kind === 2 ? 10 + Math.random() * 8 : 2 + Math.random() * 4}px`);
      particle.style.setProperty('--duration', `${13 + Math.random() * 18}s`);
      particle.style.setProperty('--delay', `${-Math.random() * 24}s`);
      particle.style.setProperty('--sway', `${Math.random() * 100 - 50}px`);
      particle.style.setProperty('--spin', `${Math.random() * 520 - 260}deg`);
      particle.style.setProperty('--alpha', `${.22 + Math.random() * .34}`);
      layer.appendChild(particle);
    }
    scene.prepend(layer);
  });
 }

// Brief interaction sparkles are capped and removed after their animation.
function sparkBurst(origin, count = 7) {
  if (reduceMotion || !origin) return;
  const rect = origin.getBoundingClientRect();
  const safeCount = Math.min(count, 14);
  for (let index = 0; index < safeCount; index++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.setAttribute('aria-hidden', 'true');
    spark.textContent = index % 2 ? '✧' : '·';
    spark.style.left = `${rect.left + rect.width / 2}px`;
    spark.style.top = `${rect.top + rect.height / 2}px`;
    spark.style.setProperty('--dx', `${Math.random() * 120 - 60}px`);
    spark.style.setProperty('--dy', `${Math.random() * 100 - 50}px`);
    spark.style.fontSize = `${9 + Math.random() * 9}px`;
    document.body.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove(), { once: true });
  }
}

$$('.primary-button, .text-button').forEach(element => {
  element.addEventListener('click', () => sparkBurst(element, 5));
});

// If the visitor changes their OS motion preference while the page is open,
// stop decorative motion and reveal any content that was waiting to animate.
const onMotionPreferenceChange = event => {
  reduceMotion = event.matches;
  if (!reduceMotion) return;
  revealObserver?.disconnect();
  revealElements.forEach(element => element.classList.add('visible'));
  $$('.petal, .dust-particle, .spark').forEach(element => element.remove());
};
if (typeof reduceMotionQuery.addEventListener === 'function') {
  reduceMotionQuery.addEventListener('change', onMotionPreferenceChange);
} else if (typeof reduceMotionQuery.addListener === 'function') {
  reduceMotionQuery.addListener(onMotionPreferenceChange);
}

// Avoid a stale pending scroll if the page is navigated away from mid-animation.
window.addEventListener('pagehide', () => window.clearTimeout(openTimer), { once: true });
