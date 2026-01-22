import api from './api'

const authService = {
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Error de conexión' }
    }
  },

  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials)
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token)
      }
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Error de conexión' }
    }
  },

  async getProfile() {
    try {
      const response = await api.get('/auth/profile')
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Error al obtener perfil' }
    }
  },

  logout() {
    localStorage.removeItem('access_token')
  },

  isAuthenticated() {
    return !!localStorage.getItem('access_token')
  }
}

export default authService