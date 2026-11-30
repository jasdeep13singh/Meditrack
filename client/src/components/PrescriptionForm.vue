<template>
  <teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
      <div class="modal-content" style="max-width: 600px;">
        <div class="modal-header">
          <h3>{{ prescription ? 'Edit Prescription' : 'Add Prescription' }}</h3>
          <button class="modal-close" @click="$emit('cancel')">&times;</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSave">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Doctor / Clinic *</label>
                <input
                  v-model="form.doctorOrClinic"
                  type="text"
                  class="form-input"
                  :class="{ 'is-invalid': errors.doctorOrClinic }"
                  placeholder="e.g. Dr. Smith"
                />
                <p v-if="errors.doctorOrClinic" class="form-error">{{ errors.doctorOrClinic }}</p>
              </div>
              <div class="form-group">
                <label class="form-label">Prescription Date *</label>
                <input
                  v-model="form.prescriptionDate"
                  type="date"
                  class="form-input"
                  :class="{ 'is-invalid': errors.prescriptionDate }"
                />
                <p v-if="errors.prescriptionDate" class="form-error">{{ errors.prescriptionDate }}</p>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Related Medicine</label>
              <select v-model="form.relatedMedicineId" class="form-select">
                <option value="">None</option>
                <option
                  v-for="med in medicines"
                  :key="med._id"
                  :value="med._id"
                >
                  {{ med.medicineName }} {{ med.strength ? `(${med.strength})` : '' }}
                </option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Notes</label>
              <textarea
                v-model="form.notes"
                class="form-textarea"
                placeholder="Prescription notes..."
                rows="2"
              ></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Prescription Image</label>
              <input
                type="file"
                accept="image/*"
                class="form-input"
                @change="handleFileChange"
              />
              <div v-if="imagePreview" class="image-preview mt-2">
                <img :src="imagePreview" alt="Prescription preview" />
              </div>
            </div>

            <div v-if="form.ocrText" class="form-group">
              <label class="form-label">OCR Extracted Text</label>
              <textarea
                v-model="form.ocrText"
                class="form-textarea"
                rows="4"
                readonly
              ></textarea>
              <div class="form-group mt-2">
                <label class="form-check">
                  <input
                    type="checkbox"
                    v-model="form.ocrVerified"
                  />
                  <span>I have verified the OCR text is accurate</span>
                </label>
                <p v-if="errors.ocrVerified" class="form-error">{{ errors.ocrVerified }}</p>
              </div>
            </div>

            <div class="modal-footer" style="padding: 0; margin-top: 20px;">
              <button type="button" class="btn btn-ghost" @click="$emit('cancel')">Cancel</button>
              <button type="submit" class="btn btn-primary">
                {{ prescription ? 'Update' : 'Save' }} Prescription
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
  prescription: { type: Object, default: null },
  visible: { type: Boolean, default: false }
})

const emit = defineEmits(['save', 'cancel'])

const medicinesStore = useMedicinesStore()
const medicines = computed(() => medicinesStore.medicines)

const form = ref({
  doctorOrClinic: '',
  prescriptionDate: '',
  notes: '',
  relatedMedicineId: '',
  ocrText: '',
  ocrVerified: false
})

const selectedFile = ref(null)
const imagePreview = ref(null)
const errors = ref({})

watch(() => props.visible, (val) => {
  if (val) {
    if (medicinesStore.medicines.length === 0) {
      medicinesStore.fetchMedicines()
    }
    if (props.prescription) {
      form.value = {
        doctorOrClinic: props.prescription.doctorOrClinic || '',
        prescriptionDate: props.prescription.prescriptionDate
          ? props.prescription.prescriptionDate.substring(0, 10)
          : '',
        notes: props.prescription.notes || '',
        relatedMedicineId: props.prescription.relatedMedicineId || props.prescription.relatedMedicine?._id || '',
        ocrText: props.prescription.ocrText || '',
        ocrVerified: props.prescription.ocrVerified || false
      }
      if (props.prescription.prescriptionImage) {
        imagePreview.value = props.prescription.prescriptionImage.startsWith('http')
          ? props.prescription.prescriptionImage
          : `/uploads/${props.prescription.prescriptionImage}`
      } else {
        imagePreview.value = null
      }
    } else {
      form.value = { doctorOrClinic: '', prescriptionDate: '', notes: '', relatedMedicineId: '', ocrText: '', ocrVerified: false }
      imagePreview.value = null
    }
    selectedFile.value = null
    errors.value = {}
  }
})

function handleFileChange(e) {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    const reader = new FileReader()
    reader.onload = (ev) => { imagePreview.value = ev.target.result }
    reader.readAsDataURL(file)
  }
}

function validate() {
  errors.value = {}
  if (!form.value.doctorOrClinic.trim()) errors.value.doctorOrClinic = 'Doctor/Clinic is required'
  if (!form.value.prescriptionDate) errors.value.prescriptionDate = 'Prescription date is required'
  if (form.value.ocrText && !form.value.ocrVerified) {
    errors.value.ocrVerified = 'You must verify the OCR text before saving'
  }
  return Object.keys(errors.value).length === 0
}

function handleSave() {
  if (!validate()) return
  const fd = new FormData()
  fd.append('doctorOrClinic', form.value.doctorOrClinic)
  fd.append('prescriptionDate', form.value.prescriptionDate)
  fd.append('notes', form.value.notes)
  if (form.value.relatedMedicineId) fd.append('relatedMedicineId', form.value.relatedMedicineId)
  if (form.value.ocrText) fd.append('ocrText', form.value.ocrText)
  fd.append('ocrVerified', form.value.ocrVerified)
  if (selectedFile.value) fd.append('prescriptionImage', selectedFile.value)
  emit('save', fd)
}
</script>

<style scoped>
.image-preview {
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  max-width: 280px;
}
.image-preview img {
  width: 100%;
  height: auto;
}
</style>
