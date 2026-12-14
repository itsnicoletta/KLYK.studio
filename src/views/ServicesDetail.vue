<template>
  <ServicePage :service="service" :contact-label="isAppService ? t('appService.contact') : ''">
    <section v-if="isAppService" class="border-t border-white/20 py-10 lg:py-14">
      <h2 class="font-display text-2xl font-medium sm:text-3xl">{{ t("appService.processTitle") }}</h2>
      <ol class="mt-6 grid gap-6 md:grid-cols-3">
        <li v-for="step in t('appService.steps')" :key="step.title" class="rounded-2xl border border-white/20 p-5">
          <h3 class="font-display text-xl">{{ step.title }}</h3>
          <p class="mt-2 text-base-300">{{ step.text }}</p>
        </li>
      </ol>

      <h2 class="mt-10 font-display text-2xl font-medium sm:text-3xl">{{ t("appService.workTitle") }}</h2>
      <ul class="mt-6 grid gap-6 md:grid-cols-3">
        <li v-for="project in appExamples" :key="project.slug" class="rounded-2xl border border-white/20 p-5">
          <h3 class="font-display text-xl">
            <RouterLink :to="localizedPath(locale, 'projectDetail', { slug: project.slug })" class="underline underline-offset-4">
              {{ project.title }}
            </RouterLink>
          </h3>
          <p class="mt-2 text-base-300">{{ project.example }}</p>
        </li>
      </ul>
    </section>
  </ServicePage>
</template>

<script setup>
import { computed } from "vue";
import ServicePage from "../components/ServicePage.vue";
import { getProjects, getServices, localizedPath, useI18n } from "../i18n";
import { absoluteUrl, breadcrumbSchema, STUDIO_ID, useSeo } from "../utils/seo.js";

const route = useRoute();
const { locale, t } = useI18n();
const service = computed(() => getServices(locale.value).find((item) => item.slug === route.params.slug));
if (!service.value) {
  throw createError({ statusCode: 404, statusMessage: "Service not found", fatal: true });
}

const isAppService = computed(() => service.value.slug === "app-digital-products");
const appExamples = computed(() => {
  const examples = t("appService.examples");
  return getProjects(locale.value)
    .filter((project) => examples[project.slug])
    .map(({ slug, title }) => ({ slug, title, example: examples[slug] }));
});

useSeo(() => ({
    title:
        locale.value === "it" && service.value?.slug === "ux-research-prototyping"
            ? "UX Research e Prototipazione | KLYK Studio"
            : `${service.value?.title || "Servizi digitali"} | KLYK Studio`,
    description:
        isAppService.value
            ? t("appService.seoDescription")
            : locale.value === "it" && service.value?.slug === "ux-research-prototyping"
                ? "UX research, wireframe e prototipi interattivi per progettare prodotti digitali chiari, intuitivi e basati sulle esigenze reali degli utenti."
                : `${service.value?.description || "Servizi digitali KLYK Studio per aziende e professionisti."}`.slice(0, 155),
    path: localizedPath(locale.value, "services", { slug: route.params.slug }),
    lang: locale.value,
    image: service.value?.image,
    alternates: [
        { hreflang: "it", path: localizedPath("it", "services", { slug: route.params.slug }) },
        { hreflang: "en", path: localizedPath("en", "services", { slug: route.params.slug }) },
        { hreflang: "x-default", path: localizedPath("it", "services", { slug: route.params.slug }) },
    ],
    schemas: [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.value?.title || "Servizi digitali",
            description: service.value?.description,
            provider: { "@id": STUDIO_ID, name: "KLYK Studio" },
            areaServed: ["Italia", "Europa"],
            url: absoluteUrl(localizedPath(locale.value, "services", { slug: route.params.slug })),
        },
        breadcrumbSchema([
            { name: t("common.home"), path: localizedPath(locale.value, "home") },
            { name: t("common.services"), path: localizedPath(locale.value, "home") },
            { name: service.value?.title || "Servizio", path: localizedPath(locale.value, "services", { slug: route.params.slug }) },
        ]),
    ],
}));
</script>
