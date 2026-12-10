/* Vue : logo SVG d'une technologie (vide si aucun logo). */
import { ICONS, iconPath } from "../models/icons.js";
import { esc } from "../core/dom.js";

export const iconView = (name) => {
  const d = iconPath(name);
  return d ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>` : "";
};

/* Bandeau de logos de l'accueil (contenu doublé pour une boucle continue) */
export const marqueeView = () => {
  const items = Object.keys(ICONS).map(k => `<span class="marquee__item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>${esc(k)}</span>`).join("");
  return items + items.replace(/<span class="marquee__item">/g, '<span class="marquee__item" aria-hidden="true">');
};
