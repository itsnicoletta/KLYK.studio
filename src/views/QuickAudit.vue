<template>
    <Navbar />
    <ShaderTop />

    <main class="mx-auto w-full max-w-[80rem] px-6 pt-28 pb-16 sm:px-8 sm:pt-36 lg:px-14 lg:pt-44">
        <header class="grid gap-8 pb-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
            <div class="min-w-0">
                <h1 class="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-tight">
                    {{ t("audit.h1") }}
                </h1>
                <p class="mt-4 max-w-xl text-xl leading-snug text-base-300">{{ t("audit.subtitle") }}</p>
                <a href="#booking"
                    class="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2 font-semibold transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span class="text-[#141414]">{{ t("audit.slot") }}</span>
                </a>
            </div>

            <div class="border-l-2 border-accent pl-5">
                <h2 class="font-display text-xl font-medium">{{ t("audit.agendaTitle") }}</h2>
                <ul class="mt-3 list-disc space-y-2 pl-5 text-base-300">
                    <li v-for="item in t('audit.agenda')" :key="item">{{ item }}</li>
                </ul>
            </div>
        </header>

        <section id="booking" aria-labelledby="booking-title"
            class="flex scroll-mt-24 flex-col items-center gap-6 border-t border-white/20 py-10 lg:py-14">
            <div class="text-center">
                <h2 id="booking-title" class="font-display text-3xl font-medium">{{ t("audit.bookingTitle") }}</h2>
                <p class="mt-2 text-base-300">{{ t("audit.bookingText") }}</p>
                <a :href="CALENDLY_URL" target="_blank" rel="noopener noreferrer"
                    class="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">
                    {{ t("audit.calendarLink") }}
                </a>
            </div>
            <div v-show="!calendarUnavailable" ref="calendlyHostEl"
                class="h-[clamp(720px,80vh,900px)] w-full max-w-4xl max-sm:w-[calc(100%+3rem)]" />
        </section>

        <!-- FORM (after booking) -->
        <section v-if="showIntakeForm" id="intake-form" class="w-full">
            <div class="mx-auto w-full max-w-3xl rounded-4xl border border-[var(--color-body-primary)] bg-black/20 p-8
               max-sm:p-5">
                <h3 class="font-display font-medium text-2xl max-sm:text-xl">
                    {{ t("audit.intake") }}
                </h3>
                <p class="mt-2 text-base opacity-80 max-sm:text-sm">
                    {{ t("audit.intakeText") }}
                </p>

                <form class="mt-7 flex flex-col gap-5 max-sm:mt-6 max-sm:gap-4" name="quick-audit-intake" method="POST"
                    action="/" @submit.prevent="submitIntake">
                    <!-- Netlify honeypot -->
                    <input v-model="form.botField" type="text" name="bot-field" class="hidden" tabindex="-1"
                        autocomplete="off" />
                    <input type="hidden" name="form-name" value="quick-audit-intake" />
                    <input type="hidden" name="source_path" :value="route.fullPath" />
                    <input type="hidden" name="submitted_at" :value="submittedAt" />

                    <div class="grid grid-cols-2 gap-5 max-md:grid-cols-1 max-sm:gap-4">
                        <div class="flex flex-col gap-2">
                            <label for="call-name" class="text-sm font-medium">{{ t("contacts.name") }}</label>
                            <input v-model.trim="form.name" id="call-name" name="name" type="text" autocomplete="name" required :placeholder="t('contacts.namePlaceholder')"
                                class="w-full rounded-2xl border border-[var(--color-body-primary)]
                       bg-black/10 px-4 py-3 text-base
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-text-primary)]
                       max-sm:text-sm" />
                        </div>

                        <div class="flex flex-col gap-2">
                            <label for="call-email" class="text-sm font-medium">{{ t("contacts.email") }}</label>
                            <input v-model.trim="form.email" id="call-email" name="email" type="email" autocomplete="email" required
                                placeholder="you@email.com" class="w-full rounded-2xl border border-[var(--color-body-primary)]
                       bg-black/10 px-4 py-3 text-base
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-text-primary)]
                       max-sm:text-sm" />
                        </div>

                        <div class="flex flex-col gap-2">
                            <label for="call-objective" class="text-sm font-medium">{{ t("audit.objective") }}</label>
                            <select v-model="form.objective" id="call-objective" name="objective" required class="w-full rounded-2xl border border-[var(--color-body-primary)]
                       bg-black/10 px-4 py-3 text-base
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-text-primary)]
                       max-sm:text-sm">
                                <option value="" disabled>{{ t("audit.select") }}</option>
                                <option v-for="(label, value) in t('audit.objectives')" :key="value" :value="value"
                                    class="bg-stone-700 text-[var(--color-text-primary)]">{{ label }}</option>
                            </select>
                        </div>

                        <div class="flex flex-col gap-2">
                            <label for="call-budget" class="text-sm font-medium">{{ t("audit.budget") }}</label>
                            <select v-model="form.budget" id="call-budget" name="budget" class="w-full rounded-2xl border border-[var(--color-body-primary)]
                       bg-black/10 px-4 py-3 text-base
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-text-primary)]
                       max-sm:text-sm">
                                <option value="">{{ t("audit.select") }}</option>
                                <option v-for="(label, value) in t('audit.budgets')" :key="value" :value="value"
                                    class="bg-stone-700 text-[var(--color-text-primary)]">{{ label }}</option>
                            </select>
                        </div>
                    </div>

                    <div class="flex flex-col gap-2">
                        <label for="call-timeline" class="text-sm font-medium">{{ t("audit.timeline") }}</label>
                        <select v-model="form.timeline" id="call-timeline" name="timeline" class="w-full rounded-2xl border border-[var(--color-body-primary)]
                     bg-black/10 px-4 py-3 text-base
                     focus:outline-none focus:ring-2 focus:ring-[var(--color-text-primary)]
                     max-sm:text-sm">
                            <option value="">{{ t("audit.select") }}</option>
                            <option v-for="(label, value) in t('audit.timelines')" :key="value" :value="value"
                                class="bg-stone-700 text-[var(--color-text-primary)]">{{ label }}</option>
                        </select>
                    </div>

                    <div class="flex flex-col gap-2">
                        <label for="call-notes" class="text-sm font-medium">{{ t("audit.notes") }}</label>
                        <textarea v-model.trim="form.notes" id="call-notes" name="notes" rows="4"
                            :placeholder="t('contacts.messagePlaceholder')" class="w-full rounded-2xl border border-[var(--color-body-primary)]
                     bg-black/10 px-4 py-3 text-base
                     focus:outline-none focus:ring-2 focus:ring-[var(--color-text-primary)]
                     max-sm:text-sm" />
                    </div>

                    <input type="hidden" name="calendly_event_uri" :value="booking.eventUri" />
                    <input type="hidden" name="calendly_invitee_uri" :value="booking.inviteeUri" />

                    <div class="pt-2 flex flex-row gap-4 items-center max-sm:flex-col max-sm:items-start max-sm:gap-3">
                        <Button variant="primary" size="large" type="submit" :disabled="submitting"
                            class="max-sm:w-full">
                            {{ submitting ? t("contacts.sending") : t("audit.send") }}
                        </Button>

                        <p class="text-sm opacity-75">
                            {{ t("contacts.privacy") }}
                        </p>
                    </div>

                    <p v-if="submitOk" class="text-base opacity-90 max-sm:text-sm">
                        {{ t("audit.ok") }}
                    </p>
                    <p v-if="submitError" class="text-base opacity-90 max-sm:text-sm">
                        {{ t("contacts.error") }}
                    </p>
                </form>
            </div>
        </section>
    </main>

    <ShaderBottom />
    <Footer />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'


