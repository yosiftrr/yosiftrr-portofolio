/*
  Youssef — portfolio
  Animation: GSAP + ScrollTrigger (vendored in /libs, no CDN).
  Everything here is progressive enhancement: if GSAP fails to load,
  the page still shows all content and the form still works.
*/

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = typeof window.gsap !== "undefined";

initAnimations();
initContactForm();

function initAnimations() {
  if (!hasGsap || prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  splitHeroTitle();
  playEntrance();
  floatFace();
  trackMouse();
  revealOnScroll();
  stackProjectCards();
  magnetizeHireButton();
}

/* "HI, I'M" enters letter by letter, so split it into spans first.
   "YOUSSEF" stays in one piece: the gradient text effect breaks
   when it is applied per-letter in Chrome. */
function splitHeroTitle() {
  const line = document.querySelector(".hero-title .line-1");
  if (!line) return;

  line.textContent = "";
  for (const letter of "HI, I'M") {
    const span = document.createElement("span");
    span.className = "char";
    span.textContent = letter === " " ? "\u00A0" : letter;
    line.appendChild(span);
  }
}

function playEntrance() {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(".nav", { y: -24, autoAlpha: 0, duration: 0.55 }, 0)
    .from(".hero-badges .badge", { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, 0.05)
    .from(".line-1 .char", { yPercent: 115, duration: 0.6, stagger: 0.02 }, 0.1)
    .from(".line-2", { yPercent: 55, autoAlpha: 0, duration: 0.65 }, 0.18)
    .from(".hero-face", { y: 60, scale: 0.95, autoAlpha: 0, duration: 0.75 }, 0.3)
    .from(".hero-bottom > *", { y: 22, autoAlpha: 0, duration: 0.55, stagger: 0.06 }, 0.55)
    .from(".scroll-hint", { autoAlpha: 0, duration: 0.5 }, 0.85);
}

function floatFace() {
  gsap.to(".hero-face img", {
    y: -12,
    duration: 2.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.1,
  });
}

/* The face leans toward the cursor, the title drifts the other way. */
function trackMouse() {
  const faceX = gsap.quickTo(".hero-face", "x", { duration: 0.7, ease: "power3.out" });
  const faceY = gsap.quickTo(".hero-face", "y", { duration: 0.7, ease: "power3.out" });
  const faceRotation = gsap.quickTo(".hero-face", "rotation", { duration: 0.9, ease: "power3.out" });
  const titleX = gsap.quickTo(".hero-title", "x", { duration: 1, ease: "power3.out" });

  window.addEventListener("pointermove", (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    faceX(x * 34);
    faceY(y * 20);
    faceRotation(x * 5);
    titleX(x * -18);
  }, { passive: true });
}

/* Sections fade up as they enter. We only animate FROM a hidden
   state, never hide anything in CSS, so no-JS still shows content. */
function revealOnScroll() {
  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      y: 36,
      autoAlpha: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
}

/* Project cards are sticky; each one shrinks a little while the
   next card slides over it. */
function stackProjectCards() {
  const cards = gsap.utils.toArray(".project-card");

  cards.forEach((card, index) => {
    const nextCard = cards[index + 1];
    if (!nextCard) return;

    gsap.to(card, {
      scale: 0.95,
      ease: "none",
      scrollTrigger: {
        trigger: nextCard,
        start: "top bottom",
        end: "top top+=120",
        scrub: true,
      },
    });
  });
}

/* Hire Me button is pulled toward the cursor, then springs back. */
function magnetizeHireButton() {
  const button = document.querySelector(".nav .btn");
  if (!button || !window.matchMedia("(pointer: fine)").matches) return;

  const moveX = gsap.quickTo(button, "x", { duration: 0.4, ease: "power3.out" });
  const moveY = gsap.quickTo(button, "y", { duration: 0.4, ease: "power3.out" });

  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();
    moveX((event.clientX - (rect.left + rect.width / 2)) * 0.35);
    moveY((event.clientY - (rect.top + rect.height / 2)) * 0.45);
  });

  button.addEventListener("pointerleave", () => {
    gsap.to(button, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  });
}

/* The form has no backend: it builds a WhatsApp message from the
   fields and opens wa.me with the text ready to send. */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const message = [
      `Hi Youssef! I'm ${data.get("name") || ""}`,
      `Email: ${data.get("email") || ""}`,
      `Project: ${data.get("type") || ""}`,
      "",
      data.get("message") || "",
    ].join("\n");

    const url = `https://wa.me/201119231551?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  });
}
