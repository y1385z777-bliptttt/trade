<script setup lang="ts">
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
const factoryGallery = [
  { image: sampleRoomImage, title: 'Sample room and workwear display' },
  ...imagesByPrefix('工厂').slice(1).map((item, index) => ({
    ...item,
    title: [
      'Production workshop',
      'Cutting and preparation',
      'Sewing production line',
      'Quality inspection',
      'Packing and delivery',
      'Export-ready production capacity'
    ][index] ?? item.name
  }))
].filter((item) => item.image)

const productCategories = [
  {
    title: 'FR Coveralls',
    description: 'Flame-resistant coveralls for oil, gas, utilities and industrial teams.',
    proof: 'EN ISO 11612 / NFPA options',
    image: frWorkwearImage
  },
  {
    title: 'Hi-Vis Workwear',
    description: 'Reflective jackets, pants and vests for roadside, logistics and field crews.',
    proof: 'EN ISO 20471 ready',
    image: workwearImage
  },
  {
    title: 'Industrial Uniforms',
    description: 'Work shirts, pants, jackets and complete sets for large uniform programs.',
    proof: 'Logo, color and fabric custom',
    image: frWorkwearImageTwo
  },
  {
    title: 'Safety Vests',
    description: 'Lightweight reflective vests for fast reorder needs and bulk distribution.',
    proof: 'Bulk order friendly',
    image: workwearImage2
  }
]

const proofStats = [
  {
    target: 20,
    label: 'Years of workwear manufacturing',
    format: (value: number) => `${Math.round(value)}+`
  },
  {
    target: 1200,
    label: 'Skilled production workers',
    format: (value: number) => `${Math.round(value).toLocaleString()}+`
  },
  {
    target: 1000000,
    label: 'Pieces annual capacity',
    format: (value: number) => {
      if (value >= 1000000) return '1M+'
      if (value >= 1000) return `${Math.round(value / 1000)}K+`
      return `${Math.round(value)}+`
    }
  },
  {
    target: 15000,
    label: 'Factory and production area',
    format: (value: number) => `${Math.round(value).toLocaleString()} sqm`
  }
]

const factoryMetrics = [
  ['6+', 'Production and sample areas'],
  ['24h', 'Quotation response target'],
  ['OEM', 'Logo, fabric and trim custom'],
  ['QC', 'Inline and final inspection']
]

const navItems = [
  { id: 'products', label: 'Products' },
  { id: 'factory', label: 'Factory' },
  { id: 'partners', label: 'Partners' },
  { id: 'standards', label: 'Standards' },
  { id: 'quote', label: 'Contact' }
]

const sourcingSteps = [
  ['01', 'Send requirements', 'Share garment type, quantity, fabric, logo and certification needs.'],
  ['02', 'Confirm options', 'Receive fabric direction, customization advice and pricing structure.'],
  ['03', 'Approve sample', 'Finalize fit, construction, packing and private label details.'],
  ['04', 'Start production', 'Move into bulk production, inspection and export shipment.']
]

const trustSignals = [
  'OEM / ODM programs',
  'Custom logo and trim',
  'Fabric sourcing support',
  'Inline quality inspection',
  'Export documentation',
  'Sample development'
]

const certificates = imagesByPrefix('证书').map((item, index) => ({
  title: `Certificate 0${index + 1}`,
  image: item.image
}))

const submitted = ref(false)
const activeSection = ref(navItems[0].id)
const statsSection = ref<HTMLElement | null>(null)
const animatedStats = ref(proofStats.map(() => 0))
let statsObserver: IntersectionObserver | null = null
let statsAnimationFrame = 0
let hasAnimatedStats = false

const handleSubmit = () => {
  submitted.value = true
}

const updateActiveSection = () => {
  const offset = 130
  const current = navItems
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

  activeSection.value = current?.id ?? navItems[0].id
}

const animateStats = () => {
  if (hasAnimatedStats) return

  hasAnimatedStats = true
  const duration = 1300
  const startTime = performance.now()

  const tick = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    animatedStats.value = proofStats.map((stat) => stat.target * eased)

    if (progress < 1) {
      statsAnimationFrame = requestAnimationFrame(tick)
    } else {
      animatedStats.value = proofStats.map((stat) => stat.target)
    }
  }

  statsAnimationFrame = requestAnimationFrame(tick)
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', updateActiveSection, { passive: true })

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
})

