
import api from './api'

// Consulter le magasin du gestionnaire
const getMyStore = async () => {
  const response = await api.get('/manager/store')
  return response.data
}

// Créer un utilisateur
const createUser = async (userData) => {
  const response = await api.post('/manager/users', userData)
  return response.data
}

// Consulter les réservations du magasin
const getReservations = async () => {
  const response = await api.get('/manager/reservations')
  return response.data
}

// Consulter une réservation
const getReservationById = async (reservationId) => {
  const response = await api.get(`/manager/reservations/${reservationId}`)
  return response.data
}

// Consulter les retards
const getOverdueLoans = async () => {
  const response = await api.get('/manager/reservations/overdue')
  return response.data
}

// Consulter l'historique
const getHistory = async () => {
  const response = await api.get('/manager/reservations/history')
  return response.data
}

// Confirmer la remise du matériel
const handOverReservation = async (reservationId) => {
  const response = await api.patch(
    `/manager/reservations/${reservationId}/handover`
  )
  return response.data
}

// Confirmer le retour du matériel
const returnReservation = async (reservationId) => {
  const response = await api.patch(
    `/manager/reservations/${reservationId}/return`
  )
  return response.data
}

const managerService = {
  getMyStore,
  createUser,
  getReservations,
  getReservationById,
  getOverdueLoans,
  getHistory,
  handOverReservation,
  returnReservation,
}

export default managerService
