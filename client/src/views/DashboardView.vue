<template>
  <div>
    <div class="section-header">
      <div>
        <h2>Dashboard</h2>
        <p class="text-secondary">View and manage your saved medicine information and today's doses.</p>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button class="btn btn-primary btn-sm" @click="showMedModal = true">+ Add Medicine</button>
        <button class="btn btn-secondary btn-sm" @click="showPrescModal = true">+ Add Prescription</button>
        <button class="btn btn-outline-primary btn-sm" @click="showSchedModal = true">+ Create Schedule</button>
      </div>
    </div>

    <!-- Summary Cards with Medicinal Graphics -->
    <div class="stats-grid">
      <div class="stat-card stat-teal">
        <div class="stat-top">
          <div>
            <span class="stat-label">Total Medicines</span>
            <div class="stat-value">{{ medicinesStore.medicines.length }}</div>
          </div>
          <div class="stat-icon-box icon-teal" aria-hidden="true">
            <!-- Capsule / Pill SVG -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.5 20.5 19 12a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7Z" />
              <path d="m8.5 8.5 7 7" />
            </svg>
          </div>
        </div>
        <svg class="stat-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M10.5 20.5 19 12a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7Z" />
          <path d="m8.5 8.5 7 7" />
        </svg>
      </div>

      <div class="stat-card stat-blue">
        <div class="stat-top">
          <div>
            <span class="stat-label">Saved Prescriptions</span>
            <div class="stat-value">{{ prescriptionsStore.prescriptions.length }}</div>
          </div>
          <div class="stat-icon-box icon-blue" aria-hidden="true">
            <!-- Medical Rx Clipboard SVG -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <path d="M12 11v6" />
              <path d="M9 14h6" />
            </svg>
          </div>
        </div>
        <svg class="stat-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <path d="M12 11v6M9 14h6" />
        </svg>
      </div>

      <div class="stat-card stat-amber">
        <div class="stat-top">
          <div>
            <span class="stat-label">Upcoming / Today's Doses</span>
            <div class="stat-value">{{ pendingCount }}</div>
          </div>
          <div class="stat-icon-box icon-amber" aria-hidden="true">
            <!-- Dose Schedule Clock SVG -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </div>
        </div>
        <svg class="stat-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      </div>

      <div class="stat-card stat-green">
        <div class="stat-top">
          <div>
            <span class="stat-label">Completed Doses</span>
            <div class="stat-value">{{ completedCount }}</div>
          </div>
          <div class="stat-icon-box icon-green" aria-hidden="true">
            <!-- Medical Shield Check SVG -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
        </div>
        <svg class="stat-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>
    </div>

    <!-- Today's Doses -->
    <div class="card">
      <div class="card-header">
        <div class="flex items-center gap-2">
          <span class="header-med-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              <path d="M12 5v14" />
            </svg>
          </span>
          <h3 class="card-title">Today's Doses</h3>
        </div>
        <button class="btn btn-outline-primary btn-xs" @click="handleGenerateDoses">
          Refresh / Generate Doses
        </button>
      </div>

      <div v-if="dosesStore.loading" class="text-secondary">Loading today's doses...</div>
      <div v-else-if="dosesStore.todayDoses.length === 0" class="empty-state">
        <div class="empty-med-illustration" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="12" y="14" width="40" height="40" rx="8" />
            <path d="M12 24h40M24 10v8M40 10v8M32 32v12M26 38h12" />
          </svg>
        </div>
        <h3>No doses scheduled for today</h3>
        <p>Create a schedule to automatically generate daily dose entries.</p>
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

    <!-- Quick Modals -->
    <MedicineForm
      :visible="showMedModal"
      :saving="saving"
      @save="handleSaveMedicine"
      @cancel="showMedModal = false"
    />
    <PrescriptionForm
      :visible="showPrescModal"
      :medicines="medicinesStore.medicines"
      :saving="saving"
      @save="handleSavePrescription"
      @cancel="showPrescModal = false"
    />
    <ScheduleForm
      :visible="showSchedModal"
      :medicines="medicinesStore.medicines"
      :saving="saving"
      @save="handleSaveSchedule"
      @cancel="showSchedModal = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useMedicinesStore } from '../stores/medicines'
