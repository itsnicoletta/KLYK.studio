# Audit SEO di KLYK Studio

## Nuxt · 14 dicembre 2026

| Priorità | Riscontro | Intervento |
| --- | --- | --- |
| Alta | Il dominio pubblico serve ancora la SPA. La home italiana e il nuovo URL del servizio restituiscono lo stesso titolo e nessun asset Nuxt. | La build Netlify genera l’HTML completo in `.output/public`. Manca la pubblicazione su `klyk.studio`. |
| Alta | I case study condividevano titolo e descrizione tra italiano e inglese. Undici pagine italiane usavano lo stesso testo generico. | Titoli e descrizioni nella lingua della pagina. Testi italiani basati sulle attività e sui dettagli già riportati nei case study. |
| Media | Il markup dello studio e della fondatrice usava riferimenti differenti. L’audit rimandava a un URL storico. | Identificatori stabili per studio e fondatrice, URL canonici nei dati strutturati e dati dell’app Camelot Floor coerenti con la pagina di download. |
| Media | Le anteprime dei progetti potevano partire insieme agli altri asset della pagina. | Caricamento differito per card e gallerie. Aggiunto un poster ai video dei progetti. |

`npm run generate` ha generato 57 pagine canoniche e 27 coppie di traduzioni reciproche. Verificati titoli e descrizioni unici, un H1 per pagina, link interni, robots.txt e parsing JSON-LD. Le misure sul campo dei Core Web Vitals e l’indicizzazione in Search Console restano da misurare dopo la pubblicazione.

## Search Console · 30 dicembre 2026

Stato: 29 pagine indicizzate, 70 non indicizzate.

| Motivo | Pagine | Causa | Stato |
| --- | --- | --- | --- |
| Pagina con reindirizzamento | 17 | Sitemap e canonical usavano URL senza slash finale, che Netlify reindirizza a quelli con slash. | Corretto: sitemap e `absoluteUrl` (canonical e hreflang) ora usano lo slash finale. Da verificare dopo il nuovo crawl. |
| Pagina alternativa con canonical appropriato | 8 | Conseguenza del punto sopra. | Stesso intervento. |
| Non trovata (404) | 1 | `https://klyk.studio/_nuxt/`: la directory degli asset, citata come stringa `buildAssetsDir` nel JSON inline. Non è una pagina. Non va bloccata in robots.txt, perché Googlebot ha bisogno degli asset per il rendering. | Nessun intervento. Validare la correzione in Search Console. |
| Rilevata, non indicizzata | 38 | Google conosce le URL ma non le ha ancora scansionate. Tipico di un sito appena migrato. | Attesa. Richiedere l'indicizzazione dopo la verifica dello slash. |
| Scansionata, non indicizzata | 6 | Esempi: `/about`, `/contacts` (redirect 301), `/it/chi-siamo`, `/it/progetti/focusflow-…`, `/en/projects/paper-museum-…`, `/it/call-conoscitiva` (scansionata il 26/12). Le URL senza slash rientrano nella stessa causa. | Dopo il deploy, ricontrollare. Se restano, valutare i contenuti di `/it/call-conoscitiva` e dei case study. |

## Backlink · piano

Obiettivo: far citare lo studio e i case study da siti esterni affidabili, con link naturali verso le pagine reali (`/it/progetti/…`, `/it/servizi/…`, home).

Stato iniziale: da misurare in Search Console, sezione "Link", prima di iniziare. Registrare domini che rimandano e numero di link, per confrontarli ogni mese.

Azioni, in ordine di priorità:

