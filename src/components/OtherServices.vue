<template>
    <div class="flex flex-col p-4 max-sm:p-0 w-full h-full">
        <router-link :to="serviceUrl" class="flex flex-1">
            <div class="w-full bg-white shadow-md rounded-4xl p-8 max-lg:p-6">

                <h5 class="font-display text-2xl font-medium text-[var(--color-bg-body)]  ">{{ props.service.title }}</h5>
                <p class="mt-4 text-base text-neutral-800">{{ props.service.description }}</p>

            </div>
        </router-link>
    </div>
</template>

<script setup>
import { computed } from "vue";
import { localizedPath, useI18n } from "../i18n";
const props = defineProps({
    service: {
        type: Object,
        required: true,
    },
    to: { type: String, default: "" },
});
const { locale } = useI18n();
const serviceUrl = computed(() => props.to || localizedPath(locale.value, "otherServices", { slug: props.service.slug }));

</script>

