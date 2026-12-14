import { computed } from "vue";
import { projects } from "../data/projects.js";
import { findServicePackage } from "../data/servicePackages.js";
import { services, otherServices } from "../data/services.js";

import { defaultLocale, locales, localizedPath } from "./paths.js";

export { localizedPath } from "./paths.js";

const socialRates = {
  "social-8": { monthlyEuro: 577.5, posts: 5, carousels: 2, reels: 1, campaigns: 0, report: false },
  "social-12": { monthlyEuro: 885.5, posts: 6, carousels: 4, reels: 2, campaigns: 1, report: true },
  "social-20": { monthlyEuro: 1501.5, posts: 10, carousels: 6, reels: 4, campaigns: 2, report: true },
};

export const messages = {
  it: {
    nav: { home: "Home", projects: "Progetti", about: "Chi siamo", contact: "Contatti", cta: "Contattami" },
    common: {
      bookCall: "Prenota una call di 15 min",
      connect: "Parliamone",
      services: "Servizi",
      home: "Home",
      selectedProjects: "Progetti selezionati",
      otherIdeas: "Hai in mente qualcos'altro?",
      relatedTitle: "Cerchi un altro servizio?",
      relatedText: "Ecco alcune soluzioni che potrebbero esserti utili.",
      lookAtThese: "Oppure guarda anche questi servizi",
      viewProject: "Visita il progetto",
      close: "Chiudi anteprima immagine",
      prev: "Immagine precedente",
      next: "Immagine successiva",
      lightboxHint: "Clicca fuori o premi Esc per chiudere",
      discoverMore: "Scopri di più",
      projectPreview: "Anteprima del progetto",
      projectStudy: "Caso studio",
    },
    home: {
      usp: "App, prodotti digitali e identità visive",
      hero: "Sono Nicoletta. Progetto e sviluppo app web e desktop, da strumenti interni per piccoli team a prodotti che puoi scaricare. Realizzo anche siti web e identità visive.",
      why: "Design e sviluppo per app, siti e brand",
      projects: "Progetti selezionati",
    },
    packages: {
      title: "Pacchetti per il tuo progetto",
      intro: "Una pagina per il lancio, un sito da aggiornare in autonomia o una prima versione della tua app. Ti preparo un preventivo in base a cosa serve al progetto.",
      contact: "Chiedi un preventivo",
      selected: "Hai selezionato il pacchetto",
      plans: [
        {
          id: "base",
          name: "Base",
          outcome: "Una landing page pronta al lancio",
          description: "Per presentare un servizio, raccogliere richieste o promuovere un evento.",
          includes: ["Design e sviluppo di una pagina responsive", "Modulo contatti o link di prenotazione", "Titolo e descrizione per i motori di ricerca"],
        },
        {
          id: "team",
          name: "Team",
          outcome: "Un sito che il tuo team può aggiornare",
          description: "Per chi ha più pagine da pubblicare e contenuti che cambiano nel tempo.",
          includes: ["Struttura e design delle pagine principali", "Sviluppo del sito e configurazione del CMS", "Guida per aggiornare testi e immagini"],
        },
        {
          id: "pro",
          name: "Pro",
          outcome: "Una prima versione della tua app",
          description: "Per trasformare un’idea in un’app web o desktop da far provare alle persone che la useranno.",
          includes: ["Flussi principali e prototipo cliccabile", "Sviluppo delle funzioni concordate", "Test dei flussi e consegna della prima versione"],
        },
      ],
    },
    servicePage: {
      overview: "Come lavoro",
      includes: "Cosa include",
      related: "Altri servizi",
      viewPackages: "Vedi pacchetti e prezzi",
      viewQuotePackages: "Vedi i pacchetti",
    },
    socialPackages: {
      title: "Pacchetti social",
      intro: "Tre pacchetti mensili. Piano editoriale, testi e fotografo professionista inclusi.",
      priceFrom: "Da",
      period: "/ mese",
      recommended: "Consigliato",
      notesTitle: "Da sapere",
      notes: ["Il budget pubblicitario su Meta resta a parte.", "Confermo prezzo e sessioni fotografiche nel preventivo."],
      customTitle: "Ti servono solo reel o un mix diverso?",
      customText: "Dimmi quali contenuti ti servono e con che frequenza. Ti preparo un preventivo su misura.",
      customCta: "Chiedi un preventivo su misura",
      labels: { posts: "Post statici", carousels: "Caroselli", reels: "Reel", campaigns: "Campagne Meta gestite", report: "Report mensile", yes: "Sì", no: "No" },
      plans: [
        { id: "social-8", name: "Base", outcome: "8 contenuti", description: "Per far conoscere un servizio o un prodotto." },
        { id: "social-12", name: "Team", outcome: "12 contenuti", description: "Per alternare servizi, dietro le quinte e novità." },
        { id: "social-20", name: "Pro", outcome: "20 contenuti", description: "Per seguire un lancio o più campagne insieme." },
      ],
    },
    appService: {
      processTitle: "Come lavoro sulla tua app",
      steps: [
        { title: "Definisco il flusso", text: "Partiamo da un compito preciso. Per esempio, creare un progetto e assegnargli le prime attività. Da lì capiamo quali schermate servono nella prima versione." },
        { title: "Preparo un prototipo", text: "Con un prototipo cliccabile puoi provare il percorso, valutare le schermate e capire dove le persone esitano prima di passare allo sviluppo." },
        { title: "Sviluppo una versione da provare", text: "Porto il flusso nel browser o in un’app desktop. Sulla prima versione puoi raccogliere riscontri e decidere quali parti migliorare." },
      ],
      workTitle: "Tre app che ho progettato",
      examples: {
        "camelot-floor": "Un’app Windows per DJ. Scegli come sta rispondendo la pista e la ruota di Camelot suggerisce le tonalità per il prossimo mix.",
        "noboard-local-first-task-management-desktop-app": "Un’app desktop in fase di test per organizzare clienti, progetti e attività. Conserva i dati sul dispositivo e puoi usarla senza account.",
        "the-secret-garden-ux-ui-onboarding-frontend-application": "Un progetto su come si comincia a usare un’app. Ho progettato i primi passaggi e li ho sviluppati in una versione portatile per Windows.",
      },
      contact: "Parliamo della tua app",
      seoDescription: "Progetto e sviluppo app web, app desktop e strumenti interni. Scopri come lavoro su flussi, prototipi e prime versioni, con tre progetti di KLYK Studio.",
    },
    about: {
      h1: "Nicoletta Pelosi, founder di KLYK Studio",
      intro: "Progetto e sviluppo app web e desktop, siti con CMS e identità visive. Lavoro dalla provincia di Brescia con aziende e team indipendenti.",
      portraitAlt: "Ritratto di Nicoletta Pelosi",
      contact: "Parliamo del tuo progetto",
      workTitle: "Come posso aiutarti",
      workText: "Se hai in mente un’app, posso seguirla dal prototipo alla prima versione. Lavoro anche su singole parti di un progetto, come le schermate di onboarding, il CMS di un sito o il calendario dei contenuti social.",
      projectsTitle: "Prodotti e collaborazioni",
      camelot: "Ho progettato e sviluppato un’app Windows che aiuta i DJ a scegliere la tonalità del prossimo mix.",
      partnershipText: "Sono partner di The Froggy Studio, in Sri Lanka. Collaboriamo su direzione artistica, siti web e comunicazione visiva.",
    },
    contacts: {
      h1: "Parliamo del tuo progetto",
      intro: "Hai in mente un’app, un sito o un’identità visiva? Raccontami cosa vorresti realizzare. Se hai già un sito o un prototipo, puoi mandarmi il link.",
      name: "Nome",
      email: "Email",
      message: "Messaggio",
      namePlaceholder: "Il tuo nome",
      messagePlaceholder: "Cosa vuoi realizzare? Link o contesto utili?",
      send: "Invia messaggio",
      sending: "Invio...",
      privacy: "Niente spam. Useremo questi dati solo per risponderti.",
      ok: "Ricevuto, grazie. Ti risponderemo presto.",
      error: "Errore nell'invio. Riprova.",
      otherWays: "Puoi contattarci anche cosi",
      emailCta: "Contatta via email",
    },
    audit: {
      h1: "Call conoscitiva di 15 minuti",
      subtitle: "Raccontami cosa vuoi realizzare. In 15 minuti capiamo cosa ti serve e da dove partire.",
      slot: "Scegli un orario",
      agendaTitle: "Di cosa parliamo",
      agenda: ["Cosa vuoi realizzare e a chi si rivolge.", "A che punto sei e dove ti serve una mano.", "Il prossimo passo, se ha senso lavorare insieme."],
      bookingTitle: "Prenota la call",
      bookingText: "Scegli giorno e orario nel calendario.",
      calendarLink: "Apri il calendario su Calendly",
      intake: "Qualche dettaglio prima della call",
      intakeText: "Se vuoi, mandami due righe sul progetto per aiutarmi a preparare la conversazione.",
      objective: "Di cosa hai bisogno?",
      budget: "Budget indicativo (opzionale)",
      timeline: "Quando vorresti partire? (opzionale)",
      notes: "Note (opzionale)",
      select: "Seleziona",
      send: "Invia",
      ok: "Ricevuto, grazie. Ci vediamo in call.",
      objectives: { app: "App o prodotto digitale", website: "Sito web", landing_page: "Landing page", branding: "Identità visiva", social_media: "Social media", immersive_experience: "Esperienza interattiva o 3D", others: "Altro / da definire" },
      budgets: { under_500: "Meno di 500 €", "500_1500": "500–1.500 €", "1500_5000": "1.500–5.000 €", "5000_plus": "5.000 € o più" },
      timelines: { "2_4_weeks": "Tra 2 e 4 settimane", "1_2_months": "Tra 1 e 2 mesi", "3_plus_months": "Tra 3 mesi o più", not_sure: "Da definire" },
    },
    seo: {
      homeTitle: "KLYK Studio | App, prodotti digitali e branding",
      homeDescription: "Nicoletta Pelosi progetta e sviluppa app web e desktop, prodotti digitali, siti web e identità visive. KLYK Studio ha base a Brescia e lavora in tutta Italia.",
      projectsTitle: "Progetti di app, siti e branding | KLYK Studio",
      projectsDescription: "I progetti di Nicoletta Pelosi per KLYK Studio. Esplora app come Camelot Floor e NoBoard, siti web e progetti di identità visiva.",
      contactsTitle: "Contatta KLYK Studio | Parliamo del tuo progetto",
      contactsDescription: "Scrivi a Nicoletta Pelosi per un’app, un sito web, un’identità visiva o per migliorare un prodotto esistente.",
      aboutTitle: "Nicoletta Pelosi | Founder di KLYK Studio",
      aboutDescription: "Nicoletta Pelosi, founder di KLYK Studio, progetta e sviluppa app web e desktop, siti con CMS e identità visive dalla provincia di Brescia.",
      auditTitle: "Call conoscitiva di 15 minuti | KLYK Studio",
      auditDescription: "Prenota 15 minuti con Nicoletta Pelosi per parlare della tua app, del tuo sito o del tuo brand e capire da dove partire.",
    },
  },
  en: {
    nav: { home: "Home", projects: "Projects", about: "About", contact: "Contact", cta: "Contact me" },
    common: {
      bookCall: "Book a 15-min call",
      connect: "Let's connect",
      services: "Services",
      home: "Home",
      selectedProjects: "Selected projects",
      otherIdeas: "Have anything else in mind?",
      relatedTitle: "Are you looking for something else?",
      relatedText: "Here are some other solutions you might find useful.",
      lookAtThese: "Or take a look at these",
      viewProject: "Visit project",
      close: "Close image preview",
      prev: "Previous image",
      next: "Next image",
      lightboxHint: "Click outside or press Esc to close",
      discoverMore: "Discover more",
      projectPreview: "Project preview for",
      projectStudy: "Case Study",
    },
    home: {
      usp: "Apps, digital products and brand identities",
      hero: "I’m Nicoletta. I design and build web and desktop apps, from internal tools for small teams to products you can download. I also make websites and design brand identities.",
      why: "Design and development for apps, websites and brands",
      projects: "Selected work",
    },
    servicePage: {
      overview: "How I work",
      includes: "What’s included",
      related: "Other services",
      viewPackages: "See packages and prices",
      viewQuotePackages: "See project packages",
    },
    socialPackages: {
      title: "Social media packages",
      intro: "Three monthly packages. A content calendar, copy and a professional photographer are included.",
      priceFrom: "From",
      period: "/ month",
      recommended: "Recommended",
      notesTitle: "Good to know",
      notes: ["Meta ad spend is separate.", "I confirm the price and photo sessions in your quote."],
      customTitle: "Need reels only or a different mix?",
      customText: "Tell me what you need and how often. I’ll put together a quote for your project.",
      customCta: "Request a custom quote",
      labels: { posts: "Static posts", carousels: "Carousels", reels: "Reels", campaigns: "Managed Meta campaigns", report: "Monthly report", yes: "Yes", no: "No" },
      plans: [
        { id: "social-8", name: "Base", outcome: "8 pieces of content", description: "Introduce one service or product." },
        { id: "social-12", name: "Team", outcome: "12 pieces of content", description: "Mix service highlights, behind-the-scenes posts and news." },
        { id: "social-20", name: "Pro", outcome: "20 pieces of content", description: "Cover a launch or run several campaigns at once." },
      ],
    },
    packages: {
      title: "Packages for your project",
      intro: "A landing page for launch, a website your team can update, or a first version of your app. I’ll quote for the work your project needs.",
      contact: "Request a quote",
      selected: "You selected",
      plans: [
        {
          id: "base",
          name: "Base",
          outcome: "A landing page ready to launch",
          description: "Introduce a service, collect enquiries or promote an event.",
          includes: ["Design and development of one responsive page", "Contact form or booking link", "Page title and description for search engines"],
        },
        {
          id: "team",
          name: "Team",
          outcome: "A website your team can update",
          description: "For teams with several pages to publish and content that changes over time.",
          includes: ["Structure and design for your main pages", "Website development and CMS setup", "A guide to updating text and images"],
        },
        {
          id: "pro",
          name: "Pro",
          outcome: "A first version of your app",
          description: "Turn an idea into a web or desktop app your intended users can try.",
          includes: ["Core user flows and a clickable prototype", "Development of the features we agree on", "Testing of core flows and handover of the first release"],
        },
      ],
    },
    appService: {
      processTitle: "How I work on your app",
      steps: [
        { title: "Map the flow", text: "We start with a task, such as creating a project and adding its first tasks. That tells us which screens the first release needs." },
        { title: "Build a clickable prototype", text: "You can try the flow, review the screens and see where people hesitate before I start development." },
        { title: "Build a version you can try", text: "I build the flow as a web or desktop app. You can try the first release, gather feedback and decide which parts to improve." },
      ],
      workTitle: "Three apps I’ve designed",
      examples: {
        "camelot-floor": "A Windows app for DJs. Pick how the dance floor feels and the Camelot wheel suggests keys for your next mix.",
        "noboard-local-first-task-management-desktop-app": "A desktop app in testing for managing clients, projects and tasks. It stores data on your device and works without an account.",
        "the-secret-garden-ux-ui-onboarding-frontend-application": "A project about getting started with an app. I designed the first steps and built them into a portable Windows app.",
      },
      contact: "Let’s talk about your app",
      seoDescription: "I design and build web apps, desktop apps and internal tools. See how I work on user flows, prototypes and first releases, with three KLYK Studio projects.",
    },
    about: {
      h1: "Nicoletta Pelosi, founder of KLYK Studio",
      intro: "I design and build web and desktop apps, websites with a CMS and brand identities. I work with businesses and independent teams from the province of Brescia, Italy.",
      portraitAlt: "Portrait of Nicoletta Pelosi",
      contact: "Let’s talk about your project",
      workTitle: "How I can help",
      workText: "I can take an app from prototype to first release. I also work on specific parts of a project, such as onboarding screens, a website CMS or a social media calendar.",
      projectsTitle: "Products and collaborations",
      camelot: "I designed and built a Windows app that helps DJs pick a key for their next mix.",
      partnershipText: "I’m a partner at The Froggy Studio in Sri Lanka. We collaborate on art direction, websites and visual communication.",
    },
    contacts: {
      h1: "Let's talk about your project",
      intro: "Planning an app, a website or a brand identity? Tell me what you’d like to make. If you have a site or prototype already, send me the link.",
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your name",
      messagePlaceholder: "What are you trying to achieve? Any links or context?",
      send: "Send message",
      sending: "Sending...",
      privacy: "No spam. We will only use this to reply.",
      ok: "Received, thank you. We will reply soon.",
      error: "Error sending. Please try again.",
      otherWays: "You can contact us in other ways",
      emailCta: "Contact via email",
    },
    audit: {
      h1: "15-minute introductory call",
      subtitle: "Tell me what you want to build. We’ll use the call to work out what you need and where to start.",
      slot: "Choose a time",
      agendaTitle: "What we’ll discuss",
      agenda: ["What you want to make and who it’s for.", "Where you are now and where you need help.", "The next step if we’re a good fit."],
      bookingTitle: "Book your call",
      bookingText: "Choose a day and time in the calendar.",
      calendarLink: "Open the calendar in Calendly",
      intake: "A few details before we talk",
      intakeText: "If you’d like, send me a few lines about your project so I can prepare for the call.",
      objective: "What do you need?",
      budget: "Estimated budget (optional)",
      timeline: "When would you like to start? (optional)",
      notes: "Notes (optional)",
      select: "Select one",
      send: "Send",
      ok: "Received, thank you. See you on the call.",
      objectives: { app: "App or digital product", website: "Website", landing_page: "Landing page", branding: "Brand identity", social_media: "Social media", immersive_experience: "Interactive or 3D experience", others: "Other / not sure yet" },
      budgets: { under_500: "Under €500", "500_1500": "€500–€1,500", "1500_5000": "€1,500–€5,000", "5000_plus": "€5,000 or more" },
      timelines: { "2_4_weeks": "In 2 to 4 weeks", "1_2_months": "In 1 to 2 months", "3_plus_months": "In 3 months or more", not_sure: "Not sure yet" },
    },
    seo: {
      homeTitle: "KLYK Studio | Apps, Digital Products and Branding",
      homeDescription: "Nicoletta Pelosi designs and builds web apps, desktop apps, websites and brand identities. KLYK Studio is based in Italy and works across Europe.",
      projectsTitle: "App, Website and Branding Projects | KLYK Studio",
      projectsDescription: "Nicoletta Pelosi’s work at KLYK Studio. Explore apps including Camelot Floor and NoBoard, alongside websites and brand identity projects.",
      contactsTitle: "Contact KLYK Studio | Let's Talk About Your Project",
      contactsDescription: "Contact Nicoletta Pelosi about an app, website or brand identity, or to discuss changes to an existing product.",
      aboutTitle: "Nicoletta Pelosi | Founder of KLYK Studio",
      aboutDescription: "Nicoletta Pelosi, founder of KLYK Studio in Brescia, Italy, designs and builds web and desktop apps, websites with a CMS and brand identities.",
      auditTitle: "15-Minute Introductory Call | KLYK Studio",
      auditDescription: "Book 15 minutes with Nicoletta Pelosi to discuss your app, website or brand project and work out where to start.",
    },
  },
};

