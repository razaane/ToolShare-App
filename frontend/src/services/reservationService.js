
import api from './api'

// Créer une réservation
const create = async (reservationData) => {
  const response = await api.post('/reservations', reservationData)
  return response.data
}

// Consulter ses réservations
const getMyReservations = async () => {
  const response = await api.get('/reservations/me')
  return response.data
}

// Consulter ses emprunts
const getMyEmprunts = async () => {
  const response = await api.get('/reservations/emprunts/me')
  return response.data
}

// Consulter une réservation par ID
const getById = async (reservationId) => {
  const response = await api.get(`/reservations/${reservationId}`)
  return response.data
}

// Annuler une réservation
const cancel = async (reservationId) => {
  const response = await api.patch(`/reservations/${reservationId}/cancel`)
  return response.data
}

const reservationService = {
  create,
  getMyReservations,
  getMyEmprunts,
  getById,
  cancel,
}

export default reservationService
