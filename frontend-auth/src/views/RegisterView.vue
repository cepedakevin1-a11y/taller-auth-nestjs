<template>
  <div class="auth-card">
    <h2>Registro</h2>
    <form @submit.prevent="handleRegister">
      <div class="form-group">
        <label>Nombre</label>
        <input v-model="form.nombre" type="text" required>
      </div>
      <div class="form-group">
        <label>Email</label>
        <input v-model="form.email" type="email" required>
      </div>
      <div class="form-group">
        <label>Contraseña</label>
        <input v-model="form.password" type="password" required>
      </div>
      <button type="submit">Crear Cuenta</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()
const form = ref({ nombre: '', email: '', password: '' })

const handleRegister = async () => {
  try {
    await authService.register(form.value)
    alert('Registro exitoso')
    router.push('/login')
  } catch (err) {
    alert(err.message)
  }
}
</script>

<style scoped>

.auth-card { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 100%; max-width: 400px; }
.form-group { margin-bottom: 15px; text-align: left; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
button { width: 100%; padding: 12px; background: #48bb78; color: white; border: none; border-radius: 4px; cursor: pointer; }
</style>