useSeoMeta({
  title: 'Custom Workwear & Protective Clothing Manufacturer in China',
  description:
    'R&L Uniform manufactures custom workwear, FR coveralls, hi-vis safety apparel and industrial uniforms for global B2B buyers. OEM/ODM, bulk orders and factory-direct sourcing.',
  ogTitle: 'Custom Workwear & Protective Clothing Manufacturer in China',
  ogDescription:
    'Factory-direct OEM/ODM workwear, safety apparel and industrial uniforms for global B2B procurement teams.',
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

useHead({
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
        makesOffer: productCategories.map((item) => ({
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
})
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

      <a class="nav-cta" href="#quote">Get Quote</a>
    </header>

    <section class="hero section-dark">
      <div class="hero-backdrop" aria-hidden="true">
        <img :src="factoryGallery[1]?.image || factoryImage" alt="">
      </div>

      <div class="hero-copy">
        <p class="eyebrow">OEM / ODM workwear factory in China</p>
        <h1>
          <RadiantText :duration="5">
            Custom Workwear & Protective Clothing for Global B2B Buyers
          </RadiantText>
        </h1>
        <p class="hero-lede">
          Factory-direct uniforms, FR coveralls, hi-vis apparel and industrial workwear for bulk
          procurement, private label programs and certified supply chains.
        </p>

        <div class="hero-actions" aria-label="Hero actions">
          <a class="button button-primary" href="#quote">Request a Quote</a>
          <a class="button button-secondary" href="#products">View Product Range</a>
        </div>

        <div class="hero-proof" aria-label="Company proof points">
          <span>20+ years</span>
          <span>1,200+ workers</span>
          <span>1M+ annual pcs</span>
        </div>
      </div>

      <aside class="hero-card" aria-label="Fast sourcing form">
        <div class="hero-visual-stage">
          <img class="hero-image" :src="shouye" alt="R&L Uniform sample room and workwear products">
          <!-- <div class="hero-product-strip" aria-label="Core product examples">
            <img :src="frWorkwearImage" alt="FR coverall sample">
            <img :src="workwearImage" alt="Hi-vis workwear sample">
            <img :src="frWorkwearImageTwo" alt="Industrial uniform sample">
          </div> -->
        </div>

        <GlowBorder>
          <form class="quick-form" @submit.prevent="handleSubmit">
            <h2>Get Factory Quote & Sample Options</h2>
            <p class="quick-form-intro">Send a short sourcing brief. We reply with fabric, MOQ and price direction.</p>
            <label>
              Product needed
              <input name="product" placeholder="FR coverall, hi-vis vest..." autocomplete="off">
            </label>
            <label>
              Target quantity
              <input name="quantity" placeholder="e.g. 3,000 pcs" autocomplete="off">
            </label>
            <label>
              Required standard
              <input name="standard" placeholder="EN ISO 20471, FR, OEKO-TEX...">
            </label>
            <label>
              Email / WhatsApp
              <input name="contact" placeholder="Your contact" autocomplete="email">
            </label>
            <div class="form-button-wrap">
              <InteractiveHoverButton />
            </div>
            <p v-if="submitted" class="form-note">Thanks. The production team will review your brief.</p>
            <p v-else class="form-note">Reply target: within 24 hours</p>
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
          <p class="eyebrow">Product range</p>
          <h2>Built around procurement categories buyers actually search for</h2>
        </div>
        <p>
          Each card should answer a buyer's first question: can this factory make the garment type I
          am sourcing, and can it support the standards my market requires?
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
        <img :src="gongchang" alt="R&L Uniform factory showroom and production capability">
      </div>
      <div class="capability-copy">
        <p class="eyebrow">Factory capability</p>
        <h2>Make the buyer believe you can handle their order before they ask</h2>
        <p>
          Procurement teams need proof, not slogans. Scale, customization, inspection and document
          support should be visible before they send an RFQ.
        </p>
        <div class="factory-metric-grid" aria-label="Factory capability metrics">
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
          <p class="eyebrow">Factory strength</p>
          <h2>Show the production scale behind the quote</h2>
        </div>
        <p>
          Factory visibility reduces B2B purchase risk. These scenes show production environment,
          sampling, inspection and delivery capability before a buyer sends an inquiry.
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
          <p class="eyebrow">Procurement flow</p>
          <h2>A clearer next step for buyers who are ready to source</h2>
        </div>
        <p>
          The page turns a vague contact action into a simple sourcing workflow with less friction.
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
          <p class="eyebrow">Factory video</p>
          <h2>Let buyers see the production environment before they inquire</h2>
        </div>
        <p>
          A factory video helps overseas procurement teams quickly verify that the supplier is real,
          scaled and relevant to workwear manufacturing.
        </p>
      </div>

      <div class="video-shell">
        <iframe src="https://www.youtube.com/embed/r_f6gNKfO4c" title="R&L Uniform factory introduction video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen />
      </div>
    </section>

    <section id="partners" class="section partners-section">
      <div class="section-heading center-heading">
        <p class="eyebrow">Cooperative partners</p>
        <h2>Trusted by global brands and corporate uniform buyers</h2>
        <p>
          Selected cooperative brands and long-term supply references. This section helps new buyers
          quickly understand that the factory has experience serving organized B2B programs.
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
        <p class="eyebrow">Trust signals</p>
        <h2>Certificates & compliance documents available on request</h2>
        <p>
          For protective workwear, buyers need more than product photos. Put standards, testing cues
          and document availability close to the inquiry path.
        </p>
      </div>

      <div class="standards-grid">
        <article>
          <strong>EN ISO 20471</strong>
          <span>Hi-vis garment programs</span>
        </article>
        <article>
          <strong>EN ISO 11612</strong>
          <span>FR fabric and garment options</span>
        </article>
        <article>
          <strong>OEKO-TEX</strong>
          <span>Material safety documentation</span>
        </article>
        <article>
          <strong>QC Reports</strong>
          <span>Inline and final inspection</span>
        </article>
      </div>

      <div class="authoritative-certification">
        <img :src="authoritativeCertification" alt="Authoritative certification">
        <div>
          <p class="eyebrow">Documentation support</p>
          <h3>Give procurement teams a reason to continue the conversation</h3>
          <p>
            Pair standard labels with real certificate images and state clearly that compliance files,
            fabric details and inspection records can be shared during supplier evaluation.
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
        <p class="eyebrow">Start with a sourcing brief</p>
        <h2>Send your workwear requirements</h2>
        <p>
          Get fabric suggestions, MOQ direction, sample options and quotation guidance from the factory
          team. A clear brief helps us respond faster and more accurately.
        </p>
        <div class="contact-lines">
          <a href="mailto:renee.han@leesourcing.com.cn">renee.han@leesourcing.com.cn</a>
          <a href="https://wa.me/8613472580310">WhatsApp: +86 13472580310</a>
        </div>
      </div>

      <GlowBorder>
        <form class="quote-form" @submit.prevent="handleSubmit">
          <h3>Request pricing, MOQ and sample options</h3>
          <div class="form-row">
            <label>
              Name
              <input name="name" autocomplete="name">
            </label>
            <label>
              Company email
              <input name="email" autocomplete="email">
            </label>
          </div>
          <label>
            Product category
            <select name="category">
              <option>FR Coveralls</option>
              <option>Hi-Vis Workwear</option>
              <option>Industrial Uniforms</option>
              <option>Safety Vests</option>
              <option>Custom Workwear Set</option>
            </select>
          </label>
          <div class="form-row">
            <label>
              Estimated quantity
              <input name="quantity" placeholder="e.g. 5,000 pcs">
            </label>
            <label>
              Destination market
              <input name="market" placeholder="Germany, UAE, USA...">
            </label>
          </div>
          <label>
            Requirements
            <textarea name="message" rows="5" placeholder="Fabric, certification, logo, sizes, packaging..."></textarea>
          </label>
          <button type="submit">Get Factory Quote</button>
        </form>
      </GlowBorder>
    </section>

    <footer class="footer">
      <div class="footer-brand">
        <img :src="logoImage" alt="R&L Uniform logo">
        <div>
          <strong>R&L Uniform</strong>
          <span>Workwear manufacturer for global B2B buyers</span>
        </div>
      </div>
      <a href="#quote">Request Quote</a>
    </footer>

    <a class="mobile-sticky-cta" href="#quote">Get Quote</a>
  </main>
</template>
