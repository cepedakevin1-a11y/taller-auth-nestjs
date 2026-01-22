<template>
  <div class="profile-container">
    <div class="profile-card">
      <h1>Mi Perfil</h1>

      <div v-if="isLoading" class="loading">
        Cargando información del perfil...
      </div>

      <div v-else-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>

      <div v-else-if="user" class="profile-content">

        <div class="avatar">
          {{ getInitial(user.nombre) }}
        </div>

        <div class="user-info">
          <div class="info-item">
            <span class="label">Nombre:</span>
            <span class="value">{{ user.nombre || 'Usuario' }}</span>
          </div>

          <div class="info-item">
            <span class="label">Email:</span>
            <span class="value">{{ user.email }}</span>
          </div>

          <div class="info-item">
            <span class="label">ID de Usuario:</span>
            <span class="value">{{ user.userId || user.sub || user.id }}</span>
          </div>

          <div class="info-item">
            <span class="label">Token JWT (LocalStorage):</span>
            <textarea readonly class="token-area">{{ token }}</textarea>
          </div>
        </div>

        <button @click="handleLogout" class="btn-logout">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()

// Variables reactivas
const user = ref(null)
const token = ref(localStorage.getItem('access_token'))
const isLoading = ref(true)
const errorMessage = ref('')

/**
 * Obtener la inicial del nombre para el avatar
 */
const getInitial = (name) => {
  return name ? name.charAt(0).toUpperCase() : '?'
}

/**
 * Cargar los datos del perfil al montar el componente
 */
const loadProfile = async () => {
  try {
    // Llamar al endpoint protegido que ahora se llama /auth/profile o /auth/protected
    // Asegúrate de que en authService.getProfile() uses la ruta que definiste en el controlador
    const profileData = await authService.getProfile()
    user.value = profileData
  } catch (error) {
    console.error("Error al cargar perfil:", error)
    errorMessage.value = 'No se pudo cargar el perfil. Por favor, inicia sesión nuevamente.'

    // Si hay error (401), redirigir al login
    setTimeout(() => {
      authService.logout()
      router.push('/login')
    }, 3000)
  } finally {
    isLoading.value = false
  }
}

/**
 * Cerrar sesión
 */
const handleLogout = () => {
  authService.logout()
  router.push('/login')
}

onMounted(() => {
  loadProfile()
})
</script>

<style scoped>
.profile-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 20px;
}

.profile-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;
  text-align: center;
}

h1 {
  margin-bottom: 30px;
  color: #333;
  font-weight: 700;
}

.loading {
  color: #666;
  padding: 40px 0;
}

.error-message {
  background-color: #ffebee;
  color: #c62828;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  color: white;
  font-size: 36px;
  font-weight: bold;
}

.user-info {
  text-align: left;
  margin-bottom: 30px;
}

.info-item {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.info-item:last-child {
  border-bottom: none;
}

.label {
  display: block;
  color: #888;
  font-size: 11px;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.value {
  color: #333;
  font-size: 16px;
  font-weight: 500;
}

.token-area {
  width: 100%;
  height: 70px;
  margin-top: 10px;
  font-size: 10px;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  color: #777;
  padding: 8px;
  border-radius: 4px;
  resize: none;
  font-family: monospace;
  word-break: break-all;
}

.btn-logout {
  width: 100%;
  padding: 14px;
  background-color: #ff5722;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-logout:hover {
  background-color: #e64a19;
}
</style>