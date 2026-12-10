/* Modèle : les articles de la veille technologique.
   Les données viennent de veille/veille.json, mis à jour chaque jour par scripts/veille.py (GitHub Actions). */
export const THEMES = { arbitrage: "Arbitrage", performance: "Performance", sante: "Santé", spectateurs: "Spectateurs", autre: "Divers" };

export class VeilleModel {
  constructor(url = "veille/veille.json") {
    this.url = url;
    this.articles = [];
    this.misAJour = null;
    this.derniereVisite = 0;
    try { this.derniereVisite = +localStorage.getItem("veille-visite") || 0; localStorage.setItem("veille-visite", Date.now()); } catch (e) { /* stockage indisponible */ }
  }

  async charger() {
    const r = await fetch(this.url, { cache: "no-store" });
    const j = await r.json();
    this.articles = j.articles || [];
    this.misAJour = j.updated;
    return this;
  }

  // Nombre d'articles par thème
  compter() {
    const n = {};
    this.articles.forEach(a => { n[a.theme] = (n[a.theme] || 0) + 1; });
    return n;
  }

  // Articles filtrés par thème et par mot-clé
  filtrer(theme = "", recherche = "") {
    const q = recherche.toLowerCase();
    return this.articles.filter(a => (!theme || a.theme === theme) && (!q || (a.title + " " + a.source).toLowerCase().includes(q)));
  }

  estNouveau(a) { return !!this.derniereVisite && new Date(a.date).getTime() > this.derniereVisite; }
}
