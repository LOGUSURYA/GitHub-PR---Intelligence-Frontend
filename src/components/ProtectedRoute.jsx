
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import api from '../services/api'

function ProtectedRoute() {
  const [authenticated, setAuthenticated] = useState(null)

  useEffect(() => {
    const verifySession = async () => {
      try {
        await api.get('/api/users/me')
        setAuthenticated(true)
      } catch (error) {
        setAuthenticated(false)
      }
    }

    verifySession()
  }, [])

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="mt-4 text-sm text-slate-600">
            Verifying your session...
          </p>
        </div>
      </div>
    )
  }

  return authenticated ? <Outlet /> : <Navigate to="/" replace />
}

export default ProtectedRoute
