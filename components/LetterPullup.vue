<template>
  <span class="letter-pullup" :class="className">
    <span
      v-for="(letter, index) in letters"
      :key="`${letter}-${index}`"
      class="letter-pullup__letter"
      :style="{ animationDelay: `${index * delay}s` }"
    >
      {{ letter === ' ' ? '\u00A0' : letter }}
    </span>
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    words: string
    delay?: number
    class?: string
  }>(),
  {
    delay: 0.05,
    class: ''
  }
)

const letters = computed(() => props.words.split(''))
const className = computed(() => props.class)
</script>

<style scoped>
.letter-pullup {
  display: inline-block;
  color: inherit;
}

.letter-pullup__letter {
  display: inline-block;
  color: inherit;
  opacity: 0;
  transform: translateY(22px);
  animation: letter-pullup 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes letter-pullup {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
