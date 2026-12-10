/* Modèle : les projets du portfolio. cat : dev | reseau | cyber | stage
   [À CONFIRMER] = information à vérifier (affichée en orange). */
export const PROJECTS = [
  {
    id: "ticket", titre: "Ticket'Tournelle", cat: "dev", statut: "Réalisé", logo: "assets/img/logo-ticket-tournelle.svg",
    cadre: "Atelier de professionnalisation, BTS SIO 2e année, en binôme",
    periode: "18/09/26 au 04/12/26",
    resume: "Plateforme web de déclaration et de suivi des incidents techniques du lycée La Tournelle : les utilisateurs signalent un problème, les référents-techniciens le traitent et les administrateurs pilotent l'ensemble.",
    points: [
      "Rédaction du cahier des charges, puis application PHP en architecture MVC reliée à MySQL",
      "Quatre rôles : utilisateur, référent-technicien, administrateur et super-administrateur",
      "Cycle de vie d'un ticket : nouveau, pris en charge, escaladé, en attente, résolu, clôturé, avec priorité qui monte selon le nombre d'avis",
      "File des tickets en liste ou en Kanban (glisser-déposer), tableau de bord mensuel, calendrier et export CSV",
      "FAQ des premiers gestes, QR code par salle pour déclarer un incident, interface en français et en anglais",
      "Sécurité : double authentification (TOTP), requêtes préparées, jetons CSRF, mots de passe hachés, contrôle des pièces jointes, journal des actions",
      "Scripts de déploiement : installation, pare-feu, certificat HTTPS, sauvegarde et restauration"
    ],
    role: "Développement full stack, en binôme avec Mayron Mendes Correia",
    stack: ["PHP", "MySQL", "PDO", "JavaScript", "HTML", "Apache"],
    comps: ["c2", "c4", "c5"],
    images: ["assets/img/tt-dashboard.jpg", "assets/img/tt-kanban.jpg", "assets/img/tt-ticket.jpg", "assets/img/tt-nouveau.jpg"],
    code: { fichier: "TicketController.php", lignes: [
      "<?php",
      "$ticket = new Ticket($salle, $type);",
      "$ticket->priorite = calculer($avis);",
      "if ($ticket->enregistrer()) {",
      "    notifier($tech, \"Nouveau ticket\");",
      "}"
    ] },
    traces: [{ label: "Dépôt GitHub (publié à la mise en ligne)", href: "#", todo: true }]
  },
  {
    id: "jo2028", titre: "Site web des JO 2028", cat: "dev", statut: "Réalisé",
    cadre: "Projet E6, client léger, BTS SIO SLAM",
    periode: "28/09/26 au 15/10/26",
    resume: "Application web PHP / MySQL autour des Jeux olympiques de Los Angeles 2028 : à partir d'une base de données, de maquettes et de schémas UML, développement des pages publiques et des modules d'administration.",
    points: [
      "Cahier des charges technique",
      "Base de données : athlètes, pays, sports, épreuves, lieux, résultats",
      "Espace administrateur pour ajouter, modifier et supprimer les données",
      "Organisation du travail en Kanban sur Trello"
    ],
    role: "Conception et développement",
    stack: ["PHP", "MySQL", "UML", "Merise", "Trello"],
    comps: ["c3", "c4", "c5"],
    traces: [{ label: "Dépôt GitHub", href: "https://github.com/27rb/JO2028" }]
  },
  {
    id: "cartes", titre: "Gestion des cartes grises", cat: "dev", statut: "En cours",
    cadre: "Projet E6, client lourd, BTS SIO SLAM",
    periode: "26/11/26 au 05/02/27",
    resume: "Application Java de gestion des cartes grises pour une préfecture fictive, à partir d'un cahier des charges.",
    points: ["Lecture et analyse du cahier des charges", "Application de bureau en Java reliée à une base de données"],
    role: "Conception et développement",
    stack: ["Java", "SQL"],
    comps: ["c4", "c5"],
    traces: [{ label: "Dépôt GitHub", href: "https://github.com/27rb/-java-carte-grise-niang_farba" }]
  },
  {
    id: "manga", titre: "MangaWorldo", cat: "dev", statut: "Réalisé",
    cadre: "TD PHP et bases de données, BTS SIO 2e année",
    periode: "17/09/26",
    resume: "Application de gestion d'une bibliothèque de mangas en PHP, reliée à une base MySQL d'auteurs et d'œuvres.",
    points: [
      "Auteurs : affichage, ajout, modification et suppression (CRUD)",
      "Œuvres : consultation de la liste",
      "Connexion PDO centralisée dans un fichier de configuration"
    ],
    role: "Développement",
    stack: ["PHP", "PDO", "MySQL", "HTML", "CSS"],
    comps: ["c5"],
    traces: []
  },
  {
    id: "disney", titre: "Page d'accueil Disney+", cat: "dev", statut: "Réalisé",
    cadre: "Exercice d'intégration, BTS SIO 1re année",
    periode: "Févr. à mars 2026",
    resume: "Intégration de la page d'accueil de Disney+ en HTML, CSS et JavaScript, avec des animations, pour travailler l'intégration d'une maquette et le responsive design.",
    points: ["Mise en page responsive", "Animations en JavaScript", "Menu adapté au mobile"],
    role: "Intégration front-end",
    stack: ["HTML", "CSS", "JavaScript"],
    comps: ["c3"],
    traces: []
  },
  {
    id: "madsi", titre: "Projet MADSI", cat: "reseau", statut: "Réalisé",
    cadre: "Projet réseau, BTS SIO 1re année",
    periode: "Déc. 2025 à févr. 2026",
    resume: "Conception d'une architecture réseau multisite pour une entreprise fictive, avec segmentation en VLAN et routage entre les sites.",
    points: [
      "Maquette sous GNS3 : VLAN, plan d'adressage IP, règles de nommage",
      "Routage entre les sites",
      "Configuration des services DHCP et DNS",
      "Tests de connectivité et restitution orale"
    ],
    role: "Administration réseau (mise en situation)",
    stack: ["GNS3", "Cisco", "VLAN", "DHCP", "DNS"],
    comps: ["c1", "c4", "c5"],
    traces: []
  },
  {
    id: "mallet", titre: "Fondation Mallet", cat: "reseau", statut: "Réalisé",
    cadre: "Projet systèmes, BTS SIO 1re année",
    periode: "Sept. à nov. 2025",
    resume: "Mise en place de l'administration réseau d'une fondation : domaine Windows, gestion des utilisateurs et attribution des droits selon les services.",
    points: [
      "Machine virtuelle sous VMware Workstation",
      "Windows Server 2025 : Active Directory, DHCP, DNS",
      "Utilisateurs, groupes et unités d'organisation",
      "Stratégies de groupe (GPO) et droits d'accès"
    ],
    role: "Administration systèmes (mise en situation)",
    stack: ["Windows Server", "Active Directory", "GPO", "VMware"],
    comps: ["c1", "c2", "c5"],
    traces: []
  },
  {
    id: "versailles", titre: "Mairie de Versailles · GLPI", cat: "reseau", statut: "Réalisé",
    cadre: "Projet fictif, BTS SIO 1re année",
    periode: "Mars à mai 2026",
    resume: "Gestion du parc informatique de la mairie avec GLPI : inventaire des équipements et suivi des demandes d'intervention, au lieu d'incidents traités par téléphone.",
    points: [
      "Installation d'une machine Debian et de GLPI",
      "Inventaire du parc informatique",
      "Cycle de vie d'un ticket, délais de prise en charge et de résolution (SLA)"
    ],
    role: "Technicien support (mise en situation)",
    stack: ["GLPI", "Debian", "Apache", "MariaDB"],
    comps: ["c1", "c2", "c5"],
    traces: []
  },
  {
    id: "suricata", titre: "Suricata sur Ubuntu Server", cat: "cyber", statut: "Réalisé",
    cadre: "Exposé oral individuel, BTS SIO 1re année",
    periode: "Avril 2026",
    resume: "Présentation de Suricata, outil libre de détection et de prévention d'intrusion (IDS / IPS), et de son installation sur un serveur Ubuntu.",
    points: [
      "Rôle d'un IDS / IPS et analyse du trafic réseau",
      "Fonctionnement : capture des paquets, comparaison à des règles, alertes",
      "Installation et configuration pas à pas sur Ubuntu Server"
    ],
    role: "Seul : recherche, installation et présentation",
    stack: ["Suricata", "IDS / IPS", "Ubuntu Server"],
    comps: ["c1", "c6"],
    traces: []
  },
  {
    id: "hagestion", titre: "Organisation et suivi de chantier", cat: "stage", statut: "Réalisé", logo: "assets/img/logo-ha-renovation.png",
    cadre: "Stage de 1re année, H.A Rénovation",
    periode: "1er juin au 26 juin 2026",
    resume: "Mise en place d'outils partagés pour organiser une équipe d'une dizaine d'ouvriers, et suivi d'un chantier de rénovation de bout en bout.",
    points: [
      "Agenda partagé Google Agenda avec un code couleur par chantier",
      "Suivi des actions dans Google Tasks (relances, commandes, rendez-vous)",
      "Planification, affectation des ouvriers et gestion des imprévus",
      "Documents administratifs, e-mails et comptes rendus au gérant"
    ],
    role: "Assistant du gérant, gestion de projet",
    stack: ["Google Agenda", "Google Tasks", "Gestion de projet"],
    comps: ["c4", "c5", "c6"],
    traces: [{ label: "Rapport de stage", href: "docs/rapport-stage-ha-renovation.pdf" }]
  }
];

export const CATEGORIES = { dev: "Développement", reseau: "Réseaux et systèmes", cyber: "Cybersécurité", stage: "Stage" };
export const indexDuProjet = (id) => PROJECTS.findIndex(p => p.id === id);
