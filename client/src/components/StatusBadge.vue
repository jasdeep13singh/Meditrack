<template>
  <span class="badge" :class="badgeClass">{{ label }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, default: '' }
})

const statusMap = {
  Taken: { cls: 'badge-success', label: 'Taken' },
  Completed: { cls: 'badge-success', label: 'Completed' },
  completed: { cls: 'badge-success', label: 'Completed' },
  taken: { cls: 'badge-success', label: 'Taken' },
  Active: { cls: 'badge-primary', label: 'Active' },
  active: { cls: 'badge-primary', label: 'Active' },
  Pending: { cls: 'badge-warning', label: 'Pending' },
  pending: { cls: 'badge-warning', label: 'Pending' },
  Due: { cls: 'badge-warning', label: 'Due' },
  due: { cls: 'badge-warning', label: 'Due' },
  Upcoming: { cls: 'badge-secondary', label: 'Upcoming' },
  upcoming: { cls: 'badge-secondary', label: 'Upcoming' },
  Skipped: { cls: 'badge-danger', label: 'Skipped' },
  skipped: { cls: 'badge-danger', label: 'Skipped' },
  Overdue: { cls: 'badge-danger', label: 'Overdue' },
  overdue: { cls: 'badge-danger', label: 'Overdue' },
  Paused: { cls: 'badge-neutral', label: 'Paused' },
  paused: { cls: 'badge-neutral', label: 'Paused' }
}

const badgeClass = computed(() => {
  return statusMap[props.status]?.cls || 'badge-neutral'
})

const label = computed(() => {
  return statusMap[props.status]?.label || props.status || 'Unknown'
})
</script>
