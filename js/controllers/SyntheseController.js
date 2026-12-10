/* Contrôleur de la page Synthèse E5 : tableau, filtre par compétence, impression et export CSV. */
import { $, $$ } from "../core/dom.js";
import { SYNTHESE, totalPourCompetence } from "../models/synthese.js";
import { COMPETENCES } from "../models/competences.js";
import { tableView, filtersView, csvView } from "../views/synthese.js";

export class SyntheseController {
  init() {
    const t = $("#synth");
    t.innerHTML = tableView(SYNTHESE, COMPETENCES, totalPourCompetence);
    const f = $("#synthFilters");
    f.innerHTML = filtersView(COMPETENCES);
    f.addEventListener("click", e => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      $$("[data-c]", f).forEach(x => x.classList.toggle("is-active", x === b));
      $$("tbody tr[data-c]", t).forEach(tr => tr.classList.toggle("dim", !!b.dataset.c && !tr.dataset.c.split(" ").includes(b.dataset.c)));
    });
    $("#print").addEventListener("click", () => print());
    $("#csv").addEventListener("click", () => this.exporter());
  }

  exporter() {
    const blob = new Blob([csvView(SYNTHESE, COMPETENCES)], { type: "text/csv;charset=utf-8" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "tableau-synthese-E5-Farba-Niang.csv" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
}
