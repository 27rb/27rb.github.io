/* Contrôleur de la page Compétences : onglets, tableau projets × compétences, référentiel. */
import { $, $$ } from "../core/dom.js";
import { observe } from "../core/effects.js";
import { SKILLS, LEVELS } from "../models/skills.js";
import { PROJECTS } from "../models/projets.js";
import { COMPETENCES } from "../models/competences.js";
import { skillsView, matrixView, referentielView } from "../views/competences.js";

export class CompetencesController {
  init() {
    this.list = $("#skills");
    this.afficher("tech");
    $$("[data-tab]").forEach(b => b.addEventListener("click", () => {
      $$("[data-tab]").forEach(x => x.classList.toggle("is-active", x === b));
      this.afficher(b.dataset.tab);
    }));
    $("#matrix").innerHTML = matrixView(PROJECTS, COMPETENCES);
    $("#compDetails").innerHTML = referentielView(COMPETENCES);
  }

  afficher(onglet) {
    this.list.classList.remove("in");
    this.list.innerHTML = skillsView(SKILLS[onglet], LEVELS);
    requestAnimationFrame(() => requestAnimationFrame(() => observe(this.list)));
  }
}
