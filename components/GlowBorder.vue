<template>
  <div class="glow-border">
    <slot />
  </div>
</template>

<style scoped>
.glow-border {
  position: relative;
  overflow: hidden;
  background: #ffffff;
}

.glow-border::before {
  position: absolute;
  inset: -2px;
  content: '';
  background: conic-gradient(
    from var(--glow-angle),
    transparent 0deg,
    transparent 72deg,
    rgba(232, 93, 36, 0.95) 110deg,
    rgba(255, 185, 128, 0.95) 145deg,
    transparent 190deg,
    transparent 360deg
  );
  animation: glow-spin 5.5s linear infinite;
}

.glow-border::after {
  position: absolute;
  inset: 1px;
  content: '';
  background: #ffffff;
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