import { usePrescriptionsStore } from '../stores/prescriptions'
import { useSchedulesStore } from '../stores/schedules'
import { useDosesStore } from '../stores/doses'
import { useToastStore } from '../stores/toast'
import DoseCard from '../components/DoseCard.vue'
import MedicineForm from '../components/MedicineForm.vue'
import PrescriptionForm from '../components/PrescriptionForm.vue'
import ScheduleForm from '../components/ScheduleForm.vue'

const medicinesStore = useMedicinesStore()
const prescriptionsStore = usePrescriptionsStore()
const schedulesStore = useSchedulesStore()
const dosesStore = useDosesStore()
const toast = useToastStore()

const showMedModal = ref(false)
const showPrescModal = ref(false)
const showSchedModal = ref(false)
const saving = ref(false)

const pendingCount = computed(() =>
  dosesStore.todayDoses.filter((d) => d.status === 'Pending').length
)
const completedCount = computed(() =>
  dosesStore.todayDoses.filter((d) => d.status === 'Taken').length
)

onMounted(async () => {
  await Promise.all([
    medicinesStore.fetchMedicines(),
    prescriptionsStore.fetchPrescriptions(),
    dosesStore.fetchTodayDoses(),
  ])
})

async function handleStatusUpdate(id, status) {
  try {
    await dosesStore.updateDoseStatus(id, status)
    toast.success(`Dose marked as ${status}`)
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to update dose')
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

async function handleSaveMedicine(payload) {
  saving.value = true
  try {
    await medicinesStore.createMedicine(payload)
    showMedModal.value = false
    toast.success('Medicine saved successfully')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to save medicine')
  } finally {
    saving.value = false
  }
}

async function handleSavePrescription(formData) {
  saving.value = true
  try {
    await prescriptionsStore.createPrescription(formData)
    showPrescModal.value = false
    toast.success('Prescription saved successfully')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to save prescription')
  } finally {
    saving.value = false
  }
}

async function handleSaveSchedule(payload) {
  saving.value = true
  try {
    await schedulesStore.createSchedule(payload)
    await dosesStore.fetchTodayDoses()
    showSchedModal.value = false
    toast.success('Schedule created successfully')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to create schedule')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.stat-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  position: relative;
  z-index: 1;
}
.stat-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stat-icon-box svg {
  width: 22px;
  height: 22px;
}
.icon-teal {
  background: linear-gradient(135deg, #ccfbf1, #e0f2fe);
  color: var(--clr-primary);
}
.icon-blue {
  background: linear-gradient(135deg, #dbeafe, #f3e8ff);
  color: var(--clr-secondary);
}
.icon-amber {
  background: linear-gradient(135deg, #fef3c7, #fce7f3);
  color: var(--clr-warning);
}
.icon-green {
  background: linear-gradient(135deg, #dcfce7, #d1fae5);
  color: var(--clr-success);
}
.stat-watermark {
  position: absolute;
  right: -10px;
  bottom: -12px;
  width: 76px;
  height: 76px;
  opacity: 0.06;
  pointer-events: none;
  color: #0b3b68;
}
.stat-teal { border-top: 4px solid var(--clr-primary); }
.stat-teal .stat-value { color: var(--clr-primary); }
.stat-blue { border-top: 4px solid var(--clr-secondary); }
.stat-blue .stat-value { color: var(--clr-secondary); }
.stat-amber { border-top: 4px solid var(--clr-warning); }
.stat-amber .stat-value { color: var(--clr-warning); }
.stat-green { border-top: 4px solid var(--clr-success); }
.stat-green .stat-value { color: var(--clr-success); }

.header-med-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: linear-gradient(135deg, #dbeafe, #fce7f3);
  color: #0b3b68;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.header-med-icon svg {
  width: 17px;
  height: 17px;
}
.empty-med-illustration {
  width: 56px;
  height: 56px;
  margin: 0 auto 12px;
  color: #0b3b68;
  opacity: 0.45;
}
</style>
