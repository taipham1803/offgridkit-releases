/* ====== REPLACE ME: App Store URL (single source of truth) ====== */
const APP_STORE_URL = "https://apps.apple.com/app/id0000000000";
/* ================================================================ */
document.querySelectorAll("[data-appstore]").forEach(a => { a.href = APP_STORE_URL; });
document.querySelectorAll("[data-year]").forEach(e => { e.textContent = new Date().getFullYear(); });

(function stars() {
  const c = document.getElementById("stars");
  if (!c || !c.getContext) return;
  const x = c.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let w, h, s = [], raf;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(140, w * h / 9000));
    s = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, v: Math.random() * .02 + .005 }));
  }
  function draw(t) {
    x.clearRect(0, 0, w, h);
    for (const a of s) {
      const o = still.matches ? .7 : .35 + .65 * (.5 + .5 * Math.sin(a.p + t * a.v));
      x.globalAlpha = o; x.fillStyle = "#fff"; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 6.283); x.fill();
    }
    if (!still.matches && !document.hidden) raf = requestAnimationFrame(draw);
  }
  function start() { cancelAnimationFrame(raf); size(); raf = requestAnimationFrame(draw); }
  addEventListener("resize", start);
  document.addEventListener("visibilitychange", start);
  still.addEventListener && still.addEventListener("change", start);
  start();
})();

(function video() {
  const v = document.getElementById("hero-video");
  if (!v) return;
  const fallback = () => v.remove();
  v.addEventListener("error", fallback);
  const src = v.querySelector("source");
  if (src) src.addEventListener("error", fallback);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause && v.pause(); }
})();
