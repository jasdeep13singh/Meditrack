<template>
  <teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="$emit('cancel')">
      <div class="modal-content" style="max-width: 420px;">
        <div class="modal-header">
          <h3>{{ title }}</h3>
          <button class="modal-close" @click="$emit('cancel')">&times;</button>
        </div>
        <div class="modal-body">
          <p style="color: var(--clr-text-secondary); font-size: .9375rem;">{{ message }}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" @click="$emit('cancel')">Cancel</button>
          <button class="btn btn-danger" @click="$emit('confirm')">{{ confirmText }}</button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  title: { type: String, default: 'Confirm Action' },
  message: { type: String, default: 'Are you sure you want to proceed?' },
  confirmText: { type: String, default: 'Delete' }
})

defineEmits(['confirm', 'cancel'])
</script>
