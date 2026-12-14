const measurementId = 'G-GJ6409R33M'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.dev) return

  nuxtApp.hook('app:mounted', () => {
    function initAnalytics() {
      window.dataLayer ||= []
      window.gtag ||= function () { window.dataLayer.push(arguments) }

      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
      document.head.appendChild(script)
      window.gtag('js', new Date())
      window.gtag('config', measurementId, { anonymize_ip: true })
    }

    if (window.requestIdleCallback) window.requestIdleCallback(initAnalytics, { timeout: 3000 })
    else window.setTimeout(initAnalytics, 2500)
  })
})
