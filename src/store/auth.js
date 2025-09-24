import { create } from 'zustand'

const readStored = () => {
  try {
    const raw = localStorage.getItem('auth')
    return raw ? JSON.parse(raw) : { isAuthenticated: false, user: null, token: null }
  } catch (_) {
    return { isAuthenticated: false, user: null, token: null }
  }
}

export const useAuthStore = create((set, get) => ({
  ...readStored(),
  login: ({ token, user }) => {
    const next = { isAuthenticated: true, token, user }
    localStorage.setItem('auth', JSON.stringify(next))
    set(next)
  },
  logout: () => {
    const next = { isAuthenticated: false, token: null, user: null }
    localStorage.removeItem('auth')
    set(next)
  },
}))





