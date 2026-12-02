<template>
  <div class="toast-container">
    <div
      v-for="t in toastStore.toasts"
      :key="t.id"
      :class="['toast', `toast-${t.type}`]"
    >
      <span>{{ t.message }}</span>
      <button class="toast-dismiss" @click="toastStore.dismiss(t.id)" aria-label="Dismiss">&times;</button>
    </div>
  </div>
</template>

<script setup>
import { useToastStore } from '../stores/toast'
const toastStore = useToastStore()
</script>