1. **Profili esistenti da allineare.** Sito, LinkedIn dello studio e della fondatrice, Instagram, Behance o Dribbble, Google Business Profile (Brescia). Ogni profilo deve linkare la home o la pagina pertinente, con lo stesso nome e la stessa descrizione.
2. **Clienti e partner.** Chiedere a ogni cliente che ha un sito in produzione di linkare il proprio case study dal sito o da una pagina "lavori con". È il link più forte e più pertinente.
3. **Camelot Floor.** Link dalla pagina di download e da eventuali liste di app o lancio su community di prodotto, quando previsto.
4. **Showcase di settore.** Candidare i progetti a vetrine di design e sviluppo (es. Awwwards, CSS Design Awards, showcase della community Vue/Nuxt o Webflow, dove accettano il progetto). Solo progetti realmente pubblicati.
5. **Directory locali e di categoria.** Camera di Commercio di Brescia, directory di agenzie creative italiane, eventuali associazioni di categoria cui lo studio è iscritto. Ogni voce con nome, descrizione e link uniformi.
6. **Contenuti ospitati altrove.** Articoli o interviste su blog di design e tecnologia italiani, con un case study come argomento. Il link deve stare nel testo, non in un box promozionale.

Regole:

- Anchor text naturale: nome dello studio, nome del progetto o frase descrittiva. Niente parole chiave ripetute.
- Non acquistare link, non scambiarli in blocco e non usare reti di siti creati per il link building. Sono violazioni delle linee guida di Google e possono portare a un'azione manuale.
- Una sola richiesta di link per contatto, con una motivazione concreta.

Verifica mensile: nuovi domini che rimandano (Search Console, sezione "Link"), link verso pagine che restituiscono 404 o redirect, e crescita delle pagine indicizzate.

## Archivio · audit precedente alla migrazione prova 

> Questo audit descrive lo stato pre-migrazione (Vue 3 SPA). È superato dalla migrazione a Nuxt sopra: lo si conserva solo come storico. I punti ancora validi sono ripresi nella sezione "Attività manuali" e nelle azioni aperte.

Framework: Vue 3 con Vite, Vue Router in history mode e head management con `@vueuse/head` / `@unhead/vue`.

Rendering: single page application client-side. I metadati delle route vengono generati nel browser: sono gestiti correttamente con il sistema head ufficiale, ma il markup iniziale resta quello di `index.html` fino all'esecuzione JavaScript.

Route pubbliche rilevate: `/`, `/about`, `/projects`, `/projects/:slug`, `/services/:slug`, `/other-services/:slug`, `/contacts`, `/quick-audit`.

| Gravita | Problema | File interessati | Modifica proposta | Stato finale |
| --- | --- | --- | --- | --- |
| Critica | Posizionamento ancora da portfolio personale UX/UI/frontend | `src/views/Home.vue`, `src/data/Info.js`, metadati route | Aggiornare title, description, H1 e copy principale verso digital design studio | Completato |
| Critica | Metadati route solo client-side in SPA | `index.html`, `src/views/*.vue` | Centralizzare head e mantenere fallback HTML coerente | Migliorato, resta limite CSR |
| Alta | Meta duplicati/incompleti e OG/Twitter non completi | `src/views/*.vue` | Implementare metadati unici con immagine fallback | Completato |
| Alta | Nessun SEO sui dettagli dinamici | `src/views/ProjectDetail.vue`, `src/views/ServicesDetail.vue`, `src/views/OtherServicesDetails.vue` | Generare title, description, canonical, OG e breadcrumb per slug | Completato |
| Alta | Sitemap incompleta | `public/sitemap.xml` | Includere tutte le URL pubbliche indicizzabili canoniche | Completato |
| Media | Redirect `/contact` non gestito e config non allineata | `public/_redirects`, `netlify.toml` | Aggiungere redirect 301 per `/contact`, slash finali e www | Completato |
| Media | `site.webmanifest` referenziato ma assente | `public/site.webmanifest` | Aggiungere manifest coerente | Completato |
| Media | Homepage JSON-LD Person non coerente con studio | `src/utils/seo.js`, `src/views/Home.vue` | Usare ProfessionalService con dati reali pubblici | Completato |
| Bassa | Alt text generici su immagini progetto | `src/components/ProjectCard.vue`, `src/views/ProjectDetail.vue` | Rendere gli alt descrittivi | Completato |

## Problemi rimasti