export function getLocaleFromRoute(route) {
  return route.meta?.locale || (locales.includes(route.params.locale) ? route.params.locale : defaultLocale);
}

export function findPackage(locale, id) {
  const { packages, socialPackages } = messages[locale];
  return [...packages.plans, ...socialPackages.plans].find((plan) => plan.id === id)
    || findServicePackage(locale, id);
}

export function getSocialPricing(locale) {
  const copy = messages[locale].socialPackages;
  const { labels } = copy;

  return {
    ...copy,
    plans: copy.plans.map((plan) => {
      const { monthlyEuro, posts, carousels, reels, campaigns, report } = socialRates[plan.id];
      return {
        ...plan,
        monthlyEuro,
        details: [
          { label: labels.posts, value: posts },
          { label: labels.carousels, value: carousels },
          { label: labels.reels, value: reels },
          { label: labels.campaigns, value: campaigns || labels.no },
          { label: labels.report, value: report ? labels.yes : labels.no },
        ],
      };
    }),
  };
}

export function useI18n() {
  const route = useRoute();
  const router = useRouter();
  const locale = computed(() => getLocaleFromRoute(route));
  const t = (path) => path.split(".").reduce((acc, key) => acc?.[key], messages[locale.value]) || path;

  function switchLocale(targetLocale) {
    const page = route.meta.page || "home";
    const slug = route.params.slug;
    const path = localizedPath(targetLocale, page, slug ? { slug } : {});
    const selectedPlan = page === "contacts" && findPackage(locale.value, route.query.package);
    router.push(selectedPlan ? { path, query: { package: route.query.package } } : path);
  }

  return { locale, t, switchLocale };
}

