import { useCallback } from 'react'

export default function useAuth() {
  const signIn = useCallback(async (email: string, password: string) => {
    // Insert real auth call here — Cognito, Auth0, Firebase, or your API
    // For demo accept any non-empty credentials
    if (email && password) {
      // persist token/session in localStorage/sessionStorage/cookie with secure flags in real app
      localStorage.setItem('token', 'demo-token')
      return true
    }
    return false
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem('token')
  }, [])

  const isAuthenticated = !!localStorage.getItem('token')

  return { signIn, signOut, isAuthenticated }
}