import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import ShaderTop from '../components/ShaderTop.vue'
import ShaderBottom from '../components/ShaderBottom.vue'
import Button from '../components/Button.vue'
import { absoluteUrl, breadcrumbSchema, STUDIO_ID, useSeo } from '../utils/seo.js'
import { localizedPath, useI18n } from '../i18n'

const CALENDLY_URL = 'https://calendly.com/klyk-studio/quick-audit'
const { locale, t } = useI18n()
const route = useRoute()

const calendlyHostEl = ref(null)
const calendarUnavailable = ref(false)

const showIntakeForm = ref(false)
const submitting = ref(false)
const submitOk = ref(false)
const submitError = ref(false)
const submittedAt = ref('')

const booking = ref({ eventUri: '', inviteeUri: '' })

const form = ref({
    botField: '',
    name: '',
    email: '',
    objective: '',
    budget: '',
    timeline: '',
    notes: ''
})

/* ---------------- Calendly embed ---------------- */
function loadCalendlyScript() {
    if (window.Calendly?.initInlineWidget) return Promise.resolve()

    return new Promise((resolve, reject) => {
        const existing = document.querySelector(
            'script[src="https://assets.calendly.com/assets/external/widget.js"]'
        )
        const script = existing || document.createElement('script')
        script.addEventListener('load', resolve, { once: true })
        script.addEventListener('error', () => {
            script.remove()
            reject(new Error('Calendly script failed'))
        }, { once: true })
        if (!existing) {
            script.src = 'https://assets.calendly.com/assets/external/widget.js'
            script.async = true
            document.body.appendChild(script)
        }
    })
}

