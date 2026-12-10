/* Tableau de synthèse E5 (périodes validées par Farba). */
export const SYNTHESE = [
  { groupe: "Réalisations en cours de formation" },
  { titre: "Projet Fondation Mallet : Windows Server, AD, DHCP, DNS, GPO", periode: "10/09/25 au 27/11/25", comps: ["c1", "c2", "c5"], projet: "mallet" },
  { titre: "Projet MADSI : architecture réseau sous GNS3 (VLAN, adressage, routage), DHCP et DNS", periode: "04/12/25 au 18/02/26", comps: ["c1", "c4", "c5"], projet: "madsi" },
  { titre: "TP Disney+ (HTML, CSS, JavaScript)", periode: "18/02/26 au 11/03/26", comps: ["c3"], projet: "disney" },
  { titre: "Projet Mairie de Versailles : GLPI, parc informatique, cycle de vie des tickets", periode: "11/03/26 au 06/05/26", comps: ["c1", "c2", "c5"], projet: "versailles" },
  { titre: "Exposé Suricata : IDS / IPS sur Ubuntu Server (individuel)", periode: "04/26", comps: ["c1", "c6"], projet: "suricata" },
  { titre: "TD MangaWorldo : application PHP / PDO / MySQL", periode: "17/09/26", comps: ["c5"], projet: "manga" },
  { titre: "Portfolio et veille technologique (IA et sport de haut niveau)", periode: "12/26 à ce jour", comps: ["c3", "c6"] },
  { titre: "Projet Ticket'Tournelle (en binôme) : cahier des charges, conception, développement d'une solution de gestion d'incidents", periode: "18/09/26 au 04/12/26", comps: ["c2", "c4", "c5"], projet: "ticket" },
  { titre: "Application E6 client léger PHP : JO 2028", periode: "28/09/26 au 15/10/26", comps: ["c3", "c4", "c5"], projet: "jo2028" },
  { titre: "Application E6 client lourd Java : cartes grises", periode: "26/11/26 au 05/02/27", comps: ["c4", "c5"], projet: "cartes" },
  { groupe: "Réalisations en milieu professionnel, 1re année · H.A Rénovation" },
  { titre: "Organisation d'une équipe : agenda partagé et suivi des tâches", periode: "01/06/26 au 05/06/26", comps: ["c5", "c6"], projet: "hagestion" },
  { titre: "Gestion d'un projet de rénovation chez un particulier : cadrage, planification, suivi", periode: "08/06/26 au 26/06/26", comps: ["c4", "c6"], projet: "hagestion" },
  { groupe: "Réalisations en milieu professionnel, 2e année · AMZEY Formation" },
  { titre: "Stage du 04/01/27 au 05/02/27 : réalisations à venir", periode: "04/01/27 au 05/02/27", comps: [] }
];

/* Réalisations (sans les lignes de titre) et total par compétence */
export const realisations = () => SYNTHESE.filter(r => !r.groupe);
export const totalPourCompetence = (id) => realisations().filter(r => r.comps.includes(id)).length;
