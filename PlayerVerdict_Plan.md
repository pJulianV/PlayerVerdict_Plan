# PlayerVerdict — Plan de Proyecto
> Proyecto final de clase: HTML + CSS + JavaScript

---

## Concepto
**Nombre:** PlayerVerdict  
**Tagline:** *"Reviews by players, for players. No sponsors. No agendas."*  
**Problema que resuelve:** La crítica especializada (IGN, Metacritic) califica juegos por ideología o favores corporativos, ignorando GOTYs reales como Crimson Desert mientras sobrevalora juegos como Mixtape o Concord.  
**Inspiración:** Filosofía de Gabe Newell / Valve — usuario primero, sin corporaciones, meritocracia del contenido.

---

## Los 3 Principios de Gabe (base filosófica de la página)

| Principio | Cómo se aplica en la página |
|---|---|
| **Usuario primero, no corporaciones** | Score dual: Player Score vs Critic Score lado a lado |
| **Honestidad brutal** | Sección "The Gap" que expone la diferencia entre prensa y jugadores reales |
| **Meritocracia del contenido** | Sección "Overlooked" — juegos ignorados por la prensa pero amados por jugadores |

---

## Características principales

- **Score dual** — Critic Score vs Player Score lado a lado para exponer la brecha
- **Sistema anti-bomba** — solo cuentan reseñas de jugadores verificados (inspirado en Steam)
- **Filtros por horas jugadas** — ver qué opinan quienes jugaron +10h vs 30 min
- **Sección "Overlooked"** — juegos con alto player score ignorados por la prensa
- **Sección "The Gap"** — casos concretos: Crimson Desert, Concord, Skull & Bones

---

## Estructura de la página (6 secciones)

### 01 — Navbar
- Logo "PlayerVerdict" + tagline
- Links: Home · The Gap · Overlooked · About
- Menú hamburguesa responsive
- **JS:** `addEventListener`, `classList.toggle`, `scrollY`

### 02 — Hero
- Título: *"The score that IGN won't show you"*
- Subtítulo explicando la brecha de reseñas
- Contador animado: *"1,240+ games underrated by critics"*
- Botón CTA con scroll suave
- **JS:** `IntersectionObserver`, `setInterval counter`, `scrollIntoView`

### 03 — "The Gap" (Honestidad brutal)
- Cards comparativas: Crimson Desert, Concord, Skull & Bones
- Barra visual score: rojo = prensa / verde = jugadores reales
- Texto explicando el problema ideológico en la crítica
- **JS:** `CSS transitions`, `data-score attributes`

### 04 — "Overlooked" (Meritocracia)
- Grid de cards con tabs filtrables: All · Action · RPG · Indie
- Juegos: Hollow Knight, Deep Rock Galactic, etc.
- Cada card: nombre, género, player score, horas jugadas promedio
- Hover effect con info en overlay
- **JS:** `filter tabs`, `data-genre`, `classList hover`

### 05 — "About" (Filosofía de Gabe)
- 3 cards con los principios: Usuario / Honestidad / Meritocracia
- Animación de entrada al hacer scroll (fade + slide up)
- **JS:** `IntersectionObserver`, `animate class`

### 06 — Footer
- Frase: *"Piracy is a service problem" — Gabe Newell*
- Nombre del autor
- Links a secciones

---

## JavaScript a sustentar (5 funciones clave)

```javascript
// 1. Hamburger menu
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-menu').classList.toggle('open');
});

// 2. Animated counter (Hero section)
function animateCounter(target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    start += step;
    if (start >= target) { clearInterval(interval); start = target; }
    el.textContent = Math.floor(start).toLocaleString() + '+';
  }, 16);
}

// 3. IntersectionObserver — scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

// 4. Genre filter tabs (Overlooked section)
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const genre = btn.dataset.genre;
    document.querySelectorAll('.game-card').forEach(card => {
      card.style.display =
        (genre === 'all' || card.dataset.genre === genre) ? 'flex' : 'none';
    });
  });
});

// 5. Smooth scroll on CTA button
document.querySelector('.cta-btn').addEventListener('click', () => {
  document.querySelector('#overlooked').scrollIntoView({ behavior: 'smooth' });
});
```

---

## Frases para sustentación en inglés (30+ segundos)

**Problema:**
> "IGN and mainstream critics often rate games based on ideology or sponsored relationships, not on actual gameplay quality. Crimson Desert was ignored while Mixtape got high scores it didn't deserve."

**Solución:**
> "PlayerVerdict shows both scores side by side — critic score and real player score — so users can see the gap and make their own decision."

**JavaScript:**
> "I used JavaScript's IntersectionObserver API to trigger animations when sections enter the viewport, and a filter system with data attributes to sort games by genre without reloading the page."

**Filosofía:**
> "This page is inspired by Gabe Newell's core principle: put the user first, not corporations. That's why Steam became the most successful gaming platform in history."

**Sobre el código:**
> "I commented every function in detail so anyone can understand what each part does. The CSS uses a dark theme inspired by Steam's design language, and the JavaScript is vanilla — no libraries, just pure JS."

---

## Entregable

- **1 archivo:** `index.html` (CSS y JS embebidos)
- **Comentarios:** cada función JS comentada en detalle para poder sustentarla
- **Estilo:** dark mode inspirado en Steam (azul oscuro, acentos neón/verde)
- **Responsive:** funciona en mobile y desktop

---

## Datos reales a usar en la página

| Juego | Critic Score | Player Score | Situación |
|---|---|---|---|
| Crimson Desert | — | 9.1/10 | Ignorado por la prensa grande |
| Concord | 6.2/10 | 2.1/10 | Fracaso ignorado por IGN |
| Skull & Bones | 5.5/10 | 3.8/10 | Prensa suave, jugadores honestos |
| Hollow Knight | 9.0/10 | 9.7/10 | Indie que los jugadores salvaron |
| Deep Rock Galactic | 8.5/10 | 9.8/10 | Amado por jugadores, ignorado en premios |

---

*Proyecto inspirado en la filosofía de Valve Corporation y Gabe Newell.*  
*"The goal is to have great games, great players, and great developers." — Gabe Newell*