function initCalendly() {
    if (!calendlyHostEl.value) return
    if (!window.Calendly?.initInlineWidget) {
        calendarUnavailable.value = true
        return
    }

    calendlyHostEl.value.innerHTML = ''
    window.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: calendlyHostEl.value
    })
}

/* ---------------- Calendly postMessage ---------------- */
function isCalendlyEvent(e) {
    return e?.origin === 'https://calendly.com' && e?.data?.event?.startsWith?.('calendly.')
}

async function onCalendlyMessage(e) {
    if (!isCalendlyEvent(e)) return

    if (e.data.event === 'calendly.event_scheduled') {
        booking.value.eventUri = e.data?.payload?.event?.uri ?? ''
        booking.value.inviteeUri = e.data?.payload?.invitee?.uri ?? ''

        showIntakeForm.value = true
        submitOk.value = false
        submitError.value = false

        await nextTick()
        document.getElementById('intake-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

function encode(data) {
    return new URLSearchParams(data).toString()
}

/* ---------------- Netlify Forms submit ---------------- */
async function submitIntake(event) {
    submitOk.value = false
    submitError.value = false
    submitting.value = true

    try {
        const formEl = event.currentTarget
        submittedAt.value = new Date().toISOString()
        await nextTick()

        const formData = new FormData(formEl)
        formData.set('form-name', 'quick-audit-intake')
        formData.set('submitted_at', submittedAt.value)
        formData.set('source_path', route.fullPath)
        formData.set('calendly_event_uri', booking.value.eventUri)
        formData.set('calendly_invitee_uri', booking.value.inviteeUri)

        const res = await fetch('/forms.html', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: encode(formData)
        })

        if (!res.ok) throw new Error('Submit failed')

        submitOk.value = true
    } catch (error) {
        submitError.value = true
    } finally {
        submitting.value = false
    }
}

onMounted(async () => {
    window.addEventListener('message', onCalendlyMessage)
    try {
        await loadCalendlyScript()
        initCalendly()
    } catch {
        calendarUnavailable.value = true
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('message', onCalendlyMessage)
})

useSeo(() => ({
    title: t("seo.auditTitle"),
    description: t("seo.auditDescription"),
    path: localizedPath(locale.value, "quickAudit"),
    lang: locale.value,
    alternates: [
        { hreflang: "it", path: localizedPath("it", "quickAudit") },
        { hreflang: "en", path: localizedPath("en", "quickAudit") },
        { hreflang: "x-default", path: localizedPath("it", "quickAudit") },
    ],
    schemas: [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: t("audit.h1"),
            provider: { "@id": STUDIO_ID, name: "KLYK Studio" },
            areaServed: ["Italia", "Europa"],
            serviceType: t("audit.h1"),
            url: absoluteUrl(localizedPath(locale.value, "quickAudit")),
        },
        breadcrumbSchema([
            { name: t("common.home"), path: localizedPath(locale.value, "home") },
            { name: t("audit.h1"), path: localizedPath(locale.value, "quickAudit") },
        ]),
    ],
}));
</script>

