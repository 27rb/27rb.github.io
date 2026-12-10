/* Vues de la page Compétences : liste avec niveaux, tableau projets × compétences, référentiel. */
import { esc } from "../core/dom.js";
import { iconView } from "./icons.js";

export const skillsView = (liste, niveaux) => liste.map(([n, l, libelle], i) => `
        <div class="skill">
          <span class="skill__ico">${iconView(n) || `<em>${esc(n.slice(0, 2))}</em>`}</span>
          <div>
            <div class="skill__top">${esc(n)}<span>${esc(libelle || niveaux[l])}</span></div>
            <div class="skill__bar" role="img" aria-label="${esc(n)} : niveau ${l} sur 4">${[1, 2, 3, 4].map(k => `<i class="${k <= l ? "on" : ""}" style="--d:${(i * .05 + k * .1).toFixed(2)}s"></i>`).join("")}</div>
          </div>
        </div>`).join("");

export const matrixView = (projets, competences) => `
      <thead><tr><th>Projet</th>${competences.map(c => `<th title="${esc(c.long)}">${esc(c.court)}</th>`).join("")}</tr></thead>
      <tbody>${projets.map((p, i) => `<tr><td><a class="plink" href="projets.html#${p.id}">${esc(p.titre)}</a></td>${competences.map((c, k) => `<td>${p.comps.includes(c.id) ? `<span class="dot" style="transition-delay:${(k * .05 + i * .03).toFixed(2)}s" aria-label="oui"></span>` : '<span class="nodot" aria-label="non"></span>'}</td>`).join("")}</tr>`).join("")}</tbody>`;

export const referentielView = (competences) => competences.map(c => `<div class="ref fade"><h3>${esc(c.long)}</h3><ul><li>${esc(c.detail)}</li></ul></div>`).join("");
