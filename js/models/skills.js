/* Modèle : compétences techniques, outils, savoir-être et langues. */
/* Compétences techniques et personnelles. niveau : 1 notions, 2 intermédiaire, 3 opérationnel, 4 confirmé
   Niveaux donnés par Farba le 10/12/2026. Un 3e élément remplace le libellé (ex. niveau de langue). */
export const SKILLS = {
  tech: [
    ["SQL / MySQL", 3], ["Java", 3], ["Python", 3], ["HTML / CSS", 2], ["PHP", 2],
    ["UML / Merise", 2], ["Sécurité du code", 2], ["JavaScript", 1], ["Programmation objet", 1], ["Tests", 1]
  ],
  outils: [
    ["VS Code", 3], ["XAMPP / MAMP", 3], ["phpMyAdmin", 3], ["WordPress / CMS", 2], ["Netlify", 2],
    ["Suite Google", 2], ["Git / GitHub", 1], ["Trello", 1]
  ],
  systemes: [
    ["GLPI", 3], ["Windows Server", 2], ["Linux", 2], ["Virtualisation", 2], ["Réseau", 2],
    ["Suricata (IDS)", 2], ["Services DHCP", 1], ["Wireshark", 1]
  ],
  soft: [
    ["Travail en équipe", 4], ["Organisation et rigueur", 3], ["Communication", 3],
    ["Gestion du stress", 3], ["Adaptabilité", 3], ["Prise de décision", 3]
  ],
  langues: [["Français", 4, "Langue maternelle"], ["Anglais", 4, "C1"], ["Espagnol", 2]]
};
export const LEVELS = ["", "Notions", "Intermédiaire", "Opérationnel", "Confirmé"];
