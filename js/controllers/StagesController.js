/* Contrôleur de la page Stages : compte à rebours avant le stage de 2e année. */
import { $ } from "../core/dom.js";

export class StagesController {
  init() {
    const cd = $("#countdown");
    if (!cd) return;
    const cible = new Date(cd.dataset.date).getTime();
    const tick = () => {
      const ms = cible - Date.now();
      if (ms <= 0) { cd.innerHTML = "<p>Le stage a commencé.</p>"; return; }
      $("[data-cd=d]", cd).textContent = Math.floor(ms / 864e5);
      $("[data-cd=h]", cd).textContent = String(Math.floor(ms / 36e5) % 24).padStart(2, "0");
      $("[data-cd=m]", cd).textContent = String(Math.floor(ms / 6e4) % 60).padStart(2, "0");
    };
    tick();
    setInterval(tick, 30000);
  }
}
