<template>
  <Teleport to="body">
    <Transition name="timed-inquiry">
      <div v-if="open" class="timed-inquiry" role="dialog" aria-modal="true" aria-labelledby="timed-inquiry-title">
        <button class="timed-inquiry__overlay" type="button" :aria-label="t('timedModal.close')" @click="$emit('close')" />
        <GlowBorder :color="['#A07CFE', '#FE8FB5', '#FFBE7B']" :border-radius="10">
          <form class="timed-inquiry__panel" @submit.prevent="handleSubmit">
            <button class="timed-inquiry__close" type="button" :aria-label="t('timedModal.close')" @click="$emit('close')">
              x
            </button>

            <p class="timed-inquiry__eyebrow">{{ t('timedModal.eyebrow') }}</p>
            <h2 id="timed-inquiry-title">
              <RadiantText
                :duration="5"
                style="color: black !important;"
                class="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400"
              >
                <span class="text-3xl font-bold" style="color: black !important;">{{ t('timedModal.title') }}</span>
              </RadiantText>
            </h2>
            <p class="timed-inquiry__body">
              {{ t('timedModal.body') }}
            </p>

            <div class="timed-inquiry__timer" :aria-label="t('timedModal.countdown')">
              <span>{{ countdownText }}</span>
              <small>{{ t('timedModal.countdown') }}</small>
            </div>

            <div class="timed-inquiry__fields">
              <label>
                {{ t('timedModal.product') }}
                <input name="product" :placeholder="t('timedModal.productPlaceholder')" autocomplete="off">
              </label>
              <label>
                {{ t('timedModal.quantity') }}
                <input name="quantity" :placeholder="t('timedModal.quantityPlaceholder')">
              </label>
              <label>
                {{ t('timedModal.contact') }}
                <input
                  name="contact"
                  :placeholder="t('timedModal.contactPlaceholder')"
                  autocomplete="email"
                  :aria-invalid="Boolean(errorMessage)"
                  @input="errorMessage = ''"
                >
              </label>
            </div>
            <p v-if="errorMessage" class="timed-inquiry__error">{{ errorMessage }}</p>

            <button class="timed-inquiry__submit" type="submit" :disabled="submitting">
              {{ submitting ? 'Sending...' : t('timedModal.submit') }}
            </button>
          </form>
        </GlowBorder>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { t } = useI18n()

const props = defineProps<{
  open: boolean
  submitting?: boolean
}>()

const emit = defineEmits<{
  close: []
  submit: [payload: Record<string, string>]
}>()

const errorMessage = ref('')

const handleSubmit = (event: Event) => {
  const form = event.currentTarget as HTMLFormElement
  const formData = new FormData(form)
  const payload = Object.fromEntries(
    Array.from(formData.entries()).map(([key, value]) => [key, String(value)])
  )

  if (!payload.contact?.trim()) {
    errorMessage.value = 'Please enter your email or WhatsApp.'
    return
  }

  emit('submit', payload)
}

const remainingMilliseconds = ref(10 * 60 * 1000)
let countdownTimer: ReturnType<typeof setInterval> | undefined

const countdownText = computed(() => {
  const minutes = Math.floor(remainingMilliseconds.value / 60000)
  const seconds = Math.floor((remainingMilliseconds.value % 60000) / 1000)
  const centiseconds = Math.floor((remainingMilliseconds.value % 1000) / 10)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`
})

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) {
      if (countdownTimer) clearInterval(countdownTimer)
      countdownTimer = undefined
      return
    }

    remainingMilliseconds.value = 10 * 60 * 1000
    if (countdownTimer) clearInterval(countdownTimer)
    countdownTimer = setInterval(() => {
      remainingMilliseconds.value = Math.max(0, remainingMilliseconds.value - 37)
      if (remainingMilliseconds.value === 0 && countdownTimer) {
        clearInterval(countdownTimer)
        countdownTimer = undefined
      }
    }, 37)
  }
)

onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})
</script>

<style scoped>
.timed-inquiry {
  position: fixed;
  inset: 0;
  z-index: 95;
  display: grid;
  place-items: center;
  padding: 24px;
}

.timed-inquiry__overlay {
  position: absolute;
  inset: 0;
  border: 0;
  background: rgba(23, 23, 23, 0.66);
  cursor: pointer;
  backdrop-filter: blur(10px);
}

.timed-inquiry__panel {
  position: relative;
  display: grid;
  width: min(92vw, 560px);
  gap: 16px;
  padding: 34px;
  background: #3e3230;
  color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 34px 100px rgba(0, 0, 0, 0.32);
}

.timed-inquiry__close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 0;
  background: #f6f3ef;
  color: #171717;
  cursor: pointer;
  font-size: 24px;
  line-height: 1;
}

.timed-inquiry__eyebrow {
  margin: 0;
  color: #e85d24;
  font-family: 'Roboto Mono', ui-monospace, monospace;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.timed-inquiry h2 {
  max-width: 430px;
  margin: 0;
  color: #171717;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.05;
  overflow: hidden;
}

.timed-inquiry__body {
  max-width: 470px;
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  line-height: 1.5;
}

.timed-inquiry__timer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 14px 16px;
  background: #171717;
  color: #ffffff;
}

.timed-inquiry__timer span {
  color: #ffbe7b;
  font-family: 'Roboto Mono', ui-monospace, monospace;
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.timed-inquiry__timer small {
  color: #d7d1ca;
  font-family: 'Roboto Mono', ui-monospace, monospace;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
}

.timed-inquiry__fields {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.timed-inquiry label {
  display: grid;
  gap: 7px;
  color: #ffffff;
  font-size: 12px;
  font-weight: 800;
}

.timed-inquiry input {
  width: 100%;
  min-height: 44px;
  border: 1px solid #d9d2c9;
  background: #f6f3ef;
  padding: 0 12px;
  outline: 0;
}

.timed-inquiry input:focus {
  border-color: #e85d24;
}

.timed-inquiry input[aria-invalid='true'] {
  border-color: #e85d24;
  background: #fff8f4;
}

.timed-inquiry__error {
  margin: -4px 0 0;
  color: #ffbe7b;
  font-size: 13px;
  font-weight: 800;
}

.timed-inquiry__submit {
  min-height: 52px;
  border: 0;
  background: #e85d24;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-weight: 800;
  transition: background 160ms ease, transform 160ms ease;
}

.timed-inquiry__submit:hover {
  background: #171717;
  transform: translateY(-1px);
}

.timed-inquiry__submit:disabled {
  cursor: wait;
  opacity: 0.72;
  transform: none;
}

.timed-inquiry-enter-active,
.timed-inquiry-leave-active {
  transition: opacity 200ms ease;
}

.timed-inquiry-enter-active .timed-inquiry__panel,
.timed-inquiry-leave-active .timed-inquiry__panel {
  transition: transform 240ms ease, opacity 240ms ease;
}

.timed-inquiry-enter-from,
.timed-inquiry-leave-to {
  opacity: 0;
}

.timed-inquiry-enter-from .timed-inquiry__panel,
.timed-inquiry-leave-to .timed-inquiry__panel {
  opacity: 0;
  transform: translateY(26px) scale(0.96);
}

@media (max-width: 720px) {
  .timed-inquiry__panel {
    padding: 30px 22px 24px;
  }

  .timed-inquiry__fields {
    grid-template-columns: 1fr;
  }

  .timed-inquiry__timer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
