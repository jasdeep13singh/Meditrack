<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <router-link to="/dashboard" class="navbar-brand">
        <span class="brand-icon">+</span>
        <span class="brand-text">MediTracker</span>
      </router-link>

      <button class="hamburger" :class="{ active: mobileOpen }" @click="mobileOpen = !mobileOpen" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

      <div class="navbar-links" :class="{ open: mobileOpen }">
        <router-link to="/dashboard" class="nav-link" @click="mobileOpen = false">
          <span class="nav-icon">📊</span> Dashboard
        </router-link>
        <router-link to="/medicines" class="nav-link" @click="mobileOpen = false">
          <span class="nav-icon">💊</span> Medicines
        </router-link>
        <router-link to="/prescriptions" class="nav-link" @click="mobileOpen = false">
          <span class="nav-icon">📋</span> Prescriptions
        </router-link>
        <router-link to="/schedule" class="nav-link" @click="mobileOpen = false">
          <span class="nav-icon">🕐</span> Schedule
        </router-link>
        <router-link to="/reminders" class="nav-link" @click="mobileOpen = false">
          <span class="nav-icon">🔔</span> Reminders
        </router-link>
        <router-link to="/history" class="nav-link" @click="mobileOpen = false">
          <span class="nav-icon">📜</span> History
        </router-link>
      </div>

      <div class="navbar-user">
        <span class="user-name">{{ authStore.userName || 'User' }}</span>
        <button class="btn btn-sm btn-outline-danger" @click="handleLogout">Logout</button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const authStore = useAuthStore()
const router = useRouter()
const mobileOpen = ref(false)

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  background: #fff;
  border-bottom: 1px solid var(--clr-border);
  box-shadow: 0 1px 3px rgba(0,0,0,.04);
  position: sticky;
  top: 0;
  z-index: 100;
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  padding: 0 24px;
  height: 60px;
  gap: 8px;
}
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--clr-primary);
  margin-right: 16px;
  flex-shrink: 0;
}
.brand-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--clr-primary);
  color: #fff;
  border-radius: 8px;
  font-size: 1.25rem;
  font-weight: 700;
}
.brand-text { letter-spacing: -.3px; }

.navbar-links {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 1;
}
.nav-link {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  font-size: .8125rem;
  font-weight: 500;
  color: var(--clr-text-secondary);
  text-decoration: none;
  transition: all var(--transition);
  white-space: nowrap;
}
.nav-link:hover { background: var(--clr-primary-bg); color: var(--clr-primary); }
.nav-link.router-link-active {
  background: var(--clr-primary-light);
  color: var(--clr-primary-hover);
  font-weight: 600;
}
.nav-icon { font-size: .9rem; }

.navbar-user {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
  flex-shrink: 0;
}
.user-name {
  font-size: .8125rem;
  font-weight: 600;
  color: var(--clr-text-secondary);
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
}
.hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--clr-text);
  border-radius: 2px;
  transition: all .2s;
}
.hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

@media (max-width: 768px) {
  .hamburger { display: flex; }
  .navbar-links {
    display: none;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background: #fff;
    flex-direction: column;
    padding: 8px 16px 16px;
    border-bottom: 1px solid var(--clr-border);
    box-shadow: var(--shadow-md);
    z-index: 99;
  }
  .navbar-links.open { display: flex; }
  .nav-link { padding: 10px 12px; width: 100%; }
  .navbar-user { gap: 8px; }
  .user-name { display: none; }
}
</style>
