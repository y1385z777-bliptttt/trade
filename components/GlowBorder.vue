<template>
  <div
    class="glow-border"
    :style="{
      '--glow-color-one': color[0],
      '--glow-color-two': color[1],
      '--glow-color-three': color[2],
      '--glow-radius': `${borderRadius}px`
    }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    color?: [string, string, string]
    borderRadius?: number
  }>(),
  {
    color: () => ['#E85D24', '#FFBE7B', '#171717'],
    borderRadius: 0
  }
)
</script>

<style scoped>
.glow-border {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #ffffff;
  border-radius: var(--glow-radius);
  padding: 2px;
}

.glow-border::before {
  position: absolute;
  inset: -2px;
  z-index: 0;
  content: '';
  background: conic-gradient(
    from var(--glow-angle),
    transparent 0deg,
    transparent 72deg,
    var(--glow-color-one) 110deg,
    var(--glow-color-two) 145deg,
    var(--glow-color-three) 172deg,
    transparent 190deg,
    transparent 360deg
  );
  animation: glow-spin 5.5s linear infinite;
}

.glow-border::after {
  position: absolute;
  inset: 2px;
  z-index: 0;
  content: '';
  background: #ffffff;
  border-radius: max(0px, calc(var(--glow-radius) - 2px));
}

.glow-border :deep(> *) {
  position: relative;
  z-index: 1;
}

@property --glow-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

@keyframes glow-spin {
  to {
    --glow-angle: 360deg;
  }
}
</style>
