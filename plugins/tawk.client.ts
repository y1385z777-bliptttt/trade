export default defineNuxtPlugin(() => {
  if (document.getElementById('tawk-to-script')) return

  window.Tawk_API = window.Tawk_API || {}
  window.Tawk_LoadStart = new Date()

  const script = document.createElement('script')
  script.id = 'tawk-to-script'
  script.async = true
  script.src = 'https://embed.tawk.to/6a17fce7f120101c3239456f/1jpmr7q65'
  script.charset = 'UTF-8'
  script.setAttribute('crossorigin', '*')

  document.body.appendChild(script)
})

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>
    Tawk_LoadStart?: Date
  }
}
