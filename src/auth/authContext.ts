import { createContext, useContext } from 'react'

export const STORAGE_KEY = 'nexa-crm-session'

export interface SessionUser {
  name: string
  email: string
  role: string
}

export interface AuthValue {
  user: SessionUser | null
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => void
}

export const AuthContext = createContext<AuthValue | null>(null)

/** Demo credentials - this prototype has no backend. */
export const demoCredentials = { email: 'ezra@nexa.example', password: 'nexa1234' }

export const demoUser: SessionUser = {
  name: 'Ezra Arege',
  email: demoCredentials.email,
  role: 'Operations Lead',
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
