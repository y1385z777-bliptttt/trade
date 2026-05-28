<template>
  <div class="logo-marquee" aria-hidden="true">
    <div class="logo-marquee__track">
      <img v-for="logo in repeatedLogos" :key="logo.key" :src="logo.image" alt="">
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  logos: Array<{ image: string; name?: string }>
}>()

const repeatedLogos = computed(() =>
  [...props.logos, ...props.logos].map((logo, index) => ({
    ...logo,
    key: `${logo.name ?? 'logo'}-${index}`
  }))
)
</script>

<style scoped>
.logo-marquee {
  overflow: hidden;
  margin: -10px auto 28px;
  padding: 12px 0;
  border-top: 1px solid rgba(217, 210, 201, 0.78);
  border-bottom: 1px solid rgba(217, 210, 201, 0.78);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}

.logo-marquee__track {
  display: flex;
  width: max-content;
  gap: 42px;
  align-items: center;
  animation: logo-marquee 34s linear infinite;
}

.logo-marquee:hover .logo-marquee__track {
  animation-play-state: paused;
}

.logo-marquee img {
  max-width: 106px;
  max-height: 42px;
  object-fit: contain;
  filter: grayscale(0.25);
  opacity: 0.72;
}

@keyframes logo-marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>
