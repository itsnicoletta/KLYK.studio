<template>
  <ServicePage :service="other" :show-packages="isSocialService">
    <template v-if="isSocialService" #packages>
      <div class="pb-10 lg:pb-14">
        <PricingPackages :copy="getSocialPricing(locale)" featured-id="social-12"
          class="scroll-mt-28 border-t border-white/20 pt-10 lg:pt-14" />

        <section aria-labelledby="custom-package-title"
          class="mx-auto mt-8 flex max-w-7xl flex-col gap-4 border-l-2 border-accent pl-5 sm:pl-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="custom-package-title" class="font-display text-2xl font-medium">
              {{ t("socialPackages.customTitle") }}
            </h2>
            <p class="mt-2 max-w-xl text-base-300">{{ t("socialPackages.customText") }}</p>
          </div>
          <RouterLink :to="localizedPath(locale, 'contacts')"
            class="inline-flex min-h-11 items-center justify-center self-start rounded-full bg-white px-5 py-2 text-center font-semibold text-[#141414]! transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 lg:self-auto">
            <span class="text-[#141414]">{{ t("socialPackages.customCta") }}</span>
          </RouterLink>
        </section>
      </div>
    </template>

    <div v-if="other.caseStudySlug">
      <RouterLink :to="localizedPath(locale, 'projectDetail', { slug: other.caseStudySlug })"
        class="inline-flex min-h-11 items-center underline underline-offset-4">
        {{ other.caseStudyLabel }}
      </RouterLink>
    </div>
  </ServicePage>
</template>

<script setup>
import { computed } from "vue";
import PricingPackages from "../components/PricingPackages.vue";
import ServicePage from "../components/ServicePage.vue";
import { getOtherServices, getSocialPricing, localizedPath, useI18n } from "../i18n";
import { absoluteUrl, breadcrumbSchema, STUDIO_ID, useSeo } from "../utils/seo.js";

const route = useRoute();
const { locale, t } = useI18n();
const other = computed(() => getOtherServices(locale.value).find((item) => item.slug === route.params.slug));
if (!other.value) {
  throw createError({ statusCode: 404, statusMessage: "Service not found", fatal: true });
}

const isSocialService = computed(() => other.value.slug === "social-media-content-marketing");

useSeo(() => ({
    title: `${other.value?.title || "Consulenza digitale"} | KLYK Studio`,
    description: other.value.metaDescription || other.value.description.slice(0, 155),
    path: localizedPath(locale.value, "otherServices", { slug: route.params.slug }),
    lang: locale.value,
    image: other.value?.image,
    alternates: [
        { hreflang: "it", path: localizedPath("it", "otherServices", { slug: route.params.slug }) },
        { hreflang: "en", path: localizedPath("en", "otherServices", { slug: route.params.slug }) },
        { hreflang: "x-default", path: localizedPath("it", "otherServices", { slug: route.params.slug }) },
    ],
    schemas: [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: other.value?.title || "Consulenza digitale",
            description: other.value?.description,
            provider: { "@id": STUDIO_ID, name: "KLYK Studio" },
            areaServed: ["Italia", "Europa"],
            url: absoluteUrl(localizedPath(locale.value, "otherServices", { slug: route.params.slug })),
        },
        breadcrumbSchema([
            { name: t("common.home"), path: localizedPath(locale.value, "home") },
            { name: t("common.services"), path: localizedPath(locale.value, "home") },
            { name: other.value?.title || "Servizio", path: localizedPath(locale.value, "otherServices", { slug: route.params.slug }) },
        ]),
    ],
}));
</script>
