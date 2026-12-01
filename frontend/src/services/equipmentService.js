
import api from './api'

// Vérifier la disponibilité d'un matériel
const checkAvailability = async (equipmentId, startAt, durationHours) => {
  const response = await api.get(
    `/equipments/${equipmentId}/availability`,
    {
      params: {
        startAt,
        durationHours,
      },
    }
  )

  return response.data
}

// Créer un matériel (Gestionnaire)
const create = async (equipmentData) => {
  const response = await api.post('/manager/equipments', equipmentData)
  return response.data
}

// Modifier un matériel (Gestionnaire)
const update = async (equipmentId, equipmentData) => {
  const response = await api.put(
    `/manager/equipments/${equipmentId}`,
    equipmentData
  )

  return response.data
}

// Désactiver un matériel
const deactivate = async (equipmentId) => {
  const response = await api.patch(
    `/manager/equipments/${equipmentId}/deactivate`
  )

  return response.data
}

// Déclarer un matériel indisponible
const declareUnavailable = async (equipmentId) => {
  const response = await api.patch(
    `/manager/equipments/${equipmentId}/unavailable`
  )

  return response.data
}

// Déclarer un matériel disponible
const setAvailable = async (equipmentId) => {
  const response = await api.patch(
    `/manager/equipments/${equipmentId}/available`
  )

  return response.data
}

const equipmentService = {
  checkAvailability,
  create,
  update,
  deactivate,
  declareUnavailable,
  setAvailable,
}

export default equipmentService
