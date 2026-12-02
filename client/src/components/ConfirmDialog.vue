<template>
  <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ title }}</h3>
        <button class="modal-close" @click="$emit('cancel')">&times;</button>
      </div>
      <div class="modal-body">
        <p class="text-secondary">{{ message }}</p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost btn-sm" @click="$emit('cancel')">Cancel</button>
        <button class="btn btn-danger btn-sm" @click="$emit('confirm')">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  visible: Boolean,
  title: { type: String, default: 'Confirm Action' },
  message: { type: String, default: 'Are you sure you want to proceed?' },
})
defineEmits(['confirm', 'cancel'])
</script>
