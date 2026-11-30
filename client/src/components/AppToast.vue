<template>
  <div class="toast-container">
    <transition-group name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast"
        :class="`toast-${toast.type}`"
      >
        <span class="toast-icon">{{ iconMap[toast.type] }}</span>
        <span class="toast-message">{{ toast.message }}</span>
        <button class="toast-dismiss" @click="removeToast(toast.id)">&times;</button>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const toasts = ref([])
let toastId = 0

const iconMap = {
  success: '✓',
  error: '✕',
  info: 'ℹ'
}

function addToast(message, type = 'info', duration = 3000) {
  const id = ++toastId
  toasts.value.push({ id, message, type })
  if (duration > 0) {
    setTimeout(() => removeToast(id), duration)
  }
}

function removeToast(id) {
  toasts.value = toasts.value.filter(t => t.id !== id)
}

function handleToastEvent(e) {
  addToast(e.detail.message, e.detail.type, e.detail.duration)
}

onMounted(() => {
  window.addEventListener('app-toast', handleToastEvent)
})

onUnmounted(() => {
  window.removeEventListener('app-toast', handleToastEvent)
})

// Export a helper for other components to use
window.$toast = {
  success: (msg) => window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: msg, type: 'success' } })),
  error: (msg) => window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: msg, type: 'error' } })),
  info: (msg) => window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: msg, type: 'info' } }))
}
</script>

<style scoped>
.toast-enter-active { animation: slideInRight .25s ease; }
.toast-leave-active { animation: fadeOut .2s ease forwards; }
</style>
