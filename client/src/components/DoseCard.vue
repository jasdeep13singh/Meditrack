<template>
  <div class="dose-card card">
    <div class="dose-info">
      <div class="dose-medicine">
        <span class="dose-name">{{ medicineName }}</span>
        <StatusBadge :status="dose.status" />
      </div>
      <div class="dose-time tabular-nums">
        🕐 {{ formattedTime }}
      </div>
    </div>
    <div v-if="dose.status === 'Pending'" class="dose-actions">
      <button class="btn btn-sm btn-success" @click="$emit('take', dose._id)">
        ✓ Taken
      </button>
      <button class="btn btn-sm btn-outline-danger" @click="$emit('skip', dose._id)">
        ✕ Skip
      </button>
    </div>
    <div v-else-if="dose.status === 'Taken' && dose.takenAt" class="dose-taken-at text-muted tabular-nums">
      Taken at {{ formatDate(dose.takenAt) }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  dose: { type: Object, required: true }
})

defineEmits(['take', 'skip'])

const medicineName = computed(() => {
  return props.dose.medicine?.medicineName || props.dose.medicineName || 'Unknown Medicine'
})

const formattedTime = computed(() => {
  if (props.dose.scheduledTime) {
    return new Date(props.dose.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
  return props.dose.time || '--:--'
})

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.dose-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  gap: 12px;
}
.dose-info { flex: 1; }
.dose-medicine {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}
.dose-name {
  font-weight: 600;
  font-size: 1rem;
}
.dose-time {
  font-size: .8125rem;
  color: var(--clr-text-secondary);
}
.dose-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}
.dose-taken-at {
  font-size: .8125rem;
  flex-shrink: 0;
}
</style>
