/* Vues communes : barre de navigation, pied de page, intro « terminal ». */
import { esc } from "../core/dom.js";

export const navView = (pages, pageActive, nom) => `<nav class="gnav__in" aria-label="Navigation principale">
      <a class="gnav__logo" href="index.html"><i></i>${esc(nom)}</a>
      <ul class="gnav__links">${pages.slice(1).map(p => `<li><a href="${p.href}"${p.id === pageActive ? ' aria-current="page"' : ""}>${esc(p.titre)}</a></li>`).join("")}</ul>
      <button class="gnav__burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    </nav>`;

export const footerView = (pages, profil) => `<div class="wrap">
      <div class="footer__nav">${pages.map(p => `<a href="${p.href}">${esc(p.titre)}</a>`).join("")}</div>
      <div class="footer__row"><span>© ${new Date().getFullYear()} ${esc(profil.nom)} · ${esc(profil.mention)}</span><span>${profil.liens.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${esc(l.titre)}</a>`).join(" · ")}</span></div>
    </div>`;

/* Intro : fenêtre de terminal */
export const bootView = () => `<div class="boot__term"><div class="code__bar"><i></i><i></i><i></i><span>terminal · portfolio</span></div><div class="boot__out"></div><div class="boot__bar"><i></i></div></div><span class="boot__skip">Cliquer pour passer</span>`;
export const bootPrompt = '<span class="p">farba@portfolio</span><span class="dim">:~$</span> ';
export const bootCaret = '<span class="boot__caret"></span>';
export const bootLine = (label, res) => {
  const dots = ".".repeat(Math.max(3, 33 - label.length));
  return `<span class="dim">→</span> ${esc(label)} <span class="dim">${dots}</span> <span class="ok">${esc(res)}</span>\n`;
};
export const bootEnd = (texte) => `\n<span class="hi">${esc(texte)}</span>\n`;
