<template>
  <div>
    <div class="section-header">
      <div class="flex items-center gap-3">
        <div class="page-med-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" />
          </svg>
        </div>
        <div>
          <h2>Schedule &amp; Today's Doses</h2>
          <p class="text-secondary">Create medicine schedules and track today's intake</p>
        </div>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button class="btn btn-outline-primary btn-sm" @click="handleGenerateDoses">
          Generate Today's Doses
        </button>
        <button class="btn btn-primary btn-sm" @click="openCreate">+ Create Schedule</button>
      </div>
    </div>

    <!-- Schedules List -->
    <div class="card mb-6">
      <div class="card-header">
        <h3 class="card-title">Saved Schedules</h3>
      </div>

      <div v-if="schedulesStore.loading" class="text-secondary">Loading schedules...</div>
      <div v-else-if="schedulesStore.schedules.length === 0" class="empty-state">
        <h3>No schedules created yet</h3>
        <p>Click "+ Create Schedule" to link a medicine with a time and frequency.</p>
      </div>
      <div v-else class="grid-2">
        <div v-for="sched in schedulesStore.schedules" :key="sched._id" class="sched-item">
          <div class="flex justify-between items-center mb-2">
            <h4>{{ sched.medicineId?.medicineName || 'Unknown Medicine' }}</h4>
            <StatusBadge :status="sched.status" />
          </div>
          <div class="text-secondary sched-meta tabular-nums">
            <div><strong>Time:</strong> {{ sched.time }} · {{ sched.frequency }}</div>
            <div>
              <strong>Start:</strong> {{ formatDate(sched.startDate) }}
              <span v-if="sched.endDate"> · <strong>End:</strong> {{ formatDate(sched.endDate) }}</span>
            </div>
          </div>
          <div class="flex gap-2 mt-4">
            <button class="btn btn-outline-primary btn-xs" @click="openEdit(sched)">Edit</button>
            <button class="btn btn-outline-danger btn-xs" @click="deletingSched = sched">Delete</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Today's Doses -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Today's Doses</h3>
      </div>
      <div v-if="dosesStore.loading" class="text-secondary">Loading doses...</div>
      <div v-else-if="dosesStore.todayDoses.length === 0" class="empty-state">
        <h3>No doses for today</h3>
        <p>Click "Generate Today's Doses" above if you have active schedules.</p>
      </div>
      <div v-else class="flex flex-col gap-3">
        <DoseCard
          v-for="dose in dosesStore.todayDoses"
          :key="dose._id"
          :dose="dose"
          @update-status="handleStatusUpdate"
        />
      </div>
    </div>

    <ScheduleForm
      :visible="showForm"
      :schedule="editingSched"
      :medicines="medicinesStore.medicines"
      :saving="saving"
      @save="handleSave"
      @cancel="showForm = false"
    />

    <ConfirmDialog
      :visible="!!deletingSched"
      title="Delete Schedule"
      message="Delete this schedule? Pending doses for today from this schedule will also be removed."
      @confirm="handleDelete"
      @cancel="deletingSched = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSchedulesStore } from '../stores/schedules'
import { useMedicinesStore } from '../stores/medicines'
import { useDosesStore } from '../stores/doses'
import { useToastStore } from '../stores/toast'
import ScheduleForm from '../components/ScheduleForm.vue'
import DoseCard from '../components/DoseCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const schedulesStore = useSchedulesStore()
const medicinesStore = useMedicinesStore()
const dosesStore = useDosesStore()
const toast = useToastStore()

const showForm = ref(false)
const editingSched = ref(null)
const deletingSched = ref(null)
const saving = ref(false)

onMounted(async () => {
  await Promise.all([
    schedulesStore.fetchSchedules(),
    medicinesStore.fetchMedicines(),
    dosesStore.fetchTodayDoses(),
  ])
})

function formatDate(d) {
  return new Date(d).toLocaleDateString()
}

function openCreate() {
  editingSched.value = null
  showForm.value = true
}

function openEdit(sched) {
  editingSched.value = sched
  showForm.value = true
}

async function handleSave(payload) {
  saving.value = true
  try {
    if (editingSched.value) {
      await schedulesStore.updateSchedule(editingSched.value._id, payload)
      toast.success('Schedule updated')
    } else {
      await schedulesStore.createSchedule(payload)
      toast.success('Schedule created')
    }
    await dosesStore.fetchTodayDoses()
    showForm.value = false
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to save schedule')
  } finally {
    saving.value = false
  }
}

async function handleDelete() {
  if (!deletingSched.value) return
  try {
    await schedulesStore.deleteSchedule(deletingSched.value._id)
    await dosesStore.fetchTodayDoses()
    toast.success('Schedule deleted')
    deletingSched.value = null
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to delete schedule')
  }
}

async function handleGenerateDoses() {
  try {
    const res = await schedulesStore.generateDoses()
    await dosesStore.fetchTodayDoses()
    toast.info(res.message)
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to generate doses')
  }
}

async function handleStatusUpdate(id, status) {
  try {
    await dosesStore.updateDoseStatus(id, status)
    toast.success(`Dose marked as ${status}`)
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to update dose')
  }
}
</script>

<style scoped>
.sched-item {
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-sm);
  padding: 16px;
  background: var(--clr-bg);
}
.sched-meta {
  font-size: 0.875rem;
}
</style>
