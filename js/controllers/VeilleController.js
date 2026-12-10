/* Contrôleur de la page Veille : charge les articles, filtre par thème et par mot-clé. */
import { $, $$ } from "../core/dom.js";
import { VeilleModel, THEMES } from "../models/veille.js";
import { articlesView, themeOptionsView, updatedView, errorView } from "../views/veille.js";

export class VeilleController {
  init() {
    this.model = new VeilleModel();
    this.feed = $("#feed");
    this.theme = "";
    this.recherche = "";
    this.affiches = 12;
    this.model.charger().then(() => this.pret()).catch(() => {
      this.feed.innerHTML = errorView();
      $("#updated").textContent = "Veille automatique";
    });
    $("#themeSelect").addEventListener("change", e => { this.theme = e.target.value; this.affiches = 12; this.afficher(); });
    $("#search").addEventListener("input", e => { this.recherche = e.target.value; this.affiches = 12; this.afficher(); });
    $("#more").addEventListener("click", () => { this.affiches += 12; this.afficher(); });
  }

  pret() {
    const m = this.model, compte = m.compter();
    $("#updated").textContent = updatedView(m.misAJour, m.articles.length);
    $$("[data-count-theme]").forEach(el => { el.textContent = (compte[el.dataset.countTheme] || 0) + " articles"; });
    $("#themeSelect").insertAdjacentHTML("beforeend", themeOptionsView(THEMES, compte));
    this.afficher();
  }

  afficher() {
    const liste = this.model.filtrer(this.theme, this.recherche);
    this.feed.innerHTML = articlesView(liste.slice(0, this.affiches), THEMES, a => this.model.estNouveau(a));
    $("#more").hidden = liste.length <= this.affiches;
  }
}
