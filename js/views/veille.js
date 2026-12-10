/* Vues de la page Veille : liste d'articles, menu des thèmes, date de mise à jour. */
import { esc } from "../core/dom.js";

const date = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

export const articlesView = (articles, themes, estNouveau) => articles.length ? articles.map(a => `
        <li><a href="${esc(a.link)}" target="_blank" rel="noopener">
          <time datetime="${esc(a.date)}">${date(a.date)}</time>
          <h3>${esc(a.title)}${estNouveau(a) ? '<span class="art__new">Nouveau</span>' : ""}</h3>
          <small><b>${esc(themes[a.theme] || "Divers")}</b> · ${esc(a.source)} · ${a.lang === "en" ? "en anglais" : "en français"}</small>
        </a></li>`).join("") : '<li class="feed-empty">Aucun article pour ce filtre.</li>';

export const themeOptionsView = (themes, compte) => Object.entries(themes).filter(([k]) => compte[k]).map(([k, v]) => `<option value="${k}">${v} (${compte[k]})</option>`).join("");

export const updatedView = (iso, n) => "Mis à jour automatiquement le " + new Date(iso).toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) + " · " + n + " articles";

export const errorView = () => '<li class="feed-empty">Le flux de veille n\'a pas pu être chargé (ouvre le site depuis son adresse en ligne).</li>';
