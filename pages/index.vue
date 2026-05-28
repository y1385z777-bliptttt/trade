<script setup lang="ts">
import USelect from '@nuxt/ui/runtime/components/Select.vue'

const { t, locale, locales, setLocale } = useI18n()

const selectedLocale = computed({
  get: () => locale.value,
  set: (value) => {
    setLocale(value as typeof locale.value)
  }
})

const localeItems = computed(() =>
  locales.value.map((item) => {
    return {
      label: item.name ?? item.code,
      value: item.code
    }
  })
)

const localeSelectUi = {
  base: 'min-h-[46px] bg-white text-[#171717] border border-[#d9d2c9] shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus:outline-none focus-visible:outline-none font-bold',
  value: 'text-[#171717] font-bold',
  placeholder: 'text-[#171717]',
  trailingIcon: 'text-[#171717]',
  content: 'bg-white text-[#171717] border border-[#d9d2c9] ring-0 shadow-lg',
  viewport: 'bg-white divide-y-0',
  item: 'bg-white text-[#171717] data-highlighted:bg-[#f6f3ef] data-highlighted:text-[#171717] before:bg-transparent',
  itemLabel: 'text-[#171717] font-semibold',
  itemTrailingIcon: 'text-[#e85d24]'
}

const assetModules = import.meta.glob('../assets/image/*', {
  eager: true,
  import: 'default'
}) as Record<string, string>

const assetEntries = Object.entries(assetModules)

const imageByName = (name: string) => {
  const image = assetEntries.find(([path]) => path.endsWith(`/${name}`))?.[1]
  return image ?? ''
}

const imagesByPrefix = (prefix: string) =>
  assetEntries
    .filter(([path]) => path.split('/').pop()?.startsWith(prefix))
    .sort(([a], [b]) => {
      const first = Number(a.match(/(\d+)/)?.[1] ?? 0)
      const second = Number(b.match(/(\d+)/)?.[1] ?? 0)
      return first - second
    })
    .map(([path, image]) => ({
      image,
      name: path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? prefix
    }))

const logoImage = imageByName('logo.png')
const workwearImage = imageByName('工作服.jpg')
const workwearImage2 = imageByName('工作服2.png')
const factoryImage = imageByName('工厂1.png')
const sampleRoomImage = imageByName('样衣间.jpg')
const frWorkwearImage = imageByName('阻燃工作服.jpg')
const frWorkwearImageTwo = imageByName('阻燃工作服2.png')
const shouye = imageByName('shouye.png')
const gongchang = imageByName('gongchang.png')
const authoritativeCertification = imageByName('AuthoritativeCertification.png')

const partnerLogos = imagesByPrefix('CooperativeBrand')
const factoryGallery = computed(() => [
  { image: sampleRoomImage, title: t('gallery.sampleRoom') },
  ...imagesByPrefix('工厂').slice(1).map((item, index) => ({
    ...item,
    title: [
      t('gallery.production'),
      t('gallery.cutting'),
      t('gallery.sewing'),
      t('gallery.inspection'),
      t('gallery.packing'),
      t('gallery.capacity')
    ][index] ?? item.name
  }))
].filter((item) => item.image))

const productCategories = computed(() => [
  {
    title: t('products.frTitle'),
    description: t('products.frDescription'),
    proof: t('products.frProof'),
    image: frWorkwearImage
  },
  {
    title: t('products.hiVisTitle'),
    description: t('products.hiVisDescription'),
    proof: t('products.hiVisProof'),
    image: workwearImage
  },
  {
    title: t('products.uniformTitle'),
    description: t('products.uniformDescription'),
    proof: t('products.uniformProof'),
    image: frWorkwearImageTwo
  },
  {
    title: t('products.vestTitle'),
    description: t('products.vestDescription'),
    proof: t('products.vestProof'),
    image: workwearImage2
  }
])

const proofStats = computed(() => [
  {
    target: 20,
    label: t('stats.years'),
    format: (value: number) => `${Math.round(value)}+`
  },
  {
    target: 1200,
    label: t('stats.workers'),
    format: (value: number) => `${Math.round(value).toLocaleString()}+`
  },
  {
    target: 1000000,
    label: t('stats.capacity'),
    format: (value: number) => {
      if (value >= 1000000) return '1M+'
      if (value >= 1000) return `${Math.round(value / 1000)}K+`
      return `${Math.round(value)}+`
    }
  },
  {
    target: 15000,
    label: t('stats.area'),
    format: (value: number) => `${Math.round(value).toLocaleString()} sqm`
  }
])

