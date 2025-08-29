import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

const api = axios.create({
  baseURL,
  timeout: 20000,
})

// Optional: add auth headers here if your backend needs them
// api.interceptors.request.use(config => { ...; return config })

export default api
