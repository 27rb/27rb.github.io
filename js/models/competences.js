/* Modèle : les six compétences du bloc 1 de l'épreuve E5. */
export const COMPETENCES = [
  { id: "c1", court: "Patrimoine informatique", long: "Gérer le patrimoine informatique",
    detail: "Recenser les ressources numériques, gérer les habilitations, les sauvegardes et la continuité de service." },
  { id: "c2", court: "Incidents et assistance", long: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
    detail: "Collecter, suivre et orienter les demandes ; traiter les demandes sur les services réseau, système et applicatifs." },
  { id: "c3", court: "Présence en ligne", long: "Développer la présence en ligne de l'organisation",
    detail: "Valoriser l'image de l'organisation sur le web, référencer ses services, faire évoluer un site exploitant ses données." },
  { id: "c4", court: "Mode projet", long: "Travailler en mode projet",
    detail: "Analyser les objectifs d'un projet, planifier les activités, suivre les indicateurs et analyser les écarts." },
  { id: "c5", court: "Mise à disposition d'un service", long: "Mettre à disposition des utilisateurs un service informatique",
    detail: "Tester, déployer un service et accompagner les utilisateurs dans sa prise en main." },
  { id: "c6", court: "Développement professionnel", long: "Organiser son développement professionnel",
    detail: "Mettre en place son environnement d'apprentissage, faire de la veille, gérer son identité professionnelle." }
];

export const competenceParId = (id) => COMPETENCES.find(c => c.id === id);
