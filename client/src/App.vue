<template>
  <div class="app-wrapper">
    <AppNavbar v-if="authStore.isAuthenticated" />
    <main class="main-content">
      <router-view />
    </main>
    <AppToast />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth.js'
import AppNavbar from './components/AppNavbar.vue'
import AppToast from './components/AppToast.vue'

const authStore = useAuthStore()

onMounted(() => {
  if (authStore.token) {
    authStore.fetchMe()
  }
})
</script>

<style>
/* Global app-level styles handled in main.css */
</style>