export function getServices(locale) {
  const translated = {
    it: {
      "app-digital-products": {
        title: "App e prodotti digitali",
        subtitle: "App web, app desktop e strumenti per il tuo team.",
        description: "Per progettare un’app parto da un compito concreto. Per un team può voler dire riunire il lavoro sparso tra più fogli di calcolo. In un’app esistente posso rivedere i primi passaggi per aiutare chi la apre a completare la sua prima attività.",
        bullets: ["Flussi e interfacce", "Prototipi cliccabili", "Sviluppo web e desktop"],
        client: "Posso aiutarti a costruire una prima versione o a migliorare una parte dell’app, come i primi passaggi dopo l’accesso o le schermate più usate.",
      },
      "ux-research-prototyping": {
        title: "UX Research e Prototipazione",
        subtitle: "Capire dove le persone si bloccano e provare un percorso diverso.",
        description: "Con interviste e questionari ricostruisco come le persone svolgono un compito. Poi disegno un percorso alternativo e preparo un prototipo cliccabile da provare prima dello sviluppo.",
        bullets: ["Interviste e survey", "User journey e flussi", "Wireframe e prototipi interattivi"],
        client: "Per chi sta progettando una nuova funzione o vuole rivedere un passaggio difficile in un prodotto esistente.",
      },
      "landing-pages-3d-web-experiences": {
        title: "Landing Page ed Esperienze 3D",
        subtitle: "Landing page per lanci, prenotazioni e campagne.",
        description: "Progetto la pagina attorno all’azione che vuoi far compiere, come prenotare un tavolo o iscriversi. Posso usare il 3D o WebGL per far esplorare un oggetto o un ambiente.",
        bullets: ["Modellazione e animazioni 3D", "Esperienze WebGL interattive", "Design responsive e ottimizzato"],
        client: "Per chi lancia un prodotto, prepara una campagna o vuole mostrare qualcosa da esplorare in 3D.",
      },
      "web-development-cms": {
        title: "Sviluppo web su misura e CMS",
        subtitle: "Siti che puoi aggiornare in autonomia.",
        description: "Sviluppo siti su misura in codice con Vue e Nuxt. Se il tuo team deve pubblicare aggiornamenti, configuro un CMS per i contenuti che modificate, come servizi, orari o progetti.",
        bullets: ["Sviluppo siti su misura", "Configurazione CMS", "Performance e SEO tecnico"],
        client: "Per aziende e professionisti che vogliono pubblicare un sito o sostituirne uno difficile da aggiornare.",
      },
    },
    en: {},
  };
  return services.map((service) => ({ ...service, ...(translated[locale]?.[service.slug] || service) }));
}

