<template>
  <Navbar />

  <main class="mx-auto w-full max-w-[80rem] px-5 pt-28 pb-16 sm:px-8 sm:pt-32 lg:px-12 lg:pt-40 lg:pb-24">
    <header class="grid items-center gap-8 pb-10 md:grid-cols-[minmax(0,6fr)_minmax(0,4fr)] lg:gap-18 lg:pb-16">
      <div class="min-w-0">
        <h1 class="max-w-[13ch] font-display text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[1.03] text-balance">
          {{ t("about.h1") }}
        </h1>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-base-300 sm:text-xl">
          {{ t("about.intro") }}
        </p>
        <RouterLink :to="localizedPath(locale, 'contacts')"
          class="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2 font-semibold transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4">
          <span class="text-[#141414]">{{ t("about.contact") }}</span>
        </RouterLink>
      </div>

      <img :src="nicolettaPhoto" :alt="t('about.portraitAlt')" width="1024" height="1536"
        fetchpriority="high" decoding="async"
        class="aspect-[4/5] h-auto w-full max-w-md rounded-2xl object-cover object-[50%_35%] md:justify-self-end lg:rounded-3xl" />
    </header>

    <section aria-labelledby="about-work-title" class="grid gap-8 border-t border-white/20 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-14">
      <div>
        <h2 id="about-work-title" class="font-display text-2xl font-medium sm:text-3xl">{{ t("about.workTitle") }}</h2>
        <p class="mt-3 max-w-lg leading-relaxed text-base-300">{{ t("about.workText") }}</p>
      </div>
      <ul class="grid gap-x-6 sm:grid-cols-2">
        <li v-for="{ service, page } in services" :key="service.slug">
          <RouterLink :to="localizedPath(locale, page, { slug: service.slug })"
            class="group flex min-h-12 items-center justify-between gap-3 border-b border-white/20 py-3 focus-visible:outline-2 focus-visible:outline-offset-2">
            <span class="group-hover:underline group-hover:underline-offset-4">{{ service.title }}</span>
            <span class="text-accent" aria-hidden="true">?</span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <section aria-labelledby="about-projects-title" class="border-t border-white/20 py-10 lg:py-14">
      <h2 id="about-projects-title" class="font-display text-2xl font-medium sm:text-3xl">{{ t("about.projectsTitle") }}</h2>
      <div class="mt-6 grid gap-6 md:grid-cols-2">
        <article class="rounded-2xl border border-white/20 p-5 sm:p-6">
          <h3 class="font-display text-xl">
            <RouterLink :to="localizedPath(locale, 'projectDetail', { slug: 'camelot-floor' })" class="underline underline-offset-4">
              Camelot Floor
            </RouterLink>
          </h3>
          <p class="mt-3 leading-relaxed text-base-300">{{ t("about.camelot") }}</p>
        </article>
        <article class="rounded-2xl border border-white/20 p-5 sm:p-6">
          <h3 class="font-display text-xl">
            <RouterLink :to="localizedPath(locale, 'projectDetail', { slug: 'the-froggy-studio-sri-lanka-creative-website' })" class="underline underline-offset-4">
              The Froggy Studio
            </RouterLink>
          </h3>
          <p class="mt-3 leading-relaxed text-base-300">{{ t("about.partnershipText") }}</p>
        </article>
      </div>
    </section>
  </main>

  <Footer />
</template>

<script setup>
import { computed } from "vue";
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import nicolettaPhoto from "../assets/Nicoletta.webp";
import { absoluteUrl, breadcrumbSchema, FOUNDER_ID, STUDIO_ID, useSeo } from "../utils/seo.js";
import { getOtherServices, getServices, localizedPath, useI18n } from "../i18n";

const { locale, t } = useI18n();
const services = computed(() => [
  ...getServices(locale.value).map((service) => ({ service, page: "services" })),
  ...getOtherServices(locale.value).map((service) => ({ service, page: "otherServices" })),
]);

useSeo(() => ({
  title: t("seo.aboutTitle"),
  description: t("seo.aboutDescription"),
  path: localizedPath(locale.value, "about"),
  lang: locale.value,
  alternates: [
    { hreflang: "it", path: localizedPath("it", "about") },
    { hreflang: "en", path: localizedPath("en", "about") },
    { hreflang: "x-default", path: localizedPath("it", "about") },
  ],
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Nicoletta Pelosi",
      jobTitle: locale.value === "it" ? "Founder di KLYK Studio" : "Founder of KLYK Studio",
      url: absoluteUrl(localizedPath(locale.value, "about")),
      description: t("seo.aboutDescription"),
      worksFor: { "@id": STUDIO_ID },
      sameAs: ["https://www.linkedin.com/in/nicoletta-pelosi/"],
    },
    breadcrumbSchema([
      { name: t("common.home"), path: localizedPath(locale.value, "home") },
      { name: t("nav.about"), path: localizedPath(locale.value, "about") },
    ]),
  ],
}));
</script>
