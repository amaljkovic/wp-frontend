import axios from 'axios'
export const api = axios.create({
  baseURL: '/api',
  withCredentials: true, // session + visitor cookie
})
export const get  = (u,c) => api.get(u,c).then(r => r.data)
export const post = (u,d,c) => api.post(u,d,c).then(r => r.data)
export const put  = (u,d,c) => api.put(u,d,c).then(r => r.data)
export const del  = (u,c) => api.delete(u,c).then(r => r.data)