const anniversary = new Date("2025-12-18T00:00:00");

function updateCounter() {
  const now = new Date();
  const elapsed = Math.max(0, now - anniversary);

  const days = Math.floor(elapsed / 86400000);
  const hours = Math.floor((elapsed / 3600000) % 24);
  const minutes = Math.floor((elapsed / 60000) % 60);
  const seconds = Math.floor((elapsed / 1000) % 60);

  document.getElementById("days").textContent = String(days);
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const timeline = document.querySelector(".timeline");
const timelineProgress = document.querySelector(".timeline-progress");

function updateTimelineProgress() {
  if (!timeline || !timelineProgress) return;

  const rect = timeline.getBoundingClientRect();
  const viewportProgress = window.innerHeight * 0.65 - rect.top;
  const progress = Math.min(Math.max(viewportProgress / rect.height, 0), 1);
  timelineProgress.style.height = `${progress * 100}%`;
}

window.addEventListener("scroll", updateTimelineProgress, { passive: true });
window.addEventListener("resize", updateTimelineProgress);
updateTimelineProgress();

const canvas = document.getElementById("confetti");
const context = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function launchConfetti() {
  resizeCanvas();
  particles = [];

  const colors = ["#9b7ab8", "#c8b1dc", "#f4eff8", "#74568f", "#d7c7e4"];
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight * 0.62;

  for (let i = 0; i < 130; i += 1) {
    particles.push({
      x: originX,
      y: originY,
      vx: (Math.random() - 0.5) * 10,
      vy: -Math.random() * 10 - 3,
      gravity: 0.16 + Math.random() * 0.08,
      size: 5 + Math.random() * 7,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 180
    });
  }

  animateConfetti();
}

function animateConfetti() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter((particle) => particle.life > 0);
  particles.forEach((particle) => {
    particle.vy += particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.rotation += particle.spin;
    particle.life -= 1;

    context.save();
    context.translate(particle.x, particle.y);
    context.rotate(particle.rotation);
    context.globalAlpha = Math.min(particle.life / 30, 1);
    context.fillStyle = particle.color;
    context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.6);
    context.restore();
  });

  if (particles.length) {
    requestAnimationFrame(animateConfetti);
  } else {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

document.querySelector(".love-button").addEventListener("click", launchConfetti);
