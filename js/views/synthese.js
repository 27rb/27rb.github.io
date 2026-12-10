/* Vues de la page Synthèse E5 : tableau, filtres, export CSV. */
import { esc } from "../core/dom.js";

export const tableView = (lignes, competences, total) => `
      <thead><tr><th>Réalisation professionnelle</th><th>Période</th>${competences.map(c => `<th title="${esc(c.long)}">${esc(c.court)}</th>`).join("")}</tr></thead>
      <tbody>${lignes.map(r => r.groupe ? `<tr class="grp"><td colspan="${competences.length + 2}">${esc(r.groupe)}</td></tr>`
        : `<tr data-c="${r.comps.join(" ")}"><td>${r.projet ? `<a class="plink" href="projets.html#${r.projet}">${esc(r.titre)}</a>` : esc(r.titre)}</td><td>${esc(r.periode)}</td>${competences.map(c => `<td>${r.comps.includes(c.id) ? '<span class="check" aria-label="oui">✓</span>' : ""}</td>`).join("")}</tr>`).join("")}</tbody>
      <tfoot><tr><td>Nombre de réalisations</td><td></td>${competences.map(c => `<td>${total(c.id)}</td>`).join("")}</tr></tfoot>`;

export const filtersView = (competences) => `<button class="chip is-active" data-c="">Toutes</button>` + competences.map(c => `<button class="chip" data-c="${c.id}">${esc(c.court)}</button>`).join("");

export const csvView = (lignes, competences) => {
  const q = s => `"${String(s).replace(/"/g, '""')}"`;
  const out = [["Réalisation", "Période", ...competences.map(c => c.long)].map(q).join(";")];
  lignes.forEach(r => out.push(r.groupe ? q(r.groupe) : [r.titre, r.periode, ...competences.map(c => r.comps.includes(c.id) ? "X" : "")].map(q).join(";")));
  return "﻿" + out.join("\n");
};
