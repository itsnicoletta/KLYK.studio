<template>
    <article class="group relative isolate flex min-w-0 flex-col
           w-full sm:w-[46%] lg:w-[20vw]
           min-h-80 sm:min-h-90 xl:min-h-[max(23rem,44vh)]
           rounded-4xl overflow-hidden
           focus-within:ring-2 focus-within:ring-[var(--color-text-primary)] focus-within:ring-offset-4 focus-within:ring-offset-[var(--color-bg-body)]
           transition-transform duration-300 ease-out hover:-translate-y-2">
        <!-- SFONDO: immagine -->
        <div class="absolute inset-0 -z-20 bg-center bg-cover" :style="{ backgroundImage: `url(${service.image})` }"
            aria-hidden="true"></div>

        <div class="absolute inset-0 -z-10
             bg-black/55
             transition-opacity duration-700 ease-in-out
             group-hover:opacity-70" aria-hidden="true"></div>

        <div class="absolute inset-0 -z-10
             opacity-60 group-hover:opacity-80
             transition-opacity duration-700 ease-in-out
             bg-gradient-to-bl from-white/0 to-black/70" aria-hidden="true"></div>

        <router-link :to="serviceUrl" class="relative z-10 flex w-full flex-1">
            <div class="flex w-full min-w-0 flex-col justify-end gap-4 p-5 sm:p-6 xl:p-5 2xl:p-6">
                <div class="flex min-w-0 flex-col gap-3 wrap-break-word">
                    <h4 class="font-display font-regular text-[var(--color-text-primary)] leading-[1.05]
                               text-3xl xl:text-2xl 2xl:text-3xl
                               [@media(max-height:820px)]:lg:text-2xl [@media(max-height:700px)]:lg:text-[1.7rem]">
                        {{ service.title }}
                    </h4>

                    <p class="text-base-300 max-md:text-lg [@media(max-height:820px)]:lg:text-sm [@media(max-height:700px)]:lg:text-[0.9rem]">
                        {{ service.subtitle }}
                    </p>

                    <ul v-if="service.bullets?.length" class="hidden md:flex flex-col gap-2 text-base text-base-300 [@media(max-height:820px)]:lg:gap-1.5 [@media(max-height:820px)]:lg:text-sm [@media(max-height:700px)]:lg:text-[0.9rem]">
                        <li v-for="(b, i) in service.bullets" :key="i" class="flex items-start gap-2">
                            <span class="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--color-text-primary)] shrink-0"></span>
                            <span class="leading-relaxed">{{ b }}</span>
                        </li>
                    </ul>
                </div>

                <div aria-hidden="true" class="self-end shrink-0 bg-[var(--color-text-primary)] rounded-full p-3
                 transition-transform duration-300 ease-out
                 group-hover:translate-x-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="w-6 h-6 text-[var(--color-bg-body)]
                   transition-transform duration-300 ease-out
                   group-hover:translate-x-0.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </div>
            </div>
        </router-link>
    </article>
</template>

<script setup>
import { computed } from "vue";
import { localizedPath, useI18n } from "../i18n";

const { service, to } = defineProps({
    service: { type: Object, required: true },
    to: { type: String, default: "" },
});
const { locale } = useI18n();

const serviceUrl = computed(() => to || localizedPath(locale.value, "services", { slug: service.slug }));
</script>

