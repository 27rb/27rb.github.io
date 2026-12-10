/* Vues de la page Projets : cartes, fiche détaillée, fenêtre de code animée. */
import { esc } from "../core/dom.js";
import { iconView } from "./icons.js";

// [À CONFIRMER ...] devient une petite mention orange
const aConfirmer = (s) => esc(s).replace(/\[À CONFIRMER([^\]]*)\]/g, '<span class="todo">(à confirmer$1)</span>');

export const cardView = (p, i, categories) => `
      <button class="pcard fade" data-cat="${p.cat}" data-i="${i}" id="${p.id}">
        <span class="pcard__meta">${categories[p.cat]} · ${esc(p.statut)}</span>
        <h3>${esc(p.titre)}</h3>
        <p>${esc(p.resume)}</p>
        <span class="pcard__foot">
          <span class="pcard__logos">${p.logo ? `<img src="${p.logo}" alt="">` : ""}${p.stack.map(iconView).filter(Boolean).slice(0, 4).join("")}</span>
          <span class="pcard__more">Voir la fiche</span>
        </span>
      </button>`;

// Fenêtre de code qui s'écrit toute seule (coloration simple)
const colorer = (ligne) => esc(ligne)
  .replace(/(\$[a-z]+)/gi, '<b class="v">$1</b>')
  .replace(/(&quot;.*?&quot;)/g, '<b class="s">$1</b>')
  .replace(/^(&lt;\?php)|\b(new|if)\b/g, (m) => `<b class="k">${m}</b>`);

export const codeView = (c) => {
  let t = .5;
  return `<div class="code" aria-hidden="true"><div class="code__bar"><i></i><i></i><i></i><span>${esc(c.fichier)}</span></div><pre>${c.lignes.map(l => {
    const n = Math.max(1, l.length), d = t; t += n * .025 + .12;
    return `<span class="code__l" style="--n:${n};--d:${d.toFixed(2)}s">${colorer(l)}</span>`;
  }).join("")}</pre></div>`;
};

export const modalView = (p, competenceParId) => `
        ${p.logo ? `<img class="modal__logo" src="${p.logo}" alt="Logo ${esc(p.titre)}">` : ""}
        <span class="label">${aConfirmer(p.cadre)}</span>
        <h2>${esc(p.titre)}</h2>
        <p class="lead">${esc(p.resume)}</p>
        ${p.code ? codeView(p.code) : ""}
        <ul class="ticks">${p.points.map(x => `<li>${aConfirmer(x)}</li>`).join("")}</ul>
        ${p.images ? `<div class="modal__imgs">${p.images.map(s => `<img src="${s}" alt="Visuel du projet ${esc(p.titre)}" loading="lazy">`).join("")}</div>` : ""}
        <div class="facts3"><div><span>Rôle</span>${aConfirmer(p.role)}</div><div><span>Période</span>${aConfirmer(p.periode)}</div><div><span>Statut</span>${esc(p.statut)}</div></div>
        <p class="mini">Compétences du bloc 1</p>
        <div class="tags">${p.comps.map(c => `<span class="tag">${esc(competenceParId(c).court)}</span>`).join("")}</div>
        <p class="mini">Technologies et outils</p>
        <div class="tags">${p.stack.map(t => `<span class="tag">${iconView(t)}${esc(t)}</span>`).join("")}</div>
        ${p.traces.length ? `<div class="docs">${p.traces.map(t => t.todo
          ? `<span class="doc"><b>BIENTÔT</b>${esc(t.label)}</span>`
          : `<a class="doc" href="${t.href}" target="_blank" rel="noopener"><b>${t.href.endsWith(".pdf") ? "PDF" : "LIEN"}</b>${esc(t.label)}</a>`).join("")}</div>` : ""}`;
