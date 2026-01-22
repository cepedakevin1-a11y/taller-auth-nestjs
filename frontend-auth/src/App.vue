<template>
  <nav class="navbar">
    <router-link to="/" class="logo">🏠 Estudiantes App</router-link>
    <div class="menu">
      <router-link to="/">Inicio</router-link>
      <template v-if="!isAuth">
        <router-link to="/login">Login</router-link>
        <router-link to="/register">Registro</router-link>
      </template>
      <template v-else>
        <router-link to="/profile">Mi Perfil</router-link>
      </template>
    </div>
  </nav>
  <router-view />
</template>

<script setup>
import { computed } from 'vue'
import authService from './services/authService'
const isAuth = computed(() => !!localStorage.getItem('access_token'))
</script>

<style>
.navbar { display: flex; justify-content: space-between; padding: 20px 50px; background: white; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
.menu { display: flex; gap: 20px; }
.menu a { text-decoration: none; color: #555; }
.menu a.router-link-active { color: #667eea; font-weight: bold; }
</style>