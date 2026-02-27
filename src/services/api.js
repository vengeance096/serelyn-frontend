// src/services/api.js
// All Flask backend communication. JWT injected automatically.

import axios from 'axios'
import { supabase } from './supabase'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Inject Supabase JWT into every request
api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  return config
})

/**
 * Send a message to the Serelyn backend.
 * @param {string} message - User's message text
 * @returns {{ emotion, confidence, risk_level, response }}
 */
export const sendMessage = async (message) => {
  const { data } = await api.post('/chat', { message })
  return data
}
