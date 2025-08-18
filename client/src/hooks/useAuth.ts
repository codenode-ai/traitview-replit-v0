import { useEffect, useState } from 'react'
import { getCurrentUser } from '@/lib/authUtils'
import { useAuthStore } from '@/stores/authStore'

export function useAuth() {
  const { user, isLoading, setUser, setLoading } = useAuthStore()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      setLoading(true)
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser || null)
        setIsAuthenticated(!!currentUser)
      } catch (error) {
        console.error('Error checking user:', error)
        setUser(null)
        setIsAuthenticated(false)
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [setUser, setLoading])

  return {
    user,
    isLoading,
    isAuthenticated,
  }
}