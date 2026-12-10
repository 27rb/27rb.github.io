/* Contrôleur de la page Projets : grille, filtres et fiche détaillée. */
import { $, $$ } from "../core/dom.js";
import { PROJECTS, CATEGORIES, indexDuProjet } from "../models/projets.js";
import { competenceParId } from "../models/competences.js";
import { cardView, modalView } from "../views/projets.js";

export class ProjetsController {
  init() {
    this.grid = $("#projectGrid");
    this.modal = $("#modal");
    this.cur = 0;
    this.grid.innerHTML = PROJECTS.map((p, i) => cardView(p, i, CATEGORIES)).join("");
    this.filtres();
    this.fiche();
    const depuisAdresse = indexDuProjet(location.hash.slice(1));
    if (location.hash && depuisAdresse >= 0) this.ouvrir(depuisAdresse);
  }

  filtres() {
    $$("[data-filter]").forEach(b => b.addEventListener("click", () => {
      $$("[data-filter]").forEach(x => x.classList.toggle("is-active", x === b));
      $$(".pcard").forEach(c => c.classList.toggle("is-out", b.dataset.filter !== "all" && c.dataset.cat !== b.dataset.filter));
    }));
  }

  visibles() { return $$(".pcard:not(.is-out)").map(c => +c.dataset.i); }

  ouvrir(i) {
    this.cur = i;
    const p = PROJECTS[i];
    $("#modalBody").innerHTML = modalView(p, competenceParId);
    if (!this.modal.open) this.modal.showModal();
    this.modal.scrollTop = 0;
    history.replaceState(null, "", "#" + p.id);
  }

  suivant(d) {
    const v = this.visibles();
    this.ouvrir(v[(v.indexOf(this.cur) + d + v.length) % v.length]);
  }

  fiche() {
    const m = this.modal;
    this.grid.addEventListener("click", e => { const c = e.target.closest(".pcard"); if (c) this.ouvrir(+c.dataset.i); });
    $("#modalClose").addEventListener("click", () => m.close());
    $("#prev").addEventListener("click", () => this.suivant(-1));
    $("#next").addEventListener("click", () => this.suivant(1));
    m.addEventListener("click", e => { if (e.target === m) m.close(); });
    m.addEventListener("close", () => history.replaceState(null, "", location.pathname));
    addEventListener("keydown", e => {
      if (!m.open) return;
      if (e.key === "ArrowRight") this.suivant(1);
      if (e.key === "ArrowLeft") this.suivant(-1);
    });
  }
}