const factoryMetrics = computed(() => [
  ['6+', t('factory.metricAreas')],
  ['24h', t('factory.metricResponse')],
  ['OEM', t('factory.metricCustom')],
  ['QC', t('factory.metricQc')]
])

const navItems = computed(() => [
  { id: 'products', label: t('nav.products') },
  { id: 'factory', label: t('nav.factory') },
  { id: 'partners', label: t('nav.partners') },
  { id: 'standards', label: t('nav.standards') },
  { id: 'quote', label: t('nav.contact') }
])

const sourcingSteps = computed(() => [
  ['01', t('process.step1Title'), t('process.step1Copy')],
  ['02', t('process.step2Title'), t('process.step2Copy')],
  ['03', t('process.step3Title'), t('process.step3Copy')],
  ['04', t('process.step4Title'), t('process.step4Copy')]
])

const trustSignals = computed(() => [
  t('factory.signalOem'),
  t('factory.signalLogo'),
  t('factory.signalFabric'),
  t('factory.signalInspection'),
  t('factory.signalDocs'),
  t('factory.signalSample')
])

const certificates = computed(() => imagesByPrefix('证书').map((item, index) => ({
  title: `${t('standards.certLabel')} 0${index + 1}`,
  image: item.image
})))

const submitted = ref(false)
const submitting = ref(false)
const successModalOpen = ref(false)
const timedInquiryOpen = ref(false)
const formErrors = reactive<Record<string, string>>({})
const activeSection = ref('products')
const statsSection = ref<HTMLElement | null>(null)
const animatedStats = ref(proofStats.value.map(() => 0))
let statsObserver: IntersectionObserver | null = null
let statsAnimationFrame = 0
let hasAnimatedStats = false
let timedInquiryTimer: ReturnType<typeof setTimeout> | undefined

const sendInquiry = async (payload: Record<string, FormDataEntryValue | string>) => {
  submitting.value = true
  try {
    await $fetch('/api/inquiry', {
      method: 'POST',
      body: payload
    })

    submitted.value = true
    timedInquiryOpen.value = false
    successModalOpen.value = true
  } catch (error) {
    console.error('Failed to send inquiry', error)
  } finally {
    submitting.value = false
  }
}

const handleSubmit = async (event: Event, source: string) => {
  const form = event.currentTarget as HTMLFormElement
  const payload = Object.fromEntries(new FormData(form))
  const contactValue = String(payload.contact ?? payload.email ?? '').trim()
  const errorKey = source === 'Main quote form' ? 'quote' : 'quick'

  formErrors[errorKey] = ''

  if (!contactValue) {
    formErrors[errorKey] = 'Please enter your email or WhatsApp.'
    return
  }

  await sendInquiry({
    ...payload,
    source
  })
}

const handleTimedInquirySubmit = async (payload: Record<string, string>) => {
  await sendInquiry({
    ...payload,
    source: 'Timed free sample modal'
  })
}

const closeTimedInquiry = () => {
  timedInquiryOpen.value = false
}

const updateActiveSection = () => {
  const offset = 130
  const current = navItems
    .value
    .map((item) => {
      const element = document.getElementById(item.id)
      return element
        ? {
          id: item.id,
          top: element.getBoundingClientRect().top
        }
        : null
    })
    .filter(Boolean)
    .reverse()
    .find((item) => item && item.top <= offset)

  activeSection.value = current?.id ?? navItems.value[0]?.id ?? 'products'
}

