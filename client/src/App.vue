<template>
  <div class="app-wrapper">
    <AppNavbar v-if="authStore.isAuthenticated" />
    <main :class="authStore.isAuthenticated ? 'main-content' : 'auth-wrapper'">
      <router-view />
    </main>
    <footer v-if="authStore.isAuthenticated" class="app-footer">
      <div class="disclaimer">
        <strong>Medical Disclaimer:</strong> MediTracker is a record-keeping and reminder tool. It does not provide medical diagnosis, clinical advice, or dosage recommendations. Always follow the instructions of a qualified healthcare professional.
      </div>
    </footer>
    <AppToast />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import AppNavbar from './components/AppNavbar.vue'
import AppToast from './components/AppToast.vue'

const authStore = useAuthStore()

onMounted(() => {
  if (authStore.token) {
    authStore.fetchMe()
  }
})
</script>

<style scoped>
.auth-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  min-height: 100vh;
}
.app-footer {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px 24px;
}
@media (max-width: 768px) {
  .app-footer {
    padding: 0 16px 16px;
  }
}
</style>
