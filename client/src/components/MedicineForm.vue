<template>
  <teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ medicine ? 'Edit Medicine' : 'Add Medicine' }}</h3>
          <button class="modal-close" @click="$emit('cancel')">&times;</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSave">
            <div class="form-group">
              <label class="form-label">Medicine Name *</label>
              <input
                v-model="form.medicineName"
                type="text"
                class="form-input"
                :class="{ 'is-invalid': errors.medicineName }"
                placeholder="e.g. Amoxicillin"
              />
              <p v-if="errors.medicineName" class="form-error">{{ errors.medicineName }}</p>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Generic Name</label>
                <input
                  v-model="form.genericName"
                  type="text"
                  class="form-input"
                  placeholder="e.g. Amoxicillin Trihydrate"
                />
              </div>
              <div class="form-group">
                <label class="form-label">Strength</label>
                <input
                  v-model="form.strength"
                  type="text"
                  class="form-input"
                  placeholder="e.g. 500mg"
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Form</label>
              <select v-model="form.form" class="form-select">
                <option value="">Select form</option>
                <option value="Tablet">Tablet</option>
                <option value="Capsule">Capsule</option>
                <option value="Syrup">Syrup</option>
                <option value="Injection">Injection</option>
                <option value="Drops">Drops</option>
                <option value="Inhaler">Inhaler</option>
                <option value="Cream">Cream</option>
                <option value="Ointment">Ointment</option>
                <option value="Patch">Patch</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Notes</label>
              <textarea
                v-model="form.notes"
                class="form-textarea"
                placeholder="Any additional notes..."
                rows="3"
              ></textarea>
            </div>

            <div class="modal-footer" style="padding: 0; margin-top: 20px;">
              <button type="button" class="btn btn-ghost" @click="$emit('cancel')">Cancel</button>
              <button type="submit" class="btn btn-primary">
                {{ medicine ? 'Update' : 'Save' }} Medicine
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  medicine: { type: Object, default: null },
  visible: { type: Boolean, default: false }
})

const emit = defineEmits(['save', 'cancel'])

const form = ref({
  medicineName: '',
  genericName: '',
  strength: '',
  form: '',
  notes: ''
})

const errors = ref({})

watch(() => props.visible, (val) => {
  if (val) {
    if (props.medicine) {
      form.value = {
        medicineName: props.medicine.medicineName || '',
        genericName: props.medicine.genericName || '',
        strength: props.medicine.strength || '',
        form: props.medicine.form || '',
        notes: props.medicine.notes || ''
      }
    } else {
      form.value = { medicineName: '', genericName: '', strength: '', form: '', notes: '' }
    }
    errors.value = {}
  }
})

function validate() {
  errors.value = {}
  if (!form.value.medicineName.trim()) {
    errors.value.medicineName = 'Medicine name is required'
  }
  return Object.keys(errors.value).length === 0
}

function handleSave() {
  if (!validate()) return
  emit('save', { ...form.value })
}
</script>