const animateStats = () => {
  if (hasAnimatedStats) return

  hasAnimatedStats = true
  const duration = 1300
  const startTime = performance.now()

  const tick = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    animatedStats.value = proofStats.value.map((stat) => stat.target * eased)

    if (progress < 1) {
      statsAnimationFrame = requestAnimationFrame(tick)
    } else {
      animatedStats.value = proofStats.value.map((stat) => stat.target)
    }
  }

  statsAnimationFrame = requestAnimationFrame(tick)
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', updateActiveSection, { passive: true })

  timedInquiryTimer = setTimeout(() => {
    if (!submitted.value && !successModalOpen.value) {
      timedInquiryOpen.value = true
    }
  }, 10000)

  if (statsSection.value) {
    statsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          animateStats()
          statsObserver?.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    statsObserver.observe(statsSection.value)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateActiveSection)
  statsObserver?.disconnect()
  cancelAnimationFrame(statsAnimationFrame)
  if (timedInquiryTimer) clearTimeout(timedInquiryTimer)
})

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.ogDescription'),
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
    dir: locale.value === 'ar' ? 'rtl' : 'ltr'
  },
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'R&L Uniform',
        url: 'https://www.rluniform.com',
        email: 'renee.han@leesourcing.com.cn',
        telephone: '+86-13472580310',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '125 Laiting South Road',
          addressLocality: 'Shanghai',
          addressCountry: 'CN'
        },
        makesOffer: productCategories.value.map((item) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: item.title,
            description: item.description
          }
        }))
      })
    }
  ]
}))

</script>

