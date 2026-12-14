<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import wheelGuide from '../data/projectsAssets/camelot-floor-2.png'
import settings from '../data/projectsAssets/camelot-floor-3.png'
import { absoluteUrl, FOUNDER_ID, useSeo } from '../utils/seo.js'
import CamelotFloorFooter from '../components/CamelotFloorFooter.vue'
import { ACCOUNT_URL, ANNUAL_PRICE_EUR, DOWNLOAD_URL, KEY_URL, PRICE, SUPPORT_EMAIL, TRIAL, TRIAL_DAYS, supportLink } from '../data/camelotFloor.js'

const appDescription = `Camelot Floor is a Windows app for DJs. Choose how the floor feels and the Camelot wheel suggests which key to mix into next. ${TRIAL}, then ${PRICE}.`
useSeo({
  title: 'Camelot Floor – Camelot wheel mixing app for DJs | KLYK Studio',
  description: appDescription,
  path: '/camelot-floor',
  image: '/images/camelot-floor-1.png?v=2',
  lang: 'en',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': absoluteUrl('/camelot-floor#app'),
    name: 'Camelot Floor',
    url: absoluteUrl('/camelot-floor'),
    description: appDescription,
    operatingSystem: 'Windows 10, Windows 11',
    applicationCategory: 'MultimediaApplication',
    author: { '@id': FOUNDER_ID, name: 'Nicoletta Pelosi' },
    downloadUrl: DOWNLOAD_URL,
    offers: {
      '@type': 'Offer',
      url: KEY_URL,
      price: ANNUAL_PRICE_EUR,
      priceCurrency: 'EUR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: ANNUAL_PRICE_EUR,
        priceCurrency: 'EUR',
        billingDuration: 'P1Y',
      },
    },
  },
})
useHead({ meta: [{ name: 'referrer', content: 'no-referrer' }, { name: 'theme-color', content: '#F4F1EA' }] })

const trialButtonLabel = `Try it free for ${TRIAL_DAYS} days`

const checkoutReturned = ref(false)
const checkoutFlag = 'cf_checkout_done'
const checkoutCookie = `${checkoutFlag}=1`
function cookieScope() {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  return `Path=/camelot-floor; SameSite=Lax${secure}`
}

function updateCheckoutBanner(visible) {
  checkoutReturned.value = visible
  try {
    if (visible) sessionStorage.setItem(checkoutFlag, '1')
    else sessionStorage.removeItem(checkoutFlag)
  } catch {
    // The banner still works when storage is disabled.
  }
}

function syncCheckoutBanner() {
  updateCheckoutBanner(document.cookie.split('; ').includes(checkoutCookie))
}

function dismissCheckoutBanner() {
  document.cookie = `${checkoutFlag}=; Max-Age=0; ${cookieScope()}`
  updateCheckoutBanner(false)
}

onMounted(() => {
  const returnUrl = new URL(window.location.href)
  const checkoutParams = ['customer_session_token', 'checkout_id']
  const hasCheckoutReturn = checkoutParams.some((param) => returnUrl.searchParams.has(param))

  if (hasCheckoutReturn) {
    checkoutParams.forEach((param) => returnUrl.searchParams.delete(param))
    window.history.replaceState(window.history.state, '', returnUrl)
    document.cookie = `${checkoutCookie}; ${cookieScope()}`
  }

  requestAnimationFrame(() => {
    if (hasCheckoutReturn) updateCheckoutBanner(true)
    else syncCheckoutBanner()
  })
  window.addEventListener('focus', syncCheckoutBanner)
  window.addEventListener('pageshow', syncCheckoutBanner)
})

onUnmounted(() => {
  window.removeEventListener('focus', syncCheckoutBanner)
  window.removeEventListener('pageshow', syncCheckoutBanner)
})
</script>

