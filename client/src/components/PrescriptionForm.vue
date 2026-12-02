<template>
  <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEditing ? 'Edit Prescription' : 'Add Prescription' }}</h3>
        <button class="modal-close" @click="$emit('cancel')">&times;</button>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Doctor / Clinic *</label>
              <input
                v-model="form.doctorOrClinic"
                type="text"
                class="form-input"
                :class="{ 'is-invalid': errors.doctorOrClinic }"
                placeholder="e.g., Dr. Sharma / City Clinic"
              />
              <div v-if="errors.doctorOrClinic" class="form-error">{{ errors.doctorOrClinic }}</div>
            </div>

            <div class="form-group">
              <label class="form-label">Prescription Date *</label>
              <input
                v-model="form.prescriptionDate"
                type="date"
                class="form-input tabular-nums"
                :class="{ 'is-invalid': errors.prescriptionDate }"
              />
              <div v-if="errors.prescriptionDate" class="form-error">{{ errors.prescriptionDate }}</div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Related Medicine (Optional)</label>
            <select v-model="form.relatedMedicineId" class="form-select">
              <option value="">-- None --</option>
              <option v-for="m in medicines" :key="m._id" :value="m._id">
                {{ m.medicineName }} {{ m.strength ? `(${m.strength})` : '' }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Reference / Notes</label>
            <textarea
              v-model="form.notes"
              class="form-textarea"
              placeholder="Prescription notes or instructions..."
            ></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Prescription Photo (Optional)</label>
            <input
              type="file"
              accept="image/*"
              class="form-input"
              @change="handleFileChange"
            />
            <div v-if="previewUrl" class="mt-2">
              <img :src="previewUrl" alt="Prescription preview" class="preview-img" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">OCR Extracted Text (Optional)</label>
            <textarea
              v-model="form.ocrText"
              class="form-textarea"
              placeholder="Paste or review extracted text from prescription..."
            ></textarea>
            <div class="form-hint">If OCR text is entered, you must verify its accuracy before saving.</div>
          </div>

          <div v-if="form.ocrText.trim()" class="form-group">
            <label class="form-check">
              <input type="checkbox" v-model="form.ocrVerified" />
              <span>I have reviewed and verified the OCR text against the original prescription.</span>
            </label>
            <div v-if="errors.ocrVerified" class="form-error">{{ errors.ocrVerified }}</div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-ghost btn-sm" @click="$emit('cancel')">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
            {{ saving ? 'Saving...' : 'Save Prescription' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  visible: Boolean,
  prescription: { type: Object, default: null },
  medicines: { type: Array, default: () => [] },
  saving: Boolean,
})
const emit = defineEmits(['save', 'cancel'])

const form = ref({
  doctorOrClinic: '',
  prescriptionDate: '',
  relatedMedicineId: '',
  notes: '',
  ocrText: '',
  ocrVerified: false,
})
const selectedFile = ref(null)
const previewUrl = ref('')
const errors = ref({})

const isEditing = computed(() => !!props.prescription)

watch(
  () => props.visible,
  (val) => {
    if (val) {
      errors.value = {}
      selectedFile.value = null
      if (props.prescription) {
        form.value = {
          doctorOrClinic: props.prescription.doctorOrClinic || '',
          prescriptionDate: props.prescription.prescriptionDate
            ? props.prescription.prescriptionDate.slice(0, 10)
            : '',
          relatedMedicineId: props.prescription.relatedMedicineId?._id || props.prescription.relatedMedicineId || '',
          notes: props.prescription.notes || '',
          ocrText: props.prescription.ocrText || '',
          ocrVerified: !!props.prescription.ocrVerified,
        }
        previewUrl.value = props.prescription.imagePath || ''
      } else {
        form.value = {
          doctorOrClinic: '',
          prescriptionDate: new Date().toISOString().slice(0, 10),
          relatedMedicineId: '',
          notes: '',
          ocrText: '',
          ocrVerified: false,
        }
        previewUrl.value = ''
      }
    }
  }
)

function handleFileChange(e) {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    previewUrl.value = URL.createObjectURL(file)
  }
}

function handleSubmit() {
  errors.value = {}
  if (!form.value.doctorOrClinic.trim()) {
    errors.value.doctorOrClinic = 'Please enter the doctor or clinic name.'
  }
  if (!form.value.prescriptionDate) {
    errors.value.prescriptionDate = 'Please enter a valid date.'
  }
  if (form.value.ocrText.trim() && !form.value.ocrVerified) {
    errors.value.ocrVerified = 'You must verify the OCR text before saving.'
  }
  if (Object.keys(errors.value).length > 0) return

  const fd = new FormData()
  fd.append('doctorOrClinic', form.value.doctorOrClinic.trim())
  fd.append('prescriptionDate', form.value.prescriptionDate)
  fd.append('notes', form.value.notes.trim())
  if (form.value.relatedMedicineId) {
    fd.append('relatedMedicineId', form.value.relatedMedicineId)
  }
  fd.append('ocrText', form.value.ocrText.trim())
  fd.append('ocrVerified', String(form.value.ocrVerified))
  if (selectedFile.value) {
    fd.append('prescriptionImage', selectedFile.value)
  }

  emit('save', fd)
}
</script>

<style scoped>
.preview-img {
  max-height: 180px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--clr-border);
  object-fit: cover;
}
</style>
