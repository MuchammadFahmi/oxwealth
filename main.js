/* ===== 0xWealth — Animations ===== */
gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────
   1. HERO ENTRANCE — page load
───────────────────────────────────── */
gsap.timeline({ defaults: { ease: "power3.out" } })
  .from(".hero-line1",   { y: "110%", duration: 1,   delay: 0.2 })
  .from(".hero-line2",   { y: "110%", duration: 1 },            "-=0.75")
  .from(".hero-desc",    { opacity: 0, y: 24, duration: 0.8 },  "-=0.5")
  .from(".hero-btns",    { opacity: 0, y: 20, duration: 0.7 },  "-=0.5")
  .from(".hero-sub",     { opacity: 0, y: 16, duration: 0.6 },  "-=0.4")
  .from(".hero-3d-wrap", { opacity: 0, scale: 0.85, duration: 1.2, ease: "power2.out" }, "-=1")
  .from(".ring-outer",   { scale: 0, opacity: 0, duration: 1.2, ease: "back.out(1.4)" }, "-=1")
  .from(".ring-inner",   { scale: 0, opacity: 0, duration: 1,   ease: "back.out(1.4)" }, "-=0.9");

/* Phone — floating loop */
gsap.to(".hero-3d-wrap", { y: -18, rotateZ: 1.5, duration: 3.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
gsap.to(".ring-outer",   { rotateY: 360,  duration: 18, ease: "none", repeat: -1 });
gsap.to(".ring-inner",   { rotateY: -360, duration: 12, ease: "none", repeat: -1 });

/* Hero — parallax on scroll */
gsap.to(".hero-3d-wrap", {
  y: -120,
  scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1.5 }
});

/* ─────────────────────────────────────
   2. NAVBAR — hide on scroll down
───────────────────────────────────── */
ScrollTrigger.create({
  start: 80,
  onUpdate(self) {
    gsap.to("#navbar", { yPercent: self.direction === 1 ? -100 : 0, duration: 0.4, ease: "power2.out" });
  }
});

/* ─────────────────────────────────────
   3. VISA CARDS — separate on scroll
───────────────────────────────────── */
const cardLeft  = document.getElementById("cardLeft");
const cardRight = document.getElementById("cardRight");

gsap.set(cardLeft,  { x: 160, rotateZ: 0, opacity: 0 });
gsap.set(cardRight, { x: -160, rotateZ: 0, opacity: 0 });

gsap.to([cardLeft, cardRight], {
  opacity: 1,
  scrollTrigger: { trigger: ".cards-stage", start: "top 80%", end: "top 55%", scrub: 1 }
});
gsap.to(cardLeft,  { x: 0, rotateZ: -6, scrollTrigger: { trigger: ".cards-section", start: "top 65%", end: "center 40%", scrub: 2 } });
gsap.to(cardRight, { x: 0, rotateZ:  6, scrollTrigger: { trigger: ".cards-section", start: "top 65%", end: "center 40%", scrub: 2 } });

gsap.from(".cf-item", { opacity: 0, y: 30, stagger: 0.15, scrollTrigger: { trigger: ".cards-features", start: "top 80%" } });

/* ─────────────────────────────────────
   4. SOLUTIONS — stagger reveal
───────────────────────────────────── */
gsap.from(".sol-item", { opacity: 0, y: 40, stagger: 0.15, scrollTrigger: { trigger: ".solutions-grid", start: "top 78%" } });

/* ─────────────────────────────────────
   5. ORBIT — scroll-pinned expand
───────────────────────────────────── */
gsap.timeline({
  scrollTrigger: {
    trigger: ".orbit-section",
    start: "top 20%",
    end: "+=700",
    pin: true,
    scrub: 1.2,
    anticipatePin: 1
  }
})
.to("#orbitCenter",     { scale: 1, opacity: 1, duration: 1,   ease: "back.out(2)" }, 0)
.to(".orbit-ring-1",    { scale: 1, opacity: 1, duration: 1.2 }, 0.3)
.to(".orbit-ring-2",    { scale: 1, opacity: 1, duration: 1.4 }, 0.5)
.to(".o-line",          { opacity: 1, stagger: 0.1, duration: 0.6 }, 0.8)
.to("#nodeTop",         { opacity: 1, y: 0,   scale: 1, duration: 0.7 }, 1.0)
.to("#nodeRight",       { opacity: 1, x: 0,   scale: 1, duration: 0.7 }, 1.1)
.to("#nodeBottomRight", { opacity: 1, x: 0,   scale: 1, duration: 0.7 }, 1.2)
.to("#nodeLeft",        { opacity: 1, x: 0,   scale: 1, duration: 0.7 }, 1.3)
.to("#nodeBottomLeft",  { opacity: 1, x: 0,   scale: 1, duration: 0.7 }, 1.4);

/* ─────────────────────────────────────
   6. FEATURES — stagger + spotlight
───────────────────────────────────── */
gsap.from(".feat-card", {
  opacity: 0, y: 48, scale: 0.94, stagger: 0.1, duration: 0.7, ease: "power2.out",
  scrollTrigger: { trigger: ".features-grid", start: "top 78%" }
});

document.querySelectorAll(".feat-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width  * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - r.top)  / r.height * 100) + "%");
  });
});

/* ─────────────────────────────────────
   7. INTELLIGENCE — progress bar
───────────────────────────────────── */
ScrollTrigger.create({
  trigger: ".intelligence-section",
  start: "top 60%", end: "bottom 40%",
  onUpdate(self) {
    const fill = document.querySelector(".intel-progress-fill");
    if (fill) fill.style.width = (self.progress * 100) + "%";
  }
});
gsap.from(".intel-item", { opacity: 0, y: 36, stagger: 0.12, scrollTrigger: { trigger: ".intel-grid", start: "top 78%" } });

/* ─────────────────────────────────────
   8. BUILT FOR
───────────────────────────────────── */
gsap.from(".bf-item", { opacity: 0, y: 32, stagger: 0.1, scrollTrigger: { trigger: ".builtfor-grid", start: "top 78%" } });

/* ─────────────────────────────────────
   9. SECURITY — slide in from sides
───────────────────────────────────── */
gsap.from(".sec-left",  { opacity: 0, x: -50, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: ".security-section", start: "top 72%" } });
gsap.from(".sec-right", { opacity: 0, x:  50, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: ".security-section", start: "top 72%" } });

/* ─────────────────────────────────────
   10. CTA — scale up + glow pulse
───────────────────────────────────── */
gsap.from(".cta-box", {
  opacity: 0, scale: 0.93, y: 40, duration: 1, ease: "power3.out",
  scrollTrigger: { trigger: ".cta-section", start: "top 78%" }
});
gsap.to(".cta-glow", { scale: 1.15, opacity: 0.7, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });

/* ─────────────────────────────────────
   11. SECTION TITLES — generic reveal
───────────────────────────────────── */
gsap.utils.toArray(".section-title, .section-sub, .badge-pill").forEach(el => {
  gsap.from(el, {
    opacity: 0, y: 28, duration: 0.8, ease: "power2.out",
    scrollTrigger: { trigger: el, start: "top 88%", once: true }
  });
});

/* ─────────────────────────────────────
   12. FOOTER reveal
───────────────────────────────────── */
gsap.from(".footer-inner > *", {
  opacity: 0, y: 24, stagger: 0.12,
  scrollTrigger: { trigger: ".site-footer", start: "top 88%" }
});
