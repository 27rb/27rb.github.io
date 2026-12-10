/* Contrôleur de la page Parcours : frise qui défile à l'horizontale. */
import { $, reduced } from "../core/dom.js";
import { onScroll, progress } from "../core/effects.js";

export class ParcoursController {
  init() {
    const j = $(".journey"), track = $(".journey__track");
    if (!j || reduced) return;
    onScroll(() => { track.style.transform = `translateX(${-progress(j) * Math.max(0, track.scrollWidth - innerWidth)}px)`; });
  }
}