export function getOtherServices(locale) {
  const translated = {
    it: {
      "social-media-content-marketing": {
        title: "Social media e content marketing",
        subtitle: "Gestione social, testi e shooting fotografici.",
        description: "Preparo il calendario e scrivo i testi. Con un fotografo professionista produco contenuti per post, caroselli e reel.",
        metaDescription: "Gestione social e produzione di contenuti con un fotografo professionista. Scegli un pacchetto da 8, 12 o 20 contenuti.",
        bullets: ["8, 12 o 20 contenuti", "Piano editoriale e testi", "Fotografia professionale"],
        client: "Per aziende e associazioni che vogliono pubblicare con regolarità e raccontare il proprio lavoro con foto originali.",
        caseStudyLabel: "Leggi il caso studio di Atlas Pro",
      },
      "brand-identity-graphic-design": {
        title: "Brand Identity e Graphic Design",
        subtitle: "Logo, colori e tipografia con indicazioni per usarli.",
        description: "Disegno il logo, scelgo colori e tipografia e raccolgo le indicazioni in una guida. Posso applicare l’identità a materiali stampati, al sito e alle grafiche per i social.",
        bullets: ["Logo e brand guidelines", "Materiali marketing e stampa", "Asset social e digitali"],
        client: "Per aziende e professionisti che vogliono creare o rinnovare la propria identità visiva.",
      },
      "digital-project-consultation-and-support-in-development": {
        title: "Consulenza e Supporto Digitale",
        subtitle: "Definire la prossima versione o portare avanti il lavoro in corso.",
        description: "Ti aiuto a decidere cosa entra nella prima versione o a seguire una parte di un progetto in corso, dalla revisione delle schermate allo sviluppo dei componenti.",
        bullets: ["Consulenza e ideazione", "Soluzioni su misura", "Supporto continuativo"],
        client: "Per chi ha un’idea da definire o cerca supporto su un progetto già avviato.",
      },
    },
    en: {},
  };
  return otherServices.map((service) => ({ ...service, ...(translated[locale]?.[service.slug] || service) }));
}

