const tiers = [
  { id: "base", name: "Base" },
  { id: "team", name: "Team" },
  { id: "pro", name: "Pro" },
];

const offers = {
  "app-digital-products": {
    it: [
      { outcome: "Prototipo cliccabile", description: "Prova il percorso principale prima di investire nello sviluppo.", includes: ["Mappa del flusso", "Schermate chiave", "Prototipo da condividere"] },
      { outcome: "Prima versione dell’app", description: "Metti la funzione principale in mano ai primi utenti.", includes: ["Prototipo e design dell’interfaccia", "Sviluppo web o desktop", "Test e consegna della prima versione"] },
      { outcome: "App con più flussi", description: "Per un prodotto che richiede più funzioni o si collega a sistemi esistenti.", includes: ["Progettazione dei flussi concordati", "Sviluppo e integrazioni", "Test e passaggio di consegne"] },
    ],
    en: [
      { outcome: "Clickable prototype", description: "Try the main user flow before investing in development.", includes: ["User flow map", "Key screens", "Shareable prototype"] },
      { outcome: "First app release", description: "Put the core feature in the hands of your first users.", includes: ["Prototype and interface design", "Web or desktop development", "Testing and first release handover"] },
      { outcome: "App with multiple flows", description: "For products with several features or connections to existing systems.", includes: ["Design of the agreed user flows", "Development and integrations", "Testing and handover"] },
    ],
  },
  "web-development-cms": {
    it: [
      { outcome: "Sito vetrina", description: "Presenta il tuo lavoro e dai alle persone un modo per contattarti.", includes: ["Design e sviluppo responsive", "Pagine essenziali", "Metadati per la ricerca"] },
      { outcome: "Sito con CMS", description: "Aggiorna progetti, servizi o articoli in autonomia.", includes: ["Sviluppo del sito", "Modelli di contenuto nel CMS", "Guida per pubblicare gli aggiornamenti"] },
      { outcome: "Sito con integrazioni", description: "Collega il sito agli strumenti che il tuo team usa già.", includes: ["Architettura delle pagine su misura", "CMS e integrazioni concordate", "Test e supporto al lancio"] },
    ],
    en: [
      { outcome: "Business website", description: "Show your work and give visitors a way to get in touch.", includes: ["Responsive design and development", "Essential pages", "Search metadata"] },
      { outcome: "Website with a CMS", description: "Update projects, services or articles yourself.", includes: ["Website development", "CMS content models", "Guide to publishing updates"] },
      { outcome: "Website with integrations", description: "Connect your site to the tools your team already uses.", includes: ["Custom page architecture", "CMS and agreed integrations", "Testing and launch support"] },
    ],
  },
  "ux-research-prototyping": {
    it: [
      { outcome: "Revisione di un flusso", description: "Individua gli ostacoli in un percorso come iscrizione o acquisto.", includes: ["Analisi delle schermate", "Problemi ordinati per priorità"] },
      { outcome: "Ricerca e prototipo", description: "Prova un percorso alternativo quando quello attuale crea attrito.", includes: ["Ricerca con utenti", "Wireframe e prototipo cliccabile"] },
      { outcome: "Test del prototipo", description: "Osserva come le persone usano il prototipo e decidi cosa cambiare.", includes: ["Sessioni di test", "Revisione del prototipo e priorità"] },
    ],
    en: [
      { outcome: "User flow review", description: "Find friction in an existing flow such as signup or checkout.", includes: ["Screen review", "Prioritised issues"] },
      { outcome: "Research and prototyping", description: "Try a different route through a task users find difficult.", includes: ["User research", "Wireframes and clickable prototype"] },
      { outcome: "Prototype testing", description: "Observe how people use your prototype and decide what to change.", includes: ["Usability sessions", "Prototype revisions and priorities"] },
    ],
  },
  "landing-pages-3d-web-experiences": {
    it: [
      { outcome: "Landing di lancio", description: "Una pagina dedicata a un prodotto, evento o servizio.", includes: ["Design responsive", "Contatto, prenotazione o iscrizione"] },
      { outcome: "Landing interattiva", description: "Mostra come funziona un prodotto o guida il pubblico durante una campagna.", includes: ["Sequenza di sezioni e interazioni", "Sviluppo e verifica su mobile"] },
      { outcome: "Esperienza web 3D", description: "Fai esplorare al pubblico un oggetto o un ambiente nel browser.", includes: ["Direzione dell’esperienza", "Integrazione 3D o WebGL", "Test su più schermi"] },
    ],
    en: [
      { outcome: "Launch landing page", description: "One page for a product, event or service.", includes: ["Responsive design", "Contact, booking or signup action"] },
      { outcome: "Interactive landing page", description: "Show how a product works or guide visitors through a campaign.", includes: ["Page sequence and interactions", "Development and mobile checks"] },
      { outcome: "3D web experience", description: "Let visitors explore an object or environment in the browser.", includes: ["Experience direction", "3D or WebGL integration", "Testing across screen sizes"] },
    ],
  },
  "brand-identity-graphic-design": {
    it: [
      { outcome: "Identità essenziale", description: "Dai al brand una base visiva da usare fin da subito.", includes: ["Logo, colori e tipografia", "Indicazioni d’uso"] },
      { outcome: "Identità e kit di lancio", description: "Porta la nuova identità sui materiali con cui ti presenti.", includes: ["Identità e guida", "Materiali digitali o stampati concordati"] },
      { outcome: "Sistema visivo completo", description: "Coordina il brand sui supporti che il team usa ogni giorno.", includes: ["Linee guida estese", "Template e applicazioni concordate", "Consegna dei file al team"] },
    ],
    en: [
      { outcome: "Core brand identity", description: "Give your brand a visual foundation you can use straight away.", includes: ["Logo, colours and type", "Usage guidance"] },
      { outcome: "Identity and launch kit", description: "Bring your new identity to the materials you launch with.", includes: ["Identity and brand guide", "Agreed digital or print materials"] },
      { outcome: "Complete visual system", description: "Keep the brand consistent across the formats your team uses.", includes: ["Extended brand guidelines", "Agreed templates and applications", "File handover"] },
    ],
  },
  "digital-project-consultation-and-support-in-development": {
    it: [
      { outcome: "Revisione del progetto", description: "Metti in ordine le priorità e decidi da dove partire.", includes: ["Revisione del materiale", "Prossimi passi"] },
      { outcome: "Piano per la prossima versione", description: "Chiarisci cosa entra nel prossimo rilascio del tuo sito o della tua app.", includes: ["Definizione del perimetro", "Priorità di design e sviluppo"] },
      { outcome: "Supporto durante lo sviluppo", description: "Per un progetto avviato con una parte da seguire nel tempo.", includes: ["Attività concordate", "Revisione delle consegne e passaggio di consegne"] },
    ],
    en: [
      { outcome: "Project review", description: "Set priorities and decide where to start.", includes: ["Review of existing material", "Next steps"] },
      { outcome: "Next release plan", description: "Decide what goes into the next release of your site or app.", includes: ["Project scope", "Design and development priorities"] },
      { outcome: "Development support", description: "Get ongoing help with part of a project already underway.", includes: ["Agreed work", "Review and handover"] },
    ],
  },
};

const sectionCopy = {
  it: {
    title: "Pacchetti su preventivo",
    intro: "Scegli da dove partire. Nel preventivo definiamo cosa consegno, tempi e costo.",
  },
  en: {
    title: "Project packages by quote",
    intro: "Choose a starting point. The quote sets out deliverables, timing and cost.",
  },
};

export function getServicePackages(locale, slug) {
  const plans = offers[slug]?.[locale];
  if (!plans) return null;

  return {
    ...sectionCopy[locale],
    plans: plans.map((plan, index) => ({
      ...plan,
      name: tiers[index].name,
      id: `${slug}-${tiers[index].id}`,
    })),
  };
}

export function findServicePackage(locale, id) {
  return Object.keys(offers)
    .flatMap((slug) => getServicePackages(locale, slug).plans)
    .find((plan) => plan.id === id);
}
