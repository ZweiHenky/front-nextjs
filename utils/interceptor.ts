// lib/api.ts
import axios from 'axios'
import { useSessionStore } from '@/store/auth/useSessionStore';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


const api = axios.create({
  baseURL: `${BASE_URL}`,
})
type FailedQueueItem = {
  resolve: (token: string | null) => void;
  reject: (error: Error | null) => void;
};

let isRefreshing = false
let failedQueue: FailedQueueItem[] = []

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

// Intercepta todas las peticiones y agrega el token
api.interceptors.request.use(config => {
  const token = useSessionStore.getState().accessTokenTalento
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Intercepta errores (ej. 401)
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
      }

      isRefreshing = true
      const {  clearSession } = useSessionStore.getState()
      const token = useSessionStore.getState().refreshTokenTalento; 

     
      try {
        const response = await axios.post(`${BASE_URL}/api/v1/auth/refresh-token`, {
          tokenRefresh: token
        })
        console.log("Refrescando token:", response)
       
        const newToken = response.data.token
        const newRefresh = response.data.tokenRefresh
        if (!newToken || !newRefresh) throw new Error('No se pudo refrescar el token')

        useSessionStore.getState().updateTokens(newToken, newRefresh) // Solo actualiza tokens
        processQueue(null, newToken)

        originalRequest.headers.Authorization = `Bearer ${newToken}`
        return api(originalRequest)
      } catch (err: unknown) {
        const errorObj = err instanceof Error ? err : new Error(String(err));
        processQueue(errorObj, null)
        clearSession()
        window.location.href = '/talento/caducada'
        return Promise.reject(err)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
