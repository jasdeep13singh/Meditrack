<template>
  <span :class="['badge', badgeClass]">{{ status }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const badgeClass = computed(() => {
  const s = (props.status || '').toLowerCase()
  if (['taken', 'completed', 'active', 'verified'].includes(s)) return 'badge-success'
  if (['pending', 'due', 'upcoming', 'paused'].includes(s)) return 'badge-warning'
  if (['skipped', 'overdue', 'alert', 'cancelled'].includes(s)) return 'badge-danger'
  return 'badge-neutral'
})
</script>
