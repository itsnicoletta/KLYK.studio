import { computed } from "vue";

export const SITE_URL = "https://klyk.studio";
export const SITE_NAME = "KLYK Studio";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/cover.jpg`;
export const STUDIO_ID = `${SITE_URL}/#studio`;
export const FOUNDER_ID = `${SITE_URL}/#nicoletta-pelosi`;

const sameAs = [
  "https://www.instagram.com/klyk.studio/",
  "https://www.behance.net/klykstudio",
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": STUDIO_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon_klyk.svg`,
  image: DEFAULT_OG_IMAGE,
  founder: { "@id": FOUNDER_ID },
  telephone: "+39 334 119 59 25",
  email: "klyk.studio@gmail.com",
  sameAs,
  areaServed: ["Brescia", "Cremona", "Bergamo", "Milano", "Verona", "Italia", "Europa"],
  knowsAbout: [
    "Digital Product Design",
    "Application Development",
    "Branding",
    "Web Design",
    "Web Development",
    "UX Design",
    "UI Design",
    "E-commerce",
    "CMS",
    "Social Media Management",
    "Digital Marketing",
    "SEO",
  ],
};

export function absoluteUrl(path = "/") {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // Il sito live (Netlify) reindirizza /percorso -> /percorso/: canonical e hreflang devono puntare già lì.
  const needsSlash = !/[?#]/.test(normalized) && !normalized.endsWith("/") && !/\.[a-z0-9]+$/i.test(normalized);
  return `${SITE_URL}${needsSlash ? `${normalized}/` : normalized}`;
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function useSeo(options) {
  const resolved = computed(() => {
    const value = typeof options === "function" ? options() : options;
    const canonical = absoluteUrl(value.path || "/");
    const image = absoluteUrl(value.image || DEFAULT_OG_IMAGE);
    const schemas = [value.schema, ...(value.schemas || [])].filter(Boolean);

    return { ...value, canonical, image, schemas };
  });

  useHead(() => {
    const seo = resolved.value;

    return {
      title: seo.title,
      htmlAttrs: { lang: seo.lang || "it" },
      meta: [
        { name: "description", content: seo.description },
        { name: "robots", content: seo.robots || "index,follow" },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:locale", content: seo.lang === "en" ? "en_US" : "it_IT" },
        ...(seo.alternates || [])
          .filter(({ hreflang }) => hreflang !== seo.lang && (hreflang === "it" || hreflang === "en"))
          .map(({ hreflang }) => ({
            property: "og:locale:alternate",
            content: hreflang === "en" ? "en_US" : "it_IT",
          })),
        { property: "og:title", content: seo.ogTitle || seo.title },
        { property: "og:description", content: seo.ogDescription || seo.description },
        { property: "og:url", content: seo.canonical },
        { property: "og:type", content: seo.ogType || "website" },
        { property: "og:image", content: seo.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seo.twitterTitle || seo.ogTitle || seo.title },
        {
          name: "twitter:description",
          content: seo.twitterDescription || seo.ogDescription || seo.description,
        },
        { name: "twitter:image", content: seo.image },
      ],
      link: [
        { rel: "canonical", href: seo.canonical },
        ...(seo.alternates || []).map((alternate) => ({
          rel: "alternate",
          hreflang: alternate.hreflang,
          href: absoluteUrl(alternate.path),
        })),
      ],
      script: seo.schemas.map((schema) => ({
        type: "application/ld+json",
        innerHTML: JSON.stringify(schema).replaceAll("<", "\\u003c"),
      })),
    };
  });
}
