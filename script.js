// Small, dependency-free interactions for the invitation.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const envelopeStage = $('#envelopeStage');
const envelope = $('#envelope');
const openButton = $('#openInvite');
let invitationOpened = false;

function openInvitation() {
  if (invitationOpened) return;
  invitationOpened = true;
  envelopeStage.classList.add('opening');
  sparkBurst(envelopeStage, 18);
  openButton.disabled = true;
  openButton.textContent = 'A LITTLE MAGIC, UNFOLDING…';
  window.setTimeout(() => {
    $('#invitation').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    openButton.disabled = false;
    openButton.innerHTML = 'OPEN YOUR INVITATION <span>♡</span>';
  }, reduceMotion ? 50 : 1500);
}
openButton.addEventListener('click', openInvitation);
envelope.addEventListener('click', openInvitation);
envelope.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openInvitation(); }
});

$$('[data-scroll]').forEach(button => button.addEventListener('click', () => {
  const target = $(button.dataset.scroll);
  if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}));

// Reveal content only as it enters the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('chapter')) sparkBurst(entry.target, 5);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
$$('.reveal').forEach(el => revealObserver.observe(el));

// Use exactly the two local photo files. Click any photo frame to enlarge it.
const photoData = {
  photo1: { src: 'assets/images/photo1.jpeg', caption: 'Where our memories began...' },
  photo2: { src: 'assets/images/photo2.jpeg', caption: "And look how far we've come." }
};
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxCaption = $('#lightboxCaption');
function showPhoto(key) {
  const photo = photoData[key];
  if (!photo) return;
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.caption;
  lightboxCaption.textContent = photo.caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#lightboxClose').focus();
}
function closePhoto() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImage.src = '';
}
$$('[data-photo]').forEach(button => button.addEventListener('click', () => showPhoto(button.dataset.photo)));
$('#lightboxClose').addEventListener('click', closePhoto);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closePhoto(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePhoto(); });

// Optional music: deliberately no autoplay. Add your own MP3 at the documented path.
const audio = $('#backgroundMusic');
const musicToggle = $('#musicToggle');
musicToggle.addEventListener('click', async () => {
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

// Light, occasional petals; fewer on narrow screens and none for reduced motion.
if (!reduceMotion) {
  const field = $('#petalField');
  const count = window.matchMedia('(max-width: 700px)').matches ? 7 : 13;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--drift', `${Math.random() * 150 - 75}px`);
    petal.style.animationDuration = `${18 + Math.random() * 18}s`;
    petal.style.animationDelay = `${-Math.random() * 28}s`;
    petal.style.opacity = `${.2 + Math.random() * .35}`;
    field.appendChild(petal);
  }
}

// Small sparkle burst on intentional interactions, not a constant particle loop.
function sparkBurst(origin, count = 8) {
  if (reduceMotion) return;
  const rect = origin.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.textContent = i % 2 ? '✧' : '·';
    spark.style.left = `${rect.left + rect.width / 2}px`;
    spark.style.top = `${rect.top + rect.height / 2}px`;
    spark.style.setProperty('--dx', `${Math.random() * 150 - 75}px`);
    spark.style.setProperty('--dy', `${Math.random() * 130 - 65}px`);
    spark.style.fontSize = `${10 + Math.random() * 12}px`;
    document.body.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove(), { once: true });
  }
}
$$('.primary-button, .text-button, .photo-card, .pair-photo').forEach(el => {
  el.addEventListener('click', () => {
    if (el.matches('[data-photo]')) return;
    sparkBurst(el, 6);
  });
});

// Optional desktop-only pointer glimmer; intentionally omitted on touch screens.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
  let last = 0;
  document.addEventListener('pointermove', e => {
    const now = performance.now();
    if (now - last < 85) return;
    last = now;
    const dot = document.createElement('span');
    dot.className = 'spark';
    dot.textContent = '✧';
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    dot.style.setProperty('--dx', `${Math.random() * 22 - 11}px`);
    dot.style.setProperty('--dy', `${-10 - Math.random() * 18}px`);
    dot.style.fontSize = '10px';
    document.body.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove(), { once: true });
  }, { passive: true });
}
