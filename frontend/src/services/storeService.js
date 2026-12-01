import api from "./api"

//active magasins 
const getAll = async()=>{
    const response = await api.get("/stores")
    return response.data
}
//les equipement des magasins 
const getEquipments = async(storeId)=>{
    const response = await api.get(`/stores/${storeId}/equipments`)
    return response.data
}
//creation du magasin pour admin
const create =async(storeData)=>{
    const response = await api.post("/admin/stores",storeData)
    return response.data
}
//consulter tous   les magasins 
const getById = async(storeId)=>{
    const response =await api.get(`/admin/stores/${storeId}`)
    return response.data
}
//modifier les magasins pour admin 
const update =async(storeId,storeData) =>{
    const response = await api.put(`/admin/stores/${storeId}`,storeData)
    return response.data
}
//desactiver des magasins pour l'admin 
const desactivate= async (storeId)=>{
    const response = await api.patch(`/admin/stores/${storeId}/desactivate`)
    return response.data
}
//affecter un magasinier pour admin
const assignManager =async(storeId,managerId)=>{
    const response = await api.patch(`/admin/stores/${storeId}/manager`,{managerId})
    return response.data
}

const storeService = {
    getAll,
    getEquipments,
    create,
    getById,
    update,
    desactivate,
    assignManager
}

export default storeService