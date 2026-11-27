const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(opened));
  menuBtn.textContent = opened ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "☰";
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
document.getElementById("year").textContent = new Date().getFullYear();

// Remplace cette valeur par ton adresse e-mail pour activer la préparation du message.
const contactEmail = "ravelmbepa908@gmail.com";
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const note = document.getElementById("formNote");
  if (!name || !email || !message) return;
  if (!contactEmail) {
    note.textContent = "Pour activer le formulaire, ajoute ton adresse dans la variable contactEmail de js/script.js.";
    return;
  }
  const subject = encodeURIComponent("Message depuis le portfolio de Ravel");
  const body = encodeURIComponent(`Nom : ${name}\nE-mail : ${email}\n\n${message}`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

// Particules discrètes en arrière-plan.
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let w, h, dots = [];
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = innerWidth; h = innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  dots = Array.from({length: Math.min(70, Math.floor(w / 17))}, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 1.5 + .3, v: Math.random() * .35 + .08,
    a: Math.random() * .5 + .15
  }));
}
function animate() {
  ctx.clearRect(0, 0, w, h);
  dots.forEach(p => {
    p.y -= p.v;
    if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(75,190,255,${p.a})`; ctx.shadowBlur = 9;
    ctx.shadowColor = "#168bff"; ctx.fill();
  });
  requestAnimationFrame(animate);
}
addEventListener("resize", resize);
resize(); animate();
