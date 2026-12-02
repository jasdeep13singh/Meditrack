<template>
  <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEditing ? 'Edit Medicine' : 'Add Medicine' }}</h3>
        <button class="modal-close" @click="$emit('cancel')">&times;</button>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Medicine Name *</label>
            <input
              v-model="form.medicineName"
              type="text"
              class="form-input"
              :class="{ 'is-invalid': errors.medicineName }"
              placeholder="e.g., Paracetamol"
            />
            <div v-if="errors.medicineName" class="form-error">{{ errors.medicineName }}</div>
          </div>

          <div class="form-group">
            <label class="form-label">Generic Name</label>
            <input
              v-model="form.genericName"
              type="text"
              class="form-input"
              placeholder="e.g., Acetaminophen"
            />
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Strength</label>
              <input
                v-model="form.strength"
                type="text"
                class="form-input"
                placeholder="e.g., 500 mg"
              />
            </div>

            <div class="form-group">
              <label class="form-label">Form</label>
              <select v-model="form.form" class="form-select">
                <option v-for="opt in forms" :key="opt" :value="opt">{{ opt }}</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Instructions / Notes</label>
            <textarea
              v-model="form.notes"
              class="form-textarea"
              placeholder="e.g., Take after meals as prescribed"
            ></textarea>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-ghost btn-sm" @click="$emit('cancel')">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
            {{ saving ? 'Saving...' : 'Save Medicine' }}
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
  medicine: { type: Object, default: null },
  saving: Boolean,
})
const emit = defineEmits(['save', 'cancel'])

const forms = ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Drops', 'Cream', 'Inhaler', 'Other']

const form = ref({
  medicineName: '',
  genericName: '',
  strength: '',
  form: 'Tablet',
  notes: '',
})
const errors = ref({})

const isEditing = computed(() => !!props.medicine)

watch(
  () => props.visible,
  (val) => {
    if (val) {
      errors.value = {}
      if (props.medicine) {
        form.value = {
          medicineName: props.medicine.medicineName || '',
          genericName: props.medicine.genericName || '',
          strength: props.medicine.strength || '',
          form: props.medicine.form || 'Tablet',
          notes: props.medicine.notes || '',
        }
      } else {
        form.value = {
          medicineName: '',
          genericName: '',
          strength: '',
          form: 'Tablet',
          notes: '',
        }
      }
    }
  }
)

function handleSubmit() {
  errors.value = {}
  if (!form.value.medicineName.trim()) {
    errors.value.medicineName = 'Please enter the medicine name.'
    return
  }
  emit('save', { ...form.value })
}
</script>
