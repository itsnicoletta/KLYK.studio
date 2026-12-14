<script setup>
import { useSeo } from '../utils/seo.js'

useSeo({
  title: 'Camelot Floor – Terms | KLYK Studio',
  description: 'Terms for using Camelot Floor, including the licence, trial, renewal and cancellation.',
  path: '/camelot-floor/terms',
  lang: 'en',
})
useHead({ meta: [{ name: 'theme-color', content: '#F4F1EA' }] })

import CamelotFloorFooter from '../components/CamelotFloorFooter.vue'
import { ACCOUNT_URL, BUSINESS_DETAILS, PRICE, SUPPORT_EMAIL, TRIAL_DAYS, supportLink } from '../data/camelotFloor.js'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#F4F1EA] font-sans text-[#17161A] [--color-text-secondary:#5F5A50]">
    <main class="mx-auto w-full max-w-3xl flex-1 px-5 pt-12 pb-16 leading-relaxed sm:px-8 sm:pt-20">
      <header class="mb-9">
        <p class="mb-4 text-sm font-semibold"><a href="/camelot-floor" class="underline">Camelot Floor</a> · By NPF · for DJs</p>
        <h1 class="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Camelot Floor – Terms</h1>
        <p class="mt-3 text-sm text-[#5F5A50]">Last updated: 9 December 2026</p>
      </header>

      <div class="space-y-5">
        <p><strong>Who we are.</strong> Camelot Floor is made by Nicoletta Pelosi (NPF), with <a href="/" class="underline">klyk.studio</a>. Business details: {{ BUSINESS_DETAILS }}. Contact <a :href="supportLink" class="underline">{{ SUPPORT_EMAIL }}</a>.</p>
        <p><strong>The licence.</strong> A subscription gives you a personal, non-transferable licence to use Camelot Floor on up to 3 computers while it is active. You may not resell, share your key publicly, copy, modify or reverse-engineer the app.</p>
        <p><strong>Price, trial and renewal.</strong> The subscription costs {{ PRICE }}, VAT included. Polar (polar.sh) is the merchant of record and handles payments, invoices and taxes. New subscribers get a {{ TRIAL_DAYS }}-day free trial. Cancel before the trial ends and you pay nothing. Otherwise the subscription renews automatically every year until cancelled. We will email you before any price change. The new price applies at the next renewal.</p>
        <p><strong>Cancel anytime.</strong> Cancel in one click at <a :href="ACCOUNT_URL" class="underline">Manage subscription</a> or by <a :href="supportLink" class="underline">emailing us</a>. The app keeps working until the end of the period you paid for. There is no refund for the unused part of a paid year unless the law requires one.</p>
        <p><strong>Right of withdrawal (EU).</strong> You generally have 14 days to withdraw from a purchase. Where the legal exception for digital content applies, you may lose that right when delivery begins if you expressly consented in advance to immediate delivery, acknowledged the loss of the right and received confirmation of that agreement. The {{ TRIAL_DAYS }}-day trial lets you try the app before paying. If something does not work, <a :href="supportLink" class="underline">write to us</a> anyway and we'll sort it out.</p>
        <p><strong>Beta codes.</strong> Codes from us are personal, valid until the date we state and cannot be exchanged for money.</p>
        <p><strong>Updates and availability.</strong> Updates are included while the subscription is active. The app needs internet to activate and check the licence. It works offline for up to 30 days. We do our best but cannot guarantee it works with every version of rekordbox or every setup.</p>
        <p><strong>Liability.</strong> The app helps you choose keys. Musical decisions are yours. Nothing here limits your rights as a consumer under the law.</p>
        <p><strong>Copyright.</strong> Camelot Floor, its code, design, name and logo are © 2026 Nicoletta Pelosi (NPF). All rights reserved. “Camelot” refers to the Camelot wheel notation. rekordbox is a trademark of AlphaTheta Corporation, and Camelot Floor is not affiliated with it.</p>
        <p><strong>Law.</strong> Italian law applies. If you are a consumer, you also keep the protections of your own country and can go to your local court.</p>
        <p><strong>Changes.</strong> We may update these terms. The date at the top shows the latest version.</p>
      </div>
    </main>
    <CamelotFloorFooter />
  </div>
</template>
