(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined";

  /* Native scrolling only: Lenis made the scroll feel heavy on the
     owner's laptop, so it was removed. Anchors use CSS smooth scroll. */

  if (!hasGsap || reduced) return; /* fail-visible: content stays as-is */

  gsap.registerPlugin(ScrollTrigger);

  /* Split hero title into chars for the entrance */
  document.querySelectorAll(".hero-title .line-1").forEach(function (line) {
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
  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from(".nav", { y: -24, autoAlpha: 0, duration: 0.55 }, 0)
    .from(".hero-badges .badge", { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, 0.05)
    .from(".line-1 .char", { yPercent: 115, duration: 0.6, stagger: 0.02 }, 0.1)
    .from(".line-2", { yPercent: 55, autoAlpha: 0, duration: 0.65 }, 0.18)
    .from(".hero-face", { y: 60, scale: 0.95, autoAlpha: 0, duration: 0.75, ease: "power3.out" }, 0.3)
    .from(".hero-bottom > *", { y: 22, autoAlpha: 0, duration: 0.55, stagger: 0.06 }, 0.55)
    .from(".scroll-hint", { autoAlpha: 0, duration: 0.5 }, 0.85);

  /* Face idle float */
  gsap.to(".hero-face img", {
    y: -12,
    duration: 2.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.1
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
      y: 36,
      autoAlpha: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  /* Sticky project cards shrink slightly as the next one covers them */
  var cards = gsap.utils.toArray(".project-card");
  cards.forEach(function (card, i) {
    if (i === cards.length - 1) return;
    gsap.to(card, {
      scale: 0.95,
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

/* Living character + micro-interactions (progressive enhancement) */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof window.gsap === "undefined") return;

  /* Pupils follow the cursor */
  var pupils = document.querySelectorAll(".pupil");
  if (pupils.length) {
    var px = gsap.quickTo(pupils, "x", { duration: 0.35, ease: "power3.out" });
    var py = gsap.quickTo(pupils, "y", { duration: 0.35, ease: "power3.out" });
    window.addEventListener("pointermove", function (e) {
      var nx = e.clientX / window.innerWidth - 0.5;
      var ny = e.clientY / window.innerHeight - 0.5;
      px(nx * 11);
      py(ny * 7);
    }, { passive: true });

    /* Blink every few seconds */
    (function blink() {
      gsap.to(".lid", {
        scaleY: 1, duration: 0.07, ease: "power2.in", yoyo: true, repeat: 1,
        repeatDelay: 0.05,
        onComplete: function () { gsap.delayedCall(2.4 + Math.random() * 2.6, blink); }
      });
    })();
    gsap.delayedCall(1.6, function () {});
  }

  /* Magnetic Hire Me button */
  var hire = document.querySelector(".nav .btn");
  if (hire && window.matchMedia("(pointer:fine)").matches) {
    var hx = gsap.quickTo(hire, "x", { duration: 0.4, ease: "power3.out" });
    var hy = gsap.quickTo(hire, "y", { duration: 0.4, ease: "power3.out" });
    hire.addEventListener("pointermove", function (e) {
      var r = hire.getBoundingClientRect();
      hx((e.clientX - (r.left + r.width / 2)) * 0.35);
      hy((e.clientY - (r.top + r.height / 2)) * 0.45);
    });
    hire.addEventListener("pointerleave", function () {
      gsap.to(hire, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
    });
  }

  /* Scramble text on hover: nav links + service titles */
  var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$";
  document.querySelectorAll(".nav-links a, .service h3").forEach(function (el) {
    var original = el.textContent;
    var frame = null;
    el.addEventListener("pointerenter", function () {
      var i = 0;
      cancelAnimationFrame(frame);
      (function tick() {
        el.textContent = original.split("").map(function (ch, idx) {
          if (ch === " " || idx < i) return ch;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join("");
        i += 0.6;
        if (i < original.length) frame = requestAnimationFrame(tick);
        else el.textContent = original;
      })();
    });
  });
})();
