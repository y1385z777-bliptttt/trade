<template>
  <span
    class="radiant-text"
    :style="{ '--radiant-duration': `${duration}s` }"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    duration?: number
  }>(),
  {
    duration: 5
  }
)
</script>

<style scoped>
.radiant-text {
  position: relative;
  display: inline-block;
  overflow: hidden;
  color: #ffffff;
  background:
    linear-gradient(
      110deg,
      #ffffff 0%,
      #ffffff 32%,
      #ffd5bd 44%,
      #e85d24 50%,
      #fff4ed 57%,
      #ffffff 68%,
      #ffffff 100%
    );
  background-size: 260% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: radiant-sweep var(--radiant-duration) linear infinite;
  text-shadow: 0 0 34px rgba(232, 93, 36, 0.16);
}

.radiant-text :deep(*) {
  color: transparent;
  background: inherit;
  background-size: inherit;
  background-position: inherit;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@keyframes radiant-sweep {
  0% {
    background-position: 140% 50%;
  }

  100% {
    background-position: -140% 50%;
  }
}
</style>