const italianProjectDetails = {
  "the-ring-experience-vue-sanity-jewellery-workshop-website": {
    shortDescription: "Sito in Vue 3 per i laboratori di gioielleria di The Ring Experience in Sri Lanka, con gestione dei contenuti in Sanity.",
    description: "Ho progettato e sviluppato il sito per presentare i formati dei laboratori di gioielleria, dove i partecipanti realizzano un gioiello a mano. Il sito aiuta a capire cosa cambia da un’esperienza all’altra.",
    secondDescription: "In Sanity il team può aggiornare foto, disponibilità e pietre, oltre a pubblicare o nascondere le sezioni del sito.",
  },
  "the-froggy-studio-sri-lanka-creative-website": {
    shortDescription: "Sito di lancio per The Froggy Studio, studio creativo in Sri Lanka che lavora su direzione artistica, web design e motion graphics.",
    description: "Ho lavorato alla direzione visiva di un sito che presenta i servizi di The Froggy Studio a chi cerca uno studio creativo in Sri Lanka.",
    secondDescription: "Le pagine usano un impianto editoriale per mostrare il lavoro e presentare i servizi. Le motion graphics fanno parte della direzione creativa dello studio.",
  },
  "lost-in-light-immersive-experience": {
    shortDescription: "Esperienza web in Vue, Spline e WebGL sull’alternanza tra luce e buio, con scene 3D e suoni ambientali.",
    description: "In Lost in Light esplori ambienti che cambiano mentre ti muovi. Le scene usano luce, buio e movimento per raccontare il passaggio da uno spazio all’altro.",
    secondDescription: "Ho modellato le scene in Spline e le ho integrate in Vue. Il suono ambientale cambia tra gli spazi.",
  },
  "polaroid-webflow-interactive-gallery": {
    shortDescription: "Galleria interattiva in Webflow ispirata alle foto Polaroid, con una griglia responsive e animazioni sulle immagini.",
    description: "Ho ricreato una parete di fotografie in Webflow. Le card sembrano stampe sparse, ma seguono una griglia che si adatta alla larghezza dello schermo.",
    secondDescription: "Le foto si inclinano o cambiano scala quando interagisci con la galleria, riprendendo il gesto di spostare una stampa.",
  },
  "focusflow-vue-tailwind-firebase-app": {
    shortDescription: "App web per sessioni di concentrazione, obiettivi e note, realizzata con Vue, Tailwind e Firebase.",
    description: "In FocusFlow pro puoi avviare sessioni di concentrazione, segnare obiettivi e prendere appunti. La dashboard raccoglie i progressi e i giorni consecutivi di attività.",
    secondDescription: "Ho usato Vue e Tailwind per l’interfaccia. Firebase gestisce l’accesso tramite Google e la memorizzazione dei dati.",
  },
  "brand-identity-design-for-fire-starter-company": {
    shortDescription: "Identità visiva e materiali di comunicazione per Focum, marchio di accendifuoco pensati anche per feste e glamping.",
    description: "Per Focum ho lavorato a logo, colori, tipografia, fotografia e materiali di comunicazione. L’identità riprende la fiamma e il movimento.",
    secondDescription: "La direzione visiva colloca il prodotto in contesti d’uso come feste all’aperto e glamping.",
  },
  "a-tavola-editorial-ui": {
    shortDescription: "Concept UI per A Tavola, rivista di cucina digitale con tre pagine pensate per scoprire e leggere contenuti brevi.",
    description: "Ho progettato la home, una pagina tematica e una pagina articolo. Le card modulari e i titoli ben distinti aiutano a trovare un contenuto a colpo d’occhio.",
    secondDescription: "Il progetto usa spazi ampi, forme arrotondate e contrasti morbidi per accompagnare la lettura.",
  },
  "remarkable-seamless-configurator": {
    shortDescription: "Concept UI per un configuratore reMarkable con scelta guidata di Marker e Folio e riepilogo sempre visibile.",
    description: "Ho diviso la scelta degli accessori in passaggi. Puoi scegliere il Marker, poi il Folio, e rivedere la configurazione prima di concludere.",
    secondDescription: "Ho provato diverse disposizioni mantenendo le immagini del prodotto al centro e i comandi di navigazione nella stessa posizione.",
  },
  "paper-museum-responsive-ui-prototype": {
    shortDescription: "Prototipo responsive per il Museo della Carta con pagine dedicate al museo, alle mostre e alla Valle delle Cartiere.",
    description: "Ho progettato un prototipo per desktop e mobile con una struttura editoriale. Le sezioni aiutano a esplorare il museo, le mostre e la Valle delle Cartiere.",
    secondDescription: "Il prototipo comprende anche fondazione, blog e contatti. Tipografia e spaziature distinguono i contenuti editoriali dalle informazioni per la visita.",
  },
  "jewellery-newsletter-design": {
    shortDescription: "Concept di newsletter promozionale per un marchio di gioielli, con griglia prodotti e sezioni riutilizzabili.",
    description: "Ho progettato una newsletter con un’offerta in apertura e una griglia di prodotti con prezzo promozionale e link d’acquisto.",
    secondDescription: "Ho tenuto semplici tipografia e spaziature per ridurre i problemi di resa nei client email. I blocchi possono essere riordinati in altre campagne.",
  },
  "know-education-activities-platform": {
    shortDescription: "Concept UX/UI per KNOW, piattaforma che aiuta i docenti a trovare e organizzare attività per le scuole medie e superiori.",
    description: "Ho progettato una dashboard per consultare i progetti, coordinare il calendario e gestire le attività didattiche.",
    secondDescription: "Il prototipo include la creazione guidata dei progetti, notifiche e raccolta di feedback. Le sfide assegnano punti alle attività degli studenti.",
  },
};

