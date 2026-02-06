
import axios from 'axios'
import { useUserStore } from '../store/modules/user'
import pinia from '../store' // Import pinia instance to use store outside components

const service = axios.create({
  baseURL: '/api', // Proxy is configured in vite.config.ts usually, assuming /api prefix
  timeout: 5000
})

service.interceptors.request.use(
  (config) => {
    // Need to use store inside the interceptor
    const userStore = useUserStore(pinia)
    if (userStore.token) {
      config.headers['Authorization'] = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const userStore = useUserStore(pinia)
    if (error.response && error.response.status === 401) {
      // Trigger session expired state instead of direct redirect
      userStore.setSessionExpired(true)
    }
    return Promise.reject(error)
  }
)

export default service
