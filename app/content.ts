export const company = "JARA Tech PVT. LTD.";
export const contact = {
  email: process.env.NEXT_PUBLIC_EMAIL?.trim(),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, ""),
  booking: process.env.NEXT_PUBLIC_BOOKING_URL?.trim(),
  linkedIn: process.env.NEXT_PUBLIC_LINKEDIN?.trim(),
};

export function copy(fr: boolean) {
  const t = (english: string, french: string) => (fr ? french : english);
  const url = (path = "") => (fr ? "/fr/" : "/") + path;
  const pages = [
    ["", t("Home", "Accueil")],
    ["work/", t("Work", "Projets")],
    ["services/", "Services"],
    ["about/", t("About", "À propos")],
    ["contact/", "Contact"],
  ];
  const types = [
    t("Website", "Site web"),
    t("Mobile app", "Appli mobile"),
    "SaaS",
    t("Dashboard", "Tableau de bord"),
  ];
  const projects = [
    [
      "Forma",
      0,
      t("Contemporary art gallery", "Galerie d’art contemporain"),
      t(
        "A visitor choosing an exhibition needs to see the art and check the dates. Forma puts one work in the spotlight and keeps the calendar a single tap away.",
        "Pour choisir une exposition, le visiteur veut voir les œuvres et vérifier les dates. Forma met en lumière une œuvre et garde le calendrier à portée de main.",
      ),
    ],
    [
      "Tempo",
      1,
      t("Live music & ticketing", "Concerts et billetterie"),
      t(
        "A fan can find a show in their city, compare dates and book a seat before the train arrives. The artist, venue and ticket button share one screen.",
        "Trouvez un concert dans votre ville, comparez les dates et réservez votre place. L’artiste, la salle et la réservation partagent un seul écran.",
      ),
    ],
    [
      "Frame",
      0,
      t("Design studio portfolio", "Portfolio de studio"),
      t(
        "A creative director can scan three very different projects at once. The quiet type and consistent grid leave the colour and movement to the work.",
        "Une direction artistique peut comparer trois projets à la fois. La grille régulière et la typographie discrète laissent la couleur aux œuvres.",
      ),
    ],
    [
      "Roam",
      1,
      t("Travel companion", "Carnet de voyage"),
      t(
        "At the gate, the boarding pass matters more than the next trip. Roam puts the flight, seat and code above everything else, ready to scan.",
        "À la porte, la carte d’embarquement est la priorité. Roam affiche le vol, le siège et le code à scanner en premier.",
      ),
    ],
    [
      "Mediwell",
      0,
      t("Clinic booking website", "Site de prise de rendez-vous"),
      t(
        "Patients can start with a speciality or a nearby clinic. Both paths lead to the same appointment calendar, keeping the choice of time and doctor together.",
        "Les patients choisissent une spécialité ou une clinique proche. Les deux parcours réunissent le choix du médecin et de l’horaire dans le même calendrier.",
      ),
    ],
    [
      "Pulse",
      3,
      t("SaaS analytics dashboard", "Tableau de bord SaaS"),
      t(
        "A product lead can check revenue, activity and retention for the same time period. One date control updates each chart so comparisons stay consistent.",
        "Les responsables produit peuvent suivre les revenus, l’activité et la rétention. Un filtre de dates commun permet de comparer tous les graphiques sur la même période.",
      ),
    ],
  ] as const;
  const services = [
    [
      "idea-strategy",
      t("Idea & Strategy", "Idée et stratégie"),
      t("Product discovery", "Découverte produit"),
      t(
        "We define who the product is for and which problem to solve first.",
        "Nous définissons le public et le premier problème à résoudre.",
      ),
      t("Discovery call|Research|MVP scope", "Entretien|Recherche|Périmètre du MVP"),
      t(
        "Bring a rough idea, a sketch or an existing product. We map the first release together and agree on what can wait.",
        "À partir de votre idée ou produit, nous précisons ensemble la première version et ce qui peut attendre.",
      ),
    ],
    [
      "ux",
      "UX",
      t("User experience", "Expérience utilisateur"),
      t(
        "We map the steps from a first visit to a completed task.",
        "Nous traçons le parcours de la première visite à l’action finale.",
      ),
      t("User flows|Wireframes|Prototype", "Parcours|Maquettes|Prototype"),
      t(
        "Try the main flow in a clickable prototype. We watch for missed steps and confusing labels before committing to screen designs.",
        "Testez les parcours principaux dans un prototype cliquable. Nous corrigeons les étapes manquantes et les libellés ambigus avant la conception graphique.",
      ),
    ],
    [
      "ui-brand",
      t("UI & Brand", "UI et identité"),
      t("Interface & identity", "Interface et identité"),
      t(
        "We give your product a consistent look across every screen.",
        "Nous harmonisons l’identité visuelle de tous vos écrans.",
      ),
      t("UI design|Brand identity|Design system", "Interface|Identité|Système de design"),
      t(
        "We choose typography, colours and imagery, then apply them to reusable components with loading, empty and error states.",
        "Nous déclinons les couleurs, la typographie et les images en composants réutilisables avec des états de chargement, de vide et d’erreur.",
      ),
    ],
    [
      "development",
      t("Development", "Développement"),
      "Frontend · Backend · API",
      t(
        "We build responsive interfaces and connect them to your data.",
        "Nous créons des interfaces adaptatives connectées à vos données.",
      ),
      "Frontend|Backend|API|CMS",
      t(
        "We turn the prototype into working pages and connect the tools you rely on. A preview environment lets your team try each feature on real devices.",
        "Nous réalisons les pages et intégrons vos outils. Votre équipe teste chaque fonctionnalité sur ses appareils dans un environnement de prévisualisation.",
      ),
    ],
    [
      "seo",
      "SEO",
      t("Search visibility", "Visibilité en ligne"),
      t(
        "We make your pages easy to find and understand in search.",
        "Nous facilitons la découverte de vos pages dans les moteurs de recherche.",
      ),
      t("Keywords|Content|Technical SEO", "Mots-clés|Contenu|SEO technique"),
      t(
        "We organise navigation around the questions customers ask, then check search previews, internal links and page indexing.",
        "Nous structurons la navigation selon les questions de vos clients, puis vérifions les aperçus, les liens et l’indexation.",
      ),
    ],
    [
      "security-speed",
      t("Security & Speed", "Sécurité et vitesse"),
      t("Performance and protection", "Performance et protection"),
      t(
        "We check load times, permissions and recovery plans.",
        "Nous vérifions les temps de chargement, les accès et la restauration.",
      ),
      t("Testing|Backups|Performance", "Tests|Sauvegardes|Performance"),
      t(
        "We test on slower connections, reduce heavy assets and review access to private features with your team.",
        "Nous testons les connexions lentes, allégeons les fichiers et vérifions les accès aux fonctions privées avec vous.",
      ),
    ],
    [
      "launch",
      t("Launch & Care", "Lancement et suivi"),
      t("Hosting and support", "Hébergement et support"),
      t(
        "We take the product live and plan for ongoing maintenance.",
        "Nous publions le produit et planifions sa maintenance.",
      ),
      t("Hosting|Updates|Support", "Hébergement|Mises à jour|Support"),
      t(
        "We agree on a release checklist, test the live site and walk your team through routine updates and support options.",
        "Nous préparons le lancement, testons le site en ligne et formons votre équipe aux mises à jour.",
      ),
    ],
    [
      "marketing-strategy",
      t("Marketing Strategy", "Stratégie marketing"),
      t("Growth after launch", "Croissance après lancement"),
      t(
        "We plan how to reach the people who will use your product.",
        "Nous préparons un plan pour atteindre vos futurs utilisateurs.",
      ),
      t("Audience|Channels|Analytics", "Public|Canaux|Mesures"),
      t(
        "We pick a channel, define a small campaign and decide which signals will tell us whether to expand it.",
        "Nous choisissons un canal et une campagne pilote, puis les indicateurs qui permettront de décider de la suite.",
      ),
    ],
  ];
  const faq = [
    [
      t("How much does a project cost?", "Combien coûte un projet ?"),
      t(
        "It depends on the features, integrations and design work. We’ll discuss the scope on a free call and send an itemised estimate.",
        "Le tarif dépend des fonctions, des intégrations et du design. Après un premier échange gratuit, nous préparons un devis détaillé.",
      ),
    ],
    [
      t("How long does it take?", "Quels sont les délais ?"),
      t(
        "A landing page and a full app have different timelines. Tell us your target date and we’ll map out a realistic first release.",
        "Une page et une application complète ont des délais différents. Indiquez votre date cible pour planifier la première version.",
      ),
    ],
    [
      t("Do you work with international clients?", "Travaillez-vous à l’international ?"),
      t(
        "Yes. Share your time zone when requesting a call so we can find a time that works for both teams.",
        "Oui. Indiquez votre fuseau horaire pour convenir d’un créneau commun.",
      ),
    ],
    [
      t("Can you add a chatbot to my website?", "Pouvez-vous intégrer un assistant ?"),
      t(
        "Yes. We can build a guided FAQ like this one or connect an AI assistant to approved company material.",
        "Oui. Nous pouvons créer une FAQ guidée comme celle-ci ou connecter une IA à vos documents validés.",
      ),
    ],
    [
      t("Do you offer support after launch?", "Proposez-vous un suivi après le lancement ?"),
      t(
        "Yes. We can agree on a plan for maintenance, monitoring, backups and new features before launch.",
        "Oui. Nous pouvons prévoir la maintenance, le suivi, les sauvegardes et les évolutions avant le lancement.",
      ),
    ],
  ];
  return {
    t,
    url,
    pages,
    types,
    projects,
    services,
    faq,
    book: t("Book a free call", "Réserver un appel"),
    message: t("Send a message", "Écrire un message"),
  };
}
