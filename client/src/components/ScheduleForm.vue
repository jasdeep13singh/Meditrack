<template>
  <teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ schedule ? 'Edit Schedule' : 'Create Schedule' }}</h3>
          <button class="modal-close" @click="$emit('cancel')">&times;</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSave">
            <div class="form-group">
              <label class="form-label">Medicine *</label>
              <select
                v-model="form.medicineId"
                class="form-select"
                :class="{ 'is-invalid': errors.medicineId }"
              >
                <option value="">Select medicine</option>
                <option
                  v-for="med in medicines"
                  :key="med._id"
                  :value="med._id"
                >
                  {{ med.medicineName }} {{ med.strength ? `(${med.strength})` : '' }}
                </option>
              </select>
              <p v-if="errors.medicineId" class="form-error">{{ errors.medicineId }}</p>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Start Date *</label>
                <input
                  v-model="form.startDate"
                  type="date"
                  class="form-input"
                  :class="{ 'is-invalid': errors.startDate }"
                />
                <p v-if="errors.startDate" class="form-error">{{ errors.startDate }}</p>
              </div>
              <div class="form-group">
                <label class="form-label">End Date</label>
                <input
                  v-model="form.endDate"
                  type="date"
                  class="form-input"
                />
              </div>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Time *</label>
                <input
                  v-model="form.time"
                  type="time"
                  class="form-input"
                  :class="{ 'is-invalid': errors.time }"
                />
                <p v-if="errors.time" class="form-error">{{ errors.time }}</p>
              </div>
              <div class="form-group">
                <label class="form-label">Frequency</label>
                <select v-model="form.frequency" class="form-select">
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="As Needed">As Needed</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Status</label>
              <select v-model="form.status" class="form-select">
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div class="modal-footer" style="padding: 0; margin-top: 20px;">
              <button type="button" class="btn btn-ghost" @click="$emit('cancel')">Cancel</button>
              <button type="submit" class="btn btn-primary">
                {{ schedule ? 'Update' : 'Create' }} Schedule
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useMedicinesStore } from '../stores/medicines.js'

const props = defineProps({
  schedule: { type: Object, default: null },
  visible: { type: Boolean, default: false }
})

const emit = defineEmits(['save', 'cancel'])

const medicinesStore = useMedicinesStore()
const medicines = computed(() => medicinesStore.medicines)

const form = ref({
  medicineId: '',
  startDate: '',
  endDate: '',
  time: '',
  frequency: 'Daily',
  status: 'Active'
})

const errors = ref({})

watch(() => props.visible, (val) => {
  if (val) {
    if (medicinesStore.medicines.length === 0) {
      medicinesStore.fetchMedicines()
    }
    if (props.schedule) {
      form.value = {
        medicineId: props.schedule.medicineId || props.schedule.medicine?._id || '',
        startDate: props.schedule.startDate ? props.schedule.startDate.substring(0, 10) : '',
        endDate: props.schedule.endDate ? props.schedule.endDate.substring(0, 10) : '',
        time: props.schedule.time || '',
        frequency: props.schedule.frequency || 'Daily',
        status: props.schedule.status || 'Active'
      }
    } else {
      const today = new Date().toISOString().substring(0, 10)
      form.value = { medicineId: '', startDate: today, endDate: '', time: '', frequency: 'Daily', status: 'Active' }
    }
    errors.value = {}
  }
})

function validate() {
  errors.value = {}
  if (!form.value.medicineId) errors.value.medicineId = 'Please select a medicine'
  if (!form.value.startDate) errors.value.startDate = 'Start date is required'
  if (!form.value.time) errors.value.time = 'Time is required'
  return Object.keys(errors.value).length === 0
}

function handleSave() {
  if (!validate()) return
  const payload = { ...form.value }
  if (!payload.endDate) delete payload.endDate
  emit('save', payload)
}
</script>
