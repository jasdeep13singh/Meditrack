<template>
  <div class="dose-card card">
    <div class="dose-info">
      <div class="dose-time tabular-nums">{{ dose.scheduledTime }}</div>
      <div>
        <div class="dose-name">
          {{ dose.medicineId?.medicineName || 'Unknown Medicine' }}
          <span v-if="dose.medicineId?.strength" class="text-secondary dose-strength">
            ({{ dose.medicineId.strength }})
          </span>
        </div>
        <div class="dose-meta text-secondary">
          <span>{{ dose.medicineId?.form || 'Tablet' }}</span>
          <span v-if="dose.scheduleId?.frequency"> · {{ dose.scheduleId.frequency }}</span>
          <span v-if="dose.takenAt" class="tabular-nums"> · Taken at {{ formatTime(dose.takenAt) }}</span>
        </div>
      </div>
    </div>

    <div class="dose-actions">
      <StatusBadge :status="dose.status" />
      <template v-if="dose.status === 'Pending'">
        <button class="btn btn-success btn-xs" @click="$emit('update-status', dose._id, 'Taken')">
          Taken
        </button>
        <button class="btn btn-outline-danger btn-xs" @click="$emit('update-status', dose._id, 'Skipped')">
          Skip
        </button>
      </template>
      <button
        v-else
        class="btn btn-ghost btn-xs"
        @click="$emit('update-status', dose._id, 'Pending')"
      >
        Reset
      </button>
    </div>
  </div>
</template>

<script setup>
import StatusBadge from './StatusBadge.vue'

defineProps({
  dose: { type: Object, required: true },
})
defineEmits(['update-status'])

function formatTime(dt) {
  return new Date(dt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.dose-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
}
.dose-info {
  display: flex;
  align-items: center;
  gap: 16px;
}
.dose-time {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--clr-primary);
  background: var(--clr-primary-bg);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  min-width: 72px;
  text-align: center;
}
.dose-name {
  font-weight: 600;
  font-size: 1rem;
}
.dose-strength {
  font-weight: 400;
  font-size: 0.875rem;
}
.dose-meta {
  font-size: 0.8125rem;
  margin-top: 2px;
}
.dose-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
@media (max-width: 600px) {
  .dose-card {
    flex-direction: column;
    align-items: flex-start;
  }
  .dose-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
