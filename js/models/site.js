/* Modèle : informations générales du site (pages, profil, intro). */
export const PAGES = [
  { href: "index.html", titre: "Accueil", id: "accueil" },
  { href: "projets.html", titre: "Projets", id: "projets" },
  { href: "competences.html", titre: "Compétences", id: "competences" },
  { href: "synthese.html", titre: "Synthèse E5", id: "synthese" },
  { href: "parcours.html", titre: "Parcours", id: "parcours" },
  { href: "stages.html", titre: "Stages", id: "stages" },
  { href: "veille.html", titre: "Veille", id: "veille" },
  { href: "contact.html", titre: "Contact", id: "contact" }
];

export const PROFIL = {
  nom: "Farba Niang",
  mention: "Portfolio BTS SIO option SLAM · Lycée La Tournelle",
  liens: [
    { titre: "LinkedIn", href: "https://www.linkedin.com/in/farba-niang-873676288/" },
    { titre: "GitHub", href: "https://github.com/27rb" }
  ]
};

// Contenu de l'intro « terminal » de l'accueil
export const INTRO = {
  commande: "php lancer_portfolio.php",
  etapes: [
    ["Connexion à la base de données", "OK"],
    ["Chargement des 10 projets", "OK"],
    ["Échauffement avant le match", "OK"],
    ["Mise à jour de la veille", "OK"],
    ["Recherche du café", "trouvé"]
  ],
  fin: "✓ Portfolio prêt. Bienvenue !",
  cleStockage: "intro-vue"
};
