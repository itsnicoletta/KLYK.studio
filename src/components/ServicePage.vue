<template>
  <Navbar />

  <main class="mx-auto w-full max-w-[80rem] px-5 pt-28 pb-16 sm:px-8 sm:pt-32 lg:px-12 lg:pt-40 lg:pb-24">
    <header class="grid items-center gap-8 pb-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pb-14">
      <div class="min-w-0">
        <h1 class="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.05] text-balance wrap-break-word">
          {{ service.title }}
        </h1>
        <p class="mt-4 max-w-xl text-xl leading-snug text-base-300 sm:text-2xl">
          {{ service.subtitle }}
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a v-if="showPackages || quotePackages" href="#packages"
            class="inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2 font-semibold text-[#141414]! transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4">
            <span class="text-[#141414]">{{ t(showPackages ? "servicePage.viewPackages" : "servicePage.viewQuotePackages") }}</span>
          </a>
          <RouterLink v-else :to="localizedPath(locale, 'contacts')"
            class="inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2 font-semibold text-[#141414]! transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4">
            <span class="text-[#141414]">{{ contactLabel || t("nav.cta") }}</span>
          </RouterLink>
          <RouterLink v-if="!contactLabel && !showPackages" :to="localizedPath(locale, 'quickAudit')"
            class="inline-flex min-h-11 items-center underline underline-offset-4">
            {{ t("common.bookCall") }}
          </RouterLink>
        </div>
      </div>

      <img :src="service.image" alt="" fetchpriority="high" decoding="async"
        class="aspect-[8/5] w-full rounded-2xl object-cover lg:rounded-3xl" />
    </header>

    <slot name="packages">
      <PricingPackages v-if="quotePackages" :copy="quotePackages" :featured-id="quotePackages.plans[1].id"
        class="scroll-mt-28 border-t border-white/20 py-10 lg:py-14" />
    </slot>

    <section class="grid gap-8 border-t border-white/20 py-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-14">
      <div>
        <h2 class="font-display text-2xl font-medium sm:text-3xl">{{ t("servicePage.overview") }}</h2>
        <p class="mt-3 max-w-xl leading-relaxed text-base-300">{{ service.description }}</p>
        <p class="mt-3 max-w-xl leading-relaxed text-base-300">{{ service.client }}</p>
      </div>
      <div>
        <h2 class="font-display text-2xl font-medium sm:text-3xl">{{ t("servicePage.includes") }}</h2>
        <ul class="mt-3 divide-y divide-white/15 border-y border-white/15 text-base-300">
          <li v-for="bullet in service.bullets" :key="bullet" class="py-3">{{ bullet }}</li>
        </ul>
      </div>
    </section>

    <slot />

    <section class="mt-12 border-t border-white/20 pt-9 lg:mt-16">
      <h2 class="font-display text-2xl font-medium sm:text-3xl">{{ t("servicePage.related") }}</h2>
      <ul class="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="{ item, page } in related" :key="item.slug">
          <RouterLink :to="localizedPath(locale, page, { slug: item.slug })"
            class="group flex min-h-12 items-center justify-between gap-4 border-b border-white/20 py-3 focus-visible:outline-2 focus-visible:outline-offset-2">
            <span class="group-hover:underline group-hover:underline-offset-4">{{ item.title }}</span>
            <span aria-hidden="true" class="text-accent">→</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>

  <Footer />
</template>

<script setup>
import { computed } from "vue";
import Navbar from "./Navbar.vue";
import Footer from "./Footer.vue";
import PricingPackages from "./PricingPackages.vue";
import { getServicePackages } from "../data/servicePackages.js";
import { getOtherServices, getServices, localizedPath, useI18n } from "../i18n";

const props = defineProps({
  service: { type: Object, required: true },
  showPackages: { type: Boolean, default: false },
  contactLabel: { type: String, default: "" },
});

const { locale, t } = useI18n();
const quotePackages = computed(() => getServicePackages(locale.value, props.service.slug));
const related = computed(() => [
  ...getServices(locale.value).filter((item) => item.slug !== props.service.slug).slice(0, 3)
    .map((item) => ({ item, page: "services" })),
  ...getOtherServices(locale.value).filter((item) => item.slug !== props.service.slug).slice(0, 2)
    .map((item) => ({ item, page: "otherServices" })),
]);
</script>