<template>
  <main class="site-shell">
    <header class="nav-bar" aria-label="Primary navigation">
      <a class="brand" href="#" aria-label="R&L Uniform home">
        <img class="brand-logo" :src="logoImage" alt="R&L Uniform logo">
      </a>

      <nav class="nav-links" aria-label="Page sections">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`"
          :class="{ 'is-active': activeSection === item.id }">
          {{ item.label }}
        </a>
      </nav>

      <div class="nav-actions">
        <USelect
          v-model="selectedLocale"
          class="language-select"
          :aria-label="t('nav.language')"
          :items="localeItems"
          :ui="localeSelectUi"
          color="neutral"
          size="md"
          variant="outline"
        />
        <a class="nav-cta" href="#quote">{{ t('nav.quote') }}</a>
      </div>
    </header>

    <section class="hero section-dark">
      <div class="hero-backdrop" aria-hidden="true">
        <img :src="factoryGallery[1]?.image || factoryImage" alt="">
      </div>

      <div class="hero-copy">
        <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
        <h1>
          <RadiantText :duration="5">
            {{ t('hero.title') }}
          </RadiantText>
        </h1>
        <p class="hero-lede">
          {{ t('hero.lede') }}
        </p>

        <div class="hero-actions" aria-label="Hero actions">
          <a class="button button-primary" href="#quote">{{ t('hero.requestQuote') }}</a>
          <a class="button button-secondary" href="#products">{{ t('hero.viewProducts') }}</a>
        </div>

        <div class="hero-proof" aria-label="Company proof points">
          <span>{{ t('hero.proof1') }}</span>
          <span>{{ t('hero.proof2') }}</span>
          <span>{{ t('hero.proof3') }}</span>
        </div>
      </div>

      <aside class="hero-card" aria-label="Fast sourcing form">
        <div class="hero-visual-stage">
          <img class="hero-image" :src="shouye" :alt="t('hero.imageAlt')">
          <!-- <div class="hero-product-strip" aria-label="Core product examples">
            <img :src="frWorkwearImage" alt="FR coverall sample">
            <img :src="workwearImage" alt="Hi-vis workwear sample">
            <img :src="frWorkwearImageTwo" alt="Industrial uniform sample">
          </div> -->
        </div>

        <GlowBorder>
          <form class="quick-form" @submit.prevent="handleSubmit($event, 'Hero quick quote form')">
            <h2>{{ t('quickForm.title') }}</h2>
            <p class="quick-form-intro">{{ t('quickForm.intro') }}</p>
            <label>
              {{ t('quickForm.product') }}
              <input name="product" :placeholder="t('quickForm.productPlaceholder')" autocomplete="off">
            </label>
            <label>
              {{ t('quickForm.quantity') }}
              <input name="quantity" :placeholder="t('quickForm.quantityPlaceholder')" autocomplete="off">
            </label>
            <label>
              {{ t('quickForm.standard') }}
              <input name="standard" :placeholder="t('quickForm.standardPlaceholder')">
            </label>
            <label>
              {{ t('quickForm.contact') }}
              <input
                name="contact"
                :placeholder="t('quickForm.contactPlaceholder')"
                autocomplete="email"
                :aria-invalid="Boolean(formErrors.quick)"
                @input="formErrors.quick = ''"
              >
            </label>
            <p v-if="formErrors.quick" class="form-error">{{ formErrors.quick }}</p>
            <div class="form-button-wrap">
              <InteractiveHoverButton :text="submitting ? 'Sending...' : 'Send Requirements'" :disabled="submitting" />
            </div>
            <p v-if="submitted" class="form-note">{{ t('quickForm.thanks') }}</p>
            <p v-else class="form-note">{{ t('quickForm.replyTarget') }}</p>
          </form>
        </GlowBorder>
      </aside>
    </section>

    <section ref="statsSection" class="stats-strip" aria-label="Manufacturing scale">
      <div v-for="(stat, index) in proofStats" :key="stat.label" class="stat-item">
        <strong>{{ stat.format(animatedStats[index] ?? 0) }}</strong>
        <span>{{ stat.label }}</span>
      </div>
    </section>

    <section id="products" class="section products-section">
      <div class="section-heading split-heading">
        <div>
          <p class="eyebrow">{{ t('products.eyebrow') }}</p>
          <h2>{{ t('products.title') }}</h2>
        </div>
        <p>
          {{ t('products.copy') }}
        </p>
      </div>

      <div class="product-grid">
        <article v-for="product in productCategories" :key="product.title" class="product-card">
          <img :src="product.image" :alt="product.title">
          <div>
            <h3>{{ product.title }}</h3>
            <p>{{ product.description }}</p>
            <span>{{ product.proof }}</span>
          </div>
        </article>
      </div>
    </section>

    <section id="factory" class="section capability-section">
      <div class="factory-visual">
        <img :src="gongchang" :alt="t('factory.imageAlt')">
      </div>
      <div class="capability-copy">
        <p class="eyebrow">{{ t('factory.eyebrow') }}</p>
        <h2>{{ t('factory.title') }}</h2>
        <p>
          {{ t('factory.copy') }}
        </p>
        <div class="factory-metric-grid" :aria-label="t('factory.eyebrow')">
          <article v-for="[value, label] in factoryMetrics" :key="value">
            <strong>{{ value }}</strong>
            <span>{{ label }}</span>
          </article>
        </div>
        <ul>
          <li v-for="signal in trustSignals" :key="signal">{{ signal }}</li>
        </ul>
      </div>
    </section>

    <section class="section factory-strength-section">
      <div class="section-heading split-heading">
        <div>
          <p class="eyebrow">{{ t('gallery.eyebrow') }}</p>
          <h2>{{ t('gallery.title') }}</h2>
        </div>
        <p>
          {{ t('gallery.copy') }}
        </p>
      </div>

      <div class="factory-gallery">
        <article v-for="(item, index) in factoryGallery" :key="item.title" class="factory-gallery-card"
          :class="{ 'factory-gallery-card-large': index === 0 }">
          <img :src="item.image" :alt="item.title">
          <span>{{ item.title }}</span>
        </article>
      </div>
    </section>

    <section class="section section-dark process-section">
      <div class="section-heading split-heading">
        <div>
          <p class="eyebrow">{{ t('process.eyebrow') }}</p>
          <h2>{{ t('process.title') }}</h2>
        </div>
        <p>
          {{ t('process.copy') }}
        </p>
      </div>

      <div class="process-grid">
        <article v-for="[number, title, copy] in sourcingSteps" :key="number" class="process-card">
          <span>{{ number }}</span>
          <h3>{{ title }}</h3>
          <p>{{ copy }}</p>
        </article>
      </div>
    </section>

    <section class="section video-section">
      <div class="section-heading split-heading">
        <div>
          <p class="eyebrow">{{ t('video.eyebrow') }}</p>
          <h2>{{ t('video.title') }}</h2>
        </div>
        <p>
          {{ t('video.copy') }}
        </p>
      </div>

      <div class="video-shell">
        <iframe src="https://www.youtube.com/embed/r_f6gNKfO4c" :title="t('video.titleAttr')"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen />
      </div>
    </section>

    <section id="partners" class="section partners-section">
      <div class="section-heading center-heading">
        <p class="eyebrow">{{ t('partners.eyebrow') }}</p>
        <h2>{{ t('partners.title') }}</h2>
        <p>
          {{ t('partners.copy') }}
        </p>
      </div>

      <LogoMarquee :logos="partnerLogos" />

      <div class="partner-logo-grid" aria-label="Cooperative partner logos">
        <article v-for="partner in partnerLogos" :key="partner.name" class="partner-logo-card">
          <img :src="partner.image" :alt="partner.name">
        </article>
      </div>
    </section>

    <section id="standards" class="section standards-section">
      <div class="section-heading center-heading">
        <p class="eyebrow">{{ t('standards.eyebrow') }}</p>
        <h2>{{ t('standards.title') }}</h2>
        <p>
          {{ t('standards.copy') }}
        </p>
      </div>

      <div class="standards-grid">
        <article>
          <strong>EN ISO 20471</strong>
          <span>{{ t('standards.hiVis') }}</span>
        </article>
        <article>
          <strong>EN ISO 11612</strong>
          <span>{{ t('standards.fr') }}</span>
        </article>
        <article>
          <strong>OEKO-TEX</strong>
          <span>{{ t('standards.oeko') }}</span>
        </article>
        <article>
          <strong>QC Reports</strong>
          <span>{{ t('standards.qc') }}</span>
        </article>
      </div>

      <div class="authoritative-certification">
        <img :src="authoritativeCertification" :alt="t('standards.certAlt')">
        <div>
          <p class="eyebrow">{{ t('standards.docEyebrow') }}</p>
          <h3>{{ t('standards.docTitle') }}</h3>
          <p>
            {{ t('standards.docCopy') }}
          </p>
        </div>
      </div>

      <div class="certificate-grid" aria-label="Company certificates">
        <article v-for="certificate in certificates" :key="certificate.title" class="certificate-card">
          <img :src="certificate.image" :alt="certificate.title">
          <span>{{ certificate.title }}</span>
        </article>
      </div>
    </section>

    <section id="quote" class="section quote-section">
      <div class="quote-copy">
        <p class="eyebrow">{{ t('quote.eyebrow') }}</p>
        <h2>{{ t('quote.title') }}</h2>
        <p>
          {{ t('quote.copy') }}
        </p>
        <div class="contact-lines">
          <a href="mailto:renee.han@leesourcing.com.cn">renee.han@leesourcing.com.cn</a>
          <a href="https://wa.me/8613472580310">WhatsApp: +86 13472580310</a>
        </div>
      </div>

      <GlowBorder>
        <form class="quote-form" @submit.prevent="handleSubmit($event, 'Main quote form')">
          <h3>{{ t('quote.formTitle') }}</h3>
          <div class="form-row">
            <label>
              {{ t('quote.name') }}
              <input name="name" autocomplete="name">
            </label>
            <label>
              {{ t('quote.email') }}
              <input
                name="email"
                autocomplete="email"
                :aria-invalid="Boolean(formErrors.quote)"
                @input="formErrors.quote = ''"
              >
            </label>
          </div>
          <p v-if="formErrors.quote" class="form-error">{{ formErrors.quote }}</p>
          <label>
            {{ t('quote.category') }}
            <select name="category">
              <option>{{ t('products.frTitle') }}</option>
              <option>{{ t('products.hiVisTitle') }}</option>
              <option>{{ t('products.uniformTitle') }}</option>
              <option>{{ t('products.vestTitle') }}</option>
              <option>{{ t('products.customSet') }}</option>
            </select>
          </label>
          <div class="form-row">
            <label>
              {{ t('quote.quantity') }}
              <input name="quantity" :placeholder="t('quote.quantityPlaceholder')">
            </label>
            <label>
              {{ t('quote.market') }}
              <input name="market" :placeholder="t('quote.marketPlaceholder')">
            </label>
          </div>
          <label>
            {{ t('quote.requirements') }}
            <textarea name="message" rows="5" :placeholder="t('quote.requirementsPlaceholder')"></textarea>
          </label>
          <button type="submit" :disabled="submitting">{{ submitting ? 'Sending...' : t('quote.submit') }}</button>
        </form>
      </GlowBorder>
    </section>

    <footer class="footer">
      <div class="footer-brand">
        <img :src="logoImage" alt="R&L Uniform logo">
        <div>
          <strong>R&L Uniform</strong>
          <span>{{ t('footer.tagline') }}</span>
        </div>
      </div>
      <a href="#quote">{{ t('footer.requestQuote') }}</a>
    </footer>

    <a class="mobile-sticky-cta" href="#quote">{{ t('nav.quote') }}</a>
    <TimedInquiryModal :open="timedInquiryOpen" :submitting="submitting" @close="closeTimedInquiry" @submit="handleTimedInquirySubmit" />
    <InquirySuccessModal :open="successModalOpen" @close="successModalOpen = false" />
  </main>
</template>
