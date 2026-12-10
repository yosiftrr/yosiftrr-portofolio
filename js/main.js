(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined";

  /* Lenis smooth scroll (skipped for reduced motion / if lib failed) */
  if (!reduced && typeof window.Lenis !== "undefined") {
    var lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (hasGsap && typeof window.ScrollTrigger !== "undefined") {
      lenis.on("scroll", window.ScrollTrigger.update);
    }
  }

  if (!hasGsap || reduced) return; /* fail-visible: content stays as-is */

  gsap.registerPlugin(ScrollTrigger);

  /* Split hero title into chars for the entrance */
  document.querySelectorAll(".hero-title .line").forEach(function (line) {
    var text = line.textContent;
    line.textContent = "";
    text.split("").forEach(function (ch) {
      var s = document.createElement("span");
      s.className = "char";
      s.textContent = ch === " " ? "\u00A0" : ch;
      line.appendChild(s);
    });
  });

  /* Entrance timeline */
  var tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".nav", { y: -30, autoAlpha: 0, duration: 0.9 })
    .from(".hero-badges .badge", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, "-=0.55")
    .from(".line-1 .char", { yPercent: 115, duration: 1, stagger: 0.035 }, "-=0.5")
    .from(".line-2 .char", { yPercent: 115, duration: 1.1, stagger: 0.045 }, "-=0.75")
    .from(".hero-face", { y: 90, scale: 0.92, autoAlpha: 0, duration: 1.25, ease: "power3.out" }, "-=0.8")
    .from(".hero-bottom > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, "-=0.75")
    .from(".scroll-hint", { autoAlpha: 0, duration: 0.8 }, "-=0.4");

  /* Face idle float */
  gsap.to(".hero-face img", {
    y: -12,
    duration: 2.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.6
  });

  /* Mouse parallax: face leans toward the cursor, title drifts opposite */
  var faceX = gsap.quickTo(".hero-face", "x", { duration: 0.7, ease: "power3.out" });
  var faceY = gsap.quickTo(".hero-face", "y", { duration: 0.7, ease: "power3.out" });
  var faceR = gsap.quickTo(".hero-face", "rotation", { duration: 0.9, ease: "power3.out" });
  var titleX = gsap.quickTo(".hero-title", "x", { duration: 1, ease: "power3.out" });

  window.addEventListener("pointermove", function (e) {
    var nx = e.clientX / window.innerWidth - 0.5;
    var ny = e.clientY / window.innerHeight - 0.5;
    faceX(nx * 34);
    faceY(ny * 20);
    faceR(nx * 5);
    titleX(nx * -18);
  }, { passive: true });

  /* Scroll reveals (fail-visible: only animate from, never hide in CSS) */
  gsap.utils.toArray(".reveal").forEach(function (el) {
    gsap.from(el, {
      y: 56,
      autoAlpha: 0,
      duration: 1.05,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  /* Sticky project cards shrink slightly as the next one covers them */
  var cards = gsap.utils.toArray(".project-card");
  cards.forEach(function (card, i) {
    if (i === cards.length - 1) return;
    gsap.to(card, {
      scale: 0.94,
      filter: "brightness(0.55)",
      ease: "none",
      scrollTrigger: {
        trigger: cards[i + 1],
        start: "top bottom",
        end: "top top+=120",
        scrub: true
      }
    });
  });
})();


/* Contact form -> WhatsApp (works with or without animation libs) */
(function () {
  var form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var lines = [
      "Hi Youssef! I'm " + (data.get("name") || ""),
      "Email: " + (data.get("email") || ""),
      "Project: " + (data.get("type") || ""),
      "",
      data.get("message") || ""
    ];
    var url = "https://wa.me/201119231551?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
  });
})();
