/**
 * PlayerVerdict — main.js
 * 5 core JavaScript functions:
 *   1. Hamburger menu toggle
 *   2. Animated counters (Hero section)
 *   3. IntersectionObserver — scroll animations + score bar animation
 *   4. Genre filter tabs (Overlooked section)
 *   5. Smooth scroll on CTA button
 *
 * Vanilla JS only — no libraries.
 */

// ============================================================
// FUNCTION 1: HAMBURGER MENU TOGGLE
// Listens for a click on the hamburger button.
// Toggles the CSS class "open" on both the button and the nav
// menu, which triggers the CSS transition that shows/hides
// the mobile menu.
// ============================================================
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  // Toggle .open on both elements — CSS handles the visual
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close the menu when a nav link is clicked (better UX on mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});


// ============================================================
// FUNCTION 2: ANIMATED COUNTER (Hero section)
// Reads "data-target" from each stat element and counts
// from 0 up to that number using setInterval at ~60fps (16ms).
// Stops automatically when it reaches the target.
// ============================================================
function animateCounter(el, target, duration) {
  let current = 0;
  const step = target / (duration / 16); // how much to add each frame

  const interval = setInterval(() => {
    current += step;

    if (current >= target) {
      current = target;          // snap to exact target
      clearInterval(interval);   // stop the interval
    }

    // Display the number formatted with a "+" suffix
    el.textContent = Math.floor(current).toLocaleString() + '+';
  }, 16); // ~60fps
}

// Trigger counters once the hero section enters the viewport
const heroSection = document.getElementById('hero');
const counterEls  = [
  document.getElementById('counter1'),
  document.getElementById('counter2'),
  document.getElementById('counter3'),
];

let countersStarted = false; // prevent re-triggering

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counterEls.forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target, 1800); // 1800ms animation
      });
    }
  });
}, { threshold: 0.3 }); // trigger when 30% of hero is visible

heroObserver.observe(heroSection);


// ============================================================
// FUNCTION 3: INTERSECTIONOBSERVER — SCROLL ANIMATIONS
// Observes every element with class "fade-in".
// When the element enters the viewport (15% threshold),
// adds the class "visible" which triggers the CSS transition
// (opacity 0→1, translateY 28px→0).
//
// Also triggers the score bar fill animation for gap cards.
// ============================================================
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // If this is a gap card section, animate the score bars
      if (entry.target.classList.contains('fade-in')) {
        const bars = entry.target.querySelectorAll('.bar-fill');
        bars.forEach(bar => {
          // Small delay so the card fade finishes first
          setTimeout(() => bar.classList.add('animated'), 300);
        });
      }

      // Unobserve once visible — no need to keep watching
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 }); // trigger when 15% of element is visible

// Observe every element with class "fade-in"
document.querySelectorAll('.fade-in').forEach(el => {
  fadeObserver.observe(el);
});


// ============================================================
// FUNCTION 4: GENRE FILTER TABS (Overlooked section)
// Each button has a "data-genre" attribute.
// On click, we compare each game card's "data-genre" with the
// selected filter and show/hide accordingly using display style.
// Also updates the "active" class on the buttons.
// ============================================================
const tabButtons = document.querySelectorAll('.tab-btn');
const gameCards  = document.querySelectorAll('.game-card');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedGenre = btn.dataset.genre; // e.g. "action", "indie", "all"

    // Update active button style
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show/hide cards based on genre match
    gameCards.forEach(card => {
      const cardGenre = card.dataset.genre;

      if (selectedGenre === 'all' || cardGenre === selectedGenre) {
        // Show card — use flex because .game-card uses flex internally
        card.style.display = 'flex';
        // Small animation reset so it feels fresh
        card.style.animation = 'none';
        card.offsetHeight; // force reflow
        card.style.animation = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


// ============================================================
// FUNCTION 5: SMOOTH SCROLL — CTA BUTTON
// When the "See The Gap" button is clicked, it scrolls the
// user smoothly to the #gap section using scrollIntoView
// with behavior: 'smooth'.
// ============================================================
const ctaBtn = document.getElementById('ctaBtn');

ctaBtn.addEventListener('click', (e) => {
  e.preventDefault(); // prevent default anchor jump
  const targetSection = document.getElementById('overlooked');
  targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


// ============================================================
// BONUS: NAVBAR SCROLL EFFECT
// Adds a "scrolled" class when the user scrolls past 50px.
// CSS uses this to apply a slightly stronger background blur
// and a box-shadow for depth, matching Steam's sticky nav feel.
// ============================================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true }); // passive: true = better scroll performance
