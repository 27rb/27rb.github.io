/* Effets visuels communs : apparition au défilement, compteurs animés, effets liés au scroll. */
import { $$, reduced } from "./dom.js";

// Apparition des blocs .fade (et des barres de compétences, des tableaux) quand ils entrent à l'écran
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
export const observe = (el) => io.observe(el);
export const watch = () => $$(".fade:not(.in), .skills:not(.in), .table-wrap:not(.in)").forEach(observe);

// Compteurs qui défilent jusqu'à leur valeur (attribut data-count)
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
  countIO.unobserve(el);
  if (reduced) { el.textContent = end + suf; return; }
  const t0 = performance.now();
  const tick = t => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - (1 - k) ** 3)) + suf; if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: .6 });
export const counters = () => $$("[data-count]").forEach(el => countIO.observe(el));

// Effets recalculés à chaque défilement (une seule boucle requestAnimationFrame)
const fx = [];
let ticking = false;
export const runFx = () => { fx.forEach(f => f()); ticking = false; };
export const onScroll = (f) => fx.push(f);
export const progress = (el) => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(runFx); } }, { passive: true });
addEventListener("resize", runFx);
