/* Contrôleur commun à toutes les pages : navigation, pied de page, transitions, intro. */
import { $, esc, reduced } from "../core/dom.js";
import { runFx } from "../core/effects.js";
import { PAGES, PROFIL, INTRO } from "../models/site.js";
import { navView, footerView, bootView, bootPrompt, bootCaret, bootLine, bootEnd } from "../views/layout.js";

export class LayoutController {
  constructor(page) { this.page = page; }

  init() {
    this.navigation();
    this.piedDePage();
    this.transitions();
    if (document.documentElement.classList.contains("booting")) this.intro();
  }

  navigation() {
    const nav = $("#gnav");
    if (!nav) return;
    nav.className = "gnav";
    nav.innerHTML = navView(PAGES, this.page, PROFIL.nom);
    const burger = $(".gnav__burger", nav);
    burger.addEventListener("click", () => {
      const ouvert = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", ouvert);
      document.body.style.overflow = ouvert ? "hidden" : "";
    });
  }

  piedDePage() {
    const foot = $("#footer");
    if (!foot) return;
    foot.className = "footer";
    foot.innerHTML = footerView(PAGES, PROFIL);
  }

  // Navigateurs récents : View Transitions (CSS). Les autres : fondu en JavaScript.
  transitions() {
    if ("onpageswap" in window || reduced) return;
    document.documentElement.classList.add("no-vt");
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.pathname.endsWith(".html") || url.pathname === location.pathname) return;
      e.preventDefault();
      document.body.classList.add("is-leaving");
      setTimeout(() => { location.href = url.href; }, 190);
    });
    addEventListener("pageshow", ev => { if (ev.persisted) document.body.classList.remove("is-leaving"); });
  }

  // Intro « terminal » de l'accueil, une fois par visite
  intro() {
    const boot = document.createElement("div");
    boot.className = "boot";
    boot.setAttribute("role", "status");
    boot.setAttribute("aria-label", "Lancement du portfolio");
    boot.innerHTML = bootView();
    document.body.appendChild(boot);
    const out = $(".boot__out", boot), bar = $(".boot__bar i", boot);
    const { commande, etapes, fin, cleStockage } = INTRO;
    let html = bootPrompt, i = 0, fini = false;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const render = (extra = "") => { out.innerHTML = html + extra + bootCaret; };
    const terminer = () => {
      if (fini) return;
      fini = true;
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem(cleStockage, "1"); } catch (e) { /* stockage indisponible */ }
      boot.classList.add("done");
      document.documentElement.classList.remove("booting");
      runFx();
      setTimeout(() => boot.remove(), 900);
    };
    const taper = () => {
      if (i < commande.length) { i++; render(esc(commande.slice(0, i))); later(taper, 32); return; }
      html += esc(commande) + "\n";
      render();
      etapes.forEach(([label, res], k) => later(() => {
        html += bootLine(label, res);
        bar.style.width = ((k + 1) / etapes.length * 100) + "%";
        render();
      }, 260 + k * 300));
      later(() => { html += bootEnd(fin); render(); }, 260 + etapes.length * 300 + 120);
      later(terminer, 260 + etapes.length * 300 + 900);
    };
    render();
    later(taper, 350);
    boot.addEventListener("click", terminer);
    addEventListener("keydown", terminer, { once: true });
  }
}
