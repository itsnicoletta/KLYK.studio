export const locales = ["it", "en"];
export const defaultLocale = "it";

export const pagePaths = {
  home: { it: "", en: "" },
  projects: { it: "progetti", en: "projects" },
  about: { it: "chi-siamo", en: "about" },
  contacts: { it: "contatti", en: "contact" },
  quickAudit: { it: "audit-sito-brand", en: "website-brand-audit" },
  services: { it: "servizi", en: "services" },
  otherServices: { it: "servizi-extra", en: "additional-services" },
  projectDetail: { it: "progetti", en: "projects" },
};

export function localizedPath(locale, page, params = {}) {
  const segment = pagePaths[page]?.[locale] ?? "";
  const base = `/${locale}${segment ? `/${segment}` : ""}`;
  if (page === "projectDetail") return `${base}/${params.slug}`;
  if (page === "services") return `${base}/${params.slug}`;
  if (page === "otherServices") return `${base}/${params.slug}`;
  return page === "home" ? `${base}/` : base;
}
