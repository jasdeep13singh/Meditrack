<template>
  <div class="login-page">
    <div class="auth-card">
      <div class="poster-banner">
        <div class="brand-badge">+</div>
        <h2>MEDITRACKER</h2>
        <p class="poster-subtitle">Smart Medicine &amp; Prescription Tracker with Reminders</p>
      </div>

      <div class="auth-body">
        <p class="signin-caption">Sign in to manage your medicines, prescriptions, and schedules</p>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input
              v-model="email"
              type="email"
              class="form-input login-input"
              :class="{ 'is-invalid': errors.email }"
              placeholder="you@example.com"
              autocomplete="email"
            />
            <div v-if="errors.email" class="form-error">{{ errors.email }}</div>
          </div>

          <div class="form-group">
            <label class="form-label">Password</label>
            <input
              v-model="password"
              type="password"
              class="form-input login-input"
              :class="{ 'is-invalid': errors.password }"
              placeholder="Enter your password"
              autocomplete="current-password"
            />
            <div v-if="errors.password" class="form-error">{{ errors.password }}</div>
          </div>

          <button type="submit" class="btn btn-poster-primary w-full" :disabled="authStore.loading">
            {{ authStore.loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <div class="divider"><span>or</span></div>

        <button
          type="button"
          class="btn btn-poster-secondary w-full"
          :disabled="authStore.loading"
          @click="handleDemoLogin"
        >
          Continue with Demo Account
        </button>

        <p class="auth-footer text-secondary">
          Don't have an account?
          <router-link to="/register" class="poster-link">Create one</router-link>
        </p>

        <div class="disclaimer mt-4">
          <strong>Note:</strong> MediTracker is a record-keeping and reminder tool and does not provide medical diagnosis, clinical advice, or dosage recommendations.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToastStore } from '../stores/toast'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToastStore()

const email = ref('')
const password = ref('')
const errors = ref({})

async function handleLogin() {
  errors.value = {}
  if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
    errors.value.email = 'Please enter a valid email address.'
  }
  if (!password.value) {
    errors.value.password = 'Please enter your password.'
  }
  if (Object.keys(errors.value).length > 0) return

  try {
    await authStore.login({ email: email.value, password: password.value })
    toast.success('Welcome back!')
    router.push('/dashboard')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Login failed')
  }
}

async function handleDemoLogin() {
  try {
    await authStore.demoLogin()
    toast.success('Signed in with Demo Account')
    router.push('/dashboard')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Demo login failed')
  }
}
</script>

<style scoped>
.login-page {
  position: fixed;
  inset: 0;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background:
    radial-gradient(circle at 12% 18%, rgba(59, 130, 246, 0.25) 0%, transparent 45%),
    radial-gradient(circle at 88% 82%, rgba(236, 72, 153, 0.24) 0%, transparent 45%),
    linear-gradient(135deg, #dbeafe 0%, #e0e7ff 38%, #f3e8ff 68%, #fce7f3 100%);
}

.auth-card {
  width: 100%;
  max-width: 450px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  box-shadow:
    0 20px 45px rgba(11, 59, 104, 0.14),
    0 4px 16px rgba(236, 72, 153, 0.08);
  overflow: hidden;
  margin: auto;
}

.poster-banner {
  background: linear-gradient(135deg, #0b3b68 0%, #164e8a 60%, #3b4cca 100%);
  padding: 24px 28px 20px;
  text-align: center;
  color: #ffffff;
}

.brand-badge {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.16);
  border: 1.5px solid rgba(253, 224, 71, 0.65);
  color: #fde047;
  border-radius: 12px;
  font-size: 1.65rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.poster-banner h2 {
  letter-spacing: 1.5px;
  font-size: 1.55rem;
  margin: 0;
  color: #ffffff;
}

.poster-subtitle {
  font-size: 0.85rem;
  font-weight: 600;
  color: #fde047;
  margin-top: 4px;
}

.auth-body {
  padding: 24px 28px 28px;
}

.signin-caption {
  text-align: center;
  font-size: 0.875rem;
  color: var(--clr-text-secondary);
  margin-bottom: 20px;
}

.login-input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.btn-poster-primary {
  background: linear-gradient(135deg, #0b3b68 0%, #2563eb 55%, #db2777 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);
}

.btn-poster-primary:hover:not(:disabled) {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.btn-poster-secondary {
  background: linear-gradient(135deg, rgba(219, 234, 254, 0.7), rgba(252, 231, 243, 0.7));
  color: #0b3b68;
  border: 1.5px solid #93c5fd;
}

.btn-poster-secondary:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(191, 219, 254, 0.9), rgba(251, 207, 232, 0.9));
  border-color: #60a5fa;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 18px 0;
  color: var(--clr-text-muted);
  font-size: 0.8rem;
}
.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid var(--clr-border);
}
.divider span {
  padding: 0 12px;
}

.auth-footer {
  text-align: center;
  margin-top: 20px;
  font-size: 0.9rem;
}

.poster-link {
  color: #1d4ed8;
  font-weight: 600;
}
.poster-link:hover {
  color: #db2777;
}
</style>
