/* Contrôleur de l'accueil : animations liées au défilement et ambiances de couleur. */
import { $, $$, reduced } from "../core/dom.js";
import { onScroll, progress } from "../core/effects.js";
import { marqueeView } from "../views/icons.js";

export class AccueilController {
  init() {
    this.passions();
    this.ambiances();
    this.phrases();
    this.projetPhare();
    this.portrait();
    this.bandeauLogos();
  }

  // Passions : un panneau par tranche de défilement
  passions() {
    const sec = $(".passions");
    if (!sec || reduced) return;
    const texts = $$(".ptext", sec), medias = $$(".pmedia", sec), dots = $$(".passions__dots i", sec);
    // Le 1er et le dernier panneau se voient déjà en arrivant et en quittant la section :
    // on donne plus de défilement aux panneaux du milieu pour que chacun reste à l'écran aussi longtemps.
    const poids = texts.map((_, k) => (k === 0 || k === texts.length - 1) ? 1 : 1.6);
    const total = poids.reduce((a, b) => a + b, 0);
    const seuils = poids.map((_, k) => poids.slice(0, k + 1).reduce((a, b) => a + b, 0) / total);
    let cur = -1;
    onScroll(() => {
      const p = progress(sec) * .999;
      const i = seuils.findIndex(s => p < s);
      if (i === cur) return;
      cur = i;
      [texts, medias, dots].forEach(list => list.forEach((el, k) => el.classList.toggle("on", k === i)));
    });
  }

  // Ambiance de couleur selon la partie à l'écran : voyages (multicolore) ou A3P (bleu foncé)
  ambiances() {
    const pas = $(".passions"), dests = $(".dests"), a3p = $(".a3p");
    const voyage = pas ? $$(".ptext", pas).find(t => /Voyages/.test(t.textContent)) : null;
    const auMilieu = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.top < innerHeight * .55 && r.bottom > innerHeight * .45; };
    let mood = "";
    onScroll(() => {
      let m = "";
      if (auMilieu(a3p)) m = "a3p";
      else if (auMilieu(dests) || (auMilieu(pas) && voyage?.classList.contains("on"))) m = "voyage";
      if (m === mood) return;
      mood = m;
      if (m) document.body.dataset.mood = m; else delete document.body.dataset.mood;
    });
  }

  // Phrases qui s'éclairent au défilement
  phrases() {
    if (reduced) return;
    $$(".reveal-text").forEach(rt => onScroll(() => {
      const k = progress(rt);
      rt.style.setProperty("--p", Math.min(100, k * 160) + "%");
      rt.style.setProperty("--p2", Math.min(100, Math.max(0, k * 160 - 30)) + "%");
    }));
  }

  // Projet phare : l'écran grandit puis fait défiler les captures
  projetPhare() {
    const sc = $(".showcase");
    if (!sc || reduced) return;
    const shots = $$(".screen__view img", sc), caps = $$(".showcase__caps li", sc);
    let cur = -1;
    onScroll(() => {
      const k = progress(sc);
      sc.style.setProperty("--ss", (.8 + .2 * Math.min(1, k / .2)).toFixed(3));
      const i = Math.min(shots.length - 1, Math.floor(Math.max(0, k - .1) / .9 * shots.length));
      if (i === cur) return;
      cur = i;
      [shots, caps].forEach(list => list.forEach((el, n) => el.classList.toggle("on", n === i)));
    });
  }

  // Portrait qui grandit
  portrait() {
    const pt = $(".portrait");
    if (!pt || reduced) return;
    onScroll(() => {
      const r = pt.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height));
      const g = Math.min(1, k / .62);
      pt.style.setProperty("--ps", (.45 + .55 * g).toFixed(3));
      pt.style.setProperty("--pr", (1 - g).toFixed(3));
      pt.style.setProperty("--po", Math.min(1, Math.max(0, (k - .55) / .2)).toFixed(3));
    });
  }

  bandeauLogos() {
    const mq = $(".marquee__track");
    if (mq) mq.innerHTML = marqueeView();
  }
}
