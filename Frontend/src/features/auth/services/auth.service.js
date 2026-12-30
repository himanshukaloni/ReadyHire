import axios from 'axios'
export const api = axios.create({ baseURL: 'http://localhost:3000', withCredentials: true })
export const register = (body) => api.post('/api/auth/register', body)
export const login = (body) => api.post('/api/auth/login', body)
export const logout = () => api.get('/api/auth/logout')
export const getMe = () => api.get('/api/auth/getme')
