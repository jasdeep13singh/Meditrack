<template>
  <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEditing ? 'Edit Schedule' : 'Create Schedule' }}</h3>
        <button class="modal-close" @click="$emit('cancel')">&times;</button>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Select Medicine *</label>
            <select
              v-model="form.medicineId"
              class="form-select"
              :class="{ 'is-invalid': errors.medicineId }"
            >
              <option value="">-- Choose a saved medicine --</option>
              <option v-for="m in medicines" :key="m._id" :value="m._id">
                {{ m.medicineName }} {{ m.strength ? `(${m.strength})` : '' }}
              </option>
            </select>
            <div v-if="errors.medicineId" class="form-error">{{ errors.medicineId }}</div>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Start Date *</label>
              <input
                v-model="form.startDate"
                type="date"
                class="form-input tabular-nums"
                :class="{ 'is-invalid': errors.startDate }"
              />
              <div v-if="errors.startDate" class="form-error">{{ errors.startDate }}</div>
            </div>

            <div class="form-group">
              <label class="form-label">End Date (Optional)</label>
              <input
                v-model="form.endDate"
                type="date"
                class="form-input tabular-nums"
              />
            </div>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Time *</label>
              <input
                v-model="form.time"
                type="time"
                class="form-input tabular-nums"
                :class="{ 'is-invalid': errors.time }"
              />
              <div v-if="errors.time" class="form-error">{{ errors.time }}</div>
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
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-ghost btn-sm" @click="$emit('cancel')">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
            {{ saving ? 'Saving...' : 'Save Schedule' }}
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
  schedule: { type: Object, default: null },
  medicines: { type: Array, default: () => [] },
  saving: Boolean,
})
const emit = defineEmits(['save', 'cancel'])

const form = ref({
  medicineId: '',
  startDate: '',
  endDate: '',
  time: '',
  frequency: 'Daily',
  status: 'Active',
})
const errors = ref({})

const isEditing = computed(() => !!props.schedule)

watch(
  () => props.visible,
  (val) => {
    if (val) {
      errors.value = {}
      if (props.schedule) {
        form.value = {
          medicineId: props.schedule.medicineId?._id || props.schedule.medicineId || '',
          startDate: props.schedule.startDate ? props.schedule.startDate.slice(0, 10) : '',
          endDate: props.schedule.endDate ? props.schedule.endDate.slice(0, 10) : '',
          time: props.schedule.time || '',
          frequency: props.schedule.frequency || 'Daily',
          status: props.schedule.status || 'Active',
        }
      } else {
        form.value = {
          medicineId: '',
          startDate: new Date().toISOString().slice(0, 10),
          endDate: '',
          time: '08:00',
          frequency: 'Daily',
          status: 'Active',
        }
      }
    }
  }
)

function handleSubmit() {
  errors.value = {}
  if (!form.value.medicineId) {
    errors.value.medicineId = 'Please select a medicine.'
  }
  if (!form.value.startDate) {
    errors.value.startDate = 'Please enter a valid date.'
  }
  if (!form.value.time) {
    errors.value.time = 'Please enter a valid time.'
  }
  if (Object.keys(errors.value).length > 0) return

  emit('save', { ...form.value })
}
</script>
