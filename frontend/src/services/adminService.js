
import api from './api'

// Lister les utilisateurs (Admin)
const getUsers = async () => {
  const response = await api.get('/users')
  return response.data
}

// Rechercher un utilisateur par email
const getUserByEmail = async (email) => {
  const response = await api.get('/users/by-email', {
    params: { email },
  })
  return response.data
}

// Consulter un utilisateur par ID
const getUserById = async (userId) => {
  const response = await api.get(`/users/${userId}`)
  return response.data
}

// Créer un utilisateur
const createUser = async (userData) => {
  const response = await api.post('/users', userData)
  return response.data
}

// Modifier un utilisateur
const updateUser = async (userId, userData) => {
  const response = await api.put(`/users/${userId}`, userData)
  return response.data
}

// Désactiver un utilisateur
const deactivateUser = async (userId) => {
  const response = await api.patch(`/users/${userId}/deactivate`)
  return response.data
}

const adminService = {
  getUsers,
  getUserByEmail,
  getUserById,
  createUser,
  updateUser,
  deactivateUser,
}

export default adminService
