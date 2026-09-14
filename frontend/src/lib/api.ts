import axios from 'axios'

// Base URL resolution:
// - VITE_API_URL lets us point at a different host in production (set at build/host time)
// - falls back to same-origin '/api' so the built frontend can be served by the backend
//   (or proxied by vite dev server) without any env var required.
export const API_BASE_URL = import.meta.env.VITE_API_URL || ''

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('foodflow_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface ApiEnvelope<T> {
  success: boolean
  data?: T
  message?: string
  error?: { code: string; message: string }
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await api.get<ApiEnvelope<T>>(path)
  return res.data.data as T
}

export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
  const res = await api.post<ApiEnvelope<T>>(path, body)
  return res.data.data as T
}

export async function apiPut<T>(path: string, body?: unknown): Promise<T> {
  const res = await api.put<ApiEnvelope<T>>(path, body)
  return res.data.data as T
}

export async function apiDelete(path: string): Promise<void> {
  await api.delete(path)
}
