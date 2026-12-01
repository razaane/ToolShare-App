import api from './api'

const getMe =async ()=>{
    const response = await api.get('/users/me');
    return response.data
}

const updateMe = async(userData)=>{
    const response = await api.put("/users/me/" ,userData)
    return response.data
}

const changePassword = async(passwordData) =>{
    const response = await api.patch("/users/me/password" ,passwordData)
    return response.data
}

const getAll = async()=>{
    const response = await api.get("/users")
    return response.data
}

const userServices ={
    getMe,
    updateMe,
    changePassword,
    getAll
}

export default userServices