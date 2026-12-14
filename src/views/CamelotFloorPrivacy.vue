<script setup>
import { useSeo } from '../utils/seo.js'

useSeo({
  title: 'Camelot Floor – Privacy policy | KLYK Studio',
  description: 'Privacy policy for Camelot Floor, the Windows Camelot wheel mixing app for DJs by NPF.',
  path: '/camelot-floor/privacy',
  lang: 'en',
})
useHead({ meta: [{ name: 'theme-color', content: '#F4F1EA' }] })

import CamelotFloorFooter from '../components/CamelotFloorFooter.vue'
import { BUSINESS_DETAILS, SUPPORT_EMAIL, supportLink } from '../data/camelotFloor.js'

const lastUpdated = '9 December 2026'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#F4F1EA] font-sans text-[#17161A] [--color-text-secondary:#5F5A50]">
    <main class="mx-auto w-full max-w-3xl flex-1 px-5 pt-12 pb-16 leading-relaxed sm:px-8 sm:pt-20">
      <header class="mb-9">
        <p class="mb-4 text-sm font-semibold"><a href="/camelot-floor" class="underline">Camelot Floor</a> · By NPF · for DJs</p>
        <h1 class="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Camelot Floor – Privacy policy</h1>
        <p class="mt-3 text-sm text-[#5F5A50]">Last updated: {{ lastUpdated }}</p>
      </header>

      <div class="space-y-5">
        <p>
          <strong>Who we are.</strong> Camelot Floor is made by NPF ({{ BUSINESS_DETAILS }}).
          For anything about your data, write to
          <a :href="supportLink" class="underline">{{ SUPPORT_EMAIL }}</a>.
          We are the data controller for the data described here, except where we say Polar or GitHub act on their own behalf.
        </p>

        <section class="space-y-4">
          <h2 class="font-display text-2xl font-semibold">What we collect, and why</h2>
          <p><strong>When you get a licence key.</strong> Polar (polar.sh) is the merchant of record for the paid annual subscription. Polar handles payments and taxes, has its own privacy policy, and collects your email address, country and payment details to sell and renew the subscription. We receive your email address, country, order and subscription status, and licence key so we can deliver and support your licence. Legal basis: performance of a contract (Art. 6(1)(b) GDPR).</p>
          <p><strong>When you activate the app.</strong> The app sends your licence key and a generic device label ("Camelot Floor · win32") to Polar to activate and periodically check the licence. Polar sees the IP address of the request. We don't send your computer's name, files or any other personal data. Legal basis: performance of a contract.</p>
          <p><strong>When the app updates.</strong> The app downloads updates and a small status file from GitHub (github.com), which sees the IP address of the request as part of serving the file. Legal basis: our legitimate interest in keeping the app working and secure (Art. 6(1)(f)).</p>
          <p><strong>What stays on your computer.</strong> Your settings, the playing key, track information read from rekordbox and the audio the app listens to are processed only on your computer and are never sent to us or anyone else. The phone view works over your local Wi-Fi network only. The app has no analytics or tracking.</p>
          <p><strong>Emails from us.</strong> We use your email to send what you need for your licence (your key, important notices about the app). We'll only send news if you ticked the box to receive it at checkout. You can unsubscribe at any time by writing to us. Legal basis: consent (Art. 6(1)(a)).</p>
        </section>

        <p><strong>How long we keep it.</strong> Subscription and order data: for as long as your subscription exists, plus the period the law requires for accounting records. News subscription: until you unsubscribe.</p>
        <p><strong>Who else receives it.</strong> Polar (checkout, licences, payments, taxes) and GitHub (downloads and updates). Both may process data outside the European Economic Area under their own safeguards, such as the European Commission's standard contractual clauses. We don't sell your data or share it with anyone else.</p>
        <p>
          <strong>Your rights.</strong> You can ask to access, correct, delete or export your data, to restrict or object to its processing, and to withdraw consent at any time, by writing to
          <a :href="supportLink" class="underline">{{ SUPPORT_EMAIL }}</a>.
          You can also complain to your data protection authority; in Italy that's the Garante per la protezione dei dati personali (garanteprivacy.it).
        </p>
        <p><strong>Changes.</strong> If we change this policy, we'll update the date at the top.</p>
      </div>
    </main>
    <CamelotFloorFooter />
  </div>
</template>
