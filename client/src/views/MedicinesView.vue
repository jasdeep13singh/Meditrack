<template>
  <div>
    <div class="section-header">
      <div class="flex items-center gap-3">
        <div class="page-med-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.5 20.5 19 12a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7Z" />
            <path d="m8.5 8.5 7 7" />
          </svg>
        </div>
        <div>
          <h2>Medicines</h2>
          <p class="text-secondary">Manage your saved medicine inventory</p>
        </div>
      </div>
      <div class="flex gap-3 items-center flex-wrap">
        <div class="search-bar">
          <span class="search-icon">&#128269;</span>
          <input
            v-model="searchQuery"
            type="text"
            class="form-input"
            placeholder="Search by medicine name..."
            @input="handleSearch"
          />
        </div>
        <button class="btn btn-primary btn-sm" @click="openCreate">+ Add Medicine</button>
      </div>
    </div>

    <div v-if="medicinesStore.loading" class="card text-secondary">Loading medicines...</div>

    <div v-else-if="medicinesStore.medicines.length === 0" class="card empty-state">
      <h3>No medicines found</h3>
      <p>Click "+ Add Medicine" to add your first medicine record.</p>
    </div>

    <div v-else class="grid-3">
      <div v-for="med in medicinesStore.medicines" :key="med._id" class="card med-card">
        <div class="flex justify-between items-center mb-2">
          <h4>{{ med.medicineName }}</h4>
          <span class="badge badge-primary">{{ med.form || 'Tablet' }}</span>
        </div>
        <div class="text-secondary med-meta">
          <div v-if="med.genericName"><strong>Generic:</strong> {{ med.genericName }}</div>
          <div v-if="med.strength"><strong>Strength:</strong> {{ med.strength }}</div>
          <div v-if="med.notes" class="mt-2">{{ med.notes }}</div>
        </div>
        <div class="flex gap-2 mt-4">
          <button class="btn btn-outline-primary btn-xs" @click="openEdit(med)">Edit</button>
          <button class="btn btn-outline-danger btn-xs" @click="confirmDelete(med)">Delete</button>
        </div>
      </div>
    </div>

    <MedicineForm
      :visible="showForm"
      :medicine="editingMed"
      :saving="saving"
      @save="handleSave"
      @cancel="showForm = false"
    />

    <ConfirmDialog
      :visible="!!deletingMed"
      title="Delete Medicine"
      :message="`Are you sure you want to delete '${deletingMed?.medicineName}'? Related active schedules will also be removed.`"
      @confirm="handleDelete"
      @cancel="deletingMed = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useMedicinesStore } from '../stores/medicines'
import { useToastStore } from '../stores/toast'
import MedicineForm from '../components/MedicineForm.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const medicinesStore = useMedicinesStore()
const toast = useToastStore()

const searchQuery = ref('')
const showForm = ref(false)
const editingMed = ref(null)
const deletingMed = ref(null)
const saving = ref(false)

let searchTimer = null

onMounted(() => {
  medicinesStore.fetchMedicines()
})

function handleSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    medicinesStore.fetchMedicines(searchQuery.value)
  }, 250)
}

function openCreate() {
  editingMed.value = null
  showForm.value = true
}

function openEdit(med) {
  editingMed.value = med
  showForm.value = true
}

function confirmDelete(med) {
  deletingMed.value = med
}

async function handleSave(payload) {
  saving.value = true
  try {
    if (editingMed.value) {
      await medicinesStore.updateMedicine(editingMed.value._id, payload)
      toast.success('Medicine updated successfully')
    } else {
      await medicinesStore.createMedicine(payload)
      toast.success('Medicine added successfully')
    }
    showForm.value = false
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to save medicine')
  } finally {
    saving.value = false
  }
}

async function handleDelete() {
  if (!deletingMed.value) return
  try {
    await medicinesStore.deleteMedicine(deletingMed.value._id)
    toast.success('Medicine deleted')
    deletingMed.value = null
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to delete medicine')
  }
}
</script>

<style scoped>
.med-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.med-meta {
  font-size: 0.875rem;
  flex: 1;
}
</style>