- Per massima affidabilita SEO/social preview serve valutare prerendering o SSG, perche il progetto resta una SPA CSR.
- Non e ancora stata creata un'immagine OG dedicata. `public/cover.jpg` (1200x630) e usato come fallback: le dimensioni sono corrette, manca solo un'immagine specifica per lo studio.
- La build segnala chunk JavaScript oltre 500 kB e alcuni asset media pesanti, in particolare video WebM e immagini progetto. Non sono stati rimossi per non alterare visual e animazioni.
- Il vecchio `src/assets/Nicoletta.png` (2,1 MB) non era importato da nessun file: e stato rimosso. Resta in uso `Nicoletta.webp` (98 KB).

## Route, title, description e canonical

| Route | Title | Description | Canonical |
| --- | --- | --- | --- |
| `/` | KLYK Studio \| Branding, Web Design e Digital Marketing | KLYK Studio realizza branding, siti web, UX/UI, social media e strategie digitali per aziende e professionisti a Brescia e in tutta Italia. | `https://klyk.studio/` |
| `/projects` | Progetti di Branding, Web Design e UX/UI \| KLYK Studio | Scopri i progetti KLYK Studio: branding, siti web, e-commerce, UX/UI, social media e soluzioni digitali per aziende e professionisti. | `https://klyk.studio/projects` |
| `/contacts` | Contatta KLYK Studio \| Parliamo del tuo progetto | Contatta KLYK Studio per branding, siti web, UX/UI, social media, digital marketing e collaborazioni continuative in Italia e in Europa. | `https://klyk.studio/contacts` |
| `/about` | Nicoletta Pelosi \| Founder di KLYK Studio | Conosci Nicoletta Pelosi, founder di KLYK Studio, e l'approccio dello studio a branding, UX/UI, sviluppo web e strategia digitale. | `https://klyk.studio/about` |
| `/quick-audit` | Audit Sito Web e Brand \| KLYK Studio | Prenota un audit del tuo sito o brand e ricevi indicazioni concrete su UX, identita, contenuti, performance e opportunita di crescita. | `https://klyk.studio/quick-audit` |
| `/services/ux-research-prototyping` | UX Research e Prototipazione \| KLYK Studio | UX research, wireframe e prototipi interattivi per progettare prodotti digitali chiari, intuitivi e basati sulle esigenze reali degli utenti. | `https://klyk.studio/services/ux-research-prototyping` |
| `/projects/:slug` | `[Nome progetto] \| Case Study KLYK Studio` | Generata dal progetto con servizi e beneficio principale. | `https://klyk.studio/projects/:slug` |

## Validazione eseguita

- `npm run build`: completato con successo.
- Preview locale su `http://127.0.0.1:4174`: verificate `/`, `/projects`, `/contacts`, `/about`, `/quick-audit`, un case study, `/sitemap.xml`, `/robots.txt`, tutte con HTTP 200.
- JSON-LD generato tramite oggetti JavaScript serializzati da `useSeo`: ProfessionalService homepage, Person about, Service quick audit/servizi, CreativeWork case study, BreadcrumbList pagine interne.
- Sitemap aggiornata con URL canonici e senza `lastmod` non affidabile.
- Robots confermato permissivo con riferimento sitemap.

## Attivita manuali consigliate

- Valutare prerendering/SSG per rendere title, description, canonical e JSON-LD specifici visibili gia nel markup iniziale di ogni route.
- Creare una immagine Open Graph dedicata 1200x630 per KLYK Studio (oggi `cover.jpg`, fallback).
- Ottimizzare/code-splittare asset pesanti: video progetto da 6-10 MB e bundle JS principale oltre 900 kB. (`Nicoletta.png` gia rimosso.)
- ~~Pubblicare la build Nuxt su `klyk.studio`~~: verificato il 30/12/2026, il dominio serve già la build Nuxt (`/it/` e `/en/` rispondono 200). Il punto alta priorità della tabella sopra è superato.
- Dopo la pubblicazione: verificare Core Web Vitals sul campo e indicizzazione in Search Console.
