<template>
  <Teleport to="body">
    <Transition name="inquiry-modal">
      <div v-if="open" class="inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-success-title">
        <button class="inquiry-modal__overlay" type="button" :aria-label="t('successModal.close')" @click="$emit('close')" />
        <div class="inquiry-modal__panel">
          <div class="inquiry-modal__mark" aria-hidden="true">
            OK
          </div>
          <p class="inquiry-modal__eyebrow">{{ t('successModal.eyebrow') }}</p>
          <h2 id="inquiry-success-title">{{ t('successModal.title') }}</h2>
          <p>{{ t('successModal.body') }}</p>
          <button class="inquiry-modal__button" type="button" @click="$emit('close')">
            {{ t('successModal.button') }}
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { t } = useI18n()

defineProps<{
  open: boolean
}>()

defineEmits<{
  close: []
}>()
</script>

<style scoped>
.inquiry-modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 24px;
}

.inquiry-modal__overlay {
  position: absolute;
  inset: 0;
  border: 0;
  background: rgba(23, 23, 23, 0.62);
  cursor: pointer;
  backdrop-filter: blur(10px);
}

.inquiry-modal__panel {
  position: relative;
  display: grid;
  width: min(92vw, 460px);
  min-height: 360px;
  align-content: center;
  justify-items: center;
  padding: 42px 34px 32px;
  overflow: hidden;
  background: #ffffff;
  color: #171717;
  box-shadow: 0 34px 90px rgba(0, 0, 0, 0.28);
}

.inquiry-modal__panel::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 5px;
  content: '';
  background: linear-gradient(90deg, #171717, #e85d24, #ffb07a);
}

.inquiry-modal__mark {
  display: grid;
  width: 68px;
  height: 68px;
  place-items: center;
  margin-bottom: 18px;
  background: #e85d24;
  color: #ffffff;
  font-size: 20px;
  font-weight: 800;
  box-shadow: 0 18px 44px rgba(232, 93, 36, 0.26);
}

.inquiry-modal__eyebrow {
  margin: 0 0 10px;
  color: #e85d24;
  font-family: 'Roboto Mono', ui-monospace, monospace;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.inquiry-modal h2 {
  margin: 0;
  font-size: 34px;
  line-height: 1.1;
  text-align: center;
}

.inquiry-modal p:not(.inquiry-modal__eyebrow) {
  margin: 12px 0 26px;
  color: #605b55;
  font-size: 17px;
  line-height: 1.45;
  text-align: center;
}

.inquiry-modal__button {
  min-height: 46px;
  min-width: 150px;
  border: 0;
  background: #171717;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-weight: 800;
  transition: background 160ms ease, transform 160ms ease;
}

.inquiry-modal__button:hover {
  background: #e85d24;
  transform: translateY(-1px);
}

.inquiry-modal-enter-active,
.inquiry-modal-leave-active {
  transition: opacity 200ms ease;
}

.inquiry-modal-enter-active .inquiry-modal__panel,
.inquiry-modal-leave-active .inquiry-modal__panel {
  transition: transform 220ms ease, opacity 220ms ease;
}

.inquiry-modal-enter-from,
.inquiry-modal-leave-to {
  opacity: 0;
}

.inquiry-modal-enter-from .inquiry-modal__panel,
.inquiry-modal-leave-to .inquiry-modal__panel {
  opacity: 0;
  transform: translateY(20px) scale(0.96);
}
</style>
