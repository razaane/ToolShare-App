
import api from './api'

// Récupérer les magasins actifs
const getAll = async () => {
  const response = await api.get('/stores')
  return response.data
}

// Récupérer les équipements d'un magasin
const getEquipments = async (storeId) => {
  const response = await api.get(`/stores/${storeId}/equipments`)
  return response.data
}

// Créer un magasin (Admin)
const create = async (storeData) => {
  const response = await api.post('/admin/stores', storeData)
  return response.data
}

// Consulter un magasin (Admin)
const getById = async (storeId) => {
  const response = await api.get(`/admin/stores/${storeId}`)
  return response.data
}

// Modifier un magasin (Admin)
const update = async (storeId, storeData) => {
  const response = await api.put(`/admin/stores/${storeId}`, storeData)
  return response.data
}

// Désactiver un magasin (Admin)
const deactivate = async (storeId) => {
  const response = await api.patch(`/admin/stores/${storeId}/desactivate`)
  return response.data
}

// Affecter un gestionnaire à un magasin (Admin)
const assignManager = async (storeId, managerId) => {
  const response = await api.patch(
    `/admin/stores/${storeId}/manager`,
    { managerId },
  )
  return response.data
}

const storeService = {
  getAll,
  getEquipments,
  create,
  getById,
  update,
  deactivate,
  assignManager,
}

export default storeService