<template>
  <div class="min-h-screen bg-[#F4F1EA] font-sans text-[#17161A] [--color-text-secondary:#5F5A50]">
    <main class="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 sm:pt-20 lg:px-12">
      <div role="status">
        <section v-if="checkoutReturned" class="mb-8 grid justify-items-start gap-3 rounded-2xl border border-[#DCD6C9] bg-[#FFFDF8] p-5 sm:p-6">
          <div class="flex w-full items-start justify-between gap-3">
            <p class="font-display text-2xl font-semibold">You're in. Your key is on its way.</p>
            <button type="button" aria-label="Dismiss checkout confirmation" class="grid size-11 shrink-0 place-items-center rounded-full text-2xl hover:bg-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-offset-2" @click="dismissCheckoutBanner">×</button>
          </div>
          <p>Check your email for your Camelot Floor licence key (it starts with CF-). Download the app, open it and paste the key when it asks.</p>
          <a class="action primary-action" :href="DOWNLOAD_URL">Download for Windows</a>
          <p class="text-sm text-[#5F5A50]">No email after a few minutes? Check spam, or <a :href="supportLink" class="underline">write to us</a></p>
          <p class="text-sm text-[#5F5A50]"><a href="/camelot-floor/terms" class="underline">Terms</a> · <a href="/camelot-floor/privacy" class="underline">Privacy</a></p>
        </section>
      </div>
      <header class="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-10">
        <div>
          <p class="mb-4 text-sm font-semibold text-[#5F5A50]">By NPF · for DJs</p>
          <h1 class="font-display text-5xl font-semibold leading-none tracking-tight sm:text-6xl xl:text-7xl">Camelot Floor</h1>
          <p class="mt-5 max-w-md text-lg leading-relaxed sm:text-xl">Tell it how the floor feels. The Camelot wheel shows which key to mix into next.</p>
          <div class="mt-7 flex flex-wrap items-start gap-3">
            <a class="action primary-action" :href="DOWNLOAD_URL">Download for Windows</a>
            <a class="action hover:bg-[#FFFDF8]" :href="KEY_URL" target="_blank" rel="noopener">{{ trialButtonLabel }}</a>
          </div>
          <p class="mt-3 text-sm text-[#5F5A50] lg:hidden">Camelot Floor runs on Windows. Open this page on your PC to download.</p>
          <p class="mt-3 text-sm text-[#5F5A50]">{{ TRIAL }}, then {{ PRICE }} · Windows 10 and 11 · 80 MB · Cancel anytime</p>
          <p class="mt-3 text-sm text-[#5F5A50]">By getting Camelot Floor you agree to our <a class="underline" href="/camelot-floor/privacy">Privacy policy</a>.</p>
        </div>
        <img class="screenshot" src="/images/camelot-floor-1.png?v=2" width="2400" height="1350" fetchpriority="high" alt="Camelot Floor app with five dance floor states and the Camelot wheel" />
      </header>

      <section class="section">
        <h2 class="section-title">How it works</h2>
        <ul class="grid gap-3 leading-relaxed sm:grid-cols-3">
          <li class="step"><strong>Read the floor.</strong> Pick one of five states: Empty floor, A few dancing, Losing them, Packed, Bring it down.</li>
          <li class="step"><strong>See the next key.</strong> The wheel lights up the two best keys to mix into, and every other compatible one.</li>
          <li class="step"><strong>Know why.</strong> A guide in the app explains each jump musically. The wheel trains your ear; in the end, you mix by feel.</li>
        </ul>
      </section>

      <section class="section">
        <h2 class="section-title">Follows what you play</h2>
        <ul class="grid gap-x-8 gap-y-3 leading-relaxed sm:grid-cols-2">
          <li><strong>rekordbox:</strong> follows the track you're playing.</li>
          <li><strong>Your computer's audio:</strong> listens and finds the key, with any software.</li>
          <li><strong>Your phone:</strong> scan a QR code and it opens on your phone over Wi-Fi, in sync with the PC.</li>
          <li><strong>Camelot or classic:</strong> write keys as 8A, Am, or both.</li>
        </ul>
        <div class="mt-7 grid gap-4 md:grid-cols-2">
          <img class="screenshot" :src="wheelGuide" width="2400" height="1350" loading="lazy" alt="Camelot wheel next to the guide explaining why each key jump works" />
          <img class="screenshot" :src="settings" width="2400" height="1350" loading="lazy" alt="Settings showing Camelot and classic key notation, 8A and Am" />
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Install in a minute</h2>
        <ol class="list-decimal space-y-3 pl-5 leading-relaxed">
          <li>Click <strong>Download for Windows</strong> and open the file.</li>
          <li>Windows may say "Windows protected your PC". The app isn't signed yet: click <strong>More info</strong>, then <strong>Run anyway</strong>.</li>
          <li>Click <strong>{{ trialButtonLabel }}</strong>, check out (no charge during the trial; got a beta code? enter it there), and paste the licence key into the app when it asks.</li>
          <li>The app updates itself when a new version is out.</li>
        </ol>
        <p class="mt-4 text-sm text-[#5F5A50]">Beta tester? Use your code at checkout: your first year is free.</p>
      </section>
      <section class="section">
        <h2 class="section-title">Help</h2>
        <ul class="mb-5 grid gap-3 leading-relaxed">
          <li><strong>How does the trial work?</strong> You get your key right away and use the app for {{ TRIAL_DAYS }} days. If you cancel before the trial ends, you pay nothing; otherwise it renews at {{ PRICE }}.</li>
          <li><strong>What do I get?</strong> All features and every update while your subscription is active, on up to 3 computers.</li>
          <li><strong>What happens if I cancel?</strong> The app keeps working until the end of the year you paid for, then it asks for an active licence.</li>
          <li><strong>Manage or cancel:</strong> <a :href="ACCOUNT_URL" class="underline">Manage my subscription</a></li>
          <li><strong>Works offline?</strong> Yes. It checks the licence when it can reach the internet, and keeps working for up to 30 days without a connection.</li>
        </ul>
        <p class="mb-3"><a href="/camelot-floor/terms" class="underline">Terms</a> · <a href="/camelot-floor/privacy" class="underline">Privacy</a></p>
        <p>
          Something not working, or an idea? Write to us:
          <a :href="supportLink" class="underline">{{ SUPPORT_EMAIL }}</a>
        </p>
      </section>
    </main>
    <CamelotFloorFooter />
  </div>
</template>

<style scoped>
.action {
  --color-text-secondary: #17161a;
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.15rem;
  border: 1px solid currentColor;
  border-radius: 9999px;
  font-weight: 600;
}

.action.primary-action {
  --color-text-secondary: #f4f1ea;
  border-color: #17161a;
  background: #17161a;
}

.primary-action:hover {
  background: #383630;
}

.action:focus-visible {
  outline: 2px solid #17161a;
  outline-offset: 3px;
}

.screenshot {
  width: 100%;
  height: auto;
  border: 1px solid #dcd6c9;
  border-radius: 1rem;
}

.section {
  margin-top: clamp(2.5rem, 6vw, 5rem);
  padding-top: clamp(1.5rem, 3vw, 2.5rem);
  border-top: 1px solid #dcd6c9;
}

.section-title {
  margin-bottom: 1rem;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 600;
  line-height: 1.1;
}

.step {
  padding: 1.15rem;
  border: 1px solid #dcd6c9;
  border-radius: 1rem;
  background: #fffdf8;
}
</style>