export function getProjects(locale) {
  if (locale === "en") return projects;
  return projects.map((project) => ({
    ...project,
    ...(project.slug === "camelot-floor"
      ? {
          H2: "Progettazione e sviluppo di un’app Windows per DJ, pensata per mixare in tonalità seguendo l’energia della pista.",
          shortDescription: "Un’app Windows che traduce l’energia della pista in suggerimenti sulla ruota di Camelot.",
          description: "Ho progettato e sviluppato Camelot Floor a partire da una domanda che torna durante un set: in quale tonalità conviene passare, visto come sta rispondendo la pista? L’interfaccia parte da cinque stati della pista. Dopo la scelta, la ruota evidenzia due tonalità consigliate e mostra le altre compatibili, così il DJ può valutare la prossima transizione a colpo d’occhio.",
          secondDescription: "Ho affiancato alla ruota una guida che spiega l’effetto musicale di ogni passaggio. L’app può seguire rekordbox o ascoltare l’audio del computer per riconoscere la tonalità, mostrare la notazione Camelot o quella classica e sincronizzare una vista sul telefono via Wi-Fi. Il risultato è una beta per Windows con cui allenare l’orecchio e scegliere come proseguire durante un set.",
          buttonLabel: "Vai alla pagina di download",
        }
      : project.slug === "the-secret-garden-ux-ui-onboarding-frontend-application"
      ? {
          H2: "Case study UX/UI e front-end implementation focalizzato su onboarding, user journey e primi momenti di una desktop experience.",
          shortDescription:
            "Progetto UX/UI e front-end development per un'esperienza applicativa costruita attorno a onboarding chiaro, progressive disclosure e build desktop Windows funzionante.",
          description:
            "The Secret Garden e stato progettato come un'esperienza applicativa in cui il primo contatto conta quanto l'interfaccia finale. Il progetto aiuta l'utente a capire rapidamente che cos'e il prodotto, cosa deve fare dopo e perche e rilevante, senza sovraccaricarlo nella prima schermata. La sfida era creare un'esperienza atmosferica e riconoscibile, ma capace di guidare l'utente in modo chiaro dall'ingresso alla prima azione significativa. Il lavoro UX segue l'intero percorso: landing, onboarding, core experience, azioni principali e ritorno all'uso. Invece di mostrare subito tutte le funzioni, l'interfaccia usa progressive disclosure, ordine delle informazioni, gerarchia chiara delle CTA, feedback visivi e piccoli cambi di stato per ridurre il cognitive load nei primi cinque minuti.",
          secondDescription:
            "Una parte centrale del progetto e stata trattare l'onboarding come un vero momento di prodotto, non come una semplice introduzione. Il flow e stato strutturato attorno a comprensione, setup, prima azione e continuazione, usando wireframe per capire quante informazioni mostrare in ogni step. Le decisioni UX riguardano cosa mostrare prima, quali azioni posticipare, dove usare default per ridurre lo sforzo e come rendere il passo successivo evidente tramite microcopy. La direzione UI bilancia l'atmosfera Secret Garden con l'usabilita: tipografia, colori, immagini, card, form, navigazione e spacing sono stati trattati come un sistema coerente, capace di sostenere comportamento desktop e mobile. L'implementazione front-end ha tradotto il design in una vera applicazione, lavorando su component architecture, responsive behaviour, interazioni, motion e build portable per Windows.",
          buttonLabel: "Download per Windows",
        }
      : project.slug === "noboard-local-first-task-management-desktop-app"
      ? {
          H2: "Not another task board. Case study UX/UI per una desktop app local-first attualmente in testing, pensata per chiarezza, calma e gestione del lavoro per clienti.",
          shortDescription:
            "Case study UX/UI e product design per un task manager local-first creato per freelance, creativi indipendenti e piccoli studi che hanno bisogno di chiarezza senza un altro SaaS complesso.",
          description:
            "NoBoard nasce da una domanda di prodotto molto concreta: perche i task manager diventano spesso un'altra cosa da gestire? Molti strumenti di produttivita sono potenti, ma aggiungono account, dashboard, notifiche, abbonamenti e configurazioni prima ancora di arrivare al lavoro vero. Per freelance e piccoli studi questa frizione e ancora piu evidente: clienti, progetti e task personali convivono, ma gli strumenti esistenti risultano spesso troppo generici o troppo pesanti. La sfida UX era progettare un'esperienza che sembrasse piu una scrivania personale che una nuova dashboard di produttivita. La direzione di prodotto si concentra su un'applicazione local-first e desktop-first, senza account obbligatorio, con gestione semplice di clienti e progetti, editing rapido dei task e un'interfaccia calma che aiuta a capire cosa richiede attenzione senza aprire mille pagine.",
          secondDescription:
            "Il processo UX include competitive analysis, bisogni utente, information architecture, user flow, wireframe, visual direction e definizione del sistema UI. Sono stati osservati pattern di strumenti come Notion, Trello, Asana e Linear per capire cosa sostiene la chiarezza e cosa invece genera frizione. La struttura finale segue un percorso semplice: Workspace, Projects, Tasks, Task details, con flussi come creare un progetto, selezionarlo, aggiungere task, organizzarli e completarli. A livello visivo, NoBoard evita deliberatamente il classico stile SaaS con gradienti blu-viola e card sospese. L'interfaccia usa una palette paper-like, espresso brown, toni caldi e muted, tipografia ispirata a Space Grotesk e un feeling tattile/editoriale. Il case study mette in evidenza decisioni UX come ridurre la profondita di navigazione, mettere i progetti prima delle dashboard, progettare local-first fin dall'inizio e mantenere una gerarchia visiva calma per l'uso quotidiano. Il design e stato poi portato in un vero prodotto desktop con Vue 3, TypeScript, Tailwind ed Electron.",
          buttonLabel: "Download non ancora disponibile",
        }
      : project.slug === "ramzen-ramen-restaurant-conversion-website"
      ? {
          H2: "Un concept di sito per ristorante lanciato a maggio 2026, progettato per trasformare un'identità food anime-inspired in azioni chiare di prenotazione e takeaway.",
          shortDescription:
            "Concept di sito restaurant result-driven per un brand ramen, costruito attorno a identità visiva forte, menu interattivo, prenotazione tavolo e flusso order-to-go.",
          description:
            'Ramzen è stato pubblicato a maggio 2026 come concept di sito per ristorante con una direzione creativa molto marcata. Il progetto non comunica semplicemente "ristorante ramen": costruisce un immaginario riconoscibile attorno al brand attraverso una hero anime-style, una tipografia in stile Asimovian, una palette nero, bianco e rosso, UI bold e immagini food generate con AI. La strategia della pagina è semplice: rendere il brand memorabile prima, poi trasformare quell\'attenzione in azione utile. In un sito food, soprattutto da mobile o da traffico social, la prima vittoria è farsi ricordare. Ramzen usa l\'impatto visivo per creare desiderio e riconoscibilità, mentre la struttura accompagna l\'utente verso menu, prenotazione tavolo e ordine takeaway.',
          secondDescription:
            'La UX è costruita come una piccola esperienza interattiva da ristorante, non come una landing statica. Le chip di categoria rendono il menu facile da esplorare senza cambiare pagina, mentre le card prodotto combinano immagine, descrizione, spicy level, prezzo e segnale "Best appreciated" per aiutare l\'utente a confrontare i piatti velocemente. La parte più result-driven è il flusso ordine: selezione quantità, totale dinamico, pickup time, nome, telefono e conferma rendono il percorso takeaway concreto. Book your table segue la stessa logica, con un form breve e orari chiari. Il risultato è una pagina con identità forte, menu leggibile e percorsi di conversione chiari per prenotare e ordinare.',
          buttonLabel: "Vedi live",
        }
      : project.slug === "atlas-pro-social-media-management-content-strategy"
      ? {
          H2: "Gestione social media e content strategy continuativa per un'associazione sportiva, con focus su campi estivi, fiducia dei genitori e community locale.",
          shortDescription:
            "Social media management, content strategy e pianificazione campagne Instagram per Atlas Pro, associazione sportiva attiva in campi estivi, sport e formazione.",
          description:
            "Atlas Pro e un'associazione sportiva che organizza campi estivi, attivita sportive e percorsi di formazione per bambini, ragazzi e adulti. Da marzo a luglio 2026, KLYK Studio ha seguito la comunicazione digitale con l'obiettivo di costruire una presenza social credibile e costante, promuovere i campi estivi, raccontare le attivita e rafforzare la fiducia con genitori e community locale. Il lavoro ha incluso analisi del profilo, analisi competitor, tone of voice, content pillars, strategia editoriale, gestione Instagram, copywriting, calendario editoriale, grafiche, reel, carousel, stories e comunicazione campagne.",
          secondDescription:
            "La comunicazione si e sviluppata in tre fasi: Reconnect, per riattivare profilo e community; Summer Campaign, dedicata alla promozione dei campi estivi; Follow-up, per copertura live e comunicazione post-attivita. Dal 17 marzo all'11 luglio 2026 sono stati pubblicati 29 contenuti Instagram. Il progetto ha generato 85.314 visualizzazioni, 47.541 account raggiunti, 1.239 interazioni e 83 nuovi follower. Meta Insights ha registrato anche 79.200 visualizzazioni, 32.700 account raggiunti, circa 1.000 interazioni, 556 click e 468 visite al profilo tra il 16 aprile e il 14 luglio 2026.",
          buttonLabel: "Vedi profilo Instagram",
        }
      : italianProjectDetails[project.slug] && {
          H2: italianProjectDetails[project.slug].shortDescription,
          ...italianProjectDetails[project.slug],
        }),
  }));
}
