<template>
  <header class="navbar">
    <div class="navbar-inner">
      <router-link to="/dashboard" class="brand">
        <span class="brand-icon">+</span>
        <span>MediTracker</span>
      </router-link>

      <button class="menu-toggle" @click="menuOpen = !menuOpen" aria-label="Toggle navigation">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav :class="['nav-links', { open: menuOpen }]">
        <router-link to="/dashboard" @click="menuOpen = false">Dashboard</router-link>
        <router-link to="/medicines" @click="menuOpen = false">Medicines</router-link>
        <router-link to="/prescriptions" @click="menuOpen = false">Prescriptions</router-link>
        <router-link to="/schedule" @click="menuOpen = false">Schedule</router-link>
        <router-link to="/reminders" @click="menuOpen = false">Reminders</router-link>
        <router-link to="/history" @click="menuOpen = false">History</router-link>
      </nav>

      <div class="nav-user">
        <span class="user-name" v-if="authStore.user">{{ authStore.user.name }}</span>
        <button class="btn btn-nav-logout btn-sm" @click="handleLogout">Logout</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToastStore } from '../stores/toast'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToastStore()
const menuOpen = ref(false)

function handleLogout() {
  authStore.logout()
  toast.info('Logged out successfully')
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #0b3b68 0%, #164e8a 60%, #3b4cca 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.16);
  position: sticky;
  top: 0;
  z-index: 500;
  box-shadow: 0 4px 18px rgba(11, 59, 104, 0.22);
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.4px;
}
.brand:hover {
  color: #fde047;
}
.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.16);
  border: 1.5px solid rgba(253, 224, 71, 0.7);
  color: #fde047;
  border-radius: 8px;
  font-size: 1.25rem;
  font-weight: 700;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-links a {
  padding: 8px 12px;
  border-radius: var(--radius-xs);
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.84);
  transition: all var(--transition);
}
.nav-links a:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}
.nav-links a.router-link-active {
  background: rgba(255, 255, 255, 0.22);
  color: #fde047;
  font-weight: 600;
}
.nav-user {
  display: flex;
  align-items: center;
  gap: 12px;
}
.user-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
}
.btn-nav-logout {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.btn-nav-logout:hover {
  background: #dc2626;
  border-color: #dc2626;
}
.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 6px;
}
.menu-toggle span {
  display: block;
  width: 22px;
  height: 2px;
  background: #ffffff;
  border-radius: 2px;
}

@media (max-width: 900px) {
  .menu-toggle {
    display: flex;
  }
  .nav-links {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background: linear-gradient(135deg, #0b3b68 0%, #164e8a 100%);
    border-bottom: 1px solid rgba(255, 255, 255, 0.16);
    flex-direction: column;
    align-items: stretch;
    padding: 12px 16px;
    box-shadow: var(--shadow-md);
  }
  .nav-links.open {
    display: flex;
  }
  .user-name {
    display: none;
  }
}
</style>
