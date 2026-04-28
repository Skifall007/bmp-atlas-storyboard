// BMP Atlas Data
// Données des 48 patterns de business models organisés en 7 groupes

window.GROUPS = [
  {
    id: "revenus",
    index: "01",
    name: "Revenus",
    description: "Revenus & tarification d'usage",
    question: "Comment l'argent entre-t-il dans l'organisation ?",
    accent: "#ec7e6e",
  },
  {
    id: "prix",
    index: "02",
    name: "Prix",
    description: "Positionnement & accessibilité",
    question: "Comment le prix positionne-t-il l'offre ?",
    accent: "#f5a623",
  },
  {
    id: "canaux",
    index: "03",
    name: "Canaux",
    description: "Canaux & distribution",
    question: "Comment la valeur arrive-t-elle au client ?",
    accent: "#7ed321",
  },
  {
    id: "relation",
    index: "04",
    name: "Relation",
    description: "Relation client & valeur perçue",
    question: "Comment la relation se stabilise-t-elle ?",
    accent: "#4a90e2",
  },
  {
    id: "contribution",
    index: "05",
    name: "Contribution",
    description: "Contribution & ouverture",
    question: "Comment la communauté contribue-t-elle ?",
    accent: "#9013fe",
  },
  {
    id: "ressources",
    index: "06",
    name: "Ressources",
    description: "Actifs, ressources & données",
    question: "Comment les ressources sont-elles valorisées ?",
    accent: "#50e3c2",
  },
  {
    id: "plateformes",
    index: "07",
    name: "Plateformes",
    description: "Plateformes & écosystèmes",
    question: "Comment les acteurs collaborent-ils ?",
    accent: "#bd10e0",
  },
];

window.PATTERNS = [
  // Revenus (01)
  { id: "r1", group: "revenus", name: "Freemium", category: "Revenu" },
  { id: "r2", group: "revenus", name: "Abonnement", category: "Revenu" },
  { id: "r3", group: "revenus", name: "Paiement à l'usage", category: "Revenu" },
  { id: "r4", group: "revenus", name: "Commissions", category: "Revenu" },
  { id: "r5", group: "revenus", name: "Publicité", category: "Revenu" },
  { id: "r6", group: "revenus", name: "Vente directe", category: "Revenu" },
  { id: "r7", group: "revenus", name: "Sponsoring", category: "Revenu" },
  { id: "r8", group: "revenus", name: "Données", category: "Revenu" },
  { id: "r9", group: "revenus", name: "Octroi de licence", category: "Revenu" },
  { id: "r10", group: "revenus", name: "Bundling", category: "Revenu" },

  // Prix (02)
  { id: "p1", group: "prix", name: "Prix fixe", category: "Tarification" },
  { id: "p2", group: "prix", name: "Prix dynamique", category: "Tarification" },
  { id: "p3", group: "prix", name: "Versioning", category: "Tarification" },
  { id: "p4", group: "prix", name: "Prix de pénétration", category: "Tarification" },
  { id: "p5", group: "prix", name: "Discrimination tarifaire", category: "Tarification" },

  // Canaux (03)
  { id: "c1", group: "canaux", name: "Direct-to-consumer", category: "Distribution" },
  { id: "c2", group: "canaux", name: "Marketplace", category: "Distribution" },
  { id: "c3", group: "canaux", name: "Revendeur", category: "Distribution" },
  { id: "c4", group: "canaux", name: "Partenariat", category: "Distribution" },
  { id: "c5", group: "canaux", name: "Franchise", category: "Distribution" },
  { id: "c6", group: "canaux", name: "Distribution sélective", category: "Distribution" },
  { id: "c7", group: "canaux", name: "E-commerce", category: "Distribution" },

  // Relation (04)
  { id: "rel1", group: "relation", name: "Self-service", category: "Engagement" },
  { id: "rel2", group: "relation", name: "Communauté", category: "Engagement" },
  { id: "rel3", group: "relation", name: "Support client", category: "Engagement" },
  { id: "rel4", group: "relation", name: "Fidélité", category: "Engagement" },
  { id: "rel5", group: "relation", name: "Gamification", category: "Engagement" },
  { id: "rel6", group: "relation", name: "Contenus exclusifs", category: "Engagement" },
  { id: "rel7", group: "relation", name: "Personnalisation", category: "Engagement" },

  // Contribution (05)
  { id: "cont1", group: "contribution", name: "Open source", category: "Collaboration" },
  { id: "cont2", group: "contribution", name: "Crowdsourcing", category: "Collaboration" },
  { id: "cont3", group: "contribution", name: "Co-création", category: "Collaboration" },
  { id: "cont4", group: "contribution", name: "User-generated content", category: "Collaboration" },
  { id: "cont5", group: "contribution", name: "Ambassadeurs", category: "Collaboration" },
  { id: "cont6", group: "contribution", name: "Partenaires technologiques", category: "Collaboration" },

  // Ressources (06)
  { id: "ress1", group: "ressources", name: "Propriété physique", category: "Actifs" },
  { id: "ress2", group: "ressources", name: "Propriété intellectuelle", category: "Actifs" },
  { id: "ress3", group: "ressources", name: "Données propriétaires", category: "Actifs" },
  { id: "ress4", group: "ressources", name: "Réseau d'utilisateurs", category: "Actifs" },
  { id: "ress5", group: "ressources", name: "Infrastructure", category: "Actifs" },
  { id: "ress6", group: "ressources", name: "Talent", category: "Actifs" },
  { id: "ress7", group: "ressources", name: "Actifs immatériels", category: "Actifs" },

  // Plateformes (07)
  { id: "plat1", group: "plateformes", name: "Écosystème ouvert", category: "Réseau" },
  { id: "plat2", group: "plateformes", name: "Plateforme fermée", category: "Réseau" },
  { id: "plat3", group: "plateformes", name: "Effet réseau", category: "Réseau" },
  { id: "plat4", group: "plateformes", name: "APIs tierces", category: "Réseau" },
  { id: "plat5", group: "plateformes", name: "Intégration verticale", category: "Réseau" },
  { id: "plat6", group: "plateformes", name: "Supply chain collaborative", category: "Réseau" },
];
