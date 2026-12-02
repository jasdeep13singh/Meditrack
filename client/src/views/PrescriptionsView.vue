<template>
  <div>
    <div class="section-header">
      <div class="flex items-center gap-3">
        <div class="page-med-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M12 11v6M9 14h6" />
          </svg>
        </div>
        <div>
          <h2>Prescriptions</h2>
          <p class="text-secondary">Store prescription details, photos, and verified OCR text</p>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" @click="openCreate">+ Add Prescription</button>
    </div>

    <div v-if="prescriptionsStore.loading" class="card text-secondary">Loading prescriptions...</div>

    <div v-else-if="prescriptionsStore.prescriptions.length === 0" class="card empty-state">
      <h3>No prescriptions saved</h3>
      <p>Click "+ Add Prescription" to store a prescription record.</p>
    </div>

    <div v-else class="grid-2">
      <div v-for="p in prescriptionsStore.prescriptions" :key="p._id" class="card presc-card">
        <div class="flex justify-between items-center mb-2">
          <h4>{{ p.doctorOrClinic }}</h4>
          <span class="text-secondary tabular-nums presc-date">{{ formatDate(p.prescriptionDate) }}</span>
        </div>

        <div v-if="p.relatedMedicineId" class="mb-2">
          <span class="badge badge-secondary">
            {{ p.relatedMedicineId.medicineName }}
            {{ p.relatedMedicineId.strength ? `(${p.relatedMedicineId.strength})` : '' }}
          </span>
        </div>

        <p v-if="p.notes" class="text-secondary presc-notes">{{ p.notes }}</p>

        <div v-if="p.imagePath" class="mt-2">
          <a :href="p.imagePath" target="_blank" rel="noopener">
            <img :src="p.imagePath" alt="Prescription" class="presc-thumb" />
          </a>
        </div>

        <div v-if="p.ocrText" class="ocr-box mt-2">
          <div class="flex justify-between items-center mb-2">
            <span class="ocr-label">OCR Extracted Text</span>
            <StatusBadge :status="p.ocrVerified ? 'Verified' : 'Pending'" />
          </div>
          <p class="ocr-text">{{ p.ocrText }}</p>
        </div>

        <div class="flex gap-2 mt-4">
          <button class="btn btn-outline-primary btn-xs" @click="openEdit(p)">Edit</button>
          <button class="btn btn-outline-danger btn-xs" @click="deletingPresc = p">Delete</button>
        </div>
      </div>
    </div>

    <PrescriptionForm
      :visible="showForm"
      :prescription="editingPresc"
      :medicines="medicinesStore.medicines"
      :saving="saving"
      @save="handleSave"
      @cancel="showForm = false"
    />

    <ConfirmDialog
      :visible="!!deletingPresc"
      title="Delete Prescription"
      :message="`Delete prescription from '${deletingPresc?.doctorOrClinic}'?`"
      @confirm="handleDelete"
      @cancel="deletingPresc = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePrescriptionsStore } from '../stores/prescriptions'
import { useMedicinesStore } from '../stores/medicines'
import { useToastStore } from '../stores/toast'
import PrescriptionForm from '../components/PrescriptionForm.vue'
import StatusBadge from '../components/StatusBadge.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const prescriptionsStore = usePrescriptionsStore()
const medicinesStore = useMedicinesStore()
const toast = useToastStore()

const showForm = ref(false)
const editingPresc = ref(null)
const deletingPresc = ref(null)
const saving = ref(false)

onMounted(async () => {
  await Promise.all([
    prescriptionsStore.fetchPrescriptions(),
    medicinesStore.fetchMedicines(),
  ])
})

function formatDate(d) {
  return new Date(d).toLocaleDateString()
}

function openCreate() {
  editingPresc.value = null
  showForm.value = true
}

function openEdit(p) {
  editingPresc.value = p
  showForm.value = true
}

async function handleSave(formData) {
  saving.value = true
  try {
    if (editingPresc.value) {
      await prescriptionsStore.updatePrescription(editingPresc.value._id, formData)
      toast.success('Prescription updated')
    } else {
      await prescriptionsStore.createPrescription(formData)
      toast.success('Prescription saved')
    }
    showForm.value = false
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to save prescription')
  } finally {
    saving.value = false
  }
}

async function handleDelete() {
  if (!deletingPresc.value) return
  try {
    await prescriptionsStore.deletePrescription(deletingPresc.value._id)
    toast.success('Prescription deleted')
    deletingPresc.value = null
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to delete prescription')
  }
}
</script>

<style scoped>
.presc-date {
  font-size: 0.85rem;
}
.presc-notes {
  font-size: 0.9rem;
}
.presc-thumb {
  max-height: 160px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--clr-border);
  object-fit: cover;
}
.ocr-box {
  background: var(--clr-bg);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-sm);
  padding: 12px;
}
.ocr-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--clr-text-secondary);
}
.ocr-text {
  font-size: 0.85rem;
  white-space: pre-wrap;
}
</style>
