<template>
  <button class="interactive-hover-button" type="submit">
    <span class="interactive-hover-button__label">{{ text }}</span>
    <span class="interactive-hover-button__icon" aria-hidden="true">→</span>
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    text?: string
  }>(),
  {
    text: 'Send Requirements'
  }
)
</script>

<style scoped>
.interactive-hover-button {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  width: 100%;
  min-height: 52px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  overflow: hidden;
  border: 0;
  background: #e85d24;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-weight: 800;
  transition: color 180ms ease, transform 180ms ease;
}

.interactive-hover-button::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  content: '';
  background: #171717;
  transform: translateX(-101%);
  transition: transform 220ms ease;
}

.interactive-hover-button:hover {
  transform: translateY(-1px);
}

.interactive-hover-button:hover::before {
  transform: translateX(0);
}

.interactive-hover-button__icon {
  display: inline-flex;
  transition: transform 180ms ease;
}

.interactive-hover-button:hover .interactive-hover-button__icon {
  transform: translateX(4px);
}
</style>
