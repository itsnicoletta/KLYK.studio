<template>
  <section id="packages" aria-labelledby="packages-title">
    <header class="mb-8 max-w-2xl sm:mb-10" :class="copy.period ? '' : 'mx-auto text-center'">
      <h2 id="packages-title" class="font-display text-3xl font-medium sm:text-4xl">
        {{ copy.title }}
      </h2>
      <p class="mt-4 text-base-300 sm:text-lg">{{ copy.intro }}</p>
    </header>

    <div class="mx-auto grid max-w-7xl gap-5 lg:gap-8" :class="copy.period ? 'lg:grid-cols-3' : 'md:grid-cols-3'">
      <article v-for="plan in copy.plans" :key="plan.id"
        class="flex min-w-0 flex-col gap-6 rounded-4xl border p-6 sm:p-8 md:p-5 lg:p-8"
        :class="plan.id === featuredId
          ? (copy.period ? 'border-accent/70 bg-accent/5' : 'border-white/60 bg-white/10')
          : 'border-white/20 bg-white/5'">
        <div :class="{ 'flex-1': !plan.includes?.length && !plan.details?.length }">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-display text-xl font-medium text-base-300">{{ plan.name }}</h3>
            <span v-if="copy.recommended && plan.id === featuredId"
              class="rounded-full border border-accent/60 px-2.5 py-1 text-xs font-semibold">
              {{ copy.recommended }}
            </span>
          </div>
          <p class="mt-3 font-display text-2xl font-medium leading-tight lg:text-3xl">{{ plan.outcome }}</p>
          <p v-if="plan.monthlyEuro" class="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span class="text-sm text-base-300">{{ copy.priceFrom }}</span>
            <span class="font-display text-3xl font-semibold">{{ euroFormatter.format(plan.monthlyEuro) }}</span>
            <span class="text-sm text-base-300">{{ copy.period }}</span>
          </p>
          <p class="mt-3 text-base-300">{{ plan.description }}</p>
        </div>

        <ul v-if="plan.includes?.length" class="flex-1 space-y-3 border-t border-white/20 pt-5">
          <li v-for="item in plan.includes" :key="item" class="flex items-start gap-3 text-base-300">
            <span aria-hidden="true" class="mt-2 size-1.5 shrink-0 rounded-full bg-current" />
            {{ item }}
          </li>
        </ul>

        <dl v-if="plan.details?.length" class="flex-1 divide-y divide-white/15 border-y border-white/15 text-sm sm:text-base">
          <div v-for="detail in plan.details" :key="detail.label" class="flex justify-between gap-3 py-3">
            <dt class="text-base-300">{{ detail.label }}</dt>
            <dd class="shrink-0 font-semibold tabular-nums">{{ detail.value }}</dd>
          </div>
        </dl>

        <RouterLink :to="{ path: localizedPath(locale, 'contacts'), query: { package: plan.id } }"
          class="group rounded-full border border-white/40 px-4 py-3 text-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          :class="plan.id === featuredId
            ? 'bg-white text-[#141414]! hover:bg-white/85'
            : 'text-white! hover:bg-white hover:text-[#141414]!'">
          <span :class="plan.id === featuredId ? 'text-[#141414]' : 'text-white group-hover:text-[#141414]'">
            {{ t("packages.contact") }}<span class="sr-only"> ({{ plan.name }})</span>
          </span>
        </RouterLink>
      </article>
    </div>

    <aside v-if="copy.notes?.length" class="mx-auto mt-8 max-w-7xl rounded-3xl border border-white/20 px-6 py-5">
      <h3 class="font-display text-xl font-medium">{{ copy.notesTitle }}</h3>
      <ul class="mt-2 space-y-1 text-sm text-base-300 sm:text-base">
        <li v-for="note in copy.notes" :key="note">{{ note }}</li>
      </ul>
    </aside>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { localizedPath, useI18n } from "../i18n";

defineProps({
  copy: { type: Object, required: true },
  featuredId: { type: String, required: true },
});

const { locale, t } = useI18n();
const euroFormatter = computed(() => new Intl.NumberFormat(locale.value === "it" ? "it-IT" : "en-IE", {
  style: "currency",
  currency: "EUR",
}));
</script>
