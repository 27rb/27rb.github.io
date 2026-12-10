/* Point d'entrée du site (architecture MVC en JavaScript, sans bibliothèque).
   Chaque page HTML indique son nom dans <body data-page="...">.
   Le contrôleur commun (navigation, pied de page, transitions) s'exécute partout,
   puis le contrôleur propre à la page.

   js/models/       les données (projets, compétences, synthèse, veille…)
   js/views/        les fonctions qui fabriquent le HTML à partir des données
   js/controllers/  la logique : lit les modèles, appelle les vues, gère les clics et le défilement */
import { watch, counters, runFx } from "./core/effects.js";
import { LayoutController } from "./controllers/LayoutController.js";
import { AccueilController } from "./controllers/AccueilController.js";
import { ProjetsController } from "./controllers/ProjetsController.js";
import { CompetencesController } from "./controllers/CompetencesController.js";
import { SyntheseController } from "./controllers/SyntheseController.js";
import { ParcoursController } from "./controllers/ParcoursController.js";
import { StagesController } from "./controllers/StagesController.js";
import { VeilleController } from "./controllers/VeilleController.js";

const ROUTES = {
  accueil: AccueilController,
  projets: ProjetsController,
  competences: CompetencesController,
  synthese: SyntheseController,
  parcours: ParcoursController,
  stages: StagesController,
  veille: VeilleController
};

const page = document.body.dataset.page;
new LayoutController(page).init();
const Controleur = ROUTES[page];
if (Controleur) new Controleur().init();

counters();
watch();
runFx();
