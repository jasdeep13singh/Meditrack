<template>
  <div class="auth-card">
    <div class="poster-banner">
      <div class="brand-badge">+</div>
      <h2>CREATE ACCOUNT</h2>
      <p class="poster-subtitle">Start organizing your personal medicine records</p>
    </div>

    <div class="auth-body">
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input
            v-model="name"
            type="text"
            class="form-input"
            :class="{ 'is-invalid': errors.name }"
            placeholder="e.g., Jaskirat Singh"
          />
          <div v-if="errors.name" class="form-error">{{ errors.name }}</div>
        </div>

        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input
            v-model="email"
            type="email"
            class="form-input"
            :class="{ 'is-invalid': errors.email }"
            placeholder="you@example.com"
          />
          <div v-if="errors.email" class="form-error">{{ errors.email }}</div>
        </div>

        <div class="form-group">
          <label class="form-label">Password</label>
          <input
            v-model="password"
            type="password"
            class="form-input"
            :class="{ 'is-invalid': errors.password }"
            placeholder="At least 6 characters"
          />
          <div v-if="errors.password" class="form-error">{{ errors.password }}</div>
        </div>

        <div class="form-group">
          <label class="form-label">Confirm Password</label>
          <input
            v-model="confirmPassword"
            type="password"
            class="form-input"
            :class="{ 'is-invalid': errors.confirmPassword }"
            placeholder="Re-enter password"
          />
          <div v-if="errors.confirmPassword" class="form-error">{{ errors.confirmPassword }}</div>
        </div>

        <button type="submit" class="btn btn-poster-primary w-full" :disabled="authStore.loading">
          {{ authStore.loading ? 'Creating account...' : 'Create Account' }}
        </button>
      </form>

      <p class="auth-footer text-secondary">
        Already have an account?
        <router-link to="/login" class="poster-link">Sign in</router-link>
      </p>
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

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errors = ref({})

async function handleRegister() {
  errors.value = {}
  if (!name.value.trim()) {
    errors.value.name = 'Name is required.'
  }
  if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
    errors.value.email = 'Please enter a valid email address.'
  }
  if (!password.value || password.value.length < 6) {
    errors.value.password = 'Password must be at least 6 characters.'
  }
  if (password.value !== confirmPassword.value) {
    errors.value.confirmPassword = 'Passwords do not match.'
  }
  if (Object.keys(errors.value).length > 0) return

  try {
    await authStore.register({
      name: name.value.trim(),
      email: email.value.trim(),
      password: password.value,
    })
    toast.success('Account created successfully!')
    router.push('/dashboard')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Registration failed')
  }
}
</script>

<style scoped>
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
  letter-spacing: 1.2px;
  font-size: 1.45rem;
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
